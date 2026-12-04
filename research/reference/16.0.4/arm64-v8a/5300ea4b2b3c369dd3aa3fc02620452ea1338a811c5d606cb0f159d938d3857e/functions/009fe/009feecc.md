# 009feecc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009feb64`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feb64.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0060.md#compare-71801a0611b0731212a868d49265f701)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009feecc",
  "name": "FUN_009feecc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "690a18faec5e6a657c3f1e90b67c0d4464412aaeee61d3156f66bcf81d57d7b3",
  "source_text_sha256": "690a18faec5e6a657c3f1e90b67c0d4464412aaeee61d3156f66bcf81d57d7b3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009feecc",
        "009feedf"
      ]
    ],
    "bytes_sha256": "50c580468c4c42af0c95e58e35e2c70921d6dd9c0ef43d3f6dfdb9e1acb74fcc",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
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

## 疑似コード / UTF-8 283 bytes

~~~c

void FUN_009feecc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *(undefined8 *)(param_1 + 8);
                    /* try { // try from 009feed4 to 00afeedf has its CatchHandler @ 009ff804 */
  *param_2 = &PTR_FUN_00c8b9d0;
  param_2[1] = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009feecc"></a> `009feecc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-009feed0"></a> `009feed0` | `69 14 00 b0` | adrp x9,0xc8b000 | `FALL_THROUGH`
<a id="insn-009feed4"></a> `009feed4` | `29 41 27 91` | add x9,x9,#0x9d0 | `FALL_THROUGH`
<a id="insn-009feed8"></a> `009feed8` | `29 20 00 a9` | stp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-009feedc"></a> `009feedc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009feecc`](#insn-009feecc) 範囲 `[['009feecc', '009feed3']]`
  - `FALL_THROUGH` [`009feed0`](#insn-009feed0) → [`009feed4`](#insn-009feed4)
- ブロック [`009feed4`](#insn-009feed4) 範囲 `[['009feed4', '009feedf']]`

## 命令位置別の参照

- [`009feed8`](#insn-009feed8) → `00c8b9d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009feed8`](#insn-009feed8)

~~~json
{
  "source": "009feed8",
  "target": "00c8b9d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8b9d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
