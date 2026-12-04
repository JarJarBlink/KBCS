# 008acbfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008ac894`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ac/008ac894.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0006.md#compare-b3fca61f86f42ad727e5be958c926986)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008acbfc",
  "name": "FUN_008acbfc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bdfad11d43f34a414e1c477dc1152e7b80b62cde8850149103ac31b6909d1c25",
  "source_text_sha256": "bdfad11d43f34a414e1c477dc1152e7b80b62cde8850149103ac31b6909d1c25",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008acbfc",
        "008acc33"
      ]
    ],
    "bytes_sha256": "7f73e74bbc64567f15b0dd9beb16769076197b8d412b03be55339136bf7346f3",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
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

## 疑似コード / UTF-8 656 bytes

~~~c

void FUN_008acbfc(long param_1)

{
  undefined8 *puVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  
  puVar1 = (undefined8 *)_Znwm(0x18);
  uVar3 = *(undefined8 *)(param_1 + 0x10);
  uVar2 = *(undefined8 *)(param_1 + 8);
  *puVar1 = &PTR_FUN_00c847d0;
                    /* catch() { ... } // from try @ 008acb9c with catch @ 008acc24 */
  puVar1[2] = uVar3;
  puVar1[1] = uVar2;
                    /* catch() { ... } // from try @ 008acb00 with catch @ 008acc28 */
                    /* catch() { ... } // from try @ 008acb50 with catch @ 008acc2c */
                    /* catch() { ... } // from try @ 008acaf0 with catch @ 008acc30 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008acbfc"></a> `008acbfc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-008acc00"></a> `008acc00` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008acc04"></a> `008acc04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008acc08"></a> `008acc08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008acc0c"></a> `008acc0c` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-008acc10"></a> `008acc10` | `6c b1 0e 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-008acc14"></a> `008acc14` | `60 82 c0 3c` | ldur q0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008acc18"></a> `008acc18` | `c8 1e 00 90` | adrp x8,0xc84000 | `FALL_THROUGH`
<a id="insn-008acc1c"></a> `008acc1c` | `08 41 1f 91` | add x8,x8,#0x7d0 | `FALL_THROUGH`
<a id="insn-008acc20"></a> `008acc20` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-008acc24"></a> `008acc24` | `00 80 80 3c` | stur q0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-008acc28"></a> `008acc28` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008acc2c"></a> `008acc2c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-008acc30"></a> `008acc30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008acbfc`](#insn-008acbfc) 範囲 `[['008acbfc', '008acc23']]`
  - `FALL_THROUGH` [`008acc20`](#insn-008acc20) → [`008acc24`](#insn-008acc24)
- ブロック [`008acc24`](#insn-008acc24) 範囲 `[['008acc24', '008acc27']]`
  - `FALL_THROUGH` [`008acc24`](#insn-008acc24) → [`008acc28`](#insn-008acc28)
- ブロック [`008acc28`](#insn-008acc28) 範囲 `[['008acc28', '008acc2b']]`
  - `FALL_THROUGH` [`008acc28`](#insn-008acc28) → [`008acc2c`](#insn-008acc2c)
- ブロック [`008acc2c`](#insn-008acc2c) 範囲 `[['008acc2c', '008acc2f']]`
  - `FALL_THROUGH` [`008acc2c`](#insn-008acc2c) → [`008acc30`](#insn-008acc30)
- ブロック [`008acc30`](#insn-008acc30) 範囲 `[['008acc30', '008acc33']]`

## 命令位置別の参照

- [`008acbfc`](#insn-008acbfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008acc00`](#insn-008acc00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008acc10`](#insn-008acc10) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`008acc20`](#insn-008acc20) → `00c847d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`008acc28`](#insn-008acc28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008acc2c`](#insn-008acc2c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008acbfc`](#insn-008acbfc)

~~~json
{
  "source": "008acbfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008acc00`](#insn-008acc00)

~~~json
{
  "source": "008acc00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008acc10`](#insn-008acc10)

~~~json
{
  "source": "008acc10",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008acc20`](#insn-008acc20)

~~~json
{
  "source": "008acc20",
  "target": "00c847d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c847d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`008acc28`](#insn-008acc28)

~~~json
{
  "source": "008acc28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008acc2c`](#insn-008acc2c)

~~~json
{
  "source": "008acc2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
