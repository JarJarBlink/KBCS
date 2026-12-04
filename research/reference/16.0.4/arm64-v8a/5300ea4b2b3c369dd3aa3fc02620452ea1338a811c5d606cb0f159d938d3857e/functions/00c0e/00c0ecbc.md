# 00c0ecbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c0ea38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0ea38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-105a701aae7ed52aaa34de97f7039dd2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0ecbc",
  "name": "_ZNKSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_getES4_S4_RNS_8ios_baseERjRPv",
  "size": 1236,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "434a7c850b304355b09a843e35ef6f0df59a83860d3c4e17a5b866a0c6ae74da",
  "source_text_sha256": "434a7c850b304355b09a843e35ef6f0df59a83860d3c4e17a5b866a0c6ae74da",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0ecbc",
        "00c0f18f"
      ]
    ],
    "bytes_sha256": "0724f147da775cd1b7eb365838c3db2cd85f24efdeafb46fafc66acecab23e07",
    "instruction_count": 309,
    "instruction_bytes": 1236,
    "body_bytes": 1236,
    "indirect": 7,
    "unresolved": 7
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c0726c](../00c07/00c0726c.md)
- [00c0bf3c](../00c0b/00c0bf3c.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c595a0](../00c59/00c595a0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c59780](../00c59/00c59780.md)
- [00c5d1a0](../00c5d/00c5d1a0.md)
- [00c5e550](../00c5e/00c5e550.md)
- [00c5f210](../00c5f/00c5f210.md)

## 関連文字列（未確認候補）

~~~text
"0123456789abcdefABCDEFxX+-pPiInN"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7701 bytes

~~~c

long * _ZNKSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_getES4_S4_RNS_8ios_baseERjRPv
                 (undefined8 param_1,long *param_2,long *param_3,undefined8 param_4,uint *param_5,
                 undefined8 param_6)

{
  undefined **ppuVar1;
  ulong uVar2;
  undefined *puVar3;
  undefined *puVar4;
  bool bVar5;
  wchar_t __c;
  int iVar6;
  long *plVar7;
  undefined **ppuVar8;
  undefined1 uVar9;
  undefined1 *puVar10;
  long lVar11;
  ulong uVar12;
  ulong uVar13;
  undefined1 *puVar14;
  undefined1 *puVar15;
  undefined8 local_100;
  ulong local_f8;
  undefined1 *local_f0;
  long local_e8;
  wchar_t awStack_e0 [24];
  wchar_t local_80;
  wchar_t local_7c;
  undefined *local_78;
  undefined8 *local_70 [2];
  
  _ZNKSt6__ndk18ios_base6getlocEv(&local_e8,param_4);
  puVar3 = PTR__ZNSt6__ndk15ctypeIwE2idE_00c9ce70;
  local_78 = PTR__ZNSt6__ndk15ctypeIwE2idE_00c9ce70;
  if (*(long *)PTR__ZNSt6__ndk15ctypeIwE2idE_00c9ce70 != -1) {
    local_100 = &local_78;
    local_70[0] = &local_100;
    _ZNSt6__ndk111__call_onceERVmPvPFvS2_E
              (PTR__ZNSt6__ndk15ctypeIwE2idE_00c9ce70,local_70,FUN_00c372cc);
  }
  puVar4 = PTR__ZNSt6__ndk114__num_get_base5__srcE_00c9cef0;
  if (((ulong)(*(long *)(local_e8 + 0x18) - *(long *)(local_e8 + 0x10) >> 3) <=
       (long)*(int *)(puVar3 + 8) - 1U) ||
     (plVar7 = *(long **)(*(long *)(local_e8 + 0x10) + ((long)*(int *)(puVar3 + 8) - 1U) * 8),
     plVar7 == (long *)0x0)) {
                    /* WARNING: Subroutine does not return */
    FUN_00c0726c();
  }
  (**(code **)(*plVar7 + 0x60))
            (plVar7,PTR__ZNSt6__ndk114__num_get_base5__srcE_00c9cef0,
             PTR__ZNSt6__ndk114__num_get_base5__srcE_00c9cef0 + 0x1a,awStack_e0);
  _ZNSt6__ndk16localeD1Ev(&local_e8);
  local_100 = (undefined **)0x0;
  local_f8 = 0;
  local_f0 = (undefined1 *)0x0;
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc(&local_100,0x16,0);
  puVar15 = (undefined1 *)((ulong)&local_100 | 1);
  puVar14 = local_f0;
  puVar10 = local_f0;
  if (((ulong)local_100 & 1) == 0) {
    puVar14 = (undefined1 *)((long)&local_100 + 1);
    puVar10 = puVar14;
  }
LAB_00c0edd8:
  if (param_2 == (long *)0x0) {
    bVar5 = true;
    if (param_3 != (long *)0x0) goto LAB_00c0ee20;
LAB_00c0edf8:
    if (bVar5 != false) goto LAB_00c0eff0;
  }
  else {
    if ((int *)param_2[3] == (int *)param_2[4]) {
      iVar6 = (**(code **)(*param_2 + 0x48))(param_2);
    }
    else {
      iVar6 = *(int *)param_2[3];
    }
    bVar5 = iVar6 == -1;
    plVar7 = (long *)0x0;
    if (!bVar5) {
      plVar7 = param_2;
    }
    param_2 = plVar7;
    if (param_3 == (long *)0x0) goto LAB_00c0edf8;
LAB_00c0ee20:
    if ((int *)param_3[3] == (int *)param_3[4]) {
      iVar6 = (**(code **)(*param_3 + 0x48))(param_3);
    }
    else {
      iVar6 = *(int *)param_3[3];
    }
    plVar7 = (long *)0x0;
    if (iVar6 != -1) {
      plVar7 = param_3;
    }
    param_3 = plVar7;
    if (bVar5 == (iVar6 == -1)) goto LAB_00c0eff0;
  }
  uVar2 = (ulong)local_100 >> 1 & 0x7f;
  if (((ulong)local_100 & 1) != 0) {
    uVar2 = local_f8;
  }
  if (puVar10 == puVar14 + uVar2) {
    if ((long)uVar2 < 1) {
      uVar13 = uVar2 * 2;
      puVar10 = local_f0;
      uVar12 = uVar13;
      if (((ulong)local_100 & 1) == 0) {
        local_100 = (undefined **)CONCAT71(local_100._1_7_,(char)((int)uVar13 << 1));
        puVar10 = puVar15;
        uVar12 = local_f8;
      }
      local_f8 = uVar12;
      puVar10[uVar13] = 0;
    }
    else {
                    /* catch() { ... } // from try @ 00c0f064 with catch @ 00c0ee88 */
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                (&local_100,uVar2,0);
    }
    uVar12 = 0x16;
    if (((ulong)local_100 & 1) != 0) {
      uVar12 = ((ulong)local_100 & 0xfffffffffffffffe) - 1;
    }
    uVar13 = (ulong)local_100 >> 1 & 0x7f;
    if (((ulong)local_100 & 1) != 0) {
      uVar13 = local_f8;
    }
    if (uVar12 < uVar13 || uVar12 - uVar13 == 0) {
      puVar10 = local_f0;
      uVar13 = uVar12;
      if (((ulong)local_100 & 1) == 0) {
        local_100 = (undefined **)CONCAT71(local_100._1_7_,(char)((int)uVar12 << 1));
        puVar10 = puVar15;
        uVar13 = local_f8;
      }
      local_f8 = uVar13;
      puVar10[uVar12] = 0;
    }
    else {
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                (&local_100,uVar12 - uVar13,0);
    }
    puVar14 = puVar15;
    if (((ulong)local_100 & 1) != 0) {
      puVar14 = local_f0;
    }
    puVar10 = puVar14 + uVar2;
  }
  if ((wchar_t *)param_2[3] == (wchar_t *)param_2[4]) {
    __c = (**(code **)(*param_2 + 0x48))(param_2);
  }
  else {
    __c = *(wchar_t *)param_2[3];
  }
  if (puVar10 == puVar14) {
    if (local_80 == __c) {
      uVar9 = 0x2b;
    }
    else {
      if (local_7c != __c) goto LAB_00c0ef58;
      uVar9 = 0x2d;
    }
  }
  else {
LAB_00c0ef58:
    ppuVar8 = (undefined **)wmemchr(awStack_e0,__c,0x1a);
    ppuVar1 = &local_78;
    if (ppuVar8 != (undefined **)0x0) {
      ppuVar1 = ppuVar8;
    }
    lVar11 = (long)ppuVar1 - (long)awStack_e0 >> 2;
    if ((0x17 < lVar11) ||
       ((0x15 < lVar11 &&
        (((puVar10 == puVar14 || (2 < (long)puVar10 - (long)puVar14)) || (puVar10[-1] != '0'))))))
    goto LAB_00c0eff0;
    uVar9 = puVar4[lVar11];
  }
  *puVar10 = uVar9;
  if (param_2[3] == param_2[4]) {
                    /* try { // try from 00c0efdc to 00d0f063 has its CatchHandler @ 00c0f148 */
    (**(code **)(*param_2 + 0x50))(param_2);
    puVar10 = puVar10 + 1;
  }
  else {
    param_2[3] = param_2[3] + 4;
    puVar10 = puVar10 + 1;
  }
  goto LAB_00c0edd8;
LAB_00c0eff0:
  uVar12 = (long)puVar10 - (long)puVar14;
  uVar2 = (ulong)local_100 >> 1 & 0x7f;
  if (((ulong)local_100 & 1) != 0) {
    uVar2 = local_f8;
  }
  if (uVar12 < uVar2 || uVar12 - uVar2 == 0) {
    puVar10 = local_f0;
    uVar2 = uVar12;
    if (((ulong)local_100 & 1) == 0) {
      local_100 = (undefined **)CONCAT71(local_100._1_7_,(char)((int)uVar12 << 1));
      puVar10 = puVar15;
      uVar2 = local_f8;
    }
    local_f8 = uVar2;
    puVar10[uVar12] = 0;
  }
  else {
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
              (&local_100,uVar12 - uVar2,0);
  }
  if (((ulong)local_100 & 1) != 0) {
    puVar15 = local_f0;
  }
                    /* try { // try from 00c0f064 to 00d0f217 has its CatchHandler @ 00c0ee88 */
  if (((DAT_01128fe0 & 1) == 0) && (iVar6 = __cxa_guard_acquire(&DAT_01128fe0), iVar6 != 0)) {
    DAT_01128fd8 = newlocale(0x1fbf,"C",(__locale_t)0x0);
    __cxa_guard_release(&DAT_01128fe0);
  }
  iVar6 = FUN_00c0bf3c(puVar15,DAT_01128fd8,&DAT_002a62df,param_6);
  if (iVar6 != 1) {
    *param_5 = 4;
  }
  if (param_2 == (long *)0x0) {
    bVar5 = true;
    if (param_3 != (long *)0x0) goto LAB_00c0f0d8;
LAB_00c0f0b0:
    if (!bVar5) goto LAB_00c0f118;
  }
  else {
    if ((int *)param_2[3] == (int *)param_2[4]) {
      iVar6 = (**(code **)(*param_2 + 0x48))(param_2);
    }
    else {
      iVar6 = *(int *)param_2[3];
    }
    bVar5 = iVar6 == -1;
    plVar7 = (long *)0x0;
    if (!bVar5) {
      plVar7 = param_2;
    }
    param_2 = plVar7;
    if (param_3 == (long *)0x0) goto LAB_00c0f0b0;
LAB_00c0f0d8:
    if ((int *)param_3[3] == (int *)param_3[4]) {
      iVar6 = (**(code **)(*param_3 + 0x48))(param_3);
    }
    else {
      iVar6 = *(int *)param_3[3];
    }
    if (bVar5 != (iVar6 == -1)) goto LAB_00c0f118;
  }
  *param_5 = *param_5 | 2;
LAB_00c0f118:
  if (((ulong)local_100 & 1) != 0) {
    _ZdlPv(local_f0);
  }
                    /* catch() { ... } // from try @ 00c0efdc with catch @ 00c0f148 */
  return param_2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0ecbc"></a> `00c0ecbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0ecc0"></a> `00c0ecc0` | `ff 43 04 d1` | sub sp,sp,#0x110 | `FALL_THROUGH`
<a id="insn-00c0ecc4"></a> `00c0ecc4` | `fd 7b 0b a9` | stp x29,x30,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00c0ecc8"></a> `00c0ecc8` | `fc 6f 0c a9` | stp x28,x27,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00c0eccc"></a> `00c0eccc` | `fa 67 0d a9` | stp x26,x25,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00c0ecd0"></a> `00c0ecd0` | `f8 5f 0e a9` | stp x24,x23,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00c0ecd4"></a> `00c0ecd4` | `f6 57 0f a9` | stp x22,x21,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00c0ecd8"></a> `00c0ecd8` | `f4 4f 10 a9` | stp x20,x19,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00c0ecdc"></a> `00c0ecdc` | `fd c3 02 91` | add x29,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00c0ece0"></a> `00c0ece0` | `f9 03 05 aa` | mov x25,x5 | `FALL_THROUGH`
<a id="insn-00c0ece4"></a> `00c0ece4` | `f8 03 04 aa` | mov x24,x4 | `FALL_THROUGH`
<a id="insn-00c0ece8"></a> `00c0ece8` | `e0 03 03 aa` | mov x0,x3 | `FALL_THROUGH`
<a id="insn-00c0ecec"></a> `00c0ecec` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00c0ecf0"></a> `00c0ecf0` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00c0ecf4"></a> `00c0ecf4` | `e8 a3 00 91` | add x8,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00c0ecf8"></a> `00c0ecf8` | `2a 2a 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ecfc"></a> `00c0ecfc` | `76 04 00 d0` | adrp x22,0xc9c000 | `FALL_THROUGH`
<a id="insn-00c0ed00"></a> `00c0ed00` | `d6 3a 47 f9` | ldr x22,[x22, #0xe70] | `FALL_THROUGH`
<a id="insn-00c0ed04"></a> `00c0ed04` | `f3 17 40 f9` | ldr x19,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0ed08"></a> `00c0ed08` | `b6 83 1e f8` | stur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00c0ed0c"></a> `00c0ed0c` | `c8 fe df c8` | ldar x8,[x22] | `FALL_THROUGH`
<a id="insn-00c0ed10"></a> `00c0ed10` | `1f 05 00 b1` | cmn x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ed14"></a> `00c0ed14` | `60 01 00 54` | b.eq 0x00c0ed40 | `CONDITIONAL_JUMP`
<a id="insn-00c0ed18"></a> `00c0ed18` | `a8 63 00 d1` | sub x8,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00c0ed1c"></a> `00c0ed1c` | `e9 43 00 91` | add x9,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0ed20"></a> `00c0ed20` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ed24"></a> `00c0ed24` | `a9 03 1f f8` | stur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00c0ed28"></a> `00c0ed28` | `60 04 00 d0` | adrp x0,0xc9c000 | `FALL_THROUGH`
<a id="insn-00c0ed2c"></a> `00c0ed2c` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00c0ed30"></a> `00c0ed30` | `e2 2c 14 10` | adr x2,0xc372cc | `FALL_THROUGH`
<a id="insn-00c0ed34"></a> `00c0ed34` | `00 38 47 f9` | ldr x0,[x0, #0xe70] | `FALL_THROUGH`
<a id="insn-00c0ed38"></a> `00c0ed38` | `a1 43 00 d1` | sub x1,x29,#0x10 | `FALL_THROUGH`
<a id="insn-00c0ed3c"></a> `00c0ed3c` | `35 41 01 94` | bl 0x00c5f210 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ed40"></a> `00c0ed40` | `68 2a 41 a9` | ldp x8,x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ed44"></a> `00c0ed44` | `c9 0a 80 b9` | ldrsw x9,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00c0ed48"></a> `00c0ed48` | `29 05 00 d1` | sub x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ed4c"></a> `00c0ed4c` | `4a 01 08 cb` | sub x10,x10,x8 | `FALL_THROUGH`
<a id="insn-00c0ed50"></a> `00c0ed50` | `3f 0d 8a eb` | cmp x9,x10, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00c0ed54"></a> `00c0ed54` | `e2 1f 00 54` | b.cs 0x00c0f150 | `CONDITIONAL_JUMP`
<a id="insn-00c0ed58"></a> `00c0ed58` | `00 79 69 f8` | ldr x0,[x8, x9, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00c0ed5c"></a> `00c0ed5c` | `a0 1f 00 b4` | cbz x0,0x00c0f150 | `CONDITIONAL_JUMP`
<a id="insn-00c0ed60"></a> `00c0ed60` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c0ed64"></a> `00c0ed64` | `08 31 40 f9` | ldr x8,[x8, #0x60] | `FALL_THROUGH`
<a id="insn-00c0ed68"></a> `00c0ed68` | `77 04 00 d0` | adrp x23,0xc9c000 | `FALL_THROUGH`
<a id="insn-00c0ed6c"></a> `00c0ed6c` | `e3 c3 00 91` | add x3,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0ed70"></a> `00c0ed70` | `f7 7a 47 f9` | ldr x23,[x23, #0xef0] | `FALL_THROUGH`
<a id="insn-00c0ed74"></a> `00c0ed74` | `e2 6a 00 91` | add x2,x23,#0x1a | `FALL_THROUGH`
<a id="insn-00c0ed78"></a> `00c0ed78` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00c0ed7c"></a> `00c0ed7c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ed80"></a> `00c0ed80` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00c0ed84"></a> `00c0ed84` | `f9 63 00 a9` | stp x25,x24,[sp] | `FALL_THROUGH`
<a id="insn-00c0ed88"></a> `00c0ed88` | `0e 2a 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ed8c"></a> `00c0ed8c` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ed90"></a> `00c0ed90` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0ed94"></a> `00c0ed94` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0ed98"></a> `00c0ed98` | `c1 02 80 52` | mov w1,#0x16 | `FALL_THROUGH`
<a id="insn-00c0ed9c"></a> `00c0ed9c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0eda0"></a> `00c0eda0` | `f3 43 00 91` | add x19,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0eda4"></a> `00c0eda4` | `ff 38 01 94` | bl 0x00c5d1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0eda8"></a> `00c0eda8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0edac"></a> `00c0edac` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0edb0"></a> `00c0edb0` | `fa c3 00 91` | add x26,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0edb4"></a> `00c0edb4` | `79 02 40 b2` | orr x25,x19,#0x1 | `FALL_THROUGH`
<a id="insn-00c0edb8"></a> `00c0edb8` | `5b a3 01 91` | add x27,x26,#0x68 | `FALL_THROUGH`
<a id="insn-00c0edbc"></a> `00c0edbc` | `dc 02 80 52` | mov w28,#0x16 | `FALL_THROUGH`
<a id="insn-00c0edc0"></a> `00c0edc0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0edc4"></a> `00c0edc4` | `36 15 93 9a` | csinc x22,x9,x19,ne | `FALL_THROUGH`
<a id="insn-00c0edc8"></a> `00c0edc8` | `f3 03 16 aa` | mov x19,x22 | `FALL_THROUGH`
<a id="insn-00c0edcc"></a> `00c0edcc` | `03 00 00 14` | b 0x00c0edd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0edd0"></a> `00c0edd0` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00c0edd4"></a> `00c0edd4` | `a8 0e 00 f9` | str x8,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0edd8"></a> `00c0edd8` | `d5 00 00 b4` | cbz x21,0x00c0edf0 | `CONDITIONAL_JUMP`
<a id="insn-00c0eddc"></a> `00c0eddc` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ede0"></a> `00c0ede0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ede4"></a> `00c0ede4` | `e0 00 00 54` | b.eq 0x00c0ee00 | `CONDITIONAL_JUMP`
<a id="insn-00c0ede8"></a> `00c0ede8` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0edec"></a> `00c0edec` | `09 00 00 14` | b 0x00c0ee10 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0edf0"></a> `00c0edf0` | `38 00 80 52` | mov w24,#0x1 | `FALL_THROUGH`
<a id="insn-00c0edf4"></a> `00c0edf4` | `74 01 00 b5` | cbnz x20,0x00c0ee20 | `CONDITIONAL_JUMP`
<a id="insn-00c0edf8"></a> `00c0edf8` | `18 03 00 36` | tbz w24,#0x0,0x00c0ee58 | `CONDITIONAL_JUMP`
<a id="insn-00c0edfc"></a> `00c0edfc` | `7d 00 00 14` | b 0x00c0eff0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ee00"></a> `00c0ee00` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0ee04"></a> `00c0ee04` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0ee08"></a> `00c0ee08` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0ee0c"></a> `00c0ee0c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ee10"></a> `00c0ee10` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee14"></a> `00c0ee14` | `f8 17 9f 1a` | cset w24,eq | `FALL_THROUGH`
<a id="insn-00c0ee18"></a> `00c0ee18` | `f5 03 95 9a` | csel x21,xzr,x21,eq | `FALL_THROUGH`
<a id="insn-00c0ee1c"></a> `00c0ee1c` | `f4 fe ff b4` | cbz x20,0x00c0edf8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ee20"></a> `00c0ee20` | `88 a6 41 a9` | ldp x8,x9,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ee24"></a> `00c0ee24` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ee28"></a> `00c0ee28` | `60 00 00 54` | b.eq 0x00c0ee34 | `CONDITIONAL_JUMP`
<a id="insn-00c0ee2c"></a> `00c0ee2c` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0ee30"></a> `00c0ee30` | `05 00 00 14` | b 0x00c0ee44 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ee34"></a> `00c0ee34` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00c0ee38"></a> `00c0ee38` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0ee3c"></a> `00c0ee3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c0ee40"></a> `00c0ee40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ee44"></a> `00c0ee44` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee48"></a> `00c0ee48` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0ee4c"></a> `00c0ee4c` | `f4 03 94 9a` | csel x20,xzr,x20,eq | `FALL_THROUGH`
<a id="insn-00c0ee50"></a> `00c0ee50` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-00c0ee54"></a> `00c0ee54` | `e0 0c 00 54` | b.eq 0x00c0eff0 | `CONDITIONAL_JUMP`
<a id="insn-00c0ee58"></a> `00c0ee58` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ee5c"></a> `00c0ee5c` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ee60"></a> `00c0ee60` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee64"></a> `00c0ee64` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee68"></a> `00c0ee68` | `58 01 89 9a` | csel x24,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0ee6c"></a> `00c0ee6c` | `69 02 18 8b` | add x9,x19,x24 | `FALL_THROUGH`
<a id="insn-00c0ee70"></a> `00c0ee70` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00c0ee74"></a> `00c0ee74` | `a1 05 00 54` | b.ne 0x00c0ef28 | `CONDITIONAL_JUMP`
<a id="insn-00c0ee78"></a> `00c0ee78` | `1f 07 00 f1` | cmp x24,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee7c"></a> `00c0ee7c` | `cb 00 00 54` | b.lt 0x00c0ee94 | `CONDITIONAL_JUMP`
<a id="insn-00c0ee80"></a> `00c0ee80` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0ee84"></a> `00c0ee84` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00c0ee88"></a> `00c0ee88` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0ee8c"></a> `00c0ee8c` | `c5 38 01 94` | bl 0x00c5d1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ee90"></a> `00c0ee90` | `0a 00 00 14` | b 0x00c0eeb8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ee94"></a> `00c0ee94` | `09 fb 7f d3` | lsl x9,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ee98"></a> `00c0ee98` | `a8 00 00 37` | tbnz w8,#0x0,0x00c0eeac | `CONDITIONAL_JUMP`
<a id="insn-00c0ee9c"></a> `00c0ee9c` | `28 79 1f 53` | lsl w8,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0eea0"></a> `00c0eea0` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0eea4"></a> `00c0eea4` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00c0eea8"></a> `00c0eea8` | `03 00 00 14` | b 0x00c0eeb4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0eeac"></a> `00c0eeac` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0eeb0"></a> `00c0eeb0` | `e9 0f 00 f9` | str x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0eeb4"></a> `00c0eeb4` | `1f 69 29 38` | strb wzr,[x8, x9, LSL ] | `FALL_THROUGH`
<a id="insn-00c0eeb8"></a> `00c0eeb8` | `e9 2b 41 a9` | ldp x9,x10,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0eebc"></a> `00c0eebc` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0eec0"></a> `00c0eec0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0eec4"></a> `00c0eec4` | `2b f9 7f 92` | and x11,x9,#-0x2 | `FALL_THROUGH`
<a id="insn-00c0eec8"></a> `00c0eec8` | `2c 1d 41 d3` | ubfx x12,x9,#0x1,#0x7 | `FALL_THROUGH`
<a id="insn-00c0eecc"></a> `00c0eecc` | `6b 05 00 d1` | sub x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0eed0"></a> `00c0eed0` | `88 03 8b 9a` | csel x8,x28,x11,eq | `FALL_THROUGH`
<a id="insn-00c0eed4"></a> `00c0eed4` | `3f 01 40 f2` | tst x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0eed8"></a> `00c0eed8` | `8a 01 8a 9a` | csel x10,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00c0eedc"></a> `00c0eedc` | `01 01 0a eb` | subs x1,x8,x10 | `FALL_THROUGH`
<a id="insn-00c0eee0"></a> `00c0eee0` | `a9 00 00 54` | b.ls 0x00c0eef4 | `CONDITIONAL_JUMP`
<a id="insn-00c0eee4"></a> `00c0eee4` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0eee8"></a> `00c0eee8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0eeec"></a> `00c0eeec` | `ad 38 01 94` | bl 0x00c5d1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0eef0"></a> `00c0eef0` | `09 00 00 14` | b 0x00c0ef14 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0eef4"></a> `00c0eef4` | `a9 00 00 37` | tbnz w9,#0x0,0x00c0ef08 | `CONDITIONAL_JUMP`
<a id="insn-00c0eef8"></a> `00c0eef8` | `09 79 1f 53` | lsl w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0eefc"></a> `00c0eefc` | `e9 43 00 39` | strb w9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ef00"></a> `00c0ef00` | `e9 03 19 aa` | mov x9,x25 | `FALL_THROUGH`
<a id="insn-00c0ef04"></a> `00c0ef04` | `03 00 00 14` | b 0x00c0ef10 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ef08"></a> `00c0ef08` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0ef0c"></a> `00c0ef0c` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ef10"></a> `00c0ef10` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c0ef14"></a> `00c0ef14` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ef18"></a> `00c0ef18` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0ef1c"></a> `00c0ef1c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ef20"></a> `00c0ef20` | `33 03 89 9a` | csel x19,x25,x9,eq | `FALL_THROUGH`
<a id="insn-00c0ef24"></a> `00c0ef24` | `76 02 18 8b` | add x22,x19,x24 | `FALL_THROUGH`
<a id="insn-00c0ef28"></a> `00c0ef28` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ef2c"></a> `00c0ef2c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ef30"></a> `00c0ef30` | `60 00 00 54` | b.eq 0x00c0ef3c | `CONDITIONAL_JUMP`
<a id="insn-00c0ef34"></a> `00c0ef34` | `01 01 40 b9` | ldr w1,[x8] | `FALL_THROUGH`
<a id="insn-00c0ef38"></a> `00c0ef38` | `06 00 00 14` | b 0x00c0ef50 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ef3c"></a> `00c0ef3c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0ef40"></a> `00c0ef40` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0ef44"></a> `00c0ef44` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0ef48"></a> `00c0ef48` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ef4c"></a> `00c0ef4c` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00c0ef50"></a> `00c0ef50` | `df 02 13 eb` | cmp x22,x19 | `FALL_THROUGH`
<a id="insn-00c0ef54"></a> `00c0ef54` | `a0 02 00 54` | b.eq 0x00c0efa8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ef58"></a> `00c0ef58` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0ef5c"></a> `00c0ef5c` | `42 03 80 52` | mov w2,#0x1a | `FALL_THROUGH`
<a id="insn-00c0ef60"></a> `00c0ef60` | `08 2a 01 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ef64"></a> `00c0ef64` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00c0ef68"></a> `00c0ef68` | `68 03 80 9a` | csel x8,x27,x0,eq | `FALL_THROUGH`
<a id="insn-00c0ef6c"></a> `00c0ef6c` | `08 01 1a cb` | sub x8,x8,x26 | `FALL_THROUGH`
<a id="insn-00c0ef70"></a> `00c0ef70` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c0ef74"></a> `00c0ef74` | `1f 5d 00 f1` | cmp x8,#0x17 | `FALL_THROUGH`
<a id="insn-00c0ef78"></a> `00c0ef78` | `cc 03 00 54` | b.gt 0x00c0eff0 | `CONDITIONAL_JUMP`
<a id="insn-00c0ef7c"></a> `00c0ef7c` | `1f 59 00 f1` | cmp x8,#0x16 | `FALL_THROUGH`
<a id="insn-00c0ef80"></a> `00c0ef80` | `0b 01 00 54` | b.lt 0x00c0efa0 | `CONDITIONAL_JUMP`
<a id="insn-00c0ef84"></a> `00c0ef84` | `c9 02 13 eb` | subs x9,x22,x19 | `FALL_THROUGH`
<a id="insn-00c0ef88"></a> `00c0ef88` | `40 03 00 54` | b.eq 0x00c0eff0 | `CONDITIONAL_JUMP`
<a id="insn-00c0ef8c"></a> `00c0ef8c` | `3f 09 00 f1` | cmp x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c0ef90"></a> `00c0ef90` | `0c 03 00 54` | b.gt 0x00c0eff0 | `CONDITIONAL_JUMP`
<a id="insn-00c0ef94"></a> `00c0ef94` | `c9 f2 5f 38` | ldurb w9,[x22, #-0x1] | `FALL_THROUGH`
<a id="insn-00c0ef98"></a> `00c0ef98` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00c0ef9c"></a> `00c0ef9c` | `a1 02 00 54` | b.ne 0x00c0eff0 | `CONDITIONAL_JUMP`
<a id="insn-00c0efa0"></a> `00c0efa0` | `e8 6a 68 38` | ldrb w8,[x23, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c0efa4"></a> `00c0efa4` | `0a 00 00 14` | b 0x00c0efcc | `UNCONDITIONAL_JUMP`
<a id="insn-00c0efa8"></a> `00c0efa8` | `e8 93 40 b9` | ldr w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00c0efac"></a> `00c0efac` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-00c0efb0"></a> `00c0efb0` | `61 00 00 54` | b.ne 0x00c0efbc | `CONDITIONAL_JUMP`
<a id="insn-00c0efb4"></a> `00c0efb4` | `68 05 80 52` | mov w8,#0x2b | `FALL_THROUGH`
<a id="insn-00c0efb8"></a> `00c0efb8` | `05 00 00 14` | b 0x00c0efcc | `UNCONDITIONAL_JUMP`
<a id="insn-00c0efbc"></a> `00c0efbc` | `e8 97 40 b9` | ldr w8,[sp, #0x94] | `FALL_THROUGH`
<a id="insn-00c0efc0"></a> `00c0efc0` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-00c0efc4"></a> `00c0efc4` | `a1 fc ff 54` | b.ne 0x00c0ef58 | `CONDITIONAL_JUMP`
<a id="insn-00c0efc8"></a> `00c0efc8` | `a8 05 80 52` | mov w8,#0x2d | `FALL_THROUGH`
<a id="insn-00c0efcc"></a> `00c0efcc` | `c8 16 00 38` | strb w8,[x22], #0x1 | `FALL_THROUGH`
<a id="insn-00c0efd0"></a> `00c0efd0` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0efd4"></a> `00c0efd4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0efd8"></a> `00c0efd8` | `c1 ef ff 54` | b.ne 0x00c0edd0 | `CONDITIONAL_JUMP`
<a id="insn-00c0efdc"></a> `00c0efdc` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0efe0"></a> `00c0efe0` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00c0efe4"></a> `00c0efe4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0efe8"></a> `00c0efe8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0efec"></a> `00c0efec` | `7b ff ff 17` | b 0x00c0edd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0eff0"></a> `00c0eff0` | `e9 43 40 39` | ldrb w9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0eff4"></a> `00c0eff4` | `ea 0f 40 f9` | ldr x10,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0eff8"></a> `00c0eff8` | `c8 02 13 cb` | sub x8,x22,x19 | `FALL_THROUGH`
<a id="insn-00c0effc"></a> `00c0effc` | `f6 07 40 f9` | ldr x22,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00c0f000"></a> `00c0f000` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f004"></a> `00c0f004` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f008"></a> `00c0f008` | `6a 01 8a 9a` | csel x10,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00c0f00c"></a> `00c0f00c` | `01 01 0a eb` | subs x1,x8,x10 | `FALL_THROUGH`
<a id="insn-00c0f010"></a> `00c0f010` | `a9 00 00 54` | b.ls 0x00c0f024 | `CONDITIONAL_JUMP`
<a id="insn-00c0f014"></a> `00c0f014` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c0f018"></a> `00c0f018` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0f01c"></a> `00c0f01c` | `61 38 01 94` | bl 0x00c5d1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0f020"></a> `00c0f020` | `09 00 00 14` | b 0x00c0f044 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0f024"></a> `00c0f024` | `a9 00 00 37` | tbnz w9,#0x0,0x00c0f038 | `CONDITIONAL_JUMP`
<a id="insn-00c0f028"></a> `00c0f028` | `09 79 1f 53` | lsl w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f02c"></a> `00c0f02c` | `e9 43 00 39` | strb w9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0f030"></a> `00c0f030` | `e9 03 19 aa` | mov x9,x25 | `FALL_THROUGH`
<a id="insn-00c0f034"></a> `00c0f034` | `03 00 00 14` | b 0x00c0f040 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0f038"></a> `00c0f038` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0f03c"></a> `00c0f03c` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0f040"></a> `00c0f040` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c0f044"></a> `00c0f044` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0f048"></a> `00c0f048` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0f04c"></a> `00c0f04c` | `ca 28 00 b0` | adrp x10,0x1128000 | `FALL_THROUGH`
<a id="insn-00c0f050"></a> `00c0f050` | `4a 81 3f 91` | add x10,x10,#0xfe0 | `FALL_THROUGH`
<a id="insn-00c0f054"></a> `00c0f054` | `d3 28 00 b0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00c0f058"></a> `00c0f058` | `4a fd df 08` | ldarb w10,[x10] | `FALL_THROUGH`
<a id="insn-00c0f05c"></a> `00c0f05c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f060"></a> `00c0f060` | `37 03 89 9a` | csel x23,x25,x9,eq | `FALL_THROUGH`
<a id="insn-00c0f064"></a> `00c0f064` | `8a 07 00 36` | tbz w10,#0x0,0x00c0f154 | `CONDITIONAL_JUMP`
<a id="insn-00c0f068"></a> `00c0f068` | `61 ee 47 f9` | ldr x1,[x19, #0xfd8] | `FALL_THROUGH`
<a id="insn-00c0f06c"></a> `00c0f06c` | `e3 03 40 f9` | ldr x3,[sp] | `FALL_THROUGH`
<a id="insn-00c0f070"></a> `00c0f070` | `a2 b4 ff f0` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00c0f074"></a> `00c0f074` | `42 7c 0b 91` | add x2,x2,#0x2df | `FALL_THROUGH`
<a id="insn-00c0f078"></a> `00c0f078` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00c0f07c"></a> `00c0f07c` | `b0 f3 ff 97` | bl 0x00c0bf3c | `UNCONDITIONAL_CALL`
<a id="insn-00c0f080"></a> `00c0f080` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f084"></a> `00c0f084` | `60 00 00 54` | b.eq 0x00c0f090 | `CONDITIONAL_JUMP`
<a id="insn-00c0f088"></a> `00c0f088` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00c0f08c"></a> `00c0f08c` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0f090"></a> `00c0f090` | `d5 00 00 b4` | cbz x21,0x00c0f0a8 | `CONDITIONAL_JUMP`
<a id="insn-00c0f094"></a> `00c0f094` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0f098"></a> `00c0f098` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0f09c"></a> `00c0f09c` | `e0 00 00 54` | b.eq 0x00c0f0b8 | `CONDITIONAL_JUMP`
<a id="insn-00c0f0a0"></a> `00c0f0a0` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0f0a4"></a> `00c0f0a4` | `09 00 00 14` | b 0x00c0f0c8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0f0a8"></a> `00c0f0a8` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f0ac"></a> `00c0f0ac` | `74 01 00 b5` | cbnz x20,0x00c0f0d8 | `CONDITIONAL_JUMP`
<a id="insn-00c0f0b0"></a> `00c0f0b0` | `f3 02 00 37` | tbnz w19,#0x0,0x00c0f10c | `CONDITIONAL_JUMP`
<a id="insn-00c0f0b4"></a> `00c0f0b4` | `19 00 00 14` | b 0x00c0f118 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0f0b8"></a> `00c0f0b8` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0f0bc"></a> `00c0f0bc` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0f0c0"></a> `00c0f0c0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0f0c4"></a> `00c0f0c4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0f0c8"></a> `00c0f0c8` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f0cc"></a> `00c0f0cc` | `f3 17 9f 1a` | cset w19,eq | `FALL_THROUGH`
<a id="insn-00c0f0d0"></a> `00c0f0d0` | `f5 03 95 9a` | csel x21,xzr,x21,eq | `FALL_THROUGH`
<a id="insn-00c0f0d4"></a> `00c0f0d4` | `f4 fe ff b4` | cbz x20,0x00c0f0b0 | `CONDITIONAL_JUMP`
<a id="insn-00c0f0d8"></a> `00c0f0d8` | `88 a6 41 a9` | ldp x8,x9,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00c0f0dc"></a> `00c0f0dc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0f0e0"></a> `00c0f0e0` | `60 00 00 54` | b.eq 0x00c0f0ec | `CONDITIONAL_JUMP`
<a id="insn-00c0f0e4"></a> `00c0f0e4` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0f0e8"></a> `00c0f0e8` | `05 00 00 14` | b 0x00c0f0fc | `UNCONDITIONAL_JUMP`
<a id="insn-00c0f0ec"></a> `00c0f0ec` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00c0f0f0"></a> `00c0f0f0` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0f0f4"></a> `00c0f0f4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c0f0f8"></a> `00c0f0f8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0f0fc"></a> `00c0f0fc` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0f100"></a> `00c0f100` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0f104"></a> `00c0f104` | `68 02 08 4a` | eor w8,w19,w8 | `FALL_THROUGH`
<a id="insn-00c0f108"></a> `00c0f108` | `88 00 00 37` | tbnz w8,#0x0,0x00c0f118 | `CONDITIONAL_JUMP`
<a id="insn-00c0f10c"></a> `00c0f10c` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0f110"></a> `00c0f110` | `08 01 1f 32` | orr w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c0f114"></a> `00c0f114` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0f118"></a> `00c0f118` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0f11c"></a> `00c0f11c` | `68 00 00 36` | tbz w8,#0x0,0x00c0f128 | `CONDITIONAL_JUMP`
<a id="insn-00c0f120"></a> `00c0f120` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0f124"></a> `00c0f124` | `2f 28 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0f128"></a> `00c0f128` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0f12c"></a> `00c0f12c` | `f4 4f 50 a9` | ldp x20,x19,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00c0f130"></a> `00c0f130` | `f6 57 4f a9` | ldp x22,x21,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00c0f134"></a> `00c0f134` | `f8 5f 4e a9` | ldp x24,x23,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00c0f138"></a> `00c0f138` | `fa 67 4d a9` | ldp x26,x25,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00c0f13c"></a> `00c0f13c` | `fc 6f 4c a9` | ldp x28,x27,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00c0f140"></a> `00c0f140` | `fd 7b 4b a9` | ldp x29,x30,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00c0f144"></a> `00c0f144` | `ff 43 04 91` | add sp,sp,#0x110 | `FALL_THROUGH`
<a id="insn-00c0f148"></a> `00c0f148` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0f14c"></a> `00c0f14c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c0f150"></a> `00c0f150` | `47 e0 ff 97` | bl 0x00c0726c | `CALL_TERMINATOR`
<a id="insn-00c0f154"></a> `00c0f154` | `c0 28 00 b0` | adrp x0,0x1128000 | `FALL_THROUGH`
<a id="insn-00c0f158"></a> `00c0f158` | `00 80 3f 91` | add x0,x0,#0xfe0 | `FALL_THROUGH`
<a id="insn-00c0f15c"></a> `00c0f15c` | `09 28 01 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00c0f160"></a> `00c0f160` | `40 f8 ff 34` | cbz w0,0x00c0f068 | `CONDITIONAL_JUMP`
<a id="insn-00c0f164"></a> `00c0f164` | `21 b5 ff f0` | adrp x1,0x2b6000 | `FALL_THROUGH`
<a id="insn-00c0f168"></a> `00c0f168` | `21 b0 05 91` | add x1,x1,#0x16c | `FALL_THROUGH`
<a id="insn-00c0f16c"></a> `00c0f16c` | `e0 f7 83 52` | mov w0,#0x1fbf | `FALL_THROUGH`
<a id="insn-00c0f170"></a> `00c0f170` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00c0f174"></a> `00c0f174` | `f7 3c 01 94` | bl 0x00c5e550 | `UNCONDITIONAL_CALL`
<a id="insn-00c0f178"></a> `00c0f178` | `60 ee 07 f9` | str x0,[x19, #0xfd8] | `FALL_THROUGH`
<a id="insn-00c0f17c"></a> `00c0f17c` | `c0 28 00 b0` | adrp x0,0x1128000 | `FALL_THROUGH`
<a id="insn-00c0f180"></a> `00c0f180` | `00 80 3f 91` | add x0,x0,#0xfe0 | `FALL_THROUGH`
<a id="insn-00c0f184"></a> `00c0f184` | `07 28 01 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0f188"></a> `00c0f188` | `f6 07 40 f9` | ldr x22,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00c0f18c"></a> `00c0f18c` | `b7 ff ff 17` | b 0x00c0f068 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c0ecbc`](#insn-00c0ecbc) 範囲 `[['00c0ecbc', '00c0ed17']]`
  - `CONDITIONAL_JUMP` [`00c0ed14`](#insn-00c0ed14) → [`00c0ed40`](#insn-00c0ed40)
  - `FALL_THROUGH` [`00c0ed14`](#insn-00c0ed14) → [`00c0ed18`](#insn-00c0ed18)
- ブロック [`00c0ed18`](#insn-00c0ed18) 範囲 `[['00c0ed18', '00c0ed3f']]`
  - `FALL_THROUGH` [`00c0ed3c`](#insn-00c0ed3c) → [`00c0ed40`](#insn-00c0ed40)
- ブロック [`00c0ed40`](#insn-00c0ed40) 範囲 `[['00c0ed40', '00c0ed57']]`
  - `CONDITIONAL_JUMP` [`00c0ed54`](#insn-00c0ed54) → [`00c0f150`](#insn-00c0f150)
  - `FALL_THROUGH` [`00c0ed54`](#insn-00c0ed54) → [`00c0ed58`](#insn-00c0ed58)
- ブロック [`00c0ed58`](#insn-00c0ed58) 範囲 `[['00c0ed58', '00c0ed5f']]`
  - `CONDITIONAL_JUMP` [`00c0ed5c`](#insn-00c0ed5c) → [`00c0f150`](#insn-00c0f150)
  - `FALL_THROUGH` [`00c0ed5c`](#insn-00c0ed5c) → [`00c0ed60`](#insn-00c0ed60)
- ブロック [`00c0ed60`](#insn-00c0ed60) 範囲 `[['00c0ed60', '00c0edcf']]`
  - `UNCONDITIONAL_JUMP` [`00c0edcc`](#insn-00c0edcc) → [`00c0edd8`](#insn-00c0edd8)
- ブロック [`00c0edd0`](#insn-00c0edd0) 範囲 `[['00c0edd0', '00c0edd7']]`
  - `FALL_THROUGH` [`00c0edd4`](#insn-00c0edd4) → [`00c0edd8`](#insn-00c0edd8)
- ブロック [`00c0edd8`](#insn-00c0edd8) 範囲 `[['00c0edd8', '00c0eddb']]`
  - `CONDITIONAL_JUMP` [`00c0edd8`](#insn-00c0edd8) → [`00c0edf0`](#insn-00c0edf0)
  - `FALL_THROUGH` [`00c0edd8`](#insn-00c0edd8) → [`00c0eddc`](#insn-00c0eddc)
- ブロック [`00c0eddc`](#insn-00c0eddc) 範囲 `[['00c0eddc', '00c0ede7']]`
  - `CONDITIONAL_JUMP` [`00c0ede4`](#insn-00c0ede4) → [`00c0ee00`](#insn-00c0ee00)
  - `FALL_THROUGH` [`00c0ede4`](#insn-00c0ede4) → [`00c0ede8`](#insn-00c0ede8)
- ブロック [`00c0ede8`](#insn-00c0ede8) 範囲 `[['00c0ede8', '00c0edef']]`
  - `UNCONDITIONAL_JUMP` [`00c0edec`](#insn-00c0edec) → [`00c0ee10`](#insn-00c0ee10)
- ブロック [`00c0edf0`](#insn-00c0edf0) 範囲 `[['00c0edf0', '00c0edf7']]`
  - `CONDITIONAL_JUMP` [`00c0edf4`](#insn-00c0edf4) → [`00c0ee20`](#insn-00c0ee20)
  - `FALL_THROUGH` [`00c0edf4`](#insn-00c0edf4) → [`00c0edf8`](#insn-00c0edf8)
- ブロック [`00c0edf8`](#insn-00c0edf8) 範囲 `[['00c0edf8', '00c0edfb']]`
  - `CONDITIONAL_JUMP` [`00c0edf8`](#insn-00c0edf8) → [`00c0ee58`](#insn-00c0ee58)
  - `FALL_THROUGH` [`00c0edf8`](#insn-00c0edf8) → [`00c0edfc`](#insn-00c0edfc)
- ブロック [`00c0edfc`](#insn-00c0edfc) 範囲 `[['00c0edfc', '00c0edff']]`
  - `UNCONDITIONAL_JUMP` [`00c0edfc`](#insn-00c0edfc) → [`00c0eff0`](#insn-00c0eff0)
- ブロック [`00c0ee00`](#insn-00c0ee00) 範囲 `[['00c0ee00', '00c0ee0f']]`
  - `FALL_THROUGH` [`00c0ee0c`](#insn-00c0ee0c) → [`00c0ee10`](#insn-00c0ee10)
- ブロック [`00c0ee10`](#insn-00c0ee10) 範囲 `[['00c0ee10', '00c0ee1f']]`
  - `CONDITIONAL_JUMP` [`00c0ee1c`](#insn-00c0ee1c) → [`00c0edf8`](#insn-00c0edf8)
  - `FALL_THROUGH` [`00c0ee1c`](#insn-00c0ee1c) → [`00c0ee20`](#insn-00c0ee20)
- ブロック [`00c0ee20`](#insn-00c0ee20) 範囲 `[['00c0ee20', '00c0ee2b']]`
  - `CONDITIONAL_JUMP` [`00c0ee28`](#insn-00c0ee28) → [`00c0ee34`](#insn-00c0ee34)
  - `FALL_THROUGH` [`00c0ee28`](#insn-00c0ee28) → [`00c0ee2c`](#insn-00c0ee2c)
- ブロック [`00c0ee2c`](#insn-00c0ee2c) 範囲 `[['00c0ee2c', '00c0ee33']]`
  - `UNCONDITIONAL_JUMP` [`00c0ee30`](#insn-00c0ee30) → [`00c0ee44`](#insn-00c0ee44)
- ブロック [`00c0ee34`](#insn-00c0ee34) 範囲 `[['00c0ee34', '00c0ee43']]`
  - `FALL_THROUGH` [`00c0ee40`](#insn-00c0ee40) → [`00c0ee44`](#insn-00c0ee44)
- ブロック [`00c0ee44`](#insn-00c0ee44) 範囲 `[['00c0ee44', '00c0ee57']]`
  - `CONDITIONAL_JUMP` [`00c0ee54`](#insn-00c0ee54) → [`00c0eff0`](#insn-00c0eff0)
  - `FALL_THROUGH` [`00c0ee54`](#insn-00c0ee54) → [`00c0ee58`](#insn-00c0ee58)
- ブロック [`00c0ee58`](#insn-00c0ee58) 範囲 `[['00c0ee58', '00c0ee77']]`
  - `CONDITIONAL_JUMP` [`00c0ee74`](#insn-00c0ee74) → [`00c0ef28`](#insn-00c0ef28)
  - `FALL_THROUGH` [`00c0ee74`](#insn-00c0ee74) → [`00c0ee78`](#insn-00c0ee78)
- ブロック [`00c0ee78`](#insn-00c0ee78) 範囲 `[['00c0ee78', '00c0ee7f']]`
  - `CONDITIONAL_JUMP` [`00c0ee7c`](#insn-00c0ee7c) → [`00c0ee94`](#insn-00c0ee94)
  - `FALL_THROUGH` [`00c0ee7c`](#insn-00c0ee7c) → [`00c0ee80`](#insn-00c0ee80)
- ブロック [`00c0ee80`](#insn-00c0ee80) 範囲 `[['00c0ee80', '00c0ee87']]`
  - `FALL_THROUGH` [`00c0ee84`](#insn-00c0ee84) → [`00c0ee88`](#insn-00c0ee88)
- ブロック [`00c0ee88`](#insn-00c0ee88) 範囲 `[['00c0ee88', '00c0ee93']]`
  - `UNCONDITIONAL_JUMP` [`00c0ee90`](#insn-00c0ee90) → [`00c0eeb8`](#insn-00c0eeb8)
- ブロック [`00c0ee94`](#insn-00c0ee94) 範囲 `[['00c0ee94', '00c0ee9b']]`
  - `CONDITIONAL_JUMP` [`00c0ee98`](#insn-00c0ee98) → [`00c0eeac`](#insn-00c0eeac)
  - `FALL_THROUGH` [`00c0ee98`](#insn-00c0ee98) → [`00c0ee9c`](#insn-00c0ee9c)
- ブロック [`00c0ee9c`](#insn-00c0ee9c) 範囲 `[['00c0ee9c', '00c0eeab']]`
  - `UNCONDITIONAL_JUMP` [`00c0eea8`](#insn-00c0eea8) → [`00c0eeb4`](#insn-00c0eeb4)
- ブロック [`00c0eeac`](#insn-00c0eeac) 範囲 `[['00c0eeac', '00c0eeb3']]`
  - `FALL_THROUGH` [`00c0eeb0`](#insn-00c0eeb0) → [`00c0eeb4`](#insn-00c0eeb4)
- ブロック [`00c0eeb4`](#insn-00c0eeb4) 範囲 `[['00c0eeb4', '00c0eeb7']]`
  - `FALL_THROUGH` [`00c0eeb4`](#insn-00c0eeb4) → [`00c0eeb8`](#insn-00c0eeb8)
- ブロック [`00c0eeb8`](#insn-00c0eeb8) 範囲 `[['00c0eeb8', '00c0eee3']]`
  - `CONDITIONAL_JUMP` [`00c0eee0`](#insn-00c0eee0) → [`00c0eef4`](#insn-00c0eef4)
  - `FALL_THROUGH` [`00c0eee0`](#insn-00c0eee0) → [`00c0eee4`](#insn-00c0eee4)
- ブロック [`00c0eee4`](#insn-00c0eee4) 範囲 `[['00c0eee4', '00c0eef3']]`
  - `UNCONDITIONAL_JUMP` [`00c0eef0`](#insn-00c0eef0) → [`00c0ef14`](#insn-00c0ef14)
- ブロック [`00c0eef4`](#insn-00c0eef4) 範囲 `[['00c0eef4', '00c0eef7']]`
  - `CONDITIONAL_JUMP` [`00c0eef4`](#insn-00c0eef4) → [`00c0ef08`](#insn-00c0ef08)
  - `FALL_THROUGH` [`00c0eef4`](#insn-00c0eef4) → [`00c0eef8`](#insn-00c0eef8)
- ブロック [`00c0eef8`](#insn-00c0eef8) 範囲 `[['00c0eef8', '00c0ef07']]`
  - `UNCONDITIONAL_JUMP` [`00c0ef04`](#insn-00c0ef04) → [`00c0ef10`](#insn-00c0ef10)
- ブロック [`00c0ef08`](#insn-00c0ef08) 範囲 `[['00c0ef08', '00c0ef0f']]`
  - `FALL_THROUGH` [`00c0ef0c`](#insn-00c0ef0c) → [`00c0ef10`](#insn-00c0ef10)
- ブロック [`00c0ef10`](#insn-00c0ef10) 範囲 `[['00c0ef10', '00c0ef13']]`
  - `FALL_THROUGH` [`00c0ef10`](#insn-00c0ef10) → [`00c0ef14`](#insn-00c0ef14)
- ブロック [`00c0ef14`](#insn-00c0ef14) 範囲 `[['00c0ef14', '00c0ef27']]`
  - `FALL_THROUGH` [`00c0ef24`](#insn-00c0ef24) → [`00c0ef28`](#insn-00c0ef28)
- ブロック [`00c0ef28`](#insn-00c0ef28) 範囲 `[['00c0ef28', '00c0ef33']]`
  - `CONDITIONAL_JUMP` [`00c0ef30`](#insn-00c0ef30) → [`00c0ef3c`](#insn-00c0ef3c)
  - `FALL_THROUGH` [`00c0ef30`](#insn-00c0ef30) → [`00c0ef34`](#insn-00c0ef34)
- ブロック [`00c0ef34`](#insn-00c0ef34) 範囲 `[['00c0ef34', '00c0ef3b']]`
  - `UNCONDITIONAL_JUMP` [`00c0ef38`](#insn-00c0ef38) → [`00c0ef50`](#insn-00c0ef50)
- ブロック [`00c0ef3c`](#insn-00c0ef3c) 範囲 `[['00c0ef3c', '00c0ef4f']]`
  - `FALL_THROUGH` [`00c0ef4c`](#insn-00c0ef4c) → [`00c0ef50`](#insn-00c0ef50)
- ブロック [`00c0ef50`](#insn-00c0ef50) 範囲 `[['00c0ef50', '00c0ef57']]`
  - `CONDITIONAL_JUMP` [`00c0ef54`](#insn-00c0ef54) → [`00c0efa8`](#insn-00c0efa8)
  - `FALL_THROUGH` [`00c0ef54`](#insn-00c0ef54) → [`00c0ef58`](#insn-00c0ef58)
- ブロック [`00c0ef58`](#insn-00c0ef58) 範囲 `[['00c0ef58', '00c0ef7b']]`
  - `CONDITIONAL_JUMP` [`00c0ef78`](#insn-00c0ef78) → [`00c0eff0`](#insn-00c0eff0)
  - `FALL_THROUGH` [`00c0ef78`](#insn-00c0ef78) → [`00c0ef7c`](#insn-00c0ef7c)
- ブロック [`00c0ef7c`](#insn-00c0ef7c) 範囲 `[['00c0ef7c', '00c0ef83']]`
  - `CONDITIONAL_JUMP` [`00c0ef80`](#insn-00c0ef80) → [`00c0efa0`](#insn-00c0efa0)
  - `FALL_THROUGH` [`00c0ef80`](#insn-00c0ef80) → [`00c0ef84`](#insn-00c0ef84)
- ブロック [`00c0ef84`](#insn-00c0ef84) 範囲 `[['00c0ef84', '00c0ef8b']]`
  - `CONDITIONAL_JUMP` [`00c0ef88`](#insn-00c0ef88) → [`00c0eff0`](#insn-00c0eff0)
  - `FALL_THROUGH` [`00c0ef88`](#insn-00c0ef88) → [`00c0ef8c`](#insn-00c0ef8c)
- ブロック [`00c0ef8c`](#insn-00c0ef8c) 範囲 `[['00c0ef8c', '00c0ef93']]`
  - `CONDITIONAL_JUMP` [`00c0ef90`](#insn-00c0ef90) → [`00c0eff0`](#insn-00c0eff0)
  - `FALL_THROUGH` [`00c0ef90`](#insn-00c0ef90) → [`00c0ef94`](#insn-00c0ef94)
- ブロック [`00c0ef94`](#insn-00c0ef94) 範囲 `[['00c0ef94', '00c0ef9f']]`
  - `CONDITIONAL_JUMP` [`00c0ef9c`](#insn-00c0ef9c) → [`00c0eff0`](#insn-00c0eff0)
  - `FALL_THROUGH` [`00c0ef9c`](#insn-00c0ef9c) → [`00c0efa0`](#insn-00c0efa0)
- ブロック [`00c0efa0`](#insn-00c0efa0) 範囲 `[['00c0efa0', '00c0efa7']]`
  - `UNCONDITIONAL_JUMP` [`00c0efa4`](#insn-00c0efa4) → [`00c0efcc`](#insn-00c0efcc)
- ブロック [`00c0efa8`](#insn-00c0efa8) 範囲 `[['00c0efa8', '00c0efb3']]`
  - `CONDITIONAL_JUMP` [`00c0efb0`](#insn-00c0efb0) → [`00c0efbc`](#insn-00c0efbc)
  - `FALL_THROUGH` [`00c0efb0`](#insn-00c0efb0) → [`00c0efb4`](#insn-00c0efb4)
- ブロック [`00c0efb4`](#insn-00c0efb4) 範囲 `[['00c0efb4', '00c0efbb']]`
  - `UNCONDITIONAL_JUMP` [`00c0efb8`](#insn-00c0efb8) → [`00c0efcc`](#insn-00c0efcc)
- ブロック [`00c0efbc`](#insn-00c0efbc) 範囲 `[['00c0efbc', '00c0efc7']]`
  - `CONDITIONAL_JUMP` [`00c0efc4`](#insn-00c0efc4) → [`00c0ef58`](#insn-00c0ef58)
  - `FALL_THROUGH` [`00c0efc4`](#insn-00c0efc4) → [`00c0efc8`](#insn-00c0efc8)
- ブロック [`00c0efc8`](#insn-00c0efc8) 範囲 `[['00c0efc8', '00c0efcb']]`
  - `FALL_THROUGH` [`00c0efc8`](#insn-00c0efc8) → [`00c0efcc`](#insn-00c0efcc)
- ブロック [`00c0efcc`](#insn-00c0efcc) 範囲 `[['00c0efcc', '00c0efdb']]`
  - `CONDITIONAL_JUMP` [`00c0efd8`](#insn-00c0efd8) → [`00c0edd0`](#insn-00c0edd0)
  - `FALL_THROUGH` [`00c0efd8`](#insn-00c0efd8) → [`00c0efdc`](#insn-00c0efdc)
- ブロック [`00c0efdc`](#insn-00c0efdc) 範囲 `[['00c0efdc', '00c0efef']]`
  - `UNCONDITIONAL_JUMP` [`00c0efec`](#insn-00c0efec) → [`00c0edd8`](#insn-00c0edd8)
- ブロック [`00c0eff0`](#insn-00c0eff0) 範囲 `[['00c0eff0', '00c0f013']]`
  - `CONDITIONAL_JUMP` [`00c0f010`](#insn-00c0f010) → [`00c0f024`](#insn-00c0f024)
  - `FALL_THROUGH` [`00c0f010`](#insn-00c0f010) → [`00c0f014`](#insn-00c0f014)
- ブロック [`00c0f014`](#insn-00c0f014) 範囲 `[['00c0f014', '00c0f023']]`
  - `UNCONDITIONAL_JUMP` [`00c0f020`](#insn-00c0f020) → [`00c0f044`](#insn-00c0f044)
- ブロック [`00c0f024`](#insn-00c0f024) 範囲 `[['00c0f024', '00c0f027']]`
  - `CONDITIONAL_JUMP` [`00c0f024`](#insn-00c0f024) → [`00c0f038`](#insn-00c0f038)
  - `FALL_THROUGH` [`00c0f024`](#insn-00c0f024) → [`00c0f028`](#insn-00c0f028)
- ブロック [`00c0f028`](#insn-00c0f028) 範囲 `[['00c0f028', '00c0f037']]`
  - `UNCONDITIONAL_JUMP` [`00c0f034`](#insn-00c0f034) → [`00c0f040`](#insn-00c0f040)
- ブロック [`00c0f038`](#insn-00c0f038) 範囲 `[['00c0f038', '00c0f03f']]`
  - `FALL_THROUGH` [`00c0f03c`](#insn-00c0f03c) → [`00c0f040`](#insn-00c0f040)
- ブロック [`00c0f040`](#insn-00c0f040) 範囲 `[['00c0f040', '00c0f043']]`
  - `FALL_THROUGH` [`00c0f040`](#insn-00c0f040) → [`00c0f044`](#insn-00c0f044)
- ブロック [`00c0f044`](#insn-00c0f044) 範囲 `[['00c0f044', '00c0f063']]`
  - `FALL_THROUGH` [`00c0f060`](#insn-00c0f060) → [`00c0f064`](#insn-00c0f064)
- ブロック [`00c0f064`](#insn-00c0f064) 範囲 `[['00c0f064', '00c0f067']]`
  - `CONDITIONAL_JUMP` [`00c0f064`](#insn-00c0f064) → [`00c0f154`](#insn-00c0f154)
  - `FALL_THROUGH` [`00c0f064`](#insn-00c0f064) → [`00c0f068`](#insn-00c0f068)
- ブロック [`00c0f068`](#insn-00c0f068) 範囲 `[['00c0f068', '00c0f087']]`
  - `CONDITIONAL_JUMP` [`00c0f084`](#insn-00c0f084) → [`00c0f090`](#insn-00c0f090)
  - `FALL_THROUGH` [`00c0f084`](#insn-00c0f084) → [`00c0f088`](#insn-00c0f088)
- ブロック [`00c0f088`](#insn-00c0f088) 範囲 `[['00c0f088', '00c0f08f']]`
  - `FALL_THROUGH` [`00c0f08c`](#insn-00c0f08c) → [`00c0f090`](#insn-00c0f090)
- ブロック [`00c0f090`](#insn-00c0f090) 範囲 `[['00c0f090', '00c0f093']]`
  - `CONDITIONAL_JUMP` [`00c0f090`](#insn-00c0f090) → [`00c0f0a8`](#insn-00c0f0a8)
  - `FALL_THROUGH` [`00c0f090`](#insn-00c0f090) → [`00c0f094`](#insn-00c0f094)
- ブロック [`00c0f094`](#insn-00c0f094) 範囲 `[['00c0f094', '00c0f09f']]`
  - `CONDITIONAL_JUMP` [`00c0f09c`](#insn-00c0f09c) → [`00c0f0b8`](#insn-00c0f0b8)
  - `FALL_THROUGH` [`00c0f09c`](#insn-00c0f09c) → [`00c0f0a0`](#insn-00c0f0a0)
- ブロック [`00c0f0a0`](#insn-00c0f0a0) 範囲 `[['00c0f0a0', '00c0f0a7']]`
  - `UNCONDITIONAL_JUMP` [`00c0f0a4`](#insn-00c0f0a4) → [`00c0f0c8`](#insn-00c0f0c8)
- ブロック [`00c0f0a8`](#insn-00c0f0a8) 範囲 `[['00c0f0a8', '00c0f0af']]`
  - `CONDITIONAL_JUMP` [`00c0f0ac`](#insn-00c0f0ac) → [`00c0f0d8`](#insn-00c0f0d8)
  - `FALL_THROUGH` [`00c0f0ac`](#insn-00c0f0ac) → [`00c0f0b0`](#insn-00c0f0b0)
- ブロック [`00c0f0b0`](#insn-00c0f0b0) 範囲 `[['00c0f0b0', '00c0f0b3']]`
  - `CONDITIONAL_JUMP` [`00c0f0b0`](#insn-00c0f0b0) → [`00c0f10c`](#insn-00c0f10c)
  - `FALL_THROUGH` [`00c0f0b0`](#insn-00c0f0b0) → [`00c0f0b4`](#insn-00c0f0b4)
- ブロック [`00c0f0b4`](#insn-00c0f0b4) 範囲 `[['00c0f0b4', '00c0f0b7']]`
  - `UNCONDITIONAL_JUMP` [`00c0f0b4`](#insn-00c0f0b4) → [`00c0f118`](#insn-00c0f118)
- ブロック [`00c0f0b8`](#insn-00c0f0b8) 範囲 `[['00c0f0b8', '00c0f0c7']]`
  - `FALL_THROUGH` [`00c0f0c4`](#insn-00c0f0c4) → [`00c0f0c8`](#insn-00c0f0c8)
- ブロック [`00c0f0c8`](#insn-00c0f0c8) 範囲 `[['00c0f0c8', '00c0f0d7']]`
  - `CONDITIONAL_JUMP` [`00c0f0d4`](#insn-00c0f0d4) → [`00c0f0b0`](#insn-00c0f0b0)
  - `FALL_THROUGH` [`00c0f0d4`](#insn-00c0f0d4) → [`00c0f0d8`](#insn-00c0f0d8)
- ブロック [`00c0f0d8`](#insn-00c0f0d8) 範囲 `[['00c0f0d8', '00c0f0e3']]`
  - `CONDITIONAL_JUMP` [`00c0f0e0`](#insn-00c0f0e0) → [`00c0f0ec`](#insn-00c0f0ec)
  - `FALL_THROUGH` [`00c0f0e0`](#insn-00c0f0e0) → [`00c0f0e4`](#insn-00c0f0e4)
- ブロック [`00c0f0e4`](#insn-00c0f0e4) 範囲 `[['00c0f0e4', '00c0f0eb']]`
  - `UNCONDITIONAL_JUMP` [`00c0f0e8`](#insn-00c0f0e8) → [`00c0f0fc`](#insn-00c0f0fc)
- ブロック [`00c0f0ec`](#insn-00c0f0ec) 範囲 `[['00c0f0ec', '00c0f0fb']]`
  - `FALL_THROUGH` [`00c0f0f8`](#insn-00c0f0f8) → [`00c0f0fc`](#insn-00c0f0fc)
- ブロック [`00c0f0fc`](#insn-00c0f0fc) 範囲 `[['00c0f0fc', '00c0f10b']]`
  - `CONDITIONAL_JUMP` [`00c0f108`](#insn-00c0f108) → [`00c0f118`](#insn-00c0f118)
  - `FALL_THROUGH` [`00c0f108`](#insn-00c0f108) → [`00c0f10c`](#insn-00c0f10c)
- ブロック [`00c0f10c`](#insn-00c0f10c) 範囲 `[['00c0f10c', '00c0f117']]`
  - `FALL_THROUGH` [`00c0f114`](#insn-00c0f114) → [`00c0f118`](#insn-00c0f118)
- ブロック [`00c0f118`](#insn-00c0f118) 範囲 `[['00c0f118', '00c0f11f']]`
  - `CONDITIONAL_JUMP` [`00c0f11c`](#insn-00c0f11c) → [`00c0f128`](#insn-00c0f128)
  - `FALL_THROUGH` [`00c0f11c`](#insn-00c0f11c) → [`00c0f120`](#insn-00c0f120)
- ブロック [`00c0f120`](#insn-00c0f120) 範囲 `[['00c0f120', '00c0f127']]`
  - `FALL_THROUGH` [`00c0f124`](#insn-00c0f124) → [`00c0f128`](#insn-00c0f128)
- ブロック [`00c0f128`](#insn-00c0f128) 範囲 `[['00c0f128', '00c0f147']]`
  - `FALL_THROUGH` [`00c0f144`](#insn-00c0f144) → [`00c0f148`](#insn-00c0f148)
- ブロック [`00c0f148`](#insn-00c0f148) 範囲 `[['00c0f148', '00c0f14f']]`
- ブロック [`00c0f150`](#insn-00c0f150) 範囲 `[['00c0f150', '00c0f153']]`
- ブロック [`00c0f154`](#insn-00c0f154) 範囲 `[['00c0f154', '00c0f163']]`
  - `CONDITIONAL_JUMP` [`00c0f160`](#insn-00c0f160) → [`00c0f068`](#insn-00c0f068)
  - `FALL_THROUGH` [`00c0f160`](#insn-00c0f160) → [`00c0f164`](#insn-00c0f164)
- ブロック [`00c0f164`](#insn-00c0f164) 範囲 `[['00c0f164', '00c0f18f']]`
  - `UNCONDITIONAL_JUMP` [`00c0f18c`](#insn-00c0f18c) → [`00c0f068`](#insn-00c0f068)

## 命令位置別の参照

- [`00c0ecc4`](#insn-00c0ecc4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ecc8`](#insn-00c0ecc8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eccc`](#insn-00c0eccc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ecd0`](#insn-00c0ecd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ecd4`](#insn-00c0ecd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ecd8`](#insn-00c0ecd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ecf8`](#insn-00c0ecf8) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed00`](#insn-00c0ed00) → `00c9ce70`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0ed04`](#insn-00c0ed04) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed08`](#insn-00c0ed08) → `01129148`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIwE2idE` · 推定型 `undefined8`
- [`00c0ed08`](#insn-00c0ed08) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed0c`](#insn-00c0ed0c) → `01129148`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIwE2idE` · 推定型 `undefined8`
- [`00c0ed14`](#insn-00c0ed14) → [`00c0ed40`](#insn-00c0ed40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed20`](#insn-00c0ed20) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed24`](#insn-00c0ed24) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed30`](#insn-00c0ed30) → [`00c372cc`](../00c37/00c372cc.md) · `PARAM` · `ANALYSIS` · 関数 `00c372cc` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed34`](#insn-00c0ed34) → `00c9ce70`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0ed34`](#insn-00c0ed34) → `01129148`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIwE2idE` · 推定型 `undefined8`
- [`00c0ed3c`](#insn-00c0ed3c) → [`00c5f210`](../00c5f/00c5f210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f210` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed44`](#insn-00c0ed44) → `01129150`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00c0ed54`](#insn-00c0ed54) → [`00c0f150`](#insn-00c0f150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed5c`](#insn-00c0ed5c) → [`00c0f150`](#insn-00c0f150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed70`](#insn-00c0ed70) → `00c9cef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0ed74`](#insn-00c0ed74) → `00310f38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c0ed78`](#insn-00c0ed78) → `00310f1e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk114__num_get_base5__srcE` · 推定型 `string`
- [`00c0ed84`](#insn-00c0ed84) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed88`](#insn-00c0ed88) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed8c`](#insn-00c0ed8c) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ed90`](#insn-00c0ed90) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eda4`](#insn-00c0eda4) → [`00c5d1a0`](../00c5d/00c5d1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d1a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0eda8`](#insn-00c0eda8) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edac`](#insn-00c0edac) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edcc`](#insn-00c0edcc) → [`00c0edd8`](#insn-00c0edd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edd8`](#insn-00c0edd8) → [`00c0edf0`](#insn-00c0edf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ede4`](#insn-00c0ede4) → [`00c0ee00`](#insn-00c0ee00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edec`](#insn-00c0edec) → [`00c0ee10`](#insn-00c0ee10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edf4`](#insn-00c0edf4) → [`00c0ee20`](#insn-00c0ee20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edf8`](#insn-00c0edf8) → [`00c0ee58`](#insn-00c0ee58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0edfc`](#insn-00c0edfc) → [`00c0eff0`](#insn-00c0eff0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee1c`](#insn-00c0ee1c) → [`00c0edf8`](#insn-00c0edf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee28`](#insn-00c0ee28) → [`00c0ee34`](#insn-00c0ee34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee30`](#insn-00c0ee30) → [`00c0ee44`](#insn-00c0ee44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee54`](#insn-00c0ee54) → [`00c0eff0`](#insn-00c0eff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee58`](#insn-00c0ee58) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee5c`](#insn-00c0ee5c) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee74`](#insn-00c0ee74) → [`00c0ef28`](#insn-00c0ef28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee7c`](#insn-00c0ee7c) → [`00c0ee94`](#insn-00c0ee94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee8c`](#insn-00c0ee8c) → [`00c5d1a0`](../00c5d/00c5d1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d1a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee90`](#insn-00c0ee90) → [`00c0eeb8`](#insn-00c0eeb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ee98`](#insn-00c0ee98) → [`00c0eeac`](#insn-00c0eeac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eea0`](#insn-00c0eea0) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eea8`](#insn-00c0eea8) → [`00c0eeb4`](#insn-00c0eeb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eeac`](#insn-00c0eeac) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eeb0`](#insn-00c0eeb0) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eeb8`](#insn-00c0eeb8) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eebc`](#insn-00c0eebc) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eee0`](#insn-00c0eee0) → [`00c0eef4`](#insn-00c0eef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eeec`](#insn-00c0eeec) → [`00c5d1a0`](../00c5d/00c5d1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d1a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0eef0`](#insn-00c0eef0) → [`00c0ef14`](#insn-00c0ef14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eef4`](#insn-00c0eef4) → [`00c0ef08`](#insn-00c0ef08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eefc`](#insn-00c0eefc) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef04`](#insn-00c0ef04) → [`00c0ef10`](#insn-00c0ef10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef08`](#insn-00c0ef08) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef0c`](#insn-00c0ef0c) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef14`](#insn-00c0ef14) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef18`](#insn-00c0ef18) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef30`](#insn-00c0ef30) → [`00c0ef3c`](#insn-00c0ef3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef38`](#insn-00c0ef38) → [`00c0ef50`](#insn-00c0ef50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef54`](#insn-00c0ef54) → [`00c0efa8`](#insn-00c0efa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef60`](#insn-00c0ef60) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef78`](#insn-00c0ef78) → [`00c0eff0`](#insn-00c0eff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef80`](#insn-00c0ef80) → [`00c0efa0`](#insn-00c0efa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef88`](#insn-00c0ef88) → [`00c0eff0`](#insn-00c0eff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef90`](#insn-00c0ef90) → [`00c0eff0`](#insn-00c0eff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ef9c`](#insn-00c0ef9c) → [`00c0eff0`](#insn-00c0eff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efa0`](#insn-00c0efa0) → `00310f1e`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk114__num_get_base5__srcE` · 推定型 `string`
- [`00c0efa4`](#insn-00c0efa4) → [`00c0efcc`](#insn-00c0efcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efa8`](#insn-00c0efa8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efb0`](#insn-00c0efb0) → [`00c0efbc`](#insn-00c0efbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efb8`](#insn-00c0efb8) → [`00c0efcc`](#insn-00c0efcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efbc`](#insn-00c0efbc) → `Stack[-0x7c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efc4`](#insn-00c0efc4) → [`00c0ef58`](#insn-00c0ef58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efd8`](#insn-00c0efd8) → [`00c0edd0`](#insn-00c0edd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0efec`](#insn-00c0efec) → [`00c0edd8`](#insn-00c0edd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eff0`](#insn-00c0eff0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0eff4`](#insn-00c0eff4) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0effc`](#insn-00c0effc) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f010`](#insn-00c0f010) → [`00c0f024`](#insn-00c0f024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f01c`](#insn-00c0f01c) → [`00c5d1a0`](../00c5d/00c5d1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d1a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0f020`](#insn-00c0f020) → [`00c0f044`](#insn-00c0f044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f024`](#insn-00c0f024) → [`00c0f038`](#insn-00c0f038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f02c`](#insn-00c0f02c) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f034`](#insn-00c0f034) → [`00c0f040`](#insn-00c0f040) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f038`](#insn-00c0f038) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f03c`](#insn-00c0f03c) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f044`](#insn-00c0f044) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f048`](#insn-00c0f048) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f058`](#insn-00c0f058) → `01128fe0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c0f064`](#insn-00c0f064) → [`00c0f154`](#insn-00c0f154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f068`](#insn-00c0f068) → `01128fd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c0f06c`](#insn-00c0f06c) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f074`](#insn-00c0f074) → `002a62df`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f07c`](#insn-00c0f07c) → [`00c0bf3c`](../00c0b/00c0bf3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c0bf3c` · 推定シンボル `None` · 推定型 `None`
- [`00c0f084`](#insn-00c0f084) → [`00c0f090`](#insn-00c0f090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f090`](#insn-00c0f090) → [`00c0f0a8`](#insn-00c0f0a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f09c`](#insn-00c0f09c) → [`00c0f0b8`](#insn-00c0f0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0a4`](#insn-00c0f0a4) → [`00c0f0c8`](#insn-00c0f0c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0ac`](#insn-00c0f0ac) → [`00c0f0d8`](#insn-00c0f0d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0b0`](#insn-00c0f0b0) → [`00c0f10c`](#insn-00c0f10c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0b4`](#insn-00c0f0b4) → [`00c0f118`](#insn-00c0f118) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0d4`](#insn-00c0f0d4) → [`00c0f0b0`](#insn-00c0f0b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0e0`](#insn-00c0f0e0) → [`00c0f0ec`](#insn-00c0f0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f0e8`](#insn-00c0f0e8) → [`00c0f0fc`](#insn-00c0f0fc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f108`](#insn-00c0f108) → [`00c0f118`](#insn-00c0f118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f118`](#insn-00c0f118) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f11c`](#insn-00c0f11c) → [`00c0f128`](#insn-00c0f128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f120`](#insn-00c0f120) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f124`](#insn-00c0f124) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00c0f12c`](#insn-00c0f12c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f130`](#insn-00c0f130) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f134`](#insn-00c0f134) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f138`](#insn-00c0f138) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f13c`](#insn-00c0f13c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f140`](#insn-00c0f140) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f150`](#insn-00c0f150) → [`00c0726c`](../00c07/00c0726c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c0726c` · 推定シンボル `None` · 推定型 `None`
- [`00c0f158`](#insn-00c0f158) → `01128fe0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c0f15c`](#insn-00c0f15c) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00c0f160`](#insn-00c0f160) → [`00c0f068`](#insn-00c0f068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f168`](#insn-00c0f168) → `002b616c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f174`](#insn-00c0f174) → [`00c5e550`](../00c5e/00c5e550.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e550` · 推定シンボル `None` · 推定型 `None`
- [`00c0f178`](#insn-00c0f178) → `01128fd8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c0f180`](#insn-00c0f180) → `01128fe0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c0f184`](#insn-00c0f184) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0f188`](#insn-00c0f188) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0f18c`](#insn-00c0f18c) → [`00c0f068`](#insn-00c0f068) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0ecc4`](#insn-00c0ecc4)

~~~json
{
  "source": "00c0ecc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ecc8`](#insn-00c0ecc8)

~~~json
{
  "source": "00c0ecc8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eccc`](#insn-00c0eccc)

~~~json
{
  "source": "00c0eccc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ecd0`](#insn-00c0ecd0)

~~~json
{
  "source": "00c0ecd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ecd4`](#insn-00c0ecd4)

~~~json
{
  "source": "00c0ecd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ecd8`](#insn-00c0ecd8)

~~~json
{
  "source": "00c0ecd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ecf8`](#insn-00c0ecf8)

~~~json
{
  "source": "00c0ecf8",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ed00`](#insn-00c0ed00)

~~~json
{
  "source": "00c0ed00",
  "target": "00c9ce70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce70",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0ed04`](#insn-00c0ed04)

~~~json
{
  "source": "00c0ed04",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed08`](#insn-00c0ed08)

~~~json
{
  "source": "00c0ed08",
  "target": "01129148",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129148",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0ed08`](#insn-00c0ed08)

~~~json
{
  "source": "00c0ed08",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed0c`](#insn-00c0ed0c)

~~~json
{
  "source": "00c0ed0c",
  "target": "01129148",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129148",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0ed14`](#insn-00c0ed14)

~~~json
{
  "source": "00c0ed14",
  "target": "00c0ed40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed20`](#insn-00c0ed20)

~~~json
{
  "source": "00c0ed20",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed24`](#insn-00c0ed24)

~~~json
{
  "source": "00c0ed24",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed30`](#insn-00c0ed30)

~~~json
{
  "source": "00c0ed30",
  "target": "00c372cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ed34`](#insn-00c0ed34)

~~~json
{
  "source": "00c0ed34",
  "target": "00c9ce70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce70",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0ed34`](#insn-00c0ed34)

~~~json
{
  "source": "00c0ed34",
  "target": "01129148",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129148",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0ed3c`](#insn-00c0ed3c)

~~~json
{
  "source": "00c0ed3c",
  "target": "00c5f210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ed44`](#insn-00c0ed44)

~~~json
{
  "source": "00c0ed44",
  "target": "01129150",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129150",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0ed54`](#insn-00c0ed54)

~~~json
{
  "source": "00c0ed54",
  "target": "00c0f150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed5c`](#insn-00c0ed5c)

~~~json
{
  "source": "00c0ed5c",
  "target": "00c0f150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed70`](#insn-00c0ed70)

~~~json
{
  "source": "00c0ed70",
  "target": "00c9cef0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cef0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0ed74`](#insn-00c0ed74)

~~~json
{
  "source": "00c0ed74",
  "target": "00310f38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310f1e",
  "offset": 26,
  "size": 33,
  "datatype": "string",
  "bytes": "3031323334353637383961626364656641424344454678582b2d705069496e4e",
  "capture_start": "00310f1e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c0ed78`](#insn-00c0ed78)

~~~json
{
  "source": "00c0ed78",
  "target": "00310f1e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310f1e",
  "offset": 0,
  "size": 33,
  "datatype": "string",
  "bytes": "3031323334353637383961626364656641424344454678582b2d705069496e4e",
  "capture_start": "00310f1e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c0ed84`](#insn-00c0ed84)

~~~json
{
  "source": "00c0ed84",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed88`](#insn-00c0ed88)

~~~json
{
  "source": "00c0ed88",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ed8c`](#insn-00c0ed8c)

~~~json
{
  "source": "00c0ed8c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ed90`](#insn-00c0ed90)

~~~json
{
  "source": "00c0ed90",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eda4`](#insn-00c0eda4)

~~~json
{
  "source": "00c0eda4",
  "target": "00c5d1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0eda8`](#insn-00c0eda8)

~~~json
{
  "source": "00c0eda8",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edac`](#insn-00c0edac)

~~~json
{
  "source": "00c0edac",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edcc`](#insn-00c0edcc)

~~~json
{
  "source": "00c0edcc",
  "target": "00c0edd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edd8`](#insn-00c0edd8)

~~~json
{
  "source": "00c0edd8",
  "target": "00c0edf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ede4`](#insn-00c0ede4)

~~~json
{
  "source": "00c0ede4",
  "target": "00c0ee00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edec`](#insn-00c0edec)

~~~json
{
  "source": "00c0edec",
  "target": "00c0ee10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edf4`](#insn-00c0edf4)

~~~json
{
  "source": "00c0edf4",
  "target": "00c0ee20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edf8`](#insn-00c0edf8)

~~~json
{
  "source": "00c0edf8",
  "target": "00c0ee58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0edfc`](#insn-00c0edfc)

~~~json
{
  "source": "00c0edfc",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee1c`](#insn-00c0ee1c)

~~~json
{
  "source": "00c0ee1c",
  "target": "00c0edf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee28`](#insn-00c0ee28)

~~~json
{
  "source": "00c0ee28",
  "target": "00c0ee34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee30`](#insn-00c0ee30)

~~~json
{
  "source": "00c0ee30",
  "target": "00c0ee44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee54`](#insn-00c0ee54)

~~~json
{
  "source": "00c0ee54",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee58`](#insn-00c0ee58)

~~~json
{
  "source": "00c0ee58",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee5c`](#insn-00c0ee5c)

~~~json
{
  "source": "00c0ee5c",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee74`](#insn-00c0ee74)

~~~json
{
  "source": "00c0ee74",
  "target": "00c0ef28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee7c`](#insn-00c0ee7c)

~~~json
{
  "source": "00c0ee7c",
  "target": "00c0ee94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee8c`](#insn-00c0ee8c)

~~~json
{
  "source": "00c0ee8c",
  "target": "00c5d1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ee90`](#insn-00c0ee90)

~~~json
{
  "source": "00c0ee90",
  "target": "00c0eeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ee98`](#insn-00c0ee98)

~~~json
{
  "source": "00c0ee98",
  "target": "00c0eeac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eea0`](#insn-00c0eea0)

~~~json
{
  "source": "00c0eea0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eea8`](#insn-00c0eea8)

~~~json
{
  "source": "00c0eea8",
  "target": "00c0eeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eeac`](#insn-00c0eeac)

~~~json
{
  "source": "00c0eeac",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eeb0`](#insn-00c0eeb0)

~~~json
{
  "source": "00c0eeb0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eeb8`](#insn-00c0eeb8)

~~~json
{
  "source": "00c0eeb8",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eebc`](#insn-00c0eebc)

~~~json
{
  "source": "00c0eebc",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eee0`](#insn-00c0eee0)

~~~json
{
  "source": "00c0eee0",
  "target": "00c0eef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eeec`](#insn-00c0eeec)

~~~json
{
  "source": "00c0eeec",
  "target": "00c5d1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0eef0`](#insn-00c0eef0)

~~~json
{
  "source": "00c0eef0",
  "target": "00c0ef14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eef4`](#insn-00c0eef4)

~~~json
{
  "source": "00c0eef4",
  "target": "00c0ef08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eefc`](#insn-00c0eefc)

~~~json
{
  "source": "00c0eefc",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef04`](#insn-00c0ef04)

~~~json
{
  "source": "00c0ef04",
  "target": "00c0ef10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef08`](#insn-00c0ef08)

~~~json
{
  "source": "00c0ef08",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef0c`](#insn-00c0ef0c)

~~~json
{
  "source": "00c0ef0c",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef14`](#insn-00c0ef14)

~~~json
{
  "source": "00c0ef14",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef18`](#insn-00c0ef18)

~~~json
{
  "source": "00c0ef18",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef30`](#insn-00c0ef30)

~~~json
{
  "source": "00c0ef30",
  "target": "00c0ef3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef38`](#insn-00c0ef38)

~~~json
{
  "source": "00c0ef38",
  "target": "00c0ef50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef54`](#insn-00c0ef54)

~~~json
{
  "source": "00c0ef54",
  "target": "00c0efa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef60`](#insn-00c0ef60)

~~~json
{
  "source": "00c0ef60",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ef78`](#insn-00c0ef78)

~~~json
{
  "source": "00c0ef78",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef80`](#insn-00c0ef80)

~~~json
{
  "source": "00c0ef80",
  "target": "00c0efa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef88`](#insn-00c0ef88)

~~~json
{
  "source": "00c0ef88",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef90`](#insn-00c0ef90)

~~~json
{
  "source": "00c0ef90",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ef9c`](#insn-00c0ef9c)

~~~json
{
  "source": "00c0ef9c",
  "target": "00c0eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efa0`](#insn-00c0efa0)

~~~json
{
  "source": "00c0efa0",
  "target": "00310f1e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310f1e",
  "offset": 0,
  "size": 33,
  "datatype": "string",
  "bytes": "3031323334353637383961626364656641424344454678582b2d705069496e4e",
  "capture_start": "00310f1e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c0efa4`](#insn-00c0efa4)

~~~json
{
  "source": "00c0efa4",
  "target": "00c0efcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efa8`](#insn-00c0efa8)

~~~json
{
  "source": "00c0efa8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efb0`](#insn-00c0efb0)

~~~json
{
  "source": "00c0efb0",
  "target": "00c0efbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efb8`](#insn-00c0efb8)

~~~json
{
  "source": "00c0efb8",
  "target": "00c0efcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efbc`](#insn-00c0efbc)

~~~json
{
  "source": "00c0efbc",
  "target": "Stack[-0x7c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efc4`](#insn-00c0efc4)

~~~json
{
  "source": "00c0efc4",
  "target": "00c0ef58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efd8`](#insn-00c0efd8)

~~~json
{
  "source": "00c0efd8",
  "target": "00c0edd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0efec`](#insn-00c0efec)

~~~json
{
  "source": "00c0efec",
  "target": "00c0edd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eff0`](#insn-00c0eff0)

~~~json
{
  "source": "00c0eff0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0eff4`](#insn-00c0eff4)

~~~json
{
  "source": "00c0eff4",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0effc`](#insn-00c0effc)

~~~json
{
  "source": "00c0effc",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f010`](#insn-00c0f010)

~~~json
{
  "source": "00c0f010",
  "target": "00c0f024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f01c`](#insn-00c0f01c)

~~~json
{
  "source": "00c0f01c",
  "target": "00c5d1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f020`](#insn-00c0f020)

~~~json
{
  "source": "00c0f020",
  "target": "00c0f044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f024`](#insn-00c0f024)

~~~json
{
  "source": "00c0f024",
  "target": "00c0f038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f02c`](#insn-00c0f02c)

~~~json
{
  "source": "00c0f02c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f034`](#insn-00c0f034)

~~~json
{
  "source": "00c0f034",
  "target": "00c0f040",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f038`](#insn-00c0f038)

~~~json
{
  "source": "00c0f038",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f03c`](#insn-00c0f03c)

~~~json
{
  "source": "00c0f03c",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f044`](#insn-00c0f044)

~~~json
{
  "source": "00c0f044",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f048`](#insn-00c0f048)

~~~json
{
  "source": "00c0f048",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f058`](#insn-00c0f058)

~~~json
{
  "source": "00c0f058",
  "target": "01128fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128fe0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0f064`](#insn-00c0f064)

~~~json
{
  "source": "00c0f064",
  "target": "00c0f154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f068`](#insn-00c0f068)

~~~json
{
  "source": "00c0f068",
  "target": "01128fd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128fd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0f06c`](#insn-00c0f06c)

~~~json
{
  "source": "00c0f06c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f074`](#insn-00c0f074)

~~~json
{
  "source": "00c0f074",
  "target": "002a62df",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f07c`](#insn-00c0f07c)

~~~json
{
  "source": "00c0f07c",
  "target": "00c0bf3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f084`](#insn-00c0f084)

~~~json
{
  "source": "00c0f084",
  "target": "00c0f090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f090`](#insn-00c0f090)

~~~json
{
  "source": "00c0f090",
  "target": "00c0f0a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f09c`](#insn-00c0f09c)

~~~json
{
  "source": "00c0f09c",
  "target": "00c0f0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0a4`](#insn-00c0f0a4)

~~~json
{
  "source": "00c0f0a4",
  "target": "00c0f0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0ac`](#insn-00c0f0ac)

~~~json
{
  "source": "00c0f0ac",
  "target": "00c0f0d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0b0`](#insn-00c0f0b0)

~~~json
{
  "source": "00c0f0b0",
  "target": "00c0f10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0b4`](#insn-00c0f0b4)

~~~json
{
  "source": "00c0f0b4",
  "target": "00c0f118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0d4`](#insn-00c0f0d4)

~~~json
{
  "source": "00c0f0d4",
  "target": "00c0f0b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0e0`](#insn-00c0f0e0)

~~~json
{
  "source": "00c0f0e0",
  "target": "00c0f0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f0e8`](#insn-00c0f0e8)

~~~json
{
  "source": "00c0f0e8",
  "target": "00c0f0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f108`](#insn-00c0f108)

~~~json
{
  "source": "00c0f108",
  "target": "00c0f118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f118`](#insn-00c0f118)

~~~json
{
  "source": "00c0f118",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f11c`](#insn-00c0f11c)

~~~json
{
  "source": "00c0f11c",
  "target": "00c0f128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f120`](#insn-00c0f120)

~~~json
{
  "source": "00c0f120",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f124`](#insn-00c0f124)

~~~json
{
  "source": "00c0f124",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f12c`](#insn-00c0f12c)

~~~json
{
  "source": "00c0f12c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f130`](#insn-00c0f130)

~~~json
{
  "source": "00c0f130",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f134`](#insn-00c0f134)

~~~json
{
  "source": "00c0f134",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f138`](#insn-00c0f138)

~~~json
{
  "source": "00c0f138",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f13c`](#insn-00c0f13c)

~~~json
{
  "source": "00c0f13c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f140`](#insn-00c0f140)

~~~json
{
  "source": "00c0f140",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f150`](#insn-00c0f150)

~~~json
{
  "source": "00c0f150",
  "target": "00c0726c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f158`](#insn-00c0f158)

~~~json
{
  "source": "00c0f158",
  "target": "01128fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128fe0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0f15c`](#insn-00c0f15c)

~~~json
{
  "source": "00c0f15c",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f160`](#insn-00c0f160)

~~~json
{
  "source": "00c0f160",
  "target": "00c0f068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f168`](#insn-00c0f168)

~~~json
{
  "source": "00c0f168",
  "target": "002b616c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f174`](#insn-00c0f174)

~~~json
{
  "source": "00c0f174",
  "target": "00c5e550",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f178`](#insn-00c0f178)

~~~json
{
  "source": "00c0f178",
  "target": "01128fd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128fd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0f180`](#insn-00c0f180)

~~~json
{
  "source": "00c0f180",
  "target": "01128fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128fe0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0f184`](#insn-00c0f184)

~~~json
{
  "source": "00c0f184",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0f188`](#insn-00c0f188)

~~~json
{
  "source": "00c0f188",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0f18c`](#insn-00c0f18c)

~~~json
{
  "source": "00c0f18c",
  "target": "00c0f068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
