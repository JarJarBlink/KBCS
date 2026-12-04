# 00ba6cac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ba6a28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6a28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-908e91a97413d73a4bb8102505ed70a1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ba6cac",
  "name": "_ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeE",
  "size": 732,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "71bf2f4c13367add986c170444c24c64109acb79279c44c0e10c6dda11330c34",
  "source_text_sha256": "71bf2f4c13367add986c170444c24c64109acb79279c44c0e10c6dda11330c34",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ba6cac",
        "00ba6f87"
      ]
    ],
    "bytes_sha256": "511c47e77290d4339232a5c09d04d705873bba4696555698e7c167374e9c447f",
    "instruction_count": 183,
    "instruction_bytes": 732,
    "body_bytes": 732,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e080](../00c5e/00c5e080.md)

## 呼び出し先

- [00c59210](../00c59/00c59210.md)
- [00c59380](../00c59/00c59380.md)
- [00c5dfc0](../00c5d/00c5dfc0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6166 bytes

~~~c

void _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeE
               (uint *param_1,uint *param_2,uint *param_3,long *param_4,long param_5,long param_6,
               uint *param_7)

{
  ulong uVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  long lVar7;
  bool bVar8;
  int iVar9;
  uint *puVar10;
  uint *puVar11;
  uint *puVar12;
  int *piVar13;
  uint *puVar14;
  long lVar15;
  int *piVar16;
  ulong uVar17;
  ulong uVar18;
  undefined8 uVar19;
  undefined8 uVar20;
  undefined8 uVar21;
  long local_70;
  long local_68;
  
                    /* try { // try from 00ba6cac to 00ca6cbb has its CatchHandler @ 00ba7288 */
  lVar7 = tpidr_el0;
  local_68 = *(long *)(lVar7 + 0x28);
                    /* try { // try from 00ba6cdc to 00ca6ce3 has its CatchHandler @ 00ba727c */
  if (param_5 <= param_6) {
    puVar11 = param_7;
    if (param_1 != param_2) {
      uVar17 = (long)param_2 + (-4 - (long)param_1);
      uVar1 = (uVar17 >> 2) + 1;
      puVar10 = param_7;
      puVar14 = param_1;
      if ((7 < uVar1) &&
         ((lVar15 = (uVar17 & 0xfffffffffffffffc) + 4, (uint *)((long)param_1 + lVar15) <= param_7
          || ((uint *)((long)param_7 + lVar15) <= param_1)))) {
        uVar18 = uVar1 & 0x7ffffffffffffff8;
        puVar10 = param_7 + 4;
                    /* try { // try from 00ba6ed0 to 00ca6ed7 has its CatchHandler @ 00ba72f4 */
        puVar11 = param_7 + uVar18;
        puVar14 = param_1 + 4;
        uVar17 = uVar18;
        do {
          puVar12 = puVar14 + -2;
          uVar19 = *(undefined8 *)(puVar14 + -4);
          uVar21 = *(undefined8 *)(puVar14 + 2);
          uVar20 = *(undefined8 *)puVar14;
          uVar17 = uVar17 - 8;
          puVar14 = puVar14 + 8;
          *(undefined8 *)(puVar10 + -2) = *(undefined8 *)puVar12;
          *(undefined8 *)(puVar10 + -4) = uVar19;
          *(undefined8 *)(puVar10 + 2) = uVar21;
          *(undefined8 *)puVar10 = uVar20;
          puVar10 = puVar10 + 8;
        } while (uVar17 != 0);
        puVar10 = puVar11;
        puVar14 = param_1 + uVar18;
        if (uVar1 == uVar18) goto LAB_00ba6f0c;
      }
      do {
        puVar12 = puVar14 + 1;
        puVar11 = puVar10 + 1;
        *puVar10 = *puVar14;
        puVar10 = puVar11;
        puVar14 = puVar12;
      } while (param_2 != puVar12);
    }
LAB_00ba6f0c:
    local_70 = *param_4;
                    /* try { // try from 00ba6f20 to 00ca6f2b has its CatchHandler @ 00ba731c */
    _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_
              (param_7,puVar11,param_2,param_3,param_1,&local_70);
    goto LAB_00ba6f2c;
  }
  if (param_2 == param_3) goto LAB_00ba6f2c;
                    /* try { // try from 00ba6d00 to 00ca6d13 has its CatchHandler @ 00ba72ec */
  uVar17 = (long)param_3 + (-4 - (long)param_2);
  uVar1 = (uVar17 >> 2) + 1;
  puVar11 = param_2;
  puVar10 = param_7;
                    /* try { // try from 00ba6d28 to 00ca6d2f has its CatchHandler @ 00ba7350 */
                    /* try { // try from 00ba6d34 to 00ca6d3f has its CatchHandler @ 00ba7348 */
                    /* try { // try from 00ba6d40 to 00ca6d4f has its CatchHandler @ 00ba7338 */
  if ((uVar1 < 8) ||
     ((lVar15 = (uVar17 & 0xfffffffffffffffc) + 4, param_7 < (uint *)((long)param_2 + lVar15) &&
      (param_2 < (uint *)((long)param_7 + lVar15))))) {
LAB_00ba6d84:
    do {
      puVar12 = puVar11 + 1;
      puVar14 = puVar10 + 1;
      *puVar10 = *puVar11;
      puVar11 = puVar12;
      puVar10 = puVar14;
    } while (param_3 != puVar12);
  }
  else {
    uVar18 = uVar1 & 0x7ffffffffffffff8;
                    /* try { // try from 00ba6d50 to 00ca6d63 has its CatchHandler @ 00ba7340 */
    puVar11 = param_7 + 4;
    puVar10 = param_2 + 4;
    uVar17 = uVar18;
    do {
      puVar14 = puVar10 + -2;
      uVar19 = *(undefined8 *)(puVar10 + -4);
      uVar21 = *(undefined8 *)(puVar10 + 2);
      uVar20 = *(undefined8 *)puVar10;
      uVar17 = uVar17 - 8;
      puVar10 = puVar10 + 8;
      *(undefined8 *)(puVar11 + -2) = *(undefined8 *)puVar14;
      *(undefined8 *)(puVar11 + -4) = uVar19;
      *(undefined8 *)(puVar11 + 2) = uVar21;
      *(undefined8 *)puVar11 = uVar20;
      puVar11 = puVar11 + 8;
    } while (uVar17 != 0);
    puVar11 = param_2 + uVar18;
    puVar10 = param_7 + uVar18;
    puVar14 = param_7 + uVar18;
    if (uVar1 != uVar18) goto LAB_00ba6d84;
  }
  while (puVar14 != param_7) {
    param_3 = param_3 + -1;
    if (param_2 == param_1) {
      lVar15 = 0;
      do {
        *(undefined4 *)((long)param_3 + lVar15) = *(undefined4 *)((long)puVar14 + lVar15 + -4);
        lVar15 = lVar15 + -4;
      } while ((long)param_7 - (long)puVar14 != lVar15);
      break;
    }
    uVar3 = param_2[-1];
    uVar4 = puVar14[-1];
    lVar15 = *(long *)(*param_4 + 0x38) + *(long *)(*param_4 + 0x28);
    piVar16 = (int *)(lVar15 - (ulong)uVar4);
    piVar13 = (int *)(lVar15 - (ulong)uVar3);
                    /* try { // try from 00ba6e0c to 00ca6e17 has its CatchHandler @ 00ba72fc */
    puVar11 = (uint *)((long)piVar16 + (ulong)*(ushort *)((long)piVar16 + (4 - (long)*piVar16)));
    puVar10 = (uint *)((long)piVar13 + (ulong)*(ushort *)((long)piVar13 + (4 - (long)*piVar13)));
    puVar11 = (uint *)((long)puVar11 + (ulong)*puVar11);
    puVar10 = (uint *)((long)puVar10 + (ulong)*puVar10);
    uVar5 = *puVar11;
    uVar6 = *puVar10;
    uVar2 = uVar6;
    if (uVar5 <= uVar6) {
      uVar2 = uVar5;
    }
    iVar9 = memcmp(puVar11 + 1,puVar10 + 1,(ulong)uVar2);
    bVar8 = uVar5 < uVar6;
    if (iVar9 != 0) {
      bVar8 = iVar9 < 0;
    }
    if (bVar8) {
      *param_3 = uVar3;
      param_2 = param_2 + -1;
    }
    else {
      *param_3 = uVar4;
      puVar14 = puVar14 + -1;
    }
  }
LAB_00ba6f2c:
  if (*(long *)(lVar7 + 0x28) != local_68) {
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
<a id="insn-00ba6cac"></a> `00ba6cac` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00ba6cb0"></a> `00ba6cb0` | `fc 6f 03 a9` | stp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba6cb4"></a> `00ba6cb4` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba6cb8"></a> `00ba6cb8` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba6cbc"></a> `00ba6cbc` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba6cc0"></a> `00ba6cc0` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ba6cc4"></a> `00ba6cc4` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ba6cc8"></a> `00ba6cc8` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00ba6ccc"></a> `00ba6ccc` | `e3 0b 00 f9` | str x3,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6cd0"></a> `00ba6cd0` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00ba6cd4"></a> `00ba6cd4` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba6cd8"></a> `00ba6cd8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6cdc"></a> `00ba6cdc` | `fa 03 06 aa` | mov x26,x6 | `FALL_THROUGH`
<a id="insn-00ba6ce0"></a> `00ba6ce0` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00ba6ce4"></a> `00ba6ce4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00ba6ce8"></a> `00ba6ce8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ba6cec"></a> `00ba6cec` | `9f 00 05 eb` | cmp x4,x5 | `FALL_THROUGH`
<a id="insn-00ba6cf0"></a> `00ba6cf0` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6cf4"></a> `00ba6cf4` | `cd 0b 00 54` | b.le 0x00ba6e6c | `CONDITIONAL_JUMP`
<a id="insn-00ba6cf8"></a> `00ba6cf8` | `bf 02 03 eb` | cmp x21,x3 | `FALL_THROUGH`
<a id="insn-00ba6cfc"></a> `00ba6cfc` | `80 11 00 54` | b.eq 0x00ba6f2c | `CONDITIONAL_JUMP`
<a id="insn-00ba6d00"></a> `00ba6d00` | `68 00 15 cb` | sub x8,x3,x21 | `FALL_THROUGH`
<a id="insn-00ba6d04"></a> `00ba6d04` | `0a 11 00 d1` | sub x10,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6d08"></a> `00ba6d08` | `48 fd 42 d3` | lsr x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00ba6d0c"></a> `00ba6d0c` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba6d10"></a> `00ba6d10` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00ba6d14"></a> `00ba6d14` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00ba6d18"></a> `00ba6d18` | `f8 03 1a aa` | mov x24,x26 | `FALL_THROUGH`
<a id="insn-00ba6d1c"></a> `00ba6d1c` | `49 03 00 54` | b.ls 0x00ba6d84 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d20"></a> `00ba6d20` | `48 f5 7e 92` | and x8,x10,#-0x4 | `FALL_THROUGH`
<a id="insn-00ba6d24"></a> `00ba6d24` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6d28"></a> `00ba6d28` | `aa 02 08 8b` | add x10,x21,x8 | `FALL_THROUGH`
<a id="insn-00ba6d2c"></a> `00ba6d2c` | `5f 01 1a eb` | cmp x10,x26 | `FALL_THROUGH`
<a id="insn-00ba6d30"></a> `00ba6d30` | `c9 00 00 54` | b.ls 0x00ba6d48 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d34"></a> `00ba6d34` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00ba6d38"></a> `00ba6d38` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00ba6d3c"></a> `00ba6d3c` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00ba6d40"></a> `00ba6d40` | `f8 03 1a aa` | mov x24,x26 | `FALL_THROUGH`
<a id="insn-00ba6d44"></a> `00ba6d44` | `08 02 00 54` | b.hi 0x00ba6d84 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d48"></a> `00ba6d48` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00ba6d4c"></a> `00ba6d4c` | `4c f5 7e d3` | lsl x12,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00ba6d50"></a> `00ba6d50` | `4b 43 00 91` | add x11,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00ba6d54"></a> `00ba6d54` | `a8 02 0c 8b` | add x8,x21,x12 | `FALL_THROUGH`
<a id="insn-00ba6d58"></a> `00ba6d58` | `58 03 0c 8b` | add x24,x26,x12 | `FALL_THROUGH`
<a id="insn-00ba6d5c"></a> `00ba6d5c` | `ac 42 00 91` | add x12,x21,#0x10 | `FALL_THROUGH`
<a id="insn-00ba6d60"></a> `00ba6d60` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00ba6d64"></a> `00ba6d64` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba6d68"></a> `00ba6d68` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00ba6d6c"></a> `00ba6d6c` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00ba6d70"></a> `00ba6d70` | `60 85 3f ad` | stp q0,q1,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba6d74"></a> `00ba6d74` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00ba6d78"></a> `00ba6d78` | `61 ff ff 54` | b.ne 0x00ba6d64 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d7c"></a> `00ba6d7c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ba6d80"></a> `00ba6d80` | `a0 00 00 54` | b.eq 0x00ba6d94 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d84"></a> `00ba6d84` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6d88"></a> `00ba6d88` | `7f 00 08 eb` | cmp x3,x8 | `FALL_THROUGH`
<a id="insn-00ba6d8c"></a> `00ba6d8c` | `09 47 00 b8` | str w9,[x24], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6d90"></a> `00ba6d90` | `a1 ff ff 54` | b.ne 0x00ba6d84 | `CONDITIONAL_JUMP`
<a id="insn-00ba6d94"></a> `00ba6d94` | `1f 03 1a eb` | cmp x24,x26 | `FALL_THROUGH`
<a id="insn-00ba6d98"></a> `00ba6d98` | `a0 0c 00 54` | b.eq 0x00ba6f2c | `CONDITIONAL_JUMP`
<a id="insn-00ba6d9c"></a> `00ba6d9c` | `79 10 00 d1` | sub x25,x3,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6da0"></a> `00ba6da0` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00ba6da4"></a> `00ba6da4` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00ba6da8"></a> `00ba6da8` | `21 01 00 54` | b.ne 0x00ba6dcc | `CONDITIONAL_JUMP`
<a id="insn-00ba6dac"></a> `00ba6dac` | `6d 00 00 14` | b 0x00ba6f60 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6db0"></a> `00ba6db0` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00ba6db4"></a> `00ba6db4` | `37 03 00 b9` | str w23,[x25] | `FALL_THROUGH`
<a id="insn-00ba6db8"></a> `00ba6db8` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-00ba6dbc"></a> `00ba6dbc` | `39 13 00 d1` | sub x25,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6dc0"></a> `00ba6dc0` | `60 0b 00 54` | b.eq 0x00ba6f2c | `CONDITIONAL_JUMP`
<a id="insn-00ba6dc4"></a> `00ba6dc4` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00ba6dc8"></a> `00ba6dc8` | `c0 0c 00 54` | b.eq 0x00ba6f60 | `CONDITIONAL_JUMP`
<a id="insn-00ba6dcc"></a> `00ba6dcc` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ba6dd0"></a> `00ba6dd0` | `fb 03 15 aa` | mov x27,x21 | `FALL_THROUGH`
<a id="insn-00ba6dd4"></a> `00ba6dd4` | `7c cf 5f b8` | ldr w28,[x27, #-0x4]! | `FALL_THROUGH`
<a id="insn-00ba6dd8"></a> `00ba6dd8` | `17 cf 5f b8` | ldr w23,[x24, #-0x4]! | `FALL_THROUGH`
<a id="insn-00ba6ddc"></a> `00ba6ddc` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6de0"></a> `00ba6de0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ba6de4"></a> `00ba6de4` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00ba6de8"></a> `00ba6de8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6dec"></a> `00ba6dec` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00ba6df0"></a> `00ba6df0` | `09 01 17 cb` | sub x9,x8,x23 | `FALL_THROUGH`
<a id="insn-00ba6df4"></a> `00ba6df4` | `08 01 1c cb` | sub x8,x8,x28 | `FALL_THROUGH`
<a id="insn-00ba6df8"></a> `00ba6df8` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00ba6dfc"></a> `00ba6dfc` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00ba6e00"></a> `00ba6e00` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba6e04"></a> `00ba6e04` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba6e08"></a> `00ba6e08` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00ba6e0c"></a> `00ba6e0c` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00ba6e10"></a> `00ba6e10` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba6e14"></a> `00ba6e14` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba6e18"></a> `00ba6e18` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00ba6e1c"></a> `00ba6e1c` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00ba6e20"></a> `00ba6e20` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba6e24"></a> `00ba6e24` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba6e28"></a> `00ba6e28` | `16 44 40 b8` | ldr w22,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6e2c"></a> `00ba6e2c` | `34 44 40 b8` | ldr w20,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6e30"></a> `00ba6e30` | `9f 02 16 6b` | cmp w20,w22 | `FALL_THROUGH`
<a id="insn-00ba6e34"></a> `00ba6e34` | `82 32 96 1a` | csel w2,w20,w22,cc | `FALL_THROUGH`
<a id="insn-00ba6e38"></a> `00ba6e38` | `52 c9 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6e3c"></a> `00ba6e3c` | `df 02 14 6b` | cmp w22,w20 | `FALL_THROUGH`
<a id="insn-00ba6e40"></a> `00ba6e40` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00ba6e44"></a> `00ba6e44` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00ba6e48"></a> `00ba6e48` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00ba6e4c"></a> `00ba6e4c` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00ba6e50"></a> `00ba6e50` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba6e54"></a> `00ba6e54` | `e1 fa ff 54` | b.ne 0x00ba6db0 | `CONDITIONAL_JUMP`
<a id="insn-00ba6e58"></a> `00ba6e58` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ba6e5c"></a> `00ba6e5c` | `3c 03 00 b9` | str w28,[x25] | `FALL_THROUGH`
<a id="insn-00ba6e60"></a> `00ba6e60` | `f5 03 1b aa` | mov x21,x27 | `FALL_THROUGH`
<a id="insn-00ba6e64"></a> `00ba6e64` | `f8 03 08 aa` | mov x24,x8 | `FALL_THROUGH`
<a id="insn-00ba6e68"></a> `00ba6e68` | `d4 ff ff 17` | b 0x00ba6db8 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6e6c"></a> `00ba6e6c` | `7f 02 15 eb` | cmp x19,x21 | `FALL_THROUGH`
<a id="insn-00ba6e70"></a> `00ba6e70` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00ba6e74"></a> `00ba6e74` | `c0 04 00 54` | b.eq 0x00ba6f0c | `CONDITIONAL_JUMP`
<a id="insn-00ba6e78"></a> `00ba6e78` | `a8 02 13 cb` | sub x8,x21,x19 | `FALL_THROUGH`
<a id="insn-00ba6e7c"></a> `00ba6e7c` | `0a 11 00 d1` | sub x10,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6e80"></a> `00ba6e80` | `48 fd 42 d3` | lsr x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00ba6e84"></a> `00ba6e84` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba6e88"></a> `00ba6e88` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00ba6e8c"></a> `00ba6e8c` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00ba6e90"></a> `00ba6e90` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00ba6e94"></a> `00ba6e94` | `49 03 00 54` | b.ls 0x00ba6efc | `CONDITIONAL_JUMP`
<a id="insn-00ba6e98"></a> `00ba6e98` | `48 f5 7e 92` | and x8,x10,#-0x4 | `FALL_THROUGH`
<a id="insn-00ba6e9c"></a> `00ba6e9c` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6ea0"></a> `00ba6ea0` | `6a 02 08 8b` | add x10,x19,x8 | `FALL_THROUGH`
<a id="insn-00ba6ea4"></a> `00ba6ea4` | `5f 01 1a eb` | cmp x10,x26 | `FALL_THROUGH`
<a id="insn-00ba6ea8"></a> `00ba6ea8` | `c9 00 00 54` | b.ls 0x00ba6ec0 | `CONDITIONAL_JUMP`
<a id="insn-00ba6eac"></a> `00ba6eac` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00ba6eb0"></a> `00ba6eb0` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-00ba6eb4"></a> `00ba6eb4` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00ba6eb8"></a> `00ba6eb8` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00ba6ebc"></a> `00ba6ebc` | `08 02 00 54` | b.hi 0x00ba6efc | `CONDITIONAL_JUMP`
<a id="insn-00ba6ec0"></a> `00ba6ec0` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00ba6ec4"></a> `00ba6ec4` | `4c f5 7e d3` | lsl x12,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00ba6ec8"></a> `00ba6ec8` | `4b 43 00 91` | add x11,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00ba6ecc"></a> `00ba6ecc` | `68 02 0c 8b` | add x8,x19,x12 | `FALL_THROUGH`
<a id="insn-00ba6ed0"></a> `00ba6ed0` | `41 03 0c 8b` | add x1,x26,x12 | `FALL_THROUGH`
<a id="insn-00ba6ed4"></a> `00ba6ed4` | `6c 42 00 91` | add x12,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00ba6ed8"></a> `00ba6ed8` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00ba6edc"></a> `00ba6edc` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba6ee0"></a> `00ba6ee0` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00ba6ee4"></a> `00ba6ee4` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00ba6ee8"></a> `00ba6ee8` | `60 85 3f ad` | stp q0,q1,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba6eec"></a> `00ba6eec` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00ba6ef0"></a> `00ba6ef0` | `61 ff ff 54` | b.ne 0x00ba6edc | `CONDITIONAL_JUMP`
<a id="insn-00ba6ef4"></a> `00ba6ef4` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ba6ef8"></a> `00ba6ef8` | `a0 00 00 54` | b.eq 0x00ba6f0c | `CONDITIONAL_JUMP`
<a id="insn-00ba6efc"></a> `00ba6efc` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6f00"></a> `00ba6f00` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00ba6f04"></a> `00ba6f04` | `29 44 00 b8` | str w9,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba6f08"></a> `00ba6f08` | `a1 ff ff 54` | b.ne 0x00ba6efc | `CONDITIONAL_JUMP`
<a id="insn-00ba6f0c"></a> `00ba6f0c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6f10"></a> `00ba6f10` | `e5 83 00 91` | add x5,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00ba6f14"></a> `00ba6f14` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ba6f18"></a> `00ba6f18` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00ba6f1c"></a> `00ba6f1c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ba6f20"></a> `00ba6f20` | `e4 03 13 aa` | mov x4,x19 | `FALL_THROUGH`
<a id="insn-00ba6f24"></a> `00ba6f24` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba6f28"></a> `00ba6f28` | `26 dc 02 94` | bl 0x00c5dfc0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6f2c"></a> `00ba6f2c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba6f30"></a> `00ba6f30` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6f34"></a> `00ba6f34` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6f38"></a> `00ba6f38` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ba6f3c"></a> `00ba6f3c` | `41 02 00 54` | b.ne 0x00ba6f84 | `CONDITIONAL_JUMP`
<a id="insn-00ba6f40"></a> `00ba6f40` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ba6f44"></a> `00ba6f44` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ba6f48"></a> `00ba6f48` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba6f4c"></a> `00ba6f4c` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba6f50"></a> `00ba6f50` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba6f54"></a> `00ba6f54` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba6f58"></a> `00ba6f58` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00ba6f5c"></a> `00ba6f5c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ba6f60"></a> `00ba6f60` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00ba6f64"></a> `00ba6f64` | `49 03 18 cb` | sub x9,x26,x24 | `FALL_THROUGH`
<a id="insn-00ba6f68"></a> `00ba6f68` | `0a 13 00 d1` | sub x10,x24,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6f6c"></a> `00ba6f6c` | `4b 69 68 b8` | ldr w11,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba6f70"></a> `00ba6f70` | `2b 6b 28 b8` | str w11,[x25, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba6f74"></a> `00ba6f74` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba6f78"></a> `00ba6f78` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00ba6f7c"></a> `00ba6f7c` | `81 ff ff 54` | b.ne 0x00ba6f6c | `CONDITIONAL_JUMP`
<a id="insn-00ba6f80"></a> `00ba6f80` | `eb ff ff 17` | b 0x00ba6f2c | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6f84"></a> `00ba6f84` | `a3 c8 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ba6cac`](#insn-00ba6cac) 範囲 `[['00ba6cac', '00ba6cdb']]`
  - `FALL_THROUGH` [`00ba6cd8`](#insn-00ba6cd8) → [`00ba6cdc`](#insn-00ba6cdc)
- ブロック [`00ba6cdc`](#insn-00ba6cdc) 範囲 `[['00ba6cdc', '00ba6cf7']]`
  - `CONDITIONAL_JUMP` [`00ba6cf4`](#insn-00ba6cf4) → [`00ba6e6c`](#insn-00ba6e6c)
  - `FALL_THROUGH` [`00ba6cf4`](#insn-00ba6cf4) → [`00ba6cf8`](#insn-00ba6cf8)
- ブロック [`00ba6cf8`](#insn-00ba6cf8) 範囲 `[['00ba6cf8', '00ba6cff']]`
  - `CONDITIONAL_JUMP` [`00ba6cfc`](#insn-00ba6cfc) → [`00ba6f2c`](#insn-00ba6f2c)
  - `FALL_THROUGH` [`00ba6cfc`](#insn-00ba6cfc) → [`00ba6d00`](#insn-00ba6d00)
- ブロック [`00ba6d00`](#insn-00ba6d00) 範囲 `[['00ba6d00', '00ba6d1f']]`
  - `CONDITIONAL_JUMP` [`00ba6d1c`](#insn-00ba6d1c) → [`00ba6d84`](#insn-00ba6d84)
  - `FALL_THROUGH` [`00ba6d1c`](#insn-00ba6d1c) → [`00ba6d20`](#insn-00ba6d20)
- ブロック [`00ba6d20`](#insn-00ba6d20) 範囲 `[['00ba6d20', '00ba6d27']]`
  - `FALL_THROUGH` [`00ba6d24`](#insn-00ba6d24) → [`00ba6d28`](#insn-00ba6d28)
- ブロック [`00ba6d28`](#insn-00ba6d28) 範囲 `[['00ba6d28', '00ba6d33']]`
  - `CONDITIONAL_JUMP` [`00ba6d30`](#insn-00ba6d30) → [`00ba6d48`](#insn-00ba6d48)
  - `FALL_THROUGH` [`00ba6d30`](#insn-00ba6d30) → [`00ba6d34`](#insn-00ba6d34)
- ブロック [`00ba6d34`](#insn-00ba6d34) 範囲 `[['00ba6d34', '00ba6d3f']]`
  - `FALL_THROUGH` [`00ba6d3c`](#insn-00ba6d3c) → [`00ba6d40`](#insn-00ba6d40)
- ブロック [`00ba6d40`](#insn-00ba6d40) 範囲 `[['00ba6d40', '00ba6d47']]`
  - `CONDITIONAL_JUMP` [`00ba6d44`](#insn-00ba6d44) → [`00ba6d84`](#insn-00ba6d84)
  - `FALL_THROUGH` [`00ba6d44`](#insn-00ba6d44) → [`00ba6d48`](#insn-00ba6d48)
- ブロック [`00ba6d48`](#insn-00ba6d48) 範囲 `[['00ba6d48', '00ba6d4f']]`
  - `FALL_THROUGH` [`00ba6d4c`](#insn-00ba6d4c) → [`00ba6d50`](#insn-00ba6d50)
- ブロック [`00ba6d50`](#insn-00ba6d50) 範囲 `[['00ba6d50', '00ba6d63']]`
  - `FALL_THROUGH` [`00ba6d60`](#insn-00ba6d60) → [`00ba6d64`](#insn-00ba6d64)
- ブロック [`00ba6d64`](#insn-00ba6d64) 範囲 `[['00ba6d64', '00ba6d7b']]`
  - `CONDITIONAL_JUMP` [`00ba6d78`](#insn-00ba6d78) → [`00ba6d64`](#insn-00ba6d64)
  - `FALL_THROUGH` [`00ba6d78`](#insn-00ba6d78) → [`00ba6d7c`](#insn-00ba6d7c)
- ブロック [`00ba6d7c`](#insn-00ba6d7c) 範囲 `[['00ba6d7c', '00ba6d83']]`
  - `CONDITIONAL_JUMP` [`00ba6d80`](#insn-00ba6d80) → [`00ba6d94`](#insn-00ba6d94)
  - `FALL_THROUGH` [`00ba6d80`](#insn-00ba6d80) → [`00ba6d84`](#insn-00ba6d84)
- ブロック [`00ba6d84`](#insn-00ba6d84) 範囲 `[['00ba6d84', '00ba6d93']]`
  - `CONDITIONAL_JUMP` [`00ba6d90`](#insn-00ba6d90) → [`00ba6d84`](#insn-00ba6d84)
  - `FALL_THROUGH` [`00ba6d90`](#insn-00ba6d90) → [`00ba6d94`](#insn-00ba6d94)
- ブロック [`00ba6d94`](#insn-00ba6d94) 範囲 `[['00ba6d94', '00ba6d9b']]`
  - `CONDITIONAL_JUMP` [`00ba6d98`](#insn-00ba6d98) → [`00ba6f2c`](#insn-00ba6f2c)
  - `FALL_THROUGH` [`00ba6d98`](#insn-00ba6d98) → [`00ba6d9c`](#insn-00ba6d9c)
- ブロック [`00ba6d9c`](#insn-00ba6d9c) 範囲 `[['00ba6d9c', '00ba6dab']]`
  - `CONDITIONAL_JUMP` [`00ba6da8`](#insn-00ba6da8) → [`00ba6dcc`](#insn-00ba6dcc)
  - `FALL_THROUGH` [`00ba6da8`](#insn-00ba6da8) → [`00ba6dac`](#insn-00ba6dac)
- ブロック [`00ba6dac`](#insn-00ba6dac) 範囲 `[['00ba6dac', '00ba6daf']]`
  - `UNCONDITIONAL_JUMP` [`00ba6dac`](#insn-00ba6dac) → [`00ba6f60`](#insn-00ba6f60)
- ブロック [`00ba6db0`](#insn-00ba6db0) 範囲 `[['00ba6db0', '00ba6db7']]`
  - `FALL_THROUGH` [`00ba6db4`](#insn-00ba6db4) → [`00ba6db8`](#insn-00ba6db8)
- ブロック [`00ba6db8`](#insn-00ba6db8) 範囲 `[['00ba6db8', '00ba6dc3']]`
  - `CONDITIONAL_JUMP` [`00ba6dc0`](#insn-00ba6dc0) → [`00ba6f2c`](#insn-00ba6f2c)
  - `FALL_THROUGH` [`00ba6dc0`](#insn-00ba6dc0) → [`00ba6dc4`](#insn-00ba6dc4)
- ブロック [`00ba6dc4`](#insn-00ba6dc4) 範囲 `[['00ba6dc4', '00ba6dcb']]`
  - `CONDITIONAL_JUMP` [`00ba6dc8`](#insn-00ba6dc8) → [`00ba6f60`](#insn-00ba6f60)
  - `FALL_THROUGH` [`00ba6dc8`](#insn-00ba6dc8) → [`00ba6dcc`](#insn-00ba6dcc)
- ブロック [`00ba6dcc`](#insn-00ba6dcc) 範囲 `[['00ba6dcc', '00ba6e0b']]`
  - `FALL_THROUGH` [`00ba6e08`](#insn-00ba6e08) → [`00ba6e0c`](#insn-00ba6e0c)
- ブロック [`00ba6e0c`](#insn-00ba6e0c) 範囲 `[['00ba6e0c', '00ba6e57']]`
  - `CONDITIONAL_JUMP` [`00ba6e54`](#insn-00ba6e54) → [`00ba6db0`](#insn-00ba6db0)
  - `FALL_THROUGH` [`00ba6e54`](#insn-00ba6e54) → [`00ba6e58`](#insn-00ba6e58)
- ブロック [`00ba6e58`](#insn-00ba6e58) 範囲 `[['00ba6e58', '00ba6e6b']]`
  - `UNCONDITIONAL_JUMP` [`00ba6e68`](#insn-00ba6e68) → [`00ba6db8`](#insn-00ba6db8)
- ブロック [`00ba6e6c`](#insn-00ba6e6c) 範囲 `[['00ba6e6c', '00ba6e77']]`
  - `CONDITIONAL_JUMP` [`00ba6e74`](#insn-00ba6e74) → [`00ba6f0c`](#insn-00ba6f0c)
  - `FALL_THROUGH` [`00ba6e74`](#insn-00ba6e74) → [`00ba6e78`](#insn-00ba6e78)
- ブロック [`00ba6e78`](#insn-00ba6e78) 範囲 `[['00ba6e78', '00ba6e97']]`
  - `CONDITIONAL_JUMP` [`00ba6e94`](#insn-00ba6e94) → [`00ba6efc`](#insn-00ba6efc)
  - `FALL_THROUGH` [`00ba6e94`](#insn-00ba6e94) → [`00ba6e98`](#insn-00ba6e98)
- ブロック [`00ba6e98`](#insn-00ba6e98) 範囲 `[['00ba6e98', '00ba6eab']]`
  - `CONDITIONAL_JUMP` [`00ba6ea8`](#insn-00ba6ea8) → [`00ba6ec0`](#insn-00ba6ec0)
  - `FALL_THROUGH` [`00ba6ea8`](#insn-00ba6ea8) → [`00ba6eac`](#insn-00ba6eac)
- ブロック [`00ba6eac`](#insn-00ba6eac) 範囲 `[['00ba6eac', '00ba6ebf']]`
  - `CONDITIONAL_JUMP` [`00ba6ebc`](#insn-00ba6ebc) → [`00ba6efc`](#insn-00ba6efc)
  - `FALL_THROUGH` [`00ba6ebc`](#insn-00ba6ebc) → [`00ba6ec0`](#insn-00ba6ec0)
- ブロック [`00ba6ec0`](#insn-00ba6ec0) 範囲 `[['00ba6ec0', '00ba6ecf']]`
  - `FALL_THROUGH` [`00ba6ecc`](#insn-00ba6ecc) → [`00ba6ed0`](#insn-00ba6ed0)
- ブロック [`00ba6ed0`](#insn-00ba6ed0) 範囲 `[['00ba6ed0', '00ba6edb']]`
  - `FALL_THROUGH` [`00ba6ed8`](#insn-00ba6ed8) → [`00ba6edc`](#insn-00ba6edc)
- ブロック [`00ba6edc`](#insn-00ba6edc) 範囲 `[['00ba6edc', '00ba6ef3']]`
  - `CONDITIONAL_JUMP` [`00ba6ef0`](#insn-00ba6ef0) → [`00ba6edc`](#insn-00ba6edc)
  - `FALL_THROUGH` [`00ba6ef0`](#insn-00ba6ef0) → [`00ba6ef4`](#insn-00ba6ef4)
- ブロック [`00ba6ef4`](#insn-00ba6ef4) 範囲 `[['00ba6ef4', '00ba6efb']]`
  - `CONDITIONAL_JUMP` [`00ba6ef8`](#insn-00ba6ef8) → [`00ba6f0c`](#insn-00ba6f0c)
  - `FALL_THROUGH` [`00ba6ef8`](#insn-00ba6ef8) → [`00ba6efc`](#insn-00ba6efc)
- ブロック [`00ba6efc`](#insn-00ba6efc) 範囲 `[['00ba6efc', '00ba6f0b']]`
  - `CONDITIONAL_JUMP` [`00ba6f08`](#insn-00ba6f08) → [`00ba6efc`](#insn-00ba6efc)
  - `FALL_THROUGH` [`00ba6f08`](#insn-00ba6f08) → [`00ba6f0c`](#insn-00ba6f0c)
- ブロック [`00ba6f0c`](#insn-00ba6f0c) 範囲 `[['00ba6f0c', '00ba6f1f']]`
  - `FALL_THROUGH` [`00ba6f1c`](#insn-00ba6f1c) → [`00ba6f20`](#insn-00ba6f20)
- ブロック [`00ba6f20`](#insn-00ba6f20) 範囲 `[['00ba6f20', '00ba6f2b']]`
  - `FALL_THROUGH` [`00ba6f28`](#insn-00ba6f28) → [`00ba6f2c`](#insn-00ba6f2c)
- ブロック [`00ba6f2c`](#insn-00ba6f2c) 範囲 `[['00ba6f2c', '00ba6f3f']]`
  - `CONDITIONAL_JUMP` [`00ba6f3c`](#insn-00ba6f3c) → [`00ba6f84`](#insn-00ba6f84)
  - `FALL_THROUGH` [`00ba6f3c`](#insn-00ba6f3c) → [`00ba6f40`](#insn-00ba6f40)
- ブロック [`00ba6f40`](#insn-00ba6f40) 範囲 `[['00ba6f40', '00ba6f5f']]`
- ブロック [`00ba6f60`](#insn-00ba6f60) 範囲 `[['00ba6f60', '00ba6f6b']]`
  - `FALL_THROUGH` [`00ba6f68`](#insn-00ba6f68) → [`00ba6f6c`](#insn-00ba6f6c)
- ブロック [`00ba6f6c`](#insn-00ba6f6c) 範囲 `[['00ba6f6c', '00ba6f7f']]`
  - `CONDITIONAL_JUMP` [`00ba6f7c`](#insn-00ba6f7c) → [`00ba6f6c`](#insn-00ba6f6c)
  - `FALL_THROUGH` [`00ba6f7c`](#insn-00ba6f7c) → [`00ba6f80`](#insn-00ba6f80)
- ブロック [`00ba6f80`](#insn-00ba6f80) 範囲 `[['00ba6f80', '00ba6f83']]`
  - `UNCONDITIONAL_JUMP` [`00ba6f80`](#insn-00ba6f80) → [`00ba6f2c`](#insn-00ba6f2c)
- ブロック [`00ba6f84`](#insn-00ba6f84) 範囲 `[['00ba6f84', '00ba6f87']]`

## 命令位置別の参照

- [`00ba6cb0`](#insn-00ba6cb0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cb4`](#insn-00ba6cb4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cb8`](#insn-00ba6cb8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cbc`](#insn-00ba6cbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cc0`](#insn-00ba6cc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cc4`](#insn-00ba6cc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ccc`](#insn-00ba6ccc) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cd4`](#insn-00ba6cd4) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cf0`](#insn-00ba6cf0) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cf4`](#insn-00ba6cf4) → [`00ba6e6c`](#insn-00ba6e6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6cfc`](#insn-00ba6cfc) → [`00ba6f2c`](#insn-00ba6f2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d1c`](#insn-00ba6d1c) → [`00ba6d84`](#insn-00ba6d84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d30`](#insn-00ba6d30) → [`00ba6d48`](#insn-00ba6d48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d44`](#insn-00ba6d44) → [`00ba6d84`](#insn-00ba6d84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d78`](#insn-00ba6d78) → [`00ba6d64`](#insn-00ba6d64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d80`](#insn-00ba6d80) → [`00ba6d94`](#insn-00ba6d94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d90`](#insn-00ba6d90) → [`00ba6d84`](#insn-00ba6d84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6d98`](#insn-00ba6d98) → [`00ba6f2c`](#insn-00ba6f2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6da8`](#insn-00ba6da8) → [`00ba6dcc`](#insn-00ba6dcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6dac`](#insn-00ba6dac) → [`00ba6f60`](#insn-00ba6f60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6dc0`](#insn-00ba6dc0) → [`00ba6f2c`](#insn-00ba6f2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6dc8`](#insn-00ba6dc8) → [`00ba6f60`](#insn-00ba6f60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6dcc`](#insn-00ba6dcc) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ddc`](#insn-00ba6ddc) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e38`](#insn-00ba6e38) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e54`](#insn-00ba6e54) → [`00ba6db0`](#insn-00ba6db0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e58`](#insn-00ba6e58) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e68`](#insn-00ba6e68) → [`00ba6db8`](#insn-00ba6db8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e74`](#insn-00ba6e74) → [`00ba6f0c`](#insn-00ba6f0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e94`](#insn-00ba6e94) → [`00ba6efc`](#insn-00ba6efc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ea8`](#insn-00ba6ea8) → [`00ba6ec0`](#insn-00ba6ec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ebc`](#insn-00ba6ebc) → [`00ba6efc`](#insn-00ba6efc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ef0`](#insn-00ba6ef0) → [`00ba6edc`](#insn-00ba6edc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ef8`](#insn-00ba6ef8) → [`00ba6f0c`](#insn-00ba6f0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f08`](#insn-00ba6f08) → [`00ba6efc`](#insn-00ba6efc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f0c`](#insn-00ba6f0c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f24`](#insn-00ba6f24) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f28`](#insn-00ba6f28) → [`00c5dfc0`](../00c5d/00c5dfc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dfc0` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f2c`](#insn-00ba6f2c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f34`](#insn-00ba6f34) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f3c`](#insn-00ba6f3c) → [`00ba6f84`](#insn-00ba6f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f40`](#insn-00ba6f40) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f44`](#insn-00ba6f44) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f48`](#insn-00ba6f48) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f4c`](#insn-00ba6f4c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f50`](#insn-00ba6f50) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f54`](#insn-00ba6f54) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f7c`](#insn-00ba6f7c) → [`00ba6f6c`](#insn-00ba6f6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f80`](#insn-00ba6f80) → [`00ba6f2c`](#insn-00ba6f2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f84`](#insn-00ba6f84) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ba6cb0`](#insn-00ba6cb0)

~~~json
{
  "source": "00ba6cb0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cb4`](#insn-00ba6cb4)

~~~json
{
  "source": "00ba6cb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cb8`](#insn-00ba6cb8)

~~~json
{
  "source": "00ba6cb8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cbc`](#insn-00ba6cbc)

~~~json
{
  "source": "00ba6cbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cc0`](#insn-00ba6cc0)

~~~json
{
  "source": "00ba6cc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cc4`](#insn-00ba6cc4)

~~~json
{
  "source": "00ba6cc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ccc`](#insn-00ba6ccc)

~~~json
{
  "source": "00ba6ccc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cd4`](#insn-00ba6cd4)

~~~json
{
  "source": "00ba6cd4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cf0`](#insn-00ba6cf0)

~~~json
{
  "source": "00ba6cf0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cf4`](#insn-00ba6cf4)

~~~json
{
  "source": "00ba6cf4",
  "target": "00ba6e6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6cfc`](#insn-00ba6cfc)

~~~json
{
  "source": "00ba6cfc",
  "target": "00ba6f2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d1c`](#insn-00ba6d1c)

~~~json
{
  "source": "00ba6d1c",
  "target": "00ba6d84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d30`](#insn-00ba6d30)

~~~json
{
  "source": "00ba6d30",
  "target": "00ba6d48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d44`](#insn-00ba6d44)

~~~json
{
  "source": "00ba6d44",
  "target": "00ba6d84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d78`](#insn-00ba6d78)

~~~json
{
  "source": "00ba6d78",
  "target": "00ba6d64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d80`](#insn-00ba6d80)

~~~json
{
  "source": "00ba6d80",
  "target": "00ba6d94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d90`](#insn-00ba6d90)

~~~json
{
  "source": "00ba6d90",
  "target": "00ba6d84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6d98`](#insn-00ba6d98)

~~~json
{
  "source": "00ba6d98",
  "target": "00ba6f2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6da8`](#insn-00ba6da8)

~~~json
{
  "source": "00ba6da8",
  "target": "00ba6dcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6dac`](#insn-00ba6dac)

~~~json
{
  "source": "00ba6dac",
  "target": "00ba6f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6dc0`](#insn-00ba6dc0)

~~~json
{
  "source": "00ba6dc0",
  "target": "00ba6f2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6dc8`](#insn-00ba6dc8)

~~~json
{
  "source": "00ba6dc8",
  "target": "00ba6f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6dcc`](#insn-00ba6dcc)

~~~json
{
  "source": "00ba6dcc",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ddc`](#insn-00ba6ddc)

~~~json
{
  "source": "00ba6ddc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e38`](#insn-00ba6e38)

~~~json
{
  "source": "00ba6e38",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6e54`](#insn-00ba6e54)

~~~json
{
  "source": "00ba6e54",
  "target": "00ba6db0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e58`](#insn-00ba6e58)

~~~json
{
  "source": "00ba6e58",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e68`](#insn-00ba6e68)

~~~json
{
  "source": "00ba6e68",
  "target": "00ba6db8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e74`](#insn-00ba6e74)

~~~json
{
  "source": "00ba6e74",
  "target": "00ba6f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e94`](#insn-00ba6e94)

~~~json
{
  "source": "00ba6e94",
  "target": "00ba6efc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ea8`](#insn-00ba6ea8)

~~~json
{
  "source": "00ba6ea8",
  "target": "00ba6ec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ebc`](#insn-00ba6ebc)

~~~json
{
  "source": "00ba6ebc",
  "target": "00ba6efc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ef0`](#insn-00ba6ef0)

~~~json
{
  "source": "00ba6ef0",
  "target": "00ba6edc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ef8`](#insn-00ba6ef8)

~~~json
{
  "source": "00ba6ef8",
  "target": "00ba6f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f08`](#insn-00ba6f08)

~~~json
{
  "source": "00ba6f08",
  "target": "00ba6efc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f0c`](#insn-00ba6f0c)

~~~json
{
  "source": "00ba6f0c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f24`](#insn-00ba6f24)

~~~json
{
  "source": "00ba6f24",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f28`](#insn-00ba6f28)

~~~json
{
  "source": "00ba6f28",
  "target": "00c5dfc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6f2c`](#insn-00ba6f2c)

~~~json
{
  "source": "00ba6f2c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f34`](#insn-00ba6f34)

~~~json
{
  "source": "00ba6f34",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f3c`](#insn-00ba6f3c)

~~~json
{
  "source": "00ba6f3c",
  "target": "00ba6f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f40`](#insn-00ba6f40)

~~~json
{
  "source": "00ba6f40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f44`](#insn-00ba6f44)

~~~json
{
  "source": "00ba6f44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f48`](#insn-00ba6f48)

~~~json
{
  "source": "00ba6f48",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f4c`](#insn-00ba6f4c)

~~~json
{
  "source": "00ba6f4c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f50`](#insn-00ba6f50)

~~~json
{
  "source": "00ba6f50",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f54`](#insn-00ba6f54)

~~~json
{
  "source": "00ba6f54",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f7c`](#insn-00ba6f7c)

~~~json
{
  "source": "00ba6f7c",
  "target": "00ba6f6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f80`](#insn-00ba6f80)

~~~json
{
  "source": "00ba6f80",
  "target": "00ba6f2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f84`](#insn-00ba6f84)

~~~json
{
  "source": "00ba6f84",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
