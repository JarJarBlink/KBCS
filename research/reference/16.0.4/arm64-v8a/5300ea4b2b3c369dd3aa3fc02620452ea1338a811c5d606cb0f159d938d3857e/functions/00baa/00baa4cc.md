# 00baa4cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00baa248`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa248.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-e5504eef337af42658dace858420f9a1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baa4cc",
  "name": "_ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIS6_NS_15iterator_traitsISC_E9referenceEEE5valueEvE4typeESC_SC_",
  "size": 548,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b09d379c4fda6030c58d0caeff2ac50b04bc94e3af1dc1ad70e9ed5dc1e3f753",
  "source_text_sha256": "b09d379c4fda6030c58d0caeff2ac50b04bc94e3af1dc1ad70e9ed5dc1e3f753",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baa4cc",
        "00baa6ef"
      ]
    ],
    "bytes_sha256": "5846de8b6b4aa351583497f6a18313f8e5a78c80eb070b524ab54960d9c29ec9",
    "instruction_count": 137,
    "instruction_bytes": 548,
    "body_bytes": 548,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e360](../00c5e/00c5e360.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c5c3e0](../00c5c/00c5c3e0.md)
- [00c5c470](../00c5c/00c5c470.md)
- [00c5c8e0](../00c5c/00c5c8e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5775 bytes

~~~c

void _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIS6_NS_15iterator_traitsISC_E9referenceEEE5valueEvE4typeESC_SC_
               (undefined8 *param_1,byte *param_2,byte *param_3)

{
  byte *pbVar1;
  byte bVar2;
  byte *pbVar3;
  long lVar4;
  byte *pbVar5;
  ulong uVar6;
  ulong uVar7;
  long lVar8;
  byte *pbVar9;
  ulong uVar10;
  
                    /* try { // try from 00baa4d8 to 00caa4e3 has its CatchHandler @ 00baa6bc */
  lVar4 = param_1[2];
  pbVar9 = (byte *)*param_1;
                    /* try { // try from 00baa4fc to 00caa507 has its CatchHandler @ 00baa6b8 */
  uVar10 = ((long)param_3 - (long)param_2 >> 3) * -0x5555555555555555;
  lVar8 = lVar4 - (long)pbVar9 >> 3;
  if (uVar10 < (ulong)(lVar8 * -0x5555555555555555) || uVar10 + lVar8 * 0x5555555555555555 == 0) {
    lVar4 = param_1[1] - (long)pbVar9 >> 3;
    pbVar5 = param_2 + (param_1[1] - (long)pbVar9);
    pbVar3 = pbVar5;
    if (uVar10 < (ulong)(lVar4 * -0x5555555555555555) || uVar10 + lVar4 * 0x5555555555555555 == 0) {
      pbVar3 = param_3;
    }
                    /* try { // try from 00baa57c to 00caa587 has its CatchHandler @ 00baa688 */
    for (; pbVar3 != param_2; param_2 = param_2 + 0x18) {
      if (param_2 != pbVar9) {
                    /* try { // try from 00baa5d0 to 00caa5db has its CatchHandler @ 00baa680 */
        uVar7 = *(ulong *)(param_2 + 8);
        pbVar1 = *(byte **)(param_2 + 0x10);
        if ((*param_2 & 1) == 0) {
          pbVar1 = param_2 + 1;
          uVar7 = (ulong)(*param_2 >> 1);
        }
        _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
                  (pbVar9,pbVar1,uVar7);
                    /* try { // try from 00baa5f0 to 00caa5fb has its CatchHandler @ 00baa67c */
      }
      pbVar9 = pbVar9 + 0x18;
    }
    if ((ulong)(lVar4 * -0x5555555555555555) <= uVar10 && uVar10 + lVar4 * 0x5555555555555555 != 0)
    {
      lVar4 = param_1[1];
      while (pbVar3 != param_3) {
        _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_(lVar4,pbVar5);
        lVar4 = lVar4 + 0x18;
                    /* try { // try from 00baa5a0 to 00caa5ab has its CatchHandler @ 00baa684 */
        pbVar5 = pbVar5 + 0x18;
        pbVar3 = pbVar5;
      }
      param_1[1] = lVar4;
      return;
    }
    pbVar5 = (byte *)param_1[1];
                    /* try { // try from 00baa5fc to 00caa61b has its CatchHandler @ 00baa6cc */
    if (pbVar5 != pbVar9) {
      bVar2 = pbVar5[-0x18];
      pbVar3 = pbVar5 + -0x18;
      while( true ) {
        if ((bVar2 & 1) != 0) {
          _ZdlPv(*(void **)(pbVar5 + -8));
        }
        if (pbVar9 == pbVar3) break;
        bVar2 = pbVar3[-0x18];
                    /* try { // try from 00baa61c to 00caa653 has its CatchHandler @ 00baa710 */
        pbVar5 = pbVar3;
        pbVar3 = pbVar3 + -0x18;
      }
    }
  }
  else {
    if (pbVar9 != (byte *)0x0) {
      pbVar5 = (byte *)param_1[1];
      pbVar3 = pbVar9;
                    /* try { // try from 00baa52c to 00caa537 has its CatchHandler @ 00baa690 */
      if (pbVar5 != pbVar9) {
        bVar2 = pbVar5[-0x18];
        pbVar3 = pbVar5 + -0x18;
        while( true ) {
          if ((bVar2 & 1) != 0) {
            _ZdlPv(*(void **)(pbVar5 + -8));
          }
          if (pbVar9 == pbVar3) break;
          bVar2 = pbVar3[-0x18];
                    /* try { // try from 00baa54c to 00caa557 has its CatchHandler @ 00baa68c */
          pbVar5 = pbVar3;
          pbVar3 = pbVar3 + -0x18;
        }
        pbVar3 = (byte *)*param_1;
      }
      param_1[1] = pbVar9;
      _ZdlPv(pbVar3);
      lVar4 = 0;
      *param_1 = 0;
      param_1[1] = 0;
      param_1[2] = 0;
    }
                    /* try { // try from 00baa654 to 00caa713 has its CatchHandler @ 00baa490 */
    if (0xaaaaaaaaaaaaaaa < uVar10) {
                    /* WARNING: Subroutine does not return */
      abort();
    }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa5f0 with catch @ 00baa67c
                        */
    uVar7 = 0xaaaaaaaaaaaaaaa;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa5d0 with catch @ 00baa680
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa5a0 with catch @ 00baa684
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa57c with catch @ 00baa688
                        */
    if (((ulong)((lVar4 >> 3) * -0x5555555555555555) < 0x555555555555555) &&
       (uVar6 = (lVar4 >> 3) * 0x5555555555555556, uVar7 = uVar10, uVar10 <= uVar6)) {
      uVar7 = uVar6;
    }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa54c with catch @ 00baa68c
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa52c with catch @ 00baa690
                        */
    pbVar9 = (byte *)_Znwm(uVar7 * 0x18);
    *param_1 = pbVar9;
    param_1[1] = pbVar9;
    param_1[2] = pbVar9 + uVar7 * 0x18;
    for (; param_2 != param_3; param_2 = param_2 + 0x18) {
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa4fc with catch @ 00baa6b8
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa4d8 with catch @ 00baa6bc
                        */
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_(pbVar9,param_2);
      pbVar9 = pbVar9 + 0x18;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa5fc with catch @ 00baa6cc
                        */
    }
  }
  param_1[1] = pbVar9;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baa4cc"></a> `00baa4cc` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00baa4d0"></a> `00baa4d0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baa4d4"></a> `00baa4d4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baa4d8"></a> `00baa4d8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baa4dc"></a> `00baa4dc` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baa4e0"></a> `00baa4e0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00baa4e4"></a> `00baa4e4` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00baa4e8"></a> `00baa4e8` | `16 00 40 f9` | ldr x22,[x0] | `FALL_THROUGH`
<a id="insn-00baa4ec"></a> `00baa4ec` | `49 00 01 cb` | sub x9,x2,x1 | `FALL_THROUGH`
<a id="insn-00baa4f0"></a> `00baa4f0` | `2a fd 43 93` | asr x10,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00baa4f4"></a> `00baa4f4` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00baa4f8"></a> `00baa4f8` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00baa4fc"></a> `00baa4fc` | `58 7d 09 9b` | mul x24,x10,x9 | `FALL_THROUGH`
<a id="insn-00baa500"></a> `00baa500` | `0a 01 16 cb` | sub x10,x8,x22 | `FALL_THROUGH`
<a id="insn-00baa504"></a> `00baa504` | `4a fd 43 93` | asr x10,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00baa508"></a> `00baa508` | `4a 7d 09 9b` | mul x10,x10,x9 | `FALL_THROUGH`
<a id="insn-00baa50c"></a> `00baa50c` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00baa510"></a> `00baa510` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00baa514"></a> `00baa514` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baa518"></a> `00baa518` | `1f 03 0a eb` | cmp x24,x10 | `FALL_THROUGH`
<a id="insn-00baa51c"></a> `00baa51c` | `09 02 00 54` | b.ls 0x00baa55c | `CONDITIONAL_JUMP`
<a id="insn-00baa520"></a> `00baa520` | `76 09 00 b4` | cbz x22,0x00baa64c | `CONDITIONAL_JUMP`
<a id="insn-00baa524"></a> `00baa524` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa528"></a> `00baa528` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00baa52c"></a> `00baa52c` | `40 08 00 54` | b.eq 0x00baa634 | `CONDITIONAL_JUMP`
<a id="insn-00baa530"></a> `00baa530` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00baa534"></a> `00baa534` | `e9 8e 5e 38` | ldrb w9,[x23, #-0x18]! | `FALL_THROUGH`
<a id="insn-00baa538"></a> `00baa538` | `c9 00 00 37` | tbnz w9,#0x0,0x00baa550 | `CONDITIONAL_JUMP`
<a id="insn-00baa53c"></a> `00baa53c` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00baa540"></a> `00baa540` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00baa544"></a> `00baa544` | `40 07 00 54` | b.eq 0x00baa62c | `CONDITIONAL_JUMP`
<a id="insn-00baa548"></a> `00baa548` | `e9 8e 5e 38` | ldrb w9,[x23, #-0x18]! | `FALL_THROUGH`
<a id="insn-00baa54c"></a> `00baa54c` | `89 ff 07 36` | tbz w9,#0x0,0x00baa53c | `CONDITIONAL_JUMP`
<a id="insn-00baa550"></a> `00baa550` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00baa554"></a> `00baa554` | `23 bb 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa558"></a> `00baa558` | `f9 ff ff 17` | b 0x00baa53c | `UNCONDITIONAL_JUMP`
<a id="insn-00baa55c"></a> `00baa55c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa560"></a> `00baa560` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00baa564"></a> `00baa564` | `0a fd 43 93` | asr x10,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00baa568"></a> `00baa568` | `5a 7d 09 9b` | mul x26,x10,x9 | `FALL_THROUGH`
<a id="insn-00baa56c"></a> `00baa56c` | `b7 02 08 8b` | add x23,x21,x8 | `FALL_THROUGH`
<a id="insn-00baa570"></a> `00baa570` | `1f 03 1a eb` | cmp x24,x26 | `FALL_THROUGH`
<a id="insn-00baa574"></a> `00baa574` | `f9 82 94 9a` | csel x25,x23,x20,hi | `FALL_THROUGH`
<a id="insn-00baa578"></a> `00baa578` | `3f 03 15 eb` | cmp x25,x21 | `FALL_THROUGH`
<a id="insn-00baa57c"></a> `00baa57c` | `61 02 00 54` | b.ne 0x00baa5c8 | `CONDITIONAL_JUMP`
<a id="insn-00baa580"></a> `00baa580` | `1f 03 1a eb` | cmp x24,x26 | `FALL_THROUGH`
<a id="insn-00baa584"></a> `00baa584` | `89 03 00 54` | b.ls 0x00baa5f4 | `CONDITIONAL_JUMP`
<a id="insn-00baa588"></a> `00baa588` | `75 06 40 f9` | ldr x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa58c"></a> `00baa58c` | `3f 03 14 eb` | cmp x25,x20 | `FALL_THROUGH`
<a id="insn-00baa590"></a> `00baa590` | `00 01 00 54` | b.eq 0x00baa5b0 | `CONDITIONAL_JUMP`
<a id="insn-00baa594"></a> `00baa594` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00baa598"></a> `00baa598` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00baa59c"></a> `00baa59c` | `d1 c8 02 94` | bl 0x00c5c8e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa5a0"></a> `00baa5a0` | `f7 62 00 91` | add x23,x23,#0x18 | `FALL_THROUGH`
<a id="insn-00baa5a4"></a> `00baa5a4` | `9f 02 17 eb` | cmp x20,x23 | `FALL_THROUGH`
<a id="insn-00baa5a8"></a> `00baa5a8` | `b5 62 00 91` | add x21,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00baa5ac"></a> `00baa5ac` | `41 ff ff 54` | b.ne 0x00baa594 | `CONDITIONAL_JUMP`
<a id="insn-00baa5b0"></a> `00baa5b0` | `75 06 00 f9` | str x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa5b4"></a> `00baa5b4` | `48 00 00 14` | b 0x00baa6d4 | `UNCONDITIONAL_JUMP`
<a id="insn-00baa5b8"></a> `00baa5b8` | `b5 62 00 91` | add x21,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00baa5bc"></a> `00baa5bc` | `3f 03 15 eb` | cmp x25,x21 | `FALL_THROUGH`
<a id="insn-00baa5c0"></a> `00baa5c0` | `d6 62 00 91` | add x22,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00baa5c4"></a> `00baa5c4` | `e0 fd ff 54` | b.eq 0x00baa580 | `CONDITIONAL_JUMP`
<a id="insn-00baa5c8"></a> `00baa5c8` | `bf 02 16 eb` | cmp x21,x22 | `FALL_THROUGH`
<a id="insn-00baa5cc"></a> `00baa5cc` | `60 ff ff 54` | b.eq 0x00baa5b8 | `CONDITIONAL_JUMP`
<a id="insn-00baa5d0"></a> `00baa5d0` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00baa5d4"></a> `00baa5d4` | `aa a6 40 a9` | ldp x10,x9,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00baa5d8"></a> `00baa5d8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00baa5dc"></a> `00baa5dc` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baa5e0"></a> `00baa5e0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baa5e4"></a> `00baa5e4` | `21 15 95 9a` | csinc x1,x9,x21,ne | `FALL_THROUGH`
<a id="insn-00baa5e8"></a> `00baa5e8` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00baa5ec"></a> `00baa5ec` | `7d c7 02 94` | bl 0x00c5c3e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa5f0"></a> `00baa5f0` | `f2 ff ff 17` | b 0x00baa5b8 | `UNCONDITIONAL_JUMP`
<a id="insn-00baa5f4"></a> `00baa5f4` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa5f8"></a> `00baa5f8` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00baa5fc"></a> `00baa5fc` | `a0 06 00 54` | b.eq 0x00baa6d0 | `CONDITIONAL_JUMP`
<a id="insn-00baa600"></a> `00baa600` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00baa604"></a> `00baa604` | `89 8e 5e 38` | ldrb w9,[x20, #-0x18]! | `FALL_THROUGH`
<a id="insn-00baa608"></a> `00baa608` | `c9 00 00 37` | tbnz w9,#0x0,0x00baa620 | `CONDITIONAL_JUMP`
<a id="insn-00baa60c"></a> `00baa60c` | `df 02 14 eb` | cmp x22,x20 | `FALL_THROUGH`
<a id="insn-00baa610"></a> `00baa610` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00baa614"></a> `00baa614` | `e0 05 00 54` | b.eq 0x00baa6d0 | `CONDITIONAL_JUMP`
<a id="insn-00baa618"></a> `00baa618` | `89 8e 5e 38` | ldrb w9,[x20, #-0x18]! | `FALL_THROUGH`
<a id="insn-00baa61c"></a> `00baa61c` | `89 ff 07 36` | tbz w9,#0x0,0x00baa60c | `CONDITIONAL_JUMP`
<a id="insn-00baa620"></a> `00baa620` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00baa624"></a> `00baa624` | `ef ba 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa628"></a> `00baa628` | `f9 ff ff 17` | b 0x00baa60c | `UNCONDITIONAL_JUMP`
<a id="insn-00baa62c"></a> `00baa62c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00baa630"></a> `00baa630` | `02 00 00 14` | b 0x00baa638 | `UNCONDITIONAL_JUMP`
<a id="insn-00baa634"></a> `00baa634` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00baa638"></a> `00baa638` | `76 06 00 f9` | str x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa63c"></a> `00baa63c` | `e9 ba 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa640"></a> `00baa640` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00baa644"></a> `00baa644` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00baa648"></a> `00baa648` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00baa64c"></a> `00baa64c` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00baa650"></a> `00baa650` | `49 55 e1 f2` | movk x9,#0xaaa, LSL #48 | `FALL_THROUGH`
<a id="insn-00baa654"></a> `00baa654` | `1f 03 09 eb` | cmp x24,x9 | `FALL_THROUGH`
<a id="insn-00baa658"></a> `00baa658` | `a8 04 00 54` | b.hi 0x00baa6ec | `CONDITIONAL_JUMP`
<a id="insn-00baa65c"></a> `00baa65c` | `ea f3 01 b2` | orr x10,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00baa660"></a> `00baa660` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00baa664"></a> `00baa664` | `6a 55 95 f2` | movk x10,#0xaaab | `FALL_THROUGH`
<a id="insn-00baa668"></a> `00baa668` | `08 7d 0a 9b` | mul x8,x8,x10 | `FALL_THROUGH`
<a id="insn-00baa66c"></a> `00baa66c` | `ea f3 00 b2` | orr x10,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-00baa670"></a> `00baa670` | `8a aa 8a f2` | movk x10,#0x5554 | `FALL_THROUGH`
<a id="insn-00baa674"></a> `00baa674` | `aa aa e0 f2` | movk x10,#0x555, LSL #48 | `FALL_THROUGH`
<a id="insn-00baa678"></a> `00baa678` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00baa67c"></a> `00baa67c` | `88 00 00 54` | b.hi 0x00baa68c | `CONDITIONAL_JUMP`
<a id="insn-00baa680"></a> `00baa680` | `08 f9 7f d3` | lsl x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baa684"></a> `00baa684` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-00baa688"></a> `00baa688` | `09 33 88 9a` | csel x9,x24,x8,cc | `FALL_THROUGH`
<a id="insn-00baa68c"></a> `00baa68c` | `28 05 09 8b` | add x8,x9,x9, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00baa690"></a> `00baa690` | `17 f1 7d d3` | lsl x23,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00baa694"></a> `00baa694` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00baa698"></a> `00baa698` | `ca ba 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa69c"></a> `00baa69c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00baa6a0"></a> `00baa6a0` | `08 00 17 8b` | add x8,x0,x23 | `FALL_THROUGH`
<a id="insn-00baa6a4"></a> `00baa6a4` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-00baa6a8"></a> `00baa6a8` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-00baa6ac"></a> `00baa6ac` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00baa6b0"></a> `00baa6b0` | `00 01 00 54` | b.eq 0x00baa6d0 | `CONDITIONAL_JUMP`
<a id="insn-00baa6b4"></a> `00baa6b4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00baa6b8"></a> `00baa6b8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baa6bc"></a> `00baa6bc` | `89 c8 02 94` | bl 0x00c5c8e0 | `UNCONDITIONAL_CALL`
<a id="insn-00baa6c0"></a> `00baa6c0` | `b5 62 00 91` | add x21,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00baa6c4"></a> `00baa6c4` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00baa6c8"></a> `00baa6c8` | `d6 62 00 91` | add x22,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00baa6cc"></a> `00baa6cc` | `41 ff ff 54` | b.ne 0x00baa6b4 | `CONDITIONAL_JUMP`
<a id="insn-00baa6d0"></a> `00baa6d0` | `76 06 00 f9` | str x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00baa6d4"></a> `00baa6d4` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baa6d8"></a> `00baa6d8` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baa6dc"></a> `00baa6dc` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baa6e0"></a> `00baa6e0` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baa6e4"></a> `00baa6e4` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00baa6e8"></a> `00baa6e8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00baa6ec"></a> `00baa6ec` | `61 c7 02 94` | bl 0x00c5c470 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baa4cc`](#insn-00baa4cc) 範囲 `[['00baa4cc', '00baa4d7']]`
  - `FALL_THROUGH` [`00baa4d4`](#insn-00baa4d4) → [`00baa4d8`](#insn-00baa4d8)
- ブロック [`00baa4d8`](#insn-00baa4d8) 範囲 `[['00baa4d8', '00baa4fb']]`
  - `FALL_THROUGH` [`00baa4f8`](#insn-00baa4f8) → [`00baa4fc`](#insn-00baa4fc)
- ブロック [`00baa4fc`](#insn-00baa4fc) 範囲 `[['00baa4fc', '00baa51f']]`
  - `CONDITIONAL_JUMP` [`00baa51c`](#insn-00baa51c) → [`00baa55c`](#insn-00baa55c)
  - `FALL_THROUGH` [`00baa51c`](#insn-00baa51c) → [`00baa520`](#insn-00baa520)
- ブロック [`00baa520`](#insn-00baa520) 範囲 `[['00baa520', '00baa523']]`
  - `CONDITIONAL_JUMP` [`00baa520`](#insn-00baa520) → [`00baa64c`](#insn-00baa64c)
  - `FALL_THROUGH` [`00baa520`](#insn-00baa520) → [`00baa524`](#insn-00baa524)
- ブロック [`00baa524`](#insn-00baa524) 範囲 `[['00baa524', '00baa52b']]`
  - `FALL_THROUGH` [`00baa528`](#insn-00baa528) → [`00baa52c`](#insn-00baa52c)
- ブロック [`00baa52c`](#insn-00baa52c) 範囲 `[['00baa52c', '00baa52f']]`
  - `CONDITIONAL_JUMP` [`00baa52c`](#insn-00baa52c) → [`00baa634`](#insn-00baa634)
  - `FALL_THROUGH` [`00baa52c`](#insn-00baa52c) → [`00baa530`](#insn-00baa530)
- ブロック [`00baa530`](#insn-00baa530) 範囲 `[['00baa530', '00baa53b']]`
  - `CONDITIONAL_JUMP` [`00baa538`](#insn-00baa538) → [`00baa550`](#insn-00baa550)
  - `FALL_THROUGH` [`00baa538`](#insn-00baa538) → [`00baa53c`](#insn-00baa53c)
- ブロック [`00baa53c`](#insn-00baa53c) 範囲 `[['00baa53c', '00baa547']]`
  - `CONDITIONAL_JUMP` [`00baa544`](#insn-00baa544) → [`00baa62c`](#insn-00baa62c)
  - `FALL_THROUGH` [`00baa544`](#insn-00baa544) → [`00baa548`](#insn-00baa548)
- ブロック [`00baa548`](#insn-00baa548) 範囲 `[['00baa548', '00baa54b']]`
  - `FALL_THROUGH` [`00baa548`](#insn-00baa548) → [`00baa54c`](#insn-00baa54c)
- ブロック [`00baa54c`](#insn-00baa54c) 範囲 `[['00baa54c', '00baa54f']]`
  - `CONDITIONAL_JUMP` [`00baa54c`](#insn-00baa54c) → [`00baa53c`](#insn-00baa53c)
  - `FALL_THROUGH` [`00baa54c`](#insn-00baa54c) → [`00baa550`](#insn-00baa550)
- ブロック [`00baa550`](#insn-00baa550) 範囲 `[['00baa550', '00baa55b']]`
  - `UNCONDITIONAL_JUMP` [`00baa558`](#insn-00baa558) → [`00baa53c`](#insn-00baa53c)
- ブロック [`00baa55c`](#insn-00baa55c) 範囲 `[['00baa55c', '00baa57b']]`
  - `FALL_THROUGH` [`00baa578`](#insn-00baa578) → [`00baa57c`](#insn-00baa57c)
- ブロック [`00baa57c`](#insn-00baa57c) 範囲 `[['00baa57c', '00baa57f']]`
  - `CONDITIONAL_JUMP` [`00baa57c`](#insn-00baa57c) → [`00baa5c8`](#insn-00baa5c8)
  - `FALL_THROUGH` [`00baa57c`](#insn-00baa57c) → [`00baa580`](#insn-00baa580)
- ブロック [`00baa580`](#insn-00baa580) 範囲 `[['00baa580', '00baa587']]`
  - `CONDITIONAL_JUMP` [`00baa584`](#insn-00baa584) → [`00baa5f4`](#insn-00baa5f4)
  - `FALL_THROUGH` [`00baa584`](#insn-00baa584) → [`00baa588`](#insn-00baa588)
- ブロック [`00baa588`](#insn-00baa588) 範囲 `[['00baa588', '00baa593']]`
  - `CONDITIONAL_JUMP` [`00baa590`](#insn-00baa590) → [`00baa5b0`](#insn-00baa5b0)
  - `FALL_THROUGH` [`00baa590`](#insn-00baa590) → [`00baa594`](#insn-00baa594)
- ブロック [`00baa594`](#insn-00baa594) 範囲 `[['00baa594', '00baa59f']]`
  - `FALL_THROUGH` [`00baa59c`](#insn-00baa59c) → [`00baa5a0`](#insn-00baa5a0)
- ブロック [`00baa5a0`](#insn-00baa5a0) 範囲 `[['00baa5a0', '00baa5af']]`
  - `CONDITIONAL_JUMP` [`00baa5ac`](#insn-00baa5ac) → [`00baa594`](#insn-00baa594)
  - `FALL_THROUGH` [`00baa5ac`](#insn-00baa5ac) → [`00baa5b0`](#insn-00baa5b0)
- ブロック [`00baa5b0`](#insn-00baa5b0) 範囲 `[['00baa5b0', '00baa5b7']]`
  - `UNCONDITIONAL_JUMP` [`00baa5b4`](#insn-00baa5b4) → [`00baa6d4`](#insn-00baa6d4)
- ブロック [`00baa5b8`](#insn-00baa5b8) 範囲 `[['00baa5b8', '00baa5c7']]`
  - `CONDITIONAL_JUMP` [`00baa5c4`](#insn-00baa5c4) → [`00baa580`](#insn-00baa580)
  - `FALL_THROUGH` [`00baa5c4`](#insn-00baa5c4) → [`00baa5c8`](#insn-00baa5c8)
- ブロック [`00baa5c8`](#insn-00baa5c8) 範囲 `[['00baa5c8', '00baa5cf']]`
  - `CONDITIONAL_JUMP` [`00baa5cc`](#insn-00baa5cc) → [`00baa5b8`](#insn-00baa5b8)
  - `FALL_THROUGH` [`00baa5cc`](#insn-00baa5cc) → [`00baa5d0`](#insn-00baa5d0)
- ブロック [`00baa5d0`](#insn-00baa5d0) 範囲 `[['00baa5d0', '00baa5ef']]`
  - `FALL_THROUGH` [`00baa5ec`](#insn-00baa5ec) → [`00baa5f0`](#insn-00baa5f0)
- ブロック [`00baa5f0`](#insn-00baa5f0) 範囲 `[['00baa5f0', '00baa5f3']]`
  - `UNCONDITIONAL_JUMP` [`00baa5f0`](#insn-00baa5f0) → [`00baa5b8`](#insn-00baa5b8)
- ブロック [`00baa5f4`](#insn-00baa5f4) 範囲 `[['00baa5f4', '00baa5fb']]`
  - `FALL_THROUGH` [`00baa5f8`](#insn-00baa5f8) → [`00baa5fc`](#insn-00baa5fc)
- ブロック [`00baa5fc`](#insn-00baa5fc) 範囲 `[['00baa5fc', '00baa5ff']]`
  - `CONDITIONAL_JUMP` [`00baa5fc`](#insn-00baa5fc) → [`00baa6d0`](#insn-00baa6d0)
  - `FALL_THROUGH` [`00baa5fc`](#insn-00baa5fc) → [`00baa600`](#insn-00baa600)
- ブロック [`00baa600`](#insn-00baa600) 範囲 `[['00baa600', '00baa60b']]`
  - `CONDITIONAL_JUMP` [`00baa608`](#insn-00baa608) → [`00baa620`](#insn-00baa620)
  - `FALL_THROUGH` [`00baa608`](#insn-00baa608) → [`00baa60c`](#insn-00baa60c)
- ブロック [`00baa60c`](#insn-00baa60c) 範囲 `[['00baa60c', '00baa617']]`
  - `CONDITIONAL_JUMP` [`00baa614`](#insn-00baa614) → [`00baa6d0`](#insn-00baa6d0)
  - `FALL_THROUGH` [`00baa614`](#insn-00baa614) → [`00baa618`](#insn-00baa618)
- ブロック [`00baa618`](#insn-00baa618) 範囲 `[['00baa618', '00baa61b']]`
  - `FALL_THROUGH` [`00baa618`](#insn-00baa618) → [`00baa61c`](#insn-00baa61c)
- ブロック [`00baa61c`](#insn-00baa61c) 範囲 `[['00baa61c', '00baa61f']]`
  - `CONDITIONAL_JUMP` [`00baa61c`](#insn-00baa61c) → [`00baa60c`](#insn-00baa60c)
  - `FALL_THROUGH` [`00baa61c`](#insn-00baa61c) → [`00baa620`](#insn-00baa620)
- ブロック [`00baa620`](#insn-00baa620) 範囲 `[['00baa620', '00baa62b']]`
  - `UNCONDITIONAL_JUMP` [`00baa628`](#insn-00baa628) → [`00baa60c`](#insn-00baa60c)
- ブロック [`00baa62c`](#insn-00baa62c) 範囲 `[['00baa62c', '00baa633']]`
  - `UNCONDITIONAL_JUMP` [`00baa630`](#insn-00baa630) → [`00baa638`](#insn-00baa638)
- ブロック [`00baa634`](#insn-00baa634) 範囲 `[['00baa634', '00baa637']]`
  - `FALL_THROUGH` [`00baa634`](#insn-00baa634) → [`00baa638`](#insn-00baa638)
- ブロック [`00baa638`](#insn-00baa638) 範囲 `[['00baa638', '00baa64b']]`
  - `FALL_THROUGH` [`00baa648`](#insn-00baa648) → [`00baa64c`](#insn-00baa64c)
- ブロック [`00baa64c`](#insn-00baa64c) 範囲 `[['00baa64c', '00baa653']]`
  - `FALL_THROUGH` [`00baa650`](#insn-00baa650) → [`00baa654`](#insn-00baa654)
- ブロック [`00baa654`](#insn-00baa654) 範囲 `[['00baa654', '00baa65b']]`
  - `CONDITIONAL_JUMP` [`00baa658`](#insn-00baa658) → [`00baa6ec`](#insn-00baa6ec)
  - `FALL_THROUGH` [`00baa658`](#insn-00baa658) → [`00baa65c`](#insn-00baa65c)
- ブロック [`00baa65c`](#insn-00baa65c) 範囲 `[['00baa65c', '00baa67b']]`
  - `FALL_THROUGH` [`00baa678`](#insn-00baa678) → [`00baa67c`](#insn-00baa67c)
- ブロック [`00baa67c`](#insn-00baa67c) 範囲 `[['00baa67c', '00baa67f']]`
  - `CONDITIONAL_JUMP` [`00baa67c`](#insn-00baa67c) → [`00baa68c`](#insn-00baa68c)
  - `FALL_THROUGH` [`00baa67c`](#insn-00baa67c) → [`00baa680`](#insn-00baa680)
- ブロック [`00baa680`](#insn-00baa680) 範囲 `[['00baa680', '00baa683']]`
  - `FALL_THROUGH` [`00baa680`](#insn-00baa680) → [`00baa684`](#insn-00baa684)
- ブロック [`00baa684`](#insn-00baa684) 範囲 `[['00baa684', '00baa687']]`
  - `FALL_THROUGH` [`00baa684`](#insn-00baa684) → [`00baa688`](#insn-00baa688)
- ブロック [`00baa688`](#insn-00baa688) 範囲 `[['00baa688', '00baa68b']]`
  - `FALL_THROUGH` [`00baa688`](#insn-00baa688) → [`00baa68c`](#insn-00baa68c)
- ブロック [`00baa68c`](#insn-00baa68c) 範囲 `[['00baa68c', '00baa68f']]`
  - `FALL_THROUGH` [`00baa68c`](#insn-00baa68c) → [`00baa690`](#insn-00baa690)
- ブロック [`00baa690`](#insn-00baa690) 範囲 `[['00baa690', '00baa6b3']]`
  - `CONDITIONAL_JUMP` [`00baa6b0`](#insn-00baa6b0) → [`00baa6d0`](#insn-00baa6d0)
  - `FALL_THROUGH` [`00baa6b0`](#insn-00baa6b0) → [`00baa6b4`](#insn-00baa6b4)
- ブロック [`00baa6b4`](#insn-00baa6b4) 範囲 `[['00baa6b4', '00baa6b7']]`
  - `FALL_THROUGH` [`00baa6b4`](#insn-00baa6b4) → [`00baa6b8`](#insn-00baa6b8)
- ブロック [`00baa6b8`](#insn-00baa6b8) 範囲 `[['00baa6b8', '00baa6bb']]`
  - `FALL_THROUGH` [`00baa6b8`](#insn-00baa6b8) → [`00baa6bc`](#insn-00baa6bc)
- ブロック [`00baa6bc`](#insn-00baa6bc) 範囲 `[['00baa6bc', '00baa6cb']]`
  - `FALL_THROUGH` [`00baa6c8`](#insn-00baa6c8) → [`00baa6cc`](#insn-00baa6cc)
- ブロック [`00baa6cc`](#insn-00baa6cc) 範囲 `[['00baa6cc', '00baa6cf']]`
  - `CONDITIONAL_JUMP` [`00baa6cc`](#insn-00baa6cc) → [`00baa6b4`](#insn-00baa6b4)
  - `FALL_THROUGH` [`00baa6cc`](#insn-00baa6cc) → [`00baa6d0`](#insn-00baa6d0)
- ブロック [`00baa6d0`](#insn-00baa6d0) 範囲 `[['00baa6d0', '00baa6d3']]`
  - `FALL_THROUGH` [`00baa6d0`](#insn-00baa6d0) → [`00baa6d4`](#insn-00baa6d4)
- ブロック [`00baa6d4`](#insn-00baa6d4) 範囲 `[['00baa6d4', '00baa6eb']]`
- ブロック [`00baa6ec`](#insn-00baa6ec) 範囲 `[['00baa6ec', '00baa6ef']]`

## 命令位置別の参照

- [`00baa4cc`](#insn-00baa4cc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4d0`](#insn-00baa4d0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4d4`](#insn-00baa4d4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4d8`](#insn-00baa4d8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4dc`](#insn-00baa4dc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa51c`](#insn-00baa51c) → [`00baa55c`](#insn-00baa55c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa520`](#insn-00baa520) → [`00baa64c`](#insn-00baa64c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa52c`](#insn-00baa52c) → [`00baa634`](#insn-00baa634) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa538`](#insn-00baa538) → [`00baa550`](#insn-00baa550) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa544`](#insn-00baa544) → [`00baa62c`](#insn-00baa62c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa54c`](#insn-00baa54c) → [`00baa53c`](#insn-00baa53c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa554`](#insn-00baa554) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa558`](#insn-00baa558) → [`00baa53c`](#insn-00baa53c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa57c`](#insn-00baa57c) → [`00baa5c8`](#insn-00baa5c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa584`](#insn-00baa584) → [`00baa5f4`](#insn-00baa5f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa590`](#insn-00baa590) → [`00baa5b0`](#insn-00baa5b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa59c`](#insn-00baa59c) → [`00c5c8e0`](../00c5c/00c5c8e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa5ac`](#insn-00baa5ac) → [`00baa594`](#insn-00baa594) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa5b4`](#insn-00baa5b4) → [`00baa6d4`](#insn-00baa6d4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa5c4`](#insn-00baa5c4) → [`00baa580`](#insn-00baa580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa5cc`](#insn-00baa5cc) → [`00baa5b8`](#insn-00baa5b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa5ec`](#insn-00baa5ec) → [`00c5c3e0`](../00c5c/00c5c3e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa5f0`](#insn-00baa5f0) → [`00baa5b8`](#insn-00baa5b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa5fc`](#insn-00baa5fc) → [`00baa6d0`](#insn-00baa6d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa608`](#insn-00baa608) → [`00baa620`](#insn-00baa620) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa614`](#insn-00baa614) → [`00baa6d0`](#insn-00baa6d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa61c`](#insn-00baa61c) → [`00baa60c`](#insn-00baa60c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa624`](#insn-00baa624) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa628`](#insn-00baa628) → [`00baa60c`](#insn-00baa60c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa630`](#insn-00baa630) → [`00baa638`](#insn-00baa638) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa63c`](#insn-00baa63c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa658`](#insn-00baa658) → [`00baa6ec`](#insn-00baa6ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa67c`](#insn-00baa67c) → [`00baa68c`](#insn-00baa68c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa698`](#insn-00baa698) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00baa6b0`](#insn-00baa6b0) → [`00baa6d0`](#insn-00baa6d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6bc`](#insn-00baa6bc) → [`00c5c8e0`](../00c5c/00c5c8e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8e0` · 推定シンボル `None` · 推定型 `None`
- [`00baa6cc`](#insn-00baa6cc) → [`00baa6b4`](#insn-00baa6b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6d4`](#insn-00baa6d4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6d8`](#insn-00baa6d8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6dc`](#insn-00baa6dc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6e0`](#insn-00baa6e0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa6ec`](#insn-00baa6ec) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baa4cc`](#insn-00baa4cc)

~~~json
{
  "source": "00baa4cc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4d0`](#insn-00baa4d0)

~~~json
{
  "source": "00baa4d0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4d4`](#insn-00baa4d4)

~~~json
{
  "source": "00baa4d4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4d8`](#insn-00baa4d8)

~~~json
{
  "source": "00baa4d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4dc`](#insn-00baa4dc)

~~~json
{
  "source": "00baa4dc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa51c`](#insn-00baa51c)

~~~json
{
  "source": "00baa51c",
  "target": "00baa55c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa520`](#insn-00baa520)

~~~json
{
  "source": "00baa520",
  "target": "00baa64c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa52c`](#insn-00baa52c)

~~~json
{
  "source": "00baa52c",
  "target": "00baa634",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa538`](#insn-00baa538)

~~~json
{
  "source": "00baa538",
  "target": "00baa550",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa544`](#insn-00baa544)

~~~json
{
  "source": "00baa544",
  "target": "00baa62c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa54c`](#insn-00baa54c)

~~~json
{
  "source": "00baa54c",
  "target": "00baa53c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa554`](#insn-00baa554)

~~~json
{
  "source": "00baa554",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa558`](#insn-00baa558)

~~~json
{
  "source": "00baa558",
  "target": "00baa53c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa57c`](#insn-00baa57c)

~~~json
{
  "source": "00baa57c",
  "target": "00baa5c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa584`](#insn-00baa584)

~~~json
{
  "source": "00baa584",
  "target": "00baa5f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa590`](#insn-00baa590)

~~~json
{
  "source": "00baa590",
  "target": "00baa5b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa59c`](#insn-00baa59c)

~~~json
{
  "source": "00baa59c",
  "target": "00c5c8e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa5ac`](#insn-00baa5ac)

~~~json
{
  "source": "00baa5ac",
  "target": "00baa594",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa5b4`](#insn-00baa5b4)

~~~json
{
  "source": "00baa5b4",
  "target": "00baa6d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa5c4`](#insn-00baa5c4)

~~~json
{
  "source": "00baa5c4",
  "target": "00baa580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa5cc`](#insn-00baa5cc)

~~~json
{
  "source": "00baa5cc",
  "target": "00baa5b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa5ec`](#insn-00baa5ec)

~~~json
{
  "source": "00baa5ec",
  "target": "00c5c3e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa5f0`](#insn-00baa5f0)

~~~json
{
  "source": "00baa5f0",
  "target": "00baa5b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa5fc`](#insn-00baa5fc)

~~~json
{
  "source": "00baa5fc",
  "target": "00baa6d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa608`](#insn-00baa608)

~~~json
{
  "source": "00baa608",
  "target": "00baa620",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa614`](#insn-00baa614)

~~~json
{
  "source": "00baa614",
  "target": "00baa6d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa61c`](#insn-00baa61c)

~~~json
{
  "source": "00baa61c",
  "target": "00baa60c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa624`](#insn-00baa624)

~~~json
{
  "source": "00baa624",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa628`](#insn-00baa628)

~~~json
{
  "source": "00baa628",
  "target": "00baa60c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa630`](#insn-00baa630)

~~~json
{
  "source": "00baa630",
  "target": "00baa638",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa63c`](#insn-00baa63c)

~~~json
{
  "source": "00baa63c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa658`](#insn-00baa658)

~~~json
{
  "source": "00baa658",
  "target": "00baa6ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa67c`](#insn-00baa67c)

~~~json
{
  "source": "00baa67c",
  "target": "00baa68c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa698`](#insn-00baa698)

~~~json
{
  "source": "00baa698",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa6b0`](#insn-00baa6b0)

~~~json
{
  "source": "00baa6b0",
  "target": "00baa6d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6bc`](#insn-00baa6bc)

~~~json
{
  "source": "00baa6bc",
  "target": "00c5c8e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa6cc`](#insn-00baa6cc)

~~~json
{
  "source": "00baa6cc",
  "target": "00baa6b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6d4`](#insn-00baa6d4)

~~~json
{
  "source": "00baa6d4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6d8`](#insn-00baa6d8)

~~~json
{
  "source": "00baa6d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6dc`](#insn-00baa6dc)

~~~json
{
  "source": "00baa6dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6e0`](#insn-00baa6e0)

~~~json
{
  "source": "00baa6e0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa6ec`](#insn-00baa6ec)

~~~json
{
  "source": "00baa6ec",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
