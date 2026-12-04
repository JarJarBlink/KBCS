# 00afabe8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afa964`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afa/00afa964.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-d9635041da204a47e278c1cffbf0e81b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afabe8",
  "name": "FUN_00afabe8",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f810571b9ca5d5b2d46795d86d43a9687b5cf6c811829164b4f542efca46f1e",
  "source_text_sha256": "0f810571b9ca5d5b2d46795d86d43a9687b5cf6c811829164b4f542efca46f1e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afabe8",
        "00afac57"
      ]
    ],
    "bytes_sha256": "b6b03e06b1fb3fc141fb29aed758259b2cbd03433ba56e0f788b97ff760a526e",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00711e04](../00711/00711e04.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 579 bytes

~~~c

bool FUN_00afabe8(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00852654();
  uVar3 = FUN_005e7820(lVar2 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
                    /* try { // try from 00afac1c to 00bfac23 has its CatchHandler @ 00afafb0 */
  }
  else {
                    /* try { // try from 00afac24 to 00bfacab has its CatchHandler @ 00afab84 */
    lVar2 = FUN_00852654();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84b48) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afabe8"></a> `00afabe8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afabec"></a> `00afabec` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afabf0"></a> `00afabf0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afabf4"></a> `00afabf4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afabf8"></a> `00afabf8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afabfc"></a> `00afabfc` | `96 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afac00"></a> `00afac00` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afac04"></a> `00afac04` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afac08"></a> `00afac08` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac0c"></a> `00afac0c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afac10"></a> `00afac10` | `04 b3 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afac14"></a> `00afac14` | `60 00 00 37` | tbnz w0,#0x0,0x00afac20 | `CONDITIONAL_JUMP`
<a id="insn-00afac18"></a> `00afac18` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afac1c"></a> `00afac1c` | `0c 00 00 14` | b 0x00afac4c | `UNCONDITIONAL_JUMP`
<a id="insn-00afac20"></a> `00afac20` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afac24"></a> `00afac24` | `8c 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afac28"></a> `00afac28` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afac2c"></a> `00afac2c` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afac30"></a> `00afac30` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac34"></a> `00afac34` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afac38"></a> `00afac38` | `09 69 89 52` | mov w9,#0x4b48 | `FALL_THROUGH`
<a id="insn-00afac3c"></a> `00afac3c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afac40"></a> `00afac40` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afac44"></a> `00afac44` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afac48"></a> `00afac48` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afac4c"></a> `00afac4c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afac50"></a> `00afac50` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afac54"></a> `00afac54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afabe8`](#insn-00afabe8) 範囲 `[['00afabe8', '00afac17']]`
  - `CONDITIONAL_JUMP` [`00afac14`](#insn-00afac14) → [`00afac20`](#insn-00afac20)
  - `FALL_THROUGH` [`00afac14`](#insn-00afac14) → [`00afac18`](#insn-00afac18)
- ブロック [`00afac18`](#insn-00afac18) 範囲 `[['00afac18', '00afac1b']]`
  - `FALL_THROUGH` [`00afac18`](#insn-00afac18) → [`00afac1c`](#insn-00afac1c)
- ブロック [`00afac1c`](#insn-00afac1c) 範囲 `[['00afac1c', '00afac1f']]`
  - `UNCONDITIONAL_JUMP` [`00afac1c`](#insn-00afac1c) → [`00afac4c`](#insn-00afac4c)
- ブロック [`00afac20`](#insn-00afac20) 範囲 `[['00afac20', '00afac23']]`
  - `FALL_THROUGH` [`00afac20`](#insn-00afac20) → [`00afac24`](#insn-00afac24)
- ブロック [`00afac24`](#insn-00afac24) 範囲 `[['00afac24', '00afac4b']]`
  - `FALL_THROUGH` [`00afac48`](#insn-00afac48) → [`00afac4c`](#insn-00afac4c)
- ブロック [`00afac4c`](#insn-00afac4c) 範囲 `[['00afac4c', '00afac57']]`

## 命令位置別の参照

- [`00afabe8`](#insn-00afabe8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabec`](#insn-00afabec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabfc`](#insn-00afabfc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afac10`](#insn-00afac10) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afac14`](#insn-00afac14) → [`00afac20`](#insn-00afac20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac1c`](#insn-00afac1c) → [`00afac4c`](#insn-00afac4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac24`](#insn-00afac24) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afac4c`](#insn-00afac4c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac50`](#insn-00afac50) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afabe8`](#insn-00afabe8)

~~~json
{
  "source": "00afabe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabec`](#insn-00afabec)

~~~json
{
  "source": "00afabec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabfc`](#insn-00afabfc)

~~~json
{
  "source": "00afabfc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac10`](#insn-00afac10)

~~~json
{
  "source": "00afac10",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac14`](#insn-00afac14)

~~~json
{
  "source": "00afac14",
  "target": "00afac20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac1c`](#insn-00afac1c)

~~~json
{
  "source": "00afac1c",
  "target": "00afac4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac24`](#insn-00afac24)

~~~json
{
  "source": "00afac24",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac4c`](#insn-00afac4c)

~~~json
{
  "source": "00afac4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac50`](#insn-00afac50)

~~~json
{
  "source": "00afac50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
