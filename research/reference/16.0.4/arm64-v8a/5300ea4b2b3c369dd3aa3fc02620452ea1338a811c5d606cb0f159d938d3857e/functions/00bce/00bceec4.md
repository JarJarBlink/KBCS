# 00bceec4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcec40`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcec40.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-83d6a87751fe9098d683dc39b37422dc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bceec4",
  "name": "_ZN8firebase4auth4Auth22FetchProvidersForEmailEPKc",
  "size": 440,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d81b84c6909d11ab083922a5f8388a2f0300b586e19df4b3e1c276f344130abb",
  "source_text_sha256": "d81b84c6909d11ab083922a5f8388a2f0300b586e19df4b3e1c276f344130abb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bceec4",
        "00bcf07b"
      ]
    ],
    "bytes_sha256": "90e9ea4d48dd8c5d1f67c394167314e8c8882111368b83a7fea34c03fc1cc7ef",
    "instruction_count": 110,
    "instruction_bytes": 440,
    "body_bytes": 440,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c170](../00c5c/00c5c170.md)
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5f010](../00c5f/00c5f010.md)
- [00c5f070](../00c5f/00c5f070.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2727 bytes

~~~c

void _ZN8firebase4auth4Auth22FetchProvidersForEmailEPKc
               (undefined8 param_1,long *param_2,undefined8 param_3)

{
  long lVar1;
  long lVar2;
  undefined8 *puVar3;
  long *plVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  ulong uVar7;
  long lVar8;
  long lVar9;
  undefined1 auStack_88 [16];
  undefined1 auStack_78 [16];
  undefined1 auStack_68 [16];
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  lVar1 = *param_2 + 0x10;
  puVar3 = (undefined8 *)_Znwm(0x18);
  puVar3[1] = 0;
  puVar3[2] = 0;
  *puVar3 = 0;
  _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E
            (auStack_68,lVar1,0,puVar3,
             PTR__ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth4Auth20FetchProvidersResultEEEvPv_00c9cd20
            );
  _ZN8firebase12FutureHandleC1ERKS0_(auStack_78,auStack_68);
  _ZN8firebase12FutureHandleD2Ev(auStack_68);
  plVar4 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_2);
  uVar5 = (**(code **)(*plVar4 + 0x538))(plVar4,param_3);
  uVar6 = FUN_00497ba4(plVar4,*(undefined8 *)(*param_2 + 0x1f8),DAT_01127ad0,uVar5);
  (**(code **)(*plVar4 + 0xb8))(plVar4,uVar5);
  uVar7 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_4Auth20FetchProvidersResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                    (plVar4,lVar1,auStack_78);
  if ((uVar7 & 1) == 0) {
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,auStack_78);
    puVar3 = (undefined8 *)*param_2;
    uVar5 = _ZNK8firebase3App9GetJNIEnvEv(*puVar3);
    lVar8 = _Znwm(0x20);
    _ZN8firebase12FutureHandleC1ERKS0_(lVar8,auStack_88);
    *(undefined8 **)(lVar8 + 0x10) = puVar3;
    *(code **)(lVar8 + 0x18) = FUN_00bcf1c8;
    if ((*(byte *)(puVar3 + 0x28) & 1) == 0) {
      lVar9 = (long)puVar3 + 0x141;
    }
    else {
      lVar9 = puVar3[0x2a];
    }
    _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
              (uVar5,uVar6,
               PTR__ZN8firebase4auth14FutureCallbackINS0_4Auth20FetchProvidersResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd38
               ,lVar8,lVar9);
    _ZN8firebase12FutureHandleD2Ev(auStack_88);
    (**(code **)(*plVar4 + 0xb8))(plVar4,uVar6);
  }
  _ZN8firebase6FutureINS_4auth4Auth20FetchProvidersResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
            (param_1,lVar1,auStack_78);
                    /* try { // try from 00bcf048 to 00ccf05f has its CatchHandler @ 00bcfcfc */
  _ZN8firebase12FutureHandleD2Ev(auStack_78);
  if (*(long *)(lVar2 + 0x28) == local_58) {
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
<a id="insn-00bceec4"></a> `00bceec4` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bceec8"></a> `00bceec8` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bceecc"></a> `00bceecc` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bceed0"></a> `00bceed0` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bceed4"></a> `00bceed4` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bceed8"></a> `00bceed8` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bceedc"></a> `00bceedc` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bceee0"></a> `00bceee0` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bceee4"></a> `00bceee4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bceee8"></a> `00bceee8` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bceeec"></a> `00bceeec` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bceef0"></a> `00bceef0` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00bceef4"></a> `00bceef4` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bceef8"></a> `00bceef8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bceefc"></a> `00bceefc` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bcef00"></a> `00bcef00` | `14 41 00 91` | add x20,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bcef04"></a> `00bcef04` | `af 28 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef08"></a> `00bcef08` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcef0c"></a> `00bcef0c` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bcef10"></a> `00bcef10` | `63 06 00 d0` | adrp x3,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcef14"></a> `00bcef14` | `63 90 46 f9` | ldr x3,[x3, #0xd20] | `FALL_THROUGH`
<a id="insn-00bcef18"></a> `00bcef18` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bcef1c"></a> `00bcef1c` | `e8 a3 00 91` | add x8,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcef20"></a> `00bcef20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcef24"></a> `00bcef24` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcef28"></a> `00bcef28` | `92 34 02 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef2c"></a> `00bcef2c` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcef30"></a> `00bcef30` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcef34"></a> `00bcef34` | `7f 34 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef38"></a> `00bcef38` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcef3c"></a> `00bcef3c` | `a1 33 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef40"></a> `00bcef40` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bcef44"></a> `00bcef44` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcef48"></a> `00bcef48` | `1a 35 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef4c"></a> `00bcef4c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcef50"></a> `00bcef50` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcef54"></a> `00bcef54` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bcef58"></a> `00bcef58` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bcef5c"></a> `00bcef5c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcef60"></a> `00bcef60` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bcef64"></a> `00bcef64` | `c9 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcef68"></a> `00bcef68` | `22 69 45 f9` | ldr x2,[x9, #0xad0] | `FALL_THROUGH`
<a id="insn-00bcef6c"></a> `00bcef6c` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcef70"></a> `00bcef70` | `01 fd 40 f9` | ldr x1,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcef74"></a> `00bcef74` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcef78"></a> `00bcef78` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bcef7c"></a> `00bcef7c` | `0a 23 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcef80"></a> `00bcef80` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcef84"></a> `00bcef84` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcef88"></a> `00bcef88` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcef8c"></a> `00bcef8c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcef90"></a> `00bcef90` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcef94"></a> `00bcef94` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcef98"></a> `00bcef98` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcef9c"></a> `00bcef9c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcefa0"></a> `00bcefa0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcefa4"></a> `00bcefa4` | `1b 40 02 94` | bl 0x00c5f010 | `UNCONDITIONAL_CALL`
<a id="insn-00bcefa8"></a> `00bcefa8` | `60 04 00 37` | tbnz w0,#0x0,0x00bcf034 | `CONDITIONAL_JUMP`
<a id="insn-00bcefac"></a> `00bcefac` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcefb0"></a> `00bcefb0` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcefb4"></a> `00bcefb4` | `5f 34 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcefb8"></a> `00bcefb8` | `da 02 40 f9` | ldr x26,[x22] | `FALL_THROUGH`
<a id="insn-00bcefbc"></a> `00bcefbc` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00bcefc0"></a> `00bcefc0` | `fc 34 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcefc4"></a> `00bcefc4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcefc8"></a> `00bcefc8` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bcefcc"></a> `00bcefcc` | `7d 28 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcefd0"></a> `00bcefd0` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcefd4"></a> `00bcefd4` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcefd8"></a> `00bcefd8` | `56 34 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcefdc"></a> `00bcefdc` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bcefe0"></a> `00bcefe0` | `48 0f 00 10` | adr x8,0xbcf1c8 | `FALL_THROUGH`
<a id="insn-00bcefe4"></a> `00bcefe4` | `1a 23 01 a9` | stp x26,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bcefe8"></a> `00bcefe8` | `48 03 45 39` | ldrb w8,[x26, #0x140] | `FALL_THROUGH`
<a id="insn-00bcefec"></a> `00bcefec` | `88 00 00 37` | tbnz w8,#0x0,0x00bceffc | `CONDITIONAL_JUMP`
<a id="insn-00bceff0"></a> `00bceff0` | `48 03 05 91` | add x8,x26,#0x140 | `FALL_THROUGH`
<a id="insn-00bceff4"></a> `00bceff4` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bceff8"></a> `00bceff8` | `02 00 00 14` | b 0x00bcf000 | `UNCONDITIONAL_JUMP`
<a id="insn-00bceffc"></a> `00bceffc` | `44 ab 40 f9` | ldr x4,[x26, #0x150] | `FALL_THROUGH`
<a id="insn-00bcf000"></a> `00bcf000` | `62 06 00 b0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcf004"></a> `00bcf004` | `42 9c 46 f9` | ldr x2,[x2, #0xd38] | `FALL_THROUGH`
<a id="insn-00bcf008"></a> `00bcf008` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bcf00c"></a> `00bcf00c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bcf010"></a> `00bcf010` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bcf014"></a> `00bcf014` | `97 34 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf018"></a> `00bcf018` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf01c"></a> `00bcf01c` | `69 33 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf020"></a> `00bcf020` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcf024"></a> `00bcf024` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcf028"></a> `00bcf028` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcf02c"></a> `00bcf02c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bcf030"></a> `00bcf030` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcf034"></a> `00bcf034` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf038"></a> `00bcf038` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcf03c"></a> `00bcf03c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcf040"></a> `00bcf040` | `0c 40 02 94` | bl 0x00c5f070 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf044"></a> `00bcf044` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf048"></a> `00bcf048` | `5e 33 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf04c"></a> `00bcf04c` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf050"></a> `00bcf050` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bcf054"></a> `00bcf054` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcf058"></a> `00bcf058` | `01 01 00 54` | b.ne 0x00bcf078 | `CONDITIONAL_JUMP`
<a id="insn-00bcf05c"></a> `00bcf05c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcf060"></a> `00bcf060` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcf064"></a> `00bcf064` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcf068"></a> `00bcf068` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf06c"></a> `00bcf06c` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf070"></a> `00bcf070` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bcf074"></a> `00bcf074` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcf078"></a> `00bcf078` | `66 28 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bceec4`](#insn-00bceec4) 範囲 `[['00bceec4', '00bcefab']]`
  - `CONDITIONAL_JUMP` [`00bcefa8`](#insn-00bcefa8) → [`00bcf034`](#insn-00bcf034)
  - `FALL_THROUGH` [`00bcefa8`](#insn-00bcefa8) → [`00bcefac`](#insn-00bcefac)
- ブロック [`00bcefac`](#insn-00bcefac) 範囲 `[['00bcefac', '00bcefef']]`
  - `CONDITIONAL_JUMP` [`00bcefec`](#insn-00bcefec) → [`00bceffc`](#insn-00bceffc)
  - `FALL_THROUGH` [`00bcefec`](#insn-00bcefec) → [`00bceff0`](#insn-00bceff0)
- ブロック [`00bceff0`](#insn-00bceff0) 範囲 `[['00bceff0', '00bceffb']]`
  - `UNCONDITIONAL_JUMP` [`00bceff8`](#insn-00bceff8) → [`00bcf000`](#insn-00bcf000)
- ブロック [`00bceffc`](#insn-00bceffc) 範囲 `[['00bceffc', '00bcefff']]`
  - `FALL_THROUGH` [`00bceffc`](#insn-00bceffc) → [`00bcf000`](#insn-00bcf000)
- ブロック [`00bcf000`](#insn-00bcf000) 範囲 `[['00bcf000', '00bcf033']]`
  - `FALL_THROUGH` [`00bcf030`](#insn-00bcf030) → [`00bcf034`](#insn-00bcf034)
- ブロック [`00bcf034`](#insn-00bcf034) 範囲 `[['00bcf034', '00bcf047']]`
  - `FALL_THROUGH` [`00bcf044`](#insn-00bcf044) → [`00bcf048`](#insn-00bcf048)
- ブロック [`00bcf048`](#insn-00bcf048) 範囲 `[['00bcf048', '00bcf05b']]`
  - `CONDITIONAL_JUMP` [`00bcf058`](#insn-00bcf058) → [`00bcf078`](#insn-00bcf078)
  - `FALL_THROUGH` [`00bcf058`](#insn-00bcf058) → [`00bcf05c`](#insn-00bcf05c)
- ブロック [`00bcf05c`](#insn-00bcf05c) 範囲 `[['00bcf05c', '00bcf077']]`
- ブロック [`00bcf078`](#insn-00bcf078) 範囲 `[['00bcf078', '00bcf07b']]`

## 命令位置別の参照

- [`00bceec8`](#insn-00bceec8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceecc`](#insn-00bceecc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceed0`](#insn-00bceed0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceed4`](#insn-00bceed4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceed8`](#insn-00bceed8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceef4`](#insn-00bceef4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcef04`](#insn-00bcef04) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcef14`](#insn-00bcef14) → `00c9cd20`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcef14`](#insn-00bcef14) → [`00bd0bb4`](../00bd0/00bd0bb4.md) · `PARAM` · `ANALYSIS` · 関数 `00bd0bb4` · 推定シンボル `_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth4Auth20FetchProvidersResultEEEvPv` · 推定型 `None`
- [`00bcef28`](#insn-00bcef28) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bcef34`](#insn-00bcef34) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcef3c`](#insn-00bcef3c) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcef48`](#insn-00bcef48) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcef68`](#insn-00bcef68) → `01127ad0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcef7c`](#insn-00bcef7c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bcefa4`](#insn-00bcefa4) → [`00c5f010`](../00c5f/00c5f010.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f010` · 推定シンボル `None` · 推定型 `None`
- [`00bcefa8`](#insn-00bcefa8) → [`00bcf034`](#insn-00bcf034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcefb4`](#insn-00bcefb4) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcefc0`](#insn-00bcefc0) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcefcc`](#insn-00bcefcc) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcefd8`](#insn-00bcefd8) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcefe4`](#insn-00bcefe4) → [`00bcf1c8`](../00bcf/00bcf1c8.md) · `DATA` · `ANALYSIS` · 関数 `00bcf1c8` · 推定シンボル `None` · 推定型 `None`
- [`00bcefec`](#insn-00bcefec) → [`00bceffc`](#insn-00bceffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceff8`](#insn-00bceff8) → [`00bcf000`](#insn-00bcf000) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf004`](#insn-00bcf004) → `00c9cd38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcf004`](#insn-00bcf004) → [`00bd0d40`](../00bd0/00bd0d40.md) · `PARAM` · `ANALYSIS` · 関数 `00bd0d40` · 推定シンボル `_ZN8firebase4auth14FutureCallbackINS0_4Auth20FetchProvidersResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bcf014`](#insn-00bcf014) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bcf01c`](#insn-00bcf01c) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf040`](#insn-00bcf040) → [`00c5f070`](../00c5f/00c5f070.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f070` · 推定シンボル `None` · 推定型 `None`
- [`00bcf048`](#insn-00bcf048) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf050`](#insn-00bcf050) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf058`](#insn-00bcf058) → [`00bcf078`](#insn-00bcf078) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf05c`](#insn-00bcf05c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf060`](#insn-00bcf060) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf064`](#insn-00bcf064) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf068`](#insn-00bcf068) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf06c`](#insn-00bcf06c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf078`](#insn-00bcf078) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bceec8`](#insn-00bceec8)

~~~json
{
  "source": "00bceec8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceecc`](#insn-00bceecc)

~~~json
{
  "source": "00bceecc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceed0`](#insn-00bceed0)

~~~json
{
  "source": "00bceed0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceed4`](#insn-00bceed4)

~~~json
{
  "source": "00bceed4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceed8`](#insn-00bceed8)

~~~json
{
  "source": "00bceed8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceef4`](#insn-00bceef4)

~~~json
{
  "source": "00bceef4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcef04`](#insn-00bcef04)

~~~json
{
  "source": "00bcef04",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef14`](#insn-00bcef14)

~~~json
{
  "source": "00bcef14",
  "target": "00c9cd20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd20",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcef14`](#insn-00bcef14)

~~~json
{
  "source": "00bcef14",
  "target": "00bd0bb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef28`](#insn-00bcef28)

~~~json
{
  "source": "00bcef28",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef34`](#insn-00bcef34)

~~~json
{
  "source": "00bcef34",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef3c`](#insn-00bcef3c)

~~~json
{
  "source": "00bcef3c",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef48`](#insn-00bcef48)

~~~json
{
  "source": "00bcef48",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcef68`](#insn-00bcef68)

~~~json
{
  "source": "00bcef68",
  "target": "01127ad0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ad0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcef7c`](#insn-00bcef7c)

~~~json
{
  "source": "00bcef7c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefa4`](#insn-00bcefa4)

~~~json
{
  "source": "00bcefa4",
  "target": "00c5f010",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefa8`](#insn-00bcefa8)

~~~json
{
  "source": "00bcefa8",
  "target": "00bcf034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcefb4`](#insn-00bcefb4)

~~~json
{
  "source": "00bcefb4",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefc0`](#insn-00bcefc0)

~~~json
{
  "source": "00bcefc0",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefcc`](#insn-00bcefcc)

~~~json
{
  "source": "00bcefcc",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefd8`](#insn-00bcefd8)

~~~json
{
  "source": "00bcefd8",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefe4`](#insn-00bcefe4)

~~~json
{
  "source": "00bcefe4",
  "target": "00bcf1c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcefec`](#insn-00bcefec)

~~~json
{
  "source": "00bcefec",
  "target": "00bceffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceff8`](#insn-00bceff8)

~~~json
{
  "source": "00bceff8",
  "target": "00bcf000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf004`](#insn-00bcf004)

~~~json
{
  "source": "00bcf004",
  "target": "00c9cd38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcf004`](#insn-00bcf004)

~~~json
{
  "source": "00bcf004",
  "target": "00bd0d40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf014`](#insn-00bcf014)

~~~json
{
  "source": "00bcf014",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf01c`](#insn-00bcf01c)

~~~json
{
  "source": "00bcf01c",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf040`](#insn-00bcf040)

~~~json
{
  "source": "00bcf040",
  "target": "00c5f070",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf048`](#insn-00bcf048)

~~~json
{
  "source": "00bcf048",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf050`](#insn-00bcf050)

~~~json
{
  "source": "00bcf050",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf058`](#insn-00bcf058)

~~~json
{
  "source": "00bcf058",
  "target": "00bcf078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf05c`](#insn-00bcf05c)

~~~json
{
  "source": "00bcf05c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf060`](#insn-00bcf060)

~~~json
{
  "source": "00bcf060",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf064`](#insn-00bcf064)

~~~json
{
  "source": "00bcf064",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf068`](#insn-00bcf068)

~~~json
{
  "source": "00bcf068",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf06c`](#insn-00bcf06c)

~~~json
{
  "source": "00bcf06c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf078`](#insn-00bcf078)

~~~json
{
  "source": "00bcf078",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
