# 00ab1cdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ab1a58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab1/00ab1a58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-93e4d81c959fec3857e588676b5bfbd9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ab1cdc",
  "name": "FUN_00ab1cdc",
  "size": 488,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "169e6185c1046ae80c9b69a3531d3b157de3042d1a3f4e821df87b005a333575",
  "source_text_sha256": "169e6185c1046ae80c9b69a3531d3b157de3042d1a3f4e821df87b005a333575",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ab1cdc",
        "00ab1e83"
      ],
      [
        "00ab1e88",
        "00ab1ea3"
      ],
      [
        "00ab1eac",
        "00ab1ecf"
      ]
    ],
    "bytes_sha256": "c3b73d5a9bd828a72a951560915daa8242d6c2a671c471525bbbf2355eb2ddbb",
    "instruction_count": 122,
    "instruction_bytes": 488,
    "body_bytes": 488,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006ae348](../006ae/006ae348.md)
- [006afed4](../006af/006afed4.md)

## 呼び出し先

- [00852654](../00852/00852654.md)
- [0086a820](../0086a/0086a820.md)
- [00ab134c](../00ab1/00ab134c.md)
- [00ab2a6c](../00ab2/00ab2a6c.md)
- [00ab2a80](../00ab2/00ab2a80.md)
- [00c5527c](../00c55/00c5527c.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59330](../00c59/00c59330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5596 bytes

~~~c

void FUN_00ab1cdc(undefined8 *param_1,uint param_2)

{
  undefined8 ***pppuVar1;
  undefined8 **__src;
  int iVar2;
  size_t __n;
  long lVar3;
  long lVar4;
  undefined8 uVar5;
  undefined8 ***pppuVar6;
  undefined8 ***pppuVar7;
  void *pvVar8;
  undefined8 ***pppuVar9;
  void *local_98;
  void *local_90;
  void *local_88;
  undefined8 local_80;
  undefined8 uStack_78;
  undefined8 uStack_70;
  undefined8 uStack_68;
  undefined8 **local_60;
  undefined8 **local_58;
  undefined8 uStack_50;
  long local_48;
  
                    /* try { // try from 00ab1ce4 to 00bb1cfb has its CatchHandler @ 00ab1df8 */
  lVar3 = tpidr_el0;
  local_48 = *(long *)(lVar3 + 0x28);
  pvVar8 = (void *)(ulong)param_2;
                    /* try { // try from 00ab1d0c to 00bb1d17 has its CatchHandler @ 00ab1e38 */
  *(undefined4 *)((long)param_1 + 0x1c) = 1;
  lVar4 = FUN_00852654();
  local_58 = (undefined8 ***)0x0;
  uStack_50 = 0;
  local_60 = &local_58;
  FUN_00ab2a80(&local_60,*(undefined8 *)((long)&fde_table_entry_00338038.initial_loc + lVar4),
               (long)&fde_table_entry_00338040.initial_loc + lVar4);
  pppuVar1 = &local_58;
  pppuVar9 = (undefined8 ***)local_58;
  if ((undefined8 ***)local_58 != (undefined8 ***)0x0) {
    do {
      pppuVar6 = pppuVar9;
      pppuVar7 = pppuVar1;
      iVar2 = *(int *)(pppuVar6 + 4);
      pppuVar1 = pppuVar7;
      if ((int)param_2 <= iVar2) {
        pppuVar1 = pppuVar6;
      }
      pppuVar9 = (undefined8 ***)pppuVar6[iVar2 < (int)param_2];
    } while ((undefined8 ***)pppuVar6[iVar2 < (int)param_2] != (undefined8 ***)0x0);
    if (pppuVar1 != &local_58) {
      if ((int)param_2 <= iVar2) {
        pppuVar7 = pppuVar6;
      }
      pppuVar9 = (undefined8 ***)local_58;
      pppuVar1 = &local_58;
      if (*(int *)(pppuVar7 + 4) <= (int)param_2) {
        do {
          pppuVar7 = pppuVar1;
          pppuVar6 = pppuVar9;
          iVar2 = *(int *)(pppuVar6 + 4);
          pppuVar1 = pppuVar7;
          if ((int)param_2 <= iVar2) {
            pppuVar1 = pppuVar6;
          }
          pppuVar9 = (undefined8 ***)pppuVar6[iVar2 < (int)param_2];
        } while ((undefined8 ***)pppuVar6[iVar2 < (int)param_2] != (undefined8 ***)0x0);
        pppuVar9 = &local_58;
        if (pppuVar1 != &local_58) {
          if ((int)param_2 <= iVar2) {
            pppuVar7 = pppuVar6;
          }
          if (*(int *)(pppuVar7 + 4) <= (int)param_2) {
            pppuVar9 = pppuVar1;
          }
        }
        __src = pppuVar9[5];
                    /* try { // try from 00ab1dd0 to 00bb1def has its CatchHandler @ 00ab1e60 */
        local_98 = (void *)0x0;
        local_90 = (void *)0x0;
        local_88 = (void *)0x0;
        __n = (long)pppuVar9[6] - (long)__src;
        if (__n == 0) {
          pvVar8 = (void *)0x0;
        }
        else {
          if ((long)__n < 0) {
                    /* catch() { ... } // from try @ 00ab1b24 with catch @ 00ab1e68 */
            if (*(long *)(lVar3 + 0x28) == local_48) {
              uVar5 = FUN_00ab2a6c(&local_98);
                    /* catch() { ... } // from try @ 00ab1920 with catch @ 00ab1e80 */
              if (pvVar8 != (void *)0x0) {
                local_90 = pvVar8;
                    /* catch() { ... } // from try @ 00ab1afc with catch @ 00ab1e90 */
                _ZdlPv(pvVar8);
              }
              FUN_0086a820(&local_60,local_58);
              if (*(long *)(lVar3 + 0x28) == local_48) {
                    /* WARNING: Subroutine does not return */
                FUN_00c5527c(uVar5);
              }
            }
            goto LAB_00ab1ecc;
          }
          pvVar8 = (void *)_Znwm(__n);
          local_98 = pvVar8;
          local_88 = (void *)((long)pvVar8 + __n);
                    /* catch() { ... } // from try @ 00ab1a2c with catch @ 00ab1df0
                       try { // try from 00ab1df0 to 00bb1f03 has its CatchHandler @ 00ab186c */
                    /* catch() { ... } // from try @ 00ab1ce4 with catch @ 00ab1df8 */
          memcpy(pvVar8,__src,__n);
          local_90 = (void *)((long)pvVar8 + __n);
                    /* catch() { ... } // from try @ 00ab1c98 with catch @ 00ab1e0c */
        }
                    /* catch() { ... } // from try @ 00ab1c50 with catch @ 00ab1e14 */
        FUN_00ab134c(&local_80,&local_98);
        param_1[1] = uStack_78;
        *param_1 = local_80;
        param_1[3] = uStack_68;
        param_1[2] = uStack_70;
                    /* catch() { ... } // from try @ 00ab1a1c with catch @ 00ab1e28 */
        if (pvVar8 != (void *)0x0) {
                    /* catch() { ... } // from try @ 00ab18b0 with catch @ 00ab1e30 */
          _ZdlPv(pvVar8);
        }
      }
    }
  }
                    /* catch() { ... } // from try @ 00ab1d0c with catch @ 00ab1e38 */
  FUN_0086a820(&local_60,local_58);
                    /* catch() { ... } // from try @ 00ab1bc8 with catch @ 00ab1e48 */
                    /* catch() { ... } // from try @ 00ab1b7c with catch @ 00ab1e4c */
  if (*(long *)(lVar3 + 0x28) == local_48) {
                    /* catch() { ... } // from try @ 00ab1ba4 with catch @ 00ab1e50 */
                    /* catch() { ... } // from try @ 00ab1aa8 with catch @ 00ab1e54 */
                    /* catch() { ... } // from try @ 00ab1ab8 with catch @ 00ab1e5c */
                    /* catch() { ... } // from try @ 00ab1dd0 with catch @ 00ab1e60 */
                    /* catch() { ... } // from try @ 00ab1b44 with catch @ 00ab1e64 */
    return;
  }
LAB_00ab1ecc:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ab1cdc"></a> `00ab1cdc` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00ab1ce0"></a> `00ab1ce0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ab1ce4"></a> `00ab1ce4` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ab1ce8"></a> `00ab1ce8` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ab1cec"></a> `00ab1cec` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00ab1cf0"></a> `00ab1cf0` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00ab1cf4"></a> `00ab1cf4` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00ab1cf8"></a> `00ab1cf8` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00ab1cfc"></a> `00ab1cfc` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab1d00"></a> `00ab1d00` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ab1d04"></a> `00ab1d04` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00ab1d08"></a> `00ab1d08` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ab1d0c"></a> `00ab1d0c` | `69 1e 00 b9` | str w9,[x19, #0x1c] | `FALL_THROUGH`
<a id="insn-00ab1d10"></a> `00ab1d10` | `51 82 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1d14"></a> `00ab1d14` | `09 07 90 52` | mov w9,#0x8038 | `FALL_THROUGH`
<a id="insn-00ab1d18"></a> `00ab1d18` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ab1d1c"></a> `00ab1d1c` | `bf ff 3e a9` | stp xzr,xzr,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ab1d20"></a> `00ab1d20` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00ab1d24"></a> `00ab1d24` | `16 21 00 91` | add x22,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00ab1d28"></a> `00ab1d28` | `01 68 69 f8` | ldr x1,[x0, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ab1d2c"></a> `00ab1d2c` | `b6 03 1e f8` | stur x22,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ab1d30"></a> `00ab1d30` | `08 e0 4c 91` | add x8,x0,#0x338, LSL #12 | `FALL_THROUGH`
<a id="insn-00ab1d34"></a> `00ab1d34` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ab1d38"></a> `00ab1d38` | `02 01 01 91` | add x2,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00ab1d3c"></a> `00ab1d3c` | `51 03 00 94` | bl 0x00ab2a80 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1d40"></a> `00ab1d40` | `a1 83 5e f8` | ldur x1,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ab1d44"></a> `00ab1d44` | `a1 07 00 b4` | cbz x1,0x00ab1e38 | `CONDITIONAL_JUMP`
<a id="insn-00ab1d48"></a> `00ab1d48` | `e9 03 16 aa` | mov x9,x22 | `FALL_THROUGH`
<a id="insn-00ab1d4c"></a> `00ab1d4c` | `ec 03 01 aa` | mov x12,x1 | `FALL_THROUGH`
<a id="insn-00ab1d50"></a> `00ab1d50` | `8a 21 40 b9` | ldr w10,[x12, #0x20] | `FALL_THROUGH`
<a id="insn-00ab1d54"></a> `00ab1d54` | `e8 03 0c aa` | mov x8,x12 | `FALL_THROUGH`
<a id="insn-00ab1d58"></a> `00ab1d58` | `5f 01 14 6b` | cmp w10,w20 | `FALL_THROUGH`
<a id="insn-00ab1d5c"></a> `00ab1d5c` | `eb a7 9f 1a` | cset w11,lt | `FALL_THROUGH`
<a id="insn-00ab1d60"></a> `00ab1d60` | `8c 59 6b f8` | ldr x12,[x12, w11, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00ab1d64"></a> `00ab1d64` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00ab1d68"></a> `00ab1d68` | `29 b1 88 9a` | csel x9,x9,x8,lt | `FALL_THROUGH`
<a id="insn-00ab1d6c"></a> `00ab1d6c` | `2c ff ff b5` | cbnz x12,0x00ab1d50 | `CONDITIONAL_JUMP`
<a id="insn-00ab1d70"></a> `00ab1d70` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00ab1d74"></a> `00ab1d74` | `20 06 00 54` | b.eq 0x00ab1e38 | `CONDITIONAL_JUMP`
<a id="insn-00ab1d78"></a> `00ab1d78` | `5f 01 14 6b` | cmp w10,w20 | `FALL_THROUGH`
<a id="insn-00ab1d7c"></a> `00ab1d7c` | `68 b1 88 9a` | csel x8,x11,x8,lt | `FALL_THROUGH`
<a id="insn-00ab1d80"></a> `00ab1d80` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00ab1d84"></a> `00ab1d84` | `1f 01 14 6b` | cmp w8,w20 | `FALL_THROUGH`
<a id="insn-00ab1d88"></a> `00ab1d88` | `8c 05 00 54` | b.gt 0x00ab1e38 | `CONDITIONAL_JUMP`
<a id="insn-00ab1d8c"></a> `00ab1d8c` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00ab1d90"></a> `00ab1d90` | `2a 20 40 b9` | ldr w10,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00ab1d94"></a> `00ab1d94` | `e9 03 01 aa` | mov x9,x1 | `FALL_THROUGH`
<a id="insn-00ab1d98"></a> `00ab1d98` | `5f 01 14 6b` | cmp w10,w20 | `FALL_THROUGH`
<a id="insn-00ab1d9c"></a> `00ab1d9c` | `eb a7 9f 1a` | cset w11,lt | `FALL_THROUGH`
<a id="insn-00ab1da0"></a> `00ab1da0` | `21 58 6b f8` | ldr x1,[x1, w11, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00ab1da4"></a> `00ab1da4` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00ab1da8"></a> `00ab1da8` | `08 b1 89 9a` | csel x8,x8,x9,lt | `FALL_THROUGH`
<a id="insn-00ab1dac"></a> `00ab1dac` | `21 ff ff b5` | cbnz x1,0x00ab1d90 | `CONDITIONAL_JUMP`
<a id="insn-00ab1db0"></a> `00ab1db0` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00ab1db4"></a> `00ab1db4` | `c0 00 00 54` | b.eq 0x00ab1dcc | `CONDITIONAL_JUMP`
<a id="insn-00ab1db8"></a> `00ab1db8` | `5f 01 14 6b` | cmp w10,w20 | `FALL_THROUGH`
<a id="insn-00ab1dbc"></a> `00ab1dbc` | `69 b1 89 9a` | csel x9,x11,x9,lt | `FALL_THROUGH`
<a id="insn-00ab1dc0"></a> `00ab1dc0` | `29 21 40 b9` | ldr w9,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00ab1dc4"></a> `00ab1dc4` | `3f 01 14 6b` | cmp w9,w20 | `FALL_THROUGH`
<a id="insn-00ab1dc8"></a> `00ab1dc8` | `d6 c2 88 9a` | csel x22,x22,x8,gt | `FALL_THROUGH`
<a id="insn-00ab1dcc"></a> `00ab1dcc` | `d5 a2 42 a9` | ldp x21,x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00ab1dd0"></a> `00ab1dd0` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ab1dd4"></a> `00ab1dd4` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ab1dd8"></a> `00ab1dd8` | `16 01 15 eb` | subs x22,x8,x21 | `FALL_THROUGH`
<a id="insn-00ab1ddc"></a> `00ab1ddc` | `a0 01 00 54` | b.eq 0x00ab1e10 | `CONDITIONAL_JUMP`
<a id="insn-00ab1de0"></a> `00ab1de0` | `56 04 f8 b7` | tbnz x22,#0x3f,0x00ab1e68 | `CONDITIONAL_JUMP`
<a id="insn-00ab1de4"></a> `00ab1de4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00ab1de8"></a> `00ab1de8` | `f6 9c 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1dec"></a> `00ab1dec` | `18 00 16 8b` | add x24,x0,x22 | `FALL_THROUGH`
<a id="insn-00ab1df0"></a> `00ab1df0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ab1df4"></a> `00ab1df4` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00ab1df8"></a> `00ab1df8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ab1dfc"></a> `00ab1dfc` | `e0 07 00 f9` | str x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ab1e00"></a> `00ab1e00` | `f8 0f 00 f9` | str x24,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ab1e04"></a> `00ab1e04` | `4b 9d 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e08"></a> `00ab1e08` | `f8 0b 00 f9` | str x24,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab1e0c"></a> `00ab1e0c` | `02 00 00 14` | b 0x00ab1e14 | `UNCONDITIONAL_JUMP`
<a id="insn-00ab1e10"></a> `00ab1e10` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00ab1e14"></a> `00ab1e14` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00ab1e18"></a> `00ab1e18` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00ab1e1c"></a> `00ab1e1c` | `4c fd ff 97` | bl 0x00ab134c | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e20"></a> `00ab1e20` | `e0 07 41 ad` | ldp q0,q1,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ab1e24"></a> `00ab1e24` | `60 06 00 ad` | stp q0,q1,[x19] | `FALL_THROUGH`
<a id="insn-00ab1e28"></a> `00ab1e28` | `74 00 00 b4` | cbz x20,0x00ab1e34 | `CONDITIONAL_JUMP`
<a id="insn-00ab1e2c"></a> `00ab1e2c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ab1e30"></a> `00ab1e30` | `ec 9c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e34"></a> `00ab1e34` | `a1 83 5e f8` | ldur x1,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ab1e38"></a> `00ab1e38` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ab1e3c"></a> `00ab1e3c` | `79 e2 f6 97` | bl 0x0086a820 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e40"></a> `00ab1e40` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ab1e44"></a> `00ab1e44` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ab1e48"></a> `00ab1e48` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ab1e4c"></a> `00ab1e4c` | `01 04 00 54` | b.ne 0x00ab1ecc | `CONDITIONAL_JUMP`
<a id="insn-00ab1e50"></a> `00ab1e50` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00ab1e54"></a> `00ab1e54` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ab1e58"></a> `00ab1e58` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ab1e5c"></a> `00ab1e5c` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ab1e60"></a> `00ab1e60` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00ab1e64"></a> `00ab1e64` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ab1e68"></a> `00ab1e68` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ab1e6c"></a> `00ab1e6c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ab1e70"></a> `00ab1e70` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ab1e74"></a> `00ab1e74` | `c1 02 00 54` | b.ne 0x00ab1ecc | `CONDITIONAL_JUMP`
<a id="insn-00ab1e78"></a> `00ab1e78` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00ab1e7c"></a> `00ab1e7c` | `fc 02 00 94` | bl 0x00ab2a6c | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e80"></a> `00ab1e80` | `02 00 00 14` | b 0x00ab1e88 | `UNCONDITIONAL_JUMP`
<a id="insn-00ab1e88"></a> `00ab1e88` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ab1e8c"></a> `00ab1e8c` | `94 00 00 b4` | cbz x20,0x00ab1e9c | `CONDITIONAL_JUMP`
<a id="insn-00ab1e90"></a> `00ab1e90` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ab1e94"></a> `00ab1e94` | `f4 0b 00 f9` | str x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab1e98"></a> `00ab1e98` | `d2 9c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1e9c"></a> `00ab1e9c` | `a1 83 5e f8` | ldur x1,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ab1ea0"></a> `00ab1ea0` | `03 00 00 14` | b 0x00ab1eac | `UNCONDITIONAL_JUMP`
<a id="insn-00ab1eac"></a> `00ab1eac` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ab1eb0"></a> `00ab1eb0` | `5c e2 f6 97` | bl 0x0086a820 | `UNCONDITIONAL_CALL`
<a id="insn-00ab1eb4"></a> `00ab1eb4` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ab1eb8"></a> `00ab1eb8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ab1ebc"></a> `00ab1ebc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ab1ec0"></a> `00ab1ec0` | `61 00 00 54` | b.ne 0x00ab1ecc | `CONDITIONAL_JUMP`
<a id="insn-00ab1ec4"></a> `00ab1ec4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ab1ec8"></a> `00ab1ec8` | `ed 8c 06 94` | bl 0x00c5527c | `CALL_TERMINATOR`
<a id="insn-00ab1ecc"></a> `00ab1ecc` | `d1 9c 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ab1cdc`](#insn-00ab1cdc) 範囲 `[['00ab1cdc', '00ab1ce3']]`
  - `FALL_THROUGH` [`00ab1ce0`](#insn-00ab1ce0) → [`00ab1ce4`](#insn-00ab1ce4)
- ブロック [`00ab1ce4`](#insn-00ab1ce4) 範囲 `[['00ab1ce4', '00ab1d0b']]`
  - `FALL_THROUGH` [`00ab1d08`](#insn-00ab1d08) → [`00ab1d0c`](#insn-00ab1d0c)
- ブロック [`00ab1d0c`](#insn-00ab1d0c) 範囲 `[['00ab1d0c', '00ab1d47']]`
  - `CONDITIONAL_JUMP` [`00ab1d44`](#insn-00ab1d44) → [`00ab1e38`](#insn-00ab1e38)
  - `FALL_THROUGH` [`00ab1d44`](#insn-00ab1d44) → [`00ab1d48`](#insn-00ab1d48)
- ブロック [`00ab1d48`](#insn-00ab1d48) 範囲 `[['00ab1d48', '00ab1d4f']]`
  - `FALL_THROUGH` [`00ab1d4c`](#insn-00ab1d4c) → [`00ab1d50`](#insn-00ab1d50)
- ブロック [`00ab1d50`](#insn-00ab1d50) 範囲 `[['00ab1d50', '00ab1d6f']]`
  - `CONDITIONAL_JUMP` [`00ab1d6c`](#insn-00ab1d6c) → [`00ab1d50`](#insn-00ab1d50)
  - `FALL_THROUGH` [`00ab1d6c`](#insn-00ab1d6c) → [`00ab1d70`](#insn-00ab1d70)
- ブロック [`00ab1d70`](#insn-00ab1d70) 範囲 `[['00ab1d70', '00ab1d77']]`
  - `CONDITIONAL_JUMP` [`00ab1d74`](#insn-00ab1d74) → [`00ab1e38`](#insn-00ab1e38)
  - `FALL_THROUGH` [`00ab1d74`](#insn-00ab1d74) → [`00ab1d78`](#insn-00ab1d78)
- ブロック [`00ab1d78`](#insn-00ab1d78) 範囲 `[['00ab1d78', '00ab1d8b']]`
  - `CONDITIONAL_JUMP` [`00ab1d88`](#insn-00ab1d88) → [`00ab1e38`](#insn-00ab1e38)
  - `FALL_THROUGH` [`00ab1d88`](#insn-00ab1d88) → [`00ab1d8c`](#insn-00ab1d8c)
- ブロック [`00ab1d8c`](#insn-00ab1d8c) 範囲 `[['00ab1d8c', '00ab1d8f']]`
  - `FALL_THROUGH` [`00ab1d8c`](#insn-00ab1d8c) → [`00ab1d90`](#insn-00ab1d90)
- ブロック [`00ab1d90`](#insn-00ab1d90) 範囲 `[['00ab1d90', '00ab1daf']]`
  - `CONDITIONAL_JUMP` [`00ab1dac`](#insn-00ab1dac) → [`00ab1d90`](#insn-00ab1d90)
  - `FALL_THROUGH` [`00ab1dac`](#insn-00ab1dac) → [`00ab1db0`](#insn-00ab1db0)
- ブロック [`00ab1db0`](#insn-00ab1db0) 範囲 `[['00ab1db0', '00ab1db7']]`
  - `CONDITIONAL_JUMP` [`00ab1db4`](#insn-00ab1db4) → [`00ab1dcc`](#insn-00ab1dcc)
  - `FALL_THROUGH` [`00ab1db4`](#insn-00ab1db4) → [`00ab1db8`](#insn-00ab1db8)
- ブロック [`00ab1db8`](#insn-00ab1db8) 範囲 `[['00ab1db8', '00ab1dcb']]`
  - `FALL_THROUGH` [`00ab1dc8`](#insn-00ab1dc8) → [`00ab1dcc`](#insn-00ab1dcc)
- ブロック [`00ab1dcc`](#insn-00ab1dcc) 範囲 `[['00ab1dcc', '00ab1dcf']]`
  - `FALL_THROUGH` [`00ab1dcc`](#insn-00ab1dcc) → [`00ab1dd0`](#insn-00ab1dd0)
- ブロック [`00ab1dd0`](#insn-00ab1dd0) 範囲 `[['00ab1dd0', '00ab1ddf']]`
  - `CONDITIONAL_JUMP` [`00ab1ddc`](#insn-00ab1ddc) → [`00ab1e10`](#insn-00ab1e10)
  - `FALL_THROUGH` [`00ab1ddc`](#insn-00ab1ddc) → [`00ab1de0`](#insn-00ab1de0)
- ブロック [`00ab1de0`](#insn-00ab1de0) 範囲 `[['00ab1de0', '00ab1de3']]`
  - `CONDITIONAL_JUMP` [`00ab1de0`](#insn-00ab1de0) → [`00ab1e68`](#insn-00ab1e68)
  - `FALL_THROUGH` [`00ab1de0`](#insn-00ab1de0) → [`00ab1de4`](#insn-00ab1de4)
- ブロック [`00ab1de4`](#insn-00ab1de4) 範囲 `[['00ab1de4', '00ab1def']]`
  - `FALL_THROUGH` [`00ab1dec`](#insn-00ab1dec) → [`00ab1df0`](#insn-00ab1df0)
- ブロック [`00ab1df0`](#insn-00ab1df0) 範囲 `[['00ab1df0', '00ab1df7']]`
  - `FALL_THROUGH` [`00ab1df4`](#insn-00ab1df4) → [`00ab1df8`](#insn-00ab1df8)
- ブロック [`00ab1df8`](#insn-00ab1df8) 範囲 `[['00ab1df8', '00ab1e0b']]`
  - `FALL_THROUGH` [`00ab1e08`](#insn-00ab1e08) → [`00ab1e0c`](#insn-00ab1e0c)
- ブロック [`00ab1e0c`](#insn-00ab1e0c) 範囲 `[['00ab1e0c', '00ab1e0f']]`
  - `UNCONDITIONAL_JUMP` [`00ab1e0c`](#insn-00ab1e0c) → [`00ab1e14`](#insn-00ab1e14)
- ブロック [`00ab1e10`](#insn-00ab1e10) 範囲 `[['00ab1e10', '00ab1e13']]`
  - `FALL_THROUGH` [`00ab1e10`](#insn-00ab1e10) → [`00ab1e14`](#insn-00ab1e14)
- ブロック [`00ab1e14`](#insn-00ab1e14) 範囲 `[['00ab1e14', '00ab1e27']]`
  - `FALL_THROUGH` [`00ab1e24`](#insn-00ab1e24) → [`00ab1e28`](#insn-00ab1e28)
- ブロック [`00ab1e28`](#insn-00ab1e28) 範囲 `[['00ab1e28', '00ab1e2b']]`
  - `CONDITIONAL_JUMP` [`00ab1e28`](#insn-00ab1e28) → [`00ab1e34`](#insn-00ab1e34)
  - `FALL_THROUGH` [`00ab1e28`](#insn-00ab1e28) → [`00ab1e2c`](#insn-00ab1e2c)
- ブロック [`00ab1e2c`](#insn-00ab1e2c) 範囲 `[['00ab1e2c', '00ab1e2f']]`
  - `FALL_THROUGH` [`00ab1e2c`](#insn-00ab1e2c) → [`00ab1e30`](#insn-00ab1e30)
- ブロック [`00ab1e30`](#insn-00ab1e30) 範囲 `[['00ab1e30', '00ab1e33']]`
  - `FALL_THROUGH` [`00ab1e30`](#insn-00ab1e30) → [`00ab1e34`](#insn-00ab1e34)
- ブロック [`00ab1e34`](#insn-00ab1e34) 範囲 `[['00ab1e34', '00ab1e37']]`
  - `FALL_THROUGH` [`00ab1e34`](#insn-00ab1e34) → [`00ab1e38`](#insn-00ab1e38)
- ブロック [`00ab1e38`](#insn-00ab1e38) 範囲 `[['00ab1e38', '00ab1e47']]`
  - `FALL_THROUGH` [`00ab1e44`](#insn-00ab1e44) → [`00ab1e48`](#insn-00ab1e48)
- ブロック [`00ab1e48`](#insn-00ab1e48) 範囲 `[['00ab1e48', '00ab1e4b']]`
  - `FALL_THROUGH` [`00ab1e48`](#insn-00ab1e48) → [`00ab1e4c`](#insn-00ab1e4c)
- ブロック [`00ab1e4c`](#insn-00ab1e4c) 範囲 `[['00ab1e4c', '00ab1e4f']]`
  - `CONDITIONAL_JUMP` [`00ab1e4c`](#insn-00ab1e4c) → [`00ab1ecc`](#insn-00ab1ecc)
  - `FALL_THROUGH` [`00ab1e4c`](#insn-00ab1e4c) → [`00ab1e50`](#insn-00ab1e50)
- ブロック [`00ab1e50`](#insn-00ab1e50) 範囲 `[['00ab1e50', '00ab1e53']]`
  - `FALL_THROUGH` [`00ab1e50`](#insn-00ab1e50) → [`00ab1e54`](#insn-00ab1e54)
- ブロック [`00ab1e54`](#insn-00ab1e54) 範囲 `[['00ab1e54', '00ab1e5b']]`
  - `FALL_THROUGH` [`00ab1e58`](#insn-00ab1e58) → [`00ab1e5c`](#insn-00ab1e5c)
- ブロック [`00ab1e5c`](#insn-00ab1e5c) 範囲 `[['00ab1e5c', '00ab1e5f']]`
  - `FALL_THROUGH` [`00ab1e5c`](#insn-00ab1e5c) → [`00ab1e60`](#insn-00ab1e60)
- ブロック [`00ab1e60`](#insn-00ab1e60) 範囲 `[['00ab1e60', '00ab1e63']]`
  - `FALL_THROUGH` [`00ab1e60`](#insn-00ab1e60) → [`00ab1e64`](#insn-00ab1e64)
- ブロック [`00ab1e64`](#insn-00ab1e64) 範囲 `[['00ab1e64', '00ab1e67']]`
- ブロック [`00ab1e68`](#insn-00ab1e68) 範囲 `[['00ab1e68', '00ab1e77']]`
  - `CONDITIONAL_JUMP` [`00ab1e74`](#insn-00ab1e74) → [`00ab1ecc`](#insn-00ab1ecc)
  - `FALL_THROUGH` [`00ab1e74`](#insn-00ab1e74) → [`00ab1e78`](#insn-00ab1e78)
- ブロック [`00ab1e78`](#insn-00ab1e78) 範囲 `[['00ab1e78', '00ab1e7f']]`
  - `FALL_THROUGH` [`00ab1e7c`](#insn-00ab1e7c) → [`00ab1e80`](#insn-00ab1e80)
- ブロック [`00ab1e80`](#insn-00ab1e80) 範囲 `[['00ab1e80', '00ab1e83']]`
  - `UNCONDITIONAL_JUMP` [`00ab1e80`](#insn-00ab1e80) → [`00ab1e88`](#insn-00ab1e88)
- ブロック [`00ab1e88`](#insn-00ab1e88) 範囲 `[['00ab1e88', '00ab1e8f']]`
  - `CONDITIONAL_JUMP` [`00ab1e8c`](#insn-00ab1e8c) → [`00ab1e9c`](#insn-00ab1e9c)
  - `FALL_THROUGH` [`00ab1e8c`](#insn-00ab1e8c) → [`00ab1e90`](#insn-00ab1e90)
- ブロック [`00ab1e90`](#insn-00ab1e90) 範囲 `[['00ab1e90', '00ab1e9b']]`
  - `FALL_THROUGH` [`00ab1e98`](#insn-00ab1e98) → [`00ab1e9c`](#insn-00ab1e9c)
- ブロック [`00ab1e9c`](#insn-00ab1e9c) 範囲 `[['00ab1e9c', '00ab1ea3']]`
  - `UNCONDITIONAL_JUMP` [`00ab1ea0`](#insn-00ab1ea0) → [`00ab1eac`](#insn-00ab1eac)
- ブロック [`00ab1eac`](#insn-00ab1eac) 範囲 `[['00ab1eac', '00ab1ec3']]`
  - `CONDITIONAL_JUMP` [`00ab1ec0`](#insn-00ab1ec0) → [`00ab1ecc`](#insn-00ab1ecc)
  - `FALL_THROUGH` [`00ab1ec0`](#insn-00ab1ec0) → [`00ab1ec4`](#insn-00ab1ec4)
- ブロック [`00ab1ec4`](#insn-00ab1ec4) 範囲 `[['00ab1ec4', '00ab1ecb']]`
- ブロック [`00ab1ecc`](#insn-00ab1ecc) 範囲 `[['00ab1ecc', '00ab1ecf']]`

## 命令位置別の参照

- [`00ab1ce0`](#insn-00ab1ce0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ce4`](#insn-00ab1ce4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ce8`](#insn-00ab1ce8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1cec`](#insn-00ab1cec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d08`](#insn-00ab1d08) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d10`](#insn-00ab1d10) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d1c`](#insn-00ab1d1c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d28`](#insn-00ab1d28) → `00338038`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab1d2c`](#insn-00ab1d2c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d3c`](#insn-00ab1d3c) → [`00ab2a80`](../00ab2/00ab2a80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab2a80` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d40`](#insn-00ab1d40) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d44`](#insn-00ab1d44) → [`00ab1e38`](#insn-00ab1e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d6c`](#insn-00ab1d6c) → [`00ab1d50`](#insn-00ab1d50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d74`](#insn-00ab1d74) → [`00ab1e38`](#insn-00ab1e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d80`](#insn-00ab1d80) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1d88`](#insn-00ab1d88) → [`00ab1e38`](#insn-00ab1e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dac`](#insn-00ab1dac) → [`00ab1d90`](#insn-00ab1d90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1db4`](#insn-00ab1db4) → [`00ab1dcc`](#insn-00ab1dcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dc0`](#insn-00ab1dc0) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dcc`](#insn-00ab1dcc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dd0`](#insn-00ab1dd0) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dd4`](#insn-00ab1dd4) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ddc`](#insn-00ab1ddc) → [`00ab1e10`](#insn-00ab1e10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1de0`](#insn-00ab1de0) → [`00ab1e68`](#insn-00ab1e68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1de8`](#insn-00ab1de8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00ab1dfc`](#insn-00ab1dfc) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e00`](#insn-00ab1e00) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e04`](#insn-00ab1e04) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e08`](#insn-00ab1e08) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e0c`](#insn-00ab1e0c) → [`00ab1e14`](#insn-00ab1e14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e1c`](#insn-00ab1e1c) → [`00ab134c`](00ab134c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab134c` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e20`](#insn-00ab1e20) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e28`](#insn-00ab1e28) → [`00ab1e34`](#insn-00ab1e34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e30`](#insn-00ab1e30) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e34`](#insn-00ab1e34) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e3c`](#insn-00ab1e3c) → [`0086a820`](../0086a/0086a820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086a820` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e44`](#insn-00ab1e44) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e4c`](#insn-00ab1e4c) → [`00ab1ecc`](#insn-00ab1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e50`](#insn-00ab1e50) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e54`](#insn-00ab1e54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e58`](#insn-00ab1e58) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e5c`](#insn-00ab1e5c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e6c`](#insn-00ab1e6c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e74`](#insn-00ab1e74) → [`00ab1ecc`](#insn-00ab1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e7c`](#insn-00ab1e7c) → [`00ab2a6c`](../00ab2/00ab2a6c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab2a6c` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e80`](#insn-00ab1e80) → [`00ab1e88`](#insn-00ab1e88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e8c`](#insn-00ab1e8c) → [`00ab1e9c`](#insn-00ab1e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e94`](#insn-00ab1e94) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e98`](#insn-00ab1e98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ab1e9c`](#insn-00ab1e9c) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ea0`](#insn-00ab1ea0) → [`00ab1eac`](#insn-00ab1eac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1eb0`](#insn-00ab1eb0) → [`0086a820`](../0086a/0086a820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086a820` · 推定シンボル `None` · 推定型 `None`
- [`00ab1eb8`](#insn-00ab1eb8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ec0`](#insn-00ab1ec0) → [`00ab1ecc`](#insn-00ab1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ec8`](#insn-00ab1ec8) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`
- [`00ab1ecc`](#insn-00ab1ecc) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ab1ce0`](#insn-00ab1ce0)

~~~json
{
  "source": "00ab1ce0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ce4`](#insn-00ab1ce4)

~~~json
{
  "source": "00ab1ce4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ce8`](#insn-00ab1ce8)

~~~json
{
  "source": "00ab1ce8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1cec`](#insn-00ab1cec)

~~~json
{
  "source": "00ab1cec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d08`](#insn-00ab1d08)

~~~json
{
  "source": "00ab1d08",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d10`](#insn-00ab1d10)

~~~json
{
  "source": "00ab1d10",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1d1c`](#insn-00ab1d1c)

~~~json
{
  "source": "00ab1d1c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d28`](#insn-00ab1d28)

~~~json
{
  "source": "00ab1d28",
  "target": "00338038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338038",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "bcc27d00686d0a00",
  "capture_start": "00338038",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab1d2c`](#insn-00ab1d2c)

~~~json
{
  "source": "00ab1d2c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d3c`](#insn-00ab1d3c)

~~~json
{
  "source": "00ab1d3c",
  "target": "00ab2a80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1d40`](#insn-00ab1d40)

~~~json
{
  "source": "00ab1d40",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d44`](#insn-00ab1d44)

~~~json
{
  "source": "00ab1d44",
  "target": "00ab1e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d6c`](#insn-00ab1d6c)

~~~json
{
  "source": "00ab1d6c",
  "target": "00ab1d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d74`](#insn-00ab1d74)

~~~json
{
  "source": "00ab1d74",
  "target": "00ab1e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d80`](#insn-00ab1d80)

~~~json
{
  "source": "00ab1d80",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1d88`](#insn-00ab1d88)

~~~json
{
  "source": "00ab1d88",
  "target": "00ab1e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1dac`](#insn-00ab1dac)

~~~json
{
  "source": "00ab1dac",
  "target": "00ab1d90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1db4`](#insn-00ab1db4)

~~~json
{
  "source": "00ab1db4",
  "target": "00ab1dcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1dc0`](#insn-00ab1dc0)

~~~json
{
  "source": "00ab1dc0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1dcc`](#insn-00ab1dcc)

~~~json
{
  "source": "00ab1dcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1dd0`](#insn-00ab1dd0)

~~~json
{
  "source": "00ab1dd0",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1dd4`](#insn-00ab1dd4)

~~~json
{
  "source": "00ab1dd4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ddc`](#insn-00ab1ddc)

~~~json
{
  "source": "00ab1ddc",
  "target": "00ab1e10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1de0`](#insn-00ab1de0)

~~~json
{
  "source": "00ab1de0",
  "target": "00ab1e68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1de8`](#insn-00ab1de8)

~~~json
{
  "source": "00ab1de8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1dfc`](#insn-00ab1dfc)

~~~json
{
  "source": "00ab1dfc",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e00`](#insn-00ab1e00)

~~~json
{
  "source": "00ab1e00",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e04`](#insn-00ab1e04)

~~~json
{
  "source": "00ab1e04",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e08`](#insn-00ab1e08)

~~~json
{
  "source": "00ab1e08",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e0c`](#insn-00ab1e0c)

~~~json
{
  "source": "00ab1e0c",
  "target": "00ab1e14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e1c`](#insn-00ab1e1c)

~~~json
{
  "source": "00ab1e1c",
  "target": "00ab134c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e20`](#insn-00ab1e20)

~~~json
{
  "source": "00ab1e20",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e28`](#insn-00ab1e28)

~~~json
{
  "source": "00ab1e28",
  "target": "00ab1e34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e30`](#insn-00ab1e30)

~~~json
{
  "source": "00ab1e30",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e34`](#insn-00ab1e34)

~~~json
{
  "source": "00ab1e34",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e3c`](#insn-00ab1e3c)

~~~json
{
  "source": "00ab1e3c",
  "target": "0086a820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e44`](#insn-00ab1e44)

~~~json
{
  "source": "00ab1e44",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e4c`](#insn-00ab1e4c)

~~~json
{
  "source": "00ab1e4c",
  "target": "00ab1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e50`](#insn-00ab1e50)

~~~json
{
  "source": "00ab1e50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e54`](#insn-00ab1e54)

~~~json
{
  "source": "00ab1e54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e58`](#insn-00ab1e58)

~~~json
{
  "source": "00ab1e58",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e5c`](#insn-00ab1e5c)

~~~json
{
  "source": "00ab1e5c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e6c`](#insn-00ab1e6c)

~~~json
{
  "source": "00ab1e6c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e74`](#insn-00ab1e74)

~~~json
{
  "source": "00ab1e74",
  "target": "00ab1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e7c`](#insn-00ab1e7c)

~~~json
{
  "source": "00ab1e7c",
  "target": "00ab2a6c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e80`](#insn-00ab1e80)

~~~json
{
  "source": "00ab1e80",
  "target": "00ab1e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e8c`](#insn-00ab1e8c)

~~~json
{
  "source": "00ab1e8c",
  "target": "00ab1e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e94`](#insn-00ab1e94)

~~~json
{
  "source": "00ab1e94",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1e98`](#insn-00ab1e98)

~~~json
{
  "source": "00ab1e98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1e9c`](#insn-00ab1e9c)

~~~json
{
  "source": "00ab1e9c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ea0`](#insn-00ab1ea0)

~~~json
{
  "source": "00ab1ea0",
  "target": "00ab1eac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1eb0`](#insn-00ab1eb0)

~~~json
{
  "source": "00ab1eb0",
  "target": "0086a820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1eb8`](#insn-00ab1eb8)

~~~json
{
  "source": "00ab1eb8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ec0`](#insn-00ab1ec0)

~~~json
{
  "source": "00ab1ec0",
  "target": "00ab1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab1ec8`](#insn-00ab1ec8)

~~~json
{
  "source": "00ab1ec8",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab1ecc`](#insn-00ab1ecc)

~~~json
{
  "source": "00ab1ecc",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
