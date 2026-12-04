# 00bbfcd0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbfa4c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfa4c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-7e4a941d8d61257d1986534787fc6ca7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbfcd0",
  "name": "_ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIN11flatbuffers14VectorIteratorIhhPKhjEEEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_traitsISB_E9referenceEEE5valueEvE4typeESB_SB_",
  "size": 608,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "701bbbdc66fce7fc76c696b755f59064e35020205535986be457c36d0dce140b",
  "source_text_sha256": "701bbbdc66fce7fc76c696b755f59064e35020205535986be457c36d0dce140b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbfcd0",
        "00bbff2f"
      ]
    ],
    "bytes_sha256": "3029a2dc1411204b7fc4b7a52a8bfdd17e9c03f470abd3039726ff4e53f80145",
    "instruction_count": 152,
    "instruction_bytes": 608,
    "body_bytes": 608,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e8a0](../00c5e/00c5e8a0.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c5c040](../00c5c/00c5c040.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5465 bytes

~~~c

void _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIN11flatbuffers14VectorIteratorIhhPKhjEEEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_traitsISB_E9referenceEEE5valueEvE4typeESB_SB_
               (undefined8 *param_1,undefined8 *param_2,ulong *param_3)

{
  undefined8 *puVar1;
  undefined1 *puVar2;
  ulong uVar3;
  undefined1 *puVar4;
  undefined1 *puVar5;
  undefined1 *puVar6;
  undefined1 *puVar7;
  ulong uVar8;
  undefined8 *puVar9;
  undefined8 *puVar10;
  ulong uVar11;
  ulong uVar12;
  ulong uVar13;
  undefined8 uVar14;
  undefined8 uVar15;
  undefined8 uVar16;
  
  puVar7 = (undefined1 *)*param_2;
  uVar3 = param_1[2];
  puVar2 = (undefined1 *)*param_1;
  uVar13 = (long)*param_3 - (long)puVar7;
  if (uVar3 - (long)puVar2 < uVar13) {
    if (puVar2 != (undefined1 *)0x0) {
      param_1[1] = puVar2;
      _ZdlPv(puVar2);
      uVar3 = 0;
      *param_1 = 0;
      param_1[1] = 0;
      param_1[2] = 0;
    }
    if ((long)uVar13 < 0) {
                    /* WARNING: Subroutine does not return */
      _ZNKSt6__ndk120__vector_base_commonILb1EE20__throw_length_errorEv(param_1);
    }
    if (uVar3 < 0x3fffffffffffffff) {
      if (uVar13 <= uVar3 << 1) {
        uVar13 = uVar3 << 1;
      }
    }
    else {
      uVar13 = 0x7fffffffffffffff;
    }
    puVar7 = (undefined1 *)_Znwm(uVar13);
    *param_1 = puVar7;
    param_1[1] = puVar7;
    param_1[2] = puVar7 + uVar13;
    puVar2 = (undefined1 *)*param_2;
    puVar4 = (undefined1 *)*param_3;
    uVar13 = (long)puVar4 - (long)puVar2;
    if (uVar13 != 0) {
      puVar6 = puVar7;
      if ((0x1f < uVar13) && ((puVar4 <= puVar7 || (puVar7 + uVar13 <= puVar2)))) {
        uVar8 = uVar13 & 0xffffffffffffffe0;
        puVar10 = (undefined8 *)(puVar2 + 0x10);
        puVar6 = puVar7 + uVar8;
        puVar2 = puVar2 + uVar8;
        puVar9 = (undefined8 *)(puVar7 + 0x10);
        uVar3 = uVar8;
        do {
          puVar1 = puVar10 + -1;
          uVar14 = puVar10[-2];
          uVar16 = puVar10[1];
          uVar15 = *puVar10;
          puVar10 = puVar10 + 4;
          uVar3 = uVar3 - 0x20;
          puVar9[-1] = *puVar1;
          puVar9[-2] = uVar14;
          puVar9[1] = uVar16;
          *puVar9 = uVar15;
          puVar9 = puVar9 + 4;
        } while (uVar3 != 0);
        puVar7 = puVar6;
        if (uVar13 == uVar8) goto LAB_00bbfe0c;
      }
      do {
        puVar5 = puVar2 + 1;
        puVar7 = puVar6 + 1;
        *puVar6 = *puVar2;
        puVar2 = puVar5;
        puVar6 = puVar7;
                    /* try { // try from 00bbfe00 to 00cbfe13 has its CatchHandler @ 00bc0710 */
      } while (puVar4 != puVar5);
    }
LAB_00bbfe0c:
    param_1[1] = puVar7;
    return;
  }
  uVar3 = param_1[1] - (long)puVar2;
  puVar4 = puVar7 + (uVar3 & 0xffffffff);
  if (uVar13 <= uVar3) {
    puVar4 = (undefined1 *)*param_3;
  }
  uVar8 = (long)puVar4 - (long)puVar7;
  if (uVar8 != 0) {
    puVar6 = puVar2;
    if ((0x1f < uVar8) && ((puVar4 <= puVar2 || (puVar4 + ((long)puVar2 - (long)puVar7) <= puVar7)))
       ) {
                    /* try { // try from 00bbfe34 to 00cbfe4f has its CatchHandler @ 00bc06cc */
      uVar11 = uVar8 & 0xffffffffffffffe0;
      puVar10 = (undefined8 *)(puVar2 + 0x10);
      puVar2 = puVar2 + uVar11;
      puVar9 = (undefined8 *)(puVar7 + 0x10);
      uVar12 = uVar11;
      do {
        puVar1 = puVar9 + -1;
        uVar14 = puVar9[-2];
        uVar16 = puVar9[1];
        uVar15 = *puVar9;
                    /* try { // try from 00bbfe50 to 00cbff13 has its CatchHandler @ 00bbfae0 */
        uVar12 = uVar12 - 0x20;
        puVar9 = puVar9 + 4;
        puVar10[-1] = *puVar1;
        puVar10[-2] = uVar14;
        puVar10[1] = uVar16;
        *puVar10 = uVar15;
        puVar10 = puVar10 + 4;
      } while (uVar12 != 0);
      puVar6 = puVar2;
      puVar7 = puVar7 + uVar11;
      if (uVar11 == uVar8) goto LAB_00bbfe7c;
    }
    do {
      puVar5 = puVar7 + 1;
      puVar2 = puVar6 + 1;
      *puVar6 = *puVar7;
      puVar6 = puVar2;
      puVar7 = puVar5;
    } while (puVar4 != puVar5);
  }
LAB_00bbfe7c:
  if (uVar13 <= uVar3) {
    param_1[1] = puVar2;
    return;
  }
  puVar6 = (undefined1 *)*param_3;
  puVar7 = (undefined1 *)param_1[1];
  uVar13 = (long)puVar6 - (long)puVar4;
  puVar2 = puVar7;
  if (uVar13 != 0) {
    if ((0x1f < uVar13) && ((puVar6 <= puVar7 || (puVar7 + uVar13 <= puVar4)))) {
      uVar8 = uVar13 & 0xffffffffffffffe0;
      puVar10 = (undefined8 *)(puVar4 + 0x10);
      puVar2 = puVar7 + uVar8;
      puVar4 = puVar4 + uVar8;
      puVar9 = (undefined8 *)(puVar7 + 0x10);
      uVar3 = uVar8;
      do {
        puVar1 = puVar10 + -1;
        uVar14 = puVar10[-2];
        uVar16 = puVar10[1];
        uVar15 = *puVar10;
        puVar10 = puVar10 + 4;
        uVar3 = uVar3 - 0x20;
        puVar9[-1] = *puVar1;
        puVar9[-2] = uVar14;
        puVar9[1] = uVar16;
        *puVar9 = uVar15;
        puVar9 = puVar9 + 4;
      } while (uVar3 != 0);
      puVar7 = puVar2;
      if (uVar8 == uVar13) goto LAB_00bbff14;
    }
    do {
      puVar5 = puVar4 + 1;
      puVar2 = puVar7 + 1;
      *puVar7 = *puVar4;
      puVar4 = puVar5;
      puVar7 = puVar2;
    } while (puVar6 != puVar5);
  }
LAB_00bbff14:
                    /* try { // try from 00bbff14 to 00cbff23 has its CatchHandler @ 00bc06c8 */
  param_1[1] = puVar2;
                    /* try { // try from 00bbff24 to 00cbff2b has its CatchHandler @ 00bc0688 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbfcd0"></a> `00bbfcd0` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbfcd4"></a> `00bbfcd4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfcd8"></a> `00bbfcd8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbfcdc"></a> `00bbfcdc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfce0"></a> `00bbfce0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbfce4"></a> `00bbfce4` | `2c 00 40 f9` | ldr x12,[x1] | `FALL_THROUGH`
<a id="insn-00bbfce8"></a> `00bbfce8` | `4a 00 40 f9` | ldr x10,[x2] | `FALL_THROUGH`
<a id="insn-00bbfcec"></a> `00bbfcec` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfcf0"></a> `00bbfcf0` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bbfcf4"></a> `00bbfcf4` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bbfcf8"></a> `00bbfcf8` | `56 01 0c cb` | sub x22,x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfcfc"></a> `00bbfcfc` | `09 01 00 cb` | sub x9,x8,x0 | `FALL_THROUGH`
<a id="insn-00bbfd00"></a> `00bbfd00` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00bbfd04"></a> `00bbfd04` | `09 02 00 54` | b.ls 0x00bbfd44 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd08"></a> `00bbfd08` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bbfd0c"></a> `00bbfd0c` | `c0 00 00 b4` | cbz x0,0x00bbfd24 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd10"></a> `00bbfd10` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfd14"></a> `00bbfd14` | `33 65 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd18"></a> `00bbfd18` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00bbfd1c"></a> `00bbfd1c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bbfd20"></a> `00bbfd20` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfd24"></a> `00bbfd24` | `36 10 f8 b7` | tbnz x22,#0x3f,0x00bbff28 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd28"></a> `00bbfd28` | `e9 f3 7f b2` | orr x9,xzr,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00bbfd2c"></a> `00bbfd2c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbfd30"></a> `00bbfd30` | `08 02 00 54` | b.hi 0x00bbfd70 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd34"></a> `00bbfd34` | `08 f9 7f d3` | lsl x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbfd38"></a> `00bbfd38` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00bbfd3c"></a> `00bbfd3c` | `d6 32 88 9a` | csel x22,x22,x8,cc | `FALL_THROUGH`
<a id="insn-00bbfd40"></a> `00bbfd40` | `0d 00 00 14` | b 0x00bbfd74 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfd44"></a> `00bbfd44` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfd48"></a> `00bbfd48` | `09 01 00 cb` | sub x9,x8,x0 | `FALL_THROUGH`
<a id="insn-00bbfd4c"></a> `00bbfd4c` | `88 41 29 8b` | add x8,x12,w9, UXTW  | `FALL_THROUGH`
<a id="insn-00bbfd50"></a> `00bbfd50` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00bbfd54"></a> `00bbfd54` | `08 81 8a 9a` | csel x8,x8,x10,hi | `FALL_THROUGH`
<a id="insn-00bbfd58"></a> `00bbfd58` | `0b 01 0c eb` | subs x11,x8,x12 | `FALL_THROUGH`
<a id="insn-00bbfd5c"></a> `00bbfd5c` | `00 09 00 54` | b.eq 0x00bbfe7c | `CONDITIONAL_JUMP`
<a id="insn-00bbfd60"></a> `00bbfd60` | `7f 81 00 f1` | cmp x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfd64"></a> `00bbfd64` | `82 05 00 54` | b.cs 0x00bbfe14 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd68"></a> `00bbfd68` | `ea 03 0c aa` | mov x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfd6c"></a> `00bbfd6c` | `40 00 00 14` | b 0x00bbfe6c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfd70"></a> `00bbfd70` | `16 00 f0 92` | mov x22,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bbfd74"></a> `00bbfd74` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbfd78"></a> `00bbfd78` | `12 65 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd7c"></a> `00bbfd7c` | `08 00 16 8b` | add x8,x0,x22 | `FALL_THROUGH`
<a id="insn-00bbfd80"></a> `00bbfd80` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-00bbfd84"></a> `00bbfd84` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfd88"></a> `00bbfd88` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-00bbfd8c"></a> `00bbfd8c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bbfd90"></a> `00bbfd90` | `0b 01 09 eb` | subs x11,x8,x9 | `FALL_THROUGH`
<a id="insn-00bbfd94"></a> `00bbfd94` | `a0 03 00 54` | b.eq 0x00bbfe08 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd98"></a> `00bbfd98` | `7f 81 00 f1` | cmp x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfd9c"></a> `00bbfd9c` | `a3 02 00 54` | b.cc 0x00bbfdf0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfda0"></a> `00bbfda0` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bbfda4"></a> `00bbfda4` | `82 00 00 54` | b.cs 0x00bbfdb4 | `CONDITIONAL_JUMP`
<a id="insn-00bbfda8"></a> `00bbfda8` | `0a 00 0b 8b` | add x10,x0,x11 | `FALL_THROUGH`
<a id="insn-00bbfdac"></a> `00bbfdac` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bbfdb0"></a> `00bbfdb0` | `03 02 00 54` | b.cc 0x00bbfdf0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfdb4"></a> `00bbfdb4` | `6c e9 7b 92` | and x12,x11,#-0x20 | `FALL_THROUGH`
<a id="insn-00bbfdb8"></a> `00bbfdb8` | `2d 41 00 91` | add x13,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfdbc"></a> `00bbfdbc` | `0a 00 0c 8b` | add x10,x0,x12 | `FALL_THROUGH`
<a id="insn-00bbfdc0"></a> `00bbfdc0` | `29 01 0c 8b` | add x9,x9,x12 | `FALL_THROUGH`
<a id="insn-00bbfdc4"></a> `00bbfdc4` | `0e 40 00 91` | add x14,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfdc8"></a> `00bbfdc8` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bbfdcc"></a> `00bbfdcc` | `a0 85 7f ad` | ldp q0,q1,[x13, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfdd0"></a> `00bbfdd0` | `ad 81 00 91` | add x13,x13,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfdd4"></a> `00bbfdd4` | `ef 81 00 f1` | subs x15,x15,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfdd8"></a> `00bbfdd8` | `c0 85 3f ad` | stp q0,q1,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfddc"></a> `00bbfddc` | `ce 81 00 91` | add x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfde0"></a> `00bbfde0` | `61 ff ff 54` | b.ne 0x00bbfdcc | `CONDITIONAL_JUMP`
<a id="insn-00bbfde4"></a> `00bbfde4` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bbfde8"></a> `00bbfde8` | `e0 03 0a aa` | mov x0,x10 | `FALL_THROUGH`
<a id="insn-00bbfdec"></a> `00bbfdec` | `00 01 00 54` | b.eq 0x00bbfe0c | `CONDITIONAL_JUMP`
<a id="insn-00bbfdf0"></a> `00bbfdf0` | `ea 03 00 aa` | mov x10,x0 | `FALL_THROUGH`
<a id="insn-00bbfdf4"></a> `00bbfdf4` | `2b 15 40 38` | ldrb w11,[x9], #0x1 | `FALL_THROUGH`
<a id="insn-00bbfdf8"></a> `00bbfdf8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbfdfc"></a> `00bbfdfc` | `4b 15 00 38` | strb w11,[x10], #0x1 | `FALL_THROUGH`
<a id="insn-00bbfe00"></a> `00bbfe00` | `a1 ff ff 54` | b.ne 0x00bbfdf4 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe04"></a> `00bbfe04` | `02 00 00 14` | b 0x00bbfe0c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe08"></a> `00bbfe08` | `ea 03 00 aa` | mov x10,x0 | `FALL_THROUGH`
<a id="insn-00bbfe0c"></a> `00bbfe0c` | `6a 06 00 f9` | str x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfe10"></a> `00bbfe10` | `42 00 00 14` | b 0x00bbff18 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe14"></a> `00bbfe14` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bbfe18"></a> `00bbfe18` | `e2 00 00 54` | b.cs 0x00bbfe34 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe1c"></a> `00bbfe1c` | `0a 00 0c cb` | sub x10,x0,x12 | `FALL_THROUGH`
<a id="insn-00bbfe20"></a> `00bbfe20` | `0a 01 0a 8b` | add x10,x8,x10 | `FALL_THROUGH`
<a id="insn-00bbfe24"></a> `00bbfe24` | `5f 01 0c eb` | cmp x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfe28"></a> `00bbfe28` | `69 00 00 54` | b.ls 0x00bbfe34 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe2c"></a> `00bbfe2c` | `ea 03 0c aa` | mov x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfe30"></a> `00bbfe30` | `0f 00 00 14` | b 0x00bbfe6c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe34"></a> `00bbfe34` | `6d e9 7b 92` | and x13,x11,#-0x20 | `FALL_THROUGH`
<a id="insn-00bbfe38"></a> `00bbfe38` | `0e 40 00 91` | add x14,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfe3c"></a> `00bbfe3c` | `8a 01 0d 8b` | add x10,x12,x13 | `FALL_THROUGH`
<a id="insn-00bbfe40"></a> `00bbfe40` | `00 00 0d 8b` | add x0,x0,x13 | `FALL_THROUGH`
<a id="insn-00bbfe44"></a> `00bbfe44` | `8c 41 00 91` | add x12,x12,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfe48"></a> `00bbfe48` | `ef 03 0d aa` | mov x15,x13 | `FALL_THROUGH`
<a id="insn-00bbfe4c"></a> `00bbfe4c` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfe50"></a> `00bbfe50` | `ef 81 00 f1` | subs x15,x15,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfe54"></a> `00bbfe54` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfe58"></a> `00bbfe58` | `c0 85 3f ad` | stp q0,q1,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfe5c"></a> `00bbfe5c` | `ce 81 00 91` | add x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfe60"></a> `00bbfe60` | `61 ff ff 54` | b.ne 0x00bbfe4c | `CONDITIONAL_JUMP`
<a id="insn-00bbfe64"></a> `00bbfe64` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bbfe68"></a> `00bbfe68` | `a0 00 00 54` | b.eq 0x00bbfe7c | `CONDITIONAL_JUMP`
<a id="insn-00bbfe6c"></a> `00bbfe6c` | `4b 15 40 38` | ldrb w11,[x10], #0x1 | `FALL_THROUGH`
<a id="insn-00bbfe70"></a> `00bbfe70` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00bbfe74"></a> `00bbfe74` | `0b 14 00 38` | strb w11,[x0], #0x1 | `FALL_THROUGH`
<a id="insn-00bbfe78"></a> `00bbfe78` | `a1 ff ff 54` | b.ne 0x00bbfe6c | `CONDITIONAL_JUMP`
<a id="insn-00bbfe7c"></a> `00bbfe7c` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00bbfe80"></a> `00bbfe80` | `29 01 00 54` | b.ls 0x00bbfea4 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe84"></a> `00bbfe84` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00bbfe88"></a> `00bbfe88` | `6c 06 40 f9` | ldr x12,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfe8c"></a> `00bbfe8c` | `2b 01 08 eb` | subs x11,x9,x8 | `FALL_THROUGH`
<a id="insn-00bbfe90"></a> `00bbfe90` | `20 04 00 54` | b.eq 0x00bbff14 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe94"></a> `00bbfe94` | `7f 81 00 f1` | cmp x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfe98"></a> `00bbfe98` | `a2 00 00 54` | b.cs 0x00bbfeac | `CONDITIONAL_JUMP`
<a id="insn-00bbfe9c"></a> `00bbfe9c` | `ea 03 0c aa` | mov x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfea0"></a> `00bbfea0` | `18 00 00 14` | b 0x00bbff00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfea4"></a> `00bbfea4` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfea8"></a> `00bbfea8` | `1c 00 00 14` | b 0x00bbff18 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfeac"></a> `00bbfeac` | `3f 01 0c eb` | cmp x9,x12 | `FALL_THROUGH`
<a id="insn-00bbfeb0"></a> `00bbfeb0` | `c9 00 00 54` | b.ls 0x00bbfec8 | `CONDITIONAL_JUMP`
<a id="insn-00bbfeb4"></a> `00bbfeb4` | `8a 01 0b 8b` | add x10,x12,x11 | `FALL_THROUGH`
<a id="insn-00bbfeb8"></a> `00bbfeb8` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-00bbfebc"></a> `00bbfebc` | `69 00 00 54` | b.ls 0x00bbfec8 | `CONDITIONAL_JUMP`
<a id="insn-00bbfec0"></a> `00bbfec0` | `ea 03 0c aa` | mov x10,x12 | `FALL_THROUGH`
<a id="insn-00bbfec4"></a> `00bbfec4` | `0f 00 00 14` | b 0x00bbff00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfec8"></a> `00bbfec8` | `6d e9 7b 92` | and x13,x11,#-0x20 | `FALL_THROUGH`
<a id="insn-00bbfecc"></a> `00bbfecc` | `0e 41 00 91` | add x14,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfed0"></a> `00bbfed0` | `8a 01 0d 8b` | add x10,x12,x13 | `FALL_THROUGH`
<a id="insn-00bbfed4"></a> `00bbfed4` | `08 01 0d 8b` | add x8,x8,x13 | `FALL_THROUGH`
<a id="insn-00bbfed8"></a> `00bbfed8` | `8c 41 00 91` | add x12,x12,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfedc"></a> `00bbfedc` | `ef 03 0d aa` | mov x15,x13 | `FALL_THROUGH`
<a id="insn-00bbfee0"></a> `00bbfee0` | `c0 85 7f ad` | ldp q0,q1,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfee4"></a> `00bbfee4` | `ce 81 00 91` | add x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfee8"></a> `00bbfee8` | `ef 81 00 f1` | subs x15,x15,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfeec"></a> `00bbfeec` | `80 85 3f ad` | stp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00bbfef0"></a> `00bbfef0` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00bbfef4"></a> `00bbfef4` | `61 ff ff 54` | b.ne 0x00bbfee0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfef8"></a> `00bbfef8` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bbfefc"></a> `00bbfefc` | `a0 00 00 54` | b.eq 0x00bbff10 | `CONDITIONAL_JUMP`
<a id="insn-00bbff00"></a> `00bbff00` | `0b 15 40 38` | ldrb w11,[x8], #0x1 | `FALL_THROUGH`
<a id="insn-00bbff04"></a> `00bbff04` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bbff08"></a> `00bbff08` | `4b 15 00 38` | strb w11,[x10], #0x1 | `FALL_THROUGH`
<a id="insn-00bbff0c"></a> `00bbff0c` | `a1 ff ff 54` | b.ne 0x00bbff00 | `CONDITIONAL_JUMP`
<a id="insn-00bbff10"></a> `00bbff10` | `ec 03 0a aa` | mov x12,x10 | `FALL_THROUGH`
<a id="insn-00bbff14"></a> `00bbff14` | `6c 06 00 f9` | str x12,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbff18"></a> `00bbff18` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbff1c"></a> `00bbff1c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbff20"></a> `00bbff20` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbff24"></a> `00bbff24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbff28"></a> `00bbff28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbff2c"></a> `00bbff2c` | `45 70 02 94` | bl 0x00c5c040 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbfcd0`](#insn-00bbfcd0) 範囲 `[['00bbfcd0', '00bbfd07']]`
  - `CONDITIONAL_JUMP` [`00bbfd04`](#insn-00bbfd04) → [`00bbfd44`](#insn-00bbfd44)
  - `FALL_THROUGH` [`00bbfd04`](#insn-00bbfd04) → [`00bbfd08`](#insn-00bbfd08)
- ブロック [`00bbfd08`](#insn-00bbfd08) 範囲 `[['00bbfd08', '00bbfd0f']]`
  - `CONDITIONAL_JUMP` [`00bbfd0c`](#insn-00bbfd0c) → [`00bbfd24`](#insn-00bbfd24)
  - `FALL_THROUGH` [`00bbfd0c`](#insn-00bbfd0c) → [`00bbfd10`](#insn-00bbfd10)
- ブロック [`00bbfd10`](#insn-00bbfd10) 範囲 `[['00bbfd10', '00bbfd23']]`
  - `FALL_THROUGH` [`00bbfd20`](#insn-00bbfd20) → [`00bbfd24`](#insn-00bbfd24)
- ブロック [`00bbfd24`](#insn-00bbfd24) 範囲 `[['00bbfd24', '00bbfd27']]`
  - `CONDITIONAL_JUMP` [`00bbfd24`](#insn-00bbfd24) → [`00bbff28`](#insn-00bbff28)
  - `FALL_THROUGH` [`00bbfd24`](#insn-00bbfd24) → [`00bbfd28`](#insn-00bbfd28)
- ブロック [`00bbfd28`](#insn-00bbfd28) 範囲 `[['00bbfd28', '00bbfd33']]`
  - `CONDITIONAL_JUMP` [`00bbfd30`](#insn-00bbfd30) → [`00bbfd70`](#insn-00bbfd70)
  - `FALL_THROUGH` [`00bbfd30`](#insn-00bbfd30) → [`00bbfd34`](#insn-00bbfd34)
- ブロック [`00bbfd34`](#insn-00bbfd34) 範囲 `[['00bbfd34', '00bbfd43']]`
  - `UNCONDITIONAL_JUMP` [`00bbfd40`](#insn-00bbfd40) → [`00bbfd74`](#insn-00bbfd74)
- ブロック [`00bbfd44`](#insn-00bbfd44) 範囲 `[['00bbfd44', '00bbfd5f']]`
  - `CONDITIONAL_JUMP` [`00bbfd5c`](#insn-00bbfd5c) → [`00bbfe7c`](#insn-00bbfe7c)
  - `FALL_THROUGH` [`00bbfd5c`](#insn-00bbfd5c) → [`00bbfd60`](#insn-00bbfd60)
- ブロック [`00bbfd60`](#insn-00bbfd60) 範囲 `[['00bbfd60', '00bbfd67']]`
  - `CONDITIONAL_JUMP` [`00bbfd64`](#insn-00bbfd64) → [`00bbfe14`](#insn-00bbfe14)
  - `FALL_THROUGH` [`00bbfd64`](#insn-00bbfd64) → [`00bbfd68`](#insn-00bbfd68)
- ブロック [`00bbfd68`](#insn-00bbfd68) 範囲 `[['00bbfd68', '00bbfd6f']]`
  - `UNCONDITIONAL_JUMP` [`00bbfd6c`](#insn-00bbfd6c) → [`00bbfe6c`](#insn-00bbfe6c)
- ブロック [`00bbfd70`](#insn-00bbfd70) 範囲 `[['00bbfd70', '00bbfd73']]`
  - `FALL_THROUGH` [`00bbfd70`](#insn-00bbfd70) → [`00bbfd74`](#insn-00bbfd74)
- ブロック [`00bbfd74`](#insn-00bbfd74) 範囲 `[['00bbfd74', '00bbfd97']]`
  - `CONDITIONAL_JUMP` [`00bbfd94`](#insn-00bbfd94) → [`00bbfe08`](#insn-00bbfe08)
  - `FALL_THROUGH` [`00bbfd94`](#insn-00bbfd94) → [`00bbfd98`](#insn-00bbfd98)
- ブロック [`00bbfd98`](#insn-00bbfd98) 範囲 `[['00bbfd98', '00bbfd9f']]`
  - `CONDITIONAL_JUMP` [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfdf0`](#insn-00bbfdf0)
  - `FALL_THROUGH` [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfda0`](#insn-00bbfda0)
- ブロック [`00bbfda0`](#insn-00bbfda0) 範囲 `[['00bbfda0', '00bbfda7']]`
  - `CONDITIONAL_JUMP` [`00bbfda4`](#insn-00bbfda4) → [`00bbfdb4`](#insn-00bbfdb4)
  - `FALL_THROUGH` [`00bbfda4`](#insn-00bbfda4) → [`00bbfda8`](#insn-00bbfda8)
- ブロック [`00bbfda8`](#insn-00bbfda8) 範囲 `[['00bbfda8', '00bbfdb3']]`
  - `CONDITIONAL_JUMP` [`00bbfdb0`](#insn-00bbfdb0) → [`00bbfdf0`](#insn-00bbfdf0)
  - `FALL_THROUGH` [`00bbfdb0`](#insn-00bbfdb0) → [`00bbfdb4`](#insn-00bbfdb4)
- ブロック [`00bbfdb4`](#insn-00bbfdb4) 範囲 `[['00bbfdb4', '00bbfdcb']]`
  - `FALL_THROUGH` [`00bbfdc8`](#insn-00bbfdc8) → [`00bbfdcc`](#insn-00bbfdcc)
- ブロック [`00bbfdcc`](#insn-00bbfdcc) 範囲 `[['00bbfdcc', '00bbfde3']]`
  - `CONDITIONAL_JUMP` [`00bbfde0`](#insn-00bbfde0) → [`00bbfdcc`](#insn-00bbfdcc)
  - `FALL_THROUGH` [`00bbfde0`](#insn-00bbfde0) → [`00bbfde4`](#insn-00bbfde4)
- ブロック [`00bbfde4`](#insn-00bbfde4) 範囲 `[['00bbfde4', '00bbfdef']]`
  - `CONDITIONAL_JUMP` [`00bbfdec`](#insn-00bbfdec) → [`00bbfe0c`](#insn-00bbfe0c)
  - `FALL_THROUGH` [`00bbfdec`](#insn-00bbfdec) → [`00bbfdf0`](#insn-00bbfdf0)
- ブロック [`00bbfdf0`](#insn-00bbfdf0) 範囲 `[['00bbfdf0', '00bbfdf3']]`
  - `FALL_THROUGH` [`00bbfdf0`](#insn-00bbfdf0) → [`00bbfdf4`](#insn-00bbfdf4)
- ブロック [`00bbfdf4`](#insn-00bbfdf4) 範囲 `[['00bbfdf4', '00bbfdff']]`
  - `FALL_THROUGH` [`00bbfdfc`](#insn-00bbfdfc) → [`00bbfe00`](#insn-00bbfe00)
- ブロック [`00bbfe00`](#insn-00bbfe00) 範囲 `[['00bbfe00', '00bbfe03']]`
  - `CONDITIONAL_JUMP` [`00bbfe00`](#insn-00bbfe00) → [`00bbfdf4`](#insn-00bbfdf4)
  - `FALL_THROUGH` [`00bbfe00`](#insn-00bbfe00) → [`00bbfe04`](#insn-00bbfe04)
- ブロック [`00bbfe04`](#insn-00bbfe04) 範囲 `[['00bbfe04', '00bbfe07']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe04`](#insn-00bbfe04) → [`00bbfe0c`](#insn-00bbfe0c)
- ブロック [`00bbfe08`](#insn-00bbfe08) 範囲 `[['00bbfe08', '00bbfe0b']]`
  - `FALL_THROUGH` [`00bbfe08`](#insn-00bbfe08) → [`00bbfe0c`](#insn-00bbfe0c)
- ブロック [`00bbfe0c`](#insn-00bbfe0c) 範囲 `[['00bbfe0c', '00bbfe13']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe10`](#insn-00bbfe10) → [`00bbff18`](#insn-00bbff18)
- ブロック [`00bbfe14`](#insn-00bbfe14) 範囲 `[['00bbfe14', '00bbfe1b']]`
  - `CONDITIONAL_JUMP` [`00bbfe18`](#insn-00bbfe18) → [`00bbfe34`](#insn-00bbfe34)
  - `FALL_THROUGH` [`00bbfe18`](#insn-00bbfe18) → [`00bbfe1c`](#insn-00bbfe1c)
- ブロック [`00bbfe1c`](#insn-00bbfe1c) 範囲 `[['00bbfe1c', '00bbfe2b']]`
  - `CONDITIONAL_JUMP` [`00bbfe28`](#insn-00bbfe28) → [`00bbfe34`](#insn-00bbfe34)
  - `FALL_THROUGH` [`00bbfe28`](#insn-00bbfe28) → [`00bbfe2c`](#insn-00bbfe2c)
- ブロック [`00bbfe2c`](#insn-00bbfe2c) 範囲 `[['00bbfe2c', '00bbfe33']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe30`](#insn-00bbfe30) → [`00bbfe6c`](#insn-00bbfe6c)
- ブロック [`00bbfe34`](#insn-00bbfe34) 範囲 `[['00bbfe34', '00bbfe4b']]`
  - `FALL_THROUGH` [`00bbfe48`](#insn-00bbfe48) → [`00bbfe4c`](#insn-00bbfe4c)
- ブロック [`00bbfe4c`](#insn-00bbfe4c) 範囲 `[['00bbfe4c', '00bbfe4f']]`
  - `FALL_THROUGH` [`00bbfe4c`](#insn-00bbfe4c) → [`00bbfe50`](#insn-00bbfe50)
- ブロック [`00bbfe50`](#insn-00bbfe50) 範囲 `[['00bbfe50', '00bbfe63']]`
  - `CONDITIONAL_JUMP` [`00bbfe60`](#insn-00bbfe60) → [`00bbfe4c`](#insn-00bbfe4c)
  - `FALL_THROUGH` [`00bbfe60`](#insn-00bbfe60) → [`00bbfe64`](#insn-00bbfe64)
- ブロック [`00bbfe64`](#insn-00bbfe64) 範囲 `[['00bbfe64', '00bbfe6b']]`
  - `CONDITIONAL_JUMP` [`00bbfe68`](#insn-00bbfe68) → [`00bbfe7c`](#insn-00bbfe7c)
  - `FALL_THROUGH` [`00bbfe68`](#insn-00bbfe68) → [`00bbfe6c`](#insn-00bbfe6c)
- ブロック [`00bbfe6c`](#insn-00bbfe6c) 範囲 `[['00bbfe6c', '00bbfe7b']]`
  - `CONDITIONAL_JUMP` [`00bbfe78`](#insn-00bbfe78) → [`00bbfe6c`](#insn-00bbfe6c)
  - `FALL_THROUGH` [`00bbfe78`](#insn-00bbfe78) → [`00bbfe7c`](#insn-00bbfe7c)
- ブロック [`00bbfe7c`](#insn-00bbfe7c) 範囲 `[['00bbfe7c', '00bbfe83']]`
  - `CONDITIONAL_JUMP` [`00bbfe80`](#insn-00bbfe80) → [`00bbfea4`](#insn-00bbfea4)
  - `FALL_THROUGH` [`00bbfe80`](#insn-00bbfe80) → [`00bbfe84`](#insn-00bbfe84)
- ブロック [`00bbfe84`](#insn-00bbfe84) 範囲 `[['00bbfe84', '00bbfe93']]`
  - `CONDITIONAL_JUMP` [`00bbfe90`](#insn-00bbfe90) → [`00bbff14`](#insn-00bbff14)
  - `FALL_THROUGH` [`00bbfe90`](#insn-00bbfe90) → [`00bbfe94`](#insn-00bbfe94)
- ブロック [`00bbfe94`](#insn-00bbfe94) 範囲 `[['00bbfe94', '00bbfe9b']]`
  - `CONDITIONAL_JUMP` [`00bbfe98`](#insn-00bbfe98) → [`00bbfeac`](#insn-00bbfeac)
  - `FALL_THROUGH` [`00bbfe98`](#insn-00bbfe98) → [`00bbfe9c`](#insn-00bbfe9c)
- ブロック [`00bbfe9c`](#insn-00bbfe9c) 範囲 `[['00bbfe9c', '00bbfea3']]`
  - `UNCONDITIONAL_JUMP` [`00bbfea0`](#insn-00bbfea0) → [`00bbff00`](#insn-00bbff00)
- ブロック [`00bbfea4`](#insn-00bbfea4) 範囲 `[['00bbfea4', '00bbfeab']]`
  - `UNCONDITIONAL_JUMP` [`00bbfea8`](#insn-00bbfea8) → [`00bbff18`](#insn-00bbff18)
- ブロック [`00bbfeac`](#insn-00bbfeac) 範囲 `[['00bbfeac', '00bbfeb3']]`
  - `CONDITIONAL_JUMP` [`00bbfeb0`](#insn-00bbfeb0) → [`00bbfec8`](#insn-00bbfec8)
  - `FALL_THROUGH` [`00bbfeb0`](#insn-00bbfeb0) → [`00bbfeb4`](#insn-00bbfeb4)
- ブロック [`00bbfeb4`](#insn-00bbfeb4) 範囲 `[['00bbfeb4', '00bbfebf']]`
  - `CONDITIONAL_JUMP` [`00bbfebc`](#insn-00bbfebc) → [`00bbfec8`](#insn-00bbfec8)
  - `FALL_THROUGH` [`00bbfebc`](#insn-00bbfebc) → [`00bbfec0`](#insn-00bbfec0)
- ブロック [`00bbfec0`](#insn-00bbfec0) 範囲 `[['00bbfec0', '00bbfec7']]`
  - `UNCONDITIONAL_JUMP` [`00bbfec4`](#insn-00bbfec4) → [`00bbff00`](#insn-00bbff00)
- ブロック [`00bbfec8`](#insn-00bbfec8) 範囲 `[['00bbfec8', '00bbfedf']]`
  - `FALL_THROUGH` [`00bbfedc`](#insn-00bbfedc) → [`00bbfee0`](#insn-00bbfee0)
- ブロック [`00bbfee0`](#insn-00bbfee0) 範囲 `[['00bbfee0', '00bbfef7']]`
  - `CONDITIONAL_JUMP` [`00bbfef4`](#insn-00bbfef4) → [`00bbfee0`](#insn-00bbfee0)
  - `FALL_THROUGH` [`00bbfef4`](#insn-00bbfef4) → [`00bbfef8`](#insn-00bbfef8)
- ブロック [`00bbfef8`](#insn-00bbfef8) 範囲 `[['00bbfef8', '00bbfeff']]`
  - `CONDITIONAL_JUMP` [`00bbfefc`](#insn-00bbfefc) → [`00bbff10`](#insn-00bbff10)
  - `FALL_THROUGH` [`00bbfefc`](#insn-00bbfefc) → [`00bbff00`](#insn-00bbff00)
- ブロック [`00bbff00`](#insn-00bbff00) 範囲 `[['00bbff00', '00bbff0f']]`
  - `CONDITIONAL_JUMP` [`00bbff0c`](#insn-00bbff0c) → [`00bbff00`](#insn-00bbff00)
  - `FALL_THROUGH` [`00bbff0c`](#insn-00bbff0c) → [`00bbff10`](#insn-00bbff10)
- ブロック [`00bbff10`](#insn-00bbff10) 範囲 `[['00bbff10', '00bbff13']]`
  - `FALL_THROUGH` [`00bbff10`](#insn-00bbff10) → [`00bbff14`](#insn-00bbff14)
- ブロック [`00bbff14`](#insn-00bbff14) 範囲 `[['00bbff14', '00bbff17']]`
  - `FALL_THROUGH` [`00bbff14`](#insn-00bbff14) → [`00bbff18`](#insn-00bbff18)
- ブロック [`00bbff18`](#insn-00bbff18) 範囲 `[['00bbff18', '00bbff23']]`
  - `FALL_THROUGH` [`00bbff20`](#insn-00bbff20) → [`00bbff24`](#insn-00bbff24)
- ブロック [`00bbff24`](#insn-00bbff24) 範囲 `[['00bbff24', '00bbff27']]`
- ブロック [`00bbff28`](#insn-00bbff28) 範囲 `[['00bbff28', '00bbff2f']]`

## 命令位置別の参照

- [`00bbfcd0`](#insn-00bbfcd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcd4`](#insn-00bbfcd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcd8`](#insn-00bbfcd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd04`](#insn-00bbfd04) → [`00bbfd44`](#insn-00bbfd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd0c`](#insn-00bbfd0c) → [`00bbfd24`](#insn-00bbfd24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd14`](#insn-00bbfd14) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd24`](#insn-00bbfd24) → [`00bbff28`](#insn-00bbff28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd30`](#insn-00bbfd30) → [`00bbfd70`](#insn-00bbfd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd40`](#insn-00bbfd40) → [`00bbfd74`](#insn-00bbfd74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd5c`](#insn-00bbfd5c) → [`00bbfe7c`](#insn-00bbfe7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd64`](#insn-00bbfd64) → [`00bbfe14`](#insn-00bbfe14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd6c`](#insn-00bbfd6c) → [`00bbfe6c`](#insn-00bbfe6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd78`](#insn-00bbfd78) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd94`](#insn-00bbfd94) → [`00bbfe08`](#insn-00bbfe08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfdf0`](#insn-00bbfdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfda4`](#insn-00bbfda4) → [`00bbfdb4`](#insn-00bbfdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdb0`](#insn-00bbfdb0) → [`00bbfdf0`](#insn-00bbfdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfde0`](#insn-00bbfde0) → [`00bbfdcc`](#insn-00bbfdcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdec`](#insn-00bbfdec) → [`00bbfe0c`](#insn-00bbfe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe00`](#insn-00bbfe00) → [`00bbfdf4`](#insn-00bbfdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe04`](#insn-00bbfe04) → [`00bbfe0c`](#insn-00bbfe0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe10`](#insn-00bbfe10) → [`00bbff18`](#insn-00bbff18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe18`](#insn-00bbfe18) → [`00bbfe34`](#insn-00bbfe34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe28`](#insn-00bbfe28) → [`00bbfe34`](#insn-00bbfe34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe30`](#insn-00bbfe30) → [`00bbfe6c`](#insn-00bbfe6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe60`](#insn-00bbfe60) → [`00bbfe4c`](#insn-00bbfe4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe68`](#insn-00bbfe68) → [`00bbfe7c`](#insn-00bbfe7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe78`](#insn-00bbfe78) → [`00bbfe6c`](#insn-00bbfe6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe80`](#insn-00bbfe80) → [`00bbfea4`](#insn-00bbfea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe90`](#insn-00bbfe90) → [`00bbff14`](#insn-00bbff14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe98`](#insn-00bbfe98) → [`00bbfeac`](#insn-00bbfeac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfea0`](#insn-00bbfea0) → [`00bbff00`](#insn-00bbff00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfea8`](#insn-00bbfea8) → [`00bbff18`](#insn-00bbff18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfeb0`](#insn-00bbfeb0) → [`00bbfec8`](#insn-00bbfec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfebc`](#insn-00bbfebc) → [`00bbfec8`](#insn-00bbfec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfec4`](#insn-00bbfec4) → [`00bbff00`](#insn-00bbff00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfef4`](#insn-00bbfef4) → [`00bbfee0`](#insn-00bbfee0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfefc`](#insn-00bbfefc) → [`00bbff10`](#insn-00bbff10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff0c`](#insn-00bbff0c) → [`00bbff00`](#insn-00bbff00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff18`](#insn-00bbff18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff1c`](#insn-00bbff1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff2c`](#insn-00bbff2c) → [`00c5c040`](../00c5c/00c5c040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c040` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbfcd0`](#insn-00bbfcd0)

~~~json
{
  "source": "00bbfcd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcd4`](#insn-00bbfcd4)

~~~json
{
  "source": "00bbfcd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcd8`](#insn-00bbfcd8)

~~~json
{
  "source": "00bbfcd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd04`](#insn-00bbfd04)

~~~json
{
  "source": "00bbfd04",
  "target": "00bbfd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd0c`](#insn-00bbfd0c)

~~~json
{
  "source": "00bbfd0c",
  "target": "00bbfd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd14`](#insn-00bbfd14)

~~~json
{
  "source": "00bbfd14",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd24`](#insn-00bbfd24)

~~~json
{
  "source": "00bbfd24",
  "target": "00bbff28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd30`](#insn-00bbfd30)

~~~json
{
  "source": "00bbfd30",
  "target": "00bbfd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd40`](#insn-00bbfd40)

~~~json
{
  "source": "00bbfd40",
  "target": "00bbfd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd5c`](#insn-00bbfd5c)

~~~json
{
  "source": "00bbfd5c",
  "target": "00bbfe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd64`](#insn-00bbfd64)

~~~json
{
  "source": "00bbfd64",
  "target": "00bbfe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd6c`](#insn-00bbfd6c)

~~~json
{
  "source": "00bbfd6c",
  "target": "00bbfe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd78`](#insn-00bbfd78)

~~~json
{
  "source": "00bbfd78",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd94`](#insn-00bbfd94)

~~~json
{
  "source": "00bbfd94",
  "target": "00bbfe08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd9c`](#insn-00bbfd9c)

~~~json
{
  "source": "00bbfd9c",
  "target": "00bbfdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfda4`](#insn-00bbfda4)

~~~json
{
  "source": "00bbfda4",
  "target": "00bbfdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdb0`](#insn-00bbfdb0)

~~~json
{
  "source": "00bbfdb0",
  "target": "00bbfdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfde0`](#insn-00bbfde0)

~~~json
{
  "source": "00bbfde0",
  "target": "00bbfdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdec`](#insn-00bbfdec)

~~~json
{
  "source": "00bbfdec",
  "target": "00bbfe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe00`](#insn-00bbfe00)

~~~json
{
  "source": "00bbfe00",
  "target": "00bbfdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe04`](#insn-00bbfe04)

~~~json
{
  "source": "00bbfe04",
  "target": "00bbfe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe10`](#insn-00bbfe10)

~~~json
{
  "source": "00bbfe10",
  "target": "00bbff18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe18`](#insn-00bbfe18)

~~~json
{
  "source": "00bbfe18",
  "target": "00bbfe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe28`](#insn-00bbfe28)

~~~json
{
  "source": "00bbfe28",
  "target": "00bbfe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe30`](#insn-00bbfe30)

~~~json
{
  "source": "00bbfe30",
  "target": "00bbfe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe60`](#insn-00bbfe60)

~~~json
{
  "source": "00bbfe60",
  "target": "00bbfe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe68`](#insn-00bbfe68)

~~~json
{
  "source": "00bbfe68",
  "target": "00bbfe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe78`](#insn-00bbfe78)

~~~json
{
  "source": "00bbfe78",
  "target": "00bbfe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe80`](#insn-00bbfe80)

~~~json
{
  "source": "00bbfe80",
  "target": "00bbfea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe90`](#insn-00bbfe90)

~~~json
{
  "source": "00bbfe90",
  "target": "00bbff14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe98`](#insn-00bbfe98)

~~~json
{
  "source": "00bbfe98",
  "target": "00bbfeac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfea0`](#insn-00bbfea0)

~~~json
{
  "source": "00bbfea0",
  "target": "00bbff00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfea8`](#insn-00bbfea8)

~~~json
{
  "source": "00bbfea8",
  "target": "00bbff18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfeb0`](#insn-00bbfeb0)

~~~json
{
  "source": "00bbfeb0",
  "target": "00bbfec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfebc`](#insn-00bbfebc)

~~~json
{
  "source": "00bbfebc",
  "target": "00bbfec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfec4`](#insn-00bbfec4)

~~~json
{
  "source": "00bbfec4",
  "target": "00bbff00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfef4`](#insn-00bbfef4)

~~~json
{
  "source": "00bbfef4",
  "target": "00bbfee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfefc`](#insn-00bbfefc)

~~~json
{
  "source": "00bbfefc",
  "target": "00bbff10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff0c`](#insn-00bbff0c)

~~~json
{
  "source": "00bbff0c",
  "target": "00bbff00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff18`](#insn-00bbff18)

~~~json
{
  "source": "00bbff18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff1c`](#insn-00bbff1c)

~~~json
{
  "source": "00bbff1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff2c`](#insn-00bbff2c)

~~~json
{
  "source": "00bbff2c",
  "target": "00c5c040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
