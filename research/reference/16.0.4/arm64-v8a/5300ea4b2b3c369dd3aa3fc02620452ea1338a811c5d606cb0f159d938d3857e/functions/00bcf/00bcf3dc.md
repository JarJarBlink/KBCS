# 00bcf3dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcf158`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf158.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-d05e5e5c5479a50fe8edf5a17cf84629)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcf3dc",
  "name": "_ZN8firebase4auth4Auth21SignInWithCustomTokenEPKc",
  "size": 392,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "549404a70d330c58e575cf63f67cccad0b97084c6c05da0dbdfe523c6312ecc7",
  "source_text_sha256": "549404a70d330c58e575cf63f67cccad0b97084c6c05da0dbdfe523c6312ecc7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcf3dc",
        "00bcf563"
      ]
    ],
    "bytes_sha256": "e9d4fec9c54c1aafec27de02ddf699857561b4b8dcd7cae4a6acd2c63c7d5f33",
    "instruction_count": 98,
    "instruction_bytes": 392,
    "body_bytes": 392,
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
- [00c5c270](../00c5c/00c5c270.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5ef30](../00c5e/00c5ef30.md)
- [00c5f000](../00c5f/00c5f000.md)
- [00c5f060](../00c5f/00c5f060.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2996 bytes

~~~c

void _ZN8firebase4auth4Auth21SignInWithCustomTokenEPKc
               (undefined8 param_1,long *param_2,undefined8 param_3)

{
  long lVar1;
  long lVar2;
  undefined *puVar3;
  long *plVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  ulong uVar7;
  long lVar8;
  long lVar9;
  undefined8 *puVar10;
  undefined1 auStack_78 [16];
  undefined1 auStack_68 [16];
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  lVar1 = *param_2 + 0x10;
  _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEi
            (auStack_68,lVar1,1);
  plVar4 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_2);
                    /* try { // try from 00bcf43c to 00ccf443 has its CatchHandler @ 00bcfb80 */
  uVar5 = (**(code **)(*plVar4 + 0x538))(plVar4,param_3);
  uVar6 = FUN_00497ba4(plVar4,*(undefined8 *)(*param_2 + 0x1f8),DAT_01127ad8,uVar5);
                    /* try { // try from 00bcf46c to 00ccf48b has its CatchHandler @ 00bcfb7c */
  (**(code **)(*plVar4 + 0xb8))(plVar4,uVar5);
  uVar7 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                    (plVar4,lVar1,auStack_68);
  if ((uVar7 & 1) == 0) {
                    /* try { // try from 00bcf49c to 00ccf4b7 has its CatchHandler @ 00bcfb78 */
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_78,auStack_68);
    puVar10 = (undefined8 *)*param_2;
    uVar5 = _ZNK8firebase3App9GetJNIEnvEv(*puVar10);
    lVar8 = _Znwm(0x20);
                    /* try { // try from 00bcf4b8 to 00ccf513 has its CatchHandler @ 00bcd8b8 */
    _ZN8firebase12FutureHandleC1ERKS0_(lVar8,auStack_78);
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
              (uVar5,uVar6,
               PTR__ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00c9cd30
               ,lVar8,lVar9);
    _ZN8firebase12FutureHandleD2Ev(auStack_78);
                    /* try { // try from 00bcf514 to 00ccf523 has its CatchHandler @ 00bcfc28 */
    (**(code **)(*plVar4 + 0xb8))(plVar4,uVar6);
  }
                    /* try { // try from 00bcf524 to 00ccfe43 has its CatchHandler @ 00bcd8b8 */
  _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
            (param_1,lVar1,auStack_68);
  _ZN8firebase12FutureHandleD2Ev(auStack_68);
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
<a id="insn-00bcf3dc"></a> `00bcf3dc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bcf3e0"></a> `00bcf3e0` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcf3e4"></a> `00bcf3e4` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf3e8"></a> `00bcf3e8` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf3ec"></a> `00bcf3ec` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcf3f0"></a> `00bcf3f0` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcf3f4"></a> `00bcf3f4` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcf3f8"></a> `00bcf3f8` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcf3fc"></a> `00bcf3fc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcf400"></a> `00bcf400` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf404"></a> `00bcf404` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bcf408"></a> `00bcf408` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcf40c"></a> `00bcf40c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcf410"></a> `00bcf410` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf414"></a> `00bcf414` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcf418"></a> `00bcf418` | `14 41 00 91` | add x20,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bcf41c"></a> `00bcf41c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf420"></a> `00bcf420` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcf424"></a> `00bcf424` | `c3 3e 02 94` | bl 0x00c5ef30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf428"></a> `00bcf428` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bcf42c"></a> `00bcf42c` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcf430"></a> `00bcf430` | `e0 33 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf434"></a> `00bcf434` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcf438"></a> `00bcf438` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcf43c"></a> `00bcf43c` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bcf440"></a> `00bcf440` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcf444"></a> `00bcf444` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcf448"></a> `00bcf448` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bcf44c"></a> `00bcf44c` | `c9 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcf450"></a> `00bcf450` | `22 6d 45 f9` | ldr x2,[x9, #0xad8] | `FALL_THROUGH`
<a id="insn-00bcf454"></a> `00bcf454` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcf458"></a> `00bcf458` | `01 fd 40 f9` | ldr x1,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcf45c"></a> `00bcf45c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcf460"></a> `00bcf460` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bcf464"></a> `00bcf464` | `d0 21 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf468"></a> `00bcf468` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcf46c"></a> `00bcf46c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcf470"></a> `00bcf470` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcf474"></a> `00bcf474` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcf478"></a> `00bcf478` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcf47c"></a> `00bcf47c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcf480"></a> `00bcf480` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf484"></a> `00bcf484` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcf488"></a> `00bcf488` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcf48c"></a> `00bcf48c` | `dd 3e 02 94` | bl 0x00c5f000 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf490"></a> `00bcf490` | `60 04 00 37` | tbnz w0,#0x0,0x00bcf51c | `CONDITIONAL_JUMP`
<a id="insn-00bcf494"></a> `00bcf494` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf498"></a> `00bcf498` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf49c"></a> `00bcf49c` | `25 33 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf4a0"></a> `00bcf4a0` | `fa 02 40 f9` | ldr x26,[x23] | `FALL_THROUGH`
<a id="insn-00bcf4a4"></a> `00bcf4a4` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00bcf4a8"></a> `00bcf4a8` | `c2 33 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf4ac"></a> `00bcf4ac` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcf4b0"></a> `00bcf4b0` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bcf4b4"></a> `00bcf4b4` | `43 27 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf4b8"></a> `00bcf4b8` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcf4bc"></a> `00bcf4bc` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf4c0"></a> `00bcf4c0` | `1c 33 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf4c4"></a> `00bcf4c4` | `68 06 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcf4c8"></a> `00bcf4c8` | `08 a9 46 f9` | ldr x8,[x8, #0xd50] | `FALL_THROUGH`
<a id="insn-00bcf4cc"></a> `00bcf4cc` | `1a 23 01 a9` | stp x26,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bcf4d0"></a> `00bcf4d0` | `48 03 45 39` | ldrb w8,[x26, #0x140] | `FALL_THROUGH`
<a id="insn-00bcf4d4"></a> `00bcf4d4` | `88 00 00 37` | tbnz w8,#0x0,0x00bcf4e4 | `CONDITIONAL_JUMP`
<a id="insn-00bcf4d8"></a> `00bcf4d8` | `48 03 05 91` | add x8,x26,#0x140 | `FALL_THROUGH`
<a id="insn-00bcf4dc"></a> `00bcf4dc` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcf4e0"></a> `00bcf4e0` | `02 00 00 14` | b 0x00bcf4e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcf4e4"></a> `00bcf4e4` | `44 ab 40 f9` | ldr x4,[x26, #0x150] | `FALL_THROUGH`
<a id="insn-00bcf4e8"></a> `00bcf4e8` | `62 06 00 b0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcf4ec"></a> `00bcf4ec` | `42 98 46 f9` | ldr x2,[x2, #0xd30] | `FALL_THROUGH`
<a id="insn-00bcf4f0"></a> `00bcf4f0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bcf4f4"></a> `00bcf4f4` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcf4f8"></a> `00bcf4f8` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bcf4fc"></a> `00bcf4fc` | `5d 33 02 94` | bl 0x00c5c270 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf500"></a> `00bcf500` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf504"></a> `00bcf504` | `2f 32 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf508"></a> `00bcf508` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcf50c"></a> `00bcf50c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcf510"></a> `00bcf510` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcf514"></a> `00bcf514` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcf518"></a> `00bcf518` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcf51c"></a> `00bcf51c` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf520"></a> `00bcf520` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcf524"></a> `00bcf524` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcf528"></a> `00bcf528` | `ce 3e 02 94` | bl 0x00c5f060 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf52c"></a> `00bcf52c` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf530"></a> `00bcf530` | `24 32 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf534"></a> `00bcf534` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf538"></a> `00bcf538` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf53c"></a> `00bcf53c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcf540"></a> `00bcf540` | `01 01 00 54` | b.ne 0x00bcf560 | `CONDITIONAL_JUMP`
<a id="insn-00bcf544"></a> `00bcf544` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcf548"></a> `00bcf548` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcf54c"></a> `00bcf54c` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf550"></a> `00bcf550` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf554"></a> `00bcf554` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcf558"></a> `00bcf558` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bcf55c"></a> `00bcf55c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcf560"></a> `00bcf560` | `2c 27 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcf3dc`](#insn-00bcf3dc) 範囲 `[['00bcf3dc', '00bcf43b']]`
  - `FALL_THROUGH` [`00bcf438`](#insn-00bcf438) → [`00bcf43c`](#insn-00bcf43c)
- ブロック [`00bcf43c`](#insn-00bcf43c) 範囲 `[['00bcf43c', '00bcf46b']]`
  - `FALL_THROUGH` [`00bcf468`](#insn-00bcf468) → [`00bcf46c`](#insn-00bcf46c)
- ブロック [`00bcf46c`](#insn-00bcf46c) 範囲 `[['00bcf46c', '00bcf493']]`
  - `CONDITIONAL_JUMP` [`00bcf490`](#insn-00bcf490) → [`00bcf51c`](#insn-00bcf51c)
  - `FALL_THROUGH` [`00bcf490`](#insn-00bcf490) → [`00bcf494`](#insn-00bcf494)
- ブロック [`00bcf494`](#insn-00bcf494) 範囲 `[['00bcf494', '00bcf49b']]`
  - `FALL_THROUGH` [`00bcf498`](#insn-00bcf498) → [`00bcf49c`](#insn-00bcf49c)
- ブロック [`00bcf49c`](#insn-00bcf49c) 範囲 `[['00bcf49c', '00bcf4b7']]`
  - `FALL_THROUGH` [`00bcf4b4`](#insn-00bcf4b4) → [`00bcf4b8`](#insn-00bcf4b8)
- ブロック [`00bcf4b8`](#insn-00bcf4b8) 範囲 `[['00bcf4b8', '00bcf4d7']]`
  - `CONDITIONAL_JUMP` [`00bcf4d4`](#insn-00bcf4d4) → [`00bcf4e4`](#insn-00bcf4e4)
  - `FALL_THROUGH` [`00bcf4d4`](#insn-00bcf4d4) → [`00bcf4d8`](#insn-00bcf4d8)
- ブロック [`00bcf4d8`](#insn-00bcf4d8) 範囲 `[['00bcf4d8', '00bcf4e3']]`
  - `UNCONDITIONAL_JUMP` [`00bcf4e0`](#insn-00bcf4e0) → [`00bcf4e8`](#insn-00bcf4e8)
- ブロック [`00bcf4e4`](#insn-00bcf4e4) 範囲 `[['00bcf4e4', '00bcf4e7']]`
  - `FALL_THROUGH` [`00bcf4e4`](#insn-00bcf4e4) → [`00bcf4e8`](#insn-00bcf4e8)
- ブロック [`00bcf4e8`](#insn-00bcf4e8) 範囲 `[['00bcf4e8', '00bcf513']]`
  - `FALL_THROUGH` [`00bcf510`](#insn-00bcf510) → [`00bcf514`](#insn-00bcf514)
- ブロック [`00bcf514`](#insn-00bcf514) 範囲 `[['00bcf514', '00bcf51b']]`
  - `FALL_THROUGH` [`00bcf518`](#insn-00bcf518) → [`00bcf51c`](#insn-00bcf51c)
- ブロック [`00bcf51c`](#insn-00bcf51c) 範囲 `[['00bcf51c', '00bcf523']]`
  - `FALL_THROUGH` [`00bcf520`](#insn-00bcf520) → [`00bcf524`](#insn-00bcf524)
- ブロック [`00bcf524`](#insn-00bcf524) 範囲 `[['00bcf524', '00bcf543']]`
  - `CONDITIONAL_JUMP` [`00bcf540`](#insn-00bcf540) → [`00bcf560`](#insn-00bcf560)
  - `FALL_THROUGH` [`00bcf540`](#insn-00bcf540) → [`00bcf544`](#insn-00bcf544)
- ブロック [`00bcf544`](#insn-00bcf544) 範囲 `[['00bcf544', '00bcf55f']]`
- ブロック [`00bcf560`](#insn-00bcf560) 範囲 `[['00bcf560', '00bcf563']]`

## 命令位置別の参照

- [`00bcf3e0`](#insn-00bcf3e0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf3e4`](#insn-00bcf3e4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf3e8`](#insn-00bcf3e8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf3ec`](#insn-00bcf3ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf3f0`](#insn-00bcf3f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf410`](#insn-00bcf410) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf424`](#insn-00bcf424) → [`00c5ef30`](../00c5e/00c5ef30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef30` · 推定シンボル `None` · 推定型 `None`
- [`00bcf430`](#insn-00bcf430) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf450`](#insn-00bcf450) → `01127ad8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcf464`](#insn-00bcf464) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bcf48c`](#insn-00bcf48c) → [`00c5f000`](../00c5f/00c5f000.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f000` · 推定シンボル `None` · 推定型 `None`
- [`00bcf490`](#insn-00bcf490) → [`00bcf51c`](#insn-00bcf51c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf49c`](#insn-00bcf49c) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4a8`](#insn-00bcf4a8) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4b4`](#insn-00bcf4b4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4c0`](#insn-00bcf4c0) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4c8`](#insn-00bcf4c8) → `00c9cd50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcf4cc`](#insn-00bcf4cc) → [`00bd5b40`](../00bd5/00bd5b40.md) · `DATA` · `ANALYSIS` · 関数 `00bd5b40` · 推定シンボル `_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv` · 推定型 `None`
- [`00bcf4d4`](#insn-00bcf4d4) → [`00bcf4e4`](#insn-00bcf4e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4e0`](#insn-00bcf4e0) → [`00bcf4e8`](#insn-00bcf4e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf4ec`](#insn-00bcf4ec) → `00c9cd30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcf4ec`](#insn-00bcf4ec) → [`00bd1058`](../00bd1/00bd1058.md) · `PARAM` · `ANALYSIS` · 関数 `00bd1058` · 推定シンボル `_ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bcf4fc`](#insn-00bcf4fc) → [`00c5c270`](../00c5c/00c5c270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c270` · 推定シンボル `None` · 推定型 `None`
- [`00bcf504`](#insn-00bcf504) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf528`](#insn-00bcf528) → [`00c5f060`](../00c5f/00c5f060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f060` · 推定シンボル `None` · 推定型 `None`
- [`00bcf530`](#insn-00bcf530) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf538`](#insn-00bcf538) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf540`](#insn-00bcf540) → [`00bcf560`](#insn-00bcf560) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf544`](#insn-00bcf544) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf548`](#insn-00bcf548) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf54c`](#insn-00bcf54c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf550`](#insn-00bcf550) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf554`](#insn-00bcf554) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf560`](#insn-00bcf560) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcf3e0`](#insn-00bcf3e0)

~~~json
{
  "source": "00bcf3e0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf3e4`](#insn-00bcf3e4)

~~~json
{
  "source": "00bcf3e4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf3e8`](#insn-00bcf3e8)

~~~json
{
  "source": "00bcf3e8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf3ec`](#insn-00bcf3ec)

~~~json
{
  "source": "00bcf3ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf3f0`](#insn-00bcf3f0)

~~~json
{
  "source": "00bcf3f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf410`](#insn-00bcf410)

~~~json
{
  "source": "00bcf410",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf424`](#insn-00bcf424)

~~~json
{
  "source": "00bcf424",
  "target": "00c5ef30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf430`](#insn-00bcf430)

~~~json
{
  "source": "00bcf430",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf450`](#insn-00bcf450)

~~~json
{
  "source": "00bcf450",
  "target": "01127ad8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ad8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcf464`](#insn-00bcf464)

~~~json
{
  "source": "00bcf464",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf48c`](#insn-00bcf48c)

~~~json
{
  "source": "00bcf48c",
  "target": "00c5f000",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf490`](#insn-00bcf490)

~~~json
{
  "source": "00bcf490",
  "target": "00bcf51c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf49c`](#insn-00bcf49c)

~~~json
{
  "source": "00bcf49c",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4a8`](#insn-00bcf4a8)

~~~json
{
  "source": "00bcf4a8",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4b4`](#insn-00bcf4b4)

~~~json
{
  "source": "00bcf4b4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4c0`](#insn-00bcf4c0)

~~~json
{
  "source": "00bcf4c0",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4c8`](#insn-00bcf4c8)

~~~json
{
  "source": "00bcf4c8",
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
- 参照命令 [`00bcf4cc`](#insn-00bcf4cc)

~~~json
{
  "source": "00bcf4cc",
  "target": "00bd5b40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4d4`](#insn-00bcf4d4)

~~~json
{
  "source": "00bcf4d4",
  "target": "00bcf4e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf4e0`](#insn-00bcf4e0)

~~~json
{
  "source": "00bcf4e0",
  "target": "00bcf4e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf4ec`](#insn-00bcf4ec)

~~~json
{
  "source": "00bcf4ec",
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
- 参照命令 [`00bcf4ec`](#insn-00bcf4ec)

~~~json
{
  "source": "00bcf4ec",
  "target": "00bd1058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf4fc`](#insn-00bcf4fc)

~~~json
{
  "source": "00bcf4fc",
  "target": "00c5c270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf504`](#insn-00bcf504)

~~~json
{
  "source": "00bcf504",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf528`](#insn-00bcf528)

~~~json
{
  "source": "00bcf528",
  "target": "00c5f060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf530`](#insn-00bcf530)

~~~json
{
  "source": "00bcf530",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf538`](#insn-00bcf538)

~~~json
{
  "source": "00bcf538",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf540`](#insn-00bcf540)

~~~json
{
  "source": "00bcf540",
  "target": "00bcf560",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf544`](#insn-00bcf544)

~~~json
{
  "source": "00bcf544",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf548`](#insn-00bcf548)

~~~json
{
  "source": "00bcf548",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf54c`](#insn-00bcf54c)

~~~json
{
  "source": "00bcf54c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf550`](#insn-00bcf550)

~~~json
{
  "source": "00bcf550",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf554`](#insn-00bcf554)

~~~json
{
  "source": "00bcf554",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf560`](#insn-00bcf560)

~~~json
{
  "source": "00bcf560",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
