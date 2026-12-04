# 00abebd4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abe950`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abe/00abe950.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-4a13b8bdf550422ffe4d0229d1d4914f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abebd4",
  "name": "FUN_00abebd4",
  "size": 1688,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "18fd40add0e16f614122dd9c3c73a363bfbc7ad08cc5a33a9e9f1f5d8b4bef6e",
  "source_text_sha256": "18fd40add0e16f614122dd9c3c73a363bfbc7ad08cc5a33a9e9f1f5d8b4bef6e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abebd4",
        "00abf267"
      ],
      [
        "00abf33c",
        "00abf33f"
      ]
    ],
    "bytes_sha256": "16d08760bcd3715a6ef6fa1eb13ef883f7223ec6506d92db100a5aefd95ccf31",
    "instruction_count": 422,
    "instruction_bytes": 1688,
    "body_bytes": 1688,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00b2a268](../00b2a/00b2a268.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [004413fc](../00441/004413fc.md)
- [00488190](../00488/00488190.md)
- [004887a4](../00488/004887a4.md)
- [004889c8](../00488/004889c8.md)
- [0059729c](../00597/0059729c.md)
- [00597978](../00597/00597978.md)
- [0086b558](../0086b/0086b558.md)
- [00abcc14](../00abc/00abcc14.md)
- [00abdafc](../00abd/00abdafc.md)
- [00ac22b8](../00ac2/00ac22b8.md)
- [00ac22cc](../00ac2/00ac22cc.md)
- [00ac22e0](../00ac2/00ac22e0.md)
- [00ac22f4](../00ac2/00ac22f4.md)
- [00b12400](../00b12/00b12400.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592d0](../00c59/00c592d0.md)
- [00c592e0](../00c59/00c592e0.md)
- [00c592f0](../00c59/00c592f0.md)
- [00c59330](../00c59/00c59330.md)
- [00c5bb80](../00c5b/00c5bb80.md)

## 関連文字列（未確認候補）

~~~text
"medallist.json"
"medalname.tsv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 13530 bytes

~~~c

void FUN_00abebd4(long *param_1)

{
  bool bVar1;
  long *plVar2;
  long *plVar3;
  long lVar4;
  undefined8 *puVar5;
  undefined8 *puVar6;
  long lVar7;
  undefined *puVar8;
  ulong uVar9;
  long lVar10;
  undefined8 *puVar11;
  void *pvVar12;
  ulong uVar13;
  ulong uVar14;
  ulong uVar15;
  long *plVar16;
  undefined8 uVar17;
  void *pvVar18;
  ulong uVar19;
  undefined4 *puVar20;
  long *plVar21;
  undefined8 *puVar22;
  undefined1 auStack_200 [8];
  long *local_1f8;
  long local_1f0;
  long *local_1e8;
  byte local_1e0;
  undefined5 uStack_1df;
  char cStack_1da;
  char cStack_1d9;
  char cStack_1d8;
  char acStack_1d7 [5];
  char local_1d2;
  undefined1 local_1d1;
  void *local_1d0;
  undefined **local_1c8;
  void *local_1c0;
  void *local_1b8;
  byte local_1a8;
  void *local_198;
  long local_180;
  undefined *local_178 [8];
  byte local_138;
  void *local_128;
  undefined1 auStack_110 [160];
  long local_70;
  
                    /* try { // try from 00abebdc to 00bbebf7 has its CatchHandler @ 00abedc0 */
  lVar7 = tpidr_el0;
                    /* try { // try from 00abebf8 to 00bbec77 has its CatchHandler @ 00abeb54 */
  local_70 = *(long *)(lVar7 + 0x28);
  FUN_00488190(&local_1c8);
  local_1c8 = &PTR_FUN_00c66068;
  local_1e0 = 0x1c;
  local_1d1 = 0;
  uStack_1df = (undefined5)s_medallist_json_002a1877._0_6_;
  cStack_1da = SUB61(s_medallist_json_002a1877._0_6_,5);
  cStack_1d9 = (char)s_medallist_json_002a1877._6_2_;
  cStack_1d8 = SUB21(s_medallist_json_002a1877._6_2_,1);
  acStack_1d7 = SUB65(s_medallist_json_002a1877._8_6_,0);
  local_1d2 = SUB61(s_medallist_json_002a1877._8_6_,5);
  uVar9 = FUN_00b12400(&local_1c8,&local_1e0,0,0);
  if ((local_1e0 & 1) != 0) {
    _ZdlPv(local_1d0);
  }
  if ((uVar9 & 1) != 0) {
    FUN_004887a4(&local_1e0,&local_1c8);
                    /* try { // try from 00abec78 to 00bbec83 has its CatchHandler @ 00abee6c */
    thunk_FUN_0058b138(auStack_200,&local_1e0);
    FUN_0059729c(&local_1f0,auStack_200);
                    /* try { // try from 00abec9c to 00bbecb7 has its CatchHandler @ 00abee24 */
    if ((local_1f8 != (long *)0x0) &&
       (lVar10 = FUN_00c55020(0xffffffffffffffff,local_1f8 + 1), lVar10 == 0)) {
      (**(code **)(*local_1f8 + 0x10))(local_1f8);
                    /* try { // try from 00abecb8 to 00bbed17 has its CatchHandler @ 00abeb54 */
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(local_1f8);
    }
    if ((local_1e0 & 1) != 0) {
      _ZdlPv(local_1d0);
    }
    plVar3 = (long *)*param_1;
    plVar16 = (long *)param_1[1];
    while (plVar16 != plVar3) {
      plVar16 = plVar16 + -1;
      lVar10 = *plVar16;
      *plVar16 = 0;
      if (lVar10 != 0) {
        FUN_0086b558(plVar16);
      }
    }
    plVar16 = param_1 + 3;
                    /* try { // try from 00abed18 to 00bbed23 has its CatchHandler @ 00abee70 */
    uVar9 = 0;
    puVar20 = (undefined4 *)((ulong)&local_1e0 | 1);
    param_1[1] = (long)plVar3;
    param_1[4] = *plVar16;
                    /* try { // try from 00abed38 to 00bbed4b has its CatchHandler @ 00abede0 */
    while( true ) {
                    /* try { // try from 00abed4c to 00bbee9f has its CatchHandler @ 00abeb54 */
      local_1e0 = 0xc;
      *puVar20 = 0x6e6f6369;
      *(undefined2 *)(puVar20 + 1) = 0x4449;
      cStack_1d9 = 0;
      lVar10 = FUN_004413fc(local_1f0 + 0x10,&local_1e0);
      lVar10 = *(long *)(lVar10 + 0x38);
      if (*(int *)(lVar10 + 8) != 6) {
        lVar10 = 0;
      }
      lVar4 = *(long *)(lVar10 + 0x10);
      lVar10 = *(long *)(lVar10 + 0x18);
      if ((local_1e0 & 1) != 0) {
        _ZdlPv(local_1d0);
      }
      puVar8 = PTR__ZSt7nothrow_00c9c850;
      if ((ulong)(lVar10 - lVar4 >> 3) <= uVar9) {
        lVar10 = param_1[3];
        lVar4 = param_1[4];
        uVar19 = lVar4 - lVar10 >> 3;
        uVar9 = uVar19;
        if (0 < (long)uVar19) goto LAB_00abefe4;
        goto LAB_00abf004;
      }
      puVar11 = (undefined8 *)_Znwm(0xb0);
      puVar5 = (undefined8 *)param_1[1];
      puVar6 = (undefined8 *)param_1[2];
      local_1e0 = (byte)puVar11;
      uStack_1df = (undefined5)((ulong)puVar11 >> 8);
      cStack_1da = (char)((ulong)puVar11 >> 0x30);
      cStack_1d9 = (char)((ulong)puVar11 >> 0x38);
      puVar11[3] = 0;
      puVar11[2] = 0;
      puVar11[5] = 0;
      puVar11[4] = 0;
                    /* catch() { ... } // from try @ 00abebdc with catch @ 00abedc0 */
      puVar11[7] = 0;
      puVar11[6] = 0;
      puVar11[9] = 0;
      puVar11[8] = 0;
      puVar11[0xb] = 0;
      puVar11[10] = 0;
      puVar11[0xd] = 0;
      puVar11[0xc] = 0;
      puVar11[0xf] = 0;
      puVar11[0xe] = 0;
      puVar11[0x11] = 0;
      puVar11[0x10] = 0;
      puVar11[0x13] = 0;
      puVar11[0x12] = 0;
      puVar11[0x15] = 0;
      puVar11[0x14] = 0;
      puVar11[1] = 0;
      *puVar11 = 0;
      if (puVar5 < puVar6) {
        local_1e0 = 0;
        uStack_1df = 0;
        cStack_1da = 0;
        cStack_1d9 = 0;
        puVar22 = puVar5 + 1;
                    /* catch() { ... } // from try @ 00abebb8 with catch @ 00abeddc */
        *puVar5 = puVar11;
                    /* catch() { ... } // from try @ 00abed38 with catch @ 00abede0 */
      }
      else {
        pvVar18 = (void *)*param_1;
        lVar10 = (long)puVar5 - (long)pvVar18 >> 3;
        uVar19 = lVar10 + 1;
        if (uVar19 >> 0x3d != 0) goto LAB_00abf21c;
        uVar15 = (long)puVar6 - (long)pvVar18;
        uVar14 = (long)uVar15 >> 2;
        if (uVar14 <= uVar19) {
          uVar14 = uVar19;
        }
        if (0x7ffffffffffffff7 < uVar15) {
          uVar14 = 0x1fffffffffffffff;
        }
        if (uVar14 == 0) {
          pvVar12 = (void *)0x0;
        }
        else {
                    /* catch() { ... } // from try @ 00abec9c with catch @ 00abee24 */
          if (uVar14 >> 0x3d != 0) {
            if (*(long *)(lVar7 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
              FUN_00441230();
            }
            goto LAB_00abf33c;
          }
          pvVar12 = (void *)_Znwm(uVar14 << 3);
        }
        puVar6 = (undefined8 *)((long)pvVar12 + lVar10 * 8);
        local_1e0 = 0;
        uStack_1df = 0;
        cStack_1da = 0;
        cStack_1d9 = 0;
        puVar22 = puVar6 + 1;
        *puVar6 = puVar11;
        memcpy(pvVar12,pvVar18,(long)puVar5 - (long)pvVar18);
        *param_1 = (long)pvVar12;
        param_1[1] = (long)puVar22;
        param_1[2] = (long)((long)pvVar12 + uVar14 * 8);
        if (pvVar18 != (void *)0x0) {
                    /* catch() { ... } // from try @ 00abec78 with catch @ 00abee6c */
          _ZdlPv(pvVar18);
        }
      }
      lVar10 = CONCAT17(cStack_1d9,CONCAT16(cStack_1da,CONCAT51(uStack_1df,local_1e0)));
      param_1[1] = (long)puVar22;
      local_1e0 = 0;
      uStack_1df._0_1_ = '\0';
      uStack_1df._1_1_ = '\0';
      uStack_1df._2_1_ = '\0';
      uStack_1df._3_1_ = '\0';
      uStack_1df._4_1_ = '\0';
      cStack_1da = '\0';
      cStack_1d9 = '\0';
      if (lVar10 != 0) {
        FUN_0086b558(&local_1e0);
        puVar22 = (undefined8 *)param_1[1];
      }
      if (puVar22 == (undefined8 *)*param_1) break;
      uVar17 = puVar22[-1];
      local_1e0 = 0xc;
      *puVar20 = 0x6e6f6369;
      *(undefined2 *)(puVar20 + 1) = 0x4449;
      cStack_1d9 = '\0';
      lVar10 = FUN_004413fc(local_1f0 + 0x10,&local_1e0);
      lVar10 = *(long *)(lVar10 + 0x38);
      if (*(int *)(lVar10 + 8) != 6) {
        lVar10 = 0;
      }
      lVar10 = *(long *)(*(long *)(lVar10 + 0x10) + uVar9 * 8);
      if (*(int *)(lVar10 + 8) != 7) {
        lVar10 = 0;
      }
      FUN_00abcc14(uVar17,lVar10);
      if ((local_1e0 & 1) != 0) {
        _ZdlPv(local_1d0);
      }
      if (param_1[1] == *param_1) goto LAB_00abf1e4;
      plVar3 = (long *)param_1[4];
      uVar19 = (ulong)*(uint *)(*(long *)(param_1[1] + -8) + 0x44);
      if (plVar3 < (long *)param_1[5]) {
        plVar21 = plVar3 + 1;
        *plVar3 = uVar9 + (uVar19 << 0x20);
      }
      else {
        pvVar18 = (void *)*plVar16;
        lVar10 = (long)plVar3 - (long)pvVar18 >> 3;
        uVar14 = lVar10 + 1;
        if (uVar14 >> 0x3d != 0) goto LAB_00abf200;
        uVar13 = param_1[5] - (long)pvVar18;
        uVar15 = (long)uVar13 >> 2;
        if (uVar15 <= uVar14) {
          uVar15 = uVar14;
        }
        if (0x7ffffffffffffff7 < uVar13) {
          uVar15 = 0x1fffffffffffffff;
        }
        if (uVar15 == 0) {
          pvVar12 = (void *)0x0;
        }
        else {
          if (uVar15 >> 0x3d != 0) goto LAB_00abf238;
          pvVar12 = (void *)_Znwm(uVar15 << 3);
        }
        plVar2 = (long *)((long)pvVar12 + lVar10 * 8);
        plVar21 = plVar2 + 1;
        *plVar2 = uVar9 + (uVar19 << 0x20);
        memcpy(pvVar12,pvVar18,(long)plVar3 - (long)pvVar18);
        param_1[3] = (long)pvVar12;
        param_1[4] = (long)plVar21;
        param_1[5] = (long)((long)pvVar12 + uVar15 * 8);
        if (pvVar18 != (void *)0x0) {
          _ZdlPv(pvVar18);
        }
      }
      param_1[4] = (long)plVar21;
      uVar9 = uVar9 + 1;
    }
    if (*(long *)(lVar7 + 0x28) != local_70) goto LAB_00abf33c;
    FUN_00ac22cc(param_1);
LAB_00abf1e4:
    if (*(long *)(lVar7 + 0x28) == local_70) {
      FUN_00ac22cc(param_1);
LAB_00abf200:
                    /* try { // try from 00abf204 to 00bbf22f has its CatchHandler @ 00abf358 */
      if (*(long *)(lVar7 + 0x28) == local_70) {
        FUN_00ac22e0(plVar16);
LAB_00abf21c:
        if (*(long *)(lVar7 + 0x28) == local_70) {
                    /* try { // try from 00abf230 to 00bbf2a7 has its CatchHandler @ 00abf0a0 */
          FUN_00ac22b8(param_1);
LAB_00abf238:
          if (*(long *)(lVar7 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
            FUN_00441230();
          }
        }
      }
    }
    goto LAB_00abf33c;
  }
  goto LAB_00abf07c;
  while (bVar1 = 1 < uVar9, uVar9 = uVar9 >> 1, bVar1) {
LAB_00abefe4:
    pvVar18 = (void *)_ZnwmRKSt9nothrow_t(uVar9 << 3,puVar8);
    if (pvVar18 != (void *)0x0) {
      FUN_00ac22f4(lVar10,lVar4,uVar19,pvVar18,uVar9);
      _ZdlPv(pvVar18);
      goto LAB_00abf044;
    }
  }
LAB_00abf004:
  FUN_00ac22f4(lVar10,lVar4,uVar19,0,0);
LAB_00abf044:
  FUN_004889c8(&local_1c8);
  if ((local_1e8 != (long *)0x0) &&
     (lVar10 = FUN_00c55020(0xffffffffffffffff,local_1e8 + 1), lVar10 == 0)) {
    (**(code **)(*local_1e8 + 0x10))(local_1e8);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(local_1e8);
  }
LAB_00abf07c:
  local_1e0 = 0x1a;
  local_1d2 = '\0';
  uStack_1df._0_1_ = s_medalname_tsv_002a4c03[0];
  uStack_1df._1_1_ = s_medalname_tsv_002a4c03[1];
  uStack_1df._2_1_ = s_medalname_tsv_002a4c03[2];
  uStack_1df._3_1_ = s_medalname_tsv_002a4c03[3];
  uStack_1df._4_1_ = s_medalname_tsv_002a4c03[4];
  cStack_1da = (char)s_medalname_tsv_002a4c03._5_3_;
  cStack_1d9 = SUB31(s_medalname_tsv_002a4c03._5_3_,1);
  cStack_1d8 = SUB31(s_medalname_tsv_002a4c03._5_3_,2);
  acStack_1d7[0] = s_medalname_tsv_002a4c03[8];
  acStack_1d7[1] = s_medalname_tsv_002a4c03[9];
  acStack_1d7[2] = s_medalname_tsv_002a4c03[10];
  acStack_1d7[3] = s_medalname_tsv_002a4c03[0xb];
  acStack_1d7[4] = s_medalname_tsv_002a4c03[0xc];
                    /* try { // try from 00abf0a0 to 00bbf147 has its CatchHandler @ 00abf0a0
                       catch() { ... } // from try @ 00abf0a0 with catch @ 00abf0a0
                       catch() { ... } // from try @ 00abf230 with catch @ 00abf0a0
                       catch() { ... } // from try @ 00abf2bc with catch @ 00abf0a0 */
  uVar9 = FUN_00b12400(&local_1c8,&local_1e0,0,0);
  if ((local_1e0 & 1) != 0) {
    _ZdlPv(local_1d0);
  }
  if ((uVar9 & 1) != 0) {
    lVar10 = *param_1;
    if (param_1[1] != lVar10) {
      uVar9 = 0;
      do {
        FUN_00abdafc(*(undefined8 *)(lVar10 + uVar9 * 8),&local_1c8);
        lVar10 = *param_1;
        uVar9 = uVar9 + 1;
      } while (uVar9 < (ulong)(param_1[1] - lVar10 >> 3));
    }
    FUN_004889c8(&local_1c8);
  }
  puVar8 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_180 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_1c8 = (undefined **)(PTR_DAT_00c9bee0 + 0x10);
  *(undefined8 *)((long)&local_180 + *(long *)(local_180 + -0x18)) =
       *(undefined8 *)
        (PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8 +
        0x18);
  local_178[0] = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bef0
                 + 0x10;
                    /* try { // try from 00abf148 to 00bbf14f has its CatchHandler @ 00abf348 */
  if ((local_138 & 1) != 0) {
    _ZdlPv(local_128);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_178);
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_180,puVar8 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_110);
  if ((local_1a8 & 1) != 0) {
    _ZdlPv(local_198);
  }
                    /* try { // try from 00abf184 to 00bbf18f has its CatchHandler @ 00abf3a0 */
  if (local_1c0 != (void *)0x0) {
    local_1b8 = local_1c0;
    _ZdlPv(local_1c0);
  }
  if (*(long *)(lVar7 + 0x28) == local_70) {
                    /* try { // try from 00abf1c0 to 00bbf1d3 has its CatchHandler @ 00abf35c */
    return;
  }
LAB_00abf33c:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abebd4"></a> `00abebd4` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00abebd8"></a> `00abebd8` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abebdc"></a> `00abebdc` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abebe0"></a> `00abebe0` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abebe4"></a> `00abebe4` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abebe8"></a> `00abebe8` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abebec"></a> `00abebec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abebf0"></a> `00abebf0` | `ff c3 06 d1` | sub sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-00abebf4"></a> `00abebf4` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abebf8"></a> `00abebf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abebfc"></a> `00abebfc` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abec00"></a> `00abec00` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00abec04"></a> `00abec04` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abec08"></a> `00abec08` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abec0c"></a> `00abec0c` | `61 25 e7 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-00abec10"></a> `00abec10` | `48 0d 00 90` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-00abec14"></a> `00abec14` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-00abec18"></a> `00abec18` | `09 bf ff f0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-00abec1c"></a> `00abec1c` | `29 dd 21 91` | add x9,x9,#0x877 | `FALL_THROUGH`
<a id="insn-00abec20"></a> `00abec20` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abec24"></a> `00abec24` | `88 03 80 52` | mov w8,#0x1c | `FALL_THROUGH`
<a id="insn-00abec28"></a> `00abec28` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00abec2c"></a> `00abec2c` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abec30"></a> `00abec30` | `28 61 40 f8` | ldur x8,[x9, #0x6] | `FALL_THROUGH`
<a id="insn-00abec34"></a> `00abec34` | `ff ff 00 39` | strb wzr,[sp, #0x3f] | `FALL_THROUGH`
<a id="insn-00abec38"></a> `00abec38` | `ea 13 03 f8` | stur x10,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00abec3c"></a> `00abec3c` | `e8 73 03 f8` | stur x8,[sp, #0x37] | `FALL_THROUGH`
<a id="insn-00abec40"></a> `00abec40` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abec44"></a> `00abec44` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abec48"></a> `00abec48` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abec4c"></a> `00abec4c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abec50"></a> `00abec50` | `ec 4d 01 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-00abec54"></a> `00abec54` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abec58"></a> `00abec58` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00abec5c"></a> `00abec5c` | `68 00 00 36` | tbz w8,#0x0,0x00abec68 | `CONDITIONAL_JUMP`
<a id="insn-00abec60"></a> `00abec60` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abec64"></a> `00abec64` | `5f 69 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abec68"></a> `00abec68` | `b4 20 00 36` | tbz w20,#0x0,0x00abf07c | `CONDITIONAL_JUMP`
<a id="insn-00abec6c"></a> `00abec6c` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abec70"></a> `00abec70` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abec74"></a> `00abec74` | `cc 26 e7 97` | bl 0x004887a4 | `UNCONDITIONAL_CALL`
<a id="insn-00abec78"></a> `00abec78` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00abec7c"></a> `00abec7c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abec80"></a> `00abec80` | `3e 63 eb 97` | bl 0x00597978 | `UNCONDITIONAL_CALL`
<a id="insn-00abec84"></a> `00abec84` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00abec88"></a> `00abec88` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00abec8c"></a> `00abec8c` | `84 61 eb 97` | bl 0x0059729c | `UNCONDITIONAL_CALL`
<a id="insn-00abec90"></a> `00abec90` | `f4 0f 40 f9` | ldr x20,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abec94"></a> `00abec94` | `74 01 00 b4` | cbz x20,0x00abecc0 | `CONDITIONAL_JUMP`
<a id="insn-00abec98"></a> `00abec98` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00abec9c"></a> `00abec9c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abeca0"></a> `00abeca0` | `e0 58 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abeca4"></a> `00abeca4` | `e0 00 00 b5` | cbnz x0,0x00abecc0 | `CONDITIONAL_JUMP`
<a id="insn-00abeca8"></a> `00abeca8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00abecac"></a> `00abecac` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abecb0"></a> `00abecb0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abecb4"></a> `00abecb4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00abecb8"></a> `00abecb8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abecbc"></a> `00abecbc` | `3d 69 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00abecc0"></a> `00abecc0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abecc4"></a> `00abecc4` | `68 00 00 36` | tbz w8,#0x0,0x00abecd0 | `CONDITIONAL_JUMP`
<a id="insn-00abecc8"></a> `00abecc8` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abeccc"></a> `00abeccc` | `45 69 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abecd0"></a> `00abecd0` | `75 22 40 a9` | ldp x21,x8,[x19] | `FALL_THROUGH`
<a id="insn-00abecd4"></a> `00abecd4` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00abecd8"></a> `00abecd8` | `80 01 00 54` | b.eq 0x00abed08 | `CONDITIONAL_JUMP`
<a id="insn-00abecdc"></a> `00abecdc` | `14 21 00 d1` | sub x20,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00abece0"></a> `00abece0` | `04 00 00 14` | b 0x00abecf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abece4"></a> `00abece4` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00abece8"></a> `00abece8` | `94 22 00 d1` | sub x20,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00abecec"></a> `00abecec` | `e0 00 00 54` | b.eq 0x00abed08 | `CONDITIONAL_JUMP`
<a id="insn-00abecf0"></a> `00abecf0` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00abecf4"></a> `00abecf4` | `9f 02 00 f9` | str xzr,[x20] | `FALL_THROUGH`
<a id="insn-00abecf8"></a> `00abecf8` | `61 ff ff b4` | cbz x1,0x00abece4 | `CONDITIONAL_JUMP`
<a id="insn-00abecfc"></a> `00abecfc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abed00"></a> `00abed00` | `16 b2 f6 97` | bl 0x0086b558 | `UNCONDITIONAL_CALL`
<a id="insn-00abed04"></a> `00abed04` | `f8 ff ff 17` | b 0x00abece4 | `UNCONDITIONAL_JUMP`
<a id="insn-00abed08"></a> `00abed08` | `ea 03 13 aa` | mov x10,x19 | `FALL_THROUGH`
<a id="insn-00abed0c"></a> `00abed0c` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abed10"></a> `00abed10` | `3c 6d 8c 52` | mov w28,#0x6369 | `FALL_THROUGH`
<a id="insn-00abed14"></a> `00abed14` | `48 8d 41 f8` | ldr x8,[x10, #0x18]! | `FALL_THROUGH`
<a id="insn-00abed18"></a> `00abed18` | `fa 03 1f aa` | mov x26,xzr | `FALL_THROUGH`
<a id="insn-00abed1c"></a> `00abed1c` | `97 01 80 52` | mov w23,#0xc | `FALL_THROUGH`
<a id="insn-00abed20"></a> `00abed20` | `fc cd ad 72` | movk w28,#0x6e6f, LSL #16 | `FALL_THROUGH`
<a id="insn-00abed24"></a> `00abed24` | `39 01 40 b2` | orr x25,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00abed28"></a> `00abed28` | `34 89 88 52` | mov w20,#0x4449 | `FALL_THROUGH`
<a id="insn-00abed2c"></a> `00abed2c` | `55 01 1f f8` | stur x21,[x10, #-0x10] | `FALL_THROUGH`
<a id="insn-00abed30"></a> `00abed30` | `ea 07 00 f9` | str x10,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abed34"></a> `00abed34` | `48 05 00 f9` | str x8,[x10, #0x8] | `FALL_THROUGH`
<a id="insn-00abed38"></a> `00abed38` | `05 00 00 14` | b 0x00abed4c | `UNCONDITIONAL_JUMP`
<a id="insn-00abed3c"></a> `00abed3c` | `48 83 18 8b` | add x8,x26,x24, LSL #0x20 | `FALL_THROUGH`
<a id="insn-00abed40"></a> `00abed40` | `68 87 00 f8` | str x8,[x27], #0x8 | `FALL_THROUGH`
<a id="insn-00abed44"></a> `00abed44` | `7b 12 00 f9` | str x27,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abed48"></a> `00abed48` | `5a 07 00 91` | add x26,x26,#0x1 | `FALL_THROUGH`
<a id="insn-00abed4c"></a> `00abed4c` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abed50"></a> `00abed50` | `f7 c3 00 39` | strb w23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abed54"></a> `00abed54` | `3c 03 00 b9` | str w28,[x25] | `FALL_THROUGH`
<a id="insn-00abed58"></a> `00abed58` | `34 0b 00 79` | strh w20,[x25, #0x4] | `FALL_THROUGH`
<a id="insn-00abed5c"></a> `00abed5c` | `ff df 00 39` | strb wzr,[sp, #0x37] | `FALL_THROUGH`
<a id="insn-00abed60"></a> `00abed60` | `00 41 00 91` | add x0,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abed64"></a> `00abed64` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abed68"></a> `00abed68` | `a5 09 e6 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-00abed6c"></a> `00abed6c` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00abed70"></a> `00abed70` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abed74"></a> `00abed74` | `3f 19 00 71` | cmp w9,#0x6 | `FALL_THROUGH`
<a id="insn-00abed78"></a> `00abed78` | `e9 c3 40 39` | ldrb w9,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abed7c"></a> `00abed7c` | `08 01 9f 9a` | csel x8,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-00abed80"></a> `00abed80` | `16 55 41 a9` | ldp x22,x21,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abed84"></a> `00abed84` | `69 00 00 36` | tbz w9,#0x0,0x00abed90 | `CONDITIONAL_JUMP`
<a id="insn-00abed88"></a> `00abed88` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abed8c"></a> `00abed8c` | `15 69 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abed90"></a> `00abed90` | `a8 02 16 cb` | sub x8,x21,x22 | `FALL_THROUGH`
<a id="insn-00abed94"></a> `00abed94` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00abed98"></a> `00abed98` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-00abed9c"></a> `00abed9c` | `49 11 00 54` | b.ls 0x00abefc4 | `CONDITIONAL_JUMP`
<a id="insn-00abeda0"></a> `00abeda0` | `00 16 80 52` | mov w0,#0xb0 | `FALL_THROUGH`
<a id="insn-00abeda4"></a> `00abeda4` | `07 69 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abeda8"></a> `00abeda8` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00abedac"></a> `00abedac` | `7b a2 40 a9` | ldp x27,x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abedb0"></a> `00abedb0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00abedb4"></a> `00abedb4` | `e0 1b 00 f9` | str x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abedb8"></a> `00abedb8` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00abedbc"></a> `00abedbc` | `00 80 00 ad` | stp q0,q0,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abedc0"></a> `00abedc0` | `00 80 01 ad` | stp q0,q0,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00abedc4"></a> `00abedc4` | `00 80 02 ad` | stp q0,q0,[x0, #0x50] | `FALL_THROUGH`
<a id="insn-00abedc8"></a> `00abedc8` | `00 80 03 ad` | stp q0,q0,[x0, #0x70] | `FALL_THROUGH`
<a id="insn-00abedcc"></a> `00abedcc` | `00 80 04 ad` | stp q0,q0,[x0, #0x90] | `FALL_THROUGH`
<a id="insn-00abedd0"></a> `00abedd0` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-00abedd4"></a> `00abedd4` | `82 00 00 54` | b.cs 0x00abede4 | `CONDITIONAL_JUMP`
<a id="insn-00abedd8"></a> `00abedd8` | `ff 1b 00 f9` | str xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abeddc"></a> `00abeddc` | `75 87 00 f8` | str x21,[x27], #0x8 | `FALL_THROUGH`
<a id="insn-00abede0"></a> `00abede0` | `27 00 00 14` | b 0x00abee7c | `UNCONDITIONAL_JUMP`
<a id="insn-00abede4"></a> `00abede4` | `76 02 40 f9` | ldr x22,[x19] | `FALL_THROUGH`
<a id="insn-00abede8"></a> `00abede8` | `77 03 16 cb` | sub x23,x27,x22 | `FALL_THROUGH`
<a id="insn-00abedec"></a> `00abedec` | `fb fe 43 93` | asr x27,x23,#0x3 | `FALL_THROUGH`
<a id="insn-00abedf0"></a> `00abedf0` | `69 07 00 91` | add x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00abedf4"></a> `00abedf4` | `2a fd 7d d3` | lsr x10,x9,#0x3d | `FALL_THROUGH`
<a id="insn-00abedf8"></a> `00abedf8` | `2a 21 00 b5` | cbnz x10,0x00abf21c | `CONDITIONAL_JUMP`
<a id="insn-00abedfc"></a> `00abedfc` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00abee00"></a> `00abee00` | `0a fd 42 93` | asr x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abee04"></a> `00abee04` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00abee08"></a> `00abee08` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00abee0c"></a> `00abee0c` | `ea ef 7d b2` | orr x10,xzr,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00abee10"></a> `00abee10` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00abee14"></a> `00abee14` | `08 00 fc 92` | mov x8,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00abee18"></a> `00abee18` | `3c 31 88 9a` | csel x28,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abee1c"></a> `00abee1c` | `fc 00 00 b4` | cbz x28,0x00abee38 | `CONDITIONAL_JUMP`
<a id="insn-00abee20"></a> `00abee20` | `88 ff 7d d3` | lsr x8,x28,#0x3d | `FALL_THROUGH`
<a id="insn-00abee24"></a> `00abee24` | `68 21 00 b5` | cbnz x8,0x00abf250 | `CONDITIONAL_JUMP`
<a id="insn-00abee28"></a> `00abee28` | `80 f3 7d d3` | lsl x0,x28,#0x3 | `FALL_THROUGH`
<a id="insn-00abee2c"></a> `00abee2c` | `e5 68 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abee30"></a> `00abee30` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00abee34"></a> `00abee34` | `02 00 00 14` | b 0x00abee3c | `UNCONDITIONAL_JUMP`
<a id="insn-00abee38"></a> `00abee38` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00abee3c"></a> `00abee3c` | `1b 0f 1b 8b` | add x27,x24,x27, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00abee40"></a> `00abee40` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abee44"></a> `00abee44` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00abee48"></a> `00abee48` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00abee4c"></a> `00abee4c` | `1c 0f 1c 8b` | add x28,x24,x28, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00abee50"></a> `00abee50` | `ff 1b 00 f9` | str xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abee54"></a> `00abee54` | `75 87 00 f8` | str x21,[x27], #0x8 | `FALL_THROUGH`
<a id="insn-00abee58"></a> `00abee58` | `36 69 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00abee5c"></a> `00abee5c` | `78 6e 00 a9` | stp x24,x27,[x19] | `FALL_THROUGH`
<a id="insn-00abee60"></a> `00abee60` | `7c 0a 00 f9` | str x28,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abee64"></a> `00abee64` | `76 00 00 b4` | cbz x22,0x00abee70 | `CONDITIONAL_JUMP`
<a id="insn-00abee68"></a> `00abee68` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abee6c"></a> `00abee6c` | `dd 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abee70"></a> `00abee70` | `3c 6d 8c 52` | mov w28,#0x6369 | `FALL_THROUGH`
<a id="insn-00abee74"></a> `00abee74` | `97 01 80 52` | mov w23,#0xc | `FALL_THROUGH`
<a id="insn-00abee78"></a> `00abee78` | `fc cd ad 72` | movk w28,#0x6e6f, LSL #16 | `FALL_THROUGH`
<a id="insn-00abee7c"></a> `00abee7c` | `e1 1b 40 f9` | ldr x1,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abee80"></a> `00abee80` | `7b 06 00 f9` | str x27,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abee84"></a> `00abee84` | `ff 1b 00 f9` | str xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abee88"></a> `00abee88` | `81 00 00 b4` | cbz x1,0x00abee98 | `CONDITIONAL_JUMP`
<a id="insn-00abee8c"></a> `00abee8c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abee90"></a> `00abee90` | `b2 b1 f6 97` | bl 0x0086b558 | `UNCONDITIONAL_CALL`
<a id="insn-00abee94"></a> `00abee94` | `7b 06 40 f9` | ldr x27,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abee98"></a> `00abee98` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00abee9c"></a> `00abee9c` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00abeea0"></a> `00abeea0` | `40 19 00 54` | b.eq 0x00abf1c8 | `CONDITIONAL_JUMP`
<a id="insn-00abeea4"></a> `00abeea4` | `75 83 5f f8` | ldur x21,[x27, #-0x8] | `FALL_THROUGH`
<a id="insn-00abeea8"></a> `00abeea8` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abeeac"></a> `00abeeac` | `f7 c3 00 39` | strb w23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abeeb0"></a> `00abeeb0` | `3c 03 00 b9` | str w28,[x25] | `FALL_THROUGH`
<a id="insn-00abeeb4"></a> `00abeeb4` | `34 0b 00 79` | strh w20,[x25, #0x4] | `FALL_THROUGH`
<a id="insn-00abeeb8"></a> `00abeeb8` | `ff df 00 39` | strb wzr,[sp, #0x37] | `FALL_THROUGH`
<a id="insn-00abeebc"></a> `00abeebc` | `00 41 00 91` | add x0,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abeec0"></a> `00abeec0` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abeec4"></a> `00abeec4` | `4e 09 e6 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-00abeec8"></a> `00abeec8` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00abeecc"></a> `00abeecc` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abeed0"></a> `00abeed0` | `3f 19 00 71` | cmp w9,#0x6 | `FALL_THROUGH`
<a id="insn-00abeed4"></a> `00abeed4` | `08 01 9f 9a` | csel x8,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-00abeed8"></a> `00abeed8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abeedc"></a> `00abeedc` | `08 79 7a f8` | ldr x8,[x8, x26, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00abeee0"></a> `00abeee0` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abeee4"></a> `00abeee4` | `3f 1d 00 71` | cmp w9,#0x7 | `FALL_THROUGH`
<a id="insn-00abeee8"></a> `00abeee8` | `01 01 9f 9a` | csel x1,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-00abeeec"></a> `00abeeec` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abeef0"></a> `00abeef0` | `49 f7 ff 97` | bl 0x00abcc14 | `UNCONDITIONAL_CALL`
<a id="insn-00abeef4"></a> `00abeef4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abeef8"></a> `00abeef8` | `68 00 00 36` | tbz w8,#0x0,0x00abef04 | `CONDITIONAL_JUMP`
<a id="insn-00abeefc"></a> `00abeefc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abef00"></a> `00abef00` | `b8 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abef04"></a> `00abef04` | `69 22 40 a9` | ldp x9,x8,[x19] | `FALL_THROUGH`
<a id="insn-00abef08"></a> `00abef08` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abef0c"></a> `00abef0c` | `c0 16 00 54` | b.eq 0x00abf1e4 | `CONDITIONAL_JUMP`
<a id="insn-00abef10"></a> `00abef10` | `09 81 5f f8` | ldur x9,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00abef14"></a> `00abef14` | `7b 22 42 a9` | ldp x27,x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abef18"></a> `00abef18` | `38 45 40 b9` | ldr w24,[x9, #0x44] | `FALL_THROUGH`
<a id="insn-00abef1c"></a> `00abef1c` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00abef20"></a> `00abef20` | `e3 f0 ff 54` | b.cc 0x00abed3c | `CONDITIONAL_JUMP`
<a id="insn-00abef24"></a> `00abef24` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abef28"></a> `00abef28` | `35 01 40 f9` | ldr x21,[x9] | `FALL_THROUGH`
<a id="insn-00abef2c"></a> `00abef2c` | `76 03 15 cb` | sub x22,x27,x21 | `FALL_THROUGH`
<a id="insn-00abef30"></a> `00abef30` | `db fe 43 93` | asr x27,x22,#0x3 | `FALL_THROUGH`
<a id="insn-00abef34"></a> `00abef34` | `69 07 00 91` | add x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00abef38"></a> `00abef38` | `2a fd 7d d3` | lsr x10,x9,#0x3d | `FALL_THROUGH`
<a id="insn-00abef3c"></a> `00abef3c` | `2a 16 00 b5` | cbnz x10,0x00abf200 | `CONDITIONAL_JUMP`
<a id="insn-00abef40"></a> `00abef40` | `08 01 15 cb` | sub x8,x8,x21 | `FALL_THROUGH`
<a id="insn-00abef44"></a> `00abef44` | `0a fd 42 93` | asr x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abef48"></a> `00abef48` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00abef4c"></a> `00abef4c` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00abef50"></a> `00abef50` | `ea ef 7d b2` | orr x10,xzr,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00abef54"></a> `00abef54` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00abef58"></a> `00abef58` | `08 00 fc 92` | mov x8,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00abef5c"></a> `00abef5c` | `3c 31 88 9a` | csel x28,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abef60"></a> `00abef60` | `fc 00 00 b4` | cbz x28,0x00abef7c | `CONDITIONAL_JUMP`
<a id="insn-00abef64"></a> `00abef64` | `88 ff 7d d3` | lsr x8,x28,#0x3d | `FALL_THROUGH`
<a id="insn-00abef68"></a> `00abef68` | `88 16 00 b5` | cbnz x8,0x00abf238 | `CONDITIONAL_JUMP`
<a id="insn-00abef6c"></a> `00abef6c` | `80 f3 7d d3` | lsl x0,x28,#0x3 | `FALL_THROUGH`
<a id="insn-00abef70"></a> `00abef70` | `94 68 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abef74"></a> `00abef74` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abef78"></a> `00abef78` | `02 00 00 14` | b 0x00abef80 | `UNCONDITIONAL_JUMP`
<a id="insn-00abef7c"></a> `00abef7c` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00abef80"></a> `00abef80` | `fb 0e 1b 8b` | add x27,x23,x27, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00abef84"></a> `00abef84` | `48 83 18 8b` | add x8,x26,x24, LSL #0x20 | `FALL_THROUGH`
<a id="insn-00abef88"></a> `00abef88` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00abef8c"></a> `00abef8c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00abef90"></a> `00abef90` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00abef94"></a> `00abef94` | `f8 0e 1c 8b` | add x24,x23,x28, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00abef98"></a> `00abef98` | `68 87 00 f8` | str x8,[x27], #0x8 | `FALL_THROUGH`
<a id="insn-00abef9c"></a> `00abef9c` | `e5 68 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00abefa0"></a> `00abefa0` | `77 ee 01 a9` | stp x23,x27,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00abefa4"></a> `00abefa4` | `78 16 00 f9` | str x24,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00abefa8"></a> `00abefa8` | `75 00 00 b4` | cbz x21,0x00abefb4 | `CONDITIONAL_JUMP`
<a id="insn-00abefac"></a> `00abefac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abefb0"></a> `00abefb0` | `8c 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abefb4"></a> `00abefb4` | `3c 6d 8c 52` | mov w28,#0x6369 | `FALL_THROUGH`
<a id="insn-00abefb8"></a> `00abefb8` | `97 01 80 52` | mov w23,#0xc | `FALL_THROUGH`
<a id="insn-00abefbc"></a> `00abefbc` | `fc cd ad 72` | movk w28,#0x6e6f, LSL #16 | `FALL_THROUGH`
<a id="insn-00abefc0"></a> `00abefc0` | `61 ff ff 17` | b 0x00abed44 | `UNCONDITIONAL_JUMP`
<a id="insn-00abefc4"></a> `00abefc4` | `74 d6 41 a9` | ldp x20,x21,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00abefc8"></a> `00abefc8` | `a8 02 14 cb` | sub x8,x21,x20 | `FALL_THROUGH`
<a id="insn-00abefcc"></a> `00abefcc` | `16 fd 43 93` | asr x22,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00abefd0"></a> `00abefd0` | `df 06 00 f1` | cmp x22,#0x1 | `FALL_THROUGH`
<a id="insn-00abefd4"></a> `00abefd4` | `8b 01 00 54` | b.lt 0x00abf004 | `CONDITIONAL_JUMP`
<a id="insn-00abefd8"></a> `00abefd8` | `f8 0e 00 d0` | adrp x24,0xc9c000 | `FALL_THROUGH`
<a id="insn-00abefdc"></a> `00abefdc` | `f7 03 16 aa` | mov x23,x22 | `FALL_THROUGH`
<a id="insn-00abefe0"></a> `00abefe0` | `18 2b 44 f9` | ldr x24,[x24, #0x850] | `FALL_THROUGH`
<a id="insn-00abefe4"></a> `00abefe4` | `e0 f2 7d d3` | lsl x0,x23,#0x3 | `FALL_THROUGH`
<a id="insn-00abefe8"></a> `00abefe8` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00abefec"></a> `00abefec` | `e5 72 06 94` | bl 0x00c5bb80 | `UNCONDITIONAL_CALL`
<a id="insn-00abeff0"></a> `00abeff0` | `80 01 00 b5` | cbnz x0,0x00abf020 | `CONDITIONAL_JUMP`
<a id="insn-00abeff4"></a> `00abeff4` | `e8 fe 41 d3` | lsr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00abeff8"></a> `00abeff8` | `ff 06 00 f1` | cmp x23,#0x1 | `FALL_THROUGH`
<a id="insn-00abeffc"></a> `00abeffc` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00abf000"></a> `00abf000` | `28 ff ff 54` | b.hi 0x00abefe4 | `CONDITIONAL_JUMP`
<a id="insn-00abf004"></a> `00abf004` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abf008"></a> `00abf008` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00abf00c"></a> `00abf00c` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00abf010"></a> `00abf010` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00abf014"></a> `00abf014` | `e4 03 1f aa` | mov x4,xzr | `FALL_THROUGH`
<a id="insn-00abf018"></a> `00abf018` | `b7 0c 00 94` | bl 0x00ac22f4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf01c"></a> `00abf01c` | `0a 00 00 14` | b 0x00abf044 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf020"></a> `00abf020` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00abf024"></a> `00abf024` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abf028"></a> `00abf028` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00abf02c"></a> `00abf02c` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00abf030"></a> `00abf030` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00abf034"></a> `00abf034` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00abf038"></a> `00abf038` | `af 0c 00 94` | bl 0x00ac22f4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf03c"></a> `00abf03c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abf040"></a> `00abf040` | `68 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf044"></a> `00abf044` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abf048"></a> `00abf048` | `60 26 e7 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-00abf04c"></a> `00abf04c` | `f4 17 40 f9` | ldr x20,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abf050"></a> `00abf050` | `74 01 00 b4` | cbz x20,0x00abf07c | `CONDITIONAL_JUMP`
<a id="insn-00abf054"></a> `00abf054` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00abf058"></a> `00abf058` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00abf05c"></a> `00abf05c` | `f1 57 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00abf060"></a> `00abf060` | `e0 00 00 b5` | cbnz x0,0x00abf07c | `CONDITIONAL_JUMP`
<a id="insn-00abf064"></a> `00abf064` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00abf068"></a> `00abf068` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abf06c"></a> `00abf06c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abf070"></a> `00abf070` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00abf074"></a> `00abf074` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abf078"></a> `00abf078` | `4e 68 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf07c"></a> `00abf07c` | `29 bf ff b0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-00abf080"></a> `00abf080` | `29 0d 30 91` | add x9,x9,#0xc03 | `FALL_THROUGH`
<a id="insn-00abf084"></a> `00abf084` | `48 03 80 52` | mov w8,#0x1a | `FALL_THROUGH`
<a id="insn-00abf088"></a> `00abf088` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00abf08c"></a> `00abf08c` | `29 51 40 f8` | ldur x9,[x9, #0x5] | `FALL_THROUGH`
<a id="insn-00abf090"></a> `00abf090` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf094"></a> `00abf094` | `ff fb 00 39` | strb wzr,[sp, #0x3e] | `FALL_THROUGH`
<a id="insn-00abf098"></a> `00abf098` | `ea 13 03 f8` | stur x10,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00abf09c"></a> `00abf09c` | `e9 63 03 f8` | stur x9,[sp, #0x36] | `FALL_THROUGH`
<a id="insn-00abf0a0"></a> `00abf0a0` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abf0a4"></a> `00abf0a4` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abf0a8"></a> `00abf0a8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abf0ac"></a> `00abf0ac` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abf0b0"></a> `00abf0b0` | `d4 4c 01 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-00abf0b4"></a> `00abf0b4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf0b8"></a> `00abf0b8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00abf0bc"></a> `00abf0bc` | `68 00 00 36` | tbz w8,#0x0,0x00abf0c8 | `CONDITIONAL_JUMP`
<a id="insn-00abf0c0"></a> `00abf0c0` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf0c4"></a> `00abf0c4` | `47 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf0c8"></a> `00abf0c8` | `f4 01 00 36` | tbz w20,#0x0,0x00abf104 | `CONDITIONAL_JUMP`
<a id="insn-00abf0cc"></a> `00abf0cc` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abf0d0"></a> `00abf0d0` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abf0d4"></a> `00abf0d4` | `40 01 00 54` | b.eq 0x00abf0fc | `CONDITIONAL_JUMP`
<a id="insn-00abf0d8"></a> `00abf0d8` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00abf0dc"></a> `00abf0dc` | `00 79 74 f8` | ldr x0,[x8, x20, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00abf0e0"></a> `00abf0e0` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abf0e4"></a> `00abf0e4` | `86 fa ff 97` | bl 0x00abdafc | `UNCONDITIONAL_CALL`
<a id="insn-00abf0e8"></a> `00abf0e8` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abf0ec"></a> `00abf0ec` | `94 06 00 91` | add x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00abf0f0"></a> `00abf0f0` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abf0f4"></a> `00abf0f4` | `9f 0e 89 eb` | cmp x20,x9, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abf0f8"></a> `00abf0f8` | `23 ff ff 54` | b.cc 0x00abf0dc | `CONDITIONAL_JUMP`
<a id="insn-00abf0fc"></a> `00abf0fc` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abf100"></a> `00abf100` | `32 26 e7 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-00abf104"></a> `00abf104` | `e8 0e 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-00abf108"></a> `00abf108` | `f5 0e 00 90` | adrp x21,0xc9b000 | `FALL_THROUGH`
<a id="insn-00abf10c"></a> `00abf10c` | `f4 23 01 91` | add x20,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abf110"></a> `00abf110` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-00abf114"></a> `00abf114` | `b5 76 47 f9` | ldr x21,[x21, #0xee8] | `FALL_THROUGH`
<a id="insn-00abf118"></a> `00abf118` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-00abf11c"></a> `00abf11c` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-00abf120"></a> `00abf120` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abf124"></a> `00abf124` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abf128"></a> `00abf128` | `e9 4b 00 f9` | str x9,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abf12c"></a> `00abf12c` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00abf130"></a> `00abf130` | `a9 0e 40 f9` | ldr x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00abf134"></a> `00abf134` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abf138"></a> `00abf138` | `e8 0e 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-00abf13c"></a> `00abf13c` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-00abf140"></a> `00abf140` | `e9 63 43 39` | ldrb w9,[sp, #0xd8] | `FALL_THROUGH`
<a id="insn-00abf144"></a> `00abf144` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abf148"></a> `00abf148` | `e8 4f 00 f9` | str x8,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-00abf14c"></a> `00abf14c` | `69 00 00 36` | tbz w9,#0x0,0x00abf158 | `CONDITIONAL_JUMP`
<a id="insn-00abf150"></a> `00abf150` | `e0 77 40 f9` | ldr x0,[sp, #0xe8] | `FALL_THROUGH`
<a id="insn-00abf154"></a> `00abf154` | `23 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf158"></a> `00abf158` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-00abf15c"></a> `00abf15c` | `5d 68 06 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf160"></a> `00abf160` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00abf164"></a> `00abf164` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf168"></a> `00abf168` | `5e 68 06 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf16c"></a> `00abf16c` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-00abf170"></a> `00abf170` | `60 68 06 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf174"></a> `00abf174` | `e8 a3 41 39` | ldrb w8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00abf178"></a> `00abf178` | `68 00 00 36` | tbz w8,#0x0,0x00abf184 | `CONDITIONAL_JUMP`
<a id="insn-00abf17c"></a> `00abf17c` | `e0 3f 40 f9` | ldr x0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00abf180"></a> `00abf180` | `18 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf184"></a> `00abf184` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf188"></a> `00abf188` | `60 00 00 b4` | cbz x0,0x00abf194 | `CONDITIONAL_JUMP`
<a id="insn-00abf18c"></a> `00abf18c` | `e0 2f 00 f9` | str x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abf190"></a> `00abf190` | `14 68 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf194"></a> `00abf194` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf198"></a> `00abf198` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf19c"></a> `00abf19c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf1a0"></a> `00abf1a0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf1a4"></a> `00abf1a4` | `c1 0c 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf1a8"></a> `00abf1a8` | `ff c3 06 91` | add sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-00abf1ac"></a> `00abf1ac` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf1b0"></a> `00abf1b0` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf1b4"></a> `00abf1b4` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf1b8"></a> `00abf1b8` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abf1bc"></a> `00abf1bc` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf1c0"></a> `00abf1c0` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00abf1c4"></a> `00abf1c4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abf1c8"></a> `00abf1c8` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf1cc"></a> `00abf1cc` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf1d0"></a> `00abf1d0` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf1d4"></a> `00abf1d4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf1d8"></a> `00abf1d8` | `21 0b 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf1dc"></a> `00abf1dc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf1e0"></a> `00abf1e0` | `3b 0c 00 94` | bl 0x00ac22cc | `UNCONDITIONAL_CALL`
<a id="insn-00abf1e4"></a> `00abf1e4` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf1e8"></a> `00abf1e8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf1ec"></a> `00abf1ec` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf1f0"></a> `00abf1f0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf1f4"></a> `00abf1f4` | `41 0a 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf1f8"></a> `00abf1f8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf1fc"></a> `00abf1fc` | `34 0c 00 94` | bl 0x00ac22cc | `UNCONDITIONAL_CALL`
<a id="insn-00abf200"></a> `00abf200` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf204"></a> `00abf204` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf208"></a> `00abf208` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf20c"></a> `00abf20c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf210"></a> `00abf210` | `61 09 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf214"></a> `00abf214` | `e0 07 40 f9` | ldr x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abf218"></a> `00abf218` | `32 0c 00 94` | bl 0x00ac22e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf21c"></a> `00abf21c` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf220"></a> `00abf220` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf224"></a> `00abf224` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf228"></a> `00abf228` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf22c"></a> `00abf22c` | `81 08 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf230"></a> `00abf230` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf234"></a> `00abf234` | `21 0c 00 94` | bl 0x00ac22b8 | `UNCONDITIONAL_CALL`
<a id="insn-00abf238"></a> `00abf238` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf23c"></a> `00abf23c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf240"></a> `00abf240` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf244"></a> `00abf244` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf248"></a> `00abf248` | `a1 07 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf24c"></a> `00abf24c` | `f9 07 e6 97` | bl 0x00441230 | `CALL_TERMINATOR`
<a id="insn-00abf250"></a> `00abf250` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00abf254"></a> `00abf254` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abf258"></a> `00abf258` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abf25c"></a> `00abf25c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf260"></a> `00abf260` | `e1 06 00 54` | b.ne 0x00abf33c | `CONDITIONAL_JUMP`
<a id="insn-00abf264"></a> `00abf264` | `f3 07 e6 97` | bl 0x00441230 | `CALL_TERMINATOR`
<a id="insn-00abf33c"></a> `00abf33c` | `b5 67 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abebd4`](#insn-00abebd4) 範囲 `[['00abebd4', '00abebdb']]`
  - `FALL_THROUGH` [`00abebd8`](#insn-00abebd8) → [`00abebdc`](#insn-00abebdc)
- ブロック [`00abebdc`](#insn-00abebdc) 範囲 `[['00abebdc', '00abebf7']]`
  - `FALL_THROUGH` [`00abebf4`](#insn-00abebf4) → [`00abebf8`](#insn-00abebf8)
- ブロック [`00abebf8`](#insn-00abebf8) 範囲 `[['00abebf8', '00abec5f']]`
  - `CONDITIONAL_JUMP` [`00abec5c`](#insn-00abec5c) → [`00abec68`](#insn-00abec68)
  - `FALL_THROUGH` [`00abec5c`](#insn-00abec5c) → [`00abec60`](#insn-00abec60)
- ブロック [`00abec60`](#insn-00abec60) 範囲 `[['00abec60', '00abec67']]`
  - `FALL_THROUGH` [`00abec64`](#insn-00abec64) → [`00abec68`](#insn-00abec68)
- ブロック [`00abec68`](#insn-00abec68) 範囲 `[['00abec68', '00abec6b']]`
  - `CONDITIONAL_JUMP` [`00abec68`](#insn-00abec68) → [`00abf07c`](#insn-00abf07c)
  - `FALL_THROUGH` [`00abec68`](#insn-00abec68) → [`00abec6c`](#insn-00abec6c)
- ブロック [`00abec6c`](#insn-00abec6c) 範囲 `[['00abec6c', '00abec77']]`
  - `FALL_THROUGH` [`00abec74`](#insn-00abec74) → [`00abec78`](#insn-00abec78)
- ブロック [`00abec78`](#insn-00abec78) 範囲 `[['00abec78', '00abec97']]`
  - `CONDITIONAL_JUMP` [`00abec94`](#insn-00abec94) → [`00abecc0`](#insn-00abecc0)
  - `FALL_THROUGH` [`00abec94`](#insn-00abec94) → [`00abec98`](#insn-00abec98)
- ブロック [`00abec98`](#insn-00abec98) 範囲 `[['00abec98', '00abec9b']]`
  - `FALL_THROUGH` [`00abec98`](#insn-00abec98) → [`00abec9c`](#insn-00abec9c)
- ブロック [`00abec9c`](#insn-00abec9c) 範囲 `[['00abec9c', '00abeca7']]`
  - `CONDITIONAL_JUMP` [`00abeca4`](#insn-00abeca4) → [`00abecc0`](#insn-00abecc0)
  - `FALL_THROUGH` [`00abeca4`](#insn-00abeca4) → [`00abeca8`](#insn-00abeca8)
- ブロック [`00abeca8`](#insn-00abeca8) 範囲 `[['00abeca8', '00abecb7']]`
  - `FALL_THROUGH` [`00abecb4`](#insn-00abecb4) → [`00abecb8`](#insn-00abecb8)
- ブロック [`00abecb8`](#insn-00abecb8) 範囲 `[['00abecb8', '00abecbf']]`
  - `FALL_THROUGH` [`00abecbc`](#insn-00abecbc) → [`00abecc0`](#insn-00abecc0)
- ブロック [`00abecc0`](#insn-00abecc0) 範囲 `[['00abecc0', '00abecc7']]`
  - `CONDITIONAL_JUMP` [`00abecc4`](#insn-00abecc4) → [`00abecd0`](#insn-00abecd0)
  - `FALL_THROUGH` [`00abecc4`](#insn-00abecc4) → [`00abecc8`](#insn-00abecc8)
- ブロック [`00abecc8`](#insn-00abecc8) 範囲 `[['00abecc8', '00abeccf']]`
  - `FALL_THROUGH` [`00abeccc`](#insn-00abeccc) → [`00abecd0`](#insn-00abecd0)
- ブロック [`00abecd0`](#insn-00abecd0) 範囲 `[['00abecd0', '00abecdb']]`
  - `CONDITIONAL_JUMP` [`00abecd8`](#insn-00abecd8) → [`00abed08`](#insn-00abed08)
  - `FALL_THROUGH` [`00abecd8`](#insn-00abecd8) → [`00abecdc`](#insn-00abecdc)
- ブロック [`00abecdc`](#insn-00abecdc) 範囲 `[['00abecdc', '00abece3']]`
  - `UNCONDITIONAL_JUMP` [`00abece0`](#insn-00abece0) → [`00abecf0`](#insn-00abecf0)
- ブロック [`00abece4`](#insn-00abece4) 範囲 `[['00abece4', '00abecef']]`
  - `CONDITIONAL_JUMP` [`00abecec`](#insn-00abecec) → [`00abed08`](#insn-00abed08)
  - `FALL_THROUGH` [`00abecec`](#insn-00abecec) → [`00abecf0`](#insn-00abecf0)
- ブロック [`00abecf0`](#insn-00abecf0) 範囲 `[['00abecf0', '00abecfb']]`
  - `CONDITIONAL_JUMP` [`00abecf8`](#insn-00abecf8) → [`00abece4`](#insn-00abece4)
  - `FALL_THROUGH` [`00abecf8`](#insn-00abecf8) → [`00abecfc`](#insn-00abecfc)
- ブロック [`00abecfc`](#insn-00abecfc) 範囲 `[['00abecfc', '00abed07']]`
  - `UNCONDITIONAL_JUMP` [`00abed04`](#insn-00abed04) → [`00abece4`](#insn-00abece4)
- ブロック [`00abed08`](#insn-00abed08) 範囲 `[['00abed08', '00abed17']]`
  - `FALL_THROUGH` [`00abed14`](#insn-00abed14) → [`00abed18`](#insn-00abed18)
- ブロック [`00abed18`](#insn-00abed18) 範囲 `[['00abed18', '00abed37']]`
  - `FALL_THROUGH` [`00abed34`](#insn-00abed34) → [`00abed38`](#insn-00abed38)
- ブロック [`00abed38`](#insn-00abed38) 範囲 `[['00abed38', '00abed3b']]`
  - `UNCONDITIONAL_JUMP` [`00abed38`](#insn-00abed38) → [`00abed4c`](#insn-00abed4c)
- ブロック [`00abed3c`](#insn-00abed3c) 範囲 `[['00abed3c', '00abed43']]`
  - `FALL_THROUGH` [`00abed40`](#insn-00abed40) → [`00abed44`](#insn-00abed44)
- ブロック [`00abed44`](#insn-00abed44) 範囲 `[['00abed44', '00abed4b']]`
  - `FALL_THROUGH` [`00abed48`](#insn-00abed48) → [`00abed4c`](#insn-00abed4c)
- ブロック [`00abed4c`](#insn-00abed4c) 範囲 `[['00abed4c', '00abed87']]`
  - `CONDITIONAL_JUMP` [`00abed84`](#insn-00abed84) → [`00abed90`](#insn-00abed90)
  - `FALL_THROUGH` [`00abed84`](#insn-00abed84) → [`00abed88`](#insn-00abed88)
- ブロック [`00abed88`](#insn-00abed88) 範囲 `[['00abed88', '00abed8f']]`
  - `FALL_THROUGH` [`00abed8c`](#insn-00abed8c) → [`00abed90`](#insn-00abed90)
- ブロック [`00abed90`](#insn-00abed90) 範囲 `[['00abed90', '00abed9f']]`
  - `CONDITIONAL_JUMP` [`00abed9c`](#insn-00abed9c) → [`00abefc4`](#insn-00abefc4)
  - `FALL_THROUGH` [`00abed9c`](#insn-00abed9c) → [`00abeda0`](#insn-00abeda0)
- ブロック [`00abeda0`](#insn-00abeda0) 範囲 `[['00abeda0', '00abedbf']]`
  - `FALL_THROUGH` [`00abedbc`](#insn-00abedbc) → [`00abedc0`](#insn-00abedc0)
- ブロック [`00abedc0`](#insn-00abedc0) 範囲 `[['00abedc0', '00abedd7']]`
  - `CONDITIONAL_JUMP` [`00abedd4`](#insn-00abedd4) → [`00abede4`](#insn-00abede4)
  - `FALL_THROUGH` [`00abedd4`](#insn-00abedd4) → [`00abedd8`](#insn-00abedd8)
- ブロック [`00abedd8`](#insn-00abedd8) 範囲 `[['00abedd8', '00abeddb']]`
  - `FALL_THROUGH` [`00abedd8`](#insn-00abedd8) → [`00abeddc`](#insn-00abeddc)
- ブロック [`00abeddc`](#insn-00abeddc) 範囲 `[['00abeddc', '00abeddf']]`
  - `FALL_THROUGH` [`00abeddc`](#insn-00abeddc) → [`00abede0`](#insn-00abede0)
- ブロック [`00abede0`](#insn-00abede0) 範囲 `[['00abede0', '00abede3']]`
  - `UNCONDITIONAL_JUMP` [`00abede0`](#insn-00abede0) → [`00abee7c`](#insn-00abee7c)
- ブロック [`00abede4`](#insn-00abede4) 範囲 `[['00abede4', '00abedfb']]`
  - `CONDITIONAL_JUMP` [`00abedf8`](#insn-00abedf8) → [`00abf21c`](#insn-00abf21c)
  - `FALL_THROUGH` [`00abedf8`](#insn-00abedf8) → [`00abedfc`](#insn-00abedfc)
- ブロック [`00abedfc`](#insn-00abedfc) 範囲 `[['00abedfc', '00abee1f']]`
  - `CONDITIONAL_JUMP` [`00abee1c`](#insn-00abee1c) → [`00abee38`](#insn-00abee38)
  - `FALL_THROUGH` [`00abee1c`](#insn-00abee1c) → [`00abee20`](#insn-00abee20)
- ブロック [`00abee20`](#insn-00abee20) 範囲 `[['00abee20', '00abee23']]`
  - `FALL_THROUGH` [`00abee20`](#insn-00abee20) → [`00abee24`](#insn-00abee24)
- ブロック [`00abee24`](#insn-00abee24) 範囲 `[['00abee24', '00abee27']]`
  - `CONDITIONAL_JUMP` [`00abee24`](#insn-00abee24) → [`00abf250`](#insn-00abf250)
  - `FALL_THROUGH` [`00abee24`](#insn-00abee24) → [`00abee28`](#insn-00abee28)
- ブロック [`00abee28`](#insn-00abee28) 範囲 `[['00abee28', '00abee37']]`
  - `UNCONDITIONAL_JUMP` [`00abee34`](#insn-00abee34) → [`00abee3c`](#insn-00abee3c)
- ブロック [`00abee38`](#insn-00abee38) 範囲 `[['00abee38', '00abee3b']]`
  - `FALL_THROUGH` [`00abee38`](#insn-00abee38) → [`00abee3c`](#insn-00abee3c)
- ブロック [`00abee3c`](#insn-00abee3c) 範囲 `[['00abee3c', '00abee67']]`
  - `CONDITIONAL_JUMP` [`00abee64`](#insn-00abee64) → [`00abee70`](#insn-00abee70)
  - `FALL_THROUGH` [`00abee64`](#insn-00abee64) → [`00abee68`](#insn-00abee68)
- ブロック [`00abee68`](#insn-00abee68) 範囲 `[['00abee68', '00abee6b']]`
  - `FALL_THROUGH` [`00abee68`](#insn-00abee68) → [`00abee6c`](#insn-00abee6c)
- ブロック [`00abee6c`](#insn-00abee6c) 範囲 `[['00abee6c', '00abee6f']]`
  - `FALL_THROUGH` [`00abee6c`](#insn-00abee6c) → [`00abee70`](#insn-00abee70)
- ブロック [`00abee70`](#insn-00abee70) 範囲 `[['00abee70', '00abee7b']]`
  - `FALL_THROUGH` [`00abee78`](#insn-00abee78) → [`00abee7c`](#insn-00abee7c)
- ブロック [`00abee7c`](#insn-00abee7c) 範囲 `[['00abee7c', '00abee8b']]`
  - `CONDITIONAL_JUMP` [`00abee88`](#insn-00abee88) → [`00abee98`](#insn-00abee98)
  - `FALL_THROUGH` [`00abee88`](#insn-00abee88) → [`00abee8c`](#insn-00abee8c)
- ブロック [`00abee8c`](#insn-00abee8c) 範囲 `[['00abee8c', '00abee97']]`
  - `FALL_THROUGH` [`00abee94`](#insn-00abee94) → [`00abee98`](#insn-00abee98)
- ブロック [`00abee98`](#insn-00abee98) 範囲 `[['00abee98', '00abeea3']]`
  - `CONDITIONAL_JUMP` [`00abeea0`](#insn-00abeea0) → [`00abf1c8`](#insn-00abf1c8)
  - `FALL_THROUGH` [`00abeea0`](#insn-00abeea0) → [`00abeea4`](#insn-00abeea4)
- ブロック [`00abeea4`](#insn-00abeea4) 範囲 `[['00abeea4', '00abeefb']]`
  - `CONDITIONAL_JUMP` [`00abeef8`](#insn-00abeef8) → [`00abef04`](#insn-00abef04)
  - `FALL_THROUGH` [`00abeef8`](#insn-00abeef8) → [`00abeefc`](#insn-00abeefc)
- ブロック [`00abeefc`](#insn-00abeefc) 範囲 `[['00abeefc', '00abef03']]`
  - `FALL_THROUGH` [`00abef00`](#insn-00abef00) → [`00abef04`](#insn-00abef04)
- ブロック [`00abef04`](#insn-00abef04) 範囲 `[['00abef04', '00abef0f']]`
  - `CONDITIONAL_JUMP` [`00abef0c`](#insn-00abef0c) → [`00abf1e4`](#insn-00abf1e4)
  - `FALL_THROUGH` [`00abef0c`](#insn-00abef0c) → [`00abef10`](#insn-00abef10)
- ブロック [`00abef10`](#insn-00abef10) 範囲 `[['00abef10', '00abef23']]`
  - `CONDITIONAL_JUMP` [`00abef20`](#insn-00abef20) → [`00abed3c`](#insn-00abed3c)
  - `FALL_THROUGH` [`00abef20`](#insn-00abef20) → [`00abef24`](#insn-00abef24)
- ブロック [`00abef24`](#insn-00abef24) 範囲 `[['00abef24', '00abef3f']]`
  - `CONDITIONAL_JUMP` [`00abef3c`](#insn-00abef3c) → [`00abf200`](#insn-00abf200)
  - `FALL_THROUGH` [`00abef3c`](#insn-00abef3c) → [`00abef40`](#insn-00abef40)
- ブロック [`00abef40`](#insn-00abef40) 範囲 `[['00abef40', '00abef63']]`
  - `CONDITIONAL_JUMP` [`00abef60`](#insn-00abef60) → [`00abef7c`](#insn-00abef7c)
  - `FALL_THROUGH` [`00abef60`](#insn-00abef60) → [`00abef64`](#insn-00abef64)
- ブロック [`00abef64`](#insn-00abef64) 範囲 `[['00abef64', '00abef6b']]`
  - `CONDITIONAL_JUMP` [`00abef68`](#insn-00abef68) → [`00abf238`](#insn-00abf238)
  - `FALL_THROUGH` [`00abef68`](#insn-00abef68) → [`00abef6c`](#insn-00abef6c)
- ブロック [`00abef6c`](#insn-00abef6c) 範囲 `[['00abef6c', '00abef7b']]`
  - `UNCONDITIONAL_JUMP` [`00abef78`](#insn-00abef78) → [`00abef80`](#insn-00abef80)
- ブロック [`00abef7c`](#insn-00abef7c) 範囲 `[['00abef7c', '00abef7f']]`
  - `FALL_THROUGH` [`00abef7c`](#insn-00abef7c) → [`00abef80`](#insn-00abef80)
- ブロック [`00abef80`](#insn-00abef80) 範囲 `[['00abef80', '00abefab']]`
  - `CONDITIONAL_JUMP` [`00abefa8`](#insn-00abefa8) → [`00abefb4`](#insn-00abefb4)
  - `FALL_THROUGH` [`00abefa8`](#insn-00abefa8) → [`00abefac`](#insn-00abefac)
- ブロック [`00abefac`](#insn-00abefac) 範囲 `[['00abefac', '00abefb3']]`
  - `FALL_THROUGH` [`00abefb0`](#insn-00abefb0) → [`00abefb4`](#insn-00abefb4)
- ブロック [`00abefb4`](#insn-00abefb4) 範囲 `[['00abefb4', '00abefc3']]`
  - `UNCONDITIONAL_JUMP` [`00abefc0`](#insn-00abefc0) → [`00abed44`](#insn-00abed44)
- ブロック [`00abefc4`](#insn-00abefc4) 範囲 `[['00abefc4', '00abefd7']]`
  - `CONDITIONAL_JUMP` [`00abefd4`](#insn-00abefd4) → [`00abf004`](#insn-00abf004)
  - `FALL_THROUGH` [`00abefd4`](#insn-00abefd4) → [`00abefd8`](#insn-00abefd8)
- ブロック [`00abefd8`](#insn-00abefd8) 範囲 `[['00abefd8', '00abefe3']]`
  - `FALL_THROUGH` [`00abefe0`](#insn-00abefe0) → [`00abefe4`](#insn-00abefe4)
- ブロック [`00abefe4`](#insn-00abefe4) 範囲 `[['00abefe4', '00abeff3']]`
  - `CONDITIONAL_JUMP` [`00abeff0`](#insn-00abeff0) → [`00abf020`](#insn-00abf020)
  - `FALL_THROUGH` [`00abeff0`](#insn-00abeff0) → [`00abeff4`](#insn-00abeff4)
- ブロック [`00abeff4`](#insn-00abeff4) 範囲 `[['00abeff4', '00abf003']]`
  - `CONDITIONAL_JUMP` [`00abf000`](#insn-00abf000) → [`00abefe4`](#insn-00abefe4)
  - `FALL_THROUGH` [`00abf000`](#insn-00abf000) → [`00abf004`](#insn-00abf004)
- ブロック [`00abf004`](#insn-00abf004) 範囲 `[['00abf004', '00abf01f']]`
  - `UNCONDITIONAL_JUMP` [`00abf01c`](#insn-00abf01c) → [`00abf044`](#insn-00abf044)
- ブロック [`00abf020`](#insn-00abf020) 範囲 `[['00abf020', '00abf043']]`
  - `FALL_THROUGH` [`00abf040`](#insn-00abf040) → [`00abf044`](#insn-00abf044)
- ブロック [`00abf044`](#insn-00abf044) 範囲 `[['00abf044', '00abf053']]`
  - `CONDITIONAL_JUMP` [`00abf050`](#insn-00abf050) → [`00abf07c`](#insn-00abf07c)
  - `FALL_THROUGH` [`00abf050`](#insn-00abf050) → [`00abf054`](#insn-00abf054)
- ブロック [`00abf054`](#insn-00abf054) 範囲 `[['00abf054', '00abf063']]`
  - `CONDITIONAL_JUMP` [`00abf060`](#insn-00abf060) → [`00abf07c`](#insn-00abf07c)
  - `FALL_THROUGH` [`00abf060`](#insn-00abf060) → [`00abf064`](#insn-00abf064)
- ブロック [`00abf064`](#insn-00abf064) 範囲 `[['00abf064', '00abf07b']]`
  - `FALL_THROUGH` [`00abf078`](#insn-00abf078) → [`00abf07c`](#insn-00abf07c)
- ブロック [`00abf07c`](#insn-00abf07c) 範囲 `[['00abf07c', '00abf09f']]`
  - `FALL_THROUGH` [`00abf09c`](#insn-00abf09c) → [`00abf0a0`](#insn-00abf0a0)
- ブロック [`00abf0a0`](#insn-00abf0a0) 範囲 `[['00abf0a0', '00abf0bf']]`
  - `CONDITIONAL_JUMP` [`00abf0bc`](#insn-00abf0bc) → [`00abf0c8`](#insn-00abf0c8)
  - `FALL_THROUGH` [`00abf0bc`](#insn-00abf0bc) → [`00abf0c0`](#insn-00abf0c0)
- ブロック [`00abf0c0`](#insn-00abf0c0) 範囲 `[['00abf0c0', '00abf0c7']]`
  - `FALL_THROUGH` [`00abf0c4`](#insn-00abf0c4) → [`00abf0c8`](#insn-00abf0c8)
- ブロック [`00abf0c8`](#insn-00abf0c8) 範囲 `[['00abf0c8', '00abf0cb']]`
  - `CONDITIONAL_JUMP` [`00abf0c8`](#insn-00abf0c8) → [`00abf104`](#insn-00abf104)
  - `FALL_THROUGH` [`00abf0c8`](#insn-00abf0c8) → [`00abf0cc`](#insn-00abf0cc)
- ブロック [`00abf0cc`](#insn-00abf0cc) 範囲 `[['00abf0cc', '00abf0d7']]`
  - `CONDITIONAL_JUMP` [`00abf0d4`](#insn-00abf0d4) → [`00abf0fc`](#insn-00abf0fc)
  - `FALL_THROUGH` [`00abf0d4`](#insn-00abf0d4) → [`00abf0d8`](#insn-00abf0d8)
- ブロック [`00abf0d8`](#insn-00abf0d8) 範囲 `[['00abf0d8', '00abf0db']]`
  - `FALL_THROUGH` [`00abf0d8`](#insn-00abf0d8) → [`00abf0dc`](#insn-00abf0dc)
- ブロック [`00abf0dc`](#insn-00abf0dc) 範囲 `[['00abf0dc', '00abf0fb']]`
  - `CONDITIONAL_JUMP` [`00abf0f8`](#insn-00abf0f8) → [`00abf0dc`](#insn-00abf0dc)
  - `FALL_THROUGH` [`00abf0f8`](#insn-00abf0f8) → [`00abf0fc`](#insn-00abf0fc)
- ブロック [`00abf0fc`](#insn-00abf0fc) 範囲 `[['00abf0fc', '00abf103']]`
  - `FALL_THROUGH` [`00abf100`](#insn-00abf100) → [`00abf104`](#insn-00abf104)
- ブロック [`00abf104`](#insn-00abf104) 範囲 `[['00abf104', '00abf147']]`
  - `FALL_THROUGH` [`00abf144`](#insn-00abf144) → [`00abf148`](#insn-00abf148)
- ブロック [`00abf148`](#insn-00abf148) 範囲 `[['00abf148', '00abf14f']]`
  - `CONDITIONAL_JUMP` [`00abf14c`](#insn-00abf14c) → [`00abf158`](#insn-00abf158)
  - `FALL_THROUGH` [`00abf14c`](#insn-00abf14c) → [`00abf150`](#insn-00abf150)
- ブロック [`00abf150`](#insn-00abf150) 範囲 `[['00abf150', '00abf157']]`
  - `FALL_THROUGH` [`00abf154`](#insn-00abf154) → [`00abf158`](#insn-00abf158)
- ブロック [`00abf158`](#insn-00abf158) 範囲 `[['00abf158', '00abf17b']]`
  - `CONDITIONAL_JUMP` [`00abf178`](#insn-00abf178) → [`00abf184`](#insn-00abf184)
  - `FALL_THROUGH` [`00abf178`](#insn-00abf178) → [`00abf17c`](#insn-00abf17c)
- ブロック [`00abf17c`](#insn-00abf17c) 範囲 `[['00abf17c', '00abf183']]`
  - `FALL_THROUGH` [`00abf180`](#insn-00abf180) → [`00abf184`](#insn-00abf184)
- ブロック [`00abf184`](#insn-00abf184) 範囲 `[['00abf184', '00abf18b']]`
  - `CONDITIONAL_JUMP` [`00abf188`](#insn-00abf188) → [`00abf194`](#insn-00abf194)
  - `FALL_THROUGH` [`00abf188`](#insn-00abf188) → [`00abf18c`](#insn-00abf18c)
- ブロック [`00abf18c`](#insn-00abf18c) 範囲 `[['00abf18c', '00abf193']]`
  - `FALL_THROUGH` [`00abf190`](#insn-00abf190) → [`00abf194`](#insn-00abf194)
- ブロック [`00abf194`](#insn-00abf194) 範囲 `[['00abf194', '00abf1a7']]`
  - `CONDITIONAL_JUMP` [`00abf1a4`](#insn-00abf1a4) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf1a4`](#insn-00abf1a4) → [`00abf1a8`](#insn-00abf1a8)
- ブロック [`00abf1a8`](#insn-00abf1a8) 範囲 `[['00abf1a8', '00abf1bf']]`
  - `FALL_THROUGH` [`00abf1bc`](#insn-00abf1bc) → [`00abf1c0`](#insn-00abf1c0)
- ブロック [`00abf1c0`](#insn-00abf1c0) 範囲 `[['00abf1c0', '00abf1c7']]`
- ブロック [`00abf1c8`](#insn-00abf1c8) 範囲 `[['00abf1c8', '00abf1db']]`
  - `CONDITIONAL_JUMP` [`00abf1d8`](#insn-00abf1d8) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf1d8`](#insn-00abf1d8) → [`00abf1dc`](#insn-00abf1dc)
- ブロック [`00abf1dc`](#insn-00abf1dc) 範囲 `[['00abf1dc', '00abf1e3']]`
  - `FALL_THROUGH` [`00abf1e0`](#insn-00abf1e0) → [`00abf1e4`](#insn-00abf1e4)
- ブロック [`00abf1e4`](#insn-00abf1e4) 範囲 `[['00abf1e4', '00abf1f7']]`
  - `CONDITIONAL_JUMP` [`00abf1f4`](#insn-00abf1f4) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf1f4`](#insn-00abf1f4) → [`00abf1f8`](#insn-00abf1f8)
- ブロック [`00abf1f8`](#insn-00abf1f8) 範囲 `[['00abf1f8', '00abf1ff']]`
  - `FALL_THROUGH` [`00abf1fc`](#insn-00abf1fc) → [`00abf200`](#insn-00abf200)
- ブロック [`00abf200`](#insn-00abf200) 範囲 `[['00abf200', '00abf203']]`
  - `FALL_THROUGH` [`00abf200`](#insn-00abf200) → [`00abf204`](#insn-00abf204)
- ブロック [`00abf204`](#insn-00abf204) 範囲 `[['00abf204', '00abf213']]`
  - `CONDITIONAL_JUMP` [`00abf210`](#insn-00abf210) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf210`](#insn-00abf210) → [`00abf214`](#insn-00abf214)
- ブロック [`00abf214`](#insn-00abf214) 範囲 `[['00abf214', '00abf21b']]`
  - `FALL_THROUGH` [`00abf218`](#insn-00abf218) → [`00abf21c`](#insn-00abf21c)
- ブロック [`00abf21c`](#insn-00abf21c) 範囲 `[['00abf21c', '00abf22f']]`
  - `CONDITIONAL_JUMP` [`00abf22c`](#insn-00abf22c) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf22c`](#insn-00abf22c) → [`00abf230`](#insn-00abf230)
- ブロック [`00abf230`](#insn-00abf230) 範囲 `[['00abf230', '00abf237']]`
  - `FALL_THROUGH` [`00abf234`](#insn-00abf234) → [`00abf238`](#insn-00abf238)
- ブロック [`00abf238`](#insn-00abf238) 範囲 `[['00abf238', '00abf24b']]`
  - `CONDITIONAL_JUMP` [`00abf248`](#insn-00abf248) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf248`](#insn-00abf248) → [`00abf24c`](#insn-00abf24c)
- ブロック [`00abf24c`](#insn-00abf24c) 範囲 `[['00abf24c', '00abf24f']]`
- ブロック [`00abf250`](#insn-00abf250) 範囲 `[['00abf250', '00abf263']]`
  - `CONDITIONAL_JUMP` [`00abf260`](#insn-00abf260) → [`00abf33c`](#insn-00abf33c)
  - `FALL_THROUGH` [`00abf260`](#insn-00abf260) → [`00abf264`](#insn-00abf264)
- ブロック [`00abf264`](#insn-00abf264) 範囲 `[['00abf264', '00abf267']]`
- ブロック [`00abf33c`](#insn-00abf33c) 範囲 `[['00abf33c', '00abf33f']]`

## 命令位置別の参照

- [`00abebd4`](#insn-00abebd4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abebd8`](#insn-00abebd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abebdc`](#insn-00abebdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abebe0`](#insn-00abebe0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abebe4`](#insn-00abebe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abebe8`](#insn-00abebe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec00`](#insn-00abec00) → `Stack[-0x210]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec08`](#insn-00abec08) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec0c`](#insn-00abec0c) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`00abec20`](#insn-00abec20) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abec20`](#insn-00abec20) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec28`](#insn-00abec28) → `002a1877`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abec2c`](#insn-00abec2c) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec30`](#insn-00abec30) → `002a187d`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abec34`](#insn-00abec34) → `Stack[-0x1d1]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec38`](#insn-00abec38) → `Stack[-0x1df]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec3c`](#insn-00abec3c) → `Stack[-0x1d9]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec50`](#insn-00abec50) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`00abec54`](#insn-00abec54) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec5c`](#insn-00abec5c) → [`00abec68`](#insn-00abec68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec60`](#insn-00abec60) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec64`](#insn-00abec64) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abec68`](#insn-00abec68) → [`00abf07c`](#insn-00abf07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec74`](#insn-00abec74) → [`004887a4`](../00488/004887a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004887a4` · 推定シンボル `None` · 推定型 `None`
- [`00abec80`](#insn-00abec80) → [`00597978`](../00597/00597978.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00597978` · 推定シンボル `None` · 推定型 `None`
- [`00abec8c`](#insn-00abec8c) → [`0059729c`](../00597/0059729c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0059729c` · 推定シンボル `None` · 推定型 `None`
- [`00abec90`](#insn-00abec90) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abec94`](#insn-00abec94) → [`00abecc0`](#insn-00abecc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeca0`](#insn-00abeca0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abeca4`](#insn-00abeca4) → [`00abecc0`](#insn-00abecc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abecbc`](#insn-00abecbc) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00abecc0`](#insn-00abecc0) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abecc4`](#insn-00abecc4) → [`00abecd0`](#insn-00abecd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abecc8`](#insn-00abecc8) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeccc`](#insn-00abeccc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abecd8`](#insn-00abecd8) → [`00abed08`](#insn-00abed08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abece0`](#insn-00abece0) → [`00abecf0`](#insn-00abecf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abecec`](#insn-00abecec) → [`00abed08`](#insn-00abed08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abecf8`](#insn-00abecf8) → [`00abece4`](#insn-00abece4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed00`](#insn-00abed00) → [`0086b558`](../0086b/0086b558.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086b558` · 推定シンボル `None` · 推定型 `None`
- [`00abed04`](#insn-00abed04) → [`00abece4`](#insn-00abece4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed30`](#insn-00abed30) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed38`](#insn-00abed38) → [`00abed4c`](#insn-00abed4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed4c`](#insn-00abed4c) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed50`](#insn-00abed50) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed5c`](#insn-00abed5c) → `Stack[-0x1d9]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed68`](#insn-00abed68) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`00abed78`](#insn-00abed78) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed84`](#insn-00abed84) → [`00abed90`](#insn-00abed90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed88`](#insn-00abed88) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abed8c`](#insn-00abed8c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abed9c`](#insn-00abed9c) → [`00abefc4`](#insn-00abefc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeda4`](#insn-00abeda4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abedb4`](#insn-00abedb4) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedd4`](#insn-00abedd4) → [`00abede4`](#insn-00abede4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedd8`](#insn-00abedd8) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abede0`](#insn-00abede0) → [`00abee7c`](#insn-00abee7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedf8`](#insn-00abedf8) → [`00abf21c`](#insn-00abf21c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee1c`](#insn-00abee1c) → [`00abee38`](#insn-00abee38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee24`](#insn-00abee24) → [`00abf250`](#insn-00abf250) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee2c`](#insn-00abee2c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abee34`](#insn-00abee34) → [`00abee3c`](#insn-00abee3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee50`](#insn-00abee50) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee58`](#insn-00abee58) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00abee64`](#insn-00abee64) → [`00abee70`](#insn-00abee70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee6c`](#insn-00abee6c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abee7c`](#insn-00abee7c) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee84`](#insn-00abee84) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee88`](#insn-00abee88) → [`00abee98`](#insn-00abee98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee90`](#insn-00abee90) → [`0086b558`](../0086b/0086b558.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086b558` · 推定シンボル `None` · 推定型 `None`
- [`00abeea0`](#insn-00abeea0) → [`00abf1c8`](#insn-00abf1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeea8`](#insn-00abeea8) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeeac`](#insn-00abeeac) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeeb8`](#insn-00abeeb8) → `Stack[-0x1d9]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeec4`](#insn-00abeec4) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`00abeef0`](#insn-00abeef0) → [`00abcc14`](../00abc/00abcc14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abcc14` · 推定シンボル `None` · 推定型 `None`
- [`00abeef4`](#insn-00abeef4) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeef8`](#insn-00abeef8) → [`00abef04`](#insn-00abef04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeefc`](#insn-00abeefc) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef00`](#insn-00abef00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abef0c`](#insn-00abef0c) → [`00abf1e4`](#insn-00abf1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef20`](#insn-00abef20) → [`00abed3c`](#insn-00abed3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef24`](#insn-00abef24) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef3c`](#insn-00abef3c) → [`00abf200`](#insn-00abf200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef60`](#insn-00abef60) → [`00abef7c`](#insn-00abef7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef68`](#insn-00abef68) → [`00abf238`](#insn-00abf238) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef70`](#insn-00abef70) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abef78`](#insn-00abef78) → [`00abef80`](#insn-00abef80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef9c`](#insn-00abef9c) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00abefa8`](#insn-00abefa8) → [`00abefb4`](#insn-00abefb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefb0`](#insn-00abefb0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abefc0`](#insn-00abefc0) → [`00abed44`](#insn-00abed44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefd4`](#insn-00abefd4) → [`00abf004`](#insn-00abf004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefe0`](#insn-00abefe0) → `00c9c850`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abefe8`](#insn-00abefe8) → `00310521`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZSt7nothrow` · 推定型 `undefined1`
- [`00abefec`](#insn-00abefec) → [`00c5bb80`](../00c5b/00c5bb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb80` · 推定シンボル `None` · 推定型 `None`
- [`00abeff0`](#insn-00abeff0) → [`00abf020`](#insn-00abf020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf000`](#insn-00abf000) → [`00abefe4`](#insn-00abefe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf018`](#insn-00abf018) → [`00ac22f4`](../00ac2/00ac22f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22f4` · 推定シンボル `None` · 推定型 `None`
- [`00abf01c`](#insn-00abf01c) → [`00abf044`](#insn-00abf044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf038`](#insn-00abf038) → [`00ac22f4`](../00ac2/00ac22f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22f4` · 推定シンボル `None` · 推定型 `None`
- [`00abf040`](#insn-00abf040) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf048`](#insn-00abf048) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`00abf04c`](#insn-00abf04c) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf050`](#insn-00abf050) → [`00abf07c`](#insn-00abf07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf05c`](#insn-00abf05c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00abf060`](#insn-00abf060) → [`00abf07c`](#insn-00abf07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf078`](#insn-00abf078) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00abf088`](#insn-00abf088) → `002a4c03`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abf08c`](#insn-00abf08c) → `002a4c08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abf090`](#insn-00abf090) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf094`](#insn-00abf094) → `Stack[-0x1d2]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf098`](#insn-00abf098) → `Stack[-0x1df]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf09c`](#insn-00abf09c) → `Stack[-0x1da]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0b0`](#insn-00abf0b0) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`00abf0b4`](#insn-00abf0b4) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0bc`](#insn-00abf0bc) → [`00abf0c8`](#insn-00abf0c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0c0`](#insn-00abf0c0) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0c4`](#insn-00abf0c4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf0c8`](#insn-00abf0c8) → [`00abf104`](#insn-00abf104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0d4`](#insn-00abf0d4) → [`00abf0fc`](#insn-00abf0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0e4`](#insn-00abf0e4) → [`00abdafc`](../00abd/00abdafc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abdafc` · 推定シンボル `None` · 推定型 `None`
- [`00abf0f8`](#insn-00abf0f8) → [`00abf0dc`](#insn-00abf0dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf100`](#insn-00abf100) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`00abf110`](#insn-00abf110) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf114`](#insn-00abf114) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf11c`](#insn-00abf11c) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`00abf124`](#insn-00abf124) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abf124`](#insn-00abf124) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf128`](#insn-00abf128) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf128`](#insn-00abf128) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf12c`](#insn-00abf12c) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`00abf130`](#insn-00abf130) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`00abf134`](#insn-00abf134) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf13c`](#insn-00abf13c) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf140`](#insn-00abf140) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf148`](#insn-00abf148) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00abf148`](#insn-00abf148) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf14c`](#insn-00abf14c) → [`00abf158`](#insn-00abf158) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf150`](#insn-00abf150) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf154`](#insn-00abf154) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf15c`](#insn-00abf15c) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`00abf160`](#insn-00abf160) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`00abf168`](#insn-00abf168) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf170`](#insn-00abf170) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`00abf174`](#insn-00abf174) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf178`](#insn-00abf178) → [`00abf184`](#insn-00abf184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf17c`](#insn-00abf17c) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf180`](#insn-00abf180) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf184`](#insn-00abf184) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf188`](#insn-00abf188) → [`00abf194`](#insn-00abf194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf18c`](#insn-00abf18c) → `Stack[-0x1b8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf190`](#insn-00abf190) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf194`](#insn-00abf194) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf19c`](#insn-00abf19c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1a4`](#insn-00abf1a4) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1ac`](#insn-00abf1ac) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1b0`](#insn-00abf1b0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1b4`](#insn-00abf1b4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1b8`](#insn-00abf1b8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1bc`](#insn-00abf1bc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1c0`](#insn-00abf1c0) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1c8`](#insn-00abf1c8) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1d0`](#insn-00abf1d0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1d8`](#insn-00abf1d8) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1e0`](#insn-00abf1e0) → [`00ac22cc`](../00ac2/00ac22cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22cc` · 推定シンボル `None` · 推定型 `None`
- [`00abf1e4`](#insn-00abf1e4) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1ec`](#insn-00abf1ec) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1f4`](#insn-00abf1f4) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf1fc`](#insn-00abf1fc) → [`00ac22cc`](../00ac2/00ac22cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22cc` · 推定シンボル `None` · 推定型 `None`
- [`00abf200`](#insn-00abf200) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf208`](#insn-00abf208) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf210`](#insn-00abf210) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf214`](#insn-00abf214) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf218`](#insn-00abf218) → [`00ac22e0`](../00ac2/00ac22e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf21c`](#insn-00abf21c) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf224`](#insn-00abf224) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf22c`](#insn-00abf22c) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf234`](#insn-00abf234) → [`00ac22b8`](../00ac2/00ac22b8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22b8` · 推定シンボル `None` · 推定型 `None`
- [`00abf238`](#insn-00abf238) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf240`](#insn-00abf240) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf248`](#insn-00abf248) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf24c`](#insn-00abf24c) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`
- [`00abf250`](#insn-00abf250) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf258`](#insn-00abf258) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf260`](#insn-00abf260) → [`00abf33c`](#insn-00abf33c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf264`](#insn-00abf264) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`
- [`00abf33c`](#insn-00abf33c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abebd4`](#insn-00abebd4)

~~~json
{
  "source": "00abebd4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abebd8`](#insn-00abebd8)

~~~json
{
  "source": "00abebd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abebdc`](#insn-00abebdc)

~~~json
{
  "source": "00abebdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abebe0`](#insn-00abebe0)

~~~json
{
  "source": "00abebe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abebe4`](#insn-00abebe4)

~~~json
{
  "source": "00abebe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abebe8`](#insn-00abebe8)

~~~json
{
  "source": "00abebe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec00`](#insn-00abec00)

~~~json
{
  "source": "00abec00",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec08`](#insn-00abec08)

~~~json
{
  "source": "00abec08",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec0c`](#insn-00abec0c)

~~~json
{
  "source": "00abec0c",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec20`](#insn-00abec20)

~~~json
{
  "source": "00abec20",
  "target": "00c66068",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c66068",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abec20`](#insn-00abec20)

~~~json
{
  "source": "00abec20",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec28`](#insn-00abec28)

~~~json
{
  "source": "00abec28",
  "target": "002a1877",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1877",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "6d6564616c6c6973742e6a736f6e00",
  "capture_start": "002a1877",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abec2c`](#insn-00abec2c)

~~~json
{
  "source": "00abec2c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec30`](#insn-00abec30)

~~~json
{
  "source": "00abec30",
  "target": "002a187d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1877",
  "offset": 6,
  "size": 15,
  "datatype": "string",
  "bytes": "6d6564616c6c6973742e6a736f6e00",
  "capture_start": "002a1877",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abec34`](#insn-00abec34)

~~~json
{
  "source": "00abec34",
  "target": "Stack[-0x1d1]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec38`](#insn-00abec38)

~~~json
{
  "source": "00abec38",
  "target": "Stack[-0x1df]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec3c`](#insn-00abec3c)

~~~json
{
  "source": "00abec3c",
  "target": "Stack[-0x1d9]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec50`](#insn-00abec50)

~~~json
{
  "source": "00abec50",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec54`](#insn-00abec54)

~~~json
{
  "source": "00abec54",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec5c`](#insn-00abec5c)

~~~json
{
  "source": "00abec5c",
  "target": "00abec68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec60`](#insn-00abec60)

~~~json
{
  "source": "00abec60",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec64`](#insn-00abec64)

~~~json
{
  "source": "00abec64",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec68`](#insn-00abec68)

~~~json
{
  "source": "00abec68",
  "target": "00abf07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec74`](#insn-00abec74)

~~~json
{
  "source": "00abec74",
  "target": "004887a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec80`](#insn-00abec80)

~~~json
{
  "source": "00abec80",
  "target": "00597978",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec8c`](#insn-00abec8c)

~~~json
{
  "source": "00abec8c",
  "target": "0059729c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abec90`](#insn-00abec90)

~~~json
{
  "source": "00abec90",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abec94`](#insn-00abec94)

~~~json
{
  "source": "00abec94",
  "target": "00abecc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeca0`](#insn-00abeca0)

~~~json
{
  "source": "00abeca0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeca4`](#insn-00abeca4)

~~~json
{
  "source": "00abeca4",
  "target": "00abecc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abecbc`](#insn-00abecbc)

~~~json
{
  "source": "00abecbc",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abecc0`](#insn-00abecc0)

~~~json
{
  "source": "00abecc0",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abecc4`](#insn-00abecc4)

~~~json
{
  "source": "00abecc4",
  "target": "00abecd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abecc8`](#insn-00abecc8)

~~~json
{
  "source": "00abecc8",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeccc`](#insn-00abeccc)

~~~json
{
  "source": "00abeccc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abecd8`](#insn-00abecd8)

~~~json
{
  "source": "00abecd8",
  "target": "00abed08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abece0`](#insn-00abece0)

~~~json
{
  "source": "00abece0",
  "target": "00abecf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abecec`](#insn-00abecec)

~~~json
{
  "source": "00abecec",
  "target": "00abed08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abecf8`](#insn-00abecf8)

~~~json
{
  "source": "00abecf8",
  "target": "00abece4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed00`](#insn-00abed00)

~~~json
{
  "source": "00abed00",
  "target": "0086b558",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abed04`](#insn-00abed04)

~~~json
{
  "source": "00abed04",
  "target": "00abece4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed30`](#insn-00abed30)

~~~json
{
  "source": "00abed30",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed38`](#insn-00abed38)

~~~json
{
  "source": "00abed38",
  "target": "00abed4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed4c`](#insn-00abed4c)

~~~json
{
  "source": "00abed4c",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed50`](#insn-00abed50)

~~~json
{
  "source": "00abed50",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed5c`](#insn-00abed5c)

~~~json
{
  "source": "00abed5c",
  "target": "Stack[-0x1d9]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed68`](#insn-00abed68)

~~~json
{
  "source": "00abed68",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abed78`](#insn-00abed78)

~~~json
{
  "source": "00abed78",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed84`](#insn-00abed84)

~~~json
{
  "source": "00abed84",
  "target": "00abed90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed88`](#insn-00abed88)

~~~json
{
  "source": "00abed88",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abed8c`](#insn-00abed8c)

~~~json
{
  "source": "00abed8c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abed9c`](#insn-00abed9c)

~~~json
{
  "source": "00abed9c",
  "target": "00abefc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeda4`](#insn-00abeda4)

~~~json
{
  "source": "00abeda4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abedb4`](#insn-00abedb4)

~~~json
{
  "source": "00abedb4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedd4`](#insn-00abedd4)

~~~json
{
  "source": "00abedd4",
  "target": "00abede4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedd8`](#insn-00abedd8)

~~~json
{
  "source": "00abedd8",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abede0`](#insn-00abede0)

~~~json
{
  "source": "00abede0",
  "target": "00abee7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedf8`](#insn-00abedf8)

~~~json
{
  "source": "00abedf8",
  "target": "00abf21c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee1c`](#insn-00abee1c)

~~~json
{
  "source": "00abee1c",
  "target": "00abee38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee24`](#insn-00abee24)

~~~json
{
  "source": "00abee24",
  "target": "00abf250",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee2c`](#insn-00abee2c)

~~~json
{
  "source": "00abee2c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abee34`](#insn-00abee34)

~~~json
{
  "source": "00abee34",
  "target": "00abee3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee50`](#insn-00abee50)

~~~json
{
  "source": "00abee50",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee58`](#insn-00abee58)

~~~json
{
  "source": "00abee58",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abee64`](#insn-00abee64)

~~~json
{
  "source": "00abee64",
  "target": "00abee70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee6c`](#insn-00abee6c)

~~~json
{
  "source": "00abee6c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abee7c`](#insn-00abee7c)

~~~json
{
  "source": "00abee7c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee84`](#insn-00abee84)

~~~json
{
  "source": "00abee84",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee88`](#insn-00abee88)

~~~json
{
  "source": "00abee88",
  "target": "00abee98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee90`](#insn-00abee90)

~~~json
{
  "source": "00abee90",
  "target": "0086b558",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeea0`](#insn-00abeea0)

~~~json
{
  "source": "00abeea0",
  "target": "00abf1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeea8`](#insn-00abeea8)

~~~json
{
  "source": "00abeea8",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeeac`](#insn-00abeeac)

~~~json
{
  "source": "00abeeac",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeeb8`](#insn-00abeeb8)

~~~json
{
  "source": "00abeeb8",
  "target": "Stack[-0x1d9]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeec4`](#insn-00abeec4)

~~~json
{
  "source": "00abeec4",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeef0`](#insn-00abeef0)

~~~json
{
  "source": "00abeef0",
  "target": "00abcc14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeef4`](#insn-00abeef4)

~~~json
{
  "source": "00abeef4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeef8`](#insn-00abeef8)

~~~json
{
  "source": "00abeef8",
  "target": "00abef04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeefc`](#insn-00abeefc)

~~~json
{
  "source": "00abeefc",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef00`](#insn-00abef00)

~~~json
{
  "source": "00abef00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef0c`](#insn-00abef0c)

~~~json
{
  "source": "00abef0c",
  "target": "00abf1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef20`](#insn-00abef20)

~~~json
{
  "source": "00abef20",
  "target": "00abed3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef24`](#insn-00abef24)

~~~json
{
  "source": "00abef24",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef3c`](#insn-00abef3c)

~~~json
{
  "source": "00abef3c",
  "target": "00abf200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef60`](#insn-00abef60)

~~~json
{
  "source": "00abef60",
  "target": "00abef7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef68`](#insn-00abef68)

~~~json
{
  "source": "00abef68",
  "target": "00abf238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef70`](#insn-00abef70)

~~~json
{
  "source": "00abef70",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef78`](#insn-00abef78)

~~~json
{
  "source": "00abef78",
  "target": "00abef80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef9c`](#insn-00abef9c)

~~~json
{
  "source": "00abef9c",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abefa8`](#insn-00abefa8)

~~~json
{
  "source": "00abefa8",
  "target": "00abefb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefb0`](#insn-00abefb0)

~~~json
{
  "source": "00abefb0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abefc0`](#insn-00abefc0)

~~~json
{
  "source": "00abefc0",
  "target": "00abed44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefd4`](#insn-00abefd4)

~~~json
{
  "source": "00abefd4",
  "target": "00abf004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefe0`](#insn-00abefe0)

~~~json
{
  "source": "00abefe0",
  "target": "00c9c850",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c850",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abefe8`](#insn-00abefe8)

~~~json
{
  "source": "00abefe8",
  "target": "00310521",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310521",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "00310521",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abefec`](#insn-00abefec)

~~~json
{
  "source": "00abefec",
  "target": "00c5bb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeff0`](#insn-00abeff0)

~~~json
{
  "source": "00abeff0",
  "target": "00abf020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf000`](#insn-00abf000)

~~~json
{
  "source": "00abf000",
  "target": "00abefe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf018`](#insn-00abf018)

~~~json
{
  "source": "00abf018",
  "target": "00ac22f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf01c`](#insn-00abf01c)

~~~json
{
  "source": "00abf01c",
  "target": "00abf044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf038`](#insn-00abf038)

~~~json
{
  "source": "00abf038",
  "target": "00ac22f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf040`](#insn-00abf040)

~~~json
{
  "source": "00abf040",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf048`](#insn-00abf048)

~~~json
{
  "source": "00abf048",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf04c`](#insn-00abf04c)

~~~json
{
  "source": "00abf04c",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf050`](#insn-00abf050)

~~~json
{
  "source": "00abf050",
  "target": "00abf07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf05c`](#insn-00abf05c)

~~~json
{
  "source": "00abf05c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf060`](#insn-00abf060)

~~~json
{
  "source": "00abf060",
  "target": "00abf07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf078`](#insn-00abf078)

~~~json
{
  "source": "00abf078",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf088`](#insn-00abf088)

~~~json
{
  "source": "00abf088",
  "target": "002a4c03",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4c03",
  "offset": 0,
  "size": 14,
  "datatype": "string",
  "bytes": "6d6564616c6e616d652e74737600",
  "capture_start": "002a4c03",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abf08c`](#insn-00abf08c)

~~~json
{
  "source": "00abf08c",
  "target": "002a4c08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4c03",
  "offset": 5,
  "size": 14,
  "datatype": "string",
  "bytes": "6d6564616c6e616d652e74737600",
  "capture_start": "002a4c03",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abf090`](#insn-00abf090)

~~~json
{
  "source": "00abf090",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf094`](#insn-00abf094)

~~~json
{
  "source": "00abf094",
  "target": "Stack[-0x1d2]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf098`](#insn-00abf098)

~~~json
{
  "source": "00abf098",
  "target": "Stack[-0x1df]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf09c`](#insn-00abf09c)

~~~json
{
  "source": "00abf09c",
  "target": "Stack[-0x1da]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0b0`](#insn-00abf0b0)

~~~json
{
  "source": "00abf0b0",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf0b4`](#insn-00abf0b4)

~~~json
{
  "source": "00abf0b4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0bc`](#insn-00abf0bc)

~~~json
{
  "source": "00abf0bc",
  "target": "00abf0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0c0`](#insn-00abf0c0)

~~~json
{
  "source": "00abf0c0",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0c4`](#insn-00abf0c4)

~~~json
{
  "source": "00abf0c4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf0c8`](#insn-00abf0c8)

~~~json
{
  "source": "00abf0c8",
  "target": "00abf104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0d4`](#insn-00abf0d4)

~~~json
{
  "source": "00abf0d4",
  "target": "00abf0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0e4`](#insn-00abf0e4)

~~~json
{
  "source": "00abf0e4",
  "target": "00abdafc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf0f8`](#insn-00abf0f8)

~~~json
{
  "source": "00abf0f8",
  "target": "00abf0dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf100`](#insn-00abf100)

~~~json
{
  "source": "00abf100",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf110`](#insn-00abf110)

~~~json
{
  "source": "00abf110",
  "target": "00c9bee0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bee0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf114`](#insn-00abf114)

~~~json
{
  "source": "00abf114",
  "target": "00c9bee8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bee8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf11c`](#insn-00abf11c)

~~~json
{
  "source": "00abf11c",
  "target": "00c94530",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94530",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf124`](#insn-00abf124)

~~~json
{
  "source": "00abf124",
  "target": "00c66b48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c66b48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf124`](#insn-00abf124)

~~~json
{
  "source": "00abf124",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf128`](#insn-00abf128)

~~~json
{
  "source": "00abf128",
  "target": "00c92340",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92340",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf128`](#insn-00abf128)

~~~json
{
  "source": "00abf128",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf12c`](#insn-00abf12c)

~~~json
{
  "source": "00abf12c",
  "target": "00c92328",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92328",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "7000000000000000",
  "capture_start": "00c92328",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abf130`](#insn-00abf130)

~~~json
{
  "source": "00abf130",
  "target": "00c94548",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94548",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x40)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf134`](#insn-00abf134)

~~~json
{
  "source": "00abf134",
  "target": "00c92368",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92368",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf13c`](#insn-00abf13c)

~~~json
{
  "source": "00abf13c",
  "target": "00c9bef0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bef0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf140`](#insn-00abf140)

~~~json
{
  "source": "00abf140",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf148`](#insn-00abf148)

~~~json
{
  "source": "00abf148",
  "target": "00c91f38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91f28",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00abf148`](#insn-00abf148)

~~~json
{
  "source": "00abf148",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf14c`](#insn-00abf14c)

~~~json
{
  "source": "00abf14c",
  "target": "00abf158",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf150`](#insn-00abf150)

~~~json
{
  "source": "00abf150",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf154`](#insn-00abf154)

~~~json
{
  "source": "00abf154",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf15c`](#insn-00abf15c)

~~~json
{
  "source": "00abf15c",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf160`](#insn-00abf160)

~~~json
{
  "source": "00abf160",
  "target": "00c94538",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94538",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abf168`](#insn-00abf168)

~~~json
{
  "source": "00abf168",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf170`](#insn-00abf170)

~~~json
{
  "source": "00abf170",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf174`](#insn-00abf174)

~~~json
{
  "source": "00abf174",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf178`](#insn-00abf178)

~~~json
{
  "source": "00abf178",
  "target": "00abf184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf17c`](#insn-00abf17c)

~~~json
{
  "source": "00abf17c",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf180`](#insn-00abf180)

~~~json
{
  "source": "00abf180",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf184`](#insn-00abf184)

~~~json
{
  "source": "00abf184",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf188`](#insn-00abf188)

~~~json
{
  "source": "00abf188",
  "target": "00abf194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf18c`](#insn-00abf18c)

~~~json
{
  "source": "00abf18c",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf190`](#insn-00abf190)

~~~json
{
  "source": "00abf190",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf194`](#insn-00abf194)

~~~json
{
  "source": "00abf194",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf19c`](#insn-00abf19c)

~~~json
{
  "source": "00abf19c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1a4`](#insn-00abf1a4)

~~~json
{
  "source": "00abf1a4",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1ac`](#insn-00abf1ac)

~~~json
{
  "source": "00abf1ac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1b0`](#insn-00abf1b0)

~~~json
{
  "source": "00abf1b0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1b4`](#insn-00abf1b4)

~~~json
{
  "source": "00abf1b4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1b8`](#insn-00abf1b8)

~~~json
{
  "source": "00abf1b8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1bc`](#insn-00abf1bc)

~~~json
{
  "source": "00abf1bc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1c0`](#insn-00abf1c0)

~~~json
{
  "source": "00abf1c0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1c8`](#insn-00abf1c8)

~~~json
{
  "source": "00abf1c8",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1d0`](#insn-00abf1d0)

~~~json
{
  "source": "00abf1d0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1d8`](#insn-00abf1d8)

~~~json
{
  "source": "00abf1d8",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1e0`](#insn-00abf1e0)

~~~json
{
  "source": "00abf1e0",
  "target": "00ac22cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf1e4`](#insn-00abf1e4)

~~~json
{
  "source": "00abf1e4",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1ec`](#insn-00abf1ec)

~~~json
{
  "source": "00abf1ec",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1f4`](#insn-00abf1f4)

~~~json
{
  "source": "00abf1f4",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf1fc`](#insn-00abf1fc)

~~~json
{
  "source": "00abf1fc",
  "target": "00ac22cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf200`](#insn-00abf200)

~~~json
{
  "source": "00abf200",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf208`](#insn-00abf208)

~~~json
{
  "source": "00abf208",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf210`](#insn-00abf210)

~~~json
{
  "source": "00abf210",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf214`](#insn-00abf214)

~~~json
{
  "source": "00abf214",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf218`](#insn-00abf218)

~~~json
{
  "source": "00abf218",
  "target": "00ac22e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf21c`](#insn-00abf21c)

~~~json
{
  "source": "00abf21c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf224`](#insn-00abf224)

~~~json
{
  "source": "00abf224",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf22c`](#insn-00abf22c)

~~~json
{
  "source": "00abf22c",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf234`](#insn-00abf234)

~~~json
{
  "source": "00abf234",
  "target": "00ac22b8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf238`](#insn-00abf238)

~~~json
{
  "source": "00abf238",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf240`](#insn-00abf240)

~~~json
{
  "source": "00abf240",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf248`](#insn-00abf248)

~~~json
{
  "source": "00abf248",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf24c`](#insn-00abf24c)

~~~json
{
  "source": "00abf24c",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf250`](#insn-00abf250)

~~~json
{
  "source": "00abf250",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf258`](#insn-00abf258)

~~~json
{
  "source": "00abf258",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf260`](#insn-00abf260)

~~~json
{
  "source": "00abf260",
  "target": "00abf33c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf264`](#insn-00abf264)

~~~json
{
  "source": "00abf264",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf33c`](#insn-00abf33c)

~~~json
{
  "source": "00abf33c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
