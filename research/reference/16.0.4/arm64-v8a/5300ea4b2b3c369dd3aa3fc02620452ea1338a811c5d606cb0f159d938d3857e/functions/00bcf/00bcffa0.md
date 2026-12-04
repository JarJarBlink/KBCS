# 00bcffa0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcfd1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-68f3b7f3dd696ac1ee6679c8f708bc6b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcffa0",
  "name": "_ZN8firebase4auth4Auth26SignInWithEmailAndPasswordEPKcS3_",
  "size": 568,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "14f696dadbbc3a195346db9579b876e7947a811eeaeaf1fe689ed900870f0494",
  "source_text_sha256": "14f696dadbbc3a195346db9579b876e7947a811eeaeaf1fe689ed900870f0494",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcffa0",
        "00bd01d7"
      ]
    ],
    "bytes_sha256": "db6007c9201f566c5aab5e701869aa37c32e7d8318c7e36f33b635d232432452",
    "instruction_count": 142,
    "instruction_bytes": 568,
    "body_bytes": 568,
    "indirect": 5,
    "unresolved": 5
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59310](../00c59/00c59310.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5eef0](../00c5e/00c5eef0.md)
- [00c5ef30](../00c5e/00c5ef30.md)
- [00c5f000](../00c5f/00c5f000.md)
- [00c5f060](../00c5f/00c5f060.md)

## 関連文字列（未確認候補）

~~~text
"Empty email or password are not allowed."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4125 bytes

~~~c

void _ZN8firebase4auth4Auth26SignInWithEmailAndPasswordEPKcS3_
               (undefined8 param_1,long *param_2,char *param_3,char *param_4)

{
  long lVar1;
  long lVar2;
  undefined *puVar3;
  size_t sVar4;
  long *plVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  undefined8 uVar8;
  ulong uVar9;
  long lVar10;
  long lVar11;
  undefined4 uVar12;
  undefined8 *puVar13;
  undefined1 auStack_90 [16];
  undefined1 auStack_80 [16];
  undefined1 auStack_70 [16];
  undefined1 auStack_60 [8];
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  lVar1 = *param_2 + 0x10;
  _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEi
            (auStack_70,lVar1,5);
  if ((((param_3 == (char *)0x0) || (sVar4 = strlen(param_3), param_4 == (char *)0x0)) ||
      (sVar4 == 0)) || (sVar4 = strlen(param_4), sVar4 == 0)) {
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_80,auStack_70);
                    /* try { // try from 00bd0108 to 00cd045f has its CatchHandler @ 00bd0108
                       catch() { ... } // from try @ 00bd0108 with catch @ 00bd0108
                       catch() { ... } // from try @ 00bd0468 with catch @ 00bd0108 */
    uVar12 = 0x25;
    if (param_3 != (char *)0x0) {
      sVar4 = strlen(param_3);
      uVar12 = 0x25;
      if (sVar4 != 0) {
        uVar12 = 0x26;
      }
    }
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10AuthResultEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS7_iS9_RKT0_
              (lVar1,auStack_80,uVar12,"Empty email or password are not allowed.",auStack_60);
    _ZN8firebase12FutureHandleD2Ev(auStack_80);
    _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,lVar1,auStack_70);
  }
  else {
    plVar5 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_2);
    uVar6 = (**(code **)(*plVar5 + 0x538))(plVar5,param_3);
    uVar7 = (**(code **)(*plVar5 + 0x538))(plVar5,param_4);
    uVar8 = FUN_00497ba4(plVar5,*(undefined8 *)(*param_2 + 0x1f8),DAT_01127af0,uVar6,uVar7);
    (**(code **)(*plVar5 + 0xb8))(plVar5,uVar6);
    (**(code **)(*plVar5 + 0xb8))(plVar5,uVar7);
    uVar9 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                      (plVar5,lVar1,auStack_70);
    if ((uVar9 & 1) == 0) {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_90,auStack_70);
      puVar13 = (undefined8 *)*param_2;
      uVar6 = _ZNK8firebase3App9GetJNIEnvEv(*puVar13);
                    /* try { // try from 00bd00cc to 00cd00d3 has its CatchHandler @ 00bd00d4 */
      lVar10 = _Znwm(0x20);
                    /* catch() { ... } // from try @ 00bd00cc with catch @ 00bd00d4
                       try { // try from 00bd00d4 to 00cd0107 has its CatchHandler @ 00bcff3c */
      _ZN8firebase12FutureHandleC1ERKS0_(lVar10,auStack_90);
      puVar3 = 
      PTR__ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv_00c9cd50
      ;
      *(undefined8 **)(lVar10 + 0x10) = puVar13;
      *(undefined **)(lVar10 + 0x18) = puVar3;
      if ((*(byte *)(puVar13 + 0x28) & 1) == 0) {
        lVar11 = (long)puVar13 + 0x141;
      }
      else {
        lVar11 = puVar13[0x2a];
      }
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (uVar6,uVar8,
                 PTR__ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd30
                 ,lVar10,lVar11);
      _ZN8firebase12FutureHandleD2Ev(auStack_90);
      (**(code **)(*plVar5 + 0xb8))(plVar5,uVar8);
    }
    _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,lVar1,auStack_70);
  }
  _ZN8firebase12FutureHandleD2Ev(auStack_70);
  if (*(long *)(lVar2 + 0x28) != local_58) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcffa0"></a> `00bcffa0` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bcffa4"></a> `00bcffa4` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcffa8"></a> `00bcffa8` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcffac"></a> `00bcffac` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcffb0"></a> `00bcffb0` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcffb4"></a> `00bcffb4` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcffb8"></a> `00bcffb8` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bcffbc"></a> `00bcffbc` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcffc0"></a> `00bcffc0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcffc4"></a> `00bcffc4` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bcffc8"></a> `00bcffc8` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00bcffcc"></a> `00bcffcc` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcffd0"></a> `00bcffd0` | `a1 00 80 52` | mov w1,#0x5 | `FALL_THROUGH`
<a id="insn-00bcffd4"></a> `00bcffd4` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bcffd8"></a> `00bcffd8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcffdc"></a> `00bcffdc` | `f8 03 02 aa` | mov x24,x2 | `FALL_THROUGH`
<a id="insn-00bcffe0"></a> `00bcffe0` | `14 41 00 91` | add x20,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bcffe4"></a> `00bcffe4` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcffe8"></a> `00bcffe8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcffec"></a> `00bcffec` | `d1 3b 02 94` | bl 0x00c5ef30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfff0"></a> `00bcfff0` | `77 08 00 b4` | cbz x23,0x00bd00fc | `CONDITIONAL_JUMP`
<a id="insn-00bcfff4"></a> `00bcfff4` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bcfff8"></a> `00bcfff8` | `c6 24 02 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfffc"></a> `00bcfffc` | `18 08 00 b4` | cbz x24,0x00bd00fc | `CONDITIONAL_JUMP`
<a id="insn-00bd0000"></a> `00bd0000` | `e0 07 00 b4` | cbz x0,0x00bd00fc | `CONDITIONAL_JUMP`
<a id="insn-00bd0004"></a> `00bd0004` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bd0008"></a> `00bd0008` | `c2 24 02 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bd000c"></a> `00bd000c` | `80 07 00 b4` | cbz x0,0x00bd00fc | `CONDITIONAL_JUMP`
<a id="insn-00bd0010"></a> `00bd0010` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bd0014"></a> `00bd0014` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bd0018"></a> `00bd0018` | `e6 30 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd001c"></a> `00bd001c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bd0020"></a> `00bd0020` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bd0024"></a> `00bd0024` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bd0028"></a> `00bd0028` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bd002c"></a> `00bd002c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd0030"></a> `00bd0030` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bd0034"></a> `00bd0034` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bd0038"></a> `00bd0038` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bd003c"></a> `00bd003c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd0040"></a> `00bd0040` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bd0044"></a> `00bd0044` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd0048"></a> `00bd0048` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bd004c"></a> `00bd004c` | `a9 2a 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd0050"></a> `00bd0050` | `22 79 45 f9` | ldr x2,[x9, #0xaf0] | `FALL_THROUGH`
<a id="insn-00bd0054"></a> `00bd0054` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bd0058"></a> `00bd0058` | `01 fd 40 f9` | ldr x1,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bd005c"></a> `00bd005c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd0060"></a> `00bd0060` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00bd0064"></a> `00bd0064` | `e4 03 18 aa` | mov x4,x24 | `FALL_THROUGH`
<a id="insn-00bd0068"></a> `00bd0068` | `cf 1e e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bd006c"></a> `00bd006c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bd0070"></a> `00bd0070` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bd0074"></a> `00bd0074` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bd0078"></a> `00bd0078` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd007c"></a> `00bd007c` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bd0080"></a> `00bd0080` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd0084"></a> `00bd0084` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bd0088"></a> `00bd0088` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bd008c"></a> `00bd008c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd0090"></a> `00bd0090` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bd0094"></a> `00bd0094` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd0098"></a> `00bd0098` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd009c"></a> `00bd009c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd00a0"></a> `00bd00a0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bd00a4"></a> `00bd00a4` | `d7 3b 02 94` | bl 0x00c5f000 | `UNCONDITIONAL_CALL`
<a id="insn-00bd00a8"></a> `00bd00a8` | `c0 08 00 37` | tbnz w0,#0x0,0x00bd01c0 | `CONDITIONAL_JUMP`
<a id="insn-00bd00ac"></a> `00bd00ac` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bd00b0"></a> `00bd00b0` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd00b4"></a> `00bd00b4` | `1f 30 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bd00b8"></a> `00bd00b8` | `d9 02 40 f9` | ldr x25,[x22] | `FALL_THROUGH`
<a id="insn-00bd00bc"></a> `00bd00bc` | `20 03 40 f9` | ldr x0,[x25] | `FALL_THROUGH`
<a id="insn-00bd00c0"></a> `00bd00c0` | `bc 30 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd00c4"></a> `00bd00c4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bd00c8"></a> `00bd00c8` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bd00cc"></a> `00bd00cc` | `3d 24 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd00d0"></a> `00bd00d0` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bd00d4"></a> `00bd00d4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bd00d8"></a> `00bd00d8` | `16 30 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bd00dc"></a> `00bd00dc` | `68 06 00 90` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bd00e0"></a> `00bd00e0` | `08 a9 46 f9` | ldr x8,[x8, #0xd50] | `FALL_THROUGH`
<a id="insn-00bd00e4"></a> `00bd00e4` | `19 23 01 a9` | stp x25,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bd00e8"></a> `00bd00e8` | `28 03 45 39` | ldrb w8,[x25, #0x140] | `FALL_THROUGH`
<a id="insn-00bd00ec"></a> `00bd00ec` | `e8 04 00 37` | tbnz w8,#0x0,0x00bd0188 | `CONDITIONAL_JUMP`
<a id="insn-00bd00f0"></a> `00bd00f0` | `28 03 05 91` | add x8,x25,#0x140 | `FALL_THROUGH`
<a id="insn-00bd00f4"></a> `00bd00f4` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bd00f8"></a> `00bd00f8` | `25 00 00 14` | b 0x00bd018c | `UNCONDITIONAL_JUMP`
<a id="insn-00bd00fc"></a> `00bd00fc` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd0100"></a> `00bd0100` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd0104"></a> `00bd0104` | `0b 30 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bd0108"></a> `00bd0108` | `b5 04 80 52` | mov w21,#0x25 | `FALL_THROUGH`
<a id="insn-00bd010c"></a> `00bd010c` | `b7 00 00 b4` | cbz x23,0x00bd0120 | `CONDITIONAL_JUMP`
<a id="insn-00bd0110"></a> `00bd0110` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bd0114"></a> `00bd0114` | `7f 24 02 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bd0118"></a> `00bd0118` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00bd011c"></a> `00bd011c` | `b5 06 95 1a` | cinc w21,w21,ne | `FALL_THROUGH`
<a id="insn-00bd0120"></a> `00bd0120` | `e3 b6 ff 90` | adrp x3,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bd0124"></a> `00bd0124` | `63 8c 09 91` | add x3,x3,#0x263 | `FALL_THROUGH`
<a id="insn-00bd0128"></a> `00bd0128` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd012c"></a> `00bd012c` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bd0130"></a> `00bd0130` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bd0134"></a> `00bd0134` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-00bd0138"></a> `00bd0138` | `6e 3b 02 94` | bl 0x00c5eef0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd013c"></a> `00bd013c` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd0140"></a> `00bd0140` | `20 2f 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd0144"></a> `00bd0144` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd0148"></a> `00bd0148` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd014c"></a> `00bd014c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bd0150"></a> `00bd0150` | `c4 3b 02 94` | bl 0x00c5f060 | `UNCONDITIONAL_CALL`
<a id="insn-00bd0154"></a> `00bd0154` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd0158"></a> `00bd0158` | `1a 2f 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd015c"></a> `00bd015c` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bd0160"></a> `00bd0160` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bd0164"></a> `00bd0164` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bd0168"></a> `00bd0168` | `61 03 00 54` | b.ne 0x00bd01d4 | `CONDITIONAL_JUMP`
<a id="insn-00bd016c"></a> `00bd016c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bd0170"></a> `00bd0170` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bd0174"></a> `00bd0174` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bd0178"></a> `00bd0178` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bd017c"></a> `00bd017c` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bd0180"></a> `00bd0180` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bd0184"></a> `00bd0184` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bd0188"></a> `00bd0188` | `24 ab 40 f9` | ldr x4,[x25, #0x150] | `FALL_THROUGH`
<a id="insn-00bd018c"></a> `00bd018c` | `62 06 00 90` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bd0190"></a> `00bd0190` | `42 98 46 f9` | ldr x2,[x2, #0xd30] | `FALL_THROUGH`
<a id="insn-00bd0194"></a> `00bd0194` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bd0198"></a> `00bd0198` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bd019c"></a> `00bd019c` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bd01a0"></a> `00bd01a0` | `34 30 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bd01a4"></a> `00bd01a4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bd01a8"></a> `00bd01a8` | `06 2f 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd01ac"></a> `00bd01ac` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bd01b0"></a> `00bd01b0` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bd01b4"></a> `00bd01b4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bd01b8"></a> `00bd01b8` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bd01bc"></a> `00bd01bc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd01c0"></a> `00bd01c0` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd01c4"></a> `00bd01c4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd01c8"></a> `00bd01c8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bd01cc"></a> `00bd01cc` | `a5 3b 02 94` | bl 0x00c5f060 | `UNCONDITIONAL_CALL`
<a id="insn-00bd01d0"></a> `00bd01d0` | `e1 ff ff 17` | b 0x00bd0154 | `UNCONDITIONAL_JUMP`
<a id="insn-00bd01d4"></a> `00bd01d4` | `0f 24 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcffa0`](#insn-00bcffa0) 範囲 `[['00bcffa0', '00bcfff3']]`
  - `CONDITIONAL_JUMP` [`00bcfff0`](#insn-00bcfff0) → [`00bd00fc`](#insn-00bd00fc)
  - `FALL_THROUGH` [`00bcfff0`](#insn-00bcfff0) → [`00bcfff4`](#insn-00bcfff4)
- ブロック [`00bcfff4`](#insn-00bcfff4) 範囲 `[['00bcfff4', '00bcffff']]`
  - `CONDITIONAL_JUMP` [`00bcfffc`](#insn-00bcfffc) → [`00bd00fc`](#insn-00bd00fc)
  - `FALL_THROUGH` [`00bcfffc`](#insn-00bcfffc) → [`00bd0000`](#insn-00bd0000)
- ブロック [`00bd0000`](#insn-00bd0000) 範囲 `[['00bd0000', '00bd0003']]`
  - `CONDITIONAL_JUMP` [`00bd0000`](#insn-00bd0000) → [`00bd00fc`](#insn-00bd00fc)
  - `FALL_THROUGH` [`00bd0000`](#insn-00bd0000) → [`00bd0004`](#insn-00bd0004)
- ブロック [`00bd0004`](#insn-00bd0004) 範囲 `[['00bd0004', '00bd000f']]`
  - `CONDITIONAL_JUMP` [`00bd000c`](#insn-00bd000c) → [`00bd00fc`](#insn-00bd00fc)
  - `FALL_THROUGH` [`00bd000c`](#insn-00bd000c) → [`00bd0010`](#insn-00bd0010)
- ブロック [`00bd0010`](#insn-00bd0010) 範囲 `[['00bd0010', '00bd00ab']]`
  - `CONDITIONAL_JUMP` [`00bd00a8`](#insn-00bd00a8) → [`00bd01c0`](#insn-00bd01c0)
  - `FALL_THROUGH` [`00bd00a8`](#insn-00bd00a8) → [`00bd00ac`](#insn-00bd00ac)
- ブロック [`00bd00ac`](#insn-00bd00ac) 範囲 `[['00bd00ac', '00bd00cb']]`
  - `FALL_THROUGH` [`00bd00c8`](#insn-00bd00c8) → [`00bd00cc`](#insn-00bd00cc)
- ブロック [`00bd00cc`](#insn-00bd00cc) 範囲 `[['00bd00cc', '00bd00d3']]`
  - `FALL_THROUGH` [`00bd00d0`](#insn-00bd00d0) → [`00bd00d4`](#insn-00bd00d4)
- ブロック [`00bd00d4`](#insn-00bd00d4) 範囲 `[['00bd00d4', '00bd00ef']]`
  - `CONDITIONAL_JUMP` [`00bd00ec`](#insn-00bd00ec) → [`00bd0188`](#insn-00bd0188)
  - `FALL_THROUGH` [`00bd00ec`](#insn-00bd00ec) → [`00bd00f0`](#insn-00bd00f0)
- ブロック [`00bd00f0`](#insn-00bd00f0) 範囲 `[['00bd00f0', '00bd00fb']]`
  - `UNCONDITIONAL_JUMP` [`00bd00f8`](#insn-00bd00f8) → [`00bd018c`](#insn-00bd018c)
- ブロック [`00bd00fc`](#insn-00bd00fc) 範囲 `[['00bd00fc', '00bd0107']]`
  - `FALL_THROUGH` [`00bd0104`](#insn-00bd0104) → [`00bd0108`](#insn-00bd0108)
- ブロック [`00bd0108`](#insn-00bd0108) 範囲 `[['00bd0108', '00bd010f']]`
  - `CONDITIONAL_JUMP` [`00bd010c`](#insn-00bd010c) → [`00bd0120`](#insn-00bd0120)
  - `FALL_THROUGH` [`00bd010c`](#insn-00bd010c) → [`00bd0110`](#insn-00bd0110)
- ブロック [`00bd0110`](#insn-00bd0110) 範囲 `[['00bd0110', '00bd011f']]`
  - `FALL_THROUGH` [`00bd011c`](#insn-00bd011c) → [`00bd0120`](#insn-00bd0120)
- ブロック [`00bd0120`](#insn-00bd0120) 範囲 `[['00bd0120', '00bd0153']]`
  - `FALL_THROUGH` [`00bd0150`](#insn-00bd0150) → [`00bd0154`](#insn-00bd0154)
- ブロック [`00bd0154`](#insn-00bd0154) 範囲 `[['00bd0154', '00bd016b']]`
  - `CONDITIONAL_JUMP` [`00bd0168`](#insn-00bd0168) → [`00bd01d4`](#insn-00bd01d4)
  - `FALL_THROUGH` [`00bd0168`](#insn-00bd0168) → [`00bd016c`](#insn-00bd016c)
- ブロック [`00bd016c`](#insn-00bd016c) 範囲 `[['00bd016c', '00bd0187']]`
- ブロック [`00bd0188`](#insn-00bd0188) 範囲 `[['00bd0188', '00bd018b']]`
  - `FALL_THROUGH` [`00bd0188`](#insn-00bd0188) → [`00bd018c`](#insn-00bd018c)
- ブロック [`00bd018c`](#insn-00bd018c) 範囲 `[['00bd018c', '00bd01bf']]`
  - `FALL_THROUGH` [`00bd01bc`](#insn-00bd01bc) → [`00bd01c0`](#insn-00bd01c0)
- ブロック [`00bd01c0`](#insn-00bd01c0) 範囲 `[['00bd01c0', '00bd01d3']]`
  - `UNCONDITIONAL_JUMP` [`00bd01d0`](#insn-00bd01d0) → [`00bd0154`](#insn-00bd0154)
- ブロック [`00bd01d4`](#insn-00bd01d4) 範囲 `[['00bd01d4', '00bd01d7']]`

## 命令位置別の参照

- [`00bcffa4`](#insn-00bcffa4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffa8`](#insn-00bcffa8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffac`](#insn-00bcffac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffb0`](#insn-00bcffb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffb4`](#insn-00bcffb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffd4`](#insn-00bcffd4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcffec`](#insn-00bcffec) → [`00c5ef30`](../00c5e/00c5ef30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef30` · 推定シンボル `None` · 推定型 `None`
- [`00bcfff0`](#insn-00bcfff0) → [`00bd00fc`](#insn-00bd00fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfff8`](#insn-00bcfff8) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bcfffc`](#insn-00bcfffc) → [`00bd00fc`](#insn-00bd00fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0000`](#insn-00bd0000) → [`00bd00fc`](#insn-00bd00fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0008`](#insn-00bd0008) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bd000c`](#insn-00bd000c) → [`00bd00fc`](#insn-00bd00fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0018`](#insn-00bd0018) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bd0050`](#insn-00bd0050) → `01127af0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd0068`](#insn-00bd0068) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bd00a4`](#insn-00bd00a4) → [`00c5f000`](../00c5f/00c5f000.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f000` · 推定シンボル `None` · 推定型 `None`
- [`00bd00a8`](#insn-00bd00a8) → [`00bd01c0`](#insn-00bd01c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd00b4`](#insn-00bd00b4) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bd00c0`](#insn-00bd00c0) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bd00cc`](#insn-00bd00cc) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bd00d8`](#insn-00bd00d8) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bd00e0`](#insn-00bd00e0) → `00c9cd50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bd00e4`](#insn-00bd00e4) → [`00bd5b40`](../00bd5/00bd5b40.md) · `DATA` · `ANALYSIS` · 関数 `00bd5b40` · 推定シンボル `_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv` · 推定型 `None`
- [`00bd00ec`](#insn-00bd00ec) → [`00bd0188`](#insn-00bd0188) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd00f8`](#insn-00bd00f8) → [`00bd018c`](#insn-00bd018c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0104`](#insn-00bd0104) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bd010c`](#insn-00bd010c) → [`00bd0120`](#insn-00bd0120) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0114`](#insn-00bd0114) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bd0124`](#insn-00bd0124) → `002ac263`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd0138`](#insn-00bd0138) → [`00c5eef0`](../00c5e/00c5eef0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eef0` · 推定シンボル `None` · 推定型 `None`
- [`00bd0140`](#insn-00bd0140) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bd0150`](#insn-00bd0150) → [`00c5f060`](../00c5f/00c5f060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f060` · 推定シンボル `None` · 推定型 `None`
- [`00bd0158`](#insn-00bd0158) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bd0160`](#insn-00bd0160) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0168`](#insn-00bd0168) → [`00bd01d4`](#insn-00bd01d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd016c`](#insn-00bd016c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0170`](#insn-00bd0170) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0174`](#insn-00bd0174) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0178`](#insn-00bd0178) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd017c`](#insn-00bd017c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0190`](#insn-00bd0190) → `00c9cd30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bd0190`](#insn-00bd0190) → [`00bd1058`](../00bd1/00bd1058.md) · `PARAM` · `ANALYSIS` · 関数 `00bd1058` · 推定シンボル `_ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bd01a0`](#insn-00bd01a0) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bd01a8`](#insn-00bd01a8) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bd01cc`](#insn-00bd01cc) → [`00c5f060`](../00c5f/00c5f060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f060` · 推定シンボル `None` · 推定型 `None`
- [`00bd01d0`](#insn-00bd01d0) → [`00bd0154`](#insn-00bd0154) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd01d4`](#insn-00bd01d4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcffa4`](#insn-00bcffa4)

~~~json
{
  "source": "00bcffa4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffa8`](#insn-00bcffa8)

~~~json
{
  "source": "00bcffa8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffac`](#insn-00bcffac)

~~~json
{
  "source": "00bcffac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffb0`](#insn-00bcffb0)

~~~json
{
  "source": "00bcffb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffb4`](#insn-00bcffb4)

~~~json
{
  "source": "00bcffb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffd4`](#insn-00bcffd4)

~~~json
{
  "source": "00bcffd4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcffec`](#insn-00bcffec)

~~~json
{
  "source": "00bcffec",
  "target": "00c5ef30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfff0`](#insn-00bcfff0)

~~~json
{
  "source": "00bcfff0",
  "target": "00bd00fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfff8`](#insn-00bcfff8)

~~~json
{
  "source": "00bcfff8",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfffc`](#insn-00bcfffc)

~~~json
{
  "source": "00bcfffc",
  "target": "00bd00fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0000`](#insn-00bd0000)

~~~json
{
  "source": "00bd0000",
  "target": "00bd00fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0008`](#insn-00bd0008)

~~~json
{
  "source": "00bd0008",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd000c`](#insn-00bd000c)

~~~json
{
  "source": "00bd000c",
  "target": "00bd00fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0018`](#insn-00bd0018)

~~~json
{
  "source": "00bd0018",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0050`](#insn-00bd0050)

~~~json
{
  "source": "00bd0050",
  "target": "01127af0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127af0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd0068`](#insn-00bd0068)

~~~json
{
  "source": "00bd0068",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00a4`](#insn-00bd00a4)

~~~json
{
  "source": "00bd00a4",
  "target": "00c5f000",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00a8`](#insn-00bd00a8)

~~~json
{
  "source": "00bd00a8",
  "target": "00bd01c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd00b4`](#insn-00bd00b4)

~~~json
{
  "source": "00bd00b4",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00c0`](#insn-00bd00c0)

~~~json
{
  "source": "00bd00c0",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00cc`](#insn-00bd00cc)

~~~json
{
  "source": "00bd00cc",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00d8`](#insn-00bd00d8)

~~~json
{
  "source": "00bd00d8",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00e0`](#insn-00bd00e0)

~~~json
{
  "source": "00bd00e0",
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
- 参照命令 [`00bd00e4`](#insn-00bd00e4)

~~~json
{
  "source": "00bd00e4",
  "target": "00bd5b40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd00ec`](#insn-00bd00ec)

~~~json
{
  "source": "00bd00ec",
  "target": "00bd0188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd00f8`](#insn-00bd00f8)

~~~json
{
  "source": "00bd00f8",
  "target": "00bd018c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0104`](#insn-00bd0104)

~~~json
{
  "source": "00bd0104",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd010c`](#insn-00bd010c)

~~~json
{
  "source": "00bd010c",
  "target": "00bd0120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0114`](#insn-00bd0114)

~~~json
{
  "source": "00bd0114",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0124`](#insn-00bd0124)

~~~json
{
  "source": "00bd0124",
  "target": "002ac263",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac263",
  "offset": 0,
  "size": 41,
  "datatype": "string",
  "bytes": "456d70747920656d61696c206f722070617373776f726420617265206e6f7420",
  "capture_start": "002ac263",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd0138`](#insn-00bd0138)

~~~json
{
  "source": "00bd0138",
  "target": "00c5eef0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0140`](#insn-00bd0140)

~~~json
{
  "source": "00bd0140",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0150`](#insn-00bd0150)

~~~json
{
  "source": "00bd0150",
  "target": "00c5f060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0158`](#insn-00bd0158)

~~~json
{
  "source": "00bd0158",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd0160`](#insn-00bd0160)

~~~json
{
  "source": "00bd0160",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0168`](#insn-00bd0168)

~~~json
{
  "source": "00bd0168",
  "target": "00bd01d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd016c`](#insn-00bd016c)

~~~json
{
  "source": "00bd016c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0170`](#insn-00bd0170)

~~~json
{
  "source": "00bd0170",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0174`](#insn-00bd0174)

~~~json
{
  "source": "00bd0174",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0178`](#insn-00bd0178)

~~~json
{
  "source": "00bd0178",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd017c`](#insn-00bd017c)

~~~json
{
  "source": "00bd017c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0190`](#insn-00bd0190)

~~~json
{
  "source": "00bd0190",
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
- 参照命令 [`00bd0190`](#insn-00bd0190)

~~~json
{
  "source": "00bd0190",
  "target": "00bd1058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd01a0`](#insn-00bd01a0)

~~~json
{
  "source": "00bd01a0",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd01a8`](#insn-00bd01a8)

~~~json
{
  "source": "00bd01a8",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd01cc`](#insn-00bd01cc)

~~~json
{
  "source": "00bd01cc",
  "target": "00c5f060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd01d0`](#insn-00bd01d0)

~~~json
{
  "source": "00bd01d0",
  "target": "00bd0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd01d4`](#insn-00bd01d4)

~~~json
{
  "source": "00bd01d4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
