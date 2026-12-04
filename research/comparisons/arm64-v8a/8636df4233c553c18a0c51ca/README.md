# ネイティブ関数のバージョン間追跡

[追跡SQLite](https://github.com/sinsuirakv0/KBCS/releases/download/native-analysis-16.0.4-arm64-v8a-4354c9d872fdec97/native-tracking-9c6a87134536a51262323e2b.sqlite.gz) · [集計と出典](summary.json)

SQLite SHA-256 `ad3a37cf1055d9f4fa7782fe39f088fb2bcb731d17c14ed1a68ba1040102c8cf`

関係は根拠付きの推定です。変更候補は検査範囲と合わせて読みます。
構造とP-codeの一致だけで実行時の挙動は確定しません。

## 連続版の比較

- [v16.0.2 → v16.0.3](0-1/README.md)
- [v16.0.3 → v16.0.4](1-2/README.md)

## 3版経路の検証

直接経路は検証に用います。一致した経路も共通の解析器に依存します。

~~~json
{
  "consistent": 22493,
  "gap_candidate": 159,
  "partial": 279,
  "temporary_change_candidate": 6
}
~~~


[矛盾・再登場・一時変化候補](cycles/README.md)
