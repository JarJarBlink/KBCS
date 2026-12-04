# 00bdcba8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdc924`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc924.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-b91577222f53b4a22ed20a7332d889a9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcba8",
  "name": "_ZN8firebase4auth22FederatedOAuthProvider6SignInEPNS0_8AuthDataE",
  "size": 584,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d2e87d935ce2ef20c466745e3f3a076f357f0faf6713c2987a86ba4263054493",
  "source_text_sha256": "d2e87d935ce2ef20c466745e3f3a076f357f0faf6713c2987a86ba4263054493",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcba8",
        "00bdcdef"
      ]
    ],
    "bytes_sha256": "028f14d4239943e60238bf29d6d4817b7bb26938ca5259cef29ab94a637241d8",
    "instruction_count": 146,
    "instruction_bytes": 584,
    "body_bytes": 584,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00bdcf4c](../00bdc/00bdcf4c.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bd80](../00c5b/00c5bd80.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5d150](../00c5d/00c5d150.md)
- [00c5ee90](../00c5e/00c5ee90.md)
- [00c5f000](../00c5f/00c5f000.md)
- [00c5f060](../00c5f/00c5f060.md)
- [00c5f110](../00c5f/00c5f110.md)
- [00c5f130](../00c5f/00c5f130.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5209 bytes

~~~c

void _ZN8firebase4auth22FederatedOAuthProvider6SignInEPNS0_8AuthDataE
               (undefined8 param_1,long param_2,undefined8 *param_3)

{
  long lVar1;
  undefined *puVar2;
  long *plVar3;
  undefined8 uVar4;
  ulong uVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  long lVar8;
  long lVar9;
  undefined8 *puVar10;
  undefined1 auStack_1d0 [16];
  ulong local_1c0 [2];
  void *local_1b0;
  ulong uStack_1a8;
  undefined8 uStack_1a0;
  void *local_198;
  undefined8 *local_190;
  undefined8 uStack_188;
  undefined8 uStack_180;
  undefined8 local_178;
  undefined8 local_170;
  undefined8 uStack_168;
  undefined8 uStack_160;
  undefined8 uStack_158;
  undefined8 local_150;
  undefined8 uStack_148;
  undefined8 local_140;
  undefined8 uStack_138;
  undefined8 local_130;
  undefined8 uStack_128;
  undefined8 uStack_120;
  undefined8 uStack_118;
  undefined8 local_110;
  undefined8 uStack_108;
  undefined8 uStack_100;
  undefined8 uStack_f8;
  undefined8 local_f0;
  undefined8 uStack_e8;
  undefined8 uStack_e0;
  undefined8 uStack_d8;
  undefined8 local_d0;
  undefined8 uStack_c8;
  undefined8 uStack_c0;
  undefined8 uStack_b8;
  undefined8 local_b0;
  undefined8 uStack_a8;
  undefined8 uStack_a0;
  undefined8 uStack_98;
  undefined8 local_90;
  undefined1 auStack_80 [16];
  long local_70;
  
                    /* try { // try from 00bdcba8 to 00cdcbb3 has its CatchHandler @ 00be031c */
                    /* try { // try from 00bdcbb4 to 00cdcddb has its CatchHandler @ 00bd8234 */
  lVar1 = tpidr_el0;
  local_70 = *(long *)(lVar1 + 0x28);
  puVar10 = param_3 + 2;
  plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_3);
  local_190 = &uStack_188;
  local_90 = 0;
  uStack_a8 = 0;
  local_b0 = 0;
  uStack_98 = 0;
  uStack_a0 = 0;
  uStack_c8 = 0;
  local_d0 = 0;
  uStack_b8 = 0;
  uStack_c0 = 0;
  uStack_e8 = 0;
  local_f0 = 0;
  uStack_d8 = 0;
  uStack_e0 = 0;
  uStack_108 = 0;
  local_110 = 0;
  uStack_f8 = 0;
  uStack_100 = 0;
  uStack_128 = 0;
  uStack_118 = 0;
  uStack_120 = 0;
  uStack_188 = 0;
  uStack_180 = 0;
  uStack_1a8 = 0;
  local_1b0 = (void *)0x0;
  local_198 = (void *)0x0;
  uStack_1a0 = 0;
  local_1c0[1] = 0;
  local_1c0[0] = 0;
  local_178 = 0;
  local_170 = 0;
  local_140 = 0;
  uStack_138 = 0;
  local_130 = 0;
  uStack_160 = 0;
  uStack_168 = 0;
  local_150 = 0;
  uStack_158 = 0;
  uStack_148 = 0;
  _ZN8firebase4auth4UserC2Ev(&uStack_128);
  _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEiRKS5_
            (auStack_80,puVar10,6,local_1c0);
  _ZN8firebase4auth4UserD2Ev(&uStack_128);
  _ZN8firebase4auth10CredentialD2Ev(&local_150);
  _ZN8firebase4auth10CredentialD2Ev(&local_178);
  _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
            (&local_190,uStack_188);
  if ((uStack_1a8 & 1) != 0) {
    _ZdlPv(local_198);
  }
  if ((local_1c0[0] & 1) != 0) {
    _ZdlPv(local_1b0);
  }
  uVar4 = FUN_00bdcf4c(param_3,param_2 + 8);
  uVar5 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                    (plVar3,puVar10,auStack_80);
  if ((uVar5 & 1) == 0) {
    uVar6 = FUN_00497ba4(plVar3,param_3[0x3f],DAT_01127fb8,*(undefined8 *)*param_3,uVar4);
    uVar5 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                      (plVar3,puVar10,auStack_80);
    if ((uVar5 & 1) == 0) {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_1d0,auStack_80);
      uVar7 = _ZNK8firebase3App9GetJNIEnvEv(*param_3);
      lVar8 = _Znwm(0x20);
      _ZN8firebase12FutureHandleC1ERKS0_(lVar8,auStack_1d0);
      puVar2 = 
      PTR__ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv_00c9cd50
      ;
      *(undefined8 **)(lVar8 + 0x10) = param_3;
      *(undefined **)(lVar8 + 0x18) = puVar2;
      if ((*(byte *)(param_3 + 0x28) & 1) == 0) {
        lVar9 = (long)param_3 + 0x141;
      }
      else {
        lVar9 = param_3[0x2a];
      }
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (uVar7,uVar6,
                 PTR__ZN8firebase4auth35FederatedAuthProviderFutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd68
                 ,lVar8,lVar9);
      _ZN8firebase12FutureHandleD2Ev(auStack_1d0);
    }
    (**(code **)(*plVar3 + 0xb8))(plVar3,uVar6);
  }
  (**(code **)(*plVar3 + 0xb8))(plVar3,uVar4);
  _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
            (param_1,puVar10,auStack_80);
  _ZN8firebase12FutureHandleD2Ev(auStack_80);
  if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* try { // try from 00bdcddc to 00cdcde7 has its CatchHandler @ 00be0268 */
                    /* try { // try from 00bdcde8 to 00cdcdf3 has its CatchHandler @ 00be0260 */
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
<a id="insn-00bdcba8"></a> `00bdcba8` | `ff 43 07 d1` | sub sp,sp,#0x1d0 | `FALL_THROUGH`
<a id="insn-00bdcbac"></a> `00bdcbac` | `fc 6f 17 a9` | stp x28,x27,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00bdcbb0"></a> `00bdcbb0` | `fa 67 18 a9` | stp x26,x25,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00bdcbb4"></a> `00bdcbb4` | `f8 5f 19 a9` | stp x24,x23,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00bdcbb8"></a> `00bdcbb8` | `f6 57 1a a9` | stp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00bdcbbc"></a> `00bdcbbc` | `f4 4f 1b a9` | stp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00bdcbc0"></a> `00bdcbc0` | `fd 7b 1c a9` | stp x29,x30,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-00bdcbc4"></a> `00bdcbc4` | `fd 03 07 91` | add x29,sp,#0x1c0 | `FALL_THROUGH`
<a id="insn-00bdcbc8"></a> `00bdcbc8` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdcbcc"></a> `00bdcbcc` | `69 17 40 f9` | ldr x9,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00bdcbd0"></a> `00bdcbd0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bdcbd4"></a> `00bdcbd4` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdcbd8"></a> `00bdcbd8` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bdcbdc"></a> `00bdcbdc` | `a9 03 1a f8` | stur x9,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00bdcbe0"></a> `00bdcbe0` | `60 06 41 f8` | ldr x0,[x19], #0x10 | `FALL_THROUGH`
<a id="insn-00bdcbe4"></a> `00bdcbe4` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bdcbe8"></a> `00bdcbe8` | `f2 fd 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcbec"></a> `00bdcbec` | `f9 43 00 91` | add x25,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcbf0"></a> `00bdcbf0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdcbf4"></a> `00bdcbf4` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bdcbf8"></a> `00bdcbf8` | `28 e3 00 91` | add x8,x25,#0x38 | `FALL_THROUGH`
<a id="insn-00bdcbfc"></a> `00bdcbfc` | `38 63 02 91` | add x24,x25,#0x98 | `FALL_THROUGH`
<a id="insn-00bdcc00"></a> `00bdcc00` | `ff a3 00 f9` | str xzr,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00bdcc04"></a> `00bdcc04` | `e0 03 09 ad` | stp q0,q0,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00bdcc08"></a> `00bdcc08` | `e0 03 08 ad` | stp q0,q0,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00bdcc0c"></a> `00bdcc0c` | `e0 03 07 ad` | stp q0,q0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00bdcc10"></a> `00bdcc10` | `e0 03 06 ad` | stp q0,q0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00bdcc14"></a> `00bdcc14` | `e0 03 05 ad` | stp q0,q0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bdcc18"></a> `00bdcc18` | `e0 03 04 ad` | stp q0,q0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bdcc1c"></a> `00bdcc1c` | `e0 03 03 ad` | stp q0,q0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdcc20"></a> `00bdcc20` | `e0 03 02 ad` | stp q0,q0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdcc24"></a> `00bdcc24` | `e0 03 01 ad` | stp q0,q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdcc28"></a> `00bdcc28` | `e0 07 80 3d` | str q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcc2c"></a> `00bdcc2c` | `ff 2f 00 f9` | str xzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bdcc30"></a> `00bdcc30` | `ff 63 00 b9` | str wzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdcc34"></a> `00bdcc34` | `ff 7f 09 a9` | stp xzr,xzr,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bdcc38"></a> `00bdcc38` | `ff 53 00 f9` | str xzr,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bdcc3c"></a> `00bdcc3c` | `e8 23 00 f9` | str x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdcc40"></a> `00bdcc40` | `e0 83 86 3c` | stur q0,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00bdcc44"></a> `00bdcc44` | `e0 83 87 3c` | stur q0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00bdcc48"></a> `00bdcc48` | `ff 8b 00 b9` | str wzr,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00bdcc4c"></a> `00bdcc4c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bdcc50"></a> `00bdcc50` | `90 08 02 94` | bl 0x00c5ee90 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc54"></a> `00bdcc54` | `a8 c3 01 d1` | sub x8,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdcc58"></a> `00bdcc58` | `e2 43 00 91` | add x2,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcc5c"></a> `00bdcc5c` | `c1 00 80 52` | mov w1,#0x6 | `FALL_THROUGH`
<a id="insn-00bdcc60"></a> `00bdcc60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcc64"></a> `00bdcc64` | `f9 43 00 91` | add x25,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcc68"></a> `00bdcc68` | `2a 09 02 94` | bl 0x00c5f110 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc6c"></a> `00bdcc6c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bdcc70"></a> `00bdcc70` | `44 fc 01 94` | bl 0x00c5bd80 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc74"></a> `00bdcc74` | `20 c3 01 91` | add x0,x25,#0x70 | `FALL_THROUGH`
<a id="insn-00bdcc78"></a> `00bdcc78` | `2e 09 02 94` | bl 0x00c5f130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc7c"></a> `00bdcc7c` | `20 23 01 91` | add x0,x25,#0x48 | `FALL_THROUGH`
<a id="insn-00bdcc80"></a> `00bdcc80` | `2c 09 02 94` | bl 0x00c5f130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc84"></a> `00bdcc84` | `e1 27 40 f9` | ldr x1,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bdcc88"></a> `00bdcc88` | `20 c3 00 91` | add x0,x25,#0x30 | `FALL_THROUGH`
<a id="insn-00bdcc8c"></a> `00bdcc8c` | `31 01 02 94` | bl 0x00c5d150 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcc90"></a> `00bdcc90` | `e8 a3 40 39` | ldrb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bdcc94"></a> `00bdcc94` | `68 00 00 36` | tbz w8,#0x0,0x00bdcca0 | `CONDITIONAL_JUMP`
<a id="insn-00bdcc98"></a> `00bdcc98` | `e0 1f 40 f9` | ldr x0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bdcc9c"></a> `00bdcc9c` | `51 f1 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcca0"></a> `00bdcca0` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcca4"></a> `00bdcca4` | `68 00 00 36` | tbz w8,#0x0,0x00bdccb0 | `CONDITIONAL_JUMP`
<a id="insn-00bdcca8"></a> `00bdcca8` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdccac"></a> `00bdccac` | `4d f1 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdccb0"></a> `00bdccb0` | `e1 22 00 91` | add x1,x23,#0x8 | `FALL_THROUGH`
<a id="insn-00bdccb4"></a> `00bdccb4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdccb8"></a> `00bdccb8` | `a5 00 00 94` | bl 0x00bdcf4c | `UNCONDITIONAL_CALL`
<a id="insn-00bdccbc"></a> `00bdccbc` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdccc0"></a> `00bdccc0` | `a2 c3 01 d1` | sub x2,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdccc4"></a> `00bdccc4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdccc8"></a> `00bdccc8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bdcccc"></a> `00bdcccc` | `cd 08 02 94` | bl 0x00c5f000 | `UNCONDITIONAL_CALL`
<a id="insn-00bdccd0"></a> `00bdccd0` | `00 06 00 37` | tbnz w0,#0x0,0x00bdcd90 | `CONDITIONAL_JUMP`
<a id="insn-00bdccd4"></a> `00bdccd4` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdccd8"></a> `00bdccd8` | `c1 fe 40 f9` | ldr x1,[x22, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bdccdc"></a> `00bdccdc` | `49 2a 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdcce0"></a> `00bdcce0` | `22 dd 47 f9` | ldr x2,[x9, #0xfb8] | `FALL_THROUGH`
<a id="insn-00bdcce4"></a> `00bdcce4` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bdcce8"></a> `00bdcce8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdccec"></a> `00bdccec` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bdccf0"></a> `00bdccf0` | `ad eb e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdccf4"></a> `00bdccf4` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdccf8"></a> `00bdccf8` | `a2 c3 01 d1` | sub x2,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdccfc"></a> `00bdccfc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdcd00"></a> `00bdcd00` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bdcd04"></a> `00bdcd04` | `bf 08 02 94` | bl 0x00c5f000 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd08"></a> `00bdcd08` | `a0 03 00 37` | tbnz w0,#0x0,0x00bdcd7c | `CONDITIONAL_JUMP`
<a id="insn-00bdcd0c"></a> `00bdcd0c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdcd10"></a> `00bdcd10` | `a1 c3 01 d1` | sub x1,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdcd14"></a> `00bdcd14` | `07 fd 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd18"></a> `00bdcd18` | `c0 02 40 f9` | ldr x0,[x22] | `FALL_THROUGH`
<a id="insn-00bdcd1c"></a> `00bdcd1c` | `a5 fd 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd20"></a> `00bdcd20` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bdcd24"></a> `00bdcd24` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bdcd28"></a> `00bdcd28` | `26 f1 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd2c"></a> `00bdcd2c` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00bdcd30"></a> `00bdcd30` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdcd34"></a> `00bdcd34` | `ff fc 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd38"></a> `00bdcd38` | `08 06 00 90` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdcd3c"></a> `00bdcd3c` | `08 a9 46 f9` | ldr x8,[x8, #0xd50] | `FALL_THROUGH`
<a id="insn-00bdcd40"></a> `00bdcd40` | `56 23 01 a9` | stp x22,x8,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcd44"></a> `00bdcd44` | `c8 02 45 39` | ldrb w8,[x22, #0x140] | `FALL_THROUGH`
<a id="insn-00bdcd48"></a> `00bdcd48` | `88 00 00 37` | tbnz w8,#0x0,0x00bdcd58 | `CONDITIONAL_JUMP`
<a id="insn-00bdcd4c"></a> `00bdcd4c` | `c8 02 05 91` | add x8,x22,#0x140 | `FALL_THROUGH`
<a id="insn-00bdcd50"></a> `00bdcd50` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcd54"></a> `00bdcd54` | `02 00 00 14` | b 0x00bdcd5c | `UNCONDITIONAL_JUMP`
<a id="insn-00bdcd58"></a> `00bdcd58` | `c4 aa 40 f9` | ldr x4,[x22, #0x150] | `FALL_THROUGH`
<a id="insn-00bdcd5c"></a> `00bdcd5c` | `02 06 00 90` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdcd60"></a> `00bdcd60` | `42 b4 46 f9` | ldr x2,[x2, #0xd68] | `FALL_THROUGH`
<a id="insn-00bdcd64"></a> `00bdcd64` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bdcd68"></a> `00bdcd68` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdcd6c"></a> `00bdcd6c` | `e3 03 1a aa` | mov x3,x26 | `FALL_THROUGH`
<a id="insn-00bdcd70"></a> `00bdcd70` | `40 fd 01 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd74"></a> `00bdcd74` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdcd78"></a> `00bdcd78` | `12 fc 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd7c"></a> `00bdcd7c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdcd80"></a> `00bdcd80` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdcd84"></a> `00bdcd84` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdcd88"></a> `00bdcd88` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdcd8c"></a> `00bdcd8c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcd90"></a> `00bdcd90` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdcd94"></a> `00bdcd94` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdcd98"></a> `00bdcd98` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdcd9c"></a> `00bdcd9c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdcda0"></a> `00bdcda0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcda4"></a> `00bdcda4` | `a2 c3 01 d1` | sub x2,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdcda8"></a> `00bdcda8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdcdac"></a> `00bdcdac` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bdcdb0"></a> `00bdcdb0` | `ac 08 02 94` | bl 0x00c5f060 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcdb4"></a> `00bdcdb4` | `a0 c3 01 d1` | sub x0,x29,#0x70 | `FALL_THROUGH`
<a id="insn-00bdcdb8"></a> `00bdcdb8` | `02 fc 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcdbc"></a> `00bdcdbc` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00bdcdc0"></a> `00bdcdc0` | `a9 03 5a f8` | ldur x9,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00bdcdc4"></a> `00bdcdc4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bdcdc8"></a> `00bdcdc8` | `21 01 00 54` | b.ne 0x00bdcdec | `CONDITIONAL_JUMP`
<a id="insn-00bdcdcc"></a> `00bdcdcc` | `fd 7b 5c a9` | ldp x29,x30,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-00bdcdd0"></a> `00bdcdd0` | `f4 4f 5b a9` | ldp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00bdcdd4"></a> `00bdcdd4` | `f6 57 5a a9` | ldp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00bdcdd8"></a> `00bdcdd8` | `f8 5f 59 a9` | ldp x24,x23,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00bdcddc"></a> `00bdcddc` | `fa 67 58 a9` | ldp x26,x25,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00bdcde0"></a> `00bdcde0` | `fc 6f 57 a9` | ldp x28,x27,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00bdcde4"></a> `00bdcde4` | `ff 43 07 91` | add sp,sp,#0x1d0 | `FALL_THROUGH`
<a id="insn-00bdcde8"></a> `00bdcde8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdcdec"></a> `00bdcdec` | `09 f1 01 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcba8`](#insn-00bdcba8) 範囲 `[['00bdcba8', '00bdcbb3']]`
  - `FALL_THROUGH` [`00bdcbb0`](#insn-00bdcbb0) → [`00bdcbb4`](#insn-00bdcbb4)
- ブロック [`00bdcbb4`](#insn-00bdcbb4) 範囲 `[['00bdcbb4', '00bdcc97']]`
  - `CONDITIONAL_JUMP` [`00bdcc94`](#insn-00bdcc94) → [`00bdcca0`](#insn-00bdcca0)
  - `FALL_THROUGH` [`00bdcc94`](#insn-00bdcc94) → [`00bdcc98`](#insn-00bdcc98)
- ブロック [`00bdcc98`](#insn-00bdcc98) 範囲 `[['00bdcc98', '00bdcc9f']]`
  - `FALL_THROUGH` [`00bdcc9c`](#insn-00bdcc9c) → [`00bdcca0`](#insn-00bdcca0)
- ブロック [`00bdcca0`](#insn-00bdcca0) 範囲 `[['00bdcca0', '00bdcca7']]`
  - `CONDITIONAL_JUMP` [`00bdcca4`](#insn-00bdcca4) → [`00bdccb0`](#insn-00bdccb0)
  - `FALL_THROUGH` [`00bdcca4`](#insn-00bdcca4) → [`00bdcca8`](#insn-00bdcca8)
- ブロック [`00bdcca8`](#insn-00bdcca8) 範囲 `[['00bdcca8', '00bdccaf']]`
  - `FALL_THROUGH` [`00bdccac`](#insn-00bdccac) → [`00bdccb0`](#insn-00bdccb0)
- ブロック [`00bdccb0`](#insn-00bdccb0) 範囲 `[['00bdccb0', '00bdccd3']]`
  - `CONDITIONAL_JUMP` [`00bdccd0`](#insn-00bdccd0) → [`00bdcd90`](#insn-00bdcd90)
  - `FALL_THROUGH` [`00bdccd0`](#insn-00bdccd0) → [`00bdccd4`](#insn-00bdccd4)
- ブロック [`00bdccd4`](#insn-00bdccd4) 範囲 `[['00bdccd4', '00bdcd0b']]`
  - `CONDITIONAL_JUMP` [`00bdcd08`](#insn-00bdcd08) → [`00bdcd7c`](#insn-00bdcd7c)
  - `FALL_THROUGH` [`00bdcd08`](#insn-00bdcd08) → [`00bdcd0c`](#insn-00bdcd0c)
- ブロック [`00bdcd0c`](#insn-00bdcd0c) 範囲 `[['00bdcd0c', '00bdcd4b']]`
  - `CONDITIONAL_JUMP` [`00bdcd48`](#insn-00bdcd48) → [`00bdcd58`](#insn-00bdcd58)
  - `FALL_THROUGH` [`00bdcd48`](#insn-00bdcd48) → [`00bdcd4c`](#insn-00bdcd4c)
- ブロック [`00bdcd4c`](#insn-00bdcd4c) 範囲 `[['00bdcd4c', '00bdcd57']]`
  - `UNCONDITIONAL_JUMP` [`00bdcd54`](#insn-00bdcd54) → [`00bdcd5c`](#insn-00bdcd5c)
- ブロック [`00bdcd58`](#insn-00bdcd58) 範囲 `[['00bdcd58', '00bdcd5b']]`
  - `FALL_THROUGH` [`00bdcd58`](#insn-00bdcd58) → [`00bdcd5c`](#insn-00bdcd5c)
- ブロック [`00bdcd5c`](#insn-00bdcd5c) 範囲 `[['00bdcd5c', '00bdcd7b']]`
  - `FALL_THROUGH` [`00bdcd78`](#insn-00bdcd78) → [`00bdcd7c`](#insn-00bdcd7c)
- ブロック [`00bdcd7c`](#insn-00bdcd7c) 範囲 `[['00bdcd7c', '00bdcd8f']]`
  - `FALL_THROUGH` [`00bdcd8c`](#insn-00bdcd8c) → [`00bdcd90`](#insn-00bdcd90)
- ブロック [`00bdcd90`](#insn-00bdcd90) 範囲 `[['00bdcd90', '00bdcdcb']]`
  - `CONDITIONAL_JUMP` [`00bdcdc8`](#insn-00bdcdc8) → [`00bdcdec`](#insn-00bdcdec)
  - `FALL_THROUGH` [`00bdcdc8`](#insn-00bdcdc8) → [`00bdcdcc`](#insn-00bdcdcc)
- ブロック [`00bdcdcc`](#insn-00bdcdcc) 範囲 `[['00bdcdcc', '00bdcddb']]`
  - `FALL_THROUGH` [`00bdcdd8`](#insn-00bdcdd8) → [`00bdcddc`](#insn-00bdcddc)
- ブロック [`00bdcddc`](#insn-00bdcddc) 範囲 `[['00bdcddc', '00bdcde7']]`
  - `FALL_THROUGH` [`00bdcde4`](#insn-00bdcde4) → [`00bdcde8`](#insn-00bdcde8)
- ブロック [`00bdcde8`](#insn-00bdcde8) 範囲 `[['00bdcde8', '00bdcdeb']]`
- ブロック [`00bdcdec`](#insn-00bdcdec) 範囲 `[['00bdcdec', '00bdcdef']]`

## 命令位置別の参照

- [`00bdcbac`](#insn-00bdcbac) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb0`](#insn-00bdcbb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb4`](#insn-00bdcbb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb8`](#insn-00bdcbb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbbc`](#insn-00bdcbbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbc0`](#insn-00bdcbc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbdc`](#insn-00bdcbdc) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbe8`](#insn-00bdcbe8) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc00`](#insn-00bdcc00) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc04`](#insn-00bdcc04) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc08`](#insn-00bdcc08) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc0c`](#insn-00bdcc0c) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc10`](#insn-00bdcc10) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc14`](#insn-00bdcc14) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc18`](#insn-00bdcc18) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc1c`](#insn-00bdcc1c) → `Stack[-0x170]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc20`](#insn-00bdcc20) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc24`](#insn-00bdcc24) → `Stack[-0x1b0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc28`](#insn-00bdcc28) → `Stack[-0x1c0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc2c`](#insn-00bdcc2c) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc30`](#insn-00bdcc30) → `Stack[-0x170]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc34`](#insn-00bdcc34) → `Stack[-0x140]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc38`](#insn-00bdcc38) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc3c`](#insn-00bdcc3c) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc40`](#insn-00bdcc40) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc44`](#insn-00bdcc44) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc48`](#insn-00bdcc48) → `Stack[-0x148]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc50`](#insn-00bdcc50) → [`00c5ee90`](../00c5e/00c5ee90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ee90` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc68`](#insn-00bdcc68) → [`00c5f110`](../00c5f/00c5f110.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f110` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc70`](#insn-00bdcc70) → [`00c5bd80`](../00c5b/00c5bd80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd80` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc78`](#insn-00bdcc78) → [`00c5f130`](../00c5f/00c5f130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f130` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc80`](#insn-00bdcc80) → [`00c5f130`](../00c5f/00c5f130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f130` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc84`](#insn-00bdcc84) → `Stack[-0x188]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc8c`](#insn-00bdcc8c) → [`00c5d150`](../00c5d/00c5d150.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d150` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc90`](#insn-00bdcc90) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc94`](#insn-00bdcc94) → [`00bdcca0`](#insn-00bdcca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc98`](#insn-00bdcc98) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcc9c`](#insn-00bdcc9c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcca0`](#insn-00bdcca0) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcca4`](#insn-00bdcca4) → [`00bdccb0`](#insn-00bdccb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcca8`](#insn-00bdcca8) → `Stack[-0x1b0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdccac`](#insn-00bdccac) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdccb8`](#insn-00bdccb8) → [`00bdcf4c`](00bdcf4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bdcf4c` · 推定シンボル `None` · 推定型 `None`
- [`00bdcccc`](#insn-00bdcccc) → [`00c5f000`](../00c5f/00c5f000.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f000` · 推定シンボル `None` · 推定型 `None`
- [`00bdccd0`](#insn-00bdccd0) → [`00bdcd90`](#insn-00bdcd90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcce0`](#insn-00bdcce0) → `01127fb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdccf0`](#insn-00bdccf0) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd04`](#insn-00bdcd04) → [`00c5f000`](../00c5f/00c5f000.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f000` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd08`](#insn-00bdcd08) → [`00bdcd7c`](#insn-00bdcd7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd14`](#insn-00bdcd14) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd1c`](#insn-00bdcd1c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd28`](#insn-00bdcd28) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd34`](#insn-00bdcd34) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd3c`](#insn-00bdcd3c) → `00c9cd50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdcd40`](#insn-00bdcd40) → [`00bd5b40`](../00bd5/00bd5b40.md) · `DATA` · `ANALYSIS` · 関数 `00bd5b40` · 推定シンボル `_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv` · 推定型 `None`
- [`00bdcd48`](#insn-00bdcd48) → [`00bdcd58`](#insn-00bdcd58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd54`](#insn-00bdcd54) → [`00bdcd5c`](#insn-00bdcd5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd60`](#insn-00bdcd60) → `00c9cd68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdcd60`](#insn-00bdcd60) → [`00bdde90`](../00bdd/00bdde90.md) · `PARAM` · `ANALYSIS` · 関数 `00bdde90` · 推定シンボル `_ZN8firebase4auth35FederatedAuthProviderFutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bdcd70`](#insn-00bdcd70) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd78`](#insn-00bdcd78) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdb0`](#insn-00bdcdb0) → [`00c5f060`](../00c5f/00c5f060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f060` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdb8`](#insn-00bdcdb8) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdc0`](#insn-00bdcdc0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdc8`](#insn-00bdcdc8) → [`00bdcdec`](#insn-00bdcdec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdcc`](#insn-00bdcdcc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdd0`](#insn-00bdcdd0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdd4`](#insn-00bdcdd4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdd8`](#insn-00bdcdd8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcddc`](#insn-00bdcddc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcde0`](#insn-00bdcde0) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdec`](#insn-00bdcdec) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcbac`](#insn-00bdcbac)

~~~json
{
  "source": "00bdcbac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb0`](#insn-00bdcbb0)

~~~json
{
  "source": "00bdcbb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb4`](#insn-00bdcbb4)

~~~json
{
  "source": "00bdcbb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb8`](#insn-00bdcbb8)

~~~json
{
  "source": "00bdcbb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbbc`](#insn-00bdcbbc)

~~~json
{
  "source": "00bdcbbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbc0`](#insn-00bdcbc0)

~~~json
{
  "source": "00bdcbc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbdc`](#insn-00bdcbdc)

~~~json
{
  "source": "00bdcbdc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbe8`](#insn-00bdcbe8)

~~~json
{
  "source": "00bdcbe8",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc00`](#insn-00bdcc00)

~~~json
{
  "source": "00bdcc00",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc04`](#insn-00bdcc04)

~~~json
{
  "source": "00bdcc04",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc08`](#insn-00bdcc08)

~~~json
{
  "source": "00bdcc08",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc0c`](#insn-00bdcc0c)

~~~json
{
  "source": "00bdcc0c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc10`](#insn-00bdcc10)

~~~json
{
  "source": "00bdcc10",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc14`](#insn-00bdcc14)

~~~json
{
  "source": "00bdcc14",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc18`](#insn-00bdcc18)

~~~json
{
  "source": "00bdcc18",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc1c`](#insn-00bdcc1c)

~~~json
{
  "source": "00bdcc1c",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc20`](#insn-00bdcc20)

~~~json
{
  "source": "00bdcc20",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc24`](#insn-00bdcc24)

~~~json
{
  "source": "00bdcc24",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc28`](#insn-00bdcc28)

~~~json
{
  "source": "00bdcc28",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc2c`](#insn-00bdcc2c)

~~~json
{
  "source": "00bdcc2c",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc30`](#insn-00bdcc30)

~~~json
{
  "source": "00bdcc30",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc34`](#insn-00bdcc34)

~~~json
{
  "source": "00bdcc34",
  "target": "Stack[-0x140]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc38`](#insn-00bdcc38)

~~~json
{
  "source": "00bdcc38",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc3c`](#insn-00bdcc3c)

~~~json
{
  "source": "00bdcc3c",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc40`](#insn-00bdcc40)

~~~json
{
  "source": "00bdcc40",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc44`](#insn-00bdcc44)

~~~json
{
  "source": "00bdcc44",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc48`](#insn-00bdcc48)

~~~json
{
  "source": "00bdcc48",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc50`](#insn-00bdcc50)

~~~json
{
  "source": "00bdcc50",
  "target": "00c5ee90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc68`](#insn-00bdcc68)

~~~json
{
  "source": "00bdcc68",
  "target": "00c5f110",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc70`](#insn-00bdcc70)

~~~json
{
  "source": "00bdcc70",
  "target": "00c5bd80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc78`](#insn-00bdcc78)

~~~json
{
  "source": "00bdcc78",
  "target": "00c5f130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc80`](#insn-00bdcc80)

~~~json
{
  "source": "00bdcc80",
  "target": "00c5f130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc84`](#insn-00bdcc84)

~~~json
{
  "source": "00bdcc84",
  "target": "Stack[-0x188]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc8c`](#insn-00bdcc8c)

~~~json
{
  "source": "00bdcc8c",
  "target": "00c5d150",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcc90`](#insn-00bdcc90)

~~~json
{
  "source": "00bdcc90",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc94`](#insn-00bdcc94)

~~~json
{
  "source": "00bdcc94",
  "target": "00bdcca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc98`](#insn-00bdcc98)

~~~json
{
  "source": "00bdcc98",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcc9c`](#insn-00bdcc9c)

~~~json
{
  "source": "00bdcc9c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcca0`](#insn-00bdcca0)

~~~json
{
  "source": "00bdcca0",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcca4`](#insn-00bdcca4)

~~~json
{
  "source": "00bdcca4",
  "target": "00bdccb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcca8`](#insn-00bdcca8)

~~~json
{
  "source": "00bdcca8",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdccac`](#insn-00bdccac)

~~~json
{
  "source": "00bdccac",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdccb8`](#insn-00bdccb8)

~~~json
{
  "source": "00bdccb8",
  "target": "00bdcf4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcccc`](#insn-00bdcccc)

~~~json
{
  "source": "00bdcccc",
  "target": "00c5f000",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdccd0`](#insn-00bdccd0)

~~~json
{
  "source": "00bdccd0",
  "target": "00bdcd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcce0`](#insn-00bdcce0)

~~~json
{
  "source": "00bdcce0",
  "target": "01127fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdccf0`](#insn-00bdccf0)

~~~json
{
  "source": "00bdccf0",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd04`](#insn-00bdcd04)

~~~json
{
  "source": "00bdcd04",
  "target": "00c5f000",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd08`](#insn-00bdcd08)

~~~json
{
  "source": "00bdcd08",
  "target": "00bdcd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd14`](#insn-00bdcd14)

~~~json
{
  "source": "00bdcd14",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd1c`](#insn-00bdcd1c)

~~~json
{
  "source": "00bdcd1c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd28`](#insn-00bdcd28)

~~~json
{
  "source": "00bdcd28",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd34`](#insn-00bdcd34)

~~~json
{
  "source": "00bdcd34",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd3c`](#insn-00bdcd3c)

~~~json
{
  "source": "00bdcd3c",
  "target": "00c9cd50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd50",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdcd40`](#insn-00bdcd40)

~~~json
{
  "source": "00bdcd40",
  "target": "00bd5b40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd48`](#insn-00bdcd48)

~~~json
{
  "source": "00bdcd48",
  "target": "00bdcd58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd54`](#insn-00bdcd54)

~~~json
{
  "source": "00bdcd54",
  "target": "00bdcd5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd60`](#insn-00bdcd60)

~~~json
{
  "source": "00bdcd60",
  "target": "00c9cd68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdcd60`](#insn-00bdcd60)

~~~json
{
  "source": "00bdcd60",
  "target": "00bdde90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd70`](#insn-00bdcd70)

~~~json
{
  "source": "00bdcd70",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd78`](#insn-00bdcd78)

~~~json
{
  "source": "00bdcd78",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcdb0`](#insn-00bdcdb0)

~~~json
{
  "source": "00bdcdb0",
  "target": "00c5f060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcdb8`](#insn-00bdcdb8)

~~~json
{
  "source": "00bdcdb8",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcdc0`](#insn-00bdcdc0)

~~~json
{
  "source": "00bdcdc0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdc8`](#insn-00bdcdc8)

~~~json
{
  "source": "00bdcdc8",
  "target": "00bdcdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdcc`](#insn-00bdcdcc)

~~~json
{
  "source": "00bdcdcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdd0`](#insn-00bdcdd0)

~~~json
{
  "source": "00bdcdd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdd4`](#insn-00bdcdd4)

~~~json
{
  "source": "00bdcdd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdd8`](#insn-00bdcdd8)

~~~json
{
  "source": "00bdcdd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcddc`](#insn-00bdcddc)

~~~json
{
  "source": "00bdcddc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcde0`](#insn-00bdcde0)

~~~json
{
  "source": "00bdcde0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdec`](#insn-00bdcdec)

~~~json
{
  "source": "00bdcdec",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
