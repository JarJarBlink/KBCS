# 00bfbdd8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfbb54`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-9595d89b497d40a7d3f92fbc27951bb4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbdd8",
  "name": "FUN_00bfbdd8",
  "size": 240,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9953226ed3dae3e5d1647072f7cbb8bc347d577637a6663de1962d02d799682f",
  "source_text_sha256": "9953226ed3dae3e5d1647072f7cbb8bc347d577637a6663de1962d02d799682f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbdd8",
        "00bfbec7"
      ]
    ],
    "bytes_sha256": "8289b6a2aec0df11f96d9e8fa14b00b934441f7e7fb70c2da03cd09b1a0ee930",
    "instruction_count": 60,
    "instruction_bytes": 240,
    "body_bytes": 240,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfbf54](../00bfb/00bfbf54.md)

## 呼び出し先

- [00bfbf78](../00bfb/00bfbf78.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59330](../00c59/00c59330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1577 bytes

~~~c

void FUN_00bfbdd8(long *param_1,long param_2)

{
  ulong uVar1;
  long *plVar2;
  long lVar3;
  undefined8 *puVar4;
  undefined8 *puVar5;
  size_t __n;
  ulong uVar6;
  long lVar7;
  ulong uVar8;
  void *__src;
  long lVar9;
  long *plVar10;
  
  plVar2 = (long *)param_1[1];
  if (plVar2 < (long *)param_1[2]) {
    plVar10 = plVar2 + 1;
    *plVar2 = param_2;
  }
  else {
    __src = (void *)*param_1;
    __n = (long)plVar2 - (long)__src;
    lVar9 = (long)__n >> 3;
    uVar1 = lVar9 + 1;
    if (uVar1 >> 0x3d != 0) {
      puVar4 = (undefined8 *)FUN_00bfbf78(param_1);
      puVar5 = (undefined8 *)_Znwm(0x30);
      *puVar4 = puVar5;
      puVar5[1] = 0;
      *puVar5 = 0;
      puVar5[3] = 0;
      puVar5[2] = 0;
      puVar5[5] = 0;
      puVar5[4] = 0;
      return;
    }
    uVar6 = param_1[2] - (long)__src;
    uVar8 = (long)uVar6 >> 2;
    if (uVar8 <= uVar1) {
      uVar8 = uVar1;
    }
    if (0x7ffffffffffffff7 < uVar6) {
      uVar8 = 0x1fffffffffffffff;
    }
    if (uVar8 == 0) {
      lVar3 = 0;
      lVar7 = lVar9;
    }
    else {
      lVar3 = _Znwm(uVar8 << 3);
      __src = (void *)*param_1;
      __n = param_1[1] - (long)__src;
      lVar7 = (long)__n >> 3;
    }
    plVar2 = (long *)(lVar3 + lVar9 * 8);
    plVar10 = plVar2 + 1;
    *plVar2 = param_2;
    memcpy(plVar2 + -lVar7,__src,__n);
    *param_1 = (long)(plVar2 + -lVar7);
    param_1[1] = (long)plVar10;
    param_1[2] = lVar3 + uVar8 * 8;
    if (__src != (void *)0x0) {
      _ZdlPv(__src);
    }
  }
  param_1[1] = (long)plVar10;
  FUN_00c54ff0(1,param_2 + 8);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbdd8"></a> `00bfbdd8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbddc"></a> `00bfbddc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bfbde0"></a> `00bfbde0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbde4"></a> `00bfbde4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbde8"></a> `00bfbde8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbdec"></a> `00bfbdec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbdf0"></a> `00bfbdf0` | `17 a0 40 a9` | ldp x23,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfbdf4"></a> `00bfbdf4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfbdf8"></a> `00bfbdf8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfbdfc"></a> `00bfbdfc` | `ff 02 08 eb` | cmp x23,x8 | `FALL_THROUGH`
<a id="insn-00bfbe00"></a> `00bfbe00` | `62 00 00 54` | b.cs 0x00bfbe0c | `CONDITIONAL_JUMP`
<a id="insn-00bfbe04"></a> `00bfbe04` | `f4 86 00 f8` | str x20,[x23], #0x8 | `FALL_THROUGH`
<a id="insn-00bfbe08"></a> `00bfbe08` | `24 00 00 14` | b 0x00bfbe98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbe0c"></a> `00bfbe0c` | `75 02 40 f9` | ldr x21,[x19] | `FALL_THROUGH`
<a id="insn-00bfbe10"></a> `00bfbe10` | `e2 02 15 cb` | sub x2,x23,x21 | `FALL_THROUGH`
<a id="insn-00bfbe14"></a> `00bfbe14` | `56 fc 43 93` | asr x22,x2,#0x3 | `FALL_THROUGH`
<a id="insn-00bfbe18"></a> `00bfbe18` | `c9 06 00 91` | add x9,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbe1c"></a> `00bfbe1c` | `2a fd 7d d3` | lsr x10,x9,#0x3d | `FALL_THROUGH`
<a id="insn-00bfbe20"></a> `00bfbe20` | `0a 05 00 b5` | cbnz x10,0x00bfbec0 | `CONDITIONAL_JUMP`
<a id="insn-00bfbe24"></a> `00bfbe24` | `08 01 15 cb` | sub x8,x8,x21 | `FALL_THROUGH`
<a id="insn-00bfbe28"></a> `00bfbe28` | `eb ef 7d b2` | orr x11,xzr,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bfbe2c"></a> `00bfbe2c` | `0a fd 42 93` | asr x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bfbe30"></a> `00bfbe30` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00bfbe34"></a> `00bfbe34` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00bfbe38"></a> `00bfbe38` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00bfbe3c"></a> `00bfbe3c` | `08 00 fc 92` | mov x8,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bfbe40"></a> `00bfbe40` | `38 31 88 9a` | csel x24,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00bfbe44"></a> `00bfbe44` | `f8 00 00 b4` | cbz x24,0x00bfbe60 | `CONDITIONAL_JUMP`
<a id="insn-00bfbe48"></a> `00bfbe48` | `00 f3 7d d3` | lsl x0,x24,#0x3 | `FALL_THROUGH`
<a id="insn-00bfbe4c"></a> `00bfbe4c` | `dd 74 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbe50"></a> `00bfbe50` | `75 22 40 a9` | ldp x21,x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfbe54"></a> `00bfbe54` | `02 01 15 cb` | sub x2,x8,x21 | `FALL_THROUGH`
<a id="insn-00bfbe58"></a> `00bfbe58` | `48 fc 43 93` | asr x8,x2,#0x3 | `FALL_THROUGH`
<a id="insn-00bfbe5c"></a> `00bfbe5c` | `03 00 00 14` | b 0x00bfbe68 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbe60"></a> `00bfbe60` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bfbe64"></a> `00bfbe64` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00bfbe68"></a> `00bfbe68` | `17 0c 16 8b` | add x23,x0,x22, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bfbe6c"></a> `00bfbe6c` | `18 0c 18 8b` | add x24,x0,x24, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bfbe70"></a> `00bfbe70` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bfbe74"></a> `00bfbe74` | `f6 0e 08 cb` | sub x22,x23,x8, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bfbe78"></a> `00bfbe78` | `f4 86 00 f8` | str x20,[x23], #0x8 | `FALL_THROUGH`
<a id="insn-00bfbe7c"></a> `00bfbe7c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfbe80"></a> `00bfbe80` | `2c 75 01 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbe84"></a> `00bfbe84` | `76 5e 00 a9` | stp x22,x23,[x19] | `FALL_THROUGH`
<a id="insn-00bfbe88"></a> `00bfbe88` | `78 0a 00 f9` | str x24,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbe8c"></a> `00bfbe8c` | `75 00 00 b4` | cbz x21,0x00bfbe98 | `CONDITIONAL_JUMP`
<a id="insn-00bfbe90"></a> `00bfbe90` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bfbe94"></a> `00bfbe94` | `d3 74 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbe98"></a> `00bfbe98` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00bfbe9c"></a> `00bfbe9c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbea0"></a> `00bfbea0` | `77 06 00 f9` | str x23,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfbea4"></a> `00bfbea4` | `53 64 01 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbea8"></a> `00bfbea8` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbeac"></a> `00bfbeac` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbeb0"></a> `00bfbeb0` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbeb4"></a> `00bfbeb4` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bfbeb8"></a> `00bfbeb8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbebc"></a> `00bfbebc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfbec0"></a> `00bfbec0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfbec4"></a> `00bfbec4` | `2d 00 00 94` | bl 0x00bfbf78 | `UNCONDITIONAL_CALL`

## 基本ブロックと分岐先

- ブロック [`00bfbdd8`](#insn-00bfbdd8) 範囲 `[['00bfbdd8', '00bfbe03']]`
  - `CONDITIONAL_JUMP` [`00bfbe00`](#insn-00bfbe00) → [`00bfbe0c`](#insn-00bfbe0c)
  - `FALL_THROUGH` [`00bfbe00`](#insn-00bfbe00) → [`00bfbe04`](#insn-00bfbe04)
- ブロック [`00bfbe04`](#insn-00bfbe04) 範囲 `[['00bfbe04', '00bfbe0b']]`
  - `UNCONDITIONAL_JUMP` [`00bfbe08`](#insn-00bfbe08) → [`00bfbe98`](#insn-00bfbe98)
- ブロック [`00bfbe0c`](#insn-00bfbe0c) 範囲 `[['00bfbe0c', '00bfbe23']]`
  - `CONDITIONAL_JUMP` [`00bfbe20`](#insn-00bfbe20) → [`00bfbec0`](#insn-00bfbec0)
  - `FALL_THROUGH` [`00bfbe20`](#insn-00bfbe20) → [`00bfbe24`](#insn-00bfbe24)
- ブロック [`00bfbe24`](#insn-00bfbe24) 範囲 `[['00bfbe24', '00bfbe47']]`
  - `CONDITIONAL_JUMP` [`00bfbe44`](#insn-00bfbe44) → [`00bfbe60`](#insn-00bfbe60)
  - `FALL_THROUGH` [`00bfbe44`](#insn-00bfbe44) → [`00bfbe48`](#insn-00bfbe48)
- ブロック [`00bfbe48`](#insn-00bfbe48) 範囲 `[['00bfbe48', '00bfbe5f']]`
  - `UNCONDITIONAL_JUMP` [`00bfbe5c`](#insn-00bfbe5c) → [`00bfbe68`](#insn-00bfbe68)
- ブロック [`00bfbe60`](#insn-00bfbe60) 範囲 `[['00bfbe60', '00bfbe67']]`
  - `FALL_THROUGH` [`00bfbe64`](#insn-00bfbe64) → [`00bfbe68`](#insn-00bfbe68)
- ブロック [`00bfbe68`](#insn-00bfbe68) 範囲 `[['00bfbe68', '00bfbe8f']]`
  - `CONDITIONAL_JUMP` [`00bfbe8c`](#insn-00bfbe8c) → [`00bfbe98`](#insn-00bfbe98)
  - `FALL_THROUGH` [`00bfbe8c`](#insn-00bfbe8c) → [`00bfbe90`](#insn-00bfbe90)
- ブロック [`00bfbe90`](#insn-00bfbe90) 範囲 `[['00bfbe90', '00bfbe97']]`
  - `FALL_THROUGH` [`00bfbe94`](#insn-00bfbe94) → [`00bfbe98`](#insn-00bfbe98)
- ブロック [`00bfbe98`](#insn-00bfbe98) 範囲 `[['00bfbe98', '00bfbebf']]`
- ブロック [`00bfbec0`](#insn-00bfbec0) 範囲 `[['00bfbec0', '00bfbec7']]`
  - `FALL_THROUGH` [`00bfbec4`](#insn-00bfbec4) → [`00bfbec8`](00bfbec8.md)

## 命令位置別の参照

- [`00bfbddc`](#insn-00bfbddc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbde0`](#insn-00bfbde0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbde4`](#insn-00bfbde4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbde8`](#insn-00bfbde8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe00`](#insn-00bfbe00) → [`00bfbe0c`](#insn-00bfbe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe08`](#insn-00bfbe08) → [`00bfbe98`](#insn-00bfbe98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe20`](#insn-00bfbe20) → [`00bfbec0`](#insn-00bfbec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe44`](#insn-00bfbe44) → [`00bfbe60`](#insn-00bfbe60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe4c`](#insn-00bfbe4c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe5c`](#insn-00bfbe5c) → [`00bfbe68`](#insn-00bfbe68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe80`](#insn-00bfbe80) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe8c`](#insn-00bfbe8c) → [`00bfbe98`](#insn-00bfbe98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbe94`](#insn-00bfbe94) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbea4`](#insn-00bfbea4) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbea8`](#insn-00bfbea8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbeac`](#insn-00bfbeac) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbeb0`](#insn-00bfbeb0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbeb4`](#insn-00bfbeb4) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbec4`](#insn-00bfbec4) → [`00bfbf78`](00bfbf78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfbf78` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbddc`](#insn-00bfbddc)

~~~json
{
  "source": "00bfbddc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbde0`](#insn-00bfbde0)

~~~json
{
  "source": "00bfbde0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbde4`](#insn-00bfbde4)

~~~json
{
  "source": "00bfbde4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbde8`](#insn-00bfbde8)

~~~json
{
  "source": "00bfbde8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe00`](#insn-00bfbe00)

~~~json
{
  "source": "00bfbe00",
  "target": "00bfbe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe08`](#insn-00bfbe08)

~~~json
{
  "source": "00bfbe08",
  "target": "00bfbe98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe20`](#insn-00bfbe20)

~~~json
{
  "source": "00bfbe20",
  "target": "00bfbec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe44`](#insn-00bfbe44)

~~~json
{
  "source": "00bfbe44",
  "target": "00bfbe60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe4c`](#insn-00bfbe4c)

~~~json
{
  "source": "00bfbe4c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbe5c`](#insn-00bfbe5c)

~~~json
{
  "source": "00bfbe5c",
  "target": "00bfbe68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe80`](#insn-00bfbe80)

~~~json
{
  "source": "00bfbe80",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbe8c`](#insn-00bfbe8c)

~~~json
{
  "source": "00bfbe8c",
  "target": "00bfbe98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbe94`](#insn-00bfbe94)

~~~json
{
  "source": "00bfbe94",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbea4`](#insn-00bfbea4)

~~~json
{
  "source": "00bfbea4",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbea8`](#insn-00bfbea8)

~~~json
{
  "source": "00bfbea8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbeac`](#insn-00bfbeac)

~~~json
{
  "source": "00bfbeac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbeb0`](#insn-00bfbeb0)

~~~json
{
  "source": "00bfbeb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbeb4`](#insn-00bfbeb4)

~~~json
{
  "source": "00bfbeb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbec4`](#insn-00bfbec4)

~~~json
{
  "source": "00bfbec4",
  "target": "00bfbf78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
