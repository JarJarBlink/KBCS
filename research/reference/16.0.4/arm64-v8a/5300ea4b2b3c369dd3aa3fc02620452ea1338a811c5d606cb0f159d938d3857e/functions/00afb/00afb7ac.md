# 00afb7ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afb528`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afb528.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0009.md#compare-6f565cf13ec834aaae5b98c663e01032)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afb7ac",
  "name": "FUN_00afb7ac",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c236cbc86c514b42ddf77e3a7535cb32be284b0d7d260e98d679d5a8b9ded578",
  "source_text_sha256": "c236cbc86c514b42ddf77e3a7535cb32be284b0d7d260e98d679d5a8b9ded578",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afb7ac",
        "00afb81b"
      ]
    ],
    "bytes_sha256": "762cd96716b10cc8618b8caf6ba2ba08a75bf3051fa631cc955865b080822316",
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
- [00711e04](../00711/00711e04.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 482 bytes

~~~c

bool FUN_00afb7ac(int param_1,int param_2)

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
                    /* try { // try from 00afb7fc to 00bfb7ff has its CatchHandler @ 00afbe74 */
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84c04) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afb7ac"></a> `00afb7ac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afb7b0"></a> `00afb7b0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb7b4"></a> `00afb7b4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afb7b8"></a> `00afb7b8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afb7bc"></a> `00afb7bc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afb7c0"></a> `00afb7c0` | `a5 5b f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afb7c4"></a> `00afb7c4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afb7c8"></a> `00afb7c8` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afb7cc"></a> `00afb7cc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb7d0"></a> `00afb7d0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afb7d4"></a> `00afb7d4` | `13 b0 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afb7d8"></a> `00afb7d8` | `60 00 00 37` | tbnz w0,#0x0,0x00afb7e4 | `CONDITIONAL_JUMP`
<a id="insn-00afb7dc"></a> `00afb7dc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afb7e0"></a> `00afb7e0` | `0c 00 00 14` | b 0x00afb810 | `UNCONDITIONAL_JUMP`
<a id="insn-00afb7e4"></a> `00afb7e4` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afb7e8"></a> `00afb7e8` | `9b 5b f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afb7ec"></a> `00afb7ec` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afb7f0"></a> `00afb7f0` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afb7f4"></a> `00afb7f4` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb7f8"></a> `00afb7f8` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afb7fc"></a> `00afb7fc` | `89 80 89 52` | mov w9,#0x4c04 | `FALL_THROUGH`
<a id="insn-00afb800"></a> `00afb800` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afb804"></a> `00afb804` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afb808"></a> `00afb808` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afb80c"></a> `00afb80c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afb810"></a> `00afb810` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb814"></a> `00afb814` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afb818"></a> `00afb818` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afb7ac`](#insn-00afb7ac) 範囲 `[['00afb7ac', '00afb7db']]`
  - `CONDITIONAL_JUMP` [`00afb7d8`](#insn-00afb7d8) → [`00afb7e4`](#insn-00afb7e4)
  - `FALL_THROUGH` [`00afb7d8`](#insn-00afb7d8) → [`00afb7dc`](#insn-00afb7dc)
- ブロック [`00afb7dc`](#insn-00afb7dc) 範囲 `[['00afb7dc', '00afb7e3']]`
  - `UNCONDITIONAL_JUMP` [`00afb7e0`](#insn-00afb7e0) → [`00afb810`](#insn-00afb810)
- ブロック [`00afb7e4`](#insn-00afb7e4) 範囲 `[['00afb7e4', '00afb7fb']]`
  - `FALL_THROUGH` [`00afb7f8`](#insn-00afb7f8) → [`00afb7fc`](#insn-00afb7fc)
- ブロック [`00afb7fc`](#insn-00afb7fc) 範囲 `[['00afb7fc', '00afb80f']]`
  - `FALL_THROUGH` [`00afb80c`](#insn-00afb80c) → [`00afb810`](#insn-00afb810)
- ブロック [`00afb810`](#insn-00afb810) 範囲 `[['00afb810', '00afb81b']]`

## 命令位置別の参照

- [`00afb7ac`](#insn-00afb7ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb7b0`](#insn-00afb7b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb7c0`](#insn-00afb7c0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afb7d4`](#insn-00afb7d4) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afb7d8`](#insn-00afb7d8) → [`00afb7e4`](#insn-00afb7e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb7e0`](#insn-00afb7e0) → [`00afb810`](#insn-00afb810) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb7e8`](#insn-00afb7e8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afb810`](#insn-00afb810) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb814`](#insn-00afb814) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afb7ac`](#insn-00afb7ac)

~~~json
{
  "source": "00afb7ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb7b0`](#insn-00afb7b0)

~~~json
{
  "source": "00afb7b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb7c0`](#insn-00afb7c0)

~~~json
{
  "source": "00afb7c0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb7d4`](#insn-00afb7d4)

~~~json
{
  "source": "00afb7d4",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb7d8`](#insn-00afb7d8)

~~~json
{
  "source": "00afb7d8",
  "target": "00afb7e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb7e0`](#insn-00afb7e0)

~~~json
{
  "source": "00afb7e0",
  "target": "00afb810",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb7e8`](#insn-00afb7e8)

~~~json
{
  "source": "00afb7e8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb810`](#insn-00afb810)

~~~json
{
  "source": "00afb810",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb814`](#insn-00afb814)

~~~json
{
  "source": "00afb814",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
