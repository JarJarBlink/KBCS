# 007faccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007fab8c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0025.md#compare-2989449ad45e9b884f6f57cada182a74)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007faccc",
  "name": "FUN_007faccc",
  "size": 584,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0210d742399a480317a9724cd55f62b6d03b1159abf392201d8b34aae25791ac",
  "source_text_sha256": "0210d742399a480317a9724cd55f62b6d03b1159abf392201d8b34aae25791ac",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007faccc",
        "007faf0f"
      ],
      [
        "007faf7c",
        "007faf7f"
      ]
    ],
    "bytes_sha256": "a7609b24c7b2c0b198b26a79d48d3d7f3e83fb9a0a9f9fc74e6c637340bbeb4e",
    "instruction_count": 146,
    "instruction_bytes": 584,
    "body_bytes": 584,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007fa95c](../007fa/007fa95c.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [007faf80](../007fa/007faf80.md)
- [007faf94](../007fa/007faf94.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59270](../00c59/00c59270.md)
- [00c59330](../00c59/00c59330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3817 bytes

~~~c

undefined8 * FUN_007faccc(long *param_1,undefined8 *param_2,undefined8 *param_3)

{
  long lVar1;
  size_t sVar2;
  undefined8 *puVar3;
  long *plVar4;
  long lVar5;
  undefined8 *puVar6;
  ulong uVar7;
  ulong uVar8;
  void *__dest;
  undefined8 *puVar9;
  long lVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  undefined8 uVar13;
  void *local_80;
  undefined8 *local_78;
  undefined8 *local_70;
  void *pvStack_68;
  long *local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  puVar3 = (undefined8 *)param_1[1];
  plVar4 = param_1 + 2;
  if (puVar3 < (undefined8 *)*plVar4) {
    puVar9 = param_2;
    if (param_2 == puVar3) {
      uVar11 = *(undefined8 *)((long)param_3 + 0xc);
      uVar13 = param_3[1];
      uVar12 = *param_3;
      *(undefined8 *)((long)param_2 + 0x14) = *(undefined8 *)((long)param_3 + 0x14);
      *(undefined8 *)((long)param_2 + 0xc) = uVar11;
      param_2[1] = uVar13;
      *param_2 = uVar12;
      param_1[1] = (long)param_2 + 0x1c;
    }
    else {
      puVar6 = puVar3;
      if ((undefined8 *)((long)puVar3 + -0x1c) < puVar3) {
        *(undefined8 *)((long)puVar3 + 0x14) = puVar3[-1];
        *(undefined8 *)((long)puVar3 + 0xc) = puVar3[-2];
        puVar3[1] = *(undefined8 *)((long)puVar3 + -0x14);
        *puVar3 = *(undefined8 *)((long)puVar3 + -0x1c);
        puVar6 = (undefined8 *)((long)puVar3 + 0x1c);
      }
      param_1[1] = (long)puVar6;
      if (puVar3 != (undefined8 *)((long)param_2 + 0x1c)) {
        sVar2 = (long)puVar3 - ((long)param_2 + 0x1c);
        memmove((void *)((long)puVar3 - sVar2),param_2,sVar2);
      }
      uVar11 = *(undefined8 *)((long)param_3 + 0xc);
      uVar13 = param_3[1];
      uVar12 = *param_3;
      *(undefined8 *)((long)param_2 + 0x14) = *(undefined8 *)((long)param_3 + 0x14);
      *(undefined8 *)((long)param_2 + 0xc) = uVar11;
      param_2[1] = uVar13;
      *param_2 = uVar12;
    }
  }
  else {
    lVar10 = *param_1;
    uVar7 = ((long)puVar3 - lVar10 >> 2) * 0x6db6db6db6db6db7 + 1;
    if (0x924924924924924 < uVar7) {
      if (*(long *)(lVar1 + 0x28) != local_58) goto LAB_007faf7c;
      FUN_007faf80(param_1);
LAB_007faefc:
      if (*(long *)(lVar1 + 0x28) == local_58) {
                    /* WARNING: Subroutine does not return */
        FUN_00441230();
      }
      goto LAB_007faf7c;
    }
    lVar5 = *plVar4 - lVar10 >> 2;
    uVar8 = lVar5 * -0x2492492492492492;
    if (uVar8 < uVar7 || uVar8 - uVar7 == 0) {
      uVar8 = uVar7;
    }
    if (0x492492492492491 < (ulong)(lVar5 * 0x6db6db6db6db6db7)) {
      uVar8 = 0x924924924924924;
    }
    local_60 = plVar4;
    if (uVar8 == 0) {
      local_80 = (void *)0x0;
    }
    else {
      if (0x924924924924924 < uVar8) goto LAB_007faefc;
      local_80 = (void *)_Znwm(uVar8 * 0x1c);
    }
    local_78 = (undefined8 *)((long)local_80 + ((long)param_2 - lVar10 >> 2) * 4);
    pvStack_68 = (void *)((long)local_80 + uVar8 * 0x1c);
    local_70 = local_78;
    FUN_007faf94(&local_80,param_3);
    puVar9 = local_78;
    memcpy(local_70,param_2,param_1[1] - (long)param_2);
    lVar10 = param_1[1];
    param_1[1] = (long)param_2;
    sVar2 = (long)param_2 - *param_1;
    __dest = (void *)((long)local_78 - sVar2);
    local_70 = (undefined8 *)((long)local_70 + (lVar10 - (long)param_2));
    memcpy(__dest,(void *)*param_1,sVar2);
    local_80 = (void *)*param_1;
    lVar10 = param_1[2];
    *param_1 = (long)__dest;
    param_1[2] = (long)pvStack_68;
    param_1[1] = (long)local_70;
    local_78 = local_80;
    local_70 = local_80;
    pvStack_68 = (void *)lVar10;
    if (local_80 != (void *)0x0) {
      _ZdlPv(local_80);
    }
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
    return puVar9;
  }
LAB_007faf7c:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007faccc"></a> `007faccc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-007facd0"></a> `007facd0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007facd4"></a> `007facd4` | `f9 23 00 f9` | str x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007facd8"></a> `007facd8` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007facdc"></a> `007facdc` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007face0"></a> `007face0` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-007face4"></a> `007face4` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007face8"></a> `007face8` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007facec"></a> `007facec` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-007facf0"></a> `007facf0` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-007facf4"></a> `007facf4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007facf8"></a> `007facf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007facfc"></a> `007facfc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-007fad00"></a> `007fad00` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fad04"></a> `007fad04` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007fad08"></a> `007fad08` | `2a 0d 41 f8` | ldr x10,[x9, #0x10]! | `FALL_THROUGH`
<a id="insn-007fad0c"></a> `007fad0c` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-007fad10"></a> `007fad10` | `a2 01 00 54` | b.cs 0x007fad44 | `CONDITIONAL_JUMP`
<a id="insn-007fad14"></a> `007fad14` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-007fad18"></a> `007fad18` | `c0 05 00 54` | b.eq 0x007fadd0 | `CONDITIONAL_JUMP`
<a id="insn-007fad1c"></a> `007fad1c` | `0a 71 00 d1` | sub x10,x8,#0x1c | `FALL_THROUGH`
<a id="insn-007fad20"></a> `007fad20` | `89 72 00 91` | add x9,x20,#0x1c | `FALL_THROUGH`
<a id="insn-007fad24"></a> `007fad24` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-007fad28"></a> `007fad28` | `e2 0a 00 54` | b.cs 0x007fae84 | `CONDITIONAL_JUMP`
<a id="insn-007fad2c"></a> `007fad2c` | `40 c1 c0 3c` | ldur q0,[x10, #0xc] | `FALL_THROUGH`
<a id="insn-007fad30"></a> `007fad30` | `41 01 c0 3d` | ldr q1,[x10] | `FALL_THROUGH`
<a id="insn-007fad34"></a> `007fad34` | `0a 71 00 91` | add x10,x8,#0x1c | `FALL_THROUGH`
<a id="insn-007fad38"></a> `007fad38` | `00 c1 80 3c` | stur q0,[x8, #0xc] | `FALL_THROUGH`
<a id="insn-007fad3c"></a> `007fad3c` | `01 01 80 3d` | str q1,[x8] | `FALL_THROUGH`
<a id="insn-007fad40"></a> `007fad40` | `52 00 00 14` | b 0x007fae88 | `UNCONDITIONAL_JUMP`
<a id="insn-007fad44"></a> `007fad44` | `77 02 40 f9` | ldr x23,[x19] | `FALL_THROUGH`
<a id="insn-007fad48"></a> `007fad48` | `f8 b6 8d d2` | mov x24,#0x6db7 | `FALL_THROUGH`
<a id="insn-007fad4c"></a> `007fad4c` | `2b 00 80 d2` | mov x11,#0x1 | `FALL_THROUGH`
<a id="insn-007fad50"></a> `007fad50` | `78 db b6 f2` | movk x24,#0xb6db, LSL #16 | `FALL_THROUGH`
<a id="insn-007fad54"></a> `007fad54` | `08 01 17 cb` | sub x8,x8,x23 | `FALL_THROUGH`
<a id="insn-007fad58"></a> `007fad58` | `b8 6d db f2` | movk x24,#0xdb6d, LSL #32 | `FALL_THROUGH`
<a id="insn-007fad5c"></a> `007fad5c` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-007fad60"></a> `007fad60` | `d8 b6 ed f2` | movk x24,#0x6db6, LSL #48 | `FALL_THROUGH`
<a id="insn-007fad64"></a> `007fad64` | `0b 2d 18 9b` | madd x11,x8,x24,x11 | `FALL_THROUGH`
<a id="insn-007fad68"></a> `007fad68` | `88 24 89 d2` | mov x8,#0x4924 | `FALL_THROUGH`
<a id="insn-007fad6c"></a> `007fad6c` | `48 92 a4 f2` | movk x8,#0x2492, LSL #16 | `FALL_THROUGH`
<a id="insn-007fad70"></a> `007fad70` | `28 49 d2 f2` | movk x8,#0x9249, LSL #32 | `FALL_THROUGH`
<a id="insn-007fad74"></a> `007fad74` | `88 24 e1 f2` | movk x8,#0x924, LSL #48 | `FALL_THROUGH`
<a id="insn-007fad78"></a> `007fad78` | `7f 01 08 eb` | cmp x11,x8 | `FALL_THROUGH`
<a id="insn-007fad7c"></a> `007fad7c` | `48 0b 00 54` | b.hi 0x007faee4 | `CONDITIONAL_JUMP`
<a id="insn-007fad80"></a> `007fad80` | `4a 01 17 cb` | sub x10,x10,x23 | `FALL_THROUGH`
<a id="insn-007fad84"></a> `007fad84` | `4d 92 84 d2` | mov x13,#0x2492 | `FALL_THROUGH`
<a id="insn-007fad88"></a> `007fad88` | `e9 13 00 f9` | str x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007fad8c"></a> `007fad8c` | `4a fd 42 93` | asr x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-007fad90"></a> `007fad90` | `2d 49 b2 f2` | movk x13,#0x9249, LSL #16 | `FALL_THROUGH`
<a id="insn-007fad94"></a> `007fad94` | `8d 24 c9 f2` | movk x13,#0x4924, LSL #32 | `FALL_THROUGH`
<a id="insn-007fad98"></a> `007fad98` | `4a 7d 18 9b` | mul x10,x10,x24 | `FALL_THROUGH`
<a id="insn-007fad9c"></a> `007fad9c` | `4d 92 e0 f2` | movk x13,#0x492, LSL #48 | `FALL_THROUGH`
<a id="insn-007fada0"></a> `007fada0` | `4c f9 7f d3` | lsl x12,x10,#0x1 | `FALL_THROUGH`
<a id="insn-007fada4"></a> `007fada4` | `9f 01 0b eb` | cmp x12,x11 | `FALL_THROUGH`
<a id="insn-007fada8"></a> `007fada8` | `8b 81 8b 9a` | csel x11,x12,x11,hi | `FALL_THROUGH`
<a id="insn-007fadac"></a> `007fadac` | `5f 01 0d eb` | cmp x10,x13 | `FALL_THROUGH`
<a id="insn-007fadb0"></a> `007fadb0` | `79 31 88 9a` | csel x25,x11,x8,cc | `FALL_THROUGH`
<a id="insn-007fadb4"></a> `007fadb4` | `d9 01 00 b4` | cbz x25,0x007fadec | `CONDITIONAL_JUMP`
<a id="insn-007fadb8"></a> `007fadb8` | `3f 03 08 eb` | cmp x25,x8 | `FALL_THROUGH`
<a id="insn-007fadbc"></a> `007fadbc` | `08 0a 00 54` | b.hi 0x007faefc | `CONDITIONAL_JUMP`
<a id="insn-007fadc0"></a> `007fadc0` | `28 eb 7b d3` | lsl x8,x25,#0x5 | `FALL_THROUGH`
<a id="insn-007fadc4"></a> `007fadc4` | `00 09 19 cb` | sub x0,x8,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-007fadc8"></a> `007fadc8` | `fe 78 11 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007fadcc"></a> `007fadcc` | `09 00 00 14` | b 0x007fadf0 | `UNCONDITIONAL_JUMP`
<a id="insn-007fadd0"></a> `007fadd0` | `a0 c2 c0 3c` | ldur q0,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-007fadd4"></a> `007fadd4` | `a1 02 c0 3d` | ldr q1,[x21] | `FALL_THROUGH`
<a id="insn-007fadd8"></a> `007fadd8` | `88 72 00 91` | add x8,x20,#0x1c | `FALL_THROUGH`
<a id="insn-007faddc"></a> `007faddc` | `80 c2 80 3c` | stur q0,[x20, #0xc] | `FALL_THROUGH`
<a id="insn-007fade0"></a> `007fade0` | `81 02 80 3d` | str q1,[x20] | `FALL_THROUGH`
<a id="insn-007fade4"></a> `007fade4` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fade8"></a> `007fade8` | `33 00 00 14` | b 0x007faeb4 | `UNCONDITIONAL_JUMP`
<a id="insn-007fadec"></a> `007fadec` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-007fadf0"></a> `007fadf0` | `88 02 17 cb` | sub x8,x20,x23 | `FALL_THROUGH`
<a id="insn-007fadf4"></a> `007fadf4` | `89 03 80 52` | mov w9,#0x1c | `FALL_THROUGH`
<a id="insn-007fadf8"></a> `007fadf8` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-007fadfc"></a> `007fadfc` | `08 7d 18 9b` | mul x8,x8,x24 | `FALL_THROUGH`
<a id="insn-007fae00"></a> `007fae00` | `08 01 09 9b` | madd x8,x8,x9,x0 | `FALL_THROUGH`
<a id="insn-007fae04"></a> `007fae04` | `29 03 09 9b` | madd x9,x25,x9,x0 | `FALL_THROUGH`
<a id="insn-007fae08"></a> `007fae08` | `e0 23 00 a9` | stp x0,x8,[sp] | `FALL_THROUGH`
<a id="insn-007fae0c"></a> `007fae0c` | `e8 27 01 a9` | stp x8,x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fae10"></a> `007fae10` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-007fae14"></a> `007fae14` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-007fae18"></a> `007fae18` | `5f 00 00 94` | bl 0x007faf94 | `UNCONDITIONAL_CALL`
<a id="insn-007fae1c"></a> `007fae1c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fae20"></a> `007fae20` | `f5 83 40 a9` | ldp x21,x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007fae24"></a> `007fae24` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-007fae28"></a> `007fae28` | `02 01 14 cb` | sub x2,x8,x20 | `FALL_THROUGH`
<a id="insn-007fae2c"></a> `007fae2c` | `41 79 11 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-007fae30"></a> `007fae30` | `61 22 40 a9` | ldp x1,x8,[x19] | `FALL_THROUGH`
<a id="insn-007fae34"></a> `007fae34` | `74 06 00 f9` | str x20,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fae38"></a> `007fae38` | `ea a7 40 a9` | ldp x10,x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007fae3c"></a> `007fae3c` | `82 02 01 cb` | sub x2,x20,x1 | `FALL_THROUGH`
<a id="insn-007fae40"></a> `007fae40` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-007fae44"></a> `007fae44` | `54 01 02 cb` | sub x20,x10,x2 | `FALL_THROUGH`
<a id="insn-007fae48"></a> `007fae48` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-007fae4c"></a> `007fae4c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fae50"></a> `007fae50` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fae54"></a> `007fae54` | `37 79 11 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-007fae58"></a> `007fae58` | `e0 07 c0 3d` | ldr q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fae5c"></a> `007fae5c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-007fae60"></a> `007fae60` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-007fae64"></a> `007fae64` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-007fae68"></a> `007fae68` | `60 82 80 3c` | stur q0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fae6c"></a> `007fae6c` | `e0 23 01 a9` | stp x0,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fae70"></a> `007fae70` | `e0 03 00 a9` | stp x0,x0,[sp] | `FALL_THROUGH`
<a id="insn-007fae74"></a> `007fae74` | `40 00 00 b4` | cbz x0,0x007fae7c | `CONDITIONAL_JUMP`
<a id="insn-007fae78"></a> `007fae78` | `da 78 11 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-007fae7c"></a> `007fae7c` | `f4 03 15 aa` | mov x20,x21 | `FALL_THROUGH`
<a id="insn-007fae80"></a> `007fae80` | `0d 00 00 14` | b 0x007faeb4 | `UNCONDITIONAL_JUMP`
<a id="insn-007fae84"></a> `007fae84` | `ea 03 08 aa` | mov x10,x8 | `FALL_THROUGH`
<a id="insn-007fae88"></a> `007fae88` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fae8c"></a> `007fae8c` | `6a 06 00 f9` | str x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fae90"></a> `007fae90` | `a0 00 00 54` | b.eq 0x007faea4 | `CONDITIONAL_JUMP`
<a id="insn-007fae94"></a> `007fae94` | `02 01 09 cb` | sub x2,x8,x9 | `FALL_THROUGH`
<a id="insn-007fae98"></a> `007fae98` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-007fae9c"></a> `007fae9c` | `00 01 02 cb` | sub x0,x8,x2 | `FALL_THROUGH`
<a id="insn-007faea0"></a> `007faea0` | `f4 78 11 94` | bl 0x00c59270 | `UNCONDITIONAL_CALL`
<a id="insn-007faea4"></a> `007faea4` | `a0 c2 c0 3c` | ldur q0,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-007faea8"></a> `007faea8` | `a1 02 c0 3d` | ldr q1,[x21] | `FALL_THROUGH`
<a id="insn-007faeac"></a> `007faeac` | `80 c2 80 3c` | stur q0,[x20, #0xc] | `FALL_THROUGH`
<a id="insn-007faeb0"></a> `007faeb0` | `81 02 80 3d` | str q1,[x20] | `FALL_THROUGH`
<a id="insn-007faeb4"></a> `007faeb4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007faeb8"></a> `007faeb8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007faebc"></a> `007faebc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007faec0"></a> `007faec0` | `e1 05 00 54` | b.ne 0x007faf7c | `CONDITIONAL_JUMP`
<a id="insn-007faec4"></a> `007faec4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007faec8"></a> `007faec8` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-007faecc"></a> `007faecc` | `f9 23 40 f9` | ldr x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007faed0"></a> `007faed0` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007faed4"></a> `007faed4` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007faed8"></a> `007faed8` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007faedc"></a> `007faedc` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-007faee0"></a> `007faee0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007faee4"></a> `007faee4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007faee8"></a> `007faee8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007faeec"></a> `007faeec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007faef0"></a> `007faef0` | `61 04 00 54` | b.ne 0x007faf7c | `CONDITIONAL_JUMP`
<a id="insn-007faef4"></a> `007faef4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007faef8"></a> `007faef8` | `22 00 00 94` | bl 0x007faf80 | `UNCONDITIONAL_CALL`
<a id="insn-007faefc"></a> `007faefc` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007faf00"></a> `007faf00` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007faf04"></a> `007faf04` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007faf08"></a> `007faf08` | `a1 03 00 54` | b.ne 0x007faf7c | `CONDITIONAL_JUMP`
<a id="insn-007faf0c"></a> `007faf0c` | `c9 18 f1 97` | bl 0x00441230 | `CALL_TERMINATOR`
<a id="insn-007faf7c"></a> `007faf7c` | `a5 78 11 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007faccc`](#insn-007faccc) 範囲 `[['007faccc', '007fad13']]`
  - `CONDITIONAL_JUMP` [`007fad10`](#insn-007fad10) → [`007fad44`](#insn-007fad44)
  - `FALL_THROUGH` [`007fad10`](#insn-007fad10) → [`007fad14`](#insn-007fad14)
- ブロック [`007fad14`](#insn-007fad14) 範囲 `[['007fad14', '007fad1b']]`
  - `CONDITIONAL_JUMP` [`007fad18`](#insn-007fad18) → [`007fadd0`](#insn-007fadd0)
  - `FALL_THROUGH` [`007fad18`](#insn-007fad18) → [`007fad1c`](#insn-007fad1c)
- ブロック [`007fad1c`](#insn-007fad1c) 範囲 `[['007fad1c', '007fad2b']]`
  - `CONDITIONAL_JUMP` [`007fad28`](#insn-007fad28) → [`007fae84`](#insn-007fae84)
  - `FALL_THROUGH` [`007fad28`](#insn-007fad28) → [`007fad2c`](#insn-007fad2c)
- ブロック [`007fad2c`](#insn-007fad2c) 範囲 `[['007fad2c', '007fad43']]`
  - `UNCONDITIONAL_JUMP` [`007fad40`](#insn-007fad40) → [`007fae88`](#insn-007fae88)
- ブロック [`007fad44`](#insn-007fad44) 範囲 `[['007fad44', '007fad7f']]`
  - `CONDITIONAL_JUMP` [`007fad7c`](#insn-007fad7c) → [`007faee4`](#insn-007faee4)
  - `FALL_THROUGH` [`007fad7c`](#insn-007fad7c) → [`007fad80`](#insn-007fad80)
- ブロック [`007fad80`](#insn-007fad80) 範囲 `[['007fad80', '007fadb7']]`
  - `CONDITIONAL_JUMP` [`007fadb4`](#insn-007fadb4) → [`007fadec`](#insn-007fadec)
  - `FALL_THROUGH` [`007fadb4`](#insn-007fadb4) → [`007fadb8`](#insn-007fadb8)
- ブロック [`007fadb8`](#insn-007fadb8) 範囲 `[['007fadb8', '007fadbf']]`
  - `CONDITIONAL_JUMP` [`007fadbc`](#insn-007fadbc) → [`007faefc`](#insn-007faefc)
  - `FALL_THROUGH` [`007fadbc`](#insn-007fadbc) → [`007fadc0`](#insn-007fadc0)
- ブロック [`007fadc0`](#insn-007fadc0) 範囲 `[['007fadc0', '007fadcf']]`
  - `UNCONDITIONAL_JUMP` [`007fadcc`](#insn-007fadcc) → [`007fadf0`](#insn-007fadf0)
- ブロック [`007fadd0`](#insn-007fadd0) 範囲 `[['007fadd0', '007fadeb']]`
  - `UNCONDITIONAL_JUMP` [`007fade8`](#insn-007fade8) → [`007faeb4`](#insn-007faeb4)
- ブロック [`007fadec`](#insn-007fadec) 範囲 `[['007fadec', '007fadef']]`
  - `FALL_THROUGH` [`007fadec`](#insn-007fadec) → [`007fadf0`](#insn-007fadf0)
- ブロック [`007fadf0`](#insn-007fadf0) 範囲 `[['007fadf0', '007fae77']]`
  - `CONDITIONAL_JUMP` [`007fae74`](#insn-007fae74) → [`007fae7c`](#insn-007fae7c)
  - `FALL_THROUGH` [`007fae74`](#insn-007fae74) → [`007fae78`](#insn-007fae78)
- ブロック [`007fae78`](#insn-007fae78) 範囲 `[['007fae78', '007fae7b']]`
  - `FALL_THROUGH` [`007fae78`](#insn-007fae78) → [`007fae7c`](#insn-007fae7c)
- ブロック [`007fae7c`](#insn-007fae7c) 範囲 `[['007fae7c', '007fae83']]`
  - `UNCONDITIONAL_JUMP` [`007fae80`](#insn-007fae80) → [`007faeb4`](#insn-007faeb4)
- ブロック [`007fae84`](#insn-007fae84) 範囲 `[['007fae84', '007fae87']]`
  - `FALL_THROUGH` [`007fae84`](#insn-007fae84) → [`007fae88`](#insn-007fae88)
- ブロック [`007fae88`](#insn-007fae88) 範囲 `[['007fae88', '007fae93']]`
  - `CONDITIONAL_JUMP` [`007fae90`](#insn-007fae90) → [`007faea4`](#insn-007faea4)
  - `FALL_THROUGH` [`007fae90`](#insn-007fae90) → [`007fae94`](#insn-007fae94)
- ブロック [`007fae94`](#insn-007fae94) 範囲 `[['007fae94', '007faea3']]`
  - `FALL_THROUGH` [`007faea0`](#insn-007faea0) → [`007faea4`](#insn-007faea4)
- ブロック [`007faea4`](#insn-007faea4) 範囲 `[['007faea4', '007faeb3']]`
  - `FALL_THROUGH` [`007faeb0`](#insn-007faeb0) → [`007faeb4`](#insn-007faeb4)
- ブロック [`007faeb4`](#insn-007faeb4) 範囲 `[['007faeb4', '007faec3']]`
  - `CONDITIONAL_JUMP` [`007faec0`](#insn-007faec0) → [`007faf7c`](#insn-007faf7c)
  - `FALL_THROUGH` [`007faec0`](#insn-007faec0) → [`007faec4`](#insn-007faec4)
- ブロック [`007faec4`](#insn-007faec4) 範囲 `[['007faec4', '007faee3']]`
- ブロック [`007faee4`](#insn-007faee4) 範囲 `[['007faee4', '007faef3']]`
  - `CONDITIONAL_JUMP` [`007faef0`](#insn-007faef0) → [`007faf7c`](#insn-007faf7c)
  - `FALL_THROUGH` [`007faef0`](#insn-007faef0) → [`007faef4`](#insn-007faef4)
- ブロック [`007faef4`](#insn-007faef4) 範囲 `[['007faef4', '007faefb']]`
  - `FALL_THROUGH` [`007faef8`](#insn-007faef8) → [`007faefc`](#insn-007faefc)
- ブロック [`007faefc`](#insn-007faefc) 範囲 `[['007faefc', '007faf0b']]`
  - `CONDITIONAL_JUMP` [`007faf08`](#insn-007faf08) → [`007faf7c`](#insn-007faf7c)
  - `FALL_THROUGH` [`007faf08`](#insn-007faf08) → [`007faf0c`](#insn-007faf0c)
- ブロック [`007faf0c`](#insn-007faf0c) 範囲 `[['007faf0c', '007faf0f']]`
- ブロック [`007faf7c`](#insn-007faf7c) 範囲 `[['007faf7c', '007faf7f']]`

## 命令位置別の参照

- [`007facd0`](#insn-007facd0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007facd4`](#insn-007facd4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007facd8`](#insn-007facd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007facdc`](#insn-007facdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007face0`](#insn-007face0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad00`](#insn-007fad00) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad10`](#insn-007fad10) → [`007fad44`](#insn-007fad44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad18`](#insn-007fad18) → [`007fadd0`](#insn-007fadd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad28`](#insn-007fad28) → [`007fae84`](#insn-007fae84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad40`](#insn-007fad40) → [`007fae88`](#insn-007fae88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad7c`](#insn-007fad7c) → [`007faee4`](#insn-007faee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fad88`](#insn-007fad88) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fadb4`](#insn-007fadb4) → [`007fadec`](#insn-007fadec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fadbc`](#insn-007fadbc) → [`007faefc`](#insn-007faefc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fadc8`](#insn-007fadc8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007fadcc`](#insn-007fadcc) → [`007fadf0`](#insn-007fadf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fade8`](#insn-007fade8) → [`007faeb4`](#insn-007faeb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae08`](#insn-007fae08) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae0c`](#insn-007fae0c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae18`](#insn-007fae18) → [`007faf94`](007faf94.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007faf94` · 推定シンボル `None` · 推定型 `None`
- [`007fae20`](#insn-007fae20) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae2c`](#insn-007fae2c) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`007fae38`](#insn-007fae38) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae50`](#insn-007fae50) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae54`](#insn-007fae54) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`007fae58`](#insn-007fae58) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae6c`](#insn-007fae6c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae70`](#insn-007fae70) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae74`](#insn-007fae74) → [`007fae7c`](#insn-007fae7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae78`](#insn-007fae78) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`007fae80`](#insn-007fae80) → [`007faeb4`](#insn-007faeb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fae90`](#insn-007fae90) → [`007faea4`](#insn-007faea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faea0`](#insn-007faea0) → [`00c59270`](../00c59/00c59270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59270` · 推定シンボル `None` · 推定型 `None`
- [`007faeb8`](#insn-007faeb8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faec0`](#insn-007faec0) → [`007faf7c`](#insn-007faf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faec8`](#insn-007faec8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faecc`](#insn-007faecc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faed0`](#insn-007faed0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faed4`](#insn-007faed4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faed8`](#insn-007faed8) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faee8`](#insn-007faee8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faef0`](#insn-007faef0) → [`007faf7c`](#insn-007faf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faef8`](#insn-007faef8) → [`007faf80`](007faf80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007faf80` · 推定シンボル `None` · 推定型 `None`
- [`007faf00`](#insn-007faf00) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faf08`](#insn-007faf08) → [`007faf7c`](#insn-007faf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007faf0c`](#insn-007faf0c) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`
- [`007faf7c`](#insn-007faf7c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007facd0`](#insn-007facd0)

~~~json
{
  "source": "007facd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007facd4`](#insn-007facd4)

~~~json
{
  "source": "007facd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007facd8`](#insn-007facd8)

~~~json
{
  "source": "007facd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007facdc`](#insn-007facdc)

~~~json
{
  "source": "007facdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007face0`](#insn-007face0)

~~~json
{
  "source": "007face0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad00`](#insn-007fad00)

~~~json
{
  "source": "007fad00",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad10`](#insn-007fad10)

~~~json
{
  "source": "007fad10",
  "target": "007fad44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad18`](#insn-007fad18)

~~~json
{
  "source": "007fad18",
  "target": "007fadd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad28`](#insn-007fad28)

~~~json
{
  "source": "007fad28",
  "target": "007fae84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad40`](#insn-007fad40)

~~~json
{
  "source": "007fad40",
  "target": "007fae88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad7c`](#insn-007fad7c)

~~~json
{
  "source": "007fad7c",
  "target": "007faee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fad88`](#insn-007fad88)

~~~json
{
  "source": "007fad88",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fadb4`](#insn-007fadb4)

~~~json
{
  "source": "007fadb4",
  "target": "007fadec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fadbc`](#insn-007fadbc)

~~~json
{
  "source": "007fadbc",
  "target": "007faefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fadc8`](#insn-007fadc8)

~~~json
{
  "source": "007fadc8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fadcc`](#insn-007fadcc)

~~~json
{
  "source": "007fadcc",
  "target": "007fadf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fade8`](#insn-007fade8)

~~~json
{
  "source": "007fade8",
  "target": "007faeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae08`](#insn-007fae08)

~~~json
{
  "source": "007fae08",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae0c`](#insn-007fae0c)

~~~json
{
  "source": "007fae0c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae18`](#insn-007fae18)

~~~json
{
  "source": "007fae18",
  "target": "007faf94",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fae20`](#insn-007fae20)

~~~json
{
  "source": "007fae20",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae2c`](#insn-007fae2c)

~~~json
{
  "source": "007fae2c",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fae38`](#insn-007fae38)

~~~json
{
  "source": "007fae38",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae50`](#insn-007fae50)

~~~json
{
  "source": "007fae50",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae54`](#insn-007fae54)

~~~json
{
  "source": "007fae54",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fae58`](#insn-007fae58)

~~~json
{
  "source": "007fae58",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae6c`](#insn-007fae6c)

~~~json
{
  "source": "007fae6c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae70`](#insn-007fae70)

~~~json
{
  "source": "007fae70",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae74`](#insn-007fae74)

~~~json
{
  "source": "007fae74",
  "target": "007fae7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae78`](#insn-007fae78)

~~~json
{
  "source": "007fae78",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fae80`](#insn-007fae80)

~~~json
{
  "source": "007fae80",
  "target": "007faeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fae90`](#insn-007fae90)

~~~json
{
  "source": "007fae90",
  "target": "007faea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faea0`](#insn-007faea0)

~~~json
{
  "source": "007faea0",
  "target": "00c59270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007faeb8`](#insn-007faeb8)

~~~json
{
  "source": "007faeb8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faec0`](#insn-007faec0)

~~~json
{
  "source": "007faec0",
  "target": "007faf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faec8`](#insn-007faec8)

~~~json
{
  "source": "007faec8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faecc`](#insn-007faecc)

~~~json
{
  "source": "007faecc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faed0`](#insn-007faed0)

~~~json
{
  "source": "007faed0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faed4`](#insn-007faed4)

~~~json
{
  "source": "007faed4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faed8`](#insn-007faed8)

~~~json
{
  "source": "007faed8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faee8`](#insn-007faee8)

~~~json
{
  "source": "007faee8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faef0`](#insn-007faef0)

~~~json
{
  "source": "007faef0",
  "target": "007faf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faef8`](#insn-007faef8)

~~~json
{
  "source": "007faef8",
  "target": "007faf80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007faf00`](#insn-007faf00)

~~~json
{
  "source": "007faf00",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faf08`](#insn-007faf08)

~~~json
{
  "source": "007faf08",
  "target": "007faf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007faf0c`](#insn-007faf0c)

~~~json
{
  "source": "007faf0c",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007faf7c`](#insn-007faf7c)

~~~json
{
  "source": "007faf7c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
