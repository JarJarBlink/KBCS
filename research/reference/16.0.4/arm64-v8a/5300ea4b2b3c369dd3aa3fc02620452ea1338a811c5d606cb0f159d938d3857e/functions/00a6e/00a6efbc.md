# 00a6efbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a6ed38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a6e/00a6ed38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0062.md#compare-5f08555a7068a865960f5ad1b4eb6ca1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a6efbc",
  "name": "FUN_00a6efbc",
  "size": 1552,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "838dd048d11d3ab4661da888f83494fb633ecd149e7db16f991cd646760c0ca7",
  "source_text_sha256": "838dd048d11d3ab4661da888f83494fb633ecd149e7db16f991cd646760c0ca7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a6efbc",
        "00a6f5c7"
      ],
      [
        "00a6f5ec",
        "00a6f5ef"
      ]
    ],
    "bytes_sha256": "ca476540f1589c669a3c67e27ed620ea21451740cd05eb1adf09c6c6658e9c46",
    "instruction_count": 388,
    "instruction_bytes": 1552,
    "body_bytes": 1552,
    "indirect": 10,
    "unresolved": 10
  }
}
~~~

## 呼び出し元

- [00857f88](../00857/00857f88.md)

## 呼び出し先

- [0046cd34](../0046c/0046cd34.md)
- [0047ec4c](../0047e/0047ec4c.md)
- [00752fe4](../00752/00752fe4.md)
- [009cdee4](../009cd/009cdee4.md)
- [009d6e10](../009d6/009d6e10.md)
- [00a6e1c4](../00a6e/00a6e1c4.md)
- [00ab3ccc](../00ab3/00ab3ccc.md)
- [00c55020](../00c55/00c55020.md)
- [00c59160](../00c59/00c59160.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 9740 bytes

~~~c

void FUN_00a6efbc(long param_1)

{
  int *piVar1;
  long lVar2;
  int iVar3;
  int iVar4;
  undefined8 uVar5;
  long lVar6;
  long lVar7;
  long *plVar8;
  long *plVar9;
  undefined8 local_80;
  long *plStack_78;
  long local_68;
  
  plVar8 = DAT_00ca5ca8;
  lVar2 = tpidr_el0;
  local_68 = *(long *)(lVar2 + 0x28);
  DAT_00ca5ca8 = DAT_00ca5cb8;
  DAT_00ca5cb8 = plVar8;
  uVar5 = _Znwm(0x430);
  FUN_00a6e1c4(uVar5,param_1);
  piVar1 = (int *)((long)&fde_table_entry_00332070.data_loc + param_1);
  if (DAT_00ca5cb8 != (long *)0x0) {
    lVar7 = *DAT_00ca5cb8;
    DAT_00ca5cb8 = (long *)uVar5;
    (**(code **)(lVar7 + 8))();
    uVar5 = DAT_00ca5cb8;
  }
  DAT_00ca5cb8 = (long *)uVar5;
  FUN_009d6e10(param_1);
  lVar7 = -0x3bc0;
  do {
    plVar8 = *(long **)(param_1 + lVar7 + 0x74e0);
    lVar6 = param_1 + 0x3918 + lVar7;
    *(undefined8 *)(lVar6 + 0x3bc8) = 0;
    *(undefined8 *)(lVar6 + 0x3bc0) = 0;
    if ((plVar8 != (long *)0x0) && (lVar6 = FUN_00c55020(0xffffffffffffffff,plVar8 + 1), lVar6 == 0)
       ) {
      (**(code **)(*plVar8 + 0x10))(plVar8);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
    }
    lVar7 = lVar7 + 0x10;
  } while (lVar7 != 0);
  *(undefined8 *)((long)&fde_table_entry_00332a20.data_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00332a28.initial_loc + param_1 + 2) = 0;
  *piVar1 = 0;
  *(undefined8 *)((long)&fde_table_entry_00335ee0.data_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00335ed8.data_loc + param_1) = 0;
  *(undefined4 *)((long)&fde_table_entry_00335ee8.initial_loc + param_1 + 3) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333f90.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333f88.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333fa0.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333f98.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333fb0.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333fa8.initial_loc + param_1) = 0;
  *(undefined8 *)((long)&fde_table_entry_00333fb8.initial_loc + param_1) = 0;
  *(undefined1 *)((long)&fde_table_entry_00335ed8.data_loc + param_1 + 3) = 1;
  if (((DAT_00ca6278 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca6278), iVar4 != 0)) {
    DAT_00ca6248 = 0;
    DAT_00ca6240 = &DAT_00ca6248;
    DAT_00ca6268 = 0;
    DAT_00ca6270 = 0;
    DAT_00ca6260 = 0;
    DAT_00ca6250 = 0;
    DAT_00ca6258 = &DAT_00ca6260;
    __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
    __cxa_guard_release(&DAT_00ca6278);
  }
  FUN_0047ec4c(&local_80,&DAT_00ca6240,(long)&fde_table_entry_00330d10.initial_loc + param_1,
               PTR_DAT_00c9bfd0,0x2e,0,0,0);
  plVar8 = plStack_78;
  uVar5 = local_80;
  plVar9 = *(long **)(param_1 + 0x7540);
  local_80 = 0;
  plStack_78 = (long *)0x0;
  *(long **)(param_1 + 0x7540) = plVar8;
  *(undefined8 *)(param_1 + 0x7538) = uVar5;
  if ((plVar9 != (long *)0x0) && (lVar7 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar7 == 0))
  {
    (**(code **)(*plVar9 + 0x10))(plVar9);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
  }
  plVar8 = plStack_78;
                    /* try { // try from 00a6f184 to 00b6f193 has its CatchHandler @ 00a7924c */
  if ((plStack_78 != (long *)0x0) &&
     (lVar7 = FUN_00c55020(0xffffffffffffffff,plStack_78 + 1), lVar7 == 0)) {
    (**(code **)(*plVar8 + 0x10))(plVar8);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
  }
                    /* try { // try from 00a6f4cc to 00b6f4db has its CatchHandler @ 00a791ac */
  if (((DAT_00ca6278 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca6278), iVar4 != 0)) {
                    /* try { // try from 00a6f4dc to 00b6f54b has its CatchHandler @ 00a65340 */
    DAT_00ca6248 = 0;
    DAT_00ca6240 = &DAT_00ca6248;
    DAT_00ca6268 = 0;
    DAT_00ca6270 = 0;
    DAT_00ca6260 = 0;
    DAT_00ca6250 = 0;
    DAT_00ca6258 = &DAT_00ca6260;
    __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
    __cxa_guard_release(&DAT_00ca6278);
  }
                    /* try { // try from 00a6f1d0 to 00b6f1df has its CatchHandler @ 00a79248 */
  FUN_0047ec4c(&local_80,&DAT_00ca6240,(long)&fde_table_entry_00330d28.initial_loc + param_1,
               PTR_DAT_00c9bfd0,0x18,0,0,0);
  plVar8 = plStack_78;
  uVar5 = local_80;
  plVar9 = *(long **)(param_1 + 0x7550);
  local_80 = 0;
  plStack_78 = (long *)0x0;
  *(long **)(param_1 + 0x7550) = plVar8;
  *(undefined8 *)(param_1 + 0x7548) = uVar5;
  if ((plVar9 != (long *)0x0) && (lVar7 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar7 == 0))
  {
    (**(code **)(*plVar9 + 0x10))(plVar9);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
  }
                    /* try { // try from 00a6f21c to 00b6f22b has its CatchHandler @ 00a79244 */
  plVar8 = plStack_78;
  if ((plStack_78 != (long *)0x0) &&
     (lVar7 = FUN_00c55020(0xffffffffffffffff,plStack_78 + 1), lVar7 == 0)) {
    (**(code **)(*plVar8 + 0x10))(plVar8);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
  }
  FUN_00752fe4();
  if (((DAT_00ca6278 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca6278), iVar4 != 0)) {
    DAT_00ca6248 = 0;
    DAT_00ca6240 = &DAT_00ca6248;
                    /* try { // try from 00a6f54c to 00b6f55b has its CatchHandler @ 00a79240 */
    DAT_00ca6268 = 0;
    DAT_00ca6270 = 0;
    DAT_00ca6260 = 0;
    DAT_00ca6250 = 0;
    DAT_00ca6258 = &DAT_00ca6260;
    __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
    __cxa_guard_release(&DAT_00ca6278);
  }
                    /* try { // try from 00a6f268 to 00b6f2c3 has its CatchHandler @ 00a79254 */
  FUN_0047ec4c(&local_80,&DAT_00ca6240,(long)&fde_table_entry_00330e90.initial_loc + param_1,
               PTR_DAT_00c9bfd0,0x16,1,0,0);
  plVar8 = plStack_78;
  uVar5 = local_80;
  plVar9 = *(long **)(param_1 + 0x7580);
  local_80 = 0;
  plStack_78 = (long *)0x0;
  *(long **)(param_1 + 0x7580) = plVar8;
  *(undefined8 *)(param_1 + 0x7578) = uVar5;
  if ((plVar9 != (long *)0x0) && (lVar7 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar7 == 0))
  {
    (**(code **)(*plVar9 + 0x10))(plVar9);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
  }
  plVar8 = plStack_78;
  if ((plStack_78 != (long *)0x0) &&
     (lVar7 = FUN_00c55020(0xffffffffffffffff,plStack_78 + 1), lVar7 == 0)) {
    (**(code **)(*plVar8 + 0x10))(plVar8);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
  }
  if (((DAT_00ca6278 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca6278), iVar4 != 0)) {
    DAT_00ca6248 = 0;
                    /* try { // try from 00a6f598 to 00b6f5eb has its CatchHandler @ 00a79250 */
    DAT_00ca6240 = &DAT_00ca6248;
    DAT_00ca6268 = 0;
    DAT_00ca6270 = 0;
    DAT_00ca6260 = 0;
    DAT_00ca6250 = 0;
    DAT_00ca6258 = &DAT_00ca6260;
    __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
    __cxa_guard_release(&DAT_00ca6278);
  }
                    /* try { // try from 00a6f300 to 00b6f30f has its CatchHandler @ 00a791c0 */
                    /* try { // try from 00a6f310 to 00b6f39b has its CatchHandler @ 00a65340 */
  FUN_0047ec4c(&local_80,&DAT_00ca6240,(long)&fde_table_entry_00330ea8.initial_loc + param_1,
               PTR_DAT_00c9bfd0,0x16,1,0,0);
  plVar8 = plStack_78;
  uVar5 = local_80;
  plVar9 = *(long **)(param_1 + 0x7590);
  local_80 = 0;
  plStack_78 = (long *)0x0;
  *(long **)(param_1 + 0x7590) = plVar8;
  *(undefined8 *)(param_1 + 0x7588) = uVar5;
  if ((plVar9 != (long *)0x0) && (lVar7 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar7 == 0))
  {
    (**(code **)(*plVar9 + 0x10))(plVar9);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
  }
  plVar8 = plStack_78;
  if ((plStack_78 != (long *)0x0) &&
     (lVar7 = FUN_00c55020(0xffffffffffffffff,plStack_78 + 1), lVar7 == 0)) {
    (**(code **)(*plVar8 + 0x10))(plVar8);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
  }
  iVar3 = FUN_0046cd34(param_1);
                    /* try { // try from 00a6f39c to 00b6f3ab has its CatchHandler @ 00a791ac */
                    /* try { // try from 00a6f3ac to 00b6f433 has its CatchHandler @ 00a65340 */
  iVar4 = *(int *)(param_1 + 0xcb48);
  *(undefined4 *)((long)&fde_table_entry_00335f38.data_loc + param_1) = 0xe6;
  *(undefined4 *)((long)&fde_table_entry_00333c88.initial_loc + param_1) = 0x58;
  *(undefined8 *)((long)&fde_table_entry_00333c80.initial_loc + param_1) = DAT_002c3ec8;
  *piVar1 = iVar4 * -0xe6;
  *(int *)((long)&fde_table_entry_00333c78.data_loc + param_1) = (int)((double)iVar3 * 0.5 + -255.0)
  ;
  *(undefined4 *)(param_1 + (long)iVar4 * 4 + 0xcb4c) = 1;
  FUN_009cdee4(param_1);
  *(bool *)(param_1 + 0x332a24) = 0x1c < *(int *)(param_1 + 0xcb48);
  iVar4 = FUN_0046cd34(param_1);
  *(undefined2 *)((long)&fde_table_entry_00338400.data_loc + param_1) = 0;
  if (iVar4 < 0) {
    iVar4 = iVar4 + 1;
  }
  *(undefined1 *)((long)&fde_table_entry_00338320.initial_loc + param_1) = 0;
                    /* try { // try from 00a6f434 to 00b6f443 has its CatchHandler @ 00a791ac */
  *(undefined1 *)((long)&fde_table_entry_00338328.data_loc + param_1) = 0;
  *(undefined1 *)((long)&fde_table_entry_00338338.initial_loc + param_1) = 0;
  *(int *)((long)&fde_table_entry_00332078.data_loc + param_1) = iVar4 >> 1;
  FUN_00ab3ccc(param_1);
                    /* try { // try from 00a6f444 to 00b6f4cb has its CatchHandler @ 00a65340 */
  if (*(long *)(lVar2 + 0x28) == local_68) {
    return;
  }
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 00a6f5ec to 00b6f677 has its CatchHandler @ 00a65340 */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a6efbc"></a> `00a6efbc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00a6efc0"></a> `00a6efc0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a6efc4"></a> `00a6efc4` | `fc 6f 03 a9` | stp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a6efc8"></a> `00a6efc8` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00a6efcc"></a> `00a6efcc` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a6efd0"></a> `00a6efd0` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00a6efd4"></a> `00a6efd4` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a6efd8"></a> `00a6efd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00a6efdc"></a> `00a6efdc` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00a6efe0"></a> `00a6efe0` | `b5 11 00 f0` | adrp x21,0xca5000 | `FALL_THROUGH`
<a id="insn-00a6efe4"></a> `00a6efe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a6efe8"></a> `00a6efe8` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00a6efec"></a> `00a6efec` | `00 86 80 52` | mov w0,#0x430 | `FALL_THROUGH`
<a id="insn-00a6eff0"></a> `00a6eff0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a6eff4"></a> `00a6eff4` | `a8 11 00 f0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-00a6eff8"></a> `00a6eff8` | `a9 5e 46 f9` | ldr x9,[x21, #0xcb8] | `FALL_THROUGH`
<a id="insn-00a6effc"></a> `00a6effc` | `0a 55 46 f9` | ldr x10,[x8, #0xca8] | `FALL_THROUGH`
<a id="insn-00a6f000"></a> `00a6f000` | `09 55 06 f9` | str x9,[x8, #0xca8] | `FALL_THROUGH`
<a id="insn-00a6f004"></a> `00a6f004` | `aa 5e 06 f9` | str x10,[x21, #0xcb8] | `FALL_THROUGH`
<a id="insn-00a6f008"></a> `00a6f008` | `6e a8 07 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f00c"></a> `00a6f00c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00a6f010"></a> `00a6f010` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00a6f014"></a> `00a6f014` | `6c fc ff 97` | bl 0x00a6e1c4 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f018"></a> `00a6f018` | `68 e2 4c 91` | add x8,x19,#0x338, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f01c"></a> `00a6f01c` | `69 d6 4c 91` | add x9,x19,#0x335, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f020"></a> `00a6f020` | `6a ce 4c 91` | add x10,x19,#0x333, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f024"></a> `00a6f024` | `6b ca 4c 91` | add x11,x19,#0x332, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f028"></a> `00a6f028` | `17 81 0c 91` | add x23,x8,#0x320 | `FALL_THROUGH`
<a id="insn-00a6f02c"></a> `00a6f02c` | `a0 5e 46 f9` | ldr x0,[x21, #0xcb8] | `FALL_THROUGH`
<a id="insn-00a6f030"></a> `00a6f030` | `08 a7 8e 52` | mov w8,#0x7538 | `FALL_THROUGH`
<a id="insn-00a6f034"></a> `00a6f034` | `3b 7d 3b 91` | add x27,x9,#0xedf | `FALL_THROUGH`
<a id="insn-00a6f038"></a> `00a6f038` | `5a f1 31 91` | add x26,x10,#0xc7c | `FALL_THROUGH`
<a id="insn-00a6f03c"></a> `00a6f03c` | `78 d1 01 91` | add x24,x11,#0x74 | `FALL_THROUGH`
<a id="insn-00a6f040"></a> `00a6f040` | `7c 02 08 8b` | add x28,x19,x8 | `FALL_THROUGH`
<a id="insn-00a6f044"></a> `00a6f044` | `b4 5e 06 f9` | str x20,[x21, #0xcb8] | `FALL_THROUGH`
<a id="insn-00a6f048"></a> `00a6f048` | `80 00 00 b4` | cbz x0,0x00a6f058 | `CONDITIONAL_JUMP`
<a id="insn-00a6f04c"></a> `00a6f04c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00a6f050"></a> `00a6f050` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f054"></a> `00a6f054` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f058"></a> `00a6f058` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a6f05c"></a> `00a6f05c` | `6d 9f fd 97` | bl 0x009d6e10 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f060"></a> `00a6f060` | `08 23 87 52` | mov w8,#0x3918 | `FALL_THROUGH`
<a id="insn-00a6f064"></a> `00a6f064` | `f9 77 87 92` | mov x25,#-0x3bc0 | `FALL_THROUGH`
<a id="insn-00a6f068"></a> `00a6f068` | `75 02 08 8b` | add x21,x19,x8 | `FALL_THROUGH`
<a id="insn-00a6f06c"></a> `00a6f06c` | `03 00 00 14` | b 0x00a6f078 | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f070"></a> `00a6f070` | `39 43 00 b1` | adds x25,x25,#0x10 | `FALL_THROUGH`
<a id="insn-00a6f074"></a> `00a6f074` | `40 02 00 54` | b.eq 0x00a6f0bc | `CONDITIONAL_JUMP`
<a id="insn-00a6f078"></a> `00a6f078` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00a6f07c"></a> `00a6f07c` | `68 02 19 8b` | add x8,x19,x25 | `FALL_THROUGH`
<a id="insn-00a6f080"></a> `00a6f080` | `14 71 7a f9` | ldr x20,[x8, #0x74e0] | `FALL_THROUGH`
<a id="insn-00a6f084"></a> `00a6f084` | `a8 02 19 8b` | add x8,x21,x25 | `FALL_THROUGH`
<a id="insn-00a6f088"></a> `00a6f088` | `00 f1 8e 3d` | str q0,[x8, #0x3bc0] | `FALL_THROUGH`
<a id="insn-00a6f08c"></a> `00a6f08c` | `34 ff ff b4` | cbz x20,0x00a6f070 | `CONDITIONAL_JUMP`
<a id="insn-00a6f090"></a> `00a6f090` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f094"></a> `00a6f094` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f098"></a> `00a6f098` | `e2 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f09c"></a> `00a6f09c` | `a0 fe ff b5` | cbnz x0,0x00a6f070 | `CONDITIONAL_JUMP`
<a id="insn-00a6f0a0"></a> `00a6f0a0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f0a4"></a> `00a6f0a4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f0a8"></a> `00a6f0a8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f0ac"></a> `00a6f0ac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f0b0"></a> `00a6f0b0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f0b4"></a> `00a6f0b4` | `3f a8 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f0b8"></a> `00a6f0b8` | `ee ff ff 17` | b 0x00a6f070 | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f0bc"></a> `00a6f0bc` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00a6f0c0"></a> `00a6f0c0` | `08 c3 26 91` | add x8,x24,#0x9b0 | `FALL_THROUGH`
<a id="insn-00a6f0c4"></a> `00a6f0c4` | `69 d6 4c 91` | add x9,x19,#0x335, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f0c8"></a> `00a6f0c8` | `1f db 04 f9` | str xzr,[x24, #0x9b0] | `FALL_THROUGH`
<a id="insn-00a6f0cc"></a> `00a6f0cc` | `b9 11 00 f0` | adrp x25,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f0d0"></a> `00a6f0d0` | `39 e3 09 91` | add x25,x25,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f0d4"></a> `00a6f0d4` | `1f 61 00 f8` | stur xzr,[x8, #0x6] | `FALL_THROUGH`
<a id="insn-00a6f0d8"></a> `00a6f0d8` | `28 71 3b 91` | add x8,x9,#0xedc | `FALL_THROUGH`
<a id="insn-00a6f0dc"></a> `00a6f0dc` | `69 ce 4c 91` | add x9,x19,#0x333, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f0e0"></a> `00a6f0e0` | `29 21 3e 91` | add x9,x9,#0xf88 | `FALL_THROUGH`
<a id="insn-00a6f0e4"></a> `00a6f0e4` | `1f 03 00 b9` | str wzr,[x24] | `FALL_THROUGH`
<a id="insn-00a6f0e8"></a> `00a6f0e8` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-00a6f0ec"></a> `00a6f0ec` | `1f f1 00 b8` | stur wzr,[x8, #0xf] | `FALL_THROUGH`
<a id="insn-00a6f0f0"></a> `00a6f0f0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a6f0f4"></a> `00a6f0f4` | `20 01 00 ad` | stp q0,q0,[x9] | `FALL_THROUGH`
<a id="insn-00a6f0f8"></a> `00a6f0f8` | `20 09 80 3d` | str q0,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00a6f0fc"></a> `00a6f0fc` | `3f 19 00 f9` | str xzr,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-00a6f100"></a> `00a6f100` | `68 03 00 39` | strb w8,[x27] | `FALL_THROUGH`
<a id="insn-00a6f104"></a> `00a6f104` | `28 ff df 08` | ldarb w8,[x25] | `FALL_THROUGH`
<a id="insn-00a6f108"></a> `00a6f108` | `68 1b 00 36` | tbz w8,#0x0,0x00a6f474 | `CONDITIONAL_JUMP`
<a id="insn-00a6f10c"></a> `00a6f10c` | `62 11 00 90` | adrp x2,0xc9b000 | `FALL_THROUGH`
<a id="insn-00a6f110"></a> `00a6f110` | `b4 11 00 f0` | adrp x20,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f114"></a> `00a6f114` | `94 02 09 91` | add x20,x20,#0x240 | `FALL_THROUGH`
<a id="insn-00a6f118"></a> `00a6f118` | `42 e8 47 f9` | ldr x2,[x2, #0xfd0] | `FALL_THROUGH`
<a id="insn-00a6f11c"></a> `00a6f11c` | `69 c2 4c 91` | add x9,x19,#0x330, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f120"></a> `00a6f120` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00a6f124"></a> `00a6f124` | `21 41 34 91` | add x1,x9,#0xd10 | `FALL_THROUGH`
<a id="insn-00a6f128"></a> `00a6f128` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f12c"></a> `00a6f12c` | `c3 05 80 52` | mov w3,#0x2e | `FALL_THROUGH`
<a id="insn-00a6f130"></a> `00a6f130` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00a6f134"></a> `00a6f134` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00a6f138"></a> `00a6f138` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00a6f13c"></a> `00a6f13c` | `c4 3e e8 97` | bl 0x0047ec4c | `UNCONDITIONAL_CALL`
<a id="insn-00a6f140"></a> `00a6f140` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00a6f144"></a> `00a6f144` | `75 a2 7a f9` | ldr x21,[x19, #0x7540] | `FALL_THROUGH`
<a id="insn-00a6f148"></a> `00a6f148` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00a6f14c"></a> `00a6f14c` | `80 03 80 3d` | str q0,[x28] | `FALL_THROUGH`
<a id="insn-00a6f150"></a> `00a6f150` | `75 01 00 b4` | cbz x21,0x00a6f17c | `CONDITIONAL_JUMP`
<a id="insn-00a6f154"></a> `00a6f154` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f158"></a> `00a6f158` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f15c"></a> `00a6f15c` | `b1 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f160"></a> `00a6f160` | `e0 00 00 b5` | cbnz x0,0x00a6f17c | `CONDITIONAL_JUMP`
<a id="insn-00a6f164"></a> `00a6f164` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f168"></a> `00a6f168` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f16c"></a> `00a6f16c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f170"></a> `00a6f170` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f174"></a> `00a6f174` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f178"></a> `00a6f178` | `0e a8 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f17c"></a> `00a6f17c` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f180"></a> `00a6f180` | `75 01 00 b4` | cbz x21,0x00a6f1ac | `CONDITIONAL_JUMP`
<a id="insn-00a6f184"></a> `00a6f184` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f188"></a> `00a6f188` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f18c"></a> `00a6f18c` | `a5 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f190"></a> `00a6f190` | `e0 00 00 b5` | cbnz x0,0x00a6f1ac | `CONDITIONAL_JUMP`
<a id="insn-00a6f194"></a> `00a6f194` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f198"></a> `00a6f198` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f19c"></a> `00a6f19c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f1a0"></a> `00a6f1a0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f1a4"></a> `00a6f1a4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f1a8"></a> `00a6f1a8` | `02 a8 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f1ac"></a> `00a6f1ac` | `28 ff df 08` | ldarb w8,[x25] | `FALL_THROUGH`
<a id="insn-00a6f1b0"></a> `00a6f1b0` | `e8 18 00 36` | tbz w8,#0x0,0x00a6f4cc | `CONDITIONAL_JUMP`
<a id="insn-00a6f1b4"></a> `00a6f1b4` | `62 11 00 90` | adrp x2,0xc9b000 | `FALL_THROUGH`
<a id="insn-00a6f1b8"></a> `00a6f1b8` | `69 c2 4c 91` | add x9,x19,#0x330, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f1bc"></a> `00a6f1bc` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00a6f1c0"></a> `00a6f1c0` | `42 e8 47 f9` | ldr x2,[x2, #0xfd0] | `FALL_THROUGH`
<a id="insn-00a6f1c4"></a> `00a6f1c4` | `21 a1 34 91` | add x1,x9,#0xd28 | `FALL_THROUGH`
<a id="insn-00a6f1c8"></a> `00a6f1c8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f1cc"></a> `00a6f1cc` | `03 03 80 52` | mov w3,#0x18 | `FALL_THROUGH`
<a id="insn-00a6f1d0"></a> `00a6f1d0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00a6f1d4"></a> `00a6f1d4` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00a6f1d8"></a> `00a6f1d8` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00a6f1dc"></a> `00a6f1dc` | `9c 3e e8 97` | bl 0x0047ec4c | `UNCONDITIONAL_CALL`
<a id="insn-00a6f1e0"></a> `00a6f1e0` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00a6f1e4"></a> `00a6f1e4` | `75 aa 7a f9` | ldr x21,[x19, #0x7550] | `FALL_THROUGH`
<a id="insn-00a6f1e8"></a> `00a6f1e8` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00a6f1ec"></a> `00a6f1ec` | `80 07 80 3d` | str q0,[x28, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f1f0"></a> `00a6f1f0` | `75 01 00 b4` | cbz x21,0x00a6f21c | `CONDITIONAL_JUMP`
<a id="insn-00a6f1f4"></a> `00a6f1f4` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f1f8"></a> `00a6f1f8` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f1fc"></a> `00a6f1fc` | `89 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f200"></a> `00a6f200` | `e0 00 00 b5` | cbnz x0,0x00a6f21c | `CONDITIONAL_JUMP`
<a id="insn-00a6f204"></a> `00a6f204` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f208"></a> `00a6f208` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f20c"></a> `00a6f20c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f210"></a> `00a6f210` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f214"></a> `00a6f214` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f218"></a> `00a6f218` | `e6 a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f21c"></a> `00a6f21c` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f220"></a> `00a6f220` | `75 01 00 b4` | cbz x21,0x00a6f24c | `CONDITIONAL_JUMP`
<a id="insn-00a6f224"></a> `00a6f224` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f228"></a> `00a6f228` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f22c"></a> `00a6f22c` | `7d 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f230"></a> `00a6f230` | `e0 00 00 b5` | cbnz x0,0x00a6f24c | `CONDITIONAL_JUMP`
<a id="insn-00a6f234"></a> `00a6f234` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f238"></a> `00a6f238` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f23c"></a> `00a6f23c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f240"></a> `00a6f240` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f244"></a> `00a6f244` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f248"></a> `00a6f248` | `da a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f24c"></a> `00a6f24c` | `66 8f f3 97` | bl 0x00752fe4 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f250"></a> `00a6f250` | `28 ff df 08` | ldarb w8,[x25] | `FALL_THROUGH`
<a id="insn-00a6f254"></a> `00a6f254` | `68 16 00 36` | tbz w8,#0x0,0x00a6f520 | `CONDITIONAL_JUMP`
<a id="insn-00a6f258"></a> `00a6f258` | `62 11 00 90` | adrp x2,0xc9b000 | `FALL_THROUGH`
<a id="insn-00a6f25c"></a> `00a6f25c` | `69 c2 4c 91` | add x9,x19,#0x330, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f260"></a> `00a6f260` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00a6f264"></a> `00a6f264` | `42 e8 47 f9` | ldr x2,[x2, #0xfd0] | `FALL_THROUGH`
<a id="insn-00a6f268"></a> `00a6f268` | `21 41 3a 91` | add x1,x9,#0xe90 | `FALL_THROUGH`
<a id="insn-00a6f26c"></a> `00a6f26c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f270"></a> `00a6f270` | `c3 02 80 52` | mov w3,#0x16 | `FALL_THROUGH`
<a id="insn-00a6f274"></a> `00a6f274` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00a6f278"></a> `00a6f278` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00a6f27c"></a> `00a6f27c` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00a6f280"></a> `00a6f280` | `73 3e e8 97` | bl 0x0047ec4c | `UNCONDITIONAL_CALL`
<a id="insn-00a6f284"></a> `00a6f284` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00a6f288"></a> `00a6f288` | `75 c2 7a f9` | ldr x21,[x19, #0x7580] | `FALL_THROUGH`
<a id="insn-00a6f28c"></a> `00a6f28c` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00a6f290"></a> `00a6f290` | `80 13 80 3d` | str q0,[x28, #0x40] | `FALL_THROUGH`
<a id="insn-00a6f294"></a> `00a6f294` | `75 01 00 b4` | cbz x21,0x00a6f2c0 | `CONDITIONAL_JUMP`
<a id="insn-00a6f298"></a> `00a6f298` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f29c"></a> `00a6f29c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f2a0"></a> `00a6f2a0` | `60 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f2a4"></a> `00a6f2a4` | `e0 00 00 b5` | cbnz x0,0x00a6f2c0 | `CONDITIONAL_JUMP`
<a id="insn-00a6f2a8"></a> `00a6f2a8` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f2ac"></a> `00a6f2ac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f2b0"></a> `00a6f2b0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f2b4"></a> `00a6f2b4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f2b8"></a> `00a6f2b8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f2bc"></a> `00a6f2bc` | `bd a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f2c0"></a> `00a6f2c0` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f2c4"></a> `00a6f2c4` | `75 01 00 b4` | cbz x21,0x00a6f2f0 | `CONDITIONAL_JUMP`
<a id="insn-00a6f2c8"></a> `00a6f2c8` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f2cc"></a> `00a6f2cc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f2d0"></a> `00a6f2d0` | `54 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f2d4"></a> `00a6f2d4` | `e0 00 00 b5` | cbnz x0,0x00a6f2f0 | `CONDITIONAL_JUMP`
<a id="insn-00a6f2d8"></a> `00a6f2d8` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00a6f2dc"></a> `00a6f2dc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f2e0"></a> `00a6f2e0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f2e4"></a> `00a6f2e4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f2e8"></a> `00a6f2e8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a6f2ec"></a> `00a6f2ec` | `b1 a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f2f0"></a> `00a6f2f0` | `28 ff df 08` | ldarb w8,[x25] | `FALL_THROUGH`
<a id="insn-00a6f2f4"></a> `00a6f2f4` | `08 14 00 36` | tbz w8,#0x0,0x00a6f574 | `CONDITIONAL_JUMP`
<a id="insn-00a6f2f8"></a> `00a6f2f8` | `62 11 00 90` | adrp x2,0xc9b000 | `FALL_THROUGH`
<a id="insn-00a6f2fc"></a> `00a6f2fc` | `69 c2 4c 91` | add x9,x19,#0x330, LSL #12 | `FALL_THROUGH`
<a id="insn-00a6f300"></a> `00a6f300` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f304"></a> `00a6f304` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00a6f308"></a> `00a6f308` | `42 e8 47 f9` | ldr x2,[x2, #0xfd0] | `FALL_THROUGH`
<a id="insn-00a6f30c"></a> `00a6f30c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00a6f310"></a> `00a6f310` | `21 a1 3a 91` | add x1,x9,#0xea8 | `FALL_THROUGH`
<a id="insn-00a6f314"></a> `00a6f314` | `c3 02 80 52` | mov w3,#0x16 | `FALL_THROUGH`
<a id="insn-00a6f318"></a> `00a6f318` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00a6f31c"></a> `00a6f31c` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00a6f320"></a> `00a6f320` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00a6f324"></a> `00a6f324` | `4a 3e e8 97` | bl 0x0047ec4c | `UNCONDITIONAL_CALL`
<a id="insn-00a6f328"></a> `00a6f328` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00a6f32c"></a> `00a6f32c` | `74 ca 7a f9` | ldr x20,[x19, #0x7590] | `FALL_THROUGH`
<a id="insn-00a6f330"></a> `00a6f330` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00a6f334"></a> `00a6f334` | `80 17 80 3d` | str q0,[x28, #0x50] | `FALL_THROUGH`
<a id="insn-00a6f338"></a> `00a6f338` | `74 01 00 b4` | cbz x20,0x00a6f364 | `CONDITIONAL_JUMP`
<a id="insn-00a6f33c"></a> `00a6f33c` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f340"></a> `00a6f340` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f344"></a> `00a6f344` | `37 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f348"></a> `00a6f348` | `e0 00 00 b5` | cbnz x0,0x00a6f364 | `CONDITIONAL_JUMP`
<a id="insn-00a6f34c"></a> `00a6f34c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f350"></a> `00a6f350` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f354"></a> `00a6f354` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f358"></a> `00a6f358` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f35c"></a> `00a6f35c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f360"></a> `00a6f360` | `94 a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f364"></a> `00a6f364` | `f4 07 40 f9` | ldr x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f368"></a> `00a6f368` | `74 01 00 b4` | cbz x20,0x00a6f394 | `CONDITIONAL_JUMP`
<a id="insn-00a6f36c"></a> `00a6f36c` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00a6f370"></a> `00a6f370` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a6f374"></a> `00a6f374` | `2b 97 07 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f378"></a> `00a6f378` | `e0 00 00 b5` | cbnz x0,0x00a6f394 | `CONDITIONAL_JUMP`
<a id="insn-00a6f37c"></a> `00a6f37c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f380"></a> `00a6f380` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f384"></a> `00a6f384` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f388"></a> `00a6f388` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a6f38c"></a> `00a6f38c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a6f390"></a> `00a6f390` | `88 a7 07 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f394"></a> `00a6f394` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a6f398"></a> `00a6f398` | `67 f6 e7 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f39c"></a> `00a6f39c` | `08 00 dc d2` | mov x8,#0xe00000000000 | `FALL_THROUGH`
<a id="insn-00a6f3a0"></a> `00a6f3a0` | `00 00 62 1e` | scvtf d0,w0 | `FALL_THROUGH`
<a id="insn-00a6f3a4"></a> `00a6f3a4` | `01 10 6c 1e` | fmov d1,0x3fe0000000000000 | `FALL_THROUGH`
<a id="insn-00a6f3a8"></a> `00a6f3a8` | `e8 0d f8 f2` | movk x8,#0xc06f, LSL #48 | `FALL_THROUGH`
<a id="insn-00a6f3ac"></a> `00a6f3ac` | `14 69 99 52` | mov w20,#0xcb48 | `FALL_THROUGH`
<a id="insn-00a6f3b0"></a> `00a6f3b0` | `a9 c2 ff 90` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00a6f3b4"></a> `00a6f3b4` | `02 01 67 9e` | fmov d2,x8 | `FALL_THROUGH`
<a id="insn-00a6f3b8"></a> `00a6f3b8` | `6b 6a b4 b8` | ldrsw x11,[x19, x20, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a6f3bc"></a> `00a6f3bc` | `ac 1c 80 12` | mov w12,#0xffffff1a | `FALL_THROUGH`
<a id="insn-00a6f3c0"></a> `00a6f3c0` | `ca 1c 80 52` | mov w10,#0xe6 | `FALL_THROUGH`
<a id="insn-00a6f3c4"></a> `00a6f3c4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a6f3c8"></a> `00a6f3c8` | `6a d3 05 b8` | stur w10,[x27, #0x5d] | `FALL_THROUGH`
<a id="insn-00a6f3cc"></a> `00a6f3cc` | `0a 0b 80 52` | mov w10,#0x58 | `FALL_THROUGH`
<a id="insn-00a6f3d0"></a> `00a6f3d0` | `00 08 41 1f` | fmadd d0,d0,d1,d2 | `FALL_THROUGH`
<a id="insn-00a6f3d4"></a> `00a6f3d4` | `4a 0f 00 b9` | str w10,[x26, #0xc] | `FALL_THROUGH`
<a id="insn-00a6f3d8"></a> `00a6f3d8` | `8a 69 99 52` | mov w10,#0xcb4c | `FALL_THROUGH`
<a id="insn-00a6f3dc"></a> `00a6f3dc` | `08 00 78 1e` | fcvtzs w8,d0 | `FALL_THROUGH`
<a id="insn-00a6f3e0"></a> `00a6f3e0` | `20 65 47 fd` | ldr d0,[x9, #0xec8] | `FALL_THROUGH`
<a id="insn-00a6f3e4"></a> `00a6f3e4` | `69 7d 0c 1b` | mul w9,w11,w12 | `FALL_THROUGH`
<a id="insn-00a6f3e8"></a> `00a6f3e8` | `40 43 00 fc` | stur d0,[x26, #0x4] | `FALL_THROUGH`
<a id="insn-00a6f3ec"></a> `00a6f3ec` | `09 03 00 b9` | str w9,[x24] | `FALL_THROUGH`
<a id="insn-00a6f3f0"></a> `00a6f3f0` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00a6f3f4"></a> `00a6f3f4` | `48 03 00 b9` | str w8,[x26] | `FALL_THROUGH`
<a id="insn-00a6f3f8"></a> `00a6f3f8` | `68 0a 0b 8b` | add x8,x19,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00a6f3fc"></a> `00a6f3fc` | `09 69 2a b8` | str w9,[x8, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a6f400"></a> `00a6f400` | `b9 7a fd 97` | bl 0x009cdee4 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f404"></a> `00a6f404` | `68 6a 74 b8` | ldr w8,[x19, x20, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a6f408"></a> `00a6f408` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a6f40c"></a> `00a6f40c` | `1f 71 00 71` | cmp w8,#0x1c | `FALL_THROUGH`
<a id="insn-00a6f410"></a> `00a6f410` | `e8 d7 9f 1a` | cset w8,gt | `FALL_THROUGH`
<a id="insn-00a6f414"></a> `00a6f414` | `08 c3 26 39` | strb w8,[x24, #0x9b0] | `FALL_THROUGH`
<a id="insn-00a6f418"></a> `00a6f418` | `47 f6 e7 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f41c"></a> `00a6f41c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00a6f420"></a> `00a6f420` | `ff ca 01 79` | strh wzr,[x23, #0xe4] | `FALL_THROUGH`
<a id="insn-00a6f424"></a> `00a6f424` | `08 a4 80 1a` | cinc w8,w0,lt | `FALL_THROUGH`
<a id="insn-00a6f428"></a> `00a6f428` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a6f42c"></a> `00a6f42c` | `ff 02 00 39` | strb wzr,[x23] | `FALL_THROUGH`
<a id="insn-00a6f430"></a> `00a6f430` | `08 7d 01 13` | asr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a6f434"></a> `00a6f434` | `ff 32 00 39` | strb wzr,[x23, #0xc] | `FALL_THROUGH`
<a id="insn-00a6f438"></a> `00a6f438` | `ff 62 00 39` | strb wzr,[x23, #0x18] | `FALL_THROUGH`
<a id="insn-00a6f43c"></a> `00a6f43c` | `08 0b 00 b9` | str w8,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00a6f440"></a> `00a6f440` | `23 12 01 94` | bl 0x00ab3ccc | `UNCONDITIONAL_CALL`
<a id="insn-00a6f444"></a> `00a6f444` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00a6f448"></a> `00a6f448` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a6f44c"></a> `00a6f44c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a6f450"></a> `00a6f450` | `e1 0c 00 54` | b.ne 0x00a6f5ec | `CONDITIONAL_JUMP`
<a id="insn-00a6f454"></a> `00a6f454` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a6f458"></a> `00a6f458` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00a6f45c"></a> `00a6f45c` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a6f460"></a> `00a6f460` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00a6f464"></a> `00a6f464` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a6f468"></a> `00a6f468` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a6f46c"></a> `00a6f46c` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00a6f470"></a> `00a6f470` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a6f474"></a> `00a6f474` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f478"></a> `00a6f478` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f47c"></a> `00a6f47c` | `41 a7 07 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f480"></a> `00a6f480` | `60 e4 ff 34` | cbz w0,0x00a6f10c | `CONDITIONAL_JUMP`
<a id="insn-00a6f484"></a> `00a6f484` | `a1 11 00 f0` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f488"></a> `00a6f488` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00a6f48c"></a> `00a6f48c` | `80 d0 ff 90` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00a6f490"></a> `00a6f490` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00a6f494"></a> `00a6f494` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00a6f498"></a> `00a6f498` | `a2 0f 00 b0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00a6f49c"></a> `00a6f49c` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00a6f4a0"></a> `00a6f4a0` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00a6f4a4"></a> `00a6f4a4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00a6f4a8"></a> `00a6f4a8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00a6f4ac"></a> `00a6f4ac` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00a6f4b0"></a> `00a6f4b0` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00a6f4b4"></a> `00a6f4b4` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f4b8"></a> `00a6f4b8` | `2a a7 07 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f4bc"></a> `00a6f4bc` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f4c0"></a> `00a6f4c0` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f4c4"></a> `00a6f4c4` | `37 a7 07 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f4c8"></a> `00a6f4c8` | `11 ff ff 17` | b 0x00a6f10c | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f4cc"></a> `00a6f4cc` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f4d0"></a> `00a6f4d0` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f4d4"></a> `00a6f4d4` | `2b a7 07 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f4d8"></a> `00a6f4d8` | `e0 e6 ff 34` | cbz w0,0x00a6f1b4 | `CONDITIONAL_JUMP`
<a id="insn-00a6f4dc"></a> `00a6f4dc` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f4e0"></a> `00a6f4e0` | `80 d0 ff 90` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00a6f4e4"></a> `00a6f4e4` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00a6f4e8"></a> `00a6f4e8` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00a6f4ec"></a> `00a6f4ec` | `a2 0f 00 b0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00a6f4f0"></a> `00a6f4f0` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00a6f4f4"></a> `00a6f4f4` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f4f8"></a> `00a6f4f8` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f4fc"></a> `00a6f4fc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00a6f500"></a> `00a6f500` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00a6f504"></a> `00a6f504` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00a6f508"></a> `00a6f508` | `9f 22 01 a9` | stp xzr,x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f50c"></a> `00a6f50c` | `15 a7 07 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f510"></a> `00a6f510` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f514"></a> `00a6f514` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f518"></a> `00a6f518` | `22 a7 07 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f51c"></a> `00a6f51c` | `26 ff ff 17` | b 0x00a6f1b4 | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f520"></a> `00a6f520` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f524"></a> `00a6f524` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f528"></a> `00a6f528` | `16 a7 07 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f52c"></a> `00a6f52c` | `60 e9 ff 34` | cbz w0,0x00a6f258 | `CONDITIONAL_JUMP`
<a id="insn-00a6f530"></a> `00a6f530` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f534"></a> `00a6f534` | `80 d0 ff 90` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00a6f538"></a> `00a6f538` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00a6f53c"></a> `00a6f53c` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00a6f540"></a> `00a6f540` | `a2 0f 00 b0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00a6f544"></a> `00a6f544` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00a6f548"></a> `00a6f548` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f54c"></a> `00a6f54c` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f550"></a> `00a6f550` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00a6f554"></a> `00a6f554` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00a6f558"></a> `00a6f558` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00a6f55c"></a> `00a6f55c` | `9f 22 01 a9` | stp xzr,x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f560"></a> `00a6f560` | `00 a7 07 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f564"></a> `00a6f564` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f568"></a> `00a6f568` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f56c"></a> `00a6f56c` | `0d a7 07 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f570"></a> `00a6f570` | `3a ff ff 17` | b 0x00a6f258 | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f574"></a> `00a6f574` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f578"></a> `00a6f578` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f57c"></a> `00a6f57c` | `01 a7 07 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f580"></a> `00a6f580` | `c0 eb ff 34` | cbz w0,0x00a6f2f8 | `CONDITIONAL_JUMP`
<a id="insn-00a6f584"></a> `00a6f584` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f588"></a> `00a6f588` | `80 d0 ff 90` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00a6f58c"></a> `00a6f58c` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00a6f590"></a> `00a6f590` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00a6f594"></a> `00a6f594` | `a2 0f 00 b0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00a6f598"></a> `00a6f598` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00a6f59c"></a> `00a6f59c` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00a6f5a0"></a> `00a6f5a0` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00a6f5a4"></a> `00a6f5a4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00a6f5a8"></a> `00a6f5a8` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00a6f5ac"></a> `00a6f5ac` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00a6f5b0"></a> `00a6f5b0` | `9f 22 01 a9` | stp xzr,x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00a6f5b4"></a> `00a6f5b4` | `eb a6 07 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f5b8"></a> `00a6f5b8` | `a0 11 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00a6f5bc"></a> `00a6f5bc` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00a6f5c0"></a> `00a6f5c0` | `f8 a6 07 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00a6f5c4"></a> `00a6f5c4` | `4d ff ff 17` | b 0x00a6f2f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00a6f5ec"></a> `00a6f5ec` | `09 a7 07 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a6efbc`](#insn-00a6efbc) 範囲 `[['00a6efbc', '00a6f04b']]`
  - `CONDITIONAL_JUMP` [`00a6f048`](#insn-00a6f048) → [`00a6f058`](#insn-00a6f058)
  - `FALL_THROUGH` [`00a6f048`](#insn-00a6f048) → [`00a6f04c`](#insn-00a6f04c)
- ブロック [`00a6f04c`](#insn-00a6f04c) 範囲 `[['00a6f04c', '00a6f057']]`
  - `FALL_THROUGH` [`00a6f054`](#insn-00a6f054) → [`00a6f058`](#insn-00a6f058)
- ブロック [`00a6f058`](#insn-00a6f058) 範囲 `[['00a6f058', '00a6f06f']]`
  - `UNCONDITIONAL_JUMP` [`00a6f06c`](#insn-00a6f06c) → [`00a6f078`](#insn-00a6f078)
- ブロック [`00a6f070`](#insn-00a6f070) 範囲 `[['00a6f070', '00a6f077']]`
  - `CONDITIONAL_JUMP` [`00a6f074`](#insn-00a6f074) → [`00a6f0bc`](#insn-00a6f0bc)
  - `FALL_THROUGH` [`00a6f074`](#insn-00a6f074) → [`00a6f078`](#insn-00a6f078)
- ブロック [`00a6f078`](#insn-00a6f078) 範囲 `[['00a6f078', '00a6f08f']]`
  - `CONDITIONAL_JUMP` [`00a6f08c`](#insn-00a6f08c) → [`00a6f070`](#insn-00a6f070)
  - `FALL_THROUGH` [`00a6f08c`](#insn-00a6f08c) → [`00a6f090`](#insn-00a6f090)
- ブロック [`00a6f090`](#insn-00a6f090) 範囲 `[['00a6f090', '00a6f09f']]`
  - `CONDITIONAL_JUMP` [`00a6f09c`](#insn-00a6f09c) → [`00a6f070`](#insn-00a6f070)
  - `FALL_THROUGH` [`00a6f09c`](#insn-00a6f09c) → [`00a6f0a0`](#insn-00a6f0a0)
- ブロック [`00a6f0a0`](#insn-00a6f0a0) 範囲 `[['00a6f0a0', '00a6f0bb']]`
  - `UNCONDITIONAL_JUMP` [`00a6f0b8`](#insn-00a6f0b8) → [`00a6f070`](#insn-00a6f070)
- ブロック [`00a6f0bc`](#insn-00a6f0bc) 範囲 `[['00a6f0bc', '00a6f10b']]`
  - `CONDITIONAL_JUMP` [`00a6f108`](#insn-00a6f108) → [`00a6f474`](#insn-00a6f474)
  - `FALL_THROUGH` [`00a6f108`](#insn-00a6f108) → [`00a6f10c`](#insn-00a6f10c)
- ブロック [`00a6f10c`](#insn-00a6f10c) 範囲 `[['00a6f10c', '00a6f153']]`
  - `CONDITIONAL_JUMP` [`00a6f150`](#insn-00a6f150) → [`00a6f17c`](#insn-00a6f17c)
  - `FALL_THROUGH` [`00a6f150`](#insn-00a6f150) → [`00a6f154`](#insn-00a6f154)
- ブロック [`00a6f154`](#insn-00a6f154) 範囲 `[['00a6f154', '00a6f163']]`
  - `CONDITIONAL_JUMP` [`00a6f160`](#insn-00a6f160) → [`00a6f17c`](#insn-00a6f17c)
  - `FALL_THROUGH` [`00a6f160`](#insn-00a6f160) → [`00a6f164`](#insn-00a6f164)
- ブロック [`00a6f164`](#insn-00a6f164) 範囲 `[['00a6f164', '00a6f17b']]`
  - `FALL_THROUGH` [`00a6f178`](#insn-00a6f178) → [`00a6f17c`](#insn-00a6f17c)
- ブロック [`00a6f17c`](#insn-00a6f17c) 範囲 `[['00a6f17c', '00a6f183']]`
  - `CONDITIONAL_JUMP` [`00a6f180`](#insn-00a6f180) → [`00a6f1ac`](#insn-00a6f1ac)
  - `FALL_THROUGH` [`00a6f180`](#insn-00a6f180) → [`00a6f184`](#insn-00a6f184)
- ブロック [`00a6f184`](#insn-00a6f184) 範囲 `[['00a6f184', '00a6f193']]`
  - `CONDITIONAL_JUMP` [`00a6f190`](#insn-00a6f190) → [`00a6f1ac`](#insn-00a6f1ac)
  - `FALL_THROUGH` [`00a6f190`](#insn-00a6f190) → [`00a6f194`](#insn-00a6f194)
- ブロック [`00a6f194`](#insn-00a6f194) 範囲 `[['00a6f194', '00a6f1ab']]`
  - `FALL_THROUGH` [`00a6f1a8`](#insn-00a6f1a8) → [`00a6f1ac`](#insn-00a6f1ac)
- ブロック [`00a6f1ac`](#insn-00a6f1ac) 範囲 `[['00a6f1ac', '00a6f1b3']]`
  - `CONDITIONAL_JUMP` [`00a6f1b0`](#insn-00a6f1b0) → [`00a6f4cc`](#insn-00a6f4cc)
  - `FALL_THROUGH` [`00a6f1b0`](#insn-00a6f1b0) → [`00a6f1b4`](#insn-00a6f1b4)
- ブロック [`00a6f1b4`](#insn-00a6f1b4) 範囲 `[['00a6f1b4', '00a6f1cf']]`
  - `FALL_THROUGH` [`00a6f1cc`](#insn-00a6f1cc) → [`00a6f1d0`](#insn-00a6f1d0)
- ブロック [`00a6f1d0`](#insn-00a6f1d0) 範囲 `[['00a6f1d0', '00a6f1f3']]`
  - `CONDITIONAL_JUMP` [`00a6f1f0`](#insn-00a6f1f0) → [`00a6f21c`](#insn-00a6f21c)
  - `FALL_THROUGH` [`00a6f1f0`](#insn-00a6f1f0) → [`00a6f1f4`](#insn-00a6f1f4)
- ブロック [`00a6f1f4`](#insn-00a6f1f4) 範囲 `[['00a6f1f4', '00a6f203']]`
  - `CONDITIONAL_JUMP` [`00a6f200`](#insn-00a6f200) → [`00a6f21c`](#insn-00a6f21c)
  - `FALL_THROUGH` [`00a6f200`](#insn-00a6f200) → [`00a6f204`](#insn-00a6f204)
- ブロック [`00a6f204`](#insn-00a6f204) 範囲 `[['00a6f204', '00a6f21b']]`
  - `FALL_THROUGH` [`00a6f218`](#insn-00a6f218) → [`00a6f21c`](#insn-00a6f21c)
- ブロック [`00a6f21c`](#insn-00a6f21c) 範囲 `[['00a6f21c', '00a6f223']]`
  - `CONDITIONAL_JUMP` [`00a6f220`](#insn-00a6f220) → [`00a6f24c`](#insn-00a6f24c)
  - `FALL_THROUGH` [`00a6f220`](#insn-00a6f220) → [`00a6f224`](#insn-00a6f224)
- ブロック [`00a6f224`](#insn-00a6f224) 範囲 `[['00a6f224', '00a6f233']]`
  - `CONDITIONAL_JUMP` [`00a6f230`](#insn-00a6f230) → [`00a6f24c`](#insn-00a6f24c)
  - `FALL_THROUGH` [`00a6f230`](#insn-00a6f230) → [`00a6f234`](#insn-00a6f234)
- ブロック [`00a6f234`](#insn-00a6f234) 範囲 `[['00a6f234', '00a6f24b']]`
  - `FALL_THROUGH` [`00a6f248`](#insn-00a6f248) → [`00a6f24c`](#insn-00a6f24c)
- ブロック [`00a6f24c`](#insn-00a6f24c) 範囲 `[['00a6f24c', '00a6f257']]`
  - `CONDITIONAL_JUMP` [`00a6f254`](#insn-00a6f254) → [`00a6f520`](#insn-00a6f520)
  - `FALL_THROUGH` [`00a6f254`](#insn-00a6f254) → [`00a6f258`](#insn-00a6f258)
- ブロック [`00a6f258`](#insn-00a6f258) 範囲 `[['00a6f258', '00a6f267']]`
  - `FALL_THROUGH` [`00a6f264`](#insn-00a6f264) → [`00a6f268`](#insn-00a6f268)
- ブロック [`00a6f268`](#insn-00a6f268) 範囲 `[['00a6f268', '00a6f297']]`
  - `CONDITIONAL_JUMP` [`00a6f294`](#insn-00a6f294) → [`00a6f2c0`](#insn-00a6f2c0)
  - `FALL_THROUGH` [`00a6f294`](#insn-00a6f294) → [`00a6f298`](#insn-00a6f298)
- ブロック [`00a6f298`](#insn-00a6f298) 範囲 `[['00a6f298', '00a6f2a7']]`
  - `CONDITIONAL_JUMP` [`00a6f2a4`](#insn-00a6f2a4) → [`00a6f2c0`](#insn-00a6f2c0)
  - `FALL_THROUGH` [`00a6f2a4`](#insn-00a6f2a4) → [`00a6f2a8`](#insn-00a6f2a8)
- ブロック [`00a6f2a8`](#insn-00a6f2a8) 範囲 `[['00a6f2a8', '00a6f2bf']]`
  - `FALL_THROUGH` [`00a6f2bc`](#insn-00a6f2bc) → [`00a6f2c0`](#insn-00a6f2c0)
- ブロック [`00a6f2c0`](#insn-00a6f2c0) 範囲 `[['00a6f2c0', '00a6f2c7']]`
  - `CONDITIONAL_JUMP` [`00a6f2c4`](#insn-00a6f2c4) → [`00a6f2f0`](#insn-00a6f2f0)
  - `FALL_THROUGH` [`00a6f2c4`](#insn-00a6f2c4) → [`00a6f2c8`](#insn-00a6f2c8)
- ブロック [`00a6f2c8`](#insn-00a6f2c8) 範囲 `[['00a6f2c8', '00a6f2d7']]`
  - `CONDITIONAL_JUMP` [`00a6f2d4`](#insn-00a6f2d4) → [`00a6f2f0`](#insn-00a6f2f0)
  - `FALL_THROUGH` [`00a6f2d4`](#insn-00a6f2d4) → [`00a6f2d8`](#insn-00a6f2d8)
- ブロック [`00a6f2d8`](#insn-00a6f2d8) 範囲 `[['00a6f2d8', '00a6f2ef']]`
  - `FALL_THROUGH` [`00a6f2ec`](#insn-00a6f2ec) → [`00a6f2f0`](#insn-00a6f2f0)
- ブロック [`00a6f2f0`](#insn-00a6f2f0) 範囲 `[['00a6f2f0', '00a6f2f7']]`
  - `CONDITIONAL_JUMP` [`00a6f2f4`](#insn-00a6f2f4) → [`00a6f574`](#insn-00a6f574)
  - `FALL_THROUGH` [`00a6f2f4`](#insn-00a6f2f4) → [`00a6f2f8`](#insn-00a6f2f8)
- ブロック [`00a6f2f8`](#insn-00a6f2f8) 範囲 `[['00a6f2f8', '00a6f2ff']]`
  - `FALL_THROUGH` [`00a6f2fc`](#insn-00a6f2fc) → [`00a6f300`](#insn-00a6f300)
- ブロック [`00a6f300`](#insn-00a6f300) 範囲 `[['00a6f300', '00a6f30f']]`
  - `FALL_THROUGH` [`00a6f30c`](#insn-00a6f30c) → [`00a6f310`](#insn-00a6f310)
- ブロック [`00a6f310`](#insn-00a6f310) 範囲 `[['00a6f310', '00a6f33b']]`
  - `CONDITIONAL_JUMP` [`00a6f338`](#insn-00a6f338) → [`00a6f364`](#insn-00a6f364)
  - `FALL_THROUGH` [`00a6f338`](#insn-00a6f338) → [`00a6f33c`](#insn-00a6f33c)
- ブロック [`00a6f33c`](#insn-00a6f33c) 範囲 `[['00a6f33c', '00a6f34b']]`
  - `CONDITIONAL_JUMP` [`00a6f348`](#insn-00a6f348) → [`00a6f364`](#insn-00a6f364)
  - `FALL_THROUGH` [`00a6f348`](#insn-00a6f348) → [`00a6f34c`](#insn-00a6f34c)
- ブロック [`00a6f34c`](#insn-00a6f34c) 範囲 `[['00a6f34c', '00a6f363']]`
  - `FALL_THROUGH` [`00a6f360`](#insn-00a6f360) → [`00a6f364`](#insn-00a6f364)
- ブロック [`00a6f364`](#insn-00a6f364) 範囲 `[['00a6f364', '00a6f36b']]`
  - `CONDITIONAL_JUMP` [`00a6f368`](#insn-00a6f368) → [`00a6f394`](#insn-00a6f394)
  - `FALL_THROUGH` [`00a6f368`](#insn-00a6f368) → [`00a6f36c`](#insn-00a6f36c)
- ブロック [`00a6f36c`](#insn-00a6f36c) 範囲 `[['00a6f36c', '00a6f37b']]`
  - `CONDITIONAL_JUMP` [`00a6f378`](#insn-00a6f378) → [`00a6f394`](#insn-00a6f394)
  - `FALL_THROUGH` [`00a6f378`](#insn-00a6f378) → [`00a6f37c`](#insn-00a6f37c)
- ブロック [`00a6f37c`](#insn-00a6f37c) 範囲 `[['00a6f37c', '00a6f393']]`
  - `FALL_THROUGH` [`00a6f390`](#insn-00a6f390) → [`00a6f394`](#insn-00a6f394)
- ブロック [`00a6f394`](#insn-00a6f394) 範囲 `[['00a6f394', '00a6f39b']]`
  - `FALL_THROUGH` [`00a6f398`](#insn-00a6f398) → [`00a6f39c`](#insn-00a6f39c)
- ブロック [`00a6f39c`](#insn-00a6f39c) 範囲 `[['00a6f39c', '00a6f3ab']]`
  - `FALL_THROUGH` [`00a6f3a8`](#insn-00a6f3a8) → [`00a6f3ac`](#insn-00a6f3ac)
- ブロック [`00a6f3ac`](#insn-00a6f3ac) 範囲 `[['00a6f3ac', '00a6f433']]`
  - `FALL_THROUGH` [`00a6f430`](#insn-00a6f430) → [`00a6f434`](#insn-00a6f434)
- ブロック [`00a6f434`](#insn-00a6f434) 範囲 `[['00a6f434', '00a6f443']]`
  - `FALL_THROUGH` [`00a6f440`](#insn-00a6f440) → [`00a6f444`](#insn-00a6f444)
- ブロック [`00a6f444`](#insn-00a6f444) 範囲 `[['00a6f444', '00a6f453']]`
  - `CONDITIONAL_JUMP` [`00a6f450`](#insn-00a6f450) → [`00a6f5ec`](#insn-00a6f5ec)
  - `FALL_THROUGH` [`00a6f450`](#insn-00a6f450) → [`00a6f454`](#insn-00a6f454)
- ブロック [`00a6f454`](#insn-00a6f454) 範囲 `[['00a6f454', '00a6f473']]`
- ブロック [`00a6f474`](#insn-00a6f474) 範囲 `[['00a6f474', '00a6f483']]`
  - `CONDITIONAL_JUMP` [`00a6f480`](#insn-00a6f480) → [`00a6f10c`](#insn-00a6f10c)
  - `FALL_THROUGH` [`00a6f480`](#insn-00a6f480) → [`00a6f484`](#insn-00a6f484)
- ブロック [`00a6f484`](#insn-00a6f484) 範囲 `[['00a6f484', '00a6f4cb']]`
  - `UNCONDITIONAL_JUMP` [`00a6f4c8`](#insn-00a6f4c8) → [`00a6f10c`](#insn-00a6f10c)
- ブロック [`00a6f4cc`](#insn-00a6f4cc) 範囲 `[['00a6f4cc', '00a6f4db']]`
  - `CONDITIONAL_JUMP` [`00a6f4d8`](#insn-00a6f4d8) → [`00a6f1b4`](#insn-00a6f1b4)
  - `FALL_THROUGH` [`00a6f4d8`](#insn-00a6f4d8) → [`00a6f4dc`](#insn-00a6f4dc)
- ブロック [`00a6f4dc`](#insn-00a6f4dc) 範囲 `[['00a6f4dc', '00a6f51f']]`
  - `UNCONDITIONAL_JUMP` [`00a6f51c`](#insn-00a6f51c) → [`00a6f1b4`](#insn-00a6f1b4)
- ブロック [`00a6f520`](#insn-00a6f520) 範囲 `[['00a6f520', '00a6f52f']]`
  - `CONDITIONAL_JUMP` [`00a6f52c`](#insn-00a6f52c) → [`00a6f258`](#insn-00a6f258)
  - `FALL_THROUGH` [`00a6f52c`](#insn-00a6f52c) → [`00a6f530`](#insn-00a6f530)
- ブロック [`00a6f530`](#insn-00a6f530) 範囲 `[['00a6f530', '00a6f54b']]`
  - `FALL_THROUGH` [`00a6f548`](#insn-00a6f548) → [`00a6f54c`](#insn-00a6f54c)
- ブロック [`00a6f54c`](#insn-00a6f54c) 範囲 `[['00a6f54c', '00a6f573']]`
  - `UNCONDITIONAL_JUMP` [`00a6f570`](#insn-00a6f570) → [`00a6f258`](#insn-00a6f258)
- ブロック [`00a6f574`](#insn-00a6f574) 範囲 `[['00a6f574', '00a6f583']]`
  - `CONDITIONAL_JUMP` [`00a6f580`](#insn-00a6f580) → [`00a6f2f8`](#insn-00a6f2f8)
  - `FALL_THROUGH` [`00a6f580`](#insn-00a6f580) → [`00a6f584`](#insn-00a6f584)
- ブロック [`00a6f584`](#insn-00a6f584) 範囲 `[['00a6f584', '00a6f597']]`
  - `FALL_THROUGH` [`00a6f594`](#insn-00a6f594) → [`00a6f598`](#insn-00a6f598)
- ブロック [`00a6f598`](#insn-00a6f598) 範囲 `[['00a6f598', '00a6f5c7']]`
  - `UNCONDITIONAL_JUMP` [`00a6f5c4`](#insn-00a6f5c4) → [`00a6f2f8`](#insn-00a6f2f8)
- ブロック [`00a6f5ec`](#insn-00a6f5ec) 範囲 `[['00a6f5ec', '00a6f5ef']]`

## 命令位置別の参照

- [`00a6efc0`](#insn-00a6efc0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6efc4`](#insn-00a6efc4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6efc8`](#insn-00a6efc8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6efcc`](#insn-00a6efcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6efd0`](#insn-00a6efd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6efd4`](#insn-00a6efd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6eff0`](#insn-00a6eff0) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6eff8`](#insn-00a6eff8) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6effc`](#insn-00a6effc) → `00ca5ca8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f000`](#insn-00a6f000) → `00ca5ca8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f004`](#insn-00a6f004) → `00ca5cb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f008`](#insn-00a6f008) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f014`](#insn-00a6f014) → [`00a6e1c4`](00a6e1c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6e1c4` · 推定シンボル `None` · 推定型 `None`
- [`00a6f02c`](#insn-00a6f02c) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f044`](#insn-00a6f044) → `00ca5cb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f048`](#insn-00a6f048) → [`00a6f058`](#insn-00a6f058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f05c`](#insn-00a6f05c) → [`009d6e10`](../009d6/009d6e10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009d6e10` · 推定シンボル `None` · 推定型 `None`
- [`00a6f06c`](#insn-00a6f06c) → [`00a6f078`](#insn-00a6f078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f074`](#insn-00a6f074) → [`00a6f0bc`](#insn-00a6f0bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f08c`](#insn-00a6f08c) → [`00a6f070`](#insn-00a6f070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f098`](#insn-00a6f098) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f09c`](#insn-00a6f09c) → [`00a6f070`](#insn-00a6f070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f0b4`](#insn-00a6f0b4) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f0b8`](#insn-00a6f0b8) → [`00a6f070`](#insn-00a6f070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f0c8`](#insn-00a6f0c8) → `00332a24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0d4`](#insn-00a6f0d4) → `00332a2a`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0e4`](#insn-00a6f0e4) → `00332074`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0e8`](#insn-00a6f0e8) → `00335edc`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0ec`](#insn-00a6f0ec) → `00335eeb`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0f4`](#insn-00a6f0f4) → `00333f88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0f4`](#insn-00a6f0f4) → `00333f98`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0f8`](#insn-00a6f0f8) → `00333fa8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f0fc`](#insn-00a6f0fc) → `00333fb8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f100`](#insn-00a6f100) → `00335edf`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f104`](#insn-00a6f104) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f108`](#insn-00a6f108) → [`00a6f474`](#insn-00a6f474) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f118`](#insn-00a6f118) → `00c9bfd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f118`](#insn-00a6f118) → `00ca6318`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f128`](#insn-00a6f128) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f13c`](#insn-00a6f13c) → [`0047ec4c`](../0047e/0047ec4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047ec4c` · 推定シンボル `None` · 推定型 `None`
- [`00a6f140`](#insn-00a6f140) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f148`](#insn-00a6f148) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f150`](#insn-00a6f150) → [`00a6f17c`](#insn-00a6f17c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f15c`](#insn-00a6f15c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f160`](#insn-00a6f160) → [`00a6f17c`](#insn-00a6f17c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f178`](#insn-00a6f178) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f17c`](#insn-00a6f17c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f180`](#insn-00a6f180) → [`00a6f1ac`](#insn-00a6f1ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f18c`](#insn-00a6f18c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f190`](#insn-00a6f190) → [`00a6f1ac`](#insn-00a6f1ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1a8`](#insn-00a6f1a8) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1ac`](#insn-00a6f1ac) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f1b0`](#insn-00a6f1b0) → [`00a6f4cc`](#insn-00a6f4cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1c0`](#insn-00a6f1c0) → `00c9bfd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f1c0`](#insn-00a6f1c0) → `00ca6318`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f1c8`](#insn-00a6f1c8) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f1dc`](#insn-00a6f1dc) → [`0047ec4c`](../0047e/0047ec4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047ec4c` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1e0`](#insn-00a6f1e0) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1e8`](#insn-00a6f1e8) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1f0`](#insn-00a6f1f0) → [`00a6f21c`](#insn-00a6f21c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f1fc`](#insn-00a6f1fc) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f200`](#insn-00a6f200) → [`00a6f21c`](#insn-00a6f21c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f218`](#insn-00a6f218) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f21c`](#insn-00a6f21c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f220`](#insn-00a6f220) → [`00a6f24c`](#insn-00a6f24c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f22c`](#insn-00a6f22c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f230`](#insn-00a6f230) → [`00a6f24c`](#insn-00a6f24c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f248`](#insn-00a6f248) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f24c`](#insn-00a6f24c) → [`00752fe4`](../00752/00752fe4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00752fe4` · 推定シンボル `None` · 推定型 `None`
- [`00a6f250`](#insn-00a6f250) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f254`](#insn-00a6f254) → [`00a6f520`](#insn-00a6f520) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f264`](#insn-00a6f264) → `00c9bfd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f264`](#insn-00a6f264) → `00ca6318`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f26c`](#insn-00a6f26c) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f280`](#insn-00a6f280) → [`0047ec4c`](../0047e/0047ec4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047ec4c` · 推定シンボル `None` · 推定型 `None`
- [`00a6f284`](#insn-00a6f284) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f28c`](#insn-00a6f28c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f294`](#insn-00a6f294) → [`00a6f2c0`](#insn-00a6f2c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2a0`](#insn-00a6f2a0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2a4`](#insn-00a6f2a4) → [`00a6f2c0`](#insn-00a6f2c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2bc`](#insn-00a6f2bc) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2c0`](#insn-00a6f2c0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2c4`](#insn-00a6f2c4) → [`00a6f2f0`](#insn-00a6f2f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2d0`](#insn-00a6f2d0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2d4`](#insn-00a6f2d4) → [`00a6f2f0`](#insn-00a6f2f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2ec`](#insn-00a6f2ec) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f2f0`](#insn-00a6f2f0) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f2f4`](#insn-00a6f2f4) → [`00a6f574`](#insn-00a6f574) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f304`](#insn-00a6f304) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f308`](#insn-00a6f308) → `00c9bfd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f308`](#insn-00a6f308) → `00ca6318`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f324`](#insn-00a6f324) → [`0047ec4c`](../0047e/0047ec4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047ec4c` · 推定シンボル `None` · 推定型 `None`
- [`00a6f328`](#insn-00a6f328) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f330`](#insn-00a6f330) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f338`](#insn-00a6f338) → [`00a6f364`](#insn-00a6f364) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f344`](#insn-00a6f344) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f348`](#insn-00a6f348) → [`00a6f364`](#insn-00a6f364) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f360`](#insn-00a6f360) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f364`](#insn-00a6f364) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f368`](#insn-00a6f368) → [`00a6f394`](#insn-00a6f394) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f374`](#insn-00a6f374) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00a6f378`](#insn-00a6f378) → [`00a6f394`](#insn-00a6f394) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f390`](#insn-00a6f390) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f398`](#insn-00a6f398) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00a6f3c8`](#insn-00a6f3c8) → `00335f3c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f3d4`](#insn-00a6f3d4) → `00333c88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f3e0`](#insn-00a6f3e0) → `002c3ec8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f3e8`](#insn-00a6f3e8) → `00333c80`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f3ec`](#insn-00a6f3ec) → `00332074`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f3f4`](#insn-00a6f3f4) → `00333c7c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f400`](#insn-00a6f400) → [`009cdee4`](../009cd/009cdee4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009cdee4` · 推定シンボル `None` · 推定型 `None`
- [`00a6f414`](#insn-00a6f414) → `00332a24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f418`](#insn-00a6f418) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00a6f420`](#insn-00a6f420) → `00338404`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f42c`](#insn-00a6f42c) → `00338320`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f434`](#insn-00a6f434) → `0033832c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f438`](#insn-00a6f438) → `00338338`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f43c`](#insn-00a6f43c) → `0033207c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a6f440`](#insn-00a6f440) → [`00ab3ccc`](../00ab3/00ab3ccc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab3ccc` · 推定シンボル `None` · 推定型 `None`
- [`00a6f448`](#insn-00a6f448) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f450`](#insn-00a6f450) → [`00a6f5ec`](#insn-00a6f5ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f454`](#insn-00a6f454) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f458`](#insn-00a6f458) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f45c`](#insn-00a6f45c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f460`](#insn-00a6f460) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f464`](#insn-00a6f464) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f468`](#insn-00a6f468) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f478`](#insn-00a6f478) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f47c`](#insn-00a6f47c) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00a6f480`](#insn-00a6f480) → [`00a6f10c`](#insn-00a6f10c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f488`](#insn-00a6f488) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f490`](#insn-00a6f490) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00a6f49c`](#insn-00a6f49c) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f4a0`](#insn-00a6f4a0) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4a4`](#insn-00a6f4a4) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4a4`](#insn-00a6f4a4) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4ac`](#insn-00a6f4ac) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4ac`](#insn-00a6f4ac) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4b0`](#insn-00a6f4b0) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4b4`](#insn-00a6f4b4) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4b4`](#insn-00a6f4b4) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4b4`](#insn-00a6f4b4) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4b8`](#insn-00a6f4b8) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4c0`](#insn-00a6f4c0) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f4c4`](#insn-00a6f4c4) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4c8`](#insn-00a6f4c8) → [`00a6f10c`](#insn-00a6f10c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4d0`](#insn-00a6f4d0) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f4d4`](#insn-00a6f4d4) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4d8`](#insn-00a6f4d8) → [`00a6f1b4`](#insn-00a6f1b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4e4`](#insn-00a6f4e4) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00a6f4e8`](#insn-00a6f4e8) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4f0`](#insn-00a6f4f0) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f4f4`](#insn-00a6f4f4) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4f4`](#insn-00a6f4f4) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f4fc`](#insn-00a6f4fc) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f500`](#insn-00a6f500) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f500`](#insn-00a6f500) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f504`](#insn-00a6f504) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f508`](#insn-00a6f508) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f508`](#insn-00a6f508) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f508`](#insn-00a6f508) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f50c`](#insn-00a6f50c) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00a6f514`](#insn-00a6f514) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f518`](#insn-00a6f518) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f51c`](#insn-00a6f51c) → [`00a6f1b4`](#insn-00a6f1b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f524`](#insn-00a6f524) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f528`](#insn-00a6f528) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00a6f52c`](#insn-00a6f52c) → [`00a6f258`](#insn-00a6f258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f538`](#insn-00a6f538) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00a6f53c`](#insn-00a6f53c) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f544`](#insn-00a6f544) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f548`](#insn-00a6f548) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f548`](#insn-00a6f548) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f550`](#insn-00a6f550) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f554`](#insn-00a6f554) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f554`](#insn-00a6f554) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f558`](#insn-00a6f558) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f55c`](#insn-00a6f55c) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f55c`](#insn-00a6f55c) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f55c`](#insn-00a6f55c) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f560`](#insn-00a6f560) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00a6f568`](#insn-00a6f568) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f56c`](#insn-00a6f56c) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f570`](#insn-00a6f570) → [`00a6f258`](#insn-00a6f258) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f578`](#insn-00a6f578) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f57c`](#insn-00a6f57c) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00a6f580`](#insn-00a6f580) → [`00a6f2f8`](#insn-00a6f2f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f58c`](#insn-00a6f58c) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00a6f590`](#insn-00a6f590) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f598`](#insn-00a6f598) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a6f59c`](#insn-00a6f59c) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f59c`](#insn-00a6f59c) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5a4`](#insn-00a6f5a4) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5a8`](#insn-00a6f5a8) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5a8`](#insn-00a6f5a8) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5ac`](#insn-00a6f5ac) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5b0`](#insn-00a6f5b0) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5b0`](#insn-00a6f5b0) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5b0`](#insn-00a6f5b0) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a6f5b4`](#insn-00a6f5b4) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00a6f5bc`](#insn-00a6f5bc) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00a6f5c0`](#insn-00a6f5c0) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00a6f5c4`](#insn-00a6f5c4) → [`00a6f2f8`](#insn-00a6f2f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a6f5ec`](#insn-00a6f5ec) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a6efc0`](#insn-00a6efc0)

~~~json
{
  "source": "00a6efc0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6efc4`](#insn-00a6efc4)

~~~json
{
  "source": "00a6efc4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6efc8`](#insn-00a6efc8)

~~~json
{
  "source": "00a6efc8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6efcc`](#insn-00a6efcc)

~~~json
{
  "source": "00a6efcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6efd0`](#insn-00a6efd0)

~~~json
{
  "source": "00a6efd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6efd4`](#insn-00a6efd4)

~~~json
{
  "source": "00a6efd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6eff0`](#insn-00a6eff0)

~~~json
{
  "source": "00a6eff0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6eff8`](#insn-00a6eff8)

~~~json
{
  "source": "00a6eff8",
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
- 参照命令 [`00a6effc`](#insn-00a6effc)

~~~json
{
  "source": "00a6effc",
  "target": "00ca5ca8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca5ca8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f000`](#insn-00a6f000)

~~~json
{
  "source": "00a6f000",
  "target": "00ca5ca8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca5ca8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f004`](#insn-00a6f004)

~~~json
{
  "source": "00a6f004",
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
- 参照命令 [`00a6f008`](#insn-00a6f008)

~~~json
{
  "source": "00a6f008",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f014`](#insn-00a6f014)

~~~json
{
  "source": "00a6f014",
  "target": "00a6e1c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f02c`](#insn-00a6f02c)

~~~json
{
  "source": "00a6f02c",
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
- 参照命令 [`00a6f044`](#insn-00a6f044)

~~~json
{
  "source": "00a6f044",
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
- 参照命令 [`00a6f048`](#insn-00a6f048)

~~~json
{
  "source": "00a6f048",
  "target": "00a6f058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f05c`](#insn-00a6f05c)

~~~json
{
  "source": "00a6f05c",
  "target": "009d6e10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f06c`](#insn-00a6f06c)

~~~json
{
  "source": "00a6f06c",
  "target": "00a6f078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f074`](#insn-00a6f074)

~~~json
{
  "source": "00a6f074",
  "target": "00a6f0bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f08c`](#insn-00a6f08c)

~~~json
{
  "source": "00a6f08c",
  "target": "00a6f070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f098`](#insn-00a6f098)

~~~json
{
  "source": "00a6f098",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f09c`](#insn-00a6f09c)

~~~json
{
  "source": "00a6f09c",
  "target": "00a6f070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f0b4`](#insn-00a6f0b4)

~~~json
{
  "source": "00a6f0b4",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f0b8`](#insn-00a6f0b8)

~~~json
{
  "source": "00a6f0b8",
  "target": "00a6f070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f0c8`](#insn-00a6f0c8)

~~~json
{
  "source": "00a6f0c8",
  "target": "00332a24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a20",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "200a690028470900",
  "capture_start": "00332a20",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0d4`](#insn-00a6f0d4)

~~~json
{
  "source": "00a6f0d4",
  "target": "00332a2a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a28",
  "offset": 2,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "3c0a69003c470900",
  "capture_start": "00332a28",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0e4`](#insn-00a6f0e4)

~~~json
{
  "source": "00a6f0e4",
  "target": "00332074",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332070",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "780f6200dc230900",
  "capture_start": "00332070",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0e8`](#insn-00a6f0e8)

~~~json
{
  "source": "00a6f0e8",
  "target": "00335edc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335ed8",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "04617500bc621100",
  "capture_start": "00335ed8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0ec`](#insn-00a6f0ec)

~~~json
{
  "source": "00a6f0ec",
  "target": "00335eeb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335ee8",
  "offset": 3,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "a062750004631100",
  "capture_start": "00335ee8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0f4`](#insn-00a6f0f4)

~~~json
{
  "source": "00a6f0f4",
  "target": "00333f88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333f88",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "0ca06c00948c0900",
  "capture_start": "00333f88",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0f4`](#insn-00a6f0f4)

~~~json
{
  "source": "00a6f0f4",
  "target": "00333f98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333f98",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "64a16c00048d0900",
  "capture_start": "00333f98",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0f8`](#insn-00a6f0f8)

~~~json
{
  "source": "00a6f0f8",
  "target": "00333fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333fa8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "8ca16c00408d0900",
  "capture_start": "00333fa8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f0fc`](#insn-00a6f0fc)

~~~json
{
  "source": "00a6f0fc",
  "target": "00333fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333fb8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "a0a16c00688d0900",
  "capture_start": "00333fb8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f100`](#insn-00a6f100)

~~~json
{
  "source": "00a6f100",
  "target": "00335edf",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335ed8",
  "offset": 7,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "04617500bc621100",
  "capture_start": "00335ed8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f104`](#insn-00a6f104)

~~~json
{
  "source": "00a6f104",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f108`](#insn-00a6f108)

~~~json
{
  "source": "00a6f108",
  "target": "00a6f474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f118`](#insn-00a6f118)

~~~json
{
  "source": "00a6f118",
  "target": "00c9bfd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bfd0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f118`](#insn-00a6f118)

~~~json
{
  "source": "00a6f118",
  "target": "00ca6318",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6318",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f128`](#insn-00a6f128)

~~~json
{
  "source": "00a6f128",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f13c`](#insn-00a6f13c)

~~~json
{
  "source": "00a6f13c",
  "target": "0047ec4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f140`](#insn-00a6f140)

~~~json
{
  "source": "00a6f140",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f148`](#insn-00a6f148)

~~~json
{
  "source": "00a6f148",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f150`](#insn-00a6f150)

~~~json
{
  "source": "00a6f150",
  "target": "00a6f17c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f15c`](#insn-00a6f15c)

~~~json
{
  "source": "00a6f15c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f160`](#insn-00a6f160)

~~~json
{
  "source": "00a6f160",
  "target": "00a6f17c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f178`](#insn-00a6f178)

~~~json
{
  "source": "00a6f178",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f17c`](#insn-00a6f17c)

~~~json
{
  "source": "00a6f17c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f180`](#insn-00a6f180)

~~~json
{
  "source": "00a6f180",
  "target": "00a6f1ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f18c`](#insn-00a6f18c)

~~~json
{
  "source": "00a6f18c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f190`](#insn-00a6f190)

~~~json
{
  "source": "00a6f190",
  "target": "00a6f1ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f1a8`](#insn-00a6f1a8)

~~~json
{
  "source": "00a6f1a8",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f1ac`](#insn-00a6f1ac)

~~~json
{
  "source": "00a6f1ac",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f1b0`](#insn-00a6f1b0)

~~~json
{
  "source": "00a6f1b0",
  "target": "00a6f4cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f1c0`](#insn-00a6f1c0)

~~~json
{
  "source": "00a6f1c0",
  "target": "00c9bfd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bfd0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f1c0`](#insn-00a6f1c0)

~~~json
{
  "source": "00a6f1c0",
  "target": "00ca6318",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6318",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f1c8`](#insn-00a6f1c8)

~~~json
{
  "source": "00a6f1c8",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f1dc`](#insn-00a6f1dc)

~~~json
{
  "source": "00a6f1dc",
  "target": "0047ec4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f1e0`](#insn-00a6f1e0)

~~~json
{
  "source": "00a6f1e0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f1e8`](#insn-00a6f1e8)

~~~json
{
  "source": "00a6f1e8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f1f0`](#insn-00a6f1f0)

~~~json
{
  "source": "00a6f1f0",
  "target": "00a6f21c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f1fc`](#insn-00a6f1fc)

~~~json
{
  "source": "00a6f1fc",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f200`](#insn-00a6f200)

~~~json
{
  "source": "00a6f200",
  "target": "00a6f21c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f218`](#insn-00a6f218)

~~~json
{
  "source": "00a6f218",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f21c`](#insn-00a6f21c)

~~~json
{
  "source": "00a6f21c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f220`](#insn-00a6f220)

~~~json
{
  "source": "00a6f220",
  "target": "00a6f24c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f22c`](#insn-00a6f22c)

~~~json
{
  "source": "00a6f22c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f230`](#insn-00a6f230)

~~~json
{
  "source": "00a6f230",
  "target": "00a6f24c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f248`](#insn-00a6f248)

~~~json
{
  "source": "00a6f248",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f24c`](#insn-00a6f24c)

~~~json
{
  "source": "00a6f24c",
  "target": "00752fe4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f250`](#insn-00a6f250)

~~~json
{
  "source": "00a6f250",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f254`](#insn-00a6f254)

~~~json
{
  "source": "00a6f254",
  "target": "00a6f520",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f264`](#insn-00a6f264)

~~~json
{
  "source": "00a6f264",
  "target": "00c9bfd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bfd0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f264`](#insn-00a6f264)

~~~json
{
  "source": "00a6f264",
  "target": "00ca6318",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6318",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f26c`](#insn-00a6f26c)

~~~json
{
  "source": "00a6f26c",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f280`](#insn-00a6f280)

~~~json
{
  "source": "00a6f280",
  "target": "0047ec4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f284`](#insn-00a6f284)

~~~json
{
  "source": "00a6f284",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f28c`](#insn-00a6f28c)

~~~json
{
  "source": "00a6f28c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f294`](#insn-00a6f294)

~~~json
{
  "source": "00a6f294",
  "target": "00a6f2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f2a0`](#insn-00a6f2a0)

~~~json
{
  "source": "00a6f2a0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f2a4`](#insn-00a6f2a4)

~~~json
{
  "source": "00a6f2a4",
  "target": "00a6f2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f2bc`](#insn-00a6f2bc)

~~~json
{
  "source": "00a6f2bc",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f2c0`](#insn-00a6f2c0)

~~~json
{
  "source": "00a6f2c0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f2c4`](#insn-00a6f2c4)

~~~json
{
  "source": "00a6f2c4",
  "target": "00a6f2f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f2d0`](#insn-00a6f2d0)

~~~json
{
  "source": "00a6f2d0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f2d4`](#insn-00a6f2d4)

~~~json
{
  "source": "00a6f2d4",
  "target": "00a6f2f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f2ec`](#insn-00a6f2ec)

~~~json
{
  "source": "00a6f2ec",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f2f0`](#insn-00a6f2f0)

~~~json
{
  "source": "00a6f2f0",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f2f4`](#insn-00a6f2f4)

~~~json
{
  "source": "00a6f2f4",
  "target": "00a6f574",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f304`](#insn-00a6f304)

~~~json
{
  "source": "00a6f304",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f308`](#insn-00a6f308)

~~~json
{
  "source": "00a6f308",
  "target": "00c9bfd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bfd0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f308`](#insn-00a6f308)

~~~json
{
  "source": "00a6f308",
  "target": "00ca6318",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6318",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f324`](#insn-00a6f324)

~~~json
{
  "source": "00a6f324",
  "target": "0047ec4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f328`](#insn-00a6f328)

~~~json
{
  "source": "00a6f328",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f330`](#insn-00a6f330)

~~~json
{
  "source": "00a6f330",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f338`](#insn-00a6f338)

~~~json
{
  "source": "00a6f338",
  "target": "00a6f364",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f344`](#insn-00a6f344)

~~~json
{
  "source": "00a6f344",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f348`](#insn-00a6f348)

~~~json
{
  "source": "00a6f348",
  "target": "00a6f364",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f360`](#insn-00a6f360)

~~~json
{
  "source": "00a6f360",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f364`](#insn-00a6f364)

~~~json
{
  "source": "00a6f364",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f368`](#insn-00a6f368)

~~~json
{
  "source": "00a6f368",
  "target": "00a6f394",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f374`](#insn-00a6f374)

~~~json
{
  "source": "00a6f374",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f378`](#insn-00a6f378)

~~~json
{
  "source": "00a6f378",
  "target": "00a6f394",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f390`](#insn-00a6f390)

~~~json
{
  "source": "00a6f390",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f398`](#insn-00a6f398)

~~~json
{
  "source": "00a6f398",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f3c8`](#insn-00a6f3c8)

~~~json
{
  "source": "00a6f3c8",
  "target": "00335f3c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335f38",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dc68750058631100",
  "capture_start": "00335f38",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f3d4`](#insn-00a6f3d4)

~~~json
{
  "source": "00a6f3d4",
  "target": "00333c88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333c88",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "d4e56a0018800900",
  "capture_start": "00333c88",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f3e0`](#insn-00a6f3e0)

~~~json
{
  "source": "00a6f3e0",
  "target": "002c3ec8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c3ec8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "e50100007d010000",
  "capture_start": "002c3ec8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f3e8`](#insn-00a6f3e8)

~~~json
{
  "source": "00a6f3e8",
  "target": "00333c80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333c80",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "b8e56a0004800900",
  "capture_start": "00333c80",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f3ec`](#insn-00a6f3ec)

~~~json
{
  "source": "00a6f3ec",
  "target": "00332074",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332070",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "780f6200dc230900",
  "capture_start": "00332070",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f3f4`](#insn-00a6f3f4)

~~~json
{
  "source": "00a6f3f4",
  "target": "00333c7c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333c78",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "90e36a00ec1e1100",
  "capture_start": "00333c78",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f400`](#insn-00a6f400)

~~~json
{
  "source": "00a6f400",
  "target": "009cdee4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f414`](#insn-00a6f414)

~~~json
{
  "source": "00a6f414",
  "target": "00332a24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a20",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "200a690028470900",
  "capture_start": "00332a20",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f418`](#insn-00a6f418)

~~~json
{
  "source": "00a6f418",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f420`](#insn-00a6f420)

~~~json
{
  "source": "00a6f420",
  "target": "00338404",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338400",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "bce07d0060790a00",
  "capture_start": "00338400",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f42c`](#insn-00a6f42c)

~~~json
{
  "source": "00a6f42c",
  "target": "00338320",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338320",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dcdd7d00b8760a00",
  "capture_start": "00338320",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f434`](#insn-00a6f434)

~~~json
{
  "source": "00a6f434",
  "target": "0033832c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338328",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e0dd7d00cc760a00",
  "capture_start": "00338328",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f438`](#insn-00a6f438)

~~~json
{
  "source": "00a6f438",
  "target": "00338338",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338338",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "28de7d0008770a00",
  "capture_start": "00338338",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f43c`](#insn-00a6f43c)

~~~json
{
  "source": "00a6f43c",
  "target": "0033207c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332078",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "940f6200f0230900",
  "capture_start": "00332078",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a6f440`](#insn-00a6f440)

~~~json
{
  "source": "00a6f440",
  "target": "00ab3ccc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f448`](#insn-00a6f448)

~~~json
{
  "source": "00a6f448",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f450`](#insn-00a6f450)

~~~json
{
  "source": "00a6f450",
  "target": "00a6f5ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f454`](#insn-00a6f454)

~~~json
{
  "source": "00a6f454",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f458`](#insn-00a6f458)

~~~json
{
  "source": "00a6f458",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f45c`](#insn-00a6f45c)

~~~json
{
  "source": "00a6f45c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f460`](#insn-00a6f460)

~~~json
{
  "source": "00a6f460",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f464`](#insn-00a6f464)

~~~json
{
  "source": "00a6f464",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f468`](#insn-00a6f468)

~~~json
{
  "source": "00a6f468",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f478`](#insn-00a6f478)

~~~json
{
  "source": "00a6f478",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f47c`](#insn-00a6f47c)

~~~json
{
  "source": "00a6f47c",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f480`](#insn-00a6f480)

~~~json
{
  "source": "00a6f480",
  "target": "00a6f10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f488`](#insn-00a6f488)

~~~json
{
  "source": "00a6f488",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f490`](#insn-00a6f490)

~~~json
{
  "source": "00a6f490",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f49c`](#insn-00a6f49c)

~~~json
{
  "source": "00a6f49c",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f4a0`](#insn-00a6f4a0)

~~~json
{
  "source": "00a6f4a0",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4a4`](#insn-00a6f4a4)

~~~json
{
  "source": "00a6f4a4",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4a4`](#insn-00a6f4a4)

~~~json
{
  "source": "00a6f4a4",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4ac`](#insn-00a6f4ac)

~~~json
{
  "source": "00a6f4ac",
  "target": "00ca6268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6268",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4ac`](#insn-00a6f4ac)

~~~json
{
  "source": "00a6f4ac",
  "target": "00ca6270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6270",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4b0`](#insn-00a6f4b0)

~~~json
{
  "source": "00a6f4b0",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4b4`](#insn-00a6f4b4)

~~~json
{
  "source": "00a6f4b4",
  "target": "00ca6250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4b4`](#insn-00a6f4b4)

~~~json
{
  "source": "00a6f4b4",
  "target": "00ca6258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6258",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4b4`](#insn-00a6f4b4)

~~~json
{
  "source": "00a6f4b4",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4b8`](#insn-00a6f4b8)

~~~json
{
  "source": "00a6f4b8",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f4c0`](#insn-00a6f4c0)

~~~json
{
  "source": "00a6f4c0",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4c4`](#insn-00a6f4c4)

~~~json
{
  "source": "00a6f4c4",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f4c8`](#insn-00a6f4c8)

~~~json
{
  "source": "00a6f4c8",
  "target": "00a6f10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f4d0`](#insn-00a6f4d0)

~~~json
{
  "source": "00a6f4d0",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4d4`](#insn-00a6f4d4)

~~~json
{
  "source": "00a6f4d4",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f4d8`](#insn-00a6f4d8)

~~~json
{
  "source": "00a6f4d8",
  "target": "00a6f1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f4e4`](#insn-00a6f4e4)

~~~json
{
  "source": "00a6f4e4",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f4e8`](#insn-00a6f4e8)

~~~json
{
  "source": "00a6f4e8",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4f0`](#insn-00a6f4f0)

~~~json
{
  "source": "00a6f4f0",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f4f4`](#insn-00a6f4f4)

~~~json
{
  "source": "00a6f4f4",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4f4`](#insn-00a6f4f4)

~~~json
{
  "source": "00a6f4f4",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f4fc`](#insn-00a6f4fc)

~~~json
{
  "source": "00a6f4fc",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f500`](#insn-00a6f500)

~~~json
{
  "source": "00a6f500",
  "target": "00ca6268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6268",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f500`](#insn-00a6f500)

~~~json
{
  "source": "00a6f500",
  "target": "00ca6270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6270",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f504`](#insn-00a6f504)

~~~json
{
  "source": "00a6f504",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f508`](#insn-00a6f508)

~~~json
{
  "source": "00a6f508",
  "target": "00ca6250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f508`](#insn-00a6f508)

~~~json
{
  "source": "00a6f508",
  "target": "00ca6258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6258",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f508`](#insn-00a6f508)

~~~json
{
  "source": "00a6f508",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f50c`](#insn-00a6f50c)

~~~json
{
  "source": "00a6f50c",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f514`](#insn-00a6f514)

~~~json
{
  "source": "00a6f514",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f518`](#insn-00a6f518)

~~~json
{
  "source": "00a6f518",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f51c`](#insn-00a6f51c)

~~~json
{
  "source": "00a6f51c",
  "target": "00a6f1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f524`](#insn-00a6f524)

~~~json
{
  "source": "00a6f524",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f528`](#insn-00a6f528)

~~~json
{
  "source": "00a6f528",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f52c`](#insn-00a6f52c)

~~~json
{
  "source": "00a6f52c",
  "target": "00a6f258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f538`](#insn-00a6f538)

~~~json
{
  "source": "00a6f538",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f53c`](#insn-00a6f53c)

~~~json
{
  "source": "00a6f53c",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f544`](#insn-00a6f544)

~~~json
{
  "source": "00a6f544",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f548`](#insn-00a6f548)

~~~json
{
  "source": "00a6f548",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f548`](#insn-00a6f548)

~~~json
{
  "source": "00a6f548",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f550`](#insn-00a6f550)

~~~json
{
  "source": "00a6f550",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f554`](#insn-00a6f554)

~~~json
{
  "source": "00a6f554",
  "target": "00ca6268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6268",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f554`](#insn-00a6f554)

~~~json
{
  "source": "00a6f554",
  "target": "00ca6270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6270",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f558`](#insn-00a6f558)

~~~json
{
  "source": "00a6f558",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f55c`](#insn-00a6f55c)

~~~json
{
  "source": "00a6f55c",
  "target": "00ca6250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f55c`](#insn-00a6f55c)

~~~json
{
  "source": "00a6f55c",
  "target": "00ca6258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6258",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f55c`](#insn-00a6f55c)

~~~json
{
  "source": "00a6f55c",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f560`](#insn-00a6f560)

~~~json
{
  "source": "00a6f560",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f568`](#insn-00a6f568)

~~~json
{
  "source": "00a6f568",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f56c`](#insn-00a6f56c)

~~~json
{
  "source": "00a6f56c",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f570`](#insn-00a6f570)

~~~json
{
  "source": "00a6f570",
  "target": "00a6f258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f578`](#insn-00a6f578)

~~~json
{
  "source": "00a6f578",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f57c`](#insn-00a6f57c)

~~~json
{
  "source": "00a6f57c",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f580`](#insn-00a6f580)

~~~json
{
  "source": "00a6f580",
  "target": "00a6f2f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f58c`](#insn-00a6f58c)

~~~json
{
  "source": "00a6f58c",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f590`](#insn-00a6f590)

~~~json
{
  "source": "00a6f590",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f598`](#insn-00a6f598)

~~~json
{
  "source": "00a6f598",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a6f59c`](#insn-00a6f59c)

~~~json
{
  "source": "00a6f59c",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f59c`](#insn-00a6f59c)

~~~json
{
  "source": "00a6f59c",
  "target": "00ca6248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6248",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5a4`](#insn-00a6f5a4)

~~~json
{
  "source": "00a6f5a4",
  "target": "00ca6240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6240",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5a8`](#insn-00a6f5a8)

~~~json
{
  "source": "00a6f5a8",
  "target": "00ca6268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6268",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5a8`](#insn-00a6f5a8)

~~~json
{
  "source": "00a6f5a8",
  "target": "00ca6270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6270",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5ac`](#insn-00a6f5ac)

~~~json
{
  "source": "00a6f5ac",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5b0`](#insn-00a6f5b0)

~~~json
{
  "source": "00a6f5b0",
  "target": "00ca6250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5b0`](#insn-00a6f5b0)

~~~json
{
  "source": "00a6f5b0",
  "target": "00ca6258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6258",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5b0`](#insn-00a6f5b0)

~~~json
{
  "source": "00a6f5b0",
  "target": "00ca6260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5b4`](#insn-00a6f5b4)

~~~json
{
  "source": "00a6f5b4",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f5bc`](#insn-00a6f5bc)

~~~json
{
  "source": "00a6f5bc",
  "target": "00ca6278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca6278",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a6f5c0`](#insn-00a6f5c0)

~~~json
{
  "source": "00a6f5c0",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a6f5c4`](#insn-00a6f5c4)

~~~json
{
  "source": "00a6f5c4",
  "target": "00a6f2f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a6f5ec`](#insn-00a6f5ec)

~~~json
{
  "source": "00a6f5ec",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
