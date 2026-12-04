# 00bdfb2c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdf8a8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf8a8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-3d089982aee30dcf9dea47ce67581e73)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdfb2c",
  "name": "_ZN8firebase4auth4User8GetTokenEb",
  "size": 512,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dd30b6216fde8218e79b441a54a122ab4a5d590d7b6c739c2ad2ab1a4b40e758",
  "source_text_sha256": "dd30b6216fde8218e79b441a54a122ab4a5d590d7b6c739c2ad2ab1a4b40e758",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdfb2c",
        "00bdfd2b"
      ]
    ],
    "bytes_sha256": "05e4080fc1db55fea530be83ba8b76d266bba23593f9d4239575e3a3ee0a947b",
    "instruction_count": 128,
    "instruction_bytes": 512,
    "body_bytes": 512,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5bda0](../00c5b/00c5bda0.md)

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5bf10](../00c5b/00c5bf10.md)
- [00c5bfa0](../00c5b/00c5bfa0.md)
- [00c5c0e0](../00c5c/00c5c0e0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c170](../00c5c/00c5c170.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5f1e0](../00c5f/00c5f1e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3663 bytes

~~~c

void _ZN8firebase4auth4User8GetTokenEb(long param_1,long param_2,byte param_3)

{
  long lVar1;
  undefined *puVar2;
  undefined8 *puVar3;
  long *plVar4;
  undefined8 uVar5;
  ulong uVar6;
  undefined8 uVar7;
  long lVar8;
  long lVar9;
  long lVar10;
  undefined1 auStack_88 [16];
  undefined1 auStack_78 [16];
  undefined1 auStack_68 [16];
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  lVar9 = *(long *)(param_2 + 0x98);
  if ((lVar9 == 0) || (*(long *)(lVar9 + 0x200) == 0)) {
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
    lVar9 = lVar9 + 0x10;
    puVar3 = (undefined8 *)_Znwm(0x18);
    puVar3[1] = 0;
    puVar3[2] = 0;
    *puVar3 = 0;
    _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E
              (auStack_68,lVar9,9,puVar3,
               PTR__ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv_00c9c9e8
              );
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_78,auStack_68);
    _ZN8firebase12FutureHandleD2Ev(auStack_68);
    plVar4 = (long *)_ZNK8firebase3App9GetJNIEnvEv(**(undefined8 **)(param_2 + 0x98));
    lVar10 = *(long *)(param_2 + 0x98);
    lVar8 = lVar10 + 700;
    _ZN8firebase5Mutex7AcquireEv(lVar8);
    *(byte *)(lVar10 + 0x2b8) = param_3 & 1;
    _ZN8firebase5Mutex7ReleaseEv(lVar8);
    uVar5 = FUN_00497ba4(plVar4,*(undefined8 *)(*(long *)(param_2 + 0x98) + 0x200),DAT_01128078,
                         param_3 & 1);
    uVar6 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                      (plVar4,lVar9,auStack_78);
    if ((uVar6 & 1) == 0) {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,auStack_78);
      puVar3 = *(undefined8 **)(param_2 + 0x98);
      uVar7 = _ZNK8firebase3App9GetJNIEnvEv(*puVar3);
      lVar8 = _Znwm(0x20);
      _ZN8firebase12FutureHandleC1ERKS0_(lVar8,auStack_88);
      puVar2 = 
      PTR__ZN8firebase4auth15ReadTokenResultEP8_jobjectPNS0_18FutureCallbackDataINSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEEEbPv_00c9cd88
      ;
      *(undefined8 **)(lVar8 + 0x10) = puVar3;
      *(undefined **)(lVar8 + 0x18) = puVar2;
      if ((*(byte *)(puVar3 + 0x28) & 1) == 0) {
        lVar10 = (long)puVar3 + 0x141;
      }
      else {
        lVar10 = puVar3[0x2a];
      }
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (uVar7,uVar5,
                 PTR__ZN8firebase4auth14FutureCallbackINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd80
                 ,lVar8,lVar10);
      _ZN8firebase12FutureHandleD2Ev(auStack_88);
      (**(code **)(*plVar4 + 0xb8))(plVar4,uVar5);
    }
    else {
      lVar10 = *(long *)(param_2 + 0x98);
      lVar8 = lVar10 + 700;
      _ZN8firebase5Mutex7AcquireEv(lVar8);
      *(undefined1 *)(lVar10 + 0x2b8) = 0;
      _ZN8firebase5Mutex7ReleaseEv(lVar8);
    }
    _ZN8firebase6FutureINSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,lVar9,auStack_78);
    _ZN8firebase12FutureHandleD2Ev(auStack_78);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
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
<a id="insn-00bdfb2c"></a> `00bdfb2c` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bdfb30"></a> `00bdfb30` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdfb34"></a> `00bdfb34` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdfb38"></a> `00bdfb38` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdfb3c"></a> `00bdfb3c` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bdfb40"></a> `00bdfb40` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bdfb44"></a> `00bdfb44` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bdfb48"></a> `00bdfb48` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdfb4c"></a> `00bdfb4c` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfb50"></a> `00bdfb50` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdfb54"></a> `00bdfb54` | `e9 1f 00 f9` | str x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bdfb58"></a> `00bdfb58` | `09 4c 40 f9` | ldr x9,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfb5c"></a> `00bdfb5c` | `e9 06 00 b4` | cbz x9,0x00bdfc38 | `CONDITIONAL_JUMP`
<a id="insn-00bdfb60"></a> `00bdfb60` | `28 01 41 f9` | ldr x8,[x9, #0x200] | `FALL_THROUGH`
<a id="insn-00bdfb64"></a> `00bdfb64` | `a8 06 00 b4` | cbz x8,0x00bdfc38 | `CONDITIONAL_JUMP`
<a id="insn-00bdfb68"></a> `00bdfb68` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdfb6c"></a> `00bdfb6c` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfb70"></a> `00bdfb70` | `f7 03 01 2a` | mov w23,w1 | `FALL_THROUGH`
<a id="insn-00bdfb74"></a> `00bdfb74` | `34 41 00 91` | add x20,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bdfb78"></a> `00bdfb78` | `92 e5 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfb7c"></a> `00bdfb7c` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bdfb80"></a> `00bdfb80` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bdfb84"></a> `00bdfb84` | `e3 05 00 b0` | adrp x3,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdfb88"></a> `00bdfb88` | `63 f4 44 f9` | ldr x3,[x3, #0x9e8] | `FALL_THROUGH`
<a id="insn-00bdfb8c"></a> `00bdfb8c` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bdfb90"></a> `00bdfb90` | `e8 a3 00 91` | add x8,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bdfb94"></a> `00bdfb94` | `21 01 80 52` | mov w1,#0x9 | `FALL_THROUGH`
<a id="insn-00bdfb98"></a> `00bdfb98` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdfb9c"></a> `00bdfb9c` | `75 f1 01 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfba0"></a> `00bdfba0` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfba4"></a> `00bdfba4` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bdfba8"></a> `00bdfba8` | `62 f1 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfbac"></a> `00bdfbac` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bdfbb0"></a> `00bdfbb0` | `84 f0 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfbb4"></a> `00bdfbb4` | `c8 4e 40 f9` | ldr x8,[x22, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfbb8"></a> `00bdfbb8` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bdfbbc"></a> `00bdfbbc` | `fd f1 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfbc0"></a> `00bdfbc0` | `da 4e 40 f9` | ldr x26,[x22, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfbc4"></a> `00bdfbc4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdfbc8"></a> `00bdfbc8` | `58 f3 0a 91` | add x24,x26,#0x2bc | `FALL_THROUGH`
<a id="insn-00bdfbcc"></a> `00bdfbcc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bdfbd0"></a> `00bdfbd0` | `58 f0 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfbd4"></a> `00bdfbd4` | `f7 02 00 12` | and w23,w23,#0x1 | `FALL_THROUGH`
<a id="insn-00bdfbd8"></a> `00bdfbd8` | `57 e3 0a 39` | strb w23,[x26, #0x2b8] | `FALL_THROUGH`
<a id="insn-00bdfbdc"></a> `00bdfbdc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bdfbe0"></a> `00bdfbe0` | `58 f0 01 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfbe4"></a> `00bdfbe4` | `c8 4e 40 f9` | ldr x8,[x22, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfbe8"></a> `00bdfbe8` | `49 2a 00 b0` | adrp x9,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdfbec"></a> `00bdfbec` | `22 3d 40 f9` | ldr x2,[x9, #0x78] | `FALL_THROUGH`
<a id="insn-00bdfbf0"></a> `00bdfbf0` | `01 01 41 f9` | ldr x1,[x8, #0x200] | `FALL_THROUGH`
<a id="insn-00bdfbf4"></a> `00bdfbf4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdfbf8"></a> `00bdfbf8` | `e3 03 17 2a` | mov w3,w23 | `FALL_THROUGH`
<a id="insn-00bdfbfc"></a> `00bdfbfc` | `ea df e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc00"></a> `00bdfc00` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdfc04"></a> `00bdfc04` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfc08"></a> `00bdfc08` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdfc0c"></a> `00bdfc0c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdfc10"></a> `00bdfc10` | `74 fd 01 94` | bl 0x00c5f1e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc14"></a> `00bdfc14` | `40 02 00 36` | tbz w0,#0x0,0x00bdfc5c | `CONDITIONAL_JUMP`
<a id="insn-00bdfc18"></a> `00bdfc18` | `d6 4e 40 f9` | ldr x22,[x22, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfc1c"></a> `00bdfc1c` | `d5 f2 0a 91` | add x21,x22,#0x2bc | `FALL_THROUGH`
<a id="insn-00bdfc20"></a> `00bdfc20` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdfc24"></a> `00bdfc24` | `43 f0 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc28"></a> `00bdfc28` | `df e2 0a 39` | strb wzr,[x22, #0x2b8] | `FALL_THROUGH`
<a id="insn-00bdfc2c"></a> `00bdfc2c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdfc30"></a> `00bdfc30` | `44 f0 01 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc34"></a> `00bdfc34` | `2c 00 00 14` | b 0x00bdfce4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdfc38"></a> `00bdfc38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdfc3c"></a> `00bdfc3c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bdfc40"></a> `00bdfc40` | `d8 f0 01 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc44"></a> `00bdfc44` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bdfc48"></a> `00bdfc48` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfc4c"></a> `00bdfc4c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bdfc50"></a> `00bdfc50` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdfc54"></a> `00bdfc54` | `af f0 01 94` | bl 0x00c5bf10 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc58"></a> `00bdfc58` | `29 00 00 14` | b 0x00bdfcfc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdfc5c"></a> `00bdfc5c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfc60"></a> `00bdfc60` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfc64"></a> `00bdfc64` | `33 f1 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc68"></a> `00bdfc68` | `da 4e 40 f9` | ldr x26,[x22, #0x98] | `FALL_THROUGH`
<a id="insn-00bdfc6c"></a> `00bdfc6c` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00bdfc70"></a> `00bdfc70` | `d0 f1 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc74"></a> `00bdfc74` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdfc78"></a> `00bdfc78` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bdfc7c"></a> `00bdfc7c` | `51 e5 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc80"></a> `00bdfc80` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdfc84"></a> `00bdfc84` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfc88"></a> `00bdfc88` | `2a f1 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfc8c"></a> `00bdfc8c` | `e8 05 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdfc90"></a> `00bdfc90` | `08 c5 46 f9` | ldr x8,[x8, #0xd88] | `FALL_THROUGH`
<a id="insn-00bdfc94"></a> `00bdfc94` | `1a 23 01 a9` | stp x26,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bdfc98"></a> `00bdfc98` | `48 03 45 39` | ldrb w8,[x26, #0x140] | `FALL_THROUGH`
<a id="insn-00bdfc9c"></a> `00bdfc9c` | `88 00 00 37` | tbnz w8,#0x0,0x00bdfcac | `CONDITIONAL_JUMP`
<a id="insn-00bdfca0"></a> `00bdfca0` | `48 03 05 91` | add x8,x26,#0x140 | `FALL_THROUGH`
<a id="insn-00bdfca4"></a> `00bdfca4` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdfca8"></a> `00bdfca8` | `02 00 00 14` | b 0x00bdfcb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdfcac"></a> `00bdfcac` | `44 ab 40 f9` | ldr x4,[x26, #0x150] | `FALL_THROUGH`
<a id="insn-00bdfcb0"></a> `00bdfcb0` | `e2 05 00 b0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdfcb4"></a> `00bdfcb4` | `42 c0 46 f9` | ldr x2,[x2, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdfcb8"></a> `00bdfcb8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdfcbc"></a> `00bdfcbc` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdfcc0"></a> `00bdfcc0` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bdfcc4"></a> `00bdfcc4` | `6b f1 01 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfcc8"></a> `00bdfcc8` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfccc"></a> `00bdfccc` | `3d f0 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfcd0"></a> `00bdfcd0` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdfcd4"></a> `00bdfcd4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdfcd8"></a> `00bdfcd8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdfcdc"></a> `00bdfcdc` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdfce0"></a> `00bdfce0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdfce4"></a> `00bdfce4` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfce8"></a> `00bdfce8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdfcec"></a> `00bdfcec` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdfcf0"></a> `00bdfcf0` | `fc f0 01 94` | bl 0x00c5c0e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfcf4"></a> `00bdfcf4` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfcf8"></a> `00bdfcf8` | `32 f0 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfcfc"></a> `00bdfcfc` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfd00"></a> `00bdfd00` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bdfd04"></a> `00bdfd04` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bdfd08"></a> `00bdfd08` | `01 01 00 54` | b.ne 0x00bdfd28 | `CONDITIONAL_JUMP`
<a id="insn-00bdfd0c"></a> `00bdfd0c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bdfd10"></a> `00bdfd10` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bdfd14"></a> `00bdfd14` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdfd18"></a> `00bdfd18` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdfd1c"></a> `00bdfd1c` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdfd20"></a> `00bdfd20` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bdfd24"></a> `00bdfd24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdfd28"></a> `00bdfd28` | `3a e5 01 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdfb2c`](#insn-00bdfb2c) 範囲 `[['00bdfb2c', '00bdfb5f']]`
  - `CONDITIONAL_JUMP` [`00bdfb5c`](#insn-00bdfb5c) → [`00bdfc38`](#insn-00bdfc38)
  - `FALL_THROUGH` [`00bdfb5c`](#insn-00bdfb5c) → [`00bdfb60`](#insn-00bdfb60)
- ブロック [`00bdfb60`](#insn-00bdfb60) 範囲 `[['00bdfb60', '00bdfb67']]`
  - `CONDITIONAL_JUMP` [`00bdfb64`](#insn-00bdfb64) → [`00bdfc38`](#insn-00bdfc38)
  - `FALL_THROUGH` [`00bdfb64`](#insn-00bdfb64) → [`00bdfb68`](#insn-00bdfb68)
- ブロック [`00bdfb68`](#insn-00bdfb68) 範囲 `[['00bdfb68', '00bdfc17']]`
  - `CONDITIONAL_JUMP` [`00bdfc14`](#insn-00bdfc14) → [`00bdfc5c`](#insn-00bdfc5c)
  - `FALL_THROUGH` [`00bdfc14`](#insn-00bdfc14) → [`00bdfc18`](#insn-00bdfc18)
- ブロック [`00bdfc18`](#insn-00bdfc18) 範囲 `[['00bdfc18', '00bdfc37']]`
  - `UNCONDITIONAL_JUMP` [`00bdfc34`](#insn-00bdfc34) → [`00bdfce4`](#insn-00bdfce4)
- ブロック [`00bdfc38`](#insn-00bdfc38) 範囲 `[['00bdfc38', '00bdfc5b']]`
  - `UNCONDITIONAL_JUMP` [`00bdfc58`](#insn-00bdfc58) → [`00bdfcfc`](#insn-00bdfcfc)
- ブロック [`00bdfc5c`](#insn-00bdfc5c) 範囲 `[['00bdfc5c', '00bdfc9f']]`
  - `CONDITIONAL_JUMP` [`00bdfc9c`](#insn-00bdfc9c) → [`00bdfcac`](#insn-00bdfcac)
  - `FALL_THROUGH` [`00bdfc9c`](#insn-00bdfc9c) → [`00bdfca0`](#insn-00bdfca0)
- ブロック [`00bdfca0`](#insn-00bdfca0) 範囲 `[['00bdfca0', '00bdfcab']]`
  - `UNCONDITIONAL_JUMP` [`00bdfca8`](#insn-00bdfca8) → [`00bdfcb0`](#insn-00bdfcb0)
- ブロック [`00bdfcac`](#insn-00bdfcac) 範囲 `[['00bdfcac', '00bdfcaf']]`
  - `FALL_THROUGH` [`00bdfcac`](#insn-00bdfcac) → [`00bdfcb0`](#insn-00bdfcb0)
- ブロック [`00bdfcb0`](#insn-00bdfcb0) 範囲 `[['00bdfcb0', '00bdfce3']]`
  - `FALL_THROUGH` [`00bdfce0`](#insn-00bdfce0) → [`00bdfce4`](#insn-00bdfce4)
- ブロック [`00bdfce4`](#insn-00bdfce4) 範囲 `[['00bdfce4', '00bdfcfb']]`
  - `FALL_THROUGH` [`00bdfcf8`](#insn-00bdfcf8) → [`00bdfcfc`](#insn-00bdfcfc)
- ブロック [`00bdfcfc`](#insn-00bdfcfc) 範囲 `[['00bdfcfc', '00bdfd0b']]`
  - `CONDITIONAL_JUMP` [`00bdfd08`](#insn-00bdfd08) → [`00bdfd28`](#insn-00bdfd28)
  - `FALL_THROUGH` [`00bdfd08`](#insn-00bdfd08) → [`00bdfd0c`](#insn-00bdfd0c)
- ブロック [`00bdfd0c`](#insn-00bdfd0c) 範囲 `[['00bdfd0c', '00bdfd27']]`
- ブロック [`00bdfd28`](#insn-00bdfd28) 範囲 `[['00bdfd28', '00bdfd2b']]`

## 命令位置別の参照

- [`00bdfb30`](#insn-00bdfb30) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb34`](#insn-00bdfb34) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb38`](#insn-00bdfb38) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb3c`](#insn-00bdfb3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb40`](#insn-00bdfb40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb54`](#insn-00bdfb54) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb5c`](#insn-00bdfb5c) → [`00bdfc38`](#insn-00bdfc38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb64`](#insn-00bdfb64) → [`00bdfc38`](#insn-00bdfc38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb78`](#insn-00bdfb78) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfb88`](#insn-00bdfb88) → `00c9c9e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdfb88`](#insn-00bdfb88) → [`00b452cc`](../00b45/00b452cc.md) · `PARAM` · `ANALYSIS` · 関数 `00b452cc` · 推定シンボル `_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv` · 推定型 `None`
- [`00bdfb9c`](#insn-00bdfb9c) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bdfba8`](#insn-00bdfba8) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdfbb0`](#insn-00bdfbb0) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfbbc`](#insn-00bdfbbc) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfbd0`](#insn-00bdfbd0) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bdfbe0`](#insn-00bdfbe0) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bdfbec`](#insn-00bdfbec) → `01128078`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdfbfc`](#insn-00bdfbfc) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc10`](#insn-00bdfc10) → [`00c5f1e0`](../00c5f/00c5f1e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f1e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc14`](#insn-00bdfc14) → [`00bdfc5c`](#insn-00bdfc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc24`](#insn-00bdfc24) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc30`](#insn-00bdfc30) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc34`](#insn-00bdfc34) → [`00bdfce4`](#insn-00bdfce4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc40`](#insn-00bdfc40) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc54`](#insn-00bdfc54) → [`00c5bf10`](../00c5b/00c5bf10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf10` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc58`](#insn-00bdfc58) → [`00bdfcfc`](#insn-00bdfcfc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc64`](#insn-00bdfc64) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc70`](#insn-00bdfc70) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc7c`](#insn-00bdfc7c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc88`](#insn-00bdfc88) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdfc90`](#insn-00bdfc90) → `00c9cd88`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdfc94`](#insn-00bdfc94) → [`00bdf9b8`](00bdf9b8.md) · `DATA` · `ANALYSIS` · 関数 `00bdf9b8` · 推定シンボル `_ZN8firebase4auth15ReadTokenResultEP8_jobjectPNS0_18FutureCallbackDataINSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEEEbPv` · 推定型 `None`
- [`00bdfc9c`](#insn-00bdfc9c) → [`00bdfcac`](#insn-00bdfcac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfca8`](#insn-00bdfca8) → [`00bdfcb0`](#insn-00bdfcb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfcb4`](#insn-00bdfcb4) → `00c9cd80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdfcb4`](#insn-00bdfcb4) → [`00be26c8`](../00be2/00be26c8.md) · `PARAM` · `ANALYSIS` · 関数 `00be26c8` · 推定シンボル `_ZN8firebase4auth14FutureCallbackINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bdfcc4`](#insn-00bdfcc4) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bdfccc`](#insn-00bdfccc) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfcf0`](#insn-00bdfcf0) → [`00c5c0e0`](../00c5c/00c5c0e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfcf8`](#insn-00bdfcf8) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd00`](#insn-00bdfd00) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd08`](#insn-00bdfd08) → [`00bdfd28`](#insn-00bdfd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd0c`](#insn-00bdfd0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd10`](#insn-00bdfd10) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd14`](#insn-00bdfd14) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd18`](#insn-00bdfd18) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd1c`](#insn-00bdfd1c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd28`](#insn-00bdfd28) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdfb30`](#insn-00bdfb30)

~~~json
{
  "source": "00bdfb30",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb34`](#insn-00bdfb34)

~~~json
{
  "source": "00bdfb34",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb38`](#insn-00bdfb38)

~~~json
{
  "source": "00bdfb38",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb3c`](#insn-00bdfb3c)

~~~json
{
  "source": "00bdfb3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb40`](#insn-00bdfb40)

~~~json
{
  "source": "00bdfb40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb54`](#insn-00bdfb54)

~~~json
{
  "source": "00bdfb54",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb5c`](#insn-00bdfb5c)

~~~json
{
  "source": "00bdfb5c",
  "target": "00bdfc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb64`](#insn-00bdfb64)

~~~json
{
  "source": "00bdfb64",
  "target": "00bdfc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfb78`](#insn-00bdfb78)

~~~json
{
  "source": "00bdfb78",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfb88`](#insn-00bdfb88)

~~~json
{
  "source": "00bdfb88",
  "target": "00c9c9e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c9e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdfb88`](#insn-00bdfb88)

~~~json
{
  "source": "00bdfb88",
  "target": "00b452cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfb9c`](#insn-00bdfb9c)

~~~json
{
  "source": "00bdfb9c",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfba8`](#insn-00bdfba8)

~~~json
{
  "source": "00bdfba8",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfbb0`](#insn-00bdfbb0)

~~~json
{
  "source": "00bdfbb0",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfbbc`](#insn-00bdfbbc)

~~~json
{
  "source": "00bdfbbc",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfbd0`](#insn-00bdfbd0)

~~~json
{
  "source": "00bdfbd0",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfbe0`](#insn-00bdfbe0)

~~~json
{
  "source": "00bdfbe0",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfbec`](#insn-00bdfbec)

~~~json
{
  "source": "00bdfbec",
  "target": "01128078",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128078",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdfbfc`](#insn-00bdfbfc)

~~~json
{
  "source": "00bdfbfc",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc10`](#insn-00bdfc10)

~~~json
{
  "source": "00bdfc10",
  "target": "00c5f1e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc14`](#insn-00bdfc14)

~~~json
{
  "source": "00bdfc14",
  "target": "00bdfc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfc24`](#insn-00bdfc24)

~~~json
{
  "source": "00bdfc24",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc30`](#insn-00bdfc30)

~~~json
{
  "source": "00bdfc30",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc34`](#insn-00bdfc34)

~~~json
{
  "source": "00bdfc34",
  "target": "00bdfce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfc40`](#insn-00bdfc40)

~~~json
{
  "source": "00bdfc40",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc54`](#insn-00bdfc54)

~~~json
{
  "source": "00bdfc54",
  "target": "00c5bf10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc58`](#insn-00bdfc58)

~~~json
{
  "source": "00bdfc58",
  "target": "00bdfcfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfc64`](#insn-00bdfc64)

~~~json
{
  "source": "00bdfc64",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc70`](#insn-00bdfc70)

~~~json
{
  "source": "00bdfc70",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc7c`](#insn-00bdfc7c)

~~~json
{
  "source": "00bdfc7c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc88`](#insn-00bdfc88)

~~~json
{
  "source": "00bdfc88",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc90`](#insn-00bdfc90)

~~~json
{
  "source": "00bdfc90",
  "target": "00c9cd88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd88",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdfc94`](#insn-00bdfc94)

~~~json
{
  "source": "00bdfc94",
  "target": "00bdf9b8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfc9c`](#insn-00bdfc9c)

~~~json
{
  "source": "00bdfc9c",
  "target": "00bdfcac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfca8`](#insn-00bdfca8)

~~~json
{
  "source": "00bdfca8",
  "target": "00bdfcb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfcb4`](#insn-00bdfcb4)

~~~json
{
  "source": "00bdfcb4",
  "target": "00c9cd80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd80",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdfcb4`](#insn-00bdfcb4)

~~~json
{
  "source": "00bdfcb4",
  "target": "00be26c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfcc4`](#insn-00bdfcc4)

~~~json
{
  "source": "00bdfcc4",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfccc`](#insn-00bdfccc)

~~~json
{
  "source": "00bdfccc",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfcf0`](#insn-00bdfcf0)

~~~json
{
  "source": "00bdfcf0",
  "target": "00c5c0e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfcf8`](#insn-00bdfcf8)

~~~json
{
  "source": "00bdfcf8",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfd00`](#insn-00bdfd00)

~~~json
{
  "source": "00bdfd00",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd08`](#insn-00bdfd08)

~~~json
{
  "source": "00bdfd08",
  "target": "00bdfd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd0c`](#insn-00bdfd0c)

~~~json
{
  "source": "00bdfd0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd10`](#insn-00bdfd10)

~~~json
{
  "source": "00bdfd10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd14`](#insn-00bdfd14)

~~~json
{
  "source": "00bdfd14",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd18`](#insn-00bdfd18)

~~~json
{
  "source": "00bdfd18",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd1c`](#insn-00bdfd1c)

~~~json
{
  "source": "00bdfd1c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd28`](#insn-00bdfd28)

~~~json
{
  "source": "00bdfd28",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
