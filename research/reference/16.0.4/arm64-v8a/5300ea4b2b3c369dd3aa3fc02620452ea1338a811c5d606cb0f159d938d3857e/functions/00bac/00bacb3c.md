# 00bacb3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bac8b8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bac8b8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-a6b3398359bf8273a77c8633d37f561b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bacb3c",
  "name": "FUN_00bacb3c",
  "size": 360,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c4055e8997c2f727f18a957d4a7d1b126731aa1f96d5e986eaf366c3561cbf6f",
  "source_text_sha256": "c4055e8997c2f727f18a957d4a7d1b126731aa1f96d5e986eaf366c3561cbf6f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bacb3c",
        "00bacca3"
      ]
    ],
    "bytes_sha256": "86a0d639234d4f032a07eddeb6726c86aa437b9697dbeebd6e2d2150d6432c1d",
    "instruction_count": 90,
    "instruction_bytes": 360,
    "body_bytes": 360,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b7d310](../00b7d/00b7d310.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5d7b0](../00c5d/00c5d7b0.md)
- [00c5d960](../00c5d/00c5d960.md)
- [00c5e330](../00c5e/00c5e330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4075 bytes

~~~c

void FUN_00bacb3c(char *param_1,long *param_2)

{
  undefined8 *puVar1;
  long lVar2;
  long lVar3;
  long lVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  undefined8 local_78;
  undefined8 uStack_70;
  undefined8 local_68;
  undefined2 uStack_60;
  uint6 uStack_5e;
  ulong local_58;
  undefined8 uStack_50;
  void *local_48;
  undefined2 local_40;
  long local_38;
  
                    /* try { // try from 00bacb40 to 00cacb4b has its CatchHandler @ 00bacc58 */
  lVar2 = tpidr_el0;
  local_38 = *(long *)(lVar2 + 0x28);
                    /* try { // try from 00bacb68 to 00cacb73 has its CatchHandler @ 00bacc54 */
  lVar4 = param_2[2];
  lVar3 = *param_2;
  uStack_70 = 0;
  local_68 = 0;
                    /* try { // try from 00bacb74 to 00cacb93 has its CatchHandler @ 00bad0c0 */
  local_78 = 0;
  uStack_60 = 0;
  uStack_50 = 0;
  local_48 = (void *)0x0;
  local_58 = 0x3002;
  local_40 = 0xffff;
  puVar1 = *(undefined8 **)(lVar3 + 8);
                    /* try { // try from 00bacb94 to 00cacc03 has its CatchHandler @ 00bad310 */
  if (puVar1 < *(undefined8 **)(lVar3 + 0x10)) {
    puVar1[1] = 0;
    *puVar1 = 0;
    puVar1[3] = (ulong)uStack_5e << 0x10;
    puVar1[2] = 0;
    puVar1[6] = 0;
    puVar1[5] = 0;
    puVar1[4] = 0x3002;
    uStack_50 = 0;
    local_48 = (void *)0x0;
    local_58 = 0;
    *(undefined2 *)(puVar1 + 7) = 0xffff;
    *(undefined8 **)(lVar3 + 8) = puVar1 + 8;
  }
  else {
    _ZNSt6__ndk16vectorIN11flatbuffers5ValueENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJS2_EEEvDpOT_
              (lVar3,&local_78);
    if ((local_58 & 1) != 0) {
      _ZdlPv(local_48);
    }
  }
  puVar1 = (undefined8 *)param_2[1];
  lVar3 = *(long *)(*param_2 + 8);
  uVar5 = *(undefined8 *)((long)puVar1 + 10);
  uVar7 = puVar1[1];
  uVar6 = *puVar1;
  *(undefined8 *)(lVar3 + -0x2e) = *(undefined8 *)((long)puVar1 + 0x12);
  *(undefined8 *)(lVar3 + -0x36) = uVar5;
  *(undefined8 *)(lVar3 + -0x38) = uVar7;
  *(undefined8 *)(lVar3 + -0x40) = uVar6;
  if ((*(int *)param_2[1] == 0xf) && (*(char *)(*(long *)((int *)param_2[1] + 2) + 0xd0) != '\0')) {
                    /* try { // try from 00bacc38 to 00cacc43 has its CatchHandler @ 00bad4e0 */
                    /* catch() { ... } // from try @ 00bac874 with catch @ 00bacc44
                       try { // try from 00bacc44 to 00cad54f has its CatchHandler @ 00baa714 */
                    /* catch() { ... } // from try @ 00bac864 with catch @ 00bacc48 */
    _ZN11flatbuffers6Parser10ParseTableERKNS_9StructDefEPNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPj
              (param_1,lVar4,*(undefined8 *)(lVar3 + -0x38),lVar3 + -0x20,0);
                    /* catch() { ... } // from try @ 00bac4dc with catch @ 00bacc4c */
  }
  else {
                    /* catch() { ... } // from try @ 00bac4cc with catch @ 00bacc50 */
                    /* catch() { ... } // from try @ 00bacb68 with catch @ 00bacc54 */
                    /* catch() { ... } // from try @ 00bacb40 with catch @ 00bacc58 */
    _ZN11flatbuffers6Parser16ParseSingleValueEPKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_5ValueEb
              (param_1,lVar4,0,lVar3 + -0x40,0);
  }
                    /* catch() { ... } // from try @ 00bacb14 with catch @ 00bacc68 */
                    /* catch() { ... } // from try @ 00bac7c4 with catch @ 00bacc6c */
                    /* catch() { ... } // from try @ 00bac7a8 with catch @ 00bacc70 */
  param_1[1] = '\x01';
  if (*param_1 == '\0') {
    param_1[0] = '\0';
    param_1[1] = '\0';
  }
                    /* catch() { ... } // from try @ 00bac77c with catch @ 00bacc80 */
                    /* catch() { ... } // from try @ 00bacaf0 with catch @ 00bacc84 */
  if (*(long *)(lVar2 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
                    /* catch() { ... } // from try @ 00bacac4 with catch @ 00bacc94 */
                    /* catch() { ... } // from try @ 00bacaa0 with catch @ 00bacc98 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bacb3c"></a> `00bacb3c` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bacb40"></a> `00bacb40` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bacb44"></a> `00bacb44` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bacb48"></a> `00bacb48` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bacb4c"></a> `00bacb4c` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bacb50"></a> `00bacb50` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bacb54"></a> `00bacb54` | `c9 16 40 f9` | ldr x9,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bacb58"></a> `00bacb58` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bacb5c"></a> `00bacb5c` | `4a 00 86 52` | mov w10,#0x3002 | `FALL_THROUGH`
<a id="insn-00bacb60"></a> `00bacb60` | `eb ff 9f 52` | mov w11,#0xffff | `FALL_THROUGH`
<a id="insn-00bacb64"></a> `00bacb64` | `a9 83 1d f8` | stur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bacb68"></a> `00bacb68` | `14 08 40 f9` | ldr x20,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bacb6c"></a> `00bacb6c` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bacb70"></a> `00bacb70` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bacb74"></a> `00bacb74` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bacb78"></a> `00bacb78` | `ff 43 00 79` | strh wzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bacb7c"></a> `00bacb7c` | `ff ff 02 a9` | stp xzr,xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bacb80"></a> `00bacb80` | `ff 1f 00 f9` | str xzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bacb84"></a> `00bacb84` | `ea 53 00 79` | strh w10,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bacb88"></a> `00bacb88` | `ff ab 00 39` | strb wzr,[sp, #0x2a] | `FALL_THROUGH`
<a id="insn-00bacb8c"></a> `00bacb8c` | `eb 83 00 79` | strh w11,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bacb90"></a> `00bacb90` | `09 a8 40 a9` | ldp x9,x10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bacb94"></a> `00bacb94` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bacb98"></a> `00bacb98` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bacb9c"></a> `00bacb9c` | `62 02 00 54` | b.cs 0x00bacbe8 | `CONDITIONAL_JUMP`
<a id="insn-00bacba0"></a> `00bacba0` | `e0 83 c0 3c` | ldur q0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bacba4"></a> `00bacba4` | `e1 83 c1 3c` | ldur q1,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bacba8"></a> `00bacba8` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bacbac"></a> `00bacbac` | `08 81 00 91` | add x8,x8,#0x20 | `FALL_THROUGH`
<a id="insn-00bacbb0"></a> `00bacbb0` | `20 05 00 ad` | stp q0,q1,[x9] | `FALL_THROUGH`
<a id="insn-00bacbb4"></a> `00bacbb4` | `0a 09 40 f9` | ldr x10,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bacbb8"></a> `00bacbb8` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00bacbbc"></a> `00bacbbc` | `2a 19 00 f9` | str x10,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-00bacbc0"></a> `00bacbc0` | `20 09 80 3d` | str q0,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00bacbc4"></a> `00bacbc4` | `1f fd 00 a9` | stp xzr,xzr,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bacbc8"></a> `00bacbc8` | `1f 01 00 f9` | str xzr,[x8] | `FALL_THROUGH`
<a id="insn-00bacbcc"></a> `00bacbcc` | `e8 83 40 79` | ldrh w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bacbd0"></a> `00bacbd0` | `2a 01 01 91` | add x10,x9,#0x40 | `FALL_THROUGH`
<a id="insn-00bacbd4"></a> `00bacbd4` | `28 71 00 79` | strh w8,[x9, #0x38] | `FALL_THROUGH`
<a id="insn-00bacbd8"></a> `00bacbd8` | `0a 04 00 f9` | str x10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bacbdc"></a> `00bacbdc` | `e8 a3 40 39` | ldrb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bacbe0"></a> `00bacbe0` | `c8 00 00 37` | tbnz w8,#0x0,0x00bacbf8 | `CONDITIONAL_JUMP`
<a id="insn-00bacbe4"></a> `00bacbe4` | `07 00 00 14` | b 0x00bacc00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bacbe8"></a> `00bacbe8` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bacbec"></a> `00bacbec` | `d1 c5 02 94` | bl 0x00c5e330 | `UNCONDITIONAL_CALL`
<a id="insn-00bacbf0"></a> `00bacbf0` | `e8 a3 40 39` | ldrb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bacbf4"></a> `00bacbf4` | `68 00 00 36` | tbz w8,#0x0,0x00bacc00 | `CONDITIONAL_JUMP`
<a id="insn-00bacbf8"></a> `00bacbf8` | `e0 1f 40 f9` | ldr x0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bacbfc"></a> `00bacbfc` | `79 b1 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bacc00"></a> `00bacc00` | `a8 26 40 a9` | ldp x8,x9,[x21] | `FALL_THROUGH`
<a id="insn-00bacc04"></a> `00bacc04` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bacc08"></a> `00bacc08` | `20 a1 c0 3c` | ldur q0,[x9, #0xa] | `FALL_THROUGH`
<a id="insn-00bacc0c"></a> `00bacc0c` | `21 01 c0 3d` | ldr q1,[x9] | `FALL_THROUGH`
<a id="insn-00bacc10"></a> `00bacc10` | `00 a1 9c 3c` | stur q0,[x8, #-0x36] | `FALL_THROUGH`
<a id="insn-00bacc14"></a> `00bacc14` | `01 01 9c 3c` | stur q1,[x8, #-0x40] | `FALL_THROUGH`
<a id="insn-00bacc18"></a> `00bacc18` | `a9 06 40 f9` | ldr x9,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bacc1c"></a> `00bacc1c` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00bacc20"></a> `00bacc20` | `5f 3d 00 71` | cmp w10,#0xf | `FALL_THROUGH`
<a id="insn-00bacc24"></a> `00bacc24` | `61 01 00 54` | b.ne 0x00bacc50 | `CONDITIONAL_JUMP`
<a id="insn-00bacc28"></a> `00bacc28` | `29 05 40 f9` | ldr x9,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00bacc2c"></a> `00bacc2c` | `29 41 43 39` | ldrb w9,[x9, #0xd0] | `FALL_THROUGH`
<a id="insn-00bacc30"></a> `00bacc30` | `09 01 00 34` | cbz w9,0x00bacc50 | `CONDITIONAL_JUMP`
<a id="insn-00bacc34"></a> `00bacc34` | `01 81 5c f8` | ldur x1,[x8, #-0x38] | `FALL_THROUGH`
<a id="insn-00bacc38"></a> `00bacc38` | `02 81 00 d1` | sub x2,x8,#0x20 | `FALL_THROUGH`
<a id="insn-00bacc3c"></a> `00bacc3c` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bacc40"></a> `00bacc40` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bacc44"></a> `00bacc44` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bacc48"></a> `00bacc48` | `da c2 02 94` | bl 0x00c5d7b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bacc4c"></a> `00bacc4c` | `07 00 00 14` | b 0x00bacc68 | `UNCONDITIONAL_JUMP`
<a id="insn-00bacc50"></a> `00bacc50` | `02 01 01 d1` | sub x2,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bacc54"></a> `00bacc54` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bacc58"></a> `00bacc58` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bacc5c"></a> `00bacc5c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bacc60"></a> `00bacc60` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00bacc64"></a> `00bacc64` | `3f c3 02 94` | bl 0x00c5d960 | `UNCONDITIONAL_CALL`
<a id="insn-00bacc68"></a> `00bacc68` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bacc6c"></a> `00bacc6c` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bacc70"></a> `00bacc70` | `69 06 00 39` | strb w9,[x19, #0x1] | `FALL_THROUGH`
<a id="insn-00bacc74"></a> `00bacc74` | `48 00 00 35` | cbnz w8,0x00bacc7c | `CONDITIONAL_JUMP`
<a id="insn-00bacc78"></a> `00bacc78` | `7f 02 00 79` | strh wzr,[x19] | `FALL_THROUGH`
<a id="insn-00bacc7c"></a> `00bacc7c` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bacc80"></a> `00bacc80` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bacc84"></a> `00bacc84` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bacc88"></a> `00bacc88` | `c1 00 00 54` | b.ne 0x00bacca0 | `CONDITIONAL_JUMP`
<a id="insn-00bacc8c"></a> `00bacc8c` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bacc90"></a> `00bacc90` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bacc94"></a> `00bacc94` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bacc98"></a> `00bacc98` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bacc9c"></a> `00bacc9c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bacca0"></a> `00bacca0` | `5c b1 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bacb3c`](#insn-00bacb3c) 範囲 `[['00bacb3c', '00bacb3f']]`
  - `FALL_THROUGH` [`00bacb3c`](#insn-00bacb3c) → [`00bacb40`](#insn-00bacb40)
- ブロック [`00bacb40`](#insn-00bacb40) 範囲 `[['00bacb40', '00bacb67']]`
  - `FALL_THROUGH` [`00bacb64`](#insn-00bacb64) → [`00bacb68`](#insn-00bacb68)
- ブロック [`00bacb68`](#insn-00bacb68) 範囲 `[['00bacb68', '00bacb73']]`
  - `FALL_THROUGH` [`00bacb70`](#insn-00bacb70) → [`00bacb74`](#insn-00bacb74)
- ブロック [`00bacb74`](#insn-00bacb74) 範囲 `[['00bacb74', '00bacb93']]`
  - `FALL_THROUGH` [`00bacb90`](#insn-00bacb90) → [`00bacb94`](#insn-00bacb94)
- ブロック [`00bacb94`](#insn-00bacb94) 範囲 `[['00bacb94', '00bacb9f']]`
  - `CONDITIONAL_JUMP` [`00bacb9c`](#insn-00bacb9c) → [`00bacbe8`](#insn-00bacbe8)
  - `FALL_THROUGH` [`00bacb9c`](#insn-00bacb9c) → [`00bacba0`](#insn-00bacba0)
- ブロック [`00bacba0`](#insn-00bacba0) 範囲 `[['00bacba0', '00bacbe3']]`
  - `CONDITIONAL_JUMP` [`00bacbe0`](#insn-00bacbe0) → [`00bacbf8`](#insn-00bacbf8)
  - `FALL_THROUGH` [`00bacbe0`](#insn-00bacbe0) → [`00bacbe4`](#insn-00bacbe4)
- ブロック [`00bacbe4`](#insn-00bacbe4) 範囲 `[['00bacbe4', '00bacbe7']]`
  - `UNCONDITIONAL_JUMP` [`00bacbe4`](#insn-00bacbe4) → [`00bacc00`](#insn-00bacc00)
- ブロック [`00bacbe8`](#insn-00bacbe8) 範囲 `[['00bacbe8', '00bacbf7']]`
  - `CONDITIONAL_JUMP` [`00bacbf4`](#insn-00bacbf4) → [`00bacc00`](#insn-00bacc00)
  - `FALL_THROUGH` [`00bacbf4`](#insn-00bacbf4) → [`00bacbf8`](#insn-00bacbf8)
- ブロック [`00bacbf8`](#insn-00bacbf8) 範囲 `[['00bacbf8', '00bacbff']]`
  - `FALL_THROUGH` [`00bacbfc`](#insn-00bacbfc) → [`00bacc00`](#insn-00bacc00)
- ブロック [`00bacc00`](#insn-00bacc00) 範囲 `[['00bacc00', '00bacc27']]`
  - `CONDITIONAL_JUMP` [`00bacc24`](#insn-00bacc24) → [`00bacc50`](#insn-00bacc50)
  - `FALL_THROUGH` [`00bacc24`](#insn-00bacc24) → [`00bacc28`](#insn-00bacc28)
- ブロック [`00bacc28`](#insn-00bacc28) 範囲 `[['00bacc28', '00bacc33']]`
  - `CONDITIONAL_JUMP` [`00bacc30`](#insn-00bacc30) → [`00bacc50`](#insn-00bacc50)
  - `FALL_THROUGH` [`00bacc30`](#insn-00bacc30) → [`00bacc34`](#insn-00bacc34)
- ブロック [`00bacc34`](#insn-00bacc34) 範囲 `[['00bacc34', '00bacc37']]`
  - `FALL_THROUGH` [`00bacc34`](#insn-00bacc34) → [`00bacc38`](#insn-00bacc38)
- ブロック [`00bacc38`](#insn-00bacc38) 範囲 `[['00bacc38', '00bacc43']]`
  - `FALL_THROUGH` [`00bacc40`](#insn-00bacc40) → [`00bacc44`](#insn-00bacc44)
- ブロック [`00bacc44`](#insn-00bacc44) 範囲 `[['00bacc44', '00bacc47']]`
  - `FALL_THROUGH` [`00bacc44`](#insn-00bacc44) → [`00bacc48`](#insn-00bacc48)
- ブロック [`00bacc48`](#insn-00bacc48) 範囲 `[['00bacc48', '00bacc4b']]`
  - `FALL_THROUGH` [`00bacc48`](#insn-00bacc48) → [`00bacc4c`](#insn-00bacc4c)
- ブロック [`00bacc4c`](#insn-00bacc4c) 範囲 `[['00bacc4c', '00bacc4f']]`
  - `UNCONDITIONAL_JUMP` [`00bacc4c`](#insn-00bacc4c) → [`00bacc68`](#insn-00bacc68)
- ブロック [`00bacc50`](#insn-00bacc50) 範囲 `[['00bacc50', '00bacc53']]`
  - `FALL_THROUGH` [`00bacc50`](#insn-00bacc50) → [`00bacc54`](#insn-00bacc54)
- ブロック [`00bacc54`](#insn-00bacc54) 範囲 `[['00bacc54', '00bacc57']]`
  - `FALL_THROUGH` [`00bacc54`](#insn-00bacc54) → [`00bacc58`](#insn-00bacc58)
- ブロック [`00bacc58`](#insn-00bacc58) 範囲 `[['00bacc58', '00bacc67']]`
  - `FALL_THROUGH` [`00bacc64`](#insn-00bacc64) → [`00bacc68`](#insn-00bacc68)
- ブロック [`00bacc68`](#insn-00bacc68) 範囲 `[['00bacc68', '00bacc6b']]`
  - `FALL_THROUGH` [`00bacc68`](#insn-00bacc68) → [`00bacc6c`](#insn-00bacc6c)
- ブロック [`00bacc6c`](#insn-00bacc6c) 範囲 `[['00bacc6c', '00bacc6f']]`
  - `FALL_THROUGH` [`00bacc6c`](#insn-00bacc6c) → [`00bacc70`](#insn-00bacc70)
- ブロック [`00bacc70`](#insn-00bacc70) 範囲 `[['00bacc70', '00bacc77']]`
  - `CONDITIONAL_JUMP` [`00bacc74`](#insn-00bacc74) → [`00bacc7c`](#insn-00bacc7c)
  - `FALL_THROUGH` [`00bacc74`](#insn-00bacc74) → [`00bacc78`](#insn-00bacc78)
- ブロック [`00bacc78`](#insn-00bacc78) 範囲 `[['00bacc78', '00bacc7b']]`
  - `FALL_THROUGH` [`00bacc78`](#insn-00bacc78) → [`00bacc7c`](#insn-00bacc7c)
- ブロック [`00bacc7c`](#insn-00bacc7c) 範囲 `[['00bacc7c', '00bacc7f']]`
  - `FALL_THROUGH` [`00bacc7c`](#insn-00bacc7c) → [`00bacc80`](#insn-00bacc80)
- ブロック [`00bacc80`](#insn-00bacc80) 範囲 `[['00bacc80', '00bacc83']]`
  - `FALL_THROUGH` [`00bacc80`](#insn-00bacc80) → [`00bacc84`](#insn-00bacc84)
- ブロック [`00bacc84`](#insn-00bacc84) 範囲 `[['00bacc84', '00bacc8b']]`
  - `CONDITIONAL_JUMP` [`00bacc88`](#insn-00bacc88) → [`00bacca0`](#insn-00bacca0)
  - `FALL_THROUGH` [`00bacc88`](#insn-00bacc88) → [`00bacc8c`](#insn-00bacc8c)
- ブロック [`00bacc8c`](#insn-00bacc8c) 範囲 `[['00bacc8c', '00bacc93']]`
  - `FALL_THROUGH` [`00bacc90`](#insn-00bacc90) → [`00bacc94`](#insn-00bacc94)
- ブロック [`00bacc94`](#insn-00bacc94) 範囲 `[['00bacc94', '00bacc97']]`
  - `FALL_THROUGH` [`00bacc94`](#insn-00bacc94) → [`00bacc98`](#insn-00bacc98)
- ブロック [`00bacc98`](#insn-00bacc98) 範囲 `[['00bacc98', '00bacc9f']]`
- ブロック [`00bacca0`](#insn-00bacca0) 範囲 `[['00bacca0', '00bacca3']]`

## 命令位置別の参照

- [`00bacb40`](#insn-00bacb40) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb44`](#insn-00bacb44) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb48`](#insn-00bacb48) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb64`](#insn-00bacb64) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb70`](#insn-00bacb70) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb74`](#insn-00bacb74) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb78`](#insn-00bacb78) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb7c`](#insn-00bacb7c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb80`](#insn-00bacb80) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb84`](#insn-00bacb84) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb88`](#insn-00bacb88) → `Stack[-0x56]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb8c`](#insn-00bacb8c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacb9c`](#insn-00bacb9c) → [`00bacbe8`](#insn-00bacbe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacba0`](#insn-00bacba0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacba4`](#insn-00bacba4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbb4`](#insn-00bacbb4) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbb8`](#insn-00bacbb8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbc4`](#insn-00bacbc4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbc8`](#insn-00bacbc8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbcc`](#insn-00bacbcc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbdc`](#insn-00bacbdc) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbe0`](#insn-00bacbe0) → [`00bacbf8`](#insn-00bacbf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbe4`](#insn-00bacbe4) → [`00bacc00`](#insn-00bacc00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbec`](#insn-00bacbec) → [`00c5e330`](../00c5e/00c5e330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e330` · 推定シンボル `None` · 推定型 `None`
- [`00bacbf0`](#insn-00bacbf0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbf4`](#insn-00bacbf4) → [`00bacc00`](#insn-00bacc00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbf8`](#insn-00bacbf8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacbfc`](#insn-00bacbfc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bacc24`](#insn-00bacc24) → [`00bacc50`](#insn-00bacc50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc30`](#insn-00bacc30) → [`00bacc50`](#insn-00bacc50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc48`](#insn-00bacc48) → [`00c5d7b0`](../00c5d/00c5d7b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d7b0` · 推定シンボル `None` · 推定型 `None`
- [`00bacc4c`](#insn-00bacc4c) → [`00bacc68`](#insn-00bacc68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc64`](#insn-00bacc64) → [`00c5d960`](../00c5d/00c5d960.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d960` · 推定シンボル `None` · 推定型 `None`
- [`00bacc74`](#insn-00bacc74) → [`00bacc7c`](#insn-00bacc7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc80`](#insn-00bacc80) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc88`](#insn-00bacc88) → [`00bacca0`](#insn-00bacca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc8c`](#insn-00bacc8c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc90`](#insn-00bacc90) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacc94`](#insn-00bacc94) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacca0`](#insn-00bacca0) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bacb40`](#insn-00bacb40)

~~~json
{
  "source": "00bacb40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb44`](#insn-00bacb44)

~~~json
{
  "source": "00bacb44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb48`](#insn-00bacb48)

~~~json
{
  "source": "00bacb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb64`](#insn-00bacb64)

~~~json
{
  "source": "00bacb64",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb70`](#insn-00bacb70)

~~~json
{
  "source": "00bacb70",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb74`](#insn-00bacb74)

~~~json
{
  "source": "00bacb74",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb78`](#insn-00bacb78)

~~~json
{
  "source": "00bacb78",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb7c`](#insn-00bacb7c)

~~~json
{
  "source": "00bacb7c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb80`](#insn-00bacb80)

~~~json
{
  "source": "00bacb80",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb84`](#insn-00bacb84)

~~~json
{
  "source": "00bacb84",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb88`](#insn-00bacb88)

~~~json
{
  "source": "00bacb88",
  "target": "Stack[-0x56]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb8c`](#insn-00bacb8c)

~~~json
{
  "source": "00bacb8c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacb9c`](#insn-00bacb9c)

~~~json
{
  "source": "00bacb9c",
  "target": "00bacbe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacba0`](#insn-00bacba0)

~~~json
{
  "source": "00bacba0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacba4`](#insn-00bacba4)

~~~json
{
  "source": "00bacba4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbb4`](#insn-00bacbb4)

~~~json
{
  "source": "00bacbb4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbb8`](#insn-00bacbb8)

~~~json
{
  "source": "00bacbb8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbc4`](#insn-00bacbc4)

~~~json
{
  "source": "00bacbc4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbc8`](#insn-00bacbc8)

~~~json
{
  "source": "00bacbc8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbcc`](#insn-00bacbcc)

~~~json
{
  "source": "00bacbcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbdc`](#insn-00bacbdc)

~~~json
{
  "source": "00bacbdc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbe0`](#insn-00bacbe0)

~~~json
{
  "source": "00bacbe0",
  "target": "00bacbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbe4`](#insn-00bacbe4)

~~~json
{
  "source": "00bacbe4",
  "target": "00bacc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbec`](#insn-00bacbec)

~~~json
{
  "source": "00bacbec",
  "target": "00c5e330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacbf0`](#insn-00bacbf0)

~~~json
{
  "source": "00bacbf0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbf4`](#insn-00bacbf4)

~~~json
{
  "source": "00bacbf4",
  "target": "00bacc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbf8`](#insn-00bacbf8)

~~~json
{
  "source": "00bacbf8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacbfc`](#insn-00bacbfc)

~~~json
{
  "source": "00bacbfc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacc24`](#insn-00bacc24)

~~~json
{
  "source": "00bacc24",
  "target": "00bacc50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc30`](#insn-00bacc30)

~~~json
{
  "source": "00bacc30",
  "target": "00bacc50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc48`](#insn-00bacc48)

~~~json
{
  "source": "00bacc48",
  "target": "00c5d7b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacc4c`](#insn-00bacc4c)

~~~json
{
  "source": "00bacc4c",
  "target": "00bacc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc64`](#insn-00bacc64)

~~~json
{
  "source": "00bacc64",
  "target": "00c5d960",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bacc74`](#insn-00bacc74)

~~~json
{
  "source": "00bacc74",
  "target": "00bacc7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc80`](#insn-00bacc80)

~~~json
{
  "source": "00bacc80",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc88`](#insn-00bacc88)

~~~json
{
  "source": "00bacc88",
  "target": "00bacca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc8c`](#insn-00bacc8c)

~~~json
{
  "source": "00bacc8c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc90`](#insn-00bacc90)

~~~json
{
  "source": "00bacc90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacc94`](#insn-00bacc94)

~~~json
{
  "source": "00bacc94",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacca0`](#insn-00bacca0)

~~~json
{
  "source": "00bacca0",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
