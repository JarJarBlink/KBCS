# 00ba1cac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ba1a28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba1a28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-61eb359873a8ad7fdb7a74214a7a4404)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ba1cac",
  "name": "_ZNK10reflection7Service6VerifyERN11flatbuffers16VerifierTemplateILb0EEE",
  "size": 1720,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1ded917558d9051ed5c7b5a066bfe3eb9a9dbc1e190b215f638d2574b6687e11",
  "source_text_sha256": "1ded917558d9051ed5c7b5a066bfe3eb9a9dbc1e190b215f638d2574b6687e11",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ba1cac",
        "00ba2363"
      ]
    ],
    "bytes_sha256": "e4c1f47871b37dab1618cdbe9f71b3600f3694b3f0370326d556bd579e2211ea",
    "instruction_count": 430,
    "instruction_bytes": 1720,
    "body_bytes": 1720,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5dcd0](../00c5d/00c5dcd0.md)

## 呼び出し先

- [00c5dcc0](../00c5d/00c5dcc0.md)
- [00c5dce0](../00c5d/00c5dce0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 17311 bytes

~~~c

undefined8
_ZNK10reflection7Service6VerifyERN11flatbuffers16VerifierTemplateILb0EEE(int *param_1,long *param_2)

{
  uint uVar1;
  uint uVar2;
  ulong uVar3;
  uint *puVar4;
  uint *puVar5;
  ushort uVar6;
  int iVar7;
  ulong uVar8;
  ulong uVar9;
  long lVar10;
  long lVar11;
  ulong uVar12;
  ulong uVar13;
  ushort *puVar14;
  ulong uVar15;
  
  lVar11 = *param_2;
  uVar13 = (long)param_1 - lVar11;
  if (((uVar13 & 3) == 0) || ((char)param_2[3] == '\0')) {
    uVar8 = param_2[1];
    if (uVar8 < 5) {
      return 0;
    }
    uVar12 = uVar8 - 4;
    if (uVar12 < uVar13) {
      return 0;
    }
    iVar7 = *param_1;
    uVar1 = (int)param_2[7] + 1;
    uVar2 = *(int *)((long)param_2 + 0x3c) + 1;
    *(uint *)(param_2 + 7) = uVar1;
    *(uint *)((long)param_2 + 0x3c) = uVar2;
    if ((((uVar1 <= *(uint *)(param_2 + 2)) && (uVar2 <= *(uint *)((long)param_2 + 0x14))) &&
        ((uVar9 = uVar13 - (long)iVar7, (uVar9 & 1) == 0 || ((char)param_2[3] == '\0')))) &&
       (uVar9 <= uVar8 - 2)) {
      uVar6 = *(ushort *)(lVar11 + uVar9);
      if ((((uVar6 & 1) == 0) || ((char)param_2[3] == '\0')) && ((uVar6 & 1) == 0)) {
        if (uVar8 <= uVar6) {
          return 0;
        }
        if (uVar8 - uVar6 < uVar9) {
          return 0;
        }
        puVar14 = (ushort *)((long)param_1 - (long)*param_1);
        if ((4 < *puVar14) && (uVar9 = (ulong)puVar14[2], uVar9 != 0)) {
          uVar3 = uVar13 + uVar9;
                    /* try { // try from 00ba1d8c to 00ca1d93 has its CatchHandler @ 00ba21cc */
          if ((uVar3 & 3) == 0) {
            if (uVar12 < uVar3) {
              return 0;
            }
          }
          else {
            if ((char)param_2[3] != '\0') {
              return 0;
            }
            if (uVar12 < uVar3) {
              return 0;
            }
          }
          if ((0 < (int)*(uint *)(lVar11 + uVar3)) &&
             (uVar15 = uVar8 - 1, uVar3 + *(uint *)(lVar11 + uVar3) <= uVar15)) {
            puVar4 = (uint *)((long)((long)param_1 + uVar9) +
                             (ulong)*(uint *)((long)param_1 + uVar9));
            if (puVar4 != (uint *)0x0) {
              uVar9 = (long)puVar4 - lVar11;
              if ((uVar9 & 3) == 0) {
                if (uVar12 < uVar9) {
                  return 0;
                }
              }
              else {
                if ((char)param_2[3] != '\0') {
                  return 0;
                }
                if (uVar12 < uVar9) {
                  return 0;
                }
              }
              if ((ulong)param_2[4] <= (ulong)*puVar4) {
                return 0;
              }
              uVar3 = (ulong)*puVar4 + 4;
              if (uVar15 < uVar3 + uVar9) {
                return 0;
              }
              if (uVar8 <= uVar3) {
                return 0;
              }
              if (uVar8 - uVar3 < uVar9) {
                return 0;
              }
                    /* try { // try from 00ba1e60 to 00ca1ef7 has its CatchHandler @ 00ba220c */
              if (*(char *)(lVar11 + uVar3 + uVar9) != '\0') {
                return 0;
              }
            }
            lVar10 = -(long)*param_1;
            if (6 < *puVar14) {
              if ((ulong)puVar14[3] != 0) {
                uVar13 = uVar13 + puVar14[3];
                if ((uVar13 & 3) == 0) {
                  if (uVar12 < uVar13) {
                    return 0;
                  }
                }
                else {
                  if ((char)param_2[3] != '\0') {
                    return 0;
                  }
                  if (uVar12 < uVar13) {
                    return 0;
                  }
                }
                if ((int)*(uint *)(lVar11 + uVar13) < 1) {
                  return 0;
                }
                if (uVar15 < uVar13 + *(uint *)(lVar11 + uVar13)) {
                  return 0;
                }
              }
              if ((ulong)puVar14[3] != 0) {
                puVar5 = (uint *)((long)param_1 + (ulong)puVar14[3]);
                puVar4 = (uint *)((long)puVar5 + (ulong)*puVar5);
                if (puVar4 != (uint *)0x0) {
                  uVar13 = (long)puVar4 - lVar11;
                  if ((uVar13 & 3) == 0) {
                    if (uVar12 < uVar13) {
                      return 0;
                    }
                  }
                  else {
                    if ((char)param_2[3] != '\0') {
                      return 0;
                    }
                    if (uVar12 < uVar13) {
                      return 0;
                    }
                  }
                  if ((ulong)param_2[4] >> 2 <= (ulong)*puVar4) {
                    return 0;
                  }
                  uVar12 = (ulong)*puVar4 * 4 + 4;
                  if (uVar8 <= uVar12) {
                    return 0;
                  }
                  if (uVar8 - uVar12 < uVar13) {
                    return 0;
                  }
                }
                puVar5 = (uint *)((long)puVar5 + (ulong)*puVar5);
                if ((puVar5 != (uint *)0x0) && (*puVar5 != 0)) {
                  uVar8 = 0;
                  uVar13 = 0;
                  do {
                    puVar4 = (uint *)((long)puVar5 + (uVar8 & 0xfffffffc) + 4);
                    uVar12 = _ZNK10reflection7RPCCall6VerifyERN11flatbuffers16VerifierTemplateILb0EEE
                                       ((long)puVar4 + (ulong)*puVar4,param_2);
                    if ((uVar12 & 1) == 0) {
                      return 0;
                    }
                    /* try { // try from 00ba1f6c to 00ca1f73 has its CatchHandler @ 00ba21ac */
                    uVar13 = uVar13 + 1;
                    uVar8 = uVar8 + 4;
                    /* try { // try from 00ba1f74 to 00ca1f9b has its CatchHandler @ 00ba1550 */
                  } while (uVar13 < *puVar5);
                  lVar10 = -(long)*param_1;
                }
              }
            }
            puVar14 = (ushort *)((long)param_1 + lVar10);
            if (8 < *puVar14) {
              if ((ulong)puVar14[4] != 0) {
                    /* try { // try from 00ba1f9c to 00ca1fa7 has its CatchHandler @ 00ba2208 */
                uVar13 = (long)param_1 + ((ulong)puVar14[4] - *param_2);
                if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                  return 0;
                }
                uVar8 = param_2[1];
                if (uVar8 < 5) {
                  return 0;
                }
                if (uVar8 - 4 < uVar13) {
                  return 0;
                }
                uVar1 = *(uint *)(*param_2 + uVar13);
                if ((int)uVar1 < 1) {
                  return 0;
                }
                if (uVar8 - 1 < uVar13 + uVar1) {
                  return 0;
                }
              }
              if ((ulong)puVar14[4] != 0) {
                puVar5 = (uint *)((long)param_1 + (ulong)puVar14[4]);
                puVar4 = (uint *)((long)puVar5 + (ulong)*puVar5);
                if (puVar4 != (uint *)0x0) {
                  uVar13 = (long)puVar4 - *param_2;
                  if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                    return 0;
                  }
                    /* try { // try from 00ba2020 to 00ca2027 has its CatchHandler @ 00ba21d0 */
                  uVar8 = param_2[1];
                  if (uVar8 < 5) {
                    return 0;
                  }
                  if (uVar8 - 4 < uVar13) {
                    return 0;
                  }
                    /* try { // try from 00ba203c to 00ca2043 has its CatchHandler @ 00ba21a8 */
                    /* catch() { ... } // from try @ 00ba181c with catch @ 00ba2044
                       try { // try from 00ba2044 to 00ca2263 has its CatchHandler @ 00ba1550 */
                  if ((ulong)param_2[4] >> 2 <= (ulong)*puVar4) {
                    return 0;
                  }
                    /* catch() { ... } // from try @ 00ba1804 with catch @ 00ba204c */
                    /* catch() { ... } // from try @ 00ba17f8 with catch @ 00ba2050 */
                  uVar12 = (ulong)*puVar4 * 4 + 4;
                  if (uVar8 <= uVar12) {
                    return 0;
                  }
                    /* catch() { ... } // from try @ 00ba173c with catch @ 00ba2064 */
                  if (uVar8 - uVar12 < uVar13) {
                    return 0;
                  }
                }
                puVar5 = (uint *)((long)puVar5 + (ulong)*puVar5);
                if ((puVar5 != (uint *)0x0) && (*puVar5 != 0)) {
                  uVar8 = 0;
                  uVar13 = 0;
                  do {
                    puVar4 = (uint *)((long)puVar5 + (uVar8 & 0xfffffffc) + 4);
                    uVar12 = _ZNK10reflection8KeyValue6VerifyERN11flatbuffers16VerifierTemplateILb0EEE
                                       ((long)puVar4 + (ulong)*puVar4,param_2);
                    if ((uVar12 & 1) == 0) {
                      return 0;
                    }
                    uVar13 = uVar13 + 1;
                    uVar8 = uVar8 + 4;
                  } while (uVar13 < *puVar5);
                  lVar10 = -(long)*param_1;
                }
              }
            }
            puVar14 = (ushort *)((long)param_1 + lVar10);
            if (10 < *puVar14) {
              if ((ulong)puVar14[5] != 0) {
                uVar13 = (long)param_1 + ((ulong)puVar14[5] - *param_2);
                if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                  return 0;
                }
                uVar8 = param_2[1];
                if (uVar8 < 5) {
                  return 0;
                }
                if (uVar8 - 4 < uVar13) {
                  return 0;
                }
                uVar1 = *(uint *)(*param_2 + uVar13);
                    /* catch() { ... } // from try @ 00ba1728 with catch @ 00ba2118 */
                if ((int)uVar1 < 1) {
                  return 0;
                }
                    /* catch() { ... } // from try @ 00ba1700 with catch @ 00ba211c */
                    /* catch() { ... } // from try @ 00ba16d4 with catch @ 00ba2120 */
                    /* catch() { ... } // from try @ 00ba16a8 with catch @ 00ba2124 */
                    /* catch() { ... } // from try @ 00ba1668 with catch @ 00ba2128 */
                if (uVar8 - 1 < uVar13 + uVar1) {
                  return 0;
                }
              }
              if ((ulong)puVar14[5] != 0) {
                puVar5 = (uint *)((long)param_1 + (ulong)puVar14[5]);
                    /* catch() { ... } // from try @ 00ba1638 with catch @ 00ba213c */
                puVar4 = (uint *)((long)puVar5 + (ulong)*puVar5);
                    /* catch() { ... } // from try @ 00ba160c with catch @ 00ba2140 */
                if (puVar4 != (uint *)0x0) {
                  uVar13 = (long)puVar4 - *param_2;
                  if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                    return 0;
                  }
                  uVar8 = param_2[1];
                  if (uVar8 < 5) {
                    return 0;
                  }
                  if (uVar8 - 4 < uVar13) {
                    return 0;
                  }
                    /* catch() { ... } // from try @ 00ba15dc with catch @ 00ba2184 */
                  if ((ulong)param_2[4] >> 2 <= (ulong)*puVar4) {
                    return 0;
                  }
                  uVar12 = (ulong)*puVar4 * 4 + 4;
                    /* catch() { ... } // from try @ 00ba15b0 with catch @ 00ba2190 */
                  if (uVar8 <= uVar12) {
                    return 0;
                  }
                    /* catch() { ... } // from try @ 00ba1588 with catch @ 00ba21a0 */
                  if (uVar8 - uVar12 < uVar13) {
                    return 0;
                  }
                }
                    /* catch() { ... } // from try @ 00ba203c with catch @ 00ba21a8 */
                puVar5 = (uint *)((long)puVar5 + (ulong)*puVar5);
                    /* catch() { ... } // from try @ 00ba1f6c with catch @ 00ba21ac */
                if ((puVar5 != (uint *)0x0) && (*puVar5 != 0)) {
                  uVar8 = param_2[1];
                  uVar13 = 0;
                    /* catch() { ... } // from try @ 00ba1d8c with catch @ 00ba21cc */
                    /* catch() { ... } // from try @ 00ba2020 with catch @ 00ba21d0 */
                  do {
                    puVar4 = (uint *)((long)puVar5 + (uVar13 & 0xfffffffc) + 4);
                    /* catch() { ... } // from try @ 00ba1964 with catch @ 00ba21e8 */
                    puVar4 = (uint *)((long)puVar4 + (ulong)*puVar4);
                    uVar12 = (long)puVar4 - *param_2;
                    /* catch() { ... } // from try @ 00ba18f0 with catch @ 00ba21f0 */
                    /* catch() { ... } // from try @ 00ba188c with catch @ 00ba21f8 */
                    /* catch() { ... } // from try @ 00ba18a0 with catch @ 00ba2200 */
                    if ((char)param_2[3] != '\0' && (uVar12 & 3) != 0) {
                      return 0;
                    }
                    /* catch() { ... } // from try @ 00ba19d0 with catch @ 00ba2208
                       catch() { ... } // from try @ 00ba1f9c with catch @ 00ba2208 */
                    if (uVar8 < 5) {
                      return 0;
                    }
                    /* catch() { ... } // from try @ 00ba1e60 with catch @ 00ba220c */
                    if (uVar8 - 4 < uVar12) {
                      return 0;
                    }
                    uVar9 = (ulong)*puVar4;
                    if ((ulong)param_2[4] <= uVar9) {
                      return 0;
                    }
                    uVar9 = uVar9 + 4;
                    if (uVar8 - 1 < uVar9 + uVar12) {
                      return 0;
                    }
                    if (uVar8 <= uVar9) {
                      return 0;
                    }
                    if (uVar8 - uVar9 < uVar12) {
                      return 0;
                    }
                    if (*(char *)(*param_2 + uVar9 + uVar12) != '\0') {
                      return 0;
                    }
                    uVar13 = uVar13 + 4;
                  } while ((ulong)*puVar5 * 4 - uVar13 != 0);
                }
              }
              if (0xc < *puVar14) {
                    /* catch() { ... } // from try @ 00ba2338 with catch @ 00ba2264
                       catch() { ... } // from try @ 00ba2374 with catch @ 00ba2264
                       catch() { ... } // from try @ 00ba2438 with catch @ 00ba2264
                       catch() { ... } // from try @ 00ba250c with catch @ 00ba2264
                       catch() { ... } // from try @ 00ba2610 with catch @ 00ba2264 */
                if ((ulong)puVar14[6] != 0) {
                  uVar13 = (long)param_1 + ((ulong)puVar14[6] - *param_2);
                  if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                    return 0;
                  }
                  uVar8 = param_2[1];
                  if (uVar8 < 5) {
                    return 0;
                  }
                    /* try { // try from 00ba22a0 to 00ca22a3 has its CatchHandler @ 00ba2638 */
                  if (uVar8 - 4 < uVar13) {
                    return 0;
                  }
                  uVar1 = *(uint *)(*param_2 + uVar13);
                    /* try { // try from 00ba22ac to 00ca22c3 has its CatchHandler @ 00ba263c */
                  if ((int)uVar1 < 1) {
                    return 0;
                  }
                  if (uVar8 - 1 < uVar13 + uVar1) {
                    return 0;
                  }
                }
                if (((ulong)puVar14[6] != 0) &&
                   (puVar4 = (uint *)((long)param_1 + (ulong)puVar14[6]),
                   puVar4 = (uint *)((long)puVar4 + (ulong)*puVar4), puVar4 != (uint *)0x0)) {
                  uVar13 = (long)puVar4 - *param_2;
                  if (((uVar13 & 3) != 0) && ((char)param_2[3] != '\0')) {
                    return 0;
                  }
                  uVar8 = param_2[1];
                  if (uVar8 < 5) {
                    return 0;
                  }
                  if (uVar8 - 4 < uVar13) {
                    return 0;
                  }
                  if ((ulong)param_2[4] <= (ulong)*puVar4) {
                    return 0;
                  }
                  uVar12 = (ulong)*puVar4 + 4;
                    /* try { // try from 00ba2330 to 00ca2337 has its CatchHandler @ 00ba2688 */
                  if (uVar8 - 1 < uVar12 + uVar13) {
                    return 0;
                  }
                    /* try { // try from 00ba2338 to 00ca236b has its CatchHandler @ 00ba2264 */
                  if (uVar8 <= uVar12) {
                    return 0;
                  }
                  if (uVar8 - uVar12 < uVar13) {
                    return 0;
                  }
                  if (*(char *)(*param_2 + uVar12 + uVar13) != '\0') {
                    return 0;
                  }
                }
              }
            }
            *(int *)(param_2 + 7) = (int)param_2[7] + -1;
            return 1;
          }
        }
      }
    }
  }
  return 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ba1cac"></a> `00ba1cac` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00ba1cb0"></a> `00ba1cb0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba1cb4"></a> `00ba1cb4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba1cb8"></a> `00ba1cb8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba1cbc"></a> `00ba1cbc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00ba1cc0"></a> `00ba1cc0` | `2a 00 40 f9` | ldr x10,[x1] | `FALL_THROUGH`
<a id="insn-00ba1cc4"></a> `00ba1cc4` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00ba1cc8"></a> `00ba1cc8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ba1ccc"></a> `00ba1ccc` | `0c 00 0a cb` | sub x12,x0,x10 | `FALL_THROUGH`
<a id="insn-00ba1cd0"></a> `00ba1cd0` | `9f 05 40 f2` | tst x12,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1cd4"></a> `00ba1cd4` | `60 00 00 54` | b.eq 0x00ba1ce0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1cd8"></a> `00ba1cd8` | `68 62 40 39` | ldrb w8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1cdc"></a> `00ba1cdc` | `a8 07 00 35` | cbnz w8,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ce0"></a> `00ba1ce0` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba1ce4"></a> `00ba1ce4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1ce8"></a> `00ba1ce8` | `1f 15 00 f1` | cmp x8,#0x5 | `FALL_THROUGH`
<a id="insn-00ba1cec"></a> `00ba1cec` | `43 07 00 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1cf0"></a> `00ba1cf0` | `0b 11 00 d1` | sub x11,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1cf4"></a> `00ba1cf4` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00ba1cf8"></a> `00ba1cf8` | `e3 06 00 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1cfc"></a> `00ba1cfc` | `6d 3a 47 29` | ldp w13,w14,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00ba1d00"></a> `00ba1d00` | `6f 12 40 b9` | ldr w15,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00ba1d04"></a> `00ba1d04` | `89 02 80 b9` | ldrsw x9,[x20] | `FALL_THROUGH`
<a id="insn-00ba1d08"></a> `00ba1d08` | `b0 05 00 11` | add w16,w13,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1d0c"></a> `00ba1d0c` | `cd 05 00 11` | add w13,w14,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1d10"></a> `00ba1d10` | `1f 02 0f 6b` | cmp w16,w15 | `FALL_THROUGH`
<a id="insn-00ba1d14"></a> `00ba1d14` | `70 36 07 29` | stp w16,w13,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00ba1d18"></a> `00ba1d18` | `c8 05 00 54` | b.hi 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d1c"></a> `00ba1d1c` | `6e 16 40 b9` | ldr w14,[x19, #0x14] | `FALL_THROUGH`
<a id="insn-00ba1d20"></a> `00ba1d20` | `bf 01 0e 6b` | cmp w13,w14 | `FALL_THROUGH`
<a id="insn-00ba1d24"></a> `00ba1d24` | `68 05 00 54` | b.hi 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d28"></a> `00ba1d28` | `89 01 09 cb` | sub x9,x12,x9 | `FALL_THROUGH`
<a id="insn-00ba1d2c"></a> `00ba1d2c` | `69 00 00 36` | tbz w9,#0x0,0x00ba1d38 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d30"></a> `00ba1d30` | `6d 62 40 39` | ldrb w13,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1d34"></a> `00ba1d34` | `ed 04 00 35` | cbnz w13,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d38"></a> `00ba1d38` | `0d 09 00 d1` | sub x13,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00ba1d3c"></a> `00ba1d3c` | `bf 01 09 eb` | cmp x13,x9 | `FALL_THROUGH`
<a id="insn-00ba1d40"></a> `00ba1d40` | `83 04 00 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d44"></a> `00ba1d44` | `4d 69 69 78` | ldrh w13,[x10, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba1d48"></a> `00ba1d48` | `6d 00 00 36` | tbz w13,#0x0,0x00ba1d54 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d4c"></a> `00ba1d4c` | `6e 62 40 39` | ldrb w14,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1d50"></a> `00ba1d50` | `0e 04 00 35` | cbnz w14,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d54"></a> `00ba1d54` | `ed 03 00 37` | tbnz w13,#0x0,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d58"></a> `00ba1d58` | `0d 01 0d eb` | subs x13,x8,x13 | `FALL_THROUGH`
<a id="insn-00ba1d5c"></a> `00ba1d5c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1d60"></a> `00ba1d60` | `a9 03 00 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d64"></a> `00ba1d64` | `bf 01 09 eb` | cmp x13,x9 | `FALL_THROUGH`
<a id="insn-00ba1d68"></a> `00ba1d68` | `63 03 00 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d6c"></a> `00ba1d6c` | `89 02 80 b9` | ldrsw x9,[x20] | `FALL_THROUGH`
<a id="insn-00ba1d70"></a> `00ba1d70` | `8d 02 09 cb` | sub x13,x20,x9 | `FALL_THROUGH`
<a id="insn-00ba1d74"></a> `00ba1d74` | `ae 01 40 79` | ldrh w14,[x13] | `FALL_THROUGH`
<a id="insn-00ba1d78"></a> `00ba1d78` | `df 15 00 71` | cmp w14,#0x5 | `FALL_THROUGH`
<a id="insn-00ba1d7c"></a> `00ba1d7c` | `a3 02 00 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d80"></a> `00ba1d80` | `b0 09 40 79` | ldrh w16,[x13, #0x4] | `FALL_THROUGH`
<a id="insn-00ba1d84"></a> `00ba1d84` | `70 02 00 b4` | cbz x16,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1d88"></a> `00ba1d88` | `8f 01 10 8b` | add x15,x12,x16 | `FALL_THROUGH`
<a id="insn-00ba1d8c"></a> `00ba1d8c` | `ff 05 40 f2` | tst x15,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1d90"></a> `00ba1d90` | `e0 00 00 54` | b.eq 0x00ba1dac | `CONDITIONAL_JUMP`
<a id="insn-00ba1d94"></a> `00ba1d94` | `71 62 40 39` | ldrb w17,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1d98"></a> `00ba1d98` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1d9c"></a> `00ba1d9c` | `d1 01 00 35` | cbnz w17,0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1da0"></a> `00ba1da0` | `7f 01 0f eb` | cmp x11,x15 | `FALL_THROUGH`
<a id="insn-00ba1da4"></a> `00ba1da4` | `82 00 00 54` | b.cs 0x00ba1db4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1da8"></a> `00ba1da8` | `0b 00 00 14` | b 0x00ba1dd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba1dac"></a> `00ba1dac` | `7f 01 0f eb` | cmp x11,x15 | `FALL_THROUGH`
<a id="insn-00ba1db0"></a> `00ba1db0` | `03 01 00 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1db4"></a> `00ba1db4` | `51 69 6f b8` | ldr w17,[x10, x15, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba1db8"></a> `00ba1db8` | `3f 06 00 71` | cmp w17,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1dbc"></a> `00ba1dbc` | `ab 00 00 54` | b.lt 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1dc0"></a> `00ba1dc0` | `f1 01 11 8b` | add x17,x15,x17 | `FALL_THROUGH`
<a id="insn-00ba1dc4"></a> `00ba1dc4` | `0f 05 00 d1` | sub x15,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1dc8"></a> `00ba1dc8` | `ff 01 11 eb` | cmp x15,x17 | `FALL_THROUGH`
<a id="insn-00ba1dcc"></a> `00ba1dcc` | `e2 00 00 54` | b.cs 0x00ba1de8 | `CONDITIONAL_JUMP`
<a id="insn-00ba1dd0"></a> `00ba1dd0` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1dd4"></a> `00ba1dd4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba1dd8"></a> `00ba1dd8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba1ddc"></a> `00ba1ddc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba1de0"></a> `00ba1de0` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00ba1de4"></a> `00ba1de4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ba1de8"></a> `00ba1de8` | `90 02 10 8b` | add x16,x20,x16 | `FALL_THROUGH`
<a id="insn-00ba1dec"></a> `00ba1dec` | `11 02 40 b9` | ldr w17,[x16] | `FALL_THROUGH`
<a id="insn-00ba1df0"></a> `00ba1df0` | `11 02 11 ab` | adds x17,x16,x17 | `FALL_THROUGH`
<a id="insn-00ba1df4"></a> `00ba1df4` | `80 03 00 54` | b.eq 0x00ba1e64 | `CONDITIONAL_JUMP`
<a id="insn-00ba1df8"></a> `00ba1df8` | `30 02 0a cb` | sub x16,x17,x10 | `FALL_THROUGH`
<a id="insn-00ba1dfc"></a> `00ba1dfc` | `1f 06 40 f2` | tst x16,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1e00"></a> `00ba1e00` | `e0 00 00 54` | b.eq 0x00ba1e1c | `CONDITIONAL_JUMP`
<a id="insn-00ba1e04"></a> `00ba1e04` | `61 62 40 39` | ldrb w1,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1e08"></a> `00ba1e08` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1e0c"></a> `00ba1e0c` | `41 fe ff 35` | cbnz w1,0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e10"></a> `00ba1e10` | `7f 01 10 eb` | cmp x11,x16 | `FALL_THROUGH`
<a id="insn-00ba1e14"></a> `00ba1e14` | `82 00 00 54` | b.cs 0x00ba1e24 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e18"></a> `00ba1e18` | `ef ff ff 17` | b 0x00ba1dd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba1e1c"></a> `00ba1e1c` | `7f 01 10 eb` | cmp x11,x16 | `FALL_THROUGH`
<a id="insn-00ba1e20"></a> `00ba1e20` | `83 fd ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e24"></a> `00ba1e24` | `31 02 40 b9` | ldr w17,[x17] | `FALL_THROUGH`
<a id="insn-00ba1e28"></a> `00ba1e28` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba1e2c"></a> `00ba1e2c` | `1f 00 11 eb` | cmp x0,x17 | `FALL_THROUGH`
<a id="insn-00ba1e30"></a> `00ba1e30` | `09 fd ff 54` | b.ls 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e34"></a> `00ba1e34` | `21 12 00 91` | add x1,x17,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1e38"></a> `00ba1e38` | `31 00 10 8b` | add x17,x1,x16 | `FALL_THROUGH`
<a id="insn-00ba1e3c"></a> `00ba1e3c` | `ff 01 11 eb` | cmp x15,x17 | `FALL_THROUGH`
<a id="insn-00ba1e40"></a> `00ba1e40` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1e44"></a> `00ba1e44` | `83 fc ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e48"></a> `00ba1e48` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00ba1e4c"></a> `00ba1e4c` | `49 fc ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e50"></a> `00ba1e50` | `01 01 01 cb` | sub x1,x8,x1 | `FALL_THROUGH`
<a id="insn-00ba1e54"></a> `00ba1e54` | `3f 00 10 eb` | cmp x1,x16 | `FALL_THROUGH`
<a id="insn-00ba1e58"></a> `00ba1e58` | `e3 fb ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e5c"></a> `00ba1e5c` | `50 69 71 38` | ldrb w16,[x10, x17, LSL ] | `FALL_THROUGH`
<a id="insn-00ba1e60"></a> `00ba1e60` | `90 fb ff 35` | cbnz w16,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e64"></a> `00ba1e64` | `df 1d 00 71` | cmp w14,#0x7 | `FALL_THROUGH`
<a id="insn-00ba1e68"></a> `00ba1e68` | `e9 03 09 cb` | neg x9,x9 | `FALL_THROUGH`
<a id="insn-00ba1e6c"></a> `00ba1e6c` | `c3 08 00 54` | b.cc 0x00ba1f84 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e70"></a> `00ba1e70` | `ae 0d 40 79` | ldrh w14,[x13, #0x6] | `FALL_THROUGH`
<a id="insn-00ba1e74"></a> `00ba1e74` | `4e 02 00 b4` | cbz x14,0x00ba1ebc | `CONDITIONAL_JUMP`
<a id="insn-00ba1e78"></a> `00ba1e78` | `8c 01 0e 8b` | add x12,x12,x14 | `FALL_THROUGH`
<a id="insn-00ba1e7c"></a> `00ba1e7c` | `9f 05 40 f2` | tst x12,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1e80"></a> `00ba1e80` | `e0 00 00 54` | b.eq 0x00ba1e9c | `CONDITIONAL_JUMP`
<a id="insn-00ba1e84"></a> `00ba1e84` | `6e 62 40 39` | ldrb w14,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1e88"></a> `00ba1e88` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1e8c"></a> `00ba1e8c` | `4e fa ff 35` | cbnz w14,0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e90"></a> `00ba1e90` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00ba1e94"></a> `00ba1e94` | `82 00 00 54` | b.cs 0x00ba1ea4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1e98"></a> `00ba1e98` | `cf ff ff 17` | b 0x00ba1dd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba1e9c"></a> `00ba1e9c` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00ba1ea0"></a> `00ba1ea0` | `83 f9 ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ea4"></a> `00ba1ea4` | `4e 69 6c b8` | ldr w14,[x10, x12, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba1ea8"></a> `00ba1ea8` | `df 05 00 71` | cmp w14,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1eac"></a> `00ba1eac` | `2b f9 ff 54` | b.lt 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1eb0"></a> `00ba1eb0` | `8c 01 0e 8b` | add x12,x12,x14 | `FALL_THROUGH`
<a id="insn-00ba1eb4"></a> `00ba1eb4` | `ff 01 0c eb` | cmp x15,x12 | `FALL_THROUGH`
<a id="insn-00ba1eb8"></a> `00ba1eb8` | `c3 f8 ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ebc"></a> `00ba1ebc` | `ac 0d 40 79` | ldrh w12,[x13, #0x6] | `FALL_THROUGH`
<a id="insn-00ba1ec0"></a> `00ba1ec0` | `2c 06 00 b4` | cbz x12,0x00ba1f84 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ec4"></a> `00ba1ec4` | `8c 02 0c 8b` | add x12,x20,x12 | `FALL_THROUGH`
<a id="insn-00ba1ec8"></a> `00ba1ec8` | `8d 01 40 b9` | ldr w13,[x12] | `FALL_THROUGH`
<a id="insn-00ba1ecc"></a> `00ba1ecc` | `8d 01 0d ab` | adds x13,x12,x13 | `FALL_THROUGH`
<a id="insn-00ba1ed0"></a> `00ba1ed0` | `e0 02 00 54` | b.eq 0x00ba1f2c | `CONDITIONAL_JUMP`
<a id="insn-00ba1ed4"></a> `00ba1ed4` | `aa 01 0a cb` | sub x10,x13,x10 | `FALL_THROUGH`
<a id="insn-00ba1ed8"></a> `00ba1ed8` | `5f 05 40 f2` | tst x10,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1edc"></a> `00ba1edc` | `e0 00 00 54` | b.eq 0x00ba1ef8 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ee0"></a> `00ba1ee0` | `6e 62 40 39` | ldrb w14,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1ee4"></a> `00ba1ee4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1ee8"></a> `00ba1ee8` | `6e f7 ff 35` | cbnz w14,0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1eec"></a> `00ba1eec` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00ba1ef0"></a> `00ba1ef0` | `82 00 00 54` | b.cs 0x00ba1f00 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ef4"></a> `00ba1ef4` | `b8 ff ff 17` | b 0x00ba1dd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba1ef8"></a> `00ba1ef8` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00ba1efc"></a> `00ba1efc` | `a3 f6 ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f00"></a> `00ba1f00` | `ab 01 40 b9` | ldr w11,[x13] | `FALL_THROUGH`
<a id="insn-00ba1f04"></a> `00ba1f04` | `6d 12 40 f9` | ldr x13,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba1f08"></a> `00ba1f08` | `7f 09 4d eb` | cmp x11,x13, LSR #0x2 | `FALL_THROUGH`
<a id="insn-00ba1f0c"></a> `00ba1f0c` | `22 f6 ff 54` | b.cs 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f10"></a> `00ba1f10` | `6b f5 7e d3` | lsl x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00ba1f14"></a> `00ba1f14` | `6b 11 00 91` | add x11,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1f18"></a> `00ba1f18` | `08 01 0b eb` | subs x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00ba1f1c"></a> `00ba1f1c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1f20"></a> `00ba1f20` | `a9 f5 ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f24"></a> `00ba1f24` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00ba1f28"></a> `00ba1f28` | `63 f5 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f2c"></a> `00ba1f2c` | `88 01 40 b9` | ldr w8,[x12] | `FALL_THROUGH`
<a id="insn-00ba1f30"></a> `00ba1f30` | `95 01 08 ab` | adds x21,x12,x8 | `FALL_THROUGH`
<a id="insn-00ba1f34"></a> `00ba1f34` | `80 02 00 54` | b.eq 0x00ba1f84 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f38"></a> `00ba1f38` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00ba1f3c"></a> `00ba1f3c` | `48 02 00 34` | cbz w8,0x00ba1f84 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f40"></a> `00ba1f40` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00ba1f44"></a> `00ba1f44` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00ba1f48"></a> `00ba1f48` | `b8 12 00 91` | add x24,x21,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1f4c"></a> `00ba1f4c` | `c8 76 7e 92` | and x8,x22,#0xfffffffc | `FALL_THROUGH`
<a id="insn-00ba1f50"></a> `00ba1f50` | `08 03 08 8b` | add x8,x24,x8 | `FALL_THROUGH`
<a id="insn-00ba1f54"></a> `00ba1f54` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba1f58"></a> `00ba1f58` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00ba1f5c"></a> `00ba1f5c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba1f60"></a> `00ba1f60` | `58 ef 02 94` | bl 0x00c5dcc0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba1f64"></a> `00ba1f64` | `60 f3 07 36` | tbz w0,#0x0,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f68"></a> `00ba1f68` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00ba1f6c"></a> `00ba1f6c` | `f7 06 00 91` | add x23,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1f70"></a> `00ba1f70` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1f74"></a> `00ba1f74` | `ff 02 08 eb` | cmp x23,x8 | `FALL_THROUGH`
<a id="insn-00ba1f78"></a> `00ba1f78` | `a3 fe ff 54` | b.cc 0x00ba1f4c | `CONDITIONAL_JUMP`
<a id="insn-00ba1f7c"></a> `00ba1f7c` | `88 02 80 b9` | ldrsw x8,[x20] | `FALL_THROUGH`
<a id="insn-00ba1f80"></a> `00ba1f80` | `e9 03 08 cb` | neg x9,x8 | `FALL_THROUGH`
<a id="insn-00ba1f84"></a> `00ba1f84` | `88 02 09 8b` | add x8,x20,x9 | `FALL_THROUGH`
<a id="insn-00ba1f88"></a> `00ba1f88` | `0a 01 40 79` | ldrh w10,[x8] | `FALL_THROUGH`
<a id="insn-00ba1f8c"></a> `00ba1f8c` | `5f 25 00 71` | cmp w10,#0x9 | `FALL_THROUGH`
<a id="insn-00ba1f90"></a> `00ba1f90` | `83 09 00 54` | b.cc 0x00ba20c0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f94"></a> `00ba1f94` | `0a 11 40 79` | ldrh w10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00ba1f98"></a> `00ba1f98` | `ca 02 00 b4` | cbz x10,0x00ba1ff0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1f9c"></a> `00ba1f9c` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-00ba1fa0"></a> `00ba1fa0` | `8c 02 0b cb` | sub x12,x20,x11 | `FALL_THROUGH`
<a id="insn-00ba1fa4"></a> `00ba1fa4` | `8a 01 0a 8b` | add x10,x12,x10 | `FALL_THROUGH`
<a id="insn-00ba1fa8"></a> `00ba1fa8` | `5f 05 40 f2` | tst x10,#0x3 | `FALL_THROUGH`
<a id="insn-00ba1fac"></a> `00ba1fac` | `60 00 00 54` | b.eq 0x00ba1fb8 | `CONDITIONAL_JUMP`
<a id="insn-00ba1fb0"></a> `00ba1fb0` | `6c 62 40 39` | ldrb w12,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba1fb4"></a> `00ba1fb4` | `ec f0 ff 35` | cbnz w12,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1fb8"></a> `00ba1fb8` | `6c 06 40 f9` | ldr x12,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba1fbc"></a> `00ba1fbc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba1fc0"></a> `00ba1fc0` | `9f 15 00 f1` | cmp x12,#0x5 | `FALL_THROUGH`
<a id="insn-00ba1fc4"></a> `00ba1fc4` | `83 f0 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1fc8"></a> `00ba1fc8` | `8d 11 00 d1` | sub x13,x12,#0x4 | `FALL_THROUGH`
<a id="insn-00ba1fcc"></a> `00ba1fcc` | `bf 01 0a eb` | cmp x13,x10 | `FALL_THROUGH`
<a id="insn-00ba1fd0"></a> `00ba1fd0` | `23 f0 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba1fd4"></a> `00ba1fd4` | `6b 69 6a b8` | ldr w11,[x11, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba1fd8"></a> `00ba1fd8` | `7f 05 00 71` | cmp w11,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1fdc"></a> `00ba1fdc` | `ab ef ff 54` | b.lt 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1fe0"></a> `00ba1fe0` | `4a 01 0b 8b` | add x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba1fe4"></a> `00ba1fe4` | `8b 05 00 d1` | sub x11,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00ba1fe8"></a> `00ba1fe8` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00ba1fec"></a> `00ba1fec` | `23 ef ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ff0"></a> `00ba1ff0` | `08 11 40 79` | ldrh w8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00ba1ff4"></a> `00ba1ff4` | `68 06 00 b4` | cbz x8,0x00ba20c0 | `CONDITIONAL_JUMP`
<a id="insn-00ba1ff8"></a> `00ba1ff8` | `88 02 08 8b` | add x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00ba1ffc"></a> `00ba1ffc` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00ba2000"></a> `00ba2000` | `0b 01 0a ab` | adds x11,x8,x10 | `FALL_THROUGH`
<a id="insn-00ba2004"></a> `00ba2004` | `20 03 00 54` | b.eq 0x00ba2068 | `CONDITIONAL_JUMP`
<a id="insn-00ba2008"></a> `00ba2008` | `6a 02 40 f9` | ldr x10,[x19] | `FALL_THROUGH`
<a id="insn-00ba200c"></a> `00ba200c` | `6a 01 0a cb` | sub x10,x11,x10 | `FALL_THROUGH`
<a id="insn-00ba2010"></a> `00ba2010` | `5f 05 40 f2` | tst x10,#0x3 | `FALL_THROUGH`
<a id="insn-00ba2014"></a> `00ba2014` | `60 00 00 54` | b.eq 0x00ba2020 | `CONDITIONAL_JUMP`
<a id="insn-00ba2018"></a> `00ba2018` | `6c 62 40 39` | ldrb w12,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba201c"></a> `00ba201c` | `ac ed ff 35` | cbnz w12,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2020"></a> `00ba2020` | `6c 06 40 f9` | ldr x12,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba2024"></a> `00ba2024` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2028"></a> `00ba2028` | `9f 15 00 f1` | cmp x12,#0x5 | `FALL_THROUGH`
<a id="insn-00ba202c"></a> `00ba202c` | `43 ed ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2030"></a> `00ba2030` | `8d 11 00 d1` | sub x13,x12,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2034"></a> `00ba2034` | `bf 01 0a eb` | cmp x13,x10 | `FALL_THROUGH`
<a id="insn-00ba2038"></a> `00ba2038` | `e3 ec ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba203c"></a> `00ba203c` | `6b 01 40 b9` | ldr w11,[x11] | `FALL_THROUGH`
<a id="insn-00ba2040"></a> `00ba2040` | `6d 12 40 f9` | ldr x13,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba2044"></a> `00ba2044` | `7f 09 4d eb` | cmp x11,x13, LSR #0x2 | `FALL_THROUGH`
<a id="insn-00ba2048"></a> `00ba2048` | `42 ec ff 54` | b.cs 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba204c"></a> `00ba204c` | `6b f5 7e d3` | lsl x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00ba2050"></a> `00ba2050` | `6b 11 00 91` | add x11,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2054"></a> `00ba2054` | `8b 01 0b eb` | subs x11,x12,x11 | `FALL_THROUGH`
<a id="insn-00ba2058"></a> `00ba2058` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba205c"></a> `00ba205c` | `c9 eb ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2060"></a> `00ba2060` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00ba2064"></a> `00ba2064` | `83 eb ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2068"></a> `00ba2068` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00ba206c"></a> `00ba206c` | `15 01 0a ab` | adds x21,x8,x10 | `FALL_THROUGH`
<a id="insn-00ba2070"></a> `00ba2070` | `80 02 00 54` | b.eq 0x00ba20c0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2074"></a> `00ba2074` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00ba2078"></a> `00ba2078` | `48 02 00 34` | cbz w8,0x00ba20c0 | `CONDITIONAL_JUMP`
<a id="insn-00ba207c"></a> `00ba207c` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00ba2080"></a> `00ba2080` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00ba2084"></a> `00ba2084` | `b8 12 00 91` | add x24,x21,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2088"></a> `00ba2088` | `c8 76 7e 92` | and x8,x22,#0xfffffffc | `FALL_THROUGH`
<a id="insn-00ba208c"></a> `00ba208c` | `08 03 08 8b` | add x8,x24,x8 | `FALL_THROUGH`
<a id="insn-00ba2090"></a> `00ba2090` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba2094"></a> `00ba2094` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00ba2098"></a> `00ba2098` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba209c"></a> `00ba209c` | `11 ef 02 94` | bl 0x00c5dce0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba20a0"></a> `00ba20a0` | `80 e9 07 36` | tbz w0,#0x0,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba20a4"></a> `00ba20a4` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00ba20a8"></a> `00ba20a8` | `f7 06 00 91` | add x23,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00ba20ac"></a> `00ba20ac` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00ba20b0"></a> `00ba20b0` | `ff 02 08 eb` | cmp x23,x8 | `FALL_THROUGH`
<a id="insn-00ba20b4"></a> `00ba20b4` | `a3 fe ff 54` | b.cc 0x00ba2088 | `CONDITIONAL_JUMP`
<a id="insn-00ba20b8"></a> `00ba20b8` | `88 02 80 b9` | ldrsw x8,[x20] | `FALL_THROUGH`
<a id="insn-00ba20bc"></a> `00ba20bc` | `e9 03 08 cb` | neg x9,x8 | `FALL_THROUGH`
<a id="insn-00ba20c0"></a> `00ba20c0` | `88 02 09 8b` | add x8,x20,x9 | `FALL_THROUGH`
<a id="insn-00ba20c4"></a> `00ba20c4` | `09 01 40 79` | ldrh w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba20c8"></a> `00ba20c8` | `3f 2d 00 71` | cmp w9,#0xb | `FALL_THROUGH`
<a id="insn-00ba20cc"></a> `00ba20cc` | `23 14 00 54` | b.cc 0x00ba2350 | `CONDITIONAL_JUMP`
<a id="insn-00ba20d0"></a> `00ba20d0` | `0a 15 40 79` | ldrh w10,[x8, #0xa] | `FALL_THROUGH`
<a id="insn-00ba20d4"></a> `00ba20d4` | `ca 02 00 b4` | cbz x10,0x00ba212c | `CONDITIONAL_JUMP`
<a id="insn-00ba20d8"></a> `00ba20d8` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-00ba20dc"></a> `00ba20dc` | `8c 02 0b cb` | sub x12,x20,x11 | `FALL_THROUGH`
<a id="insn-00ba20e0"></a> `00ba20e0` | `8a 01 0a 8b` | add x10,x12,x10 | `FALL_THROUGH`
<a id="insn-00ba20e4"></a> `00ba20e4` | `5f 05 40 f2` | tst x10,#0x3 | `FALL_THROUGH`
<a id="insn-00ba20e8"></a> `00ba20e8` | `60 00 00 54` | b.eq 0x00ba20f4 | `CONDITIONAL_JUMP`
<a id="insn-00ba20ec"></a> `00ba20ec` | `6c 62 40 39` | ldrb w12,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba20f0"></a> `00ba20f0` | `0c e7 ff 35` | cbnz w12,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba20f4"></a> `00ba20f4` | `6c 06 40 f9` | ldr x12,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba20f8"></a> `00ba20f8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba20fc"></a> `00ba20fc` | `9f 15 00 f1` | cmp x12,#0x5 | `FALL_THROUGH`
<a id="insn-00ba2100"></a> `00ba2100` | `a3 e6 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2104"></a> `00ba2104` | `8d 11 00 d1` | sub x13,x12,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2108"></a> `00ba2108` | `bf 01 0a eb` | cmp x13,x10 | `FALL_THROUGH`
<a id="insn-00ba210c"></a> `00ba210c` | `43 e6 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2110"></a> `00ba2110` | `6b 69 6a b8` | ldr w11,[x11, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba2114"></a> `00ba2114` | `7f 05 00 71` | cmp w11,#0x1 | `FALL_THROUGH`
<a id="insn-00ba2118"></a> `00ba2118` | `cb e5 ff 54` | b.lt 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba211c"></a> `00ba211c` | `4a 01 0b 8b` | add x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba2120"></a> `00ba2120` | `8b 05 00 d1` | sub x11,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00ba2124"></a> `00ba2124` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00ba2128"></a> `00ba2128` | `43 e5 ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba212c"></a> `00ba212c` | `0a 15 40 79` | ldrh w10,[x8, #0xa] | `FALL_THROUGH`
<a id="insn-00ba2130"></a> `00ba2130` | `6a 09 00 b4` | cbz x10,0x00ba225c | `CONDITIONAL_JUMP`
<a id="insn-00ba2134"></a> `00ba2134` | `8a 02 0a 8b` | add x10,x20,x10 | `FALL_THROUGH`
<a id="insn-00ba2138"></a> `00ba2138` | `4b 01 40 b9` | ldr w11,[x10] | `FALL_THROUGH`
<a id="insn-00ba213c"></a> `00ba213c` | `4c 01 0b ab` | adds x12,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba2140"></a> `00ba2140` | `20 03 00 54` | b.eq 0x00ba21a4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2144"></a> `00ba2144` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-00ba2148"></a> `00ba2148` | `8b 01 0b cb` | sub x11,x12,x11 | `FALL_THROUGH`
<a id="insn-00ba214c"></a> `00ba214c` | `7f 05 40 f2` | tst x11,#0x3 | `FALL_THROUGH`
<a id="insn-00ba2150"></a> `00ba2150` | `60 00 00 54` | b.eq 0x00ba215c | `CONDITIONAL_JUMP`
<a id="insn-00ba2154"></a> `00ba2154` | `6d 62 40 39` | ldrb w13,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba2158"></a> `00ba2158` | `cd e3 ff 35` | cbnz w13,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba215c"></a> `00ba215c` | `6d 06 40 f9` | ldr x13,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba2160"></a> `00ba2160` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2164"></a> `00ba2164` | `bf 15 00 f1` | cmp x13,#0x5 | `FALL_THROUGH`
<a id="insn-00ba2168"></a> `00ba2168` | `63 e3 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba216c"></a> `00ba216c` | `ae 11 00 d1` | sub x14,x13,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2170"></a> `00ba2170` | `df 01 0b eb` | cmp x14,x11 | `FALL_THROUGH`
<a id="insn-00ba2174"></a> `00ba2174` | `03 e3 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2178"></a> `00ba2178` | `8c 01 40 b9` | ldr w12,[x12] | `FALL_THROUGH`
<a id="insn-00ba217c"></a> `00ba217c` | `6e 12 40 f9` | ldr x14,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba2180"></a> `00ba2180` | `9f 09 4e eb` | cmp x12,x14, LSR #0x2 | `FALL_THROUGH`
<a id="insn-00ba2184"></a> `00ba2184` | `62 e2 ff 54` | b.cs 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2188"></a> `00ba2188` | `8c f5 7e d3` | lsl x12,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00ba218c"></a> `00ba218c` | `8c 11 00 91` | add x12,x12,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2190"></a> `00ba2190` | `ac 01 0c eb` | subs x12,x13,x12 | `FALL_THROUGH`
<a id="insn-00ba2194"></a> `00ba2194` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2198"></a> `00ba2198` | `e9 e1 ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba219c"></a> `00ba219c` | `9f 01 0b eb` | cmp x12,x11 | `FALL_THROUGH`
<a id="insn-00ba21a0"></a> `00ba21a0` | `a3 e1 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba21a4"></a> `00ba21a4` | `4b 01 40 b9` | ldr w11,[x10] | `FALL_THROUGH`
<a id="insn-00ba21a8"></a> `00ba21a8` | `4a 01 0b ab` | adds x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba21ac"></a> `00ba21ac` | `80 05 00 54` | b.eq 0x00ba225c | `CONDITIONAL_JUMP`
<a id="insn-00ba21b0"></a> `00ba21b0` | `40 45 40 b8` | ldr w0,[x10], #0x4 | `FALL_THROUGH`
<a id="insn-00ba21b4"></a> `00ba21b4` | `40 05 00 34` | cbz w0,0x00ba225c | `CONDITIONAL_JUMP`
<a id="insn-00ba21b8"></a> `00ba21b8` | `6d 32 40 a9` | ldp x13,x12,[x19] | `FALL_THROUGH`
<a id="insn-00ba21bc"></a> `00ba21bc` | `6e 62 40 39` | ldrb w14,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba21c0"></a> `00ba21c0` | `6f 12 40 f9` | ldr x15,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba21c4"></a> `00ba21c4` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00ba21c8"></a> `00ba21c8` | `90 11 00 d1` | sub x16,x12,#0x4 | `FALL_THROUGH`
<a id="insn-00ba21cc"></a> `00ba21cc` | `91 05 00 d1` | sub x17,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00ba21d0"></a> `00ba21d0` | `01 f4 7e d3` | lsl x1,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00ba21d4"></a> `00ba21d4` | `60 75 7e 92` | and x0,x11,#0xfffffffc | `FALL_THROUGH`
<a id="insn-00ba21d8"></a> `00ba21d8` | `40 01 00 8b` | add x0,x10,x0 | `FALL_THROUGH`
<a id="insn-00ba21dc"></a> `00ba21dc` | `02 00 40 b9` | ldr w2,[x0] | `FALL_THROUGH`
<a id="insn-00ba21e0"></a> `00ba21e0` | `df 01 00 71` | cmp w14,#0x0 | `FALL_THROUGH`
<a id="insn-00ba21e4"></a> `00ba21e4` | `e4 07 9f 1a` | cset w4,ne | `FALL_THROUGH`
<a id="insn-00ba21e8"></a> `00ba21e8` | `03 00 02 8b` | add x3,x0,x2 | `FALL_THROUGH`
<a id="insn-00ba21ec"></a> `00ba21ec` | `62 00 0d cb` | sub x2,x3,x13 | `FALL_THROUGH`
<a id="insn-00ba21f0"></a> `00ba21f0` | `5f 04 40 f2` | tst x2,#0x3 | `FALL_THROUGH`
<a id="insn-00ba21f4"></a> `00ba21f4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00ba21f8"></a> `00ba21f8` | `84 00 00 0a` | and w4,w4,w0 | `FALL_THROUGH`
<a id="insn-00ba21fc"></a> `00ba21fc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2200"></a> `00ba2200` | `a4 de 07 37` | tbnz w4,#0x0,0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2204"></a> `00ba2204` | `9f 15 00 f1` | cmp x12,#0x5 | `FALL_THROUGH`
<a id="insn-00ba2208"></a> `00ba2208` | `63 de ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba220c"></a> `00ba220c` | `1f 02 02 eb` | cmp x16,x2 | `FALL_THROUGH`
<a id="insn-00ba2210"></a> `00ba2210` | `23 de ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2214"></a> `00ba2214` | `60 00 40 b9` | ldr w0,[x3] | `FALL_THROUGH`
<a id="insn-00ba2218"></a> `00ba2218` | `ff 01 00 eb` | cmp x15,x0 | `FALL_THROUGH`
<a id="insn-00ba221c"></a> `00ba221c` | `a9 dd ff 54` | b.ls 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2220"></a> `00ba2220` | `04 10 00 91` | add x4,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2224"></a> `00ba2224` | `83 00 02 8b` | add x3,x4,x2 | `FALL_THROUGH`
<a id="insn-00ba2228"></a> `00ba2228` | `3f 02 03 eb` | cmp x17,x3 | `FALL_THROUGH`
<a id="insn-00ba222c"></a> `00ba222c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2230"></a> `00ba2230` | `23 dd ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2234"></a> `00ba2234` | `9f 01 04 eb` | cmp x12,x4 | `FALL_THROUGH`
<a id="insn-00ba2238"></a> `00ba2238` | `e9 dc ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba223c"></a> `00ba223c` | `84 01 04 cb` | sub x4,x12,x4 | `FALL_THROUGH`
<a id="insn-00ba2240"></a> `00ba2240` | `9f 00 02 eb` | cmp x4,x2 | `FALL_THROUGH`
<a id="insn-00ba2244"></a> `00ba2244` | `83 dc ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2248"></a> `00ba2248` | `a0 69 63 38` | ldrb w0,[x13, x3, LSL ] | `FALL_THROUGH`
<a id="insn-00ba224c"></a> `00ba224c` | `20 dc ff 35` | cbnz w0,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2250"></a> `00ba2250` | `6b 11 00 91` | add x11,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2254"></a> `00ba2254` | `3f 00 0b eb` | cmp x1,x11 | `FALL_THROUGH`
<a id="insn-00ba2258"></a> `00ba2258` | `e1 fb ff 54` | b.ne 0x00ba21d4 | `CONDITIONAL_JUMP`
<a id="insn-00ba225c"></a> `00ba225c` | `3f 35 00 71` | cmp w9,#0xd | `FALL_THROUGH`
<a id="insn-00ba2260"></a> `00ba2260` | `83 07 00 54` | b.cc 0x00ba2350 | `CONDITIONAL_JUMP`
<a id="insn-00ba2264"></a> `00ba2264` | `09 19 40 79` | ldrh w9,[x8, #0xc] | `FALL_THROUGH`
<a id="insn-00ba2268"></a> `00ba2268` | `c9 02 00 b4` | cbz x9,0x00ba22c0 | `CONDITIONAL_JUMP`
<a id="insn-00ba226c"></a> `00ba226c` | `6a 02 40 f9` | ldr x10,[x19] | `FALL_THROUGH`
<a id="insn-00ba2270"></a> `00ba2270` | `8b 02 0a cb` | sub x11,x20,x10 | `FALL_THROUGH`
<a id="insn-00ba2274"></a> `00ba2274` | `69 01 09 8b` | add x9,x11,x9 | `FALL_THROUGH`
<a id="insn-00ba2278"></a> `00ba2278` | `3f 05 40 f2` | tst x9,#0x3 | `FALL_THROUGH`
<a id="insn-00ba227c"></a> `00ba227c` | `60 00 00 54` | b.eq 0x00ba2288 | `CONDITIONAL_JUMP`
<a id="insn-00ba2280"></a> `00ba2280` | `6b 62 40 39` | ldrb w11,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba2284"></a> `00ba2284` | `6b da ff 35` | cbnz w11,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2288"></a> `00ba2288` | `6b 06 40 f9` | ldr x11,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba228c"></a> `00ba228c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2290"></a> `00ba2290` | `7f 15 00 f1` | cmp x11,#0x5 | `FALL_THROUGH`
<a id="insn-00ba2294"></a> `00ba2294` | `03 da ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2298"></a> `00ba2298` | `6c 11 00 d1` | sub x12,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00ba229c"></a> `00ba229c` | `9f 01 09 eb` | cmp x12,x9 | `FALL_THROUGH`
<a id="insn-00ba22a0"></a> `00ba22a0` | `a3 d9 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba22a4"></a> `00ba22a4` | `4a 69 69 b8` | ldr w10,[x10, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba22a8"></a> `00ba22a8` | `5f 05 00 71` | cmp w10,#0x1 | `FALL_THROUGH`
<a id="insn-00ba22ac"></a> `00ba22ac` | `2b d9 ff 54` | b.lt 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba22b0"></a> `00ba22b0` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00ba22b4"></a> `00ba22b4` | `6a 05 00 d1` | sub x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00ba22b8"></a> `00ba22b8` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00ba22bc"></a> `00ba22bc` | `a3 d8 ff 54` | b.cc 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba22c0"></a> `00ba22c0` | `08 19 40 79` | ldrh w8,[x8, #0xc] | `FALL_THROUGH`
<a id="insn-00ba22c4"></a> `00ba22c4` | `68 04 00 b4` | cbz x8,0x00ba2350 | `CONDITIONAL_JUMP`
<a id="insn-00ba22c8"></a> `00ba22c8` | `88 02 08 8b` | add x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00ba22cc"></a> `00ba22cc` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba22d0"></a> `00ba22d0` | `0b 01 09 ab` | adds x11,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba22d4"></a> `00ba22d4` | `e0 03 00 54` | b.eq 0x00ba2350 | `CONDITIONAL_JUMP`
<a id="insn-00ba22d8"></a> `00ba22d8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00ba22dc"></a> `00ba22dc` | `69 01 08 cb` | sub x9,x11,x8 | `FALL_THROUGH`
<a id="insn-00ba22e0"></a> `00ba22e0` | `3f 05 40 f2` | tst x9,#0x3 | `FALL_THROUGH`
<a id="insn-00ba22e4"></a> `00ba22e4` | `60 00 00 54` | b.eq 0x00ba22f0 | `CONDITIONAL_JUMP`
<a id="insn-00ba22e8"></a> `00ba22e8` | `6a 62 40 39` | ldrb w10,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00ba22ec"></a> `00ba22ec` | `2a d7 ff 35` | cbnz w10,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba22f0"></a> `00ba22f0` | `6a 06 40 f9` | ldr x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ba22f4"></a> `00ba22f4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba22f8"></a> `00ba22f8` | `5f 15 00 f1` | cmp x10,#0x5 | `FALL_THROUGH`
<a id="insn-00ba22fc"></a> `00ba22fc` | `c3 d6 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2300"></a> `00ba2300` | `4c 11 00 d1` | sub x12,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2304"></a> `00ba2304` | `9f 01 09 eb` | cmp x12,x9 | `FALL_THROUGH`
<a id="insn-00ba2308"></a> `00ba2308` | `63 d6 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba230c"></a> `00ba230c` | `6b 01 40 b9` | ldr w11,[x11] | `FALL_THROUGH`
<a id="insn-00ba2310"></a> `00ba2310` | `6c 12 40 f9` | ldr x12,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba2314"></a> `00ba2314` | `9f 01 0b eb` | cmp x12,x11 | `FALL_THROUGH`
<a id="insn-00ba2318"></a> `00ba2318` | `c9 d5 ff 54` | b.ls 0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba231c"></a> `00ba231c` | `6c 11 00 91` | add x12,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00ba2320"></a> `00ba2320` | `8b 01 09 8b` | add x11,x12,x9 | `FALL_THROUGH`
<a id="insn-00ba2324"></a> `00ba2324` | `4d 05 00 d1` | sub x13,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00ba2328"></a> `00ba2328` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00ba232c"></a> `00ba232c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ba2330"></a> `00ba2330` | `23 d5 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2334"></a> `00ba2334` | `5f 01 0c eb` | cmp x10,x12 | `FALL_THROUGH`
<a id="insn-00ba2338"></a> `00ba2338` | `e9 d4 ff 54` | b.ls 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba233c"></a> `00ba233c` | `4a 01 0c cb` | sub x10,x10,x12 | `FALL_THROUGH`
<a id="insn-00ba2340"></a> `00ba2340` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00ba2344"></a> `00ba2344` | `83 d4 ff 54` | b.cc 0x00ba1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00ba2348"></a> `00ba2348` | `08 69 6b 38` | ldrb w8,[x8, x11, LSL ] | `FALL_THROUGH`
<a id="insn-00ba234c"></a> `00ba234c` | `28 d4 ff 35` | cbnz w8,0x00ba1dd0 | `CONDITIONAL_JUMP`
<a id="insn-00ba2350"></a> `00ba2350` | `68 3a 40 b9` | ldr w8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00ba2354"></a> `00ba2354` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ba2358"></a> `00ba2358` | `08 05 00 51` | sub w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba235c"></a> `00ba235c` | `68 3a 00 b9` | str w8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00ba2360"></a> `00ba2360` | `9d fe ff 17` | b 0x00ba1dd4 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00ba1cac`](#insn-00ba1cac) 範囲 `[['00ba1cac', '00ba1cd7']]`
  - `CONDITIONAL_JUMP` [`00ba1cd4`](#insn-00ba1cd4) → [`00ba1ce0`](#insn-00ba1ce0)
  - `FALL_THROUGH` [`00ba1cd4`](#insn-00ba1cd4) → [`00ba1cd8`](#insn-00ba1cd8)
- ブロック [`00ba1cd8`](#insn-00ba1cd8) 範囲 `[['00ba1cd8', '00ba1cdf']]`
  - `CONDITIONAL_JUMP` [`00ba1cdc`](#insn-00ba1cdc) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1cdc`](#insn-00ba1cdc) → [`00ba1ce0`](#insn-00ba1ce0)
- ブロック [`00ba1ce0`](#insn-00ba1ce0) 範囲 `[['00ba1ce0', '00ba1cef']]`
  - `CONDITIONAL_JUMP` [`00ba1cec`](#insn-00ba1cec) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1cec`](#insn-00ba1cec) → [`00ba1cf0`](#insn-00ba1cf0)
- ブロック [`00ba1cf0`](#insn-00ba1cf0) 範囲 `[['00ba1cf0', '00ba1cfb']]`
  - `CONDITIONAL_JUMP` [`00ba1cf8`](#insn-00ba1cf8) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1cf8`](#insn-00ba1cf8) → [`00ba1cfc`](#insn-00ba1cfc)
- ブロック [`00ba1cfc`](#insn-00ba1cfc) 範囲 `[['00ba1cfc', '00ba1d1b']]`
  - `CONDITIONAL_JUMP` [`00ba1d18`](#insn-00ba1d18) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d18`](#insn-00ba1d18) → [`00ba1d1c`](#insn-00ba1d1c)
- ブロック [`00ba1d1c`](#insn-00ba1d1c) 範囲 `[['00ba1d1c', '00ba1d27']]`
  - `CONDITIONAL_JUMP` [`00ba1d24`](#insn-00ba1d24) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d24`](#insn-00ba1d24) → [`00ba1d28`](#insn-00ba1d28)
- ブロック [`00ba1d28`](#insn-00ba1d28) 範囲 `[['00ba1d28', '00ba1d2f']]`
  - `CONDITIONAL_JUMP` [`00ba1d2c`](#insn-00ba1d2c) → [`00ba1d38`](#insn-00ba1d38)
  - `FALL_THROUGH` [`00ba1d2c`](#insn-00ba1d2c) → [`00ba1d30`](#insn-00ba1d30)
- ブロック [`00ba1d30`](#insn-00ba1d30) 範囲 `[['00ba1d30', '00ba1d37']]`
  - `CONDITIONAL_JUMP` [`00ba1d34`](#insn-00ba1d34) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d34`](#insn-00ba1d34) → [`00ba1d38`](#insn-00ba1d38)
- ブロック [`00ba1d38`](#insn-00ba1d38) 範囲 `[['00ba1d38', '00ba1d43']]`
  - `CONDITIONAL_JUMP` [`00ba1d40`](#insn-00ba1d40) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d40`](#insn-00ba1d40) → [`00ba1d44`](#insn-00ba1d44)
- ブロック [`00ba1d44`](#insn-00ba1d44) 範囲 `[['00ba1d44', '00ba1d4b']]`
  - `CONDITIONAL_JUMP` [`00ba1d48`](#insn-00ba1d48) → [`00ba1d54`](#insn-00ba1d54)
  - `FALL_THROUGH` [`00ba1d48`](#insn-00ba1d48) → [`00ba1d4c`](#insn-00ba1d4c)
- ブロック [`00ba1d4c`](#insn-00ba1d4c) 範囲 `[['00ba1d4c', '00ba1d53']]`
  - `CONDITIONAL_JUMP` [`00ba1d50`](#insn-00ba1d50) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d50`](#insn-00ba1d50) → [`00ba1d54`](#insn-00ba1d54)
- ブロック [`00ba1d54`](#insn-00ba1d54) 範囲 `[['00ba1d54', '00ba1d57']]`
  - `CONDITIONAL_JUMP` [`00ba1d54`](#insn-00ba1d54) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d54`](#insn-00ba1d54) → [`00ba1d58`](#insn-00ba1d58)
- ブロック [`00ba1d58`](#insn-00ba1d58) 範囲 `[['00ba1d58', '00ba1d63']]`
  - `CONDITIONAL_JUMP` [`00ba1d60`](#insn-00ba1d60) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1d60`](#insn-00ba1d60) → [`00ba1d64`](#insn-00ba1d64)
- ブロック [`00ba1d64`](#insn-00ba1d64) 範囲 `[['00ba1d64', '00ba1d6b']]`
  - `CONDITIONAL_JUMP` [`00ba1d68`](#insn-00ba1d68) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1d68`](#insn-00ba1d68) → [`00ba1d6c`](#insn-00ba1d6c)
- ブロック [`00ba1d6c`](#insn-00ba1d6c) 範囲 `[['00ba1d6c', '00ba1d7f']]`
  - `CONDITIONAL_JUMP` [`00ba1d7c`](#insn-00ba1d7c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d7c`](#insn-00ba1d7c) → [`00ba1d80`](#insn-00ba1d80)
- ブロック [`00ba1d80`](#insn-00ba1d80) 範囲 `[['00ba1d80', '00ba1d87']]`
  - `CONDITIONAL_JUMP` [`00ba1d84`](#insn-00ba1d84) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1d84`](#insn-00ba1d84) → [`00ba1d88`](#insn-00ba1d88)
- ブロック [`00ba1d88`](#insn-00ba1d88) 範囲 `[['00ba1d88', '00ba1d8b']]`
  - `FALL_THROUGH` [`00ba1d88`](#insn-00ba1d88) → [`00ba1d8c`](#insn-00ba1d8c)
- ブロック [`00ba1d8c`](#insn-00ba1d8c) 範囲 `[['00ba1d8c', '00ba1d93']]`
  - `CONDITIONAL_JUMP` [`00ba1d90`](#insn-00ba1d90) → [`00ba1dac`](#insn-00ba1dac)
  - `FALL_THROUGH` [`00ba1d90`](#insn-00ba1d90) → [`00ba1d94`](#insn-00ba1d94)
- ブロック [`00ba1d94`](#insn-00ba1d94) 範囲 `[['00ba1d94', '00ba1d9f']]`
  - `CONDITIONAL_JUMP` [`00ba1d9c`](#insn-00ba1d9c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1d9c`](#insn-00ba1d9c) → [`00ba1da0`](#insn-00ba1da0)
- ブロック [`00ba1da0`](#insn-00ba1da0) 範囲 `[['00ba1da0', '00ba1da7']]`
  - `CONDITIONAL_JUMP` [`00ba1da4`](#insn-00ba1da4) → [`00ba1db4`](#insn-00ba1db4)
  - `FALL_THROUGH` [`00ba1da4`](#insn-00ba1da4) → [`00ba1da8`](#insn-00ba1da8)
- ブロック [`00ba1da8`](#insn-00ba1da8) 範囲 `[['00ba1da8', '00ba1dab']]`
  - `UNCONDITIONAL_JUMP` [`00ba1da8`](#insn-00ba1da8) → [`00ba1dd4`](#insn-00ba1dd4)
- ブロック [`00ba1dac`](#insn-00ba1dac) 範囲 `[['00ba1dac', '00ba1db3']]`
  - `CONDITIONAL_JUMP` [`00ba1db0`](#insn-00ba1db0) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1db0`](#insn-00ba1db0) → [`00ba1db4`](#insn-00ba1db4)
- ブロック [`00ba1db4`](#insn-00ba1db4) 範囲 `[['00ba1db4', '00ba1dbf']]`
  - `CONDITIONAL_JUMP` [`00ba1dbc`](#insn-00ba1dbc) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1dbc`](#insn-00ba1dbc) → [`00ba1dc0`](#insn-00ba1dc0)
- ブロック [`00ba1dc0`](#insn-00ba1dc0) 範囲 `[['00ba1dc0', '00ba1dcf']]`
  - `CONDITIONAL_JUMP` [`00ba1dcc`](#insn-00ba1dcc) → [`00ba1de8`](#insn-00ba1de8)
  - `FALL_THROUGH` [`00ba1dcc`](#insn-00ba1dcc) → [`00ba1dd0`](#insn-00ba1dd0)
- ブロック [`00ba1dd0`](#insn-00ba1dd0) 範囲 `[['00ba1dd0', '00ba1dd3']]`
  - `FALL_THROUGH` [`00ba1dd0`](#insn-00ba1dd0) → [`00ba1dd4`](#insn-00ba1dd4)
- ブロック [`00ba1dd4`](#insn-00ba1dd4) 範囲 `[['00ba1dd4', '00ba1de7']]`
- ブロック [`00ba1de8`](#insn-00ba1de8) 範囲 `[['00ba1de8', '00ba1df7']]`
  - `CONDITIONAL_JUMP` [`00ba1df4`](#insn-00ba1df4) → [`00ba1e64`](#insn-00ba1e64)
  - `FALL_THROUGH` [`00ba1df4`](#insn-00ba1df4) → [`00ba1df8`](#insn-00ba1df8)
- ブロック [`00ba1df8`](#insn-00ba1df8) 範囲 `[['00ba1df8', '00ba1e03']]`
  - `CONDITIONAL_JUMP` [`00ba1e00`](#insn-00ba1e00) → [`00ba1e1c`](#insn-00ba1e1c)
  - `FALL_THROUGH` [`00ba1e00`](#insn-00ba1e00) → [`00ba1e04`](#insn-00ba1e04)
- ブロック [`00ba1e04`](#insn-00ba1e04) 範囲 `[['00ba1e04', '00ba1e0f']]`
  - `CONDITIONAL_JUMP` [`00ba1e0c`](#insn-00ba1e0c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1e0c`](#insn-00ba1e0c) → [`00ba1e10`](#insn-00ba1e10)
- ブロック [`00ba1e10`](#insn-00ba1e10) 範囲 `[['00ba1e10', '00ba1e17']]`
  - `CONDITIONAL_JUMP` [`00ba1e14`](#insn-00ba1e14) → [`00ba1e24`](#insn-00ba1e24)
  - `FALL_THROUGH` [`00ba1e14`](#insn-00ba1e14) → [`00ba1e18`](#insn-00ba1e18)
- ブロック [`00ba1e18`](#insn-00ba1e18) 範囲 `[['00ba1e18', '00ba1e1b']]`
  - `UNCONDITIONAL_JUMP` [`00ba1e18`](#insn-00ba1e18) → [`00ba1dd4`](#insn-00ba1dd4)
- ブロック [`00ba1e1c`](#insn-00ba1e1c) 範囲 `[['00ba1e1c', '00ba1e23']]`
  - `CONDITIONAL_JUMP` [`00ba1e20`](#insn-00ba1e20) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1e20`](#insn-00ba1e20) → [`00ba1e24`](#insn-00ba1e24)
- ブロック [`00ba1e24`](#insn-00ba1e24) 範囲 `[['00ba1e24', '00ba1e33']]`
  - `CONDITIONAL_JUMP` [`00ba1e30`](#insn-00ba1e30) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1e30`](#insn-00ba1e30) → [`00ba1e34`](#insn-00ba1e34)
- ブロック [`00ba1e34`](#insn-00ba1e34) 範囲 `[['00ba1e34', '00ba1e47']]`
  - `CONDITIONAL_JUMP` [`00ba1e44`](#insn-00ba1e44) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1e44`](#insn-00ba1e44) → [`00ba1e48`](#insn-00ba1e48)
- ブロック [`00ba1e48`](#insn-00ba1e48) 範囲 `[['00ba1e48', '00ba1e4f']]`
  - `CONDITIONAL_JUMP` [`00ba1e4c`](#insn-00ba1e4c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1e4c`](#insn-00ba1e4c) → [`00ba1e50`](#insn-00ba1e50)
- ブロック [`00ba1e50`](#insn-00ba1e50) 範囲 `[['00ba1e50', '00ba1e5b']]`
  - `CONDITIONAL_JUMP` [`00ba1e58`](#insn-00ba1e58) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1e58`](#insn-00ba1e58) → [`00ba1e5c`](#insn-00ba1e5c)
- ブロック [`00ba1e5c`](#insn-00ba1e5c) 範囲 `[['00ba1e5c', '00ba1e5f']]`
  - `FALL_THROUGH` [`00ba1e5c`](#insn-00ba1e5c) → [`00ba1e60`](#insn-00ba1e60)
- ブロック [`00ba1e60`](#insn-00ba1e60) 範囲 `[['00ba1e60', '00ba1e63']]`
  - `CONDITIONAL_JUMP` [`00ba1e60`](#insn-00ba1e60) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1e60`](#insn-00ba1e60) → [`00ba1e64`](#insn-00ba1e64)
- ブロック [`00ba1e64`](#insn-00ba1e64) 範囲 `[['00ba1e64', '00ba1e6f']]`
  - `CONDITIONAL_JUMP` [`00ba1e6c`](#insn-00ba1e6c) → [`00ba1f84`](#insn-00ba1f84)
  - `FALL_THROUGH` [`00ba1e6c`](#insn-00ba1e6c) → [`00ba1e70`](#insn-00ba1e70)
- ブロック [`00ba1e70`](#insn-00ba1e70) 範囲 `[['00ba1e70', '00ba1e77']]`
  - `CONDITIONAL_JUMP` [`00ba1e74`](#insn-00ba1e74) → [`00ba1ebc`](#insn-00ba1ebc)
  - `FALL_THROUGH` [`00ba1e74`](#insn-00ba1e74) → [`00ba1e78`](#insn-00ba1e78)
- ブロック [`00ba1e78`](#insn-00ba1e78) 範囲 `[['00ba1e78', '00ba1e83']]`
  - `CONDITIONAL_JUMP` [`00ba1e80`](#insn-00ba1e80) → [`00ba1e9c`](#insn-00ba1e9c)
  - `FALL_THROUGH` [`00ba1e80`](#insn-00ba1e80) → [`00ba1e84`](#insn-00ba1e84)
- ブロック [`00ba1e84`](#insn-00ba1e84) 範囲 `[['00ba1e84', '00ba1e8f']]`
  - `CONDITIONAL_JUMP` [`00ba1e8c`](#insn-00ba1e8c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1e8c`](#insn-00ba1e8c) → [`00ba1e90`](#insn-00ba1e90)
- ブロック [`00ba1e90`](#insn-00ba1e90) 範囲 `[['00ba1e90', '00ba1e97']]`
  - `CONDITIONAL_JUMP` [`00ba1e94`](#insn-00ba1e94) → [`00ba1ea4`](#insn-00ba1ea4)
  - `FALL_THROUGH` [`00ba1e94`](#insn-00ba1e94) → [`00ba1e98`](#insn-00ba1e98)
- ブロック [`00ba1e98`](#insn-00ba1e98) 範囲 `[['00ba1e98', '00ba1e9b']]`
  - `UNCONDITIONAL_JUMP` [`00ba1e98`](#insn-00ba1e98) → [`00ba1dd4`](#insn-00ba1dd4)
- ブロック [`00ba1e9c`](#insn-00ba1e9c) 範囲 `[['00ba1e9c', '00ba1ea3']]`
  - `CONDITIONAL_JUMP` [`00ba1ea0`](#insn-00ba1ea0) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1ea0`](#insn-00ba1ea0) → [`00ba1ea4`](#insn-00ba1ea4)
- ブロック [`00ba1ea4`](#insn-00ba1ea4) 範囲 `[['00ba1ea4', '00ba1eaf']]`
  - `CONDITIONAL_JUMP` [`00ba1eac`](#insn-00ba1eac) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1eac`](#insn-00ba1eac) → [`00ba1eb0`](#insn-00ba1eb0)
- ブロック [`00ba1eb0`](#insn-00ba1eb0) 範囲 `[['00ba1eb0', '00ba1ebb']]`
  - `CONDITIONAL_JUMP` [`00ba1eb8`](#insn-00ba1eb8) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1eb8`](#insn-00ba1eb8) → [`00ba1ebc`](#insn-00ba1ebc)
- ブロック [`00ba1ebc`](#insn-00ba1ebc) 範囲 `[['00ba1ebc', '00ba1ec3']]`
  - `CONDITIONAL_JUMP` [`00ba1ec0`](#insn-00ba1ec0) → [`00ba1f84`](#insn-00ba1f84)
  - `FALL_THROUGH` [`00ba1ec0`](#insn-00ba1ec0) → [`00ba1ec4`](#insn-00ba1ec4)
- ブロック [`00ba1ec4`](#insn-00ba1ec4) 範囲 `[['00ba1ec4', '00ba1ed3']]`
  - `CONDITIONAL_JUMP` [`00ba1ed0`](#insn-00ba1ed0) → [`00ba1f2c`](#insn-00ba1f2c)
  - `FALL_THROUGH` [`00ba1ed0`](#insn-00ba1ed0) → [`00ba1ed4`](#insn-00ba1ed4)
- ブロック [`00ba1ed4`](#insn-00ba1ed4) 範囲 `[['00ba1ed4', '00ba1edf']]`
  - `CONDITIONAL_JUMP` [`00ba1edc`](#insn-00ba1edc) → [`00ba1ef8`](#insn-00ba1ef8)
  - `FALL_THROUGH` [`00ba1edc`](#insn-00ba1edc) → [`00ba1ee0`](#insn-00ba1ee0)
- ブロック [`00ba1ee0`](#insn-00ba1ee0) 範囲 `[['00ba1ee0', '00ba1eeb']]`
  - `CONDITIONAL_JUMP` [`00ba1ee8`](#insn-00ba1ee8) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1ee8`](#insn-00ba1ee8) → [`00ba1eec`](#insn-00ba1eec)
- ブロック [`00ba1eec`](#insn-00ba1eec) 範囲 `[['00ba1eec', '00ba1ef3']]`
  - `CONDITIONAL_JUMP` [`00ba1ef0`](#insn-00ba1ef0) → [`00ba1f00`](#insn-00ba1f00)
  - `FALL_THROUGH` [`00ba1ef0`](#insn-00ba1ef0) → [`00ba1ef4`](#insn-00ba1ef4)
- ブロック [`00ba1ef4`](#insn-00ba1ef4) 範囲 `[['00ba1ef4', '00ba1ef7']]`
  - `UNCONDITIONAL_JUMP` [`00ba1ef4`](#insn-00ba1ef4) → [`00ba1dd4`](#insn-00ba1dd4)
- ブロック [`00ba1ef8`](#insn-00ba1ef8) 範囲 `[['00ba1ef8', '00ba1eff']]`
  - `CONDITIONAL_JUMP` [`00ba1efc`](#insn-00ba1efc) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1efc`](#insn-00ba1efc) → [`00ba1f00`](#insn-00ba1f00)
- ブロック [`00ba1f00`](#insn-00ba1f00) 範囲 `[['00ba1f00', '00ba1f0f']]`
  - `CONDITIONAL_JUMP` [`00ba1f0c`](#insn-00ba1f0c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1f0c`](#insn-00ba1f0c) → [`00ba1f10`](#insn-00ba1f10)
- ブロック [`00ba1f10`](#insn-00ba1f10) 範囲 `[['00ba1f10', '00ba1f23']]`
  - `CONDITIONAL_JUMP` [`00ba1f20`](#insn-00ba1f20) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1f20`](#insn-00ba1f20) → [`00ba1f24`](#insn-00ba1f24)
- ブロック [`00ba1f24`](#insn-00ba1f24) 範囲 `[['00ba1f24', '00ba1f2b']]`
  - `CONDITIONAL_JUMP` [`00ba1f28`](#insn-00ba1f28) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1f28`](#insn-00ba1f28) → [`00ba1f2c`](#insn-00ba1f2c)
- ブロック [`00ba1f2c`](#insn-00ba1f2c) 範囲 `[['00ba1f2c', '00ba1f37']]`
  - `CONDITIONAL_JUMP` [`00ba1f34`](#insn-00ba1f34) → [`00ba1f84`](#insn-00ba1f84)
  - `FALL_THROUGH` [`00ba1f34`](#insn-00ba1f34) → [`00ba1f38`](#insn-00ba1f38)
- ブロック [`00ba1f38`](#insn-00ba1f38) 範囲 `[['00ba1f38', '00ba1f3f']]`
  - `CONDITIONAL_JUMP` [`00ba1f3c`](#insn-00ba1f3c) → [`00ba1f84`](#insn-00ba1f84)
  - `FALL_THROUGH` [`00ba1f3c`](#insn-00ba1f3c) → [`00ba1f40`](#insn-00ba1f40)
- ブロック [`00ba1f40`](#insn-00ba1f40) 範囲 `[['00ba1f40', '00ba1f4b']]`
  - `FALL_THROUGH` [`00ba1f48`](#insn-00ba1f48) → [`00ba1f4c`](#insn-00ba1f4c)
- ブロック [`00ba1f4c`](#insn-00ba1f4c) 範囲 `[['00ba1f4c', '00ba1f67']]`
  - `CONDITIONAL_JUMP` [`00ba1f64`](#insn-00ba1f64) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1f64`](#insn-00ba1f64) → [`00ba1f68`](#insn-00ba1f68)
- ブロック [`00ba1f68`](#insn-00ba1f68) 範囲 `[['00ba1f68', '00ba1f6b']]`
  - `FALL_THROUGH` [`00ba1f68`](#insn-00ba1f68) → [`00ba1f6c`](#insn-00ba1f6c)
- ブロック [`00ba1f6c`](#insn-00ba1f6c) 範囲 `[['00ba1f6c', '00ba1f73']]`
  - `FALL_THROUGH` [`00ba1f70`](#insn-00ba1f70) → [`00ba1f74`](#insn-00ba1f74)
- ブロック [`00ba1f74`](#insn-00ba1f74) 範囲 `[['00ba1f74', '00ba1f7b']]`
  - `CONDITIONAL_JUMP` [`00ba1f78`](#insn-00ba1f78) → [`00ba1f4c`](#insn-00ba1f4c)
  - `FALL_THROUGH` [`00ba1f78`](#insn-00ba1f78) → [`00ba1f7c`](#insn-00ba1f7c)
- ブロック [`00ba1f7c`](#insn-00ba1f7c) 範囲 `[['00ba1f7c', '00ba1f83']]`
  - `FALL_THROUGH` [`00ba1f80`](#insn-00ba1f80) → [`00ba1f84`](#insn-00ba1f84)
- ブロック [`00ba1f84`](#insn-00ba1f84) 範囲 `[['00ba1f84', '00ba1f93']]`
  - `CONDITIONAL_JUMP` [`00ba1f90`](#insn-00ba1f90) → [`00ba20c0`](#insn-00ba20c0)
  - `FALL_THROUGH` [`00ba1f90`](#insn-00ba1f90) → [`00ba1f94`](#insn-00ba1f94)
- ブロック [`00ba1f94`](#insn-00ba1f94) 範囲 `[['00ba1f94', '00ba1f9b']]`
  - `CONDITIONAL_JUMP` [`00ba1f98`](#insn-00ba1f98) → [`00ba1ff0`](#insn-00ba1ff0)
  - `FALL_THROUGH` [`00ba1f98`](#insn-00ba1f98) → [`00ba1f9c`](#insn-00ba1f9c)
- ブロック [`00ba1f9c`](#insn-00ba1f9c) 範囲 `[['00ba1f9c', '00ba1faf']]`
  - `CONDITIONAL_JUMP` [`00ba1fac`](#insn-00ba1fac) → [`00ba1fb8`](#insn-00ba1fb8)
  - `FALL_THROUGH` [`00ba1fac`](#insn-00ba1fac) → [`00ba1fb0`](#insn-00ba1fb0)
- ブロック [`00ba1fb0`](#insn-00ba1fb0) 範囲 `[['00ba1fb0', '00ba1fb7']]`
  - `CONDITIONAL_JUMP` [`00ba1fb4`](#insn-00ba1fb4) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1fb4`](#insn-00ba1fb4) → [`00ba1fb8`](#insn-00ba1fb8)
- ブロック [`00ba1fb8`](#insn-00ba1fb8) 範囲 `[['00ba1fb8', '00ba1fc7']]`
  - `CONDITIONAL_JUMP` [`00ba1fc4`](#insn-00ba1fc4) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1fc4`](#insn-00ba1fc4) → [`00ba1fc8`](#insn-00ba1fc8)
- ブロック [`00ba1fc8`](#insn-00ba1fc8) 範囲 `[['00ba1fc8', '00ba1fd3']]`
  - `CONDITIONAL_JUMP` [`00ba1fd0`](#insn-00ba1fd0) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba1fd0`](#insn-00ba1fd0) → [`00ba1fd4`](#insn-00ba1fd4)
- ブロック [`00ba1fd4`](#insn-00ba1fd4) 範囲 `[['00ba1fd4', '00ba1fdf']]`
  - `CONDITIONAL_JUMP` [`00ba1fdc`](#insn-00ba1fdc) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1fdc`](#insn-00ba1fdc) → [`00ba1fe0`](#insn-00ba1fe0)
- ブロック [`00ba1fe0`](#insn-00ba1fe0) 範囲 `[['00ba1fe0', '00ba1fef']]`
  - `CONDITIONAL_JUMP` [`00ba1fec`](#insn-00ba1fec) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba1fec`](#insn-00ba1fec) → [`00ba1ff0`](#insn-00ba1ff0)
- ブロック [`00ba1ff0`](#insn-00ba1ff0) 範囲 `[['00ba1ff0', '00ba1ff7']]`
  - `CONDITIONAL_JUMP` [`00ba1ff4`](#insn-00ba1ff4) → [`00ba20c0`](#insn-00ba20c0)
  - `FALL_THROUGH` [`00ba1ff4`](#insn-00ba1ff4) → [`00ba1ff8`](#insn-00ba1ff8)
- ブロック [`00ba1ff8`](#insn-00ba1ff8) 範囲 `[['00ba1ff8', '00ba2007']]`
  - `CONDITIONAL_JUMP` [`00ba2004`](#insn-00ba2004) → [`00ba2068`](#insn-00ba2068)
  - `FALL_THROUGH` [`00ba2004`](#insn-00ba2004) → [`00ba2008`](#insn-00ba2008)
- ブロック [`00ba2008`](#insn-00ba2008) 範囲 `[['00ba2008', '00ba2017']]`
  - `CONDITIONAL_JUMP` [`00ba2014`](#insn-00ba2014) → [`00ba2020`](#insn-00ba2020)
  - `FALL_THROUGH` [`00ba2014`](#insn-00ba2014) → [`00ba2018`](#insn-00ba2018)
- ブロック [`00ba2018`](#insn-00ba2018) 範囲 `[['00ba2018', '00ba201f']]`
  - `CONDITIONAL_JUMP` [`00ba201c`](#insn-00ba201c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba201c`](#insn-00ba201c) → [`00ba2020`](#insn-00ba2020)
- ブロック [`00ba2020`](#insn-00ba2020) 範囲 `[['00ba2020', '00ba202f']]`
  - `CONDITIONAL_JUMP` [`00ba202c`](#insn-00ba202c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba202c`](#insn-00ba202c) → [`00ba2030`](#insn-00ba2030)
- ブロック [`00ba2030`](#insn-00ba2030) 範囲 `[['00ba2030', '00ba203b']]`
  - `CONDITIONAL_JUMP` [`00ba2038`](#insn-00ba2038) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2038`](#insn-00ba2038) → [`00ba203c`](#insn-00ba203c)
- ブロック [`00ba203c`](#insn-00ba203c) 範囲 `[['00ba203c', '00ba2043']]`
  - `FALL_THROUGH` [`00ba2040`](#insn-00ba2040) → [`00ba2044`](#insn-00ba2044)
- ブロック [`00ba2044`](#insn-00ba2044) 範囲 `[['00ba2044', '00ba204b']]`
  - `CONDITIONAL_JUMP` [`00ba2048`](#insn-00ba2048) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2048`](#insn-00ba2048) → [`00ba204c`](#insn-00ba204c)
- ブロック [`00ba204c`](#insn-00ba204c) 範囲 `[['00ba204c', '00ba204f']]`
  - `FALL_THROUGH` [`00ba204c`](#insn-00ba204c) → [`00ba2050`](#insn-00ba2050)
- ブロック [`00ba2050`](#insn-00ba2050) 範囲 `[['00ba2050', '00ba205f']]`
  - `CONDITIONAL_JUMP` [`00ba205c`](#insn-00ba205c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba205c`](#insn-00ba205c) → [`00ba2060`](#insn-00ba2060)
- ブロック [`00ba2060`](#insn-00ba2060) 範囲 `[['00ba2060', '00ba2063']]`
  - `FALL_THROUGH` [`00ba2060`](#insn-00ba2060) → [`00ba2064`](#insn-00ba2064)
- ブロック [`00ba2064`](#insn-00ba2064) 範囲 `[['00ba2064', '00ba2067']]`
  - `CONDITIONAL_JUMP` [`00ba2064`](#insn-00ba2064) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2064`](#insn-00ba2064) → [`00ba2068`](#insn-00ba2068)
- ブロック [`00ba2068`](#insn-00ba2068) 範囲 `[['00ba2068', '00ba2073']]`
  - `CONDITIONAL_JUMP` [`00ba2070`](#insn-00ba2070) → [`00ba20c0`](#insn-00ba20c0)
  - `FALL_THROUGH` [`00ba2070`](#insn-00ba2070) → [`00ba2074`](#insn-00ba2074)
- ブロック [`00ba2074`](#insn-00ba2074) 範囲 `[['00ba2074', '00ba207b']]`
  - `CONDITIONAL_JUMP` [`00ba2078`](#insn-00ba2078) → [`00ba20c0`](#insn-00ba20c0)
  - `FALL_THROUGH` [`00ba2078`](#insn-00ba2078) → [`00ba207c`](#insn-00ba207c)
- ブロック [`00ba207c`](#insn-00ba207c) 範囲 `[['00ba207c', '00ba2087']]`
  - `FALL_THROUGH` [`00ba2084`](#insn-00ba2084) → [`00ba2088`](#insn-00ba2088)
- ブロック [`00ba2088`](#insn-00ba2088) 範囲 `[['00ba2088', '00ba20a3']]`
  - `CONDITIONAL_JUMP` [`00ba20a0`](#insn-00ba20a0) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba20a0`](#insn-00ba20a0) → [`00ba20a4`](#insn-00ba20a4)
- ブロック [`00ba20a4`](#insn-00ba20a4) 範囲 `[['00ba20a4', '00ba20b7']]`
  - `CONDITIONAL_JUMP` [`00ba20b4`](#insn-00ba20b4) → [`00ba2088`](#insn-00ba2088)
  - `FALL_THROUGH` [`00ba20b4`](#insn-00ba20b4) → [`00ba20b8`](#insn-00ba20b8)
- ブロック [`00ba20b8`](#insn-00ba20b8) 範囲 `[['00ba20b8', '00ba20bf']]`
  - `FALL_THROUGH` [`00ba20bc`](#insn-00ba20bc) → [`00ba20c0`](#insn-00ba20c0)
- ブロック [`00ba20c0`](#insn-00ba20c0) 範囲 `[['00ba20c0', '00ba20cf']]`
  - `CONDITIONAL_JUMP` [`00ba20cc`](#insn-00ba20cc) → [`00ba2350`](#insn-00ba2350)
  - `FALL_THROUGH` [`00ba20cc`](#insn-00ba20cc) → [`00ba20d0`](#insn-00ba20d0)
- ブロック [`00ba20d0`](#insn-00ba20d0) 範囲 `[['00ba20d0', '00ba20d7']]`
  - `CONDITIONAL_JUMP` [`00ba20d4`](#insn-00ba20d4) → [`00ba212c`](#insn-00ba212c)
  - `FALL_THROUGH` [`00ba20d4`](#insn-00ba20d4) → [`00ba20d8`](#insn-00ba20d8)
- ブロック [`00ba20d8`](#insn-00ba20d8) 範囲 `[['00ba20d8', '00ba20eb']]`
  - `CONDITIONAL_JUMP` [`00ba20e8`](#insn-00ba20e8) → [`00ba20f4`](#insn-00ba20f4)
  - `FALL_THROUGH` [`00ba20e8`](#insn-00ba20e8) → [`00ba20ec`](#insn-00ba20ec)
- ブロック [`00ba20ec`](#insn-00ba20ec) 範囲 `[['00ba20ec', '00ba20f3']]`
  - `CONDITIONAL_JUMP` [`00ba20f0`](#insn-00ba20f0) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba20f0`](#insn-00ba20f0) → [`00ba20f4`](#insn-00ba20f4)
- ブロック [`00ba20f4`](#insn-00ba20f4) 範囲 `[['00ba20f4', '00ba2103']]`
  - `CONDITIONAL_JUMP` [`00ba2100`](#insn-00ba2100) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2100`](#insn-00ba2100) → [`00ba2104`](#insn-00ba2104)
- ブロック [`00ba2104`](#insn-00ba2104) 範囲 `[['00ba2104', '00ba210f']]`
  - `CONDITIONAL_JUMP` [`00ba210c`](#insn-00ba210c) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba210c`](#insn-00ba210c) → [`00ba2110`](#insn-00ba2110)
- ブロック [`00ba2110`](#insn-00ba2110) 範囲 `[['00ba2110', '00ba2117']]`
  - `FALL_THROUGH` [`00ba2114`](#insn-00ba2114) → [`00ba2118`](#insn-00ba2118)
- ブロック [`00ba2118`](#insn-00ba2118) 範囲 `[['00ba2118', '00ba211b']]`
  - `CONDITIONAL_JUMP` [`00ba2118`](#insn-00ba2118) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2118`](#insn-00ba2118) → [`00ba211c`](#insn-00ba211c)
- ブロック [`00ba211c`](#insn-00ba211c) 範囲 `[['00ba211c', '00ba211f']]`
  - `FALL_THROUGH` [`00ba211c`](#insn-00ba211c) → [`00ba2120`](#insn-00ba2120)
- ブロック [`00ba2120`](#insn-00ba2120) 範囲 `[['00ba2120', '00ba2123']]`
  - `FALL_THROUGH` [`00ba2120`](#insn-00ba2120) → [`00ba2124`](#insn-00ba2124)
- ブロック [`00ba2124`](#insn-00ba2124) 範囲 `[['00ba2124', '00ba2127']]`
  - `FALL_THROUGH` [`00ba2124`](#insn-00ba2124) → [`00ba2128`](#insn-00ba2128)
- ブロック [`00ba2128`](#insn-00ba2128) 範囲 `[['00ba2128', '00ba212b']]`
  - `CONDITIONAL_JUMP` [`00ba2128`](#insn-00ba2128) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2128`](#insn-00ba2128) → [`00ba212c`](#insn-00ba212c)
- ブロック [`00ba212c`](#insn-00ba212c) 範囲 `[['00ba212c', '00ba2133']]`
  - `CONDITIONAL_JUMP` [`00ba2130`](#insn-00ba2130) → [`00ba225c`](#insn-00ba225c)
  - `FALL_THROUGH` [`00ba2130`](#insn-00ba2130) → [`00ba2134`](#insn-00ba2134)
- ブロック [`00ba2134`](#insn-00ba2134) 範囲 `[['00ba2134', '00ba213b']]`
  - `FALL_THROUGH` [`00ba2138`](#insn-00ba2138) → [`00ba213c`](#insn-00ba213c)
- ブロック [`00ba213c`](#insn-00ba213c) 範囲 `[['00ba213c', '00ba213f']]`
  - `FALL_THROUGH` [`00ba213c`](#insn-00ba213c) → [`00ba2140`](#insn-00ba2140)
- ブロック [`00ba2140`](#insn-00ba2140) 範囲 `[['00ba2140', '00ba2143']]`
  - `CONDITIONAL_JUMP` [`00ba2140`](#insn-00ba2140) → [`00ba21a4`](#insn-00ba21a4)
  - `FALL_THROUGH` [`00ba2140`](#insn-00ba2140) → [`00ba2144`](#insn-00ba2144)
- ブロック [`00ba2144`](#insn-00ba2144) 範囲 `[['00ba2144', '00ba2153']]`
  - `CONDITIONAL_JUMP` [`00ba2150`](#insn-00ba2150) → [`00ba215c`](#insn-00ba215c)
  - `FALL_THROUGH` [`00ba2150`](#insn-00ba2150) → [`00ba2154`](#insn-00ba2154)
- ブロック [`00ba2154`](#insn-00ba2154) 範囲 `[['00ba2154', '00ba215b']]`
  - `CONDITIONAL_JUMP` [`00ba2158`](#insn-00ba2158) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2158`](#insn-00ba2158) → [`00ba215c`](#insn-00ba215c)
- ブロック [`00ba215c`](#insn-00ba215c) 範囲 `[['00ba215c', '00ba216b']]`
  - `CONDITIONAL_JUMP` [`00ba2168`](#insn-00ba2168) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2168`](#insn-00ba2168) → [`00ba216c`](#insn-00ba216c)
- ブロック [`00ba216c`](#insn-00ba216c) 範囲 `[['00ba216c', '00ba2177']]`
  - `CONDITIONAL_JUMP` [`00ba2174`](#insn-00ba2174) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2174`](#insn-00ba2174) → [`00ba2178`](#insn-00ba2178)
- ブロック [`00ba2178`](#insn-00ba2178) 範囲 `[['00ba2178', '00ba2183']]`
  - `FALL_THROUGH` [`00ba2180`](#insn-00ba2180) → [`00ba2184`](#insn-00ba2184)
- ブロック [`00ba2184`](#insn-00ba2184) 範囲 `[['00ba2184', '00ba2187']]`
  - `CONDITIONAL_JUMP` [`00ba2184`](#insn-00ba2184) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2184`](#insn-00ba2184) → [`00ba2188`](#insn-00ba2188)
- ブロック [`00ba2188`](#insn-00ba2188) 範囲 `[['00ba2188', '00ba218f']]`
  - `FALL_THROUGH` [`00ba218c`](#insn-00ba218c) → [`00ba2190`](#insn-00ba2190)
- ブロック [`00ba2190`](#insn-00ba2190) 範囲 `[['00ba2190', '00ba219b']]`
  - `CONDITIONAL_JUMP` [`00ba2198`](#insn-00ba2198) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2198`](#insn-00ba2198) → [`00ba219c`](#insn-00ba219c)
- ブロック [`00ba219c`](#insn-00ba219c) 範囲 `[['00ba219c', '00ba219f']]`
  - `FALL_THROUGH` [`00ba219c`](#insn-00ba219c) → [`00ba21a0`](#insn-00ba21a0)
- ブロック [`00ba21a0`](#insn-00ba21a0) 範囲 `[['00ba21a0', '00ba21a3']]`
  - `CONDITIONAL_JUMP` [`00ba21a0`](#insn-00ba21a0) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba21a0`](#insn-00ba21a0) → [`00ba21a4`](#insn-00ba21a4)
- ブロック [`00ba21a4`](#insn-00ba21a4) 範囲 `[['00ba21a4', '00ba21a7']]`
  - `FALL_THROUGH` [`00ba21a4`](#insn-00ba21a4) → [`00ba21a8`](#insn-00ba21a8)
- ブロック [`00ba21a8`](#insn-00ba21a8) 範囲 `[['00ba21a8', '00ba21ab']]`
  - `FALL_THROUGH` [`00ba21a8`](#insn-00ba21a8) → [`00ba21ac`](#insn-00ba21ac)
- ブロック [`00ba21ac`](#insn-00ba21ac) 範囲 `[['00ba21ac', '00ba21af']]`
  - `CONDITIONAL_JUMP` [`00ba21ac`](#insn-00ba21ac) → [`00ba225c`](#insn-00ba225c)
  - `FALL_THROUGH` [`00ba21ac`](#insn-00ba21ac) → [`00ba21b0`](#insn-00ba21b0)
- ブロック [`00ba21b0`](#insn-00ba21b0) 範囲 `[['00ba21b0', '00ba21b7']]`
  - `CONDITIONAL_JUMP` [`00ba21b4`](#insn-00ba21b4) → [`00ba225c`](#insn-00ba225c)
  - `FALL_THROUGH` [`00ba21b4`](#insn-00ba21b4) → [`00ba21b8`](#insn-00ba21b8)
- ブロック [`00ba21b8`](#insn-00ba21b8) 範囲 `[['00ba21b8', '00ba21cb']]`
  - `FALL_THROUGH` [`00ba21c8`](#insn-00ba21c8) → [`00ba21cc`](#insn-00ba21cc)
- ブロック [`00ba21cc`](#insn-00ba21cc) 範囲 `[['00ba21cc', '00ba21cf']]`
  - `FALL_THROUGH` [`00ba21cc`](#insn-00ba21cc) → [`00ba21d0`](#insn-00ba21d0)
- ブロック [`00ba21d0`](#insn-00ba21d0) 範囲 `[['00ba21d0', '00ba21d3']]`
  - `FALL_THROUGH` [`00ba21d0`](#insn-00ba21d0) → [`00ba21d4`](#insn-00ba21d4)
- ブロック [`00ba21d4`](#insn-00ba21d4) 範囲 `[['00ba21d4', '00ba21e7']]`
  - `FALL_THROUGH` [`00ba21e4`](#insn-00ba21e4) → [`00ba21e8`](#insn-00ba21e8)
- ブロック [`00ba21e8`](#insn-00ba21e8) 範囲 `[['00ba21e8', '00ba21ef']]`
  - `FALL_THROUGH` [`00ba21ec`](#insn-00ba21ec) → [`00ba21f0`](#insn-00ba21f0)
- ブロック [`00ba21f0`](#insn-00ba21f0) 範囲 `[['00ba21f0', '00ba21f7']]`
  - `FALL_THROUGH` [`00ba21f4`](#insn-00ba21f4) → [`00ba21f8`](#insn-00ba21f8)
- ブロック [`00ba21f8`](#insn-00ba21f8) 範囲 `[['00ba21f8', '00ba21ff']]`
  - `FALL_THROUGH` [`00ba21fc`](#insn-00ba21fc) → [`00ba2200`](#insn-00ba2200)
- ブロック [`00ba2200`](#insn-00ba2200) 範囲 `[['00ba2200', '00ba2203']]`
  - `CONDITIONAL_JUMP` [`00ba2200`](#insn-00ba2200) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2200`](#insn-00ba2200) → [`00ba2204`](#insn-00ba2204)
- ブロック [`00ba2204`](#insn-00ba2204) 範囲 `[['00ba2204', '00ba2207']]`
  - `FALL_THROUGH` [`00ba2204`](#insn-00ba2204) → [`00ba2208`](#insn-00ba2208)
- ブロック [`00ba2208`](#insn-00ba2208) 範囲 `[['00ba2208', '00ba220b']]`
  - `CONDITIONAL_JUMP` [`00ba2208`](#insn-00ba2208) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2208`](#insn-00ba2208) → [`00ba220c`](#insn-00ba220c)
- ブロック [`00ba220c`](#insn-00ba220c) 範囲 `[['00ba220c', '00ba2213']]`
  - `CONDITIONAL_JUMP` [`00ba2210`](#insn-00ba2210) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2210`](#insn-00ba2210) → [`00ba2214`](#insn-00ba2214)
- ブロック [`00ba2214`](#insn-00ba2214) 範囲 `[['00ba2214', '00ba221f']]`
  - `CONDITIONAL_JUMP` [`00ba221c`](#insn-00ba221c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba221c`](#insn-00ba221c) → [`00ba2220`](#insn-00ba2220)
- ブロック [`00ba2220`](#insn-00ba2220) 範囲 `[['00ba2220', '00ba2233']]`
  - `CONDITIONAL_JUMP` [`00ba2230`](#insn-00ba2230) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2230`](#insn-00ba2230) → [`00ba2234`](#insn-00ba2234)
- ブロック [`00ba2234`](#insn-00ba2234) 範囲 `[['00ba2234', '00ba223b']]`
  - `CONDITIONAL_JUMP` [`00ba2238`](#insn-00ba2238) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2238`](#insn-00ba2238) → [`00ba223c`](#insn-00ba223c)
- ブロック [`00ba223c`](#insn-00ba223c) 範囲 `[['00ba223c', '00ba2247']]`
  - `CONDITIONAL_JUMP` [`00ba2244`](#insn-00ba2244) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2244`](#insn-00ba2244) → [`00ba2248`](#insn-00ba2248)
- ブロック [`00ba2248`](#insn-00ba2248) 範囲 `[['00ba2248', '00ba224f']]`
  - `CONDITIONAL_JUMP` [`00ba224c`](#insn-00ba224c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba224c`](#insn-00ba224c) → [`00ba2250`](#insn-00ba2250)
- ブロック [`00ba2250`](#insn-00ba2250) 範囲 `[['00ba2250', '00ba225b']]`
  - `CONDITIONAL_JUMP` [`00ba2258`](#insn-00ba2258) → [`00ba21d4`](#insn-00ba21d4)
  - `FALL_THROUGH` [`00ba2258`](#insn-00ba2258) → [`00ba225c`](#insn-00ba225c)
- ブロック [`00ba225c`](#insn-00ba225c) 範囲 `[['00ba225c', '00ba2263']]`
  - `CONDITIONAL_JUMP` [`00ba2260`](#insn-00ba2260) → [`00ba2350`](#insn-00ba2350)
  - `FALL_THROUGH` [`00ba2260`](#insn-00ba2260) → [`00ba2264`](#insn-00ba2264)
- ブロック [`00ba2264`](#insn-00ba2264) 範囲 `[['00ba2264', '00ba226b']]`
  - `CONDITIONAL_JUMP` [`00ba2268`](#insn-00ba2268) → [`00ba22c0`](#insn-00ba22c0)
  - `FALL_THROUGH` [`00ba2268`](#insn-00ba2268) → [`00ba226c`](#insn-00ba226c)
- ブロック [`00ba226c`](#insn-00ba226c) 範囲 `[['00ba226c', '00ba227f']]`
  - `CONDITIONAL_JUMP` [`00ba227c`](#insn-00ba227c) → [`00ba2288`](#insn-00ba2288)
  - `FALL_THROUGH` [`00ba227c`](#insn-00ba227c) → [`00ba2280`](#insn-00ba2280)
- ブロック [`00ba2280`](#insn-00ba2280) 範囲 `[['00ba2280', '00ba2287']]`
  - `CONDITIONAL_JUMP` [`00ba2284`](#insn-00ba2284) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2284`](#insn-00ba2284) → [`00ba2288`](#insn-00ba2288)
- ブロック [`00ba2288`](#insn-00ba2288) 範囲 `[['00ba2288', '00ba2297']]`
  - `CONDITIONAL_JUMP` [`00ba2294`](#insn-00ba2294) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2294`](#insn-00ba2294) → [`00ba2298`](#insn-00ba2298)
- ブロック [`00ba2298`](#insn-00ba2298) 範囲 `[['00ba2298', '00ba229f']]`
  - `FALL_THROUGH` [`00ba229c`](#insn-00ba229c) → [`00ba22a0`](#insn-00ba22a0)
- ブロック [`00ba22a0`](#insn-00ba22a0) 範囲 `[['00ba22a0', '00ba22a3']]`
  - `CONDITIONAL_JUMP` [`00ba22a0`](#insn-00ba22a0) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba22a0`](#insn-00ba22a0) → [`00ba22a4`](#insn-00ba22a4)
- ブロック [`00ba22a4`](#insn-00ba22a4) 範囲 `[['00ba22a4', '00ba22ab']]`
  - `FALL_THROUGH` [`00ba22a8`](#insn-00ba22a8) → [`00ba22ac`](#insn-00ba22ac)
- ブロック [`00ba22ac`](#insn-00ba22ac) 範囲 `[['00ba22ac', '00ba22af']]`
  - `CONDITIONAL_JUMP` [`00ba22ac`](#insn-00ba22ac) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba22ac`](#insn-00ba22ac) → [`00ba22b0`](#insn-00ba22b0)
- ブロック [`00ba22b0`](#insn-00ba22b0) 範囲 `[['00ba22b0', '00ba22bf']]`
  - `CONDITIONAL_JUMP` [`00ba22bc`](#insn-00ba22bc) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba22bc`](#insn-00ba22bc) → [`00ba22c0`](#insn-00ba22c0)
- ブロック [`00ba22c0`](#insn-00ba22c0) 範囲 `[['00ba22c0', '00ba22c7']]`
  - `CONDITIONAL_JUMP` [`00ba22c4`](#insn-00ba22c4) → [`00ba2350`](#insn-00ba2350)
  - `FALL_THROUGH` [`00ba22c4`](#insn-00ba22c4) → [`00ba22c8`](#insn-00ba22c8)
- ブロック [`00ba22c8`](#insn-00ba22c8) 範囲 `[['00ba22c8', '00ba22d7']]`
  - `CONDITIONAL_JUMP` [`00ba22d4`](#insn-00ba22d4) → [`00ba2350`](#insn-00ba2350)
  - `FALL_THROUGH` [`00ba22d4`](#insn-00ba22d4) → [`00ba22d8`](#insn-00ba22d8)
- ブロック [`00ba22d8`](#insn-00ba22d8) 範囲 `[['00ba22d8', '00ba22e7']]`
  - `CONDITIONAL_JUMP` [`00ba22e4`](#insn-00ba22e4) → [`00ba22f0`](#insn-00ba22f0)
  - `FALL_THROUGH` [`00ba22e4`](#insn-00ba22e4) → [`00ba22e8`](#insn-00ba22e8)
- ブロック [`00ba22e8`](#insn-00ba22e8) 範囲 `[['00ba22e8', '00ba22ef']]`
  - `CONDITIONAL_JUMP` [`00ba22ec`](#insn-00ba22ec) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba22ec`](#insn-00ba22ec) → [`00ba22f0`](#insn-00ba22f0)
- ブロック [`00ba22f0`](#insn-00ba22f0) 範囲 `[['00ba22f0', '00ba22ff']]`
  - `CONDITIONAL_JUMP` [`00ba22fc`](#insn-00ba22fc) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba22fc`](#insn-00ba22fc) → [`00ba2300`](#insn-00ba2300)
- ブロック [`00ba2300`](#insn-00ba2300) 範囲 `[['00ba2300', '00ba230b']]`
  - `CONDITIONAL_JUMP` [`00ba2308`](#insn-00ba2308) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2308`](#insn-00ba2308) → [`00ba230c`](#insn-00ba230c)
- ブロック [`00ba230c`](#insn-00ba230c) 範囲 `[['00ba230c', '00ba231b']]`
  - `CONDITIONAL_JUMP` [`00ba2318`](#insn-00ba2318) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba2318`](#insn-00ba2318) → [`00ba231c`](#insn-00ba231c)
- ブロック [`00ba231c`](#insn-00ba231c) 範囲 `[['00ba231c', '00ba232f']]`
  - `FALL_THROUGH` [`00ba232c`](#insn-00ba232c) → [`00ba2330`](#insn-00ba2330)
- ブロック [`00ba2330`](#insn-00ba2330) 範囲 `[['00ba2330', '00ba2333']]`
  - `CONDITIONAL_JUMP` [`00ba2330`](#insn-00ba2330) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2330`](#insn-00ba2330) → [`00ba2334`](#insn-00ba2334)
- ブロック [`00ba2334`](#insn-00ba2334) 範囲 `[['00ba2334', '00ba2337']]`
  - `FALL_THROUGH` [`00ba2334`](#insn-00ba2334) → [`00ba2338`](#insn-00ba2338)
- ブロック [`00ba2338`](#insn-00ba2338) 範囲 `[['00ba2338', '00ba233b']]`
  - `CONDITIONAL_JUMP` [`00ba2338`](#insn-00ba2338) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2338`](#insn-00ba2338) → [`00ba233c`](#insn-00ba233c)
- ブロック [`00ba233c`](#insn-00ba233c) 範囲 `[['00ba233c', '00ba2347']]`
  - `CONDITIONAL_JUMP` [`00ba2344`](#insn-00ba2344) → [`00ba1dd4`](#insn-00ba1dd4)
  - `FALL_THROUGH` [`00ba2344`](#insn-00ba2344) → [`00ba2348`](#insn-00ba2348)
- ブロック [`00ba2348`](#insn-00ba2348) 範囲 `[['00ba2348', '00ba234f']]`
  - `CONDITIONAL_JUMP` [`00ba234c`](#insn-00ba234c) → [`00ba1dd0`](#insn-00ba1dd0)
  - `FALL_THROUGH` [`00ba234c`](#insn-00ba234c) → [`00ba2350`](#insn-00ba2350)
- ブロック [`00ba2350`](#insn-00ba2350) 範囲 `[['00ba2350', '00ba2363']]`
  - `UNCONDITIONAL_JUMP` [`00ba2360`](#insn-00ba2360) → [`00ba1dd4`](#insn-00ba1dd4)

## 命令位置別の参照

- [`00ba1cac`](#insn-00ba1cac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cb0`](#insn-00ba1cb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cb4`](#insn-00ba1cb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cb8`](#insn-00ba1cb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cd4`](#insn-00ba1cd4) → [`00ba1ce0`](#insn-00ba1ce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cdc`](#insn-00ba1cdc) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cec`](#insn-00ba1cec) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1cf8`](#insn-00ba1cf8) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d18`](#insn-00ba1d18) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d24`](#insn-00ba1d24) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d2c`](#insn-00ba1d2c) → [`00ba1d38`](#insn-00ba1d38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d34`](#insn-00ba1d34) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d40`](#insn-00ba1d40) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d48`](#insn-00ba1d48) → [`00ba1d54`](#insn-00ba1d54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d50`](#insn-00ba1d50) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d54`](#insn-00ba1d54) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d60`](#insn-00ba1d60) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d68`](#insn-00ba1d68) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d7c`](#insn-00ba1d7c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d84`](#insn-00ba1d84) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d90`](#insn-00ba1d90) → [`00ba1dac`](#insn-00ba1dac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1d9c`](#insn-00ba1d9c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1da4`](#insn-00ba1da4) → [`00ba1db4`](#insn-00ba1db4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1da8`](#insn-00ba1da8) → [`00ba1dd4`](#insn-00ba1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1db0`](#insn-00ba1db0) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1dbc`](#insn-00ba1dbc) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1dcc`](#insn-00ba1dcc) → [`00ba1de8`](#insn-00ba1de8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1dd4`](#insn-00ba1dd4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1dd8`](#insn-00ba1dd8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ddc`](#insn-00ba1ddc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1df4`](#insn-00ba1df4) → [`00ba1e64`](#insn-00ba1e64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e00`](#insn-00ba1e00) → [`00ba1e1c`](#insn-00ba1e1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e0c`](#insn-00ba1e0c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e14`](#insn-00ba1e14) → [`00ba1e24`](#insn-00ba1e24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e18`](#insn-00ba1e18) → [`00ba1dd4`](#insn-00ba1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e20`](#insn-00ba1e20) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e30`](#insn-00ba1e30) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e44`](#insn-00ba1e44) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e4c`](#insn-00ba1e4c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e58`](#insn-00ba1e58) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e60`](#insn-00ba1e60) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e6c`](#insn-00ba1e6c) → [`00ba1f84`](#insn-00ba1f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e74`](#insn-00ba1e74) → [`00ba1ebc`](#insn-00ba1ebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e80`](#insn-00ba1e80) → [`00ba1e9c`](#insn-00ba1e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e8c`](#insn-00ba1e8c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e94`](#insn-00ba1e94) → [`00ba1ea4`](#insn-00ba1ea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1e98`](#insn-00ba1e98) → [`00ba1dd4`](#insn-00ba1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ea0`](#insn-00ba1ea0) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1eac`](#insn-00ba1eac) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1eb8`](#insn-00ba1eb8) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ec0`](#insn-00ba1ec0) → [`00ba1f84`](#insn-00ba1f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ed0`](#insn-00ba1ed0) → [`00ba1f2c`](#insn-00ba1f2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1edc`](#insn-00ba1edc) → [`00ba1ef8`](#insn-00ba1ef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ee8`](#insn-00ba1ee8) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ef0`](#insn-00ba1ef0) → [`00ba1f00`](#insn-00ba1f00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ef4`](#insn-00ba1ef4) → [`00ba1dd4`](#insn-00ba1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1efc`](#insn-00ba1efc) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f0c`](#insn-00ba1f0c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f20`](#insn-00ba1f20) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f28`](#insn-00ba1f28) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f34`](#insn-00ba1f34) → [`00ba1f84`](#insn-00ba1f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f3c`](#insn-00ba1f3c) → [`00ba1f84`](#insn-00ba1f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f60`](#insn-00ba1f60) → [`00c5dcc0`](../00c5d/00c5dcc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dcc0` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f64`](#insn-00ba1f64) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f78`](#insn-00ba1f78) → [`00ba1f4c`](#insn-00ba1f4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f90`](#insn-00ba1f90) → [`00ba20c0`](#insn-00ba20c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1f98`](#insn-00ba1f98) → [`00ba1ff0`](#insn-00ba1ff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fac`](#insn-00ba1fac) → [`00ba1fb8`](#insn-00ba1fb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fb4`](#insn-00ba1fb4) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fc4`](#insn-00ba1fc4) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fd0`](#insn-00ba1fd0) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fdc`](#insn-00ba1fdc) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1fec`](#insn-00ba1fec) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba1ff4`](#insn-00ba1ff4) → [`00ba20c0`](#insn-00ba20c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2004`](#insn-00ba2004) → [`00ba2068`](#insn-00ba2068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2014`](#insn-00ba2014) → [`00ba2020`](#insn-00ba2020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba201c`](#insn-00ba201c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba202c`](#insn-00ba202c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2038`](#insn-00ba2038) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2048`](#insn-00ba2048) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba205c`](#insn-00ba205c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2064`](#insn-00ba2064) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2070`](#insn-00ba2070) → [`00ba20c0`](#insn-00ba20c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2078`](#insn-00ba2078) → [`00ba20c0`](#insn-00ba20c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba209c`](#insn-00ba209c) → [`00c5dce0`](../00c5d/00c5dce0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dce0` · 推定シンボル `None` · 推定型 `None`
- [`00ba20a0`](#insn-00ba20a0) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba20b4`](#insn-00ba20b4) → [`00ba2088`](#insn-00ba2088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba20cc`](#insn-00ba20cc) → [`00ba2350`](#insn-00ba2350) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba20d4`](#insn-00ba20d4) → [`00ba212c`](#insn-00ba212c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba20e8`](#insn-00ba20e8) → [`00ba20f4`](#insn-00ba20f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba20f0`](#insn-00ba20f0) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2100`](#insn-00ba2100) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba210c`](#insn-00ba210c) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2118`](#insn-00ba2118) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2128`](#insn-00ba2128) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2130`](#insn-00ba2130) → [`00ba225c`](#insn-00ba225c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2140`](#insn-00ba2140) → [`00ba21a4`](#insn-00ba21a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2150`](#insn-00ba2150) → [`00ba215c`](#insn-00ba215c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2158`](#insn-00ba2158) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2168`](#insn-00ba2168) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2174`](#insn-00ba2174) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2184`](#insn-00ba2184) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2198`](#insn-00ba2198) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba21a0`](#insn-00ba21a0) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba21ac`](#insn-00ba21ac) → [`00ba225c`](#insn-00ba225c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba21b4`](#insn-00ba21b4) → [`00ba225c`](#insn-00ba225c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2200`](#insn-00ba2200) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2208`](#insn-00ba2208) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2210`](#insn-00ba2210) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba221c`](#insn-00ba221c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2230`](#insn-00ba2230) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2238`](#insn-00ba2238) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2244`](#insn-00ba2244) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba224c`](#insn-00ba224c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2258`](#insn-00ba2258) → [`00ba21d4`](#insn-00ba21d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2260`](#insn-00ba2260) → [`00ba2350`](#insn-00ba2350) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2268`](#insn-00ba2268) → [`00ba22c0`](#insn-00ba22c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba227c`](#insn-00ba227c) → [`00ba2288`](#insn-00ba2288) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2284`](#insn-00ba2284) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2294`](#insn-00ba2294) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22a0`](#insn-00ba22a0) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22ac`](#insn-00ba22ac) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22bc`](#insn-00ba22bc) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22c4`](#insn-00ba22c4) → [`00ba2350`](#insn-00ba2350) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22d4`](#insn-00ba22d4) → [`00ba2350`](#insn-00ba2350) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22e4`](#insn-00ba22e4) → [`00ba22f0`](#insn-00ba22f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22ec`](#insn-00ba22ec) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba22fc`](#insn-00ba22fc) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2308`](#insn-00ba2308) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2318`](#insn-00ba2318) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2330`](#insn-00ba2330) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2338`](#insn-00ba2338) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2344`](#insn-00ba2344) → [`00ba1dd4`](#insn-00ba1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba234c`](#insn-00ba234c) → [`00ba1dd0`](#insn-00ba1dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba2360`](#insn-00ba2360) → [`00ba1dd4`](#insn-00ba1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ba1cac`](#insn-00ba1cac)

~~~json
{
  "source": "00ba1cac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cb0`](#insn-00ba1cb0)

~~~json
{
  "source": "00ba1cb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cb4`](#insn-00ba1cb4)

~~~json
{
  "source": "00ba1cb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cb8`](#insn-00ba1cb8)

~~~json
{
  "source": "00ba1cb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cd4`](#insn-00ba1cd4)

~~~json
{
  "source": "00ba1cd4",
  "target": "00ba1ce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cdc`](#insn-00ba1cdc)

~~~json
{
  "source": "00ba1cdc",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cec`](#insn-00ba1cec)

~~~json
{
  "source": "00ba1cec",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1cf8`](#insn-00ba1cf8)

~~~json
{
  "source": "00ba1cf8",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d18`](#insn-00ba1d18)

~~~json
{
  "source": "00ba1d18",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d24`](#insn-00ba1d24)

~~~json
{
  "source": "00ba1d24",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d2c`](#insn-00ba1d2c)

~~~json
{
  "source": "00ba1d2c",
  "target": "00ba1d38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d34`](#insn-00ba1d34)

~~~json
{
  "source": "00ba1d34",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d40`](#insn-00ba1d40)

~~~json
{
  "source": "00ba1d40",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d48`](#insn-00ba1d48)

~~~json
{
  "source": "00ba1d48",
  "target": "00ba1d54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d50`](#insn-00ba1d50)

~~~json
{
  "source": "00ba1d50",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d54`](#insn-00ba1d54)

~~~json
{
  "source": "00ba1d54",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d60`](#insn-00ba1d60)

~~~json
{
  "source": "00ba1d60",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d68`](#insn-00ba1d68)

~~~json
{
  "source": "00ba1d68",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d7c`](#insn-00ba1d7c)

~~~json
{
  "source": "00ba1d7c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d84`](#insn-00ba1d84)

~~~json
{
  "source": "00ba1d84",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d90`](#insn-00ba1d90)

~~~json
{
  "source": "00ba1d90",
  "target": "00ba1dac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1d9c`](#insn-00ba1d9c)

~~~json
{
  "source": "00ba1d9c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1da4`](#insn-00ba1da4)

~~~json
{
  "source": "00ba1da4",
  "target": "00ba1db4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1da8`](#insn-00ba1da8)

~~~json
{
  "source": "00ba1da8",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1db0`](#insn-00ba1db0)

~~~json
{
  "source": "00ba1db0",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1dbc`](#insn-00ba1dbc)

~~~json
{
  "source": "00ba1dbc",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1dcc`](#insn-00ba1dcc)

~~~json
{
  "source": "00ba1dcc",
  "target": "00ba1de8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1dd4`](#insn-00ba1dd4)

~~~json
{
  "source": "00ba1dd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1dd8`](#insn-00ba1dd8)

~~~json
{
  "source": "00ba1dd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ddc`](#insn-00ba1ddc)

~~~json
{
  "source": "00ba1ddc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1df4`](#insn-00ba1df4)

~~~json
{
  "source": "00ba1df4",
  "target": "00ba1e64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e00`](#insn-00ba1e00)

~~~json
{
  "source": "00ba1e00",
  "target": "00ba1e1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e0c`](#insn-00ba1e0c)

~~~json
{
  "source": "00ba1e0c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e14`](#insn-00ba1e14)

~~~json
{
  "source": "00ba1e14",
  "target": "00ba1e24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e18`](#insn-00ba1e18)

~~~json
{
  "source": "00ba1e18",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e20`](#insn-00ba1e20)

~~~json
{
  "source": "00ba1e20",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e30`](#insn-00ba1e30)

~~~json
{
  "source": "00ba1e30",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e44`](#insn-00ba1e44)

~~~json
{
  "source": "00ba1e44",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e4c`](#insn-00ba1e4c)

~~~json
{
  "source": "00ba1e4c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e58`](#insn-00ba1e58)

~~~json
{
  "source": "00ba1e58",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e60`](#insn-00ba1e60)

~~~json
{
  "source": "00ba1e60",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e6c`](#insn-00ba1e6c)

~~~json
{
  "source": "00ba1e6c",
  "target": "00ba1f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e74`](#insn-00ba1e74)

~~~json
{
  "source": "00ba1e74",
  "target": "00ba1ebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e80`](#insn-00ba1e80)

~~~json
{
  "source": "00ba1e80",
  "target": "00ba1e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e8c`](#insn-00ba1e8c)

~~~json
{
  "source": "00ba1e8c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e94`](#insn-00ba1e94)

~~~json
{
  "source": "00ba1e94",
  "target": "00ba1ea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1e98`](#insn-00ba1e98)

~~~json
{
  "source": "00ba1e98",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ea0`](#insn-00ba1ea0)

~~~json
{
  "source": "00ba1ea0",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1eac`](#insn-00ba1eac)

~~~json
{
  "source": "00ba1eac",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1eb8`](#insn-00ba1eb8)

~~~json
{
  "source": "00ba1eb8",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ec0`](#insn-00ba1ec0)

~~~json
{
  "source": "00ba1ec0",
  "target": "00ba1f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ed0`](#insn-00ba1ed0)

~~~json
{
  "source": "00ba1ed0",
  "target": "00ba1f2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1edc`](#insn-00ba1edc)

~~~json
{
  "source": "00ba1edc",
  "target": "00ba1ef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ee8`](#insn-00ba1ee8)

~~~json
{
  "source": "00ba1ee8",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ef0`](#insn-00ba1ef0)

~~~json
{
  "source": "00ba1ef0",
  "target": "00ba1f00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ef4`](#insn-00ba1ef4)

~~~json
{
  "source": "00ba1ef4",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1efc`](#insn-00ba1efc)

~~~json
{
  "source": "00ba1efc",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f0c`](#insn-00ba1f0c)

~~~json
{
  "source": "00ba1f0c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f20`](#insn-00ba1f20)

~~~json
{
  "source": "00ba1f20",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f28`](#insn-00ba1f28)

~~~json
{
  "source": "00ba1f28",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f34`](#insn-00ba1f34)

~~~json
{
  "source": "00ba1f34",
  "target": "00ba1f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f3c`](#insn-00ba1f3c)

~~~json
{
  "source": "00ba1f3c",
  "target": "00ba1f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f60`](#insn-00ba1f60)

~~~json
{
  "source": "00ba1f60",
  "target": "00c5dcc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba1f64`](#insn-00ba1f64)

~~~json
{
  "source": "00ba1f64",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f78`](#insn-00ba1f78)

~~~json
{
  "source": "00ba1f78",
  "target": "00ba1f4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f90`](#insn-00ba1f90)

~~~json
{
  "source": "00ba1f90",
  "target": "00ba20c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1f98`](#insn-00ba1f98)

~~~json
{
  "source": "00ba1f98",
  "target": "00ba1ff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fac`](#insn-00ba1fac)

~~~json
{
  "source": "00ba1fac",
  "target": "00ba1fb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fb4`](#insn-00ba1fb4)

~~~json
{
  "source": "00ba1fb4",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fc4`](#insn-00ba1fc4)

~~~json
{
  "source": "00ba1fc4",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fd0`](#insn-00ba1fd0)

~~~json
{
  "source": "00ba1fd0",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fdc`](#insn-00ba1fdc)

~~~json
{
  "source": "00ba1fdc",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1fec`](#insn-00ba1fec)

~~~json
{
  "source": "00ba1fec",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba1ff4`](#insn-00ba1ff4)

~~~json
{
  "source": "00ba1ff4",
  "target": "00ba20c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2004`](#insn-00ba2004)

~~~json
{
  "source": "00ba2004",
  "target": "00ba2068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2014`](#insn-00ba2014)

~~~json
{
  "source": "00ba2014",
  "target": "00ba2020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba201c`](#insn-00ba201c)

~~~json
{
  "source": "00ba201c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba202c`](#insn-00ba202c)

~~~json
{
  "source": "00ba202c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2038`](#insn-00ba2038)

~~~json
{
  "source": "00ba2038",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2048`](#insn-00ba2048)

~~~json
{
  "source": "00ba2048",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba205c`](#insn-00ba205c)

~~~json
{
  "source": "00ba205c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2064`](#insn-00ba2064)

~~~json
{
  "source": "00ba2064",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2070`](#insn-00ba2070)

~~~json
{
  "source": "00ba2070",
  "target": "00ba20c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2078`](#insn-00ba2078)

~~~json
{
  "source": "00ba2078",
  "target": "00ba20c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba209c`](#insn-00ba209c)

~~~json
{
  "source": "00ba209c",
  "target": "00c5dce0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba20a0`](#insn-00ba20a0)

~~~json
{
  "source": "00ba20a0",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba20b4`](#insn-00ba20b4)

~~~json
{
  "source": "00ba20b4",
  "target": "00ba2088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba20cc`](#insn-00ba20cc)

~~~json
{
  "source": "00ba20cc",
  "target": "00ba2350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba20d4`](#insn-00ba20d4)

~~~json
{
  "source": "00ba20d4",
  "target": "00ba212c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba20e8`](#insn-00ba20e8)

~~~json
{
  "source": "00ba20e8",
  "target": "00ba20f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba20f0`](#insn-00ba20f0)

~~~json
{
  "source": "00ba20f0",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2100`](#insn-00ba2100)

~~~json
{
  "source": "00ba2100",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba210c`](#insn-00ba210c)

~~~json
{
  "source": "00ba210c",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2118`](#insn-00ba2118)

~~~json
{
  "source": "00ba2118",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2128`](#insn-00ba2128)

~~~json
{
  "source": "00ba2128",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2130`](#insn-00ba2130)

~~~json
{
  "source": "00ba2130",
  "target": "00ba225c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2140`](#insn-00ba2140)

~~~json
{
  "source": "00ba2140",
  "target": "00ba21a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2150`](#insn-00ba2150)

~~~json
{
  "source": "00ba2150",
  "target": "00ba215c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2158`](#insn-00ba2158)

~~~json
{
  "source": "00ba2158",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2168`](#insn-00ba2168)

~~~json
{
  "source": "00ba2168",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2174`](#insn-00ba2174)

~~~json
{
  "source": "00ba2174",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2184`](#insn-00ba2184)

~~~json
{
  "source": "00ba2184",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2198`](#insn-00ba2198)

~~~json
{
  "source": "00ba2198",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba21a0`](#insn-00ba21a0)

~~~json
{
  "source": "00ba21a0",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba21ac`](#insn-00ba21ac)

~~~json
{
  "source": "00ba21ac",
  "target": "00ba225c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba21b4`](#insn-00ba21b4)

~~~json
{
  "source": "00ba21b4",
  "target": "00ba225c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2200`](#insn-00ba2200)

~~~json
{
  "source": "00ba2200",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2208`](#insn-00ba2208)

~~~json
{
  "source": "00ba2208",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2210`](#insn-00ba2210)

~~~json
{
  "source": "00ba2210",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba221c`](#insn-00ba221c)

~~~json
{
  "source": "00ba221c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2230`](#insn-00ba2230)

~~~json
{
  "source": "00ba2230",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2238`](#insn-00ba2238)

~~~json
{
  "source": "00ba2238",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2244`](#insn-00ba2244)

~~~json
{
  "source": "00ba2244",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba224c`](#insn-00ba224c)

~~~json
{
  "source": "00ba224c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2258`](#insn-00ba2258)

~~~json
{
  "source": "00ba2258",
  "target": "00ba21d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2260`](#insn-00ba2260)

~~~json
{
  "source": "00ba2260",
  "target": "00ba2350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2268`](#insn-00ba2268)

~~~json
{
  "source": "00ba2268",
  "target": "00ba22c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba227c`](#insn-00ba227c)

~~~json
{
  "source": "00ba227c",
  "target": "00ba2288",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2284`](#insn-00ba2284)

~~~json
{
  "source": "00ba2284",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2294`](#insn-00ba2294)

~~~json
{
  "source": "00ba2294",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22a0`](#insn-00ba22a0)

~~~json
{
  "source": "00ba22a0",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22ac`](#insn-00ba22ac)

~~~json
{
  "source": "00ba22ac",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22bc`](#insn-00ba22bc)

~~~json
{
  "source": "00ba22bc",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22c4`](#insn-00ba22c4)

~~~json
{
  "source": "00ba22c4",
  "target": "00ba2350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22d4`](#insn-00ba22d4)

~~~json
{
  "source": "00ba22d4",
  "target": "00ba2350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22e4`](#insn-00ba22e4)

~~~json
{
  "source": "00ba22e4",
  "target": "00ba22f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22ec`](#insn-00ba22ec)

~~~json
{
  "source": "00ba22ec",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba22fc`](#insn-00ba22fc)

~~~json
{
  "source": "00ba22fc",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2308`](#insn-00ba2308)

~~~json
{
  "source": "00ba2308",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2318`](#insn-00ba2318)

~~~json
{
  "source": "00ba2318",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2330`](#insn-00ba2330)

~~~json
{
  "source": "00ba2330",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2338`](#insn-00ba2338)

~~~json
{
  "source": "00ba2338",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2344`](#insn-00ba2344)

~~~json
{
  "source": "00ba2344",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba234c`](#insn-00ba234c)

~~~json
{
  "source": "00ba234c",
  "target": "00ba1dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba2360`](#insn-00ba2360)

~~~json
{
  "source": "00ba2360",
  "target": "00ba1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
