# 00beddac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0007.md#review-794b357547e73f9899064bb291d43698)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beddac",
  "name": "FUN_00beddac",
  "size": 764,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "aaa133da958f36d16876adb7976b452a55c61b07f0859e80c7ea928f09f87649",
  "source_text_sha256": "aaa133da958f36d16876adb7976b452a55c61b07f0859e80c7ea928f09f87649",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beddac",
        "00bee0a7"
      ]
    ],
    "bytes_sha256": "6003e411dd7b319bad7c92da1a61e481722167449a2e003148513f09196596e2",
    "instruction_count": 191,
    "instruction_bytes": 764,
    "body_bytes": 764,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be6edc](../00be6/00be6edc.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6271 bytes

~~~c

long * FUN_00beddac(long *param_1,long *param_2,long *param_3)

{
  bool bVar1;
  long *plVar2;
  ulong uVar3;
  long lVar4;
  long *plVar5;
  ulong uVar6;
  long lVar7;
  long *plVar8;
  ulong uVar9;
  long *plVar10;
  long *plVar11;
  ulong uVar12;
  long lVar13;
  long lVar14;
  long *plVar15;
  long lVar16;
  
  if (param_1 != param_2) {
    lVar7 = (long)param_2 - (long)param_1 >> 3;
    if (1 < lVar7) {
      uVar9 = lVar7 - 2U >> 1;
      uVar6 = uVar9;
      do {
        if ((long)uVar6 <= (long)uVar9) {
          uVar3 = (uVar6 & 0x1fffffffffffffff) << 1 | 1;
          uVar12 = (uVar6 & 0x1fffffffffffffff) * 2 + 2;
          plVar10 = param_1 + uVar3;
          if ((long)uVar12 < lVar7) {
            lVar16 = *plVar10;
            lVar4 = plVar10[1];
            lVar13 = lVar16;
            if (lVar16 <= lVar4) {
              lVar13 = lVar4;
            }
            plVar11 = plVar10 + 1;
            if (lVar4 <= lVar16) {
              plVar11 = plVar10;
              uVar12 = uVar3;
            }
          }
          else {
            lVar13 = *plVar10;
            plVar11 = plVar10;
            uVar12 = uVar3;
          }
          lVar4 = param_1[uVar6];
          plVar10 = param_1 + uVar6;
          if (lVar4 <= lVar13) {
            do {
              while( true ) {
                plVar8 = plVar11;
                *plVar10 = lVar13;
                if ((long)uVar9 < (long)uVar12) goto LAB_00beddd4;
                uVar3 = uVar12 << 1 | 1;
                uVar12 = uVar12 * 2 + 2;
                plVar5 = param_1 + uVar3;
                plVar10 = plVar8;
                if ((long)uVar12 < lVar7) break;
                lVar13 = *plVar5;
                plVar11 = plVar5;
                uVar12 = uVar3;
                if (lVar13 < lVar4) goto LAB_00beddd4;
              }
              lVar14 = *plVar5;
              lVar16 = plVar5[1];
              lVar13 = lVar14;
              if (lVar14 <= lVar16) {
                lVar13 = lVar16;
              }
              plVar11 = plVar5 + 1;
              if (lVar16 <= lVar14) {
                uVar12 = uVar3;
                plVar11 = plVar5;
              }
            } while (lVar4 <= lVar13);
LAB_00beddd4:
            *plVar8 = lVar4;
          }
        }
        bVar1 = 0 < (long)uVar6;
        uVar6 = uVar6 - 1;
      } while (bVar1);
    }
    plVar10 = param_2;
    if (param_2 != param_3) {
      plVar11 = param_1 + 1;
      plVar8 = param_2;
      do {
        lVar13 = *plVar8;
        if (lVar13 < *param_1) {
          *plVar8 = *param_1;
          *param_1 = lVar13;
          if (1 < lVar7) {
            lVar16 = *plVar11;
            lVar4 = lVar16;
            if ((long)param_2 - (long)param_1 == 0x10) {
              uVar6 = 1;
              plVar10 = plVar11;
            }
            else {
              lVar14 = param_1[2];
              if (lVar16 <= lVar14) {
                lVar4 = lVar14;
              }
              plVar10 = param_1 + 2;
              if (lVar14 <= lVar16) {
                plVar10 = plVar11;
              }
              uVar6 = 1;
              if (lVar16 < lVar14) {
                uVar6 = 2;
              }
            }
            plVar5 = param_1;
            if (lVar13 <= lVar4) {
              do {
                while( true ) {
                  plVar15 = plVar10;
                  *plVar5 = lVar4;
                  if ((long)(lVar7 - 2U >> 1) < (long)uVar6) goto LAB_00bedec8;
                  uVar9 = uVar6 << 1 | 1;
                  uVar6 = uVar6 * 2 + 2;
                  plVar2 = param_1 + uVar9;
                  plVar5 = plVar15;
                  if ((long)uVar6 < lVar7) break;
                  lVar4 = *plVar2;
                  uVar6 = uVar9;
                  plVar10 = plVar2;
                  if (lVar4 < lVar13) goto LAB_00bedec8;
                }
                lVar14 = *plVar2;
                lVar16 = plVar2[1];
                lVar4 = lVar14;
                if (lVar14 <= lVar16) {
                  lVar4 = lVar16;
                }
                plVar10 = plVar2 + 1;
                if (lVar16 <= lVar14) {
                  uVar6 = uVar9;
                  plVar10 = plVar2;
                }
              } while (lVar13 <= lVar4);
LAB_00bedec8:
              *plVar15 = lVar13;
            }
          }
        }
        plVar8 = plVar8 + 1;
        plVar10 = param_3;
      } while (plVar8 != param_3);
    }
    param_3 = plVar10;
    if (1 < lVar7) {
      do {
        lVar13 = *param_1;
        uVar6 = 0;
        plVar10 = param_1;
        do {
          uVar12 = uVar6 << 1 | 1;
          uVar9 = uVar6 * 2 + 2;
          plVar11 = plVar10 + uVar6 + 1;
          if ((long)uVar9 < lVar7) {
            lVar16 = plVar10[uVar6 + 2];
            lVar14 = plVar10[uVar6 + 1];
            lVar4 = lVar14;
            if (lVar14 <= lVar16) {
              lVar4 = lVar16;
            }
            plVar8 = plVar10 + uVar6 + 2;
            uVar6 = uVar9;
            if (lVar16 <= lVar14) {
              plVar8 = plVar11;
              uVar6 = uVar12;
            }
          }
          else {
            lVar4 = *plVar11;
            plVar8 = plVar11;
            uVar6 = uVar12;
          }
          *plVar10 = lVar4;
          plVar10 = plVar8;
        } while ((long)uVar6 <= (long)(lVar7 - 2U >> 1));
        param_2 = param_2 + -1;
        if (plVar8 == param_2) {
          *plVar8 = lVar13;
        }
        else {
          lVar4 = (long)plVar8 + (8 - (long)param_1) >> 3;
          *plVar8 = *param_2;
          *param_2 = lVar13;
          if (1 < lVar4) {
            uVar6 = lVar4 - 2U >> 1;
            lVar13 = *plVar8;
            lVar4 = param_1[uVar6];
            plVar10 = param_1 + uVar6;
            if (lVar4 < lVar13) {
              do {
                plVar11 = plVar10;
                *plVar8 = lVar4;
                if (uVar6 == 0) break;
                uVar6 = uVar6 - 1 >> 1;
                lVar4 = param_1[uVar6];
                plVar8 = plVar11;
                plVar10 = param_1 + uVar6;
              } while (lVar4 < lVar13);
              *plVar11 = lVar13;
            }
          }
        }
        bVar1 = 2 < lVar7;
        lVar7 = lVar7 + -1;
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
<a id="insn-00beddac"></a> `00beddac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beddb0"></a> `00beddb0` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00beddb4"></a> `00beddb4` | `e0 0f 00 54` | b.eq 0x00bedfb0 | `CONDITIONAL_JUMP`
<a id="insn-00beddb8"></a> `00beddb8` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00beddbc"></a> `00beddbc` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00beddc0"></a> `00beddc0` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beddc4"></a> `00beddc4` | `0b 07 00 54` | b.lt 0x00bedea4 | `CONDITIONAL_JUMP`
<a id="insn-00beddc8"></a> `00beddc8` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beddcc"></a> `00beddcc` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00beddd0"></a> `00beddd0` | `05 00 00 14` | b 0x00bedde4 | `UNCONDITIONAL_JUMP`
<a id="insn-00beddd4"></a> `00beddd4` | `0f 02 00 f9` | str x15,[x16] | `FALL_THROUGH`
<a id="insn-00beddd8"></a> `00beddd8` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00bedddc"></a> `00bedddc` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bedde0"></a> `00bedde0` | `2d 06 00 54` | b.le 0x00bedea4 | `CONDITIONAL_JUMP`
<a id="insn-00bedde4"></a> `00bedde4` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bedde8"></a> `00bedde8` | `8b ff ff 54` | b.lt 0x00beddd8 | `CONDITIONAL_JUMP`
<a id="insn-00beddec"></a> `00beddec` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00beddf0"></a> `00beddf0` | `8d f1 7f d3` | ubfiz x13,x12,#0x1,#0x3d | `FALL_THROUGH`
<a id="insn-00beddf4"></a> `00beddf4` | `8e f1 7f b3` | bfm x14,x12,#0x3f,#0x3c | `FALL_THROUGH`
<a id="insn-00beddf8"></a> `00beddf8` | `af 09 00 91` | add x15,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00beddfc"></a> `00beddfc` | `0d 0c 0e 8b` | add x13,x0,x14, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bede00"></a> `00bede00` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00bede04"></a> `00bede04` | `2a 01 00 54` | b.ge 0x00bede28 | `CONDITIONAL_JUMP`
<a id="insn-00bede08"></a> `00bede08` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00bede0c"></a> `00bede0c` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bede10"></a> `00bede10` | `03 8e 40 f8` | ldr x3,[x16, #0x8]! | `FALL_THROUGH`
<a id="insn-00bede14"></a> `00bede14` | `3f 02 03 eb` | cmp x17,x3 | `FALL_THROUGH`
<a id="insn-00bede18"></a> `00bede18` | `31 c2 83 9a` | csel x17,x17,x3,gt | `FALL_THROUGH`
<a id="insn-00bede1c"></a> `00bede1c` | `0d b2 8d 9a` | csel x13,x16,x13,lt | `FALL_THROUGH`
<a id="insn-00bede20"></a> `00bede20` | `ee b1 8e 9a` | csel x14,x15,x14,lt | `FALL_THROUGH`
<a id="insn-00bede24"></a> `00bede24` | `02 00 00 14` | b 0x00bede2c | `UNCONDITIONAL_JUMP`
<a id="insn-00bede28"></a> `00bede28` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bede2c"></a> `00bede2c` | `10 0c 0c 8b` | add x16,x0,x12, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bede30"></a> `00bede30` | `0f 02 40 f9` | ldr x15,[x16] | `FALL_THROUGH`
<a id="insn-00bede34"></a> `00bede34` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bede38"></a> `00bede38` | `6a 01 00 54` | b.ge 0x00bede64 | `CONDITIONAL_JUMP`
<a id="insn-00bede3c"></a> `00bede3c` | `e7 ff ff 17` | b 0x00beddd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bede40"></a> `00bede40` | `e4 03 0d aa` | mov x4,x13 | `FALL_THROUGH`
<a id="insn-00bede44"></a> `00bede44` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bede48"></a> `00bede48` | `85 8c 40 f8` | ldr x5,[x4, #0x8]! | `FALL_THROUGH`
<a id="insn-00bede4c"></a> `00bede4c` | `3f 02 05 eb` | cmp x17,x5 | `FALL_THROUGH`
<a id="insn-00bede50"></a> `00bede50` | `31 c2 85 9a` | csel x17,x17,x5,gt | `FALL_THROUGH`
<a id="insn-00bede54"></a> `00bede54` | `8d b0 8d 9a` | csel x13,x4,x13,lt | `FALL_THROUGH`
<a id="insn-00bede58"></a> `00bede58` | `ce b1 83 9a` | csel x14,x14,x3,lt | `FALL_THROUGH`
<a id="insn-00bede5c"></a> `00bede5c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bede60"></a> `00bede60` | `ab fb ff 54` | b.lt 0x00beddd4 | `CONDITIONAL_JUMP`
<a id="insn-00bede64"></a> `00bede64` | `7f 01 0e eb` | cmp x11,x14 | `FALL_THROUGH`
<a id="insn-00bede68"></a> `00bede68` | `11 02 00 f9` | str x17,[x16] | `FALL_THROUGH`
<a id="insn-00bede6c"></a> `00bede6c` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00bede70"></a> `00bede70` | `2b fb ff 54` | b.lt 0x00beddd4 | `CONDITIONAL_JUMP`
<a id="insn-00bede74"></a> `00bede74` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bede78"></a> `00bede78` | `cd f9 7f d3` | lsl x13,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00bede7c"></a> `00bede7c` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bede80"></a> `00bede80` | `ae 09 00 91` | add x14,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00bede84"></a> `00bede84` | `0d 0c 03 8b` | add x13,x0,x3, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bede88"></a> `00bede88` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00bede8c"></a> `00bede8c` | `ab fd ff 54` | b.lt 0x00bede40 | `CONDITIONAL_JUMP`
<a id="insn-00bede90"></a> `00bede90` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bede94"></a> `00bede94` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00bede98"></a> `00bede98` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bede9c"></a> `00bede9c` | `4a fe ff 54` | b.ge 0x00bede64 | `CONDITIONAL_JUMP`
<a id="insn-00bedea0"></a> `00bedea0` | `cd ff ff 17` | b 0x00beddd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedea4"></a> `00bedea4` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bedea8"></a> `00bedea8` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bedeac"></a> `00bedeac` | `c0 07 00 54` | b.eq 0x00bedfa4 | `CONDITIONAL_JUMP`
<a id="insn-00bedeb0"></a> `00bedeb0` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bedeb4"></a> `00bedeb4` | `0b 20 00 91` | add x11,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bedeb8"></a> `00bedeb8` | `0c 40 00 91` | add x12,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bedebc"></a> `00bedebc` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bedec0"></a> `00bedec0` | `ee 03 01 aa` | mov x14,x1 | `FALL_THROUGH`
<a id="insn-00bedec4"></a> `00bedec4` | `05 00 00 14` | b 0x00beded8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedec8"></a> `00bedec8` | `6f 00 00 f9` | str x15,[x3] | `FALL_THROUGH`
<a id="insn-00bedecc"></a> `00bedecc` | `ce 21 00 91` | add x14,x14,#0x8 | `FALL_THROUGH`
<a id="insn-00beded0"></a> `00beded0` | `df 01 02 eb` | cmp x14,x2 | `FALL_THROUGH`
<a id="insn-00beded4"></a> `00beded4` | `60 06 00 54` | b.eq 0x00bedfa0 | `CONDITIONAL_JUMP`
<a id="insn-00beded8"></a> `00beded8` | `cf 01 40 f9` | ldr x15,[x14] | `FALL_THROUGH`
<a id="insn-00bededc"></a> `00bededc` | `10 00 40 f9` | ldr x16,[x0] | `FALL_THROUGH`
<a id="insn-00bedee0"></a> `00bedee0` | `ff 01 10 eb` | cmp x15,x16 | `FALL_THROUGH`
<a id="insn-00bedee4"></a> `00bedee4` | `4a ff ff 54` | b.ge 0x00bedecc | `CONDITIONAL_JUMP`
<a id="insn-00bedee8"></a> `00bedee8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bedeec"></a> `00bedeec` | `d0 01 00 f9` | str x16,[x14] | `FALL_THROUGH`
<a id="insn-00bedef0"></a> `00bedef0` | `0f 00 00 f9` | str x15,[x0] | `FALL_THROUGH`
<a id="insn-00bedef4"></a> `00bedef4` | `cb fe ff 54` | b.lt 0x00bedecc | `CONDITIONAL_JUMP`
<a id="insn-00bedef8"></a> `00bedef8` | `71 01 40 f9` | ldr x17,[x11] | `FALL_THROUGH`
<a id="insn-00bedefc"></a> `00bedefc` | `3f 41 00 f1` | cmp x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bedf00"></a> `00bedf00` | `c1 00 00 54` | b.ne 0x00bedf18 | `CONDITIONAL_JUMP`
<a id="insn-00bedf04"></a> `00bedf04` | `f0 03 0b aa` | mov x16,x11 | `FALL_THROUGH`
<a id="insn-00bedf08"></a> `00bedf08` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00bedf0c"></a> `00bedf0c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bedf10"></a> `00bedf10` | `eb fd ff 54` | b.lt 0x00bedecc | `CONDITIONAL_JUMP`
<a id="insn-00bedf14"></a> `00bedf14` | `08 00 00 14` | b 0x00bedf34 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedf18"></a> `00bedf18` | `90 01 40 f9` | ldr x16,[x12] | `FALL_THROUGH`
<a id="insn-00bedf1c"></a> `00bedf1c` | `3f 02 10 eb` | cmp x17,x16 | `FALL_THROUGH`
<a id="insn-00bedf20"></a> `00bedf20` | `31 c2 90 9a` | csel x17,x17,x16,gt | `FALL_THROUGH`
<a id="insn-00bedf24"></a> `00bedf24` | `90 b1 8b 9a` | csel x16,x12,x11,lt | `FALL_THROUGH`
<a id="insn-00bedf28"></a> `00bedf28` | `a4 a5 8d 9a` | cinc x4,x13,lt | `FALL_THROUGH`
<a id="insn-00bedf2c"></a> `00bedf2c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bedf30"></a> `00bedf30` | `eb fc ff 54` | b.lt 0x00bedecc | `CONDITIONAL_JUMP`
<a id="insn-00bedf34"></a> `00bedf34` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00bedf38"></a> `00bedf38` | `0a 00 00 14` | b 0x00bedf60 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedf3c"></a> `00bedf3c` | `e6 03 10 aa` | mov x6,x16 | `FALL_THROUGH`
<a id="insn-00bedf40"></a> `00bedf40` | `11 02 40 f9` | ldr x17,[x16] | `FALL_THROUGH`
<a id="insn-00bedf44"></a> `00bedf44` | `c7 8c 40 f8` | ldr x7,[x6, #0x8]! | `FALL_THROUGH`
<a id="insn-00bedf48"></a> `00bedf48` | `3f 02 07 eb` | cmp x17,x7 | `FALL_THROUGH`
<a id="insn-00bedf4c"></a> `00bedf4c` | `31 c2 87 9a` | csel x17,x17,x7,gt | `FALL_THROUGH`
<a id="insn-00bedf50"></a> `00bedf50` | `d0 b0 90 9a` | csel x16,x6,x16,lt | `FALL_THROUGH`
<a id="insn-00bedf54"></a> `00bedf54` | `84 b0 85 9a` | csel x4,x4,x5,lt | `FALL_THROUGH`
<a id="insn-00bedf58"></a> `00bedf58` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bedf5c"></a> `00bedf5c` | `6b fb ff 54` | b.lt 0x00bedec8 | `CONDITIONAL_JUMP`
<a id="insn-00bedf60"></a> `00bedf60` | `5f 01 04 eb` | cmp x10,x4 | `FALL_THROUGH`
<a id="insn-00bedf64"></a> `00bedf64` | `71 00 00 f9` | str x17,[x3] | `FALL_THROUGH`
<a id="insn-00bedf68"></a> `00bedf68` | `e3 03 10 aa` | mov x3,x16 | `FALL_THROUGH`
<a id="insn-00bedf6c"></a> `00bedf6c` | `eb fa ff 54` | b.lt 0x00bedec8 | `CONDITIONAL_JUMP`
<a id="insn-00bedf70"></a> `00bedf70` | `25 00 80 52` | mov w5,#0x1 | `FALL_THROUGH`
<a id="insn-00bedf74"></a> `00bedf74` | `90 f8 7f d3` | lsl x16,x4,#0x1 | `FALL_THROUGH`
<a id="insn-00bedf78"></a> `00bedf78` | `85 f8 7f b3` | bfm x5,x4,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bedf7c"></a> `00bedf7c` | `04 0a 00 91` | add x4,x16,#0x2 | `FALL_THROUGH`
<a id="insn-00bedf80"></a> `00bedf80` | `10 0c 05 8b` | add x16,x0,x5, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bedf84"></a> `00bedf84` | `9f 00 08 eb` | cmp x4,x8 | `FALL_THROUGH`
<a id="insn-00bedf88"></a> `00bedf88` | `ab fd ff 54` | b.lt 0x00bedf3c | `CONDITIONAL_JUMP`
<a id="insn-00bedf8c"></a> `00bedf8c` | `11 02 40 f9` | ldr x17,[x16] | `FALL_THROUGH`
<a id="insn-00bedf90"></a> `00bedf90` | `e4 03 05 aa` | mov x4,x5 | `FALL_THROUGH`
<a id="insn-00bedf94"></a> `00bedf94` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bedf98"></a> `00bedf98` | `4a fe ff 54` | b.ge 0x00bedf60 | `CONDITIONAL_JUMP`
<a id="insn-00bedf9c"></a> `00bedf9c` | `cb ff ff 17` | b 0x00bedec8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedfa0"></a> `00bedfa0` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bedfa4"></a> `00bedfa4` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bedfa8"></a> `00bedfa8` | `0a 01 00 54` | b.ge 0x00bedfc8 | `CONDITIONAL_JUMP`
<a id="insn-00bedfac"></a> `00bedfac` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00bedfb0"></a> `00bedfb0` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00bedfb4"></a> `00bedfb4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bedfb8"></a> `00bedfb8` | `2a 01 00 f9` | str x10,[x9] | `FALL_THROUGH`
<a id="insn-00bedfbc"></a> `00bedfbc` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bedfc0"></a> `00bedfc0` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bedfc4"></a> `00bedfc4` | `4d ff ff 54` | b.le 0x00bedfac | `CONDITIONAL_JUMP`
<a id="insn-00bedfc8"></a> `00bedfc8` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bedfcc"></a> `00bedfcc` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00bedfd0"></a> `00bedfd0` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00bedfd4"></a> `00bedfd4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bedfd8"></a> `00bedfd8` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00bedfdc"></a> `00bedfdc` | `0b 00 00 14` | b 0x00bee008 | `UNCONDITIONAL_JUMP`
<a id="insn-00bedfe0"></a> `00bedfe0` | `0d 0e 41 f8` | ldr x13,[x16, #0x10]! | `FALL_THROUGH`
<a id="insn-00bedfe4"></a> `00bedfe4` | `0f 82 5f f8` | ldur x15,[x16, #-0x8] | `FALL_THROUGH`
<a id="insn-00bedfe8"></a> `00bedfe8` | `ff 01 0d eb` | cmp x15,x13 | `FALL_THROUGH`
<a id="insn-00bedfec"></a> `00bedfec` | `ef c1 8d 9a` | csel x15,x15,x13,gt | `FALL_THROUGH`
<a id="insn-00bedff0"></a> `00bedff0` | `09 b2 89 9a` | csel x9,x16,x9,lt | `FALL_THROUGH`
<a id="insn-00bedff4"></a> `00bedff4` | `2d b2 8e 9a` | csel x13,x17,x14,lt | `FALL_THROUGH`
<a id="insn-00bedff8"></a> `00bedff8` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bedffc"></a> `00bedffc` | `8f 01 00 f9` | str x15,[x12] | `FALL_THROUGH`
<a id="insn-00bee000"></a> `00bee000` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00bee004"></a> `00bee004` | `8c 01 00 54` | b.gt 0x00bee034 | `CONDITIONAL_JUMP`
<a id="insn-00bee008"></a> `00bee008` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bee00c"></a> `00bee00c` | `90 0d 0d 8b` | add x16,x12,x13, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bee010"></a> `00bee010` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bee014"></a> `00bee014` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bee018"></a> `00bee018` | `31 09 00 91` | add x17,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bee01c"></a> `00bee01c` | `09 22 00 91` | add x9,x16,#0x8 | `FALL_THROUGH`
<a id="insn-00bee020"></a> `00bee020` | `3f 02 08 eb` | cmp x17,x8 | `FALL_THROUGH`
<a id="insn-00bee024"></a> `00bee024` | `eb fd ff 54` | b.lt 0x00bedfe0 | `CONDITIONAL_JUMP`
<a id="insn-00bee028"></a> `00bee028` | `2f 01 40 f9` | ldr x15,[x9] | `FALL_THROUGH`
<a id="insn-00bee02c"></a> `00bee02c` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00bee030"></a> `00bee030` | `f2 ff ff 17` | b 0x00bedff8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bee034"></a> `00bee034` | `21 20 00 d1` | sub x1,x1,#0x8 | `FALL_THROUGH`
<a id="insn-00bee038"></a> `00bee038` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00bee03c"></a> `00bee03c` | `e0 fb ff 54` | b.eq 0x00bedfb8 | `CONDITIONAL_JUMP`
<a id="insn-00bee040"></a> `00bee040` | `2b 01 00 cb` | sub x11,x9,x0 | `FALL_THROUGH`
<a id="insn-00bee044"></a> `00bee044` | `2c 00 40 f9` | ldr x12,[x1] | `FALL_THROUGH`
<a id="insn-00bee048"></a> `00bee048` | `6b 21 00 91` | add x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bee04c"></a> `00bee04c` | `6b fd 43 93` | asr x11,x11,#0x3 | `FALL_THROUGH`
<a id="insn-00bee050"></a> `00bee050` | `2c 01 00 f9` | str x12,[x9] | `FALL_THROUGH`
<a id="insn-00bee054"></a> `00bee054` | `2a 00 00 f9` | str x10,[x1] | `FALL_THROUGH`
<a id="insn-00bee058"></a> `00bee058` | `6b 09 00 f1` | subs x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00bee05c"></a> `00bee05c` | `0b fb ff 54` | b.lt 0x00bedfbc | `CONDITIONAL_JUMP`
<a id="insn-00bee060"></a> `00bee060` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bee064"></a> `00bee064` | `2b 01 40 f9` | ldr x11,[x9] | `FALL_THROUGH`
<a id="insn-00bee068"></a> `00bee068` | `0c 0c 0a 8b` | add x12,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bee06c"></a> `00bee06c` | `8d 01 40 f9` | ldr x13,[x12] | `FALL_THROUGH`
<a id="insn-00bee070"></a> `00bee070` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bee074"></a> `00bee074` | `4a fa ff 54` | b.ge 0x00bedfbc | `CONDITIONAL_JUMP`
<a id="insn-00bee078"></a> `00bee078` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00bee07c"></a> `00bee07c` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00bee080"></a> `00bee080` | `cd 01 00 f9` | str x13,[x14] | `FALL_THROUGH`
<a id="insn-00bee084"></a> `00bee084` | `ea 00 00 b4` | cbz x10,0x00bee0a0 | `CONDITIONAL_JUMP`
<a id="insn-00bee088"></a> `00bee088` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bee08c"></a> `00bee08c` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bee090"></a> `00bee090` | `0c 0c 0a 8b` | add x12,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bee094"></a> `00bee094` | `8d 01 40 f9` | ldr x13,[x12] | `FALL_THROUGH`
<a id="insn-00bee098"></a> `00bee098` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bee09c"></a> `00bee09c` | `eb fe ff 54` | b.lt 0x00bee078 | `CONDITIONAL_JUMP`
<a id="insn-00bee0a0"></a> `00bee0a0` | `2b 01 00 f9` | str x11,[x9] | `FALL_THROUGH`
<a id="insn-00bee0a4"></a> `00bee0a4` | `c6 ff ff 17` | b 0x00bedfbc | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00beddac`](#insn-00beddac) 範囲 `[['00beddac', '00beddb7']]`
  - `CONDITIONAL_JUMP` [`00beddb4`](#insn-00beddb4) → [`00bedfb0`](#insn-00bedfb0)
  - `FALL_THROUGH` [`00beddb4`](#insn-00beddb4) → [`00beddb8`](#insn-00beddb8)
- ブロック [`00beddb8`](#insn-00beddb8) 範囲 `[['00beddb8', '00beddc7']]`
  - `CONDITIONAL_JUMP` [`00beddc4`](#insn-00beddc4) → [`00bedea4`](#insn-00bedea4)
  - `FALL_THROUGH` [`00beddc4`](#insn-00beddc4) → [`00beddc8`](#insn-00beddc8)
- ブロック [`00beddc8`](#insn-00beddc8) 範囲 `[['00beddc8', '00beddd3']]`
  - `UNCONDITIONAL_JUMP` [`00beddd0`](#insn-00beddd0) → [`00bedde4`](#insn-00bedde4)
- ブロック [`00beddd4`](#insn-00beddd4) 範囲 `[['00beddd4', '00beddd7']]`
  - `FALL_THROUGH` [`00beddd4`](#insn-00beddd4) → [`00beddd8`](#insn-00beddd8)
- ブロック [`00beddd8`](#insn-00beddd8) 範囲 `[['00beddd8', '00bedde3']]`
  - `CONDITIONAL_JUMP` [`00bedde0`](#insn-00bedde0) → [`00bedea4`](#insn-00bedea4)
  - `FALL_THROUGH` [`00bedde0`](#insn-00bedde0) → [`00bedde4`](#insn-00bedde4)
- ブロック [`00bedde4`](#insn-00bedde4) 範囲 `[['00bedde4', '00beddeb']]`
  - `CONDITIONAL_JUMP` [`00bedde8`](#insn-00bedde8) → [`00beddd8`](#insn-00beddd8)
  - `FALL_THROUGH` [`00bedde8`](#insn-00bedde8) → [`00beddec`](#insn-00beddec)
- ブロック [`00beddec`](#insn-00beddec) 範囲 `[['00beddec', '00bede07']]`
  - `CONDITIONAL_JUMP` [`00bede04`](#insn-00bede04) → [`00bede28`](#insn-00bede28)
  - `FALL_THROUGH` [`00bede04`](#insn-00bede04) → [`00bede08`](#insn-00bede08)
- ブロック [`00bede08`](#insn-00bede08) 範囲 `[['00bede08', '00bede27']]`
  - `UNCONDITIONAL_JUMP` [`00bede24`](#insn-00bede24) → [`00bede2c`](#insn-00bede2c)
- ブロック [`00bede28`](#insn-00bede28) 範囲 `[['00bede28', '00bede2b']]`
  - `FALL_THROUGH` [`00bede28`](#insn-00bede28) → [`00bede2c`](#insn-00bede2c)
- ブロック [`00bede2c`](#insn-00bede2c) 範囲 `[['00bede2c', '00bede3b']]`
  - `CONDITIONAL_JUMP` [`00bede38`](#insn-00bede38) → [`00bede64`](#insn-00bede64)
  - `FALL_THROUGH` [`00bede38`](#insn-00bede38) → [`00bede3c`](#insn-00bede3c)
- ブロック [`00bede3c`](#insn-00bede3c) 範囲 `[['00bede3c', '00bede3f']]`
  - `UNCONDITIONAL_JUMP` [`00bede3c`](#insn-00bede3c) → [`00beddd8`](#insn-00beddd8)
- ブロック [`00bede40`](#insn-00bede40) 範囲 `[['00bede40', '00bede63']]`
  - `CONDITIONAL_JUMP` [`00bede60`](#insn-00bede60) → [`00beddd4`](#insn-00beddd4)
  - `FALL_THROUGH` [`00bede60`](#insn-00bede60) → [`00bede64`](#insn-00bede64)
- ブロック [`00bede64`](#insn-00bede64) 範囲 `[['00bede64', '00bede73']]`
  - `CONDITIONAL_JUMP` [`00bede70`](#insn-00bede70) → [`00beddd4`](#insn-00beddd4)
  - `FALL_THROUGH` [`00bede70`](#insn-00bede70) → [`00bede74`](#insn-00bede74)
- ブロック [`00bede74`](#insn-00bede74) 範囲 `[['00bede74', '00bede8f']]`
  - `CONDITIONAL_JUMP` [`00bede8c`](#insn-00bede8c) → [`00bede40`](#insn-00bede40)
  - `FALL_THROUGH` [`00bede8c`](#insn-00bede8c) → [`00bede90`](#insn-00bede90)
- ブロック [`00bede90`](#insn-00bede90) 範囲 `[['00bede90', '00bede9f']]`
  - `CONDITIONAL_JUMP` [`00bede9c`](#insn-00bede9c) → [`00bede64`](#insn-00bede64)
  - `FALL_THROUGH` [`00bede9c`](#insn-00bede9c) → [`00bedea0`](#insn-00bedea0)
- ブロック [`00bedea0`](#insn-00bedea0) 範囲 `[['00bedea0', '00bedea3']]`
  - `UNCONDITIONAL_JUMP` [`00bedea0`](#insn-00bedea0) → [`00beddd4`](#insn-00beddd4)
- ブロック [`00bedea4`](#insn-00bedea4) 範囲 `[['00bedea4', '00bedeaf']]`
  - `CONDITIONAL_JUMP` [`00bedeac`](#insn-00bedeac) → [`00bedfa4`](#insn-00bedfa4)
  - `FALL_THROUGH` [`00bedeac`](#insn-00bedeac) → [`00bedeb0`](#insn-00bedeb0)
- ブロック [`00bedeb0`](#insn-00bedeb0) 範囲 `[['00bedeb0', '00bedec7']]`
  - `UNCONDITIONAL_JUMP` [`00bedec4`](#insn-00bedec4) → [`00beded8`](#insn-00beded8)
- ブロック [`00bedec8`](#insn-00bedec8) 範囲 `[['00bedec8', '00bedecb']]`
  - `FALL_THROUGH` [`00bedec8`](#insn-00bedec8) → [`00bedecc`](#insn-00bedecc)
- ブロック [`00bedecc`](#insn-00bedecc) 範囲 `[['00bedecc', '00beded7']]`
  - `CONDITIONAL_JUMP` [`00beded4`](#insn-00beded4) → [`00bedfa0`](#insn-00bedfa0)
  - `FALL_THROUGH` [`00beded4`](#insn-00beded4) → [`00beded8`](#insn-00beded8)
- ブロック [`00beded8`](#insn-00beded8) 範囲 `[['00beded8', '00bedee7']]`
  - `CONDITIONAL_JUMP` [`00bedee4`](#insn-00bedee4) → [`00bedecc`](#insn-00bedecc)
  - `FALL_THROUGH` [`00bedee4`](#insn-00bedee4) → [`00bedee8`](#insn-00bedee8)
- ブロック [`00bedee8`](#insn-00bedee8) 範囲 `[['00bedee8', '00bedef7']]`
  - `CONDITIONAL_JUMP` [`00bedef4`](#insn-00bedef4) → [`00bedecc`](#insn-00bedecc)
  - `FALL_THROUGH` [`00bedef4`](#insn-00bedef4) → [`00bedef8`](#insn-00bedef8)
- ブロック [`00bedef8`](#insn-00bedef8) 範囲 `[['00bedef8', '00bedf03']]`
  - `CONDITIONAL_JUMP` [`00bedf00`](#insn-00bedf00) → [`00bedf18`](#insn-00bedf18)
  - `FALL_THROUGH` [`00bedf00`](#insn-00bedf00) → [`00bedf04`](#insn-00bedf04)
- ブロック [`00bedf04`](#insn-00bedf04) 範囲 `[['00bedf04', '00bedf13']]`
  - `CONDITIONAL_JUMP` [`00bedf10`](#insn-00bedf10) → [`00bedecc`](#insn-00bedecc)
  - `FALL_THROUGH` [`00bedf10`](#insn-00bedf10) → [`00bedf14`](#insn-00bedf14)
- ブロック [`00bedf14`](#insn-00bedf14) 範囲 `[['00bedf14', '00bedf17']]`
  - `UNCONDITIONAL_JUMP` [`00bedf14`](#insn-00bedf14) → [`00bedf34`](#insn-00bedf34)
- ブロック [`00bedf18`](#insn-00bedf18) 範囲 `[['00bedf18', '00bedf33']]`
  - `CONDITIONAL_JUMP` [`00bedf30`](#insn-00bedf30) → [`00bedecc`](#insn-00bedecc)
  - `FALL_THROUGH` [`00bedf30`](#insn-00bedf30) → [`00bedf34`](#insn-00bedf34)
- ブロック [`00bedf34`](#insn-00bedf34) 範囲 `[['00bedf34', '00bedf3b']]`
  - `UNCONDITIONAL_JUMP` [`00bedf38`](#insn-00bedf38) → [`00bedf60`](#insn-00bedf60)
- ブロック [`00bedf3c`](#insn-00bedf3c) 範囲 `[['00bedf3c', '00bedf5f']]`
  - `CONDITIONAL_JUMP` [`00bedf5c`](#insn-00bedf5c) → [`00bedec8`](#insn-00bedec8)
  - `FALL_THROUGH` [`00bedf5c`](#insn-00bedf5c) → [`00bedf60`](#insn-00bedf60)
- ブロック [`00bedf60`](#insn-00bedf60) 範囲 `[['00bedf60', '00bedf6f']]`
  - `CONDITIONAL_JUMP` [`00bedf6c`](#insn-00bedf6c) → [`00bedec8`](#insn-00bedec8)
  - `FALL_THROUGH` [`00bedf6c`](#insn-00bedf6c) → [`00bedf70`](#insn-00bedf70)
- ブロック [`00bedf70`](#insn-00bedf70) 範囲 `[['00bedf70', '00bedf8b']]`
  - `CONDITIONAL_JUMP` [`00bedf88`](#insn-00bedf88) → [`00bedf3c`](#insn-00bedf3c)
  - `FALL_THROUGH` [`00bedf88`](#insn-00bedf88) → [`00bedf8c`](#insn-00bedf8c)
- ブロック [`00bedf8c`](#insn-00bedf8c) 範囲 `[['00bedf8c', '00bedf9b']]`
  - `CONDITIONAL_JUMP` [`00bedf98`](#insn-00bedf98) → [`00bedf60`](#insn-00bedf60)
  - `FALL_THROUGH` [`00bedf98`](#insn-00bedf98) → [`00bedf9c`](#insn-00bedf9c)
- ブロック [`00bedf9c`](#insn-00bedf9c) 範囲 `[['00bedf9c', '00bedf9f']]`
  - `UNCONDITIONAL_JUMP` [`00bedf9c`](#insn-00bedf9c) → [`00bedec8`](#insn-00bedec8)
- ブロック [`00bedfa0`](#insn-00bedfa0) 範囲 `[['00bedfa0', '00bedfa3']]`
  - `FALL_THROUGH` [`00bedfa0`](#insn-00bedfa0) → [`00bedfa4`](#insn-00bedfa4)
- ブロック [`00bedfa4`](#insn-00bedfa4) 範囲 `[['00bedfa4', '00bedfab']]`
  - `CONDITIONAL_JUMP` [`00bedfa8`](#insn-00bedfa8) → [`00bedfc8`](#insn-00bedfc8)
  - `FALL_THROUGH` [`00bedfa8`](#insn-00bedfa8) → [`00bedfac`](#insn-00bedfac)
- ブロック [`00bedfac`](#insn-00bedfac) 範囲 `[['00bedfac', '00bedfaf']]`
  - `FALL_THROUGH` [`00bedfac`](#insn-00bedfac) → [`00bedfb0`](#insn-00bedfb0)
- ブロック [`00bedfb0`](#insn-00bedfb0) 範囲 `[['00bedfb0', '00bedfb7']]`
- ブロック [`00bedfb8`](#insn-00bedfb8) 範囲 `[['00bedfb8', '00bedfbb']]`
  - `FALL_THROUGH` [`00bedfb8`](#insn-00bedfb8) → [`00bedfbc`](#insn-00bedfbc)
- ブロック [`00bedfbc`](#insn-00bedfbc) 範囲 `[['00bedfbc', '00bedfc7']]`
  - `CONDITIONAL_JUMP` [`00bedfc4`](#insn-00bedfc4) → [`00bedfac`](#insn-00bedfac)
  - `FALL_THROUGH` [`00bedfc4`](#insn-00bedfc4) → [`00bedfc8`](#insn-00bedfc8)
- ブロック [`00bedfc8`](#insn-00bedfc8) 範囲 `[['00bedfc8', '00bedfdf']]`
  - `UNCONDITIONAL_JUMP` [`00bedfdc`](#insn-00bedfdc) → [`00bee008`](#insn-00bee008)
- ブロック [`00bedfe0`](#insn-00bedfe0) 範囲 `[['00bedfe0', '00bedff7']]`
  - `FALL_THROUGH` [`00bedff4`](#insn-00bedff4) → [`00bedff8`](#insn-00bedff8)
- ブロック [`00bedff8`](#insn-00bedff8) 範囲 `[['00bedff8', '00bee007']]`
  - `CONDITIONAL_JUMP` [`00bee004`](#insn-00bee004) → [`00bee034`](#insn-00bee034)
  - `FALL_THROUGH` [`00bee004`](#insn-00bee004) → [`00bee008`](#insn-00bee008)
- ブロック [`00bee008`](#insn-00bee008) 範囲 `[['00bee008', '00bee027']]`
  - `CONDITIONAL_JUMP` [`00bee024`](#insn-00bee024) → [`00bedfe0`](#insn-00bedfe0)
  - `FALL_THROUGH` [`00bee024`](#insn-00bee024) → [`00bee028`](#insn-00bee028)
- ブロック [`00bee028`](#insn-00bee028) 範囲 `[['00bee028', '00bee033']]`
  - `UNCONDITIONAL_JUMP` [`00bee030`](#insn-00bee030) → [`00bedff8`](#insn-00bedff8)
- ブロック [`00bee034`](#insn-00bee034) 範囲 `[['00bee034', '00bee03f']]`
  - `CONDITIONAL_JUMP` [`00bee03c`](#insn-00bee03c) → [`00bedfb8`](#insn-00bedfb8)
  - `FALL_THROUGH` [`00bee03c`](#insn-00bee03c) → [`00bee040`](#insn-00bee040)
- ブロック [`00bee040`](#insn-00bee040) 範囲 `[['00bee040', '00bee05f']]`
  - `CONDITIONAL_JUMP` [`00bee05c`](#insn-00bee05c) → [`00bedfbc`](#insn-00bedfbc)
  - `FALL_THROUGH` [`00bee05c`](#insn-00bee05c) → [`00bee060`](#insn-00bee060)
- ブロック [`00bee060`](#insn-00bee060) 範囲 `[['00bee060', '00bee077']]`
  - `CONDITIONAL_JUMP` [`00bee074`](#insn-00bee074) → [`00bedfbc`](#insn-00bedfbc)
  - `FALL_THROUGH` [`00bee074`](#insn-00bee074) → [`00bee078`](#insn-00bee078)
- ブロック [`00bee078`](#insn-00bee078) 範囲 `[['00bee078', '00bee087']]`
  - `CONDITIONAL_JUMP` [`00bee084`](#insn-00bee084) → [`00bee0a0`](#insn-00bee0a0)
  - `FALL_THROUGH` [`00bee084`](#insn-00bee084) → [`00bee088`](#insn-00bee088)
- ブロック [`00bee088`](#insn-00bee088) 範囲 `[['00bee088', '00bee09f']]`
  - `CONDITIONAL_JUMP` [`00bee09c`](#insn-00bee09c) → [`00bee078`](#insn-00bee078)
  - `FALL_THROUGH` [`00bee09c`](#insn-00bee09c) → [`00bee0a0`](#insn-00bee0a0)
- ブロック [`00bee0a0`](#insn-00bee0a0) 範囲 `[['00bee0a0', '00bee0a7']]`
  - `UNCONDITIONAL_JUMP` [`00bee0a4`](#insn-00bee0a4) → [`00bedfbc`](#insn-00bedfbc)

## 命令位置別の参照

- [`00beddb4`](#insn-00beddb4) → [`00bedfb0`](#insn-00bedfb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beddc4`](#insn-00beddc4) → [`00bedea4`](#insn-00bedea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beddd0`](#insn-00beddd0) → [`00bedde4`](#insn-00bedde4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedde0`](#insn-00bedde0) → [`00bedea4`](#insn-00bedea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedde8`](#insn-00bedde8) → [`00beddd8`](#insn-00beddd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede04`](#insn-00bede04) → [`00bede28`](#insn-00bede28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede24`](#insn-00bede24) → [`00bede2c`](#insn-00bede2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede38`](#insn-00bede38) → [`00bede64`](#insn-00bede64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede3c`](#insn-00bede3c) → [`00beddd8`](#insn-00beddd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede60`](#insn-00bede60) → [`00beddd4`](#insn-00beddd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede70`](#insn-00bede70) → [`00beddd4`](#insn-00beddd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede8c`](#insn-00bede8c) → [`00bede40`](#insn-00bede40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bede9c`](#insn-00bede9c) → [`00bede64`](#insn-00bede64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedea0`](#insn-00bedea0) → [`00beddd4`](#insn-00beddd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedeac`](#insn-00bedeac) → [`00bedfa4`](#insn-00bedfa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedec4`](#insn-00bedec4) → [`00beded8`](#insn-00beded8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beded4`](#insn-00beded4) → [`00bedfa0`](#insn-00bedfa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedee4`](#insn-00bedee4) → [`00bedecc`](#insn-00bedecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedef4`](#insn-00bedef4) → [`00bedecc`](#insn-00bedecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf00`](#insn-00bedf00) → [`00bedf18`](#insn-00bedf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf10`](#insn-00bedf10) → [`00bedecc`](#insn-00bedecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf14`](#insn-00bedf14) → [`00bedf34`](#insn-00bedf34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf30`](#insn-00bedf30) → [`00bedecc`](#insn-00bedecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf38`](#insn-00bedf38) → [`00bedf60`](#insn-00bedf60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf5c`](#insn-00bedf5c) → [`00bedec8`](#insn-00bedec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf6c`](#insn-00bedf6c) → [`00bedec8`](#insn-00bedec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf88`](#insn-00bedf88) → [`00bedf3c`](#insn-00bedf3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf98`](#insn-00bedf98) → [`00bedf60`](#insn-00bedf60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedf9c`](#insn-00bedf9c) → [`00bedec8`](#insn-00bedec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedfa8`](#insn-00bedfa8) → [`00bedfc8`](#insn-00bedfc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedfc4`](#insn-00bedfc4) → [`00bedfac`](#insn-00bedfac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bedfdc`](#insn-00bedfdc) → [`00bee008`](#insn-00bee008) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee004`](#insn-00bee004) → [`00bee034`](#insn-00bee034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee024`](#insn-00bee024) → [`00bedfe0`](#insn-00bedfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee030`](#insn-00bee030) → [`00bedff8`](#insn-00bedff8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee03c`](#insn-00bee03c) → [`00bedfb8`](#insn-00bedfb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee05c`](#insn-00bee05c) → [`00bedfbc`](#insn-00bedfbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee074`](#insn-00bee074) → [`00bedfbc`](#insn-00bedfbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee084`](#insn-00bee084) → [`00bee0a0`](#insn-00bee0a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee09c`](#insn-00bee09c) → [`00bee078`](#insn-00bee078) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bee0a4`](#insn-00bee0a4) → [`00bedfbc`](#insn-00bedfbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beddb4`](#insn-00beddb4)

~~~json
{
  "source": "00beddb4",
  "target": "00bedfb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beddc4`](#insn-00beddc4)

~~~json
{
  "source": "00beddc4",
  "target": "00bedea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beddd0`](#insn-00beddd0)

~~~json
{
  "source": "00beddd0",
  "target": "00bedde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedde0`](#insn-00bedde0)

~~~json
{
  "source": "00bedde0",
  "target": "00bedea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedde8`](#insn-00bedde8)

~~~json
{
  "source": "00bedde8",
  "target": "00beddd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede04`](#insn-00bede04)

~~~json
{
  "source": "00bede04",
  "target": "00bede28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede24`](#insn-00bede24)

~~~json
{
  "source": "00bede24",
  "target": "00bede2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede38`](#insn-00bede38)

~~~json
{
  "source": "00bede38",
  "target": "00bede64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede3c`](#insn-00bede3c)

~~~json
{
  "source": "00bede3c",
  "target": "00beddd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede60`](#insn-00bede60)

~~~json
{
  "source": "00bede60",
  "target": "00beddd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede70`](#insn-00bede70)

~~~json
{
  "source": "00bede70",
  "target": "00beddd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede8c`](#insn-00bede8c)

~~~json
{
  "source": "00bede8c",
  "target": "00bede40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bede9c`](#insn-00bede9c)

~~~json
{
  "source": "00bede9c",
  "target": "00bede64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedea0`](#insn-00bedea0)

~~~json
{
  "source": "00bedea0",
  "target": "00beddd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedeac`](#insn-00bedeac)

~~~json
{
  "source": "00bedeac",
  "target": "00bedfa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedec4`](#insn-00bedec4)

~~~json
{
  "source": "00bedec4",
  "target": "00beded8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beded4`](#insn-00beded4)

~~~json
{
  "source": "00beded4",
  "target": "00bedfa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedee4`](#insn-00bedee4)

~~~json
{
  "source": "00bedee4",
  "target": "00bedecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedef4`](#insn-00bedef4)

~~~json
{
  "source": "00bedef4",
  "target": "00bedecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf00`](#insn-00bedf00)

~~~json
{
  "source": "00bedf00",
  "target": "00bedf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf10`](#insn-00bedf10)

~~~json
{
  "source": "00bedf10",
  "target": "00bedecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf14`](#insn-00bedf14)

~~~json
{
  "source": "00bedf14",
  "target": "00bedf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf30`](#insn-00bedf30)

~~~json
{
  "source": "00bedf30",
  "target": "00bedecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf38`](#insn-00bedf38)

~~~json
{
  "source": "00bedf38",
  "target": "00bedf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf5c`](#insn-00bedf5c)

~~~json
{
  "source": "00bedf5c",
  "target": "00bedec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf6c`](#insn-00bedf6c)

~~~json
{
  "source": "00bedf6c",
  "target": "00bedec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf88`](#insn-00bedf88)

~~~json
{
  "source": "00bedf88",
  "target": "00bedf3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf98`](#insn-00bedf98)

~~~json
{
  "source": "00bedf98",
  "target": "00bedf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedf9c`](#insn-00bedf9c)

~~~json
{
  "source": "00bedf9c",
  "target": "00bedec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedfa8`](#insn-00bedfa8)

~~~json
{
  "source": "00bedfa8",
  "target": "00bedfc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedfc4`](#insn-00bedfc4)

~~~json
{
  "source": "00bedfc4",
  "target": "00bedfac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bedfdc`](#insn-00bedfdc)

~~~json
{
  "source": "00bedfdc",
  "target": "00bee008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee004`](#insn-00bee004)

~~~json
{
  "source": "00bee004",
  "target": "00bee034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee024`](#insn-00bee024)

~~~json
{
  "source": "00bee024",
  "target": "00bedfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee030`](#insn-00bee030)

~~~json
{
  "source": "00bee030",
  "target": "00bedff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee03c`](#insn-00bee03c)

~~~json
{
  "source": "00bee03c",
  "target": "00bedfb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee05c`](#insn-00bee05c)

~~~json
{
  "source": "00bee05c",
  "target": "00bedfbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee074`](#insn-00bee074)

~~~json
{
  "source": "00bee074",
  "target": "00bedfbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee084`](#insn-00bee084)

~~~json
{
  "source": "00bee084",
  "target": "00bee0a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee09c`](#insn-00bee09c)

~~~json
{
  "source": "00bee09c",
  "target": "00bee078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bee0a4`](#insn-00bee0a4)

~~~json
{
  "source": "00bee0a4",
  "target": "00bedfbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
