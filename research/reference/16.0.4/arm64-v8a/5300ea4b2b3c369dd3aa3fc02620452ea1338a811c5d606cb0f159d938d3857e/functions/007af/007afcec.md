# 007afcec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007afbac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007afbac.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0038.md#compare-4bcdb46b17d340f34098e9ba96bb8c5b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007afcec",
  "name": "FUN_007afcec",
  "size": 308,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5689dd11686a7d34f52599b5b4580459ce122f33256a226489b231b98f2ccf77",
  "source_text_sha256": "5689dd11686a7d34f52599b5b4580459ce122f33256a226489b231b98f2ccf77",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007afcec",
        "007afe1b"
      ],
      [
        "007afe60",
        "007afe63"
      ]
    ],
    "bytes_sha256": "1b14d1fd51381868ee1bc14fe72c3ff6c5678e87fec69728d553fe733e5d5834",
    "instruction_count": 77,
    "instruction_bytes": 308,
    "body_bytes": 308,
    "indirect": 2,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [007abcfc](../007ab/007abcfc.md)

## 呼び出し先

- [00598240](../00598/00598240.md)
- [005b773c](../005b7/005b773c.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1402 bytes

~~~c

void FUN_007afcec(long *param_1,undefined8 param_2,undefined8 *param_3)

{
  long *plVar1;
  long lVar2;
  long *plVar3;
  long *plVar4;
  long lVar5;
  long *local_50;
  long local_48;
  
  lVar2 = tpidr_el0;
  local_48 = *(long *)(lVar2 + 0x28);
  plVar4 = (long *)_Znwm(0xb0);
  *plVar4 = (long)&PTR_FUN_00c718f0;
  local_50 = (long *)*param_3;
  *param_3 = 0;
  plVar1 = plVar4 + 4;
  plVar4[2] = 0;
  plVar4[1] = 0;
  FUN_00598240(plVar1,&local_50);
  plVar3 = local_50;
  local_50 = (long *)0x0;
  if (plVar3 != (long *)0x0) {
    (**(code **)(*plVar3 + 8))();
  }
  lVar5 = plVar4[6];
  *param_1 = (long)plVar1;
  param_1[1] = (long)plVar4;
  if (lVar5 == 0) {
    FUN_00c54ff0(1,plVar4 + 1);
    FUN_00c54ff0(1,plVar4 + 2);
    plVar4[5] = (long)plVar1;
    plVar4[6] = (long)plVar4;
  }
  else {
    if (*(long *)(lVar5 + 8) != -1) goto LAB_007afdf4;
    FUN_00c54ff0(1,plVar4 + 1);
    FUN_00c54ff0(1,plVar4 + 2);
    plVar4[5] = (long)plVar1;
    plVar4[6] = (long)plVar4;
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(lVar5);
  }
  lVar5 = FUN_00c55020(0xffffffffffffffff,plVar4 + 1);
  if (lVar5 == 0) {
    (**(code **)(*plVar4 + 0x10))(plVar4);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
  }
LAB_007afdf4:
  if (*(long *)(lVar2 + 0x28) == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007afcec"></a> `007afcec` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-007afcf0"></a> `007afcf0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007afcf4"></a> `007afcf4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007afcf8"></a> `007afcf8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007afcfc"></a> `007afcfc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007afd00"></a> `007afd00` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-007afd04"></a> `007afd04` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007afd08"></a> `007afd08` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-007afd0c"></a> `007afd0c` | `00 16 80 52` | mov w0,#0xb0 | `FALL_THROUGH`
<a id="insn-007afd10"></a> `007afd10` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-007afd14"></a> `007afd14` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-007afd18"></a> `007afd18` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007afd1c"></a> `007afd1c` | `29 a5 12 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007afd20"></a> `007afd20` | `08 26 00 d0` | adrp x8,0xc71000 | `FALL_THROUGH`
<a id="insn-007afd24"></a> `007afd24` | `08 c1 23 91` | add x8,x8,#0x8f0 | `FALL_THROUGH`
<a id="insn-007afd28"></a> `007afd28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007afd2c"></a> `007afd2c` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-007afd30"></a> `007afd30` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-007afd34"></a> `007afd34` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-007afd38"></a> `007afd38` | `bf 02 00 f9` | str xzr,[x21] | `FALL_THROUGH`
<a id="insn-007afd3c"></a> `007afd3c` | `15 80 00 91` | add x21,x0,#0x20 | `FALL_THROUGH`
<a id="insn-007afd40"></a> `007afd40` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-007afd44"></a> `007afd44` | `9f 8e 00 f8` | str xzr,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-007afd48"></a> `007afd48` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-007afd4c"></a> `007afd4c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-007afd50"></a> `007afd50` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-007afd54"></a> `007afd54` | `3b a1 f7 97` | bl 0x00598240 | `UNCONDITIONAL_CALL`
<a id="insn-007afd58"></a> `007afd58` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-007afd5c"></a> `007afd5c` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-007afd60"></a> `007afd60` | `80 00 00 b4` | cbz x0,0x007afd70 | `CONDITIONAL_JUMP`
<a id="insn-007afd64"></a> `007afd64` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007afd68"></a> `007afd68` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-007afd6c"></a> `007afd6c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007afd70"></a> `007afd70` | `77 1a 40 f9` | ldr x23,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-007afd74"></a> `007afd74` | `d5 4e 00 a9` | stp x21,x19,[x22] | `FALL_THROUGH`
<a id="insn-007afd78"></a> `007afd78` | `d7 01 00 b4` | cbz x23,0x007afdb0 | `CONDITIONAL_JUMP`
<a id="insn-007afd7c"></a> `007afd7c` | `e8 06 40 f9` | ldr x8,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-007afd80"></a> `007afd80` | `1f 05 00 b1` | cmn x8,#0x1 | `FALL_THROUGH`
<a id="insn-007afd84"></a> `007afd84` | `81 03 00 54` | b.ne 0x007afdf4 | `CONDITIONAL_JUMP`
<a id="insn-007afd88"></a> `007afd88` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-007afd8c"></a> `007afd8c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007afd90"></a> `007afd90` | `98 94 12 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-007afd94"></a> `007afd94` | `61 42 00 91` | add x1,x19,#0x10 | `FALL_THROUGH`
<a id="insn-007afd98"></a> `007afd98` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007afd9c"></a> `007afd9c` | `95 94 12 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-007afda0"></a> `007afda0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007afda4"></a> `007afda4` | `75 ce 02 a9` | stp x21,x19,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-007afda8"></a> `007afda8` | `02 a5 12 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-007afdac"></a> `007afdac` | `08 00 00 14` | b 0x007afdcc | `UNCONDITIONAL_JUMP`
<a id="insn-007afdb0"></a> `007afdb0` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-007afdb4"></a> `007afdb4` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007afdb8"></a> `007afdb8` | `8e 94 12 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-007afdbc"></a> `007afdbc` | `61 42 00 91` | add x1,x19,#0x10 | `FALL_THROUGH`
<a id="insn-007afdc0"></a> `007afdc0` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007afdc4"></a> `007afdc4` | `8b 94 12 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-007afdc8"></a> `007afdc8` | `75 ce 02 a9` | stp x21,x19,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-007afdcc"></a> `007afdcc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007afdd0"></a> `007afdd0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-007afdd4"></a> `007afdd4` | `93 94 12 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-007afdd8"></a> `007afdd8` | `e0 00 00 b5` | cbnz x0,0x007afdf4 | `CONDITIONAL_JUMP`
<a id="insn-007afddc"></a> `007afddc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-007afde0"></a> `007afde0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007afde4"></a> `007afde4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007afde8"></a> `007afde8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007afdec"></a> `007afdec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007afdf0"></a> `007afdf0` | `f0 a4 12 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-007afdf4"></a> `007afdf4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-007afdf8"></a> `007afdf8` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007afdfc"></a> `007afdfc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007afe00"></a> `007afe00` | `01 03 00 54` | b.ne 0x007afe60 | `CONDITIONAL_JUMP`
<a id="insn-007afe04"></a> `007afe04` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007afe08"></a> `007afe08` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007afe0c"></a> `007afe0c` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007afe10"></a> `007afe10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007afe14"></a> `007afe14` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-007afe18"></a> `007afe18` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007afe60"></a> `007afe60` | `ec a4 12 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007afcec`](#insn-007afcec) 範囲 `[['007afcec', '007afd63']]`
  - `CONDITIONAL_JUMP` [`007afd60`](#insn-007afd60) → [`007afd70`](#insn-007afd70)
  - `FALL_THROUGH` [`007afd60`](#insn-007afd60) → [`007afd64`](#insn-007afd64)
- ブロック [`007afd64`](#insn-007afd64) 範囲 `[['007afd64', '007afd6f']]`
  - `FALL_THROUGH` [`007afd6c`](#insn-007afd6c) → [`007afd70`](#insn-007afd70)
- ブロック [`007afd70`](#insn-007afd70) 範囲 `[['007afd70', '007afd7b']]`
  - `CONDITIONAL_JUMP` [`007afd78`](#insn-007afd78) → [`007afdb0`](#insn-007afdb0)
  - `FALL_THROUGH` [`007afd78`](#insn-007afd78) → [`007afd7c`](#insn-007afd7c)
- ブロック [`007afd7c`](#insn-007afd7c) 範囲 `[['007afd7c', '007afd87']]`
  - `CONDITIONAL_JUMP` [`007afd84`](#insn-007afd84) → [`007afdf4`](#insn-007afdf4)
  - `FALL_THROUGH` [`007afd84`](#insn-007afd84) → [`007afd88`](#insn-007afd88)
- ブロック [`007afd88`](#insn-007afd88) 範囲 `[['007afd88', '007afdaf']]`
  - `UNCONDITIONAL_JUMP` [`007afdac`](#insn-007afdac) → [`007afdcc`](#insn-007afdcc)
- ブロック [`007afdb0`](#insn-007afdb0) 範囲 `[['007afdb0', '007afdcb']]`
  - `FALL_THROUGH` [`007afdc8`](#insn-007afdc8) → [`007afdcc`](#insn-007afdcc)
- ブロック [`007afdcc`](#insn-007afdcc) 範囲 `[['007afdcc', '007afddb']]`
  - `CONDITIONAL_JUMP` [`007afdd8`](#insn-007afdd8) → [`007afdf4`](#insn-007afdf4)
  - `FALL_THROUGH` [`007afdd8`](#insn-007afdd8) → [`007afddc`](#insn-007afddc)
- ブロック [`007afddc`](#insn-007afddc) 範囲 `[['007afddc', '007afdf3']]`
  - `FALL_THROUGH` [`007afdf0`](#insn-007afdf0) → [`007afdf4`](#insn-007afdf4)
- ブロック [`007afdf4`](#insn-007afdf4) 範囲 `[['007afdf4', '007afe03']]`
  - `CONDITIONAL_JUMP` [`007afe00`](#insn-007afe00) → [`007afe60`](#insn-007afe60)
  - `FALL_THROUGH` [`007afe00`](#insn-007afe00) → [`007afe04`](#insn-007afe04)
- ブロック [`007afe04`](#insn-007afe04) 範囲 `[['007afe04', '007afe1b']]`
- ブロック [`007afe60`](#insn-007afe60) 範囲 `[['007afe60', '007afe63']]`

## 命令位置別の参照

- [`007afcf0`](#insn-007afcf0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afcf4`](#insn-007afcf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afcf8`](#insn-007afcf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afcfc`](#insn-007afcfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd18`](#insn-007afd18) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd1c`](#insn-007afd1c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007afd2c`](#insn-007afd2c) → `00c718f0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007afd48`](#insn-007afd48) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd54`](#insn-007afd54) → [`00598240`](../00598/00598240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00598240` · 推定シンボル `None` · 推定型 `None`
- [`007afd58`](#insn-007afd58) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd5c`](#insn-007afd5c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd60`](#insn-007afd60) → [`007afd70`](#insn-007afd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd78`](#insn-007afd78) → [`007afdb0`](#insn-007afdb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd84`](#insn-007afd84) → [`007afdf4`](#insn-007afdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afd90`](#insn-007afd90) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`007afd9c`](#insn-007afd9c) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`007afda8`](#insn-007afda8) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`007afdac`](#insn-007afdac) → [`007afdcc`](#insn-007afdcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afdb8`](#insn-007afdb8) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`007afdc4`](#insn-007afdc4) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`007afdd4`](#insn-007afdd4) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`007afdd8`](#insn-007afdd8) → [`007afdf4`](#insn-007afdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afde4`](#insn-007afde4) → `00c71900`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007afde8`](#insn-007afde8) → [`005b773c`](../005b7/005b773c.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `005b773c` · 推定シンボル `None` · 推定型 `None`
- [`007afdf0`](#insn-007afdf0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`007afdf8`](#insn-007afdf8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe00`](#insn-007afe00) → [`007afe60`](#insn-007afe60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe04`](#insn-007afe04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe08`](#insn-007afe08) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe0c`](#insn-007afe0c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe10`](#insn-007afe10) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afe60`](#insn-007afe60) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007afcf0`](#insn-007afcf0)

~~~json
{
  "source": "007afcf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afcf4`](#insn-007afcf4)

~~~json
{
  "source": "007afcf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afcf8`](#insn-007afcf8)

~~~json
{
  "source": "007afcf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afcfc`](#insn-007afcfc)

~~~json
{
  "source": "007afcfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd18`](#insn-007afd18)

~~~json
{
  "source": "007afd18",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd1c`](#insn-007afd1c)

~~~json
{
  "source": "007afd1c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afd2c`](#insn-007afd2c)

~~~json
{
  "source": "007afd2c",
  "target": "00c718f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c718f0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007afd48`](#insn-007afd48)

~~~json
{
  "source": "007afd48",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd54`](#insn-007afd54)

~~~json
{
  "source": "007afd54",
  "target": "00598240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afd58`](#insn-007afd58)

~~~json
{
  "source": "007afd58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd5c`](#insn-007afd5c)

~~~json
{
  "source": "007afd5c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd60`](#insn-007afd60)

~~~json
{
  "source": "007afd60",
  "target": "007afd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd78`](#insn-007afd78)

~~~json
{
  "source": "007afd78",
  "target": "007afdb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd84`](#insn-007afd84)

~~~json
{
  "source": "007afd84",
  "target": "007afdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afd90`](#insn-007afd90)

~~~json
{
  "source": "007afd90",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afd9c`](#insn-007afd9c)

~~~json
{
  "source": "007afd9c",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afda8`](#insn-007afda8)

~~~json
{
  "source": "007afda8",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdac`](#insn-007afdac)

~~~json
{
  "source": "007afdac",
  "target": "007afdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afdb8`](#insn-007afdb8)

~~~json
{
  "source": "007afdb8",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdc4`](#insn-007afdc4)

~~~json
{
  "source": "007afdc4",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdd4`](#insn-007afdd4)

~~~json
{
  "source": "007afdd4",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdd8`](#insn-007afdd8)

~~~json
{
  "source": "007afdd8",
  "target": "007afdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afde4`](#insn-007afde4)

~~~json
{
  "source": "007afde4",
  "target": "00c71900",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c71900",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007afde8`](#insn-007afde8)

~~~json
{
  "source": "007afde8",
  "target": "005b773c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdf0`](#insn-007afdf0)

~~~json
{
  "source": "007afdf0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007afdf8`](#insn-007afdf8)

~~~json
{
  "source": "007afdf8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe00`](#insn-007afe00)

~~~json
{
  "source": "007afe00",
  "target": "007afe60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe04`](#insn-007afe04)

~~~json
{
  "source": "007afe04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe08`](#insn-007afe08)

~~~json
{
  "source": "007afe08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe0c`](#insn-007afe0c)

~~~json
{
  "source": "007afe0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe10`](#insn-007afe10)

~~~json
{
  "source": "007afe10",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afe60`](#insn-007afe60)

~~~json
{
  "source": "007afe60",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
