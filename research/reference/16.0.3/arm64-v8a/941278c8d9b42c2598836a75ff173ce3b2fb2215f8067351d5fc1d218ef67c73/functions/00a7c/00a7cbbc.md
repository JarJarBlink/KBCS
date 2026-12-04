# 00a7cbbc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00a7bbc8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00a7b/00a7bbc8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/alignment_unresolved-0010.md#compare-c0af65829e449a4eb6875e212b1e5d89)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a7ce40`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7c/00a7ce40.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0007.md#compare-250383f7adaae4dfb65e34329481ffb5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a7cbbc",
  "name": "FUN_00a7cbbc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b26ff3cc98588af2890555e44b76b6bb81f06734b55719712999ba08db148be5",
  "source_text_sha256": "b26ff3cc98588af2890555e44b76b6bb81f06734b55719712999ba08db148be5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00a7cbbc",
        "00a7cbcf"
      ]
    ],
    "bytes_sha256": "af0799c32dc9808d4fc0326b097a16d1a55f71b53ca5597b170edafd3ff7b0bb",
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

## 疑似コード / UTF-8 380 bytes

~~~c

void FUN_00a7cbbc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *(undefined8 *)(param_1 + 8);
                    /* try { // try from 00a7cbc0 to 00b7cbc7 has its CatchHandler @ 00a7d390 */
                    /* try { // try from 00a7cbc8 to 00b7cbe7 has its CatchHandler @ 00a7d408 */
  *param_2 = &PTR_FUN_00c8caa0;
  param_2[1] = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a7cbbc"></a> `00a7cbbc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00a7cbc0"></a> `00a7cbc0` | `89 10 00 90` | adrp x9,0xc8c000 | `FALL_THROUGH`
<a id="insn-00a7cbc4"></a> `00a7cbc4` | `29 81 2a 91` | add x9,x9,#0xaa0 | `FALL_THROUGH`
<a id="insn-00a7cbc8"></a> `00a7cbc8` | `29 20 00 a9` | stp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-00a7cbcc"></a> `00a7cbcc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a7cbbc`](#insn-00a7cbbc) 範囲 `[['00a7cbbc', '00a7cbbf']]`
  - `FALL_THROUGH` [`00a7cbbc`](#insn-00a7cbbc) → [`00a7cbc0`](#insn-00a7cbc0)
- ブロック [`00a7cbc0`](#insn-00a7cbc0) 範囲 `[['00a7cbc0', '00a7cbc7']]`
  - `FALL_THROUGH` [`00a7cbc4`](#insn-00a7cbc4) → [`00a7cbc8`](#insn-00a7cbc8)
- ブロック [`00a7cbc8`](#insn-00a7cbc8) 範囲 `[['00a7cbc8', '00a7cbcf']]`

## 命令位置別の参照

- [`00a7cbc8`](#insn-00a7cbc8) → `00c8caa0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a7cbc8`](#insn-00a7cbc8)

~~~json
{
  "source": "00a7cbc8",
  "target": "00c8caa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8caa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
