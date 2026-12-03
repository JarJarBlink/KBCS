// 公開済みの原本を読み取り専用に扱い、差分は新しいステージング領域へ展開する。
use super::*;

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Delta {
    base: Identity,
    archives: BTreeMap<String, Archive>,
    removed_paths: BTreeSet<String>,
    added_count: usize,
    changed_count: usize,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Identity {
    tag: String,
    revision: String,
    header: Header,
}

impl Delta {
    pub(super) fn validate(&self, manifest: &Manifest, release: &Release) -> Result<()> {
        safe_path(&self.base.tag)?;
        ensure!(
            self.base
                .tag
                .starts_with(&format!("integrated-{}-", manifest.header.source_region))
                && !self.base.tag.contains('/')
                && self.base.tag != manifest.tag
                && self.base.header.schema_version == manifest.header.schema_version
                && self.base.header.source_region == manifest.header.source_region,
            "差分の基準版が不正です"
        );
        validate_revision(&self.base.revision)?;
        for (folder, archive) in &self.archives {
            ensure!(
                manifest.archives.contains_key(folder),
                "対応する完全ZIPがありません"
            );
            validate_archive(release, folder, archive, "delta-")?;
        }
        let count = self
            .archives
            .values()
            .map(|archive| archive.file_count)
            .sum();
        ensure!(
            self.added_count.checked_add(self.changed_count) == Some(count),
            "差分ZIPの追加・変更件数が一致しません"
        );
        for path in &self.removed_paths {
            zip_path(path)?;
            ensure!(
                path.contains('/'),
                "削除対象にフォルダ名しかありません: {path}"
            );
        }
        Ok(())
    }
}

pub(super) struct Base {
    directory: PathBuf,
    installed: Installed,
}

impl Base {
    pub(super) fn open(
        directory: &Path,
        target: &Manifest,
        progress: &impl Fn(String),
    ) -> Option<Self> {
        let identity = &target.delta.as_ref()?.base;
        let base = directory.join(&identity.tag);
        let verified = (|| -> Result<Installed> {
            ensure!(
                base.canonicalize()?.parent() == Some(&directory.canonicalize()?),
                "原本保存先が不正です"
            );
            let cached = installed(&base)?;
            let manifest = &cached.release.manifest;
            ensure!(
                manifest.tag == identity.tag
                    && manifest.revision == identity.revision
                    && manifest.header == identity.header,
                "差分の基準版と保存済みの版が一致しません"
            );
            validate_manifest(
                manifest,
                &cached.release.release,
                &identity.header.source_region,
            )?;
            Ok(cached)
        })();
        match verified {
            Ok(installed) => Some(Self {
                directory: base,
                installed,
            }),
            Err(_) => {
                if base.exists() {
                    progress(format!(
                        "差分の基準版を確認できないため完全ZIPを使用: {}",
                        identity.tag
                    ));
                }
                None
            }
        }
    }

    pub(super) fn reconstruct(
        &self,
        data: &DataRelease,
        folder: &str,
        target: &Archive,
        pending: &Path,
        downloads: &Path,
        progress: &impl Fn(String),
    ) -> Result<Option<BTreeMap<String, Descriptor>>> {
        let Some(base) = self.installed.release.manifest.archives.get(folder) else {
            return Ok(None);
        };
        let delta = data
            .manifest
            .delta
            .as_ref()
            .context("差分の定義がありません")?;
        let unchanged = base.sha256 == target.sha256;
        let prefix = format!("{folder}/");
        let has_removals = delta
            .removed_paths
            .range(prefix.clone()..)
            .next()
            .is_some_and(|path| path.starts_with(&prefix));
        let archive = delta
            .archives
            .get(folder)
            .filter(|archive| archive.file_count != 0);
        if !unchanged && archive.is_none() && !has_removals {
            return Ok(None);
        }
        let files = if let Some(archive) = archive.filter(|_| !unchanged) {
            progress(format!("差分ZIP: {}", archive.file));
            install_archive(&data.release, archive, folder, pending, downloads, progress)?
        } else {
            BTreeMap::new()
        };
        progress(format!("保存済み原本を再利用: {folder}"));
        let removed = (!unchanged).then_some(&delta.removed_paths);
        let result = self
            .reuse_files(&prefix, pending, files, removed)
            .and_then(|files| {
                check_folder(&files, target, folder)?;
                Ok(files)
            });
        match result {
            Ok(files) => Ok(Some(files)),
            Err(error) => {
                progress(format!(
                    "差分を適用できないため完全ZIPを使用: {folder} ({error})"
                ));
                let directory = pending.join(folder);
                if directory.exists() {
                    fs::remove_dir_all(directory)?;
                }
                Ok(None)
            }
        }
    }

    fn reuse_files(
        &self,
        prefix: &str,
        pending: &Path,
        mut files: BTreeMap<String, Descriptor>,
        removed: Option<&BTreeSet<String>>,
    ) -> Result<BTreeMap<String, Descriptor>> {
        let mut paths = files
            .keys()
            .map(|path| path.to_lowercase())
            .collect::<BTreeSet<_>>();
        let mut retained = Vec::new();
        for (path, info) in self
            .installed
            .files
            .range(prefix.to_owned()..)
            .take_while(|(path, _)| path.starts_with(prefix))
        {
            if removed.is_some_and(|removed| removed.contains(path)) {
                ensure!(
                    !files.contains_key(path),
                    "同じファイルを追加と削除に指定しています: {path}"
                );
                continue;
            }
            if files.contains_key(path) {
                continue;
            }
            zip_path(path)?;
            ensure!(
                info.path == *path && paths.insert(path.to_lowercase()),
                "基準版のパスが不正または重複しています: {path}"
            );
            retained.push((path, info));
        }
        if !retained.is_empty() {
            let workers = std::thread::available_parallelism()?.get().min(8);
            let batch = retained.len().div_ceil(workers);
            std::thread::scope(|scope| -> Result<()> {
                let jobs = retained
                    .chunks(batch)
                    .map(|group| scope.spawn(move || self.stage_retained(pending, group)))
                    .collect::<Vec<_>>();
                for job in jobs {
                    job.join()
                        .map_err(|_| anyhow::anyhow!("原本の検証処理が中断されました"))??;
                }
                Ok(())
            })?;
        }
        files.extend(
            retained
                .into_iter()
                .map(|(path, info)| (path.clone(), info.clone())),
        );
        Ok(files)
    }

    fn stage_retained(&self, pending: &Path, group: &[(&String, &Descriptor)]) -> Result<()> {
        let mut previous_parent = PathBuf::new();
        for &(path, info) in group {
            let source = self.directory.join(path);
            ensure!(
                source.symlink_metadata()?.is_file(),
                "基準版の原本がありません: {path}"
            );
            let destination = pending.join(path);
            let parent = destination.parent().context("展開先なし")?;
            if parent != previous_parent {
                fs::create_dir_all(parent)?;
                previous_parent = parent.to_owned();
            }
            // 公開原本は読み取り専用の運用。更新・修復はリンク先への上書きを行わない。
            if fs::hard_link(&source, &destination).is_err() {
                fs::copy(&source, &destination)?;
            }
            let (size, sha256) = file_hash(&destination)?;
            ensure!(
                size == info.size && sha256 == info.sha256,
                "基準版の原本が破損しています: {path}"
            );
        }
        Ok(())
    }
}

#[test]
fn cached_delta_adds_replaces_and_removes_without_changing_the_base() -> Result<()> {
    let root = std::env::temp_dir().join(format!("kbcs-delta-{}", std::process::id()));
    let result = (|| -> Result<()> {
        let base = root.join("base");
        let pending = root.join("pending");
        let downloads = root.join("downloads");
        fs::create_dir_all(base.join("Data"))?;
        fs::create_dir_all(&downloads)?;
        let mut originals = BTreeMap::new();
        for (name, bytes) in [
            ("Data/keep", b"stays".as_slice()),
            ("Data/change", b"old".as_slice()),
            ("Data/delete", b"unused".as_slice()),
        ] {
            fs::write(base.join(name), bytes)?;
            originals.insert(
                name.into(),
                Descriptor {
                    path: name.into(),
                    sha256: hash(bytes),
                    size: bytes.len() as u64,
                    source_kind: "integrated".into(),
                },
            );
        }
        let mut writer = zip::ZipWriter::new(std::io::Cursor::new(Vec::new()));
        for (name, bytes) in [("Data/change", b"new"), ("Data/add", b"one")] {
            writer.start_file(name, zip::write::SimpleFileOptions::default())?;
            writer.write_all(bytes)?;
        }
        let zip = writer.finish()?.into_inner();
        let zip_sha = hash(&zip);
        fs::write(downloads.join(format!("{zip_sha}.zip")), &zip)?;
        let header = Header {
            schema_version: 1,
            dataset_id: "fixture".into(),
            build_id: "fixture".into(),
            source_region: "jp".into(),
            version_code: 1,
            version_name: "1".into(),
        };
        let before = Archive {
            file: "Data.zip".into(),
            size: 1,
            sha256: "before".into(),
            file_count: 3,
            uncompressed_size: 14,
            url: String::new(),
        };
        let after = Archive {
            sha256: "after".into(),
            uncompressed_size: 11,
            ..before.clone()
        };
        let patch = Archive {
            file: "delta-Data.zip".into(),
            size: zip.len() as u64,
            sha256: zip_sha.clone(),
            file_count: 2,
            uncompressed_size: 6,
            url: String::new(),
        };
        let identity = Identity {
            tag: "integrated-jp-before".into(),
            revision: "a".repeat(40),
            header: header.clone(),
        };
        let mut release = Release {
            tag_name: identity.tag.clone(),
            published_at: String::new(),
            html_url: String::new(),
            draft: false,
            assets: Vec::new(),
        };
        let mut manifest = Manifest {
            schema_version: 1,
            header,
            tag: identity.tag.clone(),
            revision: identity.revision.clone(),
            repository: DATA_REPOSITORY.into(),
            archives: BTreeMap::from([("Data".into(), before)]),
            delta: None,
        };
        let base = Base {
            directory: base,
            installed: Installed {
                release: DataRelease {
                    release: release.clone(),
                    manifest: manifest.clone(),
                },
                files: originals,
            },
        };
        release.assets.push(Asset {
            name: patch.file.clone(),
            size: patch.size,
            browser_download_url: String::new(),
            digest: Some(format!("sha256:{zip_sha}")),
        });
        manifest.archives.insert("Data".into(), after.clone());
        manifest.delta = Some(Delta {
            base: identity,
            archives: BTreeMap::from([("Data".into(), patch)]),
            removed_paths: BTreeSet::from(["Data/delete".into()]),
            added_count: 1,
            changed_count: 1,
        });
        let data = DataRelease { release, manifest };
        let files = base
            .reconstruct(&data, "Data", &after, &pending, &downloads, &|_| {})?
            .context("差分を適用できませんでした")?;
        assert_eq!(
            files.keys().map(String::as_str).collect::<Vec<_>>(),
            ["Data/add", "Data/change", "Data/keep"]
        );
        assert_eq!(fs::read(pending.join("Data/change"))?, b"new");
        assert_eq!(fs::read(base.directory.join("Data/change"))?, b"old");
        assert_eq!(fs::read(base.directory.join("Data/delete"))?, b"unused");
        assert!(!downloads.join(format!("{zip_sha}.zip")).exists());
        Ok(())
    })();
    if root.exists() {
        fs::remove_dir_all(root)?;
    }
    result
}
