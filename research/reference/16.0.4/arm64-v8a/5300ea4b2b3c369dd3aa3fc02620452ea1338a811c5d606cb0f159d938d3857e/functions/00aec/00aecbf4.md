# 00aecbf4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aec970`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aec/00aec970.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-e093f6e2557fd7d31758bf7a16dd2557)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aecbf4",
  "name": "FUN_00aecbf4",
  "size": 204,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3fc6d105939785e6b7f300e22bdd3d5cd71350c98034f40292167659b75dbfb3",
  "source_text_sha256": "3fc6d105939785e6b7f300e22bdd3d5cd71350c98034f40292167659b75dbfb3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aecbf4",
        "00aeccbf"
      ]
    ],
    "bytes_sha256": "e2acfd719127594276f5cead42ba3541ff05172262701b909d27d981685b2254",
    "instruction_count": 51,
    "instruction_bytes": 204,
    "body_bytes": 204,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aec2a8](../00aec/00aec2a8.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1388 bytes

~~~c

long * FUN_00aecbf4(long *param_1,short *param_2)

{
  short sVar1;
  long *plVar2;
  long *plVar3;
  long *plVar4;
  long *plVar5;
  
                    /* try { // try from 00aecbf8 to 00becc33 has its CatchHandler @ 00aec2ec */
  sVar1 = *param_2;
  plVar4 = param_1 + 1;
  plVar3 = (long *)*plVar4;
  plVar5 = plVar4;
  if ((long *)*plVar4 != (long *)0x0) {
    do {
                    /* try { // try from 00aecc34 to 00becc3f has its CatchHandler @ 00aed238 */
      while (plVar2 = plVar3, plVar4 = plVar2, sVar1 < (short)plVar2[4]) {
        plVar3 = (long *)*plVar2;
        plVar5 = plVar2;
        if ((long *)*plVar2 == (long *)0x0) goto LAB_00aecc54;
      }
                    /* try { // try from 00aecc40 to 00beccdf has its CatchHandler @ 00aec2ec */
      if (sVar1 <= (short)plVar2[4]) goto LAB_00aecca8;
      plVar3 = (long *)plVar2[1];
    } while ((long *)plVar2[1] != (long *)0x0);
    plVar5 = plVar2 + 1;
  }
LAB_00aecc54:
  plVar2 = (long *)_Znwm(0x40);
  plVar2[6] = 0;
  plVar2[7] = 0;
  plVar2[5] = 0;
  *plVar2 = 0;
  plVar2[1] = 0;
  plVar2[2] = (long)plVar4;
  *plVar5 = (long)plVar2;
  plVar4 = (long *)*param_1;
  *(short *)(plVar2 + 4) = sVar1;
  plVar3 = plVar2;
  if (*plVar4 != 0) {
    *param_1 = *plVar4;
    plVar3 = (long *)*plVar5;
  }
  FUN_0043bf14(param_1[1],plVar3);
  param_1[2] = param_1[2] + 1;
LAB_00aecca8:
  return plVar2 + 5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aecbf4"></a> `00aecbf4` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00aecbf8"></a> `00aecbf8` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aecbfc"></a> `00aecbfc` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aecc00"></a> `00aecc00` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aecc04"></a> `00aecc04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aecc08"></a> `00aecc08` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00aecc0c"></a> `00aecc0c` | `35 00 c0 79` | ldrsh w21,[x1] | `FALL_THROUGH`
<a id="insn-00aecc10"></a> `00aecc10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aecc14"></a> `00aecc14` | `c8 8e 40 f8` | ldr x8,[x22, #0x8]! | `FALL_THROUGH`
<a id="insn-00aecc18"></a> `00aecc18` | `c8 00 00 b5` | cbnz x8,0x00aecc30 | `CONDITIONAL_JUMP`
<a id="insn-00aecc1c"></a> `00aecc1c` | `f4 03 16 aa` | mov x20,x22 | `FALL_THROUGH`
<a id="insn-00aecc20"></a> `00aecc20` | `0d 00 00 14` | b 0x00aecc54 | `UNCONDITIONAL_JUMP`
<a id="insn-00aecc24"></a> `00aecc24` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00aecc28"></a> `00aecc28` | `f6 03 14 aa` | mov x22,x20 | `FALL_THROUGH`
<a id="insn-00aecc2c"></a> `00aecc2c` | `48 01 00 b4` | cbz x8,0x00aecc54 | `CONDITIONAL_JUMP`
<a id="insn-00aecc30"></a> `00aecc30` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00aecc34"></a> `00aecc34` | `08 41 c0 79` | ldrsh w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00aecc38"></a> `00aecc38` | `bf 02 08 6b` | cmp w21,w8 | `FALL_THROUGH`
<a id="insn-00aecc3c"></a> `00aecc3c` | `4b ff ff 54` | b.lt 0x00aecc24 | `CONDITIONAL_JUMP`
<a id="insn-00aecc40"></a> `00aecc40` | `1f 01 15 6b` | cmp w8,w21 | `FALL_THROUGH`
<a id="insn-00aecc44"></a> `00aecc44` | `2a 03 00 54` | b.ge 0x00aecca8 | `CONDITIONAL_JUMP`
<a id="insn-00aecc48"></a> `00aecc48` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00aecc4c"></a> `00aecc4c` | `28 ff ff b5` | cbnz x8,0x00aecc30 | `CONDITIONAL_JUMP`
<a id="insn-00aecc50"></a> `00aecc50` | `96 22 00 91` | add x22,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00aecc54"></a> `00aecc54` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-00aecc58"></a> `00aecc58` | `f7 03 14 aa` | mov x23,x20 | `FALL_THROUGH`
<a id="insn-00aecc5c"></a> `00aecc5c` | `59 b1 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aecc60"></a> `00aecc60` | `1f 7c 03 a9` | stp xzr,xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00aecc64"></a> `00aecc64` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aecc68"></a> `00aecc68` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00aecc6c"></a> `00aecc6c` | `1f 14 00 f9` | str xzr,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00aecc70"></a> `00aecc70` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00aecc74"></a> `00aecc74` | `17 08 00 f9` | str x23,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00aecc78"></a> `00aecc78` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00aecc7c"></a> `00aecc7c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00aecc80"></a> `00aecc80` | `15 40 00 79` | strh w21,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00aecc84"></a> `00aecc84` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00aecc88"></a> `00aecc88` | `68 00 00 b4` | cbz x8,0x00aecc94 | `CONDITIONAL_JUMP`
<a id="insn-00aecc8c"></a> `00aecc8c` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00aecc90"></a> `00aecc90` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00aecc94"></a> `00aecc94` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aecc98"></a> `00aecc98` | `9f 3c e5 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00aecc9c"></a> `00aecc9c` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aecca0"></a> `00aecca0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00aecca4"></a> `00aecca4` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aecca8"></a> `00aecca8` | `80 a2 00 91` | add x0,x20,#0x28 | `FALL_THROUGH`
<a id="insn-00aeccac"></a> `00aeccac` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aeccb0"></a> `00aeccb0` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeccb4"></a> `00aeccb4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeccb8"></a> `00aeccb8` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00aeccbc"></a> `00aeccbc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aecbf4`](#insn-00aecbf4) 範囲 `[['00aecbf4', '00aecbf7']]`
  - `FALL_THROUGH` [`00aecbf4`](#insn-00aecbf4) → [`00aecbf8`](#insn-00aecbf8)
- ブロック [`00aecbf8`](#insn-00aecbf8) 範囲 `[['00aecbf8', '00aecc1b']]`
  - `CONDITIONAL_JUMP` [`00aecc18`](#insn-00aecc18) → [`00aecc30`](#insn-00aecc30)
  - `FALL_THROUGH` [`00aecc18`](#insn-00aecc18) → [`00aecc1c`](#insn-00aecc1c)
- ブロック [`00aecc1c`](#insn-00aecc1c) 範囲 `[['00aecc1c', '00aecc23']]`
  - `UNCONDITIONAL_JUMP` [`00aecc20`](#insn-00aecc20) → [`00aecc54`](#insn-00aecc54)
- ブロック [`00aecc24`](#insn-00aecc24) 範囲 `[['00aecc24', '00aecc2f']]`
  - `CONDITIONAL_JUMP` [`00aecc2c`](#insn-00aecc2c) → [`00aecc54`](#insn-00aecc54)
  - `FALL_THROUGH` [`00aecc2c`](#insn-00aecc2c) → [`00aecc30`](#insn-00aecc30)
- ブロック [`00aecc30`](#insn-00aecc30) 範囲 `[['00aecc30', '00aecc33']]`
  - `FALL_THROUGH` [`00aecc30`](#insn-00aecc30) → [`00aecc34`](#insn-00aecc34)
- ブロック [`00aecc34`](#insn-00aecc34) 範囲 `[['00aecc34', '00aecc3f']]`
  - `CONDITIONAL_JUMP` [`00aecc3c`](#insn-00aecc3c) → [`00aecc24`](#insn-00aecc24)
  - `FALL_THROUGH` [`00aecc3c`](#insn-00aecc3c) → [`00aecc40`](#insn-00aecc40)
- ブロック [`00aecc40`](#insn-00aecc40) 範囲 `[['00aecc40', '00aecc47']]`
  - `CONDITIONAL_JUMP` [`00aecc44`](#insn-00aecc44) → [`00aecca8`](#insn-00aecca8)
  - `FALL_THROUGH` [`00aecc44`](#insn-00aecc44) → [`00aecc48`](#insn-00aecc48)
- ブロック [`00aecc48`](#insn-00aecc48) 範囲 `[['00aecc48', '00aecc4f']]`
  - `CONDITIONAL_JUMP` [`00aecc4c`](#insn-00aecc4c) → [`00aecc30`](#insn-00aecc30)
  - `FALL_THROUGH` [`00aecc4c`](#insn-00aecc4c) → [`00aecc50`](#insn-00aecc50)
- ブロック [`00aecc50`](#insn-00aecc50) 範囲 `[['00aecc50', '00aecc53']]`
  - `FALL_THROUGH` [`00aecc50`](#insn-00aecc50) → [`00aecc54`](#insn-00aecc54)
- ブロック [`00aecc54`](#insn-00aecc54) 範囲 `[['00aecc54', '00aecc8b']]`
  - `CONDITIONAL_JUMP` [`00aecc88`](#insn-00aecc88) → [`00aecc94`](#insn-00aecc94)
  - `FALL_THROUGH` [`00aecc88`](#insn-00aecc88) → [`00aecc8c`](#insn-00aecc8c)
- ブロック [`00aecc8c`](#insn-00aecc8c) 範囲 `[['00aecc8c', '00aecc93']]`
  - `FALL_THROUGH` [`00aecc90`](#insn-00aecc90) → [`00aecc94`](#insn-00aecc94)
- ブロック [`00aecc94`](#insn-00aecc94) 範囲 `[['00aecc94', '00aecca7']]`
  - `FALL_THROUGH` [`00aecca4`](#insn-00aecca4) → [`00aecca8`](#insn-00aecca8)
- ブロック [`00aecca8`](#insn-00aecca8) 範囲 `[['00aecca8', '00aeccbf']]`

## 命令位置別の参照

- [`00aecbf4`](#insn-00aecbf4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecbf8`](#insn-00aecbf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecbfc`](#insn-00aecbfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc00`](#insn-00aecc00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc18`](#insn-00aecc18) → [`00aecc30`](#insn-00aecc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc20`](#insn-00aecc20) → [`00aecc54`](#insn-00aecc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc2c`](#insn-00aecc2c) → [`00aecc54`](#insn-00aecc54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc3c`](#insn-00aecc3c) → [`00aecc24`](#insn-00aecc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc44`](#insn-00aecc44) → [`00aecca8`](#insn-00aecca8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc4c`](#insn-00aecc4c) → [`00aecc30`](#insn-00aecc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc5c`](#insn-00aecc5c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aecc88`](#insn-00aecc88) → [`00aecc94`](#insn-00aecc94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecc98`](#insn-00aecc98) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00aeccac`](#insn-00aeccac) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccb0`](#insn-00aeccb0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccb4`](#insn-00aeccb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccb8`](#insn-00aeccb8) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aecbf4`](#insn-00aecbf4)

~~~json
{
  "source": "00aecbf4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecbf8`](#insn-00aecbf8)

~~~json
{
  "source": "00aecbf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecbfc`](#insn-00aecbfc)

~~~json
{
  "source": "00aecbfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc00`](#insn-00aecc00)

~~~json
{
  "source": "00aecc00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc18`](#insn-00aecc18)

~~~json
{
  "source": "00aecc18",
  "target": "00aecc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc20`](#insn-00aecc20)

~~~json
{
  "source": "00aecc20",
  "target": "00aecc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc2c`](#insn-00aecc2c)

~~~json
{
  "source": "00aecc2c",
  "target": "00aecc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc3c`](#insn-00aecc3c)

~~~json
{
  "source": "00aecc3c",
  "target": "00aecc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc44`](#insn-00aecc44)

~~~json
{
  "source": "00aecc44",
  "target": "00aecca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc4c`](#insn-00aecc4c)

~~~json
{
  "source": "00aecc4c",
  "target": "00aecc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc5c`](#insn-00aecc5c)

~~~json
{
  "source": "00aecc5c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecc88`](#insn-00aecc88)

~~~json
{
  "source": "00aecc88",
  "target": "00aecc94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecc98`](#insn-00aecc98)

~~~json
{
  "source": "00aecc98",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeccac`](#insn-00aeccac)

~~~json
{
  "source": "00aeccac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccb0`](#insn-00aeccb0)

~~~json
{
  "source": "00aeccb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccb4`](#insn-00aeccb4)

~~~json
{
  "source": "00aeccb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccb8`](#insn-00aeccb8)

~~~json
{
  "source": "00aeccb8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
