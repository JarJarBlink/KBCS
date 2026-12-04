# 00beade0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0006.md#review-fdd5653bd54a4fbcc358721fae8d218a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beade0",
  "name": "FUN_00beade0",
  "size": 764,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1894429a7f26ad86e1f9af04bd53462bc715a4ec19e0355a18c4e978717a90a8",
  "source_text_sha256": "1894429a7f26ad86e1f9af04bd53462bc715a4ec19e0355a18c4e978717a90a8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beade0",
        "00beb0db"
      ]
    ],
    "bytes_sha256": "50eb489d317f27a0c4cad66122c79fe08b0b20aa42e7d878a0085be0b497e192",
    "instruction_count": 191,
    "instruction_bytes": 764,
    "body_bytes": 764,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be3cb4](../00be3/00be3cb4.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6477 bytes

~~~c

uint * FUN_00beade0(uint *param_1,uint *param_2,uint *param_3)

{
  uint *puVar1;
  ulong uVar2;
  uint uVar3;
  uint uVar4;
  bool bVar5;
  uint *puVar6;
  ulong uVar7;
  long lVar8;
  uint *puVar9;
  ulong uVar10;
  long lVar11;
  uint *puVar12;
  uint *puVar13;
  ulong uVar14;
  uint *puVar15;
  uint uVar16;
  uint uVar17;
  
  if (param_1 != param_2) {
    lVar8 = (long)param_2 - (long)param_1 >> 2;
    if (1 < lVar8) {
      uVar10 = lVar8 - 2U >> 1;
      uVar7 = uVar10;
      do {
        if ((long)uVar7 <= (long)uVar10) {
          uVar2 = (uVar7 & 0x3fffffffffffffff) << 1 | 1;
          uVar14 = (uVar7 & 0x3fffffffffffffff) * 2 + 2;
          puVar12 = param_1 + uVar2;
          if ((long)uVar14 < lVar8) {
            uVar17 = *puVar12;
            uVar3 = puVar12[1];
            uVar16 = uVar17;
            if (uVar17 <= uVar3) {
              uVar16 = uVar3;
            }
            puVar13 = puVar12 + 1;
            if (uVar3 <= uVar17) {
              puVar13 = puVar12;
              uVar14 = uVar2;
            }
          }
          else {
            uVar16 = *puVar12;
            puVar13 = puVar12;
            uVar14 = uVar2;
          }
          uVar17 = param_1[uVar7];
          puVar12 = param_1 + uVar7;
          if (uVar17 <= uVar16) {
            do {
              while( true ) {
                puVar9 = puVar13;
                *puVar12 = uVar16;
                if ((long)uVar10 < (long)uVar14) goto LAB_00beae08;
                uVar2 = uVar14 << 1 | 1;
                uVar14 = uVar14 * 2 + 2;
                puVar6 = param_1 + uVar2;
                puVar12 = puVar9;
                if ((long)uVar14 < lVar8) break;
                uVar16 = *puVar6;
                puVar13 = puVar6;
                uVar14 = uVar2;
                if (uVar16 < uVar17) goto LAB_00beae08;
              }
              uVar3 = *puVar6;
              uVar4 = puVar6[1];
              uVar16 = uVar3;
              if (uVar3 <= uVar4) {
                uVar16 = uVar4;
              }
              puVar13 = puVar6 + 1;
              if (uVar4 <= uVar3) {
                uVar14 = uVar2;
                puVar13 = puVar6;
              }
            } while (uVar17 <= uVar16);
LAB_00beae08:
            *puVar9 = uVar17;
          }
        }
        bVar5 = 0 < (long)uVar7;
        uVar7 = uVar7 - 1;
      } while (bVar5);
    }
    puVar12 = param_2;
    if (param_2 != param_3) {
      puVar13 = param_1 + 1;
      puVar9 = param_2;
      do {
        uVar16 = *puVar9;
        if (uVar16 < *param_1) {
          *puVar9 = *param_1;
          *param_1 = uVar16;
          if (1 < lVar8) {
            uVar17 = *puVar13;
            if ((long)param_2 - (long)param_1 == 8) {
              uVar7 = 1;
              puVar12 = puVar13;
            }
            else {
              uVar3 = param_1[2];
              bVar5 = uVar3 <= uVar17;
              if (uVar17 <= uVar3) {
                uVar17 = uVar3;
              }
              puVar12 = param_1 + 2;
                    /* try { // try from 00beaf58 to 00ceaf8b has its CatchHandler @ 00beb594 */
              if (bVar5) {
                puVar12 = puVar13;
              }
              uVar7 = 1;
              if (!bVar5) {
                uVar7 = 2;
              }
            }
            puVar6 = param_1;
            if (uVar16 <= uVar17) {
              do {
                while( true ) {
                  puVar15 = puVar12;
                  *puVar6 = uVar17;
                  if ((long)(lVar8 - 2U >> 1) < (long)uVar7) goto LAB_00beaefc;
                  uVar10 = uVar7 << 1 | 1;
                  uVar7 = uVar7 * 2 + 2;
                  puVar1 = param_1 + uVar10;
                  puVar6 = puVar15;
                  if ((long)uVar7 < lVar8) break;
                  uVar17 = *puVar1;
                  uVar7 = uVar10;
                  puVar12 = puVar1;
                  if (uVar17 < uVar16) goto LAB_00beaefc;
                }
                uVar3 = *puVar1;
                uVar4 = puVar1[1];
                uVar17 = uVar3;
                if (uVar3 <= uVar4) {
                  uVar17 = uVar4;
                }
                puVar12 = puVar1 + 1;
                if (uVar4 <= uVar3) {
                  uVar7 = uVar10;
                  puVar12 = puVar1;
                }
                    /* try { // try from 00beaf8c to 00ceb1a7 has its CatchHandler @ 00be25a0 */
              } while (uVar16 <= uVar17);
LAB_00beaefc:
              *puVar15 = uVar16;
            }
          }
        }
        puVar9 = puVar9 + 1;
        puVar12 = param_3;
      } while (puVar9 != param_3);
    }
    param_3 = puVar12;
    if (1 < lVar8) {
      do {
        uVar16 = *param_1;
        uVar7 = 0;
        puVar12 = param_1;
        do {
          uVar14 = uVar7 << 1 | 1;
          uVar10 = uVar7 * 2 + 2;
          puVar13 = puVar12 + uVar7 + 1;
          if ((long)uVar10 < lVar8) {
            uVar4 = puVar12[uVar7 + 2];
            uVar3 = puVar12[uVar7 + 1];
            uVar17 = uVar3;
            if (uVar3 <= uVar4) {
              uVar17 = uVar4;
            }
            puVar9 = puVar12 + uVar7 + 2;
            uVar7 = uVar10;
            if (uVar4 <= uVar3) {
              puVar9 = puVar13;
              uVar7 = uVar14;
            }
          }
          else {
            uVar17 = *puVar13;
            puVar9 = puVar13;
            uVar7 = uVar14;
          }
          *puVar12 = uVar17;
          puVar12 = puVar9;
        } while ((long)uVar7 <= (long)(lVar8 - 2U >> 1));
        param_2 = param_2 + -1;
        if (puVar9 == param_2) {
          *puVar9 = uVar16;
        }
        else {
          lVar11 = (long)puVar9 + (4 - (long)param_1) >> 2;
          *puVar9 = *param_2;
          *param_2 = uVar16;
          if (1 < lVar11) {
            uVar7 = lVar11 - 2U >> 1;
            uVar16 = *puVar9;
            uVar17 = param_1[uVar7];
            puVar12 = param_1 + uVar7;
            if (uVar17 < uVar16) {
              do {
                puVar13 = puVar12;
                *puVar9 = uVar17;
                if (uVar7 == 0) break;
                uVar7 = uVar7 - 1 >> 1;
                uVar17 = param_1[uVar7];
                puVar9 = puVar13;
                puVar12 = param_1 + uVar7;
              } while (uVar17 < uVar16);
              *puVar13 = uVar16;
            }
          }
        }
        bVar5 = 2 < lVar8;
        lVar8 = lVar8 + -1;
      } while (bVar5);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00beade0"></a> `00beade0` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beade4"></a> `00beade4` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00beade8"></a> `00beade8` | `e0 0f 00 54` | b.eq 0x00beafe4 | `CONDITIONAL_JUMP`
<a id="insn-00beadec"></a> `00beadec` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00beadf0"></a> `00beadf0` | `28 fd 42 93` | asr x8,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00beadf4"></a> `00beadf4` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beadf8"></a> `00beadf8` | `0b 07 00 54` | b.lt 0x00beaed8 | `CONDITIONAL_JUMP`
<a id="insn-00beadfc"></a> `00beadfc` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beae00"></a> `00beae00` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00beae04"></a> `00beae04` | `05 00 00 14` | b 0x00beae18 | `UNCONDITIONAL_JUMP`
<a id="insn-00beae08"></a> `00beae08` | `0f 02 00 b9` | str w15,[x16] | `FALL_THROUGH`
<a id="insn-00beae0c"></a> `00beae0c` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00beae10"></a> `00beae10` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00beae14"></a> `00beae14` | `2d 06 00 54` | b.le 0x00beaed8 | `CONDITIONAL_JUMP`
<a id="insn-00beae18"></a> `00beae18` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00beae1c"></a> `00beae1c` | `8b ff ff 54` | b.lt 0x00beae0c | `CONDITIONAL_JUMP`
<a id="insn-00beae20"></a> `00beae20` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00beae24"></a> `00beae24` | `8d f5 7f d3` | ubfiz x13,x12,#0x1,#0x3e | `FALL_THROUGH`
<a id="insn-00beae28"></a> `00beae28` | `8e f5 7f b3` | bfm x14,x12,#0x3f,#0x3d | `FALL_THROUGH`
<a id="insn-00beae2c"></a> `00beae2c` | `af 09 00 91` | add x15,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00beae30"></a> `00beae30` | `0d 08 0e 8b` | add x13,x0,x14, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beae34"></a> `00beae34` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00beae38"></a> `00beae38` | `2a 01 00 54` | b.ge 0x00beae5c | `CONDITIONAL_JUMP`
<a id="insn-00beae3c"></a> `00beae3c` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00beae40"></a> `00beae40` | `b1 01 40 b9` | ldr w17,[x13] | `FALL_THROUGH`
<a id="insn-00beae44"></a> `00beae44` | `03 4e 40 b8` | ldr w3,[x16, #0x4]! | `FALL_THROUGH`
<a id="insn-00beae48"></a> `00beae48` | `3f 02 03 6b` | cmp w17,w3 | `FALL_THROUGH`
<a id="insn-00beae4c"></a> `00beae4c` | `31 82 83 1a` | csel w17,w17,w3,hi | `FALL_THROUGH`
<a id="insn-00beae50"></a> `00beae50` | `0d 32 8d 9a` | csel x13,x16,x13,cc | `FALL_THROUGH`
<a id="insn-00beae54"></a> `00beae54` | `ee 31 8e 9a` | csel x14,x15,x14,cc | `FALL_THROUGH`
<a id="insn-00beae58"></a> `00beae58` | `02 00 00 14` | b 0x00beae60 | `UNCONDITIONAL_JUMP`
<a id="insn-00beae5c"></a> `00beae5c` | `b1 01 40 b9` | ldr w17,[x13] | `FALL_THROUGH`
<a id="insn-00beae60"></a> `00beae60` | `10 08 0c 8b` | add x16,x0,x12, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beae64"></a> `00beae64` | `0f 02 40 b9` | ldr w15,[x16] | `FALL_THROUGH`
<a id="insn-00beae68"></a> `00beae68` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beae6c"></a> `00beae6c` | `62 01 00 54` | b.cs 0x00beae98 | `CONDITIONAL_JUMP`
<a id="insn-00beae70"></a> `00beae70` | `e7 ff ff 17` | b 0x00beae0c | `UNCONDITIONAL_JUMP`
<a id="insn-00beae74"></a> `00beae74` | `e4 03 0d aa` | mov x4,x13 | `FALL_THROUGH`
<a id="insn-00beae78"></a> `00beae78` | `b1 01 40 b9` | ldr w17,[x13] | `FALL_THROUGH`
<a id="insn-00beae7c"></a> `00beae7c` | `85 4c 40 b8` | ldr w5,[x4, #0x4]! | `FALL_THROUGH`
<a id="insn-00beae80"></a> `00beae80` | `3f 02 05 6b` | cmp w17,w5 | `FALL_THROUGH`
<a id="insn-00beae84"></a> `00beae84` | `31 82 85 1a` | csel w17,w17,w5,hi | `FALL_THROUGH`
<a id="insn-00beae88"></a> `00beae88` | `8d 30 8d 9a` | csel x13,x4,x13,cc | `FALL_THROUGH`
<a id="insn-00beae8c"></a> `00beae8c` | `ce 31 83 9a` | csel x14,x14,x3,cc | `FALL_THROUGH`
<a id="insn-00beae90"></a> `00beae90` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beae94"></a> `00beae94` | `a3 fb ff 54` | b.cc 0x00beae08 | `CONDITIONAL_JUMP`
<a id="insn-00beae98"></a> `00beae98` | `7f 01 0e eb` | cmp x11,x14 | `FALL_THROUGH`
<a id="insn-00beae9c"></a> `00beae9c` | `11 02 00 b9` | str w17,[x16] | `FALL_THROUGH`
<a id="insn-00beaea0"></a> `00beaea0` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00beaea4"></a> `00beaea4` | `2b fb ff 54` | b.lt 0x00beae08 | `CONDITIONAL_JUMP`
<a id="insn-00beaea8"></a> `00beaea8` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00beaeac"></a> `00beaeac` | `cd f9 7f d3` | lsl x13,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00beaeb0"></a> `00beaeb0` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00beaeb4"></a> `00beaeb4` | `ae 09 00 91` | add x14,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00beaeb8"></a> `00beaeb8` | `0d 08 03 8b` | add x13,x0,x3, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beaebc"></a> `00beaebc` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00beaec0"></a> `00beaec0` | `ab fd ff 54` | b.lt 0x00beae74 | `CONDITIONAL_JUMP`
<a id="insn-00beaec4"></a> `00beaec4` | `b1 01 40 b9` | ldr w17,[x13] | `FALL_THROUGH`
<a id="insn-00beaec8"></a> `00beaec8` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00beaecc"></a> `00beaecc` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beaed0"></a> `00beaed0` | `42 fe ff 54` | b.cs 0x00beae98 | `CONDITIONAL_JUMP`
<a id="insn-00beaed4"></a> `00beaed4` | `cd ff ff 17` | b 0x00beae08 | `UNCONDITIONAL_JUMP`
<a id="insn-00beaed8"></a> `00beaed8` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00beaedc"></a> `00beaedc` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00beaee0"></a> `00beaee0` | `c0 07 00 54` | b.eq 0x00beafd8 | `CONDITIONAL_JUMP`
<a id="insn-00beaee4"></a> `00beaee4` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beaee8"></a> `00beaee8` | `0b 10 00 91` | add x11,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00beaeec"></a> `00beaeec` | `0c 20 00 91` | add x12,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00beaef0"></a> `00beaef0` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00beaef4"></a> `00beaef4` | `ee 03 01 aa` | mov x14,x1 | `FALL_THROUGH`
<a id="insn-00beaef8"></a> `00beaef8` | `05 00 00 14` | b 0x00beaf0c | `UNCONDITIONAL_JUMP`
<a id="insn-00beaefc"></a> `00beaefc` | `6f 00 00 b9` | str w15,[x3] | `FALL_THROUGH`
<a id="insn-00beaf00"></a> `00beaf00` | `ce 11 00 91` | add x14,x14,#0x4 | `FALL_THROUGH`
<a id="insn-00beaf04"></a> `00beaf04` | `df 01 02 eb` | cmp x14,x2 | `FALL_THROUGH`
<a id="insn-00beaf08"></a> `00beaf08` | `60 06 00 54` | b.eq 0x00beafd4 | `CONDITIONAL_JUMP`
<a id="insn-00beaf0c"></a> `00beaf0c` | `cf 01 40 b9` | ldr w15,[x14] | `FALL_THROUGH`
<a id="insn-00beaf10"></a> `00beaf10` | `10 00 40 b9` | ldr w16,[x0] | `FALL_THROUGH`
<a id="insn-00beaf14"></a> `00beaf14` | `ff 01 10 6b` | cmp w15,w16 | `FALL_THROUGH`
<a id="insn-00beaf18"></a> `00beaf18` | `42 ff ff 54` | b.cs 0x00beaf00 | `CONDITIONAL_JUMP`
<a id="insn-00beaf1c"></a> `00beaf1c` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beaf20"></a> `00beaf20` | `d0 01 00 b9` | str w16,[x14] | `FALL_THROUGH`
<a id="insn-00beaf24"></a> `00beaf24` | `0f 00 00 b9` | str w15,[x0] | `FALL_THROUGH`
<a id="insn-00beaf28"></a> `00beaf28` | `cb fe ff 54` | b.lt 0x00beaf00 | `CONDITIONAL_JUMP`
<a id="insn-00beaf2c"></a> `00beaf2c` | `71 01 40 b9` | ldr w17,[x11] | `FALL_THROUGH`
<a id="insn-00beaf30"></a> `00beaf30` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00beaf34"></a> `00beaf34` | `c1 00 00 54` | b.ne 0x00beaf4c | `CONDITIONAL_JUMP`
<a id="insn-00beaf38"></a> `00beaf38` | `f0 03 0b aa` | mov x16,x11 | `FALL_THROUGH`
<a id="insn-00beaf3c"></a> `00beaf3c` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00beaf40"></a> `00beaf40` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beaf44"></a> `00beaf44` | `e3 fd ff 54` | b.cc 0x00beaf00 | `CONDITIONAL_JUMP`
<a id="insn-00beaf48"></a> `00beaf48` | `08 00 00 14` | b 0x00beaf68 | `UNCONDITIONAL_JUMP`
<a id="insn-00beaf4c"></a> `00beaf4c` | `90 01 40 b9` | ldr w16,[x12] | `FALL_THROUGH`
<a id="insn-00beaf50"></a> `00beaf50` | `3f 02 10 6b` | cmp w17,w16 | `FALL_THROUGH`
<a id="insn-00beaf54"></a> `00beaf54` | `31 82 90 1a` | csel w17,w17,w16,hi | `FALL_THROUGH`
<a id="insn-00beaf58"></a> `00beaf58` | `90 31 8b 9a` | csel x16,x12,x11,cc | `FALL_THROUGH`
<a id="insn-00beaf5c"></a> `00beaf5c` | `a4 25 8d 9a` | cinc x4,x13,cc | `FALL_THROUGH`
<a id="insn-00beaf60"></a> `00beaf60` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beaf64"></a> `00beaf64` | `e3 fc ff 54` | b.cc 0x00beaf00 | `CONDITIONAL_JUMP`
<a id="insn-00beaf68"></a> `00beaf68` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00beaf6c"></a> `00beaf6c` | `0a 00 00 14` | b 0x00beaf94 | `UNCONDITIONAL_JUMP`
<a id="insn-00beaf70"></a> `00beaf70` | `e6 03 10 aa` | mov x6,x16 | `FALL_THROUGH`
<a id="insn-00beaf74"></a> `00beaf74` | `11 02 40 b9` | ldr w17,[x16] | `FALL_THROUGH`
<a id="insn-00beaf78"></a> `00beaf78` | `c7 4c 40 b8` | ldr w7,[x6, #0x4]! | `FALL_THROUGH`
<a id="insn-00beaf7c"></a> `00beaf7c` | `3f 02 07 6b` | cmp w17,w7 | `FALL_THROUGH`
<a id="insn-00beaf80"></a> `00beaf80` | `31 82 87 1a` | csel w17,w17,w7,hi | `FALL_THROUGH`
<a id="insn-00beaf84"></a> `00beaf84` | `d0 30 90 9a` | csel x16,x6,x16,cc | `FALL_THROUGH`
<a id="insn-00beaf88"></a> `00beaf88` | `84 30 85 9a` | csel x4,x4,x5,cc | `FALL_THROUGH`
<a id="insn-00beaf8c"></a> `00beaf8c` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beaf90"></a> `00beaf90` | `63 fb ff 54` | b.cc 0x00beaefc | `CONDITIONAL_JUMP`
<a id="insn-00beaf94"></a> `00beaf94` | `5f 01 04 eb` | cmp x10,x4 | `FALL_THROUGH`
<a id="insn-00beaf98"></a> `00beaf98` | `71 00 00 b9` | str w17,[x3] | `FALL_THROUGH`
<a id="insn-00beaf9c"></a> `00beaf9c` | `e3 03 10 aa` | mov x3,x16 | `FALL_THROUGH`
<a id="insn-00beafa0"></a> `00beafa0` | `eb fa ff 54` | b.lt 0x00beaefc | `CONDITIONAL_JUMP`
<a id="insn-00beafa4"></a> `00beafa4` | `25 00 80 52` | mov w5,#0x1 | `FALL_THROUGH`
<a id="insn-00beafa8"></a> `00beafa8` | `90 f8 7f d3` | lsl x16,x4,#0x1 | `FALL_THROUGH`
<a id="insn-00beafac"></a> `00beafac` | `85 f8 7f b3` | bfm x5,x4,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00beafb0"></a> `00beafb0` | `04 0a 00 91` | add x4,x16,#0x2 | `FALL_THROUGH`
<a id="insn-00beafb4"></a> `00beafb4` | `10 08 05 8b` | add x16,x0,x5, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beafb8"></a> `00beafb8` | `9f 00 08 eb` | cmp x4,x8 | `FALL_THROUGH`
<a id="insn-00beafbc"></a> `00beafbc` | `ab fd ff 54` | b.lt 0x00beaf70 | `CONDITIONAL_JUMP`
<a id="insn-00beafc0"></a> `00beafc0` | `11 02 40 b9` | ldr w17,[x16] | `FALL_THROUGH`
<a id="insn-00beafc4"></a> `00beafc4` | `e4 03 05 aa` | mov x4,x5 | `FALL_THROUGH`
<a id="insn-00beafc8"></a> `00beafc8` | `3f 02 0f 6b` | cmp w17,w15 | `FALL_THROUGH`
<a id="insn-00beafcc"></a> `00beafcc` | `42 fe ff 54` | b.cs 0x00beaf94 | `CONDITIONAL_JUMP`
<a id="insn-00beafd0"></a> `00beafd0` | `cb ff ff 17` | b 0x00beaefc | `UNCONDITIONAL_JUMP`
<a id="insn-00beafd4"></a> `00beafd4` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00beafd8"></a> `00beafd8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beafdc"></a> `00beafdc` | `0a 01 00 54` | b.ge 0x00beaffc | `CONDITIONAL_JUMP`
<a id="insn-00beafe0"></a> `00beafe0` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00beafe4"></a> `00beafe4` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00beafe8"></a> `00beafe8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00beafec"></a> `00beafec` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-00beaff0"></a> `00beaff0` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beaff4"></a> `00beaff4` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00beaff8"></a> `00beaff8` | `4d ff ff 54` | b.le 0x00beafe0 | `CONDITIONAL_JUMP`
<a id="insn-00beaffc"></a> `00beaffc` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beb000"></a> `00beb000` | `0a 00 40 b9` | ldr w10,[x0] | `FALL_THROUGH`
<a id="insn-00beb004"></a> `00beb004` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00beb008"></a> `00beb008` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00beb00c"></a> `00beb00c` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00beb010"></a> `00beb010` | `0b 00 00 14` | b 0x00beb03c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb014"></a> `00beb014` | `0d 8e 40 b8` | ldr w13,[x16, #0x8]! | `FALL_THROUGH`
<a id="insn-00beb018"></a> `00beb018` | `0f c2 5f b8` | ldur w15,[x16, #-0x4] | `FALL_THROUGH`
<a id="insn-00beb01c"></a> `00beb01c` | `ff 01 0d 6b` | cmp w15,w13 | `FALL_THROUGH`
<a id="insn-00beb020"></a> `00beb020` | `ef 81 8d 1a` | csel w15,w15,w13,hi | `FALL_THROUGH`
<a id="insn-00beb024"></a> `00beb024` | `09 32 89 9a` | csel x9,x16,x9,cc | `FALL_THROUGH`
<a id="insn-00beb028"></a> `00beb028` | `2d 32 8e 9a` | csel x13,x17,x14,cc | `FALL_THROUGH`
<a id="insn-00beb02c"></a> `00beb02c` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00beb030"></a> `00beb030` | `8f 01 00 b9` | str w15,[x12] | `FALL_THROUGH`
<a id="insn-00beb034"></a> `00beb034` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00beb038"></a> `00beb038` | `8c 01 00 54` | b.gt 0x00beb068 | `CONDITIONAL_JUMP`
<a id="insn-00beb03c"></a> `00beb03c` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00beb040"></a> `00beb040` | `90 09 0d 8b` | add x16,x12,x13, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beb044"></a> `00beb044` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00beb048"></a> `00beb048` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00beb04c"></a> `00beb04c` | `31 09 00 91` | add x17,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00beb050"></a> `00beb050` | `09 12 00 91` | add x9,x16,#0x4 | `FALL_THROUGH`
<a id="insn-00beb054"></a> `00beb054` | `3f 02 08 eb` | cmp x17,x8 | `FALL_THROUGH`
<a id="insn-00beb058"></a> `00beb058` | `eb fd ff 54` | b.lt 0x00beb014 | `CONDITIONAL_JUMP`
<a id="insn-00beb05c"></a> `00beb05c` | `2f 01 40 b9` | ldr w15,[x9] | `FALL_THROUGH`
<a id="insn-00beb060"></a> `00beb060` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00beb064"></a> `00beb064` | `f2 ff ff 17` | b 0x00beb02c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb068"></a> `00beb068` | `21 10 00 d1` | sub x1,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00beb06c"></a> `00beb06c` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00beb070"></a> `00beb070` | `e0 fb ff 54` | b.eq 0x00beafec | `CONDITIONAL_JUMP`
<a id="insn-00beb074"></a> `00beb074` | `2b 01 00 cb` | sub x11,x9,x0 | `FALL_THROUGH`
<a id="insn-00beb078"></a> `00beb078` | `2c 00 40 b9` | ldr w12,[x1] | `FALL_THROUGH`
<a id="insn-00beb07c"></a> `00beb07c` | `6b 11 00 91` | add x11,x11,#0x4 | `FALL_THROUGH`
<a id="insn-00beb080"></a> `00beb080` | `6b fd 42 93` | asr x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00beb084"></a> `00beb084` | `2c 01 00 b9` | str w12,[x9] | `FALL_THROUGH`
<a id="insn-00beb088"></a> `00beb088` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00beb08c"></a> `00beb08c` | `6b 09 00 f1` | subs x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00beb090"></a> `00beb090` | `0b fb ff 54` | b.lt 0x00beaff0 | `CONDITIONAL_JUMP`
<a id="insn-00beb094"></a> `00beb094` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00beb098"></a> `00beb098` | `2b 01 40 b9` | ldr w11,[x9] | `FALL_THROUGH`
<a id="insn-00beb09c"></a> `00beb09c` | `0c 08 0a 8b` | add x12,x0,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beb0a0"></a> `00beb0a0` | `8d 01 40 b9` | ldr w13,[x12] | `FALL_THROUGH`
<a id="insn-00beb0a4"></a> `00beb0a4` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00beb0a8"></a> `00beb0a8` | `42 fa ff 54` | b.cs 0x00beaff0 | `CONDITIONAL_JUMP`
<a id="insn-00beb0ac"></a> `00beb0ac` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00beb0b0"></a> `00beb0b0` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00beb0b4"></a> `00beb0b4` | `cd 01 00 b9` | str w13,[x14] | `FALL_THROUGH`
<a id="insn-00beb0b8"></a> `00beb0b8` | `ea 00 00 b4` | cbz x10,0x00beb0d4 | `CONDITIONAL_JUMP`
<a id="insn-00beb0bc"></a> `00beb0bc` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beb0c0"></a> `00beb0c0` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00beb0c4"></a> `00beb0c4` | `0c 08 0a 8b` | add x12,x0,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00beb0c8"></a> `00beb0c8` | `8d 01 40 b9` | ldr w13,[x12] | `FALL_THROUGH`
<a id="insn-00beb0cc"></a> `00beb0cc` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00beb0d0"></a> `00beb0d0` | `e3 fe ff 54` | b.cc 0x00beb0ac | `CONDITIONAL_JUMP`
<a id="insn-00beb0d4"></a> `00beb0d4` | `2b 01 00 b9` | str w11,[x9] | `FALL_THROUGH`
<a id="insn-00beb0d8"></a> `00beb0d8` | `c6 ff ff 17` | b 0x00beaff0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00beade0`](#insn-00beade0) 範囲 `[['00beade0', '00beadeb']]`
  - `CONDITIONAL_JUMP` [`00beade8`](#insn-00beade8) → [`00beafe4`](#insn-00beafe4)
  - `FALL_THROUGH` [`00beade8`](#insn-00beade8) → [`00beadec`](#insn-00beadec)
- ブロック [`00beadec`](#insn-00beadec) 範囲 `[['00beadec', '00beadfb']]`
  - `CONDITIONAL_JUMP` [`00beadf8`](#insn-00beadf8) → [`00beaed8`](#insn-00beaed8)
  - `FALL_THROUGH` [`00beadf8`](#insn-00beadf8) → [`00beadfc`](#insn-00beadfc)
- ブロック [`00beadfc`](#insn-00beadfc) 範囲 `[['00beadfc', '00beae07']]`
  - `UNCONDITIONAL_JUMP` [`00beae04`](#insn-00beae04) → [`00beae18`](#insn-00beae18)
- ブロック [`00beae08`](#insn-00beae08) 範囲 `[['00beae08', '00beae0b']]`
  - `FALL_THROUGH` [`00beae08`](#insn-00beae08) → [`00beae0c`](#insn-00beae0c)
- ブロック [`00beae0c`](#insn-00beae0c) 範囲 `[['00beae0c', '00beae17']]`
  - `CONDITIONAL_JUMP` [`00beae14`](#insn-00beae14) → [`00beaed8`](#insn-00beaed8)
  - `FALL_THROUGH` [`00beae14`](#insn-00beae14) → [`00beae18`](#insn-00beae18)
- ブロック [`00beae18`](#insn-00beae18) 範囲 `[['00beae18', '00beae1f']]`
  - `CONDITIONAL_JUMP` [`00beae1c`](#insn-00beae1c) → [`00beae0c`](#insn-00beae0c)
  - `FALL_THROUGH` [`00beae1c`](#insn-00beae1c) → [`00beae20`](#insn-00beae20)
- ブロック [`00beae20`](#insn-00beae20) 範囲 `[['00beae20', '00beae3b']]`
  - `CONDITIONAL_JUMP` [`00beae38`](#insn-00beae38) → [`00beae5c`](#insn-00beae5c)
  - `FALL_THROUGH` [`00beae38`](#insn-00beae38) → [`00beae3c`](#insn-00beae3c)
- ブロック [`00beae3c`](#insn-00beae3c) 範囲 `[['00beae3c', '00beae5b']]`
  - `UNCONDITIONAL_JUMP` [`00beae58`](#insn-00beae58) → [`00beae60`](#insn-00beae60)
- ブロック [`00beae5c`](#insn-00beae5c) 範囲 `[['00beae5c', '00beae5f']]`
  - `FALL_THROUGH` [`00beae5c`](#insn-00beae5c) → [`00beae60`](#insn-00beae60)
- ブロック [`00beae60`](#insn-00beae60) 範囲 `[['00beae60', '00beae6f']]`
  - `CONDITIONAL_JUMP` [`00beae6c`](#insn-00beae6c) → [`00beae98`](#insn-00beae98)
  - `FALL_THROUGH` [`00beae6c`](#insn-00beae6c) → [`00beae70`](#insn-00beae70)
- ブロック [`00beae70`](#insn-00beae70) 範囲 `[['00beae70', '00beae73']]`
  - `UNCONDITIONAL_JUMP` [`00beae70`](#insn-00beae70) → [`00beae0c`](#insn-00beae0c)
- ブロック [`00beae74`](#insn-00beae74) 範囲 `[['00beae74', '00beae97']]`
  - `CONDITIONAL_JUMP` [`00beae94`](#insn-00beae94) → [`00beae08`](#insn-00beae08)
  - `FALL_THROUGH` [`00beae94`](#insn-00beae94) → [`00beae98`](#insn-00beae98)
- ブロック [`00beae98`](#insn-00beae98) 範囲 `[['00beae98', '00beaea7']]`
  - `CONDITIONAL_JUMP` [`00beaea4`](#insn-00beaea4) → [`00beae08`](#insn-00beae08)
  - `FALL_THROUGH` [`00beaea4`](#insn-00beaea4) → [`00beaea8`](#insn-00beaea8)
- ブロック [`00beaea8`](#insn-00beaea8) 範囲 `[['00beaea8', '00beaec3']]`
  - `CONDITIONAL_JUMP` [`00beaec0`](#insn-00beaec0) → [`00beae74`](#insn-00beae74)
  - `FALL_THROUGH` [`00beaec0`](#insn-00beaec0) → [`00beaec4`](#insn-00beaec4)
- ブロック [`00beaec4`](#insn-00beaec4) 範囲 `[['00beaec4', '00beaed3']]`
  - `CONDITIONAL_JUMP` [`00beaed0`](#insn-00beaed0) → [`00beae98`](#insn-00beae98)
  - `FALL_THROUGH` [`00beaed0`](#insn-00beaed0) → [`00beaed4`](#insn-00beaed4)
- ブロック [`00beaed4`](#insn-00beaed4) 範囲 `[['00beaed4', '00beaed7']]`
  - `UNCONDITIONAL_JUMP` [`00beaed4`](#insn-00beaed4) → [`00beae08`](#insn-00beae08)
- ブロック [`00beaed8`](#insn-00beaed8) 範囲 `[['00beaed8', '00beaee3']]`
  - `CONDITIONAL_JUMP` [`00beaee0`](#insn-00beaee0) → [`00beafd8`](#insn-00beafd8)
  - `FALL_THROUGH` [`00beaee0`](#insn-00beaee0) → [`00beaee4`](#insn-00beaee4)
- ブロック [`00beaee4`](#insn-00beaee4) 範囲 `[['00beaee4', '00beaefb']]`
  - `UNCONDITIONAL_JUMP` [`00beaef8`](#insn-00beaef8) → [`00beaf0c`](#insn-00beaf0c)
- ブロック [`00beaefc`](#insn-00beaefc) 範囲 `[['00beaefc', '00beaeff']]`
  - `FALL_THROUGH` [`00beaefc`](#insn-00beaefc) → [`00beaf00`](#insn-00beaf00)
- ブロック [`00beaf00`](#insn-00beaf00) 範囲 `[['00beaf00', '00beaf0b']]`
  - `CONDITIONAL_JUMP` [`00beaf08`](#insn-00beaf08) → [`00beafd4`](#insn-00beafd4)
  - `FALL_THROUGH` [`00beaf08`](#insn-00beaf08) → [`00beaf0c`](#insn-00beaf0c)
- ブロック [`00beaf0c`](#insn-00beaf0c) 範囲 `[['00beaf0c', '00beaf1b']]`
  - `CONDITIONAL_JUMP` [`00beaf18`](#insn-00beaf18) → [`00beaf00`](#insn-00beaf00)
  - `FALL_THROUGH` [`00beaf18`](#insn-00beaf18) → [`00beaf1c`](#insn-00beaf1c)
- ブロック [`00beaf1c`](#insn-00beaf1c) 範囲 `[['00beaf1c', '00beaf2b']]`
  - `CONDITIONAL_JUMP` [`00beaf28`](#insn-00beaf28) → [`00beaf00`](#insn-00beaf00)
  - `FALL_THROUGH` [`00beaf28`](#insn-00beaf28) → [`00beaf2c`](#insn-00beaf2c)
- ブロック [`00beaf2c`](#insn-00beaf2c) 範囲 `[['00beaf2c', '00beaf37']]`
  - `CONDITIONAL_JUMP` [`00beaf34`](#insn-00beaf34) → [`00beaf4c`](#insn-00beaf4c)
  - `FALL_THROUGH` [`00beaf34`](#insn-00beaf34) → [`00beaf38`](#insn-00beaf38)
- ブロック [`00beaf38`](#insn-00beaf38) 範囲 `[['00beaf38', '00beaf47']]`
  - `CONDITIONAL_JUMP` [`00beaf44`](#insn-00beaf44) → [`00beaf00`](#insn-00beaf00)
  - `FALL_THROUGH` [`00beaf44`](#insn-00beaf44) → [`00beaf48`](#insn-00beaf48)
- ブロック [`00beaf48`](#insn-00beaf48) 範囲 `[['00beaf48', '00beaf4b']]`
  - `UNCONDITIONAL_JUMP` [`00beaf48`](#insn-00beaf48) → [`00beaf68`](#insn-00beaf68)
- ブロック [`00beaf4c`](#insn-00beaf4c) 範囲 `[['00beaf4c', '00beaf57']]`
  - `FALL_THROUGH` [`00beaf54`](#insn-00beaf54) → [`00beaf58`](#insn-00beaf58)
- ブロック [`00beaf58`](#insn-00beaf58) 範囲 `[['00beaf58', '00beaf67']]`
  - `CONDITIONAL_JUMP` [`00beaf64`](#insn-00beaf64) → [`00beaf00`](#insn-00beaf00)
  - `FALL_THROUGH` [`00beaf64`](#insn-00beaf64) → [`00beaf68`](#insn-00beaf68)
- ブロック [`00beaf68`](#insn-00beaf68) 範囲 `[['00beaf68', '00beaf6f']]`
  - `UNCONDITIONAL_JUMP` [`00beaf6c`](#insn-00beaf6c) → [`00beaf94`](#insn-00beaf94)
- ブロック [`00beaf70`](#insn-00beaf70) 範囲 `[['00beaf70', '00beaf8b']]`
  - `FALL_THROUGH` [`00beaf88`](#insn-00beaf88) → [`00beaf8c`](#insn-00beaf8c)
- ブロック [`00beaf8c`](#insn-00beaf8c) 範囲 `[['00beaf8c', '00beaf93']]`
  - `CONDITIONAL_JUMP` [`00beaf90`](#insn-00beaf90) → [`00beaefc`](#insn-00beaefc)
  - `FALL_THROUGH` [`00beaf90`](#insn-00beaf90) → [`00beaf94`](#insn-00beaf94)
- ブロック [`00beaf94`](#insn-00beaf94) 範囲 `[['00beaf94', '00beafa3']]`
  - `CONDITIONAL_JUMP` [`00beafa0`](#insn-00beafa0) → [`00beaefc`](#insn-00beaefc)
  - `FALL_THROUGH` [`00beafa0`](#insn-00beafa0) → [`00beafa4`](#insn-00beafa4)
- ブロック [`00beafa4`](#insn-00beafa4) 範囲 `[['00beafa4', '00beafbf']]`
  - `CONDITIONAL_JUMP` [`00beafbc`](#insn-00beafbc) → [`00beaf70`](#insn-00beaf70)
  - `FALL_THROUGH` [`00beafbc`](#insn-00beafbc) → [`00beafc0`](#insn-00beafc0)
- ブロック [`00beafc0`](#insn-00beafc0) 範囲 `[['00beafc0', '00beafcf']]`
  - `CONDITIONAL_JUMP` [`00beafcc`](#insn-00beafcc) → [`00beaf94`](#insn-00beaf94)
  - `FALL_THROUGH` [`00beafcc`](#insn-00beafcc) → [`00beafd0`](#insn-00beafd0)
- ブロック [`00beafd0`](#insn-00beafd0) 範囲 `[['00beafd0', '00beafd3']]`
  - `UNCONDITIONAL_JUMP` [`00beafd0`](#insn-00beafd0) → [`00beaefc`](#insn-00beaefc)
- ブロック [`00beafd4`](#insn-00beafd4) 範囲 `[['00beafd4', '00beafd7']]`
  - `FALL_THROUGH` [`00beafd4`](#insn-00beafd4) → [`00beafd8`](#insn-00beafd8)
- ブロック [`00beafd8`](#insn-00beafd8) 範囲 `[['00beafd8', '00beafdf']]`
  - `CONDITIONAL_JUMP` [`00beafdc`](#insn-00beafdc) → [`00beaffc`](#insn-00beaffc)
  - `FALL_THROUGH` [`00beafdc`](#insn-00beafdc) → [`00beafe0`](#insn-00beafe0)
- ブロック [`00beafe0`](#insn-00beafe0) 範囲 `[['00beafe0', '00beafe3']]`
  - `FALL_THROUGH` [`00beafe0`](#insn-00beafe0) → [`00beafe4`](#insn-00beafe4)
- ブロック [`00beafe4`](#insn-00beafe4) 範囲 `[['00beafe4', '00beafeb']]`
- ブロック [`00beafec`](#insn-00beafec) 範囲 `[['00beafec', '00beafef']]`
  - `FALL_THROUGH` [`00beafec`](#insn-00beafec) → [`00beaff0`](#insn-00beaff0)
- ブロック [`00beaff0`](#insn-00beaff0) 範囲 `[['00beaff0', '00beaffb']]`
  - `CONDITIONAL_JUMP` [`00beaff8`](#insn-00beaff8) → [`00beafe0`](#insn-00beafe0)
  - `FALL_THROUGH` [`00beaff8`](#insn-00beaff8) → [`00beaffc`](#insn-00beaffc)
- ブロック [`00beaffc`](#insn-00beaffc) 範囲 `[['00beaffc', '00beb013']]`
  - `UNCONDITIONAL_JUMP` [`00beb010`](#insn-00beb010) → [`00beb03c`](#insn-00beb03c)
- ブロック [`00beb014`](#insn-00beb014) 範囲 `[['00beb014', '00beb02b']]`
  - `FALL_THROUGH` [`00beb028`](#insn-00beb028) → [`00beb02c`](#insn-00beb02c)
- ブロック [`00beb02c`](#insn-00beb02c) 範囲 `[['00beb02c', '00beb03b']]`
  - `CONDITIONAL_JUMP` [`00beb038`](#insn-00beb038) → [`00beb068`](#insn-00beb068)
  - `FALL_THROUGH` [`00beb038`](#insn-00beb038) → [`00beb03c`](#insn-00beb03c)
- ブロック [`00beb03c`](#insn-00beb03c) 範囲 `[['00beb03c', '00beb05b']]`
  - `CONDITIONAL_JUMP` [`00beb058`](#insn-00beb058) → [`00beb014`](#insn-00beb014)
  - `FALL_THROUGH` [`00beb058`](#insn-00beb058) → [`00beb05c`](#insn-00beb05c)
- ブロック [`00beb05c`](#insn-00beb05c) 範囲 `[['00beb05c', '00beb067']]`
  - `UNCONDITIONAL_JUMP` [`00beb064`](#insn-00beb064) → [`00beb02c`](#insn-00beb02c)
- ブロック [`00beb068`](#insn-00beb068) 範囲 `[['00beb068', '00beb073']]`
  - `CONDITIONAL_JUMP` [`00beb070`](#insn-00beb070) → [`00beafec`](#insn-00beafec)
  - `FALL_THROUGH` [`00beb070`](#insn-00beb070) → [`00beb074`](#insn-00beb074)
- ブロック [`00beb074`](#insn-00beb074) 範囲 `[['00beb074', '00beb093']]`
  - `CONDITIONAL_JUMP` [`00beb090`](#insn-00beb090) → [`00beaff0`](#insn-00beaff0)
  - `FALL_THROUGH` [`00beb090`](#insn-00beb090) → [`00beb094`](#insn-00beb094)
- ブロック [`00beb094`](#insn-00beb094) 範囲 `[['00beb094', '00beb0ab']]`
  - `CONDITIONAL_JUMP` [`00beb0a8`](#insn-00beb0a8) → [`00beaff0`](#insn-00beaff0)
  - `FALL_THROUGH` [`00beb0a8`](#insn-00beb0a8) → [`00beb0ac`](#insn-00beb0ac)
- ブロック [`00beb0ac`](#insn-00beb0ac) 範囲 `[['00beb0ac', '00beb0bb']]`
  - `CONDITIONAL_JUMP` [`00beb0b8`](#insn-00beb0b8) → [`00beb0d4`](#insn-00beb0d4)
  - `FALL_THROUGH` [`00beb0b8`](#insn-00beb0b8) → [`00beb0bc`](#insn-00beb0bc)
- ブロック [`00beb0bc`](#insn-00beb0bc) 範囲 `[['00beb0bc', '00beb0d3']]`
  - `CONDITIONAL_JUMP` [`00beb0d0`](#insn-00beb0d0) → [`00beb0ac`](#insn-00beb0ac)
  - `FALL_THROUGH` [`00beb0d0`](#insn-00beb0d0) → [`00beb0d4`](#insn-00beb0d4)
- ブロック [`00beb0d4`](#insn-00beb0d4) 範囲 `[['00beb0d4', '00beb0db']]`
  - `UNCONDITIONAL_JUMP` [`00beb0d8`](#insn-00beb0d8) → [`00beaff0`](#insn-00beaff0)

## 命令位置別の参照

- [`00beade8`](#insn-00beade8) → [`00beafe4`](#insn-00beafe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beadf8`](#insn-00beadf8) → [`00beaed8`](#insn-00beaed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae04`](#insn-00beae04) → [`00beae18`](#insn-00beae18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae14`](#insn-00beae14) → [`00beaed8`](#insn-00beaed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae1c`](#insn-00beae1c) → [`00beae0c`](#insn-00beae0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae38`](#insn-00beae38) → [`00beae5c`](#insn-00beae5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae58`](#insn-00beae58) → [`00beae60`](#insn-00beae60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae6c`](#insn-00beae6c) → [`00beae98`](#insn-00beae98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae70`](#insn-00beae70) → [`00beae0c`](#insn-00beae0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beae94`](#insn-00beae94) → [`00beae08`](#insn-00beae08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaea4`](#insn-00beaea4) → [`00beae08`](#insn-00beae08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaec0`](#insn-00beaec0) → [`00beae74`](#insn-00beae74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaed0`](#insn-00beaed0) → [`00beae98`](#insn-00beae98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaed4`](#insn-00beaed4) → [`00beae08`](#insn-00beae08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaee0`](#insn-00beaee0) → [`00beafd8`](#insn-00beafd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaef8`](#insn-00beaef8) → [`00beaf0c`](#insn-00beaf0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf08`](#insn-00beaf08) → [`00beafd4`](#insn-00beafd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf18`](#insn-00beaf18) → [`00beaf00`](#insn-00beaf00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf28`](#insn-00beaf28) → [`00beaf00`](#insn-00beaf00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf34`](#insn-00beaf34) → [`00beaf4c`](#insn-00beaf4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf44`](#insn-00beaf44) → [`00beaf00`](#insn-00beaf00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf48`](#insn-00beaf48) → [`00beaf68`](#insn-00beaf68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf64`](#insn-00beaf64) → [`00beaf00`](#insn-00beaf00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf6c`](#insn-00beaf6c) → [`00beaf94`](#insn-00beaf94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaf90`](#insn-00beaf90) → [`00beaefc`](#insn-00beaefc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beafa0`](#insn-00beafa0) → [`00beaefc`](#insn-00beaefc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beafbc`](#insn-00beafbc) → [`00beaf70`](#insn-00beaf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beafcc`](#insn-00beafcc) → [`00beaf94`](#insn-00beaf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beafd0`](#insn-00beafd0) → [`00beaefc`](#insn-00beaefc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beafdc`](#insn-00beafdc) → [`00beaffc`](#insn-00beaffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beaff8`](#insn-00beaff8) → [`00beafe0`](#insn-00beafe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb010`](#insn-00beb010) → [`00beb03c`](#insn-00beb03c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb038`](#insn-00beb038) → [`00beb068`](#insn-00beb068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb058`](#insn-00beb058) → [`00beb014`](#insn-00beb014) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb064`](#insn-00beb064) → [`00beb02c`](#insn-00beb02c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb070`](#insn-00beb070) → [`00beafec`](#insn-00beafec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb090`](#insn-00beb090) → [`00beaff0`](#insn-00beaff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0a8`](#insn-00beb0a8) → [`00beaff0`](#insn-00beaff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0b8`](#insn-00beb0b8) → [`00beb0d4`](#insn-00beb0d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0d0`](#insn-00beb0d0) → [`00beb0ac`](#insn-00beb0ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0d8`](#insn-00beb0d8) → [`00beaff0`](#insn-00beaff0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beade8`](#insn-00beade8)

~~~json
{
  "source": "00beade8",
  "target": "00beafe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beadf8`](#insn-00beadf8)

~~~json
{
  "source": "00beadf8",
  "target": "00beaed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae04`](#insn-00beae04)

~~~json
{
  "source": "00beae04",
  "target": "00beae18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae14`](#insn-00beae14)

~~~json
{
  "source": "00beae14",
  "target": "00beaed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae1c`](#insn-00beae1c)

~~~json
{
  "source": "00beae1c",
  "target": "00beae0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae38`](#insn-00beae38)

~~~json
{
  "source": "00beae38",
  "target": "00beae5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae58`](#insn-00beae58)

~~~json
{
  "source": "00beae58",
  "target": "00beae60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae6c`](#insn-00beae6c)

~~~json
{
  "source": "00beae6c",
  "target": "00beae98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae70`](#insn-00beae70)

~~~json
{
  "source": "00beae70",
  "target": "00beae0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beae94`](#insn-00beae94)

~~~json
{
  "source": "00beae94",
  "target": "00beae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaea4`](#insn-00beaea4)

~~~json
{
  "source": "00beaea4",
  "target": "00beae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaec0`](#insn-00beaec0)

~~~json
{
  "source": "00beaec0",
  "target": "00beae74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaed0`](#insn-00beaed0)

~~~json
{
  "source": "00beaed0",
  "target": "00beae98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaed4`](#insn-00beaed4)

~~~json
{
  "source": "00beaed4",
  "target": "00beae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaee0`](#insn-00beaee0)

~~~json
{
  "source": "00beaee0",
  "target": "00beafd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaef8`](#insn-00beaef8)

~~~json
{
  "source": "00beaef8",
  "target": "00beaf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf08`](#insn-00beaf08)

~~~json
{
  "source": "00beaf08",
  "target": "00beafd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf18`](#insn-00beaf18)

~~~json
{
  "source": "00beaf18",
  "target": "00beaf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf28`](#insn-00beaf28)

~~~json
{
  "source": "00beaf28",
  "target": "00beaf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf34`](#insn-00beaf34)

~~~json
{
  "source": "00beaf34",
  "target": "00beaf4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf44`](#insn-00beaf44)

~~~json
{
  "source": "00beaf44",
  "target": "00beaf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf48`](#insn-00beaf48)

~~~json
{
  "source": "00beaf48",
  "target": "00beaf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf64`](#insn-00beaf64)

~~~json
{
  "source": "00beaf64",
  "target": "00beaf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf6c`](#insn-00beaf6c)

~~~json
{
  "source": "00beaf6c",
  "target": "00beaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaf90`](#insn-00beaf90)

~~~json
{
  "source": "00beaf90",
  "target": "00beaefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beafa0`](#insn-00beafa0)

~~~json
{
  "source": "00beafa0",
  "target": "00beaefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beafbc`](#insn-00beafbc)

~~~json
{
  "source": "00beafbc",
  "target": "00beaf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beafcc`](#insn-00beafcc)

~~~json
{
  "source": "00beafcc",
  "target": "00beaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beafd0`](#insn-00beafd0)

~~~json
{
  "source": "00beafd0",
  "target": "00beaefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beafdc`](#insn-00beafdc)

~~~json
{
  "source": "00beafdc",
  "target": "00beaffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beaff8`](#insn-00beaff8)

~~~json
{
  "source": "00beaff8",
  "target": "00beafe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb010`](#insn-00beb010)

~~~json
{
  "source": "00beb010",
  "target": "00beb03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb038`](#insn-00beb038)

~~~json
{
  "source": "00beb038",
  "target": "00beb068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb058`](#insn-00beb058)

~~~json
{
  "source": "00beb058",
  "target": "00beb014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb064`](#insn-00beb064)

~~~json
{
  "source": "00beb064",
  "target": "00beb02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb070`](#insn-00beb070)

~~~json
{
  "source": "00beb070",
  "target": "00beafec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb090`](#insn-00beb090)

~~~json
{
  "source": "00beb090",
  "target": "00beaff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0a8`](#insn-00beb0a8)

~~~json
{
  "source": "00beb0a8",
  "target": "00beaff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0b8`](#insn-00beb0b8)

~~~json
{
  "source": "00beb0b8",
  "target": "00beb0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0d0`](#insn-00beb0d0)

~~~json
{
  "source": "00beb0d0",
  "target": "00beb0ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0d8`](#insn-00beb0d8)

~~~json
{
  "source": "00beb0d8",
  "target": "00beaff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
