# 007fedbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0051.md#review-1505d0667d792dce828776a411ba85f7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fedbc",
  "name": "FUN_007fedbc",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f370baad7d840db508848e46ba27f69c125da75df1697d298b99b5cd38af9daf",
  "source_text_sha256": "f370baad7d840db508848e46ba27f69c125da75df1697d298b99b5cd38af9daf",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fedbc",
        "007fedc7"
      ]
    ],
    "bytes_sha256": "ef0b56dd3463d8b2f6c1485a4919b164c635d8884d5a9768f3c0d83c1a6204ab",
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

pointer_____offset_0x10___ * FUN_007fedbc(void)

{
  return &PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c7eea0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fedbc"></a> `007fedbc` | `00 24 00 90` | adrp x0,0xc7e000 | `FALL_THROUGH`
<a id="insn-007fedc0"></a> `007fedc0` | `00 80 3a 91` | add x0,x0,#0xea0 | `FALL_THROUGH`
<a id="insn-007fedc4"></a> `007fedc4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fedbc`](#insn-007fedbc) 範囲 `[['007fedbc', '007fedc7']]`

## 命令位置別の参照

- [`007fedc0`](#insn-007fedc0) → `00c7eea0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fedc0`](#insn-007fedc0)

~~~json
{
  "source": "007fedc0",
  "target": "00c7eea0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7eea0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
