# 005dfbcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `005dfbbc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005df/005dfbbc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0024.md#compare-7d97fefe034e4a7e1af537ad5a6e3077)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005dfbcc",
  "name": "FUN_005dfbcc",
  "size": 1276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "75c14542ae1b776b8e00b9932b8e33659498bb7237ac6eb80f864415e8f0a0ee",
  "source_text_sha256": "75c14542ae1b776b8e00b9932b8e33659498bb7237ac6eb80f864415e8f0a0ee",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005dfbcc",
        "005e00c7"
      ]
    ],
    "bytes_sha256": "b9118fd245bd9353e8467b37b85da9f530304923f849d96aeea8291e1fcad67a",
    "instruction_count": 319,
    "instruction_bytes": 1276,
    "body_bytes": 1276,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005ddea0](../005dd/005ddea0.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [0046cd34](../0046c/0046cd34.md)
- [0046cdf4](../0046c/0046cdf4.md)
- [0046f174](../0046f/0046f174.md)
- [005df9cc](../005df/005df9cc.md)
- [005dfad0](../005df/005dfad0.md)
- [00852654](../00852/00852654.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59940](../00c59/00c59940.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7970 bytes

~~~c

void FUN_005dfbcc(ulong param_1,int *param_2,int param_3,undefined4 param_4)

{
  int iVar1;
  long lVar2;
  int iVar3;
  int iVar4;
  long lVar5;
  undefined8 *puVar6;
  int *piVar7;
  undefined8 *puVar8;
  int *piVar9;
  int *piVar10;
  float fVar11;
  float fVar12;
  undefined1 uStack_91;
  int *local_90;
  undefined8 local_88;
  undefined8 *local_80 [3];
  long local_68;
  
                    /* try { // try from 005dfbdc to 006dfbe7 has its CatchHandler @ 005e0134 */
                    /* try { // try from 005dfbe8 to 006dfc1b has its CatchHandler @ 005dfa4c */
  lVar2 = tpidr_el0;
  local_68 = *(long *)(lVar2 + 0x28);
  fVar11 = (float)param_1;
  switch(param_4) {
  case 1:
                    /* try { // try from 005dfc1c to 006dfc23 has its CatchHandler @ 005e012c */
                    /* try { // try from 005dfc24 to 006dfc33 has its CatchHandler @ 005e0128 */
    param_1 = (ulong)(uint)(fVar11 * 960.0);
    break;
  case 2:
                    /* try { // try from 005dfde0 to 006dfdeb has its CatchHandler @ 005e011c */
    param_1 = (ulong)(uint)(fVar11 + (float)*param_2 / -10.0);
    break;
  case 3:
    lVar5 = FUN_00852654();
    fVar12 = (float)(*param_2 + *(int *)(lVar5 + 0x9f690)) / 10.0;
    goto LAB_005e0090;
  case 4:
    lVar5 = FUN_00852654();
    iVar4 = *(int *)((long)&fde_table_entry_003339e8.initial_loc + lVar5);
    if (iVar4 < 0) {
      iVar4 = iVar4 + 1;
    }
    lVar5 = FUN_00852654();
                    /* try { // try from 005dfd70 to 006dfd83 has its CatchHandler @ 005e0124 */
    iVar1 = 0;
    if (*(int *)(lVar5 + 0x846b4) != 0) {
      iVar1 = ((iVar4 >> 1) * 100 + 50000) / *(int *)(lVar5 + 0x846b4);
    }
    fVar12 = (float)((param_2[1] - iVar1) + 0x1e0);
    goto LAB_005e0090;
  case 5:
    lVar5 = FUN_00852654();
    iVar4 = *(int *)((long)&fde_table_entry_003339e8.initial_loc + lVar5);
    FUN_00852654();
    iVar3 = FUN_0046cdf4();
                    /* try { // try from 005dfc94 to 006dfc9f has its CatchHandler @ 005e0120 */
    lVar5 = FUN_00852654();
    iVar1 = 0;
    if (*(int *)(lVar5 + 0x846b4) != 0) {
      iVar1 = (iVar3 * 100 + -52000) / *(int *)(lVar5 + 0x846b4);
    }
    fVar12 = (float)((iVar1 - iVar4) + 0x208);
    goto LAB_005e0090;
  case 7:
    FUN_00852654();
    iVar4 = FUN_0046cd34();
    goto LAB_005dfdf4;
  case 9:
    FUN_00852654();
    iVar4 = FUN_0046cdf4();
LAB_005dfdf4:
    fVar12 = (float)iVar4;
    goto LAB_005e0090;
  case 0xb:
    param_1 = (ulong)(uint)(fVar11 + 1.0);
    break;
  case 0xc:
    param_1 = (ulong)(uint)(fVar11 + 2.0);
    break;
  case 0xd:
    param_1 = (ulong)(uint)(fVar11 / 30.0);
    break;
  case 0xf:
                    /* try { // try from 005dfd24 to 006dfd67 has its CatchHandler @ 005e0138 */
    param_1 = (ulong)(uint)(fVar11 * 255.0);
  case 0xe:
    param_1 = (ulong)(uint)((float)param_1 / 100.0);
    break;
  case 0x10:
    if (DAT_00ca5cb8 == 0) {
      lVar5 = 0;
    }
    else {
      lVar5 = __dynamic_cast(DAT_00ca5cb8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c67188,
                             &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c72ca8,0);
    }
    piVar9 = *(int **)(param_2 + 0x1c);
    piVar7 = param_2 + 0x1c;
    while (piVar10 = piVar7, piVar9 != (int *)0x0) {
      while (local_90 = piVar9, piVar7 = local_90, local_90[8] <= param_3) {
        if (param_3 <= local_90[8]) goto LAB_005e0000;
        piVar9 = *(int **)(local_90 + 2);
        if (*(int **)(local_90 + 2) == (int *)0x0) {
          piVar10 = local_90 + 2;
          goto LAB_005dff9c;
        }
      }
      piVar9 = *(int **)local_90;
                    /* try { // try from 005dff78 to 006e00af has its CatchHandler @ 005e013c */
    }
LAB_005dff9c:
    local_90 = (int *)_Znwm(0x40);
    local_90[8] = param_3;
    local_90[0xc] = 0;
    local_90[0xd] = 0;
    local_90[0xe] = 0;
    local_90[0xf] = 0;
    local_90[10] = 0;
    local_90[0xb] = 0;
    local_90[0] = 0;
    local_90[1] = 0;
    local_90[2] = 0;
    local_90[3] = 0;
    *(int **)(local_90 + 4) = piVar7;
    *(int **)piVar10 = local_90;
    piVar7 = local_90;
    if (**(long **)(param_2 + 0x1a) != 0) {
      *(long *)(param_2 + 0x1a) = **(long **)(param_2 + 0x1a);
      piVar7 = *(int **)piVar10;
    }
    FUN_0043bf14(*(undefined8 *)(param_2 + 0x1c),piVar7);
    *(long *)(param_2 + 0x1e) = *(long *)(param_2 + 0x1e) + 1;
LAB_005e0000:
    local_90 = local_90 + 10;
    puVar6 = (undefined8 *)FUN_005df9cc(lVar5 + 0x162a0,&local_88);
    puVar8 = (undefined8 *)*puVar6;
    if ((undefined8 *)*puVar6 == (undefined8 *)0x0) {
      FUN_005dfad0(local_80,lVar5 + 0x162a0,&DAT_002c8785,&local_90,&uStack_91);
      *local_80[0] = 0;
      local_80[0][1] = 0;
      local_80[0][2] = local_88;
      *puVar6 = local_80[0];
      puVar8 = local_80[0];
      if (**(long **)(lVar5 + 0x162a0) != 0) {
        *(long *)(lVar5 + 0x162a0) = **(long **)(lVar5 + 0x162a0);
        puVar8 = (undefined8 *)*puVar6;
      }
      FUN_0043bf14(*(undefined8 *)(lVar5 + 0x162a8),puVar8);
      *(long *)(lVar5 + 0x162b0) = *(long *)(lVar5 + 0x162b0) + 1;
      puVar8 = local_80[0];
    }
    goto LAB_005e0080;
  case 0x11:
    if (DAT_00ca5cb8 == 0) {
      lVar5 = 0;
    }
    else {
      lVar5 = __dynamic_cast(DAT_00ca5cb8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c67188,
                             &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c72ca8,0);
    }
    piVar9 = *(int **)(param_2 + 0x1c);
    piVar7 = param_2 + 0x1c;
    while (piVar10 = piVar7, piVar9 != (int *)0x0) {
      while (local_90 = piVar9, piVar7 = local_90, local_90[8] <= param_3) {
        if (param_3 <= local_90[8]) goto LAB_005dfed4;
        piVar9 = *(int **)(local_90 + 2);
        if (*(int **)(local_90 + 2) == (int *)0x0) {
          piVar10 = local_90 + 2;
          goto LAB_005dfe70;
        }
      }
      piVar9 = *(int **)local_90;
    }
LAB_005dfe70:
                    /* try { // try from 005dfe70 to 006dfeb7 has its CatchHandler @ 005e0138 */
    local_90 = (int *)_Znwm(0x40);
    local_90[8] = param_3;
    local_90[0xc] = 0;
    local_90[0xd] = 0;
    local_90[0xe] = 0;
    local_90[0xf] = 0;
    local_90[10] = 0;
    local_90[0xb] = 0;
    local_90[0] = 0;
    local_90[1] = 0;
    local_90[2] = 0;
    local_90[3] = 0;
    *(int **)(local_90 + 4) = piVar7;
    *(int **)piVar10 = local_90;
    piVar7 = local_90;
    if (**(long **)(param_2 + 0x1a) != 0) {
      *(long *)(param_2 + 0x1a) = **(long **)(param_2 + 0x1a);
      piVar7 = *(int **)piVar10;
    }
    FUN_0043bf14(*(undefined8 *)(param_2 + 0x1c),piVar7);
    *(long *)(param_2 + 0x1e) = *(long *)(param_2 + 0x1e) + 1;
LAB_005dfed4:
    local_90 = local_90 + 10;
    puVar6 = (undefined8 *)FUN_005df9cc(lVar5 + 0x162a0,&local_88);
    puVar8 = (undefined8 *)*puVar6;
    if ((undefined8 *)*puVar6 == (undefined8 *)0x0) {
                    /* try { // try from 005dfef0 to 006dfefb has its CatchHandler @ 005e0118 */
      FUN_005dfad0(local_80,lVar5 + 0x162a0,&DAT_002c8785,&local_90,&uStack_91);
      *local_80[0] = 0;
      local_80[0][1] = 0;
      local_80[0][2] = local_88;
                    /* try { // try from 005dff20 to 006dff2b has its CatchHandler @ 005e0114 */
      *puVar6 = local_80[0];
      puVar8 = local_80[0];
      if (**(long **)(lVar5 + 0x162a0) != 0) {
        *(long *)(lVar5 + 0x162a0) = **(long **)(lVar5 + 0x162a0);
        puVar8 = (undefined8 *)*puVar6;
      }
      FUN_0043bf14(*(undefined8 *)(lVar5 + 0x162a8),puVar8);
      *(long *)(lVar5 + 0x162b0) = *(long *)(lVar5 + 0x162b0) + 1;
      puVar8 = local_80[0];
    }
LAB_005e0080:
    iVar4 = FUN_0046f174(puVar8 + 7);
    fVar12 = (float)iVar4;
LAB_005e0090:
    param_1 = (ulong)(uint)(fVar12 + fVar11);
  }
  if (*(long *)(lVar2 + 0x28) == local_68) {
                    /* try { // try from 005e00b0 to 006e016b has its CatchHandler @ 005dfa4c */
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(param_1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005dfbcc"></a> `005dfbcc` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-005dfbd0"></a> `005dfbd0` | `e8 23 00 fd` | str d8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005dfbd4"></a> `005dfbd4` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005dfbd8"></a> `005dfbd8` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005dfbdc"></a> `005dfbdc` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005dfbe0"></a> `005dfbe0` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-005dfbe4"></a> `005dfbe4` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-005dfbe8"></a> `005dfbe8` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-005dfbec"></a> `005dfbec` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005dfbf0"></a> `005dfbf0` | `48 04 00 51` | sub w8,w2,#0x1 | `FALL_THROUGH`
<a id="insn-005dfbf4"></a> `005dfbf4` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-005dfbf8"></a> `005dfbf8` | `1f 41 00 71` | cmp w8,#0x10 | `FALL_THROUGH`
<a id="insn-005dfbfc"></a> `005dfbfc` | `a9 83 1e f8` | stur x9,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005dfc00"></a> `005dfc00` | `a8 24 00 54` | b.hi 0x005e0094 | `CONDITIONAL_JUMP`
<a id="insn-005dfc04"></a> `005dfc04` | `c9 e7 ff b0` | adrp x9,0x2d8000 | `FALL_THROUGH`
<a id="insn-005dfc08"></a> `005dfc08` | `29 51 1a 91` | add x9,x9,#0x694 | `FALL_THROUGH`
<a id="insn-005dfc0c"></a> `005dfc0c` | `8a 00 00 10` | adr x10,0x5dfc1c | `FALL_THROUGH`
<a id="insn-005dfc10"></a> `005dfc10` | `2b 79 68 78` | ldrh w11,[x9, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-005dfc14"></a> `005dfc14` | `4a 09 0b 8b` | add x10,x10,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-005dfc18"></a> `005dfc18` | `40 01 1f d6` | br x10 | `COMPUTED_JUMP`
<a id="insn-005dfc1c"></a> `005dfc1c` | `08 8e a8 52` | mov w8,#0x44700000 | `FALL_THROUGH`
<a id="insn-005dfc20"></a> `005dfc20` | `01 01 27 1e` | fmov s1,w8 | `FALL_THROUGH`
<a id="insn-005dfc24"></a> `005dfc24` | `00 08 21 1e` | fmul s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfc28"></a> `005dfc28` | `1b 01 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfc2c"></a> `005dfc2c` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfc30"></a> `005dfc30` | `28 36 00 d0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-005dfc34"></a> `005dfc34` | `08 5d 46 f9` | ldr x8,[x8, #0xcb8] | `FALL_THROUGH`
<a id="insn-005dfc38"></a> `005dfc38` | `68 0f 00 b4` | cbz x8,0x005dfe24 | `CONDITIONAL_JUMP`
<a id="insn-005dfc3c"></a> `005dfc3c` | `49 34 00 90` | adrp x9,0xc67000 | `FALL_THROUGH`
<a id="insn-005dfc40"></a> `005dfc40` | `29 21 06 91` | add x9,x9,#0x188 | `FALL_THROUGH`
<a id="insn-005dfc44"></a> `005dfc44` | `82 34 00 f0` | adrp x2,0xc72000 | `FALL_THROUGH`
<a id="insn-005dfc48"></a> `005dfc48` | `42 a0 32 91` | add x2,x2,#0xca8 | `FALL_THROUGH`
<a id="insn-005dfc4c"></a> `005dfc4c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005dfc50"></a> `005dfc50` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-005dfc54"></a> `005dfc54` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-005dfc58"></a> `005dfc58` | `e1 03 09 aa` | mov x1,x9 | `FALL_THROUGH`
<a id="insn-005dfc5c"></a> `005dfc5c` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-005dfc60"></a> `005dfc60` | `38 e7 19 94` | bl 0x00c59940 | `UNCONDITIONAL_CALL`
<a id="insn-005dfc64"></a> `005dfc64` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-005dfc68"></a> `005dfc68` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005dfc6c"></a> `005dfc6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-005dfc70"></a> `005dfc70` | `6e 00 00 14` | b 0x005dfe28 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfc74"></a> `005dfc74` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfc78"></a> `005dfc78` | `77 ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfc7c"></a> `005dfc7c` | `08 3d 87 52` | mov w8,#0x39e8 | `FALL_THROUGH`
<a id="insn-005dfc80"></a> `005dfc80` | `68 06 a0 72` | movk w8,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfc84"></a> `005dfc84` | `13 68 68 b8` | ldr w19,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dfc88"></a> `005dfc88` | `73 ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfc8c"></a> `005dfc8c` | `5a 34 fa 97` | bl 0x0046cdf4 | `UNCONDITIONAL_CALL`
<a id="insn-005dfc90"></a> `005dfc90` | `88 0c 80 52` | mov w8,#0x64 | `FALL_THROUGH`
<a id="insn-005dfc94"></a> `005dfc94` | `e9 63 99 12` | mov w9,#0xffff34e0 | `FALL_THROUGH`
<a id="insn-005dfc98"></a> `005dfc98` | `14 24 08 1b` | madd w20,w0,w8,w9 | `FALL_THROUGH`
<a id="insn-005dfc9c"></a> `005dfc9c` | `6e ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfca0"></a> `005dfca0` | `88 d6 88 52` | mov w8,#0x46b4 | `FALL_THROUGH`
<a id="insn-005dfca4"></a> `005dfca4` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-005dfca8"></a> `005dfca8` | `08 01 a0 72` | movk w8,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfcac"></a> `005dfcac` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dfcb0"></a> `005dfcb0` | `88 0e c8 1a` | sdiv w8,w20,w8 | `FALL_THROUGH`
<a id="insn-005dfcb4"></a> `005dfcb4` | `08 01 13 4b` | sub w8,w8,w19 | `FALL_THROUGH`
<a id="insn-005dfcb8"></a> `005dfcb8` | `08 21 08 11` | add w8,w8,#0x208 | `FALL_THROUGH`
<a id="insn-005dfcbc"></a> `005dfcbc` | `01 01 22 1e` | scvtf s1,w8 | `FALL_THROUGH`
<a id="insn-005dfcc0"></a> `005dfcc0` | `f4 00 00 14` | b 0x005e0090 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfcc4"></a> `005dfcc4` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfcc8"></a> `005dfcc8` | `28 36 00 d0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-005dfccc"></a> `005dfccc` | `08 5d 46 f9` | ldr x8,[x8, #0xcb8] | `FALL_THROUGH`
<a id="insn-005dfcd0"></a> `005dfcd0` | `08 14 00 b4` | cbz x8,0x005dff50 | `CONDITIONAL_JUMP`
<a id="insn-005dfcd4"></a> `005dfcd4` | `49 34 00 90` | adrp x9,0xc67000 | `FALL_THROUGH`
<a id="insn-005dfcd8"></a> `005dfcd8` | `29 21 06 91` | add x9,x9,#0x188 | `FALL_THROUGH`
<a id="insn-005dfcdc"></a> `005dfcdc` | `82 34 00 f0` | adrp x2,0xc72000 | `FALL_THROUGH`
<a id="insn-005dfce0"></a> `005dfce0` | `42 a0 32 91` | add x2,x2,#0xca8 | `FALL_THROUGH`
<a id="insn-005dfce4"></a> `005dfce4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005dfce8"></a> `005dfce8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-005dfcec"></a> `005dfcec` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-005dfcf0"></a> `005dfcf0` | `e1 03 09 aa` | mov x1,x9 | `FALL_THROUGH`
<a id="insn-005dfcf4"></a> `005dfcf4` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-005dfcf8"></a> `005dfcf8` | `12 e7 19 94` | bl 0x00c59940 | `UNCONDITIONAL_CALL`
<a id="insn-005dfcfc"></a> `005dfcfc` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-005dfd00"></a> `005dfd00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005dfd04"></a> `005dfd04` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-005dfd08"></a> `005dfd08` | `93 00 00 14` | b 0x005dff54 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfd0c"></a> `005dfd0c` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfd10"></a> `005dfd10` | `51 ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfd14"></a> `005dfd14` | `08 34 fa 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-005dfd18"></a> `005dfd18` | `37 00 00 14` | b 0x005dfdf4 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfd1c"></a> `005dfd1c` | `e8 6f a8 52` | mov w8,#0x437f0000 | `FALL_THROUGH`
<a id="insn-005dfd20"></a> `005dfd20` | `01 01 27 1e` | fmov s1,w8 | `FALL_THROUGH`
<a id="insn-005dfd24"></a> `005dfd24` | `00 08 21 1e` | fmul s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfd28"></a> `005dfd28` | `08 59 a8 52` | mov w8,#0x42c80000 | `FALL_THROUGH`
<a id="insn-005dfd2c"></a> `005dfd2c` | `01 01 27 1e` | fmov s1,w8 | `FALL_THROUGH`
<a id="insn-005dfd30"></a> `005dfd30` | `00 18 21 1e` | fdiv s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfd34"></a> `005dfd34` | `d8 00 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfd38"></a> `005dfd38` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfd3c"></a> `005dfd3c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005dfd40"></a> `005dfd40` | `45 ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfd44"></a> `005dfd44` | `08 3d 87 52` | mov w8,#0x39e8 | `FALL_THROUGH`
<a id="insn-005dfd48"></a> `005dfd48` | `89 0c 80 52` | mov w9,#0x64 | `FALL_THROUGH`
<a id="insn-005dfd4c"></a> `005dfd4c` | `0a 6a 98 52` | mov w10,#0xc350 | `FALL_THROUGH`
<a id="insn-005dfd50"></a> `005dfd50` | `68 06 a0 72` | movk w8,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfd54"></a> `005dfd54` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dfd58"></a> `005dfd58` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-005dfd5c"></a> `005dfd5c` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-005dfd60"></a> `005dfd60` | `08 7d 01 13` | asr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-005dfd64"></a> `005dfd64` | `14 29 09 1b` | madd w20,w8,w9,w10 | `FALL_THROUGH`
<a id="insn-005dfd68"></a> `005dfd68` | `3b ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfd6c"></a> `005dfd6c` | `88 d6 88 52` | mov w8,#0x46b4 | `FALL_THROUGH`
<a id="insn-005dfd70"></a> `005dfd70` | `69 06 40 b9` | ldr w9,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-005dfd74"></a> `005dfd74` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-005dfd78"></a> `005dfd78` | `08 01 a0 72` | movk w8,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfd7c"></a> `005dfd7c` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dfd80"></a> `005dfd80` | `88 0e c8 1a` | sdiv w8,w20,w8 | `FALL_THROUGH`
<a id="insn-005dfd84"></a> `005dfd84` | `28 01 08 4b` | sub w8,w9,w8 | `FALL_THROUGH`
<a id="insn-005dfd88"></a> `005dfd88` | `08 81 07 11` | add w8,w8,#0x1e0 | `FALL_THROUGH`
<a id="insn-005dfd8c"></a> `005dfd8c` | `01 01 22 1e` | scvtf s1,w8 | `FALL_THROUGH`
<a id="insn-005dfd90"></a> `005dfd90` | `c0 00 00 14` | b 0x005e0090 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfd94"></a> `005dfd94` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfd98"></a> `005dfd98` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005dfd9c"></a> `005dfd9c` | `2e ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfda0"></a> `005dfda0` | `08 d2 9e 52` | mov w8,#0xf690 | `FALL_THROUGH`
<a id="insn-005dfda4"></a> `005dfda4` | `69 02 40 b9` | ldr w9,[x19] | `FALL_THROUGH`
<a id="insn-005dfda8"></a> `005dfda8` | `02 90 24 1e` | fmov s2,0x41200000 | `FALL_THROUGH`
<a id="insn-005dfdac"></a> `005dfdac` | `28 01 a0 72` | movk w8,#0x9, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfdb0"></a> `005dfdb0` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-005dfdb4"></a> `005dfdb4` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dfdb8"></a> `005dfdb8` | `28 01 08 0b` | add w8,w9,w8 | `FALL_THROUGH`
<a id="insn-005dfdbc"></a> `005dfdbc` | `01 01 22 1e` | scvtf s1,w8 | `FALL_THROUGH`
<a id="insn-005dfdc0"></a> `005dfdc0` | `21 18 22 1e` | fdiv s1,s1,s2 | `FALL_THROUGH`
<a id="insn-005dfdc4"></a> `005dfdc4` | `b3 00 00 14` | b 0x005e0090 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfdc8"></a> `005dfdc8` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-005dfdcc"></a> `005dfdcc` | `02 90 74 1e` | fmov d2,-0x3fdc000000000000 | `FALL_THROUGH`
<a id="insn-005dfdd0"></a> `005dfdd0` | `00 c0 22 1e` | fcvt d0,s0 | `FALL_THROUGH`
<a id="insn-005dfdd4"></a> `005dfdd4` | `01 01 62 1e` | scvtf d1,w8 | `FALL_THROUGH`
<a id="insn-005dfdd8"></a> `005dfdd8` | `21 18 62 1e` | fdiv d1,d1,d2 | `FALL_THROUGH`
<a id="insn-005dfddc"></a> `005dfddc` | `00 28 61 1e` | fadd d0,d0,d1 | `FALL_THROUGH`
<a id="insn-005dfde0"></a> `005dfde0` | `00 40 62 1e` | fcvt s0,d0 | `FALL_THROUGH`
<a id="insn-005dfde4"></a> `005dfde4` | `ac 00 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfde8"></a> `005dfde8` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-005dfdec"></a> `005dfdec` | `1a ca 09 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-005dfdf0"></a> `005dfdf0` | `01 34 fa 97` | bl 0x0046cdf4 | `UNCONDITIONAL_CALL`
<a id="insn-005dfdf4"></a> `005dfdf4` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-005dfdf8"></a> `005dfdf8` | `01 00 22 1e` | scvtf s1,w0 | `FALL_THROUGH`
<a id="insn-005dfdfc"></a> `005dfdfc` | `a5 00 00 14` | b 0x005e0090 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfe00"></a> `005dfe00` | `01 10 2e 1e` | fmov s1,0x3f800000 | `FALL_THROUGH`
<a id="insn-005dfe04"></a> `005dfe04` | `00 28 21 1e` | fadd s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfe08"></a> `005dfe08` | `a3 00 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfe0c"></a> `005dfe0c` | `01 d0 27 1e` | fmov s1,0x41f00000 | `FALL_THROUGH`
<a id="insn-005dfe10"></a> `005dfe10` | `00 18 21 1e` | fdiv s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfe14"></a> `005dfe14` | `a0 00 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfe18"></a> `005dfe18` | `01 10 20 1e` | fmov s1,0x40000000 | `FALL_THROUGH`
<a id="insn-005dfe1c"></a> `005dfe1c` | `00 28 21 1e` | fadd s0,s0,s1 | `FALL_THROUGH`
<a id="insn-005dfe20"></a> `005dfe20` | `9d 00 00 14` | b 0x005e0094 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfe24"></a> `005dfe24` | `f3 03 1f aa` | mov x19,xzr | `FALL_THROUGH`
<a id="insn-005dfe28"></a> `005dfe28` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-005dfe2c"></a> `005dfe2c` | `16 54 8c 52` | mov w22,#0x62a0 | `FALL_THROUGH`
<a id="insn-005dfe30"></a> `005dfe30` | `e8 0e 47 f8` | ldr x8,[x23, #0x70]! | `FALL_THROUGH`
<a id="insn-005dfe34"></a> `005dfe34` | `36 00 a0 72` | movk w22,#0x1, LSL #16 | `FALL_THROUGH`
<a id="insn-005dfe38"></a> `005dfe38` | `c8 00 00 b5` | cbnz x8,0x005dfe50 | `CONDITIONAL_JUMP`
<a id="insn-005dfe3c"></a> `005dfe3c` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-005dfe40"></a> `005dfe40` | `0c 00 00 14` | b 0x005dfe70 | `UNCONDITIONAL_JUMP`
<a id="insn-005dfe44"></a> `005dfe44` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-005dfe48"></a> `005dfe48` | `f7 03 14 aa` | mov x23,x20 | `FALL_THROUGH`
<a id="insn-005dfe4c"></a> `005dfe4c` | `28 01 00 b4` | cbz x8,0x005dfe70 | `CONDITIONAL_JUMP`
<a id="insn-005dfe50"></a> `005dfe50` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-005dfe54"></a> `005dfe54` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-005dfe58"></a> `005dfe58` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-005dfe5c"></a> `005dfe5c` | `4c ff ff 54` | b.gt 0x005dfe44 | `CONDITIONAL_JUMP`
<a id="insn-005dfe60"></a> `005dfe60` | `aa 03 00 54` | b.ge 0x005dfed4 | `CONDITIONAL_JUMP`
<a id="insn-005dfe64"></a> `005dfe64` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-005dfe68"></a> `005dfe68` | `48 ff ff b5` | cbnz x8,0x005dfe50 | `CONDITIONAL_JUMP`
<a id="insn-005dfe6c"></a> `005dfe6c` | `97 22 00 91` | add x23,x20,#0x8 | `FALL_THROUGH`
<a id="insn-005dfe70"></a> `005dfe70` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-005dfe74"></a> `005dfe74` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-005dfe78"></a> `005dfe78` | `f9 03 14 aa` | mov x25,x20 | `FALL_THROUGH`
<a id="insn-005dfe7c"></a> `005dfe7c` | `fa 03 01 2a` | mov w26,w1 | `FALL_THROUGH`
<a id="insn-005dfe80"></a> `005dfe80` | `d0 e4 19 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-005dfe84"></a> `005dfe84` | `1a 20 00 b9` | str w26,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-005dfe88"></a> `005dfe88` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005dfe8c"></a> `005dfe8c` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-005dfe90"></a> `005dfe90` | `1f 7c 03 a9` | stp xzr,xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-005dfe94"></a> `005dfe94` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-005dfe98"></a> `005dfe98` | `1f 14 00 f9` | str xzr,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-005dfe9c"></a> `005dfe9c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-005dfea0"></a> `005dfea0` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005dfea4"></a> `005dfea4` | `e0 02 00 f9` | str x0,[x23] | `FALL_THROUGH`
<a id="insn-005dfea8"></a> `005dfea8` | `09 37 40 f9` | ldr x9,[x24, #0x68] | `FALL_THROUGH`
<a id="insn-005dfeac"></a> `005dfeac` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005dfeb0"></a> `005dfeb0` | `69 00 00 b4` | cbz x9,0x005dfebc | `CONDITIONAL_JUMP`
<a id="insn-005dfeb4"></a> `005dfeb4` | `09 35 00 f9` | str x9,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-005dfeb8"></a> `005dfeb8` | `e1 02 40 f9` | ldr x1,[x23] | `FALL_THROUGH`
<a id="insn-005dfebc"></a> `005dfebc` | `00 39 40 f9` | ldr x0,[x8, #0x70] | `FALL_THROUGH`
<a id="insn-005dfec0"></a> `005dfec0` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-005dfec4"></a> `005dfec4` | `14 70 f9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-005dfec8"></a> `005dfec8` | `e8 3e 40 f9` | ldr x8,[x23, #0x78] | `FALL_THROUGH`
<a id="insn-005dfecc"></a> `005dfecc` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005dfed0"></a> `005dfed0` | `e8 3e 00 f9` | str x8,[x23, #0x78] | `FALL_THROUGH`
<a id="insn-005dfed4"></a> `005dfed4` | `82 a2 00 91` | add x2,x20,#0x28 | `FALL_THROUGH`
<a id="insn-005dfed8"></a> `005dfed8` | `60 02 16 8b` | add x0,x19,x22 | `FALL_THROUGH`
<a id="insn-005dfedc"></a> `005dfedc` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005dfee0"></a> `005dfee0` | `e2 0b 00 f9` | str x2,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005dfee4"></a> `005dfee4` | `ba fe ff 97` | bl 0x005df9cc | `UNCONDITIONAL_CALL`
<a id="insn-005dfee8"></a> `005dfee8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005dfeec"></a> `005dfeec` | `a8 0c 00 b5` | cbnz x8,0x005e0080 | `CONDITIONAL_JUMP`
<a id="insn-005dfef0"></a> `005dfef0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005dfef4"></a> `005dfef4` | `41 e7 ff b0` | adrp x1,0x2c8000 | `FALL_THROUGH`
<a id="insn-005dfef8"></a> `005dfef8` | `21 14 1e 91` | add x1,x1,#0x785 | `FALL_THROUGH`
<a id="insn-005dfefc"></a> `005dfefc` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005dff00"></a> `005dff00` | `60 02 16 8b` | add x0,x19,x22 | `FALL_THROUGH`
<a id="insn-005dff04"></a> `005dff04` | `e2 43 00 91` | add x2,sp,#0x10 | `FALL_THROUGH`
<a id="insn-005dff08"></a> `005dff08` | `e3 3f 00 91` | add x3,sp,#0xf | `FALL_THROUGH`
<a id="insn-005dff0c"></a> `005dff0c` | `77 5a 40 91` | add x23,x19,#0x16, LSL #12 | `FALL_THROUGH`
<a id="insn-005dff10"></a> `005dff10` | `f0 fe ff 97` | bl 0x005dfad0 | `UNCONDITIONAL_CALL`
<a id="insn-005dff14"></a> `005dff14` | `e8 87 41 a9` | ldp x8,x1,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005dff18"></a> `005dff18` | `3f 7c 00 a9` | stp xzr,xzr,[x1] | `FALL_THROUGH`
<a id="insn-005dff1c"></a> `005dff1c` | `28 08 00 f9` | str x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-005dff20"></a> `005dff20` | `81 02 00 f9` | str x1,[x20] | `FALL_THROUGH`
<a id="insn-005dff24"></a> `005dff24` | `68 6a 76 f8` | ldr x8,[x19, x22, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dff28"></a> `005dff28` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-005dff2c"></a> `005dff2c` | `68 00 00 b4` | cbz x8,0x005dff38 | `CONDITIONAL_JUMP`
<a id="insn-005dff30"></a> `005dff30` | `68 6a 36 f8` | str x8,[x19, x22, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005dff34"></a> `005dff34` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-005dff38"></a> `005dff38` | `e0 56 41 f9` | ldr x0,[x23, #0x2a8] | `FALL_THROUGH`
<a id="insn-005dff3c"></a> `005dff3c` | `f6 6f f9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-005dff40"></a> `005dff40` | `e8 5a 41 f9` | ldr x8,[x23, #0x2b0] | `FALL_THROUGH`
<a id="insn-005dff44"></a> `005dff44` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005dff48"></a> `005dff48` | `e8 5a 01 f9` | str x8,[x23, #0x2b0] | `FALL_THROUGH`
<a id="insn-005dff4c"></a> `005dff4c` | `4c 00 00 14` | b 0x005e007c | `UNCONDITIONAL_JUMP`
<a id="insn-005dff50"></a> `005dff50` | `f3 03 1f aa` | mov x19,xzr | `FALL_THROUGH`
<a id="insn-005dff54"></a> `005dff54` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-005dff58"></a> `005dff58` | `16 54 8c 52` | mov w22,#0x62a0 | `FALL_THROUGH`
<a id="insn-005dff5c"></a> `005dff5c` | `e8 0e 47 f8` | ldr x8,[x23, #0x70]! | `FALL_THROUGH`
<a id="insn-005dff60"></a> `005dff60` | `36 00 a0 72` | movk w22,#0x1, LSL #16 | `FALL_THROUGH`
<a id="insn-005dff64"></a> `005dff64` | `c8 00 00 b5` | cbnz x8,0x005dff7c | `CONDITIONAL_JUMP`
<a id="insn-005dff68"></a> `005dff68` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-005dff6c"></a> `005dff6c` | `0c 00 00 14` | b 0x005dff9c | `UNCONDITIONAL_JUMP`
<a id="insn-005dff70"></a> `005dff70` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-005dff74"></a> `005dff74` | `f7 03 14 aa` | mov x23,x20 | `FALL_THROUGH`
<a id="insn-005dff78"></a> `005dff78` | `28 01 00 b4` | cbz x8,0x005dff9c | `CONDITIONAL_JUMP`
<a id="insn-005dff7c"></a> `005dff7c` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-005dff80"></a> `005dff80` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-005dff84"></a> `005dff84` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-005dff88"></a> `005dff88` | `4c ff ff 54` | b.gt 0x005dff70 | `CONDITIONAL_JUMP`
<a id="insn-005dff8c"></a> `005dff8c` | `aa 03 00 54` | b.ge 0x005e0000 | `CONDITIONAL_JUMP`
<a id="insn-005dff90"></a> `005dff90` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-005dff94"></a> `005dff94` | `48 ff ff b5` | cbnz x8,0x005dff7c | `CONDITIONAL_JUMP`
<a id="insn-005dff98"></a> `005dff98` | `97 22 00 91` | add x23,x20,#0x8 | `FALL_THROUGH`
<a id="insn-005dff9c"></a> `005dff9c` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-005dffa0"></a> `005dffa0` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-005dffa4"></a> `005dffa4` | `f9 03 14 aa` | mov x25,x20 | `FALL_THROUGH`
<a id="insn-005dffa8"></a> `005dffa8` | `fa 03 01 2a` | mov w26,w1 | `FALL_THROUGH`
<a id="insn-005dffac"></a> `005dffac` | `85 e4 19 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-005dffb0"></a> `005dffb0` | `1a 20 00 b9` | str w26,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-005dffb4"></a> `005dffb4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005dffb8"></a> `005dffb8` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-005dffbc"></a> `005dffbc` | `1f 7c 03 a9` | stp xzr,xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-005dffc0"></a> `005dffc0` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-005dffc4"></a> `005dffc4` | `1f 14 00 f9` | str xzr,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-005dffc8"></a> `005dffc8` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-005dffcc"></a> `005dffcc` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005dffd0"></a> `005dffd0` | `e0 02 00 f9` | str x0,[x23] | `FALL_THROUGH`
<a id="insn-005dffd4"></a> `005dffd4` | `09 37 40 f9` | ldr x9,[x24, #0x68] | `FALL_THROUGH`
<a id="insn-005dffd8"></a> `005dffd8` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005dffdc"></a> `005dffdc` | `69 00 00 b4` | cbz x9,0x005dffe8 | `CONDITIONAL_JUMP`
<a id="insn-005dffe0"></a> `005dffe0` | `09 35 00 f9` | str x9,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-005dffe4"></a> `005dffe4` | `e1 02 40 f9` | ldr x1,[x23] | `FALL_THROUGH`
<a id="insn-005dffe8"></a> `005dffe8` | `00 39 40 f9` | ldr x0,[x8, #0x70] | `FALL_THROUGH`
<a id="insn-005dffec"></a> `005dffec` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-005dfff0"></a> `005dfff0` | `c9 6f f9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-005dfff4"></a> `005dfff4` | `e8 3e 40 f9` | ldr x8,[x23, #0x78] | `FALL_THROUGH`
<a id="insn-005dfff8"></a> `005dfff8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005dfffc"></a> `005dfffc` | `e8 3e 00 f9` | str x8,[x23, #0x78] | `FALL_THROUGH`
<a id="insn-005e0000"></a> `005e0000` | `82 a2 00 91` | add x2,x20,#0x28 | `FALL_THROUGH`
<a id="insn-005e0004"></a> `005e0004` | `60 02 16 8b` | add x0,x19,x22 | `FALL_THROUGH`
<a id="insn-005e0008"></a> `005e0008` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005e000c"></a> `005e000c` | `e2 0b 00 f9` | str x2,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005e0010"></a> `005e0010` | `6f fe ff 97` | bl 0x005df9cc | `UNCONDITIONAL_CALL`
<a id="insn-005e0014"></a> `005e0014` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005e0018"></a> `005e0018` | `48 03 00 b5` | cbnz x8,0x005e0080 | `CONDITIONAL_JUMP`
<a id="insn-005e001c"></a> `005e001c` | `41 e7 ff 90` | adrp x1,0x2c8000 | `FALL_THROUGH`
<a id="insn-005e0020"></a> `005e0020` | `21 14 1e 91` | add x1,x1,#0x785 | `FALL_THROUGH`
<a id="insn-005e0024"></a> `005e0024` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005e0028"></a> `005e0028` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-005e002c"></a> `005e002c` | `60 02 16 8b` | add x0,x19,x22 | `FALL_THROUGH`
<a id="insn-005e0030"></a> `005e0030` | `e2 43 00 91` | add x2,sp,#0x10 | `FALL_THROUGH`
<a id="insn-005e0034"></a> `005e0034` | `e3 3f 00 91` | add x3,sp,#0xf | `FALL_THROUGH`
<a id="insn-005e0038"></a> `005e0038` | `74 5a 40 91` | add x20,x19,#0x16, LSL #12 | `FALL_THROUGH`
<a id="insn-005e003c"></a> `005e003c` | `a5 fe ff 97` | bl 0x005dfad0 | `UNCONDITIONAL_CALL`
<a id="insn-005e0040"></a> `005e0040` | `e9 87 41 a9` | ldp x9,x1,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005e0044"></a> `005e0044` | `3f 7c 00 a9` | stp xzr,xzr,[x1] | `FALL_THROUGH`
<a id="insn-005e0048"></a> `005e0048` | `29 08 00 f9` | str x9,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-005e004c"></a> `005e004c` | `e1 02 00 f9` | str x1,[x23] | `FALL_THROUGH`
<a id="insn-005e0050"></a> `005e0050` | `69 6a 76 f8` | ldr x9,[x19, x22, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005e0054"></a> `005e0054` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005e0058"></a> `005e0058` | `89 00 00 b4` | cbz x9,0x005e0068 | `CONDITIONAL_JUMP`
<a id="insn-005e005c"></a> `005e005c` | `69 6a 36 f8` | str x9,[x19, x22, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005e0060"></a> `005e0060` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-005e0064"></a> `005e0064` | `e1 02 40 f9` | ldr x1,[x23] | `FALL_THROUGH`
<a id="insn-005e0068"></a> `005e0068` | `80 56 41 f9` | ldr x0,[x20, #0x2a8] | `FALL_THROUGH`
<a id="insn-005e006c"></a> `005e006c` | `aa 6f f9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-005e0070"></a> `005e0070` | `88 5a 41 f9` | ldr x8,[x20, #0x2b0] | `FALL_THROUGH`
<a id="insn-005e0074"></a> `005e0074` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005e0078"></a> `005e0078` | `88 5a 01 f9` | str x8,[x20, #0x2b0] | `FALL_THROUGH`
<a id="insn-005e007c"></a> `005e007c` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005e0080"></a> `005e0080` | `00 e1 00 91` | add x0,x8,#0x38 | `FALL_THROUGH`
<a id="insn-005e0084"></a> `005e0084` | `3c 3c fa 97` | bl 0x0046f174 | `UNCONDITIONAL_CALL`
<a id="insn-005e0088"></a> `005e0088` | `01 00 22 1e` | scvtf s1,w0 | `FALL_THROUGH`
<a id="insn-005e008c"></a> `005e008c` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-005e0090"></a> `005e0090` | `20 28 28 1e` | fadd s0,s1,s8 | `FALL_THROUGH`
<a id="insn-005e0094"></a> `005e0094` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-005e0098"></a> `005e0098` | `a9 83 5e f8` | ldur x9,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005e009c"></a> `005e009c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005e00a0"></a> `005e00a0` | `21 01 00 54` | b.ne 0x005e00c4 | `CONDITIONAL_JUMP`
<a id="insn-005e00a4"></a> `005e00a4` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-005e00a8"></a> `005e00a8` | `e8 23 40 fd` | ldr d8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005e00ac"></a> `005e00ac` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-005e00b0"></a> `005e00b0` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005e00b4"></a> `005e00b4` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005e00b8"></a> `005e00b8` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005e00bc"></a> `005e00bc` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-005e00c0"></a> `005e00c0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005e00c4"></a> `005e00c4` | `53 e4 19 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005dfbcc`](#insn-005dfbcc) 範囲 `[['005dfbcc', '005dfbdb']]`
  - `FALL_THROUGH` [`005dfbd8`](#insn-005dfbd8) → [`005dfbdc`](#insn-005dfbdc)
- ブロック [`005dfbdc`](#insn-005dfbdc) 範囲 `[['005dfbdc', '005dfbe7']]`
  - `FALL_THROUGH` [`005dfbe4`](#insn-005dfbe4) → [`005dfbe8`](#insn-005dfbe8)
- ブロック [`005dfbe8`](#insn-005dfbe8) 範囲 `[['005dfbe8', '005dfc03']]`
  - `CONDITIONAL_JUMP` [`005dfc00`](#insn-005dfc00) → [`005e0094`](#insn-005e0094)
  - `FALL_THROUGH` [`005dfc00`](#insn-005dfc00) → [`005dfc04`](#insn-005dfc04)
- ブロック [`005dfc04`](#insn-005dfc04) 範囲 `[['005dfc04', '005dfc17']]`
  - `FALL_THROUGH` [`005dfc14`](#insn-005dfc14) → [`005dfc18`](#insn-005dfc18)
- ブロック [`005dfc18`](#insn-005dfc18) 範囲 `[['005dfc18', '005dfc1b']]`
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfc1c`](#insn-005dfc1c)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfdc8`](#insn-005dfdc8)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfd94`](#insn-005dfd94)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfd38`](#insn-005dfd38)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfc74`](#insn-005dfc74)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005e0094`](#insn-005e0094)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfd0c`](#insn-005dfd0c)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfde8`](#insn-005dfde8)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfe00`](#insn-005dfe00)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfe18`](#insn-005dfe18)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfe0c`](#insn-005dfe0c)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfd28`](#insn-005dfd28)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfd1c`](#insn-005dfd1c)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfcc4`](#insn-005dfcc4)
  - `COMPUTED_JUMP` [`005dfc18`](#insn-005dfc18) → [`005dfc2c`](#insn-005dfc2c)
- ブロック [`005dfc1c`](#insn-005dfc1c) 範囲 `[['005dfc1c', '005dfc23']]`
  - `FALL_THROUGH` [`005dfc20`](#insn-005dfc20) → [`005dfc24`](#insn-005dfc24)
- ブロック [`005dfc24`](#insn-005dfc24) 範囲 `[['005dfc24', '005dfc2b']]`
  - `UNCONDITIONAL_JUMP` [`005dfc28`](#insn-005dfc28) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfc2c`](#insn-005dfc2c) 範囲 `[['005dfc2c', '005dfc3b']]`
  - `CONDITIONAL_JUMP` [`005dfc38`](#insn-005dfc38) → [`005dfe24`](#insn-005dfe24)
  - `FALL_THROUGH` [`005dfc38`](#insn-005dfc38) → [`005dfc3c`](#insn-005dfc3c)
- ブロック [`005dfc3c`](#insn-005dfc3c) 範囲 `[['005dfc3c', '005dfc73']]`
  - `UNCONDITIONAL_JUMP` [`005dfc70`](#insn-005dfc70) → [`005dfe28`](#insn-005dfe28)
- ブロック [`005dfc74`](#insn-005dfc74) 範囲 `[['005dfc74', '005dfc93']]`
  - `FALL_THROUGH` [`005dfc90`](#insn-005dfc90) → [`005dfc94`](#insn-005dfc94)
- ブロック [`005dfc94`](#insn-005dfc94) 範囲 `[['005dfc94', '005dfcc3']]`
  - `UNCONDITIONAL_JUMP` [`005dfcc0`](#insn-005dfcc0) → [`005e0090`](#insn-005e0090)
- ブロック [`005dfcc4`](#insn-005dfcc4) 範囲 `[['005dfcc4', '005dfcd3']]`
  - `CONDITIONAL_JUMP` [`005dfcd0`](#insn-005dfcd0) → [`005dff50`](#insn-005dff50)
  - `FALL_THROUGH` [`005dfcd0`](#insn-005dfcd0) → [`005dfcd4`](#insn-005dfcd4)
- ブロック [`005dfcd4`](#insn-005dfcd4) 範囲 `[['005dfcd4', '005dfd0b']]`
  - `UNCONDITIONAL_JUMP` [`005dfd08`](#insn-005dfd08) → [`005dff54`](#insn-005dff54)
- ブロック [`005dfd0c`](#insn-005dfd0c) 範囲 `[['005dfd0c', '005dfd1b']]`
  - `UNCONDITIONAL_JUMP` [`005dfd18`](#insn-005dfd18) → [`005dfdf4`](#insn-005dfdf4)
- ブロック [`005dfd1c`](#insn-005dfd1c) 範囲 `[['005dfd1c', '005dfd23']]`
  - `FALL_THROUGH` [`005dfd20`](#insn-005dfd20) → [`005dfd24`](#insn-005dfd24)
- ブロック [`005dfd24`](#insn-005dfd24) 範囲 `[['005dfd24', '005dfd27']]`
  - `FALL_THROUGH` [`005dfd24`](#insn-005dfd24) → [`005dfd28`](#insn-005dfd28)
- ブロック [`005dfd28`](#insn-005dfd28) 範囲 `[['005dfd28', '005dfd37']]`
  - `UNCONDITIONAL_JUMP` [`005dfd34`](#insn-005dfd34) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfd38`](#insn-005dfd38) 範囲 `[['005dfd38', '005dfd6f']]`
  - `FALL_THROUGH` [`005dfd6c`](#insn-005dfd6c) → [`005dfd70`](#insn-005dfd70)
- ブロック [`005dfd70`](#insn-005dfd70) 範囲 `[['005dfd70', '005dfd93']]`
  - `UNCONDITIONAL_JUMP` [`005dfd90`](#insn-005dfd90) → [`005e0090`](#insn-005e0090)
- ブロック [`005dfd94`](#insn-005dfd94) 範囲 `[['005dfd94', '005dfdc7']]`
  - `UNCONDITIONAL_JUMP` [`005dfdc4`](#insn-005dfdc4) → [`005e0090`](#insn-005e0090)
- ブロック [`005dfdc8`](#insn-005dfdc8) 範囲 `[['005dfdc8', '005dfddf']]`
  - `FALL_THROUGH` [`005dfddc`](#insn-005dfddc) → [`005dfde0`](#insn-005dfde0)
- ブロック [`005dfde0`](#insn-005dfde0) 範囲 `[['005dfde0', '005dfde7']]`
  - `UNCONDITIONAL_JUMP` [`005dfde4`](#insn-005dfde4) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfde8`](#insn-005dfde8) 範囲 `[['005dfde8', '005dfdf3']]`
  - `FALL_THROUGH` [`005dfdf0`](#insn-005dfdf0) → [`005dfdf4`](#insn-005dfdf4)
- ブロック [`005dfdf4`](#insn-005dfdf4) 範囲 `[['005dfdf4', '005dfdff']]`
  - `UNCONDITIONAL_JUMP` [`005dfdfc`](#insn-005dfdfc) → [`005e0090`](#insn-005e0090)
- ブロック [`005dfe00`](#insn-005dfe00) 範囲 `[['005dfe00', '005dfe0b']]`
  - `UNCONDITIONAL_JUMP` [`005dfe08`](#insn-005dfe08) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfe0c`](#insn-005dfe0c) 範囲 `[['005dfe0c', '005dfe17']]`
  - `UNCONDITIONAL_JUMP` [`005dfe14`](#insn-005dfe14) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfe18`](#insn-005dfe18) 範囲 `[['005dfe18', '005dfe23']]`
  - `UNCONDITIONAL_JUMP` [`005dfe20`](#insn-005dfe20) → [`005e0094`](#insn-005e0094)
- ブロック [`005dfe24`](#insn-005dfe24) 範囲 `[['005dfe24', '005dfe27']]`
  - `FALL_THROUGH` [`005dfe24`](#insn-005dfe24) → [`005dfe28`](#insn-005dfe28)
- ブロック [`005dfe28`](#insn-005dfe28) 範囲 `[['005dfe28', '005dfe3b']]`
  - `CONDITIONAL_JUMP` [`005dfe38`](#insn-005dfe38) → [`005dfe50`](#insn-005dfe50)
  - `FALL_THROUGH` [`005dfe38`](#insn-005dfe38) → [`005dfe3c`](#insn-005dfe3c)
- ブロック [`005dfe3c`](#insn-005dfe3c) 範囲 `[['005dfe3c', '005dfe43']]`
  - `UNCONDITIONAL_JUMP` [`005dfe40`](#insn-005dfe40) → [`005dfe70`](#insn-005dfe70)
- ブロック [`005dfe44`](#insn-005dfe44) 範囲 `[['005dfe44', '005dfe4f']]`
  - `CONDITIONAL_JUMP` [`005dfe4c`](#insn-005dfe4c) → [`005dfe70`](#insn-005dfe70)
  - `FALL_THROUGH` [`005dfe4c`](#insn-005dfe4c) → [`005dfe50`](#insn-005dfe50)
- ブロック [`005dfe50`](#insn-005dfe50) 範囲 `[['005dfe50', '005dfe5f']]`
  - `CONDITIONAL_JUMP` [`005dfe5c`](#insn-005dfe5c) → [`005dfe44`](#insn-005dfe44)
  - `FALL_THROUGH` [`005dfe5c`](#insn-005dfe5c) → [`005dfe60`](#insn-005dfe60)
- ブロック [`005dfe60`](#insn-005dfe60) 範囲 `[['005dfe60', '005dfe63']]`
  - `CONDITIONAL_JUMP` [`005dfe60`](#insn-005dfe60) → [`005dfed4`](#insn-005dfed4)
  - `FALL_THROUGH` [`005dfe60`](#insn-005dfe60) → [`005dfe64`](#insn-005dfe64)
- ブロック [`005dfe64`](#insn-005dfe64) 範囲 `[['005dfe64', '005dfe6b']]`
  - `CONDITIONAL_JUMP` [`005dfe68`](#insn-005dfe68) → [`005dfe50`](#insn-005dfe50)
  - `FALL_THROUGH` [`005dfe68`](#insn-005dfe68) → [`005dfe6c`](#insn-005dfe6c)
- ブロック [`005dfe6c`](#insn-005dfe6c) 範囲 `[['005dfe6c', '005dfe6f']]`
  - `FALL_THROUGH` [`005dfe6c`](#insn-005dfe6c) → [`005dfe70`](#insn-005dfe70)
- ブロック [`005dfe70`](#insn-005dfe70) 範囲 `[['005dfe70', '005dfeb3']]`
  - `CONDITIONAL_JUMP` [`005dfeb0`](#insn-005dfeb0) → [`005dfebc`](#insn-005dfebc)
  - `FALL_THROUGH` [`005dfeb0`](#insn-005dfeb0) → [`005dfeb4`](#insn-005dfeb4)
- ブロック [`005dfeb4`](#insn-005dfeb4) 範囲 `[['005dfeb4', '005dfebb']]`
  - `FALL_THROUGH` [`005dfeb8`](#insn-005dfeb8) → [`005dfebc`](#insn-005dfebc)
- ブロック [`005dfebc`](#insn-005dfebc) 範囲 `[['005dfebc', '005dfed3']]`
  - `FALL_THROUGH` [`005dfed0`](#insn-005dfed0) → [`005dfed4`](#insn-005dfed4)
- ブロック [`005dfed4`](#insn-005dfed4) 範囲 `[['005dfed4', '005dfeef']]`
  - `CONDITIONAL_JUMP` [`005dfeec`](#insn-005dfeec) → [`005e0080`](#insn-005e0080)
  - `FALL_THROUGH` [`005dfeec`](#insn-005dfeec) → [`005dfef0`](#insn-005dfef0)
- ブロック [`005dfef0`](#insn-005dfef0) 範囲 `[['005dfef0', '005dff1f']]`
  - `FALL_THROUGH` [`005dff1c`](#insn-005dff1c) → [`005dff20`](#insn-005dff20)
- ブロック [`005dff20`](#insn-005dff20) 範囲 `[['005dff20', '005dff2f']]`
  - `CONDITIONAL_JUMP` [`005dff2c`](#insn-005dff2c) → [`005dff38`](#insn-005dff38)
  - `FALL_THROUGH` [`005dff2c`](#insn-005dff2c) → [`005dff30`](#insn-005dff30)
- ブロック [`005dff30`](#insn-005dff30) 範囲 `[['005dff30', '005dff37']]`
  - `FALL_THROUGH` [`005dff34`](#insn-005dff34) → [`005dff38`](#insn-005dff38)
- ブロック [`005dff38`](#insn-005dff38) 範囲 `[['005dff38', '005dff4f']]`
  - `UNCONDITIONAL_JUMP` [`005dff4c`](#insn-005dff4c) → [`005e007c`](#insn-005e007c)
- ブロック [`005dff50`](#insn-005dff50) 範囲 `[['005dff50', '005dff53']]`
  - `FALL_THROUGH` [`005dff50`](#insn-005dff50) → [`005dff54`](#insn-005dff54)
- ブロック [`005dff54`](#insn-005dff54) 範囲 `[['005dff54', '005dff67']]`
  - `CONDITIONAL_JUMP` [`005dff64`](#insn-005dff64) → [`005dff7c`](#insn-005dff7c)
  - `FALL_THROUGH` [`005dff64`](#insn-005dff64) → [`005dff68`](#insn-005dff68)
- ブロック [`005dff68`](#insn-005dff68) 範囲 `[['005dff68', '005dff6f']]`
  - `UNCONDITIONAL_JUMP` [`005dff6c`](#insn-005dff6c) → [`005dff9c`](#insn-005dff9c)
- ブロック [`005dff70`](#insn-005dff70) 範囲 `[['005dff70', '005dff77']]`
  - `FALL_THROUGH` [`005dff74`](#insn-005dff74) → [`005dff78`](#insn-005dff78)
- ブロック [`005dff78`](#insn-005dff78) 範囲 `[['005dff78', '005dff7b']]`
  - `CONDITIONAL_JUMP` [`005dff78`](#insn-005dff78) → [`005dff9c`](#insn-005dff9c)
  - `FALL_THROUGH` [`005dff78`](#insn-005dff78) → [`005dff7c`](#insn-005dff7c)
- ブロック [`005dff7c`](#insn-005dff7c) 範囲 `[['005dff7c', '005dff8b']]`
  - `CONDITIONAL_JUMP` [`005dff88`](#insn-005dff88) → [`005dff70`](#insn-005dff70)
  - `FALL_THROUGH` [`005dff88`](#insn-005dff88) → [`005dff8c`](#insn-005dff8c)
- ブロック [`005dff8c`](#insn-005dff8c) 範囲 `[['005dff8c', '005dff8f']]`
  - `CONDITIONAL_JUMP` [`005dff8c`](#insn-005dff8c) → [`005e0000`](#insn-005e0000)
  - `FALL_THROUGH` [`005dff8c`](#insn-005dff8c) → [`005dff90`](#insn-005dff90)
- ブロック [`005dff90`](#insn-005dff90) 範囲 `[['005dff90', '005dff97']]`
  - `CONDITIONAL_JUMP` [`005dff94`](#insn-005dff94) → [`005dff7c`](#insn-005dff7c)
  - `FALL_THROUGH` [`005dff94`](#insn-005dff94) → [`005dff98`](#insn-005dff98)
- ブロック [`005dff98`](#insn-005dff98) 範囲 `[['005dff98', '005dff9b']]`
  - `FALL_THROUGH` [`005dff98`](#insn-005dff98) → [`005dff9c`](#insn-005dff9c)
- ブロック [`005dff9c`](#insn-005dff9c) 範囲 `[['005dff9c', '005dffdf']]`
  - `CONDITIONAL_JUMP` [`005dffdc`](#insn-005dffdc) → [`005dffe8`](#insn-005dffe8)
  - `FALL_THROUGH` [`005dffdc`](#insn-005dffdc) → [`005dffe0`](#insn-005dffe0)
- ブロック [`005dffe0`](#insn-005dffe0) 範囲 `[['005dffe0', '005dffe7']]`
  - `FALL_THROUGH` [`005dffe4`](#insn-005dffe4) → [`005dffe8`](#insn-005dffe8)
- ブロック [`005dffe8`](#insn-005dffe8) 範囲 `[['005dffe8', '005dffff']]`
  - `FALL_THROUGH` [`005dfffc`](#insn-005dfffc) → [`005e0000`](#insn-005e0000)
- ブロック [`005e0000`](#insn-005e0000) 範囲 `[['005e0000', '005e001b']]`
  - `CONDITIONAL_JUMP` [`005e0018`](#insn-005e0018) → [`005e0080`](#insn-005e0080)
  - `FALL_THROUGH` [`005e0018`](#insn-005e0018) → [`005e001c`](#insn-005e001c)
- ブロック [`005e001c`](#insn-005e001c) 範囲 `[['005e001c', '005e005b']]`
  - `CONDITIONAL_JUMP` [`005e0058`](#insn-005e0058) → [`005e0068`](#insn-005e0068)
  - `FALL_THROUGH` [`005e0058`](#insn-005e0058) → [`005e005c`](#insn-005e005c)
- ブロック [`005e005c`](#insn-005e005c) 範囲 `[['005e005c', '005e0067']]`
  - `FALL_THROUGH` [`005e0064`](#insn-005e0064) → [`005e0068`](#insn-005e0068)
- ブロック [`005e0068`](#insn-005e0068) 範囲 `[['005e0068', '005e007b']]`
  - `FALL_THROUGH` [`005e0078`](#insn-005e0078) → [`005e007c`](#insn-005e007c)
- ブロック [`005e007c`](#insn-005e007c) 範囲 `[['005e007c', '005e007f']]`
  - `FALL_THROUGH` [`005e007c`](#insn-005e007c) → [`005e0080`](#insn-005e0080)
- ブロック [`005e0080`](#insn-005e0080) 範囲 `[['005e0080', '005e008f']]`
  - `FALL_THROUGH` [`005e008c`](#insn-005e008c) → [`005e0090`](#insn-005e0090)
- ブロック [`005e0090`](#insn-005e0090) 範囲 `[['005e0090', '005e0093']]`
  - `FALL_THROUGH` [`005e0090`](#insn-005e0090) → [`005e0094`](#insn-005e0094)
- ブロック [`005e0094`](#insn-005e0094) 範囲 `[['005e0094', '005e00a3']]`
  - `CONDITIONAL_JUMP` [`005e00a0`](#insn-005e00a0) → [`005e00c4`](#insn-005e00c4)
  - `FALL_THROUGH` [`005e00a0`](#insn-005e00a0) → [`005e00a4`](#insn-005e00a4)
- ブロック [`005e00a4`](#insn-005e00a4) 範囲 `[['005e00a4', '005e00af']]`
  - `FALL_THROUGH` [`005e00ac`](#insn-005e00ac) → [`005e00b0`](#insn-005e00b0)
- ブロック [`005e00b0`](#insn-005e00b0) 範囲 `[['005e00b0', '005e00c3']]`
- ブロック [`005e00c4`](#insn-005e00c4) 範囲 `[['005e00c4', '005e00c7']]`

## 命令位置別の参照

- [`005dfbd0`](#insn-005dfbd0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbd4`](#insn-005dfbd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbd8`](#insn-005dfbd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbdc`](#insn-005dfbdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbe0`](#insn-005dfbe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbe4`](#insn-005dfbe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfbfc`](#insn-005dfbfc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfc00`](#insn-005dfc00) → [`005e0094`](#insn-005e0094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfc10`](#insn-005dfc10) → `002d8694`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::switchdataD_002d8694` · 推定型 `ushort`
- [`005dfc18`](#insn-005dfc18) → [`005dfc1c`](#insn-005dfc1c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_1` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfdc8`](#insn-005dfdc8) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_2` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfd94`](#insn-005dfd94) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_3` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfd38`](#insn-005dfd38) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_4` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfc74`](#insn-005dfc74) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_5` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005e0094`](#insn-005e0094) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfd0c`](#insn-005dfd0c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_7` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfde8`](#insn-005dfde8) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_9` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfe00`](#insn-005dfe00) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_b` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfe18`](#insn-005dfe18) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_c` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfe0c`](#insn-005dfe0c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_d` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfd28`](#insn-005dfd28) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_e` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfd1c`](#insn-005dfd1c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_f` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfcc4`](#insn-005dfcc4) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_10` · 推定型 `None`
- [`005dfc18`](#insn-005dfc18) → [`005dfc2c`](#insn-005dfc2c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_11` · 推定型 `None`
- [`005dfc28`](#insn-005dfc28) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfc34`](#insn-005dfc34) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`005dfc38`](#insn-005dfc38) → [`005dfe24`](#insn-005dfe24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfc48`](#insn-005dfc48) → `00c72ca8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`005dfc58`](#insn-005dfc58) → `00c67188`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`005dfc60`](#insn-005dfc60) → [`00c59940`](../00c59/00c59940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59940` · 推定シンボル `None` · 推定型 `None`
- [`005dfc70`](#insn-005dfc70) → [`005dfe28`](#insn-005dfe28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfc78`](#insn-005dfc78) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfc84`](#insn-005dfc84) → `003339e8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`005dfc88`](#insn-005dfc88) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfc8c`](#insn-005dfc8c) → [`0046cdf4`](../0046c/0046cdf4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cdf4` · 推定シンボル `None` · 推定型 `None`
- [`005dfc9c`](#insn-005dfc9c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfcc0`](#insn-005dfcc0) → [`005e0090`](#insn-005e0090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfccc`](#insn-005dfccc) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`005dfcd0`](#insn-005dfcd0) → [`005dff50`](#insn-005dff50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfce0`](#insn-005dfce0) → `00c72ca8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`005dfcf0`](#insn-005dfcf0) → `00c67188`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`005dfcf8`](#insn-005dfcf8) → [`00c59940`](../00c59/00c59940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59940` · 推定シンボル `None` · 推定型 `None`
- [`005dfd08`](#insn-005dfd08) → [`005dff54`](#insn-005dff54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfd10`](#insn-005dfd10) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfd14`](#insn-005dfd14) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`005dfd18`](#insn-005dfd18) → [`005dfdf4`](#insn-005dfdf4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfd34`](#insn-005dfd34) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfd40`](#insn-005dfd40) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfd54`](#insn-005dfd54) → `003339e8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`005dfd68`](#insn-005dfd68) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfd90`](#insn-005dfd90) → [`005e0090`](#insn-005e0090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfd9c`](#insn-005dfd9c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfdc4`](#insn-005dfdc4) → [`005e0090`](#insn-005e0090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfde4`](#insn-005dfde4) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfdec`](#insn-005dfdec) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`005dfdf0`](#insn-005dfdf0) → [`0046cdf4`](../0046c/0046cdf4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cdf4` · 推定シンボル `None` · 推定型 `None`
- [`005dfdfc`](#insn-005dfdfc) → [`005e0090`](#insn-005e0090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe08`](#insn-005dfe08) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfe14`](#insn-005dfe14) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfe20`](#insn-005dfe20) → [`005e0094`](#insn-005e0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_005dfc18::caseD_6` · 推定型 `None`
- [`005dfe38`](#insn-005dfe38) → [`005dfe50`](#insn-005dfe50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe40`](#insn-005dfe40) → [`005dfe70`](#insn-005dfe70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe4c`](#insn-005dfe4c) → [`005dfe70`](#insn-005dfe70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe5c`](#insn-005dfe5c) → [`005dfe44`](#insn-005dfe44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe60`](#insn-005dfe60) → [`005dfed4`](#insn-005dfed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe68`](#insn-005dfe68) → [`005dfe50`](#insn-005dfe50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfe80`](#insn-005dfe80) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`005dfeb0`](#insn-005dfeb0) → [`005dfebc`](#insn-005dfebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfec4`](#insn-005dfec4) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`005dfee0`](#insn-005dfee0) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfee4`](#insn-005dfee4) → [`005df9cc`](005df9cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005df9cc` · 推定シンボル `None` · 推定型 `None`
- [`005dfeec`](#insn-005dfeec) → [`005e0080`](#insn-005e0080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfef8`](#insn-005dfef8) → `002c8785`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff10`](#insn-005dff10) → [`005dfad0`](005dfad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005dfad0` · 推定シンボル `None` · 推定型 `None`
- [`005dff14`](#insn-005dff14) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff2c`](#insn-005dff2c) → [`005dff38`](#insn-005dff38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff3c`](#insn-005dff3c) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`005dff4c`](#insn-005dff4c) → [`005e007c`](#insn-005e007c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff64`](#insn-005dff64) → [`005dff7c`](#insn-005dff7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff6c`](#insn-005dff6c) → [`005dff9c`](#insn-005dff9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff78`](#insn-005dff78) → [`005dff9c`](#insn-005dff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff88`](#insn-005dff88) → [`005dff70`](#insn-005dff70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff8c`](#insn-005dff8c) → [`005e0000`](#insn-005e0000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dff94`](#insn-005dff94) → [`005dff7c`](#insn-005dff7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dffac`](#insn-005dffac) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`005dffdc`](#insn-005dffdc) → [`005dffe8`](#insn-005dffe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005dfff0`](#insn-005dfff0) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`005e000c`](#insn-005e000c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e0010`](#insn-005e0010) → [`005df9cc`](005df9cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005df9cc` · 推定シンボル `None` · 推定型 `None`
- [`005e0018`](#insn-005e0018) → [`005e0080`](#insn-005e0080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e0020`](#insn-005e0020) → `002c8785`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e003c`](#insn-005e003c) → [`005dfad0`](005dfad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005dfad0` · 推定シンボル `None` · 推定型 `None`
- [`005e0040`](#insn-005e0040) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e0058`](#insn-005e0058) → [`005e0068`](#insn-005e0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e006c`](#insn-005e006c) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`005e007c`](#insn-005e007c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e0084`](#insn-005e0084) → [`0046f174`](../0046f/0046f174.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046f174` · 推定シンボル `None` · 推定型 `None`
- [`005e0098`](#insn-005e0098) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00a0`](#insn-005e00a0) → [`005e00c4`](#insn-005e00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00a4`](#insn-005e00a4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00a8`](#insn-005e00a8) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00ac`](#insn-005e00ac) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00b0`](#insn-005e00b0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00b4`](#insn-005e00b4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00b8`](#insn-005e00b8) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005e00c4`](#insn-005e00c4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005dfbd0`](#insn-005dfbd0)

~~~json
{
  "source": "005dfbd0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbd4`](#insn-005dfbd4)

~~~json
{
  "source": "005dfbd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbd8`](#insn-005dfbd8)

~~~json
{
  "source": "005dfbd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbdc`](#insn-005dfbdc)

~~~json
{
  "source": "005dfbdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbe0`](#insn-005dfbe0)

~~~json
{
  "source": "005dfbe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbe4`](#insn-005dfbe4)

~~~json
{
  "source": "005dfbe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfbfc`](#insn-005dfbfc)

~~~json
{
  "source": "005dfbfc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc00`](#insn-005dfc00)

~~~json
{
  "source": "005dfc00",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc10`](#insn-005dfc10)

~~~json
{
  "source": "005dfc10",
  "target": "002d8694",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002d8694",
  "offset": 0,
  "size": 2,
  "datatype": "ushort",
  "bytes": "0000",
  "capture_start": "002d8694",
  "capture_bytes": 2,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfd94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfc74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfd0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfe00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfe18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc18`](#insn-005dfc18)

~~~json
{
  "source": "005dfc18",
  "target": "005dfc2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc28`](#insn-005dfc28)

~~~json
{
  "source": "005dfc28",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc34`](#insn-005dfc34)

~~~json
{
  "source": "005dfc34",
  "target": "00ca5cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca5cb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`005dfc38`](#insn-005dfc38)

~~~json
{
  "source": "005dfc38",
  "target": "005dfe24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc48`](#insn-005dfc48)

~~~json
{
  "source": "005dfc48",
  "target": "00c72ca8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c72ca8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005dfc58`](#insn-005dfc58)

~~~json
{
  "source": "005dfc58",
  "target": "00c67188",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67188",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005dfc60`](#insn-005dfc60)

~~~json
{
  "source": "005dfc60",
  "target": "00c59940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfc70`](#insn-005dfc70)

~~~json
{
  "source": "005dfc70",
  "target": "005dfe28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfc78`](#insn-005dfc78)

~~~json
{
  "source": "005dfc78",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfc84`](#insn-005dfc84)

~~~json
{
  "source": "005dfc84",
  "target": "003339e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003339e8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "38c76a0074780900",
  "capture_start": "003339e8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005dfc88`](#insn-005dfc88)

~~~json
{
  "source": "005dfc88",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfc8c`](#insn-005dfc8c)

~~~json
{
  "source": "005dfc8c",
  "target": "0046cdf4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfc9c`](#insn-005dfc9c)

~~~json
{
  "source": "005dfc9c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfcc0`](#insn-005dfcc0)

~~~json
{
  "source": "005dfcc0",
  "target": "005e0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfccc`](#insn-005dfccc)

~~~json
{
  "source": "005dfccc",
  "target": "00ca5cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca5cb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`005dfcd0`](#insn-005dfcd0)

~~~json
{
  "source": "005dfcd0",
  "target": "005dff50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfce0`](#insn-005dfce0)

~~~json
{
  "source": "005dfce0",
  "target": "00c72ca8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c72ca8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005dfcf0`](#insn-005dfcf0)

~~~json
{
  "source": "005dfcf0",
  "target": "00c67188",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67188",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005dfcf8`](#insn-005dfcf8)

~~~json
{
  "source": "005dfcf8",
  "target": "00c59940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfd08`](#insn-005dfd08)

~~~json
{
  "source": "005dfd08",
  "target": "005dff54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfd10`](#insn-005dfd10)

~~~json
{
  "source": "005dfd10",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfd14`](#insn-005dfd14)

~~~json
{
  "source": "005dfd14",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfd18`](#insn-005dfd18)

~~~json
{
  "source": "005dfd18",
  "target": "005dfdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfd34`](#insn-005dfd34)

~~~json
{
  "source": "005dfd34",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfd40`](#insn-005dfd40)

~~~json
{
  "source": "005dfd40",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfd54`](#insn-005dfd54)

~~~json
{
  "source": "005dfd54",
  "target": "003339e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003339e8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "38c76a0074780900",
  "capture_start": "003339e8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005dfd68`](#insn-005dfd68)

~~~json
{
  "source": "005dfd68",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfd90`](#insn-005dfd90)

~~~json
{
  "source": "005dfd90",
  "target": "005e0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfd9c`](#insn-005dfd9c)

~~~json
{
  "source": "005dfd9c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfdc4`](#insn-005dfdc4)

~~~json
{
  "source": "005dfdc4",
  "target": "005e0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfde4`](#insn-005dfde4)

~~~json
{
  "source": "005dfde4",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfdec`](#insn-005dfdec)

~~~json
{
  "source": "005dfdec",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfdf0`](#insn-005dfdf0)

~~~json
{
  "source": "005dfdf0",
  "target": "0046cdf4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfdfc`](#insn-005dfdfc)

~~~json
{
  "source": "005dfdfc",
  "target": "005e0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe08`](#insn-005dfe08)

~~~json
{
  "source": "005dfe08",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe14`](#insn-005dfe14)

~~~json
{
  "source": "005dfe14",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe20`](#insn-005dfe20)

~~~json
{
  "source": "005dfe20",
  "target": "005e0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe38`](#insn-005dfe38)

~~~json
{
  "source": "005dfe38",
  "target": "005dfe50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe40`](#insn-005dfe40)

~~~json
{
  "source": "005dfe40",
  "target": "005dfe70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe4c`](#insn-005dfe4c)

~~~json
{
  "source": "005dfe4c",
  "target": "005dfe70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe5c`](#insn-005dfe5c)

~~~json
{
  "source": "005dfe5c",
  "target": "005dfe44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe60`](#insn-005dfe60)

~~~json
{
  "source": "005dfe60",
  "target": "005dfed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe68`](#insn-005dfe68)

~~~json
{
  "source": "005dfe68",
  "target": "005dfe50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfe80`](#insn-005dfe80)

~~~json
{
  "source": "005dfe80",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfeb0`](#insn-005dfeb0)

~~~json
{
  "source": "005dfeb0",
  "target": "005dfebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfec4`](#insn-005dfec4)

~~~json
{
  "source": "005dfec4",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfee0`](#insn-005dfee0)

~~~json
{
  "source": "005dfee0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfee4`](#insn-005dfee4)

~~~json
{
  "source": "005dfee4",
  "target": "005df9cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dfeec`](#insn-005dfeec)

~~~json
{
  "source": "005dfeec",
  "target": "005e0080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfef8`](#insn-005dfef8)

~~~json
{
  "source": "005dfef8",
  "target": "002c8785",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff10`](#insn-005dff10)

~~~json
{
  "source": "005dff10",
  "target": "005dfad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dff14`](#insn-005dff14)

~~~json
{
  "source": "005dff14",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff2c`](#insn-005dff2c)

~~~json
{
  "source": "005dff2c",
  "target": "005dff38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff3c`](#insn-005dff3c)

~~~json
{
  "source": "005dff3c",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dff4c`](#insn-005dff4c)

~~~json
{
  "source": "005dff4c",
  "target": "005e007c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff64`](#insn-005dff64)

~~~json
{
  "source": "005dff64",
  "target": "005dff7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff6c`](#insn-005dff6c)

~~~json
{
  "source": "005dff6c",
  "target": "005dff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff78`](#insn-005dff78)

~~~json
{
  "source": "005dff78",
  "target": "005dff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff88`](#insn-005dff88)

~~~json
{
  "source": "005dff88",
  "target": "005dff70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff8c`](#insn-005dff8c)

~~~json
{
  "source": "005dff8c",
  "target": "005e0000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dff94`](#insn-005dff94)

~~~json
{
  "source": "005dff94",
  "target": "005dff7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dffac`](#insn-005dffac)

~~~json
{
  "source": "005dffac",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005dffdc`](#insn-005dffdc)

~~~json
{
  "source": "005dffdc",
  "target": "005dffe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005dfff0`](#insn-005dfff0)

~~~json
{
  "source": "005dfff0",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005e000c`](#insn-005e000c)

~~~json
{
  "source": "005e000c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e0010`](#insn-005e0010)

~~~json
{
  "source": "005e0010",
  "target": "005df9cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005e0018`](#insn-005e0018)

~~~json
{
  "source": "005e0018",
  "target": "005e0080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e0020`](#insn-005e0020)

~~~json
{
  "source": "005e0020",
  "target": "002c8785",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e003c`](#insn-005e003c)

~~~json
{
  "source": "005e003c",
  "target": "005dfad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005e0040`](#insn-005e0040)

~~~json
{
  "source": "005e0040",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e0058`](#insn-005e0058)

~~~json
{
  "source": "005e0058",
  "target": "005e0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e006c`](#insn-005e006c)

~~~json
{
  "source": "005e006c",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005e007c`](#insn-005e007c)

~~~json
{
  "source": "005e007c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e0084`](#insn-005e0084)

~~~json
{
  "source": "005e0084",
  "target": "0046f174",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005e0098`](#insn-005e0098)

~~~json
{
  "source": "005e0098",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00a0`](#insn-005e00a0)

~~~json
{
  "source": "005e00a0",
  "target": "005e00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00a4`](#insn-005e00a4)

~~~json
{
  "source": "005e00a4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00a8`](#insn-005e00a8)

~~~json
{
  "source": "005e00a8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00ac`](#insn-005e00ac)

~~~json
{
  "source": "005e00ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00b0`](#insn-005e00b0)

~~~json
{
  "source": "005e00b0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00b4`](#insn-005e00b4)

~~~json
{
  "source": "005e00b4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00b8`](#insn-005e00b8)

~~~json
{
  "source": "005e00b8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005e00c4`](#insn-005e00c4)

~~~json
{
  "source": "005e00c4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
