# 00abfae0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abf85c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abf/00abf85c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-f096c2f45f7a3f2479be814d93e7b74e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abfae0",
  "name": "FUN_00abfae0",
  "size": 3076,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3df6f5caa29b2d041bce89c887fcc279abb89c83cd6f6680e0425aea8129d3b7",
  "source_text_sha256": "3df6f5caa29b2d041bce89c887fcc279abb89c83cd6f6680e0425aea8129d3b7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abfae0",
        "00ac0697"
      ],
      [
        "00ac06e0",
        "00ac06eb"
      ],
      [
        "00ac06fc",
        "00ac070f"
      ],
      [
        "00ac071c",
        "00ac0727"
      ],
      [
        "00ac0778",
        "00ac0797"
      ]
    ],
    "bytes_sha256": "d917c4666c451700a00c9303a94e2eccee5d6d1d44796724a6eb6632fa772446",
    "instruction_count": 769,
    "instruction_bytes": 3076,
    "body_bytes": 3076,
    "indirect": 9,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [00ac173c](../00ac1/00ac173c.md)
- [00ac45a8](../00ac4/00ac45a8.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [00442ca0](../00442/00442ca0.md)
- [00448264](../00448/00448264.md)
- [0046cd34](../0046c/0046cd34.md)
- [0047e97c](../0047e/0047e97c.md)
- [00494980](../00494/00494980.md)
- [005d8fc8](../005d8/005d8fc8.md)
- [00852654](../00852/00852654.md)
- [008b8358](../008b8/008b8358.md)
- [008b8cb4](../008b8/008b8cb4.md)
- [00a47cac](../00a47/00a47cac.md)
- [00abe5c4](../00abe/00abe5c4.md)
- [00ac22cc](../00ac2/00ac22cc.md)
- [00ac2fb8](../00ac2/00ac2fb8.md)
- [00ac3020](../00ac3/00ac3020.md)
- [00ac3024](../00ac3/00ac3024.md)
- [00c55020](../00c55/00c55020.md)
- [00c5527c](../00c55/00c5527c.md)
- [00c59160](../00c59/00c59160.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59780](../00c59/00c59780.md)
- [00c59940](../00c59/00c59940.md)

## 関連文字列（未確認候補）

~~~text
"map::at:  key not found"
"medal_%03d.png"
"medal_001.imgcut"
"medal_lost_000.imgcut"
"medal_lost_000.png"
"medal_unknown_%03d.png"
"medal_unknown_000.imgcut"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 18471 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_00abfae0(long *param_1,int param_2)

{
  long *plVar1;
  undefined *puVar2;
  undefined *puVar3;
  ulong *puVar4;
  wchar_t *pwVar5;
  long lVar6;
  wchar_t __c;
  int iVar7;
  long lVar8;
  undefined8 uVar9;
  ulong uVar10;
  long *plVar11;
  bool bVar12;
  int iVar13;
  int iVar14;
  long lVar15;
  long lVar16;
  wchar_t *pwVar17;
  long lVar18;
  ulong uVar19;
  undefined ***pppuVar20;
  undefined8 uVar21;
  int iVar22;
  char *pcVar23;
  ulong uVar24;
  long *plVar25;
  long *plVar26;
  long *plVar27;
  long *plVar28;
  int iVar29;
  long lVar30;
  long *plVar31;
  char *pcVar32;
  ulong local_100;
  long *plStack_f8;
  char *local_f0;
  long *local_e0;
  undefined1 local_d1;
  undefined6 local_d0;
  undefined1 uStack_ca;
  undefined1 uStack_c9;
  long *local_c8 [2];
  uint local_b8;
  undefined4 uStack_b4;
  ulong local_b0;
  long *plStack_a8;
  undefined **local_a0;
  long *plStack_98;
  ulong local_90;
  undefined ***local_80;
  long local_70;
  
  lVar8 = tpidr_el0;
                    /* catch() { ... } // from try @ 00abfa80 with catch @ 00abfb04 */
  local_70 = *(long *)(lVar8 + 0x28);
  if (DAT_00ca5cb8 == 0) {
    lVar15 = 0;
  }
  else {
                    /* catch() { ... } // from try @ 00abf998 with catch @ 00abfb3c */
    lVar15 = __dynamic_cast(DAT_00ca5cb8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c67188,
                            &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c8e628,0);
  }
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x136);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x137);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x138);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x139);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13a);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13b);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13c);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13d);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13e);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x13f);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x140);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x141);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x142);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x143);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x144);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x145);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x146);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x147);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x148);
  lVar16 = FUN_00852654();
  FUN_008b8cb4(lVar16 + 0x2f38,0x149);
  plVar11 = _UNK_002c2338;
  uVar10 = _DAT_002c2330;
  pcVar32 = (char *)((ulong)&local_e0 | 1);
  plVar1 = param_1 + 10;
  lVar16 = 0;
  pcVar23 = (char *)((ulong)local_c8 | 1);
  puVar2 = PTR_DAT_00c9c6a0 + 0x10;
  puVar3 = PTR_DAT_00c9c698 + 0x10;
LAB_00abfd0c:
  lVar30 = 0;
  iVar22 = (int)lVar16 * 5;
  iVar7 = (int)lVar16 * 0x75;
LAB_00abfd64:
  iVar29 = (int)lVar30;
  uVar24 = (ulong)(param_2 * 0x14 + iVar22 + iVar29);
  if (uVar24 < (ulong)(param_1[1] - *param_1 >> 3)) {
    if ((ulong)(param_1[4] - param_1[3] >> 3) <= uVar24) {
      if (*(long *)(lVar8 + 0x28) == local_70) {
        FUN_00ac2fb8(param_1 + 3);
LAB_00ac0650:
        if (*(long *)(lVar8 + 0x28) == local_70) {
          FUN_00ac22cc(param_1);
LAB_00ac066c:
          if (*(long *)(lVar8 + 0x28) == local_70) {
            uVar21 = FUN_00ac22cc(param_1);
            if (((ulong)local_c8[0] & 1) != 0) {
              _ZdlPv((void *)CONCAT44(uStack_b4,local_b8));
            }
            if (((ulong)local_e0 & 1) != 0) {
              _ZdlPv((void *)CONCAT17(uStack_c9,CONCAT16(uStack_ca,local_d0)));
            }
            if (*(long *)(lVar8 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
              FUN_00c5527c(uVar21);
            }
          }
        }
      }
      goto LAB_00ac0794;
    }
    __c = *(wchar_t *)(param_1[3] + uVar24 * 8);
    if (__c != L'\xffffffff') {
      pwVar5 = (wchar_t *)param_1[7];
      pwVar17 = wmemchr((wchar_t *)param_1[6],__c,(long)pwVar5 - param_1[6] >> 2);
      if (pwVar17 != (wchar_t *)0x0) {
        pwVar5 = pwVar17;
      }
      puVar4 = (ulong *)(lVar15 + 0x2e0 + lVar16 * 0x50 + lVar30 * 0x10);
      if (pwVar5 != (wchar_t *)param_1[7]) {
        if (((DAT_00ca6278 & 1) == 0) && (iVar14 = __cxa_guard_acquire(&DAT_00ca6278), iVar14 != 0))
        {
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
        local_e0 = (long *)CONCAT71(local_e0._1_7_,0x1c);
        uVar21 = CONCAT62(s_medal__03d_png_002bb82e._8_6_,s_medal__03d_png_002bb82e._6_2_);
        local_d1 = 0;
        *(ulong *)pcVar32 =
             CONCAT26(s_medal__03d_png_002bb82e._6_2_,s_medal__03d_png_002bb82e._0_6_);
        *(undefined8 *)(pcVar32 + 6) = uVar21;
        FUN_00448264(local_c8,&local_e0,0,__c);
        uVar21 = s_medal_001_imgcut_002bcad5._0_8_;
        local_f0._0_2_ = (ushort)(byte)local_f0;
        local_100 = CONCAT71(local_100._1_7_,0x20);
        *(undefined8 *)((char *)((ulong)&local_100 | 1) + 8) = s_medal_001_imgcut_002bcad5._8_8_;
        *(undefined8 *)((ulong)&local_100 | 1) = uVar21;
        FUN_0047e97c(&local_b0,&DAT_00ca6240,local_c8,&local_100,0x2601);
        plVar25 = plStack_a8;
        uVar24 = local_b0;
        local_b0 = 0;
        plStack_a8 = (long *)0x0;
        plVar31 = (long *)puVar4[1];
        puVar4[1] = (ulong)plVar25;
        *puVar4 = uVar24;
        plVar25 = plStack_a8;
        if ((plVar31 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar31 + 1), plVar25 = plStack_a8, lVar18 == 0
           )) {
          (**(code **)(*plVar31 + 0x10))(plVar31);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar31);
          plVar25 = plStack_a8;
        }
        plStack_a8 = plVar25;
        if ((plVar25 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar25 + 1), lVar18 == 0)) {
          (**(code **)(*plVar25 + 0x10))(plVar25);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar25);
        }
        if ((local_100 & 1) != 0) {
          _ZdlPv(local_f0);
        }
        if (((ulong)local_c8[0] & 1) != 0) {
          _ZdlPv((void *)CONCAT44(uStack_b4,local_b8));
        }
        if (((ulong)local_e0 & 1) != 0) {
          _ZdlPv((void *)CONCAT17(uStack_c9,CONCAT16(uStack_ca,local_d0)));
        }
        plVar31 = (long *)*plVar1;
        plVar25 = plVar31;
        if (plVar31 == (long *)0x0) goto LAB_00ac0398;
        do {
          plVar27 = plVar31;
          if (*(wchar_t *)((long)plVar25 + 0x1c) <= __c) {
            plVar26 = plVar31;
            if (__c <= *(wchar_t *)((long)plVar25 + 0x1c)) goto LAB_00ac0140;
            plVar25 = plVar25 + 1;
          }
          plVar25 = (long *)*plVar25;
        } while (plVar25 != (long *)0x0);
        goto LAB_00ac017c;
      }
      uVar24 = (ulong)__c;
      if ((ulong)(param_1[1] - *param_1 >> 3) <= uVar24) goto LAB_00ac0650;
      uVar19 = FUN_00abe5c4(*(undefined8 *)(*param_1 + uVar24 * 8));
      if ((uVar19 & 1) == 0) {
        if (((DAT_00ca6278 & 1) == 0) && (iVar14 = __cxa_guard_acquire(&DAT_00ca6278), iVar14 != 0))
        {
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
        uVar9 = s_medal_lost_000_png_002af208._8_8_;
        uVar21 = s_medal_lost_000_png_002af208._0_8_;
        local_b8 = local_b8 & 0xffffff;
        local_c8[0] = (long *)CONCAT71(local_c8[0]._1_7_,0x24);
        uStack_ca = 0;
        pcVar23[0x10] = 'n';
        pcVar23[0x11] = 'g';
        *(undefined8 *)(pcVar23 + 8) = uVar9;
        *(undefined8 *)pcVar23 = uVar21;
        uVar9 = s_medal_lost_000_imgcut_002bf779._0_8_;
        uVar21 = CONCAT53(s_medal_lost_000_imgcut_002bf779._16_5_,
                          s_medal_lost_000_imgcut_002bf779._13_3_);
        local_e0 = (long *)CONCAT71(local_e0._1_7_,0x2a);
        *(ulong *)(pcVar32 + 8) =
             CONCAT35(s_medal_lost_000_imgcut_002bf779._13_3_,s_medal_lost_000_imgcut_002bf779._8_5_
                     );
        *(undefined8 *)pcVar32 = uVar9;
        *(undefined8 *)(pcVar32 + 0xd) = uVar21;
        FUN_0047e97c(&local_100,&DAT_00ca6240,local_c8,&local_e0,0x2601);
        plVar25 = plStack_f8;
        uVar24 = local_100;
        local_100 = 0;
        plStack_f8 = (long *)0x0;
        plVar31 = (long *)puVar4[1];
        puVar4[1] = (ulong)plVar25;
        *puVar4 = uVar24;
        plVar25 = plStack_f8;
        if ((plVar31 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar31 + 1), plVar25 = plStack_f8, lVar18 == 0
           )) {
          (**(code **)(*plVar31 + 0x10))(plVar31);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar31);
          plVar25 = plStack_f8;
        }
        plStack_f8 = plVar25;
        if ((plVar25 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar25 + 1), lVar18 == 0)) {
          (**(code **)(*plVar25 + 0x10))(plVar25);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar25);
        }
        if (((ulong)local_e0 & 1) != 0) {
          _ZdlPv((void *)CONCAT17(uStack_c9,CONCAT16(uStack_ca,local_d0)));
        }
        if (((ulong)local_c8[0] & 1) != 0) {
          _ZdlPv((void *)CONCAT44(uStack_b4,local_b8));
        }
      }
      else {
        if (((DAT_00ca6278 & 1) == 0) && (iVar14 = __cxa_guard_acquire(&DAT_00ca6278), iVar14 != 0))
        {
          DAT_00ca6248 = 0;
          DAT_00ca6240 = &DAT_00ca6248;
          DAT_00ca6268 = 0;
          DAT_00ca6270 = 0;
          DAT_00ca6260 = 0;
          DAT_00ca6250 = 0;
          DAT_00ca6258 = &DAT_00ca6260;
          __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
                    /* try { // try from 00ac057c to 00bc06d7 has its CatchHandler @ 00ac057c
                       catch() { ... } // from try @ 00ac057c with catch @ 00ac057c
                       catch() { ... } // from try @ 00ac06e0 with catch @ 00ac057c
                       catch() { ... } // from try @ 00ac084c with catch @ 00ac057c */
          __cxa_guard_release(&DAT_00ca6278);
        }
        uVar9 = s_medal_unknown__03d_png_002b0396._0_8_;
        lVar18 = *param_1;
        lVar6 = param_1[1];
        uStack_c9 = 0;
        local_e0 = (long *)CONCAT71(local_e0._1_7_,0x2c);
        uVar21 = CONCAT62(s_medal_unknown__03d_png_002b0396._16_6_,
                          s_medal_unknown__03d_png_002b0396._14_2_);
        *(ulong *)(pcVar32 + 8) =
             CONCAT26(s_medal_unknown__03d_png_002b0396._14_2_,
                      s_medal_unknown__03d_png_002b0396._8_6_);
        *(undefined8 *)pcVar32 = uVar9;
        *(undefined8 *)(pcVar32 + 0xe) = uVar21;
        if ((ulong)(lVar6 - lVar18 >> 3) <= uVar24) goto LAB_00ac066c;
        FUN_00448264(local_c8,&local_e0,0,*(undefined4 *)(*(long *)(lVar18 + uVar24 * 8) + 0x48));
        local_f0 = (char *)_Znwm(0x20);
        uVar9 = s_medal_unknown_000_imgcut_002adfdb._16_8_;
        uVar21 = s_medal_unknown_000_imgcut_002adfdb._0_8_;
        plStack_f8 = plVar11;
        local_100 = uVar10;
        *(undefined8 *)(local_f0 + 8) = s_medal_unknown_000_imgcut_002adfdb._8_8_;
        *(undefined8 *)local_f0 = uVar21;
        *(undefined8 *)(local_f0 + 0x10) = uVar9;
        local_f0[0x18] = '\0';
        FUN_0047e97c(&local_b0,&DAT_00ca6240,local_c8,&local_100,0x2601);
        plVar25 = plStack_a8;
        uVar24 = local_b0;
        local_b0 = 0;
        plStack_a8 = (long *)0x0;
        plVar31 = (long *)puVar4[1];
        puVar4[1] = (ulong)plVar25;
        *puVar4 = uVar24;
        plVar25 = plStack_a8;
        if ((plVar31 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar31 + 1), plVar25 = plStack_a8, lVar18 == 0
           )) {
          (**(code **)(*plVar31 + 0x10))(plVar31);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar31);
          plVar25 = plStack_a8;
        }
        plStack_a8 = plVar25;
        if ((plVar25 != (long *)0x0) &&
           (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar25 + 1), lVar18 == 0)) {
          (**(code **)(*plVar25 + 0x10))(plVar25);
          _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar25);
        }
        if ((local_100 & 1) != 0) {
          _ZdlPv(local_f0);
        }
        if (((ulong)local_c8[0] & 1) != 0) {
          _ZdlPv((void *)CONCAT44(uStack_b4,local_b8));
        }
        if (((ulong)local_e0 & 1) != 0) {
          _ZdlPv((void *)CONCAT17(uStack_c9,CONCAT16(uStack_ca,local_d0)));
        }
      }
      goto LAB_00ac0398;
    }
  }
  goto LAB_00abfcfc;
LAB_00ac0140:
  if (__c < *(wchar_t *)((long)plVar26 + 0x1c)) {
    plVar26 = (long *)*plVar26;
  }
  else {
    if (__c <= *(wchar_t *)((long)plVar26 + 0x1c)) goto LAB_00ac015c;
    plVar26 = (long *)plVar26[1];
  }
  if (plVar26 == (long *)0x0) goto LAB_00ac0614;
  goto LAB_00ac0140;
LAB_00ac015c:
  if ((int)plVar26[4] == 1) {
    do {
      while (plVar25 = plVar31, *(wchar_t *)((long)plVar25 + 0x1c) <= __c) {
        if (__c <= *(wchar_t *)((long)plVar25 + 0x1c)) goto LAB_00ac0390;
        plVar31 = (long *)plVar25[1];
        if ((long *)plVar25[1] == (long *)0x0) {
          plVar27 = plVar25 + 1;
          goto LAB_00ac033c;
        }
      }
      plVar31 = (long *)*plVar25;
      plVar27 = plVar25;
    } while ((long *)*plVar25 != (long *)0x0);
LAB_00ac033c:
    plVar31 = (long *)_Znwm(0x28);
    *(wchar_t *)((long)plVar31 + 0x1c) = __c;
    *(undefined4 *)(plVar31 + 4) = 0;
    *plVar31 = 0;
    plVar31[1] = 0;
    plVar31[2] = (long)plVar25;
    *plVar27 = (long)plVar31;
    plVar25 = plVar31;
    if (*(long *)param_1[9] != 0) {
      param_1[9] = *(long *)param_1[9];
      plVar25 = (long *)*plVar27;
    }
    FUN_0043bf14(param_1[10],plVar25);
    param_1[0xb] = param_1[0xb] + 1;
    plVar25 = plVar31;
LAB_00ac0390:
    *(undefined4 *)(plVar25 + 4) = 2;
  }
  else {
LAB_00ac017c:
    do {
      if (*(wchar_t *)((long)plVar27 + 0x1c) <= __c) {
        plVar25 = plVar31;
        if (__c <= *(wchar_t *)((long)plVar27 + 0x1c)) goto LAB_00ac019c;
        plVar27 = plVar27 + 1;
      }
      plVar27 = (long *)*plVar27;
    } while (plVar27 != (long *)0x0);
  }
LAB_00ac0398:
  FUN_00852654();
  iVar13 = FUN_0046cd34();
  iVar14 = iVar13 + -0x3bf;
  if (0x3bf < iVar13) {
    iVar14 = iVar13 + -0x3c0;
  }
  iVar14 = iVar29 * 0x87 + (iVar14 >> 1);
  FUN_00a47cac(local_c8,puVar4,iVar14 + 0xd2,iVar7 + 0x93,0);
  (**(code **)(*local_c8[0] + 0x10))(local_c8[0],1);
  lVar18 = FUN_00852654();
  local_e0 = local_c8[0];
  local_c8[0] = (long *)0x0;
  local_a0 = &PTR_FUN_00c8e650;
  local_80 = &local_a0;
  plStack_98 = param_1;
  local_90 = (ulong)(uint)__c;
  FUN_008b8358(lVar18 + 0x2f38,iVar22 + 0x136 + iVar29,iVar14 + 0x9b,iVar7 + 0x5c,0x6e,0x6e,
               &local_e0,&local_a0);
  if (local_80 == &local_a0) {
    pppuVar20 = &local_a0;
    lVar18 = 0x20;
  }
  else {
    if (local_80 == (undefined ***)0x0) goto LAB_00ac0464;
    lVar18 = 0x28;
    pppuVar20 = local_80;
  }
  (**(code **)((long)*pppuVar20 + lVar18))();
LAB_00ac0464:
  plVar25 = local_e0;
  local_e0 = (long *)0x0;
  if (plVar25 != (long *)0x0) {
    *plVar25 = (long)(PTR_DAT_00c9c698 + 0x10);
    FUN_005d8fc8(plVar25 + 10);
    _ZdlPv(plVar25);
  }
  plVar25 = local_c8[0];
  local_c8[0] = (long *)0x0;
  if (plVar25 != (long *)0x0) {
    plVar31 = (long *)plVar25[0x16];
    *plVar25 = (long)puVar2;
    if ((plVar31 != (long *)0x0) &&
       (lVar18 = FUN_00c55020(0xffffffffffffffff,plVar31 + 1), lVar18 == 0)) {
      (**(code **)(*plVar31 + 0x10))(plVar31);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar31);
    }
    *plVar25 = (long)puVar3;
    FUN_005d8fc8(plVar25 + 10);
    _ZdlPv(plVar25);
  }
  lVar30 = lVar30 + 1;
  if (lVar30 == 5) goto LAB_00abfcfc;
  goto LAB_00abfd64;
LAB_00ac019c:
  if (__c < *(wchar_t *)((long)plVar25 + 0x1c)) {
    plVar25 = (long *)*plVar25;
  }
  else {
    if (__c <= *(wchar_t *)((long)plVar25 + 0x1c)) goto LAB_00ac01e4;
    plVar25 = (long *)plVar25[1];
  }
  if (plVar25 == (long *)0x0) goto LAB_00ac0614;
  goto LAB_00ac019c;
LAB_00ac01e4:
  plVar27 = plVar1;
  plVar26 = plVar31;
  if ((int)plVar25[4] == 2) {
    do {
      if (__c <= *(wchar_t *)((long)plVar26 + 0x1c)) {
        plVar27 = plVar26;
      }
      plVar25 = plVar26 + (*(wchar_t *)((long)plVar26 + 0x1c) < __c);
      plVar26 = (long *)*plVar25;
    } while ((long *)*plVar25 != (long *)0x0);
    if ((plVar27 != plVar1) && (*(wchar_t *)((long)plVar27 + 0x1c) <= __c)) {
      plVar25 = plVar27;
      plVar26 = (long *)plVar27[1];
      if ((long *)plVar27[1] == (long *)0x0) {
        do {
          plVar28 = (long *)plVar25[2];
          bVar12 = (long *)*plVar28 != plVar25;
          plVar25 = plVar28;
        } while (bVar12);
      }
      else {
        do {
          plVar28 = plVar26;
          plVar26 = (long *)*plVar28;
        } while ((long *)*plVar28 != (long *)0x0);
      }
      if ((long *)param_1[9] == plVar27) {
        param_1[9] = (long)plVar28;
      }
      param_1[0xb] = param_1[0xb] + -1;
      FUN_00494980(plVar31,plVar27);
      _ZdlPv(plVar27);
    }
  }
  goto LAB_00ac0398;
LAB_00ac0614:
  if (*(long *)(lVar8 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
    FUN_00442ca0("map::at:  key not found");
  }
  goto LAB_00ac0794;
LAB_00abfcfc:
  lVar16 = lVar16 + 1;
  if (lVar16 == 4) {
    if (*(long *)(lVar8 + 0x28) == local_70) {
      return;
    }
LAB_00ac0794:
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  goto LAB_00abfd0c;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abfae0"></a> `00abfae0` | `ff c3 05 d1` | sub sp,sp,#0x170 | `FALL_THROUGH`
<a id="insn-00abfae4"></a> `00abfae4` | `fd 7b 11 a9` | stp x29,x30,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abfae8"></a> `00abfae8` | `fc 6f 12 a9` | stp x28,x27,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00abfaec"></a> `00abfaec` | `fa 67 13 a9` | stp x26,x25,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00abfaf0"></a> `00abfaf0` | `f8 5f 14 a9` | stp x24,x23,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00abfaf4"></a> `00abfaf4` | `f6 57 15 a9` | stp x22,x21,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00abfaf8"></a> `00abfaf8` | `f4 4f 16 a9` | stp x20,x19,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00abfafc"></a> `00abfafc` | `fd 43 04 91` | add x29,sp,#0x110 | `FALL_THROUGH`
<a id="insn-00abfb00"></a> `00abfb00` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abfb04"></a> `00abfb04` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00abfb08"></a> `00abfb08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abfb0c"></a> `00abfb0c` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abfb10"></a> `00abfb10` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abfb14"></a> `00abfb14` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abfb18"></a> `00abfb18` | `28 0f 00 d0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-00abfb1c"></a> `00abfb1c` | `08 5d 46 f9` | ldr x8,[x8, #0xcb8] | `FALL_THROUGH`
<a id="insn-00abfb20"></a> `00abfb20` | `48 01 00 b4` | cbz x8,0x00abfb48 | `CONDITIONAL_JUMP`
<a id="insn-00abfb24"></a> `00abfb24` | `41 0d 00 90` | adrp x1,0xc67000 | `FALL_THROUGH`
<a id="insn-00abfb28"></a> `00abfb28` | `21 20 06 91` | add x1,x1,#0x188 | `FALL_THROUGH`
<a id="insn-00abfb2c"></a> `00abfb2c` | `62 0e 00 f0` | adrp x2,0xc8e000 | `FALL_THROUGH`
<a id="insn-00abfb30"></a> `00abfb30` | `42 a0 18 91` | add x2,x2,#0x628 | `FALL_THROUGH`
<a id="insn-00abfb34"></a> `00abfb34` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00abfb38"></a> `00abfb38` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00abfb3c"></a> `00abfb3c` | `81 67 06 94` | bl 0x00c59940 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb40"></a> `00abfb40` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00abfb44"></a> `00abfb44` | `02 00 00 14` | b 0x00abfb4c | `UNCONDITIONAL_JUMP`
<a id="insn-00abfb48"></a> `00abfb48` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00abfb4c"></a> `00abfb4c` | `c2 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb50"></a> `00abfb50` | `16 e7 85 52` | mov w22,#0x2f38 | `FALL_THROUGH`
<a id="insn-00abfb54"></a> `00abfb54` | `c1 26 80 52` | mov w1,#0x136 | `FALL_THROUGH`
<a id="insn-00abfb58"></a> `00abfb58` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfb5c"></a> `00abfb5c` | `56 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb60"></a> `00abfb60` | `bd 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb64"></a> `00abfb64` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfb68"></a> `00abfb68` | `e1 26 80 52` | mov w1,#0x137 | `FALL_THROUGH`
<a id="insn-00abfb6c"></a> `00abfb6c` | `52 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb70"></a> `00abfb70` | `b9 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb74"></a> `00abfb74` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfb78"></a> `00abfb78` | `01 27 80 52` | mov w1,#0x138 | `FALL_THROUGH`
<a id="insn-00abfb7c"></a> `00abfb7c` | `4e e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb80"></a> `00abfb80` | `b5 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb84"></a> `00abfb84` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfb88"></a> `00abfb88` | `21 27 80 52` | mov w1,#0x139 | `FALL_THROUGH`
<a id="insn-00abfb8c"></a> `00abfb8c` | `4a e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb90"></a> `00abfb90` | `b1 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfb94"></a> `00abfb94` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfb98"></a> `00abfb98` | `41 27 80 52` | mov w1,#0x13a | `FALL_THROUGH`
<a id="insn-00abfb9c"></a> `00abfb9c` | `46 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfba0"></a> `00abfba0` | `ad 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfba4"></a> `00abfba4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfba8"></a> `00abfba8` | `61 27 80 52` | mov w1,#0x13b | `FALL_THROUGH`
<a id="insn-00abfbac"></a> `00abfbac` | `42 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbb0"></a> `00abfbb0` | `a9 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbb4"></a> `00abfbb4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfbb8"></a> `00abfbb8` | `81 27 80 52` | mov w1,#0x13c | `FALL_THROUGH`
<a id="insn-00abfbbc"></a> `00abfbbc` | `3e e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbc0"></a> `00abfbc0` | `a5 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbc4"></a> `00abfbc4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfbc8"></a> `00abfbc8` | `a1 27 80 52` | mov w1,#0x13d | `FALL_THROUGH`
<a id="insn-00abfbcc"></a> `00abfbcc` | `3a e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbd0"></a> `00abfbd0` | `a1 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbd4"></a> `00abfbd4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfbd8"></a> `00abfbd8` | `c1 27 80 52` | mov w1,#0x13e | `FALL_THROUGH`
<a id="insn-00abfbdc"></a> `00abfbdc` | `36 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbe0"></a> `00abfbe0` | `9d 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbe4"></a> `00abfbe4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfbe8"></a> `00abfbe8` | `e1 27 80 52` | mov w1,#0x13f | `FALL_THROUGH`
<a id="insn-00abfbec"></a> `00abfbec` | `32 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbf0"></a> `00abfbf0` | `99 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfbf4"></a> `00abfbf4` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfbf8"></a> `00abfbf8` | `01 28 80 52` | mov w1,#0x140 | `FALL_THROUGH`
<a id="insn-00abfbfc"></a> `00abfbfc` | `2e e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc00"></a> `00abfc00` | `95 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc04"></a> `00abfc04` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc08"></a> `00abfc08` | `21 28 80 52` | mov w1,#0x141 | `FALL_THROUGH`
<a id="insn-00abfc0c"></a> `00abfc0c` | `2a e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc10"></a> `00abfc10` | `91 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc14"></a> `00abfc14` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc18"></a> `00abfc18` | `41 28 80 52` | mov w1,#0x142 | `FALL_THROUGH`
<a id="insn-00abfc1c"></a> `00abfc1c` | `26 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc20"></a> `00abfc20` | `8d 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc24"></a> `00abfc24` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc28"></a> `00abfc28` | `61 28 80 52` | mov w1,#0x143 | `FALL_THROUGH`
<a id="insn-00abfc2c"></a> `00abfc2c` | `22 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc30"></a> `00abfc30` | `89 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc34"></a> `00abfc34` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc38"></a> `00abfc38` | `81 28 80 52` | mov w1,#0x144 | `FALL_THROUGH`
<a id="insn-00abfc3c"></a> `00abfc3c` | `1e e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc40"></a> `00abfc40` | `85 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc44"></a> `00abfc44` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc48"></a> `00abfc48` | `a1 28 80 52` | mov w1,#0x145 | `FALL_THROUGH`
<a id="insn-00abfc4c"></a> `00abfc4c` | `1a e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc50"></a> `00abfc50` | `81 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc54"></a> `00abfc54` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc58"></a> `00abfc58` | `c1 28 80 52` | mov w1,#0x146 | `FALL_THROUGH`
<a id="insn-00abfc5c"></a> `00abfc5c` | `16 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc60"></a> `00abfc60` | `7d 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc64"></a> `00abfc64` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc68"></a> `00abfc68` | `e1 28 80 52` | mov w1,#0x147 | `FALL_THROUGH`
<a id="insn-00abfc6c"></a> `00abfc6c` | `12 e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc70"></a> `00abfc70` | `79 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc74"></a> `00abfc74` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc78"></a> `00abfc78` | `01 29 80 52` | mov w1,#0x148 | `FALL_THROUGH`
<a id="insn-00abfc7c"></a> `00abfc7c` | `0e e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc80"></a> `00abfc80` | `75 4a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc84"></a> `00abfc84` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00abfc88"></a> `00abfc88` | `21 29 80 52` | mov w1,#0x149 | `FALL_THROUGH`
<a id="insn-00abfc8c"></a> `00abfc8c` | `0a e4 f7 97` | bl 0x008b8cb4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfc90"></a> `00abfc90` | `88 0a 14 0b` | add w8,w20,w20, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abfc94"></a> `00abfc94` | `a9 03 02 d1` | sub x9,x29,#0x80 | `FALL_THROUGH`
<a id="insn-00abfc98"></a> `00abfc98` | `ea c3 01 91` | add x10,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00abfc9c"></a> `00abfc9c` | `3b 01 40 b2` | orr x27,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00abfca0"></a> `00abfca0` | `69 42 01 91` | add x9,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00abfca4"></a> `00abfca4` | `ac 82 0b 91` | add x12,x21,#0x2e0 | `FALL_THROUGH`
<a id="insn-00abfca8"></a> `00abfca8` | `08 75 1e 53` | lsl w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00abfcac"></a> `00abfcac` | `e9 2f 00 f9` | str x9,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abfcb0"></a> `00abfcb0` | `49 01 40 b2` | orr x9,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00abfcb4"></a> `00abfcb4` | `ec 0f 00 f9` | str x12,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abfcb8"></a> `00abfcb8` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00abfcbc"></a> `00abfcbc` | `e8 17 00 b9` | str w8,[sp, #0x14] | `FALL_THROUGH`
<a id="insn-00abfcc0"></a> `00abfcc0` | `a8 a3 01 d1` | sub x8,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00abfcc4"></a> `00abfcc4` | `08 01 40 b2` | orr x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abfcc8"></a> `00abfcc8` | `e9 2b 00 f9` | str x9,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abfccc"></a> `00abfccc` | `e9 0e 00 b0` | adrp x9,0xc9c000 | `FALL_THROUGH`
<a id="insn-00abfcd0"></a> `00abfcd0` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abfcd4"></a> `00abfcd4` | `08 c0 ff f0` | adrp x8,0x2c2000 | `FALL_THROUGH`
<a id="insn-00abfcd8"></a> `00abfcd8` | `00 cd c0 3d` | ldr q0,[x8, #0x330] | `FALL_THROUGH`
<a id="insn-00abfcdc"></a> `00abfcdc` | `e8 0e 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00abfce0"></a> `00abfce0` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abfce4"></a> `00abfce4` | `08 51 43 f9` | ldr x8,[x8, #0x6a0] | `FALL_THROUGH`
<a id="insn-00abfce8"></a> `00abfce8` | `29 4d 43 f9` | ldr x9,[x9, #0x698] | `FALL_THROUGH`
<a id="insn-00abfcec"></a> `00abfcec` | `0a 41 00 91` | add x10,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abfcf0"></a> `00abfcf0` | `28 41 00 91` | add x8,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00abfcf4"></a> `00abfcf4` | `e8 2b 04 a9` | stp x8,x10,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abfcf8"></a> `00abfcf8` | `05 00 00 14` | b 0x00abfd0c | `UNCONDITIONAL_JUMP`
<a id="insn-00abfcfc"></a> `00abfcfc` | `eb 1f 40 f9` | ldr x11,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abfd00"></a> `00abfd00` | `6b 05 00 91` | add x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00abfd04"></a> `00abfd04` | `7f 11 00 f1` | cmp x11,#0x4 | `FALL_THROUGH`
<a id="insn-00abfd08"></a> `00abfd08` | `c0 46 00 54` | b.eq 0x00ac05e0 | `CONDITIONAL_JUMP`
<a id="insn-00abfd0c"></a> `00abfd0c` | `09 0a 80 52` | mov w9,#0x50 | `FALL_THROUGH`
<a id="insn-00abfd10"></a> `00abfd10` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abfd14"></a> `00abfd14` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00abfd18"></a> `00abfd18` | `6a 21 09 9b` | madd x10,x11,x9,x8 | `FALL_THROUGH`
<a id="insn-00abfd1c"></a> `00abfd1c` | `a9 0e 80 52` | mov w9,#0x75 | `FALL_THROUGH`
<a id="insn-00abfd20"></a> `00abfd20` | `68 09 0b 8b` | add x8,x11,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abfd24"></a> `00abfd24` | `eb 1f 00 f9` | str x11,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abfd28"></a> `00abfd28` | `7c 7d 09 1b` | mul w28,w11,w9 | `FALL_THROUGH`
<a id="insn-00abfd2c"></a> `00abfd2c` | `e9 17 40 b9` | ldr w9,[sp, #0x14] | `FALL_THROUGH`
<a id="insn-00abfd30"></a> `00abfd30` | `37 01 08 0b` | add w23,w9,w8 | `FALL_THROUGH`
<a id="insn-00abfd34"></a> `00abfd34` | `08 d9 04 91` | add x8,x8,#0x136 | `FALL_THROUGH`
<a id="insn-00abfd38"></a> `00abfd38` | `e8 2b 06 a9` | stp x8,x10,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abfd3c"></a> `00abfd3c` | `0a 00 00 14` | b 0x00abfd64 | `UNCONDITIONAL_JUMP`
<a id="insn-00abfd40"></a> `00abfd40` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abfd44"></a> `00abfd44` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abfd48"></a> `00abfd48` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00abfd4c"></a> `00abfd4c` | `9f 64 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd50"></a> `00abfd50` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abfd54"></a> `00abfd54` | `23 65 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd58"></a> `00abfd58` | `b5 06 00 91` | add x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00abfd5c"></a> `00abfd5c` | `bf 16 00 f1` | cmp x21,#0x5 | `FALL_THROUGH`
<a id="insn-00abfd60"></a> `00abfd60` | `e0 fc ff 54` | b.eq 0x00abfcfc | `CONDITIONAL_JUMP`
<a id="insn-00abfd64"></a> `00abfd64` | `6a 26 40 a9` | ldp x10,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abfd68"></a> `00abfd68` | `e8 02 15 0b` | add w8,w23,w21 | `FALL_THROUGH`
<a id="insn-00abfd6c"></a> `00abfd6c` | `08 7d 40 93` | sxtw x8,w8 | `FALL_THROUGH`
<a id="insn-00abfd70"></a> `00abfd70` | `29 01 0a cb` | sub x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00abfd74"></a> `00abfd74` | `1f 0d 89 eb` | cmp x8,x9, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abfd78"></a> `00abfd78` | `22 fc ff 54` | b.cs 0x00abfcfc | `CONDITIONAL_JUMP`
<a id="insn-00abfd7c"></a> `00abfd7c` | `69 aa 41 a9` | ldp x9,x10,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00abfd80"></a> `00abfd80` | `4a 01 09 cb` | sub x10,x10,x9 | `FALL_THROUGH`
<a id="insn-00abfd84"></a> `00abfd84` | `1f 0d 8a eb` | cmp x8,x10, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abfd88"></a> `00abfd88` | `62 45 00 54` | b.cs 0x00ac0634 | `CONDITIONAL_JUMP`
<a id="insn-00abfd8c"></a> `00abfd8c` | `08 f1 7d d3` | lsl x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00abfd90"></a> `00abfd90` | `38 69 68 b8` | ldr w24,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abfd94"></a> `00abfd94` | `1f 07 00 31` | cmn w24,#0x1 | `FALL_THROUGH`
<a id="insn-00abfd98"></a> `00abfd98` | `20 fb ff 54` | b.eq 0x00abfcfc | `CONDITIONAL_JUMP`
<a id="insn-00abfd9c"></a> `00abfd9c` | `60 52 43 a9` | ldp x0,x20,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00abfda0"></a> `00abfda0` | `e1 03 18 2a` | mov w1,w24 | `FALL_THROUGH`
<a id="insn-00abfda4"></a> `00abfda4` | `88 02 00 cb` | sub x8,x20,x0 | `FALL_THROUGH`
<a id="insn-00abfda8"></a> `00abfda8` | `02 fd 42 93` | asr x2,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abfdac"></a> `00abfdac` | `75 66 06 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00abfdb0"></a> `00abfdb0` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00abfdb4"></a> `00abfdb4` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00abfdb8"></a> `00abfdb8` | `89 02 80 9a` | csel x9,x20,x0,eq | `FALL_THROUGH`
<a id="insn-00abfdbc"></a> `00abfdbc` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abfdc0"></a> `00abfdc0` | `e8 37 40 f9` | ldr x8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00abfdc4"></a> `00abfdc4` | `19 11 15 8b` | add x25,x8,x21, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00abfdc8"></a> `00abfdc8` | `00 07 00 54` | b.eq 0x00abfea8 | `CONDITIONAL_JUMP`
<a id="insn-00abfdcc"></a> `00abfdcc` | `28 0f 00 f0` | adrp x8,0xca6000 | `FALL_THROUGH`
<a id="insn-00abfdd0"></a> `00abfdd0` | `08 e1 09 91` | add x8,x8,#0x278 | `FALL_THROUGH`
<a id="insn-00abfdd4"></a> `00abfdd4` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00abfdd8"></a> `00abfdd8` | `08 38 00 36` | tbz w8,#0x0,0x00ac04d8 | `CONDITIONAL_JUMP`
<a id="insn-00abfddc"></a> `00abfddc` | `ea bf ff 90` | adrp x10,0x2bb000 | `FALL_THROUGH`
<a id="insn-00abfde0"></a> `00abfde0` | `4a b9 20 91` | add x10,x10,#0x82e | `FALL_THROUGH`
<a id="insn-00abfde4"></a> `00abfde4` | `89 03 80 52` | mov w9,#0x1c | `FALL_THROUGH`
<a id="insn-00abfde8"></a> `00abfde8` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00abfdec"></a> `00abfdec` | `a9 03 18 38` | sturb w9,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00abfdf0"></a> `00abfdf0` | `49 61 40 f8` | ldur x9,[x10, #0x6] | `FALL_THROUGH`
<a id="insn-00abfdf4"></a> `00abfdf4` | `bf f3 18 38` | sturb wzr,[x29, #-0x71] | `FALL_THROUGH`
<a id="insn-00abfdf8"></a> `00abfdf8` | `68 03 00 f9` | str x8,[x27] | `FALL_THROUGH`
<a id="insn-00abfdfc"></a> `00abfdfc` | `69 63 00 f8` | stur x9,[x27, #0x6] | `FALL_THROUGH`
<a id="insn-00abfe00"></a> `00abfe00` | `a8 a3 01 d1` | sub x8,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00abfe04"></a> `00abfe04` | `a0 03 02 d1` | sub x0,x29,#0x80 | `FALL_THROUGH`
<a id="insn-00abfe08"></a> `00abfe08` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00abfe0c"></a> `00abfe0c` | `e2 03 18 2a` | mov w2,w24 | `FALL_THROUGH`
<a id="insn-00abfe10"></a> `00abfe10` | `15 21 e6 97` | bl 0x00448264 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe14"></a> `00abfe14` | `e8 bf ff b0` | adrp x8,0x2bc000 | `FALL_THROUGH`
<a id="insn-00abfe18"></a> `00abfe18` | `08 55 2b 91` | add x8,x8,#0xad5 | `FALL_THROUGH`
<a id="insn-00abfe1c"></a> `00abfe1c` | `ff 07 02 39` | strb wzr,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00abfe20"></a> `00abfe20` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00abfe24"></a> `00abfe24` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00abfe28"></a> `00abfe28` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abfe2c"></a> `00abfe2c` | `e8 2b 40 f9` | ldr x8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abfe30"></a> `00abfe30` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-00abfe34"></a> `00abfe34` | `a8 43 01 d1` | sub x8,x29,#0x50 | `FALL_THROUGH`
<a id="insn-00abfe38"></a> `00abfe38` | `a1 a3 01 d1` | sub x1,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00abfe3c"></a> `00abfe3c` | `e2 c3 01 91` | add x2,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00abfe40"></a> `00abfe40` | `20 0f 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00abfe44"></a> `00abfe44` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00abfe48"></a> `00abfe48` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00abfe4c"></a> `00abfe4c` | `cc fa e6 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00abfe50"></a> `00abfe50` | `a0 03 db 3c` | ldur q0,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00abfe54"></a> `00abfe54` | `bf 7f 3b a9` | stp xzr,xzr,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00abfe58"></a> `00abfe58` | `3a 07 40 f9` | ldr x26,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00abfe5c"></a> `00abfe5c` | `20 03 80 3d` | str q0,[x25] | `FALL_THROUGH`
<a id="insn-00abfe60"></a> `00abfe60` | `ba 00 00 b4` | cbz x26,0x00abfe74 | `CONDITIONAL_JUMP`
<a id="insn-00abfe64"></a> `00abfe64` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00abfe68"></a> `00abfe68` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abfe6c"></a> `00abfe6c` | `6d 54 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe70"></a> `00abfe70` | `00 11 00 b4` | cbz x0,0x00ac0090 | `CONDITIONAL_JUMP`
<a id="insn-00abfe74"></a> `00abfe74` | `ba 83 5b f8` | ldur x26,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00abfe78"></a> `00abfe78` | `da 11 00 b4` | cbz x26,0x00ac00b0 | `CONDITIONAL_JUMP`
<a id="insn-00abfe7c"></a> `00abfe7c` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00abfe80"></a> `00abfe80` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abfe84"></a> `00abfe84` | `67 54 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe88"></a> `00abfe88` | `40 11 00 b5` | cbnz x0,0x00ac00b0 | `CONDITIONAL_JUMP`
<a id="insn-00abfe8c"></a> `00abfe8c` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00abfe90"></a> `00abfe90` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00abfe94"></a> `00abfe94` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abfe98"></a> `00abfe98` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00abfe9c"></a> `00abfe9c` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00abfea0"></a> `00abfea0` | `c4 64 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00abfea4"></a> `00abfea4` | `83 00 00 14` | b 0x00ac00b0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abfea8"></a> `00abfea8` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abfeac"></a> `00abfeac` | `1a 7f 40 93` | sxtw x26,w24 | `FALL_THROUGH`
<a id="insn-00abfeb0"></a> `00abfeb0` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abfeb4"></a> `00abfeb4` | `5f 0f 89 eb` | cmp x26,x9, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abfeb8"></a> `00abfeb8` | `c2 3c 00 54` | b.cs 0x00ac0650 | `CONDITIONAL_JUMP`
<a id="insn-00abfebc"></a> `00abfebc` | `00 79 7a f8` | ldr x0,[x8, x26, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00abfec0"></a> `00abfec0` | `c1 f9 ff 97` | bl 0x00abe5c4 | `UNCONDITIONAL_CALL`
<a id="insn-00abfec4"></a> `00abfec4` | `28 0f 00 f0` | adrp x8,0xca6000 | `FALL_THROUGH`
<a id="insn-00abfec8"></a> `00abfec8` | `08 e1 09 91` | add x8,x8,#0x278 | `FALL_THROUGH`
<a id="insn-00abfecc"></a> `00abfecc` | `e0 07 00 36` | tbz w0,#0x0,0x00abffc8 | `CONDITIONAL_JUMP`
<a id="insn-00abfed0"></a> `00abfed0` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00abfed4"></a> `00abfed4` | `e8 32 00 36` | tbz w8,#0x0,0x00ac0530 | `CONDITIONAL_JUMP`
<a id="insn-00abfed8"></a> `00abfed8` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abfedc"></a> `00abfedc` | `8b bf ff b0` | adrp x11,0x2b0000 | `FALL_THROUGH`
<a id="insn-00abfee0"></a> `00abfee0` | `6b 59 0e 91` | add x11,x11,#0x396 | `FALL_THROUGH`
<a id="insn-00abfee4"></a> `00abfee4` | `8a 05 80 52` | mov w10,#0x2c | `FALL_THROUGH`
<a id="insn-00abfee8"></a> `00abfee8` | `bf 73 19 38` | sturb wzr,[x29, #-0x69] | `FALL_THROUGH`
<a id="insn-00abfeec"></a> `00abfeec` | `60 01 c0 3d` | ldr q0,[x11] | `FALL_THROUGH`
<a id="insn-00abfef0"></a> `00abfef0` | `aa 03 18 38` | sturb w10,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00abfef4"></a> `00abfef4` | `6a e1 40 f8` | ldur x10,[x11, #0xe] | `FALL_THROUGH`
<a id="insn-00abfef8"></a> `00abfef8` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abfefc"></a> `00abfefc` | `5f 0f 89 eb` | cmp x26,x9, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abff00"></a> `00abff00` | `60 03 80 3d` | str q0,[x27] | `FALL_THROUGH`
<a id="insn-00abff04"></a> `00abff04` | `6a e3 00 f8` | stur x10,[x27, #0xe] | `FALL_THROUGH`
<a id="insn-00abff08"></a> `00abff08` | `22 3b 00 54` | b.cs 0x00ac066c | `CONDITIONAL_JUMP`
<a id="insn-00abff0c"></a> `00abff0c` | `08 79 7a f8` | ldr x8,[x8, x26, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00abff10"></a> `00abff10` | `02 49 40 b9` | ldr w2,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00abff14"></a> `00abff14` | `a8 a3 01 d1` | sub x8,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00abff18"></a> `00abff18` | `a0 03 02 d1` | sub x0,x29,#0x80 | `FALL_THROUGH`
<a id="insn-00abff1c"></a> `00abff1c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00abff20"></a> `00abff20` | `d1 20 e6 97` | bl 0x00448264 | `UNCONDITIONAL_CALL`
<a id="insn-00abff24"></a> `00abff24` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00abff28"></a> `00abff28` | `a6 64 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abff2c"></a> `00abff2c` | `68 bf ff d0` | adrp x8,0x2ad000 | `FALL_THROUGH`
<a id="insn-00abff30"></a> `00abff30` | `08 6d 3f 91` | add x8,x8,#0xfdb | `FALL_THROUGH`
<a id="insn-00abff34"></a> `00abff34` | `e1 0b c0 3d` | ldr q1,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abff38"></a> `00abff38` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00abff3c"></a> `00abff3c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abff40"></a> `00abff40` | `e0 43 00 f9` | str x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abff44"></a> `00abff44` | `e1 1f 80 3d` | str q1,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abff48"></a> `00abff48` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-00abff4c"></a> `00abff4c` | `08 08 00 f9` | str x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abff50"></a> `00abff50` | `1f 60 00 39` | strb wzr,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00abff54"></a> `00abff54` | `a8 43 01 d1` | sub x8,x29,#0x50 | `FALL_THROUGH`
<a id="insn-00abff58"></a> `00abff58` | `a1 a3 01 d1` | sub x1,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00abff5c"></a> `00abff5c` | `e2 c3 01 91` | add x2,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00abff60"></a> `00abff60` | `20 0f 00 f0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00abff64"></a> `00abff64` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00abff68"></a> `00abff68` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00abff6c"></a> `00abff6c` | `84 fa e6 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00abff70"></a> `00abff70` | `a0 03 db 3c` | ldur q0,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00abff74"></a> `00abff74` | `bf 7f 3b a9` | stp xzr,xzr,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00abff78"></a> `00abff78` | `3a 07 40 f9` | ldr x26,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00abff7c"></a> `00abff7c` | `20 03 80 3d` | str q0,[x25] | `FALL_THROUGH`
<a id="insn-00abff80"></a> `00abff80` | `ba 00 00 b4` | cbz x26,0x00abff94 | `CONDITIONAL_JUMP`
<a id="insn-00abff84"></a> `00abff84` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00abff88"></a> `00abff88` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abff8c"></a> `00abff8c` | `25 54 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abff90"></a> `00abff90` | `00 1a 00 b4` | cbz x0,0x00ac02d0 | `CONDITIONAL_JUMP`
<a id="insn-00abff94"></a> `00abff94` | `ba 83 5b f8` | ldur x26,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00abff98"></a> `00abff98` | `da 1a 00 b4` | cbz x26,0x00ac02f0 | `CONDITIONAL_JUMP`
<a id="insn-00abff9c"></a> `00abff9c` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00abffa0"></a> `00abffa0` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abffa4"></a> `00abffa4` | `1f 54 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abffa8"></a> `00abffa8` | `40 1a 00 b5` | cbnz x0,0x00ac02f0 | `CONDITIONAL_JUMP`
<a id="insn-00abffac"></a> `00abffac` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00abffb0"></a> `00abffb0` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00abffb4"></a> `00abffb4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abffb8"></a> `00abffb8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00abffbc"></a> `00abffbc` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00abffc0"></a> `00abffc0` | `7c 64 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00abffc4"></a> `00abffc4` | `cb 00 00 14` | b 0x00ac02f0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abffc8"></a> `00abffc8` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00abffcc"></a> `00abffcc` | `e8 2d 00 36` | tbz w8,#0x0,0x00ac0588 | `CONDITIONAL_JUMP`
<a id="insn-00abffd0"></a> `00abffd0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00abffd4"></a> `00abffd4` | `c9 ed 8c 52` | mov w9,#0x676e | `FALL_THROUGH`
<a id="insn-00abffd8"></a> `00abffd8` | `bf b3 1a 38` | sturb wzr,[x29, #-0x55] | `FALL_THROUGH`
<a id="insn-00abffdc"></a> `00abffdc` | `a8 83 19 38` | sturb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00abffe0"></a> `00abffe0` | `88 bf ff 90` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-00abffe4"></a> `00abffe4` | `08 21 08 91` | add x8,x8,#0x208 | `FALL_THROUGH`
<a id="insn-00abffe8"></a> `00abffe8` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00abffec"></a> `00abffec` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abfff0"></a> `00abfff0` | `bf 63 19 38` | sturb wzr,[x29, #-0x6a] | `FALL_THROUGH`
<a id="insn-00abfff4"></a> `00abfff4` | `09 21 00 79` | strh w9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abfff8"></a> `00abfff8` | `49 05 80 52` | mov w9,#0x2a | `FALL_THROUGH`
<a id="insn-00abfffc"></a> `00abfffc` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-00ac0000"></a> `00ac0000` | `e8 bf ff f0` | adrp x8,0x2bf000 | `FALL_THROUGH`
<a id="insn-00ac0004"></a> `00ac0004` | `08 e5 1d 91` | add x8,x8,#0x779 | `FALL_THROUGH`
<a id="insn-00ac0008"></a> `00ac0008` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00ac000c"></a> `00ac000c` | `08 d1 40 f8` | ldur x8,[x8, #0xd] | `FALL_THROUGH`
<a id="insn-00ac0010"></a> `00ac0010` | `a9 03 18 38` | sturb w9,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0014"></a> `00ac0014` | `60 03 80 3d` | str q0,[x27] | `FALL_THROUGH`
<a id="insn-00ac0018"></a> `00ac0018` | `68 d3 00 f8` | stur x8,[x27, #0xd] | `FALL_THROUGH`
<a id="insn-00ac001c"></a> `00ac001c` | `e8 c3 01 91` | add x8,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ac0020"></a> `00ac0020` | `a1 a3 01 d1` | sub x1,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00ac0024"></a> `00ac0024` | `a2 03 02 d1` | sub x2,x29,#0x80 | `FALL_THROUGH`
<a id="insn-00ac0028"></a> `00ac0028` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac002c"></a> `00ac002c` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00ac0030"></a> `00ac0030` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00ac0034"></a> `00ac0034` | `52 fa e6 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00ac0038"></a> `00ac0038` | `e0 1f c0 3d` | ldr q0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac003c"></a> `00ac003c` | `ff 7f 07 a9` | stp xzr,xzr,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac0040"></a> `00ac0040` | `3a 07 40 f9` | ldr x26,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0044"></a> `00ac0044` | `20 03 80 3d` | str q0,[x25] | `FALL_THROUGH`
<a id="insn-00ac0048"></a> `00ac0048` | `ba 00 00 b4` | cbz x26,0x00ac005c | `CONDITIONAL_JUMP`
<a id="insn-00ac004c"></a> `00ac004c` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0050"></a> `00ac0050` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00ac0054"></a> `00ac0054` | `f3 53 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0058"></a> `00ac0058` | `a0 11 00 b4` | cbz x0,0x00ac028c | `CONDITIONAL_JUMP`
<a id="insn-00ac005c"></a> `00ac005c` | `fa 3f 40 f9` | ldr x26,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00ac0060"></a> `00ac0060` | `7a 12 00 b4` | cbz x26,0x00ac02ac | `CONDITIONAL_JUMP`
<a id="insn-00ac0064"></a> `00ac0064` | `41 23 00 91` | add x1,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0068"></a> `00ac0068` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00ac006c"></a> `00ac006c` | `ed 53 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0070"></a> `00ac0070` | `e0 11 00 b5` | cbnz x0,0x00ac02ac | `CONDITIONAL_JUMP`
<a id="insn-00ac0074"></a> `00ac0074` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00ac0078"></a> `00ac0078` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac007c"></a> `00ac007c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac0080"></a> `00ac0080` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac0084"></a> `00ac0084` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac0088"></a> `00ac0088` | `4a 64 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac008c"></a> `00ac008c` | `88 00 00 14` | b 0x00ac02ac | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0090"></a> `00ac0090` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00ac0094"></a> `00ac0094` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac0098"></a> `00ac0098` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac009c"></a> `00ac009c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac00a0"></a> `00ac00a0` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac00a4"></a> `00ac00a4` | `43 64 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac00a8"></a> `00ac00a8` | `ba 83 5b f8` | ldur x26,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00ac00ac"></a> `00ac00ac` | `9a ee ff b5` | cbnz x26,0x00abfe7c | `CONDITIONAL_JUMP`
<a id="insn-00ac00b0"></a> `00ac00b0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac00b4"></a> `00ac00b4` | `88 02 00 37` | tbnz w8,#0x0,0x00ac0104 | `CONDITIONAL_JUMP`
<a id="insn-00ac00b8"></a> `00ac00b8` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac00bc"></a> `00ac00bc` | `c8 02 00 37` | tbnz w8,#0x0,0x00ac0114 | `CONDITIONAL_JUMP`
<a id="insn-00ac00c0"></a> `00ac00c0` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac00c4"></a> `00ac00c4` | `68 00 00 36` | tbz w8,#0x0,0x00ac00d0 | `CONDITIONAL_JUMP`
<a id="insn-00ac00c8"></a> `00ac00c8` | `a0 03 59 f8` | ldur x0,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00ac00cc"></a> `00ac00cc` | `45 64 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac00d0"></a> `00ac00d0` | `e8 2f 40 f9` | ldr x8,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00ac00d4"></a> `00ac00d4` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00ac00d8"></a> `00ac00d8` | `00 16 00 b4` | cbz x0,0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac00dc"></a> `00ac00dc` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00ac00e0"></a> `00ac00e0` | `03 00 00 14` | b 0x00ac00ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac00e4"></a> `00ac00e4` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ac00e8"></a> `00ac00e8` | `08 02 00 b4` | cbz x8,0x00ac0128 | `CONDITIONAL_JUMP`
<a id="insn-00ac00ec"></a> `00ac00ec` | `09 1d 40 b9` | ldr w9,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac00f0"></a> `00ac00f0` | `3f 01 18 6b` | cmp w9,w24 | `FALL_THROUGH`
<a id="insn-00ac00f4"></a> `00ac00f4` | `8c ff ff 54` | b.gt 0x00ac00e4 | `CONDITIONAL_JUMP`
<a id="insn-00ac00f8"></a> `00ac00f8` | `ca 01 00 54` | b.ge 0x00ac0130 | `CONDITIONAL_JUMP`
<a id="insn-00ac00fc"></a> `00ac00fc` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0100"></a> `00ac0100` | `f9 ff ff 17` | b 0x00ac00e4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0104"></a> `00ac0104` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ac0108"></a> `00ac0108` | `36 64 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac010c"></a> `00ac010c` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac0110"></a> `00ac0110` | `88 fd 07 36` | tbz w8,#0x0,0x00ac00c0 | `CONDITIONAL_JUMP`
<a id="insn-00ac0114"></a> `00ac0114` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00ac0118"></a> `00ac0118` | `32 64 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac011c"></a> `00ac011c` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0120"></a> `00ac0120` | `48 fd 07 37` | tbnz w8,#0x0,0x00ac00c8 | `CONDITIONAL_JUMP`
<a id="insn-00ac0124"></a> `00ac0124` | `eb ff ff 17` | b 0x00ac00d0 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0128"></a> `00ac0128` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00ac012c"></a> `00ac012c` | `14 00 00 14` | b 0x00ac017c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0130"></a> `00ac0130` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00ac0134"></a> `00ac0134` | `03 00 00 14` | b 0x00ac0140 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0138"></a> `00ac0138` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ac013c"></a> `00ac013c` | `c8 26 00 b4` | cbz x8,0x00ac0614 | `CONDITIONAL_JUMP`
<a id="insn-00ac0140"></a> `00ac0140` | `09 1d 40 b9` | ldr w9,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac0144"></a> `00ac0144` | `3f 01 18 6b` | cmp w9,w24 | `FALL_THROUGH`
<a id="insn-00ac0148"></a> `00ac0148` | `8c ff ff 54` | b.gt 0x00ac0138 | `CONDITIONAL_JUMP`
<a id="insn-00ac014c"></a> `00ac014c` | `8a 00 00 54` | b.ge 0x00ac015c | `CONDITIONAL_JUMP`
<a id="insn-00ac0150"></a> `00ac0150` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0154"></a> `00ac0154` | `68 ff ff b5` | cbnz x8,0x00ac0140 | `CONDITIONAL_JUMP`
<a id="insn-00ac0158"></a> `00ac0158` | `2f 01 00 14` | b 0x00ac0614 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac015c"></a> `00ac015c` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00ac0160"></a> `00ac0160` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0164"></a> `00ac0164` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00ac0168"></a> `00ac0168` | `a1 00 00 54` | b.ne 0x00ac017c | `CONDITIONAL_JUMP`
<a id="insn-00ac016c"></a> `00ac016c` | `15 00 00 14` | b 0x00ac01c0 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0170"></a> `00ac0170` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0174"></a> `00ac0174` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ac0178"></a> `00ac0178` | `08 11 00 b4` | cbz x8,0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac017c"></a> `00ac017c` | `09 1d 40 b9` | ldr w9,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac0180"></a> `00ac0180` | `3f 01 18 6b` | cmp w9,w24 | `FALL_THROUGH`
<a id="insn-00ac0184"></a> `00ac0184` | `8c ff ff 54` | b.gt 0x00ac0174 | `CONDITIONAL_JUMP`
<a id="insn-00ac0188"></a> `00ac0188` | `4b ff ff 54` | b.lt 0x00ac0170 | `CONDITIONAL_JUMP`
<a id="insn-00ac018c"></a> `00ac018c` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00ac0190"></a> `00ac0190` | `03 00 00 14` | b 0x00ac019c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0194"></a> `00ac0194` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ac0198"></a> `00ac0198` | `e8 23 00 b4` | cbz x8,0x00ac0614 | `CONDITIONAL_JUMP`
<a id="insn-00ac019c"></a> `00ac019c` | `09 1d 40 b9` | ldr w9,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac01a0"></a> `00ac01a0` | `3f 01 18 6b` | cmp w9,w24 | `FALL_THROUGH`
<a id="insn-00ac01a4"></a> `00ac01a4` | `8c ff ff 54` | b.gt 0x00ac0194 | `CONDITIONAL_JUMP`
<a id="insn-00ac01a8"></a> `00ac01a8` | `ea 01 00 54` | b.ge 0x00ac01e4 | `CONDITIONAL_JUMP`
<a id="insn-00ac01ac"></a> `00ac01ac` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00ac01b0"></a> `00ac01b0` | `68 ff ff b5` | cbnz x8,0x00ac019c | `CONDITIONAL_JUMP`
<a id="insn-00ac01b4"></a> `00ac01b4` | `18 01 00 14` | b 0x00ac0614 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac01b8"></a> `00ac01b8` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00ac01bc"></a> `00ac01bc` | `e0 0b 00 b4` | cbz x0,0x00ac0338 | `CONDITIONAL_JUMP`
<a id="insn-00ac01c0"></a> `00ac01c0` | `08 1c 40 b9` | ldr w8,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac01c4"></a> `00ac01c4` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00ac01c8"></a> `00ac01c8` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-00ac01cc"></a> `00ac01cc` | `6c ff ff 54` | b.gt 0x00ac01b8 | `CONDITIONAL_JUMP`
<a id="insn-00ac01d0"></a> `00ac01d0` | `ea 0d 00 54` | b.ge 0x00ac038c | `CONDITIONAL_JUMP`
<a id="insn-00ac01d4"></a> `00ac01d4` | `40 07 40 f9` | ldr x0,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00ac01d8"></a> `00ac01d8` | `40 ff ff b5` | cbnz x0,0x00ac01c0 | `CONDITIONAL_JUMP`
<a id="insn-00ac01dc"></a> `00ac01dc` | `56 23 00 91` | add x22,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00ac01e0"></a> `00ac01e0` | `57 00 00 14` | b 0x00ac033c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac01e4"></a> `00ac01e4` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00ac01e8"></a> `00ac01e8` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac01ec"></a> `00ac01ec` | `61 0d 00 54` | b.ne 0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac01f0"></a> `00ac01f0` | `e8 2f 40 f9` | ldr x8,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00ac01f4"></a> `00ac01f4` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00ac01f8"></a> `00ac01f8` | `2a 1d 40 b9` | ldr w10,[x9, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac01fc"></a> `00ac01fc` | `5f 01 18 6b` | cmp w10,w24 | `FALL_THROUGH`
<a id="insn-00ac0200"></a> `00ac0200` | `ea a7 9f 1a` | cset w10,lt | `FALL_THROUGH`
<a id="insn-00ac0204"></a> `00ac0204` | `08 b1 89 9a` | csel x8,x8,x9,lt | `FALL_THROUGH`
<a id="insn-00ac0208"></a> `00ac0208` | `29 59 6a f8` | ldr x9,[x9, w10, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00ac020c"></a> `00ac020c` | `69 ff ff b5` | cbnz x9,0x00ac01f8 | `CONDITIONAL_JUMP`
<a id="insn-00ac0210"></a> `00ac0210` | `e9 2f 40 f9` | ldr x9,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00ac0214"></a> `00ac0214` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0218"></a> `00ac0218` | `00 0c 00 54` | b.eq 0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac021c"></a> `00ac021c` | `09 1d 40 b9` | ldr w9,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac0220"></a> `00ac0220` | `3f 01 18 6b` | cmp w9,w24 | `FALL_THROUGH`
<a id="insn-00ac0224"></a> `00ac0224` | `e9 2f 40 f9` | ldr x9,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00ac0228"></a> `00ac0228` | `3a c1 88 9a` | csel x26,x9,x8,gt | `FALL_THROUGH`
<a id="insn-00ac022c"></a> `00ac022c` | `6c 0b 00 54` | b.gt 0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac0230"></a> `00ac0230` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0234"></a> `00ac0234` | `aa 00 00 b4` | cbz x10,0x00ac0248 | `CONDITIONAL_JUMP`
<a id="insn-00ac0238"></a> `00ac0238` | `e9 03 0a aa` | mov x9,x10 | `FALL_THROUGH`
<a id="insn-00ac023c"></a> `00ac023c` | `4a 01 40 f9` | ldr x10,[x10] | `FALL_THROUGH`
<a id="insn-00ac0240"></a> `00ac0240` | `ca ff ff b5` | cbnz x10,0x00ac0238 | `CONDITIONAL_JUMP`
<a id="insn-00ac0244"></a> `00ac0244` | `06 00 00 14` | b 0x00ac025c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0248"></a> `00ac0248` | `09 09 40 f9` | ldr x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac024c"></a> `00ac024c` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00ac0250"></a> `00ac0250` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-00ac0254"></a> `00ac0254` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0258"></a> `00ac0258` | `81 ff ff 54` | b.ne 0x00ac0248 | `CONDITIONAL_JUMP`
<a id="insn-00ac025c"></a> `00ac025c` | `68 26 40 f9` | ldr x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00ac0260"></a> `00ac0260` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-00ac0264"></a> `00ac0264` | `41 00 00 54` | b.ne 0x00ac026c | `CONDITIONAL_JUMP`
<a id="insn-00ac0268"></a> `00ac0268` | `69 26 00 f9` | str x9,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00ac026c"></a> `00ac026c` | `68 2e 40 f9` | ldr x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00ac0270"></a> `00ac0270` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00ac0274"></a> `00ac0274` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0278"></a> `00ac0278` | `68 2e 00 f9` | str x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00ac027c"></a> `00ac027c` | `c1 51 e7 97` | bl 0x00494980 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0280"></a> `00ac0280` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac0284"></a> `00ac0284` | `d7 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0288"></a> `00ac0288` | `44 00 00 14` | b 0x00ac0398 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac028c"></a> `00ac028c` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00ac0290"></a> `00ac0290` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac0294"></a> `00ac0294` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac0298"></a> `00ac0298` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac029c"></a> `00ac029c` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac02a0"></a> `00ac02a0` | `c4 63 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac02a4"></a> `00ac02a4` | `fa 3f 40 f9` | ldr x26,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00ac02a8"></a> `00ac02a8` | `fa ed ff b5` | cbnz x26,0x00ac0064 | `CONDITIONAL_JUMP`
<a id="insn-00ac02ac"></a> `00ac02ac` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac02b0"></a> `00ac02b0` | `68 00 00 36` | tbz w8,#0x0,0x00ac02bc | `CONDITIONAL_JUMP`
<a id="insn-00ac02b4"></a> `00ac02b4` | `a0 03 59 f8` | ldur x0,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00ac02b8"></a> `00ac02b8` | `ca 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac02bc"></a> `00ac02bc` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac02c0"></a> `00ac02c0` | `c8 06 00 36` | tbz w8,#0x0,0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac02c4"></a> `00ac02c4` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00ac02c8"></a> `00ac02c8` | `c6 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac02cc"></a> `00ac02cc` | `33 00 00 14` | b 0x00ac0398 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac02d0"></a> `00ac02d0` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00ac02d4"></a> `00ac02d4` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac02d8"></a> `00ac02d8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac02dc"></a> `00ac02dc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac02e0"></a> `00ac02e0` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00ac02e4"></a> `00ac02e4` | `b3 63 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac02e8"></a> `00ac02e8` | `ba 83 5b f8` | ldur x26,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-00ac02ec"></a> `00ac02ec` | `9a e5 ff b5` | cbnz x26,0x00abff9c | `CONDITIONAL_JUMP`
<a id="insn-00ac02f0"></a> `00ac02f0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac02f4"></a> `00ac02f4` | `c8 00 00 37` | tbnz w8,#0x0,0x00ac030c | `CONDITIONAL_JUMP`
<a id="insn-00ac02f8"></a> `00ac02f8` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac02fc"></a> `00ac02fc` | `08 01 00 37` | tbnz w8,#0x0,0x00ac031c | `CONDITIONAL_JUMP`
<a id="insn-00ac0300"></a> `00ac0300` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0304"></a> `00ac0304` | `48 01 00 37` | tbnz w8,#0x0,0x00ac032c | `CONDITIONAL_JUMP`
<a id="insn-00ac0308"></a> `00ac0308` | `24 00 00 14` | b 0x00ac0398 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac030c"></a> `00ac030c` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ac0310"></a> `00ac0310` | `b4 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0314"></a> `00ac0314` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac0318"></a> `00ac0318` | `48 ff 07 36` | tbz w8,#0x0,0x00ac0300 | `CONDITIONAL_JUMP`
<a id="insn-00ac031c"></a> `00ac031c` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00ac0320"></a> `00ac0320` | `b0 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0324"></a> `00ac0324` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0328"></a> `00ac0328` | `88 03 00 36` | tbz w8,#0x0,0x00ac0398 | `CONDITIONAL_JUMP`
<a id="insn-00ac032c"></a> `00ac032c` | `a0 03 59 f8` | ldur x0,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00ac0330"></a> `00ac0330` | `ac 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0334"></a> `00ac0334` | `19 00 00 14` | b 0x00ac0398 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0338"></a> `00ac0338` | `f6 03 1a aa` | mov x22,x26 | `FALL_THROUGH`
<a id="insn-00ac033c"></a> `00ac033c` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00ac0340"></a> `00ac0340` | `a0 63 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0344"></a> `00ac0344` | `18 fc 03 29` | stp w24,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac0348"></a> `00ac0348` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ac034c"></a> `00ac034c` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00ac0350"></a> `00ac0350` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00ac0354"></a> `00ac0354` | `1a 08 00 f9` | str x26,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00ac0358"></a> `00ac0358` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00ac035c"></a> `00ac035c` | `68 26 40 f9` | ldr x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00ac0360"></a> `00ac0360` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00ac0364"></a> `00ac0364` | `68 00 00 b4` | cbz x8,0x00ac0370 | `CONDITIONAL_JUMP`
<a id="insn-00ac0368"></a> `00ac0368` | `68 26 00 f9` | str x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00ac036c"></a> `00ac036c` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00ac0370"></a> `00ac0370` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00ac0374"></a> `00ac0374` | `e8 ee e5 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0378"></a> `00ac0378` | `68 2e 40 f9` | ldr x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00ac037c"></a> `00ac037c` | `16 e7 85 52` | mov w22,#0x2f38 | `FALL_THROUGH`
<a id="insn-00ac0380"></a> `00ac0380` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0384"></a> `00ac0384` | `68 2e 00 f9` | str x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00ac0388"></a> `00ac0388` | `02 00 00 14` | b 0x00ac0390 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac038c"></a> `00ac038c` | `f4 03 1a aa` | mov x20,x26 | `FALL_THROUGH`
<a id="insn-00ac0390"></a> `00ac0390` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac0394"></a> `00ac0394` | `88 22 00 b9` | str w8,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00ac0398"></a> `00ac0398` | `af 48 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00ac039c"></a> `00ac039c` | `66 b2 e6 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00ac03a0"></a> `00ac03a0` | `e8 10 80 52` | mov w8,#0x87 | `FALL_THROUGH`
<a id="insn-00ac03a4"></a> `00ac03a4` | `09 00 0f 71` | subs w9,w0,#0x3c0 | `FALL_THROUGH`
<a id="insn-00ac03a8"></a> `00ac03a8` | `0a fc 0e 51` | sub w10,w0,#0x3bf | `FALL_THROUGH`
<a id="insn-00ac03ac"></a> `00ac03ac` | `a8 7e 08 1b` | mul w8,w21,w8 | `FALL_THROUGH`
<a id="insn-00ac03b0"></a> `00ac03b0` | `49 b1 89 1a` | csel w9,w10,w9,lt | `FALL_THROUGH`
<a id="insn-00ac03b4"></a> `00ac03b4` | `82 4f 02 11` | add w2,w28,#0x93 | `FALL_THROUGH`
<a id="insn-00ac03b8"></a> `00ac03b8` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ac03bc"></a> `00ac03bc` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00ac03c0"></a> `00ac03c0` | `1a 05 89 0b` | add w26,w8,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00ac03c4"></a> `00ac03c4` | `a8 a3 01 d1` | sub x8,x29,#0x68 | `FALL_THROUGH`
<a id="insn-00ac03c8"></a> `00ac03c8` | `41 4b 03 11` | add w1,w26,#0xd2 | `FALL_THROUGH`
<a id="insn-00ac03cc"></a> `00ac03cc` | `38 1e fe 97` | bl 0x00a47cac | `UNCONDITIONAL_CALL`
<a id="insn-00ac03d0"></a> `00ac03d0` | `a0 83 59 f8` | ldur x0,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac03d4"></a> `00ac03d4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00ac03d8"></a> `00ac03d8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac03dc"></a> `00ac03dc` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00ac03e0"></a> `00ac03e0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac03e4"></a> `00ac03e4` | `9c 48 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00ac03e8"></a> `00ac03e8` | `a8 83 59 f8` | ldur x8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac03ec"></a> `00ac03ec` | `bf 83 19 f8` | stur xzr,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac03f0"></a> `00ac03f0` | `b8 03 1d f8` | stur x24,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-00ac03f4"></a> `00ac03f4` | `a8 03 18 f8` | stur x8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac03f8"></a> `00ac03f8` | `68 0e 00 d0` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00ac03fc"></a> `00ac03fc` | `08 41 19 91` | add x8,x8,#0x650 | `FALL_THROUGH`
<a id="insn-00ac0400"></a> `00ac0400` | `a8 4f 3c a9` | stp x8,x19,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00ac0404"></a> `00ac0404` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00ac0408"></a> `00ac0408` | `a8 03 1e f8` | stur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac040c"></a> `00ac040c` | `e8 33 40 f9` | ldr x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ac0410"></a> `00ac0410` | `00 00 16 8b` | add x0,x0,x22 | `FALL_THROUGH`
<a id="insn-00ac0414"></a> `00ac0414` | `42 6f 02 11` | add w2,w26,#0x9b | `FALL_THROUGH`
<a id="insn-00ac0418"></a> `00ac0418` | `83 73 01 11` | add w3,w28,#0x5c | `FALL_THROUGH`
<a id="insn-00ac041c"></a> `00ac041c` | `a6 03 02 d1` | sub x6,x29,#0x80 | `FALL_THROUGH`
<a id="insn-00ac0420"></a> `00ac0420` | `a7 03 01 d1` | sub x7,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00ac0424"></a> `00ac0424` | `01 01 15 0b` | add w1,w8,w21 | `FALL_THROUGH`
<a id="insn-00ac0428"></a> `00ac0428` | `c4 0d 80 52` | mov w4,#0x6e | `FALL_THROUGH`
<a id="insn-00ac042c"></a> `00ac042c` | `c5 0d 80 52` | mov w5,#0x6e | `FALL_THROUGH`
<a id="insn-00ac0430"></a> `00ac0430` | `ca df f7 97` | bl 0x008b8358 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0434"></a> `00ac0434` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac0438"></a> `00ac0438` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00ac043c"></a> `00ac043c` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00ac0440"></a> `00ac0440` | `80 00 00 54` | b.eq 0x00ac0450 | `CONDITIONAL_JUMP`
<a id="insn-00ac0444"></a> `00ac0444` | `00 01 00 b4` | cbz x0,0x00ac0464 | `CONDITIONAL_JUMP`
<a id="insn-00ac0448"></a> `00ac0448` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00ac044c"></a> `00ac044c` | `03 00 00 14` | b 0x00ac0458 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0450"></a> `00ac0450` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00ac0454"></a> `00ac0454` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00ac0458"></a> `00ac0458` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00ac045c"></a> `00ac045c` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ac0460"></a> `00ac0460` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac0464"></a> `00ac0464` | `b8 03 58 f8` | ldur x24,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0468"></a> `00ac0468` | `bf 03 18 f8` | stur xzr,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac046c"></a> `00ac046c` | `38 01 00 b4` | cbz x24,0x00ac0490 | `CONDITIONAL_JUMP`
<a id="insn-00ac0470"></a> `00ac0470` | `e8 0e 00 90` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00ac0474"></a> `00ac0474` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00ac0478"></a> `00ac0478` | `08 4d 43 f9` | ldr x8,[x8, #0x698] | `FALL_THROUGH`
<a id="insn-00ac047c"></a> `00ac047c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00ac0480"></a> `00ac0480` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00ac0484"></a> `00ac0484` | `d1 62 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0488"></a> `00ac0488` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00ac048c"></a> `00ac048c` | `55 63 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0490"></a> `00ac0490` | `b8 83 59 f8` | ldur x24,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac0494"></a> `00ac0494` | `bf 83 19 f8` | stur xzr,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac0498"></a> `00ac0498` | `18 c6 ff b4` | cbz x24,0x00abfd58 | `CONDITIONAL_JUMP`
<a id="insn-00ac049c"></a> `00ac049c` | `19 5b 40 f9` | ldr x25,[x24, #0xb0] | `FALL_THROUGH`
<a id="insn-00ac04a0"></a> `00ac04a0` | `e8 27 40 f9` | ldr x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00ac04a4"></a> `00ac04a4` | `08 03 00 f9` | str x8,[x24] | `FALL_THROUGH`
<a id="insn-00ac04a8"></a> `00ac04a8` | `d9 c4 ff b4` | cbz x25,0x00abfd40 | `CONDITIONAL_JUMP`
<a id="insn-00ac04ac"></a> `00ac04ac` | `21 23 00 91` | add x1,x25,#0x8 | `FALL_THROUGH`
<a id="insn-00ac04b0"></a> `00ac04b0` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00ac04b4"></a> `00ac04b4` | `db 52 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00ac04b8"></a> `00ac04b8` | `40 c4 ff b5` | cbnz x0,0x00abfd40 | `CONDITIONAL_JUMP`
<a id="insn-00ac04bc"></a> `00ac04bc` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-00ac04c0"></a> `00ac04c0` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ac04c4"></a> `00ac04c4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ac04c8"></a> `00ac04c8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac04cc"></a> `00ac04cc` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ac04d0"></a> `00ac04d0` | `38 63 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac04d4"></a> `00ac04d4` | `1b fe ff 17` | b 0x00abfd40 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac04d8"></a> `00ac04d8` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac04dc"></a> `00ac04dc` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac04e0"></a> `00ac04e0` | `28 63 06 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00ac04e4"></a> `00ac04e4` | `c0 c7 ff 34` | cbz w0,0x00abfddc | `CONDITIONAL_JUMP`
<a id="insn-00ac04e8"></a> `00ac04e8` | `21 0f 00 d0` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac04ec"></a> `00ac04ec` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00ac04f0"></a> `00ac04f0` | `e0 cd ff f0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00ac04f4"></a> `00ac04f4` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00ac04f8"></a> `00ac04f8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac04fc"></a> `00ac04fc` | `22 0d 00 90` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00ac0500"></a> `00ac0500` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00ac0504"></a> `00ac0504` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00ac0508"></a> `00ac0508` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00ac050c"></a> `00ac050c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac0510"></a> `00ac0510` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00ac0514"></a> `00ac0514` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00ac0518"></a> `00ac0518` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00ac051c"></a> `00ac051c` | `11 63 06 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0520"></a> `00ac0520` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac0524"></a> `00ac0524` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac0528"></a> `00ac0528` | `1e 63 06 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac052c"></a> `00ac052c` | `2c fe ff 17` | b 0x00abfddc | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0530"></a> `00ac0530` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac0534"></a> `00ac0534` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac0538"></a> `00ac0538` | `12 63 06 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00ac053c"></a> `00ac053c` | `e0 cc ff 34` | cbz w0,0x00abfed8 | `CONDITIONAL_JUMP`
<a id="insn-00ac0540"></a> `00ac0540` | `21 0f 00 d0` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac0544"></a> `00ac0544` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00ac0548"></a> `00ac0548` | `e0 cd ff f0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00ac054c"></a> `00ac054c` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00ac0550"></a> `00ac0550` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac0554"></a> `00ac0554` | `22 0d 00 90` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00ac0558"></a> `00ac0558` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00ac055c"></a> `00ac055c` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00ac0560"></a> `00ac0560` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00ac0564"></a> `00ac0564` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac0568"></a> `00ac0568` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00ac056c"></a> `00ac056c` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00ac0570"></a> `00ac0570` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00ac0574"></a> `00ac0574` | `fb 62 06 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0578"></a> `00ac0578` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac057c"></a> `00ac057c` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac0580"></a> `00ac0580` | `08 63 06 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0584"></a> `00ac0584` | `55 fe ff 17` | b 0x00abfed8 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0588"></a> `00ac0588` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac058c"></a> `00ac058c` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac0590"></a> `00ac0590` | `fc 62 06 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0594"></a> `00ac0594` | `e0 d1 ff 34` | cbz w0,0x00abffd0 | `CONDITIONAL_JUMP`
<a id="insn-00ac0598"></a> `00ac0598` | `21 0f 00 d0` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac059c"></a> `00ac059c` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00ac05a0"></a> `00ac05a0` | `e0 cd ff f0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00ac05a4"></a> `00ac05a4` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00ac05a8"></a> `00ac05a8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac05ac"></a> `00ac05ac` | `22 0d 00 90` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00ac05b0"></a> `00ac05b0` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00ac05b4"></a> `00ac05b4` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00ac05b8"></a> `00ac05b8` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00ac05bc"></a> `00ac05bc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00ac05c0"></a> `00ac05c0` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00ac05c4"></a> `00ac05c4` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00ac05c8"></a> `00ac05c8` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00ac05cc"></a> `00ac05cc` | `e5 62 06 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00ac05d0"></a> `00ac05d0` | `20 0f 00 d0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00ac05d4"></a> `00ac05d4` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00ac05d8"></a> `00ac05d8` | `f2 62 06 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac05dc"></a> `00ac05dc` | `7d fe ff 17` | b 0x00abffd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac05e0"></a> `00ac05e0` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac05e4"></a> `00ac05e4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac05e8"></a> `00ac05e8` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac05ec"></a> `00ac05ec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac05f0"></a> `00ac05f0` | `21 0d 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac05f4"></a> `00ac05f4` | `f4 4f 56 a9` | ldp x20,x19,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00ac05f8"></a> `00ac05f8` | `f6 57 55 a9` | ldp x22,x21,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00ac05fc"></a> `00ac05fc` | `f8 5f 54 a9` | ldp x24,x23,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00ac0600"></a> `00ac0600` | `fa 67 53 a9` | ldp x26,x25,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00ac0604"></a> `00ac0604` | `fc 6f 52 a9` | ldp x28,x27,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00ac0608"></a> `00ac0608` | `fd 7b 51 a9` | ldp x29,x30,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00ac060c"></a> `00ac060c` | `ff c3 05 91` | add sp,sp,#0x170 | `FALL_THROUGH`
<a id="insn-00ac0610"></a> `00ac0610` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ac0614"></a> `00ac0614` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0618"></a> `00ac0618` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac061c"></a> `00ac061c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac0620"></a> `00ac0620` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0624"></a> `00ac0624` | `81 0b 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac0628"></a> `00ac0628` | `00 bf ff 90` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00ac062c"></a> `00ac062c` | `00 c0 06 91` | add x0,x0,#0x1b0 | `FALL_THROUGH`
<a id="insn-00ac0630"></a> `00ac0630` | `9c 09 e6 97` | bl 0x00442ca0 | `CALL_TERMINATOR`
<a id="insn-00ac0634"></a> `00ac0634` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0638"></a> `00ac0638` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac063c"></a> `00ac063c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac0640"></a> `00ac0640` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0644"></a> `00ac0644` | `81 0a 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac0648"></a> `00ac0648` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00ac064c"></a> `00ac064c` | `5b 0a 00 94` | bl 0x00ac2fb8 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0650"></a> `00ac0650` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0654"></a> `00ac0654` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac0658"></a> `00ac0658` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac065c"></a> `00ac065c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0660"></a> `00ac0660` | `a1 09 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac0664"></a> `00ac0664` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ac0668"></a> `00ac0668` | `19 07 00 94` | bl 0x00ac22cc | `UNCONDITIONAL_CALL`
<a id="insn-00ac066c"></a> `00ac066c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac0670"></a> `00ac0670` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac0674"></a> `00ac0674` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac0678"></a> `00ac0678` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac067c"></a> `00ac067c` | `c1 08 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac0680"></a> `00ac0680` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ac0684"></a> `00ac0684` | `12 07 00 94` | bl 0x00ac22cc | `UNCONDITIONAL_CALL`
<a id="insn-00ac0688"></a> `00ac0688` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ac068c"></a> `00ac068c` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00ac0690"></a> `00ac0690` | `88 02 00 36` | tbz w8,#0x0,0x00ac06e0 | `CONDITIONAL_JUMP`
<a id="insn-00ac0694"></a> `00ac0694` | `1a 00 00 14` | b 0x00ac06fc | `UNCONDITIONAL_JUMP`
<a id="insn-00ac06e0"></a> `00ac06e0` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac06e4"></a> `00ac06e4` | `c8 01 00 37` | tbnz w8,#0x0,0x00ac071c | `CONDITIONAL_JUMP`
<a id="insn-00ac06e8"></a> `00ac06e8` | `24 00 00 14` | b 0x00ac0778 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac06fc"></a> `00ac06fc` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00ac0700"></a> `00ac0700` | `b8 62 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0704"></a> `00ac0704` | `a8 03 58 38` | ldurb w8,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-00ac0708"></a> `00ac0708` | `a8 00 00 37` | tbnz w8,#0x0,0x00ac071c | `CONDITIONAL_JUMP`
<a id="insn-00ac070c"></a> `00ac070c` | `1b 00 00 14` | b 0x00ac0778 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac071c"></a> `00ac071c` | `a0 03 59 f8` | ldur x0,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-00ac0720"></a> `00ac0720` | `b0 62 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0724"></a> `00ac0724` | `15 00 00 14` | b 0x00ac0778 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0778"></a> `00ac0778` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac077c"></a> `00ac077c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac0780"></a> `00ac0780` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac0784"></a> `00ac0784` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac0788"></a> `00ac0788` | `61 00 00 54` | b.ne 0x00ac0794 | `CONDITIONAL_JUMP`
<a id="insn-00ac078c"></a> `00ac078c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ac0790"></a> `00ac0790` | `bb 52 06 94` | bl 0x00c5527c | `CALL_TERMINATOR`
<a id="insn-00ac0794"></a> `00ac0794` | `9f 62 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abfae0`](#insn-00abfae0) 範囲 `[['00abfae0', '00abfb03']]`
  - `FALL_THROUGH` [`00abfb00`](#insn-00abfb00) → [`00abfb04`](#insn-00abfb04)
- ブロック [`00abfb04`](#insn-00abfb04) 範囲 `[['00abfb04', '00abfb23']]`
  - `CONDITIONAL_JUMP` [`00abfb20`](#insn-00abfb20) → [`00abfb48`](#insn-00abfb48)
  - `FALL_THROUGH` [`00abfb20`](#insn-00abfb20) → [`00abfb24`](#insn-00abfb24)
- ブロック [`00abfb24`](#insn-00abfb24) 範囲 `[['00abfb24', '00abfb3b']]`
  - `FALL_THROUGH` [`00abfb38`](#insn-00abfb38) → [`00abfb3c`](#insn-00abfb3c)
- ブロック [`00abfb3c`](#insn-00abfb3c) 範囲 `[['00abfb3c', '00abfb47']]`
  - `UNCONDITIONAL_JUMP` [`00abfb44`](#insn-00abfb44) → [`00abfb4c`](#insn-00abfb4c)
- ブロック [`00abfb48`](#insn-00abfb48) 範囲 `[['00abfb48', '00abfb4b']]`
  - `FALL_THROUGH` [`00abfb48`](#insn-00abfb48) → [`00abfb4c`](#insn-00abfb4c)
- ブロック [`00abfb4c`](#insn-00abfb4c) 範囲 `[['00abfb4c', '00abfcfb']]`
  - `UNCONDITIONAL_JUMP` [`00abfcf8`](#insn-00abfcf8) → [`00abfd0c`](#insn-00abfd0c)
- ブロック [`00abfcfc`](#insn-00abfcfc) 範囲 `[['00abfcfc', '00abfd0b']]`
  - `CONDITIONAL_JUMP` [`00abfd08`](#insn-00abfd08) → [`00ac05e0`](#insn-00ac05e0)
  - `FALL_THROUGH` [`00abfd08`](#insn-00abfd08) → [`00abfd0c`](#insn-00abfd0c)
- ブロック [`00abfd0c`](#insn-00abfd0c) 範囲 `[['00abfd0c', '00abfd3f']]`
  - `UNCONDITIONAL_JUMP` [`00abfd3c`](#insn-00abfd3c) → [`00abfd64`](#insn-00abfd64)
- ブロック [`00abfd40`](#insn-00abfd40) 範囲 `[['00abfd40', '00abfd57']]`
  - `FALL_THROUGH` [`00abfd54`](#insn-00abfd54) → [`00abfd58`](#insn-00abfd58)
- ブロック [`00abfd58`](#insn-00abfd58) 範囲 `[['00abfd58', '00abfd63']]`
  - `CONDITIONAL_JUMP` [`00abfd60`](#insn-00abfd60) → [`00abfcfc`](#insn-00abfcfc)
  - `FALL_THROUGH` [`00abfd60`](#insn-00abfd60) → [`00abfd64`](#insn-00abfd64)
- ブロック [`00abfd64`](#insn-00abfd64) 範囲 `[['00abfd64', '00abfd7b']]`
  - `CONDITIONAL_JUMP` [`00abfd78`](#insn-00abfd78) → [`00abfcfc`](#insn-00abfcfc)
  - `FALL_THROUGH` [`00abfd78`](#insn-00abfd78) → [`00abfd7c`](#insn-00abfd7c)
- ブロック [`00abfd7c`](#insn-00abfd7c) 範囲 `[['00abfd7c', '00abfd8b']]`
  - `CONDITIONAL_JUMP` [`00abfd88`](#insn-00abfd88) → [`00ac0634`](#insn-00ac0634)
  - `FALL_THROUGH` [`00abfd88`](#insn-00abfd88) → [`00abfd8c`](#insn-00abfd8c)
- ブロック [`00abfd8c`](#insn-00abfd8c) 範囲 `[['00abfd8c', '00abfd9b']]`
  - `CONDITIONAL_JUMP` [`00abfd98`](#insn-00abfd98) → [`00abfcfc`](#insn-00abfcfc)
  - `FALL_THROUGH` [`00abfd98`](#insn-00abfd98) → [`00abfd9c`](#insn-00abfd9c)
- ブロック [`00abfd9c`](#insn-00abfd9c) 範囲 `[['00abfd9c', '00abfdcb']]`
  - `CONDITIONAL_JUMP` [`00abfdc8`](#insn-00abfdc8) → [`00abfea8`](#insn-00abfea8)
  - `FALL_THROUGH` [`00abfdc8`](#insn-00abfdc8) → [`00abfdcc`](#insn-00abfdcc)
- ブロック [`00abfdcc`](#insn-00abfdcc) 範囲 `[['00abfdcc', '00abfddb']]`
  - `CONDITIONAL_JUMP` [`00abfdd8`](#insn-00abfdd8) → [`00ac04d8`](#insn-00ac04d8)
  - `FALL_THROUGH` [`00abfdd8`](#insn-00abfdd8) → [`00abfddc`](#insn-00abfddc)
- ブロック [`00abfddc`](#insn-00abfddc) 範囲 `[['00abfddc', '00abfe63']]`
  - `CONDITIONAL_JUMP` [`00abfe60`](#insn-00abfe60) → [`00abfe74`](#insn-00abfe74)
  - `FALL_THROUGH` [`00abfe60`](#insn-00abfe60) → [`00abfe64`](#insn-00abfe64)
- ブロック [`00abfe64`](#insn-00abfe64) 範囲 `[['00abfe64', '00abfe73']]`
  - `CONDITIONAL_JUMP` [`00abfe70`](#insn-00abfe70) → [`00ac0090`](#insn-00ac0090)
  - `FALL_THROUGH` [`00abfe70`](#insn-00abfe70) → [`00abfe74`](#insn-00abfe74)
- ブロック [`00abfe74`](#insn-00abfe74) 範囲 `[['00abfe74', '00abfe7b']]`
  - `CONDITIONAL_JUMP` [`00abfe78`](#insn-00abfe78) → [`00ac00b0`](#insn-00ac00b0)
  - `FALL_THROUGH` [`00abfe78`](#insn-00abfe78) → [`00abfe7c`](#insn-00abfe7c)
- ブロック [`00abfe7c`](#insn-00abfe7c) 範囲 `[['00abfe7c', '00abfe8b']]`
  - `CONDITIONAL_JUMP` [`00abfe88`](#insn-00abfe88) → [`00ac00b0`](#insn-00ac00b0)
  - `FALL_THROUGH` [`00abfe88`](#insn-00abfe88) → [`00abfe8c`](#insn-00abfe8c)
- ブロック [`00abfe8c`](#insn-00abfe8c) 範囲 `[['00abfe8c', '00abfea7']]`
  - `UNCONDITIONAL_JUMP` [`00abfea4`](#insn-00abfea4) → [`00ac00b0`](#insn-00ac00b0)
- ブロック [`00abfea8`](#insn-00abfea8) 範囲 `[['00abfea8', '00abfebb']]`
  - `CONDITIONAL_JUMP` [`00abfeb8`](#insn-00abfeb8) → [`00ac0650`](#insn-00ac0650)
  - `FALL_THROUGH` [`00abfeb8`](#insn-00abfeb8) → [`00abfebc`](#insn-00abfebc)
- ブロック [`00abfebc`](#insn-00abfebc) 範囲 `[['00abfebc', '00abfecf']]`
  - `CONDITIONAL_JUMP` [`00abfecc`](#insn-00abfecc) → [`00abffc8`](#insn-00abffc8)
  - `FALL_THROUGH` [`00abfecc`](#insn-00abfecc) → [`00abfed0`](#insn-00abfed0)
- ブロック [`00abfed0`](#insn-00abfed0) 範囲 `[['00abfed0', '00abfed7']]`
  - `CONDITIONAL_JUMP` [`00abfed4`](#insn-00abfed4) → [`00ac0530`](#insn-00ac0530)
  - `FALL_THROUGH` [`00abfed4`](#insn-00abfed4) → [`00abfed8`](#insn-00abfed8)
- ブロック [`00abfed8`](#insn-00abfed8) 範囲 `[['00abfed8', '00abff0b']]`
  - `CONDITIONAL_JUMP` [`00abff08`](#insn-00abff08) → [`00ac066c`](#insn-00ac066c)
  - `FALL_THROUGH` [`00abff08`](#insn-00abff08) → [`00abff0c`](#insn-00abff0c)
- ブロック [`00abff0c`](#insn-00abff0c) 範囲 `[['00abff0c', '00abff83']]`
  - `CONDITIONAL_JUMP` [`00abff80`](#insn-00abff80) → [`00abff94`](#insn-00abff94)
  - `FALL_THROUGH` [`00abff80`](#insn-00abff80) → [`00abff84`](#insn-00abff84)
- ブロック [`00abff84`](#insn-00abff84) 範囲 `[['00abff84', '00abff93']]`
  - `CONDITIONAL_JUMP` [`00abff90`](#insn-00abff90) → [`00ac02d0`](#insn-00ac02d0)
  - `FALL_THROUGH` [`00abff90`](#insn-00abff90) → [`00abff94`](#insn-00abff94)
- ブロック [`00abff94`](#insn-00abff94) 範囲 `[['00abff94', '00abff9b']]`
  - `CONDITIONAL_JUMP` [`00abff98`](#insn-00abff98) → [`00ac02f0`](#insn-00ac02f0)
  - `FALL_THROUGH` [`00abff98`](#insn-00abff98) → [`00abff9c`](#insn-00abff9c)
- ブロック [`00abff9c`](#insn-00abff9c) 範囲 `[['00abff9c', '00abffab']]`
  - `CONDITIONAL_JUMP` [`00abffa8`](#insn-00abffa8) → [`00ac02f0`](#insn-00ac02f0)
  - `FALL_THROUGH` [`00abffa8`](#insn-00abffa8) → [`00abffac`](#insn-00abffac)
- ブロック [`00abffac`](#insn-00abffac) 範囲 `[['00abffac', '00abffc7']]`
  - `UNCONDITIONAL_JUMP` [`00abffc4`](#insn-00abffc4) → [`00ac02f0`](#insn-00ac02f0)
- ブロック [`00abffc8`](#insn-00abffc8) 範囲 `[['00abffc8', '00abffcf']]`
  - `CONDITIONAL_JUMP` [`00abffcc`](#insn-00abffcc) → [`00ac0588`](#insn-00ac0588)
  - `FALL_THROUGH` [`00abffcc`](#insn-00abffcc) → [`00abffd0`](#insn-00abffd0)
- ブロック [`00abffd0`](#insn-00abffd0) 範囲 `[['00abffd0', '00ac004b']]`
  - `CONDITIONAL_JUMP` [`00ac0048`](#insn-00ac0048) → [`00ac005c`](#insn-00ac005c)
  - `FALL_THROUGH` [`00ac0048`](#insn-00ac0048) → [`00ac004c`](#insn-00ac004c)
- ブロック [`00ac004c`](#insn-00ac004c) 範囲 `[['00ac004c', '00ac005b']]`
  - `CONDITIONAL_JUMP` [`00ac0058`](#insn-00ac0058) → [`00ac028c`](#insn-00ac028c)
  - `FALL_THROUGH` [`00ac0058`](#insn-00ac0058) → [`00ac005c`](#insn-00ac005c)
- ブロック [`00ac005c`](#insn-00ac005c) 範囲 `[['00ac005c', '00ac0063']]`
  - `CONDITIONAL_JUMP` [`00ac0060`](#insn-00ac0060) → [`00ac02ac`](#insn-00ac02ac)
  - `FALL_THROUGH` [`00ac0060`](#insn-00ac0060) → [`00ac0064`](#insn-00ac0064)
- ブロック [`00ac0064`](#insn-00ac0064) 範囲 `[['00ac0064', '00ac0073']]`
  - `CONDITIONAL_JUMP` [`00ac0070`](#insn-00ac0070) → [`00ac02ac`](#insn-00ac02ac)
  - `FALL_THROUGH` [`00ac0070`](#insn-00ac0070) → [`00ac0074`](#insn-00ac0074)
- ブロック [`00ac0074`](#insn-00ac0074) 範囲 `[['00ac0074', '00ac008f']]`
  - `UNCONDITIONAL_JUMP` [`00ac008c`](#insn-00ac008c) → [`00ac02ac`](#insn-00ac02ac)
- ブロック [`00ac0090`](#insn-00ac0090) 範囲 `[['00ac0090', '00ac00af']]`
  - `CONDITIONAL_JUMP` [`00ac00ac`](#insn-00ac00ac) → [`00abfe7c`](#insn-00abfe7c)
  - `FALL_THROUGH` [`00ac00ac`](#insn-00ac00ac) → [`00ac00b0`](#insn-00ac00b0)
- ブロック [`00ac00b0`](#insn-00ac00b0) 範囲 `[['00ac00b0', '00ac00b7']]`
  - `CONDITIONAL_JUMP` [`00ac00b4`](#insn-00ac00b4) → [`00ac0104`](#insn-00ac0104)
  - `FALL_THROUGH` [`00ac00b4`](#insn-00ac00b4) → [`00ac00b8`](#insn-00ac00b8)
- ブロック [`00ac00b8`](#insn-00ac00b8) 範囲 `[['00ac00b8', '00ac00bf']]`
  - `CONDITIONAL_JUMP` [`00ac00bc`](#insn-00ac00bc) → [`00ac0114`](#insn-00ac0114)
  - `FALL_THROUGH` [`00ac00bc`](#insn-00ac00bc) → [`00ac00c0`](#insn-00ac00c0)
- ブロック [`00ac00c0`](#insn-00ac00c0) 範囲 `[['00ac00c0', '00ac00c7']]`
  - `CONDITIONAL_JUMP` [`00ac00c4`](#insn-00ac00c4) → [`00ac00d0`](#insn-00ac00d0)
  - `FALL_THROUGH` [`00ac00c4`](#insn-00ac00c4) → [`00ac00c8`](#insn-00ac00c8)
- ブロック [`00ac00c8`](#insn-00ac00c8) 範囲 `[['00ac00c8', '00ac00cf']]`
  - `FALL_THROUGH` [`00ac00cc`](#insn-00ac00cc) → [`00ac00d0`](#insn-00ac00d0)
- ブロック [`00ac00d0`](#insn-00ac00d0) 範囲 `[['00ac00d0', '00ac00db']]`
  - `CONDITIONAL_JUMP` [`00ac00d8`](#insn-00ac00d8) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac00d8`](#insn-00ac00d8) → [`00ac00dc`](#insn-00ac00dc)
- ブロック [`00ac00dc`](#insn-00ac00dc) 範囲 `[['00ac00dc', '00ac00e3']]`
  - `UNCONDITIONAL_JUMP` [`00ac00e0`](#insn-00ac00e0) → [`00ac00ec`](#insn-00ac00ec)
- ブロック [`00ac00e4`](#insn-00ac00e4) 範囲 `[['00ac00e4', '00ac00eb']]`
  - `CONDITIONAL_JUMP` [`00ac00e8`](#insn-00ac00e8) → [`00ac0128`](#insn-00ac0128)
  - `FALL_THROUGH` [`00ac00e8`](#insn-00ac00e8) → [`00ac00ec`](#insn-00ac00ec)
- ブロック [`00ac00ec`](#insn-00ac00ec) 範囲 `[['00ac00ec', '00ac00f7']]`
  - `CONDITIONAL_JUMP` [`00ac00f4`](#insn-00ac00f4) → [`00ac00e4`](#insn-00ac00e4)
  - `FALL_THROUGH` [`00ac00f4`](#insn-00ac00f4) → [`00ac00f8`](#insn-00ac00f8)
- ブロック [`00ac00f8`](#insn-00ac00f8) 範囲 `[['00ac00f8', '00ac00fb']]`
  - `CONDITIONAL_JUMP` [`00ac00f8`](#insn-00ac00f8) → [`00ac0130`](#insn-00ac0130)
  - `FALL_THROUGH` [`00ac00f8`](#insn-00ac00f8) → [`00ac00fc`](#insn-00ac00fc)
- ブロック [`00ac00fc`](#insn-00ac00fc) 範囲 `[['00ac00fc', '00ac0103']]`
  - `UNCONDITIONAL_JUMP` [`00ac0100`](#insn-00ac0100) → [`00ac00e4`](#insn-00ac00e4)
- ブロック [`00ac0104`](#insn-00ac0104) 範囲 `[['00ac0104', '00ac0113']]`
  - `CONDITIONAL_JUMP` [`00ac0110`](#insn-00ac0110) → [`00ac00c0`](#insn-00ac00c0)
  - `FALL_THROUGH` [`00ac0110`](#insn-00ac0110) → [`00ac0114`](#insn-00ac0114)
- ブロック [`00ac0114`](#insn-00ac0114) 範囲 `[['00ac0114', '00ac0123']]`
  - `CONDITIONAL_JUMP` [`00ac0120`](#insn-00ac0120) → [`00ac00c8`](#insn-00ac00c8)
  - `FALL_THROUGH` [`00ac0120`](#insn-00ac0120) → [`00ac0124`](#insn-00ac0124)
- ブロック [`00ac0124`](#insn-00ac0124) 範囲 `[['00ac0124', '00ac0127']]`
  - `UNCONDITIONAL_JUMP` [`00ac0124`](#insn-00ac0124) → [`00ac00d0`](#insn-00ac00d0)
- ブロック [`00ac0128`](#insn-00ac0128) 範囲 `[['00ac0128', '00ac012f']]`
  - `UNCONDITIONAL_JUMP` [`00ac012c`](#insn-00ac012c) → [`00ac017c`](#insn-00ac017c)
- ブロック [`00ac0130`](#insn-00ac0130) 範囲 `[['00ac0130', '00ac0137']]`
  - `UNCONDITIONAL_JUMP` [`00ac0134`](#insn-00ac0134) → [`00ac0140`](#insn-00ac0140)
- ブロック [`00ac0138`](#insn-00ac0138) 範囲 `[['00ac0138', '00ac013f']]`
  - `CONDITIONAL_JUMP` [`00ac013c`](#insn-00ac013c) → [`00ac0614`](#insn-00ac0614)
  - `FALL_THROUGH` [`00ac013c`](#insn-00ac013c) → [`00ac0140`](#insn-00ac0140)
- ブロック [`00ac0140`](#insn-00ac0140) 範囲 `[['00ac0140', '00ac014b']]`
  - `CONDITIONAL_JUMP` [`00ac0148`](#insn-00ac0148) → [`00ac0138`](#insn-00ac0138)
  - `FALL_THROUGH` [`00ac0148`](#insn-00ac0148) → [`00ac014c`](#insn-00ac014c)
- ブロック [`00ac014c`](#insn-00ac014c) 範囲 `[['00ac014c', '00ac014f']]`
  - `CONDITIONAL_JUMP` [`00ac014c`](#insn-00ac014c) → [`00ac015c`](#insn-00ac015c)
  - `FALL_THROUGH` [`00ac014c`](#insn-00ac014c) → [`00ac0150`](#insn-00ac0150)
- ブロック [`00ac0150`](#insn-00ac0150) 範囲 `[['00ac0150', '00ac0157']]`
  - `CONDITIONAL_JUMP` [`00ac0154`](#insn-00ac0154) → [`00ac0140`](#insn-00ac0140)
  - `FALL_THROUGH` [`00ac0154`](#insn-00ac0154) → [`00ac0158`](#insn-00ac0158)
- ブロック [`00ac0158`](#insn-00ac0158) 範囲 `[['00ac0158', '00ac015b']]`
  - `UNCONDITIONAL_JUMP` [`00ac0158`](#insn-00ac0158) → [`00ac0614`](#insn-00ac0614)
- ブロック [`00ac015c`](#insn-00ac015c) 範囲 `[['00ac015c', '00ac016b']]`
  - `CONDITIONAL_JUMP` [`00ac0168`](#insn-00ac0168) → [`00ac017c`](#insn-00ac017c)
  - `FALL_THROUGH` [`00ac0168`](#insn-00ac0168) → [`00ac016c`](#insn-00ac016c)
- ブロック [`00ac016c`](#insn-00ac016c) 範囲 `[['00ac016c', '00ac016f']]`
  - `UNCONDITIONAL_JUMP` [`00ac016c`](#insn-00ac016c) → [`00ac01c0`](#insn-00ac01c0)
- ブロック [`00ac0170`](#insn-00ac0170) 範囲 `[['00ac0170', '00ac0173']]`
  - `FALL_THROUGH` [`00ac0170`](#insn-00ac0170) → [`00ac0174`](#insn-00ac0174)
- ブロック [`00ac0174`](#insn-00ac0174) 範囲 `[['00ac0174', '00ac017b']]`
  - `CONDITIONAL_JUMP` [`00ac0178`](#insn-00ac0178) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac0178`](#insn-00ac0178) → [`00ac017c`](#insn-00ac017c)
- ブロック [`00ac017c`](#insn-00ac017c) 範囲 `[['00ac017c', '00ac0187']]`
  - `CONDITIONAL_JUMP` [`00ac0184`](#insn-00ac0184) → [`00ac0174`](#insn-00ac0174)
  - `FALL_THROUGH` [`00ac0184`](#insn-00ac0184) → [`00ac0188`](#insn-00ac0188)
- ブロック [`00ac0188`](#insn-00ac0188) 範囲 `[['00ac0188', '00ac018b']]`
  - `CONDITIONAL_JUMP` [`00ac0188`](#insn-00ac0188) → [`00ac0170`](#insn-00ac0170)
  - `FALL_THROUGH` [`00ac0188`](#insn-00ac0188) → [`00ac018c`](#insn-00ac018c)
- ブロック [`00ac018c`](#insn-00ac018c) 範囲 `[['00ac018c', '00ac0193']]`
  - `UNCONDITIONAL_JUMP` [`00ac0190`](#insn-00ac0190) → [`00ac019c`](#insn-00ac019c)
- ブロック [`00ac0194`](#insn-00ac0194) 範囲 `[['00ac0194', '00ac019b']]`
  - `CONDITIONAL_JUMP` [`00ac0198`](#insn-00ac0198) → [`00ac0614`](#insn-00ac0614)
  - `FALL_THROUGH` [`00ac0198`](#insn-00ac0198) → [`00ac019c`](#insn-00ac019c)
- ブロック [`00ac019c`](#insn-00ac019c) 範囲 `[['00ac019c', '00ac01a7']]`
  - `CONDITIONAL_JUMP` [`00ac01a4`](#insn-00ac01a4) → [`00ac0194`](#insn-00ac0194)
  - `FALL_THROUGH` [`00ac01a4`](#insn-00ac01a4) → [`00ac01a8`](#insn-00ac01a8)
- ブロック [`00ac01a8`](#insn-00ac01a8) 範囲 `[['00ac01a8', '00ac01ab']]`
  - `CONDITIONAL_JUMP` [`00ac01a8`](#insn-00ac01a8) → [`00ac01e4`](#insn-00ac01e4)
  - `FALL_THROUGH` [`00ac01a8`](#insn-00ac01a8) → [`00ac01ac`](#insn-00ac01ac)
- ブロック [`00ac01ac`](#insn-00ac01ac) 範囲 `[['00ac01ac', '00ac01b3']]`
  - `CONDITIONAL_JUMP` [`00ac01b0`](#insn-00ac01b0) → [`00ac019c`](#insn-00ac019c)
  - `FALL_THROUGH` [`00ac01b0`](#insn-00ac01b0) → [`00ac01b4`](#insn-00ac01b4)
- ブロック [`00ac01b4`](#insn-00ac01b4) 範囲 `[['00ac01b4', '00ac01b7']]`
  - `UNCONDITIONAL_JUMP` [`00ac01b4`](#insn-00ac01b4) → [`00ac0614`](#insn-00ac0614)
- ブロック [`00ac01b8`](#insn-00ac01b8) 範囲 `[['00ac01b8', '00ac01bf']]`
  - `CONDITIONAL_JUMP` [`00ac01bc`](#insn-00ac01bc) → [`00ac0338`](#insn-00ac0338)
  - `FALL_THROUGH` [`00ac01bc`](#insn-00ac01bc) → [`00ac01c0`](#insn-00ac01c0)
- ブロック [`00ac01c0`](#insn-00ac01c0) 範囲 `[['00ac01c0', '00ac01cf']]`
  - `CONDITIONAL_JUMP` [`00ac01cc`](#insn-00ac01cc) → [`00ac01b8`](#insn-00ac01b8)
  - `FALL_THROUGH` [`00ac01cc`](#insn-00ac01cc) → [`00ac01d0`](#insn-00ac01d0)
- ブロック [`00ac01d0`](#insn-00ac01d0) 範囲 `[['00ac01d0', '00ac01d3']]`
  - `CONDITIONAL_JUMP` [`00ac01d0`](#insn-00ac01d0) → [`00ac038c`](#insn-00ac038c)
  - `FALL_THROUGH` [`00ac01d0`](#insn-00ac01d0) → [`00ac01d4`](#insn-00ac01d4)
- ブロック [`00ac01d4`](#insn-00ac01d4) 範囲 `[['00ac01d4', '00ac01db']]`
  - `CONDITIONAL_JUMP` [`00ac01d8`](#insn-00ac01d8) → [`00ac01c0`](#insn-00ac01c0)
  - `FALL_THROUGH` [`00ac01d8`](#insn-00ac01d8) → [`00ac01dc`](#insn-00ac01dc)
- ブロック [`00ac01dc`](#insn-00ac01dc) 範囲 `[['00ac01dc', '00ac01e3']]`
  - `UNCONDITIONAL_JUMP` [`00ac01e0`](#insn-00ac01e0) → [`00ac033c`](#insn-00ac033c)
- ブロック [`00ac01e4`](#insn-00ac01e4) 範囲 `[['00ac01e4', '00ac01ef']]`
  - `CONDITIONAL_JUMP` [`00ac01ec`](#insn-00ac01ec) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac01ec`](#insn-00ac01ec) → [`00ac01f0`](#insn-00ac01f0)
- ブロック [`00ac01f0`](#insn-00ac01f0) 範囲 `[['00ac01f0', '00ac01f7']]`
  - `FALL_THROUGH` [`00ac01f4`](#insn-00ac01f4) → [`00ac01f8`](#insn-00ac01f8)
- ブロック [`00ac01f8`](#insn-00ac01f8) 範囲 `[['00ac01f8', '00ac020f']]`
  - `CONDITIONAL_JUMP` [`00ac020c`](#insn-00ac020c) → [`00ac01f8`](#insn-00ac01f8)
  - `FALL_THROUGH` [`00ac020c`](#insn-00ac020c) → [`00ac0210`](#insn-00ac0210)
- ブロック [`00ac0210`](#insn-00ac0210) 範囲 `[['00ac0210', '00ac021b']]`
  - `CONDITIONAL_JUMP` [`00ac0218`](#insn-00ac0218) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac0218`](#insn-00ac0218) → [`00ac021c`](#insn-00ac021c)
- ブロック [`00ac021c`](#insn-00ac021c) 範囲 `[['00ac021c', '00ac022f']]`
  - `CONDITIONAL_JUMP` [`00ac022c`](#insn-00ac022c) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac022c`](#insn-00ac022c) → [`00ac0230`](#insn-00ac0230)
- ブロック [`00ac0230`](#insn-00ac0230) 範囲 `[['00ac0230', '00ac0237']]`
  - `CONDITIONAL_JUMP` [`00ac0234`](#insn-00ac0234) → [`00ac0248`](#insn-00ac0248)
  - `FALL_THROUGH` [`00ac0234`](#insn-00ac0234) → [`00ac0238`](#insn-00ac0238)
- ブロック [`00ac0238`](#insn-00ac0238) 範囲 `[['00ac0238', '00ac0243']]`
  - `CONDITIONAL_JUMP` [`00ac0240`](#insn-00ac0240) → [`00ac0238`](#insn-00ac0238)
  - `FALL_THROUGH` [`00ac0240`](#insn-00ac0240) → [`00ac0244`](#insn-00ac0244)
- ブロック [`00ac0244`](#insn-00ac0244) 範囲 `[['00ac0244', '00ac0247']]`
  - `UNCONDITIONAL_JUMP` [`00ac0244`](#insn-00ac0244) → [`00ac025c`](#insn-00ac025c)
- ブロック [`00ac0248`](#insn-00ac0248) 範囲 `[['00ac0248', '00ac025b']]`
  - `CONDITIONAL_JUMP` [`00ac0258`](#insn-00ac0258) → [`00ac0248`](#insn-00ac0248)
  - `FALL_THROUGH` [`00ac0258`](#insn-00ac0258) → [`00ac025c`](#insn-00ac025c)
- ブロック [`00ac025c`](#insn-00ac025c) 範囲 `[['00ac025c', '00ac0267']]`
  - `CONDITIONAL_JUMP` [`00ac0264`](#insn-00ac0264) → [`00ac026c`](#insn-00ac026c)
  - `FALL_THROUGH` [`00ac0264`](#insn-00ac0264) → [`00ac0268`](#insn-00ac0268)
- ブロック [`00ac0268`](#insn-00ac0268) 範囲 `[['00ac0268', '00ac026b']]`
  - `FALL_THROUGH` [`00ac0268`](#insn-00ac0268) → [`00ac026c`](#insn-00ac026c)
- ブロック [`00ac026c`](#insn-00ac026c) 範囲 `[['00ac026c', '00ac028b']]`
  - `UNCONDITIONAL_JUMP` [`00ac0288`](#insn-00ac0288) → [`00ac0398`](#insn-00ac0398)
- ブロック [`00ac028c`](#insn-00ac028c) 範囲 `[['00ac028c', '00ac02ab']]`
  - `CONDITIONAL_JUMP` [`00ac02a8`](#insn-00ac02a8) → [`00ac0064`](#insn-00ac0064)
  - `FALL_THROUGH` [`00ac02a8`](#insn-00ac02a8) → [`00ac02ac`](#insn-00ac02ac)
- ブロック [`00ac02ac`](#insn-00ac02ac) 範囲 `[['00ac02ac', '00ac02b3']]`
  - `CONDITIONAL_JUMP` [`00ac02b0`](#insn-00ac02b0) → [`00ac02bc`](#insn-00ac02bc)
  - `FALL_THROUGH` [`00ac02b0`](#insn-00ac02b0) → [`00ac02b4`](#insn-00ac02b4)
- ブロック [`00ac02b4`](#insn-00ac02b4) 範囲 `[['00ac02b4', '00ac02bb']]`
  - `FALL_THROUGH` [`00ac02b8`](#insn-00ac02b8) → [`00ac02bc`](#insn-00ac02bc)
- ブロック [`00ac02bc`](#insn-00ac02bc) 範囲 `[['00ac02bc', '00ac02c3']]`
  - `CONDITIONAL_JUMP` [`00ac02c0`](#insn-00ac02c0) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac02c0`](#insn-00ac02c0) → [`00ac02c4`](#insn-00ac02c4)
- ブロック [`00ac02c4`](#insn-00ac02c4) 範囲 `[['00ac02c4', '00ac02cf']]`
  - `UNCONDITIONAL_JUMP` [`00ac02cc`](#insn-00ac02cc) → [`00ac0398`](#insn-00ac0398)
- ブロック [`00ac02d0`](#insn-00ac02d0) 範囲 `[['00ac02d0', '00ac02ef']]`
  - `CONDITIONAL_JUMP` [`00ac02ec`](#insn-00ac02ec) → [`00abff9c`](#insn-00abff9c)
  - `FALL_THROUGH` [`00ac02ec`](#insn-00ac02ec) → [`00ac02f0`](#insn-00ac02f0)
- ブロック [`00ac02f0`](#insn-00ac02f0) 範囲 `[['00ac02f0', '00ac02f7']]`
  - `CONDITIONAL_JUMP` [`00ac02f4`](#insn-00ac02f4) → [`00ac030c`](#insn-00ac030c)
  - `FALL_THROUGH` [`00ac02f4`](#insn-00ac02f4) → [`00ac02f8`](#insn-00ac02f8)
- ブロック [`00ac02f8`](#insn-00ac02f8) 範囲 `[['00ac02f8', '00ac02ff']]`
  - `CONDITIONAL_JUMP` [`00ac02fc`](#insn-00ac02fc) → [`00ac031c`](#insn-00ac031c)
  - `FALL_THROUGH` [`00ac02fc`](#insn-00ac02fc) → [`00ac0300`](#insn-00ac0300)
- ブロック [`00ac0300`](#insn-00ac0300) 範囲 `[['00ac0300', '00ac0307']]`
  - `CONDITIONAL_JUMP` [`00ac0304`](#insn-00ac0304) → [`00ac032c`](#insn-00ac032c)
  - `FALL_THROUGH` [`00ac0304`](#insn-00ac0304) → [`00ac0308`](#insn-00ac0308)
- ブロック [`00ac0308`](#insn-00ac0308) 範囲 `[['00ac0308', '00ac030b']]`
  - `UNCONDITIONAL_JUMP` [`00ac0308`](#insn-00ac0308) → [`00ac0398`](#insn-00ac0398)
- ブロック [`00ac030c`](#insn-00ac030c) 範囲 `[['00ac030c', '00ac031b']]`
  - `CONDITIONAL_JUMP` [`00ac0318`](#insn-00ac0318) → [`00ac0300`](#insn-00ac0300)
  - `FALL_THROUGH` [`00ac0318`](#insn-00ac0318) → [`00ac031c`](#insn-00ac031c)
- ブロック [`00ac031c`](#insn-00ac031c) 範囲 `[['00ac031c', '00ac032b']]`
  - `CONDITIONAL_JUMP` [`00ac0328`](#insn-00ac0328) → [`00ac0398`](#insn-00ac0398)
  - `FALL_THROUGH` [`00ac0328`](#insn-00ac0328) → [`00ac032c`](#insn-00ac032c)
- ブロック [`00ac032c`](#insn-00ac032c) 範囲 `[['00ac032c', '00ac0337']]`
  - `UNCONDITIONAL_JUMP` [`00ac0334`](#insn-00ac0334) → [`00ac0398`](#insn-00ac0398)
- ブロック [`00ac0338`](#insn-00ac0338) 範囲 `[['00ac0338', '00ac033b']]`
  - `FALL_THROUGH` [`00ac0338`](#insn-00ac0338) → [`00ac033c`](#insn-00ac033c)
- ブロック [`00ac033c`](#insn-00ac033c) 範囲 `[['00ac033c', '00ac0367']]`
  - `CONDITIONAL_JUMP` [`00ac0364`](#insn-00ac0364) → [`00ac0370`](#insn-00ac0370)
  - `FALL_THROUGH` [`00ac0364`](#insn-00ac0364) → [`00ac0368`](#insn-00ac0368)
- ブロック [`00ac0368`](#insn-00ac0368) 範囲 `[['00ac0368', '00ac036f']]`
  - `FALL_THROUGH` [`00ac036c`](#insn-00ac036c) → [`00ac0370`](#insn-00ac0370)
- ブロック [`00ac0370`](#insn-00ac0370) 範囲 `[['00ac0370', '00ac038b']]`
  - `UNCONDITIONAL_JUMP` [`00ac0388`](#insn-00ac0388) → [`00ac0390`](#insn-00ac0390)
- ブロック [`00ac038c`](#insn-00ac038c) 範囲 `[['00ac038c', '00ac038f']]`
  - `FALL_THROUGH` [`00ac038c`](#insn-00ac038c) → [`00ac0390`](#insn-00ac0390)
- ブロック [`00ac0390`](#insn-00ac0390) 範囲 `[['00ac0390', '00ac0397']]`
  - `FALL_THROUGH` [`00ac0394`](#insn-00ac0394) → [`00ac0398`](#insn-00ac0398)
- ブロック [`00ac0398`](#insn-00ac0398) 範囲 `[['00ac0398', '00ac0443']]`
  - `CONDITIONAL_JUMP` [`00ac0440`](#insn-00ac0440) → [`00ac0450`](#insn-00ac0450)
  - `FALL_THROUGH` [`00ac0440`](#insn-00ac0440) → [`00ac0444`](#insn-00ac0444)
- ブロック [`00ac0444`](#insn-00ac0444) 範囲 `[['00ac0444', '00ac0447']]`
  - `CONDITIONAL_JUMP` [`00ac0444`](#insn-00ac0444) → [`00ac0464`](#insn-00ac0464)
  - `FALL_THROUGH` [`00ac0444`](#insn-00ac0444) → [`00ac0448`](#insn-00ac0448)
- ブロック [`00ac0448`](#insn-00ac0448) 範囲 `[['00ac0448', '00ac044f']]`
  - `UNCONDITIONAL_JUMP` [`00ac044c`](#insn-00ac044c) → [`00ac0458`](#insn-00ac0458)
- ブロック [`00ac0450`](#insn-00ac0450) 範囲 `[['00ac0450', '00ac0457']]`
  - `FALL_THROUGH` [`00ac0454`](#insn-00ac0454) → [`00ac0458`](#insn-00ac0458)
- ブロック [`00ac0458`](#insn-00ac0458) 範囲 `[['00ac0458', '00ac0463']]`
  - `FALL_THROUGH` [`00ac0460`](#insn-00ac0460) → [`00ac0464`](#insn-00ac0464)
- ブロック [`00ac0464`](#insn-00ac0464) 範囲 `[['00ac0464', '00ac046f']]`
  - `CONDITIONAL_JUMP` [`00ac046c`](#insn-00ac046c) → [`00ac0490`](#insn-00ac0490)
  - `FALL_THROUGH` [`00ac046c`](#insn-00ac046c) → [`00ac0470`](#insn-00ac0470)
- ブロック [`00ac0470`](#insn-00ac0470) 範囲 `[['00ac0470', '00ac048f']]`
  - `FALL_THROUGH` [`00ac048c`](#insn-00ac048c) → [`00ac0490`](#insn-00ac0490)
- ブロック [`00ac0490`](#insn-00ac0490) 範囲 `[['00ac0490', '00ac049b']]`
  - `CONDITIONAL_JUMP` [`00ac0498`](#insn-00ac0498) → [`00abfd58`](#insn-00abfd58)
  - `FALL_THROUGH` [`00ac0498`](#insn-00ac0498) → [`00ac049c`](#insn-00ac049c)
- ブロック [`00ac049c`](#insn-00ac049c) 範囲 `[['00ac049c', '00ac04ab']]`
  - `CONDITIONAL_JUMP` [`00ac04a8`](#insn-00ac04a8) → [`00abfd40`](#insn-00abfd40)
  - `FALL_THROUGH` [`00ac04a8`](#insn-00ac04a8) → [`00ac04ac`](#insn-00ac04ac)
- ブロック [`00ac04ac`](#insn-00ac04ac) 範囲 `[['00ac04ac', '00ac04bb']]`
  - `CONDITIONAL_JUMP` [`00ac04b8`](#insn-00ac04b8) → [`00abfd40`](#insn-00abfd40)
  - `FALL_THROUGH` [`00ac04b8`](#insn-00ac04b8) → [`00ac04bc`](#insn-00ac04bc)
- ブロック [`00ac04bc`](#insn-00ac04bc) 範囲 `[['00ac04bc', '00ac04d7']]`
  - `UNCONDITIONAL_JUMP` [`00ac04d4`](#insn-00ac04d4) → [`00abfd40`](#insn-00abfd40)
- ブロック [`00ac04d8`](#insn-00ac04d8) 範囲 `[['00ac04d8', '00ac04e7']]`
  - `CONDITIONAL_JUMP` [`00ac04e4`](#insn-00ac04e4) → [`00abfddc`](#insn-00abfddc)
  - `FALL_THROUGH` [`00ac04e4`](#insn-00ac04e4) → [`00ac04e8`](#insn-00ac04e8)
- ブロック [`00ac04e8`](#insn-00ac04e8) 範囲 `[['00ac04e8', '00ac052f']]`
  - `UNCONDITIONAL_JUMP` [`00ac052c`](#insn-00ac052c) → [`00abfddc`](#insn-00abfddc)
- ブロック [`00ac0530`](#insn-00ac0530) 範囲 `[['00ac0530', '00ac053f']]`
  - `CONDITIONAL_JUMP` [`00ac053c`](#insn-00ac053c) → [`00abfed8`](#insn-00abfed8)
  - `FALL_THROUGH` [`00ac053c`](#insn-00ac053c) → [`00ac0540`](#insn-00ac0540)
- ブロック [`00ac0540`](#insn-00ac0540) 範囲 `[['00ac0540', '00ac057b']]`
  - `FALL_THROUGH` [`00ac0578`](#insn-00ac0578) → [`00ac057c`](#insn-00ac057c)
- ブロック [`00ac057c`](#insn-00ac057c) 範囲 `[['00ac057c', '00ac0587']]`
  - `UNCONDITIONAL_JUMP` [`00ac0584`](#insn-00ac0584) → [`00abfed8`](#insn-00abfed8)
- ブロック [`00ac0588`](#insn-00ac0588) 範囲 `[['00ac0588', '00ac0597']]`
  - `CONDITIONAL_JUMP` [`00ac0594`](#insn-00ac0594) → [`00abffd0`](#insn-00abffd0)
  - `FALL_THROUGH` [`00ac0594`](#insn-00ac0594) → [`00ac0598`](#insn-00ac0598)
- ブロック [`00ac0598`](#insn-00ac0598) 範囲 `[['00ac0598', '00ac05df']]`
  - `UNCONDITIONAL_JUMP` [`00ac05dc`](#insn-00ac05dc) → [`00abffd0`](#insn-00abffd0)
- ブロック [`00ac05e0`](#insn-00ac05e0) 範囲 `[['00ac05e0', '00ac05f3']]`
  - `CONDITIONAL_JUMP` [`00ac05f0`](#insn-00ac05f0) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac05f0`](#insn-00ac05f0) → [`00ac05f4`](#insn-00ac05f4)
- ブロック [`00ac05f4`](#insn-00ac05f4) 範囲 `[['00ac05f4', '00ac0613']]`
- ブロック [`00ac0614`](#insn-00ac0614) 範囲 `[['00ac0614', '00ac0627']]`
  - `CONDITIONAL_JUMP` [`00ac0624`](#insn-00ac0624) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac0624`](#insn-00ac0624) → [`00ac0628`](#insn-00ac0628)
- ブロック [`00ac0628`](#insn-00ac0628) 範囲 `[['00ac0628', '00ac0633']]`
- ブロック [`00ac0634`](#insn-00ac0634) 範囲 `[['00ac0634', '00ac0647']]`
  - `CONDITIONAL_JUMP` [`00ac0644`](#insn-00ac0644) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac0644`](#insn-00ac0644) → [`00ac0648`](#insn-00ac0648)
- ブロック [`00ac0648`](#insn-00ac0648) 範囲 `[['00ac0648', '00ac064f']]`
  - `FALL_THROUGH` [`00ac064c`](#insn-00ac064c) → [`00ac0650`](#insn-00ac0650)
- ブロック [`00ac0650`](#insn-00ac0650) 範囲 `[['00ac0650', '00ac0663']]`
  - `CONDITIONAL_JUMP` [`00ac0660`](#insn-00ac0660) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac0660`](#insn-00ac0660) → [`00ac0664`](#insn-00ac0664)
- ブロック [`00ac0664`](#insn-00ac0664) 範囲 `[['00ac0664', '00ac066b']]`
  - `FALL_THROUGH` [`00ac0668`](#insn-00ac0668) → [`00ac066c`](#insn-00ac066c)
- ブロック [`00ac066c`](#insn-00ac066c) 範囲 `[['00ac066c', '00ac067f']]`
  - `CONDITIONAL_JUMP` [`00ac067c`](#insn-00ac067c) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac067c`](#insn-00ac067c) → [`00ac0680`](#insn-00ac0680)
- ブロック [`00ac0680`](#insn-00ac0680) 範囲 `[['00ac0680', '00ac0693']]`
  - `CONDITIONAL_JUMP` [`00ac0690`](#insn-00ac0690) → [`00ac06e0`](#insn-00ac06e0)
  - `FALL_THROUGH` [`00ac0690`](#insn-00ac0690) → [`00ac0694`](#insn-00ac0694)
- ブロック [`00ac0694`](#insn-00ac0694) 範囲 `[['00ac0694', '00ac0697']]`
  - `UNCONDITIONAL_JUMP` [`00ac0694`](#insn-00ac0694) → [`00ac06fc`](#insn-00ac06fc)
- ブロック [`00ac06e0`](#insn-00ac06e0) 範囲 `[['00ac06e0', '00ac06e7']]`
  - `CONDITIONAL_JUMP` [`00ac06e4`](#insn-00ac06e4) → [`00ac071c`](#insn-00ac071c)
  - `FALL_THROUGH` [`00ac06e4`](#insn-00ac06e4) → [`00ac06e8`](#insn-00ac06e8)
- ブロック [`00ac06e8`](#insn-00ac06e8) 範囲 `[['00ac06e8', '00ac06eb']]`
  - `UNCONDITIONAL_JUMP` [`00ac06e8`](#insn-00ac06e8) → [`00ac0778`](#insn-00ac0778)
- ブロック [`00ac06fc`](#insn-00ac06fc) 範囲 `[['00ac06fc', '00ac070b']]`
  - `CONDITIONAL_JUMP` [`00ac0708`](#insn-00ac0708) → [`00ac071c`](#insn-00ac071c)
  - `FALL_THROUGH` [`00ac0708`](#insn-00ac0708) → [`00ac070c`](#insn-00ac070c)
- ブロック [`00ac070c`](#insn-00ac070c) 範囲 `[['00ac070c', '00ac070f']]`
  - `UNCONDITIONAL_JUMP` [`00ac070c`](#insn-00ac070c) → [`00ac0778`](#insn-00ac0778)
- ブロック [`00ac071c`](#insn-00ac071c) 範囲 `[['00ac071c', '00ac0727']]`
  - `UNCONDITIONAL_JUMP` [`00ac0724`](#insn-00ac0724) → [`00ac0778`](#insn-00ac0778)
- ブロック [`00ac0778`](#insn-00ac0778) 範囲 `[['00ac0778', '00ac078b']]`
  - `CONDITIONAL_JUMP` [`00ac0788`](#insn-00ac0788) → [`00ac0794`](#insn-00ac0794)
  - `FALL_THROUGH` [`00ac0788`](#insn-00ac0788) → [`00ac078c`](#insn-00ac078c)
- ブロック [`00ac078c`](#insn-00ac078c) 範囲 `[['00ac078c', '00ac0793']]`
- ブロック [`00ac0794`](#insn-00ac0794) 範囲 `[['00ac0794', '00ac0797']]`

## 命令位置別の参照

- [`00abfae4`](#insn-00abfae4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfae8`](#insn-00abfae8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfaec`](#insn-00abfaec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfaf0`](#insn-00abfaf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfaf4`](#insn-00abfaf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfaf8`](#insn-00abfaf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfb0c`](#insn-00abfb0c) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfb14`](#insn-00abfb14) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfb1c`](#insn-00abfb1c) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfb20`](#insn-00abfb20) → [`00abfb48`](#insn-00abfb48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfb28`](#insn-00abfb28) → `00c67188`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00abfb30`](#insn-00abfb30) → `00c8e628`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00abfb3c`](#insn-00abfb3c) → [`00c59940`](../00c59/00c59940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59940` · 推定シンボル `None` · 推定型 `None`
- [`00abfb44`](#insn-00abfb44) → [`00abfb4c`](#insn-00abfb4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfb4c`](#insn-00abfb4c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfb5c`](#insn-00abfb5c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfb60`](#insn-00abfb60) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfb6c`](#insn-00abfb6c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfb70`](#insn-00abfb70) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfb7c`](#insn-00abfb7c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfb80`](#insn-00abfb80) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfb8c`](#insn-00abfb8c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfb90`](#insn-00abfb90) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfb9c`](#insn-00abfb9c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfba0`](#insn-00abfba0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbac`](#insn-00abfbac) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfbb0`](#insn-00abfbb0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbbc`](#insn-00abfbbc) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfbc0`](#insn-00abfbc0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbcc`](#insn-00abfbcc) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfbd0`](#insn-00abfbd0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbdc`](#insn-00abfbdc) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfbe0`](#insn-00abfbe0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbec`](#insn-00abfbec) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfbf0`](#insn-00abfbf0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfbfc`](#insn-00abfbfc) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc00`](#insn-00abfc00) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc0c`](#insn-00abfc0c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc10`](#insn-00abfc10) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc1c`](#insn-00abfc1c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc20`](#insn-00abfc20) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc2c`](#insn-00abfc2c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc30`](#insn-00abfc30) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc3c`](#insn-00abfc3c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc40`](#insn-00abfc40) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc4c`](#insn-00abfc4c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc50`](#insn-00abfc50) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc5c`](#insn-00abfc5c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc60`](#insn-00abfc60) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc6c`](#insn-00abfc6c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc70`](#insn-00abfc70) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc7c`](#insn-00abfc7c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfc80`](#insn-00abfc80) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abfc8c`](#insn-00abfc8c) → [`008b8cb4`](../008b8/008b8cb4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8cb4` · 推定シンボル `None` · 推定型 `None`
- [`00abfcac`](#insn-00abfcac) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcb4`](#insn-00abfcb4) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcbc`](#insn-00abfcbc) → `Stack[-0x15c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcc8`](#insn-00abfcc8) → `Stack[-0x120]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcd0`](#insn-00abfcd0) → `Stack[-0x140]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcd8`](#insn-00abfcd8) → `002c2330`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfce0`](#insn-00abfce0) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfce4`](#insn-00abfce4) → `00c9c6a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abfce8`](#insn-00abfce8) → `00c9c698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abfcf4`](#insn-00abfcf4) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abfcf4`](#insn-00abfcf4) → `00c8cae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abfcf4`](#insn-00abfcf4) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcf8`](#insn-00abfcf8) → [`00abfd0c`](#insn-00abfd0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcfc`](#insn-00abfcfc) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd08`](#insn-00abfd08) → [`00ac05e0`](#insn-00ac05e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd10`](#insn-00abfd10) → `Stack[-0x158]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd24`](#insn-00abfd24) → `Stack[-0x138]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd2c`](#insn-00abfd2c) → `Stack[-0x15c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd38`](#insn-00abfd38) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd3c`](#insn-00abfd3c) → [`00abfd64`](#insn-00abfd64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd40`](#insn-00abfd40) → `Stack[-0x130]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd48`](#insn-00abfd48) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abfd4c`](#insn-00abfd4c) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00abfd54`](#insn-00abfd54) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abfd60`](#insn-00abfd60) → [`00abfcfc`](#insn-00abfcfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd78`](#insn-00abfd78) → [`00abfcfc`](#insn-00abfcfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd88`](#insn-00abfd88) → [`00ac0634`](#insn-00ac0634) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd98`](#insn-00abfd98) → [`00abfcfc`](#insn-00abfcfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdac`](#insn-00abfdac) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00abfdc0`](#insn-00abfdc0) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdc8`](#insn-00abfdc8) → [`00abfea8`](#insn-00abfea8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdd4`](#insn-00abfdd4) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00abfdd8`](#insn-00abfdd8) → [`00ac04d8`](#insn-00ac04d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfde8`](#insn-00abfde8) → `002bb82e`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfdec`](#insn-00abfdec) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdf0`](#insn-00abfdf0) → `002bb834`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfdf4`](#insn-00abfdf4) → `Stack[-0xd1]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe10`](#insn-00abfe10) → [`00448264`](../00448/00448264.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00448264` · 推定シンボル `None` · 推定型 `None`
- [`00abfe1c`](#insn-00abfe1c) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe20`](#insn-00abfe20) → `002bcad5`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfe28`](#insn-00abfe28) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe2c`](#insn-00abfe2c) → `Stack[-0x120]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe44`](#insn-00abfe44) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfe4c`](#insn-00abfe4c) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00abfe50`](#insn-00abfe50) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe54`](#insn-00abfe54) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe60`](#insn-00abfe60) → [`00abfe74`](#insn-00abfe74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe6c`](#insn-00abfe6c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abfe70`](#insn-00abfe70) → [`00ac0090`](#insn-00ac0090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe74`](#insn-00abfe74) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe78`](#insn-00abfe78) → [`00ac00b0`](#insn-00ac00b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe84`](#insn-00abfe84) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abfe88`](#insn-00abfe88) → [`00ac00b0`](#insn-00ac00b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfea0`](#insn-00abfea0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00abfea4`](#insn-00abfea4) → [`00ac00b0`](#insn-00ac00b0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfeb8`](#insn-00abfeb8) → [`00ac0650`](#insn-00ac0650) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfec0`](#insn-00abfec0) → [`00abe5c4`](../00abe/00abe5c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abe5c4` · 推定シンボル `None` · 推定型 `None`
- [`00abfecc`](#insn-00abfecc) → [`00abffc8`](#insn-00abffc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfed0`](#insn-00abfed0) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00abfed4`](#insn-00abfed4) → [`00ac0530`](#insn-00ac0530) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfee8`](#insn-00abfee8) → `Stack[-0xc9]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfeec`](#insn-00abfeec) → `002b0396`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfef0`](#insn-00abfef0) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfef4`](#insn-00abfef4) → `002b03a4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abff08`](#insn-00abff08) → [`00ac066c`](#insn-00ac066c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff20`](#insn-00abff20) → [`00448264`](../00448/00448264.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00448264` · 推定シンボル `None` · 推定型 `None`
- [`00abff28`](#insn-00abff28) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abff34`](#insn-00abff34) → `Stack[-0x150]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff38`](#insn-00abff38) → `002adfdb`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abff3c`](#insn-00abff3c) → `002adfeb`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abff40`](#insn-00abff40) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff44`](#insn-00abff44) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff64`](#insn-00abff64) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abff6c`](#insn-00abff6c) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00abff70`](#insn-00abff70) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff74`](#insn-00abff74) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff80`](#insn-00abff80) → [`00abff94`](#insn-00abff94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff8c`](#insn-00abff8c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abff90`](#insn-00abff90) → [`00ac02d0`](#insn-00ac02d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff94`](#insn-00abff94) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff98`](#insn-00abff98) → [`00ac02f0`](#insn-00ac02f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffa4`](#insn-00abffa4) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abffa8`](#insn-00abffa8) → [`00ac02f0`](#insn-00ac02f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffc0`](#insn-00abffc0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00abffc4`](#insn-00abffc4) → [`00ac02f0`](#insn-00ac02f0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffc8`](#insn-00abffc8) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00abffcc`](#insn-00abffcc) → [`00ac0588`](#insn-00ac0588) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffd8`](#insn-00abffd8) → `Stack[-0xb5]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffdc`](#insn-00abffdc) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abffe8`](#insn-00abffe8) → `002af208`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abffec`](#insn-00abffec) → `Stack[-0x140]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfff0`](#insn-00abfff0) → `Stack[-0xca]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0008`](#insn-00ac0008) → `002bf779`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00ac000c`](#insn-00ac000c) → `002bf786`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00ac0010`](#insn-00ac0010) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac002c`](#insn-00ac002c) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0034`](#insn-00ac0034) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00ac0038`](#insn-00ac0038) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac003c`](#insn-00ac003c) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0048`](#insn-00ac0048) → [`00ac005c`](#insn-00ac005c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0054`](#insn-00ac0054) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00ac0058`](#insn-00ac0058) → [`00ac028c`](#insn-00ac028c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac005c`](#insn-00ac005c) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0060`](#insn-00ac0060) → [`00ac02ac`](#insn-00ac02ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac006c`](#insn-00ac006c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00ac0070`](#insn-00ac0070) → [`00ac02ac`](#insn-00ac02ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0088`](#insn-00ac0088) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ac008c`](#insn-00ac008c) → [`00ac02ac`](#insn-00ac02ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00a4`](#insn-00ac00a4) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ac00a8`](#insn-00ac00a8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00ac`](#insn-00ac00ac) → [`00abfe7c`](#insn-00abfe7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00b0`](#insn-00ac00b0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00b4`](#insn-00ac00b4) → [`00ac0104`](#insn-00ac0104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00b8`](#insn-00ac00b8) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00bc`](#insn-00ac00bc) → [`00ac0114`](#insn-00ac0114) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00c0`](#insn-00ac00c0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00c4`](#insn-00ac00c4) → [`00ac00d0`](#insn-00ac00d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00c8`](#insn-00ac00c8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00cc`](#insn-00ac00cc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac00d0`](#insn-00ac00d0) → `Stack[-0x118]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00d8`](#insn-00ac00d8) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00e0`](#insn-00ac00e0) → [`00ac00ec`](#insn-00ac00ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00e8`](#insn-00ac00e8) → [`00ac0128`](#insn-00ac0128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00f4`](#insn-00ac00f4) → [`00ac00e4`](#insn-00ac00e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac00f8`](#insn-00ac00f8) → [`00ac0130`](#insn-00ac0130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0100`](#insn-00ac0100) → [`00ac00e4`](#insn-00ac00e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0104`](#insn-00ac0104) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0108`](#insn-00ac0108) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac010c`](#insn-00ac010c) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0110`](#insn-00ac0110) → [`00ac00c0`](#insn-00ac00c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0114`](#insn-00ac0114) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0118`](#insn-00ac0118) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac011c`](#insn-00ac011c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0120`](#insn-00ac0120) → [`00ac00c8`](#insn-00ac00c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0124`](#insn-00ac0124) → [`00ac00d0`](#insn-00ac00d0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac012c`](#insn-00ac012c) → [`00ac017c`](#insn-00ac017c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0134`](#insn-00ac0134) → [`00ac0140`](#insn-00ac0140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac013c`](#insn-00ac013c) → [`00ac0614`](#insn-00ac0614) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0148`](#insn-00ac0148) → [`00ac0138`](#insn-00ac0138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac014c`](#insn-00ac014c) → [`00ac015c`](#insn-00ac015c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0154`](#insn-00ac0154) → [`00ac0140`](#insn-00ac0140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0158`](#insn-00ac0158) → [`00ac0614`](#insn-00ac0614) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0168`](#insn-00ac0168) → [`00ac017c`](#insn-00ac017c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac016c`](#insn-00ac016c) → [`00ac01c0`](#insn-00ac01c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0178`](#insn-00ac0178) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0184`](#insn-00ac0184) → [`00ac0174`](#insn-00ac0174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0188`](#insn-00ac0188) → [`00ac0170`](#insn-00ac0170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0190`](#insn-00ac0190) → [`00ac019c`](#insn-00ac019c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0198`](#insn-00ac0198) → [`00ac0614`](#insn-00ac0614) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01a4`](#insn-00ac01a4) → [`00ac0194`](#insn-00ac0194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01a8`](#insn-00ac01a8) → [`00ac01e4`](#insn-00ac01e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01b0`](#insn-00ac01b0) → [`00ac019c`](#insn-00ac019c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01b4`](#insn-00ac01b4) → [`00ac0614`](#insn-00ac0614) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01bc`](#insn-00ac01bc) → [`00ac0338`](#insn-00ac0338) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01cc`](#insn-00ac01cc) → [`00ac01b8`](#insn-00ac01b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01d0`](#insn-00ac01d0) → [`00ac038c`](#insn-00ac038c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01d8`](#insn-00ac01d8) → [`00ac01c0`](#insn-00ac01c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01e0`](#insn-00ac01e0) → [`00ac033c`](#insn-00ac033c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01ec`](#insn-00ac01ec) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac01f0`](#insn-00ac01f0) → `Stack[-0x118]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac020c`](#insn-00ac020c) → [`00ac01f8`](#insn-00ac01f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0210`](#insn-00ac0210) → `Stack[-0x118]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0218`](#insn-00ac0218) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0224`](#insn-00ac0224) → `Stack[-0x118]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac022c`](#insn-00ac022c) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0234`](#insn-00ac0234) → [`00ac0248`](#insn-00ac0248) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0240`](#insn-00ac0240) → [`00ac0238`](#insn-00ac0238) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0244`](#insn-00ac0244) → [`00ac025c`](#insn-00ac025c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0258`](#insn-00ac0258) → [`00ac0248`](#insn-00ac0248) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0264`](#insn-00ac0264) → [`00ac026c`](#insn-00ac026c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac027c`](#insn-00ac027c) → [`00494980`](../00494/00494980.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00494980` · 推定シンボル `None` · 推定型 `None`
- [`00ac0284`](#insn-00ac0284) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0288`](#insn-00ac0288) → [`00ac0398`](#insn-00ac0398) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02a0`](#insn-00ac02a0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ac02a4`](#insn-00ac02a4) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02a8`](#insn-00ac02a8) → [`00ac0064`](#insn-00ac0064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02ac`](#insn-00ac02ac) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02b0`](#insn-00ac02b0) → [`00ac02bc`](#insn-00ac02bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02b4`](#insn-00ac02b4) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02b8`](#insn-00ac02b8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac02bc`](#insn-00ac02bc) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02c0`](#insn-00ac02c0) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02c4`](#insn-00ac02c4) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02c8`](#insn-00ac02c8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac02cc`](#insn-00ac02cc) → [`00ac0398`](#insn-00ac0398) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02e4`](#insn-00ac02e4) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ac02e8`](#insn-00ac02e8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02ec`](#insn-00ac02ec) → [`00abff9c`](#insn-00abff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02f0`](#insn-00ac02f0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02f4`](#insn-00ac02f4) → [`00ac030c`](#insn-00ac030c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02f8`](#insn-00ac02f8) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac02fc`](#insn-00ac02fc) → [`00ac031c`](#insn-00ac031c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0300`](#insn-00ac0300) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0304`](#insn-00ac0304) → [`00ac032c`](#insn-00ac032c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0308`](#insn-00ac0308) → [`00ac0398`](#insn-00ac0398) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac030c`](#insn-00ac030c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0310`](#insn-00ac0310) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0314`](#insn-00ac0314) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0318`](#insn-00ac0318) → [`00ac0300`](#insn-00ac0300) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac031c`](#insn-00ac031c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0320`](#insn-00ac0320) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0324`](#insn-00ac0324) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0328`](#insn-00ac0328) → [`00ac0398`](#insn-00ac0398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac032c`](#insn-00ac032c) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0330`](#insn-00ac0330) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0334`](#insn-00ac0334) → [`00ac0398`](#insn-00ac0398) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0340`](#insn-00ac0340) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0364`](#insn-00ac0364) → [`00ac0370`](#insn-00ac0370) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0374`](#insn-00ac0374) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00ac0388`](#insn-00ac0388) → [`00ac0390`](#insn-00ac0390) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0398`](#insn-00ac0398) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00ac039c`](#insn-00ac039c) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00ac03cc`](#insn-00ac03cc) → [`00a47cac`](../00a47/00a47cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47cac` · 推定シンボル `None` · 推定型 `None`
- [`00ac03d0`](#insn-00ac03d0) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac03e4`](#insn-00ac03e4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00ac03e8`](#insn-00ac03e8) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac03ec`](#insn-00ac03ec) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac03f0`](#insn-00ac03f0) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac03f4`](#insn-00ac03f4) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0400`](#insn-00ac0400) → `00c8e650`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00ac0400`](#insn-00ac0400) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0408`](#insn-00ac0408) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac040c`](#insn-00ac040c) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0430`](#insn-00ac0430) → [`008b8358`](../008b8/008b8358.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8358` · 推定シンボル `None` · 推定型 `None`
- [`00ac0434`](#insn-00ac0434) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0440`](#insn-00ac0440) → [`00ac0450`](#insn-00ac0450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0444`](#insn-00ac0444) → [`00ac0464`](#insn-00ac0464) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac044c`](#insn-00ac044c) → [`00ac0458`](#insn-00ac0458) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0458`](#insn-00ac0458) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac045c`](#insn-00ac045c) → `00c8e670`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ac045c`](#insn-00ac045c) → `00c8e678`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00ac0460`](#insn-00ac0460) → [`00ac3020`](../00ac3/00ac3020.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00ac3020` · 推定シンボル `None` · 推定型 `None`
- [`00ac0460`](#insn-00ac0460) → [`00ac3024`](../00ac3/00ac3024.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00ac3024` · 推定シンボル `None` · 推定型 `None`
- [`00ac0464`](#insn-00ac0464) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0468`](#insn-00ac0468) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac046c`](#insn-00ac046c) → [`00ac0490`](#insn-00ac0490) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0478`](#insn-00ac0478) → `00c9c698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ac0480`](#insn-00ac0480) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00ac0484`](#insn-00ac0484) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00ac048c`](#insn-00ac048c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0490`](#insn-00ac0490) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0494`](#insn-00ac0494) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0498`](#insn-00ac0498) → [`00abfd58`](#insn-00abfd58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04a0`](#insn-00ac04a0) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04a4`](#insn-00ac04a4) → `00c8cae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00ac04a8`](#insn-00ac04a8) → [`00abfd40`](#insn-00abfd40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04b4`](#insn-00ac04b4) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00ac04b8`](#insn-00ac04b8) → [`00abfd40`](#insn-00abfd40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04d0`](#insn-00ac04d0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ac04d4`](#insn-00ac04d4) → [`00abfd40`](#insn-00abfd40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04dc`](#insn-00ac04dc) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac04e0`](#insn-00ac04e0) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00ac04e4`](#insn-00ac04e4) → [`00abfddc`](#insn-00abfddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac04ec`](#insn-00ac04ec) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac04f4`](#insn-00ac04f4) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00ac0500`](#insn-00ac0500) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ac0504`](#insn-00ac0504) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0508`](#insn-00ac0508) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0508`](#insn-00ac0508) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0510`](#insn-00ac0510) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0510`](#insn-00ac0510) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0514`](#insn-00ac0514) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0518`](#insn-00ac0518) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0518`](#insn-00ac0518) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0518`](#insn-00ac0518) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac051c`](#insn-00ac051c) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00ac0524`](#insn-00ac0524) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac0528`](#insn-00ac0528) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00ac052c`](#insn-00ac052c) → [`00abfddc`](#insn-00abfddc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0534`](#insn-00ac0534) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac0538`](#insn-00ac0538) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00ac053c`](#insn-00ac053c) → [`00abfed8`](#insn-00abfed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0544`](#insn-00ac0544) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac054c`](#insn-00ac054c) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00ac0558`](#insn-00ac0558) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ac055c`](#insn-00ac055c) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0560`](#insn-00ac0560) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0560`](#insn-00ac0560) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0568`](#insn-00ac0568) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0568`](#insn-00ac0568) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac056c`](#insn-00ac056c) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0570`](#insn-00ac0570) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0570`](#insn-00ac0570) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0570`](#insn-00ac0570) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac0574`](#insn-00ac0574) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00ac057c`](#insn-00ac057c) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac0580`](#insn-00ac0580) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0584`](#insn-00ac0584) → [`00abfed8`](#insn-00abfed8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac058c`](#insn-00ac058c) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac0590`](#insn-00ac0590) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00ac0594`](#insn-00ac0594) → [`00abffd0`](#insn-00abffd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac059c`](#insn-00ac059c) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05a4`](#insn-00ac05a4) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00ac05b0`](#insn-00ac05b0) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ac05b4`](#insn-00ac05b4) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05b8`](#insn-00ac05b8) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05b8`](#insn-00ac05b8) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c0`](#insn-00ac05c0) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c0`](#insn-00ac05c0) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c4`](#insn-00ac05c4) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c8`](#insn-00ac05c8) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c8`](#insn-00ac05c8) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05c8`](#insn-00ac05c8) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00ac05cc`](#insn-00ac05cc) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00ac05d4`](#insn-00ac05d4) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00ac05d8`](#insn-00ac05d8) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00ac05dc`](#insn-00ac05dc) → [`00abffd0`](#insn-00abffd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05e0`](#insn-00ac05e0) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05e8`](#insn-00ac05e8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05f0`](#insn-00ac05f0) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05f4`](#insn-00ac05f4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05f8`](#insn-00ac05f8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac05fc`](#insn-00ac05fc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0600`](#insn-00ac0600) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0604`](#insn-00ac0604) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0608`](#insn-00ac0608) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0614`](#insn-00ac0614) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac061c`](#insn-00ac061c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0624`](#insn-00ac0624) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac062c`](#insn-00ac062c) → `002a01b0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00ac0630`](#insn-00ac0630) → [`00442ca0`](../00442/00442ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00442ca0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0634`](#insn-00ac0634) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac063c`](#insn-00ac063c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0644`](#insn-00ac0644) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac064c`](#insn-00ac064c) → [`00ac2fb8`](../00ac2/00ac2fb8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac2fb8` · 推定シンボル `None` · 推定型 `None`
- [`00ac0650`](#insn-00ac0650) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0658`](#insn-00ac0658) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0660`](#insn-00ac0660) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0668`](#insn-00ac0668) → [`00ac22cc`](../00ac2/00ac22cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22cc` · 推定シンボル `None` · 推定型 `None`
- [`00ac066c`](#insn-00ac066c) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0674`](#insn-00ac0674) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac067c`](#insn-00ac067c) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0684`](#insn-00ac0684) → [`00ac22cc`](../00ac2/00ac22cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22cc` · 推定シンボル `None` · 推定型 `None`
- [`00ac068c`](#insn-00ac068c) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0690`](#insn-00ac0690) → [`00ac06e0`](#insn-00ac06e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0694`](#insn-00ac0694) → [`00ac06fc`](#insn-00ac06fc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac06e0`](#insn-00ac06e0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac06e4`](#insn-00ac06e4) → [`00ac071c`](#insn-00ac071c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac06e8`](#insn-00ac06e8) → [`00ac0778`](#insn-00ac0778) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac06fc`](#insn-00ac06fc) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0700`](#insn-00ac0700) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0704`](#insn-00ac0704) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0708`](#insn-00ac0708) → [`00ac071c`](#insn-00ac071c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac070c`](#insn-00ac070c) → [`00ac0778`](#insn-00ac0778) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac071c`](#insn-00ac071c) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0720`](#insn-00ac0720) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0724`](#insn-00ac0724) → [`00ac0778`](#insn-00ac0778) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0778`](#insn-00ac0778) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0780`](#insn-00ac0780) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0788`](#insn-00ac0788) → [`00ac0794`](#insn-00ac0794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0790`](#insn-00ac0790) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`
- [`00ac0794`](#insn-00ac0794) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abfae4`](#insn-00abfae4)

~~~json
{
  "source": "00abfae4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfae8`](#insn-00abfae8)

~~~json
{
  "source": "00abfae8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfaec`](#insn-00abfaec)

~~~json
{
  "source": "00abfaec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfaf0`](#insn-00abfaf0)

~~~json
{
  "source": "00abfaf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfaf4`](#insn-00abfaf4)

~~~json
{
  "source": "00abfaf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfaf8`](#insn-00abfaf8)

~~~json
{
  "source": "00abfaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfb0c`](#insn-00abfb0c)

~~~json
{
  "source": "00abfb0c",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfb14`](#insn-00abfb14)

~~~json
{
  "source": "00abfb14",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfb1c`](#insn-00abfb1c)

~~~json
{
  "source": "00abfb1c",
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
- 参照命令 [`00abfb20`](#insn-00abfb20)

~~~json
{
  "source": "00abfb20",
  "target": "00abfb48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfb28`](#insn-00abfb28)

~~~json
{
  "source": "00abfb28",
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
- 参照命令 [`00abfb30`](#insn-00abfb30)

~~~json
{
  "source": "00abfb30",
  "target": "00c8e628",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e628",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfb3c`](#insn-00abfb3c)

~~~json
{
  "source": "00abfb3c",
  "target": "00c59940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb44`](#insn-00abfb44)

~~~json
{
  "source": "00abfb44",
  "target": "00abfb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfb4c`](#insn-00abfb4c)

~~~json
{
  "source": "00abfb4c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb5c`](#insn-00abfb5c)

~~~json
{
  "source": "00abfb5c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb60`](#insn-00abfb60)

~~~json
{
  "source": "00abfb60",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb6c`](#insn-00abfb6c)

~~~json
{
  "source": "00abfb6c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb70`](#insn-00abfb70)

~~~json
{
  "source": "00abfb70",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb7c`](#insn-00abfb7c)

~~~json
{
  "source": "00abfb7c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb80`](#insn-00abfb80)

~~~json
{
  "source": "00abfb80",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb8c`](#insn-00abfb8c)

~~~json
{
  "source": "00abfb8c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb90`](#insn-00abfb90)

~~~json
{
  "source": "00abfb90",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfb9c`](#insn-00abfb9c)

~~~json
{
  "source": "00abfb9c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfba0`](#insn-00abfba0)

~~~json
{
  "source": "00abfba0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbac`](#insn-00abfbac)

~~~json
{
  "source": "00abfbac",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbb0`](#insn-00abfbb0)

~~~json
{
  "source": "00abfbb0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbbc`](#insn-00abfbbc)

~~~json
{
  "source": "00abfbbc",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbc0`](#insn-00abfbc0)

~~~json
{
  "source": "00abfbc0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbcc`](#insn-00abfbcc)

~~~json
{
  "source": "00abfbcc",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbd0`](#insn-00abfbd0)

~~~json
{
  "source": "00abfbd0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbdc`](#insn-00abfbdc)

~~~json
{
  "source": "00abfbdc",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbe0`](#insn-00abfbe0)

~~~json
{
  "source": "00abfbe0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbec`](#insn-00abfbec)

~~~json
{
  "source": "00abfbec",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbf0`](#insn-00abfbf0)

~~~json
{
  "source": "00abfbf0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfbfc`](#insn-00abfbfc)

~~~json
{
  "source": "00abfbfc",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc00`](#insn-00abfc00)

~~~json
{
  "source": "00abfc00",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc0c`](#insn-00abfc0c)

~~~json
{
  "source": "00abfc0c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc10`](#insn-00abfc10)

~~~json
{
  "source": "00abfc10",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc1c`](#insn-00abfc1c)

~~~json
{
  "source": "00abfc1c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc20`](#insn-00abfc20)

~~~json
{
  "source": "00abfc20",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc2c`](#insn-00abfc2c)

~~~json
{
  "source": "00abfc2c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc30`](#insn-00abfc30)

~~~json
{
  "source": "00abfc30",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc3c`](#insn-00abfc3c)

~~~json
{
  "source": "00abfc3c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc40`](#insn-00abfc40)

~~~json
{
  "source": "00abfc40",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc4c`](#insn-00abfc4c)

~~~json
{
  "source": "00abfc4c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc50`](#insn-00abfc50)

~~~json
{
  "source": "00abfc50",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc5c`](#insn-00abfc5c)

~~~json
{
  "source": "00abfc5c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc60`](#insn-00abfc60)

~~~json
{
  "source": "00abfc60",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc6c`](#insn-00abfc6c)

~~~json
{
  "source": "00abfc6c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc70`](#insn-00abfc70)

~~~json
{
  "source": "00abfc70",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc7c`](#insn-00abfc7c)

~~~json
{
  "source": "00abfc7c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc80`](#insn-00abfc80)

~~~json
{
  "source": "00abfc80",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfc8c`](#insn-00abfc8c)

~~~json
{
  "source": "00abfc8c",
  "target": "008b8cb4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfcac`](#insn-00abfcac)

~~~json
{
  "source": "00abfcac",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcb4`](#insn-00abfcb4)

~~~json
{
  "source": "00abfcb4",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcbc`](#insn-00abfcbc)

~~~json
{
  "source": "00abfcbc",
  "target": "Stack[-0x15c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcc8`](#insn-00abfcc8)

~~~json
{
  "source": "00abfcc8",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcd0`](#insn-00abfcd0)

~~~json
{
  "source": "00abfcd0",
  "target": "Stack[-0x140]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcd8`](#insn-00abfcd8)

~~~json
{
  "source": "00abfcd8",
  "target": "002c2330",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfce0`](#insn-00abfce0)

~~~json
{
  "source": "00abfce0",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfce4`](#insn-00abfce4)

~~~json
{
  "source": "00abfce4",
  "target": "00c9c6a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c6a0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfce8`](#insn-00abfce8)

~~~json
{
  "source": "00abfce8",
  "target": "00c9c698",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c698",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfcf4`](#insn-00abfcf4)

~~~json
{
  "source": "00abfcf4",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfcf4`](#insn-00abfcf4)

~~~json
{
  "source": "00abfcf4",
  "target": "00c8cae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8cae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfcf4`](#insn-00abfcf4)

~~~json
{
  "source": "00abfcf4",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcf8`](#insn-00abfcf8)

~~~json
{
  "source": "00abfcf8",
  "target": "00abfd0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcfc`](#insn-00abfcfc)

~~~json
{
  "source": "00abfcfc",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd08`](#insn-00abfd08)

~~~json
{
  "source": "00abfd08",
  "target": "00ac05e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd10`](#insn-00abfd10)

~~~json
{
  "source": "00abfd10",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd24`](#insn-00abfd24)

~~~json
{
  "source": "00abfd24",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd2c`](#insn-00abfd2c)

~~~json
{
  "source": "00abfd2c",
  "target": "Stack[-0x15c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd38`](#insn-00abfd38)

~~~json
{
  "source": "00abfd38",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd3c`](#insn-00abfd3c)

~~~json
{
  "source": "00abfd3c",
  "target": "00abfd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd40`](#insn-00abfd40)

~~~json
{
  "source": "00abfd40",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd48`](#insn-00abfd48)

~~~json
{
  "source": "00abfd48",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abfd4c`](#insn-00abfd4c)

~~~json
{
  "source": "00abfd4c",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd54`](#insn-00abfd54)

~~~json
{
  "source": "00abfd54",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd60`](#insn-00abfd60)

~~~json
{
  "source": "00abfd60",
  "target": "00abfcfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd78`](#insn-00abfd78)

~~~json
{
  "source": "00abfd78",
  "target": "00abfcfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd88`](#insn-00abfd88)

~~~json
{
  "source": "00abfd88",
  "target": "00ac0634",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd98`](#insn-00abfd98)

~~~json
{
  "source": "00abfd98",
  "target": "00abfcfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdac`](#insn-00abfdac)

~~~json
{
  "source": "00abfdac",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfdc0`](#insn-00abfdc0)

~~~json
{
  "source": "00abfdc0",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdc8`](#insn-00abfdc8)

~~~json
{
  "source": "00abfdc8",
  "target": "00abfea8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdd4`](#insn-00abfdd4)

~~~json
{
  "source": "00abfdd4",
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
- 参照命令 [`00abfdd8`](#insn-00abfdd8)

~~~json
{
  "source": "00abfdd8",
  "target": "00ac04d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfde8`](#insn-00abfde8)

~~~json
{
  "source": "00abfde8",
  "target": "002bb82e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bb82e",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "6d6564616c5f253033642e706e6700",
  "capture_start": "002bb82e",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abfdec`](#insn-00abfdec)

~~~json
{
  "source": "00abfdec",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdf0`](#insn-00abfdf0)

~~~json
{
  "source": "00abfdf0",
  "target": "002bb834",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bb82e",
  "offset": 6,
  "size": 15,
  "datatype": "string",
  "bytes": "6d6564616c5f253033642e706e6700",
  "capture_start": "002bb82e",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abfdf4`](#insn-00abfdf4)

~~~json
{
  "source": "00abfdf4",
  "target": "Stack[-0xd1]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe10`](#insn-00abfe10)

~~~json
{
  "source": "00abfe10",
  "target": "00448264",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe1c`](#insn-00abfe1c)

~~~json
{
  "source": "00abfe1c",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe20`](#insn-00abfe20)

~~~json
{
  "source": "00abfe20",
  "target": "002bcad5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcad5",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "6d6564616c5f3030312e696d6763757400",
  "capture_start": "002bcad5",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abfe28`](#insn-00abfe28)

~~~json
{
  "source": "00abfe28",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe2c`](#insn-00abfe2c)

~~~json
{
  "source": "00abfe2c",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe44`](#insn-00abfe44)

~~~json
{
  "source": "00abfe44",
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
- 参照命令 [`00abfe4c`](#insn-00abfe4c)

~~~json
{
  "source": "00abfe4c",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe50`](#insn-00abfe50)

~~~json
{
  "source": "00abfe50",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe54`](#insn-00abfe54)

~~~json
{
  "source": "00abfe54",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe60`](#insn-00abfe60)

~~~json
{
  "source": "00abfe60",
  "target": "00abfe74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe6c`](#insn-00abfe6c)

~~~json
{
  "source": "00abfe6c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe70`](#insn-00abfe70)

~~~json
{
  "source": "00abfe70",
  "target": "00ac0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe74`](#insn-00abfe74)

~~~json
{
  "source": "00abfe74",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe78`](#insn-00abfe78)

~~~json
{
  "source": "00abfe78",
  "target": "00ac00b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe84`](#insn-00abfe84)

~~~json
{
  "source": "00abfe84",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe88`](#insn-00abfe88)

~~~json
{
  "source": "00abfe88",
  "target": "00ac00b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfea0`](#insn-00abfea0)

~~~json
{
  "source": "00abfea0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfea4`](#insn-00abfea4)

~~~json
{
  "source": "00abfea4",
  "target": "00ac00b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfeb8`](#insn-00abfeb8)

~~~json
{
  "source": "00abfeb8",
  "target": "00ac0650",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfec0`](#insn-00abfec0)

~~~json
{
  "source": "00abfec0",
  "target": "00abe5c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfecc`](#insn-00abfecc)

~~~json
{
  "source": "00abfecc",
  "target": "00abffc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfed0`](#insn-00abfed0)

~~~json
{
  "source": "00abfed0",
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
- 参照命令 [`00abfed4`](#insn-00abfed4)

~~~json
{
  "source": "00abfed4",
  "target": "00ac0530",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfee8`](#insn-00abfee8)

~~~json
{
  "source": "00abfee8",
  "target": "Stack[-0xc9]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfeec`](#insn-00abfeec)

~~~json
{
  "source": "00abfeec",
  "target": "002b0396",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b0396",
  "offset": 0,
  "size": 23,
  "datatype": "string",
  "bytes": "6d6564616c5f756e6b6e6f776e5f253033642e706e6700",
  "capture_start": "002b0396",
  "capture_bytes": 23,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abfef0`](#insn-00abfef0)

~~~json
{
  "source": "00abfef0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfef4`](#insn-00abfef4)

~~~json
{
  "source": "00abfef4",
  "target": "002b03a4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b0396",
  "offset": 14,
  "size": 23,
  "datatype": "string",
  "bytes": "6d6564616c5f756e6b6e6f776e5f253033642e706e6700",
  "capture_start": "002b0396",
  "capture_bytes": 23,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abff08`](#insn-00abff08)

~~~json
{
  "source": "00abff08",
  "target": "00ac066c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff20`](#insn-00abff20)

~~~json
{
  "source": "00abff20",
  "target": "00448264",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abff28`](#insn-00abff28)

~~~json
{
  "source": "00abff28",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abff34`](#insn-00abff34)

~~~json
{
  "source": "00abff34",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff38`](#insn-00abff38)

~~~json
{
  "source": "00abff38",
  "target": "002adfdb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002adfdb",
  "offset": 0,
  "size": 25,
  "datatype": "string",
  "bytes": "6d6564616c5f756e6b6e6f776e5f3030302e696d6763757400",
  "capture_start": "002adfdb",
  "capture_bytes": 25,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abff3c`](#insn-00abff3c)

~~~json
{
  "source": "00abff3c",
  "target": "002adfeb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002adfdb",
  "offset": 16,
  "size": 25,
  "datatype": "string",
  "bytes": "6d6564616c5f756e6b6e6f776e5f3030302e696d6763757400",
  "capture_start": "002adfdb",
  "capture_bytes": 25,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abff40`](#insn-00abff40)

~~~json
{
  "source": "00abff40",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff44`](#insn-00abff44)

~~~json
{
  "source": "00abff44",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff64`](#insn-00abff64)

~~~json
{
  "source": "00abff64",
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
- 参照命令 [`00abff6c`](#insn-00abff6c)

~~~json
{
  "source": "00abff6c",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abff70`](#insn-00abff70)

~~~json
{
  "source": "00abff70",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff74`](#insn-00abff74)

~~~json
{
  "source": "00abff74",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff80`](#insn-00abff80)

~~~json
{
  "source": "00abff80",
  "target": "00abff94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff8c`](#insn-00abff8c)

~~~json
{
  "source": "00abff8c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abff90`](#insn-00abff90)

~~~json
{
  "source": "00abff90",
  "target": "00ac02d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff94`](#insn-00abff94)

~~~json
{
  "source": "00abff94",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff98`](#insn-00abff98)

~~~json
{
  "source": "00abff98",
  "target": "00ac02f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffa4`](#insn-00abffa4)

~~~json
{
  "source": "00abffa4",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abffa8`](#insn-00abffa8)

~~~json
{
  "source": "00abffa8",
  "target": "00ac02f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffc0`](#insn-00abffc0)

~~~json
{
  "source": "00abffc0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abffc4`](#insn-00abffc4)

~~~json
{
  "source": "00abffc4",
  "target": "00ac02f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffc8`](#insn-00abffc8)

~~~json
{
  "source": "00abffc8",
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
- 参照命令 [`00abffcc`](#insn-00abffcc)

~~~json
{
  "source": "00abffcc",
  "target": "00ac0588",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffd8`](#insn-00abffd8)

~~~json
{
  "source": "00abffd8",
  "target": "Stack[-0xb5]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffdc`](#insn-00abffdc)

~~~json
{
  "source": "00abffdc",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abffe8`](#insn-00abffe8)

~~~json
{
  "source": "00abffe8",
  "target": "002af208",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af208",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "6d6564616c5f6c6f73745f3030302e706e6700",
  "capture_start": "002af208",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abffec`](#insn-00abffec)

~~~json
{
  "source": "00abffec",
  "target": "Stack[-0x140]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfff0`](#insn-00abfff0)

~~~json
{
  "source": "00abfff0",
  "target": "Stack[-0xca]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0008`](#insn-00ac0008)

~~~json
{
  "source": "00ac0008",
  "target": "002bf779",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf779",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "6d6564616c5f6c6f73745f3030302e696d6763757400",
  "capture_start": "002bf779",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ac000c`](#insn-00ac000c)

~~~json
{
  "source": "00ac000c",
  "target": "002bf786",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf779",
  "offset": 13,
  "size": 22,
  "datatype": "string",
  "bytes": "6d6564616c5f6c6f73745f3030302e696d6763757400",
  "capture_start": "002bf779",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ac0010`](#insn-00ac0010)

~~~json
{
  "source": "00ac0010",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac002c`](#insn-00ac002c)

~~~json
{
  "source": "00ac002c",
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
- 参照命令 [`00ac0034`](#insn-00ac0034)

~~~json
{
  "source": "00ac0034",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0038`](#insn-00ac0038)

~~~json
{
  "source": "00ac0038",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac003c`](#insn-00ac003c)

~~~json
{
  "source": "00ac003c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0048`](#insn-00ac0048)

~~~json
{
  "source": "00ac0048",
  "target": "00ac005c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0054`](#insn-00ac0054)

~~~json
{
  "source": "00ac0054",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0058`](#insn-00ac0058)

~~~json
{
  "source": "00ac0058",
  "target": "00ac028c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac005c`](#insn-00ac005c)

~~~json
{
  "source": "00ac005c",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0060`](#insn-00ac0060)

~~~json
{
  "source": "00ac0060",
  "target": "00ac02ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac006c`](#insn-00ac006c)

~~~json
{
  "source": "00ac006c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0070`](#insn-00ac0070)

~~~json
{
  "source": "00ac0070",
  "target": "00ac02ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0088`](#insn-00ac0088)

~~~json
{
  "source": "00ac0088",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac008c`](#insn-00ac008c)

~~~json
{
  "source": "00ac008c",
  "target": "00ac02ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00a4`](#insn-00ac00a4)

~~~json
{
  "source": "00ac00a4",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac00a8`](#insn-00ac00a8)

~~~json
{
  "source": "00ac00a8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00ac`](#insn-00ac00ac)

~~~json
{
  "source": "00ac00ac",
  "target": "00abfe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00b0`](#insn-00ac00b0)

~~~json
{
  "source": "00ac00b0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00b4`](#insn-00ac00b4)

~~~json
{
  "source": "00ac00b4",
  "target": "00ac0104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00b8`](#insn-00ac00b8)

~~~json
{
  "source": "00ac00b8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00bc`](#insn-00ac00bc)

~~~json
{
  "source": "00ac00bc",
  "target": "00ac0114",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00c0`](#insn-00ac00c0)

~~~json
{
  "source": "00ac00c0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00c4`](#insn-00ac00c4)

~~~json
{
  "source": "00ac00c4",
  "target": "00ac00d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00c8`](#insn-00ac00c8)

~~~json
{
  "source": "00ac00c8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00cc`](#insn-00ac00cc)

~~~json
{
  "source": "00ac00cc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac00d0`](#insn-00ac00d0)

~~~json
{
  "source": "00ac00d0",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00d8`](#insn-00ac00d8)

~~~json
{
  "source": "00ac00d8",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00e0`](#insn-00ac00e0)

~~~json
{
  "source": "00ac00e0",
  "target": "00ac00ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00e8`](#insn-00ac00e8)

~~~json
{
  "source": "00ac00e8",
  "target": "00ac0128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00f4`](#insn-00ac00f4)

~~~json
{
  "source": "00ac00f4",
  "target": "00ac00e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac00f8`](#insn-00ac00f8)

~~~json
{
  "source": "00ac00f8",
  "target": "00ac0130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0100`](#insn-00ac0100)

~~~json
{
  "source": "00ac0100",
  "target": "00ac00e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0104`](#insn-00ac0104)

~~~json
{
  "source": "00ac0104",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0108`](#insn-00ac0108)

~~~json
{
  "source": "00ac0108",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac010c`](#insn-00ac010c)

~~~json
{
  "source": "00ac010c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0110`](#insn-00ac0110)

~~~json
{
  "source": "00ac0110",
  "target": "00ac00c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0114`](#insn-00ac0114)

~~~json
{
  "source": "00ac0114",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0118`](#insn-00ac0118)

~~~json
{
  "source": "00ac0118",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac011c`](#insn-00ac011c)

~~~json
{
  "source": "00ac011c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0120`](#insn-00ac0120)

~~~json
{
  "source": "00ac0120",
  "target": "00ac00c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0124`](#insn-00ac0124)

~~~json
{
  "source": "00ac0124",
  "target": "00ac00d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac012c`](#insn-00ac012c)

~~~json
{
  "source": "00ac012c",
  "target": "00ac017c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0134`](#insn-00ac0134)

~~~json
{
  "source": "00ac0134",
  "target": "00ac0140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac013c`](#insn-00ac013c)

~~~json
{
  "source": "00ac013c",
  "target": "00ac0614",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0148`](#insn-00ac0148)

~~~json
{
  "source": "00ac0148",
  "target": "00ac0138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac014c`](#insn-00ac014c)

~~~json
{
  "source": "00ac014c",
  "target": "00ac015c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0154`](#insn-00ac0154)

~~~json
{
  "source": "00ac0154",
  "target": "00ac0140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0158`](#insn-00ac0158)

~~~json
{
  "source": "00ac0158",
  "target": "00ac0614",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0168`](#insn-00ac0168)

~~~json
{
  "source": "00ac0168",
  "target": "00ac017c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac016c`](#insn-00ac016c)

~~~json
{
  "source": "00ac016c",
  "target": "00ac01c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0178`](#insn-00ac0178)

~~~json
{
  "source": "00ac0178",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0184`](#insn-00ac0184)

~~~json
{
  "source": "00ac0184",
  "target": "00ac0174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0188`](#insn-00ac0188)

~~~json
{
  "source": "00ac0188",
  "target": "00ac0170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0190`](#insn-00ac0190)

~~~json
{
  "source": "00ac0190",
  "target": "00ac019c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0198`](#insn-00ac0198)

~~~json
{
  "source": "00ac0198",
  "target": "00ac0614",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01a4`](#insn-00ac01a4)

~~~json
{
  "source": "00ac01a4",
  "target": "00ac0194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01a8`](#insn-00ac01a8)

~~~json
{
  "source": "00ac01a8",
  "target": "00ac01e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01b0`](#insn-00ac01b0)

~~~json
{
  "source": "00ac01b0",
  "target": "00ac019c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01b4`](#insn-00ac01b4)

~~~json
{
  "source": "00ac01b4",
  "target": "00ac0614",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01bc`](#insn-00ac01bc)

~~~json
{
  "source": "00ac01bc",
  "target": "00ac0338",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01cc`](#insn-00ac01cc)

~~~json
{
  "source": "00ac01cc",
  "target": "00ac01b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01d0`](#insn-00ac01d0)

~~~json
{
  "source": "00ac01d0",
  "target": "00ac038c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01d8`](#insn-00ac01d8)

~~~json
{
  "source": "00ac01d8",
  "target": "00ac01c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01e0`](#insn-00ac01e0)

~~~json
{
  "source": "00ac01e0",
  "target": "00ac033c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01ec`](#insn-00ac01ec)

~~~json
{
  "source": "00ac01ec",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac01f0`](#insn-00ac01f0)

~~~json
{
  "source": "00ac01f0",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac020c`](#insn-00ac020c)

~~~json
{
  "source": "00ac020c",
  "target": "00ac01f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0210`](#insn-00ac0210)

~~~json
{
  "source": "00ac0210",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0218`](#insn-00ac0218)

~~~json
{
  "source": "00ac0218",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0224`](#insn-00ac0224)

~~~json
{
  "source": "00ac0224",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac022c`](#insn-00ac022c)

~~~json
{
  "source": "00ac022c",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0234`](#insn-00ac0234)

~~~json
{
  "source": "00ac0234",
  "target": "00ac0248",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0240`](#insn-00ac0240)

~~~json
{
  "source": "00ac0240",
  "target": "00ac0238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0244`](#insn-00ac0244)

~~~json
{
  "source": "00ac0244",
  "target": "00ac025c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0258`](#insn-00ac0258)

~~~json
{
  "source": "00ac0258",
  "target": "00ac0248",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0264`](#insn-00ac0264)

~~~json
{
  "source": "00ac0264",
  "target": "00ac026c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac027c`](#insn-00ac027c)

~~~json
{
  "source": "00ac027c",
  "target": "00494980",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0284`](#insn-00ac0284)

~~~json
{
  "source": "00ac0284",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0288`](#insn-00ac0288)

~~~json
{
  "source": "00ac0288",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02a0`](#insn-00ac02a0)

~~~json
{
  "source": "00ac02a0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac02a4`](#insn-00ac02a4)

~~~json
{
  "source": "00ac02a4",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02a8`](#insn-00ac02a8)

~~~json
{
  "source": "00ac02a8",
  "target": "00ac0064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02ac`](#insn-00ac02ac)

~~~json
{
  "source": "00ac02ac",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02b0`](#insn-00ac02b0)

~~~json
{
  "source": "00ac02b0",
  "target": "00ac02bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02b4`](#insn-00ac02b4)

~~~json
{
  "source": "00ac02b4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02b8`](#insn-00ac02b8)

~~~json
{
  "source": "00ac02b8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac02bc`](#insn-00ac02bc)

~~~json
{
  "source": "00ac02bc",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02c0`](#insn-00ac02c0)

~~~json
{
  "source": "00ac02c0",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02c4`](#insn-00ac02c4)

~~~json
{
  "source": "00ac02c4",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02c8`](#insn-00ac02c8)

~~~json
{
  "source": "00ac02c8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac02cc`](#insn-00ac02cc)

~~~json
{
  "source": "00ac02cc",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02e4`](#insn-00ac02e4)

~~~json
{
  "source": "00ac02e4",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac02e8`](#insn-00ac02e8)

~~~json
{
  "source": "00ac02e8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02ec`](#insn-00ac02ec)

~~~json
{
  "source": "00ac02ec",
  "target": "00abff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02f0`](#insn-00ac02f0)

~~~json
{
  "source": "00ac02f0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02f4`](#insn-00ac02f4)

~~~json
{
  "source": "00ac02f4",
  "target": "00ac030c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02f8`](#insn-00ac02f8)

~~~json
{
  "source": "00ac02f8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac02fc`](#insn-00ac02fc)

~~~json
{
  "source": "00ac02fc",
  "target": "00ac031c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0300`](#insn-00ac0300)

~~~json
{
  "source": "00ac0300",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0304`](#insn-00ac0304)

~~~json
{
  "source": "00ac0304",
  "target": "00ac032c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0308`](#insn-00ac0308)

~~~json
{
  "source": "00ac0308",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac030c`](#insn-00ac030c)

~~~json
{
  "source": "00ac030c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0310`](#insn-00ac0310)

~~~json
{
  "source": "00ac0310",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0314`](#insn-00ac0314)

~~~json
{
  "source": "00ac0314",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0318`](#insn-00ac0318)

~~~json
{
  "source": "00ac0318",
  "target": "00ac0300",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac031c`](#insn-00ac031c)

~~~json
{
  "source": "00ac031c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0320`](#insn-00ac0320)

~~~json
{
  "source": "00ac0320",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0324`](#insn-00ac0324)

~~~json
{
  "source": "00ac0324",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0328`](#insn-00ac0328)

~~~json
{
  "source": "00ac0328",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac032c`](#insn-00ac032c)

~~~json
{
  "source": "00ac032c",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0330`](#insn-00ac0330)

~~~json
{
  "source": "00ac0330",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0334`](#insn-00ac0334)

~~~json
{
  "source": "00ac0334",
  "target": "00ac0398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0340`](#insn-00ac0340)

~~~json
{
  "source": "00ac0340",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0364`](#insn-00ac0364)

~~~json
{
  "source": "00ac0364",
  "target": "00ac0370",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0374`](#insn-00ac0374)

~~~json
{
  "source": "00ac0374",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0388`](#insn-00ac0388)

~~~json
{
  "source": "00ac0388",
  "target": "00ac0390",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0398`](#insn-00ac0398)

~~~json
{
  "source": "00ac0398",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac039c`](#insn-00ac039c)

~~~json
{
  "source": "00ac039c",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac03cc`](#insn-00ac03cc)

~~~json
{
  "source": "00ac03cc",
  "target": "00a47cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac03d0`](#insn-00ac03d0)

~~~json
{
  "source": "00ac03d0",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac03e4`](#insn-00ac03e4)

~~~json
{
  "source": "00ac03e4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac03e8`](#insn-00ac03e8)

~~~json
{
  "source": "00ac03e8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac03ec`](#insn-00ac03ec)

~~~json
{
  "source": "00ac03ec",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac03f0`](#insn-00ac03f0)

~~~json
{
  "source": "00ac03f0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac03f4`](#insn-00ac03f4)

~~~json
{
  "source": "00ac03f4",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0400`](#insn-00ac0400)

~~~json
{
  "source": "00ac0400",
  "target": "00c8e650",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e650",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac0400`](#insn-00ac0400)

~~~json
{
  "source": "00ac0400",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0408`](#insn-00ac0408)

~~~json
{
  "source": "00ac0408",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac040c`](#insn-00ac040c)

~~~json
{
  "source": "00ac040c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0430`](#insn-00ac0430)

~~~json
{
  "source": "00ac0430",
  "target": "008b8358",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0434`](#insn-00ac0434)

~~~json
{
  "source": "00ac0434",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0440`](#insn-00ac0440)

~~~json
{
  "source": "00ac0440",
  "target": "00ac0450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0444`](#insn-00ac0444)

~~~json
{
  "source": "00ac0444",
  "target": "00ac0464",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac044c`](#insn-00ac044c)

~~~json
{
  "source": "00ac044c",
  "target": "00ac0458",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0458`](#insn-00ac0458)

~~~json
{
  "source": "00ac0458",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac045c`](#insn-00ac045c)

~~~json
{
  "source": "00ac045c",
  "target": "00c8e670",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e670",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac045c`](#insn-00ac045c)

~~~json
{
  "source": "00ac045c",
  "target": "00c8e678",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e678",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac0460`](#insn-00ac0460)

~~~json
{
  "source": "00ac0460",
  "target": "00ac3020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0460`](#insn-00ac0460)

~~~json
{
  "source": "00ac0460",
  "target": "00ac3024",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0464`](#insn-00ac0464)

~~~json
{
  "source": "00ac0464",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0468`](#insn-00ac0468)

~~~json
{
  "source": "00ac0468",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac046c`](#insn-00ac046c)

~~~json
{
  "source": "00ac046c",
  "target": "00ac0490",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0478`](#insn-00ac0478)

~~~json
{
  "source": "00ac0478",
  "target": "00c9c698",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c698",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac0480`](#insn-00ac0480)

~~~json
{
  "source": "00ac0480",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac0484`](#insn-00ac0484)

~~~json
{
  "source": "00ac0484",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac048c`](#insn-00ac048c)

~~~json
{
  "source": "00ac048c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0490`](#insn-00ac0490)

~~~json
{
  "source": "00ac0490",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0494`](#insn-00ac0494)

~~~json
{
  "source": "00ac0494",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0498`](#insn-00ac0498)

~~~json
{
  "source": "00ac0498",
  "target": "00abfd58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04a0`](#insn-00ac04a0)

~~~json
{
  "source": "00ac04a0",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04a4`](#insn-00ac04a4)

~~~json
{
  "source": "00ac04a4",
  "target": "00c8cae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8cae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ac04a8`](#insn-00ac04a8)

~~~json
{
  "source": "00ac04a8",
  "target": "00abfd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04b4`](#insn-00ac04b4)

~~~json
{
  "source": "00ac04b4",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac04b8`](#insn-00ac04b8)

~~~json
{
  "source": "00ac04b8",
  "target": "00abfd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04d0`](#insn-00ac04d0)

~~~json
{
  "source": "00ac04d0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac04d4`](#insn-00ac04d4)

~~~json
{
  "source": "00ac04d4",
  "target": "00abfd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04dc`](#insn-00ac04dc)

~~~json
{
  "source": "00ac04dc",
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
- 参照命令 [`00ac04e0`](#insn-00ac04e0)

~~~json
{
  "source": "00ac04e0",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac04e4`](#insn-00ac04e4)

~~~json
{
  "source": "00ac04e4",
  "target": "00abfddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac04ec`](#insn-00ac04ec)

~~~json
{
  "source": "00ac04ec",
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
- 参照命令 [`00ac04f4`](#insn-00ac04f4)

~~~json
{
  "source": "00ac04f4",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0500`](#insn-00ac0500)

~~~json
{
  "source": "00ac0500",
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
- 参照命令 [`00ac0504`](#insn-00ac0504)

~~~json
{
  "source": "00ac0504",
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
- 参照命令 [`00ac0508`](#insn-00ac0508)

~~~json
{
  "source": "00ac0508",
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
- 参照命令 [`00ac0508`](#insn-00ac0508)

~~~json
{
  "source": "00ac0508",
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
- 参照命令 [`00ac0510`](#insn-00ac0510)

~~~json
{
  "source": "00ac0510",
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
- 参照命令 [`00ac0510`](#insn-00ac0510)

~~~json
{
  "source": "00ac0510",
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
- 参照命令 [`00ac0514`](#insn-00ac0514)

~~~json
{
  "source": "00ac0514",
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
- 参照命令 [`00ac0518`](#insn-00ac0518)

~~~json
{
  "source": "00ac0518",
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
- 参照命令 [`00ac0518`](#insn-00ac0518)

~~~json
{
  "source": "00ac0518",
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
- 参照命令 [`00ac0518`](#insn-00ac0518)

~~~json
{
  "source": "00ac0518",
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
- 参照命令 [`00ac051c`](#insn-00ac051c)

~~~json
{
  "source": "00ac051c",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0524`](#insn-00ac0524)

~~~json
{
  "source": "00ac0524",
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
- 参照命令 [`00ac0528`](#insn-00ac0528)

~~~json
{
  "source": "00ac0528",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac052c`](#insn-00ac052c)

~~~json
{
  "source": "00ac052c",
  "target": "00abfddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0534`](#insn-00ac0534)

~~~json
{
  "source": "00ac0534",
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
- 参照命令 [`00ac0538`](#insn-00ac0538)

~~~json
{
  "source": "00ac0538",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac053c`](#insn-00ac053c)

~~~json
{
  "source": "00ac053c",
  "target": "00abfed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0544`](#insn-00ac0544)

~~~json
{
  "source": "00ac0544",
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
- 参照命令 [`00ac054c`](#insn-00ac054c)

~~~json
{
  "source": "00ac054c",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0558`](#insn-00ac0558)

~~~json
{
  "source": "00ac0558",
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
- 参照命令 [`00ac055c`](#insn-00ac055c)

~~~json
{
  "source": "00ac055c",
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
- 参照命令 [`00ac0560`](#insn-00ac0560)

~~~json
{
  "source": "00ac0560",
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
- 参照命令 [`00ac0560`](#insn-00ac0560)

~~~json
{
  "source": "00ac0560",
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
- 参照命令 [`00ac0568`](#insn-00ac0568)

~~~json
{
  "source": "00ac0568",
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
- 参照命令 [`00ac0568`](#insn-00ac0568)

~~~json
{
  "source": "00ac0568",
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
- 参照命令 [`00ac056c`](#insn-00ac056c)

~~~json
{
  "source": "00ac056c",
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
- 参照命令 [`00ac0570`](#insn-00ac0570)

~~~json
{
  "source": "00ac0570",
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
- 参照命令 [`00ac0570`](#insn-00ac0570)

~~~json
{
  "source": "00ac0570",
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
- 参照命令 [`00ac0570`](#insn-00ac0570)

~~~json
{
  "source": "00ac0570",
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
- 参照命令 [`00ac0574`](#insn-00ac0574)

~~~json
{
  "source": "00ac0574",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac057c`](#insn-00ac057c)

~~~json
{
  "source": "00ac057c",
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
- 参照命令 [`00ac0580`](#insn-00ac0580)

~~~json
{
  "source": "00ac0580",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0584`](#insn-00ac0584)

~~~json
{
  "source": "00ac0584",
  "target": "00abfed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac058c`](#insn-00ac058c)

~~~json
{
  "source": "00ac058c",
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
- 参照命令 [`00ac0590`](#insn-00ac0590)

~~~json
{
  "source": "00ac0590",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0594`](#insn-00ac0594)

~~~json
{
  "source": "00ac0594",
  "target": "00abffd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac059c`](#insn-00ac059c)

~~~json
{
  "source": "00ac059c",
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
- 参照命令 [`00ac05a4`](#insn-00ac05a4)

~~~json
{
  "source": "00ac05a4",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac05b0`](#insn-00ac05b0)

~~~json
{
  "source": "00ac05b0",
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
- 参照命令 [`00ac05b4`](#insn-00ac05b4)

~~~json
{
  "source": "00ac05b4",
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
- 参照命令 [`00ac05b8`](#insn-00ac05b8)

~~~json
{
  "source": "00ac05b8",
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
- 参照命令 [`00ac05b8`](#insn-00ac05b8)

~~~json
{
  "source": "00ac05b8",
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
- 参照命令 [`00ac05c0`](#insn-00ac05c0)

~~~json
{
  "source": "00ac05c0",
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
- 参照命令 [`00ac05c0`](#insn-00ac05c0)

~~~json
{
  "source": "00ac05c0",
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
- 参照命令 [`00ac05c4`](#insn-00ac05c4)

~~~json
{
  "source": "00ac05c4",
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
- 参照命令 [`00ac05c8`](#insn-00ac05c8)

~~~json
{
  "source": "00ac05c8",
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
- 参照命令 [`00ac05c8`](#insn-00ac05c8)

~~~json
{
  "source": "00ac05c8",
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
- 参照命令 [`00ac05c8`](#insn-00ac05c8)

~~~json
{
  "source": "00ac05c8",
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
- 参照命令 [`00ac05cc`](#insn-00ac05cc)

~~~json
{
  "source": "00ac05cc",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac05d4`](#insn-00ac05d4)

~~~json
{
  "source": "00ac05d4",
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
- 参照命令 [`00ac05d8`](#insn-00ac05d8)

~~~json
{
  "source": "00ac05d8",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac05dc`](#insn-00ac05dc)

~~~json
{
  "source": "00ac05dc",
  "target": "00abffd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05e0`](#insn-00ac05e0)

~~~json
{
  "source": "00ac05e0",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05e8`](#insn-00ac05e8)

~~~json
{
  "source": "00ac05e8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05f0`](#insn-00ac05f0)

~~~json
{
  "source": "00ac05f0",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05f4`](#insn-00ac05f4)

~~~json
{
  "source": "00ac05f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05f8`](#insn-00ac05f8)

~~~json
{
  "source": "00ac05f8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac05fc`](#insn-00ac05fc)

~~~json
{
  "source": "00ac05fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0600`](#insn-00ac0600)

~~~json
{
  "source": "00ac0600",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0604`](#insn-00ac0604)

~~~json
{
  "source": "00ac0604",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0608`](#insn-00ac0608)

~~~json
{
  "source": "00ac0608",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0614`](#insn-00ac0614)

~~~json
{
  "source": "00ac0614",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac061c`](#insn-00ac061c)

~~~json
{
  "source": "00ac061c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0624`](#insn-00ac0624)

~~~json
{
  "source": "00ac0624",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac062c`](#insn-00ac062c)

~~~json
{
  "source": "00ac062c",
  "target": "002a01b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a01b0",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "6d61703a3a61743a20206b6579206e6f7420666f756e6400",
  "capture_start": "002a01b0",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ac0630`](#insn-00ac0630)

~~~json
{
  "source": "00ac0630",
  "target": "00442ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0634`](#insn-00ac0634)

~~~json
{
  "source": "00ac0634",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac063c`](#insn-00ac063c)

~~~json
{
  "source": "00ac063c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0644`](#insn-00ac0644)

~~~json
{
  "source": "00ac0644",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac064c`](#insn-00ac064c)

~~~json
{
  "source": "00ac064c",
  "target": "00ac2fb8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0650`](#insn-00ac0650)

~~~json
{
  "source": "00ac0650",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0658`](#insn-00ac0658)

~~~json
{
  "source": "00ac0658",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0660`](#insn-00ac0660)

~~~json
{
  "source": "00ac0660",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0668`](#insn-00ac0668)

~~~json
{
  "source": "00ac0668",
  "target": "00ac22cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac066c`](#insn-00ac066c)

~~~json
{
  "source": "00ac066c",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0674`](#insn-00ac0674)

~~~json
{
  "source": "00ac0674",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac067c`](#insn-00ac067c)

~~~json
{
  "source": "00ac067c",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0684`](#insn-00ac0684)

~~~json
{
  "source": "00ac0684",
  "target": "00ac22cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac068c`](#insn-00ac068c)

~~~json
{
  "source": "00ac068c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0690`](#insn-00ac0690)

~~~json
{
  "source": "00ac0690",
  "target": "00ac06e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0694`](#insn-00ac0694)

~~~json
{
  "source": "00ac0694",
  "target": "00ac06fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac06e0`](#insn-00ac06e0)

~~~json
{
  "source": "00ac06e0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac06e4`](#insn-00ac06e4)

~~~json
{
  "source": "00ac06e4",
  "target": "00ac071c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac06e8`](#insn-00ac06e8)

~~~json
{
  "source": "00ac06e8",
  "target": "00ac0778",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac06fc`](#insn-00ac06fc)

~~~json
{
  "source": "00ac06fc",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0700`](#insn-00ac0700)

~~~json
{
  "source": "00ac0700",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0704`](#insn-00ac0704)

~~~json
{
  "source": "00ac0704",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0708`](#insn-00ac0708)

~~~json
{
  "source": "00ac0708",
  "target": "00ac071c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac070c`](#insn-00ac070c)

~~~json
{
  "source": "00ac070c",
  "target": "00ac0778",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac071c`](#insn-00ac071c)

~~~json
{
  "source": "00ac071c",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0720`](#insn-00ac0720)

~~~json
{
  "source": "00ac0720",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0724`](#insn-00ac0724)

~~~json
{
  "source": "00ac0724",
  "target": "00ac0778",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0778`](#insn-00ac0778)

~~~json
{
  "source": "00ac0778",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0780`](#insn-00ac0780)

~~~json
{
  "source": "00ac0780",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0788`](#insn-00ac0788)

~~~json
{
  "source": "00ac0788",
  "target": "00ac0794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0790`](#insn-00ac0790)

~~~json
{
  "source": "00ac0790",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0794`](#insn-00ac0794)

~~~json
{
  "source": "00ac0794",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
