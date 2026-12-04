# 00bbdaec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbd868`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-2ca8bd5193c487a00c864a6f543dd8ce)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdaec",
  "name": "_ZN8firebase9messaging8GetTokenEv",
  "size": 544,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "94e45f2205e6704cf4fa3e2c0b765030acfaf9fd3c26bcc1b19fe34d96beed7b",
  "source_text_sha256": "94e45f2205e6704cf4fa3e2c0b765030acfaf9fd3c26bcc1b19fe34d96beed7b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdaec",
        "00bbdd0b"
      ]
    ],
    "bytes_sha256": "be1e1749cc810cb2a9022b11c70c26ac75732353502f1e4327da76f1c7168612",
    "instruction_count": 136,
    "instruction_bytes": 544,
    "body_bytes": 544,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5e8f0](../00c5e/00c5e8f0.md)

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5bf10](../00c5b/00c5bf10.md)
- [00c5bfa0](../00c5b/00c5bfa0.md)
- [00c5bfd0](../00c5b/00c5bfd0.md)
- [00c5c090](../00c5c/00c5c090.md)
- [00c5c0e0](../00c5c/00c5c0e0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c170](../00c5c/00c5c170.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c2a0](../00c5c/00c5c2a0.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5e5a0](../00c5e/00c5e5a0.md)

## 関連文字列（未確認候補）

~~~text
"Messaging"
"Messaging not initialized."
"internal::IsInitialized()"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4242 bytes

~~~c

void _ZN8firebase9messaging8GetTokenEv(long param_1)

{
  ulong uVar1;
  void *pvVar2;
  long lVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 *puVar6;
  long *plVar7;
  undefined8 uVar8;
  undefined8 uVar9;
  undefined1 auStack_a8 [16];
  byte local_98 [8];
  ulong local_90;
  void *local_88;
  undefined1 auStack_80 [16];
  ulong local_70 [2];
  void *local_60;
  long local_58;
  
  uVar4 = DAT_011276b0;
  lVar3 = tpidr_el0;
  local_58 = *(long *)(lVar3 + 0x28);
  if (DAT_011276a0 == 0) {
    _ZN8firebase8LogErrorEPKcz("internal::IsInitialized()");
    _ZN8firebase9LogAssertEPKcz("Messaging not initialized.");
                    /* try { // try from 00bbdc40 to 00cbdc47 has its CatchHandler @ 00bbe10c */
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
    _ZN8firebase5Mutex7AcquireEv(DAT_011276b0);
    uVar5 = _ZN8firebase9messaging10FutureData3GetEv();
    puVar6 = (undefined8 *)_Znwm(0x18);
    *puVar6 = 0;
    puVar6[1] = 0;
    puVar6[2] = 0;
    _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E
              (local_70,uVar5,3,puVar6,
               PTR__ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv_00c9c9e8
              );
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_80,local_70);
    _ZN8firebase12FutureHandleD2Ev(local_70);
    plVar7 = (long *)_ZNK8firebase3App9GetJNIEnvEv(DAT_011276a0);
    uVar8 = FUN_00497ba4(plVar7,DAT_011276d8,DAT_01127630);
    _ZN8firebase4util27GetAndClearExceptionMessageEP7_JNIEnv(local_98,plVar7);
    uVar1 = (ulong)(local_98[0] >> 1);
    if ((local_98[0] & 1) != 0) {
      uVar1 = local_90;
    }
                    /* catch() { ... } // from try @ 00bbdf20 with catch @ 00bbdbc0
                       catch() { ... } // from try @ 00bbe100 with catch @ 00bbdbc0 */
    if (uVar1 == 0) {
                    /* try { // try from 00bbdc5c to 00cbdc63 has its CatchHandler @ 00bbe11c */
      uVar9 = _Znwm(0x10);
                    /* try { // try from 00bbdc68 to 00cbdc6f has its CatchHandler @ 00bbe118 */
      _ZN8firebase12FutureHandleC1ERKS0_(uVar9,auStack_80);
                    /* try { // try from 00bbdc7c to 00cbdc83 has its CatchHandler @ 00bbe114 */
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (plVar7,uVar8,FUN_00bbddc8,uVar9,"Messaging");
    }
    else {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_a8,auStack_80);
      local_70[1] = 0;
      local_60 = (void *)0x0;
      pvVar2 = (void *)((ulong)local_98 | 1);
      if ((local_98[0] & 1) != 0) {
        pvVar2 = local_88;
      }
      local_70[0] = 0;
                    /* try { // try from 00bbdbf8 to 00cbdbff has its CatchHandler @ 00bbe144 */
      _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEZNS0_26CompleteWithResultInternalIS8_EEvRKNS_12FutureHandleEiPKcRKT_EUlPS8_E_EEvSC_iSE_RKT0_
                (uVar5,auStack_a8,0xffffffff,pvVar2,local_70);
      if ((local_70[0] & 1) != 0) {
        _ZdlPv(local_60);
      }
      _ZN8firebase12FutureHandleD2Ev(auStack_a8);
    }
                    /* try { // try from 00bbdca0 to 00cbdca7 has its CatchHandler @ 00bbe108 */
    (**(code **)(*plVar7 + 0xb8))(plVar7,uVar8);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar7);
                    /* try { // try from 00bbdcb4 to 00cbdcbb has its CatchHandler @ 00bbe104 */
    _ZN8firebase6FutureINSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,uVar5,auStack_80);
                    /* try { // try from 00bbdcc0 to 00cbdcc7 has its CatchHandler @ 00bbe100 */
    if ((local_98[0] & 1) != 0) {
      _ZdlPv(local_88);
    }
    _ZN8firebase12FutureHandleD2Ev(auStack_80);
    _ZN8firebase5Mutex7ReleaseEv(uVar4);
  }
  if (*(long *)(lVar3 + 0x28) == local_58) {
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
<a id="insn-00bbdaec"></a> `00bbdaec` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bbdaf0"></a> `00bbdaf0` | `f9 33 00 f9` | str x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbdaf4"></a> `00bbdaf4` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbdaf8"></a> `00bbdaf8` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbdafc"></a> `00bbdafc` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bbdb00"></a> `00bbdb00` | `fd 7b 0a a9` | stp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bbdb04"></a> `00bbdb04` | `fd 83 02 91` | add x29,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bbdb08"></a> `00bbdb08` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbdb0c"></a> `00bbdb0c` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdb10"></a> `00bbdb10` | `56 2b 00 d0` | adrp x22,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbdb14"></a> `00bbdb14` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bbdb18"></a> `00bbdb18` | `a9 83 1b f8` | stur x9,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00bbdb1c"></a> `00bbdb1c` | `c9 52 43 f9` | ldr x9,[x22, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbdb20"></a> `00bbdb20` | `09 08 00 b4` | cbz x9,0x00bbdc20 | `CONDITIONAL_JUMP`
<a id="insn-00bbdb24"></a> `00bbdb24` | `48 2b 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbdb28"></a> `00bbdb28` | `13 59 43 f9` | ldr x19,[x8, #0x6b0] | `FALL_THROUGH`
<a id="insn-00bbdb2c"></a> `00bbdb2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdb30"></a> `00bbdb30` | `80 78 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb34"></a> `00bbdb34` | `9b 82 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb38"></a> `00bbdb38` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bbdb3c"></a> `00bbdb3c` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bbdb40"></a> `00bbdb40` | `a0 6d 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb44"></a> `00bbdb44` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bbdb48"></a> `00bbdb48` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bbdb4c"></a> `00bbdb4c` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdb50"></a> `00bbdb50` | `e3 06 00 f0` | adrp x3,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bbdb54"></a> `00bbdb54` | `63 f4 44 f9` | ldr x3,[x3, #0x9e8] | `FALL_THROUGH`
<a id="insn-00bbdb58"></a> `00bbdb58` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbdb5c"></a> `00bbdb5c` | `61 00 80 52` | mov w1,#0x3 | `FALL_THROUGH`
<a id="insn-00bbdb60"></a> `00bbdb60` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbdb64"></a> `00bbdb64` | `83 79 02 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb68"></a> `00bbdb68` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdb6c"></a> `00bbdb6c` | `e1 03 01 91` | add x1,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbdb70"></a> `00bbdb70` | `70 79 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb74"></a> `00bbdb74` | `e0 03 01 91` | add x0,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbdb78"></a> `00bbdb78` | `92 78 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb7c"></a> `00bbdb7c` | `c0 52 43 f9` | ldr x0,[x22, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbdb80"></a> `00bbdb80` | `0c 7a 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb84"></a> `00bbdb84` | `48 2b 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbdb88"></a> `00bbdb88` | `49 2b 00 d0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbdb8c"></a> `00bbdb8c` | `01 6d 43 f9` | ldr x1,[x8, #0x6d8] | `FALL_THROUGH`
<a id="insn-00bbdb90"></a> `00bbdb90` | `22 19 43 f9` | ldr x2,[x9, #0x630] | `FALL_THROUGH`
<a id="insn-00bbdb94"></a> `00bbdb94` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bbdb98"></a> `00bbdb98` | `03 68 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdb9c"></a> `00bbdb9c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bbdba0"></a> `00bbdba0` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbdba4"></a> `00bbdba4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbdba8"></a> `00bbdba8` | `be 79 02 94` | bl 0x00c5c2a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdbac"></a> `00bbdbac` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbdbb0"></a> `00bbdbb0` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdbb4"></a> `00bbdbb4` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbb8"></a> `00bbdbb8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbbc"></a> `00bbdbbc` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bbdbc0"></a> `00bbdbc0` | `e8 04 00 b4` | cbz x8,0x00bbdc5c | `CONDITIONAL_JUMP`
<a id="insn-00bbdbc4"></a> `00bbdbc4` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbdbc8"></a> `00bbdbc8` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdbcc"></a> `00bbdbcc` | `59 79 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdbd0"></a> `00bbdbd0` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbdbd4"></a> `00bbdbd4` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdbd8"></a> `00bbdbd8` | `ea 63 00 91` | add x10,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbdbdc"></a> `00bbdbdc` | `4a 01 40 b2` | orr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbe0"></a> `00bbdbe0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbe4"></a> `00bbdbe4` | `ff ff 04 a9` | stp xzr,xzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bbdbe8"></a> `00bbdbe8` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bbdbec"></a> `00bbdbec` | `ff 23 00 f9` | str xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbdbf0"></a> `00bbdbf0` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbdbf4"></a> `00bbdbf4` | `e4 03 01 91` | add x4,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbdbf8"></a> `00bbdbf8` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bbdbfc"></a> `00bbdbfc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbdc00"></a> `00bbdc00` | `24 79 02 94` | bl 0x00c5c090 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc04"></a> `00bbdc04` | `e8 03 41 39` | ldrb w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbdc08"></a> `00bbdc08` | `68 00 00 36` | tbz w8,#0x0,0x00bbdc14 | `CONDITIONAL_JUMP`
<a id="insn-00bbdc0c"></a> `00bbdc0c` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbdc10"></a> `00bbdc10` | `74 6d 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc14"></a> `00bbdc14` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbdc18"></a> `00bbdc18` | `6a 78 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc1c"></a> `00bbdc1c` | `1d 00 00 14` | b 0x00bbdc90 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdc20"></a> `00bbdc20` | `20 b7 ff b0` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbdc24"></a> `00bbdc24` | `00 20 24 91` | add x0,x0,#0x908 | `FALL_THROUGH`
<a id="insn-00bbdc28"></a> `00bbdc28` | `ea 78 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc2c"></a> `00bbdc2c` | `80 b7 ff f0` | adrp x0,0x2b0000 | `FALL_THROUGH`
<a id="insn-00bbdc30"></a> `00bbdc30` | `00 9c 1d 91` | add x0,x0,#0x767 | `FALL_THROUGH`
<a id="insn-00bbdc34"></a> `00bbdc34` | `bf 79 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc38"></a> `00bbdc38` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbdc3c"></a> `00bbdc3c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bbdc40"></a> `00bbdc40` | `d8 78 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc44"></a> `00bbdc44` | `80 c2 00 91` | add x0,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdc48"></a> `00bbdc48` | `9f 16 00 f9` | str xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdc4c"></a> `00bbdc4c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bbdc50"></a> `00bbdc50` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbdc54"></a> `00bbdc54` | `af 78 02 94` | bl 0x00c5bf10 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc58"></a> `00bbdc58` | `21 00 00 14` | b 0x00bbdcdc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdc5c"></a> `00bbdc5c` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdc60"></a> `00bbdc60` | `58 6d 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc64"></a> `00bbdc64` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bbdc68"></a> `00bbdc68` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdc6c"></a> `00bbdc6c` | `31 79 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc70"></a> `00bbdc70` | `02 00 00 90` | adrp x2,0xbbd000 | `FALL_THROUGH`
<a id="insn-00bbdc74"></a> `00bbdc74` | `84 ba ff b0` | adrp x4,0x30e000 | `FALL_THROUGH`
<a id="insn-00bbdc78"></a> `00bbdc78` | `42 20 37 91` | add x2,x2,#0xdc8 | `FALL_THROUGH`
<a id="insn-00bbdc7c"></a> `00bbdc7c` | `84 04 21 91` | add x4,x4,#0x841 | `FALL_THROUGH`
<a id="insn-00bbdc80"></a> `00bbdc80` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbdc84"></a> `00bbdc84` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bbdc88"></a> `00bbdc88` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bbdc8c"></a> `00bbdc8c` | `79 79 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdc90"></a> `00bbdc90` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bbdc94"></a> `00bbdc94` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bbdc98"></a> `00bbdc98` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbdc9c"></a> `00bbdc9c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bbdca0"></a> `00bbdca0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbdca4"></a> `00bbdca4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbdca8"></a> `00bbdca8` | `7a 79 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdcac"></a> `00bbdcac` | `e2 c3 00 91` | add x2,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdcb0"></a> `00bbdcb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbdcb4"></a> `00bbdcb4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbdcb8"></a> `00bbdcb8` | `0a 79 02 94` | bl 0x00c5c0e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdcbc"></a> `00bbdcbc` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbdcc0"></a> `00bbdcc0` | `68 00 00 36` | tbz w8,#0x0,0x00bbdccc | `CONDITIONAL_JUMP`
<a id="insn-00bbdcc4"></a> `00bbdcc4` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdcc8"></a> `00bbdcc8` | `46 6d 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdccc"></a> `00bbdccc` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdcd0"></a> `00bbdcd0` | `3c 78 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdcd4"></a> `00bbdcd4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdcd8"></a> `00bbdcd8` | `1a 78 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdcdc"></a> `00bbdcdc` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdce0"></a> `00bbdce0` | `a9 83 5b f8` | ldur x9,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00bbdce4"></a> `00bbdce4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbdce8"></a> `00bbdce8` | `01 01 00 54` | b.ne 0x00bbdd08 | `CONDITIONAL_JUMP`
<a id="insn-00bbdcec"></a> `00bbdcec` | `fd 7b 4a a9` | ldp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bbdcf0"></a> `00bbdcf0` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bbdcf4"></a> `00bbdcf4` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbdcf8"></a> `00bbdcf8` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbdcfc"></a> `00bbdcfc` | `f9 33 40 f9` | ldr x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbdd00"></a> `00bbdd00` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bbdd04"></a> `00bbdd04` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbdd08"></a> `00bbdd08` | `42 6d 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdaec`](#insn-00bbdaec) 範囲 `[['00bbdaec', '00bbdb23']]`
  - `CONDITIONAL_JUMP` [`00bbdb20`](#insn-00bbdb20) → [`00bbdc20`](#insn-00bbdc20)
  - `FALL_THROUGH` [`00bbdb20`](#insn-00bbdb20) → [`00bbdb24`](#insn-00bbdb24)
- ブロック [`00bbdb24`](#insn-00bbdb24) 範囲 `[['00bbdb24', '00bbdbbf']]`
  - `FALL_THROUGH` [`00bbdbbc`](#insn-00bbdbbc) → [`00bbdbc0`](#insn-00bbdbc0)
- ブロック [`00bbdbc0`](#insn-00bbdbc0) 範囲 `[['00bbdbc0', '00bbdbc3']]`
  - `CONDITIONAL_JUMP` [`00bbdbc0`](#insn-00bbdbc0) → [`00bbdc5c`](#insn-00bbdc5c)
  - `FALL_THROUGH` [`00bbdbc0`](#insn-00bbdbc0) → [`00bbdbc4`](#insn-00bbdbc4)
- ブロック [`00bbdbc4`](#insn-00bbdbc4) 範囲 `[['00bbdbc4', '00bbdbf7']]`
  - `FALL_THROUGH` [`00bbdbf4`](#insn-00bbdbf4) → [`00bbdbf8`](#insn-00bbdbf8)
- ブロック [`00bbdbf8`](#insn-00bbdbf8) 範囲 `[['00bbdbf8', '00bbdc0b']]`
  - `CONDITIONAL_JUMP` [`00bbdc08`](#insn-00bbdc08) → [`00bbdc14`](#insn-00bbdc14)
  - `FALL_THROUGH` [`00bbdc08`](#insn-00bbdc08) → [`00bbdc0c`](#insn-00bbdc0c)
- ブロック [`00bbdc0c`](#insn-00bbdc0c) 範囲 `[['00bbdc0c', '00bbdc13']]`
  - `FALL_THROUGH` [`00bbdc10`](#insn-00bbdc10) → [`00bbdc14`](#insn-00bbdc14)
- ブロック [`00bbdc14`](#insn-00bbdc14) 範囲 `[['00bbdc14', '00bbdc1f']]`
  - `UNCONDITIONAL_JUMP` [`00bbdc1c`](#insn-00bbdc1c) → [`00bbdc90`](#insn-00bbdc90)
- ブロック [`00bbdc20`](#insn-00bbdc20) 範囲 `[['00bbdc20', '00bbdc3f']]`
  - `FALL_THROUGH` [`00bbdc3c`](#insn-00bbdc3c) → [`00bbdc40`](#insn-00bbdc40)
- ブロック [`00bbdc40`](#insn-00bbdc40) 範囲 `[['00bbdc40', '00bbdc5b']]`
  - `UNCONDITIONAL_JUMP` [`00bbdc58`](#insn-00bbdc58) → [`00bbdcdc`](#insn-00bbdcdc)
- ブロック [`00bbdc5c`](#insn-00bbdc5c) 範囲 `[['00bbdc5c', '00bbdc67']]`
  - `FALL_THROUGH` [`00bbdc64`](#insn-00bbdc64) → [`00bbdc68`](#insn-00bbdc68)
- ブロック [`00bbdc68`](#insn-00bbdc68) 範囲 `[['00bbdc68', '00bbdc7b']]`
  - `FALL_THROUGH` [`00bbdc78`](#insn-00bbdc78) → [`00bbdc7c`](#insn-00bbdc7c)
- ブロック [`00bbdc7c`](#insn-00bbdc7c) 範囲 `[['00bbdc7c', '00bbdc8f']]`
  - `FALL_THROUGH` [`00bbdc8c`](#insn-00bbdc8c) → [`00bbdc90`](#insn-00bbdc90)
- ブロック [`00bbdc90`](#insn-00bbdc90) 範囲 `[['00bbdc90', '00bbdc9f']]`
  - `FALL_THROUGH` [`00bbdc9c`](#insn-00bbdc9c) → [`00bbdca0`](#insn-00bbdca0)
- ブロック [`00bbdca0`](#insn-00bbdca0) 範囲 `[['00bbdca0', '00bbdcb3']]`
  - `FALL_THROUGH` [`00bbdcb0`](#insn-00bbdcb0) → [`00bbdcb4`](#insn-00bbdcb4)
- ブロック [`00bbdcb4`](#insn-00bbdcb4) 範囲 `[['00bbdcb4', '00bbdcbf']]`
  - `FALL_THROUGH` [`00bbdcbc`](#insn-00bbdcbc) → [`00bbdcc0`](#insn-00bbdcc0)
- ブロック [`00bbdcc0`](#insn-00bbdcc0) 範囲 `[['00bbdcc0', '00bbdcc3']]`
  - `CONDITIONAL_JUMP` [`00bbdcc0`](#insn-00bbdcc0) → [`00bbdccc`](#insn-00bbdccc)
  - `FALL_THROUGH` [`00bbdcc0`](#insn-00bbdcc0) → [`00bbdcc4`](#insn-00bbdcc4)
- ブロック [`00bbdcc4`](#insn-00bbdcc4) 範囲 `[['00bbdcc4', '00bbdccb']]`
  - `FALL_THROUGH` [`00bbdcc8`](#insn-00bbdcc8) → [`00bbdccc`](#insn-00bbdccc)
- ブロック [`00bbdccc`](#insn-00bbdccc) 範囲 `[['00bbdccc', '00bbdcdb']]`
  - `FALL_THROUGH` [`00bbdcd8`](#insn-00bbdcd8) → [`00bbdcdc`](#insn-00bbdcdc)
- ブロック [`00bbdcdc`](#insn-00bbdcdc) 範囲 `[['00bbdcdc', '00bbdceb']]`
  - `CONDITIONAL_JUMP` [`00bbdce8`](#insn-00bbdce8) → [`00bbdd08`](#insn-00bbdd08)
  - `FALL_THROUGH` [`00bbdce8`](#insn-00bbdce8) → [`00bbdcec`](#insn-00bbdcec)
- ブロック [`00bbdcec`](#insn-00bbdcec) 範囲 `[['00bbdcec', '00bbdd07']]`
- ブロック [`00bbdd08`](#insn-00bbdd08) 範囲 `[['00bbdd08', '00bbdd0b']]`

## 命令位置別の参照

- [`00bbdaf0`](#insn-00bbdaf0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdaf4`](#insn-00bbdaf4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdaf8`](#insn-00bbdaf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdafc`](#insn-00bbdafc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb00`](#insn-00bbdb00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb18`](#insn-00bbdb18) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb1c`](#insn-00bbdb1c) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb20`](#insn-00bbdb20) → [`00bbdc20`](#insn-00bbdc20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb28`](#insn-00bbdb28) → `011276b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb30`](#insn-00bbdb30) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb34`](#insn-00bbdb34) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb40`](#insn-00bbdb40) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb54`](#insn-00bbdb54) → `00c9c9e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbdb54`](#insn-00bbdb54) → [`00b452cc`](../00b45/00b452cc.md) · `PARAM` · `ANALYSIS` · 関数 `00b452cc` · 推定シンボル `_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv` · 推定型 `None`
- [`00bbdb64`](#insn-00bbdb64) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb70`](#insn-00bbdb70) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb78`](#insn-00bbdb78) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb7c`](#insn-00bbdb7c) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb80`](#insn-00bbdb80) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdb8c`](#insn-00bbdb8c) → `011276d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb90`](#insn-00bbdb90) → `01127630`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdb98`](#insn-00bbdb98) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bbdba8`](#insn-00bbdba8) → [`00c5c2a0`](../00c5c/00c5c2a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbac`](#insn-00bbdbac) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbb0`](#insn-00bbdbb0) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbc0`](#insn-00bbdbc0) → [`00bbdc5c`](#insn-00bbdc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbcc`](#insn-00bbdbcc) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbd0`](#insn-00bbdbd0) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbd4`](#insn-00bbdbd4) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbe4`](#insn-00bbdbe4) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbec`](#insn-00bbdbec) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc00`](#insn-00bbdc00) → [`00c5c090`](../00c5c/00c5c090.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c090` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc04`](#insn-00bbdc04) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc08`](#insn-00bbdc08) → [`00bbdc14`](#insn-00bbdc14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc0c`](#insn-00bbdc0c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc10`](#insn-00bbdc10) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc18`](#insn-00bbdc18) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc1c`](#insn-00bbdc1c) → [`00bbdc90`](#insn-00bbdc90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc24`](#insn-00bbdc24) → `002a2908`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdc28`](#insn-00bbdc28) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc30`](#insn-00bbdc30) → `002b0767`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdc34`](#insn-00bbdc34) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc40`](#insn-00bbdc40) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc54`](#insn-00bbdc54) → [`00c5bf10`](../00c5b/00c5bf10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf10` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc58`](#insn-00bbdc58) → [`00bbdcdc`](#insn-00bbdcdc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc60`](#insn-00bbdc60) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc6c`](#insn-00bbdc6c) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc78`](#insn-00bbdc78) → [`00bbddc8`](00bbddc8.md) · `PARAM` · `ANALYSIS` · 関数 `00bbddc8` · 推定シンボル `None` · 推定型 `None`
- [`00bbdc7c`](#insn-00bbdc7c) → `0030e841`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdc8c`](#insn-00bbdc8c) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bbdca8`](#insn-00bbdca8) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcb8`](#insn-00bbdcb8) → [`00c5c0e0`](../00c5c/00c5c0e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcbc`](#insn-00bbdcbc) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcc0`](#insn-00bbdcc0) → [`00bbdccc`](#insn-00bbdccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcc4`](#insn-00bbdcc4) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcc8`](#insn-00bbdcc8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcd0`](#insn-00bbdcd0) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcd8`](#insn-00bbdcd8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbdce0`](#insn-00bbdce0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdce8`](#insn-00bbdce8) → [`00bbdd08`](#insn-00bbdd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcec`](#insn-00bbdcec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcf0`](#insn-00bbdcf0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcf4`](#insn-00bbdcf4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcf8`](#insn-00bbdcf8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcfc`](#insn-00bbdcfc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdd08`](#insn-00bbdd08) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdaf0`](#insn-00bbdaf0)

~~~json
{
  "source": "00bbdaf0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdaf4`](#insn-00bbdaf4)

~~~json
{
  "source": "00bbdaf4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdaf8`](#insn-00bbdaf8)

~~~json
{
  "source": "00bbdaf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdafc`](#insn-00bbdafc)

~~~json
{
  "source": "00bbdafc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb00`](#insn-00bbdb00)

~~~json
{
  "source": "00bbdb00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb18`](#insn-00bbdb18)

~~~json
{
  "source": "00bbdb18",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb1c`](#insn-00bbdb1c)

~~~json
{
  "source": "00bbdb1c",
  "target": "011276a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb20`](#insn-00bbdb20)

~~~json
{
  "source": "00bbdb20",
  "target": "00bbdc20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdb28`](#insn-00bbdb28)

~~~json
{
  "source": "00bbdb28",
  "target": "011276b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276b0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb30`](#insn-00bbdb30)

~~~json
{
  "source": "00bbdb30",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb34`](#insn-00bbdb34)

~~~json
{
  "source": "00bbdb34",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb40`](#insn-00bbdb40)

~~~json
{
  "source": "00bbdb40",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb54`](#insn-00bbdb54)

~~~json
{
  "source": "00bbdb54",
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
- 参照命令 [`00bbdb54`](#insn-00bbdb54)

~~~json
{
  "source": "00bbdb54",
  "target": "00b452cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb64`](#insn-00bbdb64)

~~~json
{
  "source": "00bbdb64",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb70`](#insn-00bbdb70)

~~~json
{
  "source": "00bbdb70",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb78`](#insn-00bbdb78)

~~~json
{
  "source": "00bbdb78",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb7c`](#insn-00bbdb7c)

~~~json
{
  "source": "00bbdb7c",
  "target": "011276a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb80`](#insn-00bbdb80)

~~~json
{
  "source": "00bbdb80",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdb8c`](#insn-00bbdb8c)

~~~json
{
  "source": "00bbdb8c",
  "target": "011276d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb90`](#insn-00bbdb90)

~~~json
{
  "source": "00bbdb90",
  "target": "01127630",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127630",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdb98`](#insn-00bbdb98)

~~~json
{
  "source": "00bbdb98",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdba8`](#insn-00bbdba8)

~~~json
{
  "source": "00bbdba8",
  "target": "00c5c2a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdbac`](#insn-00bbdbac)

~~~json
{
  "source": "00bbdbac",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbb0`](#insn-00bbdbb0)

~~~json
{
  "source": "00bbdbb0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbc0`](#insn-00bbdbc0)

~~~json
{
  "source": "00bbdbc0",
  "target": "00bbdc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbcc`](#insn-00bbdbcc)

~~~json
{
  "source": "00bbdbcc",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdbd0`](#insn-00bbdbd0)

~~~json
{
  "source": "00bbdbd0",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbd4`](#insn-00bbdbd4)

~~~json
{
  "source": "00bbdbd4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbe4`](#insn-00bbdbe4)

~~~json
{
  "source": "00bbdbe4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbec`](#insn-00bbdbec)

~~~json
{
  "source": "00bbdbec",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc00`](#insn-00bbdc00)

~~~json
{
  "source": "00bbdc00",
  "target": "00c5c090",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc04`](#insn-00bbdc04)

~~~json
{
  "source": "00bbdc04",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc08`](#insn-00bbdc08)

~~~json
{
  "source": "00bbdc08",
  "target": "00bbdc14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc0c`](#insn-00bbdc0c)

~~~json
{
  "source": "00bbdc0c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc10`](#insn-00bbdc10)

~~~json
{
  "source": "00bbdc10",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc18`](#insn-00bbdc18)

~~~json
{
  "source": "00bbdc18",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc1c`](#insn-00bbdc1c)

~~~json
{
  "source": "00bbdc1c",
  "target": "00bbdc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc24`](#insn-00bbdc24)

~~~json
{
  "source": "00bbdc24",
  "target": "002a2908",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2908",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "696e7465726e616c3a3a4973496e697469616c697a6564282900",
  "capture_start": "002a2908",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbdc28`](#insn-00bbdc28)

~~~json
{
  "source": "00bbdc28",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc30`](#insn-00bbdc30)

~~~json
{
  "source": "00bbdc30",
  "target": "002b0767",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b0767",
  "offset": 0,
  "size": 27,
  "datatype": "string",
  "bytes": "4d6573736167696e67206e6f7420696e697469616c697a65642e00",
  "capture_start": "002b0767",
  "capture_bytes": 27,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbdc34`](#insn-00bbdc34)

~~~json
{
  "source": "00bbdc34",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc40`](#insn-00bbdc40)

~~~json
{
  "source": "00bbdc40",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc54`](#insn-00bbdc54)

~~~json
{
  "source": "00bbdc54",
  "target": "00c5bf10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc58`](#insn-00bbdc58)

~~~json
{
  "source": "00bbdc58",
  "target": "00bbdcdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdc60`](#insn-00bbdc60)

~~~json
{
  "source": "00bbdc60",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc6c`](#insn-00bbdc6c)

~~~json
{
  "source": "00bbdc6c",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc78`](#insn-00bbdc78)

~~~json
{
  "source": "00bbdc78",
  "target": "00bbddc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdc7c`](#insn-00bbdc7c)

~~~json
{
  "source": "00bbdc7c",
  "target": "0030e841",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0030e841",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "4d6573736167696e6700",
  "capture_start": "0030e841",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbdc8c`](#insn-00bbdc8c)

~~~json
{
  "source": "00bbdc8c",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdca8`](#insn-00bbdca8)

~~~json
{
  "source": "00bbdca8",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdcb8`](#insn-00bbdcb8)

~~~json
{
  "source": "00bbdcb8",
  "target": "00c5c0e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdcbc`](#insn-00bbdcbc)

~~~json
{
  "source": "00bbdcbc",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcc0`](#insn-00bbdcc0)

~~~json
{
  "source": "00bbdcc0",
  "target": "00bbdccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcc4`](#insn-00bbdcc4)

~~~json
{
  "source": "00bbdcc4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcc8`](#insn-00bbdcc8)

~~~json
{
  "source": "00bbdcc8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdcd0`](#insn-00bbdcd0)

~~~json
{
  "source": "00bbdcd0",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdcd8`](#insn-00bbdcd8)

~~~json
{
  "source": "00bbdcd8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdce0`](#insn-00bbdce0)

~~~json
{
  "source": "00bbdce0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdce8`](#insn-00bbdce8)

~~~json
{
  "source": "00bbdce8",
  "target": "00bbdd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcec`](#insn-00bbdcec)

~~~json
{
  "source": "00bbdcec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcf0`](#insn-00bbdcf0)

~~~json
{
  "source": "00bbdcf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcf4`](#insn-00bbdcf4)

~~~json
{
  "source": "00bbdcf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcf8`](#insn-00bbdcf8)

~~~json
{
  "source": "00bbdcf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcfc`](#insn-00bbdcfc)

~~~json
{
  "source": "00bbdcfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdd08`](#insn-00bbdd08)

~~~json
{
  "source": "00bbdd08",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
