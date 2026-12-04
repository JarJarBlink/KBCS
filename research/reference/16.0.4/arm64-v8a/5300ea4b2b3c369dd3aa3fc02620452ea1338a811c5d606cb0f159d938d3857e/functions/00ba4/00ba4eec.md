# 00ba4eec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ba4c68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4c68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-4e9c76db3e84824a08c296c21e3869c4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ba4eec",
  "name": "_ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE",
  "size": 940,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "35523263dfe96a7090120ac6e4db5323c06c624648b1e6fb0e7a74db599b7785",
  "source_text_sha256": "35523263dfe96a7090120ac6e4db5323c06c624648b1e6fb0e7a74db599b7785",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ba4eec",
        "00ba5297"
      ]
    ],
    "bytes_sha256": "b95167610885a58247f7c493913034f6dc379f3eeee676cd4a3fdf0ac6df2aa3",
    "instruction_count": 235,
    "instruction_bytes": 940,
    "body_bytes": 940,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5df80](../00c5d/00c5df80.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)
- [00c5de50](../00c5d/00c5de50.md)
- [00c5e040](../00c5e/00c5e040.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 12799 bytes

~~~c

void _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE
               (uint *param_1,uint *param_2,long *param_3,ulong param_4,uint *param_5)

{
  uint *puVar1;
  uint *puVar2;
  undefined8 *puVar3;
  undefined8 *puVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  bool bVar9;
  int iVar10;
  uint uVar11;
  int *piVar12;
  ulong uVar13;
  uint *puVar14;
  uint *puVar15;
  int *piVar16;
  ulong uVar17;
  long lVar18;
  uint *puVar19;
  ulong uVar20;
  undefined8 uVar21;
  undefined8 uVar22;
  undefined8 uVar23;
  
                    /* catch() { ... } // from try @ 00ba4af8 with catch @ 00ba4eec */
                    /* catch() { ... } // from try @ 00ba481c with catch @ 00ba4ef0 */
                    /* catch() { ... } // from try @ 00ba4cac with catch @ 00ba4ef4 */
                    /* catch() { ... } // from try @ 00ba4be8 with catch @ 00ba4ef8 */
                    /* catch() { ... } // from try @ 00ba4e28 with catch @ 00ba4efc */
  if (param_4 != 0) {
                    /* catch() { ... } // from try @ 00ba4d64 with catch @ 00ba4f18 */
    if (param_4 == 2) {
      uVar6 = param_2[-1];
      uVar5 = *param_1;
                    /* catch() { ... } // from try @ 00ba4bdc with catch @ 00ba4f50 */
      lVar18 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
      piVar16 = (int *)(lVar18 - (ulong)uVar6);
      piVar12 = (int *)(lVar18 - (ulong)uVar5);
                    /* catch() { ... } // from try @ 00ba4aec with catch @ 00ba4f6c */
      puVar15 = (uint *)((long)piVar16 + (ulong)*(ushort *)((long)piVar16 + (4 - (long)*piVar16)));
      puVar14 = (uint *)((long)piVar12 + (ulong)*(ushort *)((long)piVar12 + (4 - (long)*piVar12)));
                    /* catch() { ... } // from try @ 00ba4810 with catch @ 00ba4f88 */
      puVar15 = (uint *)((long)puVar15 + (ulong)*puVar15);
      puVar14 = (uint *)((long)puVar14 + (ulong)*puVar14);
      uVar7 = *puVar15;
      uVar8 = *puVar14;
      uVar11 = uVar8;
      if (uVar7 <= uVar8) {
        uVar11 = uVar7;
      }
      iVar10 = memcmp(puVar15 + 1,puVar14 + 1,(ulong)uVar11);
                    /* catch() { ... } // from try @ 00ba4e08 with catch @ 00ba4fa4 */
                    /* catch() { ... } // from try @ 00ba4d44 with catch @ 00ba4fa8 */
                    /* catch() { ... } // from try @ 00ba4acc with catch @ 00ba4fac */
      bVar9 = uVar7 < uVar8;
                    /* catch() { ... } // from try @ 00ba47f0 with catch @ 00ba4fb0 */
                    /* catch() { ... } // from try @ 00ba4c80 with catch @ 00ba4fb4 */
      if (iVar10 != 0) {
        bVar9 = iVar10 < 0;
      }
                    /* catch() { ... } // from try @ 00ba4bbc with catch @ 00ba4fb8 */
      if (bVar9) {
        *param_5 = uVar6;
                    /* catch() { ... } // from try @ 00ba4dfc with catch @ 00ba4fc4 */
        uVar11 = *param_1;
                    /* catch() { ... } // from try @ 00ba4d38 with catch @ 00ba4fc8 */
      }
      else {
                    /* catch() { ... } // from try @ 00ba4e60 with catch @ 00ba5004 */
        *param_5 = uVar5;
                    /* catch() { ... } // from try @ 00ba4d9c with catch @ 00ba5008 */
        uVar11 = param_2[-1];
      }
                    /* catch() { ... } // from try @ 00ba4b24 with catch @ 00ba500c */
      param_5[1] = uVar11;
    }
    else if (param_4 == 1) {
                    /* catch() { ... } // from try @ 00ba4ca0 with catch @ 00ba4f34 */
      *param_5 = *param_1;
    }
    else {
                    /* catch() { ... } // from try @ 00ba4ac0 with catch @ 00ba4fcc */
                    /* catch() { ... } // from try @ 00ba47e4 with catch @ 00ba4fd0 */
      if ((long)param_4 < 9) {
                    /* catch() { ... } // from try @ 00ba4c74 with catch @ 00ba4fd4 */
                    /* catch() { ... } // from try @ 00ba4bb0 with catch @ 00ba4fd8 */
                    /* catch() { ... } // from try @ 00ba4dd8 with catch @ 00ba4fdc */
                    /* catch() { ... } // from try @ 00ba4d14 with catch @ 00ba4fe0 */
                    /* catch() { ... } // from try @ 00ba4a9c with catch @ 00ba4fe4 */
                    /* catch() { ... } // from try @ 00ba47c0 with catch @ 00ba4fe8 */
                    /* catch() { ... } // from try @ 00ba4c50 with catch @ 00ba4fec */
                    /* catch() { ... } // from try @ 00ba4b8c with catch @ 00ba4ff0 */
        _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_PNS_15iterator_traitsISC_E10value_typeET_
                  (param_1,param_2,param_5,param_3);
        return;
      }
                    /* catch() { ... } // from try @ 00ba4bf4 with catch @ 00ba5030 */
      uVar20 = param_4 >> 1;
      puVar19 = param_1 + uVar20;
                    /* catch() { ... } // from try @ 00ba49e0 with catch @ 00ba5044 */
                    /* catch() { ... } // from try @ 00ba49d4 with catch @ 00ba5048 */
                    /* catch() { ... } // from try @ 00ba498c with catch @ 00ba504c */
      _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                (param_1,puVar19,param_3,uVar20,param_5,uVar20);
                    /* catch() { ... } // from try @ 00ba494c with catch @ 00ba505c */
                    /* catch() { ... } // from try @ 00ba4938 with catch @ 00ba5064 */
                    /* catch() { ... } // from try @ 00ba4914 with catch @ 00ba5068 */
      _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                (puVar19,param_2,param_3,param_4 - uVar20,param_5 + uVar20,param_4 - uVar20);
                    /* catch() { ... } // from try @ 00ba48ec with catch @ 00ba5074 */
      puVar14 = puVar19;
      puVar15 = param_1;
      if (uVar20 != 0) {
        do {
                    /* catch() { ... } // from try @ 00ba48cc with catch @ 00ba508c */
          if (puVar14 == param_2) {
            if (puVar15 == puVar19) {
              return;
            }
            uVar13 = (long)param_1 + (uVar20 * 4 - (long)puVar15) + -4;
            uVar20 = (uVar13 >> 2) + 1;
                    /* try { // try from 00ba5214 to 00ca5223 has its CatchHandler @ 00ba690c */
                    /* try { // try from 00ba5224 to 00ca522f has its CatchHandler @ 00ba68ec */
                    /* try { // try from 00ba5230 to 00ca524b has its CatchHandler @ 00ba6b30 */
            if ((7 < uVar20) &&
               ((uVar13 = uVar13 & 0xfffffffffffffffc,
                (uint *)((long)puVar15 + uVar13 + 4) <= param_5 ||
                ((uint *)((long)param_5 + uVar13 + 4) <= puVar15)))) {
              uVar17 = uVar20 & 0x7ffffffffffffff8;
              lVar18 = 0;
              uVar13 = uVar17;
              do {
                puVar3 = (undefined8 *)((long)puVar15 + lVar18);
                uVar21 = *puVar3;
                uVar23 = puVar3[3];
                uVar22 = puVar3[2];
                puVar4 = (undefined8 *)((long)param_5 + lVar18);
                uVar13 = uVar13 - 8;
                lVar18 = lVar18 + 0x20;
                puVar4[1] = puVar3[1];
                *puVar4 = uVar21;
                puVar4[3] = uVar23;
                puVar4[2] = uVar22;
              } while (uVar13 != 0);
              puVar15 = puVar15 + uVar17;
              param_5 = param_5 + (uVar20 & 0x3ffffffffffffff8);
              if (uVar20 == uVar17) {
                return;
              }
            }
            do {
              puVar14 = puVar15 + 1;
              *param_5 = *puVar15;
              puVar15 = puVar14;
              param_5 = param_5 + 1;
                    /* try { // try from 00ba5290 to 00ca52a7 has its CatchHandler @ 00ba68e8 */
            } while (puVar19 != puVar14);
            return;
          }
                    /* catch() { ... } // from try @ 00ba4890 with catch @ 00ba50b0 */
          uVar5 = *puVar14;
          uVar6 = *puVar15;
                    /* catch() { ... } // from try @ 00ba49f0 with catch @ 00ba50c0 */
          lVar18 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
          piVar16 = (int *)(lVar18 - (ulong)uVar5);
          piVar12 = (int *)(lVar18 - (ulong)uVar6);
          puVar1 = (uint *)((long)piVar16 + (ulong)*(ushort *)((long)piVar16 + (4 - (long)*piVar16))
                           );
          puVar2 = (uint *)((long)piVar12 + (ulong)*(ushort *)((long)piVar12 + (4 - (long)*piVar12))
                           );
          puVar1 = (uint *)((long)puVar1 + (ulong)*puVar1);
          puVar2 = (uint *)((long)puVar2 + (ulong)*puVar2);
          uVar7 = *puVar1;
          uVar8 = *puVar2;
                    /* catch() { ... } // from try @ 00ba4a30 with catch @ 00ba5108 */
          uVar11 = uVar8;
                    /* try { // try from 00ba510c to 00ca5213 has its CatchHandler @ 00ba510c
                       catch() { ... } // from try @ 00ba510c with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba52f0 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba551c with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba55f8 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba58a8 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba5a00 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba5dc8 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba6110 with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba630c with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba646c with catch @ 00ba510c
                       catch() { ... } // from try @ 00ba6624 with catch @ 00ba510c */
          if (uVar7 <= uVar8) {
            uVar11 = uVar7;
          }
          iVar10 = memcmp(puVar1 + 1,puVar2 + 1,(ulong)uVar11);
          bVar9 = uVar7 < uVar8;
          if (iVar10 != 0) {
            bVar9 = iVar10 < 0;
          }
          if (bVar9) {
            *param_5 = uVar5;
            puVar14 = puVar14 + 1;
          }
          else {
            puVar15 = puVar15 + 1;
            *param_5 = uVar6;
          }
          param_5 = param_5 + 1;
        } while (puVar15 != puVar19);
      }
      if (puVar14 != param_2) {
        uVar13 = (long)param_2 + (-4 - (long)puVar14);
        uVar20 = (uVar13 >> 2) + 1;
        if ((7 < uVar20) &&
           ((lVar18 = (uVar13 & 0xfffffffffffffffc) + 4, (uint *)((long)puVar14 + lVar18) <= param_5
            || ((uint *)((long)param_5 + lVar18) <= puVar14)))) {
          uVar17 = uVar20 & 0x7ffffffffffffff8;
          puVar15 = param_5 + 4;
          param_5 = param_5 + uVar17;
          puVar19 = puVar14 + 4;
          uVar13 = uVar17;
          do {
            puVar1 = puVar19 + -2;
            uVar21 = *(undefined8 *)(puVar19 + -4);
            uVar23 = *(undefined8 *)(puVar19 + 2);
            uVar22 = *(undefined8 *)puVar19;
            uVar13 = uVar13 - 8;
            puVar19 = puVar19 + 8;
            *(undefined8 *)(puVar15 + -2) = *(undefined8 *)puVar1;
            *(undefined8 *)(puVar15 + -4) = uVar21;
            *(undefined8 *)(puVar15 + 2) = uVar23;
            *(undefined8 *)puVar15 = uVar22;
            puVar15 = puVar15 + 8;
          } while (uVar13 != 0);
          puVar14 = puVar14 + uVar17;
          if (uVar20 == uVar17) {
            return;
          }
        }
        do {
          puVar15 = puVar14 + 1;
          *param_5 = *puVar14;
          puVar14 = puVar15;
          param_5 = param_5 + 1;
        } while (param_2 != puVar15);
      }
    }
  }
                    /* catch() { ... } // from try @ 00ba4848 with catch @ 00ba5010 */
                    /* catch() { ... } // from try @ 00ba4cd8 with catch @ 00ba5014 */
                    /* catch() { ... } // from try @ 00ba4c14 with catch @ 00ba5018 */
                    /* catch() { ... } // from try @ 00ba4e40 with catch @ 00ba501c */
                    /* catch() { ... } // from try @ 00ba4d7c with catch @ 00ba5020 */
                    /* catch() { ... } // from try @ 00ba4b04 with catch @ 00ba5024 */
                    /* catch() { ... } // from try @ 00ba4828 with catch @ 00ba5028 */
                    /* catch() { ... } // from try @ 00ba4cb8 with catch @ 00ba502c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ba4eec"></a> `00ba4eec` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ba4ef0"></a> `00ba4ef0` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba4ef4"></a> `00ba4ef4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba4ef8"></a> `00ba4ef8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba4efc"></a> `00ba4efc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba4f00"></a> `00ba4f00` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba4f04"></a> `00ba4f04` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba4f08"></a> `00ba4f08` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00ba4f0c"></a> `00ba4f0c` | `23 08 00 b4` | cbz x3,0x00ba5010 | `CONDITIONAL_JUMP`
<a id="insn-00ba4f10"></a> `00ba4f10` | `f3 03 04 aa` | mov x19,x4 | `FALL_THROUGH`
<a id="insn-00ba4f14"></a> `00ba4f14` | `f9 03 03 aa` | mov x25,x3 | `FALL_THROUGH`
<a id="insn-00ba4f18"></a> `00ba4f18` | `f7 03 02 aa` | mov x23,x2 | `FALL_THROUGH`
<a id="insn-00ba4f1c"></a> `00ba4f1c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00ba4f20"></a> `00ba4f20` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00ba4f24"></a> `00ba4f24` | `7f 08 00 f1` | cmp x3,#0x2 | `FALL_THROUGH`
<a id="insn-00ba4f28"></a> `00ba4f28` | `c0 00 00 54` | b.eq 0x00ba4f40 | `CONDITIONAL_JUMP`
<a id="insn-00ba4f2c"></a> `00ba4f2c` | `3f 07 00 f1` | cmp x25,#0x1 | `FALL_THROUGH`
<a id="insn-00ba4f30"></a> `00ba4f30` | `e1 04 00 54` | b.ne 0x00ba4fcc | `CONDITIONAL_JUMP`
<a id="insn-00ba4f34"></a> `00ba4f34` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00ba4f38"></a> `00ba4f38` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-00ba4f3c"></a> `00ba4f3c` | `35 00 00 14` | b 0x00ba5010 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba4f40"></a> `00ba4f40` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00ba4f44"></a> `00ba4f44` | `95 c2 5f b8` | ldur w21,[x20, #-0x4] | `FALL_THROUGH`
<a id="insn-00ba4f48"></a> `00ba4f48` | `d7 02 40 b9` | ldr w23,[x22] | `FALL_THROUGH`
<a id="insn-00ba4f4c"></a> `00ba4f4c` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00ba4f50"></a> `00ba4f50` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba4f54"></a> `00ba4f54` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00ba4f58"></a> `00ba4f58` | `09 01 15 cb` | sub x9,x8,x21 | `FALL_THROUGH`
<a id="insn-00ba4f5c"></a> `00ba4f5c` | `08 01 17 cb` | sub x8,x8,x23 | `FALL_THROUGH`
<a id="insn-00ba4f60"></a> `00ba4f60` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00ba4f64"></a> `00ba4f64` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00ba4f68"></a> `00ba4f68` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba4f6c"></a> `00ba4f6c` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba4f70"></a> `00ba4f70` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00ba4f74"></a> `00ba4f74` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00ba4f78"></a> `00ba4f78` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba4f7c"></a> `00ba4f7c` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba4f80"></a> `00ba4f80` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00ba4f84"></a> `00ba4f84` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00ba4f88"></a> `00ba4f88` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba4f8c"></a> `00ba4f8c` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba4f90"></a> `00ba4f90` | `18 44 40 b8` | ldr w24,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00ba4f94"></a> `00ba4f94` | `39 44 40 b8` | ldr w25,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba4f98"></a> `00ba4f98` | `3f 03 18 6b` | cmp w25,w24 | `FALL_THROUGH`
<a id="insn-00ba4f9c"></a> `00ba4f9c` | `22 33 98 1a` | csel w2,w25,w24,cc | `FALL_THROUGH`
<a id="insn-00ba4fa0"></a> `00ba4fa0` | `f8 d0 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00ba4fa4"></a> `00ba4fa4` | `1f 03 19 6b` | cmp w24,w25 | `FALL_THROUGH`
<a id="insn-00ba4fa8"></a> `00ba4fa8` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00ba4fac"></a> `00ba4fac` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00ba4fb0"></a> `00ba4fb0` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00ba4fb4"></a> `00ba4fb4` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00ba4fb8"></a> `00ba4fb8` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba4fbc"></a> `00ba4fbc` | `41 02 00 54` | b.ne 0x00ba5004 | `CONDITIONAL_JUMP`
<a id="insn-00ba4fc0"></a> `00ba4fc0` | `75 02 00 b9` | str w21,[x19] | `FALL_THROUGH`
<a id="insn-00ba4fc4"></a> `00ba4fc4` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00ba4fc8"></a> `00ba4fc8` | `11 00 00 14` | b 0x00ba500c | `UNCONDITIONAL_JUMP`
<a id="insn-00ba4fcc"></a> `00ba4fcc` | `3f 23 00 f1` | cmp x25,#0x8 | `FALL_THROUGH`
<a id="insn-00ba4fd0"></a> `00ba4fd0` | `0c 03 00 54` | b.gt 0x00ba5030 | `CONDITIONAL_JUMP`
<a id="insn-00ba4fd4"></a> `00ba4fd4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00ba4fd8"></a> `00ba4fd8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00ba4fdc"></a> `00ba4fdc` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00ba4fe0"></a> `00ba4fe0` | `e3 03 17 aa` | mov x3,x23 | `FALL_THROUGH`
<a id="insn-00ba4fe4"></a> `00ba4fe4` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba4fe8"></a> `00ba4fe8` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba4fec"></a> `00ba4fec` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba4ff0"></a> `00ba4ff0` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba4ff4"></a> `00ba4ff4` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba4ff8"></a> `00ba4ff8` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba4ffc"></a> `00ba4ffc` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ba5000"></a> `00ba5000` | `10 e4 02 14` | b 0x00c5e040 | `CALL_TERMINATOR`
<a id="insn-00ba5004"></a> `00ba5004` | `77 02 00 b9` | str w23,[x19] | `FALL_THROUGH`
<a id="insn-00ba5008"></a> `00ba5008` | `88 c2 5f b8` | ldur w8,[x20, #-0x4] | `FALL_THROUGH`
<a id="insn-00ba500c"></a> `00ba500c` | `68 06 00 b9` | str w8,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00ba5010"></a> `00ba5010` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba5014"></a> `00ba5014` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba5018"></a> `00ba5018` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba501c"></a> `00ba501c` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba5020"></a> `00ba5020` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba5024"></a> `00ba5024` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba5028"></a> `00ba5028` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ba502c"></a> `00ba502c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ba5030"></a> `00ba5030` | `38 ff 41 d3` | lsr x24,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00ba5034"></a> `00ba5034` | `1a f7 7e d3` | lsl x26,x24,#0x2 | `FALL_THROUGH`
<a id="insn-00ba5038"></a> `00ba5038` | `d5 02 1a 8b` | add x21,x22,x26 | `FALL_THROUGH`
<a id="insn-00ba503c"></a> `00ba503c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00ba5040"></a> `00ba5040` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ba5044"></a> `00ba5044` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00ba5048"></a> `00ba5048` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00ba504c"></a> `00ba504c` | `e4 03 13 aa` | mov x4,x19 | `FALL_THROUGH`
<a id="insn-00ba5050"></a> `00ba5050` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-00ba5054"></a> `00ba5054` | `7f e3 02 94` | bl 0x00c5de50 | `UNCONDITIONAL_CALL`
<a id="insn-00ba5058"></a> `00ba5058` | `23 03 18 cb` | sub x3,x25,x24 | `FALL_THROUGH`
<a id="insn-00ba505c"></a> `00ba505c` | `64 02 1a 8b` | add x4,x19,x26 | `FALL_THROUGH`
<a id="insn-00ba5060"></a> `00ba5060` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00ba5064"></a> `00ba5064` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00ba5068"></a> `00ba5068` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00ba506c"></a> `00ba506c` | `e5 03 03 aa` | mov x5,x3 | `FALL_THROUGH`
<a id="insn-00ba5070"></a> `00ba5070` | `78 e3 02 94` | bl 0x00c5de50 | `UNCONDITIONAL_CALL`
<a id="insn-00ba5074"></a> `00ba5074` | `f8 07 00 f9` | str x24,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba5078"></a> `00ba5078` | `38 06 00 b4` | cbz x24,0x00ba513c | `CONDITIONAL_JUMP`
<a id="insn-00ba507c"></a> `00ba507c` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-00ba5080"></a> `00ba5080` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00ba5084"></a> `00ba5084` | `f6 03 00 f9` | str x22,[sp] | `FALL_THROUGH`
<a id="insn-00ba5088"></a> `00ba5088` | `5f 03 14 eb` | cmp x26,x20 | `FALL_THROUGH`
<a id="insn-00ba508c"></a> `00ba508c` | `21 01 00 54` | b.ne 0x00ba50b0 | `CONDITIONAL_JUMP`
<a id="insn-00ba5090"></a> `00ba5090` | `36 00 00 14` | b 0x00ba5168 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba5094"></a> `00ba5094` | `39 13 00 91` | add x25,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5098"></a> `00ba5098` | `7c 02 00 b9` | str w28,[x19] | `FALL_THROUGH`
<a id="insn-00ba509c"></a> `00ba509c` | `3f 03 15 eb` | cmp x25,x21 | `FALL_THROUGH`
<a id="insn-00ba50a0"></a> `00ba50a0` | `73 12 00 91` | add x19,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00ba50a4"></a> `00ba50a4` | `e0 04 00 54` | b.eq 0x00ba5140 | `CONDITIONAL_JUMP`
<a id="insn-00ba50a8"></a> `00ba50a8` | `5f 03 14 eb` | cmp x26,x20 | `FALL_THROUGH`
<a id="insn-00ba50ac"></a> `00ba50ac` | `e0 05 00 54` | b.eq 0x00ba5168 | `CONDITIONAL_JUMP`
<a id="insn-00ba50b0"></a> `00ba50b0` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00ba50b4"></a> `00ba50b4` | `5b 03 40 b9` | ldr w27,[x26] | `FALL_THROUGH`
<a id="insn-00ba50b8"></a> `00ba50b8` | `3c 03 40 b9` | ldr w28,[x25] | `FALL_THROUGH`
<a id="insn-00ba50bc"></a> `00ba50bc` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00ba50c0"></a> `00ba50c0` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba50c4"></a> `00ba50c4` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00ba50c8"></a> `00ba50c8` | `09 01 1b cb` | sub x9,x8,x27 | `FALL_THROUGH`
<a id="insn-00ba50cc"></a> `00ba50cc` | `08 01 1c cb` | sub x8,x8,x28 | `FALL_THROUGH`
<a id="insn-00ba50d0"></a> `00ba50d0` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00ba50d4"></a> `00ba50d4` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00ba50d8"></a> `00ba50d8` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba50dc"></a> `00ba50dc` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba50e0"></a> `00ba50e0` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00ba50e4"></a> `00ba50e4` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00ba50e8"></a> `00ba50e8` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba50ec"></a> `00ba50ec` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba50f0"></a> `00ba50f0` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00ba50f4"></a> `00ba50f4` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00ba50f8"></a> `00ba50f8` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba50fc"></a> `00ba50fc` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba5100"></a> `00ba5100` | `18 44 40 b8` | ldr w24,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00ba5104"></a> `00ba5104` | `36 44 40 b8` | ldr w22,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba5108"></a> `00ba5108` | `df 02 18 6b` | cmp w22,w24 | `FALL_THROUGH`
<a id="insn-00ba510c"></a> `00ba510c` | `c2 32 98 1a` | csel w2,w22,w24,cc | `FALL_THROUGH`
<a id="insn-00ba5110"></a> `00ba5110` | `9c d0 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00ba5114"></a> `00ba5114` | `1f 03 16 6b` | cmp w24,w22 | `FALL_THROUGH`
<a id="insn-00ba5118"></a> `00ba5118` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00ba511c"></a> `00ba511c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00ba5120"></a> `00ba5120` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00ba5124"></a> `00ba5124` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00ba5128"></a> `00ba5128` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba512c"></a> `00ba512c` | `41 fb ff 54` | b.ne 0x00ba5094 | `CONDITIONAL_JUMP`
<a id="insn-00ba5130"></a> `00ba5130` | `7b 02 00 b9` | str w27,[x19] | `FALL_THROUGH`
<a id="insn-00ba5134"></a> `00ba5134` | `5a 13 00 91` | add x26,x26,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5138"></a> `00ba5138` | `d9 ff ff 17` | b 0x00ba509c | `UNCONDITIONAL_JUMP`
<a id="insn-00ba513c"></a> `00ba513c` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00ba5140"></a> `00ba5140` | `5f 03 14 eb` | cmp x26,x20 | `FALL_THROUGH`
<a id="insn-00ba5144"></a> `00ba5144` | `60 f6 ff 54` | b.eq 0x00ba5010 | `CONDITIONAL_JUMP`
<a id="insn-00ba5148"></a> `00ba5148` | `88 02 1a cb` | sub x8,x20,x26 | `FALL_THROUGH`
<a id="insn-00ba514c"></a> `00ba514c` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5150"></a> `00ba5150` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00ba5154"></a> `00ba5154` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00ba5158"></a> `00ba5158` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00ba515c"></a> `00ba515c` | `02 02 00 54` | b.cs 0x00ba519c | `CONDITIONAL_JUMP`
<a id="insn-00ba5160"></a> `00ba5160` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00ba5164"></a> `00ba5164` | `27 00 00 14` | b 0x00ba5200 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba5168"></a> `00ba5168` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00ba516c"></a> `00ba516c` | `3f 03 15 eb` | cmp x25,x21 | `FALL_THROUGH`
<a id="insn-00ba5170"></a> `00ba5170` | `00 f5 ff 54` | b.eq 0x00ba5010 | `CONDITIONAL_JUMP`
<a id="insn-00ba5174"></a> `00ba5174` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba5178"></a> `00ba5178` | `08 09 09 8b` | add x8,x8,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00ba517c"></a> `00ba517c` | `08 01 19 cb` | sub x8,x8,x25 | `FALL_THROUGH`
<a id="insn-00ba5180"></a> `00ba5180` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5184"></a> `00ba5184` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00ba5188"></a> `00ba5188` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00ba518c"></a> `00ba518c` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00ba5190"></a> `00ba5190` | `22 04 00 54` | b.cs 0x00ba5214 | `CONDITIONAL_JUMP`
<a id="insn-00ba5194"></a> `00ba5194` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00ba5198"></a> `00ba5198` | `3b 00 00 14` | b 0x00ba5284 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba519c"></a> `00ba519c` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00ba51a0"></a> `00ba51a0` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba51a4"></a> `00ba51a4` | `4a 03 08 8b` | add x10,x26,x8 | `FALL_THROUGH`
<a id="insn-00ba51a8"></a> `00ba51a8` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00ba51ac"></a> `00ba51ac` | `c2 00 00 54` | b.cs 0x00ba51c4 | `CONDITIONAL_JUMP`
<a id="insn-00ba51b0"></a> `00ba51b0` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00ba51b4"></a> `00ba51b4` | `5f 03 08 eb` | cmp x26,x8 | `FALL_THROUGH`
<a id="insn-00ba51b8"></a> `00ba51b8` | `62 00 00 54` | b.cs 0x00ba51c4 | `CONDITIONAL_JUMP`
<a id="insn-00ba51bc"></a> `00ba51bc` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00ba51c0"></a> `00ba51c0` | `10 00 00 14` | b 0x00ba5200 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba51c4"></a> `00ba51c4` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00ba51c8"></a> `00ba51c8` | `48 f5 7e d3` | lsl x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00ba51cc"></a> `00ba51cc` | `6b 42 00 91` | add x11,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00ba51d0"></a> `00ba51d0` | `73 02 08 8b` | add x19,x19,x8 | `FALL_THROUGH`
<a id="insn-00ba51d4"></a> `00ba51d4` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00ba51d8"></a> `00ba51d8` | `4c 43 00 91` | add x12,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00ba51dc"></a> `00ba51dc` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00ba51e0"></a> `00ba51e0` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba51e4"></a> `00ba51e4` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00ba51e8"></a> `00ba51e8` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00ba51ec"></a> `00ba51ec` | `60 85 3f ad` | stp q0,q1,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00ba51f0"></a> `00ba51f0` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00ba51f4"></a> `00ba51f4` | `61 ff ff 54` | b.ne 0x00ba51e0 | `CONDITIONAL_JUMP`
<a id="insn-00ba51f8"></a> `00ba51f8` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ba51fc"></a> `00ba51fc` | `a0 f0 ff 54` | b.eq 0x00ba5010 | `CONDITIONAL_JUMP`
<a id="insn-00ba5200"></a> `00ba5200` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00ba5204"></a> `00ba5204` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00ba5208"></a> `00ba5208` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00ba520c"></a> `00ba520c` | `a1 ff ff 54` | b.ne 0x00ba5200 | `CONDITIONAL_JUMP`
<a id="insn-00ba5210"></a> `00ba5210` | `80 ff ff 17` | b 0x00ba5010 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba5214"></a> `00ba5214` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00ba5218"></a> `00ba5218` | `0a 01 19 8b` | add x10,x8,x25 | `FALL_THROUGH`
<a id="insn-00ba521c"></a> `00ba521c` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5220"></a> `00ba5220` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00ba5224"></a> `00ba5224` | `e2 00 00 54` | b.cs 0x00ba5240 | `CONDITIONAL_JUMP`
<a id="insn-00ba5228"></a> `00ba5228` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00ba522c"></a> `00ba522c` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba5230"></a> `00ba5230` | `3f 03 08 eb` | cmp x25,x8 | `FALL_THROUGH`
<a id="insn-00ba5234"></a> `00ba5234` | `62 00 00 54` | b.cs 0x00ba5240 | `CONDITIONAL_JUMP`
<a id="insn-00ba5238"></a> `00ba5238` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00ba523c"></a> `00ba523c` | `12 00 00 14` | b 0x00ba5284 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba5240"></a> `00ba5240` | `2c f5 7e d3` | lsl x12,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00ba5244"></a> `00ba5244` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00ba5248"></a> `00ba5248` | `8c e9 7b 92` | and x12,x12,#-0x20 | `FALL_THROUGH`
<a id="insn-00ba524c"></a> `00ba524c` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00ba5250"></a> `00ba5250` | `28 0b 0a 8b` | add x8,x25,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00ba5254"></a> `00ba5254` | `6c 02 0c 8b` | add x12,x19,x12 | `FALL_THROUGH`
<a id="insn-00ba5258"></a> `00ba5258` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00ba525c"></a> `00ba525c` | `2e 03 0b 8b` | add x14,x25,x11 | `FALL_THROUGH`
<a id="insn-00ba5260"></a> `00ba5260` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00ba5264"></a> `00ba5264` | `6e 02 0b 8b` | add x14,x19,x11 | `FALL_THROUGH`
<a id="insn-00ba5268"></a> `00ba5268` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00ba526c"></a> `00ba526c` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00ba5270"></a> `00ba5270` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00ba5274"></a> `00ba5274` | `41 ff ff 54` | b.ne 0x00ba525c | `CONDITIONAL_JUMP`
<a id="insn-00ba5278"></a> `00ba5278` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ba527c"></a> `00ba527c` | `f3 03 0c aa` | mov x19,x12 | `FALL_THROUGH`
<a id="insn-00ba5280"></a> `00ba5280` | `80 ec ff 54` | b.eq 0x00ba5010 | `CONDITIONAL_JUMP`
<a id="insn-00ba5284"></a> `00ba5284` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00ba5288"></a> `00ba5288` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00ba528c"></a> `00ba528c` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00ba5290"></a> `00ba5290` | `a1 ff ff 54` | b.ne 0x00ba5284 | `CONDITIONAL_JUMP`
<a id="insn-00ba5294"></a> `00ba5294` | `5f ff ff 17` | b 0x00ba5010 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00ba4eec`](#insn-00ba4eec) 範囲 `[['00ba4eec', '00ba4eef']]`
  - `FALL_THROUGH` [`00ba4eec`](#insn-00ba4eec) → [`00ba4ef0`](#insn-00ba4ef0)
- ブロック [`00ba4ef0`](#insn-00ba4ef0) 範囲 `[['00ba4ef0', '00ba4ef3']]`
  - `FALL_THROUGH` [`00ba4ef0`](#insn-00ba4ef0) → [`00ba4ef4`](#insn-00ba4ef4)
- ブロック [`00ba4ef4`](#insn-00ba4ef4) 範囲 `[['00ba4ef4', '00ba4ef7']]`
  - `FALL_THROUGH` [`00ba4ef4`](#insn-00ba4ef4) → [`00ba4ef8`](#insn-00ba4ef8)
- ブロック [`00ba4ef8`](#insn-00ba4ef8) 範囲 `[['00ba4ef8', '00ba4efb']]`
  - `FALL_THROUGH` [`00ba4ef8`](#insn-00ba4ef8) → [`00ba4efc`](#insn-00ba4efc)
- ブロック [`00ba4efc`](#insn-00ba4efc) 範囲 `[['00ba4efc', '00ba4f0f']]`
  - `CONDITIONAL_JUMP` [`00ba4f0c`](#insn-00ba4f0c) → [`00ba5010`](#insn-00ba5010)
  - `FALL_THROUGH` [`00ba4f0c`](#insn-00ba4f0c) → [`00ba4f10`](#insn-00ba4f10)
- ブロック [`00ba4f10`](#insn-00ba4f10) 範囲 `[['00ba4f10', '00ba4f17']]`
  - `FALL_THROUGH` [`00ba4f14`](#insn-00ba4f14) → [`00ba4f18`](#insn-00ba4f18)
- ブロック [`00ba4f18`](#insn-00ba4f18) 範囲 `[['00ba4f18', '00ba4f2b']]`
  - `CONDITIONAL_JUMP` [`00ba4f28`](#insn-00ba4f28) → [`00ba4f40`](#insn-00ba4f40)
  - `FALL_THROUGH` [`00ba4f28`](#insn-00ba4f28) → [`00ba4f2c`](#insn-00ba4f2c)
- ブロック [`00ba4f2c`](#insn-00ba4f2c) 範囲 `[['00ba4f2c', '00ba4f33']]`
  - `CONDITIONAL_JUMP` [`00ba4f30`](#insn-00ba4f30) → [`00ba4fcc`](#insn-00ba4fcc)
  - `FALL_THROUGH` [`00ba4f30`](#insn-00ba4f30) → [`00ba4f34`](#insn-00ba4f34)
- ブロック [`00ba4f34`](#insn-00ba4f34) 範囲 `[['00ba4f34', '00ba4f3f']]`
  - `UNCONDITIONAL_JUMP` [`00ba4f3c`](#insn-00ba4f3c) → [`00ba5010`](#insn-00ba5010)
- ブロック [`00ba4f40`](#insn-00ba4f40) 範囲 `[['00ba4f40', '00ba4f4f']]`
  - `FALL_THROUGH` [`00ba4f4c`](#insn-00ba4f4c) → [`00ba4f50`](#insn-00ba4f50)
- ブロック [`00ba4f50`](#insn-00ba4f50) 範囲 `[['00ba4f50', '00ba4f6b']]`
  - `FALL_THROUGH` [`00ba4f68`](#insn-00ba4f68) → [`00ba4f6c`](#insn-00ba4f6c)
- ブロック [`00ba4f6c`](#insn-00ba4f6c) 範囲 `[['00ba4f6c', '00ba4f87']]`
  - `FALL_THROUGH` [`00ba4f84`](#insn-00ba4f84) → [`00ba4f88`](#insn-00ba4f88)
- ブロック [`00ba4f88`](#insn-00ba4f88) 範囲 `[['00ba4f88', '00ba4fa3']]`
  - `FALL_THROUGH` [`00ba4fa0`](#insn-00ba4fa0) → [`00ba4fa4`](#insn-00ba4fa4)
- ブロック [`00ba4fa4`](#insn-00ba4fa4) 範囲 `[['00ba4fa4', '00ba4fa7']]`
  - `FALL_THROUGH` [`00ba4fa4`](#insn-00ba4fa4) → [`00ba4fa8`](#insn-00ba4fa8)
- ブロック [`00ba4fa8`](#insn-00ba4fa8) 範囲 `[['00ba4fa8', '00ba4fab']]`
  - `FALL_THROUGH` [`00ba4fa8`](#insn-00ba4fa8) → [`00ba4fac`](#insn-00ba4fac)
- ブロック [`00ba4fac`](#insn-00ba4fac) 範囲 `[['00ba4fac', '00ba4faf']]`
  - `FALL_THROUGH` [`00ba4fac`](#insn-00ba4fac) → [`00ba4fb0`](#insn-00ba4fb0)
- ブロック [`00ba4fb0`](#insn-00ba4fb0) 範囲 `[['00ba4fb0', '00ba4fb3']]`
  - `FALL_THROUGH` [`00ba4fb0`](#insn-00ba4fb0) → [`00ba4fb4`](#insn-00ba4fb4)
- ブロック [`00ba4fb4`](#insn-00ba4fb4) 範囲 `[['00ba4fb4', '00ba4fb7']]`
  - `FALL_THROUGH` [`00ba4fb4`](#insn-00ba4fb4) → [`00ba4fb8`](#insn-00ba4fb8)
- ブロック [`00ba4fb8`](#insn-00ba4fb8) 範囲 `[['00ba4fb8', '00ba4fbf']]`
  - `CONDITIONAL_JUMP` [`00ba4fbc`](#insn-00ba4fbc) → [`00ba5004`](#insn-00ba5004)
  - `FALL_THROUGH` [`00ba4fbc`](#insn-00ba4fbc) → [`00ba4fc0`](#insn-00ba4fc0)
- ブロック [`00ba4fc0`](#insn-00ba4fc0) 範囲 `[['00ba4fc0', '00ba4fc3']]`
  - `FALL_THROUGH` [`00ba4fc0`](#insn-00ba4fc0) → [`00ba4fc4`](#insn-00ba4fc4)
- ブロック [`00ba4fc4`](#insn-00ba4fc4) 範囲 `[['00ba4fc4', '00ba4fc7']]`
  - `FALL_THROUGH` [`00ba4fc4`](#insn-00ba4fc4) → [`00ba4fc8`](#insn-00ba4fc8)
- ブロック [`00ba4fc8`](#insn-00ba4fc8) 範囲 `[['00ba4fc8', '00ba4fcb']]`
  - `UNCONDITIONAL_JUMP` [`00ba4fc8`](#insn-00ba4fc8) → [`00ba500c`](#insn-00ba500c)
- ブロック [`00ba4fcc`](#insn-00ba4fcc) 範囲 `[['00ba4fcc', '00ba4fcf']]`
  - `FALL_THROUGH` [`00ba4fcc`](#insn-00ba4fcc) → [`00ba4fd0`](#insn-00ba4fd0)
- ブロック [`00ba4fd0`](#insn-00ba4fd0) 範囲 `[['00ba4fd0', '00ba4fd3']]`
  - `CONDITIONAL_JUMP` [`00ba4fd0`](#insn-00ba4fd0) → [`00ba5030`](#insn-00ba5030)
  - `FALL_THROUGH` [`00ba4fd0`](#insn-00ba4fd0) → [`00ba4fd4`](#insn-00ba4fd4)
- ブロック [`00ba4fd4`](#insn-00ba4fd4) 範囲 `[['00ba4fd4', '00ba4fd7']]`
  - `FALL_THROUGH` [`00ba4fd4`](#insn-00ba4fd4) → [`00ba4fd8`](#insn-00ba4fd8)
- ブロック [`00ba4fd8`](#insn-00ba4fd8) 範囲 `[['00ba4fd8', '00ba4fdb']]`
  - `FALL_THROUGH` [`00ba4fd8`](#insn-00ba4fd8) → [`00ba4fdc`](#insn-00ba4fdc)
- ブロック [`00ba4fdc`](#insn-00ba4fdc) 範囲 `[['00ba4fdc', '00ba4fdf']]`
  - `FALL_THROUGH` [`00ba4fdc`](#insn-00ba4fdc) → [`00ba4fe0`](#insn-00ba4fe0)
- ブロック [`00ba4fe0`](#insn-00ba4fe0) 範囲 `[['00ba4fe0', '00ba4fe3']]`
  - `FALL_THROUGH` [`00ba4fe0`](#insn-00ba4fe0) → [`00ba4fe4`](#insn-00ba4fe4)
- ブロック [`00ba4fe4`](#insn-00ba4fe4) 範囲 `[['00ba4fe4', '00ba4fe7']]`
  - `FALL_THROUGH` [`00ba4fe4`](#insn-00ba4fe4) → [`00ba4fe8`](#insn-00ba4fe8)
- ブロック [`00ba4fe8`](#insn-00ba4fe8) 範囲 `[['00ba4fe8', '00ba4feb']]`
  - `FALL_THROUGH` [`00ba4fe8`](#insn-00ba4fe8) → [`00ba4fec`](#insn-00ba4fec)
- ブロック [`00ba4fec`](#insn-00ba4fec) 範囲 `[['00ba4fec', '00ba4fef']]`
  - `FALL_THROUGH` [`00ba4fec`](#insn-00ba4fec) → [`00ba4ff0`](#insn-00ba4ff0)
- ブロック [`00ba4ff0`](#insn-00ba4ff0) 範囲 `[['00ba4ff0', '00ba5003']]`
- ブロック [`00ba5004`](#insn-00ba5004) 範囲 `[['00ba5004', '00ba5007']]`
  - `FALL_THROUGH` [`00ba5004`](#insn-00ba5004) → [`00ba5008`](#insn-00ba5008)
- ブロック [`00ba5008`](#insn-00ba5008) 範囲 `[['00ba5008', '00ba500b']]`
  - `FALL_THROUGH` [`00ba5008`](#insn-00ba5008) → [`00ba500c`](#insn-00ba500c)
- ブロック [`00ba500c`](#insn-00ba500c) 範囲 `[['00ba500c', '00ba500f']]`
  - `FALL_THROUGH` [`00ba500c`](#insn-00ba500c) → [`00ba5010`](#insn-00ba5010)
- ブロック [`00ba5010`](#insn-00ba5010) 範囲 `[['00ba5010', '00ba5013']]`
  - `FALL_THROUGH` [`00ba5010`](#insn-00ba5010) → [`00ba5014`](#insn-00ba5014)
- ブロック [`00ba5014`](#insn-00ba5014) 範囲 `[['00ba5014', '00ba5017']]`
  - `FALL_THROUGH` [`00ba5014`](#insn-00ba5014) → [`00ba5018`](#insn-00ba5018)
- ブロック [`00ba5018`](#insn-00ba5018) 範囲 `[['00ba5018', '00ba501b']]`
  - `FALL_THROUGH` [`00ba5018`](#insn-00ba5018) → [`00ba501c`](#insn-00ba501c)
- ブロック [`00ba501c`](#insn-00ba501c) 範囲 `[['00ba501c', '00ba501f']]`
  - `FALL_THROUGH` [`00ba501c`](#insn-00ba501c) → [`00ba5020`](#insn-00ba5020)
- ブロック [`00ba5020`](#insn-00ba5020) 範囲 `[['00ba5020', '00ba5023']]`
  - `FALL_THROUGH` [`00ba5020`](#insn-00ba5020) → [`00ba5024`](#insn-00ba5024)
- ブロック [`00ba5024`](#insn-00ba5024) 範囲 `[['00ba5024', '00ba5027']]`
  - `FALL_THROUGH` [`00ba5024`](#insn-00ba5024) → [`00ba5028`](#insn-00ba5028)
- ブロック [`00ba5028`](#insn-00ba5028) 範囲 `[['00ba5028', '00ba502b']]`
  - `FALL_THROUGH` [`00ba5028`](#insn-00ba5028) → [`00ba502c`](#insn-00ba502c)
- ブロック [`00ba502c`](#insn-00ba502c) 範囲 `[['00ba502c', '00ba502f']]`
- ブロック [`00ba5030`](#insn-00ba5030) 範囲 `[['00ba5030', '00ba5043']]`
  - `FALL_THROUGH` [`00ba5040`](#insn-00ba5040) → [`00ba5044`](#insn-00ba5044)
- ブロック [`00ba5044`](#insn-00ba5044) 範囲 `[['00ba5044', '00ba5047']]`
  - `FALL_THROUGH` [`00ba5044`](#insn-00ba5044) → [`00ba5048`](#insn-00ba5048)
- ブロック [`00ba5048`](#insn-00ba5048) 範囲 `[['00ba5048', '00ba504b']]`
  - `FALL_THROUGH` [`00ba5048`](#insn-00ba5048) → [`00ba504c`](#insn-00ba504c)
- ブロック [`00ba504c`](#insn-00ba504c) 範囲 `[['00ba504c', '00ba505b']]`
  - `FALL_THROUGH` [`00ba5058`](#insn-00ba5058) → [`00ba505c`](#insn-00ba505c)
- ブロック [`00ba505c`](#insn-00ba505c) 範囲 `[['00ba505c', '00ba5063']]`
  - `FALL_THROUGH` [`00ba5060`](#insn-00ba5060) → [`00ba5064`](#insn-00ba5064)
- ブロック [`00ba5064`](#insn-00ba5064) 範囲 `[['00ba5064', '00ba5067']]`
  - `FALL_THROUGH` [`00ba5064`](#insn-00ba5064) → [`00ba5068`](#insn-00ba5068)
- ブロック [`00ba5068`](#insn-00ba5068) 範囲 `[['00ba5068', '00ba5073']]`
  - `FALL_THROUGH` [`00ba5070`](#insn-00ba5070) → [`00ba5074`](#insn-00ba5074)
- ブロック [`00ba5074`](#insn-00ba5074) 範囲 `[['00ba5074', '00ba507b']]`
  - `CONDITIONAL_JUMP` [`00ba5078`](#insn-00ba5078) → [`00ba513c`](#insn-00ba513c)
  - `FALL_THROUGH` [`00ba5078`](#insn-00ba5078) → [`00ba507c`](#insn-00ba507c)
- ブロック [`00ba507c`](#insn-00ba507c) 範囲 `[['00ba507c', '00ba508b']]`
  - `FALL_THROUGH` [`00ba5088`](#insn-00ba5088) → [`00ba508c`](#insn-00ba508c)
- ブロック [`00ba508c`](#insn-00ba508c) 範囲 `[['00ba508c', '00ba508f']]`
  - `CONDITIONAL_JUMP` [`00ba508c`](#insn-00ba508c) → [`00ba50b0`](#insn-00ba50b0)
  - `FALL_THROUGH` [`00ba508c`](#insn-00ba508c) → [`00ba5090`](#insn-00ba5090)
- ブロック [`00ba5090`](#insn-00ba5090) 範囲 `[['00ba5090', '00ba5093']]`
  - `UNCONDITIONAL_JUMP` [`00ba5090`](#insn-00ba5090) → [`00ba5168`](#insn-00ba5168)
- ブロック [`00ba5094`](#insn-00ba5094) 範囲 `[['00ba5094', '00ba509b']]`
  - `FALL_THROUGH` [`00ba5098`](#insn-00ba5098) → [`00ba509c`](#insn-00ba509c)
- ブロック [`00ba509c`](#insn-00ba509c) 範囲 `[['00ba509c', '00ba50a7']]`
  - `CONDITIONAL_JUMP` [`00ba50a4`](#insn-00ba50a4) → [`00ba5140`](#insn-00ba5140)
  - `FALL_THROUGH` [`00ba50a4`](#insn-00ba50a4) → [`00ba50a8`](#insn-00ba50a8)
- ブロック [`00ba50a8`](#insn-00ba50a8) 範囲 `[['00ba50a8', '00ba50ab']]`
  - `FALL_THROUGH` [`00ba50a8`](#insn-00ba50a8) → [`00ba50ac`](#insn-00ba50ac)
- ブロック [`00ba50ac`](#insn-00ba50ac) 範囲 `[['00ba50ac', '00ba50af']]`
  - `CONDITIONAL_JUMP` [`00ba50ac`](#insn-00ba50ac) → [`00ba5168`](#insn-00ba5168)
  - `FALL_THROUGH` [`00ba50ac`](#insn-00ba50ac) → [`00ba50b0`](#insn-00ba50b0)
- ブロック [`00ba50b0`](#insn-00ba50b0) 範囲 `[['00ba50b0', '00ba50bf']]`
  - `FALL_THROUGH` [`00ba50bc`](#insn-00ba50bc) → [`00ba50c0`](#insn-00ba50c0)
- ブロック [`00ba50c0`](#insn-00ba50c0) 範囲 `[['00ba50c0', '00ba5107']]`
  - `FALL_THROUGH` [`00ba5104`](#insn-00ba5104) → [`00ba5108`](#insn-00ba5108)
- ブロック [`00ba5108`](#insn-00ba5108) 範囲 `[['00ba5108', '00ba510b']]`
  - `FALL_THROUGH` [`00ba5108`](#insn-00ba5108) → [`00ba510c`](#insn-00ba510c)
- ブロック [`00ba510c`](#insn-00ba510c) 範囲 `[['00ba510c', '00ba512f']]`
  - `CONDITIONAL_JUMP` [`00ba512c`](#insn-00ba512c) → [`00ba5094`](#insn-00ba5094)
  - `FALL_THROUGH` [`00ba512c`](#insn-00ba512c) → [`00ba5130`](#insn-00ba5130)
- ブロック [`00ba5130`](#insn-00ba5130) 範囲 `[['00ba5130', '00ba513b']]`
  - `UNCONDITIONAL_JUMP` [`00ba5138`](#insn-00ba5138) → [`00ba509c`](#insn-00ba509c)
- ブロック [`00ba513c`](#insn-00ba513c) 範囲 `[['00ba513c', '00ba513f']]`
  - `FALL_THROUGH` [`00ba513c`](#insn-00ba513c) → [`00ba5140`](#insn-00ba5140)
- ブロック [`00ba5140`](#insn-00ba5140) 範囲 `[['00ba5140', '00ba5147']]`
  - `CONDITIONAL_JUMP` [`00ba5144`](#insn-00ba5144) → [`00ba5010`](#insn-00ba5010)
  - `FALL_THROUGH` [`00ba5144`](#insn-00ba5144) → [`00ba5148`](#insn-00ba5148)
- ブロック [`00ba5148`](#insn-00ba5148) 範囲 `[['00ba5148', '00ba515f']]`
  - `CONDITIONAL_JUMP` [`00ba515c`](#insn-00ba515c) → [`00ba519c`](#insn-00ba519c)
  - `FALL_THROUGH` [`00ba515c`](#insn-00ba515c) → [`00ba5160`](#insn-00ba5160)
- ブロック [`00ba5160`](#insn-00ba5160) 範囲 `[['00ba5160', '00ba5167']]`
  - `UNCONDITIONAL_JUMP` [`00ba5164`](#insn-00ba5164) → [`00ba5200`](#insn-00ba5200)
- ブロック [`00ba5168`](#insn-00ba5168) 範囲 `[['00ba5168', '00ba5173']]`
  - `CONDITIONAL_JUMP` [`00ba5170`](#insn-00ba5170) → [`00ba5010`](#insn-00ba5010)
  - `FALL_THROUGH` [`00ba5170`](#insn-00ba5170) → [`00ba5174`](#insn-00ba5174)
- ブロック [`00ba5174`](#insn-00ba5174) 範囲 `[['00ba5174', '00ba5193']]`
  - `CONDITIONAL_JUMP` [`00ba5190`](#insn-00ba5190) → [`00ba5214`](#insn-00ba5214)
  - `FALL_THROUGH` [`00ba5190`](#insn-00ba5190) → [`00ba5194`](#insn-00ba5194)
- ブロック [`00ba5194`](#insn-00ba5194) 範囲 `[['00ba5194', '00ba519b']]`
  - `UNCONDITIONAL_JUMP` [`00ba5198`](#insn-00ba5198) → [`00ba5284`](#insn-00ba5284)
- ブロック [`00ba519c`](#insn-00ba519c) 範囲 `[['00ba519c', '00ba51af']]`
  - `CONDITIONAL_JUMP` [`00ba51ac`](#insn-00ba51ac) → [`00ba51c4`](#insn-00ba51c4)
  - `FALL_THROUGH` [`00ba51ac`](#insn-00ba51ac) → [`00ba51b0`](#insn-00ba51b0)
- ブロック [`00ba51b0`](#insn-00ba51b0) 範囲 `[['00ba51b0', '00ba51bb']]`
  - `CONDITIONAL_JUMP` [`00ba51b8`](#insn-00ba51b8) → [`00ba51c4`](#insn-00ba51c4)
  - `FALL_THROUGH` [`00ba51b8`](#insn-00ba51b8) → [`00ba51bc`](#insn-00ba51bc)
- ブロック [`00ba51bc`](#insn-00ba51bc) 範囲 `[['00ba51bc', '00ba51c3']]`
  - `UNCONDITIONAL_JUMP` [`00ba51c0`](#insn-00ba51c0) → [`00ba5200`](#insn-00ba5200)
- ブロック [`00ba51c4`](#insn-00ba51c4) 範囲 `[['00ba51c4', '00ba51df']]`
  - `FALL_THROUGH` [`00ba51dc`](#insn-00ba51dc) → [`00ba51e0`](#insn-00ba51e0)
- ブロック [`00ba51e0`](#insn-00ba51e0) 範囲 `[['00ba51e0', '00ba51f7']]`
  - `CONDITIONAL_JUMP` [`00ba51f4`](#insn-00ba51f4) → [`00ba51e0`](#insn-00ba51e0)
  - `FALL_THROUGH` [`00ba51f4`](#insn-00ba51f4) → [`00ba51f8`](#insn-00ba51f8)
- ブロック [`00ba51f8`](#insn-00ba51f8) 範囲 `[['00ba51f8', '00ba51ff']]`
  - `CONDITIONAL_JUMP` [`00ba51fc`](#insn-00ba51fc) → [`00ba5010`](#insn-00ba5010)
  - `FALL_THROUGH` [`00ba51fc`](#insn-00ba51fc) → [`00ba5200`](#insn-00ba5200)
- ブロック [`00ba5200`](#insn-00ba5200) 範囲 `[['00ba5200', '00ba520f']]`
  - `CONDITIONAL_JUMP` [`00ba520c`](#insn-00ba520c) → [`00ba5200`](#insn-00ba5200)
  - `FALL_THROUGH` [`00ba520c`](#insn-00ba520c) → [`00ba5210`](#insn-00ba5210)
- ブロック [`00ba5210`](#insn-00ba5210) 範囲 `[['00ba5210', '00ba5213']]`
  - `UNCONDITIONAL_JUMP` [`00ba5210`](#insn-00ba5210) → [`00ba5010`](#insn-00ba5010)
- ブロック [`00ba5214`](#insn-00ba5214) 範囲 `[['00ba5214', '00ba5223']]`
  - `FALL_THROUGH` [`00ba5220`](#insn-00ba5220) → [`00ba5224`](#insn-00ba5224)
- ブロック [`00ba5224`](#insn-00ba5224) 範囲 `[['00ba5224', '00ba5227']]`
  - `CONDITIONAL_JUMP` [`00ba5224`](#insn-00ba5224) → [`00ba5240`](#insn-00ba5240)
  - `FALL_THROUGH` [`00ba5224`](#insn-00ba5224) → [`00ba5228`](#insn-00ba5228)
- ブロック [`00ba5228`](#insn-00ba5228) 範囲 `[['00ba5228', '00ba522f']]`
  - `FALL_THROUGH` [`00ba522c`](#insn-00ba522c) → [`00ba5230`](#insn-00ba5230)
- ブロック [`00ba5230`](#insn-00ba5230) 範囲 `[['00ba5230', '00ba5237']]`
  - `CONDITIONAL_JUMP` [`00ba5234`](#insn-00ba5234) → [`00ba5240`](#insn-00ba5240)
  - `FALL_THROUGH` [`00ba5234`](#insn-00ba5234) → [`00ba5238`](#insn-00ba5238)
- ブロック [`00ba5238`](#insn-00ba5238) 範囲 `[['00ba5238', '00ba523f']]`
  - `UNCONDITIONAL_JUMP` [`00ba523c`](#insn-00ba523c) → [`00ba5284`](#insn-00ba5284)
- ブロック [`00ba5240`](#insn-00ba5240) 範囲 `[['00ba5240', '00ba525b']]`
  - `FALL_THROUGH` [`00ba5258`](#insn-00ba5258) → [`00ba525c`](#insn-00ba525c)
- ブロック [`00ba525c`](#insn-00ba525c) 範囲 `[['00ba525c', '00ba5277']]`
  - `CONDITIONAL_JUMP` [`00ba5274`](#insn-00ba5274) → [`00ba525c`](#insn-00ba525c)
  - `FALL_THROUGH` [`00ba5274`](#insn-00ba5274) → [`00ba5278`](#insn-00ba5278)
- ブロック [`00ba5278`](#insn-00ba5278) 範囲 `[['00ba5278', '00ba5283']]`
  - `CONDITIONAL_JUMP` [`00ba5280`](#insn-00ba5280) → [`00ba5010`](#insn-00ba5010)
  - `FALL_THROUGH` [`00ba5280`](#insn-00ba5280) → [`00ba5284`](#insn-00ba5284)
- ブロック [`00ba5284`](#insn-00ba5284) 範囲 `[['00ba5284', '00ba528f']]`
  - `FALL_THROUGH` [`00ba528c`](#insn-00ba528c) → [`00ba5290`](#insn-00ba5290)
- ブロック [`00ba5290`](#insn-00ba5290) 範囲 `[['00ba5290', '00ba5293']]`
  - `CONDITIONAL_JUMP` [`00ba5290`](#insn-00ba5290) → [`00ba5284`](#insn-00ba5284)
  - `FALL_THROUGH` [`00ba5290`](#insn-00ba5290) → [`00ba5294`](#insn-00ba5294)
- ブロック [`00ba5294`](#insn-00ba5294) 範囲 `[['00ba5294', '00ba5297']]`
  - `UNCONDITIONAL_JUMP` [`00ba5294`](#insn-00ba5294) → [`00ba5010`](#insn-00ba5010)

## 命令位置別の参照

- [`00ba4ef0`](#insn-00ba4ef0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4ef4`](#insn-00ba4ef4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4ef8`](#insn-00ba4ef8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4efc`](#insn-00ba4efc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f00`](#insn-00ba4f00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f04`](#insn-00ba4f04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f0c`](#insn-00ba4f0c) → [`00ba5010`](#insn-00ba5010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f28`](#insn-00ba4f28) → [`00ba4f40`](#insn-00ba4f40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f30`](#insn-00ba4f30) → [`00ba4fcc`](#insn-00ba4fcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4f3c`](#insn-00ba4f3c) → [`00ba5010`](#insn-00ba5010) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fa0`](#insn-00ba4fa0) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fbc`](#insn-00ba4fbc) → [`00ba5004`](#insn-00ba5004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fc8`](#insn-00ba4fc8) → [`00ba500c`](#insn-00ba500c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fd0`](#insn-00ba4fd0) → [`00ba5030`](#insn-00ba5030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fe4`](#insn-00ba4fe4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fe8`](#insn-00ba4fe8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4fec`](#insn-00ba4fec) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4ff0`](#insn-00ba4ff0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4ff4`](#insn-00ba4ff4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba4ff8`](#insn-00ba4ff8) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5000`](#insn-00ba5000) → [`00c5e040`](../00c5e/00c5e040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e040` · 推定シンボル `None` · 推定型 `None`
- [`00ba5010`](#insn-00ba5010) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5014`](#insn-00ba5014) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5018`](#insn-00ba5018) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba501c`](#insn-00ba501c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5020`](#insn-00ba5020) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5024`](#insn-00ba5024) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5054`](#insn-00ba5054) → [`00c5de50`](../00c5d/00c5de50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5de50` · 推定シンボル `None` · 推定型 `None`
- [`00ba5070`](#insn-00ba5070) → [`00c5de50`](../00c5d/00c5de50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5de50` · 推定シンボル `None` · 推定型 `None`
- [`00ba5074`](#insn-00ba5074) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5078`](#insn-00ba5078) → [`00ba513c`](#insn-00ba513c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5084`](#insn-00ba5084) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba508c`](#insn-00ba508c) → [`00ba50b0`](#insn-00ba50b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5090`](#insn-00ba5090) → [`00ba5168`](#insn-00ba5168) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba50a4`](#insn-00ba50a4) → [`00ba5140`](#insn-00ba5140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba50ac`](#insn-00ba50ac) → [`00ba5168`](#insn-00ba5168) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5110`](#insn-00ba5110) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00ba512c`](#insn-00ba512c) → [`00ba5094`](#insn-00ba5094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5138`](#insn-00ba5138) → [`00ba509c`](#insn-00ba509c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5144`](#insn-00ba5144) → [`00ba5010`](#insn-00ba5010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba515c`](#insn-00ba515c) → [`00ba519c`](#insn-00ba519c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5164`](#insn-00ba5164) → [`00ba5200`](#insn-00ba5200) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5168`](#insn-00ba5168) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5170`](#insn-00ba5170) → [`00ba5010`](#insn-00ba5010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5174`](#insn-00ba5174) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5190`](#insn-00ba5190) → [`00ba5214`](#insn-00ba5214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5198`](#insn-00ba5198) → [`00ba5284`](#insn-00ba5284) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba51ac`](#insn-00ba51ac) → [`00ba51c4`](#insn-00ba51c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba51b8`](#insn-00ba51b8) → [`00ba51c4`](#insn-00ba51c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba51c0`](#insn-00ba51c0) → [`00ba5200`](#insn-00ba5200) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba51f4`](#insn-00ba51f4) → [`00ba51e0`](#insn-00ba51e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba51fc`](#insn-00ba51fc) → [`00ba5010`](#insn-00ba5010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba520c`](#insn-00ba520c) → [`00ba5200`](#insn-00ba5200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5210`](#insn-00ba5210) → [`00ba5010`](#insn-00ba5010) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5224`](#insn-00ba5224) → [`00ba5240`](#insn-00ba5240) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5234`](#insn-00ba5234) → [`00ba5240`](#insn-00ba5240) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba523c`](#insn-00ba523c) → [`00ba5284`](#insn-00ba5284) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5274`](#insn-00ba5274) → [`00ba525c`](#insn-00ba525c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5280`](#insn-00ba5280) → [`00ba5010`](#insn-00ba5010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5290`](#insn-00ba5290) → [`00ba5284`](#insn-00ba5284) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba5294`](#insn-00ba5294) → [`00ba5010`](#insn-00ba5010) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ba4ef0`](#insn-00ba4ef0)

~~~json
{
  "source": "00ba4ef0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4ef4`](#insn-00ba4ef4)

~~~json
{
  "source": "00ba4ef4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4ef8`](#insn-00ba4ef8)

~~~json
{
  "source": "00ba4ef8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4efc`](#insn-00ba4efc)

~~~json
{
  "source": "00ba4efc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f00`](#insn-00ba4f00)

~~~json
{
  "source": "00ba4f00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f04`](#insn-00ba4f04)

~~~json
{
  "source": "00ba4f04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f0c`](#insn-00ba4f0c)

~~~json
{
  "source": "00ba4f0c",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f28`](#insn-00ba4f28)

~~~json
{
  "source": "00ba4f28",
  "target": "00ba4f40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f30`](#insn-00ba4f30)

~~~json
{
  "source": "00ba4f30",
  "target": "00ba4fcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4f3c`](#insn-00ba4f3c)

~~~json
{
  "source": "00ba4f3c",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fa0`](#insn-00ba4fa0)

~~~json
{
  "source": "00ba4fa0",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba4fbc`](#insn-00ba4fbc)

~~~json
{
  "source": "00ba4fbc",
  "target": "00ba5004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fc8`](#insn-00ba4fc8)

~~~json
{
  "source": "00ba4fc8",
  "target": "00ba500c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fd0`](#insn-00ba4fd0)

~~~json
{
  "source": "00ba4fd0",
  "target": "00ba5030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fe4`](#insn-00ba4fe4)

~~~json
{
  "source": "00ba4fe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fe8`](#insn-00ba4fe8)

~~~json
{
  "source": "00ba4fe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4fec`](#insn-00ba4fec)

~~~json
{
  "source": "00ba4fec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4ff0`](#insn-00ba4ff0)

~~~json
{
  "source": "00ba4ff0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4ff4`](#insn-00ba4ff4)

~~~json
{
  "source": "00ba4ff4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba4ff8`](#insn-00ba4ff8)

~~~json
{
  "source": "00ba4ff8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5000`](#insn-00ba5000)

~~~json
{
  "source": "00ba5000",
  "target": "00c5e040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba5010`](#insn-00ba5010)

~~~json
{
  "source": "00ba5010",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5014`](#insn-00ba5014)

~~~json
{
  "source": "00ba5014",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5018`](#insn-00ba5018)

~~~json
{
  "source": "00ba5018",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba501c`](#insn-00ba501c)

~~~json
{
  "source": "00ba501c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5020`](#insn-00ba5020)

~~~json
{
  "source": "00ba5020",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5024`](#insn-00ba5024)

~~~json
{
  "source": "00ba5024",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5054`](#insn-00ba5054)

~~~json
{
  "source": "00ba5054",
  "target": "00c5de50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba5070`](#insn-00ba5070)

~~~json
{
  "source": "00ba5070",
  "target": "00c5de50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba5074`](#insn-00ba5074)

~~~json
{
  "source": "00ba5074",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5078`](#insn-00ba5078)

~~~json
{
  "source": "00ba5078",
  "target": "00ba513c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5084`](#insn-00ba5084)

~~~json
{
  "source": "00ba5084",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba508c`](#insn-00ba508c)

~~~json
{
  "source": "00ba508c",
  "target": "00ba50b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5090`](#insn-00ba5090)

~~~json
{
  "source": "00ba5090",
  "target": "00ba5168",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba50a4`](#insn-00ba50a4)

~~~json
{
  "source": "00ba50a4",
  "target": "00ba5140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba50ac`](#insn-00ba50ac)

~~~json
{
  "source": "00ba50ac",
  "target": "00ba5168",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5110`](#insn-00ba5110)

~~~json
{
  "source": "00ba5110",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba512c`](#insn-00ba512c)

~~~json
{
  "source": "00ba512c",
  "target": "00ba5094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5138`](#insn-00ba5138)

~~~json
{
  "source": "00ba5138",
  "target": "00ba509c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5144`](#insn-00ba5144)

~~~json
{
  "source": "00ba5144",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba515c`](#insn-00ba515c)

~~~json
{
  "source": "00ba515c",
  "target": "00ba519c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5164`](#insn-00ba5164)

~~~json
{
  "source": "00ba5164",
  "target": "00ba5200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5168`](#insn-00ba5168)

~~~json
{
  "source": "00ba5168",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5170`](#insn-00ba5170)

~~~json
{
  "source": "00ba5170",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5174`](#insn-00ba5174)

~~~json
{
  "source": "00ba5174",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5190`](#insn-00ba5190)

~~~json
{
  "source": "00ba5190",
  "target": "00ba5214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5198`](#insn-00ba5198)

~~~json
{
  "source": "00ba5198",
  "target": "00ba5284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba51ac`](#insn-00ba51ac)

~~~json
{
  "source": "00ba51ac",
  "target": "00ba51c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba51b8`](#insn-00ba51b8)

~~~json
{
  "source": "00ba51b8",
  "target": "00ba51c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba51c0`](#insn-00ba51c0)

~~~json
{
  "source": "00ba51c0",
  "target": "00ba5200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba51f4`](#insn-00ba51f4)

~~~json
{
  "source": "00ba51f4",
  "target": "00ba51e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba51fc`](#insn-00ba51fc)

~~~json
{
  "source": "00ba51fc",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba520c`](#insn-00ba520c)

~~~json
{
  "source": "00ba520c",
  "target": "00ba5200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5210`](#insn-00ba5210)

~~~json
{
  "source": "00ba5210",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5224`](#insn-00ba5224)

~~~json
{
  "source": "00ba5224",
  "target": "00ba5240",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5234`](#insn-00ba5234)

~~~json
{
  "source": "00ba5234",
  "target": "00ba5240",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba523c`](#insn-00ba523c)

~~~json
{
  "source": "00ba523c",
  "target": "00ba5284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5274`](#insn-00ba5274)

~~~json
{
  "source": "00ba5274",
  "target": "00ba525c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5280`](#insn-00ba5280)

~~~json
{
  "source": "00ba5280",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5290`](#insn-00ba5290)

~~~json
{
  "source": "00ba5290",
  "target": "00ba5284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba5294`](#insn-00ba5294)

~~~json
{
  "source": "00ba5294",
  "target": "00ba5010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
