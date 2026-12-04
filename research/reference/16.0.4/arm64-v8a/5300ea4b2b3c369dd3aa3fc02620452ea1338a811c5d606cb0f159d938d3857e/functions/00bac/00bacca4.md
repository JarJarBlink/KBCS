# 00bacca4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00baca20`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00baca20.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-f174a411a037e124e1d270d9cda02828)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bacca4",
  "name": "_ZNSt6__ndk16vectorIN11flatbuffers5ValueENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJS2_EEEvDpOT_",
  "size": 356,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f84700e26277644add477d5ec740f491f5e8e83c3d86521f15bc0e104e5fc11",
  "source_text_sha256": "9f84700e26277644add477d5ec740f491f5e8e83c3d86521f15bc0e104e5fc11",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bacca4",
        "00bace07"
      ]
    ],
    "bytes_sha256": "3b21bc4e3d9440304a5111f47b6bbea768a289293db1de0c0def4c5656409941",
    "instruction_count": 89,
    "instruction_bytes": 356,
    "body_bytes": 356,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e330](../00c5e/00c5e330.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c5c470](../00c5c/00c5c470.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5818 bytes

~~~c

void _ZNSt6__ndk16vectorIN11flatbuffers5ValueENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJS2_EEEvDpOT_
               (long *param_1,undefined8 *param_2)

{
  undefined8 *puVar1;
  void *pvVar2;
  undefined8 *puVar3;
  long lVar4;
  ulong uVar5;
  void *pvVar6;
  long lVar7;
  void *__ptr;
  long lVar8;
  ulong uVar9;
  undefined8 uVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  
                    /* catch() { ... } // from try @ 00bac758 with catch @ 00bacca8 */
                    /* catch() { ... } // from try @ 00bac72c with catch @ 00baccb8 */
                    /* catch() { ... } // from try @ 00bac708 with catch @ 00baccbc */
  lVar8 = param_1[1] - *param_1 >> 6;
  uVar9 = lVar8 + 1;
  if (uVar9 >> 0x3a != 0) {
LAB_00bacd00:
                    /* WARNING: Subroutine does not return */
    abort();
  }
                    /* catch() { ... } // from try @ 00baca74 with catch @ 00bacccc */
                    /* catch() { ... } // from try @ 00baca50 with catch @ 00baccd0 */
  lVar4 = param_1[2] - *param_1;
                    /* catch() { ... } // from try @ 00baca24 with catch @ 00bacce0 */
                    /* catch() { ... } // from try @ 00bac6dc with catch @ 00bacce4 */
  if ((ulong)(lVar4 >> 6) < 0x1ffffffffffffff) {
                    /* catch() { ... } // from try @ 00bac6b8 with catch @ 00bacce8 */
    uVar5 = lVar4 >> 5;
    if (uVar9 <= uVar5) {
      uVar9 = uVar5;
    }
    if (uVar9 == 0) {
      lVar4 = 0;
      goto LAB_00bacd10;
    }
                    /* catch() { ... } // from try @ 00bac68c with catch @ 00baccf8 */
                    /* catch() { ... } // from try @ 00baca04 with catch @ 00baccfc */
    if (uVar9 >> 0x3a != 0) goto LAB_00bacd00;
  }
  else {
    uVar9 = 0x3ffffffffffffff;
  }
                    /* catch() { ... } // from try @ 00bac9d8 with catch @ 00bacd0c */
  lVar4 = _Znwm(uVar9 << 6);
LAB_00bacd10:
                    /* catch() { ... } // from try @ 00bac9b4 with catch @ 00bacd10 */
  uVar10 = *param_2;
  uVar12 = param_2[3];
  uVar11 = param_2[2];
  puVar3 = (undefined8 *)(lVar4 + lVar8 * 0x40);
  puVar1 = puVar3 + 8;
  puVar3[1] = param_2[1];
  *puVar3 = uVar10;
  puVar3[3] = uVar12;
  puVar3[2] = uVar11;
                    /* catch() { ... } // from try @ 00bac66c with catch @ 00bacd20 */
  uVar11 = param_2[5];
  uVar10 = param_2[4];
  puVar3[6] = param_2[6];
  puVar3[5] = uVar11;
  puVar3[4] = uVar10;
                    /* catch() { ... } // from try @ 00bac640 with catch @ 00bacd30 */
                    /* catch() { ... } // from try @ 00bac61c with catch @ 00bacd34 */
  param_2[5] = 0;
  param_2[6] = 0;
  param_2[4] = 0;
  *(undefined2 *)(puVar3 + 7) = *(undefined2 *)(param_2 + 7);
  pvVar6 = (void *)*param_1;
  pvVar2 = (void *)param_1[1];
                    /* catch() { ... } // from try @ 00bac988 with catch @ 00bacd44 */
                    /* catch() { ... } // from try @ 00bac968 with catch @ 00bacd48 */
  __ptr = pvVar6;
  if (pvVar2 != pvVar6) {
    lVar8 = 0;
    do {
                    /* catch() { ... } // from try @ 00bac5f0 with catch @ 00bacd58 */
                    /* catch() { ... } // from try @ 00bac5d0 with catch @ 00bacd5c */
      uVar10 = *(undefined8 *)((long)pvVar2 + lVar8 + -0x40);
      uVar12 = *(undefined8 *)((long)pvVar2 + lVar8 + -0x28);
      uVar11 = *(undefined8 *)((long)pvVar2 + lVar8 + -0x30);
      lVar7 = lVar8 + -0x40;
                    /* catch() { ... } // from try @ 00bac948 with catch @ 00bacd6c */
      *(undefined8 *)((long)puVar3 + lVar8 + -0x38) = *(undefined8 *)((long)pvVar2 + lVar8 + -0x38);
      *(undefined8 *)((long)puVar3 + lVar8 + -0x40) = uVar10;
      *(undefined8 *)((long)puVar3 + lVar8 + -0x28) = uVar12;
      *(undefined8 *)((long)puVar3 + lVar8 + -0x30) = uVar11;
      uVar11 = *(undefined8 *)((long)pvVar2 + lVar8 + -0x18);
      uVar10 = *(undefined8 *)((long)pvVar2 + lVar8 + -0x20);
      *(undefined8 *)((long)puVar3 + lVar8 + -0x10) = *(undefined8 *)((long)pvVar2 + lVar8 + -0x10);
      *(undefined8 *)((long)puVar3 + lVar8 + -0x18) = uVar11;
      *(undefined8 *)((long)puVar3 + lVar8 + -0x20) = uVar10;
      *(undefined8 *)((long)pvVar2 + lVar8 + -0x18) = 0;
      *(undefined8 *)((long)pvVar2 + lVar8 + -0x10) = 0;
      *(undefined8 *)((long)pvVar2 + lVar8 + -0x20) = 0;
                    /* catch() { ... } // from try @ 00bac934 with catch @ 00bacd8c */
      *(undefined2 *)((long)puVar3 + lVar8 + -8) = *(undefined2 *)((long)pvVar2 + lVar8 + -8);
      lVar8 = lVar7;
                    /* catch() { ... } // from try @ 00bac910 with catch @ 00bacd90 */
    } while ((long)pvVar6 - (long)pvVar2 != lVar7);
                    /* catch() { ... } // from try @ 00bac5b0 with catch @ 00bacd94 */
    pvVar6 = (void *)param_1[1];
    puVar3 = (undefined8 *)((long)puVar3 + lVar7);
    __ptr = (void *)*param_1;
  }
  *param_1 = (long)puVar3;
  param_1[1] = (long)puVar1;
  param_1[2] = lVar4 + uVar9 * 0x40;
  while (pvVar2 = pvVar6, pvVar2 != __ptr) {
    pvVar6 = (void *)((long)pvVar2 + -0x40);
    if ((*(byte *)((long)pvVar2 + -0x20) & 1) != 0) {
                    /* catch() { ... } // from try @ 00bac42c with catch @ 00bacde4 */
                    /* catch() { ... } // from try @ 00bac40c with catch @ 00bacde8 */
      _ZdlPv(*(void **)((long)pvVar2 + -0x10));
    }
  }
                    /* catch() { ... } // from try @ 00bac59c with catch @ 00bacdb4 */
  if (__ptr != (void *)0x0) {
                    /* catch() { ... } // from try @ 00bac578 with catch @ 00bacdb8 */
                    /* catch() { ... } // from try @ 00babe70 with catch @ 00bacdc8 */
    _ZdlPv(__ptr);
    return;
  }
                    /* catch() { ... } // from try @ 00bac120 with catch @ 00bacdf8 */
                    /* catch() { ... } // from try @ 00bac104 with catch @ 00bacdfc */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bacca4"></a> `00bacca4` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bacca8"></a> `00bacca8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baccac"></a> `00baccac` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baccb0"></a> `00baccb0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00baccb4"></a> `00baccb4` | `09 20 40 a9` | ldp x9,x8,[x0] | `FALL_THROUGH`
<a id="insn-00baccb8"></a> `00baccb8` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00baccbc"></a> `00baccbc` | `15 fd 46 93` | asr x21,x8,#0x6 | `FALL_THROUGH`
<a id="insn-00baccc0"></a> `00baccc0` | `a8 06 00 91` | add x8,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00baccc4"></a> `00baccc4` | `0a fd 7a d3` | lsr x10,x8,#0x3a | `FALL_THROUGH`
<a id="insn-00baccc8"></a> `00baccc8` | `ca 01 00 b5` | cbnz x10,0x00bacd00 | `CONDITIONAL_JUMP`
<a id="insn-00bacccc"></a> `00bacccc` | `0a 08 40 f9` | ldr x10,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00baccd0"></a> `00baccd0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baccd4"></a> `00baccd4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00baccd8"></a> `00baccd8` | `49 01 09 cb` | sub x9,x10,x9 | `FALL_THROUGH`
<a id="insn-00baccdc"></a> `00baccdc` | `ea df 7f b2` | orr x10,xzr,#0x1fffffffffffffe | `FALL_THROUGH`
<a id="insn-00bacce0"></a> `00bacce0` | `5f 19 89 eb` | cmp x10,x9, ASR #0x6 | `FALL_THROUGH`
<a id="insn-00bacce4"></a> `00bacce4` | `03 01 00 54` | b.cc 0x00bacd04 | `CONDITIONAL_JUMP`
<a id="insn-00bacce8"></a> `00bacce8` | `29 fd 45 93` | asr x9,x9,#0x5 | `FALL_THROUGH`
<a id="insn-00baccec"></a> `00baccec` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00baccf0"></a> `00baccf0` | `16 31 89 9a` | csel x22,x8,x9,cc | `FALL_THROUGH`
<a id="insn-00baccf4"></a> `00baccf4` | `76 08 00 b4` | cbz x22,0x00bace00 | `CONDITIONAL_JUMP`
<a id="insn-00baccf8"></a> `00baccf8` | `c8 fe 7a d3` | lsr x8,x22,#0x3a | `FALL_THROUGH`
<a id="insn-00baccfc"></a> `00baccfc` | `68 00 00 b4` | cbz x8,0x00bacd08 | `CONDITIONAL_JUMP`
<a id="insn-00bacd00"></a> `00bacd00` | `dc bd 02 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00bacd04"></a> `00bacd04` | `16 80 ff 92` | mov x22,#0x3ffffffffffffff | `FALL_THROUGH`
<a id="insn-00bacd08"></a> `00bacd08` | `c0 e6 7a d3` | lsl x0,x22,#0x6 | `FALL_THROUGH`
<a id="insn-00bacd0c"></a> `00bacd0c` | `2d b1 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bacd10"></a> `00bacd10` | `80 06 40 ad` | ldp q0,q1,[x20] | `FALL_THROUGH`
<a id="insn-00bacd14"></a> `00bacd14` | `08 18 15 8b` | add x8,x0,x21, LSL #0x6 | `FALL_THROUGH`
<a id="insn-00bacd18"></a> `00bacd18` | `0a 01 01 91` | add x10,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bacd1c"></a> `00bacd1c` | `00 05 00 ad` | stp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-00bacd20"></a> `00bacd20` | `89 1a 40 f9` | ldr x9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bacd24"></a> `00bacd24` | `80 0a c0 3d` | ldr q0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00bacd28"></a> `00bacd28` | `09 19 00 f9` | str x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bacd2c"></a> `00bacd2c` | `00 09 80 3d` | str q0,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bacd30"></a> `00bacd30` | `89 72 40 79` | ldrh w9,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bacd34"></a> `00bacd34` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bacd38"></a> `00bacd38` | `9f 12 00 f9` | str xzr,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00bacd3c"></a> `00bacd3c` | `09 71 00 79` | strh w9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bacd40"></a> `00bacd40` | `6b 36 40 a9` | ldp x11,x13,[x19] | `FALL_THROUGH`
<a id="insn-00bacd44"></a> `00bacd44` | `09 18 16 8b` | add x9,x0,x22, LSL #0x6 | `FALL_THROUGH`
<a id="insn-00bacd48"></a> `00bacd48` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bacd4c"></a> `00bacd4c` | `a0 02 00 54` | b.eq 0x00bacda0 | `CONDITIONAL_JUMP`
<a id="insn-00bacd50"></a> `00bacd50` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-00bacd54"></a> `00bacd54` | `6b 01 0d cb` | sub x11,x11,x13 | `FALL_THROUGH`
<a id="insn-00bacd58"></a> `00bacd58` | `ae 01 0c 8b` | add x14,x13,x12 | `FALL_THROUGH`
<a id="insn-00bacd5c"></a> `00bacd5c` | `c0 05 7e ad` | ldp q0,q1,[x14, #-0x40] | `FALL_THROUGH`
<a id="insn-00bacd60"></a> `00bacd60` | `0f 01 0c 8b` | add x15,x8,x12 | `FALL_THROUGH`
<a id="insn-00bacd64"></a> `00bacd64` | `8c 01 01 d1` | sub x12,x12,#0x40 | `FALL_THROUGH`
<a id="insn-00bacd68"></a> `00bacd68` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bacd6c"></a> `00bacd6c` | `e0 05 3e ad` | stp q0,q1,[x15, #-0x40] | `FALL_THROUGH`
<a id="insn-00bacd70"></a> `00bacd70` | `d0 01 5f f8` | ldur x16,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-00bacd74"></a> `00bacd74` | `c0 01 de 3c` | ldur q0,[x14, #-0x20] | `FALL_THROUGH`
<a id="insn-00bacd78"></a> `00bacd78` | `f0 01 1f f8` | stur x16,[x15, #-0x10] | `FALL_THROUGH`
<a id="insn-00bacd7c"></a> `00bacd7c` | `e0 01 9e 3c` | stur q0,[x15, #-0x20] | `FALL_THROUGH`
<a id="insn-00bacd80"></a> `00bacd80` | `d0 81 5f 78` | ldurh w16,[x14, #-0x8] | `FALL_THROUGH`
<a id="insn-00bacd84"></a> `00bacd84` | `df fd 3e a9` | stp xzr,xzr,[x14, #-0x18] | `FALL_THROUGH`
<a id="insn-00bacd88"></a> `00bacd88` | `df 01 1e f8` | stur xzr,[x14, #-0x20] | `FALL_THROUGH`
<a id="insn-00bacd8c"></a> `00bacd8c` | `f0 81 1f 78` | sturh w16,[x15, #-0x8] | `FALL_THROUGH`
<a id="insn-00bacd90"></a> `00bacd90` | `41 fe ff 54` | b.ne 0x00bacd58 | `CONDITIONAL_JUMP`
<a id="insn-00bacd94"></a> `00bacd94` | `74 2e 40 a9` | ldp x20,x11,[x19] | `FALL_THROUGH`
<a id="insn-00bacd98"></a> `00bacd98` | `08 01 0c 8b` | add x8,x8,x12 | `FALL_THROUGH`
<a id="insn-00bacd9c"></a> `00bacd9c` | `02 00 00 14` | b 0x00bacda4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bacda0"></a> `00bacda0` | `f4 03 0b aa` | mov x20,x11 | `FALL_THROUGH`
<a id="insn-00bacda4"></a> `00bacda4` | `7f 01 14 eb` | cmp x11,x20 | `FALL_THROUGH`
<a id="insn-00bacda8"></a> `00bacda8` | `68 2a 00 a9` | stp x8,x10,[x19] | `FALL_THROUGH`
<a id="insn-00bacdac"></a> `00bacdac` | `69 0a 00 f9` | str x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bacdb0"></a> `00bacdb0` | `41 01 00 54` | b.ne 0x00bacdd8 | `CONDITIONAL_JUMP`
<a id="insn-00bacdb4"></a> `00bacdb4` | `f4 01 00 b4` | cbz x20,0x00bacdf0 | `CONDITIONAL_JUMP`
<a id="insn-00bacdb8"></a> `00bacdb8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bacdbc"></a> `00bacdbc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bacdc0"></a> `00bacdc0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bacdc4"></a> `00bacdc4` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bacdc8"></a> `00bacdc8` | `06 b1 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bacdcc"></a> `00bacdcc` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bacdd0"></a> `00bacdd0` | `eb 03 13 aa` | mov x11,x19 | `FALL_THROUGH`
<a id="insn-00bacdd4"></a> `00bacdd4` | `00 ff ff 54` | b.eq 0x00bacdb4 | `CONDITIONAL_JUMP`
<a id="insn-00bacdd8"></a> `00bacdd8` | `68 01 5e 38` | ldurb w8,[x11, #-0x20] | `FALL_THROUGH`
<a id="insn-00bacddc"></a> `00bacddc` | `73 01 01 d1` | sub x19,x11,#0x40 | `FALL_THROUGH`
<a id="insn-00bacde0"></a> `00bacde0` | `68 ff 07 36` | tbz w8,#0x0,0x00bacdcc | `CONDITIONAL_JUMP`
<a id="insn-00bacde4"></a> `00bacde4` | `60 01 5f f8` | ldur x0,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00bacde8"></a> `00bacde8` | `fe b0 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bacdec"></a> `00bacdec` | `f8 ff ff 17` | b 0x00bacdcc | `UNCONDITIONAL_JUMP`
<a id="insn-00bacdf0"></a> `00bacdf0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bacdf4"></a> `00bacdf4` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bacdf8"></a> `00bacdf8` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bacdfc"></a> `00bacdfc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bace00"></a> `00bace00` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bace04"></a> `00bace04` | `c3 ff ff 17` | b 0x00bacd10 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bacca4`](#insn-00bacca4) 範囲 `[['00bacca4', '00bacca7']]`
  - `FALL_THROUGH` [`00bacca4`](#insn-00bacca4) → [`00bacca8`](#insn-00bacca8)
- ブロック [`00bacca8`](#insn-00bacca8) 範囲 `[['00bacca8', '00baccb7']]`
  - `FALL_THROUGH` [`00baccb4`](#insn-00baccb4) → [`00baccb8`](#insn-00baccb8)
- ブロック [`00baccb8`](#insn-00baccb8) 範囲 `[['00baccb8', '00baccbb']]`
  - `FALL_THROUGH` [`00baccb8`](#insn-00baccb8) → [`00baccbc`](#insn-00baccbc)
- ブロック [`00baccbc`](#insn-00baccbc) 範囲 `[['00baccbc', '00bacccb']]`
  - `CONDITIONAL_JUMP` [`00baccc8`](#insn-00baccc8) → [`00bacd00`](#insn-00bacd00)
  - `FALL_THROUGH` [`00baccc8`](#insn-00baccc8) → [`00bacccc`](#insn-00bacccc)
- ブロック [`00bacccc`](#insn-00bacccc) 範囲 `[['00bacccc', '00bacccf']]`
  - `FALL_THROUGH` [`00bacccc`](#insn-00bacccc) → [`00baccd0`](#insn-00baccd0)
- ブロック [`00baccd0`](#insn-00baccd0) 範囲 `[['00baccd0', '00baccdf']]`
  - `FALL_THROUGH` [`00baccdc`](#insn-00baccdc) → [`00bacce0`](#insn-00bacce0)
- ブロック [`00bacce0`](#insn-00bacce0) 範囲 `[['00bacce0', '00bacce3']]`
  - `FALL_THROUGH` [`00bacce0`](#insn-00bacce0) → [`00bacce4`](#insn-00bacce4)
- ブロック [`00bacce4`](#insn-00bacce4) 範囲 `[['00bacce4', '00bacce7']]`
  - `CONDITIONAL_JUMP` [`00bacce4`](#insn-00bacce4) → [`00bacd04`](#insn-00bacd04)
  - `FALL_THROUGH` [`00bacce4`](#insn-00bacce4) → [`00bacce8`](#insn-00bacce8)
- ブロック [`00bacce8`](#insn-00bacce8) 範囲 `[['00bacce8', '00baccf7']]`
  - `CONDITIONAL_JUMP` [`00baccf4`](#insn-00baccf4) → [`00bace00`](#insn-00bace00)
  - `FALL_THROUGH` [`00baccf4`](#insn-00baccf4) → [`00baccf8`](#insn-00baccf8)
- ブロック [`00baccf8`](#insn-00baccf8) 範囲 `[['00baccf8', '00baccfb']]`
  - `FALL_THROUGH` [`00baccf8`](#insn-00baccf8) → [`00baccfc`](#insn-00baccfc)
- ブロック [`00baccfc`](#insn-00baccfc) 範囲 `[['00baccfc', '00baccff']]`
  - `CONDITIONAL_JUMP` [`00baccfc`](#insn-00baccfc) → [`00bacd08`](#insn-00bacd08)
  - `FALL_THROUGH` [`00baccfc`](#insn-00baccfc) → [`00bacd00`](#insn-00bacd00)
- ブロック [`00bacd00`](#insn-00bacd00) 範囲 `[['00bacd00', '00bacd03']]`
- ブロック [`00bacd04`](#insn-00bacd04) 範囲 `[['00bacd04', '00bacd07']]`
  - `FALL_THROUGH` [`00bacd04`](#insn-00bacd04) → [`00bacd08`](#insn-00bacd08)
- ブロック [`00bacd08`](#insn-00bacd08) 範囲 `[['00bacd08', '00bacd0b']]`
  - `FALL_THROUGH` [`00bacd08`](#insn-00bacd08) → [`00bacd0c`](#insn-00bacd0c)
- ブロック [`00bacd0c`](#insn-00bacd0c) 範囲 `[['00bacd0c', '00bacd0f']]`
  - `FALL_THROUGH` [`00bacd0c`](#insn-00bacd0c) → [`00bacd10`](#insn-00bacd10)
- ブロック [`00bacd10`](#insn-00bacd10) 範囲 `[['00bacd10', '00bacd1f']]`
  - `FALL_THROUGH` [`00bacd1c`](#insn-00bacd1c) → [`00bacd20`](#insn-00bacd20)
- ブロック [`00bacd20`](#insn-00bacd20) 範囲 `[['00bacd20', '00bacd2f']]`
  - `FALL_THROUGH` [`00bacd2c`](#insn-00bacd2c) → [`00bacd30`](#insn-00bacd30)
- ブロック [`00bacd30`](#insn-00bacd30) 範囲 `[['00bacd30', '00bacd33']]`
  - `FALL_THROUGH` [`00bacd30`](#insn-00bacd30) → [`00bacd34`](#insn-00bacd34)
- ブロック [`00bacd34`](#insn-00bacd34) 範囲 `[['00bacd34', '00bacd43']]`
  - `FALL_THROUGH` [`00bacd40`](#insn-00bacd40) → [`00bacd44`](#insn-00bacd44)
- ブロック [`00bacd44`](#insn-00bacd44) 範囲 `[['00bacd44', '00bacd47']]`
  - `FALL_THROUGH` [`00bacd44`](#insn-00bacd44) → [`00bacd48`](#insn-00bacd48)
- ブロック [`00bacd48`](#insn-00bacd48) 範囲 `[['00bacd48', '00bacd4f']]`
  - `CONDITIONAL_JUMP` [`00bacd4c`](#insn-00bacd4c) → [`00bacda0`](#insn-00bacda0)
  - `FALL_THROUGH` [`00bacd4c`](#insn-00bacd4c) → [`00bacd50`](#insn-00bacd50)
- ブロック [`00bacd50`](#insn-00bacd50) 範囲 `[['00bacd50', '00bacd57']]`
  - `FALL_THROUGH` [`00bacd54`](#insn-00bacd54) → [`00bacd58`](#insn-00bacd58)
- ブロック [`00bacd58`](#insn-00bacd58) 範囲 `[['00bacd58', '00bacd5b']]`
  - `FALL_THROUGH` [`00bacd58`](#insn-00bacd58) → [`00bacd5c`](#insn-00bacd5c)
- ブロック [`00bacd5c`](#insn-00bacd5c) 範囲 `[['00bacd5c', '00bacd6b']]`
  - `FALL_THROUGH` [`00bacd68`](#insn-00bacd68) → [`00bacd6c`](#insn-00bacd6c)
- ブロック [`00bacd6c`](#insn-00bacd6c) 範囲 `[['00bacd6c', '00bacd8b']]`
  - `FALL_THROUGH` [`00bacd88`](#insn-00bacd88) → [`00bacd8c`](#insn-00bacd8c)
- ブロック [`00bacd8c`](#insn-00bacd8c) 範囲 `[['00bacd8c', '00bacd8f']]`
  - `FALL_THROUGH` [`00bacd8c`](#insn-00bacd8c) → [`00bacd90`](#insn-00bacd90)
- ブロック [`00bacd90`](#insn-00bacd90) 範囲 `[['00bacd90', '00bacd93']]`
  - `CONDITIONAL_JUMP` [`00bacd90`](#insn-00bacd90) → [`00bacd58`](#insn-00bacd58)
  - `FALL_THROUGH` [`00bacd90`](#insn-00bacd90) → [`00bacd94`](#insn-00bacd94)
- ブロック [`00bacd94`](#insn-00bacd94) 範囲 `[['00bacd94', '00bacd9f']]`
  - `UNCONDITIONAL_JUMP` [`00bacd9c`](#insn-00bacd9c) → [`00bacda4`](#insn-00bacda4)
- ブロック [`00bacda0`](#insn-00bacda0) 範囲 `[['00bacda0', '00bacda3']]`
  - `FALL_THROUGH` [`00bacda0`](#insn-00bacda0) → [`00bacda4`](#insn-00bacda4)
- ブロック [`00bacda4`](#insn-00bacda4) 範囲 `[['00bacda4', '00bacdb3']]`
  - `CONDITIONAL_JUMP` [`00bacdb0`](#insn-00bacdb0) → [`00bacdd8`](#insn-00bacdd8)
  - `FALL_THROUGH` [`00bacdb0`](#insn-00bacdb0) → [`00bacdb4`](#insn-00bacdb4)
- ブロック [`00bacdb4`](#insn-00bacdb4) 範囲 `[['00bacdb4', '00bacdb7']]`
  - `CONDITIONAL_JUMP` [`00bacdb4`](#insn-00bacdb4) → [`00bacdf0`](#insn-00bacdf0)
  - `FALL_THROUGH` [`00bacdb4`](#insn-00bacdb4) → [`00bacdb8`](#insn-00bacdb8)
- ブロック [`00bacdb8`](#insn-00bacdb8) 範囲 `[['00bacdb8', '00bacdc7']]`
  - `FALL_THROUGH` [`00bacdc4`](#insn-00bacdc4) → [`00bacdc8`](#insn-00bacdc8)
- ブロック [`00bacdc8`](#insn-00bacdc8) 範囲 `[['00bacdc8', '00bacdcb']]`
- ブロック [`00bacdcc`](#insn-00bacdcc) 範囲 `[['00bacdcc', '00bacdd7']]`
  - `CONDITIONAL_JUMP` [`00bacdd4`](#insn-00bacdd4) → [`00bacdb4`](#insn-00bacdb4)
  - `FALL_THROUGH` [`00bacdd4`](#insn-00bacdd4) → [`00bacdd8`](#insn-00bacdd8)
- ブロック [`00bacdd8`](#insn-00bacdd8) 範囲 `[['00bacdd8', '00bacde3']]`
  - `CONDITIONAL_JUMP` [`00bacde0`](#insn-00bacde0) → [`00bacdcc`](#insn-00bacdcc)
  - `FALL_THROUGH` [`00bacde0`](#insn-00bacde0) → [`00bacde4`](#insn-00bacde4)
- ブロック [`00bacde4`](#insn-00bacde4) 範囲 `[['00bacde4', '00bacde7']]`
  - `FALL_THROUGH` [`00bacde4`](#insn-00bacde4) → [`00bacde8`](#insn-00bacde8)
- ブロック [`00bacde8`](#insn-00bacde8) 範囲 `[['00bacde8', '00bacdef']]`
  - `UNCONDITIONAL_JUMP` [`00bacdec`](#insn-00bacdec) → [`00bacdcc`](#insn-00bacdcc)
- ブロック [`00bacdf0`](#insn-00bacdf0) 範囲 `[['00bacdf0', '00bacdf7']]`
  - `FALL_THROUGH` [`00bacdf4`](#insn-00bacdf4) → [`00bacdf8`](#insn-00bacdf8)
- ブロック [`00bacdf8`](#insn-00bacdf8) 範囲 `[['00bacdf8', '00bacdfb']]`
  - `FALL_THROUGH` [`00bacdf8`](#insn-00bacdf8) → [`00bacdfc`](#insn-00bacdfc)
- ブロック [`00bacdfc`](#insn-00bacdfc) 範囲 `[['00bacdfc', '00bacdff']]`
- ブロック [`00bace00`](#insn-00bace00) 範囲 `[['00bace00', '00bace07']]`
  - `UNCONDITIONAL_JUMP` [`00bace04`](#insn-00bace04) → [`00bacd10`](#insn-00bacd10)

## 命令位置別の参照

- [`00bacca4`](#insn-00bacca4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacca8`](#insn-00bacca8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baccac`](#insn-00baccac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baccc8`](#insn-00baccc8) → [`00bacd00`](#insn-00bacd00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacce4`](#insn-00bacce4) → [`00bacd04`](#insn-00bacd04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baccf4`](#insn-00baccf4) → [`00bace00`](#insn-00bace00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baccfc`](#insn-00baccfc) → [`00bacd08`](#insn-00bacd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacd00`](#insn-00bacd00) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00bacd0c`](#insn-00bacd0c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bacd4c`](#insn-00bacd4c) → [`00bacda0`](#insn-00bacda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacd90`](#insn-00bacd90) → [`00bacd58`](#insn-00bacd58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacd9c`](#insn-00bacd9c) → [`00bacda4`](#insn-00bacda4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdb0`](#insn-00bacdb0) → [`00bacdd8`](#insn-00bacdd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdb4`](#insn-00bacdb4) → [`00bacdf0`](#insn-00bacdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdbc`](#insn-00bacdbc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdc0`](#insn-00bacdc0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdc8`](#insn-00bacdc8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bacdd4`](#insn-00bacdd4) → [`00bacdb4`](#insn-00bacdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacde0`](#insn-00bacde0) → [`00bacdcc`](#insn-00bacdcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacde8`](#insn-00bacde8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bacdec`](#insn-00bacdec) → [`00bacdcc`](#insn-00bacdcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdf0`](#insn-00bacdf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacdf4`](#insn-00bacdf4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bace04`](#insn-00bace04) → [`00bacd10`](#insn-00bacd10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bacca4`](#insn-00bacca4)

~~~json
{
  "source": "00bacca4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacca8`](#insn-00bacca8)

~~~json
{
  "source": "00bacca8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baccac`](#insn-00baccac)

~~~json
{
  "source": "00baccac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baccc8`](#insn-00baccc8)

~~~json
{
  "source": "00baccc8",
  "target": "00bacd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacce4`](#insn-00bacce4)

~~~json
{
  "source": "00bacce4",
  "target": "00bacd04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baccf4`](#insn-00baccf4)

~~~json
{
  "source": "00baccf4",
  "target": "00bace00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baccfc`](#insn-00baccfc)

~~~json
{
  "source": "00baccfc",
  "target": "00bacd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacd00`](#insn-00bacd00)

~~~json
{
  "source": "00bacd00",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacd0c`](#insn-00bacd0c)

~~~json
{
  "source": "00bacd0c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacd4c`](#insn-00bacd4c)

~~~json
{
  "source": "00bacd4c",
  "target": "00bacda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacd90`](#insn-00bacd90)

~~~json
{
  "source": "00bacd90",
  "target": "00bacd58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacd9c`](#insn-00bacd9c)

~~~json
{
  "source": "00bacd9c",
  "target": "00bacda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdb0`](#insn-00bacdb0)

~~~json
{
  "source": "00bacdb0",
  "target": "00bacdd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdb4`](#insn-00bacdb4)

~~~json
{
  "source": "00bacdb4",
  "target": "00bacdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdbc`](#insn-00bacdbc)

~~~json
{
  "source": "00bacdbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdc0`](#insn-00bacdc0)

~~~json
{
  "source": "00bacdc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdc8`](#insn-00bacdc8)

~~~json
{
  "source": "00bacdc8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacdd4`](#insn-00bacdd4)

~~~json
{
  "source": "00bacdd4",
  "target": "00bacdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacde0`](#insn-00bacde0)

~~~json
{
  "source": "00bacde0",
  "target": "00bacdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacde8`](#insn-00bacde8)

~~~json
{
  "source": "00bacde8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacdec`](#insn-00bacdec)

~~~json
{
  "source": "00bacdec",
  "target": "00bacdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdf0`](#insn-00bacdf0)

~~~json
{
  "source": "00bacdf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacdf4`](#insn-00bacdf4)

~~~json
{
  "source": "00bacdf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bace04`](#insn-00bace04)

~~~json
{
  "source": "00bace04",
  "target": "00bacd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
