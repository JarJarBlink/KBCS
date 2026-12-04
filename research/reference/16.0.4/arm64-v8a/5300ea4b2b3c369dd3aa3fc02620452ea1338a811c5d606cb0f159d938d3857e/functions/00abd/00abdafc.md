# 00abdafc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abd878`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abd/00abd878.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-3bba116990efa9bc8e6b1a93d772466a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abdafc",
  "name": "FUN_00abdafc",
  "size": 196,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "09ff26262bcf21b39cd7f3bd3f922f737f0251f6b1e1a4eedf5e106e185d9ba2",
  "source_text_sha256": "09ff26262bcf21b39cd7f3bd3f922f737f0251f6b1e1a4eedf5e106e185d9ba2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abdafc",
        "00abdbbf"
      ]
    ],
    "bytes_sha256": "13c6fbed939f6d333e45dd68891daa19c35b30eaf6955810ba7bfd9db289b1bb",
    "instruction_count": 49,
    "instruction_bytes": 196,
    "body_bytes": 196,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00abebd4](../00abe/00abebd4.md)

## 呼び出し先

- [00487c9c](../00487/00487c9c.md)
- [00487dd4](../00487/00487dd4.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1439 bytes

~~~c

void FUN_00abdafc(long param_1,undefined8 param_2)

{
  long lVar1;
  ulong uVar2;
  undefined8 local_50;
  undefined8 uStack_48;
  undefined8 local_40;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  uVar2 = FUN_00487c9c(param_2);
  if ((uVar2 & 1) != 0) {
                    /* catch() { ... } // from try @ 00abc7ec with catch @ 00abdb3c */
    FUN_00487dd4(&local_50,param_2,0);
    if ((*(byte *)(param_1 + 0x80) & 1) != 0) {
      _ZdlPv(*(void **)(param_1 + 0x90));
    }
    *(undefined8 *)(param_1 + 0x90) = local_40;
    *(undefined8 *)(param_1 + 0x88) = uStack_48;
    *(undefined8 *)(param_1 + 0x80) = local_50;
    FUN_00487dd4(&local_50,param_2,1);
    if ((*(byte *)(param_1 + 0x98) & 1) != 0) {
                    /* catch() { ... } // from try @ 00abcd68 with catch @ 00abdb80 */
      _ZdlPv(*(void **)(param_1 + 0xa8));
    }
    *(undefined8 *)(param_1 + 0xa0) = uStack_48;
    *(undefined8 *)(param_1 + 0x98) = local_50;
                    /* catch() { ... } // from try @ 00abcc78 with catch @ 00abdb94 */
    *(undefined8 *)(param_1 + 0xa8) = local_40;
  }
  if (*(long *)(lVar1 + 0x28) == local_38) {
                    /* catch() { ... } // from try @ 00abcb88 with catch @ 00abdba8 */
    return;
  }
                    /* WARNING: Subroutine does not return */
                    /* catch() { ... } // from try @ 00abc8d8 with catch @ 00abdbbc */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abdafc"></a> `00abdafc` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00abdb00"></a> `00abdb00` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdb04"></a> `00abdb04` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdb08"></a> `00abdb08` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abdb0c"></a> `00abdb0c` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00abdb10"></a> `00abdb10` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abdb14"></a> `00abdb14` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abdb18"></a> `00abdb18` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00abdb1c"></a> `00abdb1c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abdb20"></a> `00abdb20` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00abdb24"></a> `00abdb24` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdb28"></a> `00abdb28` | `5d 28 e7 97` | bl 0x00487c9c | `UNCONDITIONAL_CALL`
<a id="insn-00abdb2c"></a> `00abdb2c` | `60 03 00 36` | tbz w0,#0x0,0x00abdb98 | `CONDITIONAL_JUMP`
<a id="insn-00abdb30"></a> `00abdb30` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00abdb34"></a> `00abdb34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abdb38"></a> `00abdb38` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abdb3c"></a> `00abdb3c` | `a6 28 e7 97` | bl 0x00487dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00abdb40"></a> `00abdb40` | `f6 03 13 aa` | mov x22,x19 | `FALL_THROUGH`
<a id="insn-00abdb44"></a> `00abdb44` | `c8 0e 48 38` | ldrb w8,[x22, #0x80]! | `FALL_THROUGH`
<a id="insn-00abdb48"></a> `00abdb48` | `68 00 00 36` | tbz w8,#0x0,0x00abdb54 | `CONDITIONAL_JUMP`
<a id="insn-00abdb4c"></a> `00abdb4c` | `60 4a 40 f9` | ldr x0,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00abdb50"></a> `00abdb50` | `a4 6d 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdb54"></a> `00abdb54` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdb58"></a> `00abdb58` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00abdb5c"></a> `00abdb5c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abdb60"></a> `00abdb60` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00abdb64"></a> `00abdb64` | `c8 0a 00 f9` | str x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00abdb68"></a> `00abdb68` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00abdb6c"></a> `00abdb6c` | `c0 02 80 3d` | str q0,[x22] | `FALL_THROUGH`
<a id="insn-00abdb70"></a> `00abdb70` | `99 28 e7 97` | bl 0x00487dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00abdb74"></a> `00abdb74` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00abdb78"></a> `00abdb78` | `88 8e 49 38` | ldrb w8,[x20, #0x98]! | `FALL_THROUGH`
<a id="insn-00abdb7c"></a> `00abdb7c` | `68 00 00 36` | tbz w8,#0x0,0x00abdb88 | `CONDITIONAL_JUMP`
<a id="insn-00abdb80"></a> `00abdb80` | `60 56 40 f9` | ldr x0,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-00abdb84"></a> `00abdb84` | `97 6d 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdb88"></a> `00abdb88` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00abdb8c"></a> `00abdb8c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdb90"></a> `00abdb90` | `80 02 80 3d` | str q0,[x20] | `FALL_THROUGH`
<a id="insn-00abdb94"></a> `00abdb94` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00abdb98"></a> `00abdb98` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abdb9c"></a> `00abdb9c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdba0"></a> `00abdba0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abdba4"></a> `00abdba4` | `c1 00 00 54` | b.ne 0x00abdbbc | `CONDITIONAL_JUMP`
<a id="insn-00abdba8"></a> `00abdba8` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abdbac"></a> `00abdbac` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdbb0"></a> `00abdbb0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdbb4"></a> `00abdbb4` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00abdbb8"></a> `00abdbb8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abdbbc"></a> `00abdbbc` | `95 6d 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abdafc`](#insn-00abdafc) 範囲 `[['00abdafc', '00abdb2f']]`
  - `CONDITIONAL_JUMP` [`00abdb2c`](#insn-00abdb2c) → [`00abdb98`](#insn-00abdb98)
  - `FALL_THROUGH` [`00abdb2c`](#insn-00abdb2c) → [`00abdb30`](#insn-00abdb30)
- ブロック [`00abdb30`](#insn-00abdb30) 範囲 `[['00abdb30', '00abdb3b']]`
  - `FALL_THROUGH` [`00abdb38`](#insn-00abdb38) → [`00abdb3c`](#insn-00abdb3c)
- ブロック [`00abdb3c`](#insn-00abdb3c) 範囲 `[['00abdb3c', '00abdb4b']]`
  - `CONDITIONAL_JUMP` [`00abdb48`](#insn-00abdb48) → [`00abdb54`](#insn-00abdb54)
  - `FALL_THROUGH` [`00abdb48`](#insn-00abdb48) → [`00abdb4c`](#insn-00abdb4c)
- ブロック [`00abdb4c`](#insn-00abdb4c) 範囲 `[['00abdb4c', '00abdb53']]`
  - `FALL_THROUGH` [`00abdb50`](#insn-00abdb50) → [`00abdb54`](#insn-00abdb54)
- ブロック [`00abdb54`](#insn-00abdb54) 範囲 `[['00abdb54', '00abdb7f']]`
  - `CONDITIONAL_JUMP` [`00abdb7c`](#insn-00abdb7c) → [`00abdb88`](#insn-00abdb88)
  - `FALL_THROUGH` [`00abdb7c`](#insn-00abdb7c) → [`00abdb80`](#insn-00abdb80)
- ブロック [`00abdb80`](#insn-00abdb80) 範囲 `[['00abdb80', '00abdb87']]`
  - `FALL_THROUGH` [`00abdb84`](#insn-00abdb84) → [`00abdb88`](#insn-00abdb88)
- ブロック [`00abdb88`](#insn-00abdb88) 範囲 `[['00abdb88', '00abdb93']]`
  - `FALL_THROUGH` [`00abdb90`](#insn-00abdb90) → [`00abdb94`](#insn-00abdb94)
- ブロック [`00abdb94`](#insn-00abdb94) 範囲 `[['00abdb94', '00abdb97']]`
  - `FALL_THROUGH` [`00abdb94`](#insn-00abdb94) → [`00abdb98`](#insn-00abdb98)
- ブロック [`00abdb98`](#insn-00abdb98) 範囲 `[['00abdb98', '00abdba7']]`
  - `CONDITIONAL_JUMP` [`00abdba4`](#insn-00abdba4) → [`00abdbbc`](#insn-00abdbbc)
  - `FALL_THROUGH` [`00abdba4`](#insn-00abdba4) → [`00abdba8`](#insn-00abdba8)
- ブロック [`00abdba8`](#insn-00abdba8) 範囲 `[['00abdba8', '00abdbbb']]`
- ブロック [`00abdbbc`](#insn-00abdbbc) 範囲 `[['00abdbbc', '00abdbbf']]`

## 命令位置別の参照

- [`00abdb00`](#insn-00abdb00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb04`](#insn-00abdb04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb08`](#insn-00abdb08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb24`](#insn-00abdb24) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb28`](#insn-00abdb28) → [`00487c9c`](../00487/00487c9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487c9c` · 推定シンボル `None` · 推定型 `None`
- [`00abdb2c`](#insn-00abdb2c) → [`00abdb98`](#insn-00abdb98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb3c`](#insn-00abdb3c) → [`00487dd4`](../00487/00487dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487dd4` · 推定シンボル `None` · 推定型 `None`
- [`00abdb48`](#insn-00abdb48) → [`00abdb54`](#insn-00abdb54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb50`](#insn-00abdb50) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abdb54`](#insn-00abdb54) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb58`](#insn-00abdb58) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb70`](#insn-00abdb70) → [`00487dd4`](../00487/00487dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487dd4` · 推定シンボル `None` · 推定型 `None`
- [`00abdb7c`](#insn-00abdb7c) → [`00abdb88`](#insn-00abdb88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb84`](#insn-00abdb84) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abdb88`](#insn-00abdb88) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb8c`](#insn-00abdb8c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb9c`](#insn-00abdb9c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdba4`](#insn-00abdba4) → [`00abdbbc`](#insn-00abdbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdba8`](#insn-00abdba8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbac`](#insn-00abdbac) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbb0`](#insn-00abdbb0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbbc`](#insn-00abdbbc) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abdb00`](#insn-00abdb00)

~~~json
{
  "source": "00abdb00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb04`](#insn-00abdb04)

~~~json
{
  "source": "00abdb04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb08`](#insn-00abdb08)

~~~json
{
  "source": "00abdb08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb24`](#insn-00abdb24)

~~~json
{
  "source": "00abdb24",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb28`](#insn-00abdb28)

~~~json
{
  "source": "00abdb28",
  "target": "00487c9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdb2c`](#insn-00abdb2c)

~~~json
{
  "source": "00abdb2c",
  "target": "00abdb98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb3c`](#insn-00abdb3c)

~~~json
{
  "source": "00abdb3c",
  "target": "00487dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdb48`](#insn-00abdb48)

~~~json
{
  "source": "00abdb48",
  "target": "00abdb54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb50`](#insn-00abdb50)

~~~json
{
  "source": "00abdb50",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdb54`](#insn-00abdb54)

~~~json
{
  "source": "00abdb54",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb58`](#insn-00abdb58)

~~~json
{
  "source": "00abdb58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb70`](#insn-00abdb70)

~~~json
{
  "source": "00abdb70",
  "target": "00487dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdb7c`](#insn-00abdb7c)

~~~json
{
  "source": "00abdb7c",
  "target": "00abdb88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb84`](#insn-00abdb84)

~~~json
{
  "source": "00abdb84",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdb88`](#insn-00abdb88)

~~~json
{
  "source": "00abdb88",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb8c`](#insn-00abdb8c)

~~~json
{
  "source": "00abdb8c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb9c`](#insn-00abdb9c)

~~~json
{
  "source": "00abdb9c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdba4`](#insn-00abdba4)

~~~json
{
  "source": "00abdba4",
  "target": "00abdbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdba8`](#insn-00abdba8)

~~~json
{
  "source": "00abdba8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbac`](#insn-00abdbac)

~~~json
{
  "source": "00abdbac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbb0`](#insn-00abdbb0)

~~~json
{
  "source": "00abdbb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbbc`](#insn-00abdbbc)

~~~json
{
  "source": "00abdbbc",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
