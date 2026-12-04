# 00aa3cbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aa3a38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa3/00aa3a38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-5c20dec810bce56bb14604bb686234a8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aa3cbc",
  "name": "FUN_00aa3cbc",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "85e0fa3bb8ac2b3620e665ae8a2036ba976fe297aef61da003c1fdca9975836f",
  "source_text_sha256": "85e0fa3bb8ac2b3620e665ae8a2036ba976fe297aef61da003c1fdca9975836f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aa3cbc",
        "00aa3cff"
      ]
    ],
    "bytes_sha256": "e5bc95361fe2fa967df92eedb0191b5f08c18183dea4b30bd34aa75318830207",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 575 bytes

~~~c

void FUN_00aa3cbc(undefined8 *param_1)

{
  void *__ptr;
  
                    /* try { // try from 00aa3cc8 to 00ba3ccf has its CatchHandler @ 00aa3dc0 */
  __ptr = (void *)*param_1;
  *param_1 = 0;
  if (__ptr != (void *)0x0) {
    if ((*(byte *)((long)__ptr + 8) & 1) != 0) {
      _ZdlPv(*(void **)((long)__ptr + 0x18));
    }
                    /* try { // try from 00aa3ce4 to 00ba3ce7 has its CatchHandler @ 00aa3e10 */
    _ZdlPv(__ptr);
    return;
  }
                    /* try { // try from 00aa3cfc to 00ba3cff has its CatchHandler @ 00aa3e08 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aa3cbc"></a> `00aa3cbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aa3cc0"></a> `00aa3cc0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aa3cc4"></a> `00aa3cc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aa3cc8"></a> `00aa3cc8` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00aa3ccc"></a> `00aa3ccc` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00aa3cd0"></a> `00aa3cd0` | `33 01 00 b4` | cbz x19,0x00aa3cf4 | `CONDITIONAL_JUMP`
<a id="insn-00aa3cd4"></a> `00aa3cd4` | `68 22 40 39` | ldrb w8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aa3cd8"></a> `00aa3cd8` | `68 00 00 36` | tbz w8,#0x0,0x00aa3ce4 | `CONDITIONAL_JUMP`
<a id="insn-00aa3cdc"></a> `00aa3cdc` | `60 0e 40 f9` | ldr x0,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00aa3ce0"></a> `00aa3ce0` | `40 d5 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aa3ce4"></a> `00aa3ce4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aa3ce8"></a> `00aa3ce8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aa3cec"></a> `00aa3cec` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aa3cf0"></a> `00aa3cf0` | `3c d5 06 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00aa3cf4"></a> `00aa3cf4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aa3cf8"></a> `00aa3cf8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aa3cfc"></a> `00aa3cfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aa3cbc`](#insn-00aa3cbc) 範囲 `[['00aa3cbc', '00aa3cc7']]`
  - `FALL_THROUGH` [`00aa3cc4`](#insn-00aa3cc4) → [`00aa3cc8`](#insn-00aa3cc8)
- ブロック [`00aa3cc8`](#insn-00aa3cc8) 範囲 `[['00aa3cc8', '00aa3cd3']]`
  - `CONDITIONAL_JUMP` [`00aa3cd0`](#insn-00aa3cd0) → [`00aa3cf4`](#insn-00aa3cf4)
  - `FALL_THROUGH` [`00aa3cd0`](#insn-00aa3cd0) → [`00aa3cd4`](#insn-00aa3cd4)
- ブロック [`00aa3cd4`](#insn-00aa3cd4) 範囲 `[['00aa3cd4', '00aa3cdb']]`
  - `CONDITIONAL_JUMP` [`00aa3cd8`](#insn-00aa3cd8) → [`00aa3ce4`](#insn-00aa3ce4)
  - `FALL_THROUGH` [`00aa3cd8`](#insn-00aa3cd8) → [`00aa3cdc`](#insn-00aa3cdc)
- ブロック [`00aa3cdc`](#insn-00aa3cdc) 範囲 `[['00aa3cdc', '00aa3ce3']]`
  - `FALL_THROUGH` [`00aa3ce0`](#insn-00aa3ce0) → [`00aa3ce4`](#insn-00aa3ce4)
- ブロック [`00aa3ce4`](#insn-00aa3ce4) 範囲 `[['00aa3ce4', '00aa3cf3']]`
- ブロック [`00aa3cf4`](#insn-00aa3cf4) 範囲 `[['00aa3cf4', '00aa3cfb']]`
  - `FALL_THROUGH` [`00aa3cf8`](#insn-00aa3cf8) → [`00aa3cfc`](#insn-00aa3cfc)
- ブロック [`00aa3cfc`](#insn-00aa3cfc) 範囲 `[['00aa3cfc', '00aa3cff']]`

## 命令位置別の参照

- [`00aa3cbc`](#insn-00aa3cbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cc0`](#insn-00aa3cc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cd0`](#insn-00aa3cd0) → [`00aa3cf4`](#insn-00aa3cf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cd8`](#insn-00aa3cd8) → [`00aa3ce4`](#insn-00aa3ce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3ce0`](#insn-00aa3ce0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aa3ce8`](#insn-00aa3ce8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cec`](#insn-00aa3cec) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cf0`](#insn-00aa3cf0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cf4`](#insn-00aa3cf4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa3cf8`](#insn-00aa3cf8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aa3cbc`](#insn-00aa3cbc)

~~~json
{
  "source": "00aa3cbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cc0`](#insn-00aa3cc0)

~~~json
{
  "source": "00aa3cc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cd0`](#insn-00aa3cd0)

~~~json
{
  "source": "00aa3cd0",
  "target": "00aa3cf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cd8`](#insn-00aa3cd8)

~~~json
{
  "source": "00aa3cd8",
  "target": "00aa3ce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3ce0`](#insn-00aa3ce0)

~~~json
{
  "source": "00aa3ce0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa3ce8`](#insn-00aa3ce8)

~~~json
{
  "source": "00aa3ce8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cec`](#insn-00aa3cec)

~~~json
{
  "source": "00aa3cec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cf0`](#insn-00aa3cf0)

~~~json
{
  "source": "00aa3cf0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa3cf4`](#insn-00aa3cf4)

~~~json
{
  "source": "00aa3cf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa3cf8`](#insn-00aa3cf8)

~~~json
{
  "source": "00aa3cf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
