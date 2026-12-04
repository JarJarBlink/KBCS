# 004baabc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004baaac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baaac.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0006.md#compare-354704203a27cce5d096170c7ea07147)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004baabc",
  "name": "_ZN5BotanrsERKNS_6BigIntEm",
  "size": 472,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e4af15823d27f11fcefb8b2052965d03494a12571504529a1c98d38e5ea3b306",
  "source_text_sha256": "e4af15823d27f11fcefb8b2052965d03494a12571504529a1c98d38e5ea3b306",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004baabc",
        "004bac93"
      ]
    ],
    "bytes_sha256": "9ea83c63bc86eeba0d35167351d750823c14728910ab2d3b1bfeec85347ef0c5",
    "instruction_count": 118,
    "instruction_bytes": 472,
    "body_bytes": 472,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5a010](../00c5a/00c5a010.md)

## 呼び出し先

- [00c59c50](../00c59/00c59c50.md)
- [00c59e70](../00c59/00c59e70.md)
- [00c59f50](../00c59/00c59f50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2923 bytes

~~~c

void _ZN5BotanrsERKNS_6BigIntEm(long *param_1,long *param_2,ulong param_3)

{
  uint uVar1;
  uint uVar2;
  undefined8 *puVar3;
  bool bVar4;
  ulong uVar5;
  long lVar6;
  undefined4 *puVar7;
  ulong uVar8;
  ulong uVar9;
  long lVar10;
  uint uVar11;
  undefined4 *puVar12;
  undefined8 *puVar13;
  long lVar14;
  undefined8 *puVar15;
  ulong uVar16;
  ulong uVar17;
  undefined8 uVar18;
  undefined8 uVar19;
  undefined8 uVar20;
  
  if (param_3 == 0) {
    _ZN5Botan6BigIntC2ERKS0_(param_1,param_2);
    return;
  }
  lVar6 = *param_2;
  lVar14 = param_2[1] - lVar6;
  uVar17 = lVar14 >> 2;
  uVar8 = uVar17;
  if (lVar14 != 0) {
    do {
      if (*(int *)(lVar6 + -4 + uVar8 * 4) != 0) goto LAB_004bab08;
      uVar8 = uVar8 - 1;
    } while (uVar8 != 0);
LAB_004bac44:
    _ZN5Botan6BigIntC1Em(param_1,0);
    return;
  }
LAB_004bab08:
  if (uVar8 == 0) goto LAB_004bac44;
  uVar8 = uVar8 - 1;
  if (uVar8 < uVar17) {
    uVar11 = *(uint *)(lVar6 + uVar8 * 4);
  }
  else {
    uVar11 = 0;
  }
  lVar14 = 0x20;
  do {
    if ((uVar11 >> (ulong)((int)lVar14 - 1U & 0x1f) & 1) != 0) break;
    lVar14 = lVar14 + -1;
  } while (lVar14 != 0);
  if (lVar14 + uVar8 * 0x20 <= param_3) goto LAB_004bac44;
  uVar8 = param_3 >> 5;
  if (param_2[1] != lVar6) {
    do {
      if (*(int *)(lVar6 + -4 + uVar17 * 4) != 0) break;
      uVar17 = uVar17 - 1;
    } while (uVar17 != 0);
  }
  _ZN5Botan6BigIntC1ENS0_4SignEm(param_1,(int)param_2[3],uVar17 - uVar8);
  uVar5 = uVar17 - uVar8;
  if (uVar17 < uVar8) {
    return;
  }
  if (uVar5 == 0) {
    return;
  }
  lVar6 = *param_1;
  lVar14 = *param_2;
  param_3 = param_3 & 0x1f;
  if ((uVar5 < 8) || (lVar10 = uVar8 * 4 + lVar14, (ulong)(lVar6 - lVar10) < 0x20)) {
    uVar9 = 0;
  }
  else {
    uVar9 = uVar5 & 0xfffffffffffffff8;
    puVar13 = (undefined8 *)(lVar10 + 0x10);
    puVar15 = (undefined8 *)(lVar6 + 0x10);
    uVar16 = uVar9;
    do {
      puVar3 = puVar13 + -1;
      uVar18 = puVar13[-2];
      uVar20 = puVar13[1];
      uVar19 = *puVar13;
      uVar16 = uVar16 - 8;
      puVar13 = puVar13 + 4;
      puVar15[-1] = *puVar3;
      puVar15[-2] = uVar18;
      puVar15[1] = uVar20;
      *puVar15 = uVar19;
      puVar15 = puVar15 + 4;
    } while (uVar16 != 0);
    if (uVar5 == uVar9) goto LAB_004babfc;
  }
  lVar10 = (uVar9 + uVar8) - uVar17;
  puVar7 = (undefined4 *)(lVar14 + uVar9 * 4 + uVar8 * 4);
  puVar12 = (undefined4 *)(lVar6 + uVar9 * 4);
  do {
    bVar4 = lVar10 != -1;
    lVar10 = lVar10 + 1;
    *puVar12 = *puVar7;
    puVar7 = puVar7 + 1;
    puVar12 = puVar12 + 1;
  } while (bVar4);
LAB_004babfc:
  if (param_3 != 0) {
    uVar11 = 0;
    do {
      lVar14 = uVar5 * 4;
      uVar5 = uVar5 - 1;
      uVar1 = *(uint *)(lVar6 + -4 + lVar14);
      uVar2 = uVar1 >> param_3 | uVar11;
      uVar11 = uVar1 << (ulong)(0x20U - (int)param_3 & 0x1f);
      *(uint *)(lVar6 + -4 + lVar14) = uVar2;
    } while (uVar5 != 0);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004baabc"></a> `004baabc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-004baac0"></a> `004baac0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004baac4"></a> `004baac4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004baac8"></a> `004baac8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004baacc"></a> `004baacc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004baad0"></a> `004baad0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004baad4"></a> `004baad4` | `61 02 00 b4` | cbz x1,0x004bab20 | `CONDITIONAL_JUMP`
<a id="insn-004baad8"></a> `004baad8` | `6a 2e 40 a9` | ldp x10,x11,[x19] | `FALL_THROUGH`
<a id="insn-004baadc"></a> `004baadc` | `69 01 0a eb` | subs x9,x11,x10 | `FALL_THROUGH`
<a id="insn-004baae0"></a> `004baae0` | `34 fd 42 93` | asr x20,x9,#0x2 | `FALL_THROUGH`
<a id="insn-004baae4"></a> `004baae4` | `49 11 00 d1` | sub x9,x10,#0x4 | `FALL_THROUGH`
<a id="insn-004baae8"></a> `004baae8` | `ec 03 14 aa` | mov x12,x20 | `FALL_THROUGH`
<a id="insn-004baaec"></a> `004baaec` | `e0 00 00 54` | b.eq 0x004bab08 | `CONDITIONAL_JUMP`
<a id="insn-004baaf0"></a> `004baaf0` | `ec 03 14 aa` | mov x12,x20 | `FALL_THROUGH`
<a id="insn-004baaf4"></a> `004baaf4` | `2d 79 6c b8` | ldr w13,[x9, x12, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004baaf8"></a> `004baaf8` | `8d 00 00 35` | cbnz w13,0x004bab08 | `CONDITIONAL_JUMP`
<a id="insn-004baafc"></a> `004baafc` | `8c 05 00 f1` | subs x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bab00"></a> `004bab00` | `a1 ff ff 54` | b.ne 0x004baaf4 | `CONDITIONAL_JUMP`
<a id="insn-004bab04"></a> `004bab04` | `50 00 00 14` | b 0x004bac44 | `UNCONDITIONAL_JUMP`
<a id="insn-004bab08"></a> `004bab08` | `ec 09 00 b4` | cbz x12,0x004bac44 | `CONDITIONAL_JUMP`
<a id="insn-004bab0c"></a> `004bab0c` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bab10"></a> `004bab10` | `9f 02 0c eb` | cmp x20,x12 | `FALL_THROUGH`
<a id="insn-004bab14"></a> `004bab14` | `49 01 00 54` | b.ls 0x004bab3c | `CONDITIONAL_JUMP`
<a id="insn-004bab18"></a> `004bab18` | `4d 79 6c b8` | ldr w13,[x10, x12, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bab1c"></a> `004bab1c` | `09 00 00 14` | b 0x004bab40 | `UNCONDITIONAL_JUMP`
<a id="insn-004bab20"></a> `004bab20` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bab24"></a> `004bab24` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-004bab28"></a> `004bab28` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bab2c"></a> `004bab2c` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bab30"></a> `004bab30` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bab34"></a> `004bab34` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bab38"></a> `004bab38` | `ce 7c 1e 14` | b 0x00c59e70 | `CALL_TERMINATOR`
<a id="insn-004bab3c"></a> `004bab3c` | `ed 03 1f 2a` | mov w13,wzr | `FALL_THROUGH`
<a id="insn-004bab40"></a> `004bab40` | `8c e9 7b d3` | lsl x12,x12,#0x5 | `FALL_THROUGH`
<a id="insn-004bab44"></a> `004bab44` | `0e 04 80 52` | mov w14,#0x20 | `FALL_THROUGH`
<a id="insn-004bab48"></a> `004bab48` | `cf 05 00 51` | sub w15,w14,#0x1 | `FALL_THROUGH`
<a id="insn-004bab4c"></a> `004bab4c` | `af 25 cf 1a` | lsr w15,w13,w15 | `FALL_THROUGH`
<a id="insn-004bab50"></a> `004bab50` | `6f 00 00 37` | tbnz w15,#0x0,0x004bab5c | `CONDITIONAL_JUMP`
<a id="insn-004bab54"></a> `004bab54` | `ce 05 00 f1` | subs x14,x14,#0x1 | `FALL_THROUGH`
<a id="insn-004bab58"></a> `004bab58` | `81 ff ff 54` | b.ne 0x004bab48 | `CONDITIONAL_JUMP`
<a id="insn-004bab5c"></a> `004bab5c` | `cc 01 0c 8b` | add x12,x14,x12 | `FALL_THROUGH`
<a id="insn-004bab60"></a> `004bab60` | `9f 01 01 eb` | cmp x12,x1 | `FALL_THROUGH`
<a id="insn-004bab64"></a> `004bab64` | `09 07 00 54` | b.ls 0x004bac44 | `CONDITIONAL_JUMP`
<a id="insn-004bab68"></a> `004bab68` | `35 fc 45 d3` | lsr x21,x1,#0x5 | `FALL_THROUGH`
<a id="insn-004bab6c"></a> `004bab6c` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-004bab70"></a> `004bab70` | `a0 00 00 54` | b.eq 0x004bab84 | `CONDITIONAL_JUMP`
<a id="insn-004bab74"></a> `004bab74` | `2a 79 74 b8` | ldr w10,[x9, x20, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bab78"></a> `004bab78` | `6a 00 00 35` | cbnz w10,0x004bab84 | `CONDITIONAL_JUMP`
<a id="insn-004bab7c"></a> `004bab7c` | `94 06 00 f1` | subs x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-004bab80"></a> `004bab80` | `a1 ff ff 54` | b.ne 0x004bab74 | `CONDITIONAL_JUMP`
<a id="insn-004bab84"></a> `004bab84` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-004bab88"></a> `004bab88` | `61 1a 40 b9` | ldr w1,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-004bab8c"></a> `004bab8c` | `82 02 15 eb` | subs x2,x20,x21 | `FALL_THROUGH`
<a id="insn-004bab90"></a> `004bab90` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bab94"></a> `004bab94` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-004bab98"></a> `004bab98` | `ee 7c 1e 94` | bl 0x00c59f50 | `UNCONDITIONAL_CALL`
<a id="insn-004bab9c"></a> `004bab9c` | `88 02 15 eb` | subs x8,x20,x21 | `FALL_THROUGH`
<a id="insn-004baba0"></a> `004baba0` | `83 04 00 54` | b.cc 0x004bac30 | `CONDITIONAL_JUMP`
<a id="insn-004baba4"></a> `004baba4` | `68 04 00 b4` | cbz x8,0x004bac30 | `CONDITIONAL_JUMP`
<a id="insn-004baba8"></a> `004baba8` | `ea 02 40 f9` | ldr x10,[x23] | `FALL_THROUGH`
<a id="insn-004babac"></a> `004babac` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-004babb0"></a> `004babb0` | `1f 21 00 f1` | cmp x8,#0x8 | `FALL_THROUGH`
<a id="insn-004babb4"></a> `004babb4` | `c9 12 40 92` | and x9,x22,#0x1f | `FALL_THROUGH`
<a id="insn-004babb8"></a> `004babb8` | `c3 00 00 54` | b.cc 0x004babd0 | `CONDITIONAL_JUMP`
<a id="insn-004babbc"></a> `004babbc` | `ac f6 7e d3` | lsl x12,x21,#0x2 | `FALL_THROUGH`
<a id="insn-004babc0"></a> `004babc0` | `8d 01 0b 8b` | add x13,x12,x11 | `FALL_THROUGH`
<a id="insn-004babc4"></a> `004babc4` | `4c 01 0d cb` | sub x12,x10,x13 | `FALL_THROUGH`
<a id="insn-004babc8"></a> `004babc8` | `9f 81 00 f1` | cmp x12,#0x20 | `FALL_THROUGH`
<a id="insn-004babcc"></a> `004babcc` | `a2 04 00 54` | b.cs 0x004bac60 | `CONDITIONAL_JUMP`
<a id="insn-004babd0"></a> `004babd0` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-004babd4"></a> `004babd4` | `8d f5 7e d3` | lsl x13,x12,#0x2 | `FALL_THROUGH`
<a id="insn-004babd8"></a> `004babd8` | `8c 01 15 8b` | add x12,x12,x21 | `FALL_THROUGH`
<a id="insn-004babdc"></a> `004babdc` | `8c 01 14 cb` | sub x12,x12,x20 | `FALL_THROUGH`
<a id="insn-004babe0"></a> `004babe0` | `ae 09 15 8b` | add x14,x13,x21, LSL #0x2 | `FALL_THROUGH`
<a id="insn-004babe4"></a> `004babe4` | `4d 01 0d 8b` | add x13,x10,x13 | `FALL_THROUGH`
<a id="insn-004babe8"></a> `004babe8` | `6b 01 0e 8b` | add x11,x11,x14 | `FALL_THROUGH`
<a id="insn-004babec"></a> `004babec` | `6e 45 40 b8` | ldr w14,[x11], #0x4 | `FALL_THROUGH`
<a id="insn-004babf0"></a> `004babf0` | `8c 05 00 b1` | adds x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004babf4"></a> `004babf4` | `ae 45 00 b8` | str w14,[x13], #0x4 | `FALL_THROUGH`
<a id="insn-004babf8"></a> `004babf8` | `a3 ff ff 54` | b.cc 0x004babec | `CONDITIONAL_JUMP`
<a id="insn-004babfc"></a> `004babfc` | `a9 01 00 b4` | cbz x9,0x004bac30 | `CONDITIONAL_JUMP`
<a id="insn-004bac00"></a> `004bac00` | `0c 04 80 52` | mov w12,#0x20 | `FALL_THROUGH`
<a id="insn-004bac04"></a> `004bac04` | `eb 03 1f 2a` | mov w11,wzr | `FALL_THROUGH`
<a id="insn-004bac08"></a> `004bac08` | `4a 11 00 d1` | sub x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-004bac0c"></a> `004bac0c` | `8c 01 09 4b` | sub w12,w12,w9 | `FALL_THROUGH`
<a id="insn-004bac10"></a> `004bac10` | `0d f5 7e d3` | lsl x13,x8,#0x2 | `FALL_THROUGH`
<a id="insn-004bac14"></a> `004bac14` | `08 05 00 f1` | subs x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004bac18"></a> `004bac18` | `4e 69 6d b8` | ldr w14,[x10, x13, LSL #0x0] | `FALL_THROUGH`
<a id="insn-004bac1c"></a> `004bac1c` | `cf 25 c9 1a` | lsr w15,w14,w9 | `FALL_THROUGH`
<a id="insn-004bac20"></a> `004bac20` | `ef 01 0b 2a` | orr w15,w15,w11 | `FALL_THROUGH`
<a id="insn-004bac24"></a> `004bac24` | `cb 21 cc 1a` | lsl w11,w14,w12 | `FALL_THROUGH`
<a id="insn-004bac28"></a> `004bac28` | `4f 69 2d b8` | str w15,[x10, x13, LSL #0x0] | `FALL_THROUGH`
<a id="insn-004bac2c"></a> `004bac2c` | `21 ff ff 54` | b.ne 0x004bac10 | `CONDITIONAL_JUMP`
<a id="insn-004bac30"></a> `004bac30` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bac34"></a> `004bac34` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bac38"></a> `004bac38` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bac3c"></a> `004bac3c` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bac40"></a> `004bac40` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bac44"></a> `004bac44` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bac48"></a> `004bac48` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-004bac4c"></a> `004bac4c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bac50"></a> `004bac50` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bac54"></a> `004bac54` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bac58"></a> `004bac58` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bac5c"></a> `004bac5c` | `fd 7b 1e 14` | b 0x00c59c50 | `CALL_TERMINATOR`
<a id="insn-004bac60"></a> `004bac60` | `0c f1 7d 92` | and x12,x8,#-0x8 | `FALL_THROUGH`
<a id="insn-004bac64"></a> `004bac64` | `ad 41 00 91` | add x13,x13,#0x10 | `FALL_THROUGH`
<a id="insn-004bac68"></a> `004bac68` | `4e 41 00 91` | add x14,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004bac6c"></a> `004bac6c` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-004bac70"></a> `004bac70` | `a0 85 7f ad` | ldp q0,q1,[x13, #-0x10] | `FALL_THROUGH`
<a id="insn-004bac74"></a> `004bac74` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004bac78"></a> `004bac78` | `ad 81 00 91` | add x13,x13,#0x20 | `FALL_THROUGH`
<a id="insn-004bac7c"></a> `004bac7c` | `c0 85 3f ad` | stp q0,q1,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-004bac80"></a> `004bac80` | `ce 81 00 91` | add x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-004bac84"></a> `004bac84` | `61 ff ff 54` | b.ne 0x004bac70 | `CONDITIONAL_JUMP`
<a id="insn-004bac88"></a> `004bac88` | `1f 01 0c eb` | cmp x8,x12 | `FALL_THROUGH`
<a id="insn-004bac8c"></a> `004bac8c` | `80 fb ff 54` | b.eq 0x004babfc | `CONDITIONAL_JUMP`
<a id="insn-004bac90"></a> `004bac90` | `d1 ff ff 17` | b 0x004babd4 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`004baabc`](#insn-004baabc) 範囲 `[['004baabc', '004baad7']]`
  - `CONDITIONAL_JUMP` [`004baad4`](#insn-004baad4) → [`004bab20`](#insn-004bab20)
  - `FALL_THROUGH` [`004baad4`](#insn-004baad4) → [`004baad8`](#insn-004baad8)
- ブロック [`004baad8`](#insn-004baad8) 範囲 `[['004baad8', '004baaef']]`
  - `CONDITIONAL_JUMP` [`004baaec`](#insn-004baaec) → [`004bab08`](#insn-004bab08)
  - `FALL_THROUGH` [`004baaec`](#insn-004baaec) → [`004baaf0`](#insn-004baaf0)
- ブロック [`004baaf0`](#insn-004baaf0) 範囲 `[['004baaf0', '004baaf3']]`
  - `FALL_THROUGH` [`004baaf0`](#insn-004baaf0) → [`004baaf4`](#insn-004baaf4)
- ブロック [`004baaf4`](#insn-004baaf4) 範囲 `[['004baaf4', '004baafb']]`
  - `CONDITIONAL_JUMP` [`004baaf8`](#insn-004baaf8) → [`004bab08`](#insn-004bab08)
  - `FALL_THROUGH` [`004baaf8`](#insn-004baaf8) → [`004baafc`](#insn-004baafc)
- ブロック [`004baafc`](#insn-004baafc) 範囲 `[['004baafc', '004bab03']]`
  - `CONDITIONAL_JUMP` [`004bab00`](#insn-004bab00) → [`004baaf4`](#insn-004baaf4)
  - `FALL_THROUGH` [`004bab00`](#insn-004bab00) → [`004bab04`](#insn-004bab04)
- ブロック [`004bab04`](#insn-004bab04) 範囲 `[['004bab04', '004bab07']]`
  - `UNCONDITIONAL_JUMP` [`004bab04`](#insn-004bab04) → [`004bac44`](#insn-004bac44)
- ブロック [`004bab08`](#insn-004bab08) 範囲 `[['004bab08', '004bab0b']]`
  - `CONDITIONAL_JUMP` [`004bab08`](#insn-004bab08) → [`004bac44`](#insn-004bac44)
  - `FALL_THROUGH` [`004bab08`](#insn-004bab08) → [`004bab0c`](#insn-004bab0c)
- ブロック [`004bab0c`](#insn-004bab0c) 範囲 `[['004bab0c', '004bab17']]`
  - `CONDITIONAL_JUMP` [`004bab14`](#insn-004bab14) → [`004bab3c`](#insn-004bab3c)
  - `FALL_THROUGH` [`004bab14`](#insn-004bab14) → [`004bab18`](#insn-004bab18)
- ブロック [`004bab18`](#insn-004bab18) 範囲 `[['004bab18', '004bab1f']]`
  - `UNCONDITIONAL_JUMP` [`004bab1c`](#insn-004bab1c) → [`004bab40`](#insn-004bab40)
- ブロック [`004bab20`](#insn-004bab20) 範囲 `[['004bab20', '004bab3b']]`
- ブロック [`004bab3c`](#insn-004bab3c) 範囲 `[['004bab3c', '004bab3f']]`
  - `FALL_THROUGH` [`004bab3c`](#insn-004bab3c) → [`004bab40`](#insn-004bab40)
- ブロック [`004bab40`](#insn-004bab40) 範囲 `[['004bab40', '004bab47']]`
  - `FALL_THROUGH` [`004bab44`](#insn-004bab44) → [`004bab48`](#insn-004bab48)
- ブロック [`004bab48`](#insn-004bab48) 範囲 `[['004bab48', '004bab53']]`
  - `CONDITIONAL_JUMP` [`004bab50`](#insn-004bab50) → [`004bab5c`](#insn-004bab5c)
  - `FALL_THROUGH` [`004bab50`](#insn-004bab50) → [`004bab54`](#insn-004bab54)
- ブロック [`004bab54`](#insn-004bab54) 範囲 `[['004bab54', '004bab5b']]`
  - `CONDITIONAL_JUMP` [`004bab58`](#insn-004bab58) → [`004bab48`](#insn-004bab48)
  - `FALL_THROUGH` [`004bab58`](#insn-004bab58) → [`004bab5c`](#insn-004bab5c)
- ブロック [`004bab5c`](#insn-004bab5c) 範囲 `[['004bab5c', '004bab67']]`
  - `CONDITIONAL_JUMP` [`004bab64`](#insn-004bab64) → [`004bac44`](#insn-004bac44)
  - `FALL_THROUGH` [`004bab64`](#insn-004bab64) → [`004bab68`](#insn-004bab68)
- ブロック [`004bab68`](#insn-004bab68) 範囲 `[['004bab68', '004bab73']]`
  - `CONDITIONAL_JUMP` [`004bab70`](#insn-004bab70) → [`004bab84`](#insn-004bab84)
  - `FALL_THROUGH` [`004bab70`](#insn-004bab70) → [`004bab74`](#insn-004bab74)
- ブロック [`004bab74`](#insn-004bab74) 範囲 `[['004bab74', '004bab7b']]`
  - `CONDITIONAL_JUMP` [`004bab78`](#insn-004bab78) → [`004bab84`](#insn-004bab84)
  - `FALL_THROUGH` [`004bab78`](#insn-004bab78) → [`004bab7c`](#insn-004bab7c)
- ブロック [`004bab7c`](#insn-004bab7c) 範囲 `[['004bab7c', '004bab83']]`
  - `CONDITIONAL_JUMP` [`004bab80`](#insn-004bab80) → [`004bab74`](#insn-004bab74)
  - `FALL_THROUGH` [`004bab80`](#insn-004bab80) → [`004bab84`](#insn-004bab84)
- ブロック [`004bab84`](#insn-004bab84) 範囲 `[['004bab84', '004baba3']]`
  - `CONDITIONAL_JUMP` [`004baba0`](#insn-004baba0) → [`004bac30`](#insn-004bac30)
  - `FALL_THROUGH` [`004baba0`](#insn-004baba0) → [`004baba4`](#insn-004baba4)
- ブロック [`004baba4`](#insn-004baba4) 範囲 `[['004baba4', '004baba7']]`
  - `CONDITIONAL_JUMP` [`004baba4`](#insn-004baba4) → [`004bac30`](#insn-004bac30)
  - `FALL_THROUGH` [`004baba4`](#insn-004baba4) → [`004baba8`](#insn-004baba8)
- ブロック [`004baba8`](#insn-004baba8) 範囲 `[['004baba8', '004babbb']]`
  - `CONDITIONAL_JUMP` [`004babb8`](#insn-004babb8) → [`004babd0`](#insn-004babd0)
  - `FALL_THROUGH` [`004babb8`](#insn-004babb8) → [`004babbc`](#insn-004babbc)
- ブロック [`004babbc`](#insn-004babbc) 範囲 `[['004babbc', '004babcf']]`
  - `CONDITIONAL_JUMP` [`004babcc`](#insn-004babcc) → [`004bac60`](#insn-004bac60)
  - `FALL_THROUGH` [`004babcc`](#insn-004babcc) → [`004babd0`](#insn-004babd0)
- ブロック [`004babd0`](#insn-004babd0) 範囲 `[['004babd0', '004babd3']]`
  - `FALL_THROUGH` [`004babd0`](#insn-004babd0) → [`004babd4`](#insn-004babd4)
- ブロック [`004babd4`](#insn-004babd4) 範囲 `[['004babd4', '004babeb']]`
  - `FALL_THROUGH` [`004babe8`](#insn-004babe8) → [`004babec`](#insn-004babec)
- ブロック [`004babec`](#insn-004babec) 範囲 `[['004babec', '004babfb']]`
  - `CONDITIONAL_JUMP` [`004babf8`](#insn-004babf8) → [`004babec`](#insn-004babec)
  - `FALL_THROUGH` [`004babf8`](#insn-004babf8) → [`004babfc`](#insn-004babfc)
- ブロック [`004babfc`](#insn-004babfc) 範囲 `[['004babfc', '004babff']]`
  - `CONDITIONAL_JUMP` [`004babfc`](#insn-004babfc) → [`004bac30`](#insn-004bac30)
  - `FALL_THROUGH` [`004babfc`](#insn-004babfc) → [`004bac00`](#insn-004bac00)
- ブロック [`004bac00`](#insn-004bac00) 範囲 `[['004bac00', '004bac0f']]`
  - `FALL_THROUGH` [`004bac0c`](#insn-004bac0c) → [`004bac10`](#insn-004bac10)
- ブロック [`004bac10`](#insn-004bac10) 範囲 `[['004bac10', '004bac2f']]`
  - `CONDITIONAL_JUMP` [`004bac2c`](#insn-004bac2c) → [`004bac10`](#insn-004bac10)
  - `FALL_THROUGH` [`004bac2c`](#insn-004bac2c) → [`004bac30`](#insn-004bac30)
- ブロック [`004bac30`](#insn-004bac30) 範囲 `[['004bac30', '004bac43']]`
- ブロック [`004bac44`](#insn-004bac44) 範囲 `[['004bac44', '004bac5f']]`
- ブロック [`004bac60`](#insn-004bac60) 範囲 `[['004bac60', '004bac6f']]`
  - `FALL_THROUGH` [`004bac6c`](#insn-004bac6c) → [`004bac70`](#insn-004bac70)
- ブロック [`004bac70`](#insn-004bac70) 範囲 `[['004bac70', '004bac87']]`
  - `CONDITIONAL_JUMP` [`004bac84`](#insn-004bac84) → [`004bac70`](#insn-004bac70)
  - `FALL_THROUGH` [`004bac84`](#insn-004bac84) → [`004bac88`](#insn-004bac88)
- ブロック [`004bac88`](#insn-004bac88) 範囲 `[['004bac88', '004bac8f']]`
  - `CONDITIONAL_JUMP` [`004bac8c`](#insn-004bac8c) → [`004babfc`](#insn-004babfc)
  - `FALL_THROUGH` [`004bac8c`](#insn-004bac8c) → [`004bac90`](#insn-004bac90)
- ブロック [`004bac90`](#insn-004bac90) 範囲 `[['004bac90', '004bac93']]`
  - `UNCONDITIONAL_JUMP` [`004bac90`](#insn-004bac90) → [`004babd4`](#insn-004babd4)

## 命令位置別の参照

- [`004baabc`](#insn-004baabc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baac0`](#insn-004baac0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baac4`](#insn-004baac4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baac8`](#insn-004baac8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baad4`](#insn-004baad4) → [`004bab20`](#insn-004bab20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baaec`](#insn-004baaec) → [`004bab08`](#insn-004bab08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baaf8`](#insn-004baaf8) → [`004bab08`](#insn-004bab08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab00`](#insn-004bab00) → [`004baaf4`](#insn-004baaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab04`](#insn-004bab04) → [`004bac44`](#insn-004bac44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab08`](#insn-004bab08) → [`004bac44`](#insn-004bac44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab14`](#insn-004bab14) → [`004bab3c`](#insn-004bab3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab1c`](#insn-004bab1c) → [`004bab40`](#insn-004bab40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab28`](#insn-004bab28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab2c`](#insn-004bab2c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab30`](#insn-004bab30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab34`](#insn-004bab34) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab38`](#insn-004bab38) → [`00c59e70`](../00c59/00c59e70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59e70` · 推定シンボル `None` · 推定型 `None`
- [`004bab50`](#insn-004bab50) → [`004bab5c`](#insn-004bab5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab58`](#insn-004bab58) → [`004bab48`](#insn-004bab48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab64`](#insn-004bab64) → [`004bac44`](#insn-004bac44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab70`](#insn-004bab70) → [`004bab84`](#insn-004bab84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab78`](#insn-004bab78) → [`004bab84`](#insn-004bab84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab80`](#insn-004bab80) → [`004bab74`](#insn-004bab74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bab98`](#insn-004bab98) → [`00c59f50`](../00c59/00c59f50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59f50` · 推定シンボル `None` · 推定型 `None`
- [`004baba0`](#insn-004baba0) → [`004bac30`](#insn-004bac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baba4`](#insn-004baba4) → [`004bac30`](#insn-004bac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004babb8`](#insn-004babb8) → [`004babd0`](#insn-004babd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004babcc`](#insn-004babcc) → [`004bac60`](#insn-004bac60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004babf8`](#insn-004babf8) → [`004babec`](#insn-004babec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004babfc`](#insn-004babfc) → [`004bac30`](#insn-004bac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac2c`](#insn-004bac2c) → [`004bac10`](#insn-004bac10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac30`](#insn-004bac30) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac34`](#insn-004bac34) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac38`](#insn-004bac38) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac3c`](#insn-004bac3c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac4c`](#insn-004bac4c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac50`](#insn-004bac50) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac54`](#insn-004bac54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac58`](#insn-004bac58) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac5c`](#insn-004bac5c) → [`00c59c50`](../00c59/00c59c50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59c50` · 推定シンボル `None` · 推定型 `None`
- [`004bac84`](#insn-004bac84) → [`004bac70`](#insn-004bac70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac8c`](#insn-004bac8c) → [`004babfc`](#insn-004babfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bac90`](#insn-004bac90) → [`004babd4`](#insn-004babd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004baabc`](#insn-004baabc)

~~~json
{
  "source": "004baabc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baac0`](#insn-004baac0)

~~~json
{
  "source": "004baac0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baac4`](#insn-004baac4)

~~~json
{
  "source": "004baac4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baac8`](#insn-004baac8)

~~~json
{
  "source": "004baac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baad4`](#insn-004baad4)

~~~json
{
  "source": "004baad4",
  "target": "004bab20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baaec`](#insn-004baaec)

~~~json
{
  "source": "004baaec",
  "target": "004bab08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baaf8`](#insn-004baaf8)

~~~json
{
  "source": "004baaf8",
  "target": "004bab08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab00`](#insn-004bab00)

~~~json
{
  "source": "004bab00",
  "target": "004baaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab04`](#insn-004bab04)

~~~json
{
  "source": "004bab04",
  "target": "004bac44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab08`](#insn-004bab08)

~~~json
{
  "source": "004bab08",
  "target": "004bac44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab14`](#insn-004bab14)

~~~json
{
  "source": "004bab14",
  "target": "004bab3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab1c`](#insn-004bab1c)

~~~json
{
  "source": "004bab1c",
  "target": "004bab40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab28`](#insn-004bab28)

~~~json
{
  "source": "004bab28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab2c`](#insn-004bab2c)

~~~json
{
  "source": "004bab2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab30`](#insn-004bab30)

~~~json
{
  "source": "004bab30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab34`](#insn-004bab34)

~~~json
{
  "source": "004bab34",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab38`](#insn-004bab38)

~~~json
{
  "source": "004bab38",
  "target": "00c59e70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bab50`](#insn-004bab50)

~~~json
{
  "source": "004bab50",
  "target": "004bab5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab58`](#insn-004bab58)

~~~json
{
  "source": "004bab58",
  "target": "004bab48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab64`](#insn-004bab64)

~~~json
{
  "source": "004bab64",
  "target": "004bac44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab70`](#insn-004bab70)

~~~json
{
  "source": "004bab70",
  "target": "004bab84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab78`](#insn-004bab78)

~~~json
{
  "source": "004bab78",
  "target": "004bab84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab80`](#insn-004bab80)

~~~json
{
  "source": "004bab80",
  "target": "004bab74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bab98`](#insn-004bab98)

~~~json
{
  "source": "004bab98",
  "target": "00c59f50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004baba0`](#insn-004baba0)

~~~json
{
  "source": "004baba0",
  "target": "004bac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baba4`](#insn-004baba4)

~~~json
{
  "source": "004baba4",
  "target": "004bac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004babb8`](#insn-004babb8)

~~~json
{
  "source": "004babb8",
  "target": "004babd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004babcc`](#insn-004babcc)

~~~json
{
  "source": "004babcc",
  "target": "004bac60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004babf8`](#insn-004babf8)

~~~json
{
  "source": "004babf8",
  "target": "004babec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004babfc`](#insn-004babfc)

~~~json
{
  "source": "004babfc",
  "target": "004bac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac2c`](#insn-004bac2c)

~~~json
{
  "source": "004bac2c",
  "target": "004bac10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac30`](#insn-004bac30)

~~~json
{
  "source": "004bac30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac34`](#insn-004bac34)

~~~json
{
  "source": "004bac34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac38`](#insn-004bac38)

~~~json
{
  "source": "004bac38",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac3c`](#insn-004bac3c)

~~~json
{
  "source": "004bac3c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac4c`](#insn-004bac4c)

~~~json
{
  "source": "004bac4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac50`](#insn-004bac50)

~~~json
{
  "source": "004bac50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac54`](#insn-004bac54)

~~~json
{
  "source": "004bac54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac58`](#insn-004bac58)

~~~json
{
  "source": "004bac58",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac5c`](#insn-004bac5c)

~~~json
{
  "source": "004bac5c",
  "target": "00c59c50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bac84`](#insn-004bac84)

~~~json
{
  "source": "004bac84",
  "target": "004bac70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac8c`](#insn-004bac8c)

~~~json
{
  "source": "004bac8c",
  "target": "004babfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bac90`](#insn-004bac90)

~~~json
{
  "source": "004bac90",
  "target": "004babd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
