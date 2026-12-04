# 008fbebc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008fbb54`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008fb/008fbb54.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0007.md#compare-6347d716ff03ad7986f15b749a69fdd5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008fbebc",
  "name": "FUN_008fbebc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c6faaca4caf84a3eb4ec5a555b1bb33f19d6275d013f551d3782034c3640aff2",
  "source_text_sha256": "c6faaca4caf84a3eb4ec5a555b1bb33f19d6275d013f551d3782034c3640aff2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008fbebc",
        "008fbedf"
      ]
    ],
    "bytes_sha256": "7d0eb6d072e9681a6d346cb3027c90db6c69efe093b2859f75d0581fc34cae22",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 232 bytes

~~~c

void FUN_008fbebc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c86d28;
                    /* try { // try from 008fbedc to 009fbee7 has its CatchHandler @ 008fbf78 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008fbebc"></a> `008fbebc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-008fbec0"></a> `008fbec0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008fbec4"></a> `008fbec4` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-008fbec8"></a> `008fbec8` | `be 74 0d 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-008fbecc"></a> `008fbecc` | `48 1c 00 f0` | adrp x8,0xc86000 | `FALL_THROUGH`
<a id="insn-008fbed0"></a> `008fbed0` | `08 a1 34 91` | add x8,x8,#0xd28 | `FALL_THROUGH`
<a id="insn-008fbed4"></a> `008fbed4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-008fbed8"></a> `008fbed8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-008fbedc"></a> `008fbedc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008fbebc`](#insn-008fbebc) 範囲 `[['008fbebc', '008fbedb']]`
  - `FALL_THROUGH` [`008fbed8`](#insn-008fbed8) → [`008fbedc`](#insn-008fbedc)
- ブロック [`008fbedc`](#insn-008fbedc) 範囲 `[['008fbedc', '008fbedf']]`

## 命令位置別の参照

- [`008fbebc`](#insn-008fbebc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fbec8`](#insn-008fbec8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`008fbed4`](#insn-008fbed4) → `00c86d28`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`008fbed8`](#insn-008fbed8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008fbebc`](#insn-008fbebc)

~~~json
{
  "source": "008fbebc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fbec8`](#insn-008fbec8)

~~~json
{
  "source": "008fbec8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fbed4`](#insn-008fbed4)

~~~json
{
  "source": "008fbed4",
  "target": "00c86d28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c86d28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`008fbed8`](#insn-008fbed8)

~~~json
{
  "source": "008fbed8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
