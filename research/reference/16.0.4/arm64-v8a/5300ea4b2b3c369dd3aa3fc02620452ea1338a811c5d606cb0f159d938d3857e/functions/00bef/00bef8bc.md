# 00bef8bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bef638`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00bef638.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/no_difference_in_scope-0013.md#compare-a67ceed0b56d7058d4f8869390b6cde0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bef8bc",
  "name": "FUN_00bef8bc",
  "size": 728,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "03965fda51fb3278c5b2563f91b0443a1a882fd3f234a39e5adc21bf40bc9382",
  "source_text_sha256": "03965fda51fb3278c5b2563f91b0443a1a882fd3f234a39e5adc21bf40bc9382",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bef8bc",
        "00befb93"
      ]
    ],
    "bytes_sha256": "b8fb6f509acf4875b8e7f6d0f0835d6b66fc72fcaf81dd4299c6e512230e7ebd",
    "instruction_count": 182,
    "instruction_bytes": 728,
    "body_bytes": 728,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be8b3c](../00be8/00be8b3c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5759 bytes

~~~c

float * FUN_00bef8bc(float *param_1,float *param_2,float *param_3)

{
  bool bVar1;
  ulong uVar2;
  long lVar3;
  float *pfVar4;
  float *pfVar5;
  long lVar6;
  ulong uVar7;
  ulong uVar8;
  ulong uVar9;
  ulong uVar10;
  float *pfVar11;
  float *pfVar12;
  float fVar13;
  float fVar14;
  
  if (param_1 != param_2) {
    lVar3 = (long)param_2 - (long)param_1 >> 2;
    if (1 < lVar3) {
      uVar7 = lVar3 - 2U >> 1;
      uVar10 = uVar7;
      do {
        if ((long)uVar10 <= (long)uVar7) {
          uVar9 = (uVar10 & 0x3fffffffffffffff) << 1 | 1;
          uVar8 = (uVar10 & 0x3fffffffffffffff) * 2 + 2;
          pfVar5 = param_1 + uVar9;
          if (((long)uVar8 < lVar3) && (*pfVar5 < pfVar5[1])) {
            uVar9 = uVar8;
            pfVar5 = pfVar5 + 1;
          }
          fVar14 = *pfVar5;
          fVar13 = param_1[uVar10];
          pfVar4 = param_1 + uVar10;
          if (fVar13 <= fVar14) {
            do {
              pfVar12 = pfVar5;
                    /* catch() { ... } // from try @ 00bef784 with catch @ 00bef95c */
              *pfVar4 = fVar14;
              if ((long)uVar7 < (long)uVar9) break;
                    /* catch() { ... } // from try @ 00bef774 with catch @ 00bef96c */
              uVar2 = uVar9 << 1 | 1;
              uVar8 = uVar9 * 2 + 2;
              pfVar5 = param_1 + uVar2;
                    /* catch() { ... } // from try @ 00bef7ac with catch @ 00bef97c */
              uVar9 = uVar2;
              if (((long)uVar8 < lVar3) && (*pfVar5 < pfVar5[1])) {
                uVar9 = uVar8;
                pfVar5 = pfVar5 + 1;
              }
              fVar14 = *pfVar5;
              pfVar4 = pfVar12;
            } while (fVar13 <= fVar14);
            *pfVar12 = fVar13;
          }
        }
        bVar1 = 0 < (long)uVar10;
        uVar10 = uVar10 - 1;
      } while (bVar1);
    }
    pfVar5 = param_2;
    if (param_2 != param_3) {
      pfVar4 = param_2;
      do {
        fVar13 = *pfVar4;
        if (fVar13 < *param_1) {
          *pfVar4 = *param_1;
          *param_1 = fVar13;
          if (1 < lVar3) {
                    /* catch() { ... } // from try @ 00bef408 with catch @ 00befa00 */
                    /* catch() { ... } // from try @ 00bef3fc with catch @ 00befa08 */
            if (((long)param_2 - (long)param_1 == 8) || (param_1[2] <= param_1[1])) {
              uVar10 = 1;
              pfVar5 = param_1 + 1;
            }
            else {
                    /* catch() { ... } // from try @ 00bef3c8 with catch @ 00befa10 */
              uVar10 = 2;
              pfVar5 = param_1 + 2;
                    /* catch() { ... } // from try @ 00bef354 with catch @ 00befa18 */
            }
            fVar14 = *pfVar5;
            pfVar12 = param_1;
            if (fVar13 <= fVar14) {
              do {
                pfVar11 = pfVar5;
                *pfVar12 = fVar14;
                if ((long)(lVar3 - 2U >> 1) < (long)uVar10) break;
                    /* catch() { ... } // from try @ 00bef25c with catch @ 00befa58 */
                uVar8 = uVar10 << 1 | 1;
                    /* catch() { ... } // from try @ 00bef250 with catch @ 00befa60 */
                uVar7 = uVar10 * 2 + 2;
                pfVar5 = param_1 + uVar8;
                    /* catch() { ... } // from try @ 00bef4f0 with catch @ 00befa68 */
                uVar10 = uVar8;
                if (((long)uVar7 < lVar3) && (*pfVar5 < pfVar5[1])) {
                  uVar10 = uVar7;
                  pfVar5 = pfVar5 + 1;
                }
                fVar14 = *pfVar5;
                pfVar12 = pfVar11;
              } while (fVar13 <= fVar14);
              *pfVar11 = fVar13;
            }
          }
        }
        pfVar4 = pfVar4 + 1;
        pfVar5 = param_3;
      } while (pfVar4 != param_3);
    }
    param_3 = pfVar5;
    if (1 < lVar3) {
      do {
        fVar13 = *param_1;
                    /* catch() { ... } // from try @ 00bef280 with catch @ 00befac8 */
        pfVar5 = param_1;
        uVar10 = 0;
        do {
          uVar8 = uVar10 << 1 | 1;
          uVar7 = uVar10 * 2 + 2;
          pfVar4 = pfVar5 + uVar10 + 1;
          if (((long)uVar7 < lVar3) && (pfVar5[uVar10 + 1] < pfVar5[uVar10 + 2])) {
            pfVar4 = pfVar5 + uVar10 + 2;
            uVar8 = uVar7;
          }
          *pfVar5 = *pfVar4;
          pfVar5 = pfVar4;
          uVar10 = uVar8;
        } while ((long)uVar8 <= (long)(lVar3 - 2U >> 1));
        param_2 = param_2 + -1;
        if (pfVar4 == param_2) {
LAB_00befaac:
          *pfVar4 = fVar13;
        }
        else {
          lVar6 = (long)pfVar4 + (4 - (long)param_1) >> 2;
          *pfVar4 = *param_2;
          *param_2 = fVar13;
          if (1 < lVar6) {
            uVar10 = lVar6 - 2U >> 1;
            fVar13 = *pfVar4;
            fVar14 = param_1[uVar10];
            pfVar12 = param_1 + uVar10;
            if (fVar14 < fVar13) {
              do {
                pfVar4 = pfVar12;
                *pfVar5 = fVar14;
                if (uVar10 == 0) break;
                    /* try { // try from 00befb7c to 00cefc4b has its CatchHandler @ 00befb7c
                       catch() { ... } // from try @ 00befb7c with catch @ 00befb7c
                       catch() { ... } // from try @ 00befc58 with catch @ 00befb7c */
                uVar10 = uVar10 - 1 >> 1;
                fVar14 = param_1[uVar10];
                pfVar5 = pfVar4;
                pfVar12 = param_1 + uVar10;
              } while (fVar14 < fVar13);
              goto LAB_00befaac;
            }
          }
        }
        bVar1 = 2 < lVar3;
        lVar3 = lVar3 + -1;
      } while (bVar1);
    }
  }
                    /* catch() { ... } // from try @ 00bef428 with catch @ 00befaa8 */
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bef8bc"></a> `00bef8bc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bef8c0"></a> `00bef8c0` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bef8c4"></a> `00bef8c4` | `00 0f 00 54` | b.eq 0x00befaa4 | `CONDITIONAL_JUMP`
<a id="insn-00bef8c8"></a> `00bef8c8` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00bef8cc"></a> `00bef8cc` | `28 fd 42 93` | asr x8,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bef8d0"></a> `00bef8d0` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef8d4"></a> `00bef8d4` | `ab 06 00 54` | b.lt 0x00bef9a8 | `CONDITIONAL_JUMP`
<a id="insn-00bef8d8"></a> `00bef8d8` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bef8dc"></a> `00bef8dc` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00bef8e0"></a> `00bef8e0` | `05 00 00 14` | b 0x00bef8f4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef8e4"></a> `00bef8e4` | `e0 01 00 bd` | str s0,[x15] | `FALL_THROUGH`
<a id="insn-00bef8e8"></a> `00bef8e8` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00bef8ec"></a> `00bef8ec` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bef8f0"></a> `00bef8f0` | `cd 05 00 54` | b.le 0x00bef9a8 | `CONDITIONAL_JUMP`
<a id="insn-00bef8f4"></a> `00bef8f4` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bef8f8"></a> `00bef8f8` | `8b ff ff 54` | b.lt 0x00bef8e8 | `CONDITIONAL_JUMP`
<a id="insn-00bef8fc"></a> `00bef8fc` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef900"></a> `00bef900` | `8e f5 7f d3` | ubfiz x14,x12,#0x1,#0x3e | `FALL_THROUGH`
<a id="insn-00bef904"></a> `00bef904` | `8d f5 7f b3` | bfm x13,x12,#0x3f,#0x3d | `FALL_THROUGH`
<a id="insn-00bef908"></a> `00bef908` | `cf 09 00 91` | add x15,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00bef90c"></a> `00bef90c` | `0e 08 0d 8b` | add x14,x0,x13, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bef910"></a> `00bef910` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00bef914"></a> `00bef914` | `0a 01 00 54` | b.ge 0x00bef934 | `CONDITIONAL_JUMP`
<a id="insn-00bef918"></a> `00bef918` | `f0 03 0e aa` | mov x16,x14 | `FALL_THROUGH`
<a id="insn-00bef91c"></a> `00bef91c` | `c1 01 40 bd` | ldr s1,[x14] | `FALL_THROUGH`
<a id="insn-00bef920"></a> `00bef920` | `00 4e 40 bc` | ldr s0,[x16, #0x4]! | `FALL_THROUGH`
<a id="insn-00bef924"></a> `00bef924` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00bef928"></a> `00bef928` | `65 00 00 54` | b.pl 0x00bef934 | `CONDITIONAL_JUMP`
<a id="insn-00bef92c"></a> `00bef92c` | `ee 03 10 aa` | mov x14,x16 | `FALL_THROUGH`
<a id="insn-00bef930"></a> `00bef930` | `ed 03 0f aa` | mov x13,x15 | `FALL_THROUGH`
<a id="insn-00bef934"></a> `00bef934` | `0f 08 0c 8b` | add x15,x0,x12, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bef938"></a> `00bef938` | `c1 01 40 bd` | ldr s1,[x14] | `FALL_THROUGH`
<a id="insn-00bef93c"></a> `00bef93c` | `e0 01 40 bd` | ldr s0,[x15] | `FALL_THROUGH`
<a id="insn-00bef940"></a> `00bef940` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00bef944"></a> `00bef944` | `a5 00 00 54` | b.pl 0x00bef958 | `CONDITIONAL_JUMP`
<a id="insn-00bef948"></a> `00bef948` | `e8 ff ff 17` | b 0x00bef8e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef94c"></a> `00bef94c` | `c1 01 40 bd` | ldr s1,[x14] | `FALL_THROUGH`
<a id="insn-00bef950"></a> `00bef950` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00bef954"></a> `00bef954` | `84 fc ff 54` | b.mi 0x00bef8e4 | `CONDITIONAL_JUMP`
<a id="insn-00bef958"></a> `00bef958` | `7f 01 0d eb` | cmp x11,x13 | `FALL_THROUGH`
<a id="insn-00bef95c"></a> `00bef95c` | `e1 01 00 bd` | str s1,[x15] | `FALL_THROUGH`
<a id="insn-00bef960"></a> `00bef960` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-00bef964"></a> `00bef964` | `0b fc ff 54` | b.lt 0x00bef8e4 | `CONDITIONAL_JUMP`
<a id="insn-00bef968"></a> `00bef968` | `31 00 80 52` | mov w17,#0x1 | `FALL_THROUGH`
<a id="insn-00bef96c"></a> `00bef96c` | `ae f9 7f d3` | lsl x14,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef970"></a> `00bef970` | `b1 f9 7f b3` | bfm x17,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bef974"></a> `00bef974` | `d0 09 00 91` | add x16,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00bef978"></a> `00bef978` | `0e 08 11 8b` | add x14,x0,x17, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bef97c"></a> `00bef97c` | `1f 02 08 eb` | cmp x16,x8 | `FALL_THROUGH`
<a id="insn-00bef980"></a> `00bef980` | `ed 03 11 aa` | mov x13,x17 | `FALL_THROUGH`
<a id="insn-00bef984"></a> `00bef984` | `4a fe ff 54` | b.ge 0x00bef94c | `CONDITIONAL_JUMP`
<a id="insn-00bef988"></a> `00bef988` | `f1 03 0e aa` | mov x17,x14 | `FALL_THROUGH`
<a id="insn-00bef98c"></a> `00bef98c` | `c2 01 40 bd` | ldr s2,[x14] | `FALL_THROUGH`
<a id="insn-00bef990"></a> `00bef990` | `21 4e 40 bc` | ldr s1,[x17, #0x4]! | `FALL_THROUGH`
<a id="insn-00bef994"></a> `00bef994` | `40 20 21 1e` | fcmp s2,s1 | `FALL_THROUGH`
<a id="insn-00bef998"></a> `00bef998` | `a5 fd ff 54` | b.pl 0x00bef94c | `CONDITIONAL_JUMP`
<a id="insn-00bef99c"></a> `00bef99c` | `ee 03 11 aa` | mov x14,x17 | `FALL_THROUGH`
<a id="insn-00bef9a0"></a> `00bef9a0` | `ed 03 10 aa` | mov x13,x16 | `FALL_THROUGH`
<a id="insn-00bef9a4"></a> `00bef9a4` | `ea ff ff 17` | b 0x00bef94c | `UNCONDITIONAL_JUMP`
<a id="insn-00bef9a8"></a> `00bef9a8` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bef9ac"></a> `00bef9ac` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bef9b0"></a> `00bef9b0` | `40 07 00 54` | b.eq 0x00befa98 | `CONDITIONAL_JUMP`
<a id="insn-00bef9b4"></a> `00bef9b4` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bef9b8"></a> `00bef9b8` | `0b 10 00 91` | add x11,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00bef9bc"></a> `00bef9bc` | `0c 20 00 91` | add x12,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bef9c0"></a> `00bef9c0` | `ed 03 01 aa` | mov x13,x1 | `FALL_THROUGH`
<a id="insn-00bef9c4"></a> `00bef9c4` | `05 00 00 14` | b 0x00bef9d8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef9c8"></a> `00bef9c8` | `00 02 00 bd` | str s0,[x16] | `FALL_THROUGH`
<a id="insn-00bef9cc"></a> `00bef9cc` | `ad 11 00 91` | add x13,x13,#0x4 | `FALL_THROUGH`
<a id="insn-00bef9d0"></a> `00bef9d0` | `bf 01 02 eb` | cmp x13,x2 | `FALL_THROUGH`
<a id="insn-00bef9d4"></a> `00bef9d4` | `00 06 00 54` | b.eq 0x00befa94 | `CONDITIONAL_JUMP`
<a id="insn-00bef9d8"></a> `00bef9d8` | `a0 01 40 bd` | ldr s0,[x13] | `FALL_THROUGH`
<a id="insn-00bef9dc"></a> `00bef9dc` | `01 00 40 bd` | ldr s1,[x0] | `FALL_THROUGH`
<a id="insn-00bef9e0"></a> `00bef9e0` | `00 20 21 1e` | fcmp s0,s1 | `FALL_THROUGH`
<a id="insn-00bef9e4"></a> `00bef9e4` | `45 ff ff 54` | b.pl 0x00bef9cc | `CONDITIONAL_JUMP`
<a id="insn-00bef9e8"></a> `00bef9e8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef9ec"></a> `00bef9ec` | `a1 01 00 bd` | str s1,[x13] | `FALL_THROUGH`
<a id="insn-00bef9f0"></a> `00bef9f0` | `00 00 00 bd` | str s0,[x0] | `FALL_THROUGH`
<a id="insn-00bef9f4"></a> `00bef9f4` | `cb fe ff 54` | b.lt 0x00bef9cc | `CONDITIONAL_JUMP`
<a id="insn-00bef9f8"></a> `00bef9f8` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bef9fc"></a> `00bef9fc` | `00 01 00 54` | b.eq 0x00befa1c | `CONDITIONAL_JUMP`
<a id="insn-00befa00"></a> `00befa00` | `61 01 40 bd` | ldr s1,[x11] | `FALL_THROUGH`
<a id="insn-00befa04"></a> `00befa04` | `82 01 40 bd` | ldr s2,[x12] | `FALL_THROUGH`
<a id="insn-00befa08"></a> `00befa08` | `20 20 22 1e` | fcmp s1,s2 | `FALL_THROUGH`
<a id="insn-00befa0c"></a> `00befa0c` | `85 00 00 54` | b.pl 0x00befa1c | `CONDITIONAL_JUMP`
<a id="insn-00befa10"></a> `00befa10` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00befa14"></a> `00befa14` | `4e 00 80 52` | mov w14,#0x2 | `FALL_THROUGH`
<a id="insn-00befa18"></a> `00befa18` | `03 00 00 14` | b 0x00befa24 | `UNCONDITIONAL_JUMP`
<a id="insn-00befa1c"></a> `00befa1c` | `ef 03 0b aa` | mov x15,x11 | `FALL_THROUGH`
<a id="insn-00befa20"></a> `00befa20` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00befa24"></a> `00befa24` | `e1 01 40 bd` | ldr s1,[x15] | `FALL_THROUGH`
<a id="insn-00befa28"></a> `00befa28` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00befa2c"></a> `00befa2c` | `04 fd ff 54` | b.mi 0x00bef9cc | `CONDITIONAL_JUMP`
<a id="insn-00befa30"></a> `00befa30` | `f0 03 00 aa` | mov x16,x0 | `FALL_THROUGH`
<a id="insn-00befa34"></a> `00befa34` | `04 00 00 14` | b 0x00befa44 | `UNCONDITIONAL_JUMP`
<a id="insn-00befa38"></a> `00befa38` | `e1 01 40 bd` | ldr s1,[x15] | `FALL_THROUGH`
<a id="insn-00befa3c"></a> `00befa3c` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00befa40"></a> `00befa40` | `44 fc ff 54` | b.mi 0x00bef9c8 | `CONDITIONAL_JUMP`
<a id="insn-00befa44"></a> `00befa44` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-00befa48"></a> `00befa48` | `01 02 00 bd` | str s1,[x16] | `FALL_THROUGH`
<a id="insn-00befa4c"></a> `00befa4c` | `f0 03 0f aa` | mov x16,x15 | `FALL_THROUGH`
<a id="insn-00befa50"></a> `00befa50` | `cb fb ff 54` | b.lt 0x00bef9c8 | `CONDITIONAL_JUMP`
<a id="insn-00befa54"></a> `00befa54` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00befa58"></a> `00befa58` | `cf f9 7f d3` | lsl x15,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00befa5c"></a> `00befa5c` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befa60"></a> `00befa60` | `f1 09 00 91` | add x17,x15,#0x2 | `FALL_THROUGH`
<a id="insn-00befa64"></a> `00befa64` | `0f 08 03 8b` | add x15,x0,x3, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00befa68"></a> `00befa68` | `3f 02 08 eb` | cmp x17,x8 | `FALL_THROUGH`
<a id="insn-00befa6c"></a> `00befa6c` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00befa70"></a> `00befa70` | `4a fe ff 54` | b.ge 0x00befa38 | `CONDITIONAL_JUMP`
<a id="insn-00befa74"></a> `00befa74` | `e3 03 0f aa` | mov x3,x15 | `FALL_THROUGH`
<a id="insn-00befa78"></a> `00befa78` | `e2 01 40 bd` | ldr s2,[x15] | `FALL_THROUGH`
<a id="insn-00befa7c"></a> `00befa7c` | `61 4c 40 bc` | ldr s1,[x3, #0x4]! | `FALL_THROUGH`
<a id="insn-00befa80"></a> `00befa80` | `40 20 21 1e` | fcmp s2,s1 | `FALL_THROUGH`
<a id="insn-00befa84"></a> `00befa84` | `a5 fd ff 54` | b.pl 0x00befa38 | `CONDITIONAL_JUMP`
<a id="insn-00befa88"></a> `00befa88` | `ef 03 03 aa` | mov x15,x3 | `FALL_THROUGH`
<a id="insn-00befa8c"></a> `00befa8c` | `ee 03 11 aa` | mov x14,x17 | `FALL_THROUGH`
<a id="insn-00befa90"></a> `00befa90` | `ea ff ff 17` | b 0x00befa38 | `UNCONDITIONAL_JUMP`
<a id="insn-00befa94"></a> `00befa94` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00befa98"></a> `00befa98` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befa9c"></a> `00befa9c` | `0a 01 00 54` | b.ge 0x00befabc | `CONDITIONAL_JUMP`
<a id="insn-00befaa0"></a> `00befaa0` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00befaa4"></a> `00befaa4` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00befaa8"></a> `00befaa8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00befaac"></a> `00befaac` | `20 01 00 bd` | str s0,[x9] | `FALL_THROUGH`
<a id="insn-00befab0"></a> `00befab0` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befab4"></a> `00befab4` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00befab8"></a> `00befab8` | `4d ff ff 54` | b.le 0x00befaa0 | `CONDITIONAL_JUMP`
<a id="insn-00befabc"></a> `00befabc` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befac0"></a> `00befac0` | `00 00 40 bd` | ldr s0,[x0] | `FALL_THROUGH`
<a id="insn-00befac4"></a> `00befac4` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-00befac8"></a> `00befac8` | `2a fd 41 d3` | lsr x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00befacc"></a> `00befacc` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00befad0"></a> `00befad0` | `0b 00 00 14` | b 0x00befafc | `UNCONDITIONAL_JUMP`
<a id="insn-00befad4"></a> `00befad4` | `c1 8d 40 bc` | ldr s1,[x14, #0x8]! | `FALL_THROUGH`
<a id="insn-00befad8"></a> `00befad8` | `c2 c1 5f bc` | ldur s2,[x14, #-0x4] | `FALL_THROUGH`
<a id="insn-00befadc"></a> `00befadc` | `40 20 21 1e` | fcmp s2,s1 | `FALL_THROUGH`
<a id="insn-00befae0"></a> `00befae0` | `29 51 8e 9a` | csel x9,x9,x14,pl | `FALL_THROUGH`
<a id="insn-00befae4"></a> `00befae4` | `ac 51 8f 9a` | csel x12,x13,x15,pl | `FALL_THROUGH`
<a id="insn-00befae8"></a> `00befae8` | `21 01 40 bd` | ldr s1,[x9] | `FALL_THROUGH`
<a id="insn-00befaec"></a> `00befaec` | `9f 01 0a eb` | cmp x12,x10 | `FALL_THROUGH`
<a id="insn-00befaf0"></a> `00befaf0` | `61 01 00 bd` | str s1,[x11] | `FALL_THROUGH`
<a id="insn-00befaf4"></a> `00befaf4` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00befaf8"></a> `00befaf8` | `6c 01 00 54` | b.gt 0x00befb24 | `CONDITIONAL_JUMP`
<a id="insn-00befafc"></a> `00befafc` | `89 f9 7f d3` | lsl x9,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00befb00"></a> `00befb00` | `6e 09 0c 8b` | add x14,x11,x12, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00befb04"></a> `00befb04` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00befb08"></a> `00befb08` | `8d f9 7f b3` | bfm x13,x12,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befb0c"></a> `00befb0c` | `2f 09 00 91` | add x15,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00befb10"></a> `00befb10` | `c9 11 00 91` | add x9,x14,#0x4 | `FALL_THROUGH`
<a id="insn-00befb14"></a> `00befb14` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00befb18"></a> `00befb18` | `eb fd ff 54` | b.lt 0x00befad4 | `CONDITIONAL_JUMP`
<a id="insn-00befb1c"></a> `00befb1c` | `ec 03 0d aa` | mov x12,x13 | `FALL_THROUGH`
<a id="insn-00befb20"></a> `00befb20` | `f2 ff ff 17` | b 0x00befae8 | `UNCONDITIONAL_JUMP`
<a id="insn-00befb24"></a> `00befb24` | `21 10 00 d1` | sub x1,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00befb28"></a> `00befb28` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00befb2c"></a> `00befb2c` | `00 fc ff 54` | b.eq 0x00befaac | `CONDITIONAL_JUMP`
<a id="insn-00befb30"></a> `00befb30` | `2a 01 00 cb` | sub x10,x9,x0 | `FALL_THROUGH`
<a id="insn-00befb34"></a> `00befb34` | `21 00 40 bd` | ldr s1,[x1] | `FALL_THROUGH`
<a id="insn-00befb38"></a> `00befb38` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00befb3c"></a> `00befb3c` | `4a fd 42 93` | asr x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00befb40"></a> `00befb40` | `21 01 00 bd` | str s1,[x9] | `FALL_THROUGH`
<a id="insn-00befb44"></a> `00befb44` | `20 00 00 bd` | str s0,[x1] | `FALL_THROUGH`
<a id="insn-00befb48"></a> `00befb48` | `4a 09 00 f1` | subs x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00befb4c"></a> `00befb4c` | `2b fb ff 54` | b.lt 0x00befab0 | `CONDITIONAL_JUMP`
<a id="insn-00befb50"></a> `00befb50` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befb54"></a> `00befb54` | `20 01 40 bd` | ldr s0,[x9] | `FALL_THROUGH`
<a id="insn-00befb58"></a> `00befb58` | `0b 08 0a 8b` | add x11,x0,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00befb5c"></a> `00befb5c` | `61 01 40 bd` | ldr s1,[x11] | `FALL_THROUGH`
<a id="insn-00befb60"></a> `00befb60` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00befb64"></a> `00befb64` | `65 fa ff 54` | b.pl 0x00befab0 | `CONDITIONAL_JUMP`
<a id="insn-00befb68"></a> `00befb68` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00befb6c"></a> `00befb6c` | `e9 03 0b aa` | mov x9,x11 | `FALL_THROUGH`
<a id="insn-00befb70"></a> `00befb70` | `81 01 00 bd` | str s1,[x12] | `FALL_THROUGH`
<a id="insn-00befb74"></a> `00befb74` | `ca f9 ff b4` | cbz x10,0x00befaac | `CONDITIONAL_JUMP`
<a id="insn-00befb78"></a> `00befb78` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befb7c"></a> `00befb7c` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befb80"></a> `00befb80` | `0b 08 0a 8b` | add x11,x0,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00befb84"></a> `00befb84` | `61 01 40 bd` | ldr s1,[x11] | `FALL_THROUGH`
<a id="insn-00befb88"></a> `00befb88` | `20 20 20 1e` | fcmp s1,s0 | `FALL_THROUGH`
<a id="insn-00befb8c"></a> `00befb8c` | `e4 fe ff 54` | b.mi 0x00befb68 | `CONDITIONAL_JUMP`
<a id="insn-00befb90"></a> `00befb90` | `c7 ff ff 17` | b 0x00befaac | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bef8bc`](#insn-00bef8bc) 範囲 `[['00bef8bc', '00bef8c7']]`
  - `CONDITIONAL_JUMP` [`00bef8c4`](#insn-00bef8c4) → [`00befaa4`](#insn-00befaa4)
  - `FALL_THROUGH` [`00bef8c4`](#insn-00bef8c4) → [`00bef8c8`](#insn-00bef8c8)
- ブロック [`00bef8c8`](#insn-00bef8c8) 範囲 `[['00bef8c8', '00bef8d7']]`
  - `CONDITIONAL_JUMP` [`00bef8d4`](#insn-00bef8d4) → [`00bef9a8`](#insn-00bef9a8)
  - `FALL_THROUGH` [`00bef8d4`](#insn-00bef8d4) → [`00bef8d8`](#insn-00bef8d8)
- ブロック [`00bef8d8`](#insn-00bef8d8) 範囲 `[['00bef8d8', '00bef8e3']]`
  - `UNCONDITIONAL_JUMP` [`00bef8e0`](#insn-00bef8e0) → [`00bef8f4`](#insn-00bef8f4)
- ブロック [`00bef8e4`](#insn-00bef8e4) 範囲 `[['00bef8e4', '00bef8e7']]`
  - `FALL_THROUGH` [`00bef8e4`](#insn-00bef8e4) → [`00bef8e8`](#insn-00bef8e8)
- ブロック [`00bef8e8`](#insn-00bef8e8) 範囲 `[['00bef8e8', '00bef8f3']]`
  - `CONDITIONAL_JUMP` [`00bef8f0`](#insn-00bef8f0) → [`00bef9a8`](#insn-00bef9a8)
  - `FALL_THROUGH` [`00bef8f0`](#insn-00bef8f0) → [`00bef8f4`](#insn-00bef8f4)
- ブロック [`00bef8f4`](#insn-00bef8f4) 範囲 `[['00bef8f4', '00bef8fb']]`
  - `CONDITIONAL_JUMP` [`00bef8f8`](#insn-00bef8f8) → [`00bef8e8`](#insn-00bef8e8)
  - `FALL_THROUGH` [`00bef8f8`](#insn-00bef8f8) → [`00bef8fc`](#insn-00bef8fc)
- ブロック [`00bef8fc`](#insn-00bef8fc) 範囲 `[['00bef8fc', '00bef917']]`
  - `CONDITIONAL_JUMP` [`00bef914`](#insn-00bef914) → [`00bef934`](#insn-00bef934)
  - `FALL_THROUGH` [`00bef914`](#insn-00bef914) → [`00bef918`](#insn-00bef918)
- ブロック [`00bef918`](#insn-00bef918) 範囲 `[['00bef918', '00bef92b']]`
  - `CONDITIONAL_JUMP` [`00bef928`](#insn-00bef928) → [`00bef934`](#insn-00bef934)
  - `FALL_THROUGH` [`00bef928`](#insn-00bef928) → [`00bef92c`](#insn-00bef92c)
- ブロック [`00bef92c`](#insn-00bef92c) 範囲 `[['00bef92c', '00bef933']]`
  - `FALL_THROUGH` [`00bef930`](#insn-00bef930) → [`00bef934`](#insn-00bef934)
- ブロック [`00bef934`](#insn-00bef934) 範囲 `[['00bef934', '00bef947']]`
  - `CONDITIONAL_JUMP` [`00bef944`](#insn-00bef944) → [`00bef958`](#insn-00bef958)
  - `FALL_THROUGH` [`00bef944`](#insn-00bef944) → [`00bef948`](#insn-00bef948)
- ブロック [`00bef948`](#insn-00bef948) 範囲 `[['00bef948', '00bef94b']]`
  - `UNCONDITIONAL_JUMP` [`00bef948`](#insn-00bef948) → [`00bef8e8`](#insn-00bef8e8)
- ブロック [`00bef94c`](#insn-00bef94c) 範囲 `[['00bef94c', '00bef957']]`
  - `CONDITIONAL_JUMP` [`00bef954`](#insn-00bef954) → [`00bef8e4`](#insn-00bef8e4)
  - `FALL_THROUGH` [`00bef954`](#insn-00bef954) → [`00bef958`](#insn-00bef958)
- ブロック [`00bef958`](#insn-00bef958) 範囲 `[['00bef958', '00bef95b']]`
  - `FALL_THROUGH` [`00bef958`](#insn-00bef958) → [`00bef95c`](#insn-00bef95c)
- ブロック [`00bef95c`](#insn-00bef95c) 範囲 `[['00bef95c', '00bef967']]`
  - `CONDITIONAL_JUMP` [`00bef964`](#insn-00bef964) → [`00bef8e4`](#insn-00bef8e4)
  - `FALL_THROUGH` [`00bef964`](#insn-00bef964) → [`00bef968`](#insn-00bef968)
- ブロック [`00bef968`](#insn-00bef968) 範囲 `[['00bef968', '00bef96b']]`
  - `FALL_THROUGH` [`00bef968`](#insn-00bef968) → [`00bef96c`](#insn-00bef96c)
- ブロック [`00bef96c`](#insn-00bef96c) 範囲 `[['00bef96c', '00bef97b']]`
  - `FALL_THROUGH` [`00bef978`](#insn-00bef978) → [`00bef97c`](#insn-00bef97c)
- ブロック [`00bef97c`](#insn-00bef97c) 範囲 `[['00bef97c', '00bef987']]`
  - `CONDITIONAL_JUMP` [`00bef984`](#insn-00bef984) → [`00bef94c`](#insn-00bef94c)
  - `FALL_THROUGH` [`00bef984`](#insn-00bef984) → [`00bef988`](#insn-00bef988)
- ブロック [`00bef988`](#insn-00bef988) 範囲 `[['00bef988', '00bef99b']]`
  - `CONDITIONAL_JUMP` [`00bef998`](#insn-00bef998) → [`00bef94c`](#insn-00bef94c)
  - `FALL_THROUGH` [`00bef998`](#insn-00bef998) → [`00bef99c`](#insn-00bef99c)
- ブロック [`00bef99c`](#insn-00bef99c) 範囲 `[['00bef99c', '00bef9a7']]`
  - `UNCONDITIONAL_JUMP` [`00bef9a4`](#insn-00bef9a4) → [`00bef94c`](#insn-00bef94c)
- ブロック [`00bef9a8`](#insn-00bef9a8) 範囲 `[['00bef9a8', '00bef9b3']]`
  - `CONDITIONAL_JUMP` [`00bef9b0`](#insn-00bef9b0) → [`00befa98`](#insn-00befa98)
  - `FALL_THROUGH` [`00bef9b0`](#insn-00bef9b0) → [`00bef9b4`](#insn-00bef9b4)
- ブロック [`00bef9b4`](#insn-00bef9b4) 範囲 `[['00bef9b4', '00bef9c7']]`
  - `UNCONDITIONAL_JUMP` [`00bef9c4`](#insn-00bef9c4) → [`00bef9d8`](#insn-00bef9d8)
- ブロック [`00bef9c8`](#insn-00bef9c8) 範囲 `[['00bef9c8', '00bef9cb']]`
  - `FALL_THROUGH` [`00bef9c8`](#insn-00bef9c8) → [`00bef9cc`](#insn-00bef9cc)
- ブロック [`00bef9cc`](#insn-00bef9cc) 範囲 `[['00bef9cc', '00bef9d7']]`
  - `CONDITIONAL_JUMP` [`00bef9d4`](#insn-00bef9d4) → [`00befa94`](#insn-00befa94)
  - `FALL_THROUGH` [`00bef9d4`](#insn-00bef9d4) → [`00bef9d8`](#insn-00bef9d8)
- ブロック [`00bef9d8`](#insn-00bef9d8) 範囲 `[['00bef9d8', '00bef9e7']]`
  - `CONDITIONAL_JUMP` [`00bef9e4`](#insn-00bef9e4) → [`00bef9cc`](#insn-00bef9cc)
  - `FALL_THROUGH` [`00bef9e4`](#insn-00bef9e4) → [`00bef9e8`](#insn-00bef9e8)
- ブロック [`00bef9e8`](#insn-00bef9e8) 範囲 `[['00bef9e8', '00bef9f7']]`
  - `CONDITIONAL_JUMP` [`00bef9f4`](#insn-00bef9f4) → [`00bef9cc`](#insn-00bef9cc)
  - `FALL_THROUGH` [`00bef9f4`](#insn-00bef9f4) → [`00bef9f8`](#insn-00bef9f8)
- ブロック [`00bef9f8`](#insn-00bef9f8) 範囲 `[['00bef9f8', '00bef9ff']]`
  - `CONDITIONAL_JUMP` [`00bef9fc`](#insn-00bef9fc) → [`00befa1c`](#insn-00befa1c)
  - `FALL_THROUGH` [`00bef9fc`](#insn-00bef9fc) → [`00befa00`](#insn-00befa00)
- ブロック [`00befa00`](#insn-00befa00) 範囲 `[['00befa00', '00befa07']]`
  - `FALL_THROUGH` [`00befa04`](#insn-00befa04) → [`00befa08`](#insn-00befa08)
- ブロック [`00befa08`](#insn-00befa08) 範囲 `[['00befa08', '00befa0f']]`
  - `CONDITIONAL_JUMP` [`00befa0c`](#insn-00befa0c) → [`00befa1c`](#insn-00befa1c)
  - `FALL_THROUGH` [`00befa0c`](#insn-00befa0c) → [`00befa10`](#insn-00befa10)
- ブロック [`00befa10`](#insn-00befa10) 範囲 `[['00befa10', '00befa17']]`
  - `FALL_THROUGH` [`00befa14`](#insn-00befa14) → [`00befa18`](#insn-00befa18)
- ブロック [`00befa18`](#insn-00befa18) 範囲 `[['00befa18', '00befa1b']]`
  - `UNCONDITIONAL_JUMP` [`00befa18`](#insn-00befa18) → [`00befa24`](#insn-00befa24)
- ブロック [`00befa1c`](#insn-00befa1c) 範囲 `[['00befa1c', '00befa23']]`
  - `FALL_THROUGH` [`00befa20`](#insn-00befa20) → [`00befa24`](#insn-00befa24)
- ブロック [`00befa24`](#insn-00befa24) 範囲 `[['00befa24', '00befa2f']]`
  - `CONDITIONAL_JUMP` [`00befa2c`](#insn-00befa2c) → [`00bef9cc`](#insn-00bef9cc)
  - `FALL_THROUGH` [`00befa2c`](#insn-00befa2c) → [`00befa30`](#insn-00befa30)
- ブロック [`00befa30`](#insn-00befa30) 範囲 `[['00befa30', '00befa37']]`
  - `UNCONDITIONAL_JUMP` [`00befa34`](#insn-00befa34) → [`00befa44`](#insn-00befa44)
- ブロック [`00befa38`](#insn-00befa38) 範囲 `[['00befa38', '00befa43']]`
  - `CONDITIONAL_JUMP` [`00befa40`](#insn-00befa40) → [`00bef9c8`](#insn-00bef9c8)
  - `FALL_THROUGH` [`00befa40`](#insn-00befa40) → [`00befa44`](#insn-00befa44)
- ブロック [`00befa44`](#insn-00befa44) 範囲 `[['00befa44', '00befa53']]`
  - `CONDITIONAL_JUMP` [`00befa50`](#insn-00befa50) → [`00bef9c8`](#insn-00bef9c8)
  - `FALL_THROUGH` [`00befa50`](#insn-00befa50) → [`00befa54`](#insn-00befa54)
- ブロック [`00befa54`](#insn-00befa54) 範囲 `[['00befa54', '00befa57']]`
  - `FALL_THROUGH` [`00befa54`](#insn-00befa54) → [`00befa58`](#insn-00befa58)
- ブロック [`00befa58`](#insn-00befa58) 範囲 `[['00befa58', '00befa5f']]`
  - `FALL_THROUGH` [`00befa5c`](#insn-00befa5c) → [`00befa60`](#insn-00befa60)
- ブロック [`00befa60`](#insn-00befa60) 範囲 `[['00befa60', '00befa67']]`
  - `FALL_THROUGH` [`00befa64`](#insn-00befa64) → [`00befa68`](#insn-00befa68)
- ブロック [`00befa68`](#insn-00befa68) 範囲 `[['00befa68', '00befa73']]`
  - `CONDITIONAL_JUMP` [`00befa70`](#insn-00befa70) → [`00befa38`](#insn-00befa38)
  - `FALL_THROUGH` [`00befa70`](#insn-00befa70) → [`00befa74`](#insn-00befa74)
- ブロック [`00befa74`](#insn-00befa74) 範囲 `[['00befa74', '00befa87']]`
  - `CONDITIONAL_JUMP` [`00befa84`](#insn-00befa84) → [`00befa38`](#insn-00befa38)
  - `FALL_THROUGH` [`00befa84`](#insn-00befa84) → [`00befa88`](#insn-00befa88)
- ブロック [`00befa88`](#insn-00befa88) 範囲 `[['00befa88', '00befa93']]`
  - `UNCONDITIONAL_JUMP` [`00befa90`](#insn-00befa90) → [`00befa38`](#insn-00befa38)
- ブロック [`00befa94`](#insn-00befa94) 範囲 `[['00befa94', '00befa97']]`
  - `FALL_THROUGH` [`00befa94`](#insn-00befa94) → [`00befa98`](#insn-00befa98)
- ブロック [`00befa98`](#insn-00befa98) 範囲 `[['00befa98', '00befa9f']]`
  - `CONDITIONAL_JUMP` [`00befa9c`](#insn-00befa9c) → [`00befabc`](#insn-00befabc)
  - `FALL_THROUGH` [`00befa9c`](#insn-00befa9c) → [`00befaa0`](#insn-00befaa0)
- ブロック [`00befaa0`](#insn-00befaa0) 範囲 `[['00befaa0', '00befaa3']]`
  - `FALL_THROUGH` [`00befaa0`](#insn-00befaa0) → [`00befaa4`](#insn-00befaa4)
- ブロック [`00befaa4`](#insn-00befaa4) 範囲 `[['00befaa4', '00befaa7']]`
  - `FALL_THROUGH` [`00befaa4`](#insn-00befaa4) → [`00befaa8`](#insn-00befaa8)
- ブロック [`00befaa8`](#insn-00befaa8) 範囲 `[['00befaa8', '00befaab']]`
- ブロック [`00befaac`](#insn-00befaac) 範囲 `[['00befaac', '00befaaf']]`
  - `FALL_THROUGH` [`00befaac`](#insn-00befaac) → [`00befab0`](#insn-00befab0)
- ブロック [`00befab0`](#insn-00befab0) 範囲 `[['00befab0', '00befabb']]`
  - `CONDITIONAL_JUMP` [`00befab8`](#insn-00befab8) → [`00befaa0`](#insn-00befaa0)
  - `FALL_THROUGH` [`00befab8`](#insn-00befab8) → [`00befabc`](#insn-00befabc)
- ブロック [`00befabc`](#insn-00befabc) 範囲 `[['00befabc', '00befac7']]`
  - `FALL_THROUGH` [`00befac4`](#insn-00befac4) → [`00befac8`](#insn-00befac8)
- ブロック [`00befac8`](#insn-00befac8) 範囲 `[['00befac8', '00befad3']]`
  - `UNCONDITIONAL_JUMP` [`00befad0`](#insn-00befad0) → [`00befafc`](#insn-00befafc)
- ブロック [`00befad4`](#insn-00befad4) 範囲 `[['00befad4', '00befae7']]`
  - `FALL_THROUGH` [`00befae4`](#insn-00befae4) → [`00befae8`](#insn-00befae8)
- ブロック [`00befae8`](#insn-00befae8) 範囲 `[['00befae8', '00befafb']]`
  - `CONDITIONAL_JUMP` [`00befaf8`](#insn-00befaf8) → [`00befb24`](#insn-00befb24)
  - `FALL_THROUGH` [`00befaf8`](#insn-00befaf8) → [`00befafc`](#insn-00befafc)
- ブロック [`00befafc`](#insn-00befafc) 範囲 `[['00befafc', '00befb1b']]`
  - `CONDITIONAL_JUMP` [`00befb18`](#insn-00befb18) → [`00befad4`](#insn-00befad4)
  - `FALL_THROUGH` [`00befb18`](#insn-00befb18) → [`00befb1c`](#insn-00befb1c)
- ブロック [`00befb1c`](#insn-00befb1c) 範囲 `[['00befb1c', '00befb23']]`
  - `UNCONDITIONAL_JUMP` [`00befb20`](#insn-00befb20) → [`00befae8`](#insn-00befae8)
- ブロック [`00befb24`](#insn-00befb24) 範囲 `[['00befb24', '00befb2f']]`
  - `CONDITIONAL_JUMP` [`00befb2c`](#insn-00befb2c) → [`00befaac`](#insn-00befaac)
  - `FALL_THROUGH` [`00befb2c`](#insn-00befb2c) → [`00befb30`](#insn-00befb30)
- ブロック [`00befb30`](#insn-00befb30) 範囲 `[['00befb30', '00befb4f']]`
  - `CONDITIONAL_JUMP` [`00befb4c`](#insn-00befb4c) → [`00befab0`](#insn-00befab0)
  - `FALL_THROUGH` [`00befb4c`](#insn-00befb4c) → [`00befb50`](#insn-00befb50)
- ブロック [`00befb50`](#insn-00befb50) 範囲 `[['00befb50', '00befb67']]`
  - `CONDITIONAL_JUMP` [`00befb64`](#insn-00befb64) → [`00befab0`](#insn-00befab0)
  - `FALL_THROUGH` [`00befb64`](#insn-00befb64) → [`00befb68`](#insn-00befb68)
- ブロック [`00befb68`](#insn-00befb68) 範囲 `[['00befb68', '00befb77']]`
  - `CONDITIONAL_JUMP` [`00befb74`](#insn-00befb74) → [`00befaac`](#insn-00befaac)
  - `FALL_THROUGH` [`00befb74`](#insn-00befb74) → [`00befb78`](#insn-00befb78)
- ブロック [`00befb78`](#insn-00befb78) 範囲 `[['00befb78', '00befb7b']]`
  - `FALL_THROUGH` [`00befb78`](#insn-00befb78) → [`00befb7c`](#insn-00befb7c)
- ブロック [`00befb7c`](#insn-00befb7c) 範囲 `[['00befb7c', '00befb8f']]`
  - `CONDITIONAL_JUMP` [`00befb8c`](#insn-00befb8c) → [`00befb68`](#insn-00befb68)
  - `FALL_THROUGH` [`00befb8c`](#insn-00befb8c) → [`00befb90`](#insn-00befb90)
- ブロック [`00befb90`](#insn-00befb90) 範囲 `[['00befb90', '00befb93']]`
  - `UNCONDITIONAL_JUMP` [`00befb90`](#insn-00befb90) → [`00befaac`](#insn-00befaac)

## 命令位置別の参照

- [`00bef8c4`](#insn-00bef8c4) → [`00befaa4`](#insn-00befaa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef8d4`](#insn-00bef8d4) → [`00bef9a8`](#insn-00bef9a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef8e0`](#insn-00bef8e0) → [`00bef8f4`](#insn-00bef8f4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef8f0`](#insn-00bef8f0) → [`00bef9a8`](#insn-00bef9a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef8f8`](#insn-00bef8f8) → [`00bef8e8`](#insn-00bef8e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef914`](#insn-00bef914) → [`00bef934`](#insn-00bef934) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef928`](#insn-00bef928) → [`00bef934`](#insn-00bef934) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef944`](#insn-00bef944) → [`00bef958`](#insn-00bef958) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef948`](#insn-00bef948) → [`00bef8e8`](#insn-00bef8e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef954`](#insn-00bef954) → [`00bef8e4`](#insn-00bef8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef964`](#insn-00bef964) → [`00bef8e4`](#insn-00bef8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef984`](#insn-00bef984) → [`00bef94c`](#insn-00bef94c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef998`](#insn-00bef998) → [`00bef94c`](#insn-00bef94c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9a4`](#insn-00bef9a4) → [`00bef94c`](#insn-00bef94c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9b0`](#insn-00bef9b0) → [`00befa98`](#insn-00befa98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9c4`](#insn-00bef9c4) → [`00bef9d8`](#insn-00bef9d8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9d4`](#insn-00bef9d4) → [`00befa94`](#insn-00befa94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9e4`](#insn-00bef9e4) → [`00bef9cc`](#insn-00bef9cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9f4`](#insn-00bef9f4) → [`00bef9cc`](#insn-00bef9cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef9fc`](#insn-00bef9fc) → [`00befa1c`](#insn-00befa1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa0c`](#insn-00befa0c) → [`00befa1c`](#insn-00befa1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa18`](#insn-00befa18) → [`00befa24`](#insn-00befa24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa2c`](#insn-00befa2c) → [`00bef9cc`](#insn-00bef9cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa34`](#insn-00befa34) → [`00befa44`](#insn-00befa44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa40`](#insn-00befa40) → [`00bef9c8`](#insn-00bef9c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa50`](#insn-00befa50) → [`00bef9c8`](#insn-00bef9c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa70`](#insn-00befa70) → [`00befa38`](#insn-00befa38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa84`](#insn-00befa84) → [`00befa38`](#insn-00befa38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa90`](#insn-00befa90) → [`00befa38`](#insn-00befa38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befa9c`](#insn-00befa9c) → [`00befabc`](#insn-00befabc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befab8`](#insn-00befab8) → [`00befaa0`](#insn-00befaa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befad0`](#insn-00befad0) → [`00befafc`](#insn-00befafc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befaf8`](#insn-00befaf8) → [`00befb24`](#insn-00befb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb18`](#insn-00befb18) → [`00befad4`](#insn-00befad4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb20`](#insn-00befb20) → [`00befae8`](#insn-00befae8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb2c`](#insn-00befb2c) → [`00befaac`](#insn-00befaac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb4c`](#insn-00befb4c) → [`00befab0`](#insn-00befab0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb64`](#insn-00befb64) → [`00befab0`](#insn-00befab0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb74`](#insn-00befb74) → [`00befaac`](#insn-00befaac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb8c`](#insn-00befb8c) → [`00befb68`](#insn-00befb68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befb90`](#insn-00befb90) → [`00befaac`](#insn-00befaac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bef8c4`](#insn-00bef8c4)

~~~json
{
  "source": "00bef8c4",
  "target": "00befaa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef8d4`](#insn-00bef8d4)

~~~json
{
  "source": "00bef8d4",
  "target": "00bef9a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef8e0`](#insn-00bef8e0)

~~~json
{
  "source": "00bef8e0",
  "target": "00bef8f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef8f0`](#insn-00bef8f0)

~~~json
{
  "source": "00bef8f0",
  "target": "00bef9a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef8f8`](#insn-00bef8f8)

~~~json
{
  "source": "00bef8f8",
  "target": "00bef8e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef914`](#insn-00bef914)

~~~json
{
  "source": "00bef914",
  "target": "00bef934",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef928`](#insn-00bef928)

~~~json
{
  "source": "00bef928",
  "target": "00bef934",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef944`](#insn-00bef944)

~~~json
{
  "source": "00bef944",
  "target": "00bef958",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef948`](#insn-00bef948)

~~~json
{
  "source": "00bef948",
  "target": "00bef8e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef954`](#insn-00bef954)

~~~json
{
  "source": "00bef954",
  "target": "00bef8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef964`](#insn-00bef964)

~~~json
{
  "source": "00bef964",
  "target": "00bef8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef984`](#insn-00bef984)

~~~json
{
  "source": "00bef984",
  "target": "00bef94c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef998`](#insn-00bef998)

~~~json
{
  "source": "00bef998",
  "target": "00bef94c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9a4`](#insn-00bef9a4)

~~~json
{
  "source": "00bef9a4",
  "target": "00bef94c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9b0`](#insn-00bef9b0)

~~~json
{
  "source": "00bef9b0",
  "target": "00befa98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9c4`](#insn-00bef9c4)

~~~json
{
  "source": "00bef9c4",
  "target": "00bef9d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9d4`](#insn-00bef9d4)

~~~json
{
  "source": "00bef9d4",
  "target": "00befa94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9e4`](#insn-00bef9e4)

~~~json
{
  "source": "00bef9e4",
  "target": "00bef9cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9f4`](#insn-00bef9f4)

~~~json
{
  "source": "00bef9f4",
  "target": "00bef9cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef9fc`](#insn-00bef9fc)

~~~json
{
  "source": "00bef9fc",
  "target": "00befa1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa0c`](#insn-00befa0c)

~~~json
{
  "source": "00befa0c",
  "target": "00befa1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa18`](#insn-00befa18)

~~~json
{
  "source": "00befa18",
  "target": "00befa24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa2c`](#insn-00befa2c)

~~~json
{
  "source": "00befa2c",
  "target": "00bef9cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa34`](#insn-00befa34)

~~~json
{
  "source": "00befa34",
  "target": "00befa44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa40`](#insn-00befa40)

~~~json
{
  "source": "00befa40",
  "target": "00bef9c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa50`](#insn-00befa50)

~~~json
{
  "source": "00befa50",
  "target": "00bef9c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa70`](#insn-00befa70)

~~~json
{
  "source": "00befa70",
  "target": "00befa38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa84`](#insn-00befa84)

~~~json
{
  "source": "00befa84",
  "target": "00befa38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa90`](#insn-00befa90)

~~~json
{
  "source": "00befa90",
  "target": "00befa38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befa9c`](#insn-00befa9c)

~~~json
{
  "source": "00befa9c",
  "target": "00befabc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befab8`](#insn-00befab8)

~~~json
{
  "source": "00befab8",
  "target": "00befaa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befad0`](#insn-00befad0)

~~~json
{
  "source": "00befad0",
  "target": "00befafc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befaf8`](#insn-00befaf8)

~~~json
{
  "source": "00befaf8",
  "target": "00befb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb18`](#insn-00befb18)

~~~json
{
  "source": "00befb18",
  "target": "00befad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb20`](#insn-00befb20)

~~~json
{
  "source": "00befb20",
  "target": "00befae8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb2c`](#insn-00befb2c)

~~~json
{
  "source": "00befb2c",
  "target": "00befaac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb4c`](#insn-00befb4c)

~~~json
{
  "source": "00befb4c",
  "target": "00befab0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb64`](#insn-00befb64)

~~~json
{
  "source": "00befb64",
  "target": "00befab0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb74`](#insn-00befb74)

~~~json
{
  "source": "00befb74",
  "target": "00befaac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb8c`](#insn-00befb8c)

~~~json
{
  "source": "00befb8c",
  "target": "00befb68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befb90`](#insn-00befb90)

~~~json
{
  "source": "00befb90",
  "target": "00befaac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
