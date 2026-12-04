# 006fddbc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 要確認
  - [v16.0.2 → v16.0.3 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/review-0060.md#review-10e15672a50e79c6c85d11feb41fd72b)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0017.md#review-10e15672a50e79c6c85d11feb41fd72b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006fddbc",
  "name": "FUN_006fddbc",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "96a32683199ad215da0b56f3707b13ccb38c4993b8e71de818a039e9a7ddd3d0",
  "source_text_sha256": "96a32683199ad215da0b56f3707b13ccb38c4993b8e71de818a039e9a7ddd3d0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "006fddbc",
        "006fddc7"
      ]
    ],
    "bytes_sha256": "ec3630c8d99542f81630c4766a518b531d3727057437ef342429f645f80ef0a4",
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

pointer_____offset_0x10___ * FUN_006fddbc(void)

{
  return &PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c77d98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006fddbc"></a> `006fddbc` | `c0 2b 00 d0` | adrp x0,0xc77000 | `FALL_THROUGH`
<a id="insn-006fddc0"></a> `006fddc0` | `00 60 36 91` | add x0,x0,#0xd98 | `FALL_THROUGH`
<a id="insn-006fddc4"></a> `006fddc4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006fddbc`](#insn-006fddbc) 範囲 `[['006fddbc', '006fddc7']]`

## 命令位置別の参照

- [`006fddc0`](#insn-006fddc0) → `00c77d98`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006fddc0`](#insn-006fddc0)

~~~json
{
  "source": "006fddc0",
  "target": "00c77d98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c77d98",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
