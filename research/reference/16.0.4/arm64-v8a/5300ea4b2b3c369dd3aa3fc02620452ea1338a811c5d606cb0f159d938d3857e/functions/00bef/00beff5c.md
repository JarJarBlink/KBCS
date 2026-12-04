# 00beff5c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00befcd8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00befcd8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/no_difference_in_scope-0013.md#compare-c1acb82d8d0bbcc1cc4f122cc686d4cc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beff5c",
  "name": "FUN_00beff5c",
  "size": 728,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f80424437b580eed4fdea244186990c2d47b3d8630ea3497d6a7d42f09b6721a",
  "source_text_sha256": "f80424437b580eed4fdea244186990c2d47b3d8630ea3497d6a7d42f09b6721a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beff5c",
        "00bf0233"
      ]
    ],
    "bytes_sha256": "6f795c93e7d7a4fc5aedae5bd8a4f38974442a7c2fe67b53a7a890bf03ccece4",
    "instruction_count": 182,
    "instruction_bytes": 728,
    "body_bytes": 728,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be9254](../00be9/00be9254.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4728 bytes

~~~c

double * FUN_00beff5c(double *param_1,double *param_2,double *param_3)

{
  bool bVar1;
  ulong uVar2;
  long lVar3;
  double *pdVar4;
  double *pdVar5;
  long lVar6;
  ulong uVar7;
  ulong uVar8;
  ulong uVar9;
  ulong uVar10;
  double *pdVar11;
  double *pdVar12;
  double dVar13;
  double dVar14;
  
  if (param_1 != param_2) {
    lVar3 = (long)param_2 - (long)param_1 >> 3;
    if (1 < lVar3) {
      uVar7 = lVar3 - 2U >> 1;
      uVar10 = uVar7;
      do {
        if ((long)uVar10 <= (long)uVar7) {
          uVar9 = (uVar10 & 0x1fffffffffffffff) << 1 | 1;
          uVar8 = (uVar10 & 0x1fffffffffffffff) * 2 + 2;
          pdVar5 = param_1 + uVar9;
          if (((long)uVar8 < lVar3) && (*pdVar5 < pdVar5[1])) {
            uVar9 = uVar8;
            pdVar5 = pdVar5 + 1;
          }
          dVar14 = *pdVar5;
          dVar13 = param_1[uVar10];
          pdVar4 = param_1 + uVar10;
          if (dVar13 <= dVar14) {
            do {
              pdVar12 = pdVar5;
              *pdVar4 = dVar14;
              if ((long)uVar7 < (long)uVar9) break;
              uVar2 = uVar9 << 1 | 1;
              uVar8 = uVar9 * 2 + 2;
              pdVar5 = param_1 + uVar2;
              uVar9 = uVar2;
              if (((long)uVar8 < lVar3) && (*pdVar5 < pdVar5[1])) {
                uVar9 = uVar8;
                pdVar5 = pdVar5 + 1;
              }
              dVar14 = *pdVar5;
              pdVar4 = pdVar12;
            } while (dVar13 <= dVar14);
            *pdVar12 = dVar13;
          }
        }
        bVar1 = 0 < (long)uVar10;
        uVar10 = uVar10 - 1;
      } while (bVar1);
    }
    pdVar5 = param_2;
    if (param_2 != param_3) {
      pdVar4 = param_2;
      do {
        dVar13 = *pdVar4;
        if (dVar13 < *param_1) {
          *pdVar4 = *param_1;
          *param_1 = dVar13;
          if (1 < lVar3) {
            if (((long)param_2 - (long)param_1 == 0x10) || (param_1[2] <= param_1[1])) {
              uVar10 = 1;
              pdVar5 = param_1 + 1;
            }
            else {
              uVar10 = 2;
              pdVar5 = param_1 + 2;
            }
            dVar14 = *pdVar5;
            pdVar12 = param_1;
            if (dVar13 <= dVar14) {
              do {
                pdVar11 = pdVar5;
                *pdVar12 = dVar14;
                if ((long)(lVar3 - 2U >> 1) < (long)uVar10) break;
                uVar8 = uVar10 << 1 | 1;
                uVar7 = uVar10 * 2 + 2;
                pdVar5 = param_1 + uVar8;
                uVar10 = uVar8;
                if (((long)uVar7 < lVar3) && (*pdVar5 < pdVar5[1])) {
                  uVar10 = uVar7;
                  pdVar5 = pdVar5 + 1;
                }
                dVar14 = *pdVar5;
                pdVar12 = pdVar11;
              } while (dVar13 <= dVar14);
              *pdVar11 = dVar13;
            }
          }
        }
        pdVar4 = pdVar4 + 1;
        pdVar5 = param_3;
      } while (pdVar4 != param_3);
    }
    param_3 = pdVar5;
    if (1 < lVar3) {
      do {
        dVar13 = *param_1;
        pdVar5 = param_1;
        uVar10 = 0;
        do {
          uVar8 = uVar10 << 1 | 1;
          uVar7 = uVar10 * 2 + 2;
          pdVar4 = pdVar5 + uVar10 + 1;
          if (((long)uVar7 < lVar3) && (pdVar5[uVar10 + 1] < pdVar5[uVar10 + 2])) {
            pdVar4 = pdVar5 + uVar10 + 2;
            uVar8 = uVar7;
          }
          *pdVar5 = *pdVar4;
          pdVar5 = pdVar4;
          uVar10 = uVar8;
        } while ((long)uVar8 <= (long)(lVar3 - 2U >> 1));
        param_2 = param_2 + -1;
        if (pdVar4 == param_2) {
LAB_00bf014c:
          *pdVar4 = dVar13;
        }
        else {
          lVar6 = (long)pdVar4 + (8 - (long)param_1) >> 3;
          *pdVar4 = *param_2;
          *param_2 = dVar13;
          if (1 < lVar6) {
            uVar10 = lVar6 - 2U >> 1;
            dVar13 = *pdVar4;
            dVar14 = param_1[uVar10];
            pdVar12 = param_1 + uVar10;
            if (dVar14 < dVar13) {
              do {
                pdVar4 = pdVar12;
                    /* try { // try from 00bf020c to 00cf02a7 has its CatchHandler @ 00bf020c
                       catch() { ... } // from try @ 00bf020c with catch @ 00bf020c
                       catch() { ... } // from try @ 00bf02b4 with catch @ 00bf020c */
                *pdVar5 = dVar14;
                if (uVar10 == 0) break;
                uVar10 = uVar10 - 1 >> 1;
                dVar14 = param_1[uVar10];
                pdVar5 = pdVar4;
                pdVar12 = param_1 + uVar10;
              } while (dVar14 < dVar13);
              goto LAB_00bf014c;
            }
          }
        }
        bVar1 = 2 < lVar3;
        lVar3 = lVar3 + -1;
      } while (bVar1);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00beff5c"></a> `00beff5c` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beff60"></a> `00beff60` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00beff64"></a> `00beff64` | `00 0f 00 54` | b.eq 0x00bf0144 | `CONDITIONAL_JUMP`
<a id="insn-00beff68"></a> `00beff68` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00beff6c"></a> `00beff6c` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00beff70"></a> `00beff70` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beff74"></a> `00beff74` | `ab 06 00 54` | b.lt 0x00bf0048 | `CONDITIONAL_JUMP`
<a id="insn-00beff78"></a> `00beff78` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beff7c"></a> `00beff7c` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00beff80"></a> `00beff80` | `05 00 00 14` | b 0x00beff94 | `UNCONDITIONAL_JUMP`
<a id="insn-00beff84"></a> `00beff84` | `e0 01 00 fd` | str d0,[x15] | `FALL_THROUGH`
<a id="insn-00beff88"></a> `00beff88` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00beff8c"></a> `00beff8c` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00beff90"></a> `00beff90` | `cd 05 00 54` | b.le 0x00bf0048 | `CONDITIONAL_JUMP`
<a id="insn-00beff94"></a> `00beff94` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00beff98"></a> `00beff98` | `8b ff ff 54` | b.lt 0x00beff88 | `CONDITIONAL_JUMP`
<a id="insn-00beff9c"></a> `00beff9c` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00beffa0"></a> `00beffa0` | `8e f1 7f d3` | ubfiz x14,x12,#0x1,#0x3d | `FALL_THROUGH`
<a id="insn-00beffa4"></a> `00beffa4` | `8d f1 7f b3` | bfm x13,x12,#0x3f,#0x3c | `FALL_THROUGH`
<a id="insn-00beffa8"></a> `00beffa8` | `cf 09 00 91` | add x15,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00beffac"></a> `00beffac` | `0e 0c 0d 8b` | add x14,x0,x13, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00beffb0"></a> `00beffb0` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00beffb4"></a> `00beffb4` | `0a 01 00 54` | b.ge 0x00beffd4 | `CONDITIONAL_JUMP`
<a id="insn-00beffb8"></a> `00beffb8` | `f0 03 0e aa` | mov x16,x14 | `FALL_THROUGH`
<a id="insn-00beffbc"></a> `00beffbc` | `c1 01 40 fd` | ldr d1,[x14] | `FALL_THROUGH`
<a id="insn-00beffc0"></a> `00beffc0` | `00 8e 40 fc` | ldr d0,[x16, #0x8]! | `FALL_THROUGH`
<a id="insn-00beffc4"></a> `00beffc4` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00beffc8"></a> `00beffc8` | `65 00 00 54` | b.pl 0x00beffd4 | `CONDITIONAL_JUMP`
<a id="insn-00beffcc"></a> `00beffcc` | `ee 03 10 aa` | mov x14,x16 | `FALL_THROUGH`
<a id="insn-00beffd0"></a> `00beffd0` | `ed 03 0f aa` | mov x13,x15 | `FALL_THROUGH`
<a id="insn-00beffd4"></a> `00beffd4` | `0f 0c 0c 8b` | add x15,x0,x12, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00beffd8"></a> `00beffd8` | `c1 01 40 fd` | ldr d1,[x14] | `FALL_THROUGH`
<a id="insn-00beffdc"></a> `00beffdc` | `e0 01 40 fd` | ldr d0,[x15] | `FALL_THROUGH`
<a id="insn-00beffe0"></a> `00beffe0` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00beffe4"></a> `00beffe4` | `a5 00 00 54` | b.pl 0x00befff8 | `CONDITIONAL_JUMP`
<a id="insn-00beffe8"></a> `00beffe8` | `e8 ff ff 17` | b 0x00beff88 | `UNCONDITIONAL_JUMP`
<a id="insn-00beffec"></a> `00beffec` | `c1 01 40 fd` | ldr d1,[x14] | `FALL_THROUGH`
<a id="insn-00befff0"></a> `00befff0` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00befff4"></a> `00befff4` | `84 fc ff 54` | b.mi 0x00beff84 | `CONDITIONAL_JUMP`
<a id="insn-00befff8"></a> `00befff8` | `7f 01 0d eb` | cmp x11,x13 | `FALL_THROUGH`
<a id="insn-00befffc"></a> `00befffc` | `e1 01 00 fd` | str d1,[x15] | `FALL_THROUGH`
<a id="insn-00bf0000"></a> `00bf0000` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-00bf0004"></a> `00bf0004` | `0b fc ff 54` | b.lt 0x00beff84 | `CONDITIONAL_JUMP`
<a id="insn-00bf0008"></a> `00bf0008` | `31 00 80 52` | mov w17,#0x1 | `FALL_THROUGH`
<a id="insn-00bf000c"></a> `00bf000c` | `ae f9 7f d3` | lsl x14,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0010"></a> `00bf0010` | `b1 f9 7f b3` | bfm x17,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf0014"></a> `00bf0014` | `d0 09 00 91` | add x16,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0018"></a> `00bf0018` | `0e 0c 11 8b` | add x14,x0,x17, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf001c"></a> `00bf001c` | `1f 02 08 eb` | cmp x16,x8 | `FALL_THROUGH`
<a id="insn-00bf0020"></a> `00bf0020` | `ed 03 11 aa` | mov x13,x17 | `FALL_THROUGH`
<a id="insn-00bf0024"></a> `00bf0024` | `4a fe ff 54` | b.ge 0x00beffec | `CONDITIONAL_JUMP`
<a id="insn-00bf0028"></a> `00bf0028` | `f1 03 0e aa` | mov x17,x14 | `FALL_THROUGH`
<a id="insn-00bf002c"></a> `00bf002c` | `c2 01 40 fd` | ldr d2,[x14] | `FALL_THROUGH`
<a id="insn-00bf0030"></a> `00bf0030` | `21 8e 40 fc` | ldr d1,[x17, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf0034"></a> `00bf0034` | `40 20 61 1e` | fcmp d2,d1 | `FALL_THROUGH`
<a id="insn-00bf0038"></a> `00bf0038` | `a5 fd ff 54` | b.pl 0x00beffec | `CONDITIONAL_JUMP`
<a id="insn-00bf003c"></a> `00bf003c` | `ee 03 11 aa` | mov x14,x17 | `FALL_THROUGH`
<a id="insn-00bf0040"></a> `00bf0040` | `ed 03 10 aa` | mov x13,x16 | `FALL_THROUGH`
<a id="insn-00bf0044"></a> `00bf0044` | `ea ff ff 17` | b 0x00beffec | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0048"></a> `00bf0048` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bf004c"></a> `00bf004c` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bf0050"></a> `00bf0050` | `40 07 00 54` | b.eq 0x00bf0138 | `CONDITIONAL_JUMP`
<a id="insn-00bf0054"></a> `00bf0054` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0058"></a> `00bf0058` | `0b 20 00 91` | add x11,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bf005c"></a> `00bf005c` | `0c 40 00 91` | add x12,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bf0060"></a> `00bf0060` | `ed 03 01 aa` | mov x13,x1 | `FALL_THROUGH`
<a id="insn-00bf0064"></a> `00bf0064` | `05 00 00 14` | b 0x00bf0078 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0068"></a> `00bf0068` | `00 02 00 fd` | str d0,[x16] | `FALL_THROUGH`
<a id="insn-00bf006c"></a> `00bf006c` | `ad 21 00 91` | add x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00bf0070"></a> `00bf0070` | `bf 01 02 eb` | cmp x13,x2 | `FALL_THROUGH`
<a id="insn-00bf0074"></a> `00bf0074` | `00 06 00 54` | b.eq 0x00bf0134 | `CONDITIONAL_JUMP`
<a id="insn-00bf0078"></a> `00bf0078` | `a0 01 40 fd` | ldr d0,[x13] | `FALL_THROUGH`
<a id="insn-00bf007c"></a> `00bf007c` | `01 00 40 fd` | ldr d1,[x0] | `FALL_THROUGH`
<a id="insn-00bf0080"></a> `00bf0080` | `00 20 61 1e` | fcmp d0,d1 | `FALL_THROUGH`
<a id="insn-00bf0084"></a> `00bf0084` | `45 ff ff 54` | b.pl 0x00bf006c | `CONDITIONAL_JUMP`
<a id="insn-00bf0088"></a> `00bf0088` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf008c"></a> `00bf008c` | `a1 01 00 fd` | str d1,[x13] | `FALL_THROUGH`
<a id="insn-00bf0090"></a> `00bf0090` | `00 00 00 fd` | str d0,[x0] | `FALL_THROUGH`
<a id="insn-00bf0094"></a> `00bf0094` | `cb fe ff 54` | b.lt 0x00bf006c | `CONDITIONAL_JUMP`
<a id="insn-00bf0098"></a> `00bf0098` | `3f 41 00 f1` | cmp x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bf009c"></a> `00bf009c` | `00 01 00 54` | b.eq 0x00bf00bc | `CONDITIONAL_JUMP`
<a id="insn-00bf00a0"></a> `00bf00a0` | `61 01 40 fd` | ldr d1,[x11] | `FALL_THROUGH`
<a id="insn-00bf00a4"></a> `00bf00a4` | `82 01 40 fd` | ldr d2,[x12] | `FALL_THROUGH`
<a id="insn-00bf00a8"></a> `00bf00a8` | `20 20 62 1e` | fcmp d1,d2 | `FALL_THROUGH`
<a id="insn-00bf00ac"></a> `00bf00ac` | `85 00 00 54` | b.pl 0x00bf00bc | `CONDITIONAL_JUMP`
<a id="insn-00bf00b0"></a> `00bf00b0` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bf00b4"></a> `00bf00b4` | `4e 00 80 52` | mov w14,#0x2 | `FALL_THROUGH`
<a id="insn-00bf00b8"></a> `00bf00b8` | `03 00 00 14` | b 0x00bf00c4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf00bc"></a> `00bf00bc` | `ef 03 0b aa` | mov x15,x11 | `FALL_THROUGH`
<a id="insn-00bf00c0"></a> `00bf00c0` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bf00c4"></a> `00bf00c4` | `e1 01 40 fd` | ldr d1,[x15] | `FALL_THROUGH`
<a id="insn-00bf00c8"></a> `00bf00c8` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00bf00cc"></a> `00bf00cc` | `04 fd ff 54` | b.mi 0x00bf006c | `CONDITIONAL_JUMP`
<a id="insn-00bf00d0"></a> `00bf00d0` | `f0 03 00 aa` | mov x16,x0 | `FALL_THROUGH`
<a id="insn-00bf00d4"></a> `00bf00d4` | `04 00 00 14` | b 0x00bf00e4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf00d8"></a> `00bf00d8` | `e1 01 40 fd` | ldr d1,[x15] | `FALL_THROUGH`
<a id="insn-00bf00dc"></a> `00bf00dc` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00bf00e0"></a> `00bf00e0` | `44 fc ff 54` | b.mi 0x00bf0068 | `CONDITIONAL_JUMP`
<a id="insn-00bf00e4"></a> `00bf00e4` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-00bf00e8"></a> `00bf00e8` | `01 02 00 fd` | str d1,[x16] | `FALL_THROUGH`
<a id="insn-00bf00ec"></a> `00bf00ec` | `f0 03 0f aa` | mov x16,x15 | `FALL_THROUGH`
<a id="insn-00bf00f0"></a> `00bf00f0` | `cb fb ff 54` | b.lt 0x00bf0068 | `CONDITIONAL_JUMP`
<a id="insn-00bf00f4"></a> `00bf00f4` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bf00f8"></a> `00bf00f8` | `cf f9 7f d3` | lsl x15,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00bf00fc"></a> `00bf00fc` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf0100"></a> `00bf0100` | `f1 09 00 91` | add x17,x15,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0104"></a> `00bf0104` | `0f 0c 03 8b` | add x15,x0,x3, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf0108"></a> `00bf0108` | `3f 02 08 eb` | cmp x17,x8 | `FALL_THROUGH`
<a id="insn-00bf010c"></a> `00bf010c` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00bf0110"></a> `00bf0110` | `4a fe ff 54` | b.ge 0x00bf00d8 | `CONDITIONAL_JUMP`
<a id="insn-00bf0114"></a> `00bf0114` | `e3 03 0f aa` | mov x3,x15 | `FALL_THROUGH`
<a id="insn-00bf0118"></a> `00bf0118` | `e2 01 40 fd` | ldr d2,[x15] | `FALL_THROUGH`
<a id="insn-00bf011c"></a> `00bf011c` | `61 8c 40 fc` | ldr d1,[x3, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf0120"></a> `00bf0120` | `40 20 61 1e` | fcmp d2,d1 | `FALL_THROUGH`
<a id="insn-00bf0124"></a> `00bf0124` | `a5 fd ff 54` | b.pl 0x00bf00d8 | `CONDITIONAL_JUMP`
<a id="insn-00bf0128"></a> `00bf0128` | `ef 03 03 aa` | mov x15,x3 | `FALL_THROUGH`
<a id="insn-00bf012c"></a> `00bf012c` | `ee 03 11 aa` | mov x14,x17 | `FALL_THROUGH`
<a id="insn-00bf0130"></a> `00bf0130` | `ea ff ff 17` | b 0x00bf00d8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0134"></a> `00bf0134` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bf0138"></a> `00bf0138` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf013c"></a> `00bf013c` | `0a 01 00 54` | b.ge 0x00bf015c | `CONDITIONAL_JUMP`
<a id="insn-00bf0140"></a> `00bf0140` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00bf0144"></a> `00bf0144` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00bf0148"></a> `00bf0148` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf014c"></a> `00bf014c` | `20 01 00 fd` | str d0,[x9] | `FALL_THROUGH`
<a id="insn-00bf0150"></a> `00bf0150` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0154"></a> `00bf0154` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0158"></a> `00bf0158` | `4d ff ff 54` | b.le 0x00bf0140 | `CONDITIONAL_JUMP`
<a id="insn-00bf015c"></a> `00bf015c` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0160"></a> `00bf0160` | `00 00 40 fd` | ldr d0,[x0] | `FALL_THROUGH`
<a id="insn-00bf0164"></a> `00bf0164` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-00bf0168"></a> `00bf0168` | `2a fd 41 d3` | lsr x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf016c"></a> `00bf016c` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00bf0170"></a> `00bf0170` | `0b 00 00 14` | b 0x00bf019c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0174"></a> `00bf0174` | `c1 0d 41 fc` | ldr d1,[x14, #0x10]! | `FALL_THROUGH`
<a id="insn-00bf0178"></a> `00bf0178` | `c2 81 5f fc` | ldur d2,[x14, #-0x8] | `FALL_THROUGH`
<a id="insn-00bf017c"></a> `00bf017c` | `40 20 61 1e` | fcmp d2,d1 | `FALL_THROUGH`
<a id="insn-00bf0180"></a> `00bf0180` | `29 51 8e 9a` | csel x9,x9,x14,pl | `FALL_THROUGH`
<a id="insn-00bf0184"></a> `00bf0184` | `ac 51 8f 9a` | csel x12,x13,x15,pl | `FALL_THROUGH`
<a id="insn-00bf0188"></a> `00bf0188` | `21 01 40 fd` | ldr d1,[x9] | `FALL_THROUGH`
<a id="insn-00bf018c"></a> `00bf018c` | `9f 01 0a eb` | cmp x12,x10 | `FALL_THROUGH`
<a id="insn-00bf0190"></a> `00bf0190` | `61 01 00 fd` | str d1,[x11] | `FALL_THROUGH`
<a id="insn-00bf0194"></a> `00bf0194` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00bf0198"></a> `00bf0198` | `6c 01 00 54` | b.gt 0x00bf01c4 | `CONDITIONAL_JUMP`
<a id="insn-00bf019c"></a> `00bf019c` | `89 f9 7f d3` | lsl x9,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bf01a0"></a> `00bf01a0` | `6e 0d 0c 8b` | add x14,x11,x12, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf01a4"></a> `00bf01a4` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf01a8"></a> `00bf01a8` | `8d f9 7f b3` | bfm x13,x12,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf01ac"></a> `00bf01ac` | `2f 09 00 91` | add x15,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bf01b0"></a> `00bf01b0` | `c9 21 00 91` | add x9,x14,#0x8 | `FALL_THROUGH`
<a id="insn-00bf01b4"></a> `00bf01b4` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00bf01b8"></a> `00bf01b8` | `eb fd ff 54` | b.lt 0x00bf0174 | `CONDITIONAL_JUMP`
<a id="insn-00bf01bc"></a> `00bf01bc` | `ec 03 0d aa` | mov x12,x13 | `FALL_THROUGH`
<a id="insn-00bf01c0"></a> `00bf01c0` | `f2 ff ff 17` | b 0x00bf0188 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf01c4"></a> `00bf01c4` | `21 20 00 d1` | sub x1,x1,#0x8 | `FALL_THROUGH`
<a id="insn-00bf01c8"></a> `00bf01c8` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00bf01cc"></a> `00bf01cc` | `00 fc ff 54` | b.eq 0x00bf014c | `CONDITIONAL_JUMP`
<a id="insn-00bf01d0"></a> `00bf01d0` | `2a 01 00 cb` | sub x10,x9,x0 | `FALL_THROUGH`
<a id="insn-00bf01d4"></a> `00bf01d4` | `21 00 40 fd` | ldr d1,[x1] | `FALL_THROUGH`
<a id="insn-00bf01d8"></a> `00bf01d8` | `4a 21 00 91` | add x10,x10,#0x8 | `FALL_THROUGH`
<a id="insn-00bf01dc"></a> `00bf01dc` | `4a fd 43 93` | asr x10,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bf01e0"></a> `00bf01e0` | `21 01 00 fd` | str d1,[x9] | `FALL_THROUGH`
<a id="insn-00bf01e4"></a> `00bf01e4` | `20 00 00 fd` | str d0,[x1] | `FALL_THROUGH`
<a id="insn-00bf01e8"></a> `00bf01e8` | `4a 09 00 f1` | subs x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00bf01ec"></a> `00bf01ec` | `2b fb ff 54` | b.lt 0x00bf0150 | `CONDITIONAL_JUMP`
<a id="insn-00bf01f0"></a> `00bf01f0` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf01f4"></a> `00bf01f4` | `20 01 40 fd` | ldr d0,[x9] | `FALL_THROUGH`
<a id="insn-00bf01f8"></a> `00bf01f8` | `0b 0c 0a 8b` | add x11,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf01fc"></a> `00bf01fc` | `61 01 40 fd` | ldr d1,[x11] | `FALL_THROUGH`
<a id="insn-00bf0200"></a> `00bf0200` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00bf0204"></a> `00bf0204` | `65 fa ff 54` | b.pl 0x00bf0150 | `CONDITIONAL_JUMP`
<a id="insn-00bf0208"></a> `00bf0208` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00bf020c"></a> `00bf020c` | `e9 03 0b aa` | mov x9,x11 | `FALL_THROUGH`
<a id="insn-00bf0210"></a> `00bf0210` | `81 01 00 fd` | str d1,[x12] | `FALL_THROUGH`
<a id="insn-00bf0214"></a> `00bf0214` | `ca f9 ff b4` | cbz x10,0x00bf014c | `CONDITIONAL_JUMP`
<a id="insn-00bf0218"></a> `00bf0218` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf021c"></a> `00bf021c` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0220"></a> `00bf0220` | `0b 0c 0a 8b` | add x11,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf0224"></a> `00bf0224` | `61 01 40 fd` | ldr d1,[x11] | `FALL_THROUGH`
<a id="insn-00bf0228"></a> `00bf0228` | `20 20 60 1e` | fcmp d1,d0 | `FALL_THROUGH`
<a id="insn-00bf022c"></a> `00bf022c` | `e4 fe ff 54` | b.mi 0x00bf0208 | `CONDITIONAL_JUMP`
<a id="insn-00bf0230"></a> `00bf0230` | `c7 ff ff 17` | b 0x00bf014c | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00beff5c`](#insn-00beff5c) 範囲 `[['00beff5c', '00beff67']]`
  - `CONDITIONAL_JUMP` [`00beff64`](#insn-00beff64) → [`00bf0144`](#insn-00bf0144)
  - `FALL_THROUGH` [`00beff64`](#insn-00beff64) → [`00beff68`](#insn-00beff68)
- ブロック [`00beff68`](#insn-00beff68) 範囲 `[['00beff68', '00beff77']]`
  - `CONDITIONAL_JUMP` [`00beff74`](#insn-00beff74) → [`00bf0048`](#insn-00bf0048)
  - `FALL_THROUGH` [`00beff74`](#insn-00beff74) → [`00beff78`](#insn-00beff78)
- ブロック [`00beff78`](#insn-00beff78) 範囲 `[['00beff78', '00beff83']]`
  - `UNCONDITIONAL_JUMP` [`00beff80`](#insn-00beff80) → [`00beff94`](#insn-00beff94)
- ブロック [`00beff84`](#insn-00beff84) 範囲 `[['00beff84', '00beff87']]`
  - `FALL_THROUGH` [`00beff84`](#insn-00beff84) → [`00beff88`](#insn-00beff88)
- ブロック [`00beff88`](#insn-00beff88) 範囲 `[['00beff88', '00beff93']]`
  - `CONDITIONAL_JUMP` [`00beff90`](#insn-00beff90) → [`00bf0048`](#insn-00bf0048)
  - `FALL_THROUGH` [`00beff90`](#insn-00beff90) → [`00beff94`](#insn-00beff94)
- ブロック [`00beff94`](#insn-00beff94) 範囲 `[['00beff94', '00beff9b']]`
  - `CONDITIONAL_JUMP` [`00beff98`](#insn-00beff98) → [`00beff88`](#insn-00beff88)
  - `FALL_THROUGH` [`00beff98`](#insn-00beff98) → [`00beff9c`](#insn-00beff9c)
- ブロック [`00beff9c`](#insn-00beff9c) 範囲 `[['00beff9c', '00beffb7']]`
  - `CONDITIONAL_JUMP` [`00beffb4`](#insn-00beffb4) → [`00beffd4`](#insn-00beffd4)
  - `FALL_THROUGH` [`00beffb4`](#insn-00beffb4) → [`00beffb8`](#insn-00beffb8)
- ブロック [`00beffb8`](#insn-00beffb8) 範囲 `[['00beffb8', '00beffcb']]`
  - `CONDITIONAL_JUMP` [`00beffc8`](#insn-00beffc8) → [`00beffd4`](#insn-00beffd4)
  - `FALL_THROUGH` [`00beffc8`](#insn-00beffc8) → [`00beffcc`](#insn-00beffcc)
- ブロック [`00beffcc`](#insn-00beffcc) 範囲 `[['00beffcc', '00beffd3']]`
  - `FALL_THROUGH` [`00beffd0`](#insn-00beffd0) → [`00beffd4`](#insn-00beffd4)
- ブロック [`00beffd4`](#insn-00beffd4) 範囲 `[['00beffd4', '00beffe7']]`
  - `CONDITIONAL_JUMP` [`00beffe4`](#insn-00beffe4) → [`00befff8`](#insn-00befff8)
  - `FALL_THROUGH` [`00beffe4`](#insn-00beffe4) → [`00beffe8`](#insn-00beffe8)
- ブロック [`00beffe8`](#insn-00beffe8) 範囲 `[['00beffe8', '00beffeb']]`
  - `UNCONDITIONAL_JUMP` [`00beffe8`](#insn-00beffe8) → [`00beff88`](#insn-00beff88)
- ブロック [`00beffec`](#insn-00beffec) 範囲 `[['00beffec', '00befff7']]`
  - `CONDITIONAL_JUMP` [`00befff4`](#insn-00befff4) → [`00beff84`](#insn-00beff84)
  - `FALL_THROUGH` [`00befff4`](#insn-00befff4) → [`00befff8`](#insn-00befff8)
- ブロック [`00befff8`](#insn-00befff8) 範囲 `[['00befff8', '00bf0007']]`
  - `CONDITIONAL_JUMP` [`00bf0004`](#insn-00bf0004) → [`00beff84`](#insn-00beff84)
  - `FALL_THROUGH` [`00bf0004`](#insn-00bf0004) → [`00bf0008`](#insn-00bf0008)
- ブロック [`00bf0008`](#insn-00bf0008) 範囲 `[['00bf0008', '00bf0027']]`
  - `CONDITIONAL_JUMP` [`00bf0024`](#insn-00bf0024) → [`00beffec`](#insn-00beffec)
  - `FALL_THROUGH` [`00bf0024`](#insn-00bf0024) → [`00bf0028`](#insn-00bf0028)
- ブロック [`00bf0028`](#insn-00bf0028) 範囲 `[['00bf0028', '00bf003b']]`
  - `CONDITIONAL_JUMP` [`00bf0038`](#insn-00bf0038) → [`00beffec`](#insn-00beffec)
  - `FALL_THROUGH` [`00bf0038`](#insn-00bf0038) → [`00bf003c`](#insn-00bf003c)
- ブロック [`00bf003c`](#insn-00bf003c) 範囲 `[['00bf003c', '00bf0047']]`
  - `UNCONDITIONAL_JUMP` [`00bf0044`](#insn-00bf0044) → [`00beffec`](#insn-00beffec)
- ブロック [`00bf0048`](#insn-00bf0048) 範囲 `[['00bf0048', '00bf0053']]`
  - `CONDITIONAL_JUMP` [`00bf0050`](#insn-00bf0050) → [`00bf0138`](#insn-00bf0138)
  - `FALL_THROUGH` [`00bf0050`](#insn-00bf0050) → [`00bf0054`](#insn-00bf0054)
- ブロック [`00bf0054`](#insn-00bf0054) 範囲 `[['00bf0054', '00bf0067']]`
  - `UNCONDITIONAL_JUMP` [`00bf0064`](#insn-00bf0064) → [`00bf0078`](#insn-00bf0078)
- ブロック [`00bf0068`](#insn-00bf0068) 範囲 `[['00bf0068', '00bf006b']]`
  - `FALL_THROUGH` [`00bf0068`](#insn-00bf0068) → [`00bf006c`](#insn-00bf006c)
- ブロック [`00bf006c`](#insn-00bf006c) 範囲 `[['00bf006c', '00bf0077']]`
  - `CONDITIONAL_JUMP` [`00bf0074`](#insn-00bf0074) → [`00bf0134`](#insn-00bf0134)
  - `FALL_THROUGH` [`00bf0074`](#insn-00bf0074) → [`00bf0078`](#insn-00bf0078)
- ブロック [`00bf0078`](#insn-00bf0078) 範囲 `[['00bf0078', '00bf0087']]`
  - `CONDITIONAL_JUMP` [`00bf0084`](#insn-00bf0084) → [`00bf006c`](#insn-00bf006c)
  - `FALL_THROUGH` [`00bf0084`](#insn-00bf0084) → [`00bf0088`](#insn-00bf0088)
- ブロック [`00bf0088`](#insn-00bf0088) 範囲 `[['00bf0088', '00bf0097']]`
  - `CONDITIONAL_JUMP` [`00bf0094`](#insn-00bf0094) → [`00bf006c`](#insn-00bf006c)
  - `FALL_THROUGH` [`00bf0094`](#insn-00bf0094) → [`00bf0098`](#insn-00bf0098)
- ブロック [`00bf0098`](#insn-00bf0098) 範囲 `[['00bf0098', '00bf009f']]`
  - `CONDITIONAL_JUMP` [`00bf009c`](#insn-00bf009c) → [`00bf00bc`](#insn-00bf00bc)
  - `FALL_THROUGH` [`00bf009c`](#insn-00bf009c) → [`00bf00a0`](#insn-00bf00a0)
- ブロック [`00bf00a0`](#insn-00bf00a0) 範囲 `[['00bf00a0', '00bf00af']]`
  - `CONDITIONAL_JUMP` [`00bf00ac`](#insn-00bf00ac) → [`00bf00bc`](#insn-00bf00bc)
  - `FALL_THROUGH` [`00bf00ac`](#insn-00bf00ac) → [`00bf00b0`](#insn-00bf00b0)
- ブロック [`00bf00b0`](#insn-00bf00b0) 範囲 `[['00bf00b0', '00bf00bb']]`
  - `UNCONDITIONAL_JUMP` [`00bf00b8`](#insn-00bf00b8) → [`00bf00c4`](#insn-00bf00c4)
- ブロック [`00bf00bc`](#insn-00bf00bc) 範囲 `[['00bf00bc', '00bf00c3']]`
  - `FALL_THROUGH` [`00bf00c0`](#insn-00bf00c0) → [`00bf00c4`](#insn-00bf00c4)
- ブロック [`00bf00c4`](#insn-00bf00c4) 範囲 `[['00bf00c4', '00bf00cf']]`
  - `CONDITIONAL_JUMP` [`00bf00cc`](#insn-00bf00cc) → [`00bf006c`](#insn-00bf006c)
  - `FALL_THROUGH` [`00bf00cc`](#insn-00bf00cc) → [`00bf00d0`](#insn-00bf00d0)
- ブロック [`00bf00d0`](#insn-00bf00d0) 範囲 `[['00bf00d0', '00bf00d7']]`
  - `UNCONDITIONAL_JUMP` [`00bf00d4`](#insn-00bf00d4) → [`00bf00e4`](#insn-00bf00e4)
- ブロック [`00bf00d8`](#insn-00bf00d8) 範囲 `[['00bf00d8', '00bf00e3']]`
  - `CONDITIONAL_JUMP` [`00bf00e0`](#insn-00bf00e0) → [`00bf0068`](#insn-00bf0068)
  - `FALL_THROUGH` [`00bf00e0`](#insn-00bf00e0) → [`00bf00e4`](#insn-00bf00e4)
- ブロック [`00bf00e4`](#insn-00bf00e4) 範囲 `[['00bf00e4', '00bf00f3']]`
  - `CONDITIONAL_JUMP` [`00bf00f0`](#insn-00bf00f0) → [`00bf0068`](#insn-00bf0068)
  - `FALL_THROUGH` [`00bf00f0`](#insn-00bf00f0) → [`00bf00f4`](#insn-00bf00f4)
- ブロック [`00bf00f4`](#insn-00bf00f4) 範囲 `[['00bf00f4', '00bf0113']]`
  - `CONDITIONAL_JUMP` [`00bf0110`](#insn-00bf0110) → [`00bf00d8`](#insn-00bf00d8)
  - `FALL_THROUGH` [`00bf0110`](#insn-00bf0110) → [`00bf0114`](#insn-00bf0114)
- ブロック [`00bf0114`](#insn-00bf0114) 範囲 `[['00bf0114', '00bf0127']]`
  - `CONDITIONAL_JUMP` [`00bf0124`](#insn-00bf0124) → [`00bf00d8`](#insn-00bf00d8)
  - `FALL_THROUGH` [`00bf0124`](#insn-00bf0124) → [`00bf0128`](#insn-00bf0128)
- ブロック [`00bf0128`](#insn-00bf0128) 範囲 `[['00bf0128', '00bf0133']]`
  - `UNCONDITIONAL_JUMP` [`00bf0130`](#insn-00bf0130) → [`00bf00d8`](#insn-00bf00d8)
- ブロック [`00bf0134`](#insn-00bf0134) 範囲 `[['00bf0134', '00bf0137']]`
  - `FALL_THROUGH` [`00bf0134`](#insn-00bf0134) → [`00bf0138`](#insn-00bf0138)
- ブロック [`00bf0138`](#insn-00bf0138) 範囲 `[['00bf0138', '00bf013f']]`
  - `CONDITIONAL_JUMP` [`00bf013c`](#insn-00bf013c) → [`00bf015c`](#insn-00bf015c)
  - `FALL_THROUGH` [`00bf013c`](#insn-00bf013c) → [`00bf0140`](#insn-00bf0140)
- ブロック [`00bf0140`](#insn-00bf0140) 範囲 `[['00bf0140', '00bf0143']]`
  - `FALL_THROUGH` [`00bf0140`](#insn-00bf0140) → [`00bf0144`](#insn-00bf0144)
- ブロック [`00bf0144`](#insn-00bf0144) 範囲 `[['00bf0144', '00bf014b']]`
- ブロック [`00bf014c`](#insn-00bf014c) 範囲 `[['00bf014c', '00bf014f']]`
  - `FALL_THROUGH` [`00bf014c`](#insn-00bf014c) → [`00bf0150`](#insn-00bf0150)
- ブロック [`00bf0150`](#insn-00bf0150) 範囲 `[['00bf0150', '00bf015b']]`
  - `CONDITIONAL_JUMP` [`00bf0158`](#insn-00bf0158) → [`00bf0140`](#insn-00bf0140)
  - `FALL_THROUGH` [`00bf0158`](#insn-00bf0158) → [`00bf015c`](#insn-00bf015c)
- ブロック [`00bf015c`](#insn-00bf015c) 範囲 `[['00bf015c', '00bf0173']]`
  - `UNCONDITIONAL_JUMP` [`00bf0170`](#insn-00bf0170) → [`00bf019c`](#insn-00bf019c)
- ブロック [`00bf0174`](#insn-00bf0174) 範囲 `[['00bf0174', '00bf0187']]`
  - `FALL_THROUGH` [`00bf0184`](#insn-00bf0184) → [`00bf0188`](#insn-00bf0188)
- ブロック [`00bf0188`](#insn-00bf0188) 範囲 `[['00bf0188', '00bf019b']]`
  - `CONDITIONAL_JUMP` [`00bf0198`](#insn-00bf0198) → [`00bf01c4`](#insn-00bf01c4)
  - `FALL_THROUGH` [`00bf0198`](#insn-00bf0198) → [`00bf019c`](#insn-00bf019c)
- ブロック [`00bf019c`](#insn-00bf019c) 範囲 `[['00bf019c', '00bf01bb']]`
  - `CONDITIONAL_JUMP` [`00bf01b8`](#insn-00bf01b8) → [`00bf0174`](#insn-00bf0174)
  - `FALL_THROUGH` [`00bf01b8`](#insn-00bf01b8) → [`00bf01bc`](#insn-00bf01bc)
- ブロック [`00bf01bc`](#insn-00bf01bc) 範囲 `[['00bf01bc', '00bf01c3']]`
  - `UNCONDITIONAL_JUMP` [`00bf01c0`](#insn-00bf01c0) → [`00bf0188`](#insn-00bf0188)
- ブロック [`00bf01c4`](#insn-00bf01c4) 範囲 `[['00bf01c4', '00bf01cf']]`
  - `CONDITIONAL_JUMP` [`00bf01cc`](#insn-00bf01cc) → [`00bf014c`](#insn-00bf014c)
  - `FALL_THROUGH` [`00bf01cc`](#insn-00bf01cc) → [`00bf01d0`](#insn-00bf01d0)
- ブロック [`00bf01d0`](#insn-00bf01d0) 範囲 `[['00bf01d0', '00bf01ef']]`
  - `CONDITIONAL_JUMP` [`00bf01ec`](#insn-00bf01ec) → [`00bf0150`](#insn-00bf0150)
  - `FALL_THROUGH` [`00bf01ec`](#insn-00bf01ec) → [`00bf01f0`](#insn-00bf01f0)
- ブロック [`00bf01f0`](#insn-00bf01f0) 範囲 `[['00bf01f0', '00bf0207']]`
  - `CONDITIONAL_JUMP` [`00bf0204`](#insn-00bf0204) → [`00bf0150`](#insn-00bf0150)
  - `FALL_THROUGH` [`00bf0204`](#insn-00bf0204) → [`00bf0208`](#insn-00bf0208)
- ブロック [`00bf0208`](#insn-00bf0208) 範囲 `[['00bf0208', '00bf020b']]`
  - `FALL_THROUGH` [`00bf0208`](#insn-00bf0208) → [`00bf020c`](#insn-00bf020c)
- ブロック [`00bf020c`](#insn-00bf020c) 範囲 `[['00bf020c', '00bf0217']]`
  - `CONDITIONAL_JUMP` [`00bf0214`](#insn-00bf0214) → [`00bf014c`](#insn-00bf014c)
  - `FALL_THROUGH` [`00bf0214`](#insn-00bf0214) → [`00bf0218`](#insn-00bf0218)
- ブロック [`00bf0218`](#insn-00bf0218) 範囲 `[['00bf0218', '00bf022f']]`
  - `CONDITIONAL_JUMP` [`00bf022c`](#insn-00bf022c) → [`00bf0208`](#insn-00bf0208)
  - `FALL_THROUGH` [`00bf022c`](#insn-00bf022c) → [`00bf0230`](#insn-00bf0230)
- ブロック [`00bf0230`](#insn-00bf0230) 範囲 `[['00bf0230', '00bf0233']]`
  - `UNCONDITIONAL_JUMP` [`00bf0230`](#insn-00bf0230) → [`00bf014c`](#insn-00bf014c)

## 命令位置別の参照

- [`00beff64`](#insn-00beff64) → [`00bf0144`](#insn-00bf0144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff74`](#insn-00beff74) → [`00bf0048`](#insn-00bf0048) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff80`](#insn-00beff80) → [`00beff94`](#insn-00beff94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff90`](#insn-00beff90) → [`00bf0048`](#insn-00bf0048) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff98`](#insn-00beff98) → [`00beff88`](#insn-00beff88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffb4`](#insn-00beffb4) → [`00beffd4`](#insn-00beffd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffc8`](#insn-00beffc8) → [`00beffd4`](#insn-00beffd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffe4`](#insn-00beffe4) → [`00befff8`](#insn-00befff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffe8`](#insn-00beffe8) → [`00beff88`](#insn-00beff88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befff4`](#insn-00befff4) → [`00beff84`](#insn-00beff84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0004`](#insn-00bf0004) → [`00beff84`](#insn-00beff84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0024`](#insn-00bf0024) → [`00beffec`](#insn-00beffec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0038`](#insn-00bf0038) → [`00beffec`](#insn-00beffec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0044`](#insn-00bf0044) → [`00beffec`](#insn-00beffec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0050`](#insn-00bf0050) → [`00bf0138`](#insn-00bf0138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0064`](#insn-00bf0064) → [`00bf0078`](#insn-00bf0078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0074`](#insn-00bf0074) → [`00bf0134`](#insn-00bf0134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0084`](#insn-00bf0084) → [`00bf006c`](#insn-00bf006c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0094`](#insn-00bf0094) → [`00bf006c`](#insn-00bf006c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf009c`](#insn-00bf009c) → [`00bf00bc`](#insn-00bf00bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00ac`](#insn-00bf00ac) → [`00bf00bc`](#insn-00bf00bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00b8`](#insn-00bf00b8) → [`00bf00c4`](#insn-00bf00c4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00cc`](#insn-00bf00cc) → [`00bf006c`](#insn-00bf006c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00d4`](#insn-00bf00d4) → [`00bf00e4`](#insn-00bf00e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00e0`](#insn-00bf00e0) → [`00bf0068`](#insn-00bf0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00f0`](#insn-00bf00f0) → [`00bf0068`](#insn-00bf0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0110`](#insn-00bf0110) → [`00bf00d8`](#insn-00bf00d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0124`](#insn-00bf0124) → [`00bf00d8`](#insn-00bf00d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0130`](#insn-00bf0130) → [`00bf00d8`](#insn-00bf00d8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf013c`](#insn-00bf013c) → [`00bf015c`](#insn-00bf015c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0158`](#insn-00bf0158) → [`00bf0140`](#insn-00bf0140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0170`](#insn-00bf0170) → [`00bf019c`](#insn-00bf019c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0198`](#insn-00bf0198) → [`00bf01c4`](#insn-00bf01c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf01b8`](#insn-00bf01b8) → [`00bf0174`](#insn-00bf0174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf01c0`](#insn-00bf01c0) → [`00bf0188`](#insn-00bf0188) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf01cc`](#insn-00bf01cc) → [`00bf014c`](#insn-00bf014c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf01ec`](#insn-00bf01ec) → [`00bf0150`](#insn-00bf0150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0204`](#insn-00bf0204) → [`00bf0150`](#insn-00bf0150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0214`](#insn-00bf0214) → [`00bf014c`](#insn-00bf014c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf022c`](#insn-00bf022c) → [`00bf0208`](#insn-00bf0208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0230`](#insn-00bf0230) → [`00bf014c`](#insn-00bf014c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beff64`](#insn-00beff64)

~~~json
{
  "source": "00beff64",
  "target": "00bf0144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff74`](#insn-00beff74)

~~~json
{
  "source": "00beff74",
  "target": "00bf0048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff80`](#insn-00beff80)

~~~json
{
  "source": "00beff80",
  "target": "00beff94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff90`](#insn-00beff90)

~~~json
{
  "source": "00beff90",
  "target": "00bf0048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff98`](#insn-00beff98)

~~~json
{
  "source": "00beff98",
  "target": "00beff88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffb4`](#insn-00beffb4)

~~~json
{
  "source": "00beffb4",
  "target": "00beffd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffc8`](#insn-00beffc8)

~~~json
{
  "source": "00beffc8",
  "target": "00beffd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffe4`](#insn-00beffe4)

~~~json
{
  "source": "00beffe4",
  "target": "00befff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffe8`](#insn-00beffe8)

~~~json
{
  "source": "00beffe8",
  "target": "00beff88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befff4`](#insn-00befff4)

~~~json
{
  "source": "00befff4",
  "target": "00beff84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0004`](#insn-00bf0004)

~~~json
{
  "source": "00bf0004",
  "target": "00beff84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0024`](#insn-00bf0024)

~~~json
{
  "source": "00bf0024",
  "target": "00beffec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0038`](#insn-00bf0038)

~~~json
{
  "source": "00bf0038",
  "target": "00beffec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0044`](#insn-00bf0044)

~~~json
{
  "source": "00bf0044",
  "target": "00beffec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0050`](#insn-00bf0050)

~~~json
{
  "source": "00bf0050",
  "target": "00bf0138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0064`](#insn-00bf0064)

~~~json
{
  "source": "00bf0064",
  "target": "00bf0078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0074`](#insn-00bf0074)

~~~json
{
  "source": "00bf0074",
  "target": "00bf0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0084`](#insn-00bf0084)

~~~json
{
  "source": "00bf0084",
  "target": "00bf006c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0094`](#insn-00bf0094)

~~~json
{
  "source": "00bf0094",
  "target": "00bf006c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf009c`](#insn-00bf009c)

~~~json
{
  "source": "00bf009c",
  "target": "00bf00bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00ac`](#insn-00bf00ac)

~~~json
{
  "source": "00bf00ac",
  "target": "00bf00bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00b8`](#insn-00bf00b8)

~~~json
{
  "source": "00bf00b8",
  "target": "00bf00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00cc`](#insn-00bf00cc)

~~~json
{
  "source": "00bf00cc",
  "target": "00bf006c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00d4`](#insn-00bf00d4)

~~~json
{
  "source": "00bf00d4",
  "target": "00bf00e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00e0`](#insn-00bf00e0)

~~~json
{
  "source": "00bf00e0",
  "target": "00bf0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00f0`](#insn-00bf00f0)

~~~json
{
  "source": "00bf00f0",
  "target": "00bf0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0110`](#insn-00bf0110)

~~~json
{
  "source": "00bf0110",
  "target": "00bf00d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0124`](#insn-00bf0124)

~~~json
{
  "source": "00bf0124",
  "target": "00bf00d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0130`](#insn-00bf0130)

~~~json
{
  "source": "00bf0130",
  "target": "00bf00d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf013c`](#insn-00bf013c)

~~~json
{
  "source": "00bf013c",
  "target": "00bf015c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0158`](#insn-00bf0158)

~~~json
{
  "source": "00bf0158",
  "target": "00bf0140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0170`](#insn-00bf0170)

~~~json
{
  "source": "00bf0170",
  "target": "00bf019c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0198`](#insn-00bf0198)

~~~json
{
  "source": "00bf0198",
  "target": "00bf01c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf01b8`](#insn-00bf01b8)

~~~json
{
  "source": "00bf01b8",
  "target": "00bf0174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf01c0`](#insn-00bf01c0)

~~~json
{
  "source": "00bf01c0",
  "target": "00bf0188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf01cc`](#insn-00bf01cc)

~~~json
{
  "source": "00bf01cc",
  "target": "00bf014c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf01ec`](#insn-00bf01ec)

~~~json
{
  "source": "00bf01ec",
  "target": "00bf0150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0204`](#insn-00bf0204)

~~~json
{
  "source": "00bf0204",
  "target": "00bf0150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0214`](#insn-00bf0214)

~~~json
{
  "source": "00bf0214",
  "target": "00bf014c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf022c`](#insn-00bf022c)

~~~json
{
  "source": "00bf022c",
  "target": "00bf0208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0230`](#insn-00bf0230)

~~~json
{
  "source": "00bf0230",
  "target": "00bf014c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
