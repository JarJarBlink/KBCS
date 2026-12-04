# 00b3ddec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b3db68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3d/00b3db68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0070.md#compare-4b448be038cbd1530575b5d47bcd5456)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b3ddec",
  "name": "FUN_00b3ddec",
  "size": 1448,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "431ea9416084a19a032b14b7467633d0f3cfc3dedda2a843a9882df652301f56",
  "source_text_sha256": "431ea9416084a19a032b14b7467633d0f3cfc3dedda2a843a9882df652301f56",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b3ddec",
        "00b3e38f"
      ],
      [
        "00b3e438",
        "00b3e43b"
      ]
    ],
    "bytes_sha256": "6c3344eb52487acabe7dcb1152524b5a1252887b72e0d97b1515528e9fa238c5",
    "instruction_count": 362,
    "instruction_bytes": 1448,
    "body_bytes": 1448,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [006718ac](../00671/006718ac.md)
- [0067a7a4](../0067a/0067a7a4.md)
- [0085c58c](../0085c/0085c58c.md)
- [008d2d90](../008d2/008d2d90.md)
- [00927918](../00927/00927918.md)
- [009c297c](../009c2/009c297c.md)
- [00a636f8](../00a63/00a636f8.md)
- [00b2efb0](../00b2e/00b2efb0.md)

## 呼び出し先

- [0047e97c](../0047e/0047e97c.md)
- [0047ec4c](../0047e/0047ec4c.md)
- [0048d1c4](../0048d/0048d1c4.md)
- [0082f47c](../0082f/0082f47c.md)
- [00852654](../00852/00852654.md)
- [00854dcc](../00854/00854dcc.md)
- [008654cc](../00865/008654cc.md)
- [00ac0d90](../00ac0/00ac0d90.md)
- [00c55020](../00c55/00c55020.md)
- [00c59160](../00c59/00c59160.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

## 関連文字列（未確認候補）

~~~text
"1.imgcut"
"5.imgcut"
"img005.imgcut"
"img005.png"
"img005_1.imgcut"
"img005_1.png"
"unlockpopup_Guide_1"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 13838 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */
/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_00b3ddec(undefined8 *param_1,undefined8 param_2)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  int iVar4;
  long lVar5;
  long *plVar6;
  long *plVar7;
  byte local_b8;
  undefined5 local_b7;
  undefined2 uStack_b2;
  char cStack_b0;
  undefined5 uStack_af;
  char cStack_aa;
  char cStack_a9;
  uint uStack_a8;
  uint uStack_a4;
  byte local_a0;
  undefined7 uStack_9f;
  char cStack_98;
  undefined2 uStack_97;
  undefined1 uStack_95;
  undefined1 uStack_94;
  undefined1 uStack_93;
  undefined2 uStack_92;
  void *local_90;
  undefined8 local_80;
  long *plStack_78;
  long local_68;
  
                    /* try { // try from 00b3ddf4 to 00c3dee3 has its CatchHandler @ 00b3d0f4 */
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  *param_1 = &PTR_FUN_00c759b0;
  param_1[2] = 0;
  param_1[1] = 0;
  param_1[4] = 0;
  param_1[3] = 0;
  param_1[6] = 0;
  param_1[5] = 0;
  param_1[8] = 0;
  param_1[7] = 0;
  param_1[10] = 0;
  param_1[9] = 0;
  param_1[0xc] = 0;
  param_1[0xb] = 0;
  param_1[0xe] = 0;
  param_1[0xd] = 0;
  param_1[0x10] = 0;
  param_1[0xf] = 0;
  param_1[0x12] = 0;
  param_1[0x11] = 0;
  param_1[0x14] = 0;
  param_1[0x13] = 0;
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
  uStack_95 = 0;
  local_a0 = 0x14;
  uStack_97 = 0x676e;
  local_b8 = 0x1a;
  uStack_9f = (undefined7)s_img005_png_002bacf4._0_8_;
  cStack_98 = SUB81(s_img005_png_002bacf4._0_8_,7);
  cStack_aa = 0;
  local_b7 = _DAT_002b0489;
  uStack_b2 = (undefined2)s_5_imgcut_002b048e._0_3_;
  cStack_b0 = SUB31(s_5_imgcut_002b048e._0_3_,2);
  uStack_af._0_1_ = s_5_imgcut_002b048e[3];
  uStack_af._1_1_ = s_5_imgcut_002b048e[4];
  uStack_af._2_1_ = s_5_imgcut_002b048e[5];
  uStack_af._3_1_ = s_5_imgcut_002b048e[6];
  uStack_af._4_1_ = s_5_imgcut_002b048e[7];
  FUN_0047e97c(&local_80,&DAT_00ca6240,&local_a0,&local_b8,0x2601);
  plVar6 = plStack_78;
  uVar2 = local_80;
                    /* try { // try from 00b3dee4 to 00c3df03 has its CatchHandler @ 00b3e140 */
  plVar7 = (long *)param_1[2];
  local_80 = 0;
  plStack_78 = (long *)0x0;
  param_1[2] = plVar6;
  param_1[1] = uVar2;
  plVar6 = plStack_78;
  if ((plVar7 != (long *)0x0) &&
     (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar7 + 1), plVar6 = plStack_78, lVar5 == 0)) {
    (**(code **)(*plVar7 + 0x10))(plVar7);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar7);
                    /* try { // try from 00b3df50 to 00c3df53 has its CatchHandler @ 00b3e12c */
    plVar6 = plStack_78;
  }
  plStack_78 = plVar6;
                    /* try { // try from 00b3df18 to 00c3df1f has its CatchHandler @ 00b3e12c */
  if ((plVar6 != (long *)0x0) &&
     (lVar5 = FUN_00c55020(0xffffffffffffffff,(long *)((long)plVar6 + 8)), lVar5 == 0)) {
                    /* try { // try from 00b3df68 to 00c3df6f has its CatchHandler @ 00b3e118 */
    (**(code **)(*plVar6 + 0x10))(plVar6);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar6);
  }
  if ((local_b8 & 1) != 0) {
                    /* try { // try from 00b3df80 to 00c3df87 has its CatchHandler @ 00b3e0fc */
    _ZdlPv((void *)CONCAT44(uStack_a4,uStack_a8));
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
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
                    /* try { // try from 00b3df9c to 00c3dfa3 has its CatchHandler @ 00b3e0f4 */
  uStack_93 = 0;
  local_a0 = 0x18;
                    /* try { // try from 00b3dfb8 to 00c3dfbf has its CatchHandler @ 00b3e118 */
  uStack_a8 = uStack_a8 & 0xffffff00;
  uStack_97 = 0x702e;
  uStack_95 = 0x6e;
  uStack_94 = 0x67;
  uStack_9f = (undefined7)s_img005_1_png_002a7058._0_8_;
  cStack_98 = SUB81(s_img005_1_png_002a7058._0_8_,7);
                    /* try { // try from 00b3dfd4 to 00c3dff3 has its CatchHandler @ 00b3e0f4 */
  local_b8 = 0x1e;
  local_b7 = (undefined5)_DAT_002be552;
  uStack_b2 = (undefined2)((uint7)_DAT_002be552 >> 0x28);
  cStack_b0 = s_1_imgcut_002be559[0];
  uStack_af = (undefined5)s_1_imgcut_002be559._1_7_;
  cStack_aa = SUB71(s_1_imgcut_002be559._1_7_,5);
  cStack_a9 = SUB71(s_1_imgcut_002be559._1_7_,6);
  FUN_0047e97c(&local_80,&DAT_00ca6240,&local_a0,&local_b8,0x2601);
  plVar6 = plStack_78;
  uVar2 = local_80;
  plVar7 = (long *)param_1[4];
                    /* try { // try from 00b3e008 to 00c3e00b has its CatchHandler @ 00b3e118 */
  local_80 = 0;
  plStack_78 = (long *)0x0;
  param_1[4] = plVar6;
  param_1[3] = uVar2;
  plVar6 = plStack_78;
                    /* try { // try from 00b3e020 to 00c3e027 has its CatchHandler @ 00b3e0e8 */
  if ((plVar7 != (long *)0x0) &&
     (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar7 + 1), plVar6 = plStack_78, lVar5 == 0)) {
    (**(code **)(*plVar7 + 0x10))(plVar7);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar7);
    plVar6 = plStack_78;
  }
  plStack_78 = plVar6;
  if ((plVar6 != (long *)0x0) && (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar6 + 1), lVar5 == 0))
  {
    (**(code **)(*plVar6 + 0x10))(plVar6);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar6);
  }
  if ((local_b8 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_a4,uStack_a8));
  }
  if ((local_a0 & 1) != 0) {
                    /* try { // try from 00b3e058 to 00c3e05f has its CatchHandler @ 00b3e0e8 */
    _ZdlPv(local_90);
  }
  iVar4 = FUN_00854dcc(param_2);
  if (iVar4 != 0x61) {
                    /* try { // try from 00b3e074 to 00c3e07b has its CatchHandler @ 00b3e0cc */
    FUN_008654cc(&local_a0,param_2);
    uVar3 = CONCAT26(uStack_92,
                     CONCAT15(uStack_93,
                              CONCAT14(uStack_94,CONCAT13(uStack_95,CONCAT21(uStack_97,cStack_98))))
                    );
    uVar2 = CONCAT71(uStack_9f,local_a0);
    plVar6 = (long *)param_1[6];
    local_a0 = 0;
    uStack_9f = 0;
    cStack_98 = '\0';
    uStack_97 = 0;
    uStack_95 = 0;
    uStack_94 = 0;
    uStack_93 = 0;
    uStack_92 = 0;
    param_1[6] = uVar3;
    param_1[5] = uVar2;
                    /* try { // try from 00b3e090 to 00c3e093 has its CatchHandler @ 00b3e0e8 */
    if ((plVar6 != (long *)0x0) && (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar6 + 1), lVar5 == 0)
       ) {
                    /* try { // try from 00b3e0a8 to 00c3e0c7 has its CatchHandler @ 00b3e0e4 */
      (**(code **)(*plVar6 + 0x10))(plVar6);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar6);
    }
    plVar6 = (long *)CONCAT26(uStack_92,
                              CONCAT15(uStack_93,
                                       CONCAT14(uStack_94,
                                                CONCAT13(uStack_95,CONCAT21(uStack_97,cStack_98)))))
    ;
                    /* catch() { ... } // from try @ 00b3d6cc with catch @ 00b3e0c8
                       catch() { ... } // from try @ 00b3d7dc with catch @ 00b3e0c8
                       catch() { ... } // from try @ 00b3d8d8 with catch @ 00b3e0c8
                       try { // try from 00b3e0c8 to 00c3e1c7 has its CatchHandler @ 00b3d0f4 */
    if ((plVar6 != (long *)0x0) && (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar6 + 1), lVar5 == 0)
       ) {
                    /* catch() { ... } // from try @ 00b3e074 with catch @ 00b3e0cc */
                    /* catch() { ... } // from try @ 00b3d518 with catch @ 00b3e0d0 */
                    /* catch() { ... } // from try @ 00b3d514 with catch @ 00b3e0d4 */
                    /* catch() { ... } // from try @ 00b3d4c4 with catch @ 00b3e0d8 */
      (**(code **)(*plVar6 + 0x10))(plVar6);
                    /* catch() { ... } // from try @ 00b3d404 with catch @ 00b3e0dc */
                    /* catch() { ... } // from try @ 00b3d440 with catch @ 00b3e0e0
                       catch() { ... } // from try @ 00b3d720 with catch @ 00b3e0e0 */
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar6);
    }
  }
                    /* catch() { ... } // from try @ 00b3e03c with catch @ 00b3e0e4
                       catch() { ... } // from try @ 00b3e0a8 with catch @ 00b3e0e4 */
                    /* catch() { ... } // from try @ 00b3e020 with catch @ 00b3e0e8
                       catch() { ... } // from try @ 00b3e058 with catch @ 00b3e0e8
                       catch() { ... } // from try @ 00b3e090 with catch @ 00b3e0e8 */
                    /* try { // try from 00b3e348 to 00c3e353 has its CatchHandler @ 00b3ed74 */
  if (((DAT_00ca6278 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca6278), iVar4 != 0)) {
    DAT_00ca6248 = 0;
                    /* try { // try from 00b3e364 to 00c3e373 has its CatchHandler @ 00b3eba0 */
    DAT_00ca6240 = &DAT_00ca6248;
    DAT_00ca6268 = 0;
    DAT_00ca6270 = 0;
                    /* try { // try from 00b3e374 to 00c3e37f has its CatchHandler @ 00b3eb84 */
    DAT_00ca6260 = 0;
    DAT_00ca6250 = 0;
    DAT_00ca6258 = &DAT_00ca6260;
    __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
                    /* try { // try from 00b3e384 to 00c3e38b has its CatchHandler @ 00b3eb68 */
    __cxa_guard_release(&DAT_00ca6278);
  }
                    /* catch() { ... } // from try @ 00b3d5b0 with catch @ 00b3e0ec */
                    /* catch() { ... } // from try @ 00b3daa4 with catch @ 00b3e0f0 */
                    /* catch() { ... } // from try @ 00b3df9c with catch @ 00b3e0f4
                       catch() { ... } // from try @ 00b3dfd4 with catch @ 00b3e0f4 */
                    /* catch() { ... } // from try @ 00b3d304 with catch @ 00b3e0f8 */
                    /* catch() { ... } // from try @ 00b3d168 with catch @ 00b3e0fc
                       catch() { ... } // from try @ 00b3df80 with catch @ 00b3e0fc */
  local_b8 = 0x26;
  uStack_af = (undefined5)s_unlockpopup_Guide_1_002ae07c._8_8_;
  cStack_aa = SUB81(s_unlockpopup_Guide_1_002ae07c._8_8_,5);
  cStack_a9 = SUB81(s_unlockpopup_Guide_1_002ae07c._8_8_,6);
  uStack_a8 = CONCAT31(0x315f65,SUB81(s_unlockpopup_Guide_1_002ae07c._8_8_,7));
  local_b7 = (undefined5)s_unlockpopup_Guide_1_002ae07c._0_8_;
  uStack_b2 = SUB82(s_unlockpopup_Guide_1_002ae07c._0_8_,5);
  cStack_b0 = SUB81(s_unlockpopup_Guide_1_002ae07c._0_8_,7);
  uStack_a4 = uStack_a4 & 0xffffff00;
                    /* catch() { ... } // from try @ 00b3df68 with catch @ 00b3e118
                       catch() { ... } // from try @ 00b3dfb8 with catch @ 00b3e118
                       catch() { ... } // from try @ 00b3e008 with catch @ 00b3e118 */
                    /* catch() { ... } // from try @ 00b3d25c with catch @ 00b3e11c */
  FUN_0048d1c4(&local_a0,&local_b8);
                    /* catch() { ... } // from try @ 00b3df34 with catch @ 00b3e120 */
                    /* catch() { ... } // from try @ 00b3df18 with catch @ 00b3e12c
                       catch() { ... } // from try @ 00b3df50 with catch @ 00b3e12c */
                    /* catch() { ... } // from try @ 00b3dee4 with catch @ 00b3e140 */
                    /* catch() { ... } // from try @ 00b3dd44 with catch @ 00b3e144 */
                    /* catch() { ... } // from try @ 00b3dcf4 with catch @ 00b3e148
                       catch() { ... } // from try @ 00b3dd7c with catch @ 00b3e148 */
  FUN_0047ec4c(&local_80,&DAT_00ca6240,&local_a0,PTR_DAT_00c9bfd0,0x14,0,0,0);
  plVar6 = plStack_78;
  uVar2 = local_80;
  plVar7 = (long *)param_1[8];
  local_80 = 0;
  plStack_78 = (long *)0x0;
  param_1[8] = plVar6;
  param_1[7] = uVar2;
  plVar6 = plStack_78;
  if ((plVar7 != (long *)0x0) &&
     (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar7 + 1), plVar6 = plStack_78, lVar5 == 0)) {
    (**(code **)(*plVar7 + 0x10))(plVar7);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar7);
                    /* try { // try from 00b3e260 to 00c3e26f has its CatchHandler @ 00b3ed04 */
    plVar6 = plStack_78;
  }
  plStack_78 = plVar6;
  if ((plVar6 != (long *)0x0) && (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar6 + 1), lVar5 == 0))
  {
                    /* try { // try from 00b3e270 to 00c3e347 has its CatchHandler @ 00b3e1c8 */
    (**(code **)(*plVar6 + 0x10))(plVar6);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar6);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_b8 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_a4,uStack_a8));
  }
  lVar5 = FUN_00852654();
  FUN_00ac0d90(lVar5 + 0x1a80,param_1);
  lVar5 = FUN_00852654();
                    /* try { // try from 00b3e1c8 to 00c3e25f has its CatchHandler @ 00b3e1c8
                       catch() { ... } // from try @ 00b3e1c8 with catch @ 00b3e1c8
                       catch() { ... } // from try @ 00b3e270 with catch @ 00b3e1c8
                       catch() { ... } // from try @ 00b3e42c with catch @ 00b3e1c8
                       catch() { ... } // from try @ 00b3e81c with catch @ 00b3e1c8
                       catch() { ... } // from try @ 00b3e8f8 with catch @ 00b3e1c8 */
  FUN_0082f47c((long)&fde_table_entry_00337a48.initial_loc + lVar5,param_1);
  if (*(long *)(lVar1 + 0x28) == local_68) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b3ddec"></a> `00b3ddec` | `ff 03 03 d1` | sub sp,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-00b3ddf0"></a> `00b3ddf0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b3ddf4"></a> `00b3ddf4` | `fc 6f 07 a9` | stp x28,x27,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b3ddf8"></a> `00b3ddf8` | `fa 67 08 a9` | stp x26,x25,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00b3ddfc"></a> `00b3ddfc` | `f8 5f 09 a9` | stp x24,x23,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b3de00"></a> `00b3de00` | `f6 57 0a a9` | stp x22,x21,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00b3de04"></a> `00b3de04` | `f4 4f 0b a9` | stp x20,x19,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00b3de08"></a> `00b3de08` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00b3de0c"></a> `00b3de0c` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00b3de10"></a> `00b3de10` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b3de14"></a> `00b3de14` | `c9 09 00 90` | adrp x9,0xc75000 | `FALL_THROUGH`
<a id="insn-00b3de18"></a> `00b3de18` | `29 c1 26 91` | add x9,x9,#0x9b0 | `FALL_THROUGH`
<a id="insn-00b3de1c"></a> `00b3de1c` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00b3de20"></a> `00b3de20` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b3de24"></a> `00b3de24` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b3de28"></a> `00b3de28` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b3de2c"></a> `00b3de2c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00b3de30"></a> `00b3de30` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3de34"></a> `00b3de34` | `5c 0b 00 b0` | adrp x28,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3de38"></a> `00b3de38` | `9c e3 09 91` | add x28,x28,#0x278 | `FALL_THROUGH`
<a id="insn-00b3de3c"></a> `00b3de3c` | `09 00 00 f9` | str x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3de40"></a> `00b3de40` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b3de44"></a> `00b3de44` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-00b3de48"></a> `00b3de48` | `60 8e 80 3c` | str q0,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00b3de4c"></a> `00b3de4c` | `a0 8e 81 3c` | str q0,[x21, #0x18]! | `FALL_THROUGH`
<a id="insn-00b3de50"></a> `00b3de50` | `c0 8e 82 3c` | str q0,[x22, #0x28]! | `FALL_THROUGH`
<a id="insn-00b3de54"></a> `00b3de54` | `e0 8e 83 3c` | str q0,[x23, #0x38]! | `FALL_THROUGH`
<a id="insn-00b3de58"></a> `00b3de58` | `00 80 84 3c` | stur q0,[x0, #0x48] | `FALL_THROUGH`
<a id="insn-00b3de5c"></a> `00b3de5c` | `00 80 85 3c` | stur q0,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00b3de60"></a> `00b3de60` | `00 80 86 3c` | stur q0,[x0, #0x68] | `FALL_THROUGH`
<a id="insn-00b3de64"></a> `00b3de64` | `00 80 87 3c` | stur q0,[x0, #0x78] | `FALL_THROUGH`
<a id="insn-00b3de68"></a> `00b3de68` | `00 80 88 3c` | stur q0,[x0, #0x88] | `FALL_THROUGH`
<a id="insn-00b3de6c"></a> `00b3de6c` | `00 80 89 3c` | stur q0,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00b3de70"></a> `00b3de70` | `88 ff df 08` | ldarb w8,[x28] | `FALL_THROUGH`
<a id="insn-00b3de74"></a> `00b3de74` | `e8 20 00 36` | tbz w8,#0x0,0x00b3e290 | `CONDITIONAL_JUMP`
<a id="insn-00b3de78"></a> `00b3de78` | `88 02 80 52` | mov w8,#0x14 | `FALL_THROUGH`
<a id="insn-00b3de7c"></a> `00b3de7c` | `c9 ed 8c 52` | mov w9,#0x676e | `FALL_THROUGH`
<a id="insn-00b3de80"></a> `00b3de80` | `ff af 00 39` | strb wzr,[sp, #0x2b] | `FALL_THROUGH`
<a id="insn-00b3de84"></a> `00b3de84` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3de88"></a> `00b3de88` | `e8 bb ff b0` | adrp x8,0x2ba000 | `FALL_THROUGH`
<a id="insn-00b3de8c"></a> `00b3de8c` | `08 d1 33 91` | add x8,x8,#0xcf4 | `FALL_THROUGH`
<a id="insn-00b3de90"></a> `00b3de90` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b3de94"></a> `00b3de94` | `e9 93 02 78` | sturh w9,[sp, #0x29] | `FALL_THROUGH`
<a id="insn-00b3de98"></a> `00b3de98` | `49 03 80 52` | mov w9,#0x1a | `FALL_THROUGH`
<a id="insn-00b3de9c"></a> `00b3de9c` | `e9 23 00 39` | strb w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3dea0"></a> `00b3dea0` | `e8 13 02 f8` | stur x8,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00b3dea4"></a> `00b3dea4` | `88 bb ff f0` | adrp x8,0x2b0000 | `FALL_THROUGH`
<a id="insn-00b3dea8"></a> `00b3dea8` | `08 25 12 91` | add x8,x8,#0x489 | `FALL_THROUGH`
<a id="insn-00b3deac"></a> `00b3deac` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00b3deb0"></a> `00b3deb0` | `08 51 40 f8` | ldur x8,[x8, #0x5] | `FALL_THROUGH`
<a id="insn-00b3deb4"></a> `00b3deb4` | `ff 5b 00 39` | strb wzr,[sp, #0x16] | `FALL_THROUGH`
<a id="insn-00b3deb8"></a> `00b3deb8` | `e9 93 00 f8` | stur x9,[sp, #0x9] | `FALL_THROUGH`
<a id="insn-00b3debc"></a> `00b3debc` | `e8 e3 00 f8` | stur x8,[sp, #0xe] | `FALL_THROUGH`
<a id="insn-00b3dec0"></a> `00b3dec0` | `59 0b 00 b0` | adrp x25,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3dec4"></a> `00b3dec4` | `39 03 09 91` | add x25,x25,#0x240 | `FALL_THROUGH`
<a id="insn-00b3dec8"></a> `00b3dec8` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00b3decc"></a> `00b3decc` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3ded0"></a> `00b3ded0` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b3ded4"></a> `00b3ded4` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00b3ded8"></a> `00b3ded8` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00b3dedc"></a> `00b3dedc` | `a8 02 e5 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00b3dee0"></a> `00b3dee0` | `a0 03 de 3c` | ldur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3dee4"></a> `00b3dee4` | `9a 0a 40 f9` | ldr x26,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00b3dee8"></a> `00b3dee8` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3deec"></a> `00b3deec` | `80 82 80 3c` | stur q0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00b3def0"></a> `00b3def0` | `ba 00 00 b4` | cbz x26,0x00b3df04 | `CONDITIONAL_JUMP`
<a id="insn-00b3def4"></a> `00b3def4` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00b3def8"></a> `00b3def8` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3defc"></a> `00b3defc` | `49 5c 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df00"></a> `00b3df00` | `c0 01 00 b4` | cbz x0,0x00b3df38 | `CONDITIONAL_JUMP`
<a id="insn-00b3df04"></a> `00b3df04` | `ba 83 5e f8` | ldur x26,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3df08"></a> `00b3df08` | `ba 00 00 b4` | cbz x26,0x00b3df1c | `CONDITIONAL_JUMP`
<a id="insn-00b3df0c"></a> `00b3df0c` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00b3df10"></a> `00b3df10` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3df14"></a> `00b3df14` | `43 5c 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df18"></a> `00b3df18` | `20 02 00 b4` | cbz x0,0x00b3df5c | `CONDITIONAL_JUMP`
<a id="insn-00b3df1c"></a> `00b3df1c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3df20"></a> `00b3df20` | `e8 02 00 37` | tbnz w8,#0x0,0x00b3df7c | `CONDITIONAL_JUMP`
<a id="insn-00b3df24"></a> `00b3df24` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3df28"></a> `00b3df28` | `28 03 00 37` | tbnz w8,#0x0,0x00b3df8c | `CONDITIONAL_JUMP`
<a id="insn-00b3df2c"></a> `00b3df2c` | `88 ff df 08` | ldarb w8,[x28] | `FALL_THROUGH`
<a id="insn-00b3df30"></a> `00b3df30` | `68 03 00 37` | tbnz w8,#0x0,0x00b3df9c | `CONDITIONAL_JUMP`
<a id="insn-00b3df34"></a> `00b3df34` | `ed 00 00 14` | b 0x00b3e2e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3df38"></a> `00b3df38` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00b3df3c"></a> `00b3df3c` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3df40"></a> `00b3df40` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3df44"></a> `00b3df44` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3df48"></a> `00b3df48` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3df4c"></a> `00b3df4c` | `99 6c 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df50"></a> `00b3df50` | `ba 83 5e f8` | ldur x26,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3df54"></a> `00b3df54` | `da fd ff b5` | cbnz x26,0x00b3df0c | `CONDITIONAL_JUMP`
<a id="insn-00b3df58"></a> `00b3df58` | `f1 ff ff 17` | b 0x00b3df1c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3df5c"></a> `00b3df5c` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00b3df60"></a> `00b3df60` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3df64"></a> `00b3df64` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3df68"></a> `00b3df68` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3df6c"></a> `00b3df6c` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3df70"></a> `00b3df70` | `90 6c 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df74"></a> `00b3df74` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3df78"></a> `00b3df78` | `68 fd 07 36` | tbz w8,#0x0,0x00b3df24 | `CONDITIONAL_JUMP`
<a id="insn-00b3df7c"></a> `00b3df7c` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3df80"></a> `00b3df80` | `98 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df84"></a> `00b3df84` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3df88"></a> `00b3df88` | `28 fd 07 36` | tbz w8,#0x0,0x00b3df2c | `CONDITIONAL_JUMP`
<a id="insn-00b3df8c"></a> `00b3df8c` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3df90"></a> `00b3df90` | `94 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3df94"></a> `00b3df94` | `88 ff df 08` | ldarb w8,[x28] | `FALL_THROUGH`
<a id="insn-00b3df98"></a> `00b3df98` | `88 1a 00 36` | tbz w8,#0x0,0x00b3e2e8 | `CONDITIONAL_JUMP`
<a id="insn-00b3df9c"></a> `00b3df9c` | `08 03 80 52` | mov w8,#0x18 | `FALL_THROUGH`
<a id="insn-00b3dfa0"></a> `00b3dfa0` | `c9 05 8e 52` | mov w9,#0x702e | `FALL_THROUGH`
<a id="insn-00b3dfa4"></a> `00b3dfa4` | `ff b7 00 39` | strb wzr,[sp, #0x2d] | `FALL_THROUGH`
<a id="insn-00b3dfa8"></a> `00b3dfa8` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3dfac"></a> `00b3dfac` | `48 bb ff d0` | adrp x8,0x2a7000 | `FALL_THROUGH`
<a id="insn-00b3dfb0"></a> `00b3dfb0` | `08 61 01 91` | add x8,x8,#0x58 | `FALL_THROUGH`
<a id="insn-00b3dfb4"></a> `00b3dfb4` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b3dfb8"></a> `00b3dfb8` | `c9 ed ac 72` | movk w9,#0x676e, LSL #16 | `FALL_THROUGH`
<a id="insn-00b3dfbc"></a> `00b3dfbc` | `ff 63 00 39` | strb wzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3dfc0"></a> `00b3dfc0` | `e9 93 02 b8` | stur w9,[sp, #0x29] | `FALL_THROUGH`
<a id="insn-00b3dfc4"></a> `00b3dfc4` | `c9 03 80 52` | mov w9,#0x1e | `FALL_THROUGH`
<a id="insn-00b3dfc8"></a> `00b3dfc8` | `e8 13 02 f8` | stur x8,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00b3dfcc"></a> `00b3dfcc` | `08 bc ff b0` | adrp x8,0x2be000 | `FALL_THROUGH`
<a id="insn-00b3dfd0"></a> `00b3dfd0` | `08 49 15 91` | add x8,x8,#0x552 | `FALL_THROUGH`
<a id="insn-00b3dfd4"></a> `00b3dfd4` | `e9 23 00 39` | strb w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3dfd8"></a> `00b3dfd8` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00b3dfdc"></a> `00b3dfdc` | `08 71 40 f8` | ldur x8,[x8, #0x7] | `FALL_THROUGH`
<a id="insn-00b3dfe0"></a> `00b3dfe0` | `e9 93 00 f8` | stur x9,[sp, #0x9] | `FALL_THROUGH`
<a id="insn-00b3dfe4"></a> `00b3dfe4` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3dfe8"></a> `00b3dfe8` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00b3dfec"></a> `00b3dfec` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3dff0"></a> `00b3dff0` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b3dff4"></a> `00b3dff4` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00b3dff8"></a> `00b3dff8` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00b3dffc"></a> `00b3dffc` | `60 02 e5 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00b3e000"></a> `00b3e000` | `a0 03 de 3c` | ldur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3e004"></a> `00b3e004` | `9a 12 40 f9` | ldr x26,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e008"></a> `00b3e008` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3e00c"></a> `00b3e00c` | `80 82 81 3c` | stur q0,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00b3e010"></a> `00b3e010` | `ba 00 00 b4` | cbz x26,0x00b3e024 | `CONDITIONAL_JUMP`
<a id="insn-00b3e014"></a> `00b3e014` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e018"></a> `00b3e018` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e01c"></a> `00b3e01c` | `01 5c 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e020"></a> `00b3e020` | `00 0f 00 b4` | cbz x0,0x00b3e200 | `CONDITIONAL_JUMP`
<a id="insn-00b3e024"></a> `00b3e024` | `ba 83 5e f8` | ldur x26,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3e028"></a> `00b3e028` | `ba 00 00 b4` | cbz x26,0x00b3e03c | `CONDITIONAL_JUMP`
<a id="insn-00b3e02c"></a> `00b3e02c` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e030"></a> `00b3e030` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e034"></a> `00b3e034` | `fb 5b 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e038"></a> `00b3e038` | `60 0f 00 b4` | cbz x0,0x00b3e224 | `CONDITIONAL_JUMP`
<a id="insn-00b3e03c"></a> `00b3e03c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3e040"></a> `00b3e040` | `68 00 00 36` | tbz w8,#0x0,0x00b3e04c | `CONDITIONAL_JUMP`
<a id="insn-00b3e044"></a> `00b3e044` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3e048"></a> `00b3e048` | `66 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e04c"></a> `00b3e04c` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e050"></a> `00b3e050` | `68 00 00 36` | tbz w8,#0x0,0x00b3e05c | `CONDITIONAL_JUMP`
<a id="insn-00b3e054"></a> `00b3e054` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3e058"></a> `00b3e058` | `62 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e05c"></a> `00b3e05c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e060"></a> `00b3e060` | `5b 5b f4 97` | bl 0x00854dcc | `UNCONDITIONAL_CALL`
<a id="insn-00b3e064"></a> `00b3e064` | `1f 84 01 71` | cmp w0,#0x61 | `FALL_THROUGH`
<a id="insn-00b3e068"></a> `00b3e068` | `e0 03 00 54` | b.eq 0x00b3e0e4 | `CONDITIONAL_JUMP`
<a id="insn-00b3e06c"></a> `00b3e06c` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3e070"></a> `00b3e070` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e074"></a> `00b3e074` | `16 9d f4 97` | bl 0x008654cc | `UNCONDITIONAL_CALL`
<a id="insn-00b3e078"></a> `00b3e078` | `e0 0b c0 3d` | ldr q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e07c"></a> `00b3e07c` | `98 1a 40 f9` | ldr x24,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b3e080"></a> `00b3e080` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e084"></a> `00b3e084` | `80 82 82 3c` | stur q0,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e088"></a> `00b3e088` | `78 01 00 b4` | cbz x24,0x00b3e0b4 | `CONDITIONAL_JUMP`
<a id="insn-00b3e08c"></a> `00b3e08c` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e090"></a> `00b3e090` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e094"></a> `00b3e094` | `e3 5b 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e098"></a> `00b3e098` | `e0 00 00 b5` | cbnz x0,0x00b3e0b4 | `CONDITIONAL_JUMP`
<a id="insn-00b3e09c"></a> `00b3e09c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00b3e0a0"></a> `00b3e0a0` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e0a4"></a> `00b3e0a4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e0a8"></a> `00b3e0a8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e0ac"></a> `00b3e0ac` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e0b0"></a> `00b3e0b0` | `40 6c 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e0b4"></a> `00b3e0b4` | `f8 17 40 f9` | ldr x24,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e0b8"></a> `00b3e0b8` | `78 01 00 b4` | cbz x24,0x00b3e0e4 | `CONDITIONAL_JUMP`
<a id="insn-00b3e0bc"></a> `00b3e0bc` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e0c0"></a> `00b3e0c0` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e0c4"></a> `00b3e0c4` | `d7 5b 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e0c8"></a> `00b3e0c8` | `e0 00 00 b5` | cbnz x0,0x00b3e0e4 | `CONDITIONAL_JUMP`
<a id="insn-00b3e0cc"></a> `00b3e0cc` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00b3e0d0"></a> `00b3e0d0` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e0d4"></a> `00b3e0d4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e0d8"></a> `00b3e0d8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e0dc"></a> `00b3e0dc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e0e0"></a> `00b3e0e0` | `34 6c 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e0e4"></a> `00b3e0e4` | `88 ff df 08` | ldarb w8,[x28] | `FALL_THROUGH`
<a id="insn-00b3e0e8"></a> `00b3e0e8` | `a8 12 00 36` | tbz w8,#0x0,0x00b3e33c | `CONDITIONAL_JUMP`
<a id="insn-00b3e0ec"></a> `00b3e0ec` | `89 bb ff 90` | adrp x9,0x2ae000 | `FALL_THROUGH`
<a id="insn-00b3e0f0"></a> `00b3e0f0` | `29 f1 01 91` | add x9,x9,#0x7c | `FALL_THROUGH`
<a id="insn-00b3e0f4"></a> `00b3e0f4` | `8a ac 8c 52` | mov w10,#0x6564 | `FALL_THROUGH`
<a id="insn-00b3e0f8"></a> `00b3e0f8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00b3e0fc"></a> `00b3e0fc` | `c8 04 80 52` | mov w8,#0x26 | `FALL_THROUGH`
<a id="insn-00b3e100"></a> `00b3e100` | `ea 2b a6 72` | movk w10,#0x315f, LSL #16 | `FALL_THROUGH`
<a id="insn-00b3e104"></a> `00b3e104` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3e108"></a> `00b3e108` | `ea 1b 00 b9` | str w10,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3e10c"></a> `00b3e10c` | `e0 93 80 3c` | stur q0,[sp, #0x9] | `FALL_THROUGH`
<a id="insn-00b3e110"></a> `00b3e110` | `ff 73 00 39` | strb wzr,[sp, #0x1c] | `FALL_THROUGH`
<a id="insn-00b3e114"></a> `00b3e114` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3e118"></a> `00b3e118` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e11c"></a> `00b3e11c` | `2a 3c e5 97` | bl 0x0048d1c4 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e120"></a> `00b3e120` | `e2 0a 00 b0` | adrp x2,0xc9b000 | `FALL_THROUGH`
<a id="insn-00b3e124"></a> `00b3e124` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e128"></a> `00b3e128` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00b3e12c"></a> `00b3e12c` | `42 e8 47 f9` | ldr x2,[x2, #0xfd0] | `FALL_THROUGH`
<a id="insn-00b3e130"></a> `00b3e130` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00b3e134"></a> `00b3e134` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3e138"></a> `00b3e138` | `83 02 80 52` | mov w3,#0x14 | `FALL_THROUGH`
<a id="insn-00b3e13c"></a> `00b3e13c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b3e140"></a> `00b3e140` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00b3e144"></a> `00b3e144` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00b3e148"></a> `00b3e148` | `c1 02 e5 97` | bl 0x0047ec4c | `UNCONDITIONAL_CALL`
<a id="insn-00b3e14c"></a> `00b3e14c` | `a0 03 de 3c` | ldur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3e150"></a> `00b3e150` | `98 22 40 f9` | ldr x24,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b3e154"></a> `00b3e154` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00b3e158"></a> `00b3e158` | `80 82 83 3c` | stur q0,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00b3e15c"></a> `00b3e15c` | `b8 00 00 b4` | cbz x24,0x00b3e170 | `CONDITIONAL_JUMP`
<a id="insn-00b3e160"></a> `00b3e160` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e164"></a> `00b3e164` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e168"></a> `00b3e168` | `ae 5b 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e16c"></a> `00b3e16c` | `e0 06 00 b4` | cbz x0,0x00b3e248 | `CONDITIONAL_JUMP`
<a id="insn-00b3e170"></a> `00b3e170` | `b8 83 5e f8` | ldur x24,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3e174"></a> `00b3e174` | `b8 00 00 b4` | cbz x24,0x00b3e188 | `CONDITIONAL_JUMP`
<a id="insn-00b3e178"></a> `00b3e178` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00b3e17c"></a> `00b3e17c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00b3e180"></a> `00b3e180` | `a8 5b 04 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e184"></a> `00b3e184` | `40 07 00 b4` | cbz x0,0x00b3e26c | `CONDITIONAL_JUMP`
<a id="insn-00b3e188"></a> `00b3e188` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e18c"></a> `00b3e18c` | `68 00 00 36` | tbz w8,#0x0,0x00b3e198 | `CONDITIONAL_JUMP`
<a id="insn-00b3e190"></a> `00b3e190` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3e194"></a> `00b3e194` | `13 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e198"></a> `00b3e198` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3e19c"></a> `00b3e19c` | `68 00 00 36` | tbz w8,#0x0,0x00b3e1a8 | `CONDITIONAL_JUMP`
<a id="insn-00b3e1a0"></a> `00b3e1a0` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3e1a4"></a> `00b3e1a4` | `0f 6c 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e1a8"></a> `00b3e1a8` | `2b 51 f4 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e1ac"></a> `00b3e1ac` | `08 50 83 52` | mov w8,#0x1a80 | `FALL_THROUGH`
<a id="insn-00b3e1b0"></a> `00b3e1b0` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00b3e1b4"></a> `00b3e1b4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b3e1b8"></a> `00b3e1b8` | `f6 0a fe 97` | bl 0x00ac0d90 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e1bc"></a> `00b3e1bc` | `26 51 f4 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e1c0"></a> `00b3e1c0` | `08 dc 4c 91` | add x8,x0,#0x337, LSL #12 | `FALL_THROUGH`
<a id="insn-00b3e1c4"></a> `00b3e1c4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b3e1c8"></a> `00b3e1c8` | `00 21 29 91` | add x0,x8,#0xa48 | `FALL_THROUGH`
<a id="insn-00b3e1cc"></a> `00b3e1cc` | `ac c4 f3 97` | bl 0x0082f47c | `UNCONDITIONAL_CALL`
<a id="insn-00b3e1d0"></a> `00b3e1d0` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e1d4"></a> `00b3e1d4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3e1d8"></a> `00b3e1d8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b3e1dc"></a> `00b3e1dc` | `e1 12 00 54` | b.ne 0x00b3e438 | `CONDITIONAL_JUMP`
<a id="insn-00b3e1e0"></a> `00b3e1e0` | `f4 4f 4b a9` | ldp x20,x19,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00b3e1e4"></a> `00b3e1e4` | `f6 57 4a a9` | ldp x22,x21,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00b3e1e8"></a> `00b3e1e8` | `f8 5f 49 a9` | ldp x24,x23,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b3e1ec"></a> `00b3e1ec` | `fa 67 48 a9` | ldp x26,x25,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00b3e1f0"></a> `00b3e1f0` | `fc 6f 47 a9` | ldp x28,x27,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b3e1f4"></a> `00b3e1f4` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b3e1f8"></a> `00b3e1f8` | `ff 03 03 91` | add sp,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-00b3e1fc"></a> `00b3e1fc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b3e200"></a> `00b3e200` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00b3e204"></a> `00b3e204` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3e208"></a> `00b3e208` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e20c"></a> `00b3e20c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e210"></a> `00b3e210` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3e214"></a> `00b3e214` | `e7 6b 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e218"></a> `00b3e218` | `ba 83 5e f8` | ldur x26,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3e21c"></a> `00b3e21c` | `9a f0 ff b5` | cbnz x26,0x00b3e02c | `CONDITIONAL_JUMP`
<a id="insn-00b3e220"></a> `00b3e220` | `87 ff ff 17` | b 0x00b3e03c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e224"></a> `00b3e224` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00b3e228"></a> `00b3e228` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3e22c"></a> `00b3e22c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e230"></a> `00b3e230` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e234"></a> `00b3e234` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00b3e238"></a> `00b3e238` | `de 6b 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e23c"></a> `00b3e23c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3e240"></a> `00b3e240` | `28 f0 07 37` | tbnz w8,#0x0,0x00b3e044 | `CONDITIONAL_JUMP`
<a id="insn-00b3e244"></a> `00b3e244` | `82 ff ff 17` | b 0x00b3e04c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e248"></a> `00b3e248` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00b3e24c"></a> `00b3e24c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e250"></a> `00b3e250` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e254"></a> `00b3e254` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e258"></a> `00b3e258` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e25c"></a> `00b3e25c` | `d5 6b 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e260"></a> `00b3e260` | `b8 83 5e f8` | ldur x24,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00b3e264"></a> `00b3e264` | `b8 f8 ff b5` | cbnz x24,0x00b3e178 | `CONDITIONAL_JUMP`
<a id="insn-00b3e268"></a> `00b3e268` | `c8 ff ff 17` | b 0x00b3e188 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e26c"></a> `00b3e26c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00b3e270"></a> `00b3e270` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e274"></a> `00b3e274` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e278"></a> `00b3e278` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3e27c"></a> `00b3e27c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b3e280"></a> `00b3e280` | `cc 6b 04 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e284"></a> `00b3e284` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3e288"></a> `00b3e288` | `48 f8 07 37` | tbnz w8,#0x0,0x00b3e190 | `CONDITIONAL_JUMP`
<a id="insn-00b3e28c"></a> `00b3e28c` | `c3 ff ff 17` | b 0x00b3e198 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e290"></a> `00b3e290` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e294"></a> `00b3e294` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e298"></a> `00b3e298` | `ba 6b 04 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e29c"></a> `00b3e29c` | `e0 de ff 34` | cbz w0,0x00b3de78 | `CONDITIONAL_JUMP`
<a id="insn-00b3e2a0"></a> `00b3e2a0` | `41 0b 00 90` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e2a4"></a> `00b3e2a4` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00b3e2a8"></a> `00b3e2a8` | `00 ca ff b0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00b3e2ac"></a> `00b3e2ac` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00b3e2b0"></a> `00b3e2b0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00b3e2b4"></a> `00b3e2b4` | `22 09 00 d0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00b3e2b8"></a> `00b3e2b8` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00b3e2bc"></a> `00b3e2bc` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00b3e2c0"></a> `00b3e2c0` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00b3e2c4"></a> `00b3e2c4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00b3e2c8"></a> `00b3e2c8` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e2cc"></a> `00b3e2cc` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b3e2d0"></a> `00b3e2d0` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e2d4"></a> `00b3e2d4` | `a3 6b 04 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e2d8"></a> `00b3e2d8` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e2dc"></a> `00b3e2dc` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e2e0"></a> `00b3e2e0` | `b0 6b 04 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e2e4"></a> `00b3e2e4` | `e5 fe ff 17` | b 0x00b3de78 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e2e8"></a> `00b3e2e8` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e2ec"></a> `00b3e2ec` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e2f0"></a> `00b3e2f0` | `a4 6b 04 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e2f4"></a> `00b3e2f4` | `40 e5 ff 34` | cbz w0,0x00b3df9c | `CONDITIONAL_JUMP`
<a id="insn-00b3e2f8"></a> `00b3e2f8` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00b3e2fc"></a> `00b3e2fc` | `00 ca ff b0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00b3e300"></a> `00b3e300` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00b3e304"></a> `00b3e304` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00b3e308"></a> `00b3e308` | `22 09 00 d0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00b3e30c"></a> `00b3e30c` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00b3e310"></a> `00b3e310` | `28 03 00 f9` | str x8,[x25] | `FALL_THROUGH`
<a id="insn-00b3e314"></a> `00b3e314` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00b3e318"></a> `00b3e318` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00b3e31c"></a> `00b3e31c` | `3f ff 02 a9` | stp xzr,xzr,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e320"></a> `00b3e320` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b3e324"></a> `00b3e324` | `3f 23 01 a9` | stp xzr,x8,[x25, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e328"></a> `00b3e328` | `8e 6b 04 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e32c"></a> `00b3e32c` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e330"></a> `00b3e330` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e334"></a> `00b3e334` | `9b 6b 04 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e338"></a> `00b3e338` | `19 ff ff 17` | b 0x00b3df9c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e33c"></a> `00b3e33c` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e340"></a> `00b3e340` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e344"></a> `00b3e344` | `8f 6b 04 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e348"></a> `00b3e348` | `20 ed ff 34` | cbz w0,0x00b3e0ec | `CONDITIONAL_JUMP`
<a id="insn-00b3e34c"></a> `00b3e34c` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00b3e350"></a> `00b3e350` | `00 ca ff b0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00b3e354"></a> `00b3e354` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00b3e358"></a> `00b3e358` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00b3e35c"></a> `00b3e35c` | `22 09 00 d0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00b3e360"></a> `00b3e360` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00b3e364"></a> `00b3e364` | `28 03 00 f9` | str x8,[x25] | `FALL_THROUGH`
<a id="insn-00b3e368"></a> `00b3e368` | `e8 03 19 aa` | mov x8,x25 | `FALL_THROUGH`
<a id="insn-00b3e36c"></a> `00b3e36c` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00b3e370"></a> `00b3e370` | `3f ff 02 a9` | stp xzr,xzr,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00b3e374"></a> `00b3e374` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b3e378"></a> `00b3e378` | `3f 23 01 a9` | stp xzr,x8,[x25, #0x10] | `FALL_THROUGH`
<a id="insn-00b3e37c"></a> `00b3e37c` | `79 6b 04 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e380"></a> `00b3e380` | `40 0b 00 90` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00b3e384"></a> `00b3e384` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00b3e388"></a> `00b3e388` | `86 6b 04 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3e38c"></a> `00b3e38c` | `58 ff ff 17` | b 0x00b3e0ec | `UNCONDITIONAL_JUMP`
<a id="insn-00b3e438"></a> `00b3e438` | `76 6b 04 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b3ddec`](#insn-00b3ddec) 範囲 `[['00b3ddec', '00b3ddf3']]`
  - `FALL_THROUGH` [`00b3ddf0`](#insn-00b3ddf0) → [`00b3ddf4`](#insn-00b3ddf4)
- ブロック [`00b3ddf4`](#insn-00b3ddf4) 範囲 `[['00b3ddf4', '00b3de77']]`
  - `CONDITIONAL_JUMP` [`00b3de74`](#insn-00b3de74) → [`00b3e290`](#insn-00b3e290)
  - `FALL_THROUGH` [`00b3de74`](#insn-00b3de74) → [`00b3de78`](#insn-00b3de78)
- ブロック [`00b3de78`](#insn-00b3de78) 範囲 `[['00b3de78', '00b3dee3']]`
  - `FALL_THROUGH` [`00b3dee0`](#insn-00b3dee0) → [`00b3dee4`](#insn-00b3dee4)
- ブロック [`00b3dee4`](#insn-00b3dee4) 範囲 `[['00b3dee4', '00b3def3']]`
  - `CONDITIONAL_JUMP` [`00b3def0`](#insn-00b3def0) → [`00b3df04`](#insn-00b3df04)
  - `FALL_THROUGH` [`00b3def0`](#insn-00b3def0) → [`00b3def4`](#insn-00b3def4)
- ブロック [`00b3def4`](#insn-00b3def4) 範囲 `[['00b3def4', '00b3df03']]`
  - `CONDITIONAL_JUMP` [`00b3df00`](#insn-00b3df00) → [`00b3df38`](#insn-00b3df38)
  - `FALL_THROUGH` [`00b3df00`](#insn-00b3df00) → [`00b3df04`](#insn-00b3df04)
- ブロック [`00b3df04`](#insn-00b3df04) 範囲 `[['00b3df04', '00b3df0b']]`
  - `CONDITIONAL_JUMP` [`00b3df08`](#insn-00b3df08) → [`00b3df1c`](#insn-00b3df1c)
  - `FALL_THROUGH` [`00b3df08`](#insn-00b3df08) → [`00b3df0c`](#insn-00b3df0c)
- ブロック [`00b3df0c`](#insn-00b3df0c) 範囲 `[['00b3df0c', '00b3df17']]`
  - `FALL_THROUGH` [`00b3df14`](#insn-00b3df14) → [`00b3df18`](#insn-00b3df18)
- ブロック [`00b3df18`](#insn-00b3df18) 範囲 `[['00b3df18', '00b3df1b']]`
  - `CONDITIONAL_JUMP` [`00b3df18`](#insn-00b3df18) → [`00b3df5c`](#insn-00b3df5c)
  - `FALL_THROUGH` [`00b3df18`](#insn-00b3df18) → [`00b3df1c`](#insn-00b3df1c)
- ブロック [`00b3df1c`](#insn-00b3df1c) 範囲 `[['00b3df1c', '00b3df23']]`
  - `CONDITIONAL_JUMP` [`00b3df20`](#insn-00b3df20) → [`00b3df7c`](#insn-00b3df7c)
  - `FALL_THROUGH` [`00b3df20`](#insn-00b3df20) → [`00b3df24`](#insn-00b3df24)
- ブロック [`00b3df24`](#insn-00b3df24) 範囲 `[['00b3df24', '00b3df2b']]`
  - `CONDITIONAL_JUMP` [`00b3df28`](#insn-00b3df28) → [`00b3df8c`](#insn-00b3df8c)
  - `FALL_THROUGH` [`00b3df28`](#insn-00b3df28) → [`00b3df2c`](#insn-00b3df2c)
- ブロック [`00b3df2c`](#insn-00b3df2c) 範囲 `[['00b3df2c', '00b3df33']]`
  - `CONDITIONAL_JUMP` [`00b3df30`](#insn-00b3df30) → [`00b3df9c`](#insn-00b3df9c)
  - `FALL_THROUGH` [`00b3df30`](#insn-00b3df30) → [`00b3df34`](#insn-00b3df34)
- ブロック [`00b3df34`](#insn-00b3df34) 範囲 `[['00b3df34', '00b3df37']]`
  - `UNCONDITIONAL_JUMP` [`00b3df34`](#insn-00b3df34) → [`00b3e2e8`](#insn-00b3e2e8)
- ブロック [`00b3df38`](#insn-00b3df38) 範囲 `[['00b3df38', '00b3df4f']]`
  - `FALL_THROUGH` [`00b3df4c`](#insn-00b3df4c) → [`00b3df50`](#insn-00b3df50)
- ブロック [`00b3df50`](#insn-00b3df50) 範囲 `[['00b3df50', '00b3df57']]`
  - `CONDITIONAL_JUMP` [`00b3df54`](#insn-00b3df54) → [`00b3df0c`](#insn-00b3df0c)
  - `FALL_THROUGH` [`00b3df54`](#insn-00b3df54) → [`00b3df58`](#insn-00b3df58)
- ブロック [`00b3df58`](#insn-00b3df58) 範囲 `[['00b3df58', '00b3df5b']]`
  - `UNCONDITIONAL_JUMP` [`00b3df58`](#insn-00b3df58) → [`00b3df1c`](#insn-00b3df1c)
- ブロック [`00b3df5c`](#insn-00b3df5c) 範囲 `[['00b3df5c', '00b3df67']]`
  - `FALL_THROUGH` [`00b3df64`](#insn-00b3df64) → [`00b3df68`](#insn-00b3df68)
- ブロック [`00b3df68`](#insn-00b3df68) 範囲 `[['00b3df68', '00b3df7b']]`
  - `CONDITIONAL_JUMP` [`00b3df78`](#insn-00b3df78) → [`00b3df24`](#insn-00b3df24)
  - `FALL_THROUGH` [`00b3df78`](#insn-00b3df78) → [`00b3df7c`](#insn-00b3df7c)
- ブロック [`00b3df7c`](#insn-00b3df7c) 範囲 `[['00b3df7c', '00b3df7f']]`
  - `FALL_THROUGH` [`00b3df7c`](#insn-00b3df7c) → [`00b3df80`](#insn-00b3df80)
- ブロック [`00b3df80`](#insn-00b3df80) 範囲 `[['00b3df80', '00b3df8b']]`
  - `CONDITIONAL_JUMP` [`00b3df88`](#insn-00b3df88) → [`00b3df2c`](#insn-00b3df2c)
  - `FALL_THROUGH` [`00b3df88`](#insn-00b3df88) → [`00b3df8c`](#insn-00b3df8c)
- ブロック [`00b3df8c`](#insn-00b3df8c) 範囲 `[['00b3df8c', '00b3df9b']]`
  - `CONDITIONAL_JUMP` [`00b3df98`](#insn-00b3df98) → [`00b3e2e8`](#insn-00b3e2e8)
  - `FALL_THROUGH` [`00b3df98`](#insn-00b3df98) → [`00b3df9c`](#insn-00b3df9c)
- ブロック [`00b3df9c`](#insn-00b3df9c) 範囲 `[['00b3df9c', '00b3dfb7']]`
  - `FALL_THROUGH` [`00b3dfb4`](#insn-00b3dfb4) → [`00b3dfb8`](#insn-00b3dfb8)
- ブロック [`00b3dfb8`](#insn-00b3dfb8) 範囲 `[['00b3dfb8', '00b3dfd3']]`
  - `FALL_THROUGH` [`00b3dfd0`](#insn-00b3dfd0) → [`00b3dfd4`](#insn-00b3dfd4)
- ブロック [`00b3dfd4`](#insn-00b3dfd4) 範囲 `[['00b3dfd4', '00b3e007']]`
  - `FALL_THROUGH` [`00b3e004`](#insn-00b3e004) → [`00b3e008`](#insn-00b3e008)
- ブロック [`00b3e008`](#insn-00b3e008) 範囲 `[['00b3e008', '00b3e013']]`
  - `CONDITIONAL_JUMP` [`00b3e010`](#insn-00b3e010) → [`00b3e024`](#insn-00b3e024)
  - `FALL_THROUGH` [`00b3e010`](#insn-00b3e010) → [`00b3e014`](#insn-00b3e014)
- ブロック [`00b3e014`](#insn-00b3e014) 範囲 `[['00b3e014', '00b3e01f']]`
  - `FALL_THROUGH` [`00b3e01c`](#insn-00b3e01c) → [`00b3e020`](#insn-00b3e020)
- ブロック [`00b3e020`](#insn-00b3e020) 範囲 `[['00b3e020', '00b3e023']]`
  - `CONDITIONAL_JUMP` [`00b3e020`](#insn-00b3e020) → [`00b3e200`](#insn-00b3e200)
  - `FALL_THROUGH` [`00b3e020`](#insn-00b3e020) → [`00b3e024`](#insn-00b3e024)
- ブロック [`00b3e024`](#insn-00b3e024) 範囲 `[['00b3e024', '00b3e02b']]`
  - `CONDITIONAL_JUMP` [`00b3e028`](#insn-00b3e028) → [`00b3e03c`](#insn-00b3e03c)
  - `FALL_THROUGH` [`00b3e028`](#insn-00b3e028) → [`00b3e02c`](#insn-00b3e02c)
- ブロック [`00b3e02c`](#insn-00b3e02c) 範囲 `[['00b3e02c', '00b3e03b']]`
  - `CONDITIONAL_JUMP` [`00b3e038`](#insn-00b3e038) → [`00b3e224`](#insn-00b3e224)
  - `FALL_THROUGH` [`00b3e038`](#insn-00b3e038) → [`00b3e03c`](#insn-00b3e03c)
- ブロック [`00b3e03c`](#insn-00b3e03c) 範囲 `[['00b3e03c', '00b3e043']]`
  - `CONDITIONAL_JUMP` [`00b3e040`](#insn-00b3e040) → [`00b3e04c`](#insn-00b3e04c)
  - `FALL_THROUGH` [`00b3e040`](#insn-00b3e040) → [`00b3e044`](#insn-00b3e044)
- ブロック [`00b3e044`](#insn-00b3e044) 範囲 `[['00b3e044', '00b3e04b']]`
  - `FALL_THROUGH` [`00b3e048`](#insn-00b3e048) → [`00b3e04c`](#insn-00b3e04c)
- ブロック [`00b3e04c`](#insn-00b3e04c) 範囲 `[['00b3e04c', '00b3e053']]`
  - `CONDITIONAL_JUMP` [`00b3e050`](#insn-00b3e050) → [`00b3e05c`](#insn-00b3e05c)
  - `FALL_THROUGH` [`00b3e050`](#insn-00b3e050) → [`00b3e054`](#insn-00b3e054)
- ブロック [`00b3e054`](#insn-00b3e054) 範囲 `[['00b3e054', '00b3e057']]`
  - `FALL_THROUGH` [`00b3e054`](#insn-00b3e054) → [`00b3e058`](#insn-00b3e058)
- ブロック [`00b3e058`](#insn-00b3e058) 範囲 `[['00b3e058', '00b3e05b']]`
  - `FALL_THROUGH` [`00b3e058`](#insn-00b3e058) → [`00b3e05c`](#insn-00b3e05c)
- ブロック [`00b3e05c`](#insn-00b3e05c) 範囲 `[['00b3e05c', '00b3e06b']]`
  - `CONDITIONAL_JUMP` [`00b3e068`](#insn-00b3e068) → [`00b3e0e4`](#insn-00b3e0e4)
  - `FALL_THROUGH` [`00b3e068`](#insn-00b3e068) → [`00b3e06c`](#insn-00b3e06c)
- ブロック [`00b3e06c`](#insn-00b3e06c) 範囲 `[['00b3e06c', '00b3e073']]`
  - `FALL_THROUGH` [`00b3e070`](#insn-00b3e070) → [`00b3e074`](#insn-00b3e074)
- ブロック [`00b3e074`](#insn-00b3e074) 範囲 `[['00b3e074', '00b3e08b']]`
  - `CONDITIONAL_JUMP` [`00b3e088`](#insn-00b3e088) → [`00b3e0b4`](#insn-00b3e0b4)
  - `FALL_THROUGH` [`00b3e088`](#insn-00b3e088) → [`00b3e08c`](#insn-00b3e08c)
- ブロック [`00b3e08c`](#insn-00b3e08c) 範囲 `[['00b3e08c', '00b3e08f']]`
  - `FALL_THROUGH` [`00b3e08c`](#insn-00b3e08c) → [`00b3e090`](#insn-00b3e090)
- ブロック [`00b3e090`](#insn-00b3e090) 範囲 `[['00b3e090', '00b3e09b']]`
  - `CONDITIONAL_JUMP` [`00b3e098`](#insn-00b3e098) → [`00b3e0b4`](#insn-00b3e0b4)
  - `FALL_THROUGH` [`00b3e098`](#insn-00b3e098) → [`00b3e09c`](#insn-00b3e09c)
- ブロック [`00b3e09c`](#insn-00b3e09c) 範囲 `[['00b3e09c', '00b3e0a7']]`
  - `FALL_THROUGH` [`00b3e0a4`](#insn-00b3e0a4) → [`00b3e0a8`](#insn-00b3e0a8)
- ブロック [`00b3e0a8`](#insn-00b3e0a8) 範囲 `[['00b3e0a8', '00b3e0b3']]`
  - `FALL_THROUGH` [`00b3e0b0`](#insn-00b3e0b0) → [`00b3e0b4`](#insn-00b3e0b4)
- ブロック [`00b3e0b4`](#insn-00b3e0b4) 範囲 `[['00b3e0b4', '00b3e0bb']]`
  - `CONDITIONAL_JUMP` [`00b3e0b8`](#insn-00b3e0b8) → [`00b3e0e4`](#insn-00b3e0e4)
  - `FALL_THROUGH` [`00b3e0b8`](#insn-00b3e0b8) → [`00b3e0bc`](#insn-00b3e0bc)
- ブロック [`00b3e0bc`](#insn-00b3e0bc) 範囲 `[['00b3e0bc', '00b3e0c7']]`
  - `FALL_THROUGH` [`00b3e0c4`](#insn-00b3e0c4) → [`00b3e0c8`](#insn-00b3e0c8)
- ブロック [`00b3e0c8`](#insn-00b3e0c8) 範囲 `[['00b3e0c8', '00b3e0cb']]`
  - `CONDITIONAL_JUMP` [`00b3e0c8`](#insn-00b3e0c8) → [`00b3e0e4`](#insn-00b3e0e4)
  - `FALL_THROUGH` [`00b3e0c8`](#insn-00b3e0c8) → [`00b3e0cc`](#insn-00b3e0cc)
- ブロック [`00b3e0cc`](#insn-00b3e0cc) 範囲 `[['00b3e0cc', '00b3e0cf']]`
  - `FALL_THROUGH` [`00b3e0cc`](#insn-00b3e0cc) → [`00b3e0d0`](#insn-00b3e0d0)
- ブロック [`00b3e0d0`](#insn-00b3e0d0) 範囲 `[['00b3e0d0', '00b3e0d3']]`
  - `FALL_THROUGH` [`00b3e0d0`](#insn-00b3e0d0) → [`00b3e0d4`](#insn-00b3e0d4)
- ブロック [`00b3e0d4`](#insn-00b3e0d4) 範囲 `[['00b3e0d4', '00b3e0d7']]`
  - `FALL_THROUGH` [`00b3e0d4`](#insn-00b3e0d4) → [`00b3e0d8`](#insn-00b3e0d8)
- ブロック [`00b3e0d8`](#insn-00b3e0d8) 範囲 `[['00b3e0d8', '00b3e0db']]`
  - `FALL_THROUGH` [`00b3e0d8`](#insn-00b3e0d8) → [`00b3e0dc`](#insn-00b3e0dc)
- ブロック [`00b3e0dc`](#insn-00b3e0dc) 範囲 `[['00b3e0dc', '00b3e0df']]`
  - `FALL_THROUGH` [`00b3e0dc`](#insn-00b3e0dc) → [`00b3e0e0`](#insn-00b3e0e0)
- ブロック [`00b3e0e0`](#insn-00b3e0e0) 範囲 `[['00b3e0e0', '00b3e0e3']]`
  - `FALL_THROUGH` [`00b3e0e0`](#insn-00b3e0e0) → [`00b3e0e4`](#insn-00b3e0e4)
- ブロック [`00b3e0e4`](#insn-00b3e0e4) 範囲 `[['00b3e0e4', '00b3e0e7']]`
  - `FALL_THROUGH` [`00b3e0e4`](#insn-00b3e0e4) → [`00b3e0e8`](#insn-00b3e0e8)
- ブロック [`00b3e0e8`](#insn-00b3e0e8) 範囲 `[['00b3e0e8', '00b3e0eb']]`
  - `CONDITIONAL_JUMP` [`00b3e0e8`](#insn-00b3e0e8) → [`00b3e33c`](#insn-00b3e33c)
  - `FALL_THROUGH` [`00b3e0e8`](#insn-00b3e0e8) → [`00b3e0ec`](#insn-00b3e0ec)
- ブロック [`00b3e0ec`](#insn-00b3e0ec) 範囲 `[['00b3e0ec', '00b3e0ef']]`
  - `FALL_THROUGH` [`00b3e0ec`](#insn-00b3e0ec) → [`00b3e0f0`](#insn-00b3e0f0)
- ブロック [`00b3e0f0`](#insn-00b3e0f0) 範囲 `[['00b3e0f0', '00b3e0f3']]`
  - `FALL_THROUGH` [`00b3e0f0`](#insn-00b3e0f0) → [`00b3e0f4`](#insn-00b3e0f4)
- ブロック [`00b3e0f4`](#insn-00b3e0f4) 範囲 `[['00b3e0f4', '00b3e0f7']]`
  - `FALL_THROUGH` [`00b3e0f4`](#insn-00b3e0f4) → [`00b3e0f8`](#insn-00b3e0f8)
- ブロック [`00b3e0f8`](#insn-00b3e0f8) 範囲 `[['00b3e0f8', '00b3e0fb']]`
  - `FALL_THROUGH` [`00b3e0f8`](#insn-00b3e0f8) → [`00b3e0fc`](#insn-00b3e0fc)
- ブロック [`00b3e0fc`](#insn-00b3e0fc) 範囲 `[['00b3e0fc', '00b3e117']]`
  - `FALL_THROUGH` [`00b3e114`](#insn-00b3e114) → [`00b3e118`](#insn-00b3e118)
- ブロック [`00b3e118`](#insn-00b3e118) 範囲 `[['00b3e118', '00b3e11b']]`
  - `FALL_THROUGH` [`00b3e118`](#insn-00b3e118) → [`00b3e11c`](#insn-00b3e11c)
- ブロック [`00b3e11c`](#insn-00b3e11c) 範囲 `[['00b3e11c', '00b3e11f']]`
  - `FALL_THROUGH` [`00b3e11c`](#insn-00b3e11c) → [`00b3e120`](#insn-00b3e120)
- ブロック [`00b3e120`](#insn-00b3e120) 範囲 `[['00b3e120', '00b3e12b']]`
  - `FALL_THROUGH` [`00b3e128`](#insn-00b3e128) → [`00b3e12c`](#insn-00b3e12c)
- ブロック [`00b3e12c`](#insn-00b3e12c) 範囲 `[['00b3e12c', '00b3e13f']]`
  - `FALL_THROUGH` [`00b3e13c`](#insn-00b3e13c) → [`00b3e140`](#insn-00b3e140)
- ブロック [`00b3e140`](#insn-00b3e140) 範囲 `[['00b3e140', '00b3e143']]`
  - `FALL_THROUGH` [`00b3e140`](#insn-00b3e140) → [`00b3e144`](#insn-00b3e144)
- ブロック [`00b3e144`](#insn-00b3e144) 範囲 `[['00b3e144', '00b3e147']]`
  - `FALL_THROUGH` [`00b3e144`](#insn-00b3e144) → [`00b3e148`](#insn-00b3e148)
- ブロック [`00b3e148`](#insn-00b3e148) 範囲 `[['00b3e148', '00b3e15f']]`
  - `CONDITIONAL_JUMP` [`00b3e15c`](#insn-00b3e15c) → [`00b3e170`](#insn-00b3e170)
  - `FALL_THROUGH` [`00b3e15c`](#insn-00b3e15c) → [`00b3e160`](#insn-00b3e160)
- ブロック [`00b3e160`](#insn-00b3e160) 範囲 `[['00b3e160', '00b3e16f']]`
  - `CONDITIONAL_JUMP` [`00b3e16c`](#insn-00b3e16c) → [`00b3e248`](#insn-00b3e248)
  - `FALL_THROUGH` [`00b3e16c`](#insn-00b3e16c) → [`00b3e170`](#insn-00b3e170)
- ブロック [`00b3e170`](#insn-00b3e170) 範囲 `[['00b3e170', '00b3e177']]`
  - `CONDITIONAL_JUMP` [`00b3e174`](#insn-00b3e174) → [`00b3e188`](#insn-00b3e188)
  - `FALL_THROUGH` [`00b3e174`](#insn-00b3e174) → [`00b3e178`](#insn-00b3e178)
- ブロック [`00b3e178`](#insn-00b3e178) 範囲 `[['00b3e178', '00b3e187']]`
  - `CONDITIONAL_JUMP` [`00b3e184`](#insn-00b3e184) → [`00b3e26c`](#insn-00b3e26c)
  - `FALL_THROUGH` [`00b3e184`](#insn-00b3e184) → [`00b3e188`](#insn-00b3e188)
- ブロック [`00b3e188`](#insn-00b3e188) 範囲 `[['00b3e188', '00b3e18f']]`
  - `CONDITIONAL_JUMP` [`00b3e18c`](#insn-00b3e18c) → [`00b3e198`](#insn-00b3e198)
  - `FALL_THROUGH` [`00b3e18c`](#insn-00b3e18c) → [`00b3e190`](#insn-00b3e190)
- ブロック [`00b3e190`](#insn-00b3e190) 範囲 `[['00b3e190', '00b3e197']]`
  - `FALL_THROUGH` [`00b3e194`](#insn-00b3e194) → [`00b3e198`](#insn-00b3e198)
- ブロック [`00b3e198`](#insn-00b3e198) 範囲 `[['00b3e198', '00b3e19f']]`
  - `CONDITIONAL_JUMP` [`00b3e19c`](#insn-00b3e19c) → [`00b3e1a8`](#insn-00b3e1a8)
  - `FALL_THROUGH` [`00b3e19c`](#insn-00b3e19c) → [`00b3e1a0`](#insn-00b3e1a0)
- ブロック [`00b3e1a0`](#insn-00b3e1a0) 範囲 `[['00b3e1a0', '00b3e1a7']]`
  - `FALL_THROUGH` [`00b3e1a4`](#insn-00b3e1a4) → [`00b3e1a8`](#insn-00b3e1a8)
- ブロック [`00b3e1a8`](#insn-00b3e1a8) 範囲 `[['00b3e1a8', '00b3e1c7']]`
  - `FALL_THROUGH` [`00b3e1c4`](#insn-00b3e1c4) → [`00b3e1c8`](#insn-00b3e1c8)
- ブロック [`00b3e1c8`](#insn-00b3e1c8) 範囲 `[['00b3e1c8', '00b3e1df']]`
  - `CONDITIONAL_JUMP` [`00b3e1dc`](#insn-00b3e1dc) → [`00b3e438`](#insn-00b3e438)
  - `FALL_THROUGH` [`00b3e1dc`](#insn-00b3e1dc) → [`00b3e1e0`](#insn-00b3e1e0)
- ブロック [`00b3e1e0`](#insn-00b3e1e0) 範囲 `[['00b3e1e0', '00b3e1ff']]`
- ブロック [`00b3e200`](#insn-00b3e200) 範囲 `[['00b3e200', '00b3e21f']]`
  - `CONDITIONAL_JUMP` [`00b3e21c`](#insn-00b3e21c) → [`00b3e02c`](#insn-00b3e02c)
  - `FALL_THROUGH` [`00b3e21c`](#insn-00b3e21c) → [`00b3e220`](#insn-00b3e220)
- ブロック [`00b3e220`](#insn-00b3e220) 範囲 `[['00b3e220', '00b3e223']]`
  - `UNCONDITIONAL_JUMP` [`00b3e220`](#insn-00b3e220) → [`00b3e03c`](#insn-00b3e03c)
- ブロック [`00b3e224`](#insn-00b3e224) 範囲 `[['00b3e224', '00b3e243']]`
  - `CONDITIONAL_JUMP` [`00b3e240`](#insn-00b3e240) → [`00b3e044`](#insn-00b3e044)
  - `FALL_THROUGH` [`00b3e240`](#insn-00b3e240) → [`00b3e244`](#insn-00b3e244)
- ブロック [`00b3e244`](#insn-00b3e244) 範囲 `[['00b3e244', '00b3e247']]`
  - `UNCONDITIONAL_JUMP` [`00b3e244`](#insn-00b3e244) → [`00b3e04c`](#insn-00b3e04c)
- ブロック [`00b3e248`](#insn-00b3e248) 範囲 `[['00b3e248', '00b3e25f']]`
  - `FALL_THROUGH` [`00b3e25c`](#insn-00b3e25c) → [`00b3e260`](#insn-00b3e260)
- ブロック [`00b3e260`](#insn-00b3e260) 範囲 `[['00b3e260', '00b3e267']]`
  - `CONDITIONAL_JUMP` [`00b3e264`](#insn-00b3e264) → [`00b3e178`](#insn-00b3e178)
  - `FALL_THROUGH` [`00b3e264`](#insn-00b3e264) → [`00b3e268`](#insn-00b3e268)
- ブロック [`00b3e268`](#insn-00b3e268) 範囲 `[['00b3e268', '00b3e26b']]`
  - `UNCONDITIONAL_JUMP` [`00b3e268`](#insn-00b3e268) → [`00b3e188`](#insn-00b3e188)
- ブロック [`00b3e26c`](#insn-00b3e26c) 範囲 `[['00b3e26c', '00b3e26f']]`
  - `FALL_THROUGH` [`00b3e26c`](#insn-00b3e26c) → [`00b3e270`](#insn-00b3e270)
- ブロック [`00b3e270`](#insn-00b3e270) 範囲 `[['00b3e270', '00b3e28b']]`
  - `CONDITIONAL_JUMP` [`00b3e288`](#insn-00b3e288) → [`00b3e190`](#insn-00b3e190)
  - `FALL_THROUGH` [`00b3e288`](#insn-00b3e288) → [`00b3e28c`](#insn-00b3e28c)
- ブロック [`00b3e28c`](#insn-00b3e28c) 範囲 `[['00b3e28c', '00b3e28f']]`
  - `UNCONDITIONAL_JUMP` [`00b3e28c`](#insn-00b3e28c) → [`00b3e198`](#insn-00b3e198)
- ブロック [`00b3e290`](#insn-00b3e290) 範囲 `[['00b3e290', '00b3e29f']]`
  - `CONDITIONAL_JUMP` [`00b3e29c`](#insn-00b3e29c) → [`00b3de78`](#insn-00b3de78)
  - `FALL_THROUGH` [`00b3e29c`](#insn-00b3e29c) → [`00b3e2a0`](#insn-00b3e2a0)
- ブロック [`00b3e2a0`](#insn-00b3e2a0) 範囲 `[['00b3e2a0', '00b3e2e7']]`
  - `UNCONDITIONAL_JUMP` [`00b3e2e4`](#insn-00b3e2e4) → [`00b3de78`](#insn-00b3de78)
- ブロック [`00b3e2e8`](#insn-00b3e2e8) 範囲 `[['00b3e2e8', '00b3e2f7']]`
  - `CONDITIONAL_JUMP` [`00b3e2f4`](#insn-00b3e2f4) → [`00b3df9c`](#insn-00b3df9c)
  - `FALL_THROUGH` [`00b3e2f4`](#insn-00b3e2f4) → [`00b3e2f8`](#insn-00b3e2f8)
- ブロック [`00b3e2f8`](#insn-00b3e2f8) 範囲 `[['00b3e2f8', '00b3e33b']]`
  - `UNCONDITIONAL_JUMP` [`00b3e338`](#insn-00b3e338) → [`00b3df9c`](#insn-00b3df9c)
- ブロック [`00b3e33c`](#insn-00b3e33c) 範囲 `[['00b3e33c', '00b3e347']]`
  - `FALL_THROUGH` [`00b3e344`](#insn-00b3e344) → [`00b3e348`](#insn-00b3e348)
- ブロック [`00b3e348`](#insn-00b3e348) 範囲 `[['00b3e348', '00b3e34b']]`
  - `CONDITIONAL_JUMP` [`00b3e348`](#insn-00b3e348) → [`00b3e0ec`](#insn-00b3e0ec)
  - `FALL_THROUGH` [`00b3e348`](#insn-00b3e348) → [`00b3e34c`](#insn-00b3e34c)
- ブロック [`00b3e34c`](#insn-00b3e34c) 範囲 `[['00b3e34c', '00b3e363']]`
  - `FALL_THROUGH` [`00b3e360`](#insn-00b3e360) → [`00b3e364`](#insn-00b3e364)
- ブロック [`00b3e364`](#insn-00b3e364) 範囲 `[['00b3e364', '00b3e373']]`
  - `FALL_THROUGH` [`00b3e370`](#insn-00b3e370) → [`00b3e374`](#insn-00b3e374)
- ブロック [`00b3e374`](#insn-00b3e374) 範囲 `[['00b3e374', '00b3e383']]`
  - `FALL_THROUGH` [`00b3e380`](#insn-00b3e380) → [`00b3e384`](#insn-00b3e384)
- ブロック [`00b3e384`](#insn-00b3e384) 範囲 `[['00b3e384', '00b3e38f']]`
  - `UNCONDITIONAL_JUMP` [`00b3e38c`](#insn-00b3e38c) → [`00b3e0ec`](#insn-00b3e0ec)
- ブロック [`00b3e438`](#insn-00b3e438) 範囲 `[['00b3e438', '00b3e43b']]`

## 命令位置別の参照

- [`00b3ddf0`](#insn-00b3ddf0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3ddf4`](#insn-00b3ddf4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3ddf8`](#insn-00b3ddf8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3ddfc`](#insn-00b3ddfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de00`](#insn-00b3de00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de04`](#insn-00b3de04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de30`](#insn-00b3de30) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de3c`](#insn-00b3de3c) → `00c759b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b3de70`](#insn-00b3de70) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3de74`](#insn-00b3de74) → [`00b3e290`](#insn-00b3e290) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de80`](#insn-00b3de80) → `Stack[-0x95]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de84`](#insn-00b3de84) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de90`](#insn-00b3de90) → `002bacf4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b3de94`](#insn-00b3de94) → `Stack[-0x97]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3de9c`](#insn-00b3de9c) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dea0`](#insn-00b3dea0) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3deac`](#insn-00b3deac) → `002b0489`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3deb0`](#insn-00b3deb0) → `002b048e`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b3deb4`](#insn-00b3deb4) → `Stack[-0xaa]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3deb8`](#insn-00b3deb8) → `Stack[-0xb7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3debc`](#insn-00b3debc) → `Stack[-0xb2]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3ded4`](#insn-00b3ded4) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3dedc`](#insn-00b3dedc) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00b3dee0`](#insn-00b3dee0) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dee8`](#insn-00b3dee8) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3def0`](#insn-00b3def0) → [`00b3df04`](#insn-00b3df04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3defc`](#insn-00b3defc) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3df00`](#insn-00b3df00) → [`00b3df38`](#insn-00b3df38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df04`](#insn-00b3df04) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df08`](#insn-00b3df08) → [`00b3df1c`](#insn-00b3df1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df14`](#insn-00b3df14) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3df18`](#insn-00b3df18) → [`00b3df5c`](#insn-00b3df5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df1c`](#insn-00b3df1c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df20`](#insn-00b3df20) → [`00b3df7c`](#insn-00b3df7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df24`](#insn-00b3df24) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df28`](#insn-00b3df28) → [`00b3df8c`](#insn-00b3df8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df2c`](#insn-00b3df2c) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3df30`](#insn-00b3df30) → [`00b3df9c`](#insn-00b3df9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df34`](#insn-00b3df34) → [`00b3e2e8`](#insn-00b3e2e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df4c`](#insn-00b3df4c) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3df50`](#insn-00b3df50) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df54`](#insn-00b3df54) → [`00b3df0c`](#insn-00b3df0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df58`](#insn-00b3df58) → [`00b3df1c`](#insn-00b3df1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df70`](#insn-00b3df70) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3df74`](#insn-00b3df74) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df78`](#insn-00b3df78) → [`00b3df24`](#insn-00b3df24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df7c`](#insn-00b3df7c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df80`](#insn-00b3df80) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3df84`](#insn-00b3df84) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df88`](#insn-00b3df88) → [`00b3df2c`](#insn-00b3df2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df8c`](#insn-00b3df8c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3df90`](#insn-00b3df90) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3df94`](#insn-00b3df94) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3df98`](#insn-00b3df98) → [`00b3e2e8`](#insn-00b3e2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfa4`](#insn-00b3dfa4) → `Stack[-0x93]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfa8`](#insn-00b3dfa8) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfb4`](#insn-00b3dfb4) → `002a7058`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b3dfbc`](#insn-00b3dfbc) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfc0`](#insn-00b3dfc0) → `Stack[-0x97]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfc8`](#insn-00b3dfc8) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfd4`](#insn-00b3dfd4) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfd8`](#insn-00b3dfd8) → `002be552`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfdc`](#insn-00b3dfdc) → `002be559`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b3dfe0`](#insn-00b3dfe0) → `Stack[-0xb7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dfe4`](#insn-00b3dfe4) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3dff4`](#insn-00b3dff4) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3dffc`](#insn-00b3dffc) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00b3e000`](#insn-00b3e000) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e008`](#insn-00b3e008) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e010`](#insn-00b3e010) → [`00b3e024`](#insn-00b3e024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e01c`](#insn-00b3e01c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e020`](#insn-00b3e020) → [`00b3e200`](#insn-00b3e200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e024`](#insn-00b3e024) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e028`](#insn-00b3e028) → [`00b3e03c`](#insn-00b3e03c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e034`](#insn-00b3e034) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e038`](#insn-00b3e038) → [`00b3e224`](#insn-00b3e224) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e03c`](#insn-00b3e03c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e040`](#insn-00b3e040) → [`00b3e04c`](#insn-00b3e04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e044`](#insn-00b3e044) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e048`](#insn-00b3e048) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e04c`](#insn-00b3e04c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e050`](#insn-00b3e050) → [`00b3e05c`](#insn-00b3e05c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e054`](#insn-00b3e054) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e058`](#insn-00b3e058) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e060`](#insn-00b3e060) → [`00854dcc`](../00854/00854dcc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854dcc` · 推定シンボル `None` · 推定型 `None`
- [`00b3e068`](#insn-00b3e068) → [`00b3e0e4`](#insn-00b3e0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e074`](#insn-00b3e074) → [`008654cc`](../00865/008654cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008654cc` · 推定シンボル `None` · 推定型 `None`
- [`00b3e078`](#insn-00b3e078) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e080`](#insn-00b3e080) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e088`](#insn-00b3e088) → [`00b3e0b4`](#insn-00b3e0b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e094`](#insn-00b3e094) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e098`](#insn-00b3e098) → [`00b3e0b4`](#insn-00b3e0b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0b0`](#insn-00b3e0b0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0b4`](#insn-00b3e0b4) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0b8`](#insn-00b3e0b8) → [`00b3e0e4`](#insn-00b3e0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0c4`](#insn-00b3e0c4) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0c8`](#insn-00b3e0c8) → [`00b3e0e4`](#insn-00b3e0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0e0`](#insn-00b3e0e0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0e4`](#insn-00b3e0e4) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e0e8`](#insn-00b3e0e8) → [`00b3e33c`](#insn-00b3e33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e0f8`](#insn-00b3e0f8) → `002ae07c`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b3e104`](#insn-00b3e104) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e108`](#insn-00b3e108) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e10c`](#insn-00b3e10c) → `Stack[-0xb7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e110`](#insn-00b3e110) → `Stack[-0xa4]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e11c`](#insn-00b3e11c) → [`0048d1c4`](../0048d/0048d1c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048d1c4` · 推定シンボル `None` · 推定型 `None`
- [`00b3e128`](#insn-00b3e128) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e12c`](#insn-00b3e12c) → `00c9bfd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b3e12c`](#insn-00b3e12c) → `00ca6318`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e148`](#insn-00b3e148) → [`0047ec4c`](../0047e/0047ec4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047ec4c` · 推定シンボル `None` · 推定型 `None`
- [`00b3e14c`](#insn-00b3e14c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e154`](#insn-00b3e154) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e15c`](#insn-00b3e15c) → [`00b3e170`](#insn-00b3e170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e168`](#insn-00b3e168) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e16c`](#insn-00b3e16c) → [`00b3e248`](#insn-00b3e248) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e170`](#insn-00b3e170) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e174`](#insn-00b3e174) → [`00b3e188`](#insn-00b3e188) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e180`](#insn-00b3e180) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00b3e184`](#insn-00b3e184) → [`00b3e26c`](#insn-00b3e26c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e188`](#insn-00b3e188) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e18c`](#insn-00b3e18c) → [`00b3e198`](#insn-00b3e198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e190`](#insn-00b3e190) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e194`](#insn-00b3e194) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e198`](#insn-00b3e198) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e19c`](#insn-00b3e19c) → [`00b3e1a8`](#insn-00b3e1a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1a0`](#insn-00b3e1a0) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1a4`](#insn-00b3e1a4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1a8`](#insn-00b3e1a8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1b8`](#insn-00b3e1b8) → [`00ac0d90`](../00ac0/00ac0d90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac0d90` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1bc`](#insn-00b3e1bc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1cc`](#insn-00b3e1cc) → [`0082f47c`](../0082f/0082f47c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0082f47c` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1d4`](#insn-00b3e1d4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1dc`](#insn-00b3e1dc) → [`00b3e438`](#insn-00b3e438) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1e0`](#insn-00b3e1e0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1e4`](#insn-00b3e1e4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1e8`](#insn-00b3e1e8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1ec`](#insn-00b3e1ec) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1f0`](#insn-00b3e1f0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e1f4`](#insn-00b3e1f4) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e214`](#insn-00b3e214) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e218`](#insn-00b3e218) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e21c`](#insn-00b3e21c) → [`00b3e02c`](#insn-00b3e02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e220`](#insn-00b3e220) → [`00b3e03c`](#insn-00b3e03c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e238`](#insn-00b3e238) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e23c`](#insn-00b3e23c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e240`](#insn-00b3e240) → [`00b3e044`](#insn-00b3e044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e244`](#insn-00b3e244) → [`00b3e04c`](#insn-00b3e04c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e25c`](#insn-00b3e25c) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e260`](#insn-00b3e260) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e264`](#insn-00b3e264) → [`00b3e178`](#insn-00b3e178) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e268`](#insn-00b3e268) → [`00b3e188`](#insn-00b3e188) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e280`](#insn-00b3e280) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e284`](#insn-00b3e284) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e288`](#insn-00b3e288) → [`00b3e190`](#insn-00b3e190) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e28c`](#insn-00b3e28c) → [`00b3e198`](#insn-00b3e198) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e294`](#insn-00b3e294) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e298`](#insn-00b3e298) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00b3e29c`](#insn-00b3e29c) → [`00b3de78`](#insn-00b3de78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2a4`](#insn-00b3e2a4) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2ac`](#insn-00b3e2ac) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2b8`](#insn-00b3e2b8) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b3e2bc`](#insn-00b3e2bc) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2c0`](#insn-00b3e2c0) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2c0`](#insn-00b3e2c0) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2c8`](#insn-00b3e2c8) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2c8`](#insn-00b3e2c8) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2cc`](#insn-00b3e2cc) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2d0`](#insn-00b3e2d0) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2d0`](#insn-00b3e2d0) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2d0`](#insn-00b3e2d0) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e2d4`](#insn-00b3e2d4) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2dc`](#insn-00b3e2dc) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e2e0`](#insn-00b3e2e0) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2e4`](#insn-00b3e2e4) → [`00b3de78`](#insn-00b3de78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2ec`](#insn-00b3e2ec) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e2f0`](#insn-00b3e2f0) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00b3e2f4`](#insn-00b3e2f4) → [`00b3df9c`](#insn-00b3df9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e300`](#insn-00b3e300) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00b3e304`](#insn-00b3e304) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e30c`](#insn-00b3e30c) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b3e310`](#insn-00b3e310) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e310`](#insn-00b3e310) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e318`](#insn-00b3e318) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e31c`](#insn-00b3e31c) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e31c`](#insn-00b3e31c) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e320`](#insn-00b3e320) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e324`](#insn-00b3e324) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e324`](#insn-00b3e324) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e324`](#insn-00b3e324) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e328`](#insn-00b3e328) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00b3e330`](#insn-00b3e330) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e334`](#insn-00b3e334) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e338`](#insn-00b3e338) → [`00b3df9c`](#insn-00b3df9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e340`](#insn-00b3e340) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e344`](#insn-00b3e344) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00b3e348`](#insn-00b3e348) → [`00b3e0ec`](#insn-00b3e0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e354`](#insn-00b3e354) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00b3e358`](#insn-00b3e358) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e360`](#insn-00b3e360) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b3e364`](#insn-00b3e364) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e364`](#insn-00b3e364) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e36c`](#insn-00b3e36c) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e370`](#insn-00b3e370) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e370`](#insn-00b3e370) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e374`](#insn-00b3e374) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e378`](#insn-00b3e378) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e378`](#insn-00b3e378) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e378`](#insn-00b3e378) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3e37c`](#insn-00b3e37c) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00b3e384`](#insn-00b3e384) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b3e388`](#insn-00b3e388) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00b3e38c`](#insn-00b3e38c) → [`00b3e0ec`](#insn-00b3e0ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3e438`](#insn-00b3e438) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b3ddf0`](#insn-00b3ddf0)

~~~json
{
  "source": "00b3ddf0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3ddf4`](#insn-00b3ddf4)

~~~json
{
  "source": "00b3ddf4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3ddf8`](#insn-00b3ddf8)

~~~json
{
  "source": "00b3ddf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3ddfc`](#insn-00b3ddfc)

~~~json
{
  "source": "00b3ddfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de00`](#insn-00b3de00)

~~~json
{
  "source": "00b3de00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de04`](#insn-00b3de04)

~~~json
{
  "source": "00b3de04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de30`](#insn-00b3de30)

~~~json
{
  "source": "00b3de30",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de3c`](#insn-00b3de3c)

~~~json
{
  "source": "00b3de3c",
  "target": "00c759b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c759b0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b3de70`](#insn-00b3de70)

~~~json
{
  "source": "00b3de70",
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
- 参照命令 [`00b3de74`](#insn-00b3de74)

~~~json
{
  "source": "00b3de74",
  "target": "00b3e290",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de80`](#insn-00b3de80)

~~~json
{
  "source": "00b3de80",
  "target": "Stack[-0x95]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de84`](#insn-00b3de84)

~~~json
{
  "source": "00b3de84",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de90`](#insn-00b3de90)

~~~json
{
  "source": "00b3de90",
  "target": "002bacf4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bacf4",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "696d673030352e706e6700",
  "capture_start": "002bacf4",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b3de94`](#insn-00b3de94)

~~~json
{
  "source": "00b3de94",
  "target": "Stack[-0x97]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3de9c`](#insn-00b3de9c)

~~~json
{
  "source": "00b3de9c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dea0`](#insn-00b3dea0)

~~~json
{
  "source": "00b3dea0",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3deac`](#insn-00b3deac)

~~~json
{
  "source": "00b3deac",
  "target": "002b0489",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3deb0`](#insn-00b3deb0)

~~~json
{
  "source": "00b3deb0",
  "target": "002b048e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b048e",
  "offset": 0,
  "size": 9,
  "datatype": "string",
  "bytes": "352e696d6763757400",
  "capture_start": "002b048e",
  "capture_bytes": 9,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b3deb4`](#insn-00b3deb4)

~~~json
{
  "source": "00b3deb4",
  "target": "Stack[-0xaa]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3deb8`](#insn-00b3deb8)

~~~json
{
  "source": "00b3deb8",
  "target": "Stack[-0xb7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3debc`](#insn-00b3debc)

~~~json
{
  "source": "00b3debc",
  "target": "Stack[-0xb2]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3ded4`](#insn-00b3ded4)

~~~json
{
  "source": "00b3ded4",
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
- 参照命令 [`00b3dedc`](#insn-00b3dedc)

~~~json
{
  "source": "00b3dedc",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3dee0`](#insn-00b3dee0)

~~~json
{
  "source": "00b3dee0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dee8`](#insn-00b3dee8)

~~~json
{
  "source": "00b3dee8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3def0`](#insn-00b3def0)

~~~json
{
  "source": "00b3def0",
  "target": "00b3df04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3defc`](#insn-00b3defc)

~~~json
{
  "source": "00b3defc",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df00`](#insn-00b3df00)

~~~json
{
  "source": "00b3df00",
  "target": "00b3df38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df04`](#insn-00b3df04)

~~~json
{
  "source": "00b3df04",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df08`](#insn-00b3df08)

~~~json
{
  "source": "00b3df08",
  "target": "00b3df1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df14`](#insn-00b3df14)

~~~json
{
  "source": "00b3df14",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df18`](#insn-00b3df18)

~~~json
{
  "source": "00b3df18",
  "target": "00b3df5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df1c`](#insn-00b3df1c)

~~~json
{
  "source": "00b3df1c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df20`](#insn-00b3df20)

~~~json
{
  "source": "00b3df20",
  "target": "00b3df7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df24`](#insn-00b3df24)

~~~json
{
  "source": "00b3df24",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df28`](#insn-00b3df28)

~~~json
{
  "source": "00b3df28",
  "target": "00b3df8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df2c`](#insn-00b3df2c)

~~~json
{
  "source": "00b3df2c",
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
- 参照命令 [`00b3df30`](#insn-00b3df30)

~~~json
{
  "source": "00b3df30",
  "target": "00b3df9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df34`](#insn-00b3df34)

~~~json
{
  "source": "00b3df34",
  "target": "00b3e2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df4c`](#insn-00b3df4c)

~~~json
{
  "source": "00b3df4c",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df50`](#insn-00b3df50)

~~~json
{
  "source": "00b3df50",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df54`](#insn-00b3df54)

~~~json
{
  "source": "00b3df54",
  "target": "00b3df0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df58`](#insn-00b3df58)

~~~json
{
  "source": "00b3df58",
  "target": "00b3df1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df70`](#insn-00b3df70)

~~~json
{
  "source": "00b3df70",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df74`](#insn-00b3df74)

~~~json
{
  "source": "00b3df74",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df78`](#insn-00b3df78)

~~~json
{
  "source": "00b3df78",
  "target": "00b3df24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df7c`](#insn-00b3df7c)

~~~json
{
  "source": "00b3df7c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df80`](#insn-00b3df80)

~~~json
{
  "source": "00b3df80",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df84`](#insn-00b3df84)

~~~json
{
  "source": "00b3df84",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df88`](#insn-00b3df88)

~~~json
{
  "source": "00b3df88",
  "target": "00b3df2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df8c`](#insn-00b3df8c)

~~~json
{
  "source": "00b3df8c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3df90`](#insn-00b3df90)

~~~json
{
  "source": "00b3df90",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3df94`](#insn-00b3df94)

~~~json
{
  "source": "00b3df94",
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
- 参照命令 [`00b3df98`](#insn-00b3df98)

~~~json
{
  "source": "00b3df98",
  "target": "00b3e2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfa4`](#insn-00b3dfa4)

~~~json
{
  "source": "00b3dfa4",
  "target": "Stack[-0x93]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfa8`](#insn-00b3dfa8)

~~~json
{
  "source": "00b3dfa8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfb4`](#insn-00b3dfb4)

~~~json
{
  "source": "00b3dfb4",
  "target": "002a7058",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7058",
  "offset": 0,
  "size": 13,
  "datatype": "string",
  "bytes": "696d673030355f312e706e6700",
  "capture_start": "002a7058",
  "capture_bytes": 13,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b3dfbc`](#insn-00b3dfbc)

~~~json
{
  "source": "00b3dfbc",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfc0`](#insn-00b3dfc0)

~~~json
{
  "source": "00b3dfc0",
  "target": "Stack[-0x97]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfc8`](#insn-00b3dfc8)

~~~json
{
  "source": "00b3dfc8",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfd4`](#insn-00b3dfd4)

~~~json
{
  "source": "00b3dfd4",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfd8`](#insn-00b3dfd8)

~~~json
{
  "source": "00b3dfd8",
  "target": "002be552",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfdc`](#insn-00b3dfdc)

~~~json
{
  "source": "00b3dfdc",
  "target": "002be559",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be559",
  "offset": 0,
  "size": 9,
  "datatype": "string",
  "bytes": "312e696d6763757400",
  "capture_start": "002be559",
  "capture_bytes": 9,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b3dfe0`](#insn-00b3dfe0)

~~~json
{
  "source": "00b3dfe0",
  "target": "Stack[-0xb7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dfe4`](#insn-00b3dfe4)

~~~json
{
  "source": "00b3dfe4",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3dff4`](#insn-00b3dff4)

~~~json
{
  "source": "00b3dff4",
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
- 参照命令 [`00b3dffc`](#insn-00b3dffc)

~~~json
{
  "source": "00b3dffc",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e000`](#insn-00b3e000)

~~~json
{
  "source": "00b3e000",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e008`](#insn-00b3e008)

~~~json
{
  "source": "00b3e008",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e010`](#insn-00b3e010)

~~~json
{
  "source": "00b3e010",
  "target": "00b3e024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e01c`](#insn-00b3e01c)

~~~json
{
  "source": "00b3e01c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e020`](#insn-00b3e020)

~~~json
{
  "source": "00b3e020",
  "target": "00b3e200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e024`](#insn-00b3e024)

~~~json
{
  "source": "00b3e024",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e028`](#insn-00b3e028)

~~~json
{
  "source": "00b3e028",
  "target": "00b3e03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e034`](#insn-00b3e034)

~~~json
{
  "source": "00b3e034",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e038`](#insn-00b3e038)

~~~json
{
  "source": "00b3e038",
  "target": "00b3e224",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e03c`](#insn-00b3e03c)

~~~json
{
  "source": "00b3e03c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e040`](#insn-00b3e040)

~~~json
{
  "source": "00b3e040",
  "target": "00b3e04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e044`](#insn-00b3e044)

~~~json
{
  "source": "00b3e044",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e048`](#insn-00b3e048)

~~~json
{
  "source": "00b3e048",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e04c`](#insn-00b3e04c)

~~~json
{
  "source": "00b3e04c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e050`](#insn-00b3e050)

~~~json
{
  "source": "00b3e050",
  "target": "00b3e05c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e054`](#insn-00b3e054)

~~~json
{
  "source": "00b3e054",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e058`](#insn-00b3e058)

~~~json
{
  "source": "00b3e058",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e060`](#insn-00b3e060)

~~~json
{
  "source": "00b3e060",
  "target": "00854dcc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e068`](#insn-00b3e068)

~~~json
{
  "source": "00b3e068",
  "target": "00b3e0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e074`](#insn-00b3e074)

~~~json
{
  "source": "00b3e074",
  "target": "008654cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e078`](#insn-00b3e078)

~~~json
{
  "source": "00b3e078",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e080`](#insn-00b3e080)

~~~json
{
  "source": "00b3e080",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e088`](#insn-00b3e088)

~~~json
{
  "source": "00b3e088",
  "target": "00b3e0b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e094`](#insn-00b3e094)

~~~json
{
  "source": "00b3e094",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e098`](#insn-00b3e098)

~~~json
{
  "source": "00b3e098",
  "target": "00b3e0b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e0b0`](#insn-00b3e0b0)

~~~json
{
  "source": "00b3e0b0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e0b4`](#insn-00b3e0b4)

~~~json
{
  "source": "00b3e0b4",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e0b8`](#insn-00b3e0b8)

~~~json
{
  "source": "00b3e0b8",
  "target": "00b3e0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e0c4`](#insn-00b3e0c4)

~~~json
{
  "source": "00b3e0c4",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e0c8`](#insn-00b3e0c8)

~~~json
{
  "source": "00b3e0c8",
  "target": "00b3e0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e0e0`](#insn-00b3e0e0)

~~~json
{
  "source": "00b3e0e0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e0e4`](#insn-00b3e0e4)

~~~json
{
  "source": "00b3e0e4",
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
- 参照命令 [`00b3e0e8`](#insn-00b3e0e8)

~~~json
{
  "source": "00b3e0e8",
  "target": "00b3e33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e0f8`](#insn-00b3e0f8)

~~~json
{
  "source": "00b3e0f8",
  "target": "002ae07c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ae07c",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "756e6c6f636b706f7075705f47756964655f3100",
  "capture_start": "002ae07c",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b3e104`](#insn-00b3e104)

~~~json
{
  "source": "00b3e104",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e108`](#insn-00b3e108)

~~~json
{
  "source": "00b3e108",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e10c`](#insn-00b3e10c)

~~~json
{
  "source": "00b3e10c",
  "target": "Stack[-0xb7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e110`](#insn-00b3e110)

~~~json
{
  "source": "00b3e110",
  "target": "Stack[-0xa4]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e11c`](#insn-00b3e11c)

~~~json
{
  "source": "00b3e11c",
  "target": "0048d1c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e128`](#insn-00b3e128)

~~~json
{
  "source": "00b3e128",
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
- 参照命令 [`00b3e12c`](#insn-00b3e12c)

~~~json
{
  "source": "00b3e12c",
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
- 参照命令 [`00b3e12c`](#insn-00b3e12c)

~~~json
{
  "source": "00b3e12c",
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
- 参照命令 [`00b3e148`](#insn-00b3e148)

~~~json
{
  "source": "00b3e148",
  "target": "0047ec4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e14c`](#insn-00b3e14c)

~~~json
{
  "source": "00b3e14c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e154`](#insn-00b3e154)

~~~json
{
  "source": "00b3e154",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e15c`](#insn-00b3e15c)

~~~json
{
  "source": "00b3e15c",
  "target": "00b3e170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e168`](#insn-00b3e168)

~~~json
{
  "source": "00b3e168",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e16c`](#insn-00b3e16c)

~~~json
{
  "source": "00b3e16c",
  "target": "00b3e248",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e170`](#insn-00b3e170)

~~~json
{
  "source": "00b3e170",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e174`](#insn-00b3e174)

~~~json
{
  "source": "00b3e174",
  "target": "00b3e188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e180`](#insn-00b3e180)

~~~json
{
  "source": "00b3e180",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e184`](#insn-00b3e184)

~~~json
{
  "source": "00b3e184",
  "target": "00b3e26c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e188`](#insn-00b3e188)

~~~json
{
  "source": "00b3e188",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e18c`](#insn-00b3e18c)

~~~json
{
  "source": "00b3e18c",
  "target": "00b3e198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e190`](#insn-00b3e190)

~~~json
{
  "source": "00b3e190",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e194`](#insn-00b3e194)

~~~json
{
  "source": "00b3e194",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e198`](#insn-00b3e198)

~~~json
{
  "source": "00b3e198",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e19c`](#insn-00b3e19c)

~~~json
{
  "source": "00b3e19c",
  "target": "00b3e1a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1a0`](#insn-00b3e1a0)

~~~json
{
  "source": "00b3e1a0",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1a4`](#insn-00b3e1a4)

~~~json
{
  "source": "00b3e1a4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e1a8`](#insn-00b3e1a8)

~~~json
{
  "source": "00b3e1a8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e1b8`](#insn-00b3e1b8)

~~~json
{
  "source": "00b3e1b8",
  "target": "00ac0d90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e1bc`](#insn-00b3e1bc)

~~~json
{
  "source": "00b3e1bc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e1cc`](#insn-00b3e1cc)

~~~json
{
  "source": "00b3e1cc",
  "target": "0082f47c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e1d4`](#insn-00b3e1d4)

~~~json
{
  "source": "00b3e1d4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1dc`](#insn-00b3e1dc)

~~~json
{
  "source": "00b3e1dc",
  "target": "00b3e438",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1e0`](#insn-00b3e1e0)

~~~json
{
  "source": "00b3e1e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1e4`](#insn-00b3e1e4)

~~~json
{
  "source": "00b3e1e4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1e8`](#insn-00b3e1e8)

~~~json
{
  "source": "00b3e1e8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1ec`](#insn-00b3e1ec)

~~~json
{
  "source": "00b3e1ec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1f0`](#insn-00b3e1f0)

~~~json
{
  "source": "00b3e1f0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e1f4`](#insn-00b3e1f4)

~~~json
{
  "source": "00b3e1f4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e214`](#insn-00b3e214)

~~~json
{
  "source": "00b3e214",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e218`](#insn-00b3e218)

~~~json
{
  "source": "00b3e218",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e21c`](#insn-00b3e21c)

~~~json
{
  "source": "00b3e21c",
  "target": "00b3e02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e220`](#insn-00b3e220)

~~~json
{
  "source": "00b3e220",
  "target": "00b3e03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e238`](#insn-00b3e238)

~~~json
{
  "source": "00b3e238",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e23c`](#insn-00b3e23c)

~~~json
{
  "source": "00b3e23c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e240`](#insn-00b3e240)

~~~json
{
  "source": "00b3e240",
  "target": "00b3e044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e244`](#insn-00b3e244)

~~~json
{
  "source": "00b3e244",
  "target": "00b3e04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e25c`](#insn-00b3e25c)

~~~json
{
  "source": "00b3e25c",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e260`](#insn-00b3e260)

~~~json
{
  "source": "00b3e260",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e264`](#insn-00b3e264)

~~~json
{
  "source": "00b3e264",
  "target": "00b3e178",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e268`](#insn-00b3e268)

~~~json
{
  "source": "00b3e268",
  "target": "00b3e188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e280`](#insn-00b3e280)

~~~json
{
  "source": "00b3e280",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e284`](#insn-00b3e284)

~~~json
{
  "source": "00b3e284",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e288`](#insn-00b3e288)

~~~json
{
  "source": "00b3e288",
  "target": "00b3e190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e28c`](#insn-00b3e28c)

~~~json
{
  "source": "00b3e28c",
  "target": "00b3e198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e294`](#insn-00b3e294)

~~~json
{
  "source": "00b3e294",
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
- 参照命令 [`00b3e298`](#insn-00b3e298)

~~~json
{
  "source": "00b3e298",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e29c`](#insn-00b3e29c)

~~~json
{
  "source": "00b3e29c",
  "target": "00b3de78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e2a4`](#insn-00b3e2a4)

~~~json
{
  "source": "00b3e2a4",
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
- 参照命令 [`00b3e2ac`](#insn-00b3e2ac)

~~~json
{
  "source": "00b3e2ac",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e2b8`](#insn-00b3e2b8)

~~~json
{
  "source": "00b3e2b8",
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
- 参照命令 [`00b3e2bc`](#insn-00b3e2bc)

~~~json
{
  "source": "00b3e2bc",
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
- 参照命令 [`00b3e2c0`](#insn-00b3e2c0)

~~~json
{
  "source": "00b3e2c0",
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
- 参照命令 [`00b3e2c0`](#insn-00b3e2c0)

~~~json
{
  "source": "00b3e2c0",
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
- 参照命令 [`00b3e2c8`](#insn-00b3e2c8)

~~~json
{
  "source": "00b3e2c8",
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
- 参照命令 [`00b3e2c8`](#insn-00b3e2c8)

~~~json
{
  "source": "00b3e2c8",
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
- 参照命令 [`00b3e2cc`](#insn-00b3e2cc)

~~~json
{
  "source": "00b3e2cc",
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
- 参照命令 [`00b3e2d0`](#insn-00b3e2d0)

~~~json
{
  "source": "00b3e2d0",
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
- 参照命令 [`00b3e2d0`](#insn-00b3e2d0)

~~~json
{
  "source": "00b3e2d0",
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
- 参照命令 [`00b3e2d0`](#insn-00b3e2d0)

~~~json
{
  "source": "00b3e2d0",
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
- 参照命令 [`00b3e2d4`](#insn-00b3e2d4)

~~~json
{
  "source": "00b3e2d4",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e2dc`](#insn-00b3e2dc)

~~~json
{
  "source": "00b3e2dc",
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
- 参照命令 [`00b3e2e0`](#insn-00b3e2e0)

~~~json
{
  "source": "00b3e2e0",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e2e4`](#insn-00b3e2e4)

~~~json
{
  "source": "00b3e2e4",
  "target": "00b3de78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e2ec`](#insn-00b3e2ec)

~~~json
{
  "source": "00b3e2ec",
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
- 参照命令 [`00b3e2f0`](#insn-00b3e2f0)

~~~json
{
  "source": "00b3e2f0",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e2f4`](#insn-00b3e2f4)

~~~json
{
  "source": "00b3e2f4",
  "target": "00b3df9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e300`](#insn-00b3e300)

~~~json
{
  "source": "00b3e300",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e304`](#insn-00b3e304)

~~~json
{
  "source": "00b3e304",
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
- 参照命令 [`00b3e30c`](#insn-00b3e30c)

~~~json
{
  "source": "00b3e30c",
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
- 参照命令 [`00b3e310`](#insn-00b3e310)

~~~json
{
  "source": "00b3e310",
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
- 参照命令 [`00b3e310`](#insn-00b3e310)

~~~json
{
  "source": "00b3e310",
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
- 参照命令 [`00b3e318`](#insn-00b3e318)

~~~json
{
  "source": "00b3e318",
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
- 参照命令 [`00b3e31c`](#insn-00b3e31c)

~~~json
{
  "source": "00b3e31c",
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
- 参照命令 [`00b3e31c`](#insn-00b3e31c)

~~~json
{
  "source": "00b3e31c",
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
- 参照命令 [`00b3e320`](#insn-00b3e320)

~~~json
{
  "source": "00b3e320",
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
- 参照命令 [`00b3e324`](#insn-00b3e324)

~~~json
{
  "source": "00b3e324",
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
- 参照命令 [`00b3e324`](#insn-00b3e324)

~~~json
{
  "source": "00b3e324",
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
- 参照命令 [`00b3e324`](#insn-00b3e324)

~~~json
{
  "source": "00b3e324",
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
- 参照命令 [`00b3e328`](#insn-00b3e328)

~~~json
{
  "source": "00b3e328",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e330`](#insn-00b3e330)

~~~json
{
  "source": "00b3e330",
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
- 参照命令 [`00b3e334`](#insn-00b3e334)

~~~json
{
  "source": "00b3e334",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e338`](#insn-00b3e338)

~~~json
{
  "source": "00b3e338",
  "target": "00b3df9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e340`](#insn-00b3e340)

~~~json
{
  "source": "00b3e340",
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
- 参照命令 [`00b3e344`](#insn-00b3e344)

~~~json
{
  "source": "00b3e344",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e348`](#insn-00b3e348)

~~~json
{
  "source": "00b3e348",
  "target": "00b3e0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e354`](#insn-00b3e354)

~~~json
{
  "source": "00b3e354",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e358`](#insn-00b3e358)

~~~json
{
  "source": "00b3e358",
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
- 参照命令 [`00b3e360`](#insn-00b3e360)

~~~json
{
  "source": "00b3e360",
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
- 参照命令 [`00b3e364`](#insn-00b3e364)

~~~json
{
  "source": "00b3e364",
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
- 参照命令 [`00b3e364`](#insn-00b3e364)

~~~json
{
  "source": "00b3e364",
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
- 参照命令 [`00b3e36c`](#insn-00b3e36c)

~~~json
{
  "source": "00b3e36c",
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
- 参照命令 [`00b3e370`](#insn-00b3e370)

~~~json
{
  "source": "00b3e370",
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
- 参照命令 [`00b3e370`](#insn-00b3e370)

~~~json
{
  "source": "00b3e370",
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
- 参照命令 [`00b3e374`](#insn-00b3e374)

~~~json
{
  "source": "00b3e374",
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
- 参照命令 [`00b3e378`](#insn-00b3e378)

~~~json
{
  "source": "00b3e378",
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
- 参照命令 [`00b3e378`](#insn-00b3e378)

~~~json
{
  "source": "00b3e378",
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
- 参照命令 [`00b3e378`](#insn-00b3e378)

~~~json
{
  "source": "00b3e378",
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
- 参照命令 [`00b3e37c`](#insn-00b3e37c)

~~~json
{
  "source": "00b3e37c",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e384`](#insn-00b3e384)

~~~json
{
  "source": "00b3e384",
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
- 参照命令 [`00b3e388`](#insn-00b3e388)

~~~json
{
  "source": "00b3e388",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3e38c`](#insn-00b3e38c)

~~~json
{
  "source": "00b3e38c",
  "target": "00b3e0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3e438`](#insn-00b3e438)

~~~json
{
  "source": "00b3e438",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
