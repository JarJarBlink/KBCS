# 00bcfba4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcf920`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf920.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-f0c2aacb89f31af398b27f3023356379)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcfba4",
  "name": "_ZN8firebase4auth4Auth35SignInAndRetrieveDataWithCredentialERKNS0_10CredentialE",
  "size": 420,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c9d916efd5a08bbbd13005b63d5f3477cb2c451f431ad6c58b6b71fe57bf96e3",
  "source_text_sha256": "c9d916efd5a08bbbd13005b63d5f3477cb2c451f431ad6c58b6b71fe57bf96e3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcfba4",
        "00bcfd47"
      ]
    ],
    "bytes_sha256": "afd07abeab9b979fb187707b83e56d3de67e130ee926a1c0fdd4aebc7ec5d87e",
    "instruction_count": 105,
    "instruction_bytes": 420,
    "body_bytes": 420,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5bd10](../00c5b/00c5bd10.md)

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5eef0](../00c5e/00c5eef0.md)
- [00c5ef30](../00c5e/00c5ef30.md)
- [00c5f000](../00c5f/00c5f000.md)
- [00c5f060](../00c5f/00c5f060.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5754 bytes

~~~c

void _ZN8firebase4auth4Auth35SignInAndRetrieveDataWithCredentialERKNS0_10CredentialE
               (undefined8 param_1,long *param_2,undefined8 *param_3)

{
  long lVar1;
  long lVar2;
  undefined *puVar3;
  long *plVar4;
  undefined8 uVar5;
  ulong uVar6;
  undefined8 uVar7;
  long lVar8;
  long lVar9;
  undefined8 *puVar10;
  undefined1 auStack_90 [16];
  undefined1 auStack_80 [16];
  undefined1 auStack_70 [16];
  undefined1 auStack_60 [8];
  long local_58;
  
                    /* catch() { ... } // from try @ 00bcf150 with catch @ 00bcfbb0 */
                    /* catch() { ... } // from try @ 00bcf11c with catch @ 00bcfbc0 */
  lVar2 = tpidr_el0;
                    /* catch() { ... } // from try @ 00bcf0e0 with catch @ 00bcfbc8 */
  local_58 = *(long *)(lVar2 + 0x28);
                    /* catch() { ... } // from try @ 00bce828 with catch @ 00bcfbcc */
                    /* catch() { ... } // from try @ 00bced08 with catch @ 00bcfbd0 */
                    /* catch() { ... } // from try @ 00bce5b8 with catch @ 00bcfbd4 */
                    /* catch() { ... } // from try @ 00bce244 with catch @ 00bcfbd8 */
                    /* catch() { ... } // from try @ 00bce178 with catch @ 00bcfbdc */
                    /* catch() { ... } // from try @ 00bce0b4 with catch @ 00bcfbe0 */
  lVar1 = *param_2 + 0x10;
                    /* catch() { ... } // from try @ 00bcdfe8 with catch @ 00bcfbe4 */
                    /* catch() { ... } // from try @ 00bcdf18 with catch @ 00bcfbe8 */
                    /* catch() { ... } // from try @ 00bcdea4 with catch @ 00bcfbec */
  _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEi
            (auStack_70,lVar1,3);
                    /* catch() { ... } // from try @ 00bcddd8 with catch @ 00bcfbf0 */
                    /* catch() { ... } // from try @ 00bcdd0c with catch @ 00bcfbf4 */
                    /* catch() { ... } // from try @ 00bcdc3c with catch @ 00bcfbf8 */
  plVar4 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_2);
                    /* catch() { ... } // from try @ 00bcdb70 with catch @ 00bcfbfc */
                    /* catch() { ... } // from try @ 00bcdaa0 with catch @ 00bcfc00 */
  if (*(int *)(param_3 + 1) == 0) {
                    /* catch() { ... } // from try @ 00bce6d0 with catch @ 00bcfc44 */
    uVar5 = FUN_00497ba4(plVar4,*(undefined8 *)(*param_2 + 0x1f8),DAT_01127ae0,*param_3);
    uVar6 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                      (plVar4,lVar1,auStack_70);
    if ((uVar6 & 1) == 0) {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_90,auStack_70);
      puVar10 = (undefined8 *)*param_2;
                    /* catch() { ... } // from try @ 00bce618 with catch @ 00bcfc8c */
      uVar7 = _ZNK8firebase3App9GetJNIEnvEv(*puVar10);
                    /* catch() { ... } // from try @ 00bce410 with catch @ 00bcfc90 */
      lVar8 = _Znwm(0x20);
                    /* catch() { ... } // from try @ 00bce438 with catch @ 00bcfca0 */
      _ZN8firebase12FutureHandleC1ERKS0_(lVar8,auStack_90);
      puVar3 = 
      PTR__ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv_00c9cd50
      ;
      *(undefined8 **)(lVar8 + 0x10) = puVar10;
      *(undefined **)(lVar8 + 0x18) = puVar3;
      if ((*(byte *)(puVar10 + 0x28) & 1) == 0) {
        lVar9 = (long)puVar10 + 0x141;
      }
      else {
        lVar9 = puVar10[0x2a];
      }
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (uVar7,uVar5,
                 PTR__ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd30
                 ,lVar8,lVar9);
      _ZN8firebase12FutureHandleD2Ev(auStack_90);
                    /* catch() { ... } // from try @ 00bce370 with catch @ 00bcfcf0 */
                    /* catch() { ... } // from try @ 00bcf048 with catch @ 00bcfcfc */
      (**(code **)(*plVar4 + 0xb8))(plVar4,uVar5);
    }
  }
  else {
                    /* catch() { ... } // from try @ 00bcda20 with catch @ 00bcfc04 */
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_80,auStack_70);
    lVar8 = (long)param_3 + 0x11;
    if ((*(byte *)(param_3 + 2) & 1) != 0) {
      lVar8 = param_3[4];
    }
                    /* catch() { ... } // from try @ 00bcf514 with catch @ 00bcfc28 */
                    /* catch() { ... } // from try @ 00bce598 with catch @ 00bcfc30 */
                    /* catch() { ... } // from try @ 00bce6b0 with catch @ 00bcfc34 */
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10AuthResultEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS7_iS9_RKT0_
              (lVar1,auStack_80,*(undefined4 *)(param_3 + 1),lVar8,auStack_60);
    _ZN8firebase12FutureHandleD2Ev(auStack_80);
  }
                    /* catch() { ... } // from try @ 00bcee9c with catch @ 00bcfd04 */
  _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
            (param_1,lVar1,auStack_70);
  _ZN8firebase12FutureHandleD2Ev(auStack_70);
                    /* catch() { ... } // from try @ 00bcedec with catch @ 00bcfd18 */
  if (*(long *)(lVar2 + 0x28) == local_58) {
                    /* catch() { ... } // from try @ 00bcee00 with catch @ 00bcfd28 */
                    /* catch() { ... } // from try @ 00bcedbc with catch @ 00bcfd38 */
                    /* catch() { ... } // from try @ 00bcee2c with catch @ 00bcfd40 */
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
<a id="insn-00bcfba4"></a> `00bcfba4` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bcfba8"></a> `00bcfba8` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcfbac"></a> `00bcfbac` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcfbb0"></a> `00bcfbb0` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcfbb4"></a> `00bcfbb4` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcfbb8"></a> `00bcfbb8` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcfbbc"></a> `00bcfbbc` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bcfbc0"></a> `00bcfbc0` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcfbc4"></a> `00bcfbc4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcfbc8"></a> `00bcfbc8` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfbcc"></a> `00bcfbcc` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bcfbd0"></a> `00bcfbd0` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcfbd4"></a> `00bcfbd4` | `61 00 80 52` | mov w1,#0x3 | `FALL_THROUGH`
<a id="insn-00bcfbd8"></a> `00bcfbd8` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bcfbdc"></a> `00bcfbdc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcfbe0"></a> `00bcfbe0` | `14 41 00 91` | add x20,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bcfbe4"></a> `00bcfbe4` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfbe8"></a> `00bcfbe8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcfbec"></a> `00bcfbec` | `d1 3c 02 94` | bl 0x00c5ef30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfbf0"></a> `00bcfbf0` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bcfbf4"></a> `00bcfbf4` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcfbf8"></a> `00bcfbf8` | `ee 31 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfbfc"></a> `00bcfbfc` | `c8 0a 40 b9` | ldr w8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00bcfc00"></a> `00bcfc00` | `28 02 00 34` | cbz w8,0x00bcfc44 | `CONDITIONAL_JUMP`
<a id="insn-00bcfc04"></a> `00bcfc04` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcfc08"></a> `00bcfc08` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfc0c"></a> `00bcfc0c` | `49 31 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc10"></a> `00bcfc10` | `c8 42 40 39` | ldrb w8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00bcfc14"></a> `00bcfc14` | `c9 12 40 f9` | ldr x9,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00bcfc18"></a> `00bcfc18` | `c2 0a 40 b9` | ldr w2,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00bcfc1c"></a> `00bcfc1c` | `ca 46 00 91` | add x10,x22,#0x11 | `FALL_THROUGH`
<a id="insn-00bcfc20"></a> `00bcfc20` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcfc24"></a> `00bcfc24` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bcfc28"></a> `00bcfc28` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcfc2c"></a> `00bcfc2c` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcfc30"></a> `00bcfc30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcfc34"></a> `00bcfc34` | `af 3c 02 94` | bl 0x00c5eef0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc38"></a> `00bcfc38` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcfc3c"></a> `00bcfc3c` | `61 30 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc40"></a> `00bcfc40` | `30 00 00 14` | b 0x00bcfd00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcfc44"></a> `00bcfc44` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bcfc48"></a> `00bcfc48` | `c9 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcfc4c"></a> `00bcfc4c` | `22 71 45 f9` | ldr x2,[x9, #0xae0] | `FALL_THROUGH`
<a id="insn-00bcfc50"></a> `00bcfc50` | `c3 02 40 f9` | ldr x3,[x22] | `FALL_THROUGH`
<a id="insn-00bcfc54"></a> `00bcfc54` | `01 fd 40 f9` | ldr x1,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcfc58"></a> `00bcfc58` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcfc5c"></a> `00bcfc5c` | `d2 1f e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc60"></a> `00bcfc60` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcfc64"></a> `00bcfc64` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfc68"></a> `00bcfc68` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcfc6c"></a> `00bcfc6c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcfc70"></a> `00bcfc70` | `e4 3c 02 94` | bl 0x00c5f000 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc74"></a> `00bcfc74` | `60 04 00 37` | tbnz w0,#0x0,0x00bcfd00 | `CONDITIONAL_JUMP`
<a id="insn-00bcfc78"></a> `00bcfc78` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bcfc7c"></a> `00bcfc7c` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfc80"></a> `00bcfc80` | `2c 31 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc84"></a> `00bcfc84` | `fa 02 40 f9` | ldr x26,[x23] | `FALL_THROUGH`
<a id="insn-00bcfc88"></a> `00bcfc88` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00bcfc8c"></a> `00bcfc8c` | `c9 31 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc90"></a> `00bcfc90` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcfc94"></a> `00bcfc94` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfc98"></a> `00bcfc98` | `4a 25 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfc9c"></a> `00bcfc9c` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcfca0"></a> `00bcfca0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bcfca4"></a> `00bcfca4` | `23 31 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfca8"></a> `00bcfca8` | `68 06 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcfcac"></a> `00bcfcac` | `08 a9 46 f9` | ldr x8,[x8, #0xd50] | `FALL_THROUGH`
<a id="insn-00bcfcb0"></a> `00bcfcb0` | `1a 23 01 a9` | stp x26,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bcfcb4"></a> `00bcfcb4` | `48 03 45 39` | ldrb w8,[x26, #0x140] | `FALL_THROUGH`
<a id="insn-00bcfcb8"></a> `00bcfcb8` | `88 00 00 37` | tbnz w8,#0x0,0x00bcfcc8 | `CONDITIONAL_JUMP`
<a id="insn-00bcfcbc"></a> `00bcfcbc` | `48 03 05 91` | add x8,x26,#0x140 | `FALL_THROUGH`
<a id="insn-00bcfcc0"></a> `00bcfcc0` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcfcc4"></a> `00bcfcc4` | `02 00 00 14` | b 0x00bcfccc | `UNCONDITIONAL_JUMP`
<a id="insn-00bcfcc8"></a> `00bcfcc8` | `44 ab 40 f9` | ldr x4,[x26, #0x150] | `FALL_THROUGH`
<a id="insn-00bcfccc"></a> `00bcfccc` | `62 06 00 b0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcfcd0"></a> `00bcfcd0` | `42 98 46 f9` | ldr x2,[x2, #0xd30] | `FALL_THROUGH`
<a id="insn-00bcfcd4"></a> `00bcfcd4` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bcfcd8"></a> `00bcfcd8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcfcdc"></a> `00bcfcdc` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bcfce0"></a> `00bcfce0` | `64 31 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfce4"></a> `00bcfce4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bcfce8"></a> `00bcfce8` | `36 30 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfcec"></a> `00bcfcec` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcfcf0"></a> `00bcfcf0` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcfcf4"></a> `00bcfcf4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcfcf8"></a> `00bcfcf8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcfcfc"></a> `00bcfcfc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcfd00"></a> `00bcfd00` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfd04"></a> `00bcfd04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcfd08"></a> `00bcfd08` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcfd0c"></a> `00bcfd0c` | `d5 3c 02 94` | bl 0x00c5f060 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfd10"></a> `00bcfd10` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfd14"></a> `00bcfd14` | `2b 30 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfd18"></a> `00bcfd18` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfd1c"></a> `00bcfd1c` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bcfd20"></a> `00bcfd20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcfd24"></a> `00bcfd24` | `01 01 00 54` | b.ne 0x00bcfd44 | `CONDITIONAL_JUMP`
<a id="insn-00bcfd28"></a> `00bcfd28` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcfd2c"></a> `00bcfd2c` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcfd30"></a> `00bcfd30` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcfd34"></a> `00bcfd34` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcfd38"></a> `00bcfd38` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcfd3c"></a> `00bcfd3c` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bcfd40"></a> `00bcfd40` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcfd44"></a> `00bcfd44` | `33 25 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcfba4`](#insn-00bcfba4) 範囲 `[['00bcfba4', '00bcfbaf']]`
  - `FALL_THROUGH` [`00bcfbac`](#insn-00bcfbac) → [`00bcfbb0`](#insn-00bcfbb0)
- ブロック [`00bcfbb0`](#insn-00bcfbb0) 範囲 `[['00bcfbb0', '00bcfbbf']]`
  - `FALL_THROUGH` [`00bcfbbc`](#insn-00bcfbbc) → [`00bcfbc0`](#insn-00bcfbc0)
- ブロック [`00bcfbc0`](#insn-00bcfbc0) 範囲 `[['00bcfbc0', '00bcfbc7']]`
  - `FALL_THROUGH` [`00bcfbc4`](#insn-00bcfbc4) → [`00bcfbc8`](#insn-00bcfbc8)
- ブロック [`00bcfbc8`](#insn-00bcfbc8) 範囲 `[['00bcfbc8', '00bcfbcb']]`
  - `FALL_THROUGH` [`00bcfbc8`](#insn-00bcfbc8) → [`00bcfbcc`](#insn-00bcfbcc)
- ブロック [`00bcfbcc`](#insn-00bcfbcc) 範囲 `[['00bcfbcc', '00bcfbcf']]`
  - `FALL_THROUGH` [`00bcfbcc`](#insn-00bcfbcc) → [`00bcfbd0`](#insn-00bcfbd0)
- ブロック [`00bcfbd0`](#insn-00bcfbd0) 範囲 `[['00bcfbd0', '00bcfbd3']]`
  - `FALL_THROUGH` [`00bcfbd0`](#insn-00bcfbd0) → [`00bcfbd4`](#insn-00bcfbd4)
- ブロック [`00bcfbd4`](#insn-00bcfbd4) 範囲 `[['00bcfbd4', '00bcfbd7']]`
  - `FALL_THROUGH` [`00bcfbd4`](#insn-00bcfbd4) → [`00bcfbd8`](#insn-00bcfbd8)
- ブロック [`00bcfbd8`](#insn-00bcfbd8) 範囲 `[['00bcfbd8', '00bcfbdb']]`
  - `FALL_THROUGH` [`00bcfbd8`](#insn-00bcfbd8) → [`00bcfbdc`](#insn-00bcfbdc)
- ブロック [`00bcfbdc`](#insn-00bcfbdc) 範囲 `[['00bcfbdc', '00bcfbdf']]`
  - `FALL_THROUGH` [`00bcfbdc`](#insn-00bcfbdc) → [`00bcfbe0`](#insn-00bcfbe0)
- ブロック [`00bcfbe0`](#insn-00bcfbe0) 範囲 `[['00bcfbe0', '00bcfbe3']]`
  - `FALL_THROUGH` [`00bcfbe0`](#insn-00bcfbe0) → [`00bcfbe4`](#insn-00bcfbe4)
- ブロック [`00bcfbe4`](#insn-00bcfbe4) 範囲 `[['00bcfbe4', '00bcfbe7']]`
  - `FALL_THROUGH` [`00bcfbe4`](#insn-00bcfbe4) → [`00bcfbe8`](#insn-00bcfbe8)
- ブロック [`00bcfbe8`](#insn-00bcfbe8) 範囲 `[['00bcfbe8', '00bcfbeb']]`
  - `FALL_THROUGH` [`00bcfbe8`](#insn-00bcfbe8) → [`00bcfbec`](#insn-00bcfbec)
- ブロック [`00bcfbec`](#insn-00bcfbec) 範囲 `[['00bcfbec', '00bcfbef']]`
  - `FALL_THROUGH` [`00bcfbec`](#insn-00bcfbec) → [`00bcfbf0`](#insn-00bcfbf0)
- ブロック [`00bcfbf0`](#insn-00bcfbf0) 範囲 `[['00bcfbf0', '00bcfbf3']]`
  - `FALL_THROUGH` [`00bcfbf0`](#insn-00bcfbf0) → [`00bcfbf4`](#insn-00bcfbf4)
- ブロック [`00bcfbf4`](#insn-00bcfbf4) 範囲 `[['00bcfbf4', '00bcfbf7']]`
  - `FALL_THROUGH` [`00bcfbf4`](#insn-00bcfbf4) → [`00bcfbf8`](#insn-00bcfbf8)
- ブロック [`00bcfbf8`](#insn-00bcfbf8) 範囲 `[['00bcfbf8', '00bcfbfb']]`
  - `FALL_THROUGH` [`00bcfbf8`](#insn-00bcfbf8) → [`00bcfbfc`](#insn-00bcfbfc)
- ブロック [`00bcfbfc`](#insn-00bcfbfc) 範囲 `[['00bcfbfc', '00bcfbff']]`
  - `FALL_THROUGH` [`00bcfbfc`](#insn-00bcfbfc) → [`00bcfc00`](#insn-00bcfc00)
- ブロック [`00bcfc00`](#insn-00bcfc00) 範囲 `[['00bcfc00', '00bcfc03']]`
  - `CONDITIONAL_JUMP` [`00bcfc00`](#insn-00bcfc00) → [`00bcfc44`](#insn-00bcfc44)
  - `FALL_THROUGH` [`00bcfc00`](#insn-00bcfc00) → [`00bcfc04`](#insn-00bcfc04)
- ブロック [`00bcfc04`](#insn-00bcfc04) 範囲 `[['00bcfc04', '00bcfc27']]`
  - `FALL_THROUGH` [`00bcfc24`](#insn-00bcfc24) → [`00bcfc28`](#insn-00bcfc28)
- ブロック [`00bcfc28`](#insn-00bcfc28) 範囲 `[['00bcfc28', '00bcfc2f']]`
  - `FALL_THROUGH` [`00bcfc2c`](#insn-00bcfc2c) → [`00bcfc30`](#insn-00bcfc30)
- ブロック [`00bcfc30`](#insn-00bcfc30) 範囲 `[['00bcfc30', '00bcfc33']]`
  - `FALL_THROUGH` [`00bcfc30`](#insn-00bcfc30) → [`00bcfc34`](#insn-00bcfc34)
- ブロック [`00bcfc34`](#insn-00bcfc34) 範囲 `[['00bcfc34', '00bcfc43']]`
  - `UNCONDITIONAL_JUMP` [`00bcfc40`](#insn-00bcfc40) → [`00bcfd00`](#insn-00bcfd00)
- ブロック [`00bcfc44`](#insn-00bcfc44) 範囲 `[['00bcfc44', '00bcfc77']]`
  - `CONDITIONAL_JUMP` [`00bcfc74`](#insn-00bcfc74) → [`00bcfd00`](#insn-00bcfd00)
  - `FALL_THROUGH` [`00bcfc74`](#insn-00bcfc74) → [`00bcfc78`](#insn-00bcfc78)
- ブロック [`00bcfc78`](#insn-00bcfc78) 範囲 `[['00bcfc78', '00bcfc8b']]`
  - `FALL_THROUGH` [`00bcfc88`](#insn-00bcfc88) → [`00bcfc8c`](#insn-00bcfc8c)
- ブロック [`00bcfc8c`](#insn-00bcfc8c) 範囲 `[['00bcfc8c', '00bcfc8f']]`
  - `FALL_THROUGH` [`00bcfc8c`](#insn-00bcfc8c) → [`00bcfc90`](#insn-00bcfc90)
- ブロック [`00bcfc90`](#insn-00bcfc90) 範囲 `[['00bcfc90', '00bcfc9f']]`
  - `FALL_THROUGH` [`00bcfc9c`](#insn-00bcfc9c) → [`00bcfca0`](#insn-00bcfca0)
- ブロック [`00bcfca0`](#insn-00bcfca0) 範囲 `[['00bcfca0', '00bcfcbb']]`
  - `CONDITIONAL_JUMP` [`00bcfcb8`](#insn-00bcfcb8) → [`00bcfcc8`](#insn-00bcfcc8)
  - `FALL_THROUGH` [`00bcfcb8`](#insn-00bcfcb8) → [`00bcfcbc`](#insn-00bcfcbc)
- ブロック [`00bcfcbc`](#insn-00bcfcbc) 範囲 `[['00bcfcbc', '00bcfcc7']]`
  - `UNCONDITIONAL_JUMP` [`00bcfcc4`](#insn-00bcfcc4) → [`00bcfccc`](#insn-00bcfccc)
- ブロック [`00bcfcc8`](#insn-00bcfcc8) 範囲 `[['00bcfcc8', '00bcfccb']]`
  - `FALL_THROUGH` [`00bcfcc8`](#insn-00bcfcc8) → [`00bcfccc`](#insn-00bcfccc)
- ブロック [`00bcfccc`](#insn-00bcfccc) 範囲 `[['00bcfccc', '00bcfcef']]`
  - `FALL_THROUGH` [`00bcfcec`](#insn-00bcfcec) → [`00bcfcf0`](#insn-00bcfcf0)
- ブロック [`00bcfcf0`](#insn-00bcfcf0) 範囲 `[['00bcfcf0', '00bcfcfb']]`
  - `FALL_THROUGH` [`00bcfcf8`](#insn-00bcfcf8) → [`00bcfcfc`](#insn-00bcfcfc)
- ブロック [`00bcfcfc`](#insn-00bcfcfc) 範囲 `[['00bcfcfc', '00bcfcff']]`
  - `FALL_THROUGH` [`00bcfcfc`](#insn-00bcfcfc) → [`00bcfd00`](#insn-00bcfd00)
- ブロック [`00bcfd00`](#insn-00bcfd00) 範囲 `[['00bcfd00', '00bcfd03']]`
  - `FALL_THROUGH` [`00bcfd00`](#insn-00bcfd00) → [`00bcfd04`](#insn-00bcfd04)
- ブロック [`00bcfd04`](#insn-00bcfd04) 範囲 `[['00bcfd04', '00bcfd17']]`
  - `FALL_THROUGH` [`00bcfd14`](#insn-00bcfd14) → [`00bcfd18`](#insn-00bcfd18)
- ブロック [`00bcfd18`](#insn-00bcfd18) 範囲 `[['00bcfd18', '00bcfd27']]`
  - `CONDITIONAL_JUMP` [`00bcfd24`](#insn-00bcfd24) → [`00bcfd44`](#insn-00bcfd44)
  - `FALL_THROUGH` [`00bcfd24`](#insn-00bcfd24) → [`00bcfd28`](#insn-00bcfd28)
- ブロック [`00bcfd28`](#insn-00bcfd28) 範囲 `[['00bcfd28', '00bcfd37']]`
  - `FALL_THROUGH` [`00bcfd34`](#insn-00bcfd34) → [`00bcfd38`](#insn-00bcfd38)
- ブロック [`00bcfd38`](#insn-00bcfd38) 範囲 `[['00bcfd38', '00bcfd3f']]`
  - `FALL_THROUGH` [`00bcfd3c`](#insn-00bcfd3c) → [`00bcfd40`](#insn-00bcfd40)
- ブロック [`00bcfd40`](#insn-00bcfd40) 範囲 `[['00bcfd40', '00bcfd43']]`
- ブロック [`00bcfd44`](#insn-00bcfd44) 範囲 `[['00bcfd44', '00bcfd47']]`

## 命令位置別の参照

- [`00bcfba8`](#insn-00bcfba8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbac`](#insn-00bcfbac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbb0`](#insn-00bcfbb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbb4`](#insn-00bcfbb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbb8`](#insn-00bcfbb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbd8`](#insn-00bcfbd8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbec`](#insn-00bcfbec) → [`00c5ef30`](../00c5e/00c5ef30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef30` · 推定シンボル `None` · 推定型 `None`
- [`00bcfbf8`](#insn-00bcfbf8) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc00`](#insn-00bcfc00) → [`00bcfc44`](#insn-00bcfc44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc0c`](#insn-00bcfc0c) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc34`](#insn-00bcfc34) → [`00c5eef0`](../00c5e/00c5eef0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eef0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc3c`](#insn-00bcfc3c) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc40`](#insn-00bcfc40) → [`00bcfd00`](#insn-00bcfd00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc4c`](#insn-00bcfc4c) → `01127ae0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcfc5c`](#insn-00bcfc5c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc70`](#insn-00bcfc70) → [`00c5f000`](../00c5f/00c5f000.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f000` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc74`](#insn-00bcfc74) → [`00bcfd00`](#insn-00bcfd00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc80`](#insn-00bcfc80) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc8c`](#insn-00bcfc8c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfc98`](#insn-00bcfc98) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfca4`](#insn-00bcfca4) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcfcac`](#insn-00bcfcac) → `00c9cd50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcfcb0`](#insn-00bcfcb0) → [`00bd5b40`](../00bd5/00bd5b40.md) · `DATA` · `ANALYSIS` · 関数 `00bd5b40` · 推定シンボル `_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv` · 推定型 `None`
- [`00bcfcb8`](#insn-00bcfcb8) → [`00bcfcc8`](#insn-00bcfcc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfcc4`](#insn-00bcfcc4) → [`00bcfccc`](#insn-00bcfccc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfcd0`](#insn-00bcfcd0) → `00c9cd30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcfcd0`](#insn-00bcfcd0) → [`00bd1058`](../00bd1/00bd1058.md) · `PARAM` · `ANALYSIS` · 関数 `00bd1058` · 推定シンボル `_ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bcfce0`](#insn-00bcfce0) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bcfce8`](#insn-00bcfce8) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd0c`](#insn-00bcfd0c) → [`00c5f060`](../00c5f/00c5f060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f060` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd14`](#insn-00bcfd14) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd1c`](#insn-00bcfd1c) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd24`](#insn-00bcfd24) → [`00bcfd44`](#insn-00bcfd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd28`](#insn-00bcfd28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd2c`](#insn-00bcfd2c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd30`](#insn-00bcfd30) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd34`](#insn-00bcfd34) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd38`](#insn-00bcfd38) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfd44`](#insn-00bcfd44) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcfba8`](#insn-00bcfba8)

~~~json
{
  "source": "00bcfba8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbac`](#insn-00bcfbac)

~~~json
{
  "source": "00bcfbac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbb0`](#insn-00bcfbb0)

~~~json
{
  "source": "00bcfbb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbb4`](#insn-00bcfbb4)

~~~json
{
  "source": "00bcfbb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbb8`](#insn-00bcfbb8)

~~~json
{
  "source": "00bcfbb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbd8`](#insn-00bcfbd8)

~~~json
{
  "source": "00bcfbd8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfbec`](#insn-00bcfbec)

~~~json
{
  "source": "00bcfbec",
  "target": "00c5ef30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfbf8`](#insn-00bcfbf8)

~~~json
{
  "source": "00bcfbf8",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc00`](#insn-00bcfc00)

~~~json
{
  "source": "00bcfc00",
  "target": "00bcfc44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfc0c`](#insn-00bcfc0c)

~~~json
{
  "source": "00bcfc0c",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc34`](#insn-00bcfc34)

~~~json
{
  "source": "00bcfc34",
  "target": "00c5eef0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc3c`](#insn-00bcfc3c)

~~~json
{
  "source": "00bcfc3c",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc40`](#insn-00bcfc40)

~~~json
{
  "source": "00bcfc40",
  "target": "00bcfd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfc4c`](#insn-00bcfc4c)

~~~json
{
  "source": "00bcfc4c",
  "target": "01127ae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcfc5c`](#insn-00bcfc5c)

~~~json
{
  "source": "00bcfc5c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc70`](#insn-00bcfc70)

~~~json
{
  "source": "00bcfc70",
  "target": "00c5f000",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc74`](#insn-00bcfc74)

~~~json
{
  "source": "00bcfc74",
  "target": "00bcfd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfc80`](#insn-00bcfc80)

~~~json
{
  "source": "00bcfc80",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc8c`](#insn-00bcfc8c)

~~~json
{
  "source": "00bcfc8c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfc98`](#insn-00bcfc98)

~~~json
{
  "source": "00bcfc98",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfca4`](#insn-00bcfca4)

~~~json
{
  "source": "00bcfca4",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfcac`](#insn-00bcfcac)

~~~json
{
  "source": "00bcfcac",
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
- 参照命令 [`00bcfcb0`](#insn-00bcfcb0)

~~~json
{
  "source": "00bcfcb0",
  "target": "00bd5b40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfcb8`](#insn-00bcfcb8)

~~~json
{
  "source": "00bcfcb8",
  "target": "00bcfcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfcc4`](#insn-00bcfcc4)

~~~json
{
  "source": "00bcfcc4",
  "target": "00bcfccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfcd0`](#insn-00bcfcd0)

~~~json
{
  "source": "00bcfcd0",
  "target": "00c9cd30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd30",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcfcd0`](#insn-00bcfcd0)

~~~json
{
  "source": "00bcfcd0",
  "target": "00bd1058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfce0`](#insn-00bcfce0)

~~~json
{
  "source": "00bcfce0",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfce8`](#insn-00bcfce8)

~~~json
{
  "source": "00bcfce8",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfd0c`](#insn-00bcfd0c)

~~~json
{
  "source": "00bcfd0c",
  "target": "00c5f060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfd14`](#insn-00bcfd14)

~~~json
{
  "source": "00bcfd14",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfd1c`](#insn-00bcfd1c)

~~~json
{
  "source": "00bcfd1c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd24`](#insn-00bcfd24)

~~~json
{
  "source": "00bcfd24",
  "target": "00bcfd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd28`](#insn-00bcfd28)

~~~json
{
  "source": "00bcfd28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd2c`](#insn-00bcfd2c)

~~~json
{
  "source": "00bcfd2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd30`](#insn-00bcfd30)

~~~json
{
  "source": "00bcfd30",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd34`](#insn-00bcfd34)

~~~json
{
  "source": "00bcfd34",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd38`](#insn-00bcfd38)

~~~json
{
  "source": "00bcfd38",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfd44`](#insn-00bcfd44)

~~~json
{
  "source": "00bcfd44",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
