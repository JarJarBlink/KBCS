# 00afacc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afaa44`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afa/00afaa44.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-01cec92aa3731d57957d858a55ca3288)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afacc8",
  "name": "FUN_00afacc8",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "931422d0a58b1dde6eccb25ae54f5101a483523b100248e85614e4d597b09cfc",
  "source_text_sha256": "931422d0a58b1dde6eccb25ae54f5101a483523b100248e85614e4d597b09cfc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afacc8",
        "00afad37"
      ]
    ],
    "bytes_sha256": "e490ca7b5b36380879107b4b413dd6f11521dd9a7f57736474606c2150f47b4c",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0070ee70](../0070e/0070ee70.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 482 bytes

~~~c

bool FUN_00afacc8(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00852654();
  uVar3 = FUN_005e7820(lVar2 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00852654();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84b4c) != 0;
  }
                    /* try { // try from 00afad30 to 00bfad3b has its CatchHandler @ 00afafe0 */
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afacc8"></a> `00afacc8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afaccc"></a> `00afaccc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afacd0"></a> `00afacd0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afacd4"></a> `00afacd4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afacd8"></a> `00afacd8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afacdc"></a> `00afacdc` | `5e 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00aface0"></a> `00aface0` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00aface4"></a> `00aface4` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00aface8"></a> `00aface8` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afacec"></a> `00afacec` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afacf0"></a> `00afacf0` | `cc b2 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afacf4"></a> `00afacf4` | `60 00 00 37` | tbnz w0,#0x0,0x00afad00 | `CONDITIONAL_JUMP`
<a id="insn-00afacf8"></a> `00afacf8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afacfc"></a> `00afacfc` | `0c 00 00 14` | b 0x00afad2c | `UNCONDITIONAL_JUMP`
<a id="insn-00afad00"></a> `00afad00` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afad04"></a> `00afad04` | `54 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afad08"></a> `00afad08` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afad0c"></a> `00afad0c` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afad10"></a> `00afad10` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afad14"></a> `00afad14` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afad18"></a> `00afad18` | `89 69 89 52` | mov w9,#0x4b4c | `FALL_THROUGH`
<a id="insn-00afad1c"></a> `00afad1c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afad20"></a> `00afad20` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afad24"></a> `00afad24` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afad28"></a> `00afad28` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afad2c"></a> `00afad2c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afad30"></a> `00afad30` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afad34"></a> `00afad34` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afacc8`](#insn-00afacc8) 範囲 `[['00afacc8', '00afacf7']]`
  - `CONDITIONAL_JUMP` [`00afacf4`](#insn-00afacf4) → [`00afad00`](#insn-00afad00)
  - `FALL_THROUGH` [`00afacf4`](#insn-00afacf4) → [`00afacf8`](#insn-00afacf8)
- ブロック [`00afacf8`](#insn-00afacf8) 範囲 `[['00afacf8', '00afacff']]`
  - `UNCONDITIONAL_JUMP` [`00afacfc`](#insn-00afacfc) → [`00afad2c`](#insn-00afad2c)
- ブロック [`00afad00`](#insn-00afad00) 範囲 `[['00afad00', '00afad2b']]`
  - `FALL_THROUGH` [`00afad28`](#insn-00afad28) → [`00afad2c`](#insn-00afad2c)
- ブロック [`00afad2c`](#insn-00afad2c) 範囲 `[['00afad2c', '00afad2f']]`
  - `FALL_THROUGH` [`00afad2c`](#insn-00afad2c) → [`00afad30`](#insn-00afad30)
- ブロック [`00afad30`](#insn-00afad30) 範囲 `[['00afad30', '00afad37']]`

## 命令位置別の参照

- [`00afacc8`](#insn-00afacc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaccc`](#insn-00afaccc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afacdc`](#insn-00afacdc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afacf0`](#insn-00afacf0) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afacf4`](#insn-00afacf4) → [`00afad00`](#insn-00afad00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afacfc`](#insn-00afacfc) → [`00afad2c`](#insn-00afad2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afad04`](#insn-00afad04) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afad2c`](#insn-00afad2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afad30`](#insn-00afad30) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afacc8`](#insn-00afacc8)

~~~json
{
  "source": "00afacc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaccc`](#insn-00afaccc)

~~~json
{
  "source": "00afaccc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afacdc`](#insn-00afacdc)

~~~json
{
  "source": "00afacdc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afacf0`](#insn-00afacf0)

~~~json
{
  "source": "00afacf0",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afacf4`](#insn-00afacf4)

~~~json
{
  "source": "00afacf4",
  "target": "00afad00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afacfc`](#insn-00afacfc)

~~~json
{
  "source": "00afacfc",
  "target": "00afad2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afad04`](#insn-00afad04)

~~~json
{
  "source": "00afad04",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afad2c`](#insn-00afad2c)

~~~json
{
  "source": "00afad2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afad30`](#insn-00afad30)

~~~json
{
  "source": "00afad30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
