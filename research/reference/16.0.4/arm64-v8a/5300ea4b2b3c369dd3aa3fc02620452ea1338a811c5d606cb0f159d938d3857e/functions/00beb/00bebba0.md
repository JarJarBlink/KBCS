# 00bebba0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0063.md#review-331ddc19943b779278159ec937b338f1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bebba0",
  "name": "FUN_00bebba0",
  "size": 756,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6e050eb47ffe838bc8880b5ab0764665a3df2aea62d1f5006d404568018e5357",
  "source_text_sha256": "6e050eb47ffe838bc8880b5ab0764665a3df2aea62d1f5006d404568018e5357",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bebba0",
        "00bebe93"
      ]
    ],
    "bytes_sha256": "b58b91c64accff7e9f790c12f15bc61911d77f6f5989d479d31273e2a725b4a8",
    "instruction_count": 189,
    "instruction_bytes": 756,
    "body_bytes": 756,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be4afc](../00be4/00be4afc.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6191 bytes

~~~c

byte * FUN_00bebba0(byte *param_1,byte *param_2,byte *param_3)

{
  byte *pbVar1;
  ulong uVar2;
  byte bVar3;
  bool bVar4;
  ulong uVar5;
  long lVar6;
  byte *pbVar7;
  ulong uVar8;
  byte *pbVar9;
  byte *pbVar10;
  ulong uVar11;
  byte bVar12;
  byte bVar13;
  byte bVar14;
  byte *pbVar15;
  byte *pbVar16;
  
  if (param_1 != param_2) {
    lVar6 = (long)param_2 - (long)param_1;
    if (1 < lVar6) {
      uVar8 = lVar6 - 2U >> 1;
      uVar5 = uVar8;
      do {
        if ((long)uVar5 <= (long)uVar8) {
          uVar2 = uVar5 << 1 | 1;
          uVar11 = uVar5 * 2 + 2;
          pbVar10 = param_1 + uVar2;
          if ((long)uVar11 < lVar6) {
            bVar13 = *pbVar10;
            bVar12 = pbVar10[1];
            bVar14 = bVar13;
            if (bVar13 <= bVar12) {
              bVar14 = bVar12;
            }
            pbVar9 = pbVar10 + 1;
            if (bVar12 <= bVar13) {
              pbVar9 = pbVar10;
              uVar11 = uVar2;
            }
          }
          else {
            bVar14 = *pbVar10;
            pbVar9 = pbVar10;
            uVar11 = uVar2;
          }
          bVar12 = param_1[uVar5];
          pbVar10 = param_1 + uVar5;
          if (bVar12 <= bVar14) {
            do {
              while( true ) {
                pbVar7 = pbVar9;
                *pbVar10 = bVar14;
                if ((long)uVar8 < (long)uVar11) goto LAB_00bebbc4;
                uVar2 = uVar11 << 1 | 1;
                uVar11 = uVar11 * 2 + 2;
                pbVar16 = param_1 + uVar2;
                pbVar10 = pbVar7;
                if ((long)uVar11 < lVar6) break;
                bVar14 = *pbVar16;
                pbVar9 = pbVar16;
                uVar11 = uVar2;
                if (bVar14 < bVar12) goto LAB_00bebbc4;
              }
              bVar3 = *pbVar16;
              bVar13 = pbVar16[1];
              bVar14 = bVar3;
              if (bVar3 <= bVar13) {
                bVar14 = bVar13;
              }
              pbVar9 = pbVar16 + 1;
              if (bVar13 <= bVar3) {
                uVar11 = uVar2;
                pbVar9 = pbVar16;
              }
            } while (bVar12 <= bVar14);
LAB_00bebbc4:
            *pbVar7 = bVar12;
          }
        }
        bVar4 = 0 < (long)uVar5;
        uVar5 = uVar5 - 1;
      } while (bVar4);
    }
    pbVar10 = param_2;
    if (param_2 != param_3) {
      pbVar9 = param_1 + 1;
      pbVar7 = param_2;
      do {
        bVar14 = *pbVar7;
        if (bVar14 < *param_1) {
          *pbVar7 = *param_1;
          *param_1 = bVar14;
          if (1 < lVar6) {
            bVar12 = *pbVar9;
            if (lVar6 == 2) {
              uVar5 = 1;
              pbVar10 = pbVar9;
            }
            else {
              bVar13 = param_1[2];
              bVar4 = bVar13 <= bVar12;
              if (bVar12 <= bVar13) {
                bVar12 = bVar13;
              }
              pbVar10 = param_1 + 2;
              if (bVar4) {
                pbVar10 = pbVar9;
              }
              uVar5 = 1;
              if (!bVar4) {
                uVar5 = 2;
              }
            }
            pbVar16 = param_1;
            if (bVar14 <= bVar12) {
              do {
                while( true ) {
                  pbVar15 = pbVar10;
                  *pbVar16 = bVar12;
                  if ((long)(lVar6 - 2U >> 1) < (long)uVar5) goto LAB_00bebcb8;
                  uVar8 = uVar5 << 1 | 1;
                  uVar5 = uVar5 * 2 + 2;
                  pbVar1 = param_1 + uVar8;
                  pbVar16 = pbVar15;
                  if ((long)uVar5 < lVar6) break;
                  bVar12 = *pbVar1;
                  uVar5 = uVar8;
                  pbVar10 = pbVar1;
                  if (bVar12 < bVar14) goto LAB_00bebcb8;
                }
                bVar3 = *pbVar1;
                bVar13 = pbVar1[1];
                bVar12 = bVar3;
                if (bVar3 <= bVar13) {
                  bVar12 = bVar13;
                }
                pbVar10 = pbVar1 + 1;
                if (bVar13 <= bVar3) {
                  uVar5 = uVar8;
                  pbVar10 = pbVar1;
                }
              } while (bVar14 <= bVar12);
LAB_00bebcb8:
              *pbVar15 = bVar14;
            }
          }
        }
        pbVar7 = pbVar7 + 1;
        pbVar10 = param_3;
      } while (pbVar7 != param_3);
    }
    param_3 = pbVar10;
    if (1 < lVar6) {
      do {
        bVar14 = *param_1;
        uVar5 = 0;
        pbVar10 = param_1;
        do {
          uVar11 = uVar5 << 1 | 1;
          uVar8 = uVar5 * 2 + 2;
          pbVar9 = pbVar10 + uVar5 + 1;
          if ((long)uVar8 < lVar6) {
            bVar12 = pbVar10[uVar5 + 2];
            bVar3 = pbVar10[uVar5 + 1];
            bVar13 = bVar3;
            if (bVar3 <= bVar12) {
              bVar13 = bVar12;
            }
            pbVar7 = pbVar10 + uVar5 + 2;
            uVar5 = uVar8;
            if (bVar12 <= bVar3) {
              pbVar7 = pbVar9;
              uVar5 = uVar11;
            }
          }
          else {
            bVar13 = *pbVar9;
            pbVar7 = pbVar9;
            uVar5 = uVar11;
          }
          *pbVar10 = bVar13;
          pbVar10 = pbVar7;
        } while ((long)uVar5 <= (long)(lVar6 - 2U >> 1));
        param_2 = param_2 + -1;
        if (pbVar7 == param_2) {
          *pbVar7 = bVar14;
        }
        else {
          *pbVar7 = *param_2;
          *param_2 = bVar14;
          if (1 < (long)(pbVar7 + (1 - (long)param_1))) {
            uVar5 = (ulong)(pbVar7 + (-1 - (long)param_1)) >> 1;
            bVar14 = *pbVar7;
            bVar12 = param_1[uVar5];
            pbVar10 = param_1 + uVar5;
            if (bVar12 < bVar14) {
              do {
                pbVar9 = pbVar10;
                *pbVar7 = bVar12;
                if (uVar5 == 0) break;
                uVar5 = uVar5 - 1 >> 1;
                bVar12 = param_1[uVar5];
                pbVar7 = pbVar9;
                pbVar10 = param_1 + uVar5;
              } while (bVar12 < bVar14);
              *pbVar9 = bVar14;
            }
          }
        }
        bVar4 = 2 < lVar6;
        lVar6 = lVar6 + -1;
      } while (bVar4);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bebba0"></a> `00bebba0` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bebba4"></a> `00bebba4` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bebba8"></a> `00bebba8` | `c0 0f 00 54` | b.eq 0x00bebda0 | `CONDITIONAL_JUMP`
<a id="insn-00bebbac"></a> `00bebbac` | `28 00 00 cb` | sub x8,x1,x0 | `FALL_THROUGH`
<a id="insn-00bebbb0"></a> `00bebbb0` | `09 09 00 f1` | subs x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebbb4"></a> `00bebbb4` | `0b 07 00 54` | b.lt 0x00bebc94 | `CONDITIONAL_JUMP`
<a id="insn-00bebbb8"></a> `00bebbb8` | `2a fd 41 d3` | lsr x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bebbbc"></a> `00bebbbc` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-00bebbc0"></a> `00bebbc0` | `05 00 00 14` | b 0x00bebbd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebbc4"></a> `00bebbc4` | `ee 01 00 39` | strb w14,[x15] | `FALL_THROUGH`
<a id="insn-00bebbc8"></a> `00bebbc8` | `7f 01 00 f1` | cmp x11,#0x0 | `FALL_THROUGH`
<a id="insn-00bebbcc"></a> `00bebbcc` | `6b 05 00 d1` | sub x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bebbd0"></a> `00bebbd0` | `2d 06 00 54` | b.le 0x00bebc94 | `CONDITIONAL_JUMP`
<a id="insn-00bebbd4"></a> `00bebbd4` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bebbd8"></a> `00bebbd8` | `8b ff ff 54` | b.lt 0x00bebbc8 | `CONDITIONAL_JUMP`
<a id="insn-00bebbdc"></a> `00bebbdc` | `6c f9 7f d3` | lsl x12,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bebbe0"></a> `00bebbe0` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bebbe4"></a> `00bebbe4` | `6d f9 7f b3` | bfm x13,x11,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bebbe8"></a> `00bebbe8` | `8e 09 00 91` | add x14,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bebbec"></a> `00bebbec` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00bebbf0"></a> `00bebbf0` | `0c 00 0d 8b` | add x12,x0,x13 | `FALL_THROUGH`
<a id="insn-00bebbf4"></a> `00bebbf4` | `2a 01 00 54` | b.ge 0x00bebc18 | `CONDITIONAL_JUMP`
<a id="insn-00bebbf8"></a> `00bebbf8` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bebbfc"></a> `00bebbfc` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bebc00"></a> `00bebc00` | `f1 1d 40 38` | ldrb w17,[x15, #0x1]! | `FALL_THROUGH`
<a id="insn-00bebc04"></a> `00bebc04` | `1f 02 11 6b` | cmp w16,w17 | `FALL_THROUGH`
<a id="insn-00bebc08"></a> `00bebc08` | `10 82 91 1a` | csel w16,w16,w17,hi | `FALL_THROUGH`
<a id="insn-00bebc0c"></a> `00bebc0c` | `ec 31 8c 9a` | csel x12,x15,x12,cc | `FALL_THROUGH`
<a id="insn-00bebc10"></a> `00bebc10` | `cd 31 8d 9a` | csel x13,x14,x13,cc | `FALL_THROUGH`
<a id="insn-00bebc14"></a> `00bebc14` | `02 00 00 14` | b 0x00bebc1c | `UNCONDITIONAL_JUMP`
<a id="insn-00bebc18"></a> `00bebc18` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bebc1c"></a> `00bebc1c` | `0f 00 0b 8b` | add x15,x0,x11 | `FALL_THROUGH`
<a id="insn-00bebc20"></a> `00bebc20` | `ee 01 40 39` | ldrb w14,[x15] | `FALL_THROUGH`
<a id="insn-00bebc24"></a> `00bebc24` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bebc28"></a> `00bebc28` | `62 01 00 54` | b.cs 0x00bebc54 | `CONDITIONAL_JUMP`
<a id="insn-00bebc2c"></a> `00bebc2c` | `e7 ff ff 17` | b 0x00bebbc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebc30"></a> `00bebc30` | `e3 03 0c aa` | mov x3,x12 | `FALL_THROUGH`
<a id="insn-00bebc34"></a> `00bebc34` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bebc38"></a> `00bebc38` | `64 1c 40 38` | ldrb w4,[x3, #0x1]! | `FALL_THROUGH`
<a id="insn-00bebc3c"></a> `00bebc3c` | `1f 02 04 6b` | cmp w16,w4 | `FALL_THROUGH`
<a id="insn-00bebc40"></a> `00bebc40` | `10 82 84 1a` | csel w16,w16,w4,hi | `FALL_THROUGH`
<a id="insn-00bebc44"></a> `00bebc44` | `6c 30 8c 9a` | csel x12,x3,x12,cc | `FALL_THROUGH`
<a id="insn-00bebc48"></a> `00bebc48` | `ad 31 91 9a` | csel x13,x13,x17,cc | `FALL_THROUGH`
<a id="insn-00bebc4c"></a> `00bebc4c` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bebc50"></a> `00bebc50` | `a3 fb ff 54` | b.cc 0x00bebbc4 | `CONDITIONAL_JUMP`
<a id="insn-00bebc54"></a> `00bebc54` | `5f 01 0d eb` | cmp x10,x13 | `FALL_THROUGH`
<a id="insn-00bebc58"></a> `00bebc58` | `f0 01 00 39` | strb w16,[x15] | `FALL_THROUGH`
<a id="insn-00bebc5c"></a> `00bebc5c` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bebc60"></a> `00bebc60` | `2b fb ff 54` | b.lt 0x00bebbc4 | `CONDITIONAL_JUMP`
<a id="insn-00bebc64"></a> `00bebc64` | `ac f9 7f d3` | lsl x12,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bebc68"></a> `00bebc68` | `31 00 80 52` | mov w17,#0x1 | `FALL_THROUGH`
<a id="insn-00bebc6c"></a> `00bebc6c` | `b1 f9 7f b3` | bfm x17,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bebc70"></a> `00bebc70` | `8d 09 00 91` | add x13,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bebc74"></a> `00bebc74` | `bf 01 08 eb` | cmp x13,x8 | `FALL_THROUGH`
<a id="insn-00bebc78"></a> `00bebc78` | `0c 00 11 8b` | add x12,x0,x17 | `FALL_THROUGH`
<a id="insn-00bebc7c"></a> `00bebc7c` | `ab fd ff 54` | b.lt 0x00bebc30 | `CONDITIONAL_JUMP`
<a id="insn-00bebc80"></a> `00bebc80` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bebc84"></a> `00bebc84` | `ed 03 11 aa` | mov x13,x17 | `FALL_THROUGH`
<a id="insn-00bebc88"></a> `00bebc88` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bebc8c"></a> `00bebc8c` | `42 fe ff 54` | b.cs 0x00bebc54 | `CONDITIONAL_JUMP`
<a id="insn-00bebc90"></a> `00bebc90` | `cd ff ff 17` | b 0x00bebbc4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebc94"></a> `00bebc94` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bebc98"></a> `00bebc98` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bebc9c"></a> `00bebc9c` | `c0 07 00 54` | b.eq 0x00bebd94 | `CONDITIONAL_JUMP`
<a id="insn-00bebca0"></a> `00bebca0` | `29 fd 41 d3` | lsr x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bebca4"></a> `00bebca4` | `0a 04 00 91` | add x10,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bebca8"></a> `00bebca8` | `0b 08 00 91` | add x11,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00bebcac"></a> `00bebcac` | `2c 00 80 52` | mov w12,#0x1 | `FALL_THROUGH`
<a id="insn-00bebcb0"></a> `00bebcb0` | `ed 03 01 aa` | mov x13,x1 | `FALL_THROUGH`
<a id="insn-00bebcb4"></a> `00bebcb4` | `05 00 00 14` | b 0x00bebcc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebcb8"></a> `00bebcb8` | `2e 02 00 39` | strb w14,[x17] | `FALL_THROUGH`
<a id="insn-00bebcbc"></a> `00bebcbc` | `ad 05 00 91` | add x13,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bebcc0"></a> `00bebcc0` | `bf 01 02 eb` | cmp x13,x2 | `FALL_THROUGH`
<a id="insn-00bebcc4"></a> `00bebcc4` | `60 06 00 54` | b.eq 0x00bebd90 | `CONDITIONAL_JUMP`
<a id="insn-00bebcc8"></a> `00bebcc8` | `ae 01 40 39` | ldrb w14,[x13] | `FALL_THROUGH`
<a id="insn-00bebccc"></a> `00bebccc` | `0f 00 40 39` | ldrb w15,[x0] | `FALL_THROUGH`
<a id="insn-00bebcd0"></a> `00bebcd0` | `df 01 0f 6b` | cmp w14,w15 | `FALL_THROUGH`
<a id="insn-00bebcd4"></a> `00bebcd4` | `42 ff ff 54` | b.cs 0x00bebcbc | `CONDITIONAL_JUMP`
<a id="insn-00bebcd8"></a> `00bebcd8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebcdc"></a> `00bebcdc` | `af 01 00 39` | strb w15,[x13] | `FALL_THROUGH`
<a id="insn-00bebce0"></a> `00bebce0` | `0e 00 00 39` | strb w14,[x0] | `FALL_THROUGH`
<a id="insn-00bebce4"></a> `00bebce4` | `cb fe ff 54` | b.lt 0x00bebcbc | `CONDITIONAL_JUMP`
<a id="insn-00bebce8"></a> `00bebce8` | `4f 01 40 39` | ldrb w15,[x10] | `FALL_THROUGH`
<a id="insn-00bebcec"></a> `00bebcec` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebcf0"></a> `00bebcf0` | `c1 00 00 54` | b.ne 0x00bebd08 | `CONDITIONAL_JUMP`
<a id="insn-00bebcf4"></a> `00bebcf4` | `f0 03 0a aa` | mov x16,x10 | `FALL_THROUGH`
<a id="insn-00bebcf8"></a> `00bebcf8` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bebcfc"></a> `00bebcfc` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bebd00"></a> `00bebd00` | `e3 fd ff 54` | b.cc 0x00bebcbc | `CONDITIONAL_JUMP`
<a id="insn-00bebd04"></a> `00bebd04` | `08 00 00 14` | b 0x00bebd24 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebd08"></a> `00bebd08` | `70 01 40 39` | ldrb w16,[x11] | `FALL_THROUGH`
<a id="insn-00bebd0c"></a> `00bebd0c` | `ff 01 10 6b` | cmp w15,w16 | `FALL_THROUGH`
<a id="insn-00bebd10"></a> `00bebd10` | `ef 81 90 1a` | csel w15,w15,w16,hi | `FALL_THROUGH`
<a id="insn-00bebd14"></a> `00bebd14` | `70 31 8a 9a` | csel x16,x11,x10,cc | `FALL_THROUGH`
<a id="insn-00bebd18"></a> `00bebd18` | `83 25 8c 9a` | cinc x3,x12,cc | `FALL_THROUGH`
<a id="insn-00bebd1c"></a> `00bebd1c` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bebd20"></a> `00bebd20` | `e3 fc ff 54` | b.cc 0x00bebcbc | `CONDITIONAL_JUMP`
<a id="insn-00bebd24"></a> `00bebd24` | `f1 03 00 aa` | mov x17,x0 | `FALL_THROUGH`
<a id="insn-00bebd28"></a> `00bebd28` | `0a 00 00 14` | b 0x00bebd50 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebd2c"></a> `00bebd2c` | `e5 03 10 aa` | mov x5,x16 | `FALL_THROUGH`
<a id="insn-00bebd30"></a> `00bebd30` | `0f 02 40 39` | ldrb w15,[x16] | `FALL_THROUGH`
<a id="insn-00bebd34"></a> `00bebd34` | `a6 1c 40 38` | ldrb w6,[x5, #0x1]! | `FALL_THROUGH`
<a id="insn-00bebd38"></a> `00bebd38` | `ff 01 06 6b` | cmp w15,w6 | `FALL_THROUGH`
<a id="insn-00bebd3c"></a> `00bebd3c` | `ef 81 86 1a` | csel w15,w15,w6,hi | `FALL_THROUGH`
<a id="insn-00bebd40"></a> `00bebd40` | `b0 30 90 9a` | csel x16,x5,x16,cc | `FALL_THROUGH`
<a id="insn-00bebd44"></a> `00bebd44` | `63 30 84 9a` | csel x3,x3,x4,cc | `FALL_THROUGH`
<a id="insn-00bebd48"></a> `00bebd48` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bebd4c"></a> `00bebd4c` | `63 fb ff 54` | b.cc 0x00bebcb8 | `CONDITIONAL_JUMP`
<a id="insn-00bebd50"></a> `00bebd50` | `3f 01 03 eb` | cmp x9,x3 | `FALL_THROUGH`
<a id="insn-00bebd54"></a> `00bebd54` | `2f 02 00 39` | strb w15,[x17] | `FALL_THROUGH`
<a id="insn-00bebd58"></a> `00bebd58` | `f1 03 10 aa` | mov x17,x16 | `FALL_THROUGH`
<a id="insn-00bebd5c"></a> `00bebd5c` | `eb fa ff 54` | b.lt 0x00bebcb8 | `CONDITIONAL_JUMP`
<a id="insn-00bebd60"></a> `00bebd60` | `6f f8 7f d3` | lsl x15,x3,#0x1 | `FALL_THROUGH`
<a id="insn-00bebd64"></a> `00bebd64` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00bebd68"></a> `00bebd68` | `64 f8 7f b3` | bfm x4,x3,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bebd6c"></a> `00bebd6c` | `e3 09 00 91` | add x3,x15,#0x2 | `FALL_THROUGH`
<a id="insn-00bebd70"></a> `00bebd70` | `7f 00 08 eb` | cmp x3,x8 | `FALL_THROUGH`
<a id="insn-00bebd74"></a> `00bebd74` | `10 00 04 8b` | add x16,x0,x4 | `FALL_THROUGH`
<a id="insn-00bebd78"></a> `00bebd78` | `ab fd ff 54` | b.lt 0x00bebd2c | `CONDITIONAL_JUMP`
<a id="insn-00bebd7c"></a> `00bebd7c` | `0f 02 40 39` | ldrb w15,[x16] | `FALL_THROUGH`
<a id="insn-00bebd80"></a> `00bebd80` | `e3 03 04 aa` | mov x3,x4 | `FALL_THROUGH`
<a id="insn-00bebd84"></a> `00bebd84` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bebd88"></a> `00bebd88` | `42 fe ff 54` | b.cs 0x00bebd50 | `CONDITIONAL_JUMP`
<a id="insn-00bebd8c"></a> `00bebd8c` | `cb ff ff 17` | b 0x00bebcb8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebd90"></a> `00bebd90` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bebd94"></a> `00bebd94` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebd98"></a> `00bebd98` | `0a 01 00 54` | b.ge 0x00bebdb8 | `CONDITIONAL_JUMP`
<a id="insn-00bebd9c"></a> `00bebd9c` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00bebda0"></a> `00bebda0` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00bebda4"></a> `00bebda4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bebda8"></a> `00bebda8` | `2a 01 00 39` | strb w10,[x9] | `FALL_THROUGH`
<a id="insn-00bebdac"></a> `00bebdac` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebdb0"></a> `00bebdb0` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bebdb4"></a> `00bebdb4` | `4d ff ff 54` | b.le 0x00bebd9c | `CONDITIONAL_JUMP`
<a id="insn-00bebdb8"></a> `00bebdb8` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bebdbc"></a> `00bebdbc` | `0a 00 40 39` | ldrb w10,[x0] | `FALL_THROUGH`
<a id="insn-00bebdc0"></a> `00bebdc0` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00bebdc4"></a> `00bebdc4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bebdc8"></a> `00bebdc8` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00bebdcc"></a> `00bebdcc` | `0b 00 00 14` | b 0x00bebdf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebdd0"></a> `00bebdd0` | `2d 2e 40 38` | ldrb w13,[x17, #0x2]! | `FALL_THROUGH`
<a id="insn-00bebdd4"></a> `00bebdd4` | `2f f2 5f 38` | ldurb w15,[x17, #-0x1] | `FALL_THROUGH`
<a id="insn-00bebdd8"></a> `00bebdd8` | `ff 01 0d 6b` | cmp w15,w13 | `FALL_THROUGH`
<a id="insn-00bebddc"></a> `00bebddc` | `ef 81 8d 1a` | csel w15,w15,w13,hi | `FALL_THROUGH`
<a id="insn-00bebde0"></a> `00bebde0` | `29 32 89 9a` | csel x9,x17,x9,cc | `FALL_THROUGH`
<a id="insn-00bebde4"></a> `00bebde4` | `0d 32 8e 9a` | csel x13,x16,x14,cc | `FALL_THROUGH`
<a id="insn-00bebde8"></a> `00bebde8` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bebdec"></a> `00bebdec` | `8f 01 00 39` | strb w15,[x12] | `FALL_THROUGH`
<a id="insn-00bebdf0"></a> `00bebdf0` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00bebdf4"></a> `00bebdf4` | `8c 01 00 54` | b.gt 0x00bebe24 | `CONDITIONAL_JUMP`
<a id="insn-00bebdf8"></a> `00bebdf8` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bebdfc"></a> `00bebdfc` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe00"></a> `00bebe00` | `91 01 0d 8b` | add x17,x12,x13 | `FALL_THROUGH`
<a id="insn-00bebe04"></a> `00bebe04` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bebe08"></a> `00bebe08` | `30 09 00 91` | add x16,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bebe0c"></a> `00bebe0c` | `29 06 00 91` | add x9,x17,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe10"></a> `00bebe10` | `1f 02 08 eb` | cmp x16,x8 | `FALL_THROUGH`
<a id="insn-00bebe14"></a> `00bebe14` | `eb fd ff 54` | b.lt 0x00bebdd0 | `CONDITIONAL_JUMP`
<a id="insn-00bebe18"></a> `00bebe18` | `2f 01 40 39` | ldrb w15,[x9] | `FALL_THROUGH`
<a id="insn-00bebe1c"></a> `00bebe1c` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00bebe20"></a> `00bebe20` | `f2 ff ff 17` | b 0x00bebde8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bebe24"></a> `00bebe24` | `21 04 00 d1` | sub x1,x1,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe28"></a> `00bebe28` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00bebe2c"></a> `00bebe2c` | `e0 fb ff 54` | b.eq 0x00bebda8 | `CONDITIONAL_JUMP`
<a id="insn-00bebe30"></a> `00bebe30` | `2b 00 40 39` | ldrb w11,[x1] | `FALL_THROUGH`
<a id="insn-00bebe34"></a> `00bebe34` | `2c 01 00 cb` | sub x12,x9,x0 | `FALL_THROUGH`
<a id="insn-00bebe38"></a> `00bebe38` | `8c 05 00 91` | add x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe3c"></a> `00bebe3c` | `2b 01 00 39` | strb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bebe40"></a> `00bebe40` | `8b 09 00 f1` | subs x11,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bebe44"></a> `00bebe44` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00bebe48"></a> `00bebe48` | `2b fb ff 54` | b.lt 0x00bebdac | `CONDITIONAL_JUMP`
<a id="insn-00bebe4c"></a> `00bebe4c` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe50"></a> `00bebe50` | `2b 01 40 39` | ldrb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bebe54"></a> `00bebe54` | `0c 00 0a 8b` | add x12,x0,x10 | `FALL_THROUGH`
<a id="insn-00bebe58"></a> `00bebe58` | `8d 01 40 39` | ldrb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bebe5c"></a> `00bebe5c` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00bebe60"></a> `00bebe60` | `62 fa ff 54` | b.cs 0x00bebdac | `CONDITIONAL_JUMP`
<a id="insn-00bebe64"></a> `00bebe64` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00bebe68"></a> `00bebe68` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00bebe6c"></a> `00bebe6c` | `cd 01 00 39` | strb w13,[x14] | `FALL_THROUGH`
<a id="insn-00bebe70"></a> `00bebe70` | `ea 00 00 b4` | cbz x10,0x00bebe8c | `CONDITIONAL_JUMP`
<a id="insn-00bebe74"></a> `00bebe74` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe78"></a> `00bebe78` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bebe7c"></a> `00bebe7c` | `0c 00 0a 8b` | add x12,x0,x10 | `FALL_THROUGH`
<a id="insn-00bebe80"></a> `00bebe80` | `8d 01 40 39` | ldrb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bebe84"></a> `00bebe84` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00bebe88"></a> `00bebe88` | `e3 fe ff 54` | b.cc 0x00bebe64 | `CONDITIONAL_JUMP`
<a id="insn-00bebe8c"></a> `00bebe8c` | `2b 01 00 39` | strb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bebe90"></a> `00bebe90` | `c7 ff ff 17` | b 0x00bebdac | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bebba0`](#insn-00bebba0) 範囲 `[['00bebba0', '00bebbab']]`
  - `CONDITIONAL_JUMP` [`00bebba8`](#insn-00bebba8) → [`00bebda0`](#insn-00bebda0)
  - `FALL_THROUGH` [`00bebba8`](#insn-00bebba8) → [`00bebbac`](#insn-00bebbac)
- ブロック [`00bebbac`](#insn-00bebbac) 範囲 `[['00bebbac', '00bebbb7']]`
  - `CONDITIONAL_JUMP` [`00bebbb4`](#insn-00bebbb4) → [`00bebc94`](#insn-00bebc94)
  - `FALL_THROUGH` [`00bebbb4`](#insn-00bebbb4) → [`00bebbb8`](#insn-00bebbb8)
- ブロック [`00bebbb8`](#insn-00bebbb8) 範囲 `[['00bebbb8', '00bebbc3']]`
  - `UNCONDITIONAL_JUMP` [`00bebbc0`](#insn-00bebbc0) → [`00bebbd4`](#insn-00bebbd4)
- ブロック [`00bebbc4`](#insn-00bebbc4) 範囲 `[['00bebbc4', '00bebbc7']]`
  - `FALL_THROUGH` [`00bebbc4`](#insn-00bebbc4) → [`00bebbc8`](#insn-00bebbc8)
- ブロック [`00bebbc8`](#insn-00bebbc8) 範囲 `[['00bebbc8', '00bebbd3']]`
  - `CONDITIONAL_JUMP` [`00bebbd0`](#insn-00bebbd0) → [`00bebc94`](#insn-00bebc94)
  - `FALL_THROUGH` [`00bebbd0`](#insn-00bebbd0) → [`00bebbd4`](#insn-00bebbd4)
- ブロック [`00bebbd4`](#insn-00bebbd4) 範囲 `[['00bebbd4', '00bebbdb']]`
  - `CONDITIONAL_JUMP` [`00bebbd8`](#insn-00bebbd8) → [`00bebbc8`](#insn-00bebbc8)
  - `FALL_THROUGH` [`00bebbd8`](#insn-00bebbd8) → [`00bebbdc`](#insn-00bebbdc)
- ブロック [`00bebbdc`](#insn-00bebbdc) 範囲 `[['00bebbdc', '00bebbf7']]`
  - `CONDITIONAL_JUMP` [`00bebbf4`](#insn-00bebbf4) → [`00bebc18`](#insn-00bebc18)
  - `FALL_THROUGH` [`00bebbf4`](#insn-00bebbf4) → [`00bebbf8`](#insn-00bebbf8)
- ブロック [`00bebbf8`](#insn-00bebbf8) 範囲 `[['00bebbf8', '00bebc17']]`
  - `UNCONDITIONAL_JUMP` [`00bebc14`](#insn-00bebc14) → [`00bebc1c`](#insn-00bebc1c)
- ブロック [`00bebc18`](#insn-00bebc18) 範囲 `[['00bebc18', '00bebc1b']]`
  - `FALL_THROUGH` [`00bebc18`](#insn-00bebc18) → [`00bebc1c`](#insn-00bebc1c)
- ブロック [`00bebc1c`](#insn-00bebc1c) 範囲 `[['00bebc1c', '00bebc2b']]`
  - `CONDITIONAL_JUMP` [`00bebc28`](#insn-00bebc28) → [`00bebc54`](#insn-00bebc54)
  - `FALL_THROUGH` [`00bebc28`](#insn-00bebc28) → [`00bebc2c`](#insn-00bebc2c)
- ブロック [`00bebc2c`](#insn-00bebc2c) 範囲 `[['00bebc2c', '00bebc2f']]`
  - `UNCONDITIONAL_JUMP` [`00bebc2c`](#insn-00bebc2c) → [`00bebbc8`](#insn-00bebbc8)
- ブロック [`00bebc30`](#insn-00bebc30) 範囲 `[['00bebc30', '00bebc53']]`
  - `CONDITIONAL_JUMP` [`00bebc50`](#insn-00bebc50) → [`00bebbc4`](#insn-00bebbc4)
  - `FALL_THROUGH` [`00bebc50`](#insn-00bebc50) → [`00bebc54`](#insn-00bebc54)
- ブロック [`00bebc54`](#insn-00bebc54) 範囲 `[['00bebc54', '00bebc63']]`
  - `CONDITIONAL_JUMP` [`00bebc60`](#insn-00bebc60) → [`00bebbc4`](#insn-00bebbc4)
  - `FALL_THROUGH` [`00bebc60`](#insn-00bebc60) → [`00bebc64`](#insn-00bebc64)
- ブロック [`00bebc64`](#insn-00bebc64) 範囲 `[['00bebc64', '00bebc7f']]`
  - `CONDITIONAL_JUMP` [`00bebc7c`](#insn-00bebc7c) → [`00bebc30`](#insn-00bebc30)
  - `FALL_THROUGH` [`00bebc7c`](#insn-00bebc7c) → [`00bebc80`](#insn-00bebc80)
- ブロック [`00bebc80`](#insn-00bebc80) 範囲 `[['00bebc80', '00bebc8f']]`
  - `CONDITIONAL_JUMP` [`00bebc8c`](#insn-00bebc8c) → [`00bebc54`](#insn-00bebc54)
  - `FALL_THROUGH` [`00bebc8c`](#insn-00bebc8c) → [`00bebc90`](#insn-00bebc90)
- ブロック [`00bebc90`](#insn-00bebc90) 範囲 `[['00bebc90', '00bebc93']]`
  - `UNCONDITIONAL_JUMP` [`00bebc90`](#insn-00bebc90) → [`00bebbc4`](#insn-00bebbc4)
- ブロック [`00bebc94`](#insn-00bebc94) 範囲 `[['00bebc94', '00bebc9f']]`
  - `CONDITIONAL_JUMP` [`00bebc9c`](#insn-00bebc9c) → [`00bebd94`](#insn-00bebd94)
  - `FALL_THROUGH` [`00bebc9c`](#insn-00bebc9c) → [`00bebca0`](#insn-00bebca0)
- ブロック [`00bebca0`](#insn-00bebca0) 範囲 `[['00bebca0', '00bebcb7']]`
  - `UNCONDITIONAL_JUMP` [`00bebcb4`](#insn-00bebcb4) → [`00bebcc8`](#insn-00bebcc8)
- ブロック [`00bebcb8`](#insn-00bebcb8) 範囲 `[['00bebcb8', '00bebcbb']]`
  - `FALL_THROUGH` [`00bebcb8`](#insn-00bebcb8) → [`00bebcbc`](#insn-00bebcbc)
- ブロック [`00bebcbc`](#insn-00bebcbc) 範囲 `[['00bebcbc', '00bebcc7']]`
  - `CONDITIONAL_JUMP` [`00bebcc4`](#insn-00bebcc4) → [`00bebd90`](#insn-00bebd90)
  - `FALL_THROUGH` [`00bebcc4`](#insn-00bebcc4) → [`00bebcc8`](#insn-00bebcc8)
- ブロック [`00bebcc8`](#insn-00bebcc8) 範囲 `[['00bebcc8', '00bebcd7']]`
  - `CONDITIONAL_JUMP` [`00bebcd4`](#insn-00bebcd4) → [`00bebcbc`](#insn-00bebcbc)
  - `FALL_THROUGH` [`00bebcd4`](#insn-00bebcd4) → [`00bebcd8`](#insn-00bebcd8)
- ブロック [`00bebcd8`](#insn-00bebcd8) 範囲 `[['00bebcd8', '00bebce7']]`
  - `CONDITIONAL_JUMP` [`00bebce4`](#insn-00bebce4) → [`00bebcbc`](#insn-00bebcbc)
  - `FALL_THROUGH` [`00bebce4`](#insn-00bebce4) → [`00bebce8`](#insn-00bebce8)
- ブロック [`00bebce8`](#insn-00bebce8) 範囲 `[['00bebce8', '00bebcf3']]`
  - `CONDITIONAL_JUMP` [`00bebcf0`](#insn-00bebcf0) → [`00bebd08`](#insn-00bebd08)
  - `FALL_THROUGH` [`00bebcf0`](#insn-00bebcf0) → [`00bebcf4`](#insn-00bebcf4)
- ブロック [`00bebcf4`](#insn-00bebcf4) 範囲 `[['00bebcf4', '00bebd03']]`
  - `CONDITIONAL_JUMP` [`00bebd00`](#insn-00bebd00) → [`00bebcbc`](#insn-00bebcbc)
  - `FALL_THROUGH` [`00bebd00`](#insn-00bebd00) → [`00bebd04`](#insn-00bebd04)
- ブロック [`00bebd04`](#insn-00bebd04) 範囲 `[['00bebd04', '00bebd07']]`
  - `UNCONDITIONAL_JUMP` [`00bebd04`](#insn-00bebd04) → [`00bebd24`](#insn-00bebd24)
- ブロック [`00bebd08`](#insn-00bebd08) 範囲 `[['00bebd08', '00bebd23']]`
  - `CONDITIONAL_JUMP` [`00bebd20`](#insn-00bebd20) → [`00bebcbc`](#insn-00bebcbc)
  - `FALL_THROUGH` [`00bebd20`](#insn-00bebd20) → [`00bebd24`](#insn-00bebd24)
- ブロック [`00bebd24`](#insn-00bebd24) 範囲 `[['00bebd24', '00bebd2b']]`
  - `UNCONDITIONAL_JUMP` [`00bebd28`](#insn-00bebd28) → [`00bebd50`](#insn-00bebd50)
- ブロック [`00bebd2c`](#insn-00bebd2c) 範囲 `[['00bebd2c', '00bebd4f']]`
  - `CONDITIONAL_JUMP` [`00bebd4c`](#insn-00bebd4c) → [`00bebcb8`](#insn-00bebcb8)
  - `FALL_THROUGH` [`00bebd4c`](#insn-00bebd4c) → [`00bebd50`](#insn-00bebd50)
- ブロック [`00bebd50`](#insn-00bebd50) 範囲 `[['00bebd50', '00bebd5f']]`
  - `CONDITIONAL_JUMP` [`00bebd5c`](#insn-00bebd5c) → [`00bebcb8`](#insn-00bebcb8)
  - `FALL_THROUGH` [`00bebd5c`](#insn-00bebd5c) → [`00bebd60`](#insn-00bebd60)
- ブロック [`00bebd60`](#insn-00bebd60) 範囲 `[['00bebd60', '00bebd7b']]`
  - `CONDITIONAL_JUMP` [`00bebd78`](#insn-00bebd78) → [`00bebd2c`](#insn-00bebd2c)
  - `FALL_THROUGH` [`00bebd78`](#insn-00bebd78) → [`00bebd7c`](#insn-00bebd7c)
- ブロック [`00bebd7c`](#insn-00bebd7c) 範囲 `[['00bebd7c', '00bebd8b']]`
  - `CONDITIONAL_JUMP` [`00bebd88`](#insn-00bebd88) → [`00bebd50`](#insn-00bebd50)
  - `FALL_THROUGH` [`00bebd88`](#insn-00bebd88) → [`00bebd8c`](#insn-00bebd8c)
- ブロック [`00bebd8c`](#insn-00bebd8c) 範囲 `[['00bebd8c', '00bebd8f']]`
  - `UNCONDITIONAL_JUMP` [`00bebd8c`](#insn-00bebd8c) → [`00bebcb8`](#insn-00bebcb8)
- ブロック [`00bebd90`](#insn-00bebd90) 範囲 `[['00bebd90', '00bebd93']]`
  - `FALL_THROUGH` [`00bebd90`](#insn-00bebd90) → [`00bebd94`](#insn-00bebd94)
- ブロック [`00bebd94`](#insn-00bebd94) 範囲 `[['00bebd94', '00bebd9b']]`
  - `CONDITIONAL_JUMP` [`00bebd98`](#insn-00bebd98) → [`00bebdb8`](#insn-00bebdb8)
  - `FALL_THROUGH` [`00bebd98`](#insn-00bebd98) → [`00bebd9c`](#insn-00bebd9c)
- ブロック [`00bebd9c`](#insn-00bebd9c) 範囲 `[['00bebd9c', '00bebd9f']]`
  - `FALL_THROUGH` [`00bebd9c`](#insn-00bebd9c) → [`00bebda0`](#insn-00bebda0)
- ブロック [`00bebda0`](#insn-00bebda0) 範囲 `[['00bebda0', '00bebda7']]`
- ブロック [`00bebda8`](#insn-00bebda8) 範囲 `[['00bebda8', '00bebdab']]`
  - `FALL_THROUGH` [`00bebda8`](#insn-00bebda8) → [`00bebdac`](#insn-00bebdac)
- ブロック [`00bebdac`](#insn-00bebdac) 範囲 `[['00bebdac', '00bebdb7']]`
  - `CONDITIONAL_JUMP` [`00bebdb4`](#insn-00bebdb4) → [`00bebd9c`](#insn-00bebd9c)
  - `FALL_THROUGH` [`00bebdb4`](#insn-00bebdb4) → [`00bebdb8`](#insn-00bebdb8)
- ブロック [`00bebdb8`](#insn-00bebdb8) 範囲 `[['00bebdb8', '00bebdcf']]`
  - `UNCONDITIONAL_JUMP` [`00bebdcc`](#insn-00bebdcc) → [`00bebdf8`](#insn-00bebdf8)
- ブロック [`00bebdd0`](#insn-00bebdd0) 範囲 `[['00bebdd0', '00bebde7']]`
  - `FALL_THROUGH` [`00bebde4`](#insn-00bebde4) → [`00bebde8`](#insn-00bebde8)
- ブロック [`00bebde8`](#insn-00bebde8) 範囲 `[['00bebde8', '00bebdf7']]`
  - `CONDITIONAL_JUMP` [`00bebdf4`](#insn-00bebdf4) → [`00bebe24`](#insn-00bebe24)
  - `FALL_THROUGH` [`00bebdf4`](#insn-00bebdf4) → [`00bebdf8`](#insn-00bebdf8)
- ブロック [`00bebdf8`](#insn-00bebdf8) 範囲 `[['00bebdf8', '00bebe17']]`
  - `CONDITIONAL_JUMP` [`00bebe14`](#insn-00bebe14) → [`00bebdd0`](#insn-00bebdd0)
  - `FALL_THROUGH` [`00bebe14`](#insn-00bebe14) → [`00bebe18`](#insn-00bebe18)
- ブロック [`00bebe18`](#insn-00bebe18) 範囲 `[['00bebe18', '00bebe23']]`
  - `UNCONDITIONAL_JUMP` [`00bebe20`](#insn-00bebe20) → [`00bebde8`](#insn-00bebde8)
- ブロック [`00bebe24`](#insn-00bebe24) 範囲 `[['00bebe24', '00bebe2f']]`
  - `CONDITIONAL_JUMP` [`00bebe2c`](#insn-00bebe2c) → [`00bebda8`](#insn-00bebda8)
  - `FALL_THROUGH` [`00bebe2c`](#insn-00bebe2c) → [`00bebe30`](#insn-00bebe30)
- ブロック [`00bebe30`](#insn-00bebe30) 範囲 `[['00bebe30', '00bebe4b']]`
  - `CONDITIONAL_JUMP` [`00bebe48`](#insn-00bebe48) → [`00bebdac`](#insn-00bebdac)
  - `FALL_THROUGH` [`00bebe48`](#insn-00bebe48) → [`00bebe4c`](#insn-00bebe4c)
- ブロック [`00bebe4c`](#insn-00bebe4c) 範囲 `[['00bebe4c', '00bebe63']]`
  - `CONDITIONAL_JUMP` [`00bebe60`](#insn-00bebe60) → [`00bebdac`](#insn-00bebdac)
  - `FALL_THROUGH` [`00bebe60`](#insn-00bebe60) → [`00bebe64`](#insn-00bebe64)
- ブロック [`00bebe64`](#insn-00bebe64) 範囲 `[['00bebe64', '00bebe73']]`
  - `CONDITIONAL_JUMP` [`00bebe70`](#insn-00bebe70) → [`00bebe8c`](#insn-00bebe8c)
  - `FALL_THROUGH` [`00bebe70`](#insn-00bebe70) → [`00bebe74`](#insn-00bebe74)
- ブロック [`00bebe74`](#insn-00bebe74) 範囲 `[['00bebe74', '00bebe8b']]`
  - `CONDITIONAL_JUMP` [`00bebe88`](#insn-00bebe88) → [`00bebe64`](#insn-00bebe64)
  - `FALL_THROUGH` [`00bebe88`](#insn-00bebe88) → [`00bebe8c`](#insn-00bebe8c)
- ブロック [`00bebe8c`](#insn-00bebe8c) 範囲 `[['00bebe8c', '00bebe93']]`
  - `UNCONDITIONAL_JUMP` [`00bebe90`](#insn-00bebe90) → [`00bebdac`](#insn-00bebdac)

## 命令位置別の参照

- [`00bebba8`](#insn-00bebba8) → [`00bebda0`](#insn-00bebda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebbb4`](#insn-00bebbb4) → [`00bebc94`](#insn-00bebc94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebbc0`](#insn-00bebbc0) → [`00bebbd4`](#insn-00bebbd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebbd0`](#insn-00bebbd0) → [`00bebc94`](#insn-00bebc94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebbd8`](#insn-00bebbd8) → [`00bebbc8`](#insn-00bebbc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebbf4`](#insn-00bebbf4) → [`00bebc18`](#insn-00bebc18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc14`](#insn-00bebc14) → [`00bebc1c`](#insn-00bebc1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc28`](#insn-00bebc28) → [`00bebc54`](#insn-00bebc54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc2c`](#insn-00bebc2c) → [`00bebbc8`](#insn-00bebbc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc50`](#insn-00bebc50) → [`00bebbc4`](#insn-00bebbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc60`](#insn-00bebc60) → [`00bebbc4`](#insn-00bebbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc7c`](#insn-00bebc7c) → [`00bebc30`](#insn-00bebc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc8c`](#insn-00bebc8c) → [`00bebc54`](#insn-00bebc54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc90`](#insn-00bebc90) → [`00bebbc4`](#insn-00bebbc4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebc9c`](#insn-00bebc9c) → [`00bebd94`](#insn-00bebd94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebcb4`](#insn-00bebcb4) → [`00bebcc8`](#insn-00bebcc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebcc4`](#insn-00bebcc4) → [`00bebd90`](#insn-00bebd90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebcd4`](#insn-00bebcd4) → [`00bebcbc`](#insn-00bebcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebce4`](#insn-00bebce4) → [`00bebcbc`](#insn-00bebcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebcf0`](#insn-00bebcf0) → [`00bebd08`](#insn-00bebd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd00`](#insn-00bebd00) → [`00bebcbc`](#insn-00bebcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd04`](#insn-00bebd04) → [`00bebd24`](#insn-00bebd24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd20`](#insn-00bebd20) → [`00bebcbc`](#insn-00bebcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd28`](#insn-00bebd28) → [`00bebd50`](#insn-00bebd50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd4c`](#insn-00bebd4c) → [`00bebcb8`](#insn-00bebcb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd5c`](#insn-00bebd5c) → [`00bebcb8`](#insn-00bebcb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd78`](#insn-00bebd78) → [`00bebd2c`](#insn-00bebd2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd88`](#insn-00bebd88) → [`00bebd50`](#insn-00bebd50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd8c`](#insn-00bebd8c) → [`00bebcb8`](#insn-00bebcb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebd98`](#insn-00bebd98) → [`00bebdb8`](#insn-00bebdb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebdb4`](#insn-00bebdb4) → [`00bebd9c`](#insn-00bebd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebdcc`](#insn-00bebdcc) → [`00bebdf8`](#insn-00bebdf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebdf4`](#insn-00bebdf4) → [`00bebe24`](#insn-00bebe24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe14`](#insn-00bebe14) → [`00bebdd0`](#insn-00bebdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe20`](#insn-00bebe20) → [`00bebde8`](#insn-00bebde8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe2c`](#insn-00bebe2c) → [`00bebda8`](#insn-00bebda8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe48`](#insn-00bebe48) → [`00bebdac`](#insn-00bebdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe60`](#insn-00bebe60) → [`00bebdac`](#insn-00bebdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe70`](#insn-00bebe70) → [`00bebe8c`](#insn-00bebe8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe88`](#insn-00bebe88) → [`00bebe64`](#insn-00bebe64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bebe90`](#insn-00bebe90) → [`00bebdac`](#insn-00bebdac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bebba8`](#insn-00bebba8)

~~~json
{
  "source": "00bebba8",
  "target": "00bebda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebbb4`](#insn-00bebbb4)

~~~json
{
  "source": "00bebbb4",
  "target": "00bebc94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebbc0`](#insn-00bebbc0)

~~~json
{
  "source": "00bebbc0",
  "target": "00bebbd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebbd0`](#insn-00bebbd0)

~~~json
{
  "source": "00bebbd0",
  "target": "00bebc94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebbd8`](#insn-00bebbd8)

~~~json
{
  "source": "00bebbd8",
  "target": "00bebbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebbf4`](#insn-00bebbf4)

~~~json
{
  "source": "00bebbf4",
  "target": "00bebc18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc14`](#insn-00bebc14)

~~~json
{
  "source": "00bebc14",
  "target": "00bebc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc28`](#insn-00bebc28)

~~~json
{
  "source": "00bebc28",
  "target": "00bebc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc2c`](#insn-00bebc2c)

~~~json
{
  "source": "00bebc2c",
  "target": "00bebbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc50`](#insn-00bebc50)

~~~json
{
  "source": "00bebc50",
  "target": "00bebbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc60`](#insn-00bebc60)

~~~json
{
  "source": "00bebc60",
  "target": "00bebbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc7c`](#insn-00bebc7c)

~~~json
{
  "source": "00bebc7c",
  "target": "00bebc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc8c`](#insn-00bebc8c)

~~~json
{
  "source": "00bebc8c",
  "target": "00bebc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc90`](#insn-00bebc90)

~~~json
{
  "source": "00bebc90",
  "target": "00bebbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebc9c`](#insn-00bebc9c)

~~~json
{
  "source": "00bebc9c",
  "target": "00bebd94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebcb4`](#insn-00bebcb4)

~~~json
{
  "source": "00bebcb4",
  "target": "00bebcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebcc4`](#insn-00bebcc4)

~~~json
{
  "source": "00bebcc4",
  "target": "00bebd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebcd4`](#insn-00bebcd4)

~~~json
{
  "source": "00bebcd4",
  "target": "00bebcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebce4`](#insn-00bebce4)

~~~json
{
  "source": "00bebce4",
  "target": "00bebcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebcf0`](#insn-00bebcf0)

~~~json
{
  "source": "00bebcf0",
  "target": "00bebd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd00`](#insn-00bebd00)

~~~json
{
  "source": "00bebd00",
  "target": "00bebcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd04`](#insn-00bebd04)

~~~json
{
  "source": "00bebd04",
  "target": "00bebd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd20`](#insn-00bebd20)

~~~json
{
  "source": "00bebd20",
  "target": "00bebcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd28`](#insn-00bebd28)

~~~json
{
  "source": "00bebd28",
  "target": "00bebd50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd4c`](#insn-00bebd4c)

~~~json
{
  "source": "00bebd4c",
  "target": "00bebcb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd5c`](#insn-00bebd5c)

~~~json
{
  "source": "00bebd5c",
  "target": "00bebcb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd78`](#insn-00bebd78)

~~~json
{
  "source": "00bebd78",
  "target": "00bebd2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd88`](#insn-00bebd88)

~~~json
{
  "source": "00bebd88",
  "target": "00bebd50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd8c`](#insn-00bebd8c)

~~~json
{
  "source": "00bebd8c",
  "target": "00bebcb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebd98`](#insn-00bebd98)

~~~json
{
  "source": "00bebd98",
  "target": "00bebdb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebdb4`](#insn-00bebdb4)

~~~json
{
  "source": "00bebdb4",
  "target": "00bebd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebdcc`](#insn-00bebdcc)

~~~json
{
  "source": "00bebdcc",
  "target": "00bebdf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebdf4`](#insn-00bebdf4)

~~~json
{
  "source": "00bebdf4",
  "target": "00bebe24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe14`](#insn-00bebe14)

~~~json
{
  "source": "00bebe14",
  "target": "00bebdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe20`](#insn-00bebe20)

~~~json
{
  "source": "00bebe20",
  "target": "00bebde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe2c`](#insn-00bebe2c)

~~~json
{
  "source": "00bebe2c",
  "target": "00bebda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe48`](#insn-00bebe48)

~~~json
{
  "source": "00bebe48",
  "target": "00bebdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe60`](#insn-00bebe60)

~~~json
{
  "source": "00bebe60",
  "target": "00bebdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe70`](#insn-00bebe70)

~~~json
{
  "source": "00bebe70",
  "target": "00bebe8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe88`](#insn-00bebe88)

~~~json
{
  "source": "00bebe88",
  "target": "00bebe64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bebe90`](#insn-00bebe90)

~~~json
{
  "source": "00bebe90",
  "target": "00bebdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
