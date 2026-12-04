# 00becc5c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0006.md#review-64b62cb38749c239541441a628f0bf43)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00becc5c",
  "name": "FUN_00becc5c",
  "size": 672,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e169003040665df5988bcdcb8ece89e1761909e918eba9babdd87de53cbfad13",
  "source_text_sha256": "e169003040665df5988bcdcb8ece89e1761909e918eba9babdd87de53cbfad13",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00becc5c",
        "00becefb"
      ]
    ],
    "bytes_sha256": "8a7bad07fd3812333544444f1256faab60d63525bfe03e4df5f3d598d812bff3",
    "instruction_count": 168,
    "instruction_bytes": 672,
    "body_bytes": 672,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be60ac](../00be6/00be60ac.md)

## 呼び出し先

- [00becefc](../00bec/00becefc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5430 bytes

~~~c

bool FUN_00becc5c(int *param_1,int *param_2)

{
  int iVar1;
  long lVar2;
  int iVar3;
  int iVar4;
  ulong uVar5;
  int iVar6;
  int *piVar7;
  long lVar8;
  int iVar9;
  int *piVar10;
  int *piVar11;
  long lVar12;
  int *piVar13;
  
  uVar5 = (long)param_2 - (long)param_1 >> 2;
  if (2 < (long)uVar5) {
    if (uVar5 == 3) {
      iVar4 = *param_1;
      iVar1 = param_1[1];
      iVar9 = param_2[-1];
      if (iVar4 <= iVar1) {
        if (iVar1 <= iVar9) {
          return true;
        }
        param_1[1] = iVar9;
        param_2[-1] = iVar1;
        iVar4 = *param_1;
        if (param_1[1] < iVar4) {
          *param_1 = param_1[1];
          param_1[1] = iVar4;
          return true;
        }
        return true;
      }
      if (iVar9 < iVar1) {
        *param_1 = iVar9;
      }
      else {
        *param_1 = iVar1;
        param_1[1] = iVar4;
        if (iVar4 <= param_2[-1]) {
          return true;
        }
        param_1[1] = param_2[-1];
      }
      goto LAB_00beced0;
    }
    if (uVar5 != 4) {
      if (uVar5 == 5) {
                    /* try { // try from 00beccc0 to 00ceccfb has its CatchHandler @ 00beccc0
                       catch() { ... } // from try @ 00beccc0 with catch @ 00beccc0
                       catch() { ... } // from try @ 00becda8 with catch @ 00beccc0 */
        FUN_00becefc(param_1,param_1 + 1,param_1 + 2,param_1 + 3,param_2 + -1);
        return true;
      }
      goto LAB_00beccec;
    }
                    /* try { // try from 00becd30 to 00cecd43 has its CatchHandler @ 00bece64 */
    iVar4 = *param_1;
    piVar11 = param_1 + 1;
    iVar1 = *piVar11;
    piVar7 = param_1 + 2;
    iVar9 = *piVar7;
    piVar10 = param_1;
    if (iVar1 < iVar4) {
                    /* try { // try from 00becd5c to 00cecd63 has its CatchHandler @ 00bece60 */
      piVar13 = piVar7;
      iVar3 = iVar4;
      if (iVar1 <= iVar9) {
                    /* try { // try from 00becd70 to 00cecd93 has its CatchHandler @ 00bece80 */
        *param_1 = iVar1;
        param_1[1] = iVar4;
        iVar1 = iVar9;
        piVar10 = piVar11;
        goto joined_r0x00bece68;
      }
    }
    else {
      iVar6 = iVar9;
      if (iVar1 <= iVar9) goto LAB_00bece80;
                    /* catch() { ... } // from try @ 00becd5c with catch @ 00bece60
                       catch() { ... } // from try @ 00becda0 with catch @ 00bece60 */
      *piVar11 = iVar9;
                    /* catch() { ... } // from try @ 00becd30 with catch @ 00bece64 */
      *piVar7 = iVar1;
      piVar13 = piVar11;
      iVar3 = iVar1;
joined_r0x00bece68:
      iVar6 = iVar1;
      if (iVar4 <= iVar9) goto LAB_00bece80;
    }
    *piVar10 = iVar9;
    *piVar13 = iVar4;
    iVar6 = iVar3;
LAB_00bece80:
                    /* catch() { ... } // from try @ 00becd70 with catch @ 00bece80 */
    if (iVar6 <= param_2[-1]) {
      return true;
    }
    *piVar7 = param_2[-1];
    param_2[-1] = iVar6;
    iVar4 = *piVar7;
    iVar1 = *piVar11;
    if (iVar4 < iVar1) {
      iVar9 = *param_1;
                    /* try { // try from 00becea8 to 00ced04f has its CatchHandler @ 00becea8
                       catch() { ... } // from try @ 00becea8 with catch @ 00becea8
                       catch() { ... } // from try @ 00bed09c with catch @ 00becea8 */
      param_1[1] = iVar4;
      param_1[2] = iVar1;
      if (iVar4 < iVar9) {
        *param_1 = iVar4;
        param_1[1] = iVar9;
        return true;
      }
      return true;
    }
    return true;
  }
  if (uVar5 < 2) {
    return true;
  }
  if (uVar5 == 2) {
    iVar4 = *param_1;
    if (iVar4 <= param_2[-1]) {
      return true;
    }
    *param_1 = param_2[-1];
LAB_00beced0:
    param_2[-1] = iVar4;
    return true;
  }
LAB_00beccec:
  iVar4 = *param_1;
  piVar7 = param_1 + 1;
  iVar1 = *piVar7;
  piVar11 = param_1 + 2;
                    /* try { // try from 00beccfc to 00cecd03 has its CatchHandler @ 00bece7c */
  iVar9 = *piVar11;
  piVar10 = param_1;
  if (iVar1 < iVar4) {
    piVar13 = piVar11;
    if (iVar1 <= iVar9) {
      *param_1 = iVar1;
      param_1[1] = iVar4;
      piVar10 = piVar7;
      goto joined_r0x00becdbc;
    }
  }
  else {
                    /* try { // try from 00becda0 to 00cecda7 has its CatchHandler @ 00bece60 */
    if (iVar1 <= iVar9) goto LAB_00becdc8;
                    /* try { // try from 00becda8 to 00cecea7 has its CatchHandler @ 00beccc0 */
    *piVar7 = iVar9;
    *piVar11 = iVar1;
    piVar13 = piVar7;
joined_r0x00becdbc:
    if (iVar4 <= iVar9) goto LAB_00becdc8;
  }
  *piVar10 = iVar9;
  *piVar13 = iVar4;
LAB_00becdc8:
  if (param_1 + 3 != param_2) {
    iVar4 = 0;
    lVar8 = 0xc;
    piVar10 = param_1 + 3;
    do {
      piVar7 = piVar10;
      iVar1 = *piVar7;
      iVar9 = *piVar11;
      lVar12 = lVar8;
      if (iVar1 < iVar9) {
        do {
          lVar2 = lVar12 + -4;
          *(int *)((long)param_1 + lVar12) = iVar9;
          piVar10 = param_1;
          if (lVar2 == 0) goto LAB_00becde4;
          iVar9 = *(int *)((long)param_1 + lVar12 + -8);
          lVar12 = lVar2;
        } while (iVar1 < iVar9);
        piVar10 = (int *)((long)param_1 + lVar2);
LAB_00becde4:
        iVar4 = iVar4 + 1;
        *piVar10 = iVar1;
        if (iVar4 == 8) {
          return piVar7 + 1 == param_2;
        }
      }
      lVar8 = lVar8 + 4;
      piVar10 = piVar7 + 1;
      piVar11 = piVar7;
    } while (piVar7 + 1 != param_2);
  }
  return true;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00becc5c"></a> `00becc5c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00becc60"></a> `00becc60` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00becc64"></a> `00becc64` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00becc68"></a> `00becc68` | `28 00 00 cb` | sub x8,x1,x0 | `FALL_THROUGH`
<a id="insn-00becc6c"></a> `00becc6c` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00becc70"></a> `00becc70` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00becc74"></a> `00becc74` | `4c 01 00 54` | b.gt 0x00becc9c | `CONDITIONAL_JUMP`
<a id="insn-00becc78"></a> `00becc78` | `23 13 00 54` | b.cc 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becc7c"></a> `00becc7c` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00becc80"></a> `00becc80` | `61 03 00 54` | b.ne 0x00beccec | `CONDITIONAL_JUMP`
<a id="insn-00becc84"></a> `00becc84` | `29 c0 5f b8` | ldur w9,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00becc88"></a> `00becc88` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-00becc8c"></a> `00becc8c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becc90"></a> `00becc90` | `6a 12 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becc94"></a> `00becc94` | `09 00 00 b9` | str w9,[x0] | `FALL_THROUGH`
<a id="insn-00becc98"></a> `00becc98` | `8e 00 00 14` | b 0x00beced0 | `UNCONDITIONAL_JUMP`
<a id="insn-00becc9c"></a> `00becc9c` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00becca0"></a> `00becca0` | `60 01 00 54` | b.eq 0x00becccc | `CONDITIONAL_JUMP`
<a id="insn-00becca4"></a> `00becca4` | `1f 11 00 f1` | cmp x8,#0x4 | `FALL_THROUGH`
<a id="insn-00becca8"></a> `00becca8` | `40 04 00 54` | b.eq 0x00becd30 | `CONDITIONAL_JUMP`
<a id="insn-00beccac"></a> `00beccac` | `1f 15 00 f1` | cmp x8,#0x5 | `FALL_THROUGH`
<a id="insn-00beccb0"></a> `00beccb0` | `e1 01 00 54` | b.ne 0x00beccec | `CONDITIONAL_JUMP`
<a id="insn-00beccb4"></a> `00beccb4` | `24 10 00 d1` | sub x4,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00beccb8"></a> `00beccb8` | `01 10 00 91` | add x1,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00beccbc"></a> `00beccbc` | `02 20 00 91` | add x2,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00beccc0"></a> `00beccc0` | `03 30 00 91` | add x3,x0,#0xc | `FALL_THROUGH`
<a id="insn-00beccc4"></a> `00beccc4` | `8e 00 00 94` | bl 0x00becefc | `UNCONDITIONAL_CALL`
<a id="insn-00beccc8"></a> `00beccc8` | `85 00 00 14` | b 0x00becedc | `UNCONDITIONAL_JUMP`
<a id="insn-00becccc"></a> `00becccc` | `08 24 40 29` | ldp w8,w9,[x0] | `FALL_THROUGH`
<a id="insn-00beccd0"></a> `00beccd0` | `2a c0 5f b8` | ldur w10,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00beccd4"></a> `00beccd4` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beccd8"></a> `00beccd8` | `2a 05 00 54` | b.ge 0x00becd7c | `CONDITIONAL_JUMP`
<a id="insn-00beccdc"></a> `00beccdc` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00becce0"></a> `00becce0` | `ea 0e 00 54` | b.ge 0x00becebc | `CONDITIONAL_JUMP`
<a id="insn-00becce4"></a> `00becce4` | `0a 00 00 b9` | str w10,[x0] | `FALL_THROUGH`
<a id="insn-00becce8"></a> `00becce8` | `7a 00 00 14` | b 0x00beced0 | `UNCONDITIONAL_JUMP`
<a id="insn-00beccec"></a> `00beccec` | `ea 03 00 aa` | mov x10,x0 | `FALL_THROUGH`
<a id="insn-00beccf0"></a> `00beccf0` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-00beccf4"></a> `00beccf4` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00beccf8"></a> `00beccf8` | `4c 4d 40 b8` | ldr w12,[x10, #0x4]! | `FALL_THROUGH`
<a id="insn-00beccfc"></a> `00beccfc` | `69 8d 40 b8` | ldr w9,[x11, #0x8]! | `FALL_THROUGH`
<a id="insn-00becd00"></a> `00becd00` | `9f 01 08 6b` | cmp w12,w8 | `FALL_THROUGH`
<a id="insn-00becd04"></a> `00becd04` | `ea 04 00 54` | b.ge 0x00becda0 | `CONDITIONAL_JUMP`
<a id="insn-00becd08"></a> `00becd08` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00becd0c"></a> `00becd0c` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00becd10"></a> `00becd10` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00becd14"></a> `00becd14` | `6b 05 00 54` | b.lt 0x00becdc0 | `CONDITIONAL_JUMP`
<a id="insn-00becd18"></a> `00becd18` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becd1c"></a> `00becd1c` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00becd20"></a> `00becd20` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00becd24"></a> `00becd24` | `0c 20 00 29` | stp w12,w8,[x0] | `FALL_THROUGH`
<a id="insn-00becd28"></a> `00becd28` | `cb 04 00 54` | b.lt 0x00becdc0 | `CONDITIONAL_JUMP`
<a id="insn-00becd2c"></a> `00becd2c` | `27 00 00 14` | b 0x00becdc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00becd30"></a> `00becd30` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00becd34"></a> `00becd34` | `0b 00 40 b9` | ldr w11,[x0] | `FALL_THROUGH`
<a id="insn-00becd38"></a> `00becd38` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00becd3c"></a> `00becd3c` | `0a 4d 40 b8` | ldr w10,[x8, #0x4]! | `FALL_THROUGH`
<a id="insn-00becd40"></a> `00becd40` | `2c 8d 40 b8` | ldr w12,[x9, #0x8]! | `FALL_THROUGH`
<a id="insn-00becd44"></a> `00becd44` | `5f 01 0b 6b` | cmp w10,w11 | `FALL_THROUGH`
<a id="insn-00becd48"></a> `00becd48` | `0a 08 00 54` | b.ge 0x00bece48 | `CONDITIONAL_JUMP`
<a id="insn-00becd4c"></a> `00becd4c` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00becd50"></a> `00becd50` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00becd54"></a> `00becd54` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00becd58"></a> `00becd58` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00becd5c"></a> `00becd5c` | `8b 08 00 54` | b.lt 0x00bece6c | `CONDITIONAL_JUMP`
<a id="insn-00becd60"></a> `00becd60` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00becd64"></a> `00becd64` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-00becd68"></a> `00becd68` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00becd6c"></a> `00becd6c` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00becd70"></a> `00becd70` | `0a 2c 00 29` | stp w10,w11,[x0] | `FALL_THROUGH`
<a id="insn-00becd74"></a> `00becd74` | `cb 07 00 54` | b.lt 0x00bece6c | `CONDITIONAL_JUMP`
<a id="insn-00becd78"></a> `00becd78` | `41 00 00 14` | b 0x00bece7c | `UNCONDITIONAL_JUMP`
<a id="insn-00becd7c"></a> `00becd7c` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00becd80"></a> `00becd80` | `ea 0a 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becd84"></a> `00becd84` | `0a 04 00 b9` | str w10,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00becd88"></a> `00becd88` | `29 c0 1f b8` | stur w9,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00becd8c"></a> `00becd8c` | `08 24 40 29` | ldp w8,w9,[x0] | `FALL_THROUGH`
<a id="insn-00becd90"></a> `00becd90` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becd94"></a> `00becd94` | `4a 0a 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becd98"></a> `00becd98` | `09 20 00 29` | stp w9,w8,[x0] | `FALL_THROUGH`
<a id="insn-00becd9c"></a> `00becd9c` | `50 00 00 14` | b 0x00becedc | `UNCONDITIONAL_JUMP`
<a id="insn-00becda0"></a> `00becda0` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00becda4"></a> `00becda4` | `2a 01 00 54` | b.ge 0x00becdc8 | `CONDITIONAL_JUMP`
<a id="insn-00becda8"></a> `00becda8` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becdac"></a> `00becdac` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00becdb0"></a> `00becdb0` | `ee 03 0a aa` | mov x14,x10 | `FALL_THROUGH`
<a id="insn-00becdb4"></a> `00becdb4` | `49 01 00 b9` | str w9,[x10] | `FALL_THROUGH`
<a id="insn-00becdb8"></a> `00becdb8` | `6c 01 00 b9` | str w12,[x11] | `FALL_THROUGH`
<a id="insn-00becdbc"></a> `00becdbc` | `6a 00 00 54` | b.ge 0x00becdc8 | `CONDITIONAL_JUMP`
<a id="insn-00becdc0"></a> `00becdc0` | `a9 01 00 b9` | str w9,[x13] | `FALL_THROUGH`
<a id="insn-00becdc4"></a> `00becdc4` | `c8 01 00 b9` | str w8,[x14] | `FALL_THROUGH`
<a id="insn-00becdc8"></a> `00becdc8` | `08 30 00 91` | add x8,x0,#0xc | `FALL_THROUGH`
<a id="insn-00becdcc"></a> `00becdcc` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00becdd0"></a> `00becdd0` | `60 08 00 54` | b.eq 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becdd4"></a> `00becdd4` | `e9 03 1f 2a` | mov w9,wzr | `FALL_THROUGH`
<a id="insn-00becdd8"></a> `00becdd8` | `8a 01 80 52` | mov w10,#0xc | `FALL_THROUGH`
<a id="insn-00becddc"></a> `00becddc` | `0c 00 00 14` | b 0x00bece0c | `UNCONDITIONAL_JUMP`
<a id="insn-00becde0"></a> `00becde0` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00becde4"></a> `00becde4` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00becde8"></a> `00becde8` | `6c 01 00 b9` | str w12,[x11] | `FALL_THROUGH`
<a id="insn-00becdec"></a> `00becdec` | `3f 21 00 71` | cmp w9,#0x8 | `FALL_THROUGH`
<a id="insn-00becdf0"></a> `00becdf0` | `e0 07 00 54` | b.eq 0x00beceec | `CONDITIONAL_JUMP`
<a id="insn-00becdf4"></a> `00becdf4` | `0c 11 00 91` | add x12,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00becdf8"></a> `00becdf8` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00becdfc"></a> `00becdfc` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00bece00"></a> `00bece00` | `9f 01 01 eb` | cmp x12,x1 | `FALL_THROUGH`
<a id="insn-00bece04"></a> `00bece04` | `e8 03 0c aa` | mov x8,x12 | `FALL_THROUGH`
<a id="insn-00bece08"></a> `00bece08` | `a0 06 00 54` | b.eq 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00bece0c"></a> `00bece0c` | `0c 01 40 b9` | ldr w12,[x8] | `FALL_THROUGH`
<a id="insn-00bece10"></a> `00bece10` | `6b 01 40 b9` | ldr w11,[x11] | `FALL_THROUGH`
<a id="insn-00bece14"></a> `00bece14` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bece18"></a> `00bece18` | `ea fe ff 54` | b.ge 0x00becdf4 | `CONDITIONAL_JUMP`
<a id="insn-00bece1c"></a> `00bece1c` | `ee 03 0a aa` | mov x14,x10 | `FALL_THROUGH`
<a id="insn-00bece20"></a> `00bece20` | `cd 11 00 f1` | subs x13,x14,#0x4 | `FALL_THROUGH`
<a id="insn-00bece24"></a> `00bece24` | `0b 68 2e b8` | str w11,[x0, x14, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bece28"></a> `00bece28` | `c0 fd ff 54` | b.eq 0x00becde0 | `CONDITIONAL_JUMP`
<a id="insn-00bece2c"></a> `00bece2c` | `0b 00 0e 8b` | add x11,x0,x14 | `FALL_THROUGH`
<a id="insn-00bece30"></a> `00bece30` | `ee 03 0d aa` | mov x14,x13 | `FALL_THROUGH`
<a id="insn-00bece34"></a> `00bece34` | `6b 81 5f b8` | ldur w11,[x11, #-0x8] | `FALL_THROUGH`
<a id="insn-00bece38"></a> `00bece38` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bece3c"></a> `00bece3c` | `2b ff ff 54` | b.lt 0x00bece20 | `CONDITIONAL_JUMP`
<a id="insn-00bece40"></a> `00bece40` | `0b 00 0d 8b` | add x11,x0,x13 | `FALL_THROUGH`
<a id="insn-00bece44"></a> `00bece44` | `e8 ff ff 17` | b 0x00becde4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bece48"></a> `00bece48` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00bece4c"></a> `00bece4c` | `8a 01 00 54` | b.ge 0x00bece7c | `CONDITIONAL_JUMP`
<a id="insn-00bece50"></a> `00bece50` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bece54"></a> `00bece54` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00bece58"></a> `00bece58` | `ee 03 08 aa` | mov x14,x8 | `FALL_THROUGH`
<a id="insn-00bece5c"></a> `00bece5c` | `e2 03 0a 2a` | mov w2,w10 | `FALL_THROUGH`
<a id="insn-00bece60"></a> `00bece60` | `0c 01 00 b9` | str w12,[x8] | `FALL_THROUGH`
<a id="insn-00bece64"></a> `00bece64` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-00bece68"></a> `00bece68` | `ca 00 00 54` | b.ge 0x00bece80 | `CONDITIONAL_JUMP`
<a id="insn-00bece6c"></a> `00bece6c` | `ea 03 02 2a` | mov w10,w2 | `FALL_THROUGH`
<a id="insn-00bece70"></a> `00bece70` | `ac 01 00 b9` | str w12,[x13] | `FALL_THROUGH`
<a id="insn-00bece74"></a> `00bece74` | `cb 01 00 b9` | str w11,[x14] | `FALL_THROUGH`
<a id="insn-00bece78"></a> `00bece78` | `02 00 00 14` | b 0x00bece80 | `UNCONDITIONAL_JUMP`
<a id="insn-00bece7c"></a> `00bece7c` | `ea 03 0c 2a` | mov w10,w12 | `FALL_THROUGH`
<a id="insn-00bece80"></a> `00bece80` | `2b c0 5f b8` | ldur w11,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00bece84"></a> `00bece84` | `7f 01 0a 6b` | cmp w11,w10 | `FALL_THROUGH`
<a id="insn-00bece88"></a> `00bece88` | `aa 02 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00bece8c"></a> `00bece8c` | `2b 01 00 b9` | str w11,[x9] | `FALL_THROUGH`
<a id="insn-00bece90"></a> `00bece90` | `2a c0 1f b8` | stur w10,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00bece94"></a> `00bece94` | `29 01 40 b9` | ldr w9,[x9] | `FALL_THROUGH`
<a id="insn-00bece98"></a> `00bece98` | `08 01 40 b9` | ldr w8,[x8] | `FALL_THROUGH`
<a id="insn-00bece9c"></a> `00bece9c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becea0"></a> `00becea0` | `ea 01 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00becea4"></a> `00becea4` | `0a 00 40 b9` | ldr w10,[x0] | `FALL_THROUGH`
<a id="insn-00becea8"></a> `00becea8` | `09 a0 00 29` | stp w9,w8,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00beceac"></a> `00beceac` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00beceb0"></a> `00beceb0` | `6a 01 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00beceb4"></a> `00beceb4` | `09 28 00 29` | stp w9,w10,[x0] | `FALL_THROUGH`
<a id="insn-00beceb8"></a> `00beceb8` | `09 00 00 14` | b 0x00becedc | `UNCONDITIONAL_JUMP`
<a id="insn-00becebc"></a> `00becebc` | `09 20 00 29` | stp w9,w8,[x0] | `FALL_THROUGH`
<a id="insn-00becec0"></a> `00becec0` | `29 c0 5f b8` | ldur w9,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00becec4"></a> `00becec4` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becec8"></a> `00becec8` | `aa 00 00 54` | b.ge 0x00becedc | `CONDITIONAL_JUMP`
<a id="insn-00bececc"></a> `00bececc` | `09 04 00 b9` | str w9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00beced0"></a> `00beced0` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00beced4"></a> `00beced4` | `28 c0 1f b8` | stur w8,[x1, #-0x4] | `FALL_THROUGH`
<a id="insn-00beced8"></a> `00beced8` | `02 00 00 14` | b 0x00becee0 | `UNCONDITIONAL_JUMP`
<a id="insn-00becedc"></a> `00becedc` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00becee0"></a> `00becee0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00becee4"></a> `00becee4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00becee8"></a> `00becee8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00beceec"></a> `00beceec` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00becef0"></a> `00becef0` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00becef4"></a> `00becef4` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00becef8"></a> `00becef8` | `fa ff ff 17` | b 0x00becee0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00becc5c`](#insn-00becc5c) 範囲 `[['00becc5c', '00becc77']]`
  - `CONDITIONAL_JUMP` [`00becc74`](#insn-00becc74) → [`00becc9c`](#insn-00becc9c)
  - `FALL_THROUGH` [`00becc74`](#insn-00becc74) → [`00becc78`](#insn-00becc78)
- ブロック [`00becc78`](#insn-00becc78) 範囲 `[['00becc78', '00becc7b']]`
  - `CONDITIONAL_JUMP` [`00becc78`](#insn-00becc78) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becc78`](#insn-00becc78) → [`00becc7c`](#insn-00becc7c)
- ブロック [`00becc7c`](#insn-00becc7c) 範囲 `[['00becc7c', '00becc83']]`
  - `CONDITIONAL_JUMP` [`00becc80`](#insn-00becc80) → [`00beccec`](#insn-00beccec)
  - `FALL_THROUGH` [`00becc80`](#insn-00becc80) → [`00becc84`](#insn-00becc84)
- ブロック [`00becc84`](#insn-00becc84) 範囲 `[['00becc84', '00becc93']]`
  - `CONDITIONAL_JUMP` [`00becc90`](#insn-00becc90) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becc90`](#insn-00becc90) → [`00becc94`](#insn-00becc94)
- ブロック [`00becc94`](#insn-00becc94) 範囲 `[['00becc94', '00becc9b']]`
  - `UNCONDITIONAL_JUMP` [`00becc98`](#insn-00becc98) → [`00beced0`](#insn-00beced0)
- ブロック [`00becc9c`](#insn-00becc9c) 範囲 `[['00becc9c', '00becca3']]`
  - `CONDITIONAL_JUMP` [`00becca0`](#insn-00becca0) → [`00becccc`](#insn-00becccc)
  - `FALL_THROUGH` [`00becca0`](#insn-00becca0) → [`00becca4`](#insn-00becca4)
- ブロック [`00becca4`](#insn-00becca4) 範囲 `[['00becca4', '00beccab']]`
  - `CONDITIONAL_JUMP` [`00becca8`](#insn-00becca8) → [`00becd30`](#insn-00becd30)
  - `FALL_THROUGH` [`00becca8`](#insn-00becca8) → [`00beccac`](#insn-00beccac)
- ブロック [`00beccac`](#insn-00beccac) 範囲 `[['00beccac', '00beccb3']]`
  - `CONDITIONAL_JUMP` [`00beccb0`](#insn-00beccb0) → [`00beccec`](#insn-00beccec)
  - `FALL_THROUGH` [`00beccb0`](#insn-00beccb0) → [`00beccb4`](#insn-00beccb4)
- ブロック [`00beccb4`](#insn-00beccb4) 範囲 `[['00beccb4', '00beccbf']]`
  - `FALL_THROUGH` [`00beccbc`](#insn-00beccbc) → [`00beccc0`](#insn-00beccc0)
- ブロック [`00beccc0`](#insn-00beccc0) 範囲 `[['00beccc0', '00becccb']]`
  - `UNCONDITIONAL_JUMP` [`00beccc8`](#insn-00beccc8) → [`00becedc`](#insn-00becedc)
- ブロック [`00becccc`](#insn-00becccc) 範囲 `[['00becccc', '00beccdb']]`
  - `CONDITIONAL_JUMP` [`00beccd8`](#insn-00beccd8) → [`00becd7c`](#insn-00becd7c)
  - `FALL_THROUGH` [`00beccd8`](#insn-00beccd8) → [`00beccdc`](#insn-00beccdc)
- ブロック [`00beccdc`](#insn-00beccdc) 範囲 `[['00beccdc', '00becce3']]`
  - `CONDITIONAL_JUMP` [`00becce0`](#insn-00becce0) → [`00becebc`](#insn-00becebc)
  - `FALL_THROUGH` [`00becce0`](#insn-00becce0) → [`00becce4`](#insn-00becce4)
- ブロック [`00becce4`](#insn-00becce4) 範囲 `[['00becce4', '00becceb']]`
  - `UNCONDITIONAL_JUMP` [`00becce8`](#insn-00becce8) → [`00beced0`](#insn-00beced0)
- ブロック [`00beccec`](#insn-00beccec) 範囲 `[['00beccec', '00beccfb']]`
  - `FALL_THROUGH` [`00beccf8`](#insn-00beccf8) → [`00beccfc`](#insn-00beccfc)
- ブロック [`00beccfc`](#insn-00beccfc) 範囲 `[['00beccfc', '00becd07']]`
  - `CONDITIONAL_JUMP` [`00becd04`](#insn-00becd04) → [`00becda0`](#insn-00becda0)
  - `FALL_THROUGH` [`00becd04`](#insn-00becd04) → [`00becd08`](#insn-00becd08)
- ブロック [`00becd08`](#insn-00becd08) 範囲 `[['00becd08', '00becd17']]`
  - `CONDITIONAL_JUMP` [`00becd14`](#insn-00becd14) → [`00becdc0`](#insn-00becdc0)
  - `FALL_THROUGH` [`00becd14`](#insn-00becd14) → [`00becd18`](#insn-00becd18)
- ブロック [`00becd18`](#insn-00becd18) 範囲 `[['00becd18', '00becd2b']]`
  - `CONDITIONAL_JUMP` [`00becd28`](#insn-00becd28) → [`00becdc0`](#insn-00becdc0)
  - `FALL_THROUGH` [`00becd28`](#insn-00becd28) → [`00becd2c`](#insn-00becd2c)
- ブロック [`00becd2c`](#insn-00becd2c) 範囲 `[['00becd2c', '00becd2f']]`
  - `UNCONDITIONAL_JUMP` [`00becd2c`](#insn-00becd2c) → [`00becdc8`](#insn-00becdc8)
- ブロック [`00becd30`](#insn-00becd30) 範囲 `[['00becd30', '00becd4b']]`
  - `CONDITIONAL_JUMP` [`00becd48`](#insn-00becd48) → [`00bece48`](#insn-00bece48)
  - `FALL_THROUGH` [`00becd48`](#insn-00becd48) → [`00becd4c`](#insn-00becd4c)
- ブロック [`00becd4c`](#insn-00becd4c) 範囲 `[['00becd4c', '00becd5b']]`
  - `FALL_THROUGH` [`00becd58`](#insn-00becd58) → [`00becd5c`](#insn-00becd5c)
- ブロック [`00becd5c`](#insn-00becd5c) 範囲 `[['00becd5c', '00becd5f']]`
  - `CONDITIONAL_JUMP` [`00becd5c`](#insn-00becd5c) → [`00bece6c`](#insn-00bece6c)
  - `FALL_THROUGH` [`00becd5c`](#insn-00becd5c) → [`00becd60`](#insn-00becd60)
- ブロック [`00becd60`](#insn-00becd60) 範囲 `[['00becd60', '00becd6f']]`
  - `FALL_THROUGH` [`00becd6c`](#insn-00becd6c) → [`00becd70`](#insn-00becd70)
- ブロック [`00becd70`](#insn-00becd70) 範囲 `[['00becd70', '00becd77']]`
  - `CONDITIONAL_JUMP` [`00becd74`](#insn-00becd74) → [`00bece6c`](#insn-00bece6c)
  - `FALL_THROUGH` [`00becd74`](#insn-00becd74) → [`00becd78`](#insn-00becd78)
- ブロック [`00becd78`](#insn-00becd78) 範囲 `[['00becd78', '00becd7b']]`
  - `UNCONDITIONAL_JUMP` [`00becd78`](#insn-00becd78) → [`00bece7c`](#insn-00bece7c)
- ブロック [`00becd7c`](#insn-00becd7c) 範囲 `[['00becd7c', '00becd83']]`
  - `CONDITIONAL_JUMP` [`00becd80`](#insn-00becd80) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becd80`](#insn-00becd80) → [`00becd84`](#insn-00becd84)
- ブロック [`00becd84`](#insn-00becd84) 範囲 `[['00becd84', '00becd97']]`
  - `CONDITIONAL_JUMP` [`00becd94`](#insn-00becd94) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becd94`](#insn-00becd94) → [`00becd98`](#insn-00becd98)
- ブロック [`00becd98`](#insn-00becd98) 範囲 `[['00becd98', '00becd9f']]`
  - `UNCONDITIONAL_JUMP` [`00becd9c`](#insn-00becd9c) → [`00becedc`](#insn-00becedc)
- ブロック [`00becda0`](#insn-00becda0) 範囲 `[['00becda0', '00becda7']]`
  - `CONDITIONAL_JUMP` [`00becda4`](#insn-00becda4) → [`00becdc8`](#insn-00becdc8)
  - `FALL_THROUGH` [`00becda4`](#insn-00becda4) → [`00becda8`](#insn-00becda8)
- ブロック [`00becda8`](#insn-00becda8) 範囲 `[['00becda8', '00becdbf']]`
  - `CONDITIONAL_JUMP` [`00becdbc`](#insn-00becdbc) → [`00becdc8`](#insn-00becdc8)
  - `FALL_THROUGH` [`00becdbc`](#insn-00becdbc) → [`00becdc0`](#insn-00becdc0)
- ブロック [`00becdc0`](#insn-00becdc0) 範囲 `[['00becdc0', '00becdc7']]`
  - `FALL_THROUGH` [`00becdc4`](#insn-00becdc4) → [`00becdc8`](#insn-00becdc8)
- ブロック [`00becdc8`](#insn-00becdc8) 範囲 `[['00becdc8', '00becdd3']]`
  - `CONDITIONAL_JUMP` [`00becdd0`](#insn-00becdd0) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becdd0`](#insn-00becdd0) → [`00becdd4`](#insn-00becdd4)
- ブロック [`00becdd4`](#insn-00becdd4) 範囲 `[['00becdd4', '00becddf']]`
  - `UNCONDITIONAL_JUMP` [`00becddc`](#insn-00becddc) → [`00bece0c`](#insn-00bece0c)
- ブロック [`00becde0`](#insn-00becde0) 範囲 `[['00becde0', '00becde3']]`
  - `FALL_THROUGH` [`00becde0`](#insn-00becde0) → [`00becde4`](#insn-00becde4)
- ブロック [`00becde4`](#insn-00becde4) 範囲 `[['00becde4', '00becdf3']]`
  - `CONDITIONAL_JUMP` [`00becdf0`](#insn-00becdf0) → [`00beceec`](#insn-00beceec)
  - `FALL_THROUGH` [`00becdf0`](#insn-00becdf0) → [`00becdf4`](#insn-00becdf4)
- ブロック [`00becdf4`](#insn-00becdf4) 範囲 `[['00becdf4', '00bece0b']]`
  - `CONDITIONAL_JUMP` [`00bece08`](#insn-00bece08) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00bece08`](#insn-00bece08) → [`00bece0c`](#insn-00bece0c)
- ブロック [`00bece0c`](#insn-00bece0c) 範囲 `[['00bece0c', '00bece1b']]`
  - `CONDITIONAL_JUMP` [`00bece18`](#insn-00bece18) → [`00becdf4`](#insn-00becdf4)
  - `FALL_THROUGH` [`00bece18`](#insn-00bece18) → [`00bece1c`](#insn-00bece1c)
- ブロック [`00bece1c`](#insn-00bece1c) 範囲 `[['00bece1c', '00bece1f']]`
  - `FALL_THROUGH` [`00bece1c`](#insn-00bece1c) → [`00bece20`](#insn-00bece20)
- ブロック [`00bece20`](#insn-00bece20) 範囲 `[['00bece20', '00bece2b']]`
  - `CONDITIONAL_JUMP` [`00bece28`](#insn-00bece28) → [`00becde0`](#insn-00becde0)
  - `FALL_THROUGH` [`00bece28`](#insn-00bece28) → [`00bece2c`](#insn-00bece2c)
- ブロック [`00bece2c`](#insn-00bece2c) 範囲 `[['00bece2c', '00bece3f']]`
  - `CONDITIONAL_JUMP` [`00bece3c`](#insn-00bece3c) → [`00bece20`](#insn-00bece20)
  - `FALL_THROUGH` [`00bece3c`](#insn-00bece3c) → [`00bece40`](#insn-00bece40)
- ブロック [`00bece40`](#insn-00bece40) 範囲 `[['00bece40', '00bece47']]`
  - `UNCONDITIONAL_JUMP` [`00bece44`](#insn-00bece44) → [`00becde4`](#insn-00becde4)
- ブロック [`00bece48`](#insn-00bece48) 範囲 `[['00bece48', '00bece4f']]`
  - `CONDITIONAL_JUMP` [`00bece4c`](#insn-00bece4c) → [`00bece7c`](#insn-00bece7c)
  - `FALL_THROUGH` [`00bece4c`](#insn-00bece4c) → [`00bece50`](#insn-00bece50)
- ブロック [`00bece50`](#insn-00bece50) 範囲 `[['00bece50', '00bece5f']]`
  - `FALL_THROUGH` [`00bece5c`](#insn-00bece5c) → [`00bece60`](#insn-00bece60)
- ブロック [`00bece60`](#insn-00bece60) 範囲 `[['00bece60', '00bece63']]`
  - `FALL_THROUGH` [`00bece60`](#insn-00bece60) → [`00bece64`](#insn-00bece64)
- ブロック [`00bece64`](#insn-00bece64) 範囲 `[['00bece64', '00bece6b']]`
  - `CONDITIONAL_JUMP` [`00bece68`](#insn-00bece68) → [`00bece80`](#insn-00bece80)
  - `FALL_THROUGH` [`00bece68`](#insn-00bece68) → [`00bece6c`](#insn-00bece6c)
- ブロック [`00bece6c`](#insn-00bece6c) 範囲 `[['00bece6c', '00bece7b']]`
  - `UNCONDITIONAL_JUMP` [`00bece78`](#insn-00bece78) → [`00bece80`](#insn-00bece80)
- ブロック [`00bece7c`](#insn-00bece7c) 範囲 `[['00bece7c', '00bece7f']]`
  - `FALL_THROUGH` [`00bece7c`](#insn-00bece7c) → [`00bece80`](#insn-00bece80)
- ブロック [`00bece80`](#insn-00bece80) 範囲 `[['00bece80', '00bece8b']]`
  - `CONDITIONAL_JUMP` [`00bece88`](#insn-00bece88) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00bece88`](#insn-00bece88) → [`00bece8c`](#insn-00bece8c)
- ブロック [`00bece8c`](#insn-00bece8c) 範囲 `[['00bece8c', '00becea3']]`
  - `CONDITIONAL_JUMP` [`00becea0`](#insn-00becea0) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becea0`](#insn-00becea0) → [`00becea4`](#insn-00becea4)
- ブロック [`00becea4`](#insn-00becea4) 範囲 `[['00becea4', '00becea7']]`
  - `FALL_THROUGH` [`00becea4`](#insn-00becea4) → [`00becea8`](#insn-00becea8)
- ブロック [`00becea8`](#insn-00becea8) 範囲 `[['00becea8', '00beceb3']]`
  - `CONDITIONAL_JUMP` [`00beceb0`](#insn-00beceb0) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00beceb0`](#insn-00beceb0) → [`00beceb4`](#insn-00beceb4)
- ブロック [`00beceb4`](#insn-00beceb4) 範囲 `[['00beceb4', '00becebb']]`
  - `UNCONDITIONAL_JUMP` [`00beceb8`](#insn-00beceb8) → [`00becedc`](#insn-00becedc)
- ブロック [`00becebc`](#insn-00becebc) 範囲 `[['00becebc', '00bececb']]`
  - `CONDITIONAL_JUMP` [`00becec8`](#insn-00becec8) → [`00becedc`](#insn-00becedc)
  - `FALL_THROUGH` [`00becec8`](#insn-00becec8) → [`00bececc`](#insn-00bececc)
- ブロック [`00bececc`](#insn-00bececc) 範囲 `[['00bececc', '00bececf']]`
  - `FALL_THROUGH` [`00bececc`](#insn-00bececc) → [`00beced0`](#insn-00beced0)
- ブロック [`00beced0`](#insn-00beced0) 範囲 `[['00beced0', '00becedb']]`
  - `UNCONDITIONAL_JUMP` [`00beced8`](#insn-00beced8) → [`00becee0`](#insn-00becee0)
- ブロック [`00becedc`](#insn-00becedc) 範囲 `[['00becedc', '00becedf']]`
  - `FALL_THROUGH` [`00becedc`](#insn-00becedc) → [`00becee0`](#insn-00becee0)
- ブロック [`00becee0`](#insn-00becee0) 範囲 `[['00becee0', '00beceeb']]`
- ブロック [`00beceec`](#insn-00beceec) 範囲 `[['00beceec', '00becefb']]`
  - `UNCONDITIONAL_JUMP` [`00becef8`](#insn-00becef8) → [`00becee0`](#insn-00becee0)

## 命令位置別の参照

- [`00becc60`](#insn-00becc60) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becc74`](#insn-00becc74) → [`00becc9c`](#insn-00becc9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becc78`](#insn-00becc78) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becc80`](#insn-00becc80) → [`00beccec`](#insn-00beccec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becc90`](#insn-00becc90) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becc98`](#insn-00becc98) → [`00beced0`](#insn-00beced0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becca0`](#insn-00becca0) → [`00becccc`](#insn-00becccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becca8`](#insn-00becca8) → [`00becd30`](#insn-00becd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beccb0`](#insn-00beccb0) → [`00beccec`](#insn-00beccec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beccc4`](#insn-00beccc4) → [`00becefc`](00becefc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00becefc` · 推定シンボル `None` · 推定型 `None`
- [`00beccc8`](#insn-00beccc8) → [`00becedc`](#insn-00becedc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beccd8`](#insn-00beccd8) → [`00becd7c`](#insn-00becd7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becce0`](#insn-00becce0) → [`00becebc`](#insn-00becebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becce8`](#insn-00becce8) → [`00beced0`](#insn-00beced0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd04`](#insn-00becd04) → [`00becda0`](#insn-00becda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd14`](#insn-00becd14) → [`00becdc0`](#insn-00becdc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd28`](#insn-00becd28) → [`00becdc0`](#insn-00becdc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd2c`](#insn-00becd2c) → [`00becdc8`](#insn-00becdc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd48`](#insn-00becd48) → [`00bece48`](#insn-00bece48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd5c`](#insn-00becd5c) → [`00bece6c`](#insn-00bece6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd74`](#insn-00becd74) → [`00bece6c`](#insn-00bece6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd78`](#insn-00becd78) → [`00bece7c`](#insn-00bece7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd80`](#insn-00becd80) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd94`](#insn-00becd94) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becd9c`](#insn-00becd9c) → [`00becedc`](#insn-00becedc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becda4`](#insn-00becda4) → [`00becdc8`](#insn-00becdc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becdbc`](#insn-00becdbc) → [`00becdc8`](#insn-00becdc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becdd0`](#insn-00becdd0) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becddc`](#insn-00becddc) → [`00bece0c`](#insn-00bece0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becdf0`](#insn-00becdf0) → [`00beceec`](#insn-00beceec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece08`](#insn-00bece08) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece18`](#insn-00bece18) → [`00becdf4`](#insn-00becdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece28`](#insn-00bece28) → [`00becde0`](#insn-00becde0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece3c`](#insn-00bece3c) → [`00bece20`](#insn-00bece20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece44`](#insn-00bece44) → [`00becde4`](#insn-00becde4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece4c`](#insn-00bece4c) → [`00bece7c`](#insn-00bece7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece68`](#insn-00bece68) → [`00bece80`](#insn-00bece80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece78`](#insn-00bece78) → [`00bece80`](#insn-00bece80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bece88`](#insn-00bece88) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becea0`](#insn-00becea0) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beceb0`](#insn-00beceb0) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beceb8`](#insn-00beceb8) → [`00becedc`](#insn-00becedc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becec8`](#insn-00becec8) → [`00becedc`](#insn-00becedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beced8`](#insn-00beced8) → [`00becee0`](#insn-00becee0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becee0`](#insn-00becee0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becef8`](#insn-00becef8) → [`00becee0`](#insn-00becee0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00becc60`](#insn-00becc60)

~~~json
{
  "source": "00becc60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becc74`](#insn-00becc74)

~~~json
{
  "source": "00becc74",
  "target": "00becc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becc78`](#insn-00becc78)

~~~json
{
  "source": "00becc78",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becc80`](#insn-00becc80)

~~~json
{
  "source": "00becc80",
  "target": "00beccec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becc90`](#insn-00becc90)

~~~json
{
  "source": "00becc90",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becc98`](#insn-00becc98)

~~~json
{
  "source": "00becc98",
  "target": "00beced0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becca0`](#insn-00becca0)

~~~json
{
  "source": "00becca0",
  "target": "00becccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becca8`](#insn-00becca8)

~~~json
{
  "source": "00becca8",
  "target": "00becd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beccb0`](#insn-00beccb0)

~~~json
{
  "source": "00beccb0",
  "target": "00beccec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beccc4`](#insn-00beccc4)

~~~json
{
  "source": "00beccc4",
  "target": "00becefc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00beccc8`](#insn-00beccc8)

~~~json
{
  "source": "00beccc8",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beccd8`](#insn-00beccd8)

~~~json
{
  "source": "00beccd8",
  "target": "00becd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becce0`](#insn-00becce0)

~~~json
{
  "source": "00becce0",
  "target": "00becebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becce8`](#insn-00becce8)

~~~json
{
  "source": "00becce8",
  "target": "00beced0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd04`](#insn-00becd04)

~~~json
{
  "source": "00becd04",
  "target": "00becda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd14`](#insn-00becd14)

~~~json
{
  "source": "00becd14",
  "target": "00becdc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd28`](#insn-00becd28)

~~~json
{
  "source": "00becd28",
  "target": "00becdc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd2c`](#insn-00becd2c)

~~~json
{
  "source": "00becd2c",
  "target": "00becdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd48`](#insn-00becd48)

~~~json
{
  "source": "00becd48",
  "target": "00bece48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd5c`](#insn-00becd5c)

~~~json
{
  "source": "00becd5c",
  "target": "00bece6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd74`](#insn-00becd74)

~~~json
{
  "source": "00becd74",
  "target": "00bece6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd78`](#insn-00becd78)

~~~json
{
  "source": "00becd78",
  "target": "00bece7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd80`](#insn-00becd80)

~~~json
{
  "source": "00becd80",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd94`](#insn-00becd94)

~~~json
{
  "source": "00becd94",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becd9c`](#insn-00becd9c)

~~~json
{
  "source": "00becd9c",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becda4`](#insn-00becda4)

~~~json
{
  "source": "00becda4",
  "target": "00becdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becdbc`](#insn-00becdbc)

~~~json
{
  "source": "00becdbc",
  "target": "00becdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becdd0`](#insn-00becdd0)

~~~json
{
  "source": "00becdd0",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becddc`](#insn-00becddc)

~~~json
{
  "source": "00becddc",
  "target": "00bece0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becdf0`](#insn-00becdf0)

~~~json
{
  "source": "00becdf0",
  "target": "00beceec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece08`](#insn-00bece08)

~~~json
{
  "source": "00bece08",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece18`](#insn-00bece18)

~~~json
{
  "source": "00bece18",
  "target": "00becdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece28`](#insn-00bece28)

~~~json
{
  "source": "00bece28",
  "target": "00becde0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece3c`](#insn-00bece3c)

~~~json
{
  "source": "00bece3c",
  "target": "00bece20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece44`](#insn-00bece44)

~~~json
{
  "source": "00bece44",
  "target": "00becde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece4c`](#insn-00bece4c)

~~~json
{
  "source": "00bece4c",
  "target": "00bece7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece68`](#insn-00bece68)

~~~json
{
  "source": "00bece68",
  "target": "00bece80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece78`](#insn-00bece78)

~~~json
{
  "source": "00bece78",
  "target": "00bece80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bece88`](#insn-00bece88)

~~~json
{
  "source": "00bece88",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becea0`](#insn-00becea0)

~~~json
{
  "source": "00becea0",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beceb0`](#insn-00beceb0)

~~~json
{
  "source": "00beceb0",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beceb8`](#insn-00beceb8)

~~~json
{
  "source": "00beceb8",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becec8`](#insn-00becec8)

~~~json
{
  "source": "00becec8",
  "target": "00becedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beced8`](#insn-00beced8)

~~~json
{
  "source": "00beced8",
  "target": "00becee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becee0`](#insn-00becee0)

~~~json
{
  "source": "00becee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becef8`](#insn-00becef8)

~~~json
{
  "source": "00becef8",
  "target": "00becee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
