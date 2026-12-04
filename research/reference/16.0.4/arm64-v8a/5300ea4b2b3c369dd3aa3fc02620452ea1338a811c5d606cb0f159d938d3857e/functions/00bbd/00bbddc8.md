# 00bbddc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbdb44`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-76a6f8d9deff7f0ad02636697a6d293a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbddc8",
  "name": "FUN_00bbddc8",
  "size": 592,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "203c6781bea46832e14deb220f06eed0fbf17a7334377375ea593a3a891f3f63",
  "source_text_sha256": "203c6781bea46832e14deb220f06eed0fbf17a7334377375ea593a3a891f3f63",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbddc8",
        "00bbdfe7"
      ],
      [
        "00bbdffc",
        "00bbe007"
      ],
      [
        "00bbe028",
        "00bbe04b"
      ]
    ],
    "bytes_sha256": "b1e7737fcb2eee3d1c8d94de5b6dbe6e5033cde869a90b7ffbf18f407f1421d8",
    "instruction_count": 148,
    "instruction_bytes": 592,
    "body_bytes": 592,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5527c](../00c55/00c5527c.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59330](../00c59/00c59330.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c090](../00c5c/00c5c090.md)
- [00c5c110](../00c5c/00c5c110.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c3c0](../00c5c/00c5c3c0.md)
- [00c5c6c0](../00c5c/00c5c6c0.md)
- [00c5c8f0](../00c5c/00c5c8f0.md)
- [00c5e5a0](../00c5e/00c5e5a0.md)

## 関連文字列（未確認候補）

~~~text
"Failed to complete Future as it was likely already deleted."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3585 bytes

~~~c

void FUN_00bbddc8(undefined8 param_1,long param_2,int param_3,undefined8 param_4,void *param_5)

{
  long lVar1;
  ulong __n;
  undefined1 *__src;
  long lVar2;
  undefined8 uVar3;
  undefined1 *__dest;
  ulong uVar4;
  undefined1 auStack_b0 [16];
  ulong local_a0;
  ulong uStack_98;
  undefined1 *local_90;
  ulong local_80;
  ulong uStack_78;
  undefined1 *local_70;
  long local_68;
  
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
            (&local_a0,&DAT_002a63ce);
  if ((param_2 != 0) && (param_3 == 0)) {
    _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(&local_80,param_1,param_2);
    if ((local_a0 & 1) != 0) {
      *local_90 = 0;
      uStack_98 = 0;
      if ((local_a0 & 1) != 0) {
        _ZdlPv(local_90);
      }
    }
    uStack_98 = uStack_78;
    local_a0 = local_80;
    local_90 = local_70;
  }
                    /* try { // try from 00bbde70 to 00cbde7b has its CatchHandler @ 00bbe128 */
  _ZN8firebase5Mutex7AcquireEv(&DAT_011275c0);
  lVar2 = _ZN8firebase9messaging10FutureData3GetEv();
  if ((lVar2 == 0) || (lVar2 = _ZN8firebase9messaging10FutureData3GetEv(), lVar2 == 0)) {
    _ZN8firebase10LogWarningEPKcz("Failed to complete Future as it was likely already deleted.");
    goto joined_r0x00bbded8;
  }
  uVar3 = _ZN8firebase9messaging10FutureData3GetEv();
  _ZN8firebase12FutureHandleC1ERKS0_(auStack_b0,param_5);
  __src = local_90;
  __n = uStack_98;
  uStack_78 = 0;
  local_70 = (undefined1 *)0x0;
  local_80 = 0;
  if ((local_a0 & 1) == 0) {
                    /* try { // try from 00bbdeb8 to 00cbdf1f has its CatchHandler @ 00bbe160 */
    uStack_78 = uStack_98;
    local_80 = local_a0;
    local_70 = local_90;
  }
  else {
    if (0xffffffffffffffef < uStack_98) {
      uVar3 = _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_length_errorEv(&local_80);
      _ZN8firebase12FutureHandleD2Ev(auStack_b0);
      _ZN8firebase5Mutex7ReleaseEv(&DAT_011275c0);
      if ((local_a0 & 1) != 0) {
        _ZdlPv(local_90);
      }
                    /* WARNING: Subroutine does not return */
      FUN_00c5527c(uVar3);
    }
    if (uStack_98 < 0x17) {
      __dest = (undefined1 *)((ulong)&local_80 | 1);
      local_80 = (ulong)(byte)((int)uStack_98 << 1);
      if (uStack_98 != 0) goto LAB_00bbdf88;
    }
    else {
      uVar4 = uStack_98 + 0x10 & 0xfffffffffffffff0;
      __dest = (undefined1 *)_Znwm(uVar4);
      local_80 = uVar4 | 1;
      uStack_78 = __n;
      local_70 = __dest;
LAB_00bbdf88:
      memcpy(__dest,__src,__n);
    }
    __dest[__n] = 0;
  }
  _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEZNS0_26CompleteWithResultInternalIS8_EEvRKNS_12FutureHandleEiPKcRKT_EUlPS8_E_EEvSC_iSE_RKT0_
            (uVar3,auStack_b0,(ulong)(param_3 != 0) << 2,param_4,&local_80);
  if ((local_80 & 1) != 0) {
    _ZdlPv(local_70);
  }
                    /* try { // try from 00bbdfc4 to 00cbdfcb has its CatchHandler @ 00bbe154 */
  _ZN8firebase12FutureHandleD2Ev(auStack_b0);
joined_r0x00bbded8:
  if (param_5 != (void *)0x0) {
    _ZN8firebase12FutureHandleD2Ev(param_5);
    _ZdlPv(param_5);
  }
  _ZN8firebase5Mutex7ReleaseEv(&DAT_011275c0);
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  if (*(long *)(lVar1 + 0x28) == local_68) {
                    /* try { // try from 00bbdf20 to 00cbdf63 has its CatchHandler @ 00bbdbc0 */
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
<a id="insn-00bbddc8"></a> `00bbddc8` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bbddcc"></a> `00bbddcc` | `fb 2b 00 f9` | str x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbddd0"></a> `00bbddd0` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbddd4"></a> `00bbddd4` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbddd8"></a> `00bbddd8` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbdddc"></a> `00bbdddc` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bbdde0"></a> `00bbdde0` | `fd 7b 0a a9` | stp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bbdde4"></a> `00bbdde4` | `fd 83 02 91` | add x29,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bbdde8"></a> `00bbdde8` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbddec"></a> `00bbddec` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bbddf0"></a> `00bbddf0` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bbddf4"></a> `00bbddf4` | `41 b7 ff b0` | adrp x1,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bbddf8"></a> `00bbddf8` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bbddfc"></a> `00bbddfc` | `21 38 0f 91` | add x1,x1,#0x3ce | `FALL_THROUGH`
<a id="insn-00bbde00"></a> `00bbde00` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbde04"></a> `00bbde04` | `f3 03 04 aa` | mov x19,x4 | `FALL_THROUGH`
<a id="insn-00bbde08"></a> `00bbde08` | `f4 03 03 aa` | mov x20,x3 | `FALL_THROUGH`
<a id="insn-00bbde0c"></a> `00bbde0c` | `f5 03 02 2a` | mov w21,w2 | `FALL_THROUGH`
<a id="insn-00bbde10"></a> `00bbde10` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bbde14"></a> `00bbde14` | `b7 7a 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde18"></a> `00bbde18` | `d6 02 00 b4` | cbz x22,0x00bbde70 | `CONDITIONAL_JUMP`
<a id="insn-00bbde1c"></a> `00bbde1c` | `b5 02 00 35` | cbnz w21,0x00bbde70 | `CONDITIONAL_JUMP`
<a id="insn-00bbde20"></a> `00bbde20` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbde24"></a> `00bbde24` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbde28"></a> `00bbde28` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bbde2c"></a> `00bbde2c` | `25 7a 02 94` | bl 0x00c5c6c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde30"></a> `00bbde30` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde34"></a> `00bbde34` | `68 00 00 37` | tbnz w8,#0x0,0x00bbde40 | `CONDITIONAL_JUMP`
<a id="insn-00bbde38"></a> `00bbde38` | `ff 23 00 79` | strh wzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde3c"></a> `00bbde3c` | `09 00 00 14` | b 0x00bbde60 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbde40"></a> `00bbde40` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbde44"></a> `00bbde44` | `1f 01 00 39` | strb wzr,[x8] | `FALL_THROUGH`
<a id="insn-00bbde48"></a> `00bbde48` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde4c"></a> `00bbde4c` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbde50"></a> `00bbde50` | `88 00 00 36` | tbz w8,#0x0,0x00bbde60 | `CONDITIONAL_JUMP`
<a id="insn-00bbde54"></a> `00bbde54` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbde58"></a> `00bbde58` | `e2 6c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde5c"></a> `00bbde5c` | `ff 0b 00 f9` | str xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde60"></a> `00bbde60` | `e0 0f c0 3d` | ldr q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbde64"></a> `00bbde64` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbde68"></a> `00bbde68` | `e0 07 80 3d` | str q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde6c"></a> `00bbde6c` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbde70"></a> `00bbde70` | `bf 02 00 71` | cmp w21,#0x0 | `FALL_THROUGH`
<a id="insn-00bbde74"></a> `00bbde74` | `fb 07 9f 1a` | cset w27,ne | `FALL_THROUGH`
<a id="insn-00bbde78"></a> `00bbde78` | `40 2b 00 d0` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbde7c"></a> `00bbde7c` | `00 00 17 91` | add x0,x0,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bbde80"></a> `00bbde80` | `ac 77 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde84"></a> `00bbde84` | `c7 81 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde88"></a> `00bbde88` | `20 02 00 b4` | cbz x0,0x00bbdecc | `CONDITIONAL_JUMP`
<a id="insn-00bbde8c"></a> `00bbde8c` | `c5 81 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde90"></a> `00bbde90` | `e0 01 00 b4` | cbz x0,0x00bbdecc | `CONDITIONAL_JUMP`
<a id="insn-00bbde94"></a> `00bbde94` | `c3 81 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde98"></a> `00bbde98` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bbde9c"></a> `00bbde9c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bbdea0"></a> `00bbdea0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bbdea4"></a> `00bbdea4` | `a3 78 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdea8"></a> `00bbdea8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdeac"></a> `00bbdeac` | `ff ff 03 a9` | stp xzr,xzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bbdeb0"></a> `00bbdeb0` | `ff 1b 00 f9` | str xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbdeb4"></a> `00bbdeb4` | `28 04 00 37` | tbnz w8,#0x0,0x00bbdf38 | `CONDITIONAL_JUMP`
<a id="insn-00bbdeb8"></a> `00bbdeb8` | `e0 07 c0 3d` | ldr q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdebc"></a> `00bbdebc` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdec0"></a> `00bbdec0` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbdec4"></a> `00bbdec4` | `e8 23 00 f9` | str x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbdec8"></a> `00bbdec8` | `35 00 00 14` | b 0x00bbdf9c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdecc"></a> `00bbdecc` | `60 b7 ff f0` | adrp x0,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bbded0"></a> `00bbded0` | `00 ec 05 91` | add x0,x0,#0x17b | `FALL_THROUGH`
<a id="insn-00bbded4"></a> `00bbded4` | `8f 78 02 94` | bl 0x00c5c110 | `UNCONDITIONAL_CALL`
<a id="insn-00bbded8"></a> `00bbded8` | `b3 00 00 b4` | cbz x19,0x00bbdeec | `CONDITIONAL_JUMP`
<a id="insn-00bbdedc"></a> `00bbdedc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdee0"></a> `00bbdee0` | `b8 77 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdee4"></a> `00bbdee4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdee8"></a> `00bbdee8` | `be 6c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdeec"></a> `00bbdeec` | `40 2b 00 d0` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbdef0"></a> `00bbdef0` | `00 00 17 91` | add x0,x0,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bbdef4"></a> `00bbdef4` | `93 77 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdef8"></a> `00bbdef8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdefc"></a> `00bbdefc` | `68 00 00 36` | tbz w8,#0x0,0x00bbdf08 | `CONDITIONAL_JUMP`
<a id="insn-00bbdf00"></a> `00bbdf00` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdf04"></a> `00bbdf04` | `b7 6c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdf08"></a> `00bbdf08` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bbdf0c"></a> `00bbdf0c` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bbdf10"></a> `00bbdf10` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbdf14"></a> `00bbdf14` | `01 06 00 54` | b.ne 0x00bbdfd4 | `CONDITIONAL_JUMP`
<a id="insn-00bbdf18"></a> `00bbdf18` | `fd 7b 4a a9` | ldp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bbdf1c"></a> `00bbdf1c` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bbdf20"></a> `00bbdf20` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bbdf24"></a> `00bbdf24` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbdf28"></a> `00bbdf28` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbdf2c"></a> `00bbdf2c` | `fb 2b 40 f9` | ldr x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbdf30"></a> `00bbdf30` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bbdf34"></a> `00bbdf34` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbdf38"></a> `00bbdf38` | `f6 0f 40 f9` | ldr x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbdf3c"></a> `00bbdf3c` | `df 42 00 b1` | cmn x22,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdf40"></a> `00bbdf40` | `c2 04 00 54` | b.cs 0x00bbdfd8 | `CONDITIONAL_JUMP`
<a id="insn-00bbdf44"></a> `00bbdf44` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbdf48"></a> `00bbdf48` | `df 5e 00 f1` | cmp x22,#0x17 | `FALL_THROUGH`
<a id="insn-00bbdf4c"></a> `00bbdf4c` | `e2 00 00 54` | b.cs 0x00bbdf68 | `CONDITIONAL_JUMP`
<a id="insn-00bbdf50"></a> `00bbdf50` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdf54"></a> `00bbdf54` | `c8 7a 1f 53` | lsl w8,w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdf58"></a> `00bbdf58` | `38 01 40 b2` | orr x24,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdf5c"></a> `00bbdf5c` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbdf60"></a> `00bbdf60` | `56 01 00 b5` | cbnz x22,0x00bbdf88 | `CONDITIONAL_JUMP`
<a id="insn-00bbdf64"></a> `00bbdf64` | `0d 00 00 14` | b 0x00bbdf98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdf68"></a> `00bbdf68` | `c8 42 00 91` | add x8,x22,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdf6c"></a> `00bbdf6c` | `19 ed 7c 92` | and x25,x8,#-0x10 | `FALL_THROUGH`
<a id="insn-00bbdf70"></a> `00bbdf70` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bbdf74"></a> `00bbdf74` | `93 6c 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdf78"></a> `00bbdf78` | `28 03 40 b2` | orr x8,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdf7c"></a> `00bbdf7c` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bbdf80"></a> `00bbdf80` | `e8 5b 03 a9` | stp x8,x22,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbdf84"></a> `00bbdf84` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbdf88"></a> `00bbdf88` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bbdf8c"></a> `00bbdf8c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bbdf90"></a> `00bbdf90` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bbdf94"></a> `00bbdf94` | `e7 6c 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdf98"></a> `00bbdf98` | `1f 6b 36 38` | strb wzr,[x24, x22, LSL ] | `FALL_THROUGH`
<a id="insn-00bbdf9c"></a> `00bbdf9c` | `62 77 1e 53` | lsl w2,w27,#0x2 | `FALL_THROUGH`
<a id="insn-00bbdfa0"></a> `00bbdfa0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bbdfa4"></a> `00bbdfa4` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdfa8"></a> `00bbdfa8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbdfac"></a> `00bbdfac` | `e3 03 14 aa` | mov x3,x20 | `FALL_THROUGH`
<a id="insn-00bbdfb0"></a> `00bbdfb0` | `38 78 02 94` | bl 0x00c5c090 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdfb4"></a> `00bbdfb4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbdfb8"></a> `00bbdfb8` | `68 00 00 36` | tbz w8,#0x0,0x00bbdfc4 | `CONDITIONAL_JUMP`
<a id="insn-00bbdfbc"></a> `00bbdfbc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbdfc0"></a> `00bbdfc0` | `88 6c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdfc4"></a> `00bbdfc4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bbdfc8"></a> `00bbdfc8` | `7e 77 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdfcc"></a> `00bbdfcc` | `93 f8 ff b5` | cbnz x19,0x00bbdedc | `CONDITIONAL_JUMP`
<a id="insn-00bbdfd0"></a> `00bbdfd0` | `c7 ff ff 17` | b 0x00bbdeec | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdfd4"></a> `00bbdfd4` | `8f 6c 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`
<a id="insn-00bbdfd8"></a> `00bbdfd8` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbdfdc"></a> `00bbdfdc` | `f9 78 02 94` | bl 0x00c5c3c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdfe0"></a> `00bbdfe0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbdfe4"></a> `00bbdfe4` | `06 00 00 14` | b 0x00bbdffc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbdffc"></a> `00bbdffc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bbe000"></a> `00bbe000` | `70 77 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe004"></a> `00bbe004` | `09 00 00 14` | b 0x00bbe028 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbe028"></a> `00bbe028` | `40 2b 00 b0` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbe02c"></a> `00bbe02c` | `00 00 17 91` | add x0,x0,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bbe030"></a> `00bbe030` | `44 77 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe034"></a> `00bbe034` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe038"></a> `00bbe038` | `68 00 00 36` | tbz w8,#0x0,0x00bbe044 | `CONDITIONAL_JUMP`
<a id="insn-00bbe03c"></a> `00bbe03c` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbe040"></a> `00bbe040` | `68 6c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe044"></a> `00bbe044` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe048"></a> `00bbe048` | `8d 5c 02 94` | bl 0x00c5527c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbddc8`](#insn-00bbddc8) 範囲 `[['00bbddc8', '00bbde1b']]`
  - `CONDITIONAL_JUMP` [`00bbde18`](#insn-00bbde18) → [`00bbde70`](#insn-00bbde70)
  - `FALL_THROUGH` [`00bbde18`](#insn-00bbde18) → [`00bbde1c`](#insn-00bbde1c)
- ブロック [`00bbde1c`](#insn-00bbde1c) 範囲 `[['00bbde1c', '00bbde1f']]`
  - `CONDITIONAL_JUMP` [`00bbde1c`](#insn-00bbde1c) → [`00bbde70`](#insn-00bbde70)
  - `FALL_THROUGH` [`00bbde1c`](#insn-00bbde1c) → [`00bbde20`](#insn-00bbde20)
- ブロック [`00bbde20`](#insn-00bbde20) 範囲 `[['00bbde20', '00bbde37']]`
  - `CONDITIONAL_JUMP` [`00bbde34`](#insn-00bbde34) → [`00bbde40`](#insn-00bbde40)
  - `FALL_THROUGH` [`00bbde34`](#insn-00bbde34) → [`00bbde38`](#insn-00bbde38)
- ブロック [`00bbde38`](#insn-00bbde38) 範囲 `[['00bbde38', '00bbde3f']]`
  - `UNCONDITIONAL_JUMP` [`00bbde3c`](#insn-00bbde3c) → [`00bbde60`](#insn-00bbde60)
- ブロック [`00bbde40`](#insn-00bbde40) 範囲 `[['00bbde40', '00bbde53']]`
  - `CONDITIONAL_JUMP` [`00bbde50`](#insn-00bbde50) → [`00bbde60`](#insn-00bbde60)
  - `FALL_THROUGH` [`00bbde50`](#insn-00bbde50) → [`00bbde54`](#insn-00bbde54)
- ブロック [`00bbde54`](#insn-00bbde54) 範囲 `[['00bbde54', '00bbde5f']]`
  - `FALL_THROUGH` [`00bbde5c`](#insn-00bbde5c) → [`00bbde60`](#insn-00bbde60)
- ブロック [`00bbde60`](#insn-00bbde60) 範囲 `[['00bbde60', '00bbde6f']]`
  - `FALL_THROUGH` [`00bbde6c`](#insn-00bbde6c) → [`00bbde70`](#insn-00bbde70)
- ブロック [`00bbde70`](#insn-00bbde70) 範囲 `[['00bbde70', '00bbde8b']]`
  - `CONDITIONAL_JUMP` [`00bbde88`](#insn-00bbde88) → [`00bbdecc`](#insn-00bbdecc)
  - `FALL_THROUGH` [`00bbde88`](#insn-00bbde88) → [`00bbde8c`](#insn-00bbde8c)
- ブロック [`00bbde8c`](#insn-00bbde8c) 範囲 `[['00bbde8c', '00bbde93']]`
  - `CONDITIONAL_JUMP` [`00bbde90`](#insn-00bbde90) → [`00bbdecc`](#insn-00bbdecc)
  - `FALL_THROUGH` [`00bbde90`](#insn-00bbde90) → [`00bbde94`](#insn-00bbde94)
- ブロック [`00bbde94`](#insn-00bbde94) 範囲 `[['00bbde94', '00bbdeb7']]`
  - `CONDITIONAL_JUMP` [`00bbdeb4`](#insn-00bbdeb4) → [`00bbdf38`](#insn-00bbdf38)
  - `FALL_THROUGH` [`00bbdeb4`](#insn-00bbdeb4) → [`00bbdeb8`](#insn-00bbdeb8)
- ブロック [`00bbdeb8`](#insn-00bbdeb8) 範囲 `[['00bbdeb8', '00bbdecb']]`
  - `UNCONDITIONAL_JUMP` [`00bbdec8`](#insn-00bbdec8) → [`00bbdf9c`](#insn-00bbdf9c)
- ブロック [`00bbdecc`](#insn-00bbdecc) 範囲 `[['00bbdecc', '00bbdedb']]`
  - `CONDITIONAL_JUMP` [`00bbded8`](#insn-00bbded8) → [`00bbdeec`](#insn-00bbdeec)
  - `FALL_THROUGH` [`00bbded8`](#insn-00bbded8) → [`00bbdedc`](#insn-00bbdedc)
- ブロック [`00bbdedc`](#insn-00bbdedc) 範囲 `[['00bbdedc', '00bbdeeb']]`
  - `FALL_THROUGH` [`00bbdee8`](#insn-00bbdee8) → [`00bbdeec`](#insn-00bbdeec)
- ブロック [`00bbdeec`](#insn-00bbdeec) 範囲 `[['00bbdeec', '00bbdeff']]`
  - `CONDITIONAL_JUMP` [`00bbdefc`](#insn-00bbdefc) → [`00bbdf08`](#insn-00bbdf08)
  - `FALL_THROUGH` [`00bbdefc`](#insn-00bbdefc) → [`00bbdf00`](#insn-00bbdf00)
- ブロック [`00bbdf00`](#insn-00bbdf00) 範囲 `[['00bbdf00', '00bbdf07']]`
  - `FALL_THROUGH` [`00bbdf04`](#insn-00bbdf04) → [`00bbdf08`](#insn-00bbdf08)
- ブロック [`00bbdf08`](#insn-00bbdf08) 範囲 `[['00bbdf08', '00bbdf17']]`
  - `CONDITIONAL_JUMP` [`00bbdf14`](#insn-00bbdf14) → [`00bbdfd4`](#insn-00bbdfd4)
  - `FALL_THROUGH` [`00bbdf14`](#insn-00bbdf14) → [`00bbdf18`](#insn-00bbdf18)
- ブロック [`00bbdf18`](#insn-00bbdf18) 範囲 `[['00bbdf18', '00bbdf1f']]`
  - `FALL_THROUGH` [`00bbdf1c`](#insn-00bbdf1c) → [`00bbdf20`](#insn-00bbdf20)
- ブロック [`00bbdf20`](#insn-00bbdf20) 範囲 `[['00bbdf20', '00bbdf37']]`
- ブロック [`00bbdf38`](#insn-00bbdf38) 範囲 `[['00bbdf38', '00bbdf43']]`
  - `CONDITIONAL_JUMP` [`00bbdf40`](#insn-00bbdf40) → [`00bbdfd8`](#insn-00bbdfd8)
  - `FALL_THROUGH` [`00bbdf40`](#insn-00bbdf40) → [`00bbdf44`](#insn-00bbdf44)
- ブロック [`00bbdf44`](#insn-00bbdf44) 範囲 `[['00bbdf44', '00bbdf4f']]`
  - `CONDITIONAL_JUMP` [`00bbdf4c`](#insn-00bbdf4c) → [`00bbdf68`](#insn-00bbdf68)
  - `FALL_THROUGH` [`00bbdf4c`](#insn-00bbdf4c) → [`00bbdf50`](#insn-00bbdf50)
- ブロック [`00bbdf50`](#insn-00bbdf50) 範囲 `[['00bbdf50', '00bbdf63']]`
  - `CONDITIONAL_JUMP` [`00bbdf60`](#insn-00bbdf60) → [`00bbdf88`](#insn-00bbdf88)
  - `FALL_THROUGH` [`00bbdf60`](#insn-00bbdf60) → [`00bbdf64`](#insn-00bbdf64)
- ブロック [`00bbdf64`](#insn-00bbdf64) 範囲 `[['00bbdf64', '00bbdf67']]`
  - `UNCONDITIONAL_JUMP` [`00bbdf64`](#insn-00bbdf64) → [`00bbdf98`](#insn-00bbdf98)
- ブロック [`00bbdf68`](#insn-00bbdf68) 範囲 `[['00bbdf68', '00bbdf87']]`
  - `FALL_THROUGH` [`00bbdf84`](#insn-00bbdf84) → [`00bbdf88`](#insn-00bbdf88)
- ブロック [`00bbdf88`](#insn-00bbdf88) 範囲 `[['00bbdf88', '00bbdf97']]`
  - `FALL_THROUGH` [`00bbdf94`](#insn-00bbdf94) → [`00bbdf98`](#insn-00bbdf98)
- ブロック [`00bbdf98`](#insn-00bbdf98) 範囲 `[['00bbdf98', '00bbdf9b']]`
  - `FALL_THROUGH` [`00bbdf98`](#insn-00bbdf98) → [`00bbdf9c`](#insn-00bbdf9c)
- ブロック [`00bbdf9c`](#insn-00bbdf9c) 範囲 `[['00bbdf9c', '00bbdfbb']]`
  - `CONDITIONAL_JUMP` [`00bbdfb8`](#insn-00bbdfb8) → [`00bbdfc4`](#insn-00bbdfc4)
  - `FALL_THROUGH` [`00bbdfb8`](#insn-00bbdfb8) → [`00bbdfbc`](#insn-00bbdfbc)
- ブロック [`00bbdfbc`](#insn-00bbdfbc) 範囲 `[['00bbdfbc', '00bbdfc3']]`
  - `FALL_THROUGH` [`00bbdfc0`](#insn-00bbdfc0) → [`00bbdfc4`](#insn-00bbdfc4)
- ブロック [`00bbdfc4`](#insn-00bbdfc4) 範囲 `[['00bbdfc4', '00bbdfcf']]`
  - `CONDITIONAL_JUMP` [`00bbdfcc`](#insn-00bbdfcc) → [`00bbdedc`](#insn-00bbdedc)
  - `FALL_THROUGH` [`00bbdfcc`](#insn-00bbdfcc) → [`00bbdfd0`](#insn-00bbdfd0)
- ブロック [`00bbdfd0`](#insn-00bbdfd0) 範囲 `[['00bbdfd0', '00bbdfd3']]`
  - `UNCONDITIONAL_JUMP` [`00bbdfd0`](#insn-00bbdfd0) → [`00bbdeec`](#insn-00bbdeec)
- ブロック [`00bbdfd4`](#insn-00bbdfd4) 範囲 `[['00bbdfd4', '00bbdfd7']]`
- ブロック [`00bbdfd8`](#insn-00bbdfd8) 範囲 `[['00bbdfd8', '00bbdfe7']]`
  - `UNCONDITIONAL_JUMP` [`00bbdfe4`](#insn-00bbdfe4) → [`00bbdffc`](#insn-00bbdffc)
- ブロック [`00bbdffc`](#insn-00bbdffc) 範囲 `[['00bbdffc', '00bbe007']]`
  - `UNCONDITIONAL_JUMP` [`00bbe004`](#insn-00bbe004) → [`00bbe028`](#insn-00bbe028)
- ブロック [`00bbe028`](#insn-00bbe028) 範囲 `[['00bbe028', '00bbe03b']]`
  - `CONDITIONAL_JUMP` [`00bbe038`](#insn-00bbe038) → [`00bbe044`](#insn-00bbe044)
  - `FALL_THROUGH` [`00bbe038`](#insn-00bbe038) → [`00bbe03c`](#insn-00bbe03c)
- ブロック [`00bbe03c`](#insn-00bbe03c) 範囲 `[['00bbe03c', '00bbe043']]`
  - `FALL_THROUGH` [`00bbe040`](#insn-00bbe040) → [`00bbe044`](#insn-00bbe044)
- ブロック [`00bbe044`](#insn-00bbe044) 範囲 `[['00bbe044', '00bbe04b']]`

## 命令位置別の参照

- [`00bbddcc`](#insn-00bbddcc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddd0`](#insn-00bbddd0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddd4`](#insn-00bbddd4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddd8`](#insn-00bbddd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdddc`](#insn-00bbdddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdde0`](#insn-00bbdde0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddfc`](#insn-00bbddfc) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bbde10`](#insn-00bbde10) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde14`](#insn-00bbde14) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbde18`](#insn-00bbde18) → [`00bbde70`](#insn-00bbde70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde1c`](#insn-00bbde1c) → [`00bbde70`](#insn-00bbde70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde2c`](#insn-00bbde2c) → [`00c5c6c0`](../00c5c/00c5c6c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c6c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbde30`](#insn-00bbde30) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde34`](#insn-00bbde34) → [`00bbde40`](#insn-00bbde40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde38`](#insn-00bbde38) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde3c`](#insn-00bbde3c) → [`00bbde60`](#insn-00bbde60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde40`](#insn-00bbde40) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde48`](#insn-00bbde48) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde4c`](#insn-00bbde4c) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde50`](#insn-00bbde50) → [`00bbde60`](#insn-00bbde60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde54`](#insn-00bbde54) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde58`](#insn-00bbde58) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbde5c`](#insn-00bbde5c) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde60`](#insn-00bbde60) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde64`](#insn-00bbde64) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde68`](#insn-00bbde68) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde6c`](#insn-00bbde6c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde7c`](#insn-00bbde7c) → `011275c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde80`](#insn-00bbde80) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbde84`](#insn-00bbde84) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbde88`](#insn-00bbde88) → [`00bbdecc`](#insn-00bbdecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde8c`](#insn-00bbde8c) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbde90`](#insn-00bbde90) → [`00bbdecc`](#insn-00bbdecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde94`](#insn-00bbde94) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdea4`](#insn-00bbdea4) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbdea8`](#insn-00bbdea8) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdeac`](#insn-00bbdeac) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdeb0`](#insn-00bbdeb0) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdeb4`](#insn-00bbdeb4) → [`00bbdf38`](#insn-00bbdf38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdeb8`](#insn-00bbdeb8) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdebc`](#insn-00bbdebc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdec0`](#insn-00bbdec0) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdec4`](#insn-00bbdec4) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdec8`](#insn-00bbdec8) → [`00bbdf9c`](#insn-00bbdf9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbded0`](#insn-00bbded0) → `002ac17b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbded4`](#insn-00bbded4) → [`00c5c110`](../00c5c/00c5c110.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c110` · 推定シンボル `None` · 推定型 `None`
- [`00bbded8`](#insn-00bbded8) → [`00bbdeec`](#insn-00bbdeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdee0`](#insn-00bbdee0) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdee8`](#insn-00bbdee8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdef0`](#insn-00bbdef0) → `011275c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdef4`](#insn-00bbdef4) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbdef8`](#insn-00bbdef8) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdefc`](#insn-00bbdefc) → [`00bbdf08`](#insn-00bbdf08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf00`](#insn-00bbdf00) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf04`](#insn-00bbdf04) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf0c`](#insn-00bbdf0c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf14`](#insn-00bbdf14) → [`00bbdfd4`](#insn-00bbdfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf18`](#insn-00bbdf18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf1c`](#insn-00bbdf1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf20`](#insn-00bbdf20) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf24`](#insn-00bbdf24) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf28`](#insn-00bbdf28) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf2c`](#insn-00bbdf2c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf38`](#insn-00bbdf38) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf40`](#insn-00bbdf40) → [`00bbdfd8`](#insn-00bbdfd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf44`](#insn-00bbdf44) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf4c`](#insn-00bbdf4c) → [`00bbdf68`](#insn-00bbdf68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf5c`](#insn-00bbdf5c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf60`](#insn-00bbdf60) → [`00bbdf88`](#insn-00bbdf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf64`](#insn-00bbdf64) → [`00bbdf98`](#insn-00bbdf98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf74`](#insn-00bbdf74) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf80`](#insn-00bbdf80) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf84`](#insn-00bbdf84) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdf94`](#insn-00bbdf94) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfb0`](#insn-00bbdfb0) → [`00c5c090`](../00c5c/00c5c090.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c090` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfb4`](#insn-00bbdfb4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfb8`](#insn-00bbdfb8) → [`00bbdfc4`](#insn-00bbdfc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfbc`](#insn-00bbdfbc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfc0`](#insn-00bbdfc0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfc8`](#insn-00bbdfc8) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfcc`](#insn-00bbdfcc) → [`00bbdedc`](#insn-00bbdedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfd0`](#insn-00bbdfd0) → [`00bbdeec`](#insn-00bbdeec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfd4`](#insn-00bbdfd4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfdc`](#insn-00bbdfdc) → [`00c5c3c0`](../00c5c/00c5c3c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfe4`](#insn-00bbdfe4) → [`00bbdffc`](#insn-00bbdffc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe000`](#insn-00bbe000) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbe004`](#insn-00bbe004) → [`00bbe028`](#insn-00bbe028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe02c`](#insn-00bbe02c) → `011275c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe030`](#insn-00bbe030) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbe034`](#insn-00bbe034) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe038`](#insn-00bbe038) → [`00bbe044`](#insn-00bbe044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe03c`](#insn-00bbe03c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe040`](#insn-00bbe040) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbe048`](#insn-00bbe048) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbddcc`](#insn-00bbddcc)

~~~json
{
  "source": "00bbddcc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddd0`](#insn-00bbddd0)

~~~json
{
  "source": "00bbddd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddd4`](#insn-00bbddd4)

~~~json
{
  "source": "00bbddd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddd8`](#insn-00bbddd8)

~~~json
{
  "source": "00bbddd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdddc`](#insn-00bbdddc)

~~~json
{
  "source": "00bbdddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdde0`](#insn-00bbdde0)

~~~json
{
  "source": "00bbdde0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddfc`](#insn-00bbddfc)

~~~json
{
  "source": "00bbddfc",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbde10`](#insn-00bbde10)

~~~json
{
  "source": "00bbde10",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde14`](#insn-00bbde14)

~~~json
{
  "source": "00bbde14",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde18`](#insn-00bbde18)

~~~json
{
  "source": "00bbde18",
  "target": "00bbde70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde1c`](#insn-00bbde1c)

~~~json
{
  "source": "00bbde1c",
  "target": "00bbde70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde2c`](#insn-00bbde2c)

~~~json
{
  "source": "00bbde2c",
  "target": "00c5c6c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde30`](#insn-00bbde30)

~~~json
{
  "source": "00bbde30",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde34`](#insn-00bbde34)

~~~json
{
  "source": "00bbde34",
  "target": "00bbde40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde38`](#insn-00bbde38)

~~~json
{
  "source": "00bbde38",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde3c`](#insn-00bbde3c)

~~~json
{
  "source": "00bbde3c",
  "target": "00bbde60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde40`](#insn-00bbde40)

~~~json
{
  "source": "00bbde40",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde48`](#insn-00bbde48)

~~~json
{
  "source": "00bbde48",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde4c`](#insn-00bbde4c)

~~~json
{
  "source": "00bbde4c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde50`](#insn-00bbde50)

~~~json
{
  "source": "00bbde50",
  "target": "00bbde60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde54`](#insn-00bbde54)

~~~json
{
  "source": "00bbde54",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde58`](#insn-00bbde58)

~~~json
{
  "source": "00bbde58",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde5c`](#insn-00bbde5c)

~~~json
{
  "source": "00bbde5c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde60`](#insn-00bbde60)

~~~json
{
  "source": "00bbde60",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde64`](#insn-00bbde64)

~~~json
{
  "source": "00bbde64",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde68`](#insn-00bbde68)

~~~json
{
  "source": "00bbde68",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde6c`](#insn-00bbde6c)

~~~json
{
  "source": "00bbde6c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde7c`](#insn-00bbde7c)

~~~json
{
  "source": "00bbde7c",
  "target": "011275c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde80`](#insn-00bbde80)

~~~json
{
  "source": "00bbde80",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde84`](#insn-00bbde84)

~~~json
{
  "source": "00bbde84",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde88`](#insn-00bbde88)

~~~json
{
  "source": "00bbde88",
  "target": "00bbdecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde8c`](#insn-00bbde8c)

~~~json
{
  "source": "00bbde8c",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde90`](#insn-00bbde90)

~~~json
{
  "source": "00bbde90",
  "target": "00bbdecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde94`](#insn-00bbde94)

~~~json
{
  "source": "00bbde94",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdea4`](#insn-00bbdea4)

~~~json
{
  "source": "00bbdea4",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdea8`](#insn-00bbdea8)

~~~json
{
  "source": "00bbdea8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdeac`](#insn-00bbdeac)

~~~json
{
  "source": "00bbdeac",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdeb0`](#insn-00bbdeb0)

~~~json
{
  "source": "00bbdeb0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdeb4`](#insn-00bbdeb4)

~~~json
{
  "source": "00bbdeb4",
  "target": "00bbdf38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdeb8`](#insn-00bbdeb8)

~~~json
{
  "source": "00bbdeb8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdebc`](#insn-00bbdebc)

~~~json
{
  "source": "00bbdebc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdec0`](#insn-00bbdec0)

~~~json
{
  "source": "00bbdec0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdec4`](#insn-00bbdec4)

~~~json
{
  "source": "00bbdec4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdec8`](#insn-00bbdec8)

~~~json
{
  "source": "00bbdec8",
  "target": "00bbdf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbded0`](#insn-00bbded0)

~~~json
{
  "source": "00bbded0",
  "target": "002ac17b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac17b",
  "offset": 0,
  "size": 60,
  "datatype": "string",
  "bytes": "4661696c656420746f20636f6d706c6574652046757475726520617320697420",
  "capture_start": "002ac17b",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbded4`](#insn-00bbded4)

~~~json
{
  "source": "00bbded4",
  "target": "00c5c110",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbded8`](#insn-00bbded8)

~~~json
{
  "source": "00bbded8",
  "target": "00bbdeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdee0`](#insn-00bbdee0)

~~~json
{
  "source": "00bbdee0",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdee8`](#insn-00bbdee8)

~~~json
{
  "source": "00bbdee8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdef0`](#insn-00bbdef0)

~~~json
{
  "source": "00bbdef0",
  "target": "011275c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdef4`](#insn-00bbdef4)

~~~json
{
  "source": "00bbdef4",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdef8`](#insn-00bbdef8)

~~~json
{
  "source": "00bbdef8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdefc`](#insn-00bbdefc)

~~~json
{
  "source": "00bbdefc",
  "target": "00bbdf08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf00`](#insn-00bbdf00)

~~~json
{
  "source": "00bbdf00",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf04`](#insn-00bbdf04)

~~~json
{
  "source": "00bbdf04",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdf0c`](#insn-00bbdf0c)

~~~json
{
  "source": "00bbdf0c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf14`](#insn-00bbdf14)

~~~json
{
  "source": "00bbdf14",
  "target": "00bbdfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf18`](#insn-00bbdf18)

~~~json
{
  "source": "00bbdf18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf1c`](#insn-00bbdf1c)

~~~json
{
  "source": "00bbdf1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf20`](#insn-00bbdf20)

~~~json
{
  "source": "00bbdf20",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf24`](#insn-00bbdf24)

~~~json
{
  "source": "00bbdf24",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf28`](#insn-00bbdf28)

~~~json
{
  "source": "00bbdf28",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf2c`](#insn-00bbdf2c)

~~~json
{
  "source": "00bbdf2c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf38`](#insn-00bbdf38)

~~~json
{
  "source": "00bbdf38",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf40`](#insn-00bbdf40)

~~~json
{
  "source": "00bbdf40",
  "target": "00bbdfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf44`](#insn-00bbdf44)

~~~json
{
  "source": "00bbdf44",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf4c`](#insn-00bbdf4c)

~~~json
{
  "source": "00bbdf4c",
  "target": "00bbdf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf5c`](#insn-00bbdf5c)

~~~json
{
  "source": "00bbdf5c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf60`](#insn-00bbdf60)

~~~json
{
  "source": "00bbdf60",
  "target": "00bbdf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf64`](#insn-00bbdf64)

~~~json
{
  "source": "00bbdf64",
  "target": "00bbdf98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf74`](#insn-00bbdf74)

~~~json
{
  "source": "00bbdf74",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdf80`](#insn-00bbdf80)

~~~json
{
  "source": "00bbdf80",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf84`](#insn-00bbdf84)

~~~json
{
  "source": "00bbdf84",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdf94`](#insn-00bbdf94)

~~~json
{
  "source": "00bbdf94",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfb0`](#insn-00bbdfb0)

~~~json
{
  "source": "00bbdfb0",
  "target": "00c5c090",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfb4`](#insn-00bbdfb4)

~~~json
{
  "source": "00bbdfb4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfb8`](#insn-00bbdfb8)

~~~json
{
  "source": "00bbdfb8",
  "target": "00bbdfc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfbc`](#insn-00bbdfbc)

~~~json
{
  "source": "00bbdfbc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfc0`](#insn-00bbdfc0)

~~~json
{
  "source": "00bbdfc0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfc8`](#insn-00bbdfc8)

~~~json
{
  "source": "00bbdfc8",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfcc`](#insn-00bbdfcc)

~~~json
{
  "source": "00bbdfcc",
  "target": "00bbdedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfd0`](#insn-00bbdfd0)

~~~json
{
  "source": "00bbdfd0",
  "target": "00bbdeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfd4`](#insn-00bbdfd4)

~~~json
{
  "source": "00bbdfd4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfdc`](#insn-00bbdfdc)

~~~json
{
  "source": "00bbdfdc",
  "target": "00c5c3c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdfe4`](#insn-00bbdfe4)

~~~json
{
  "source": "00bbdfe4",
  "target": "00bbdffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe000`](#insn-00bbe000)

~~~json
{
  "source": "00bbe000",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe004`](#insn-00bbe004)

~~~json
{
  "source": "00bbe004",
  "target": "00bbe028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe02c`](#insn-00bbe02c)

~~~json
{
  "source": "00bbe02c",
  "target": "011275c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe030`](#insn-00bbe030)

~~~json
{
  "source": "00bbe030",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe034`](#insn-00bbe034)

~~~json
{
  "source": "00bbe034",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe038`](#insn-00bbe038)

~~~json
{
  "source": "00bbe038",
  "target": "00bbe044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe03c`](#insn-00bbe03c)

~~~json
{
  "source": "00bbe03c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe040`](#insn-00bbe040)

~~~json
{
  "source": "00bbe040",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe048`](#insn-00bbe048)

~~~json
{
  "source": "00bbe048",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
