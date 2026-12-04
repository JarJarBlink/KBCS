# 00beb0dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0063.md#review-04e1fb0159ba30b354bfdca0b28eb349)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beb0dc",
  "name": "FUN_00beb0dc",
  "size": 704,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4d2a269bf5a6d8a2640938e067e6ac104fccb7ba71cef66315c17fb819cabab0",
  "source_text_sha256": "4d2a269bf5a6d8a2640938e067e6ac104fccb7ba71cef66315c17fb819cabab0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beb0dc",
        "00beb39b"
      ]
    ],
    "bytes_sha256": "6f52902134c9dab7f789df2dc0cf80f3924287b00bef9e3f8a65ecfc4149638c",
    "instruction_count": 176,
    "instruction_bytes": 704,
    "body_bytes": 704,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be43c8](../00be4/00be43c8.md)

## 呼び出し先

- [00beb39c](../00beb/00beb39c.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4835 bytes

~~~c

bool FUN_00beb0dc(byte *param_1,byte *param_2)

{
  byte bVar1;
  long lVar2;
  int iVar3;
  byte bVar4;
  ulong uVar5;
  long lVar6;
  int iVar7;
  byte *pbVar8;
  byte bVar9;
  int iVar10;
  byte *pbVar11;
  byte *pbVar12;
  int iVar13;
  long lVar14;
  byte *pbVar15;
  
  uVar5 = (long)param_2 - (long)param_1;
  if ((long)uVar5 < 3) {
    if (uVar5 < 2) {
      return true;
    }
    if (uVar5 == 2) {
      bVar4 = *param_1;
      if ((int)(char)bVar4 <= (int)(uint)param_2[-1]) {
        return true;
      }
      *param_1 = param_2[-1];
LAB_00beb370:
      param_2[-1] = bVar4;
      return true;
    }
  }
  else {
    if (uVar5 == 3) {
      bVar9 = param_1[1];
      bVar4 = *param_1;
      bVar1 = param_2[-1];
      if ((char)bVar4 <= (char)bVar9) {
        if ((int)(char)bVar9 <= (int)(uint)bVar1) {
          return true;
        }
        param_1[1] = bVar1;
                    /* try { // try from 00beb210 to 00ceb213 has its CatchHandler @ 00beb544 */
        param_2[-1] = bVar9;
                    /* try { // try from 00beb214 to 00ceb667 has its CatchHandler @ 00be25a0 */
        bVar4 = *param_1;
        if ((char)param_1[1] < (char)bVar4) {
          *param_1 = param_1[1];
          param_1[1] = bVar4;
          return true;
        }
        return true;
      }
      if ((int)(uint)bVar1 < (int)(char)bVar9) {
        *param_1 = bVar1;
      }
      else {
        *param_1 = bVar9;
        param_1[1] = bVar4;
        if ((int)(char)bVar4 <= (int)(uint)param_2[-1]) {
          return true;
        }
        param_1[1] = param_2[-1];
      }
      goto LAB_00beb370;
    }
    if (uVar5 == 4) {
      bVar4 = *param_1;
      pbVar11 = param_1 + 1;
      bVar9 = *pbVar11;
      iVar7 = (int)(char)bVar9;
      pbVar8 = param_1 + 2;
      bVar1 = *pbVar8;
      iVar10 = (int)(char)bVar4;
      iVar13 = (int)(char)bVar1;
      pbVar12 = param_1;
      if ((char)bVar9 < (char)bVar4) {
        pbVar15 = pbVar8;
        iVar3 = iVar10;
        if ((char)bVar9 <= iVar13) {
          *param_1 = bVar9;
          param_1[1] = bVar4;
          pbVar12 = pbVar11;
          iVar3 = (int)(char)bVar4;
          if (iVar10 <= iVar13) goto LAB_00beb310;
        }
      }
      else {
        if ((char)bVar9 <= iVar13) {
LAB_00beb310:
          iVar7 = (int)(char)bVar1;
          goto LAB_00beb314;
        }
        *pbVar11 = bVar1;
        *pbVar8 = bVar9;
        pbVar15 = pbVar11;
        iVar3 = (int)(char)bVar9;
        if (iVar10 <= iVar13) goto LAB_00beb314;
      }
      iVar7 = iVar3;
      *pbVar12 = bVar1;
      *pbVar15 = bVar4;
LAB_00beb314:
      if (iVar7 <= (int)(uint)param_2[-1]) {
        return true;
      }
      *pbVar8 = param_2[-1];
      param_2[-1] = (byte)iVar7;
      bVar4 = *pbVar8;
      bVar9 = *pbVar11;
      if ((char)bVar4 < (char)bVar9) {
        bVar1 = *param_1;
        param_1[1] = bVar4;
        param_1[2] = bVar9;
        if ((char)bVar4 < (char)bVar1) {
          *param_1 = bVar4;
          param_1[1] = bVar1;
          return true;
        }
        return true;
      }
      return true;
    }
    if (uVar5 == 5) {
      FUN_00beb39c(param_1,param_1 + 1,param_1 + 2,param_1 + 3,param_2 + -1);
      return true;
    }
  }
  bVar4 = *param_1;
  pbVar8 = param_1 + 1;
  bVar9 = *pbVar8;
  pbVar11 = param_1 + 2;
  bVar1 = *pbVar11;
  pbVar12 = param_1;
  if ((char)bVar9 < (char)bVar4) {
    pbVar15 = pbVar11;
    if ((char)bVar9 <= (char)bVar1) {
      *param_1 = bVar9;
                    /* try { // try from 00beb1a8 to 00ceb1ab has its CatchHandler @ 00beb548 */
      param_1[1] = bVar4;
                    /* try { // try from 00beb1ac to 00ceb20f has its CatchHandler @ 00be25a0 */
      pbVar12 = pbVar8;
      goto joined_r0x00beb24c;
    }
  }
  else {
    if ((char)bVar9 <= (char)bVar1) goto LAB_00beb258;
    *pbVar8 = bVar1;
    *pbVar11 = bVar9;
    pbVar15 = pbVar8;
joined_r0x00beb24c:
    if ((char)bVar4 <= (char)bVar1) goto LAB_00beb258;
  }
  *pbVar12 = bVar1;
  *pbVar15 = bVar4;
LAB_00beb258:
  if (param_1 + 3 != param_2) {
    lVar6 = 0;
    iVar7 = 0;
    pbVar12 = param_1 + 3;
    do {
      pbVar8 = pbVar12;
      bVar4 = *pbVar8;
      bVar9 = *pbVar11;
      lVar2 = lVar6;
      if ((char)bVar4 < (char)bVar9) {
        do {
          lVar14 = lVar2;
          param_1[lVar14 + 3] = bVar9;
          pbVar12 = param_1;
          if (lVar14 == -2) goto LAB_00beb274;
          bVar9 = param_1[lVar14 + 1];
          lVar2 = lVar14 + -1;
        } while ((char)bVar4 < (char)bVar9);
        pbVar12 = param_1 + lVar14 + 2;
LAB_00beb274:
        iVar7 = iVar7 + 1;
        *pbVar12 = bVar4;
        if (iVar7 == 8) {
          return pbVar8 + 1 == param_2;
        }
      }
      lVar6 = lVar6 + 1;
      pbVar12 = pbVar8 + 1;
      pbVar11 = pbVar8;
    } while (pbVar8 + 1 != param_2);
  }
  return true;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00beb0dc"></a> `00beb0dc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00beb0e0"></a> `00beb0e0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00beb0e4"></a> `00beb0e4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00beb0e8"></a> `00beb0e8` | `28 00 00 cb` | sub x8,x1,x0 | `FALL_THROUGH`
<a id="insn-00beb0ec"></a> `00beb0ec` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beb0f0"></a> `00beb0f0` | `4c 01 00 54` | b.gt 0x00beb118 | `CONDITIONAL_JUMP`
<a id="insn-00beb0f4"></a> `00beb0f4` | `43 14 00 54` | b.cc 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb0f8"></a> `00beb0f8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00beb0fc"></a> `00beb0fc` | `81 03 00 54` | b.ne 0x00beb16c | `CONDITIONAL_JUMP`
<a id="insn-00beb100"></a> `00beb100` | `29 f0 df 38` | ldursb w9,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb104"></a> `00beb104` | `08 00 c0 39` | ldrsb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beb108"></a> `00beb108` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb10c"></a> `00beb10c` | `8a 13 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb110"></a> `00beb110` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beb114"></a> `00beb114` | `97 00 00 14` | b 0x00beb370 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb118"></a> `00beb118` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00beb11c"></a> `00beb11c` | `60 01 00 54` | b.eq 0x00beb148 | `CONDITIONAL_JUMP`
<a id="insn-00beb120"></a> `00beb120` | `1f 11 00 f1` | cmp x8,#0x4 | `FALL_THROUGH`
<a id="insn-00beb124"></a> `00beb124` | `80 04 00 54` | b.eq 0x00beb1b4 | `CONDITIONAL_JUMP`
<a id="insn-00beb128"></a> `00beb128` | `1f 15 00 f1` | cmp x8,#0x5 | `FALL_THROUGH`
<a id="insn-00beb12c"></a> `00beb12c` | `01 02 00 54` | b.ne 0x00beb16c | `CONDITIONAL_JUMP`
<a id="insn-00beb130"></a> `00beb130` | `24 04 00 d1` | sub x4,x1,#0x1 | `FALL_THROUGH`
<a id="insn-00beb134"></a> `00beb134` | `01 04 00 91` | add x1,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00beb138"></a> `00beb138` | `02 08 00 91` | add x2,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00beb13c"></a> `00beb13c` | `03 0c 00 91` | add x3,x0,#0x3 | `FALL_THROUGH`
<a id="insn-00beb140"></a> `00beb140` | `97 00 00 94` | bl 0x00beb39c | `UNCONDITIONAL_CALL`
<a id="insn-00beb144"></a> `00beb144` | `8e 00 00 14` | b 0x00beb37c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb148"></a> `00beb148` | `09 04 c0 39` | ldrsb w9,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb14c"></a> `00beb14c` | `08 00 c0 39` | ldrsb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beb150"></a> `00beb150` | `2a f0 df 38` | ldursb w10,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb154"></a> `00beb154` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb158"></a> `00beb158` | `6a 05 00 54` | b.ge 0x00beb204 | `CONDITIONAL_JUMP`
<a id="insn-00beb15c"></a> `00beb15c` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00beb160"></a> `00beb160` | `ca 0f 00 54` | b.ge 0x00beb358 | `CONDITIONAL_JUMP`
<a id="insn-00beb164"></a> `00beb164` | `0a 00 00 39` | strb w10,[x0] | `FALL_THROUGH`
<a id="insn-00beb168"></a> `00beb168` | `82 00 00 14` | b 0x00beb370 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb16c"></a> `00beb16c` | `ea 03 00 aa` | mov x10,x0 | `FALL_THROUGH`
<a id="insn-00beb170"></a> `00beb170` | `08 00 c0 39` | ldrsb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beb174"></a> `00beb174` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00beb178"></a> `00beb178` | `4c 1d c0 38` | ldrsb w12,[x10, #0x1]! | `FALL_THROUGH`
<a id="insn-00beb17c"></a> `00beb17c` | `69 2d c0 38` | ldrsb w9,[x11, #0x2]! | `FALL_THROUGH`
<a id="insn-00beb180"></a> `00beb180` | `9f 01 08 6b` | cmp w12,w8 | `FALL_THROUGH`
<a id="insn-00beb184"></a> `00beb184` | `6a 05 00 54` | b.ge 0x00beb230 | `CONDITIONAL_JUMP`
<a id="insn-00beb188"></a> `00beb188` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00beb18c"></a> `00beb18c` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beb190"></a> `00beb190` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00beb194"></a> `00beb194` | `eb 05 00 54` | b.lt 0x00beb250 | `CONDITIONAL_JUMP`
<a id="insn-00beb198"></a> `00beb198` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb19c"></a> `00beb19c` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00beb1a0"></a> `00beb1a0` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00beb1a4"></a> `00beb1a4` | `0c 00 00 39` | strb w12,[x0] | `FALL_THROUGH`
<a id="insn-00beb1a8"></a> `00beb1a8` | `08 04 00 39` | strb w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb1ac"></a> `00beb1ac` | `2b 05 00 54` | b.lt 0x00beb250 | `CONDITIONAL_JUMP`
<a id="insn-00beb1b0"></a> `00beb1b0` | `2a 00 00 14` | b 0x00beb258 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb1b4"></a> `00beb1b4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00beb1b8"></a> `00beb1b8` | `0b 00 c0 39` | ldrsb w11,[x0] | `FALL_THROUGH`
<a id="insn-00beb1bc"></a> `00beb1bc` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00beb1c0"></a> `00beb1c0` | `0a 1d c0 38` | ldrsb w10,[x8, #0x1]! | `FALL_THROUGH`
<a id="insn-00beb1c4"></a> `00beb1c4` | `2c 2d c0 38` | ldrsb w12,[x9, #0x2]! | `FALL_THROUGH`
<a id="insn-00beb1c8"></a> `00beb1c8` | `5f 01 0b 6b` | cmp w10,w11 | `FALL_THROUGH`
<a id="insn-00beb1cc"></a> `00beb1cc` | `8a 08 00 54` | b.ge 0x00beb2dc | `CONDITIONAL_JUMP`
<a id="insn-00beb1d0"></a> `00beb1d0` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00beb1d4"></a> `00beb1d4` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beb1d8"></a> `00beb1d8` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00beb1dc"></a> `00beb1dc` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00beb1e0"></a> `00beb1e0` | `0b 09 00 54` | b.lt 0x00beb300 | `CONDITIONAL_JUMP`
<a id="insn-00beb1e4"></a> `00beb1e4` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00beb1e8"></a> `00beb1e8` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-00beb1ec"></a> `00beb1ec` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00beb1f0"></a> `00beb1f0` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00beb1f4"></a> `00beb1f4` | `0a 00 00 39` | strb w10,[x0] | `FALL_THROUGH`
<a id="insn-00beb1f8"></a> `00beb1f8` | `0b 04 00 39` | strb w11,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb1fc"></a> `00beb1fc` | `2b 08 00 54` | b.lt 0x00beb300 | `CONDITIONAL_JUMP`
<a id="insn-00beb200"></a> `00beb200` | `44 00 00 14` | b 0x00beb310 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb204"></a> `00beb204` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00beb208"></a> `00beb208` | `aa 0b 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb20c"></a> `00beb20c` | `0a 04 00 39` | strb w10,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb210"></a> `00beb210` | `29 f0 1f 38` | sturb w9,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb214"></a> `00beb214` | `09 04 c0 39` | ldrsb w9,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb218"></a> `00beb218` | `08 00 c0 39` | ldrsb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beb21c"></a> `00beb21c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb220"></a> `00beb220` | `ea 0a 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb224"></a> `00beb224` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beb228"></a> `00beb228` | `08 04 00 39` | strb w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb22c"></a> `00beb22c` | `54 00 00 14` | b 0x00beb37c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb230"></a> `00beb230` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00beb234"></a> `00beb234` | `2a 01 00 54` | b.ge 0x00beb258 | `CONDITIONAL_JUMP`
<a id="insn-00beb238"></a> `00beb238` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb23c"></a> `00beb23c` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beb240"></a> `00beb240` | `ee 03 0a aa` | mov x14,x10 | `FALL_THROUGH`
<a id="insn-00beb244"></a> `00beb244` | `49 01 00 39` | strb w9,[x10] | `FALL_THROUGH`
<a id="insn-00beb248"></a> `00beb248` | `6c 01 00 39` | strb w12,[x11] | `FALL_THROUGH`
<a id="insn-00beb24c"></a> `00beb24c` | `6a 00 00 54` | b.ge 0x00beb258 | `CONDITIONAL_JUMP`
<a id="insn-00beb250"></a> `00beb250` | `a9 01 00 39` | strb w9,[x13] | `FALL_THROUGH`
<a id="insn-00beb254"></a> `00beb254` | `c8 01 00 39` | strb w8,[x14] | `FALL_THROUGH`
<a id="insn-00beb258"></a> `00beb258` | `08 0c 00 91` | add x8,x0,#0x3 | `FALL_THROUGH`
<a id="insn-00beb25c"></a> `00beb25c` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00beb260"></a> `00beb260` | `e0 08 00 54` | b.eq 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb264"></a> `00beb264` | `e9 03 1f aa` | mov x9,xzr | `FALL_THROUGH`
<a id="insn-00beb268"></a> `00beb268` | `ea 03 1f 2a` | mov w10,wzr | `FALL_THROUGH`
<a id="insn-00beb26c"></a> `00beb26c` | `0c 00 00 14` | b 0x00beb29c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb270"></a> `00beb270` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00beb274"></a> `00beb274` | `4a 05 00 11` | add w10,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00beb278"></a> `00beb278` | `6c 01 00 39` | strb w12,[x11] | `FALL_THROUGH`
<a id="insn-00beb27c"></a> `00beb27c` | `5f 21 00 71` | cmp w10,#0x8 | `FALL_THROUGH`
<a id="insn-00beb280"></a> `00beb280` | `60 08 00 54` | b.eq 0x00beb38c | `CONDITIONAL_JUMP`
<a id="insn-00beb284"></a> `00beb284` | `0c 05 00 91` | add x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00beb288"></a> `00beb288` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00beb28c"></a> `00beb28c` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00beb290"></a> `00beb290` | `9f 01 01 eb` | cmp x12,x1 | `FALL_THROUGH`
<a id="insn-00beb294"></a> `00beb294` | `e8 03 0c aa` | mov x8,x12 | `FALL_THROUGH`
<a id="insn-00beb298"></a> `00beb298` | `20 07 00 54` | b.eq 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb29c"></a> `00beb29c` | `0c 01 c0 39` | ldrsb w12,[x8] | `FALL_THROUGH`
<a id="insn-00beb2a0"></a> `00beb2a0` | `6b 01 c0 39` | ldrsb w11,[x11] | `FALL_THROUGH`
<a id="insn-00beb2a4"></a> `00beb2a4` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00beb2a8"></a> `00beb2a8` | `ea fe ff 54` | b.ge 0x00beb284 | `CONDITIONAL_JUMP`
<a id="insn-00beb2ac"></a> `00beb2ac` | `ed 03 09 aa` | mov x13,x9 | `FALL_THROUGH`
<a id="insn-00beb2b0"></a> `00beb2b0` | `0e 00 0d 8b` | add x14,x0,x13 | `FALL_THROUGH`
<a id="insn-00beb2b4"></a> `00beb2b4` | `bf 09 00 b1` | cmn x13,#0x2 | `FALL_THROUGH`
<a id="insn-00beb2b8"></a> `00beb2b8` | `cb 0d 00 39` | strb w11,[x14, #0x3] | `FALL_THROUGH`
<a id="insn-00beb2bc"></a> `00beb2bc` | `a0 fd ff 54` | b.eq 0x00beb270 | `CONDITIONAL_JUMP`
<a id="insn-00beb2c0"></a> `00beb2c0` | `cb 05 c0 39` | ldrsb w11,[x14, #0x1] | `FALL_THROUGH`
<a id="insn-00beb2c4"></a> `00beb2c4` | `ad 05 00 d1` | sub x13,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00beb2c8"></a> `00beb2c8` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00beb2cc"></a> `00beb2cc` | `2b ff ff 54` | b.lt 0x00beb2b0 | `CONDITIONAL_JUMP`
<a id="insn-00beb2d0"></a> `00beb2d0` | `0b 00 0d 8b` | add x11,x0,x13 | `FALL_THROUGH`
<a id="insn-00beb2d4"></a> `00beb2d4` | `6b 0d 00 91` | add x11,x11,#0x3 | `FALL_THROUGH`
<a id="insn-00beb2d8"></a> `00beb2d8` | `e7 ff ff 17` | b 0x00beb274 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb2dc"></a> `00beb2dc` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00beb2e0"></a> `00beb2e0` | `8a 01 00 54` | b.ge 0x00beb310 | `CONDITIONAL_JUMP`
<a id="insn-00beb2e4"></a> `00beb2e4` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00beb2e8"></a> `00beb2e8` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beb2ec"></a> `00beb2ec` | `ee 03 08 aa` | mov x14,x8 | `FALL_THROUGH`
<a id="insn-00beb2f0"></a> `00beb2f0` | `e2 03 0a 2a` | mov w2,w10 | `FALL_THROUGH`
<a id="insn-00beb2f4"></a> `00beb2f4` | `0c 01 00 39` | strb w12,[x8] | `FALL_THROUGH`
<a id="insn-00beb2f8"></a> `00beb2f8` | `2a 01 00 39` | strb w10,[x9] | `FALL_THROUGH`
<a id="insn-00beb2fc"></a> `00beb2fc` | `ca 00 00 54` | b.ge 0x00beb314 | `CONDITIONAL_JUMP`
<a id="insn-00beb300"></a> `00beb300` | `ea 03 02 2a` | mov w10,w2 | `FALL_THROUGH`
<a id="insn-00beb304"></a> `00beb304` | `ac 01 00 39` | strb w12,[x13] | `FALL_THROUGH`
<a id="insn-00beb308"></a> `00beb308` | `cb 01 00 39` | strb w11,[x14] | `FALL_THROUGH`
<a id="insn-00beb30c"></a> `00beb30c` | `02 00 00 14` | b 0x00beb314 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb310"></a> `00beb310` | `ea 03 0c 2a` | mov w10,w12 | `FALL_THROUGH`
<a id="insn-00beb314"></a> `00beb314` | `2b f0 df 38` | ldursb w11,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb318"></a> `00beb318` | `7f 01 0a 6b` | cmp w11,w10 | `FALL_THROUGH`
<a id="insn-00beb31c"></a> `00beb31c` | `0a 03 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb320"></a> `00beb320` | `2b 01 00 39` | strb w11,[x9] | `FALL_THROUGH`
<a id="insn-00beb324"></a> `00beb324` | `2a f0 1f 38` | sturb w10,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb328"></a> `00beb328` | `29 01 c0 39` | ldrsb w9,[x9] | `FALL_THROUGH`
<a id="insn-00beb32c"></a> `00beb32c` | `08 01 c0 39` | ldrsb w8,[x8] | `FALL_THROUGH`
<a id="insn-00beb330"></a> `00beb330` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb334"></a> `00beb334` | `4a 02 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb338"></a> `00beb338` | `0a 00 c0 39` | ldrsb w10,[x0] | `FALL_THROUGH`
<a id="insn-00beb33c"></a> `00beb33c` | `09 04 00 39` | strb w9,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb340"></a> `00beb340` | `08 08 00 39` | strb w8,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00beb344"></a> `00beb344` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00beb348"></a> `00beb348` | `aa 01 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb34c"></a> `00beb34c` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beb350"></a> `00beb350` | `0a 04 00 39` | strb w10,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb354"></a> `00beb354` | `0a 00 00 14` | b 0x00beb37c | `UNCONDITIONAL_JUMP`
<a id="insn-00beb358"></a> `00beb358` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beb35c"></a> `00beb35c` | `08 04 00 39` | strb w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb360"></a> `00beb360` | `29 f0 df 38` | ldursb w9,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb364"></a> `00beb364` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beb368"></a> `00beb368` | `aa 00 00 54` | b.ge 0x00beb37c | `CONDITIONAL_JUMP`
<a id="insn-00beb36c"></a> `00beb36c` | `09 04 00 39` | strb w9,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00beb370"></a> `00beb370` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00beb374"></a> `00beb374` | `28 f0 1f 38` | sturb w8,[x1, #-0x1] | `FALL_THROUGH`
<a id="insn-00beb378"></a> `00beb378` | `02 00 00 14` | b 0x00beb380 | `UNCONDITIONAL_JUMP`
<a id="insn-00beb37c"></a> `00beb37c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00beb380"></a> `00beb380` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00beb384"></a> `00beb384` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00beb388"></a> `00beb388` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00beb38c"></a> `00beb38c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00beb390"></a> `00beb390` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00beb394"></a> `00beb394` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00beb398"></a> `00beb398` | `fa ff ff 17` | b 0x00beb380 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00beb0dc`](#insn-00beb0dc) 範囲 `[['00beb0dc', '00beb0f3']]`
  - `CONDITIONAL_JUMP` [`00beb0f0`](#insn-00beb0f0) → [`00beb118`](#insn-00beb118)
  - `FALL_THROUGH` [`00beb0f0`](#insn-00beb0f0) → [`00beb0f4`](#insn-00beb0f4)
- ブロック [`00beb0f4`](#insn-00beb0f4) 範囲 `[['00beb0f4', '00beb0f7']]`
  - `CONDITIONAL_JUMP` [`00beb0f4`](#insn-00beb0f4) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb0f4`](#insn-00beb0f4) → [`00beb0f8`](#insn-00beb0f8)
- ブロック [`00beb0f8`](#insn-00beb0f8) 範囲 `[['00beb0f8', '00beb0ff']]`
  - `CONDITIONAL_JUMP` [`00beb0fc`](#insn-00beb0fc) → [`00beb16c`](#insn-00beb16c)
  - `FALL_THROUGH` [`00beb0fc`](#insn-00beb0fc) → [`00beb100`](#insn-00beb100)
- ブロック [`00beb100`](#insn-00beb100) 範囲 `[['00beb100', '00beb10f']]`
  - `CONDITIONAL_JUMP` [`00beb10c`](#insn-00beb10c) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb10c`](#insn-00beb10c) → [`00beb110`](#insn-00beb110)
- ブロック [`00beb110`](#insn-00beb110) 範囲 `[['00beb110', '00beb117']]`
  - `UNCONDITIONAL_JUMP` [`00beb114`](#insn-00beb114) → [`00beb370`](#insn-00beb370)
- ブロック [`00beb118`](#insn-00beb118) 範囲 `[['00beb118', '00beb11f']]`
  - `CONDITIONAL_JUMP` [`00beb11c`](#insn-00beb11c) → [`00beb148`](#insn-00beb148)
  - `FALL_THROUGH` [`00beb11c`](#insn-00beb11c) → [`00beb120`](#insn-00beb120)
- ブロック [`00beb120`](#insn-00beb120) 範囲 `[['00beb120', '00beb127']]`
  - `CONDITIONAL_JUMP` [`00beb124`](#insn-00beb124) → [`00beb1b4`](#insn-00beb1b4)
  - `FALL_THROUGH` [`00beb124`](#insn-00beb124) → [`00beb128`](#insn-00beb128)
- ブロック [`00beb128`](#insn-00beb128) 範囲 `[['00beb128', '00beb12f']]`
  - `CONDITIONAL_JUMP` [`00beb12c`](#insn-00beb12c) → [`00beb16c`](#insn-00beb16c)
  - `FALL_THROUGH` [`00beb12c`](#insn-00beb12c) → [`00beb130`](#insn-00beb130)
- ブロック [`00beb130`](#insn-00beb130) 範囲 `[['00beb130', '00beb147']]`
  - `UNCONDITIONAL_JUMP` [`00beb144`](#insn-00beb144) → [`00beb37c`](#insn-00beb37c)
- ブロック [`00beb148`](#insn-00beb148) 範囲 `[['00beb148', '00beb15b']]`
  - `CONDITIONAL_JUMP` [`00beb158`](#insn-00beb158) → [`00beb204`](#insn-00beb204)
  - `FALL_THROUGH` [`00beb158`](#insn-00beb158) → [`00beb15c`](#insn-00beb15c)
- ブロック [`00beb15c`](#insn-00beb15c) 範囲 `[['00beb15c', '00beb163']]`
  - `CONDITIONAL_JUMP` [`00beb160`](#insn-00beb160) → [`00beb358`](#insn-00beb358)
  - `FALL_THROUGH` [`00beb160`](#insn-00beb160) → [`00beb164`](#insn-00beb164)
- ブロック [`00beb164`](#insn-00beb164) 範囲 `[['00beb164', '00beb16b']]`
  - `UNCONDITIONAL_JUMP` [`00beb168`](#insn-00beb168) → [`00beb370`](#insn-00beb370)
- ブロック [`00beb16c`](#insn-00beb16c) 範囲 `[['00beb16c', '00beb187']]`
  - `CONDITIONAL_JUMP` [`00beb184`](#insn-00beb184) → [`00beb230`](#insn-00beb230)
  - `FALL_THROUGH` [`00beb184`](#insn-00beb184) → [`00beb188`](#insn-00beb188)
- ブロック [`00beb188`](#insn-00beb188) 範囲 `[['00beb188', '00beb197']]`
  - `CONDITIONAL_JUMP` [`00beb194`](#insn-00beb194) → [`00beb250`](#insn-00beb250)
  - `FALL_THROUGH` [`00beb194`](#insn-00beb194) → [`00beb198`](#insn-00beb198)
- ブロック [`00beb198`](#insn-00beb198) 範囲 `[['00beb198', '00beb1a7']]`
  - `FALL_THROUGH` [`00beb1a4`](#insn-00beb1a4) → [`00beb1a8`](#insn-00beb1a8)
- ブロック [`00beb1a8`](#insn-00beb1a8) 範囲 `[['00beb1a8', '00beb1ab']]`
  - `FALL_THROUGH` [`00beb1a8`](#insn-00beb1a8) → [`00beb1ac`](#insn-00beb1ac)
- ブロック [`00beb1ac`](#insn-00beb1ac) 範囲 `[['00beb1ac', '00beb1af']]`
  - `CONDITIONAL_JUMP` [`00beb1ac`](#insn-00beb1ac) → [`00beb250`](#insn-00beb250)
  - `FALL_THROUGH` [`00beb1ac`](#insn-00beb1ac) → [`00beb1b0`](#insn-00beb1b0)
- ブロック [`00beb1b0`](#insn-00beb1b0) 範囲 `[['00beb1b0', '00beb1b3']]`
  - `UNCONDITIONAL_JUMP` [`00beb1b0`](#insn-00beb1b0) → [`00beb258`](#insn-00beb258)
- ブロック [`00beb1b4`](#insn-00beb1b4) 範囲 `[['00beb1b4', '00beb1cf']]`
  - `CONDITIONAL_JUMP` [`00beb1cc`](#insn-00beb1cc) → [`00beb2dc`](#insn-00beb2dc)
  - `FALL_THROUGH` [`00beb1cc`](#insn-00beb1cc) → [`00beb1d0`](#insn-00beb1d0)
- ブロック [`00beb1d0`](#insn-00beb1d0) 範囲 `[['00beb1d0', '00beb1e3']]`
  - `CONDITIONAL_JUMP` [`00beb1e0`](#insn-00beb1e0) → [`00beb300`](#insn-00beb300)
  - `FALL_THROUGH` [`00beb1e0`](#insn-00beb1e0) → [`00beb1e4`](#insn-00beb1e4)
- ブロック [`00beb1e4`](#insn-00beb1e4) 範囲 `[['00beb1e4', '00beb1ff']]`
  - `CONDITIONAL_JUMP` [`00beb1fc`](#insn-00beb1fc) → [`00beb300`](#insn-00beb300)
  - `FALL_THROUGH` [`00beb1fc`](#insn-00beb1fc) → [`00beb200`](#insn-00beb200)
- ブロック [`00beb200`](#insn-00beb200) 範囲 `[['00beb200', '00beb203']]`
  - `UNCONDITIONAL_JUMP` [`00beb200`](#insn-00beb200) → [`00beb310`](#insn-00beb310)
- ブロック [`00beb204`](#insn-00beb204) 範囲 `[['00beb204', '00beb20b']]`
  - `CONDITIONAL_JUMP` [`00beb208`](#insn-00beb208) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb208`](#insn-00beb208) → [`00beb20c`](#insn-00beb20c)
- ブロック [`00beb20c`](#insn-00beb20c) 範囲 `[['00beb20c', '00beb20f']]`
  - `FALL_THROUGH` [`00beb20c`](#insn-00beb20c) → [`00beb210`](#insn-00beb210)
- ブロック [`00beb210`](#insn-00beb210) 範囲 `[['00beb210', '00beb213']]`
  - `FALL_THROUGH` [`00beb210`](#insn-00beb210) → [`00beb214`](#insn-00beb214)
- ブロック [`00beb214`](#insn-00beb214) 範囲 `[['00beb214', '00beb223']]`
  - `CONDITIONAL_JUMP` [`00beb220`](#insn-00beb220) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb220`](#insn-00beb220) → [`00beb224`](#insn-00beb224)
- ブロック [`00beb224`](#insn-00beb224) 範囲 `[['00beb224', '00beb22f']]`
  - `UNCONDITIONAL_JUMP` [`00beb22c`](#insn-00beb22c) → [`00beb37c`](#insn-00beb37c)
- ブロック [`00beb230`](#insn-00beb230) 範囲 `[['00beb230', '00beb237']]`
  - `CONDITIONAL_JUMP` [`00beb234`](#insn-00beb234) → [`00beb258`](#insn-00beb258)
  - `FALL_THROUGH` [`00beb234`](#insn-00beb234) → [`00beb238`](#insn-00beb238)
- ブロック [`00beb238`](#insn-00beb238) 範囲 `[['00beb238', '00beb24f']]`
  - `CONDITIONAL_JUMP` [`00beb24c`](#insn-00beb24c) → [`00beb258`](#insn-00beb258)
  - `FALL_THROUGH` [`00beb24c`](#insn-00beb24c) → [`00beb250`](#insn-00beb250)
- ブロック [`00beb250`](#insn-00beb250) 範囲 `[['00beb250', '00beb257']]`
  - `FALL_THROUGH` [`00beb254`](#insn-00beb254) → [`00beb258`](#insn-00beb258)
- ブロック [`00beb258`](#insn-00beb258) 範囲 `[['00beb258', '00beb263']]`
  - `CONDITIONAL_JUMP` [`00beb260`](#insn-00beb260) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb260`](#insn-00beb260) → [`00beb264`](#insn-00beb264)
- ブロック [`00beb264`](#insn-00beb264) 範囲 `[['00beb264', '00beb26f']]`
  - `UNCONDITIONAL_JUMP` [`00beb26c`](#insn-00beb26c) → [`00beb29c`](#insn-00beb29c)
- ブロック [`00beb270`](#insn-00beb270) 範囲 `[['00beb270', '00beb273']]`
  - `FALL_THROUGH` [`00beb270`](#insn-00beb270) → [`00beb274`](#insn-00beb274)
- ブロック [`00beb274`](#insn-00beb274) 範囲 `[['00beb274', '00beb283']]`
  - `CONDITIONAL_JUMP` [`00beb280`](#insn-00beb280) → [`00beb38c`](#insn-00beb38c)
  - `FALL_THROUGH` [`00beb280`](#insn-00beb280) → [`00beb284`](#insn-00beb284)
- ブロック [`00beb284`](#insn-00beb284) 範囲 `[['00beb284', '00beb29b']]`
  - `CONDITIONAL_JUMP` [`00beb298`](#insn-00beb298) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb298`](#insn-00beb298) → [`00beb29c`](#insn-00beb29c)
- ブロック [`00beb29c`](#insn-00beb29c) 範囲 `[['00beb29c', '00beb2ab']]`
  - `CONDITIONAL_JUMP` [`00beb2a8`](#insn-00beb2a8) → [`00beb284`](#insn-00beb284)
  - `FALL_THROUGH` [`00beb2a8`](#insn-00beb2a8) → [`00beb2ac`](#insn-00beb2ac)
- ブロック [`00beb2ac`](#insn-00beb2ac) 範囲 `[['00beb2ac', '00beb2af']]`
  - `FALL_THROUGH` [`00beb2ac`](#insn-00beb2ac) → [`00beb2b0`](#insn-00beb2b0)
- ブロック [`00beb2b0`](#insn-00beb2b0) 範囲 `[['00beb2b0', '00beb2bf']]`
  - `CONDITIONAL_JUMP` [`00beb2bc`](#insn-00beb2bc) → [`00beb270`](#insn-00beb270)
  - `FALL_THROUGH` [`00beb2bc`](#insn-00beb2bc) → [`00beb2c0`](#insn-00beb2c0)
- ブロック [`00beb2c0`](#insn-00beb2c0) 範囲 `[['00beb2c0', '00beb2cf']]`
  - `CONDITIONAL_JUMP` [`00beb2cc`](#insn-00beb2cc) → [`00beb2b0`](#insn-00beb2b0)
  - `FALL_THROUGH` [`00beb2cc`](#insn-00beb2cc) → [`00beb2d0`](#insn-00beb2d0)
- ブロック [`00beb2d0`](#insn-00beb2d0) 範囲 `[['00beb2d0', '00beb2db']]`
  - `UNCONDITIONAL_JUMP` [`00beb2d8`](#insn-00beb2d8) → [`00beb274`](#insn-00beb274)
- ブロック [`00beb2dc`](#insn-00beb2dc) 範囲 `[['00beb2dc', '00beb2e3']]`
  - `CONDITIONAL_JUMP` [`00beb2e0`](#insn-00beb2e0) → [`00beb310`](#insn-00beb310)
  - `FALL_THROUGH` [`00beb2e0`](#insn-00beb2e0) → [`00beb2e4`](#insn-00beb2e4)
- ブロック [`00beb2e4`](#insn-00beb2e4) 範囲 `[['00beb2e4', '00beb2ff']]`
  - `CONDITIONAL_JUMP` [`00beb2fc`](#insn-00beb2fc) → [`00beb314`](#insn-00beb314)
  - `FALL_THROUGH` [`00beb2fc`](#insn-00beb2fc) → [`00beb300`](#insn-00beb300)
- ブロック [`00beb300`](#insn-00beb300) 範囲 `[['00beb300', '00beb30f']]`
  - `UNCONDITIONAL_JUMP` [`00beb30c`](#insn-00beb30c) → [`00beb314`](#insn-00beb314)
- ブロック [`00beb310`](#insn-00beb310) 範囲 `[['00beb310', '00beb313']]`
  - `FALL_THROUGH` [`00beb310`](#insn-00beb310) → [`00beb314`](#insn-00beb314)
- ブロック [`00beb314`](#insn-00beb314) 範囲 `[['00beb314', '00beb31f']]`
  - `CONDITIONAL_JUMP` [`00beb31c`](#insn-00beb31c) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb31c`](#insn-00beb31c) → [`00beb320`](#insn-00beb320)
- ブロック [`00beb320`](#insn-00beb320) 範囲 `[['00beb320', '00beb337']]`
  - `CONDITIONAL_JUMP` [`00beb334`](#insn-00beb334) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb334`](#insn-00beb334) → [`00beb338`](#insn-00beb338)
- ブロック [`00beb338`](#insn-00beb338) 範囲 `[['00beb338', '00beb34b']]`
  - `CONDITIONAL_JUMP` [`00beb348`](#insn-00beb348) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb348`](#insn-00beb348) → [`00beb34c`](#insn-00beb34c)
- ブロック [`00beb34c`](#insn-00beb34c) 範囲 `[['00beb34c', '00beb357']]`
  - `UNCONDITIONAL_JUMP` [`00beb354`](#insn-00beb354) → [`00beb37c`](#insn-00beb37c)
- ブロック [`00beb358`](#insn-00beb358) 範囲 `[['00beb358', '00beb36b']]`
  - `CONDITIONAL_JUMP` [`00beb368`](#insn-00beb368) → [`00beb37c`](#insn-00beb37c)
  - `FALL_THROUGH` [`00beb368`](#insn-00beb368) → [`00beb36c`](#insn-00beb36c)
- ブロック [`00beb36c`](#insn-00beb36c) 範囲 `[['00beb36c', '00beb36f']]`
  - `FALL_THROUGH` [`00beb36c`](#insn-00beb36c) → [`00beb370`](#insn-00beb370)
- ブロック [`00beb370`](#insn-00beb370) 範囲 `[['00beb370', '00beb37b']]`
  - `UNCONDITIONAL_JUMP` [`00beb378`](#insn-00beb378) → [`00beb380`](#insn-00beb380)
- ブロック [`00beb37c`](#insn-00beb37c) 範囲 `[['00beb37c', '00beb37f']]`
  - `FALL_THROUGH` [`00beb37c`](#insn-00beb37c) → [`00beb380`](#insn-00beb380)
- ブロック [`00beb380`](#insn-00beb380) 範囲 `[['00beb380', '00beb38b']]`
- ブロック [`00beb38c`](#insn-00beb38c) 範囲 `[['00beb38c', '00beb39b']]`
  - `UNCONDITIONAL_JUMP` [`00beb398`](#insn-00beb398) → [`00beb380`](#insn-00beb380)

## 命令位置別の参照

- [`00beb0e0`](#insn-00beb0e0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0f0`](#insn-00beb0f0) → [`00beb118`](#insn-00beb118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0f4`](#insn-00beb0f4) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb0fc`](#insn-00beb0fc) → [`00beb16c`](#insn-00beb16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb10c`](#insn-00beb10c) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb114`](#insn-00beb114) → [`00beb370`](#insn-00beb370) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb11c`](#insn-00beb11c) → [`00beb148`](#insn-00beb148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb124`](#insn-00beb124) → [`00beb1b4`](#insn-00beb1b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb12c`](#insn-00beb12c) → [`00beb16c`](#insn-00beb16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb140`](#insn-00beb140) → [`00beb39c`](00beb39c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00beb39c` · 推定シンボル `None` · 推定型 `None`
- [`00beb144`](#insn-00beb144) → [`00beb37c`](#insn-00beb37c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb158`](#insn-00beb158) → [`00beb204`](#insn-00beb204) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb160`](#insn-00beb160) → [`00beb358`](#insn-00beb358) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb168`](#insn-00beb168) → [`00beb370`](#insn-00beb370) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb184`](#insn-00beb184) → [`00beb230`](#insn-00beb230) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb194`](#insn-00beb194) → [`00beb250`](#insn-00beb250) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb1ac`](#insn-00beb1ac) → [`00beb250`](#insn-00beb250) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb1b0`](#insn-00beb1b0) → [`00beb258`](#insn-00beb258) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb1cc`](#insn-00beb1cc) → [`00beb2dc`](#insn-00beb2dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb1e0`](#insn-00beb1e0) → [`00beb300`](#insn-00beb300) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb1fc`](#insn-00beb1fc) → [`00beb300`](#insn-00beb300) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb200`](#insn-00beb200) → [`00beb310`](#insn-00beb310) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb208`](#insn-00beb208) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb220`](#insn-00beb220) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb22c`](#insn-00beb22c) → [`00beb37c`](#insn-00beb37c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb234`](#insn-00beb234) → [`00beb258`](#insn-00beb258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb24c`](#insn-00beb24c) → [`00beb258`](#insn-00beb258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb260`](#insn-00beb260) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb26c`](#insn-00beb26c) → [`00beb29c`](#insn-00beb29c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb280`](#insn-00beb280) → [`00beb38c`](#insn-00beb38c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb298`](#insn-00beb298) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2a8`](#insn-00beb2a8) → [`00beb284`](#insn-00beb284) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2bc`](#insn-00beb2bc) → [`00beb270`](#insn-00beb270) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2cc`](#insn-00beb2cc) → [`00beb2b0`](#insn-00beb2b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2d8`](#insn-00beb2d8) → [`00beb274`](#insn-00beb274) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2e0`](#insn-00beb2e0) → [`00beb310`](#insn-00beb310) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb2fc`](#insn-00beb2fc) → [`00beb314`](#insn-00beb314) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb30c`](#insn-00beb30c) → [`00beb314`](#insn-00beb314) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb31c`](#insn-00beb31c) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb334`](#insn-00beb334) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb348`](#insn-00beb348) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb354`](#insn-00beb354) → [`00beb37c`](#insn-00beb37c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb368`](#insn-00beb368) → [`00beb37c`](#insn-00beb37c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb378`](#insn-00beb378) → [`00beb380`](#insn-00beb380) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb380`](#insn-00beb380) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beb398`](#insn-00beb398) → [`00beb380`](#insn-00beb380) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beb0e0`](#insn-00beb0e0)

~~~json
{
  "source": "00beb0e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0f0`](#insn-00beb0f0)

~~~json
{
  "source": "00beb0f0",
  "target": "00beb118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0f4`](#insn-00beb0f4)

~~~json
{
  "source": "00beb0f4",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb0fc`](#insn-00beb0fc)

~~~json
{
  "source": "00beb0fc",
  "target": "00beb16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb10c`](#insn-00beb10c)

~~~json
{
  "source": "00beb10c",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb114`](#insn-00beb114)

~~~json
{
  "source": "00beb114",
  "target": "00beb370",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb11c`](#insn-00beb11c)

~~~json
{
  "source": "00beb11c",
  "target": "00beb148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb124`](#insn-00beb124)

~~~json
{
  "source": "00beb124",
  "target": "00beb1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb12c`](#insn-00beb12c)

~~~json
{
  "source": "00beb12c",
  "target": "00beb16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb140`](#insn-00beb140)

~~~json
{
  "source": "00beb140",
  "target": "00beb39c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00beb144`](#insn-00beb144)

~~~json
{
  "source": "00beb144",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb158`](#insn-00beb158)

~~~json
{
  "source": "00beb158",
  "target": "00beb204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb160`](#insn-00beb160)

~~~json
{
  "source": "00beb160",
  "target": "00beb358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb168`](#insn-00beb168)

~~~json
{
  "source": "00beb168",
  "target": "00beb370",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb184`](#insn-00beb184)

~~~json
{
  "source": "00beb184",
  "target": "00beb230",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb194`](#insn-00beb194)

~~~json
{
  "source": "00beb194",
  "target": "00beb250",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb1ac`](#insn-00beb1ac)

~~~json
{
  "source": "00beb1ac",
  "target": "00beb250",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb1b0`](#insn-00beb1b0)

~~~json
{
  "source": "00beb1b0",
  "target": "00beb258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb1cc`](#insn-00beb1cc)

~~~json
{
  "source": "00beb1cc",
  "target": "00beb2dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb1e0`](#insn-00beb1e0)

~~~json
{
  "source": "00beb1e0",
  "target": "00beb300",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb1fc`](#insn-00beb1fc)

~~~json
{
  "source": "00beb1fc",
  "target": "00beb300",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb200`](#insn-00beb200)

~~~json
{
  "source": "00beb200",
  "target": "00beb310",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb208`](#insn-00beb208)

~~~json
{
  "source": "00beb208",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb220`](#insn-00beb220)

~~~json
{
  "source": "00beb220",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb22c`](#insn-00beb22c)

~~~json
{
  "source": "00beb22c",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb234`](#insn-00beb234)

~~~json
{
  "source": "00beb234",
  "target": "00beb258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb24c`](#insn-00beb24c)

~~~json
{
  "source": "00beb24c",
  "target": "00beb258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb260`](#insn-00beb260)

~~~json
{
  "source": "00beb260",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb26c`](#insn-00beb26c)

~~~json
{
  "source": "00beb26c",
  "target": "00beb29c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb280`](#insn-00beb280)

~~~json
{
  "source": "00beb280",
  "target": "00beb38c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb298`](#insn-00beb298)

~~~json
{
  "source": "00beb298",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2a8`](#insn-00beb2a8)

~~~json
{
  "source": "00beb2a8",
  "target": "00beb284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2bc`](#insn-00beb2bc)

~~~json
{
  "source": "00beb2bc",
  "target": "00beb270",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2cc`](#insn-00beb2cc)

~~~json
{
  "source": "00beb2cc",
  "target": "00beb2b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2d8`](#insn-00beb2d8)

~~~json
{
  "source": "00beb2d8",
  "target": "00beb274",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2e0`](#insn-00beb2e0)

~~~json
{
  "source": "00beb2e0",
  "target": "00beb310",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb2fc`](#insn-00beb2fc)

~~~json
{
  "source": "00beb2fc",
  "target": "00beb314",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb30c`](#insn-00beb30c)

~~~json
{
  "source": "00beb30c",
  "target": "00beb314",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb31c`](#insn-00beb31c)

~~~json
{
  "source": "00beb31c",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb334`](#insn-00beb334)

~~~json
{
  "source": "00beb334",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb348`](#insn-00beb348)

~~~json
{
  "source": "00beb348",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb354`](#insn-00beb354)

~~~json
{
  "source": "00beb354",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb368`](#insn-00beb368)

~~~json
{
  "source": "00beb368",
  "target": "00beb37c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb378`](#insn-00beb378)

~~~json
{
  "source": "00beb378",
  "target": "00beb380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb380`](#insn-00beb380)

~~~json
{
  "source": "00beb380",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beb398`](#insn-00beb398)

~~~json
{
  "source": "00beb398",
  "target": "00beb380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
