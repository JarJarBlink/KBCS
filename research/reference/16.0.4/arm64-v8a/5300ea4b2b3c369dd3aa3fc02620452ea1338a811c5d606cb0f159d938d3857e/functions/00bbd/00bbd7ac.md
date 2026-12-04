# 00bbd7ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbd528`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-eb20c006e8b8a780e169f4838be1024a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbd7ac",
  "name": "_ZN8firebase9messaging10UnregisterEv",
  "size": 468,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "aa1de96af3176b22433ec8739790edb383725d27cfa3a05d2e2953018daafc77",
  "source_text_sha256": "aa1de96af3176b22433ec8739790edb383725d27cfa3a05d2e2953018daafc77",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbd7ac",
        "00bbd97f"
      ]
    ],
    "bytes_sha256": "efe1def7583a8d3696dff516be96dd6c854fcb7e3da7440c1266186feb3f2753",
    "instruction_count": 117,
    "instruction_bytes": 468,
    "body_bytes": 468,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5bf10](../00c5b/00c5bf10.md)
- [00c5bfa0](../00c5b/00c5bfa0.md)
- [00c5bfd0](../00c5b/00c5bfd0.md)
- [00c5c0d0](../00c5c/00c5c0d0.md)
- [00c5c100](../00c5c/00c5c100.md)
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

## 疑似コード / UTF-8 2871 bytes

~~~c

void _ZN8firebase9messaging10UnregisterEv(long param_1)

{
  ulong uVar1;
  void *pvVar2;
  long lVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  long *plVar6;
  undefined8 uVar7;
  undefined1 auStack_88 [16];
  byte local_78 [8];
  ulong local_70;
  void *local_68;
  undefined8 local_60 [2];
  undefined1 auStack_50 [8];
  long local_48;
  
  uVar4 = DAT_011276b0;
  lVar3 = tpidr_el0;
  local_48 = *(long *)(lVar3 + 0x28);
  if (DAT_011276a0 == 0) {
    _ZN8firebase8LogErrorEPKcz("internal::IsInitialized()");
    _ZN8firebase9LogAssertEPKcz("Messaging not initialized.");
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
                    /* try { // try from 00bbd8d4 to 00cbd9a3 has its CatchHandler @ 00bbcc14 */
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
                    /* try { // try from 00bbd7e8 to 00cbd7f3 has its CatchHandler @ 00bbda5c */
    _ZN8firebase5Mutex7AcquireEv(DAT_011276b0);
    uVar5 = _ZN8firebase9messaging10FutureData3GetEv();
    _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E(local_78,uVar5,6,0,0);
    _ZN8firebase12FutureHandleC1ERKS0_(local_60,local_78);
    _ZN8firebase12FutureHandleD2Ev(local_78);
    plVar6 = (long *)_ZNK8firebase3App9GetJNIEnvEv(DAT_011276a0);
                    /* try { // try from 00bbd838 to 00cbd8d3 has its CatchHandler @ 00bbda88 */
    uVar7 = FUN_00497ba4(plVar6,DAT_011276d8,DAT_01127648);
    _ZN8firebase4util27GetAndClearExceptionMessageEP7_JNIEnv(local_78,plVar6);
    uVar1 = (ulong)(local_78[0] >> 1);
    if ((local_78[0] & 1) != 0) {
      uVar1 = local_70;
    }
    if (uVar1 == 0) {
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (plVar6,uVar7,FUN_00bbd5bc,local_60[0],"Messaging");
    }
    else {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,local_60);
      pvVar2 = (void *)((ulong)local_78 | 1);
      if ((local_78[0] & 1) != 0) {
        pvVar2 = local_68;
      }
      _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIvEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_
                (uVar5,auStack_88,0xffffffff,pvVar2,auStack_50);
      _ZN8firebase12FutureHandleD2Ev(auStack_88);
    }
    (**(code **)(*plVar6 + 0xb8))(plVar6,uVar7);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar6);
    _ZN8firebase6FutureIvEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,uVar5,local_60);
    if ((local_78[0] & 1) != 0) {
      _ZdlPv(local_68);
    }
    _ZN8firebase12FutureHandleD2Ev(local_60);
    _ZN8firebase5Mutex7ReleaseEv(uVar4);
  }
  if (*(long *)(lVar3 + 0x28) == local_48) {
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
<a id="insn-00bbd7ac"></a> `00bbd7ac` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bbd7b0"></a> `00bbd7b0` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbd7b4"></a> `00bbd7b4` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbd7b8"></a> `00bbd7b8` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbd7bc"></a> `00bbd7bc` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbd7c0"></a> `00bbd7c0` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bbd7c4"></a> `00bbd7c4` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbd7c8"></a> `00bbd7c8` | `09 17 40 f9` | ldr x9,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd7cc"></a> `00bbd7cc` | `56 2b 00 d0` | adrp x22,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd7d0"></a> `00bbd7d0` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bbd7d4"></a> `00bbd7d4` | `a9 83 1c f8` | stur x9,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-00bbd7d8"></a> `00bbd7d8` | `c9 52 43 f9` | ldr x9,[x22, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbd7dc"></a> `00bbd7dc` | `89 06 00 b4` | cbz x9,0x00bbd8ac | `CONDITIONAL_JUMP`
<a id="insn-00bbd7e0"></a> `00bbd7e0` | `48 2b 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd7e4"></a> `00bbd7e4` | `13 59 43 f9` | ldr x19,[x8, #0x6b0] | `FALL_THROUGH`
<a id="insn-00bbd7e8"></a> `00bbd7e8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbd7ec"></a> `00bbd7ec` | `51 79 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd7f0"></a> `00bbd7f0` | `6c 83 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd7f4"></a> `00bbd7f4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bbd7f8"></a> `00bbd7f8` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd7fc"></a> `00bbd7fc` | `c1 00 80 52` | mov w1,#0x6 | `FALL_THROUGH`
<a id="insn-00bbd800"></a> `00bbd800` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbd804"></a> `00bbd804` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bbd808"></a> `00bbd808` | `5a 7a 02 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd80c"></a> `00bbd80c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd810"></a> `00bbd810` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd814"></a> `00bbd814` | `47 7a 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd818"></a> `00bbd818` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd81c"></a> `00bbd81c` | `69 79 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd820"></a> `00bbd820` | `c0 52 43 f9` | ldr x0,[x22, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbd824"></a> `00bbd824` | `e3 7a 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd828"></a> `00bbd828` | `48 2b 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd82c"></a> `00bbd82c` | `49 2b 00 d0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd830"></a> `00bbd830` | `01 6d 43 f9` | ldr x1,[x8, #0x6d8] | `FALL_THROUGH`
<a id="insn-00bbd834"></a> `00bbd834` | `22 25 43 f9` | ldr x2,[x9, #0x648] | `FALL_THROUGH`
<a id="insn-00bbd838"></a> `00bbd838` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bbd83c"></a> `00bbd83c` | `da 68 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd840"></a> `00bbd840` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bbd844"></a> `00bbd844` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd848"></a> `00bbd848` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd84c"></a> `00bbd84c` | `95 7a 02 94` | bl 0x00c5c2a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd850"></a> `00bbd850` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd854"></a> `00bbd854` | `e9 13 40 f9` | ldr x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd858"></a> `00bbd858` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd85c"></a> `00bbd85c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd860"></a> `00bbd860` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bbd864"></a> `00bbd864` | `28 04 00 b4` | cbz x8,0x00bbd8e8 | `CONDITIONAL_JUMP`
<a id="insn-00bbd868"></a> `00bbd868` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd86c"></a> `00bbd86c` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd870"></a> `00bbd870` | `30 7a 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd874"></a> `00bbd874` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd878"></a> `00bbd878` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd87c"></a> `00bbd87c` | `ea 63 00 91` | add x10,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd880"></a> `00bbd880` | `4a 01 40 b2` | orr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd884"></a> `00bbd884` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd888"></a> `00bbd888` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bbd88c"></a> `00bbd88c` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd890"></a> `00bbd890` | `e4 03 01 91` | add x4,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbd894"></a> `00bbd894` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bbd898"></a> `00bbd898` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbd89c"></a> `00bbd89c` | `0d 7a 02 94` | bl 0x00c5c0d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8a0"></a> `00bbd8a0` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd8a4"></a> `00bbd8a4` | `47 79 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8a8"></a> `00bbd8a8` | `18 00 00 14` | b 0x00bbd908 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd8ac"></a> `00bbd8ac` | `20 b7 ff b0` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbd8b0"></a> `00bbd8b0` | `00 20 24 91` | add x0,x0,#0x908 | `FALL_THROUGH`
<a id="insn-00bbd8b4"></a> `00bbd8b4` | `c7 79 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8b8"></a> `00bbd8b8` | `80 b7 ff f0` | adrp x0,0x2b0000 | `FALL_THROUGH`
<a id="insn-00bbd8bc"></a> `00bbd8bc` | `00 9c 1d 91` | add x0,x0,#0x767 | `FALL_THROUGH`
<a id="insn-00bbd8c0"></a> `00bbd8c0` | `9c 7a 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8c4"></a> `00bbd8c4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbd8c8"></a> `00bbd8c8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bbd8cc"></a> `00bbd8cc` | `b5 79 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8d0"></a> `00bbd8d0` | `80 c2 00 91` | add x0,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd8d4"></a> `00bbd8d4` | `9f 16 00 f9` | str xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd8d8"></a> `00bbd8d8` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bbd8dc"></a> `00bbd8dc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbd8e0"></a> `00bbd8e0` | `8c 79 02 94` | bl 0x00c5bf10 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd8e4"></a> `00bbd8e4` | `1c 00 00 14` | b 0x00bbd954 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd8e8"></a> `00bbd8e8` | `e3 1b 40 f9` | ldr x3,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd8ec"></a> `00bbd8ec` | `02 00 00 90` | adrp x2,0xbbd000 | `FALL_THROUGH`
<a id="insn-00bbd8f0"></a> `00bbd8f0` | `84 ba ff b0` | adrp x4,0x30e000 | `FALL_THROUGH`
<a id="insn-00bbd8f4"></a> `00bbd8f4` | `42 f0 16 91` | add x2,x2,#0x5bc | `FALL_THROUGH`
<a id="insn-00bbd8f8"></a> `00bbd8f8` | `84 04 21 91` | add x4,x4,#0x841 | `FALL_THROUGH`
<a id="insn-00bbd8fc"></a> `00bbd8fc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd900"></a> `00bbd900` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bbd904"></a> `00bbd904` | `5b 7a 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd908"></a> `00bbd908` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bbd90c"></a> `00bbd90c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bbd910"></a> `00bbd910` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd914"></a> `00bbd914` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bbd918"></a> `00bbd918` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbd91c"></a> `00bbd91c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd920"></a> `00bbd920` | `5c 7a 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd924"></a> `00bbd924` | `e2 c3 00 91` | add x2,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd928"></a> `00bbd928` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbd92c"></a> `00bbd92c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbd930"></a> `00bbd930` | `f4 79 02 94` | bl 0x00c5c100 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd934"></a> `00bbd934` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd938"></a> `00bbd938` | `68 00 00 36` | tbz w8,#0x0,0x00bbd944 | `CONDITIONAL_JUMP`
<a id="insn-00bbd93c"></a> `00bbd93c` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd940"></a> `00bbd940` | `28 6e 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd944"></a> `00bbd944` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd948"></a> `00bbd948` | `1e 79 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd94c"></a> `00bbd94c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbd950"></a> `00bbd950` | `fc 78 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd954"></a> `00bbd954` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd958"></a> `00bbd958` | `a9 83 5c f8` | ldur x9,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-00bbd95c"></a> `00bbd95c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbd960"></a> `00bbd960` | `e1 00 00 54` | b.ne 0x00bbd97c | `CONDITIONAL_JUMP`
<a id="insn-00bbd964"></a> `00bbd964` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbd968"></a> `00bbd968` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbd96c"></a> `00bbd96c` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbd970"></a> `00bbd970` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbd974"></a> `00bbd974` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bbd978"></a> `00bbd978` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd97c"></a> `00bbd97c` | `25 6e 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbd7ac`](#insn-00bbd7ac) 範囲 `[['00bbd7ac', '00bbd7df']]`
  - `CONDITIONAL_JUMP` [`00bbd7dc`](#insn-00bbd7dc) → [`00bbd8ac`](#insn-00bbd8ac)
  - `FALL_THROUGH` [`00bbd7dc`](#insn-00bbd7dc) → [`00bbd7e0`](#insn-00bbd7e0)
- ブロック [`00bbd7e0`](#insn-00bbd7e0) 範囲 `[['00bbd7e0', '00bbd7e7']]`
  - `FALL_THROUGH` [`00bbd7e4`](#insn-00bbd7e4) → [`00bbd7e8`](#insn-00bbd7e8)
- ブロック [`00bbd7e8`](#insn-00bbd7e8) 範囲 `[['00bbd7e8', '00bbd837']]`
  - `FALL_THROUGH` [`00bbd834`](#insn-00bbd834) → [`00bbd838`](#insn-00bbd838)
- ブロック [`00bbd838`](#insn-00bbd838) 範囲 `[['00bbd838', '00bbd867']]`
  - `CONDITIONAL_JUMP` [`00bbd864`](#insn-00bbd864) → [`00bbd8e8`](#insn-00bbd8e8)
  - `FALL_THROUGH` [`00bbd864`](#insn-00bbd864) → [`00bbd868`](#insn-00bbd868)
- ブロック [`00bbd868`](#insn-00bbd868) 範囲 `[['00bbd868', '00bbd8ab']]`
  - `UNCONDITIONAL_JUMP` [`00bbd8a8`](#insn-00bbd8a8) → [`00bbd908`](#insn-00bbd908)
- ブロック [`00bbd8ac`](#insn-00bbd8ac) 範囲 `[['00bbd8ac', '00bbd8d3']]`
  - `FALL_THROUGH` [`00bbd8d0`](#insn-00bbd8d0) → [`00bbd8d4`](#insn-00bbd8d4)
- ブロック [`00bbd8d4`](#insn-00bbd8d4) 範囲 `[['00bbd8d4', '00bbd8e7']]`
  - `UNCONDITIONAL_JUMP` [`00bbd8e4`](#insn-00bbd8e4) → [`00bbd954`](#insn-00bbd954)
- ブロック [`00bbd8e8`](#insn-00bbd8e8) 範囲 `[['00bbd8e8', '00bbd907']]`
  - `FALL_THROUGH` [`00bbd904`](#insn-00bbd904) → [`00bbd908`](#insn-00bbd908)
- ブロック [`00bbd908`](#insn-00bbd908) 範囲 `[['00bbd908', '00bbd93b']]`
  - `CONDITIONAL_JUMP` [`00bbd938`](#insn-00bbd938) → [`00bbd944`](#insn-00bbd944)
  - `FALL_THROUGH` [`00bbd938`](#insn-00bbd938) → [`00bbd93c`](#insn-00bbd93c)
- ブロック [`00bbd93c`](#insn-00bbd93c) 範囲 `[['00bbd93c', '00bbd943']]`
  - `FALL_THROUGH` [`00bbd940`](#insn-00bbd940) → [`00bbd944`](#insn-00bbd944)
- ブロック [`00bbd944`](#insn-00bbd944) 範囲 `[['00bbd944', '00bbd953']]`
  - `FALL_THROUGH` [`00bbd950`](#insn-00bbd950) → [`00bbd954`](#insn-00bbd954)
- ブロック [`00bbd954`](#insn-00bbd954) 範囲 `[['00bbd954', '00bbd963']]`
  - `CONDITIONAL_JUMP` [`00bbd960`](#insn-00bbd960) → [`00bbd97c`](#insn-00bbd97c)
  - `FALL_THROUGH` [`00bbd960`](#insn-00bbd960) → [`00bbd964`](#insn-00bbd964)
- ブロック [`00bbd964`](#insn-00bbd964) 範囲 `[['00bbd964', '00bbd97b']]`
- ブロック [`00bbd97c`](#insn-00bbd97c) 範囲 `[['00bbd97c', '00bbd97f']]`

## 命令位置別の参照

- [`00bbd7b0`](#insn-00bbd7b0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7b4`](#insn-00bbd7b4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7b8`](#insn-00bbd7b8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7bc`](#insn-00bbd7bc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7d4`](#insn-00bbd7d4) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7d8`](#insn-00bbd7d8) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbd7dc`](#insn-00bbd7dc) → [`00bbd8ac`](#insn-00bbd8ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7e4`](#insn-00bbd7e4) → `011276b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbd7ec`](#insn-00bbd7ec) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7f0`](#insn-00bbd7f0) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd808`](#insn-00bbd808) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bbd814`](#insn-00bbd814) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbd81c`](#insn-00bbd81c) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd820`](#insn-00bbd820) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbd824`](#insn-00bbd824) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd830`](#insn-00bbd830) → `011276d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbd834`](#insn-00bbd834) → `01127648`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbd83c`](#insn-00bbd83c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bbd84c`](#insn-00bbd84c) → [`00c5c2a0`](../00c5c/00c5c2a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd850`](#insn-00bbd850) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd854`](#insn-00bbd854) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd864`](#insn-00bbd864) → [`00bbd8e8`](#insn-00bbd8e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd870`](#insn-00bbd870) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbd874`](#insn-00bbd874) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd878`](#insn-00bbd878) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd89c`](#insn-00bbd89c) → [`00c5c0d0`](../00c5c/00c5c0d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0d0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8a4`](#insn-00bbd8a4) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8a8`](#insn-00bbd8a8) → [`00bbd908`](#insn-00bbd908) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8b0`](#insn-00bbd8b0) → `002a2908`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd8b4`](#insn-00bbd8b4) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8bc`](#insn-00bbd8bc) → `002b0767`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd8c0`](#insn-00bbd8c0) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8cc`](#insn-00bbd8cc) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8e0`](#insn-00bbd8e0) → [`00c5bf10`](../00c5b/00c5bf10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf10` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8e4`](#insn-00bbd8e4) → [`00bbd954`](#insn-00bbd954) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8e8`](#insn-00bbd8e8) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8f4`](#insn-00bbd8f4) → [`00bbd5bc`](00bbd5bc.md) · `PARAM` · `ANALYSIS` · 関数 `00bbd5bc` · 推定シンボル `None` · 推定型 `None`
- [`00bbd8f8`](#insn-00bbd8f8) → `0030e841`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd904`](#insn-00bbd904) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bbd920`](#insn-00bbd920) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bbd930`](#insn-00bbd930) → [`00c5c100`](../00c5c/00c5c100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c100` · 推定シンボル `None` · 推定型 `None`
- [`00bbd934`](#insn-00bbd934) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd938`](#insn-00bbd938) → [`00bbd944`](#insn-00bbd944) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd93c`](#insn-00bbd93c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd940`](#insn-00bbd940) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd948`](#insn-00bbd948) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd950`](#insn-00bbd950) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbd958`](#insn-00bbd958) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd960`](#insn-00bbd960) → [`00bbd97c`](#insn-00bbd97c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd964`](#insn-00bbd964) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd968`](#insn-00bbd968) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd96c`](#insn-00bbd96c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd970`](#insn-00bbd970) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd97c`](#insn-00bbd97c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbd7b0`](#insn-00bbd7b0)

~~~json
{
  "source": "00bbd7b0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7b4`](#insn-00bbd7b4)

~~~json
{
  "source": "00bbd7b4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7b8`](#insn-00bbd7b8)

~~~json
{
  "source": "00bbd7b8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7bc`](#insn-00bbd7bc)

~~~json
{
  "source": "00bbd7bc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7d4`](#insn-00bbd7d4)

~~~json
{
  "source": "00bbd7d4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7d8`](#insn-00bbd7d8)

~~~json
{
  "source": "00bbd7d8",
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
- 参照命令 [`00bbd7dc`](#insn-00bbd7dc)

~~~json
{
  "source": "00bbd7dc",
  "target": "00bbd8ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7e4`](#insn-00bbd7e4)

~~~json
{
  "source": "00bbd7e4",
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
- 参照命令 [`00bbd7ec`](#insn-00bbd7ec)

~~~json
{
  "source": "00bbd7ec",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd7f0`](#insn-00bbd7f0)

~~~json
{
  "source": "00bbd7f0",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd808`](#insn-00bbd808)

~~~json
{
  "source": "00bbd808",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd814`](#insn-00bbd814)

~~~json
{
  "source": "00bbd814",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd81c`](#insn-00bbd81c)

~~~json
{
  "source": "00bbd81c",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd820`](#insn-00bbd820)

~~~json
{
  "source": "00bbd820",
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
- 参照命令 [`00bbd824`](#insn-00bbd824)

~~~json
{
  "source": "00bbd824",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd830`](#insn-00bbd830)

~~~json
{
  "source": "00bbd830",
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
- 参照命令 [`00bbd834`](#insn-00bbd834)

~~~json
{
  "source": "00bbd834",
  "target": "01127648",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127648",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbd83c`](#insn-00bbd83c)

~~~json
{
  "source": "00bbd83c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd84c`](#insn-00bbd84c)

~~~json
{
  "source": "00bbd84c",
  "target": "00c5c2a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd850`](#insn-00bbd850)

~~~json
{
  "source": "00bbd850",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd854`](#insn-00bbd854)

~~~json
{
  "source": "00bbd854",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd864`](#insn-00bbd864)

~~~json
{
  "source": "00bbd864",
  "target": "00bbd8e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd870`](#insn-00bbd870)

~~~json
{
  "source": "00bbd870",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd874`](#insn-00bbd874)

~~~json
{
  "source": "00bbd874",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd878`](#insn-00bbd878)

~~~json
{
  "source": "00bbd878",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd89c`](#insn-00bbd89c)

~~~json
{
  "source": "00bbd89c",
  "target": "00c5c0d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8a4`](#insn-00bbd8a4)

~~~json
{
  "source": "00bbd8a4",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8a8`](#insn-00bbd8a8)

~~~json
{
  "source": "00bbd8a8",
  "target": "00bbd908",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd8b0`](#insn-00bbd8b0)

~~~json
{
  "source": "00bbd8b0",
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
- 参照命令 [`00bbd8b4`](#insn-00bbd8b4)

~~~json
{
  "source": "00bbd8b4",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8bc`](#insn-00bbd8bc)

~~~json
{
  "source": "00bbd8bc",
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
- 参照命令 [`00bbd8c0`](#insn-00bbd8c0)

~~~json
{
  "source": "00bbd8c0",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8cc`](#insn-00bbd8cc)

~~~json
{
  "source": "00bbd8cc",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8e0`](#insn-00bbd8e0)

~~~json
{
  "source": "00bbd8e0",
  "target": "00c5bf10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8e4`](#insn-00bbd8e4)

~~~json
{
  "source": "00bbd8e4",
  "target": "00bbd954",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd8e8`](#insn-00bbd8e8)

~~~json
{
  "source": "00bbd8e8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd8f4`](#insn-00bbd8f4)

~~~json
{
  "source": "00bbd8f4",
  "target": "00bbd5bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd8f8`](#insn-00bbd8f8)

~~~json
{
  "source": "00bbd8f8",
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
- 参照命令 [`00bbd904`](#insn-00bbd904)

~~~json
{
  "source": "00bbd904",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd920`](#insn-00bbd920)

~~~json
{
  "source": "00bbd920",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd930`](#insn-00bbd930)

~~~json
{
  "source": "00bbd930",
  "target": "00c5c100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd934`](#insn-00bbd934)

~~~json
{
  "source": "00bbd934",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd938`](#insn-00bbd938)

~~~json
{
  "source": "00bbd938",
  "target": "00bbd944",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd93c`](#insn-00bbd93c)

~~~json
{
  "source": "00bbd93c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd940`](#insn-00bbd940)

~~~json
{
  "source": "00bbd940",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd948`](#insn-00bbd948)

~~~json
{
  "source": "00bbd948",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd950`](#insn-00bbd950)

~~~json
{
  "source": "00bbd950",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd958`](#insn-00bbd958)

~~~json
{
  "source": "00bbd958",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd960`](#insn-00bbd960)

~~~json
{
  "source": "00bbd960",
  "target": "00bbd97c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd964`](#insn-00bbd964)

~~~json
{
  "source": "00bbd964",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd968`](#insn-00bbd968)

~~~json
{
  "source": "00bbd968",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd96c`](#insn-00bbd96c)

~~~json
{
  "source": "00bbd96c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd970`](#insn-00bbd970)

~~~json
{
  "source": "00bbd970",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd97c`](#insn-00bbd97c)

~~~json
{
  "source": "00bbd97c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
