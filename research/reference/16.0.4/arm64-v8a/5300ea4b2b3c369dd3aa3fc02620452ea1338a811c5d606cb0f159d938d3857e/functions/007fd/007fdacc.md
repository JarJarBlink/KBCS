# 007fdacc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0051.md#review-21d567f95ae7fa7467a268f84a402f86)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fdacc",
  "name": "FUN_007fdacc",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ce9ed22637a6a00d9de30e1d3caef5ac3422a864539a5f3f962d12d98ef0ff9e",
  "source_text_sha256": "ce9ed22637a6a00d9de30e1d3caef5ac3422a864539a5f3f962d12d98ef0ff9e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fdacc",
        "007fdad7"
      ]
    ],
    "bytes_sha256": "eea7cd5fa3cf00959d1030fa74e1c37f046cc3b7afd50d80ccbc5be8744f7e2e",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 121 bytes

~~~c

pointer_____offset_0x10___ * FUN_007fdacc(void)

{
  return &PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c7e8c0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fdacc"></a> `007fdacc` | `00 24 00 b0` | adrp x0,0xc7e000 | `FALL_THROUGH`
<a id="insn-007fdad0"></a> `007fdad0` | `00 00 23 91` | add x0,x0,#0x8c0 | `FALL_THROUGH`
<a id="insn-007fdad4"></a> `007fdad4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fdacc`](#insn-007fdacc) 範囲 `[['007fdacc', '007fdad7']]`

## 命令位置別の参照

- [`007fdad0`](#insn-007fdad0) → `00c7e8c0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fdad0`](#insn-007fdad0)

~~~json
{
  "source": "007fdad0",
  "target": "00c7e8c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7e8c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
