# 00abbfc0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abbd3c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abb/00abbd3c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-5e591a29e813f505099ec66fda788f00)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abbfc0",
  "name": "FUN_00abbfc0",
  "size": 676,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7fef1a8e8b5bcdff95d2e59ca1b5642374afb44947472ff8a5e06505382e8b92",
  "source_text_sha256": "7fef1a8e8b5bcdff95d2e59ca1b5642374afb44947472ff8a5e06505382e8b92",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abbfc0",
        "00abc263"
      ]
    ],
    "bytes_sha256": "dfa410d835cbeec8d8a29166381ca6d69ff7b99c9233632f6d891a19eb3bdb65",
    "instruction_count": 169,
    "instruction_bytes": 676,
    "body_bytes": 676,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fea6c](../005fe/005fea6c.md)
- [00603004](../00603/00603004.md)
- [00ab448c](../00ab4/00ab448c.md)
- [00ab7a28](../00ab7/00ab7a28.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [00852654](../00852/00852654.md)
- [00aba4a0](../00aba/00aba4a0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6463 bytes

~~~c

bool FUN_00abbfc0(int param_1,undefined4 param_2)

{
  long lVar1;
  long lVar2;
  undefined8 *puVar3;
  undefined8 *puVar4;
  undefined8 *puVar5;
  long lVar6;
  bool bVar7;
  undefined8 *puVar8;
  undefined8 *puVar9;
  long lVar10;
  int iVar11;
  int local_98 [2];
  void *local_90;
  void *local_88;
  long local_68;
  
                    /* catch() { ... } // from try @ 00abbdb8 with catch @ 00abbfc4 */
                    /* catch() { ... } // from try @ 00abbd94 with catch @ 00abbfe0 */
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 00abbe10 with catch @ 00abbfe8 */
                    /* catch() { ... } // from try @ 00abbebc with catch @ 00abbff0 */
  if (param_1 == 3) {
    bVar7 = false;
                    /* catch() { ... } // from try @ 00abbe34 with catch @ 00abbff8 */
  }
  else {
    lVar10 = 0;
    do {
      lVar2 = FUN_00852654();
      FUN_00aba4a0(local_98,&uleb128_0029a6e0 + lVar2,param_1,param_2);
      lVar2 = (long)local_98[0];
      bVar7 = lVar2 <= lVar10;
      if (local_90 != (void *)0x0) {
        local_88 = local_90;
                    /* catch() { ... } // from try @ 00abc1b8 with catch @ 00abc068
                       catch() { ... } // from try @ 00abc3d8 with catch @ 00abc068
                       catch() { ... } // from try @ 00abc558 with catch @ 00abc068
                       catch() { ... } // from try @ 00abc6cc with catch @ 00abc068
                       catch() { ... } // from try @ 00abc820 with catch @ 00abc068
                       catch() { ... } // from try @ 00abc91c with catch @ 00abc068
                       catch() { ... } // from try @ 00abcbcc with catch @ 00abc068
                       catch() { ... } // from try @ 00abccbc with catch @ 00abc068
                       catch() { ... } // from try @ 00abcdac with catch @ 00abc068
                       catch() { ... } // from try @ 00abcfe0 with catch @ 00abc068
                       catch() { ... } // from try @ 00abd174 with catch @ 00abc068
                       catch() { ... } // from try @ 00abd23c with catch @ 00abc068
                       catch() { ... } // from try @ 00abd2f4 with catch @ 00abc068 */
        _ZdlPv(local_90);
      }
      if (lVar2 <= lVar10) {
        bVar7 = true;
        break;
      }
      lVar2 = FUN_00852654();
      FUN_00aba4a0(local_98,&uleb128_0029a6e0 + lVar2,param_1,param_2);
      iVar11 = *(int *)((long)local_90 + lVar10 * 4);
      local_88 = local_90;
      _ZdlPv(local_90);
      if (iVar11 < 0x2e) {
        lVar2 = FUN_00852654();
        FUN_00aba4a0(local_98,&uleb128_0029a6e0 + lVar2,param_1,param_2);
        iVar11 = 0x2d - *(int *)((long)local_90 + lVar10 * 4);
      }
      else {
        lVar2 = FUN_00852654();
        FUN_00aba4a0(local_98,&uleb128_0029a6e0 + lVar2,param_1,param_2);
        iVar11 = *(int *)((long)local_90 + lVar10 * 4);
      }
      local_88 = local_90;
      _ZdlPv(local_90);
      lVar2 = FUN_00852654();
      puVar8 = (undefined8 *)((long)&fde_table_entry_003380d8.initial_loc + lVar2);
                    /* try { // try from 00abc104 to 00bbc10b has its CatchHandler @ 00abe05c */
      puVar5 = (undefined8 *)*puVar8;
      puVar9 = puVar8;
      if ((undefined8 *)*puVar8 != (undefined8 *)0x0) {
        do {
                    /* try { // try from 00abc128 to 00bbc133 has its CatchHandler @ 00abe040 */
          while (puVar3 = puVar5, puVar9 = puVar3, param_1 < *(int *)(puVar3 + 4)) {
            puVar5 = (undefined8 *)*puVar3;
            puVar8 = puVar3;
            if ((undefined8 *)*puVar3 == (undefined8 *)0x0) goto LAB_00abc144;
          }
                    /* try { // try from 00abc134 to 00bbc147 has its CatchHandler @ 00abe01c */
          if (param_1 <= *(int *)(puVar3 + 4)) goto LAB_00abc1a0;
          puVar5 = (undefined8 *)puVar3[1];
        } while ((undefined8 *)puVar3[1] != (undefined8 *)0x0);
        puVar8 = puVar3 + 1;
      }
LAB_00abc144:
      puVar3 = (undefined8 *)_Znwm(0x40);
      *(int *)(puVar3 + 4) = param_1;
      puVar3[7] = 0;
      puVar3[6] = 0;
      puVar3[5] = puVar3 + 6;
      *puVar3 = 0;
      puVar3[1] = 0;
      puVar3[2] = puVar9;
      *puVar8 = puVar3;
      lVar6 = **(long **)((long)&fde_table_entry_003380d0.initial_loc + lVar2);
                    /* try { // try from 00abc180 to 00bbc18b has its CatchHandler @ 00abdfa8 */
      puVar5 = puVar3;
      if (lVar6 != 0) {
        *(long *)((long)&fde_table_entry_003380d0.initial_loc + lVar2) = lVar6;
        puVar5 = (undefined8 *)*puVar8;
      }
                    /* try { // try from 00abc18c to 00bbc19b has its CatchHandler @ 00abdefc */
      FUN_0043bf14(*(undefined8 *)((long)&fde_table_entry_003380d8.initial_loc + lVar2),puVar5);
                    /* try { // try from 00abc19c to 00bbc1b7 has its CatchHandler @ 00abde64 */
      *(long *)((long)&fde_table_entry_003380e0.initial_loc + lVar2) =
           *(long *)((long)&fde_table_entry_003380e0.initial_loc + lVar2) + 1;
LAB_00abc1a0:
      puVar8 = puVar3 + 6;
      puVar5 = (undefined8 *)*puVar8;
      puVar9 = puVar8;
      if ((undefined8 *)*puVar8 != (undefined8 *)0x0) {
        do {
          while (puVar4 = puVar5, puVar9 = puVar4, iVar11 < *(int *)((long)puVar4 + 0x1c)) {
                    /* try { // try from 00abc1b8 to 00bbc31b has its CatchHandler @ 00abc068 */
            puVar5 = (undefined8 *)*puVar4;
            puVar8 = puVar4;
            if ((undefined8 *)*puVar4 == (undefined8 *)0x0) goto LAB_00abc1e4;
          }
          if (iVar11 <= *(int *)((long)puVar4 + 0x1c)) goto LAB_00abc02c;
          puVar5 = (undefined8 *)puVar4[1];
        } while ((undefined8 *)puVar4[1] != (undefined8 *)0x0);
        puVar8 = puVar4 + 1;
      }
LAB_00abc1e4:
      puVar4 = (undefined8 *)_Znwm(0x28);
      *(int *)((long)puVar4 + 0x1c) = iVar11;
      *(undefined1 *)(puVar4 + 4) = 0;
      *puVar4 = 0;
      puVar4[1] = 0;
      puVar4[2] = puVar9;
      *puVar8 = puVar4;
      puVar5 = puVar4;
      if (*(long *)puVar3[5] != 0) {
        puVar3[5] = *(long *)puVar3[5];
        puVar5 = (undefined8 *)*puVar8;
      }
      FUN_0043bf14(puVar3[6],puVar5);
      puVar3[7] = puVar3[7] + 1;
LAB_00abc02c:
      lVar10 = lVar10 + 1;
    } while ((*(byte *)(puVar4 + 4) & 1) != 0);
  }
  if (*(long *)(lVar1 + 0x28) != local_68) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return bVar7;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abbfc0"></a> `00abbfc0` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00abbfc4"></a> `00abbfc4` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abbfc8"></a> `00abbfc8` | `fc 6f 05 a9` | stp x28,x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abbfcc"></a> `00abbfcc` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abbfd0"></a> `00abbfd0` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abbfd4"></a> `00abbfd4` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abbfd8"></a> `00abbfd8` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abbfdc"></a> `00abbfdc` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00abbfe0"></a> `00abbfe0` | `49 d0 3b d5` | mrs x9,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abbfe4"></a> `00abbfe4` | `28 15 40 f9` | ldr x8,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abbfe8"></a> `00abbfe8` | `1f 0c 00 71` | cmp w0,#0x3 | `FALL_THROUGH`
<a id="insn-00abbfec"></a> `00abbfec` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abbff0"></a> `00abbff0` | `61 00 00 54` | b.ne 0x00abbffc | `CONDITIONAL_JUMP`
<a id="insn-00abbff4"></a> `00abbff4` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00abbff8"></a> `00abbff8` | `8d 00 00 14` | b 0x00abc22c | `UNCONDITIONAL_JUMP`
<a id="insn-00abbffc"></a> `00abbffc` | `1a dc 94 52` | mov w26,#0xa6e0 | `FALL_THROUGH`
<a id="insn-00abc000"></a> `00abc000` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00abc004"></a> `00abc004` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00abc008"></a> `00abc008` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00abc00c"></a> `00abc00c` | `3a 05 a0 72` | movk w26,#0x29, LSL #16 | `FALL_THROUGH`
<a id="insn-00abc010"></a> `00abc010` | `e9 03 00 f9` | str x9,[sp] | `FALL_THROUGH`
<a id="insn-00abc014"></a> `00abc014` | `09 00 00 14` | b 0x00abc038 | `UNCONDITIONAL_JUMP`
<a id="insn-00abc018"></a> `00abc018` | `60 1b 40 f9` | ldr x0,[x27, #0x30] | `FALL_THROUGH`
<a id="insn-00abc01c"></a> `00abc01c` | `be ff e5 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00abc020"></a> `00abc020` | `68 1f 40 f9` | ldr x8,[x27, #0x38] | `FALL_THROUGH`
<a id="insn-00abc024"></a> `00abc024` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abc028"></a> `00abc028` | `68 1f 00 f9` | str x8,[x27, #0x38] | `FALL_THROUGH`
<a id="insn-00abc02c"></a> `00abc02c` | `e8 82 40 39` | ldrb w8,[x23, #0x20] | `FALL_THROUGH`
<a id="insn-00abc030"></a> `00abc030` | `39 07 00 91` | add x25,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00abc034"></a> `00abc034` | `a8 0f 00 36` | tbz w8,#0x0,0x00abc228 | `CONDITIONAL_JUMP`
<a id="insn-00abc038"></a> `00abc038` | `87 59 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abc03c"></a> `00abc03c` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abc040"></a> `00abc040` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abc044"></a> `00abc044` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abc048"></a> `00abc048` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abc04c"></a> `00abc04c` | `15 f9 ff 97` | bl 0x00aba4a0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc050"></a> `00abc050` | `f6 0b 80 b9` | ldrsw x22,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abc054"></a> `00abc054` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abc058"></a> `00abc058` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abc05c"></a> `00abc05c` | `f5 b7 9f 1a` | cset w21,ge | `FALL_THROUGH`
<a id="insn-00abc060"></a> `00abc060` | `60 00 00 b4` | cbz x0,0x00abc06c | `CONDITIONAL_JUMP`
<a id="insn-00abc064"></a> `00abc064` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abc068"></a> `00abc068` | `5e 74 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc06c"></a> `00abc06c` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abc070"></a> `00abc070` | `aa 0d 00 54` | b.ge 0x00abc224 | `CONDITIONAL_JUMP`
<a id="insn-00abc074"></a> `00abc074` | `78 59 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abc078"></a> `00abc078` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abc07c"></a> `00abc07c` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abc080"></a> `00abc080` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abc084"></a> `00abc084` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abc088"></a> `00abc088` | `06 f9 ff 97` | bl 0x00aba4a0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc08c"></a> `00abc08c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abc090"></a> `00abc090` | `16 78 79 b8` | ldr w22,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abc094"></a> `00abc094` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abc098"></a> `00abc098` | `52 74 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc09c"></a> `00abc09c` | `df b6 00 71` | cmp w22,#0x2d | `FALL_THROUGH`
<a id="insn-00abc0a0"></a> `00abc0a0` | `ac 01 00 54` | b.gt 0x00abc0d4 | `CONDITIONAL_JUMP`
<a id="insn-00abc0a4"></a> `00abc0a4` | `6c 59 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abc0a8"></a> `00abc0a8` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abc0ac"></a> `00abc0ac` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abc0b0"></a> `00abc0b0` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abc0b4"></a> `00abc0b4` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abc0b8"></a> `00abc0b8` | `fa f8 ff 97` | bl 0x00aba4a0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc0bc"></a> `00abc0bc` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abc0c0"></a> `00abc0c0` | `a9 05 80 52` | mov w9,#0x2d | `FALL_THROUGH`
<a id="insn-00abc0c4"></a> `00abc0c4` | `08 78 79 b8` | ldr w8,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abc0c8"></a> `00abc0c8` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abc0cc"></a> `00abc0cc` | `3c 01 08 4b` | sub w28,w9,w8 | `FALL_THROUGH`
<a id="insn-00abc0d0"></a> `00abc0d0` | `0a 00 00 14` | b 0x00abc0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00abc0d4"></a> `00abc0d4` | `60 59 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abc0d8"></a> `00abc0d8` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abc0dc"></a> `00abc0dc` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abc0e0"></a> `00abc0e0` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abc0e4"></a> `00abc0e4` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abc0e8"></a> `00abc0e8` | `ee f8 ff 97` | bl 0x00aba4a0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc0ec"></a> `00abc0ec` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abc0f0"></a> `00abc0f0` | `1c 78 79 b8` | ldr w28,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abc0f4"></a> `00abc0f4` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abc0f8"></a> `00abc0f8` | `3a 74 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc0fc"></a> `00abc0fc` | `56 59 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abc100"></a> `00abc100` | `17 e0 4c 91` | add x23,x0,#0x338, LSL #12 | `FALL_THROUGH`
<a id="insn-00abc104"></a> `00abc104` | `f6 03 17 aa` | mov x22,x23 | `FALL_THROUGH`
<a id="insn-00abc108"></a> `00abc108` | `c8 8e 4d f8` | ldr x8,[x22, #0xd8]! | `FALL_THROUGH`
<a id="insn-00abc10c"></a> `00abc10c` | `c8 00 00 b5` | cbnz x8,0x00abc124 | `CONDITIONAL_JUMP`
<a id="insn-00abc110"></a> `00abc110` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00abc114"></a> `00abc114` | `0c 00 00 14` | b 0x00abc144 | `UNCONDITIONAL_JUMP`
<a id="insn-00abc118"></a> `00abc118` | `68 03 40 f9` | ldr x8,[x27] | `FALL_THROUGH`
<a id="insn-00abc11c"></a> `00abc11c` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-00abc120"></a> `00abc120` | `28 01 00 b4` | cbz x8,0x00abc144 | `CONDITIONAL_JUMP`
<a id="insn-00abc124"></a> `00abc124` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-00abc128"></a> `00abc128` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00abc12c"></a> `00abc12c` | `1f 01 14 6b` | cmp w8,w20 | `FALL_THROUGH`
<a id="insn-00abc130"></a> `00abc130` | `4c ff ff 54` | b.gt 0x00abc118 | `CONDITIONAL_JUMP`
<a id="insn-00abc134"></a> `00abc134` | `6a 03 00 54` | b.ge 0x00abc1a0 | `CONDITIONAL_JUMP`
<a id="insn-00abc138"></a> `00abc138` | `68 07 40 f9` | ldr x8,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-00abc13c"></a> `00abc13c` | `48 ff ff b5` | cbnz x8,0x00abc124 | `CONDITIONAL_JUMP`
<a id="insn-00abc140"></a> `00abc140` | `76 23 00 91` | add x22,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00abc144"></a> `00abc144` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-00abc148"></a> `00abc148` | `f8 03 1b aa` | mov x24,x27 | `FALL_THROUGH`
<a id="insn-00abc14c"></a> `00abc14c` | `1d 74 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc150"></a> `00abc150` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00abc154"></a> `00abc154` | `14 20 00 b9` | str w20,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00abc158"></a> `00abc158` | `fb 03 00 aa` | mov x27,x0 | `FALL_THROUGH`
<a id="insn-00abc15c"></a> `00abc15c` | `1f 1c 00 f9` | str xzr,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00abc160"></a> `00abc160` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00abc164"></a> `00abc164` | `1f 0d 03 f8` | str xzr,[x8, #0x30]! | `FALL_THROUGH`
<a id="insn-00abc168"></a> `00abc168` | `08 14 00 f9` | str x8,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00abc16c"></a> `00abc16c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00abc170"></a> `00abc170` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abc174"></a> `00abc174` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00abc178"></a> `00abc178` | `e8 6a 40 f9` | ldr x8,[x23, #0xd0] | `FALL_THROUGH`
<a id="insn-00abc17c"></a> `00abc17c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00abc180"></a> `00abc180` | `68 00 00 b4` | cbz x8,0x00abc18c | `CONDITIONAL_JUMP`
<a id="insn-00abc184"></a> `00abc184` | `e8 6a 00 f9` | str x8,[x23, #0xd0] | `FALL_THROUGH`
<a id="insn-00abc188"></a> `00abc188` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00abc18c"></a> `00abc18c` | `e0 6e 40 f9` | ldr x0,[x23, #0xd8] | `FALL_THROUGH`
<a id="insn-00abc190"></a> `00abc190` | `61 ff e5 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00abc194"></a> `00abc194` | `e8 72 40 f9` | ldr x8,[x23, #0xe0] | `FALL_THROUGH`
<a id="insn-00abc198"></a> `00abc198` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abc19c"></a> `00abc19c` | `e8 72 00 f9` | str x8,[x23, #0xe0] | `FALL_THROUGH`
<a id="insn-00abc1a0"></a> `00abc1a0` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-00abc1a4"></a> `00abc1a4` | `c8 0e 43 f8` | ldr x8,[x22, #0x30]! | `FALL_THROUGH`
<a id="insn-00abc1a8"></a> `00abc1a8` | `c8 00 00 b5` | cbnz x8,0x00abc1c0 | `CONDITIONAL_JUMP`
<a id="insn-00abc1ac"></a> `00abc1ac` | `f7 03 16 aa` | mov x23,x22 | `FALL_THROUGH`
<a id="insn-00abc1b0"></a> `00abc1b0` | `0d 00 00 14` | b 0x00abc1e4 | `UNCONDITIONAL_JUMP`
<a id="insn-00abc1b4"></a> `00abc1b4` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00abc1b8"></a> `00abc1b8` | `f6 03 17 aa` | mov x22,x23 | `FALL_THROUGH`
<a id="insn-00abc1bc"></a> `00abc1bc` | `48 01 00 b4` | cbz x8,0x00abc1e4 | `CONDITIONAL_JUMP`
<a id="insn-00abc1c0"></a> `00abc1c0` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00abc1c4"></a> `00abc1c4` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00abc1c8"></a> `00abc1c8` | `9f 03 08 6b` | cmp w28,w8 | `FALL_THROUGH`
<a id="insn-00abc1cc"></a> `00abc1cc` | `4b ff ff 54` | b.lt 0x00abc1b4 | `CONDITIONAL_JUMP`
<a id="insn-00abc1d0"></a> `00abc1d0` | `1f 01 1c 6b` | cmp w8,w28 | `FALL_THROUGH`
<a id="insn-00abc1d4"></a> `00abc1d4` | `ca f2 ff 54` | b.ge 0x00abc02c | `CONDITIONAL_JUMP`
<a id="insn-00abc1d8"></a> `00abc1d8` | `e8 06 40 f9` | ldr x8,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00abc1dc"></a> `00abc1dc` | `28 ff ff b5` | cbnz x8,0x00abc1c0 | `CONDITIONAL_JUMP`
<a id="insn-00abc1e0"></a> `00abc1e0` | `f6 22 00 91` | add x22,x23,#0x8 | `FALL_THROUGH`
<a id="insn-00abc1e4"></a> `00abc1e4` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00abc1e8"></a> `00abc1e8` | `f8 03 17 aa` | mov x24,x23 | `FALL_THROUGH`
<a id="insn-00abc1ec"></a> `00abc1ec` | `f5 73 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abc1f0"></a> `00abc1f0` | `1c 1c 00 b9` | str w28,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00abc1f4"></a> `00abc1f4` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abc1f8"></a> `00abc1f8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00abc1fc"></a> `00abc1fc` | `1f 80 00 39` | strb wzr,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00abc200"></a> `00abc200` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00abc204"></a> `00abc204` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abc208"></a> `00abc208` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00abc20c"></a> `00abc20c` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00abc210"></a> `00abc210` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00abc214"></a> `00abc214` | `28 f0 ff b4` | cbz x8,0x00abc018 | `CONDITIONAL_JUMP`
<a id="insn-00abc218"></a> `00abc218` | `68 17 00 f9` | str x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00abc21c"></a> `00abc21c` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00abc220"></a> `00abc220` | `7e ff ff 17` | b 0x00abc018 | `UNCONDITIONAL_JUMP`
<a id="insn-00abc224"></a> `00abc224` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00abc228"></a> `00abc228` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00abc22c"></a> `00abc22c` | `28 15 40 f9` | ldr x8,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abc230"></a> `00abc230` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abc234"></a> `00abc234` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abc238"></a> `00abc238` | `41 01 00 54` | b.ne 0x00abc260 | `CONDITIONAL_JUMP`
<a id="insn-00abc23c"></a> `00abc23c` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00abc240"></a> `00abc240` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abc244"></a> `00abc244` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abc248"></a> `00abc248` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abc24c"></a> `00abc24c` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abc250"></a> `00abc250` | `fc 6f 45 a9` | ldp x28,x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abc254"></a> `00abc254` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abc258"></a> `00abc258` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00abc25c"></a> `00abc25c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abc260"></a> `00abc260` | `ec 73 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abbfc0`](#insn-00abbfc0) 範囲 `[['00abbfc0', '00abbfc3']]`
  - `FALL_THROUGH` [`00abbfc0`](#insn-00abbfc0) → [`00abbfc4`](#insn-00abbfc4)
- ブロック [`00abbfc4`](#insn-00abbfc4) 範囲 `[['00abbfc4', '00abbfdf']]`
  - `FALL_THROUGH` [`00abbfdc`](#insn-00abbfdc) → [`00abbfe0`](#insn-00abbfe0)
- ブロック [`00abbfe0`](#insn-00abbfe0) 範囲 `[['00abbfe0', '00abbfe7']]`
  - `FALL_THROUGH` [`00abbfe4`](#insn-00abbfe4) → [`00abbfe8`](#insn-00abbfe8)
- ブロック [`00abbfe8`](#insn-00abbfe8) 範囲 `[['00abbfe8', '00abbfef']]`
  - `FALL_THROUGH` [`00abbfec`](#insn-00abbfec) → [`00abbff0`](#insn-00abbff0)
- ブロック [`00abbff0`](#insn-00abbff0) 範囲 `[['00abbff0', '00abbff3']]`
  - `CONDITIONAL_JUMP` [`00abbff0`](#insn-00abbff0) → [`00abbffc`](#insn-00abbffc)
  - `FALL_THROUGH` [`00abbff0`](#insn-00abbff0) → [`00abbff4`](#insn-00abbff4)
- ブロック [`00abbff4`](#insn-00abbff4) 範囲 `[['00abbff4', '00abbff7']]`
  - `FALL_THROUGH` [`00abbff4`](#insn-00abbff4) → [`00abbff8`](#insn-00abbff8)
- ブロック [`00abbff8`](#insn-00abbff8) 範囲 `[['00abbff8', '00abbffb']]`
  - `UNCONDITIONAL_JUMP` [`00abbff8`](#insn-00abbff8) → [`00abc22c`](#insn-00abc22c)
- ブロック [`00abbffc`](#insn-00abbffc) 範囲 `[['00abbffc', '00abc017']]`
  - `UNCONDITIONAL_JUMP` [`00abc014`](#insn-00abc014) → [`00abc038`](#insn-00abc038)
- ブロック [`00abc018`](#insn-00abc018) 範囲 `[['00abc018', '00abc02b']]`
  - `FALL_THROUGH` [`00abc028`](#insn-00abc028) → [`00abc02c`](#insn-00abc02c)
- ブロック [`00abc02c`](#insn-00abc02c) 範囲 `[['00abc02c', '00abc037']]`
  - `CONDITIONAL_JUMP` [`00abc034`](#insn-00abc034) → [`00abc228`](#insn-00abc228)
  - `FALL_THROUGH` [`00abc034`](#insn-00abc034) → [`00abc038`](#insn-00abc038)
- ブロック [`00abc038`](#insn-00abc038) 範囲 `[['00abc038', '00abc063']]`
  - `CONDITIONAL_JUMP` [`00abc060`](#insn-00abc060) → [`00abc06c`](#insn-00abc06c)
  - `FALL_THROUGH` [`00abc060`](#insn-00abc060) → [`00abc064`](#insn-00abc064)
- ブロック [`00abc064`](#insn-00abc064) 範囲 `[['00abc064', '00abc067']]`
  - `FALL_THROUGH` [`00abc064`](#insn-00abc064) → [`00abc068`](#insn-00abc068)
- ブロック [`00abc068`](#insn-00abc068) 範囲 `[['00abc068', '00abc06b']]`
  - `FALL_THROUGH` [`00abc068`](#insn-00abc068) → [`00abc06c`](#insn-00abc06c)
- ブロック [`00abc06c`](#insn-00abc06c) 範囲 `[['00abc06c', '00abc073']]`
  - `CONDITIONAL_JUMP` [`00abc070`](#insn-00abc070) → [`00abc224`](#insn-00abc224)
  - `FALL_THROUGH` [`00abc070`](#insn-00abc070) → [`00abc074`](#insn-00abc074)
- ブロック [`00abc074`](#insn-00abc074) 範囲 `[['00abc074', '00abc0a3']]`
  - `CONDITIONAL_JUMP` [`00abc0a0`](#insn-00abc0a0) → [`00abc0d4`](#insn-00abc0d4)
  - `FALL_THROUGH` [`00abc0a0`](#insn-00abc0a0) → [`00abc0a4`](#insn-00abc0a4)
- ブロック [`00abc0a4`](#insn-00abc0a4) 範囲 `[['00abc0a4', '00abc0d3']]`
  - `UNCONDITIONAL_JUMP` [`00abc0d0`](#insn-00abc0d0) → [`00abc0f8`](#insn-00abc0f8)
- ブロック [`00abc0d4`](#insn-00abc0d4) 範囲 `[['00abc0d4', '00abc0f7']]`
  - `FALL_THROUGH` [`00abc0f4`](#insn-00abc0f4) → [`00abc0f8`](#insn-00abc0f8)
- ブロック [`00abc0f8`](#insn-00abc0f8) 範囲 `[['00abc0f8', '00abc103']]`
  - `FALL_THROUGH` [`00abc100`](#insn-00abc100) → [`00abc104`](#insn-00abc104)
- ブロック [`00abc104`](#insn-00abc104) 範囲 `[['00abc104', '00abc10f']]`
  - `CONDITIONAL_JUMP` [`00abc10c`](#insn-00abc10c) → [`00abc124`](#insn-00abc124)
  - `FALL_THROUGH` [`00abc10c`](#insn-00abc10c) → [`00abc110`](#insn-00abc110)
- ブロック [`00abc110`](#insn-00abc110) 範囲 `[['00abc110', '00abc117']]`
  - `UNCONDITIONAL_JUMP` [`00abc114`](#insn-00abc114) → [`00abc144`](#insn-00abc144)
- ブロック [`00abc118`](#insn-00abc118) 範囲 `[['00abc118', '00abc123']]`
  - `CONDITIONAL_JUMP` [`00abc120`](#insn-00abc120) → [`00abc144`](#insn-00abc144)
  - `FALL_THROUGH` [`00abc120`](#insn-00abc120) → [`00abc124`](#insn-00abc124)
- ブロック [`00abc124`](#insn-00abc124) 範囲 `[['00abc124', '00abc127']]`
  - `FALL_THROUGH` [`00abc124`](#insn-00abc124) → [`00abc128`](#insn-00abc128)
- ブロック [`00abc128`](#insn-00abc128) 範囲 `[['00abc128', '00abc133']]`
  - `CONDITIONAL_JUMP` [`00abc130`](#insn-00abc130) → [`00abc118`](#insn-00abc118)
  - `FALL_THROUGH` [`00abc130`](#insn-00abc130) → [`00abc134`](#insn-00abc134)
- ブロック [`00abc134`](#insn-00abc134) 範囲 `[['00abc134', '00abc137']]`
  - `CONDITIONAL_JUMP` [`00abc134`](#insn-00abc134) → [`00abc1a0`](#insn-00abc1a0)
  - `FALL_THROUGH` [`00abc134`](#insn-00abc134) → [`00abc138`](#insn-00abc138)
- ブロック [`00abc138`](#insn-00abc138) 範囲 `[['00abc138', '00abc13f']]`
  - `CONDITIONAL_JUMP` [`00abc13c`](#insn-00abc13c) → [`00abc124`](#insn-00abc124)
  - `FALL_THROUGH` [`00abc13c`](#insn-00abc13c) → [`00abc140`](#insn-00abc140)
- ブロック [`00abc140`](#insn-00abc140) 範囲 `[['00abc140', '00abc143']]`
  - `FALL_THROUGH` [`00abc140`](#insn-00abc140) → [`00abc144`](#insn-00abc144)
- ブロック [`00abc144`](#insn-00abc144) 範囲 `[['00abc144', '00abc17f']]`
  - `FALL_THROUGH` [`00abc17c`](#insn-00abc17c) → [`00abc180`](#insn-00abc180)
- ブロック [`00abc180`](#insn-00abc180) 範囲 `[['00abc180', '00abc183']]`
  - `CONDITIONAL_JUMP` [`00abc180`](#insn-00abc180) → [`00abc18c`](#insn-00abc18c)
  - `FALL_THROUGH` [`00abc180`](#insn-00abc180) → [`00abc184`](#insn-00abc184)
- ブロック [`00abc184`](#insn-00abc184) 範囲 `[['00abc184', '00abc18b']]`
  - `FALL_THROUGH` [`00abc188`](#insn-00abc188) → [`00abc18c`](#insn-00abc18c)
- ブロック [`00abc18c`](#insn-00abc18c) 範囲 `[['00abc18c', '00abc19b']]`
  - `FALL_THROUGH` [`00abc198`](#insn-00abc198) → [`00abc19c`](#insn-00abc19c)
- ブロック [`00abc19c`](#insn-00abc19c) 範囲 `[['00abc19c', '00abc19f']]`
  - `FALL_THROUGH` [`00abc19c`](#insn-00abc19c) → [`00abc1a0`](#insn-00abc1a0)
- ブロック [`00abc1a0`](#insn-00abc1a0) 範囲 `[['00abc1a0', '00abc1ab']]`
  - `CONDITIONAL_JUMP` [`00abc1a8`](#insn-00abc1a8) → [`00abc1c0`](#insn-00abc1c0)
  - `FALL_THROUGH` [`00abc1a8`](#insn-00abc1a8) → [`00abc1ac`](#insn-00abc1ac)
- ブロック [`00abc1ac`](#insn-00abc1ac) 範囲 `[['00abc1ac', '00abc1b3']]`
  - `UNCONDITIONAL_JUMP` [`00abc1b0`](#insn-00abc1b0) → [`00abc1e4`](#insn-00abc1e4)
- ブロック [`00abc1b4`](#insn-00abc1b4) 範囲 `[['00abc1b4', '00abc1b7']]`
  - `FALL_THROUGH` [`00abc1b4`](#insn-00abc1b4) → [`00abc1b8`](#insn-00abc1b8)
- ブロック [`00abc1b8`](#insn-00abc1b8) 範囲 `[['00abc1b8', '00abc1bf']]`
  - `CONDITIONAL_JUMP` [`00abc1bc`](#insn-00abc1bc) → [`00abc1e4`](#insn-00abc1e4)
  - `FALL_THROUGH` [`00abc1bc`](#insn-00abc1bc) → [`00abc1c0`](#insn-00abc1c0)
- ブロック [`00abc1c0`](#insn-00abc1c0) 範囲 `[['00abc1c0', '00abc1cf']]`
  - `CONDITIONAL_JUMP` [`00abc1cc`](#insn-00abc1cc) → [`00abc1b4`](#insn-00abc1b4)
  - `FALL_THROUGH` [`00abc1cc`](#insn-00abc1cc) → [`00abc1d0`](#insn-00abc1d0)
- ブロック [`00abc1d0`](#insn-00abc1d0) 範囲 `[['00abc1d0', '00abc1d7']]`
  - `CONDITIONAL_JUMP` [`00abc1d4`](#insn-00abc1d4) → [`00abc02c`](#insn-00abc02c)
  - `FALL_THROUGH` [`00abc1d4`](#insn-00abc1d4) → [`00abc1d8`](#insn-00abc1d8)
- ブロック [`00abc1d8`](#insn-00abc1d8) 範囲 `[['00abc1d8', '00abc1df']]`
  - `CONDITIONAL_JUMP` [`00abc1dc`](#insn-00abc1dc) → [`00abc1c0`](#insn-00abc1c0)
  - `FALL_THROUGH` [`00abc1dc`](#insn-00abc1dc) → [`00abc1e0`](#insn-00abc1e0)
- ブロック [`00abc1e0`](#insn-00abc1e0) 範囲 `[['00abc1e0', '00abc1e3']]`
  - `FALL_THROUGH` [`00abc1e0`](#insn-00abc1e0) → [`00abc1e4`](#insn-00abc1e4)
- ブロック [`00abc1e4`](#insn-00abc1e4) 範囲 `[['00abc1e4', '00abc217']]`
  - `CONDITIONAL_JUMP` [`00abc214`](#insn-00abc214) → [`00abc018`](#insn-00abc018)
  - `FALL_THROUGH` [`00abc214`](#insn-00abc214) → [`00abc218`](#insn-00abc218)
- ブロック [`00abc218`](#insn-00abc218) 範囲 `[['00abc218', '00abc223']]`
  - `UNCONDITIONAL_JUMP` [`00abc220`](#insn-00abc220) → [`00abc018`](#insn-00abc018)
- ブロック [`00abc224`](#insn-00abc224) 範囲 `[['00abc224', '00abc227']]`
  - `FALL_THROUGH` [`00abc224`](#insn-00abc224) → [`00abc228`](#insn-00abc228)
- ブロック [`00abc228`](#insn-00abc228) 範囲 `[['00abc228', '00abc22b']]`
  - `FALL_THROUGH` [`00abc228`](#insn-00abc228) → [`00abc22c`](#insn-00abc22c)
- ブロック [`00abc22c`](#insn-00abc22c) 範囲 `[['00abc22c', '00abc23b']]`
  - `CONDITIONAL_JUMP` [`00abc238`](#insn-00abc238) → [`00abc260`](#insn-00abc260)
  - `FALL_THROUGH` [`00abc238`](#insn-00abc238) → [`00abc23c`](#insn-00abc23c)
- ブロック [`00abc23c`](#insn-00abc23c) 範囲 `[['00abc23c', '00abc25f']]`
- ブロック [`00abc260`](#insn-00abc260) 範囲 `[['00abc260', '00abc263']]`

## 命令位置別の参照

- [`00abbfc4`](#insn-00abbfc4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfc8`](#insn-00abbfc8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfcc`](#insn-00abbfcc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfd0`](#insn-00abbfd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfd4`](#insn-00abbfd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfd8`](#insn-00abbfd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbfec`](#insn-00abbfec) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbff0`](#insn-00abbff0) → [`00abbffc`](#insn-00abbffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbff8`](#insn-00abbff8) → [`00abc22c`](#insn-00abc22c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc010`](#insn-00abc010) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc014`](#insn-00abc014) → [`00abc038`](#insn-00abc038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc01c`](#insn-00abc01c) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00abc034`](#insn-00abc034) → [`00abc228`](#insn-00abc228) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc038`](#insn-00abc038) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abc04c`](#insn-00abc04c) → [`00aba4a0`](../00aba/00aba4a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aba4a0` · 推定シンボル `None` · 推定型 `None`
- [`00abc050`](#insn-00abc050) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc054`](#insn-00abc054) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc060`](#insn-00abc060) → [`00abc06c`](#insn-00abc06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc064`](#insn-00abc064) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc068`](#insn-00abc068) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abc070`](#insn-00abc070) → [`00abc224`](#insn-00abc224) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc074`](#insn-00abc074) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abc088`](#insn-00abc088) → [`00aba4a0`](../00aba/00aba4a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aba4a0` · 推定シンボル `None` · 推定型 `None`
- [`00abc08c`](#insn-00abc08c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc094`](#insn-00abc094) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc098`](#insn-00abc098) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abc0a0`](#insn-00abc0a0) → [`00abc0d4`](#insn-00abc0d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0a4`](#insn-00abc0a4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abc0b8`](#insn-00abc0b8) → [`00aba4a0`](../00aba/00aba4a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aba4a0` · 推定シンボル `None` · 推定型 `None`
- [`00abc0bc`](#insn-00abc0bc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0c8`](#insn-00abc0c8) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0d0`](#insn-00abc0d0) → [`00abc0f8`](#insn-00abc0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0d4`](#insn-00abc0d4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abc0e8`](#insn-00abc0e8) → [`00aba4a0`](../00aba/00aba4a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aba4a0` · 推定シンボル `None` · 推定型 `None`
- [`00abc0ec`](#insn-00abc0ec) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0f4`](#insn-00abc0f4) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc0f8`](#insn-00abc0f8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abc0fc`](#insn-00abc0fc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abc108`](#insn-00abc108) → `003380d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc10c`](#insn-00abc10c) → [`00abc124`](#insn-00abc124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc114`](#insn-00abc114) → [`00abc144`](#insn-00abc144) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc120`](#insn-00abc120) → [`00abc144`](#insn-00abc144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc130`](#insn-00abc130) → [`00abc118`](#insn-00abc118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc134`](#insn-00abc134) → [`00abc1a0`](#insn-00abc1a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc13c`](#insn-00abc13c) → [`00abc124`](#insn-00abc124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc14c`](#insn-00abc14c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abc174`](#insn-00abc174) → `003380d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc178`](#insn-00abc178) → `003380d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc180`](#insn-00abc180) → [`00abc18c`](#insn-00abc18c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc184`](#insn-00abc184) → `003380d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc188`](#insn-00abc188) → `003380d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc18c`](#insn-00abc18c) → `003380d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc190`](#insn-00abc190) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00abc194`](#insn-00abc194) → `003380e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc19c`](#insn-00abc19c) → `003380e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00abc1a8`](#insn-00abc1a8) → [`00abc1c0`](#insn-00abc1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1b0`](#insn-00abc1b0) → [`00abc1e4`](#insn-00abc1e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1bc`](#insn-00abc1bc) → [`00abc1e4`](#insn-00abc1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1cc`](#insn-00abc1cc) → [`00abc1b4`](#insn-00abc1b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1d4`](#insn-00abc1d4) → [`00abc02c`](#insn-00abc02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1dc`](#insn-00abc1dc) → [`00abc1c0`](#insn-00abc1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc1ec`](#insn-00abc1ec) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abc214`](#insn-00abc214) → [`00abc018`](#insn-00abc018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc220`](#insn-00abc220) → [`00abc018`](#insn-00abc018) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc228`](#insn-00abc228) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc230`](#insn-00abc230) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc238`](#insn-00abc238) → [`00abc260`](#insn-00abc260) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc240`](#insn-00abc240) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc244`](#insn-00abc244) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc248`](#insn-00abc248) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc24c`](#insn-00abc24c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc250`](#insn-00abc250) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc254`](#insn-00abc254) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc260`](#insn-00abc260) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abbfc4`](#insn-00abbfc4)

~~~json
{
  "source": "00abbfc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfc8`](#insn-00abbfc8)

~~~json
{
  "source": "00abbfc8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfcc`](#insn-00abbfcc)

~~~json
{
  "source": "00abbfcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfd0`](#insn-00abbfd0)

~~~json
{
  "source": "00abbfd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfd4`](#insn-00abbfd4)

~~~json
{
  "source": "00abbfd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfd8`](#insn-00abbfd8)

~~~json
{
  "source": "00abbfd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbfec`](#insn-00abbfec)

~~~json
{
  "source": "00abbfec",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbff0`](#insn-00abbff0)

~~~json
{
  "source": "00abbff0",
  "target": "00abbffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbff8`](#insn-00abbff8)

~~~json
{
  "source": "00abbff8",
  "target": "00abc22c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc010`](#insn-00abc010)

~~~json
{
  "source": "00abc010",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc014`](#insn-00abc014)

~~~json
{
  "source": "00abc014",
  "target": "00abc038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc01c`](#insn-00abc01c)

~~~json
{
  "source": "00abc01c",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc034`](#insn-00abc034)

~~~json
{
  "source": "00abc034",
  "target": "00abc228",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc038`](#insn-00abc038)

~~~json
{
  "source": "00abc038",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc04c`](#insn-00abc04c)

~~~json
{
  "source": "00abc04c",
  "target": "00aba4a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc050`](#insn-00abc050)

~~~json
{
  "source": "00abc050",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc054`](#insn-00abc054)

~~~json
{
  "source": "00abc054",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc060`](#insn-00abc060)

~~~json
{
  "source": "00abc060",
  "target": "00abc06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc064`](#insn-00abc064)

~~~json
{
  "source": "00abc064",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc068`](#insn-00abc068)

~~~json
{
  "source": "00abc068",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc070`](#insn-00abc070)

~~~json
{
  "source": "00abc070",
  "target": "00abc224",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc074`](#insn-00abc074)

~~~json
{
  "source": "00abc074",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc088`](#insn-00abc088)

~~~json
{
  "source": "00abc088",
  "target": "00aba4a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc08c`](#insn-00abc08c)

~~~json
{
  "source": "00abc08c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc094`](#insn-00abc094)

~~~json
{
  "source": "00abc094",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc098`](#insn-00abc098)

~~~json
{
  "source": "00abc098",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0a0`](#insn-00abc0a0)

~~~json
{
  "source": "00abc0a0",
  "target": "00abc0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0a4`](#insn-00abc0a4)

~~~json
{
  "source": "00abc0a4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0b8`](#insn-00abc0b8)

~~~json
{
  "source": "00abc0b8",
  "target": "00aba4a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0bc`](#insn-00abc0bc)

~~~json
{
  "source": "00abc0bc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0c8`](#insn-00abc0c8)

~~~json
{
  "source": "00abc0c8",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0d0`](#insn-00abc0d0)

~~~json
{
  "source": "00abc0d0",
  "target": "00abc0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0d4`](#insn-00abc0d4)

~~~json
{
  "source": "00abc0d4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0e8`](#insn-00abc0e8)

~~~json
{
  "source": "00abc0e8",
  "target": "00aba4a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0ec`](#insn-00abc0ec)

~~~json
{
  "source": "00abc0ec",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0f4`](#insn-00abc0f4)

~~~json
{
  "source": "00abc0f4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc0f8`](#insn-00abc0f8)

~~~json
{
  "source": "00abc0f8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc0fc`](#insn-00abc0fc)

~~~json
{
  "source": "00abc0fc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc108`](#insn-00abc108)

~~~json
{
  "source": "00abc108",
  "target": "003380d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "f0cb7d00546f0a00",
  "capture_start": "003380d8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc10c`](#insn-00abc10c)

~~~json
{
  "source": "00abc10c",
  "target": "00abc124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc114`](#insn-00abc114)

~~~json
{
  "source": "00abc114",
  "target": "00abc144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc120`](#insn-00abc120)

~~~json
{
  "source": "00abc120",
  "target": "00abc144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc130`](#insn-00abc130)

~~~json
{
  "source": "00abc130",
  "target": "00abc118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc134`](#insn-00abc134)

~~~json
{
  "source": "00abc134",
  "target": "00abc1a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc13c`](#insn-00abc13c)

~~~json
{
  "source": "00abc13c",
  "target": "00abc124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc14c`](#insn-00abc14c)

~~~json
{
  "source": "00abc14c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc174`](#insn-00abc174)

~~~json
{
  "source": "00abc174",
  "target": "003380d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "f0cb7d00546f0a00",
  "capture_start": "003380d8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc178`](#insn-00abc178)

~~~json
{
  "source": "00abc178",
  "target": "003380d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d0",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "d4cb7d00406f0a00",
  "capture_start": "003380d0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc180`](#insn-00abc180)

~~~json
{
  "source": "00abc180",
  "target": "00abc18c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc184`](#insn-00abc184)

~~~json
{
  "source": "00abc184",
  "target": "003380d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d0",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "d4cb7d00406f0a00",
  "capture_start": "003380d0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc188`](#insn-00abc188)

~~~json
{
  "source": "00abc188",
  "target": "003380d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "f0cb7d00546f0a00",
  "capture_start": "003380d8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc18c`](#insn-00abc18c)

~~~json
{
  "source": "00abc18c",
  "target": "003380d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380d8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "f0cb7d00546f0a00",
  "capture_start": "003380d8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc190`](#insn-00abc190)

~~~json
{
  "source": "00abc190",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc194`](#insn-00abc194)

~~~json
{
  "source": "00abc194",
  "target": "003380e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380e0",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "fccb7d00686f0a00",
  "capture_start": "003380e0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc19c`](#insn-00abc19c)

~~~json
{
  "source": "00abc19c",
  "target": "003380e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003380e0",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "fccb7d00686f0a00",
  "capture_start": "003380e0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc1a8`](#insn-00abc1a8)

~~~json
{
  "source": "00abc1a8",
  "target": "00abc1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1b0`](#insn-00abc1b0)

~~~json
{
  "source": "00abc1b0",
  "target": "00abc1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1bc`](#insn-00abc1bc)

~~~json
{
  "source": "00abc1bc",
  "target": "00abc1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1cc`](#insn-00abc1cc)

~~~json
{
  "source": "00abc1cc",
  "target": "00abc1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1d4`](#insn-00abc1d4)

~~~json
{
  "source": "00abc1d4",
  "target": "00abc02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1dc`](#insn-00abc1dc)

~~~json
{
  "source": "00abc1dc",
  "target": "00abc1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc1ec`](#insn-00abc1ec)

~~~json
{
  "source": "00abc1ec",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc214`](#insn-00abc214)

~~~json
{
  "source": "00abc214",
  "target": "00abc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc220`](#insn-00abc220)

~~~json
{
  "source": "00abc220",
  "target": "00abc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc228`](#insn-00abc228)

~~~json
{
  "source": "00abc228",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc230`](#insn-00abc230)

~~~json
{
  "source": "00abc230",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc238`](#insn-00abc238)

~~~json
{
  "source": "00abc238",
  "target": "00abc260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc240`](#insn-00abc240)

~~~json
{
  "source": "00abc240",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc244`](#insn-00abc244)

~~~json
{
  "source": "00abc244",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc248`](#insn-00abc248)

~~~json
{
  "source": "00abc248",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc24c`](#insn-00abc24c)

~~~json
{
  "source": "00abc24c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc250`](#insn-00abc250)

~~~json
{
  "source": "00abc250",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc254`](#insn-00abc254)

~~~json
{
  "source": "00abc254",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc260`](#insn-00abc260)

~~~json
{
  "source": "00abc260",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
