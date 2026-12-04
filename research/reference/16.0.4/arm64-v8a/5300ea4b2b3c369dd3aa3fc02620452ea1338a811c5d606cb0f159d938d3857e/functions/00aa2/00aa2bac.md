# 00aa2bac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aa2928`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa2/00aa2928.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-e6cf6e8dd25c4e823c4d2d1e26609549)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aa2bac",
  "name": "FUN_00aa2bac",
  "size": 456,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "920d6a45556c66ec9d3b33d2f8a318725d0797f8a1a93f6a649843d7bdd15bd1",
  "source_text_sha256": "920d6a45556c66ec9d3b33d2f8a318725d0797f8a1a93f6a649843d7bdd15bd1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aa2bac",
        "00aa2d73"
      ]
    ],
    "bytes_sha256": "fb0552eab3cffa551b822ea30628036c2e29b080e90bc33cb7632652f0ce9cf2",
    "instruction_count": 114,
    "instruction_bytes": 456,
    "body_bytes": 456,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a9d34c](../00a9d/00a9d34c.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [00aa2d74](../00aa2/00aa2d74.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3741 bytes

~~~c

undefined4 * FUN_00aa2bac(long *param_1,undefined4 *param_2)

{
  ulong uVar1;
  undefined4 *puVar2;
  undefined4 uVar3;
  long lVar4;
  undefined4 *puVar5;
  undefined4 *puVar6;
  undefined4 *puVar7;
  long lVar8;
  undefined8 uVar9;
  ulong uVar10;
  undefined8 uVar11;
  undefined4 *__ptr;
  undefined4 *puVar12;
  undefined8 uVar13;
  undefined8 uVar14;
  
  lVar4 = param_1[1] - *param_1 >> 3;
  uVar1 = lVar4 * 0x6db6db6db6db6db7 + 1;
  if (0x492492492492492 < uVar1) {
    FUN_00aa2d74(param_1);
LAB_00aa2d70:
                    /* WARNING: Subroutine does not return */
    FUN_00441230();
  }
  lVar8 = param_1[2] - *param_1 >> 3;
  uVar10 = lVar8 * -0x2492492492492492;
  if (uVar10 < uVar1 || uVar10 - uVar1 == 0) {
    uVar10 = uVar1;
  }
  if (0x249249249249248 < (ulong)(lVar8 * 0x6db6db6db6db6db7)) {
    uVar10 = 0x492492492492492;
  }
  if (uVar10 == 0) {
    lVar8 = 0;
  }
  else {
    if (0x492492492492492 < uVar10) goto LAB_00aa2d70;
                    /* try { // try from 00aa2c4c to 00ba2c4f has its CatchHandler @ 00aa3e38 */
    lVar8 = _Znwm(uVar10 * 0x38);
                    /* try { // try from 00aa2c50 to 00ba2d53 has its CatchHandler @ 00aa2968 */
  }
  uVar14 = *(undefined8 *)(param_2 + 4);
  uVar13 = *(undefined8 *)(param_2 + 2);
  *(undefined8 *)(param_2 + 2) = 0;
  *(undefined8 *)(param_2 + 4) = 0;
  puVar6 = (undefined4 *)(lVar8 + lVar4 * 8);
  uVar9 = *(undefined8 *)(param_2 + 6);
  uVar11 = *(undefined8 *)(param_2 + 0xc);
  uVar3 = *param_2;
  *(undefined8 *)(puVar6 + 4) = uVar14;
  *(undefined8 *)(puVar6 + 2) = uVar13;
  uVar14 = *(undefined8 *)(param_2 + 10);
  uVar13 = *(undefined8 *)(param_2 + 8);
  *(undefined8 *)(param_2 + 6) = 0;
  *(undefined8 *)(param_2 + 8) = 0;
  *(undefined8 *)(param_2 + 10) = 0;
  *(undefined8 *)(param_2 + 0xc) = 0;
  puVar12 = (undefined4 *)*param_1;
  __ptr = (undefined4 *)param_1[1];
  *puVar6 = uVar3;
  *(undefined8 *)(puVar6 + 6) = uVar9;
  *(undefined8 *)(puVar6 + 0xc) = uVar11;
  *(undefined8 *)(puVar6 + 10) = uVar14;
  *(undefined8 *)(puVar6 + 8) = uVar13;
  puVar2 = (undefined4 *)((long)puVar6 + ((long)puVar12 - (long)__ptr));
  puVar5 = puVar12;
  puVar7 = puVar2;
  if ((long)puVar12 - (long)__ptr != 0) {
    do {
      *puVar7 = *puVar5;
      uVar11 = *(undefined8 *)(puVar5 + 4);
      uVar9 = *(undefined8 *)(puVar5 + 2);
      *(undefined8 *)(puVar7 + 6) = *(undefined8 *)(puVar5 + 6);
      *(undefined8 *)(puVar7 + 4) = uVar11;
      *(undefined8 *)(puVar7 + 2) = uVar9;
      uVar11 = *(undefined8 *)(puVar5 + 10);
      uVar9 = *(undefined8 *)(puVar5 + 8);
      *(undefined8 *)(puVar5 + 4) = 0;
      *(undefined8 *)(puVar5 + 6) = 0;
      *(undefined8 *)(puVar5 + 2) = 0;
      *(undefined8 *)(puVar7 + 0xc) = *(undefined8 *)(puVar5 + 0xc);
      *(undefined8 *)(puVar7 + 10) = uVar11;
      *(undefined8 *)(puVar7 + 8) = uVar9;
      *(undefined8 *)(puVar5 + 10) = 0;
      *(undefined8 *)(puVar5 + 0xc) = 0;
      *(undefined8 *)(puVar5 + 8) = 0;
      puVar5 = puVar5 + 0xe;
      puVar7 = puVar7 + 0xe;
    } while (puVar5 != __ptr);
    do {
      if ((*(byte *)(puVar12 + 8) & 1) != 0) {
        _ZdlPv(*(void **)(puVar12 + 0xc));
      }
      if ((*(byte *)(puVar12 + 2) & 1) != 0) {
        _ZdlPv(*(void **)(puVar12 + 6));
      }
      puVar12 = puVar12 + 0xe;
    } while (puVar12 != __ptr);
    __ptr = (undefined4 *)*param_1;
  }
  *param_1 = (long)puVar2;
  param_1[1] = (long)(puVar6 + 0xe);
  param_1[2] = lVar8 + uVar10 * 0x38;
  if (__ptr != (undefined4 *)0x0) {
    _ZdlPv(__ptr);
  }
                    /* try { // try from 00aa2d54 to 00ba2d57 has its CatchHandler @ 00aa3e30 */
                    /* try { // try from 00aa2d58 to 00ba2e77 has its CatchHandler @ 00aa2968 */
  return puVar6 + 0xe;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aa2bac"></a> `00aa2bac` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00aa2bb0"></a> `00aa2bb0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aa2bb4"></a> `00aa2bb4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2bb8"></a> `00aa2bb8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2bbc"></a> `00aa2bbc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aa2bc0"></a> `00aa2bc0` | `0a 20 40 a9` | ldp x10,x8,[x0] | `FALL_THROUGH`
<a id="insn-00aa2bc4"></a> `00aa2bc4` | `eb b6 8d d2` | mov x11,#0x6db7 | `FALL_THROUGH`
<a id="insn-00aa2bc8"></a> `00aa2bc8` | `6b db b6 f2` | movk x11,#0xb6db, LSL #16 | `FALL_THROUGH`
<a id="insn-00aa2bcc"></a> `00aa2bcc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aa2bd0"></a> `00aa2bd0` | `ab 6d db f2` | movk x11,#0xdb6d, LSL #32 | `FALL_THROUGH`
<a id="insn-00aa2bd4"></a> `00aa2bd4` | `08 01 0a cb` | sub x8,x8,x10 | `FALL_THROUGH`
<a id="insn-00aa2bd8"></a> `00aa2bd8` | `cb b6 ed f2` | movk x11,#0x6db6, LSL #48 | `FALL_THROUGH`
<a id="insn-00aa2bdc"></a> `00aa2bdc` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00aa2be0"></a> `00aa2be0` | `16 7d 0b 9b` | mul x22,x8,x11 | `FALL_THROUGH`
<a id="insn-00aa2be4"></a> `00aa2be4` | `48 92 84 d2` | mov x8,#0x2492 | `FALL_THROUGH`
<a id="insn-00aa2be8"></a> `00aa2be8` | `28 49 b2 f2` | movk x8,#0x9249, LSL #16 | `FALL_THROUGH`
<a id="insn-00aa2bec"></a> `00aa2bec` | `88 24 c9 f2` | movk x8,#0x4924, LSL #32 | `FALL_THROUGH`
<a id="insn-00aa2bf0"></a> `00aa2bf0` | `48 92 e0 f2` | movk x8,#0x492, LSL #48 | `FALL_THROUGH`
<a id="insn-00aa2bf4"></a> `00aa2bf4` | `c9 06 00 91` | add x9,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00aa2bf8"></a> `00aa2bf8` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00aa2bfc"></a> `00aa2bfc` | `68 0b 00 54` | b.hi 0x00aa2d68 | `CONDITIONAL_JUMP`
<a id="insn-00aa2c00"></a> `00aa2c00` | `6c 0a 40 f9` | ldr x12,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aa2c04"></a> `00aa2c04` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00aa2c08"></a> `00aa2c08` | `8a 01 0a cb` | sub x10,x12,x10 | `FALL_THROUGH`
<a id="insn-00aa2c0c"></a> `00aa2c0c` | `2c 49 92 d2` | mov x12,#0x9249 | `FALL_THROUGH`
<a id="insn-00aa2c10"></a> `00aa2c10` | `4a fd 43 93` | asr x10,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00aa2c14"></a> `00aa2c14` | `8c 24 a9 f2` | movk x12,#0x4924, LSL #16 | `FALL_THROUGH`
<a id="insn-00aa2c18"></a> `00aa2c18` | `4c 92 c4 f2` | movk x12,#0x2492, LSL #32 | `FALL_THROUGH`
<a id="insn-00aa2c1c"></a> `00aa2c1c` | `4a 7d 0b 9b` | mul x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00aa2c20"></a> `00aa2c20` | `2c 49 e0 f2` | movk x12,#0x249, LSL #48 | `FALL_THROUGH`
<a id="insn-00aa2c24"></a> `00aa2c24` | `4b f9 7f d3` | lsl x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00aa2c28"></a> `00aa2c28` | `7f 01 09 eb` | cmp x11,x9 | `FALL_THROUGH`
<a id="insn-00aa2c2c"></a> `00aa2c2c` | `69 81 89 9a` | csel x9,x11,x9,hi | `FALL_THROUGH`
<a id="insn-00aa2c30"></a> `00aa2c30` | `5f 01 0c eb` | cmp x10,x12 | `FALL_THROUGH`
<a id="insn-00aa2c34"></a> `00aa2c34` | `35 31 88 9a` | csel x21,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00aa2c38"></a> `00aa2c38` | `f5 00 00 b4` | cbz x21,0x00aa2c54 | `CONDITIONAL_JUMP`
<a id="insn-00aa2c3c"></a> `00aa2c3c` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00aa2c40"></a> `00aa2c40` | `88 09 00 54` | b.hi 0x00aa2d70 | `CONDITIONAL_JUMP`
<a id="insn-00aa2c44"></a> `00aa2c44` | `a8 e6 7a d3` | lsl x8,x21,#0x6 | `FALL_THROUGH`
<a id="insn-00aa2c48"></a> `00aa2c48` | `00 0d 15 cb` | sub x0,x8,x21, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00aa2c4c"></a> `00aa2c4c` | `5d d9 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aa2c50"></a> `00aa2c50` | `02 00 00 14` | b 0x00aa2c58 | `UNCONDITIONAL_JUMP`
<a id="insn-00aa2c54"></a> `00aa2c54` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00aa2c58"></a> `00aa2c58` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00aa2c5c"></a> `00aa2c5c` | `80 82 c0 3c` | ldur q0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2c60"></a> `00aa2c60` | `9f fe 00 a9` | stp xzr,xzr,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2c64"></a> `00aa2c64` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00aa2c68"></a> `00aa2c68` | `c9 02 08 9b` | madd x9,x22,x8,x0 | `FALL_THROUGH`
<a id="insn-00aa2c6c"></a> `00aa2c6c` | `8a 0e 40 f9` | ldr x10,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2c70"></a> `00aa2c70` | `8c 1a 40 f9` | ldr x12,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2c74"></a> `00aa2c74` | `8b 02 40 b9` | ldr w11,[x20] | `FALL_THROUGH`
<a id="insn-00aa2c78"></a> `00aa2c78` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00aa2c7c"></a> `00aa2c7c` | `b6 02 08 9b` | madd x22,x21,x8,x0 | `FALL_THROUGH`
<a id="insn-00aa2c80"></a> `00aa2c80` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2c84"></a> `00aa2c84` | `80 0a c0 3d` | ldr q0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2c88"></a> `00aa2c88` | `9f fe 01 a9` | stp xzr,xzr,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2c8c"></a> `00aa2c8c` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aa2c90"></a> `00aa2c90` | `34 e1 00 91` | add x20,x9,#0x38 | `FALL_THROUGH`
<a id="insn-00aa2c94"></a> `00aa2c94` | `78 56 40 a9` | ldp x24,x21,[x19] | `FALL_THROUGH`
<a id="insn-00aa2c98"></a> `00aa2c98` | `2b 01 00 b9` | str w11,[x9] | `FALL_THROUGH`
<a id="insn-00aa2c9c"></a> `00aa2c9c` | `2a 0d 00 f9` | str x10,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2ca0"></a> `00aa2ca0` | `2c 19 00 f9` | str x12,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2ca4"></a> `00aa2ca4` | `08 03 15 eb` | subs x8,x24,x21 | `FALL_THROUGH`
<a id="insn-00aa2ca8"></a> `00aa2ca8` | `20 09 80 3d` | str q0,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2cac"></a> `00aa2cac` | `37 01 08 8b` | add x23,x9,x8 | `FALL_THROUGH`
<a id="insn-00aa2cb0"></a> `00aa2cb0` | `60 04 00 54` | b.eq 0x00aa2d3c | `CONDITIONAL_JUMP`
<a id="insn-00aa2cb4"></a> `00aa2cb4` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00aa2cb8"></a> `00aa2cb8` | `e9 03 17 aa` | mov x9,x23 | `FALL_THROUGH`
<a id="insn-00aa2cbc"></a> `00aa2cbc` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00aa2cc0"></a> `00aa2cc0` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-00aa2cc4"></a> `00aa2cc4` | `0a 0d 40 f9` | ldr x10,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2cc8"></a> `00aa2cc8` | `00 81 c0 3c` | ldur q0,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2ccc"></a> `00aa2ccc` | `2a 0d 00 f9` | str x10,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2cd0"></a> `00aa2cd0` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2cd4"></a> `00aa2cd4` | `0a 19 40 f9` | ldr x10,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2cd8"></a> `00aa2cd8` | `00 09 c0 3d` | ldr q0,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2cdc"></a> `00aa2cdc` | `1f 7d 01 a9` | stp xzr,xzr,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00aa2ce0"></a> `00aa2ce0` | `1f 05 00 f9` | str xzr,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2ce4"></a> `00aa2ce4` | `2a 19 00 f9` | str x10,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2ce8"></a> `00aa2ce8` | `20 09 80 3d` | str q0,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2cec"></a> `00aa2cec` | `29 e1 00 91` | add x9,x9,#0x38 | `FALL_THROUGH`
<a id="insn-00aa2cf0"></a> `00aa2cf0` | `1f fd 02 a9` | stp xzr,xzr,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00aa2cf4"></a> `00aa2cf4` | `1f 11 00 f9` | str xzr,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2cf8"></a> `00aa2cf8` | `08 e1 00 91` | add x8,x8,#0x38 | `FALL_THROUGH`
<a id="insn-00aa2cfc"></a> `00aa2cfc` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00aa2d00"></a> `00aa2d00` | `e1 fd ff 54` | b.ne 0x00aa2cbc | `CONDITIONAL_JUMP`
<a id="insn-00aa2d04"></a> `00aa2d04` | `04 00 00 14` | b 0x00aa2d14 | `UNCONDITIONAL_JUMP`
<a id="insn-00aa2d08"></a> `00aa2d08` | `18 e3 00 91` | add x24,x24,#0x38 | `FALL_THROUGH`
<a id="insn-00aa2d0c"></a> `00aa2d0c` | `1f 03 15 eb` | cmp x24,x21 | `FALL_THROUGH`
<a id="insn-00aa2d10"></a> `00aa2d10` | `40 01 00 54` | b.eq 0x00aa2d38 | `CONDITIONAL_JUMP`
<a id="insn-00aa2d14"></a> `00aa2d14` | `08 83 40 39` | ldrb w8,[x24, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2d18"></a> `00aa2d18` | `68 00 00 36` | tbz w8,#0x0,0x00aa2d24 | `CONDITIONAL_JUMP`
<a id="insn-00aa2d1c"></a> `00aa2d1c` | `00 1b 40 f9` | ldr x0,[x24, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2d20"></a> `00aa2d20` | `30 d9 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aa2d24"></a> `00aa2d24` | `08 23 40 39` | ldrb w8,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00aa2d28"></a> `00aa2d28` | `08 ff 07 36` | tbz w8,#0x0,0x00aa2d08 | `CONDITIONAL_JUMP`
<a id="insn-00aa2d2c"></a> `00aa2d2c` | `00 0f 40 f9` | ldr x0,[x24, #0x18] | `FALL_THROUGH`
<a id="insn-00aa2d30"></a> `00aa2d30` | `2c d9 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aa2d34"></a> `00aa2d34` | `f5 ff ff 17` | b 0x00aa2d08 | `UNCONDITIONAL_JUMP`
<a id="insn-00aa2d38"></a> `00aa2d38` | `75 02 40 f9` | ldr x21,[x19] | `FALL_THROUGH`
<a id="insn-00aa2d3c"></a> `00aa2d3c` | `77 52 00 a9` | stp x23,x20,[x19] | `FALL_THROUGH`
<a id="insn-00aa2d40"></a> `00aa2d40` | `76 0a 00 f9` | str x22,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aa2d44"></a> `00aa2d44` | `75 00 00 b4` | cbz x21,0x00aa2d50 | `CONDITIONAL_JUMP`
<a id="insn-00aa2d48"></a> `00aa2d48` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00aa2d4c"></a> `00aa2d4c` | `25 d9 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aa2d50"></a> `00aa2d50` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aa2d54"></a> `00aa2d54` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aa2d58"></a> `00aa2d58` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aa2d5c"></a> `00aa2d5c` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aa2d60"></a> `00aa2d60` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00aa2d64"></a> `00aa2d64` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aa2d68"></a> `00aa2d68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aa2d6c"></a> `00aa2d6c` | `02 00 00 94` | bl 0x00aa2d74 | `UNCONDITIONAL_CALL`
<a id="insn-00aa2d70"></a> `00aa2d70` | `30 79 e6 97` | bl 0x00441230 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aa2bac`](#insn-00aa2bac) 範囲 `[['00aa2bac', '00aa2bff']]`
  - `CONDITIONAL_JUMP` [`00aa2bfc`](#insn-00aa2bfc) → [`00aa2d68`](#insn-00aa2d68)
  - `FALL_THROUGH` [`00aa2bfc`](#insn-00aa2bfc) → [`00aa2c00`](#insn-00aa2c00)
- ブロック [`00aa2c00`](#insn-00aa2c00) 範囲 `[['00aa2c00', '00aa2c3b']]`
  - `CONDITIONAL_JUMP` [`00aa2c38`](#insn-00aa2c38) → [`00aa2c54`](#insn-00aa2c54)
  - `FALL_THROUGH` [`00aa2c38`](#insn-00aa2c38) → [`00aa2c3c`](#insn-00aa2c3c)
- ブロック [`00aa2c3c`](#insn-00aa2c3c) 範囲 `[['00aa2c3c', '00aa2c43']]`
  - `CONDITIONAL_JUMP` [`00aa2c40`](#insn-00aa2c40) → [`00aa2d70`](#insn-00aa2d70)
  - `FALL_THROUGH` [`00aa2c40`](#insn-00aa2c40) → [`00aa2c44`](#insn-00aa2c44)
- ブロック [`00aa2c44`](#insn-00aa2c44) 範囲 `[['00aa2c44', '00aa2c4b']]`
  - `FALL_THROUGH` [`00aa2c48`](#insn-00aa2c48) → [`00aa2c4c`](#insn-00aa2c4c)
- ブロック [`00aa2c4c`](#insn-00aa2c4c) 範囲 `[['00aa2c4c', '00aa2c4f']]`
  - `FALL_THROUGH` [`00aa2c4c`](#insn-00aa2c4c) → [`00aa2c50`](#insn-00aa2c50)
- ブロック [`00aa2c50`](#insn-00aa2c50) 範囲 `[['00aa2c50', '00aa2c53']]`
  - `UNCONDITIONAL_JUMP` [`00aa2c50`](#insn-00aa2c50) → [`00aa2c58`](#insn-00aa2c58)
- ブロック [`00aa2c54`](#insn-00aa2c54) 範囲 `[['00aa2c54', '00aa2c57']]`
  - `FALL_THROUGH` [`00aa2c54`](#insn-00aa2c54) → [`00aa2c58`](#insn-00aa2c58)
- ブロック [`00aa2c58`](#insn-00aa2c58) 範囲 `[['00aa2c58', '00aa2cb3']]`
  - `CONDITIONAL_JUMP` [`00aa2cb0`](#insn-00aa2cb0) → [`00aa2d3c`](#insn-00aa2d3c)
  - `FALL_THROUGH` [`00aa2cb0`](#insn-00aa2cb0) → [`00aa2cb4`](#insn-00aa2cb4)
- ブロック [`00aa2cb4`](#insn-00aa2cb4) 範囲 `[['00aa2cb4', '00aa2cbb']]`
  - `FALL_THROUGH` [`00aa2cb8`](#insn-00aa2cb8) → [`00aa2cbc`](#insn-00aa2cbc)
- ブロック [`00aa2cbc`](#insn-00aa2cbc) 範囲 `[['00aa2cbc', '00aa2d03']]`
  - `CONDITIONAL_JUMP` [`00aa2d00`](#insn-00aa2d00) → [`00aa2cbc`](#insn-00aa2cbc)
  - `FALL_THROUGH` [`00aa2d00`](#insn-00aa2d00) → [`00aa2d04`](#insn-00aa2d04)
- ブロック [`00aa2d04`](#insn-00aa2d04) 範囲 `[['00aa2d04', '00aa2d07']]`
  - `UNCONDITIONAL_JUMP` [`00aa2d04`](#insn-00aa2d04) → [`00aa2d14`](#insn-00aa2d14)
- ブロック [`00aa2d08`](#insn-00aa2d08) 範囲 `[['00aa2d08', '00aa2d13']]`
  - `CONDITIONAL_JUMP` [`00aa2d10`](#insn-00aa2d10) → [`00aa2d38`](#insn-00aa2d38)
  - `FALL_THROUGH` [`00aa2d10`](#insn-00aa2d10) → [`00aa2d14`](#insn-00aa2d14)
- ブロック [`00aa2d14`](#insn-00aa2d14) 範囲 `[['00aa2d14', '00aa2d1b']]`
  - `CONDITIONAL_JUMP` [`00aa2d18`](#insn-00aa2d18) → [`00aa2d24`](#insn-00aa2d24)
  - `FALL_THROUGH` [`00aa2d18`](#insn-00aa2d18) → [`00aa2d1c`](#insn-00aa2d1c)
- ブロック [`00aa2d1c`](#insn-00aa2d1c) 範囲 `[['00aa2d1c', '00aa2d23']]`
  - `FALL_THROUGH` [`00aa2d20`](#insn-00aa2d20) → [`00aa2d24`](#insn-00aa2d24)
- ブロック [`00aa2d24`](#insn-00aa2d24) 範囲 `[['00aa2d24', '00aa2d2b']]`
  - `CONDITIONAL_JUMP` [`00aa2d28`](#insn-00aa2d28) → [`00aa2d08`](#insn-00aa2d08)
  - `FALL_THROUGH` [`00aa2d28`](#insn-00aa2d28) → [`00aa2d2c`](#insn-00aa2d2c)
- ブロック [`00aa2d2c`](#insn-00aa2d2c) 範囲 `[['00aa2d2c', '00aa2d37']]`
  - `UNCONDITIONAL_JUMP` [`00aa2d34`](#insn-00aa2d34) → [`00aa2d08`](#insn-00aa2d08)
- ブロック [`00aa2d38`](#insn-00aa2d38) 範囲 `[['00aa2d38', '00aa2d3b']]`
  - `FALL_THROUGH` [`00aa2d38`](#insn-00aa2d38) → [`00aa2d3c`](#insn-00aa2d3c)
- ブロック [`00aa2d3c`](#insn-00aa2d3c) 範囲 `[['00aa2d3c', '00aa2d47']]`
  - `CONDITIONAL_JUMP` [`00aa2d44`](#insn-00aa2d44) → [`00aa2d50`](#insn-00aa2d50)
  - `FALL_THROUGH` [`00aa2d44`](#insn-00aa2d44) → [`00aa2d48`](#insn-00aa2d48)
- ブロック [`00aa2d48`](#insn-00aa2d48) 範囲 `[['00aa2d48', '00aa2d4f']]`
  - `FALL_THROUGH` [`00aa2d4c`](#insn-00aa2d4c) → [`00aa2d50`](#insn-00aa2d50)
- ブロック [`00aa2d50`](#insn-00aa2d50) 範囲 `[['00aa2d50', '00aa2d53']]`
  - `FALL_THROUGH` [`00aa2d50`](#insn-00aa2d50) → [`00aa2d54`](#insn-00aa2d54)
- ブロック [`00aa2d54`](#insn-00aa2d54) 範囲 `[['00aa2d54', '00aa2d57']]`
  - `FALL_THROUGH` [`00aa2d54`](#insn-00aa2d54) → [`00aa2d58`](#insn-00aa2d58)
- ブロック [`00aa2d58`](#insn-00aa2d58) 範囲 `[['00aa2d58', '00aa2d67']]`
- ブロック [`00aa2d68`](#insn-00aa2d68) 範囲 `[['00aa2d68', '00aa2d6f']]`
  - `FALL_THROUGH` [`00aa2d6c`](#insn-00aa2d6c) → [`00aa2d70`](#insn-00aa2d70)
- ブロック [`00aa2d70`](#insn-00aa2d70) 範囲 `[['00aa2d70', '00aa2d73']]`

## 命令位置別の参照

- [`00aa2bac`](#insn-00aa2bac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2bb0`](#insn-00aa2bb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2bb4`](#insn-00aa2bb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2bb8`](#insn-00aa2bb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2bfc`](#insn-00aa2bfc) → [`00aa2d68`](#insn-00aa2d68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2c38`](#insn-00aa2c38) → [`00aa2c54`](#insn-00aa2c54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2c40`](#insn-00aa2c40) → [`00aa2d70`](#insn-00aa2d70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2c4c`](#insn-00aa2c4c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aa2c50`](#insn-00aa2c50) → [`00aa2c58`](#insn-00aa2c58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2cb0`](#insn-00aa2cb0) → [`00aa2d3c`](#insn-00aa2d3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d00`](#insn-00aa2d00) → [`00aa2cbc`](#insn-00aa2cbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d04`](#insn-00aa2d04) → [`00aa2d14`](#insn-00aa2d14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d10`](#insn-00aa2d10) → [`00aa2d38`](#insn-00aa2d38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d18`](#insn-00aa2d18) → [`00aa2d24`](#insn-00aa2d24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d20`](#insn-00aa2d20) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d28`](#insn-00aa2d28) → [`00aa2d08`](#insn-00aa2d08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d30`](#insn-00aa2d30) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d34`](#insn-00aa2d34) → [`00aa2d08`](#insn-00aa2d08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d44`](#insn-00aa2d44) → [`00aa2d50`](#insn-00aa2d50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d4c`](#insn-00aa2d4c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d54`](#insn-00aa2d54) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d58`](#insn-00aa2d58) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d5c`](#insn-00aa2d5c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d60`](#insn-00aa2d60) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d6c`](#insn-00aa2d6c) → [`00aa2d74`](00aa2d74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aa2d74` · 推定シンボル `None` · 推定型 `None`
- [`00aa2d70`](#insn-00aa2d70) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aa2bac`](#insn-00aa2bac)

~~~json
{
  "source": "00aa2bac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2bb0`](#insn-00aa2bb0)

~~~json
{
  "source": "00aa2bb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2bb4`](#insn-00aa2bb4)

~~~json
{
  "source": "00aa2bb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2bb8`](#insn-00aa2bb8)

~~~json
{
  "source": "00aa2bb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2bfc`](#insn-00aa2bfc)

~~~json
{
  "source": "00aa2bfc",
  "target": "00aa2d68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2c38`](#insn-00aa2c38)

~~~json
{
  "source": "00aa2c38",
  "target": "00aa2c54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2c40`](#insn-00aa2c40)

~~~json
{
  "source": "00aa2c40",
  "target": "00aa2d70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2c4c`](#insn-00aa2c4c)

~~~json
{
  "source": "00aa2c4c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa2c50`](#insn-00aa2c50)

~~~json
{
  "source": "00aa2c50",
  "target": "00aa2c58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2cb0`](#insn-00aa2cb0)

~~~json
{
  "source": "00aa2cb0",
  "target": "00aa2d3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d00`](#insn-00aa2d00)

~~~json
{
  "source": "00aa2d00",
  "target": "00aa2cbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d04`](#insn-00aa2d04)

~~~json
{
  "source": "00aa2d04",
  "target": "00aa2d14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d10`](#insn-00aa2d10)

~~~json
{
  "source": "00aa2d10",
  "target": "00aa2d38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d18`](#insn-00aa2d18)

~~~json
{
  "source": "00aa2d18",
  "target": "00aa2d24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d20`](#insn-00aa2d20)

~~~json
{
  "source": "00aa2d20",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa2d28`](#insn-00aa2d28)

~~~json
{
  "source": "00aa2d28",
  "target": "00aa2d08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d30`](#insn-00aa2d30)

~~~json
{
  "source": "00aa2d30",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa2d34`](#insn-00aa2d34)

~~~json
{
  "source": "00aa2d34",
  "target": "00aa2d08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d44`](#insn-00aa2d44)

~~~json
{
  "source": "00aa2d44",
  "target": "00aa2d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d4c`](#insn-00aa2d4c)

~~~json
{
  "source": "00aa2d4c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa2d54`](#insn-00aa2d54)

~~~json
{
  "source": "00aa2d54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d58`](#insn-00aa2d58)

~~~json
{
  "source": "00aa2d58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d5c`](#insn-00aa2d5c)

~~~json
{
  "source": "00aa2d5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d60`](#insn-00aa2d60)

~~~json
{
  "source": "00aa2d60",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aa2d6c`](#insn-00aa2d6c)

~~~json
{
  "source": "00aa2d6c",
  "target": "00aa2d74",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aa2d70`](#insn-00aa2d70)

~~~json
{
  "source": "00aa2d70",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
