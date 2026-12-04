# 00afbfe0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afbd5c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afbd5c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-7af953306b53f9328693e44379758614)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbfe0",
  "name": "FUN_00afbfe0",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f7465677fc97bedd3aaa4e3a7af4256d7ab8884577aa22a12cf2251d1ccde8d6",
  "source_text_sha256": "f7465677fc97bedd3aaa4e3a7af4256d7ab8884577aa22a12cf2251d1ccde8d6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbfe0",
        "00afc02b"
      ]
    ],
    "bytes_sha256": "7dab27cc2dcc96eeede05080c5c14eabe8256cfcd8f15d8900a62174bdc67ce5",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 403 bytes

~~~c

void FUN_00afbfe0(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* try { // try from 00afbfe8 to 00bfc00b has its CatchHandler @ 00afbf34 */
  lVar1 = FUN_00852654();
                    /* try { // try from 00afc00c to 00bfc023 has its CatchHandler @ 00afc718 */
  *(uint *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a30) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbfe0"></a> `00afbfe0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbfe4"></a> `00afbfe4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbfe8"></a> `00afbfe8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbfec"></a> `00afbfec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbff0"></a> `00afbff0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbff4"></a> `00afbff4` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbff8"></a> `00afbff8` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00afbffc"></a> `00afbffc` | `96 59 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afc000"></a> `00afc000` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afc004"></a> `00afc004` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afc008"></a> `00afc008` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afc00c"></a> `00afc00c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afc010"></a> `00afc010` | `09 46 89 52` | mov w9,#0x4a30 | `FALL_THROUGH`
<a id="insn-00afc014"></a> `00afc014` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afc018"></a> `00afc018` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afc01c"></a> `00afc01c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afc020"></a> `00afc020` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afc024"></a> `00afc024` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afc028"></a> `00afc028` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbfe0`](#insn-00afbfe0) 範囲 `[['00afbfe0', '00afbfe7']]`
  - `FALL_THROUGH` [`00afbfe4`](#insn-00afbfe4) → [`00afbfe8`](#insn-00afbfe8)
- ブロック [`00afbfe8`](#insn-00afbfe8) 範囲 `[['00afbfe8', '00afc00b']]`
  - `FALL_THROUGH` [`00afc008`](#insn-00afc008) → [`00afc00c`](#insn-00afc00c)
- ブロック [`00afc00c`](#insn-00afc00c) 範囲 `[['00afc00c', '00afc02b']]`

## 命令位置別の参照

- [`00afbfe0`](#insn-00afbfe0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfe4`](#insn-00afbfe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfe8`](#insn-00afbfe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbffc`](#insn-00afbffc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afc01c`](#insn-00afc01c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afc020`](#insn-00afc020) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afc024`](#insn-00afc024) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbfe0`](#insn-00afbfe0)

~~~json
{
  "source": "00afbfe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfe4`](#insn-00afbfe4)

~~~json
{
  "source": "00afbfe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfe8`](#insn-00afbfe8)

~~~json
{
  "source": "00afbfe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbffc`](#insn-00afbffc)

~~~json
{
  "source": "00afbffc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afc01c`](#insn-00afc01c)

~~~json
{
  "source": "00afc01c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afc020`](#insn-00afc020)

~~~json
{
  "source": "00afc020",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afc024`](#insn-00afc024)

~~~json
{
  "source": "00afc024",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
