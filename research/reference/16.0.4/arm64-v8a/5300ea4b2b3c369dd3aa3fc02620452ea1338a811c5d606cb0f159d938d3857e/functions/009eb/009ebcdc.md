# 009ebcdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009eb974`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009eb974.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0059.md#compare-3d853898cf7a98c22a399f4bc66084f5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009ebcdc",
  "name": "FUN_009ebcdc",
  "size": 1364,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4381d805b0cb8ed92766dd38a6e49d8160327bef8455f77c3817c1feece18422",
  "source_text_sha256": "4381d805b0cb8ed92766dd38a6e49d8160327bef8455f77c3817c1feece18422",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009ebcdc",
        "009ec22b"
      ],
      [
        "009ec2e8",
        "009ec2eb"
      ]
    ],
    "bytes_sha256": "de14a2846b74625b2750c9b1b3e9d7da62e5b65c0683441f7238c6afb619ccff",
    "instruction_count": 341,
    "instruction_bytes": 1364,
    "body_bytes": 1364,
    "indirect": 5,
    "unresolved": 5
  }
}
~~~

## 呼び出し元

- [009f0c48](../009f0/009f0c48.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [004413fc](../00441/004413fc.md)
- [0045a0e4](../0045a/0045a0e4.md)
- [00488190](../00488/00488190.md)
- [004887a4](../00488/004887a4.md)
- [004889c8](../00488/004889c8.md)
- [0059729c](../00597/0059729c.md)
- [00597978](../00597/00597978.md)
- [009eb6cc](../009eb/009eb6cc.md)
- [00b12400](../00b12/00b12400.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592d0](../00c59/00c592d0.md)
- [00c592e0](../00c59/00c592e0.md)
- [00c592f0](../00c59/00c592f0.md)
- [00c59390](../00c59/00c59390.md)

## 関連文字列（未確認候補）

~~~text
"BuffSkillID"
"RoguelikeBonusBuffSkill.json"
"The file RoguelikeBonusBuffSkill.json could not be found"
"The file RoguelikeBonusBuffSkill.json could not be parsed"
"The file RoguelikeBonusChara.json does not have the mandatory BuffSkillID field"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 13366 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined4 FUN_009ebcdc(long *param_1,undefined8 param_2,long param_3)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined *puVar7;
  bool bVar8;
  int iVar9;
  ulong uVar10;
  long lVar11;
  long *plVar12;
  long *plVar13;
  undefined4 uVar14;
  long lVar15;
  long *plVar16;
  long *plVar17;
  long *plVar18;
  undefined1 auStack_200 [8];
  long *local_1f8;
  long local_1f0;
  long *local_1e8;
  byte local_1e0;
  undefined7 uStack_1df;
  undefined4 uStack_1d8;
  uint uStack_1d4;
  char *local_1d0;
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
  
  lVar1 = tpidr_el0;
  local_70 = *(long *)(lVar1 + 0x28);
  FUN_00488190(&local_1c8);
  local_1c8 = &PTR_FUN_00c66068;
  local_1d0 = (char *)_Znwm(0x20);
  uVar6 = _UNK_002c3328;
  uVar5 = _DAT_002c3320;
  uVar4 = s_RoguelikeBonusBuffSkill_json_002a0830._20_8_;
  uVar3 = s_RoguelikeBonusBuffSkill_json_002a0830._0_8_;
  uVar2 = CONCAT44(s_RoguelikeBonusBuffSkill_json_002a0830._16_4_,
                   s_RoguelikeBonusBuffSkill_json_002a0830._12_4_);
  *(ulong *)(local_1d0 + 8) =
       CONCAT44(s_RoguelikeBonusBuffSkill_json_002a0830._12_4_,
                s_RoguelikeBonusBuffSkill_json_002a0830._8_4_);
  *(undefined8 *)local_1d0 = uVar3;
  *(undefined8 *)(local_1d0 + 0x14) = uVar4;
  *(undefined8 *)(local_1d0 + 0xc) = uVar2;
  uStack_1d8 = (undefined4)uVar6;
  uStack_1d4 = (uint)((ulong)uVar6 >> 0x20);
  local_1e0 = (byte)uVar5;
  uStack_1df = (undefined7)((ulong)uVar5 >> 8);
  local_1d0[0x1c] = '\0';
  uVar10 = FUN_00b12400(&local_1c8,&local_1e0,0,0);
  if ((local_1e0 & 1) != 0) {
    _ZdlPv(local_1d0);
  }
  if ((uVar10 & 1) == 0) {
    local_1d0 = (char *)_Znwm(0x40);
    uVar5 = s_The_file_RoguelikeBonusBuffSkill_002baa66._48_8_;
    uVar4 = s_The_file_RoguelikeBonusBuffSkill_002baa66._24_8_;
    uVar3 = s_The_file_RoguelikeBonusBuffSkill_002baa66._16_8_;
    uVar2 = s_The_file_RoguelikeBonusBuffSkill_002baa66._0_8_;
    uStack_1d8 = (undefined4)_UNK_002c2c38;
    uStack_1d4 = (uint)((ulong)_UNK_002c2c38 >> 0x20);
                    /* try { // try from 009ebfb0 to 00aec207 has its CatchHandler @ 009ebdb0 */
    local_1e0 = (byte)_DAT_002c2c30;
    uStack_1df = (undefined7)((ulong)_DAT_002c2c30 >> 8);
    *(undefined8 *)(local_1d0 + 8) = s_The_file_RoguelikeBonusBuffSkill_002baa66._8_8_;
    *(undefined8 *)local_1d0 = uVar2;
    *(undefined8 *)(local_1d0 + 0x18) = uVar4;
    *(undefined8 *)(local_1d0 + 0x10) = uVar3;
    uVar3 = s_The_file_RoguelikeBonusBuffSkill_002baa66._40_8_;
    uVar2 = s_The_file_RoguelikeBonusBuffSkill_002baa66._32_8_;
    plVar18 = *(long **)(param_3 + 0x20);
    *(undefined8 *)(local_1d0 + 0x30) = uVar5;
    *(undefined8 *)(local_1d0 + 0x28) = uVar3;
    *(undefined8 *)(local_1d0 + 0x20) = uVar2;
    local_1d0[0x38] = '\0';
    if (plVar18 == (long *)0x0) {
                    /* catch() { ... } // from try @ 009ebeb8 with catch @ 009ec1f8 */
      if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
        FUN_0045a0e4();
      }
      goto LAB_009ec2e8;
    }
    (**(code **)(*plVar18 + 0x30))(plVar18,&local_1e0);
    if ((local_1e0 & 1) != 0) {
      _ZdlPv(local_1d0);
    }
    uVar14 = 0;
  }
  else {
    FUN_004887a4(&local_1e0,&local_1c8);
    thunk_FUN_0058b138(auStack_200,&local_1e0);
    FUN_0059729c(&local_1f0,auStack_200);
                    /* try { // try from 009ebdb0 to 00aebeb7 has its CatchHandler @ 009ebdb0
                       catch() { ... } // from try @ 009ebdb0 with catch @ 009ebdb0
                       catch() { ... } // from try @ 009ebfb0 with catch @ 009ebdb0 */
    if ((local_1f8 != (long *)0x0) &&
       (lVar11 = FUN_00c55020(0xffffffffffffffff,local_1f8 + 1), lVar11 == 0)) {
      (**(code **)(*local_1f8 + 0x10))(local_1f8);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(local_1f8);
    }
    if ((local_1e0 & 1) != 0) {
      _ZdlPv(local_1d0);
    }
    FUN_004889c8(&local_1c8);
    if (local_1f0 == 0) {
      local_1d0 = (char *)_Znwm(0x40);
      uVar6 = s_The_file_RoguelikeBonusBuffSkill_002bcec5._32_8_;
      uVar5 = s_The_file_RoguelikeBonusBuffSkill_002bcec5._24_8_;
      uVar4 = s_The_file_RoguelikeBonusBuffSkill_002bcec5._16_8_;
      uVar3 = s_The_file_RoguelikeBonusBuffSkill_002bcec5._8_8_;
      uVar2 = s_The_file_RoguelikeBonusBuffSkill_002bcec5._0_8_;
      *(ulong *)(local_1d0 + 0x28) =
           CONCAT71(s_The_file_RoguelikeBonusBuffSkill_002bcec5._41_7_,
                    s_The_file_RoguelikeBonusBuffSkill_002bcec5[0x28]);
      *(undefined8 *)(local_1d0 + 0x20) = uVar6;
      *(undefined8 *)(local_1d0 + 8) = uVar3;
      *(undefined8 *)local_1d0 = uVar2;
      *(undefined8 *)(local_1d0 + 0x18) = uVar5;
      *(undefined8 *)(local_1d0 + 0x10) = uVar4;
      uVar3 = _UNK_002c2608;
      uVar2 = _DAT_002c2600;
      local_1d0[0x39] = '\0';
      uStack_1d8 = (undefined4)uVar3;
      uStack_1d4 = (uint)((ulong)uVar3 >> 0x20);
      local_1e0 = (byte)uVar2;
      uStack_1df = (undefined7)((ulong)uVar2 >> 8);
      uVar2 = CONCAT17(s_The_file_RoguelikeBonusBuffSkill_002bcec5[0x30],
                       s_The_file_RoguelikeBonusBuffSkill_002bcec5._41_7_);
      plVar18 = *(long **)(param_3 + 0x20);
      *(undefined8 *)(local_1d0 + 0x31) = s_The_file_RoguelikeBonusBuffSkill_002bcec5._49_8_;
      *(undefined8 *)(local_1d0 + 0x29) = uVar2;
      if (plVar18 == (long *)0x0) {
        if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
          FUN_0045a0e4();
        }
        goto LAB_009ec2e8;
      }
      (**(code **)(*plVar18 + 0x30))(plVar18,&local_1e0);
LAB_009ec0d4:
      if ((local_1e0 & 1) != 0) {
        _ZdlPv(local_1d0);
      }
LAB_009ec0e4:
      uVar14 = 0;
      plVar16 = local_1e8;
                    /* catch() { ... } // from try @ 009ebf94 with catch @ 009ec0e8 */
    }
    else {
      local_1e0 = 0x16;
      uStack_1df = (undefined7)s_BuffSkillID_002a272b._0_8_;
      uStack_1d8 = CONCAT31(0x44496c,SUB81(s_BuffSkillID_002a272b._0_8_,7));
      uStack_1d4 = uStack_1d4 & 0xffffff00;
      lVar11 = FUN_004413fc(local_1f0 + 0x10,&local_1e0);
      if (local_1f0 + 0x18 == lVar11) {
        lVar11 = 0;
      }
      else {
        lVar11 = *(long *)(lVar11 + 0x38);
        if (*(int *)(lVar11 + 8) != 7) {
          lVar11 = 0;
        }
      }
      if ((local_1e0 & 1) != 0) {
        _ZdlPv(local_1d0);
      }
      if (lVar11 == 0) {
        local_1d0 = (char *)_Znwm(0x50);
        uVar4 = s_The_file_RoguelikeBonusChara_jso_002af014._48_8_;
        uVar3 = s_The_file_RoguelikeBonusChara_jso_002af014._32_8_;
        uVar2 = CONCAT17(s_The_file_RoguelikeBonusChara_jso_002af014[0x3f],
                         s_The_file_RoguelikeBonusChara_jso_002af014._56_7_);
        uStack_1d8 = (undefined4)_UNK_002c31a8;
        uStack_1d4 = (uint)((ulong)_UNK_002c31a8 >> 0x20);
        local_1e0 = (byte)_DAT_002c31a0;
        uStack_1df = (undefined7)((ulong)_DAT_002c31a0 >> 8);
        *(undefined8 *)(local_1d0 + 0x28) = s_The_file_RoguelikeBonusChara_jso_002af014._40_8_;
        *(undefined8 *)(local_1d0 + 0x20) = uVar3;
        *(undefined8 *)(local_1d0 + 0x38) = uVar2;
        *(undefined8 *)(local_1d0 + 0x30) = uVar4;
        uVar3 = s_The_file_RoguelikeBonusChara_jso_002af014._71_8_;
        uVar2 = CONCAT71(s_The_file_RoguelikeBonusChara_jso_002af014._64_7_,
                         s_The_file_RoguelikeBonusChara_jso_002af014[0x3f]);
        local_1d0[0x4f] = '\0';
        *(undefined8 *)(local_1d0 + 0x47) = uVar3;
        *(undefined8 *)(local_1d0 + 0x3f) = uVar2;
        uVar4 = s_The_file_RoguelikeBonusChara_jso_002af014._24_8_;
        uVar3 = s_The_file_RoguelikeBonusChara_jso_002af014._16_8_;
        uVar2 = s_The_file_RoguelikeBonusChara_jso_002af014._0_8_;
        plVar18 = *(long **)(param_3 + 0x20);
        *(undefined8 *)(local_1d0 + 8) = s_The_file_RoguelikeBonusChara_jso_002af014._8_8_;
        *(undefined8 *)local_1d0 = uVar2;
        *(undefined8 *)(local_1d0 + 0x18) = uVar4;
        *(undefined8 *)(local_1d0 + 0x10) = uVar3;
        if (plVar18 == (long *)0x0) {
          if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
            FUN_0045a0e4();
          }
          goto LAB_009ec2e8;
        }
        (**(code **)(*plVar18 + 0x30))(plVar18,&local_1e0);
        goto LAB_009ec0d4;
      }
      plVar18 = *(long **)(lVar11 + 0x10);
      if (plVar18 != (long *)(lVar11 + 0x18)) {
        do {
          iVar9 = _ZNSt6__ndk14stoiERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
                            (plVar18 + 4,0,10);
          lVar15 = plVar18[7];
          uVar14 = 0;
          plVar16 = local_1e8;
          if ((lVar15 == 0) || (*(int *)(lVar15 + 8) != 7)) goto joined_r0x009ec0ec;
          plVar13 = (long *)param_1[1];
          plVar16 = param_1 + 1;
                    /* try { // try from 009ebeb8 to 00aebec3 has its CatchHandler @ 009ec1f8 */
          while (plVar17 = plVar16, plVar13 != (long *)0x0) {
            while (plVar12 = plVar13, (int)plVar12[4] <= iVar9) {
              if (iVar9 <= (int)plVar12[4]) goto LAB_009ebf58;
              plVar13 = (long *)plVar12[1];
              if ((long *)plVar12[1] == (long *)0x0) {
                plVar16 = plVar12 + 1;
                plVar17 = plVar12;
                goto LAB_009ebef8;
              }
            }
            plVar16 = plVar12;
            plVar13 = (long *)*plVar12;
          }
LAB_009ebef8:
          plVar12 = (long *)_Znwm(0x50);
          *(int *)(plVar12 + 4) = iVar9;
                    /* try { // try from 009ebf0c to 00aebf17 has its CatchHandler @ 009ec170 */
          *plVar12 = 0;
          plVar12[1] = 0;
          plVar12[9] = 0;
          plVar12[2] = (long)plVar17;
          plVar12[6] = 0;
          plVar12[5] = 0;
          plVar12[8] = 0;
          plVar12[7] = 0;
          *plVar16 = (long)plVar12;
          plVar13 = plVar12;
          if (*(long *)*param_1 != 0) {
            *param_1 = *(long *)*param_1;
            plVar13 = (long *)*plVar16;
          }
          FUN_0043bf14(param_1[1],plVar13);
          param_1[2] = param_1[2] + 1;
LAB_009ebf58:
                    /* try { // try from 009ebf58 to 00aebf6b has its CatchHandler @ 009ec144 */
          uVar10 = FUN_009eb6cc(plVar12 + 5,param_2,lVar15,param_3);
                    /* try { // try from 009ebf6c to 00aebf7b has its CatchHandler @ 009ec130 */
          if ((uVar10 & 1) == 0) goto LAB_009ec0e4;
          plVar16 = (long *)plVar18[1];
          plVar13 = plVar18;
          if ((long *)plVar18[1] == (long *)0x0) {
            do {
              plVar18 = (long *)plVar13[2];
              bVar8 = (long *)*plVar18 != plVar13;
              plVar13 = plVar18;
                    /* try { // try from 009ebf94 to 00aebfaf has its CatchHandler @ 009ec0e8 */
            } while (bVar8);
          }
          else {
            do {
              plVar18 = plVar16;
              plVar16 = (long *)*plVar18;
            } while ((long *)*plVar18 != (long *)0x0);
          }
        } while (plVar18 != (long *)(lVar11 + 0x18));
      }
      uVar14 = 1;
      plVar16 = local_1e8;
    }
joined_r0x009ec0ec:
    if ((plVar16 != (long *)0x0) &&
       (lVar11 = FUN_00c55020(0xffffffffffffffff,plVar16 + 1), lVar11 == 0)) {
      (**(code **)(*plVar16 + 0x10))(plVar16);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar16);
    }
  }
  puVar7 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
                    /* catch() { ... } // from try @ 009ebf6c with catch @ 009ec130 */
                    /* catch() { ... } // from try @ 009ebf58 with catch @ 009ec144 */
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
                    /* catch() { ... } // from try @ 009ebf0c with catch @ 009ec170 */
  if ((local_138 & 1) != 0) {
    _ZdlPv(local_128);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_178);
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_180,puVar7 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_110);
  if ((local_1a8 & 1) != 0) {
    _ZdlPv(local_198);
  }
  if (local_1c0 != (void *)0x0) {
    local_1b8 = local_1c0;
    _ZdlPv(local_1c0);
  }
  if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* catch() { ... } // from try @ 009ebec4 with catch @ 009ec1d8 */
    return uVar14;
  }
LAB_009ec2e8:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009ebcdc"></a> `009ebcdc` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-009ebce0"></a> `009ebce0` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009ebce4"></a> `009ebce4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ebce8"></a> `009ebce8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebcec"></a> `009ebcec` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebcf0"></a> `009ebcf0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ebcf4"></a> `009ebcf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009ebcf8"></a> `009ebcf8` | `ff c3 06 d1` | sub sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-009ebcfc"></a> `009ebcfc` | `e1 07 00 f9` | str x1,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009ebd00"></a> `009ebd00` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009ebd04"></a> `009ebd04` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-009ebd08"></a> `009ebd08` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-009ebd0c"></a> `009ebd0c` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009ebd10"></a> `009ebd10` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-009ebd14"></a> `009ebd14` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009ebd18"></a> `009ebd18` | `1e 71 ea 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-009ebd1c"></a> `009ebd1c` | `c8 13 00 f0` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-009ebd20"></a> `009ebd20` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-009ebd24"></a> `009ebd24` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009ebd28"></a> `009ebd28` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-009ebd2c"></a> `009ebd2c` | `25 b5 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebd30"></a> `009ebd30` | `a8 c5 ff b0` | adrp x8,0x2a0000 | `FALL_THROUGH`
<a id="insn-009ebd34"></a> `009ebd34` | `08 c1 20 91` | add x8,x8,#0x830 | `FALL_THROUGH`
<a id="insn-009ebd38"></a> `009ebd38` | `c9 c6 ff 90` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-009ebd3c"></a> `009ebd3c` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-009ebd40"></a> `009ebd40` | `01 c1 c0 3c` | ldur q1,[x8, #0xc] | `FALL_THROUGH`
<a id="insn-009ebd44"></a> `009ebd44` | `22 c9 c0 3d` | ldr q2,[x9, #0x320] | `FALL_THROUGH`
<a id="insn-009ebd48"></a> `009ebd48` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebd4c"></a> `009ebd4c` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-009ebd50"></a> `009ebd50` | `01 c0 80 3c` | stur q1,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-009ebd54"></a> `009ebd54` | `e2 0f 80 3d` | str q2,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebd58"></a> `009ebd58` | `1f 70 00 39` | strb wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-009ebd5c"></a> `009ebd5c` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009ebd60"></a> `009ebd60` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ebd64"></a> `009ebd64` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-009ebd68"></a> `009ebd68` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-009ebd6c"></a> `009ebd6c` | `a5 99 04 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-009ebd70"></a> `009ebd70` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebd74"></a> `009ebd74` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-009ebd78"></a> `009ebd78` | `68 00 00 36` | tbz w8,#0x0,0x009ebd84 | `CONDITIONAL_JUMP`
<a id="insn-009ebd7c"></a> `009ebd7c` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebd80"></a> `009ebd80` | `18 b5 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebd84"></a> `009ebd84` | `f6 10 00 36` | tbz w22,#0x0,0x009ebfa0 | `CONDITIONAL_JUMP`
<a id="insn-009ebd88"></a> `009ebd88` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ebd8c"></a> `009ebd8c` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009ebd90"></a> `009ebd90` | `f7 03 00 f9` | str x23,[sp] | `FALL_THROUGH`
<a id="insn-009ebd94"></a> `009ebd94` | `84 72 ea 97` | bl 0x004887a4 | `UNCONDITIONAL_CALL`
<a id="insn-009ebd98"></a> `009ebd98` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-009ebd9c"></a> `009ebd9c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ebda0"></a> `009ebda0` | `f6 ae ee 97` | bl 0x00597978 | `UNCONDITIONAL_CALL`
<a id="insn-009ebda4"></a> `009ebda4` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-009ebda8"></a> `009ebda8` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-009ebdac"></a> `009ebdac` | `3c ad ee 97` | bl 0x0059729c | `UNCONDITIONAL_CALL`
<a id="insn-009ebdb0"></a> `009ebdb0` | `f6 0f 40 f9` | ldr x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009ebdb4"></a> `009ebdb4` | `76 01 00 b4` | cbz x22,0x009ebde0 | `CONDITIONAL_JUMP`
<a id="insn-009ebdb8"></a> `009ebdb8` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-009ebdbc"></a> `009ebdbc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009ebdc0"></a> `009ebdc0` | `98 a4 09 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009ebdc4"></a> `009ebdc4` | `e0 00 00 b5` | cbnz x0,0x009ebde0 | `CONDITIONAL_JUMP`
<a id="insn-009ebdc8"></a> `009ebdc8` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-009ebdcc"></a> `009ebdcc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009ebdd0"></a> `009ebdd0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009ebdd4"></a> `009ebdd4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009ebdd8"></a> `009ebdd8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009ebddc"></a> `009ebddc` | `f5 b4 09 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebde0"></a> `009ebde0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebde4"></a> `009ebde4` | `68 00 00 36` | tbz w8,#0x0,0x009ebdf0 | `CONDITIONAL_JUMP`
<a id="insn-009ebde8"></a> `009ebde8` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebdec"></a> `009ebdec` | `fd b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebdf0"></a> `009ebdf0` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009ebdf4"></a> `009ebdf4` | `f5 72 ea 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-009ebdf8"></a> `009ebdf8` | `f4 13 40 f9` | ldr x20,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ebdfc"></a> `009ebdfc` | `b4 10 00 b4` | cbz x20,0x009ec010 | `CONDITIONAL_JUMP`
<a id="insn-009ebe00"></a> `009ebe00` | `a9 c5 ff f0` | adrp x9,0x2a2000 | `FALL_THROUGH`
<a id="insn-009ebe04"></a> `009ebe04` | `29 ad 1c 91` | add x9,x9,#0x72b | `FALL_THROUGH`
<a id="insn-009ebe08"></a> `009ebe08` | `8a 8d 8d 52` | mov w10,#0x6c6c | `FALL_THROUGH`
<a id="insn-009ebe0c"></a> `009ebe0c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-009ebe10"></a> `009ebe10` | `c8 02 80 52` | mov w8,#0x16 | `FALL_THROUGH`
<a id="insn-009ebe14"></a> `009ebe14` | `2a 89 a8 72` | movk w10,#0x4449, LSL #16 | `FALL_THROUGH`
<a id="insn-009ebe18"></a> `009ebe18` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebe1c"></a> `009ebe1c` | `ea 3b 00 b9` | str w10,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-009ebe20"></a> `009ebe20` | `e9 13 03 f8` | stur x9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-009ebe24"></a> `009ebe24` | `ff f3 00 39` | strb wzr,[sp, #0x3c] | `FALL_THROUGH`
<a id="insn-009ebe28"></a> `009ebe28` | `80 42 00 91` | add x0,x20,#0x10 | `FALL_THROUGH`
<a id="insn-009ebe2c"></a> `009ebe2c` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ebe30"></a> `009ebe30` | `73 55 e9 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-009ebe34"></a> `009ebe34` | `88 62 00 91` | add x8,x20,#0x18 | `FALL_THROUGH`
<a id="insn-009ebe38"></a> `009ebe38` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-009ebe3c"></a> `009ebe3c` | `80 11 00 54` | b.eq 0x009ec06c | `CONDITIONAL_JUMP`
<a id="insn-009ebe40"></a> `009ebe40` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-009ebe44"></a> `009ebe44` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-009ebe48"></a> `009ebe48` | `3f 1d 00 71` | cmp w9,#0x7 | `FALL_THROUGH`
<a id="insn-009ebe4c"></a> `009ebe4c` | `14 01 9f 9a` | csel x20,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-009ebe50"></a> `009ebe50` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebe54"></a> `009ebe54` | `68 00 00 36` | tbz w8,#0x0,0x009ebe60 | `CONDITIONAL_JUMP`
<a id="insn-009ebe58"></a> `009ebe58` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebe5c"></a> `009ebe5c` | `e1 b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebe60"></a> `009ebe60` | `f4 10 00 b4` | cbz x20,0x009ec07c | `CONDITIONAL_JUMP`
<a id="insn-009ebe64"></a> `009ebe64` | `9c 0a 40 f9` | ldr x28,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-009ebe68"></a> `009ebe68` | `9a 62 00 91` | add x26,x20,#0x18 | `FALL_THROUGH`
<a id="insn-009ebe6c"></a> `009ebe6c` | `9f 03 1a eb` | cmp x28,x26 | `FALL_THROUGH`
<a id="insn-009ebe70"></a> `009ebe70` | `20 14 00 54` | b.eq 0x009ec0f4 | `CONDITIONAL_JUMP`
<a id="insn-009ebe74"></a> `009ebe74` | `b4 22 00 91` | add x20,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009ebe78"></a> `009ebe78` | `04 00 00 14` | b 0x009ebe88 | `UNCONDITIONAL_JUMP`
<a id="insn-009ebe7c"></a> `009ebe7c` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-009ebe80"></a> `009ebe80` | `fc 03 08 aa` | mov x28,x8 | `FALL_THROUGH`
<a id="insn-009ebe84"></a> `009ebe84` | `80 13 00 54` | b.eq 0x009ec0f4 | `CONDITIONAL_JUMP`
<a id="insn-009ebe88"></a> `009ebe88` | `80 83 00 91` | add x0,x28,#0x20 | `FALL_THROUGH`
<a id="insn-009ebe8c"></a> `009ebe8c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-009ebe90"></a> `009ebe90` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-009ebe94"></a> `009ebe94` | `3f b5 09 94` | bl 0x00c59390 | `UNCONDITIONAL_CALL`
<a id="insn-009ebe98"></a> `009ebe98` | `97 1f 40 f9` | ldr x23,[x28, #0x38] | `FALL_THROUGH`
<a id="insn-009ebe9c"></a> `009ebe9c` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-009ebea0"></a> `009ebea0` | `d7 12 00 b4` | cbz x23,0x009ec0f8 | `CONDITIONAL_JUMP`
<a id="insn-009ebea4"></a> `009ebea4` | `e8 0a 40 b9` | ldr w8,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-009ebea8"></a> `009ebea8` | `1f 1d 00 71` | cmp w8,#0x7 | `FALL_THROUGH`
<a id="insn-009ebeac"></a> `009ebeac` | `61 12 00 54` | b.ne 0x009ec0f8 | `CONDITIONAL_JUMP`
<a id="insn-009ebeb0"></a> `009ebeb0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-009ebeb4"></a> `009ebeb4` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-009ebeb8"></a> `009ebeb8` | `f9 03 14 aa` | mov x25,x20 | `FALL_THROUGH`
<a id="insn-009ebebc"></a> `009ebebc` | `fb 03 14 aa` | mov x27,x20 | `FALL_THROUGH`
<a id="insn-009ebec0"></a> `009ebec0` | `a8 00 00 b5` | cbnz x8,0x009ebed4 | `CONDITIONAL_JUMP`
<a id="insn-009ebec4"></a> `009ebec4` | `0d 00 00 14` | b 0x009ebef8 | `UNCONDITIONAL_JUMP`
<a id="insn-009ebec8"></a> `009ebec8` | `68 03 40 f9` | ldr x8,[x27] | `FALL_THROUGH`
<a id="insn-009ebecc"></a> `009ebecc` | `f9 03 1b aa` | mov x25,x27 | `FALL_THROUGH`
<a id="insn-009ebed0"></a> `009ebed0` | `48 01 00 b4` | cbz x8,0x009ebef8 | `CONDITIONAL_JUMP`
<a id="insn-009ebed4"></a> `009ebed4` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-009ebed8"></a> `009ebed8` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009ebedc"></a> `009ebedc` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-009ebee0"></a> `009ebee0` | `4b ff ff 54` | b.lt 0x009ebec8 | `CONDITIONAL_JUMP`
<a id="insn-009ebee4"></a> `009ebee4` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-009ebee8"></a> `009ebee8` | `6a 03 00 54` | b.ge 0x009ebf54 | `CONDITIONAL_JUMP`
<a id="insn-009ebeec"></a> `009ebeec` | `68 07 40 f9` | ldr x8,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-009ebef0"></a> `009ebef0` | `28 ff ff b5` | cbnz x8,0x009ebed4 | `CONDITIONAL_JUMP`
<a id="insn-009ebef4"></a> `009ebef4` | `79 23 00 91` | add x25,x27,#0x8 | `FALL_THROUGH`
<a id="insn-009ebef8"></a> `009ebef8` | `00 0a 80 52` | mov w0,#0x50 | `FALL_THROUGH`
<a id="insn-009ebefc"></a> `009ebefc` | `b1 b4 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebf00"></a> `009ebf00` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-009ebf04"></a> `009ebf04` | `18 20 00 b9` | str w24,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009ebf08"></a> `009ebf08` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-009ebf0c"></a> `009ebf0c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-009ebf10"></a> `009ebf10` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-009ebf14"></a> `009ebf14` | `1f 24 00 f9` | str xzr,[x0, #0x48] | `FALL_THROUGH`
<a id="insn-009ebf18"></a> `009ebf18` | `1b 08 00 f9` | str x27,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-009ebf1c"></a> `009ebf1c` | `00 80 82 3c` | stur q0,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-009ebf20"></a> `009ebf20` | `00 80 83 3c` | stur q0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-009ebf24"></a> `009ebf24` | `20 03 00 f9` | str x0,[x25] | `FALL_THROUGH`
<a id="insn-009ebf28"></a> `009ebf28` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-009ebf2c"></a> `009ebf2c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-009ebf30"></a> `009ebf30` | `68 00 00 b4` | cbz x8,0x009ebf3c | `CONDITIONAL_JUMP`
<a id="insn-009ebf34"></a> `009ebf34` | `a8 02 00 f9` | str x8,[x21] | `FALL_THROUGH`
<a id="insn-009ebf38"></a> `009ebf38` | `21 03 40 f9` | ldr x1,[x25] | `FALL_THROUGH`
<a id="insn-009ebf3c"></a> `009ebf3c` | `a0 06 40 f9` | ldr x0,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-009ebf40"></a> `009ebf40` | `f5 3f e9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-009ebf44"></a> `009ebf44` | `a8 0a 40 f9` | ldr x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-009ebf48"></a> `009ebf48` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-009ebf4c"></a> `009ebf4c` | `a8 0a 00 f9` | str x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-009ebf50"></a> `009ebf50` | `02 00 00 14` | b 0x009ebf58 | `UNCONDITIONAL_JUMP`
<a id="insn-009ebf54"></a> `009ebf54` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-009ebf58"></a> `009ebf58` | `e1 07 40 f9` | ldr x1,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009ebf5c"></a> `009ebf5c` | `c0 a2 00 91` | add x0,x22,#0x28 | `FALL_THROUGH`
<a id="insn-009ebf60"></a> `009ebf60` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-009ebf64"></a> `009ebf64` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-009ebf68"></a> `009ebf68` | `d9 fd ff 97` | bl 0x009eb6cc | `UNCONDITIONAL_CALL`
<a id="insn-009ebf6c"></a> `009ebf6c` | `c0 0b 00 36` | tbz w0,#0x0,0x009ec0e4 | `CONDITIONAL_JUMP`
<a id="insn-009ebf70"></a> `009ebf70` | `89 07 40 f9` | ldr x9,[x28, #0x8] | `FALL_THROUGH`
<a id="insn-009ebf74"></a> `009ebf74` | `a9 00 00 b4` | cbz x9,0x009ebf88 | `CONDITIONAL_JUMP`
<a id="insn-009ebf78"></a> `009ebf78` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-009ebf7c"></a> `009ebf7c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-009ebf80"></a> `009ebf80` | `c9 ff ff b5` | cbnz x9,0x009ebf78 | `CONDITIONAL_JUMP`
<a id="insn-009ebf84"></a> `009ebf84` | `be ff ff 17` | b 0x009ebe7c | `UNCONDITIONAL_JUMP`
<a id="insn-009ebf88"></a> `009ebf88` | `88 0b 40 f9` | ldr x8,[x28, #0x10] | `FALL_THROUGH`
<a id="insn-009ebf8c"></a> `009ebf8c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009ebf90"></a> `009ebf90` | `3f 01 1c eb` | cmp x9,x28 | `FALL_THROUGH`
<a id="insn-009ebf94"></a> `009ebf94` | `fc 03 08 aa` | mov x28,x8 | `FALL_THROUGH`
<a id="insn-009ebf98"></a> `009ebf98` | `81 ff ff 54` | b.ne 0x009ebf88 | `CONDITIONAL_JUMP`
<a id="insn-009ebf9c"></a> `009ebf9c` | `b8 ff ff 17` | b 0x009ebe7c | `UNCONDITIONAL_JUMP`
<a id="insn-009ebfa0"></a> `009ebfa0` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-009ebfa4"></a> `009ebfa4` | `87 b4 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ebfa8"></a> `009ebfa8` | `68 c6 ff f0` | adrp x8,0x2ba000 | `FALL_THROUGH`
<a id="insn-009ebfac"></a> `009ebfac` | `08 99 29 91` | add x8,x8,#0xa66 | `FALL_THROUGH`
<a id="insn-009ebfb0"></a> `009ebfb0` | `a9 c6 ff f0` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-009ebfb4"></a> `009ebfb4` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009ebfb8"></a> `009ebfb8` | `22 0d c3 3d` | ldr q2,[x9, #0xc30] | `FALL_THROUGH`
<a id="insn-009ebfbc"></a> `009ebfbc` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-009ebfc0"></a> `009ebfc0` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ebfc4"></a> `009ebfc4` | `e2 0f 80 3d` | str q2,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebfc8"></a> `009ebfc8` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009ebfcc"></a> `009ebfcc` | `00 09 c0 3d` | ldr q0,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009ebfd0"></a> `009ebfd0` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-009ebfd4"></a> `009ebfd4` | `09 18 00 f9` | str x9,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-009ebfd8"></a> `009ebfd8` | `00 08 80 3d` | str q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009ebfdc"></a> `009ebfdc` | `1f e0 00 39` | strb wzr,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-009ebfe0"></a> `009ebfe0` | `88 10 00 b4` | cbz x8,0x009ec1f0 | `CONDITIONAL_JUMP`
<a id="insn-009ebfe4"></a> `009ebfe4` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009ebfe8"></a> `009ebfe8` | `29 19 40 f9` | ldr x9,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-009ebfec"></a> `009ebfec` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ebff0"></a> `009ebff0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009ebff4"></a> `009ebff4` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009ebff8"></a> `009ebff8` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ebffc"></a> `009ebffc` | `68 00 00 36` | tbz w8,#0x0,0x009ec008 | `CONDITIONAL_JUMP`
<a id="insn-009ec000"></a> `009ec000` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ec004"></a> `009ec004` | `77 b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec008"></a> `009ec008` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-009ec00c"></a> `009ec00c` | `48 00 00 14` | b 0x009ec12c | `UNCONDITIONAL_JUMP`
<a id="insn-009ec010"></a> `009ec010` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-009ec014"></a> `009ec014` | `6b b4 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec018"></a> `009ec018` | `88 c6 ff 90` | adrp x8,0x2bc000 | `FALL_THROUGH`
<a id="insn-009ec01c"></a> `009ec01c` | `08 15 3b 91` | add x8,x8,#0xec5 | `FALL_THROUGH`
<a id="insn-009ec020"></a> `009ec020` | `a9 c6 ff d0` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-009ec024"></a> `009ec024` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009ec028"></a> `009ec028` | `02 09 c0 3d` | ldr q2,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009ec02c"></a> `009ec02c` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ec030"></a> `009ec030` | `02 08 80 3d` | str q2,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009ec034"></a> `009ec034` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009ec038"></a> `009ec038` | `20 81 c1 3d` | ldr q0,[x9, #0x600] | `FALL_THROUGH`
<a id="insn-009ec03c"></a> `009ec03c` | `1f e4 00 39` | strb wzr,[x0, #0x39] | `FALL_THROUGH`
<a id="insn-009ec040"></a> `009ec040` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ec044"></a> `009ec044` | `00 91 c2 3c` | ldur q0,[x8, #0x29] | `FALL_THROUGH`
<a id="insn-009ec048"></a> `009ec048` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-009ec04c"></a> `009ec04c` | `00 90 82 3c` | stur q0,[x0, #0x29] | `FALL_THROUGH`
<a id="insn-009ec050"></a> `009ec050` | `a8 0d 00 b4` | cbz x8,0x009ec204 | `CONDITIONAL_JUMP`
<a id="insn-009ec054"></a> `009ec054` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009ec058"></a> `009ec058` | `29 19 40 f9` | ldr x9,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-009ec05c"></a> `009ec05c` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ec060"></a> `009ec060` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009ec064"></a> `009ec064` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009ec068"></a> `009ec068` | `1b 00 00 14` | b 0x009ec0d4 | `UNCONDITIONAL_JUMP`
<a id="insn-009ec06c"></a> `009ec06c` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-009ec070"></a> `009ec070` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ec074"></a> `009ec074` | `28 ef 07 37` | tbnz w8,#0x0,0x009ebe58 | `CONDITIONAL_JUMP`
<a id="insn-009ec078"></a> `009ec078` | `7a ff ff 17` | b 0x009ebe60 | `UNCONDITIONAL_JUMP`
<a id="insn-009ec07c"></a> `009ec07c` | `00 0a 80 52` | mov w0,#0x50 | `FALL_THROUGH`
<a id="insn-009ec080"></a> `009ec080` | `50 b4 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec084"></a> `009ec084` | `08 c6 ff f0` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-009ec088"></a> `009ec088` | `08 51 00 91` | add x8,x8,#0x14 | `FALL_THROUGH`
<a id="insn-009ec08c"></a> `009ec08c` | `a9 c6 ff f0` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-009ec090"></a> `009ec090` | `00 05 41 ad` | ldp q0,q1,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009ec094"></a> `009ec094` | `22 69 c0 3d` | ldr q2,[x9, #0x1a0] | `FALL_THROUGH`
<a id="insn-009ec098"></a> `009ec098` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ec09c"></a> `009ec09c` | `e2 0f 80 3d` | str q2,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ec0a0"></a> `009ec0a0` | `00 04 01 ad` | stp q0,q1,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009ec0a4"></a> `009ec0a4` | `00 f1 c3 3c` | ldur q0,[x8, #0x3f] | `FALL_THROUGH`
<a id="insn-009ec0a8"></a> `009ec0a8` | `1f 3c 01 39` | strb wzr,[x0, #0x4f] | `FALL_THROUGH`
<a id="insn-009ec0ac"></a> `009ec0ac` | `00 f0 83 3c` | stur q0,[x0, #0x3f] | `FALL_THROUGH`
<a id="insn-009ec0b0"></a> `009ec0b0` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009ec0b4"></a> `009ec0b4` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-009ec0b8"></a> `009ec0b8` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009ec0bc"></a> `009ec0bc` | `e8 0a 00 b4` | cbz x8,0x009ec218 | `CONDITIONAL_JUMP`
<a id="insn-009ec0c0"></a> `009ec0c0` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009ec0c4"></a> `009ec0c4` | `29 19 40 f9` | ldr x9,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-009ec0c8"></a> `009ec0c8` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009ec0cc"></a> `009ec0cc` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009ec0d0"></a> `009ec0d0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009ec0d4"></a> `009ec0d4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ec0d8"></a> `009ec0d8` | `68 00 00 36` | tbz w8,#0x0,0x009ec0e4 | `CONDITIONAL_JUMP`
<a id="insn-009ec0dc"></a> `009ec0dc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ec0e0"></a> `009ec0e0` | `40 b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec0e4"></a> `009ec0e4` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-009ec0e8"></a> `009ec0e8` | `f3 17 40 f9` | ldr x19,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009ec0ec"></a> `009ec0ec` | `b3 00 00 b5` | cbnz x19,0x009ec100 | `CONDITIONAL_JUMP`
<a id="insn-009ec0f0"></a> `009ec0f0` | `0e 00 00 14` | b 0x009ec128 | `UNCONDITIONAL_JUMP`
<a id="insn-009ec0f4"></a> `009ec0f4` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-009ec0f8"></a> `009ec0f8` | `f3 17 40 f9` | ldr x19,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009ec0fc"></a> `009ec0fc` | `73 01 00 b4` | cbz x19,0x009ec128 | `CONDITIONAL_JUMP`
<a id="insn-009ec100"></a> `009ec100` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009ec104"></a> `009ec104` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009ec108"></a> `009ec108` | `c6 a3 09 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009ec10c"></a> `009ec10c` | `e0 00 00 b5` | cbnz x0,0x009ec128 | `CONDITIONAL_JUMP`
<a id="insn-009ec110"></a> `009ec110` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-009ec114"></a> `009ec114` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009ec118"></a> `009ec118` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009ec11c"></a> `009ec11c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009ec120"></a> `009ec120` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009ec124"></a> `009ec124` | `23 b4 09 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec128"></a> `009ec128` | `f7 03 40 f9` | ldr x23,[sp] | `FALL_THROUGH`
<a id="insn-009ec12c"></a> `009ec12c` | `68 15 00 f0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009ec130"></a> `009ec130` | `75 15 00 f0` | adrp x21,0xc9b000 | `FALL_THROUGH`
<a id="insn-009ec134"></a> `009ec134` | `f4 23 01 91` | add x20,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009ec138"></a> `009ec138` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-009ec13c"></a> `009ec13c` | `b5 76 47 f9` | ldr x21,[x21, #0xee8] | `FALL_THROUGH`
<a id="insn-009ec140"></a> `009ec140` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-009ec144"></a> `009ec144` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-009ec148"></a> `009ec148` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009ec14c"></a> `009ec14c` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009ec150"></a> `009ec150` | `e9 4b 00 f9` | str x9,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-009ec154"></a> `009ec154` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-009ec158"></a> `009ec158` | `a9 0e 40 f9` | ldr x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-009ec15c"></a> `009ec15c` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009ec160"></a> `009ec160` | `68 15 00 f0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009ec164"></a> `009ec164` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-009ec168"></a> `009ec168` | `e9 63 43 39` | ldrb w9,[sp, #0xd8] | `FALL_THROUGH`
<a id="insn-009ec16c"></a> `009ec16c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009ec170"></a> `009ec170` | `e8 4f 00 f9` | str x8,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-009ec174"></a> `009ec174` | `69 00 00 36` | tbz w9,#0x0,0x009ec180 | `CONDITIONAL_JUMP`
<a id="insn-009ec178"></a> `009ec178` | `e0 77 40 f9` | ldr x0,[sp, #0xe8] | `FALL_THROUGH`
<a id="insn-009ec17c"></a> `009ec17c` | `19 b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec180"></a> `009ec180` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-009ec184"></a> `009ec184` | `53 b4 09 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec188"></a> `009ec188` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009ec18c"></a> `009ec18c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009ec190"></a> `009ec190` | `54 b4 09 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec194"></a> `009ec194` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-009ec198"></a> `009ec198` | `56 b4 09 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec19c"></a> `009ec19c` | `e8 a3 41 39` | ldrb w8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-009ec1a0"></a> `009ec1a0` | `68 00 00 36` | tbz w8,#0x0,0x009ec1ac | `CONDITIONAL_JUMP`
<a id="insn-009ec1a4"></a> `009ec1a4` | `e0 3f 40 f9` | ldr x0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-009ec1a8"></a> `009ec1a8` | `0e b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec1ac"></a> `009ec1ac` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ec1b0"></a> `009ec1b0` | `60 00 00 b4` | cbz x0,0x009ec1bc | `CONDITIONAL_JUMP`
<a id="insn-009ec1b4"></a> `009ec1b4` | `e0 2f 00 f9` | str x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-009ec1b8"></a> `009ec1b8` | `0a b4 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ec1bc"></a> `009ec1bc` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-009ec1c0"></a> `009ec1c0` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009ec1c4"></a> `009ec1c4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ec1c8"></a> `009ec1c8` | `01 09 00 54` | b.ne 0x009ec2e8 | `CONDITIONAL_JUMP`
<a id="insn-009ec1cc"></a> `009ec1cc` | `e0 03 16 2a` | mov w0,w22 | `FALL_THROUGH`
<a id="insn-009ec1d0"></a> `009ec1d0` | `ff c3 06 91` | add sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-009ec1d4"></a> `009ec1d4` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ec1d8"></a> `009ec1d8` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ec1dc"></a> `009ec1dc` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ec1e0"></a> `009ec1e0` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ec1e4"></a> `009ec1e4` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009ec1e8"></a> `009ec1e8` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-009ec1ec"></a> `009ec1ec` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009ec1f0"></a> `009ec1f0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-009ec1f4"></a> `009ec1f4` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009ec1f8"></a> `009ec1f8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ec1fc"></a> `009ec1fc` | `61 07 00 54` | b.ne 0x009ec2e8 | `CONDITIONAL_JUMP`
<a id="insn-009ec200"></a> `009ec200` | `b9 b7 e9 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-009ec204"></a> `009ec204` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-009ec208"></a> `009ec208` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009ec20c"></a> `009ec20c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ec210"></a> `009ec210` | `c1 06 00 54` | b.ne 0x009ec2e8 | `CONDITIONAL_JUMP`
<a id="insn-009ec214"></a> `009ec214` | `b4 b7 e9 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-009ec218"></a> `009ec218` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-009ec21c"></a> `009ec21c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009ec220"></a> `009ec220` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ec224"></a> `009ec224` | `21 06 00 54` | b.ne 0x009ec2e8 | `CONDITIONAL_JUMP`
<a id="insn-009ec228"></a> `009ec228` | `af b7 e9 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-009ec2e8"></a> `009ec2e8` | `ca b3 09 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009ebcdc`](#insn-009ebcdc) 範囲 `[['009ebcdc', '009ebd7b']]`
  - `CONDITIONAL_JUMP` [`009ebd78`](#insn-009ebd78) → [`009ebd84`](#insn-009ebd84)
  - `FALL_THROUGH` [`009ebd78`](#insn-009ebd78) → [`009ebd7c`](#insn-009ebd7c)
- ブロック [`009ebd7c`](#insn-009ebd7c) 範囲 `[['009ebd7c', '009ebd83']]`
  - `FALL_THROUGH` [`009ebd80`](#insn-009ebd80) → [`009ebd84`](#insn-009ebd84)
- ブロック [`009ebd84`](#insn-009ebd84) 範囲 `[['009ebd84', '009ebd87']]`
  - `CONDITIONAL_JUMP` [`009ebd84`](#insn-009ebd84) → [`009ebfa0`](#insn-009ebfa0)
  - `FALL_THROUGH` [`009ebd84`](#insn-009ebd84) → [`009ebd88`](#insn-009ebd88)
- ブロック [`009ebd88`](#insn-009ebd88) 範囲 `[['009ebd88', '009ebdaf']]`
  - `FALL_THROUGH` [`009ebdac`](#insn-009ebdac) → [`009ebdb0`](#insn-009ebdb0)
- ブロック [`009ebdb0`](#insn-009ebdb0) 範囲 `[['009ebdb0', '009ebdb7']]`
  - `CONDITIONAL_JUMP` [`009ebdb4`](#insn-009ebdb4) → [`009ebde0`](#insn-009ebde0)
  - `FALL_THROUGH` [`009ebdb4`](#insn-009ebdb4) → [`009ebdb8`](#insn-009ebdb8)
- ブロック [`009ebdb8`](#insn-009ebdb8) 範囲 `[['009ebdb8', '009ebdc7']]`
  - `CONDITIONAL_JUMP` [`009ebdc4`](#insn-009ebdc4) → [`009ebde0`](#insn-009ebde0)
  - `FALL_THROUGH` [`009ebdc4`](#insn-009ebdc4) → [`009ebdc8`](#insn-009ebdc8)
- ブロック [`009ebdc8`](#insn-009ebdc8) 範囲 `[['009ebdc8', '009ebddf']]`
  - `FALL_THROUGH` [`009ebddc`](#insn-009ebddc) → [`009ebde0`](#insn-009ebde0)
- ブロック [`009ebde0`](#insn-009ebde0) 範囲 `[['009ebde0', '009ebde7']]`
  - `CONDITIONAL_JUMP` [`009ebde4`](#insn-009ebde4) → [`009ebdf0`](#insn-009ebdf0)
  - `FALL_THROUGH` [`009ebde4`](#insn-009ebde4) → [`009ebde8`](#insn-009ebde8)
- ブロック [`009ebde8`](#insn-009ebde8) 範囲 `[['009ebde8', '009ebdef']]`
  - `FALL_THROUGH` [`009ebdec`](#insn-009ebdec) → [`009ebdf0`](#insn-009ebdf0)
- ブロック [`009ebdf0`](#insn-009ebdf0) 範囲 `[['009ebdf0', '009ebdff']]`
  - `CONDITIONAL_JUMP` [`009ebdfc`](#insn-009ebdfc) → [`009ec010`](#insn-009ec010)
  - `FALL_THROUGH` [`009ebdfc`](#insn-009ebdfc) → [`009ebe00`](#insn-009ebe00)
- ブロック [`009ebe00`](#insn-009ebe00) 範囲 `[['009ebe00', '009ebe3f']]`
  - `CONDITIONAL_JUMP` [`009ebe3c`](#insn-009ebe3c) → [`009ec06c`](#insn-009ec06c)
  - `FALL_THROUGH` [`009ebe3c`](#insn-009ebe3c) → [`009ebe40`](#insn-009ebe40)
- ブロック [`009ebe40`](#insn-009ebe40) 範囲 `[['009ebe40', '009ebe57']]`
  - `CONDITIONAL_JUMP` [`009ebe54`](#insn-009ebe54) → [`009ebe60`](#insn-009ebe60)
  - `FALL_THROUGH` [`009ebe54`](#insn-009ebe54) → [`009ebe58`](#insn-009ebe58)
- ブロック [`009ebe58`](#insn-009ebe58) 範囲 `[['009ebe58', '009ebe5f']]`
  - `FALL_THROUGH` [`009ebe5c`](#insn-009ebe5c) → [`009ebe60`](#insn-009ebe60)
- ブロック [`009ebe60`](#insn-009ebe60) 範囲 `[['009ebe60', '009ebe63']]`
  - `CONDITIONAL_JUMP` [`009ebe60`](#insn-009ebe60) → [`009ec07c`](#insn-009ec07c)
  - `FALL_THROUGH` [`009ebe60`](#insn-009ebe60) → [`009ebe64`](#insn-009ebe64)
- ブロック [`009ebe64`](#insn-009ebe64) 範囲 `[['009ebe64', '009ebe73']]`
  - `CONDITIONAL_JUMP` [`009ebe70`](#insn-009ebe70) → [`009ec0f4`](#insn-009ec0f4)
  - `FALL_THROUGH` [`009ebe70`](#insn-009ebe70) → [`009ebe74`](#insn-009ebe74)
- ブロック [`009ebe74`](#insn-009ebe74) 範囲 `[['009ebe74', '009ebe7b']]`
  - `UNCONDITIONAL_JUMP` [`009ebe78`](#insn-009ebe78) → [`009ebe88`](#insn-009ebe88)
- ブロック [`009ebe7c`](#insn-009ebe7c) 範囲 `[['009ebe7c', '009ebe87']]`
  - `CONDITIONAL_JUMP` [`009ebe84`](#insn-009ebe84) → [`009ec0f4`](#insn-009ec0f4)
  - `FALL_THROUGH` [`009ebe84`](#insn-009ebe84) → [`009ebe88`](#insn-009ebe88)
- ブロック [`009ebe88`](#insn-009ebe88) 範囲 `[['009ebe88', '009ebea3']]`
  - `CONDITIONAL_JUMP` [`009ebea0`](#insn-009ebea0) → [`009ec0f8`](#insn-009ec0f8)
  - `FALL_THROUGH` [`009ebea0`](#insn-009ebea0) → [`009ebea4`](#insn-009ebea4)
- ブロック [`009ebea4`](#insn-009ebea4) 範囲 `[['009ebea4', '009ebeaf']]`
  - `CONDITIONAL_JUMP` [`009ebeac`](#insn-009ebeac) → [`009ec0f8`](#insn-009ec0f8)
  - `FALL_THROUGH` [`009ebeac`](#insn-009ebeac) → [`009ebeb0`](#insn-009ebeb0)
- ブロック [`009ebeb0`](#insn-009ebeb0) 範囲 `[['009ebeb0', '009ebeb7']]`
  - `FALL_THROUGH` [`009ebeb4`](#insn-009ebeb4) → [`009ebeb8`](#insn-009ebeb8)
- ブロック [`009ebeb8`](#insn-009ebeb8) 範囲 `[['009ebeb8', '009ebec3']]`
  - `CONDITIONAL_JUMP` [`009ebec0`](#insn-009ebec0) → [`009ebed4`](#insn-009ebed4)
  - `FALL_THROUGH` [`009ebec0`](#insn-009ebec0) → [`009ebec4`](#insn-009ebec4)
- ブロック [`009ebec4`](#insn-009ebec4) 範囲 `[['009ebec4', '009ebec7']]`
  - `UNCONDITIONAL_JUMP` [`009ebec4`](#insn-009ebec4) → [`009ebef8`](#insn-009ebef8)
- ブロック [`009ebec8`](#insn-009ebec8) 範囲 `[['009ebec8', '009ebed3']]`
  - `CONDITIONAL_JUMP` [`009ebed0`](#insn-009ebed0) → [`009ebef8`](#insn-009ebef8)
  - `FALL_THROUGH` [`009ebed0`](#insn-009ebed0) → [`009ebed4`](#insn-009ebed4)
- ブロック [`009ebed4`](#insn-009ebed4) 範囲 `[['009ebed4', '009ebee3']]`
  - `CONDITIONAL_JUMP` [`009ebee0`](#insn-009ebee0) → [`009ebec8`](#insn-009ebec8)
  - `FALL_THROUGH` [`009ebee0`](#insn-009ebee0) → [`009ebee4`](#insn-009ebee4)
- ブロック [`009ebee4`](#insn-009ebee4) 範囲 `[['009ebee4', '009ebeeb']]`
  - `CONDITIONAL_JUMP` [`009ebee8`](#insn-009ebee8) → [`009ebf54`](#insn-009ebf54)
  - `FALL_THROUGH` [`009ebee8`](#insn-009ebee8) → [`009ebeec`](#insn-009ebeec)
- ブロック [`009ebeec`](#insn-009ebeec) 範囲 `[['009ebeec', '009ebef3']]`
  - `CONDITIONAL_JUMP` [`009ebef0`](#insn-009ebef0) → [`009ebed4`](#insn-009ebed4)
  - `FALL_THROUGH` [`009ebef0`](#insn-009ebef0) → [`009ebef4`](#insn-009ebef4)
- ブロック [`009ebef4`](#insn-009ebef4) 範囲 `[['009ebef4', '009ebef7']]`
  - `FALL_THROUGH` [`009ebef4`](#insn-009ebef4) → [`009ebef8`](#insn-009ebef8)
- ブロック [`009ebef8`](#insn-009ebef8) 範囲 `[['009ebef8', '009ebf0b']]`
  - `FALL_THROUGH` [`009ebf08`](#insn-009ebf08) → [`009ebf0c`](#insn-009ebf0c)
- ブロック [`009ebf0c`](#insn-009ebf0c) 範囲 `[['009ebf0c', '009ebf33']]`
  - `CONDITIONAL_JUMP` [`009ebf30`](#insn-009ebf30) → [`009ebf3c`](#insn-009ebf3c)
  - `FALL_THROUGH` [`009ebf30`](#insn-009ebf30) → [`009ebf34`](#insn-009ebf34)
- ブロック [`009ebf34`](#insn-009ebf34) 範囲 `[['009ebf34', '009ebf3b']]`
  - `FALL_THROUGH` [`009ebf38`](#insn-009ebf38) → [`009ebf3c`](#insn-009ebf3c)
- ブロック [`009ebf3c`](#insn-009ebf3c) 範囲 `[['009ebf3c', '009ebf53']]`
  - `UNCONDITIONAL_JUMP` [`009ebf50`](#insn-009ebf50) → [`009ebf58`](#insn-009ebf58)
- ブロック [`009ebf54`](#insn-009ebf54) 範囲 `[['009ebf54', '009ebf57']]`
  - `FALL_THROUGH` [`009ebf54`](#insn-009ebf54) → [`009ebf58`](#insn-009ebf58)
- ブロック [`009ebf58`](#insn-009ebf58) 範囲 `[['009ebf58', '009ebf6b']]`
  - `FALL_THROUGH` [`009ebf68`](#insn-009ebf68) → [`009ebf6c`](#insn-009ebf6c)
- ブロック [`009ebf6c`](#insn-009ebf6c) 範囲 `[['009ebf6c', '009ebf6f']]`
  - `CONDITIONAL_JUMP` [`009ebf6c`](#insn-009ebf6c) → [`009ec0e4`](#insn-009ec0e4)
  - `FALL_THROUGH` [`009ebf6c`](#insn-009ebf6c) → [`009ebf70`](#insn-009ebf70)
- ブロック [`009ebf70`](#insn-009ebf70) 範囲 `[['009ebf70', '009ebf77']]`
  - `CONDITIONAL_JUMP` [`009ebf74`](#insn-009ebf74) → [`009ebf88`](#insn-009ebf88)
  - `FALL_THROUGH` [`009ebf74`](#insn-009ebf74) → [`009ebf78`](#insn-009ebf78)
- ブロック [`009ebf78`](#insn-009ebf78) 範囲 `[['009ebf78', '009ebf83']]`
  - `CONDITIONAL_JUMP` [`009ebf80`](#insn-009ebf80) → [`009ebf78`](#insn-009ebf78)
  - `FALL_THROUGH` [`009ebf80`](#insn-009ebf80) → [`009ebf84`](#insn-009ebf84)
- ブロック [`009ebf84`](#insn-009ebf84) 範囲 `[['009ebf84', '009ebf87']]`
  - `UNCONDITIONAL_JUMP` [`009ebf84`](#insn-009ebf84) → [`009ebe7c`](#insn-009ebe7c)
- ブロック [`009ebf88`](#insn-009ebf88) 範囲 `[['009ebf88', '009ebf93']]`
  - `FALL_THROUGH` [`009ebf90`](#insn-009ebf90) → [`009ebf94`](#insn-009ebf94)
- ブロック [`009ebf94`](#insn-009ebf94) 範囲 `[['009ebf94', '009ebf9b']]`
  - `CONDITIONAL_JUMP` [`009ebf98`](#insn-009ebf98) → [`009ebf88`](#insn-009ebf88)
  - `FALL_THROUGH` [`009ebf98`](#insn-009ebf98) → [`009ebf9c`](#insn-009ebf9c)
- ブロック [`009ebf9c`](#insn-009ebf9c) 範囲 `[['009ebf9c', '009ebf9f']]`
  - `UNCONDITIONAL_JUMP` [`009ebf9c`](#insn-009ebf9c) → [`009ebe7c`](#insn-009ebe7c)
- ブロック [`009ebfa0`](#insn-009ebfa0) 範囲 `[['009ebfa0', '009ebfaf']]`
  - `FALL_THROUGH` [`009ebfac`](#insn-009ebfac) → [`009ebfb0`](#insn-009ebfb0)
- ブロック [`009ebfb0`](#insn-009ebfb0) 範囲 `[['009ebfb0', '009ebfe3']]`
  - `CONDITIONAL_JUMP` [`009ebfe0`](#insn-009ebfe0) → [`009ec1f0`](#insn-009ec1f0)
  - `FALL_THROUGH` [`009ebfe0`](#insn-009ebfe0) → [`009ebfe4`](#insn-009ebfe4)
- ブロック [`009ebfe4`](#insn-009ebfe4) 範囲 `[['009ebfe4', '009ebfff']]`
  - `CONDITIONAL_JUMP` [`009ebffc`](#insn-009ebffc) → [`009ec008`](#insn-009ec008)
  - `FALL_THROUGH` [`009ebffc`](#insn-009ebffc) → [`009ec000`](#insn-009ec000)
- ブロック [`009ec000`](#insn-009ec000) 範囲 `[['009ec000', '009ec007']]`
  - `FALL_THROUGH` [`009ec004`](#insn-009ec004) → [`009ec008`](#insn-009ec008)
- ブロック [`009ec008`](#insn-009ec008) 範囲 `[['009ec008', '009ec00f']]`
  - `UNCONDITIONAL_JUMP` [`009ec00c`](#insn-009ec00c) → [`009ec12c`](#insn-009ec12c)
- ブロック [`009ec010`](#insn-009ec010) 範囲 `[['009ec010', '009ec053']]`
  - `CONDITIONAL_JUMP` [`009ec050`](#insn-009ec050) → [`009ec204`](#insn-009ec204)
  - `FALL_THROUGH` [`009ec050`](#insn-009ec050) → [`009ec054`](#insn-009ec054)
- ブロック [`009ec054`](#insn-009ec054) 範囲 `[['009ec054', '009ec06b']]`
  - `UNCONDITIONAL_JUMP` [`009ec068`](#insn-009ec068) → [`009ec0d4`](#insn-009ec0d4)
- ブロック [`009ec06c`](#insn-009ec06c) 範囲 `[['009ec06c', '009ec077']]`
  - `CONDITIONAL_JUMP` [`009ec074`](#insn-009ec074) → [`009ebe58`](#insn-009ebe58)
  - `FALL_THROUGH` [`009ec074`](#insn-009ec074) → [`009ec078`](#insn-009ec078)
- ブロック [`009ec078`](#insn-009ec078) 範囲 `[['009ec078', '009ec07b']]`
  - `UNCONDITIONAL_JUMP` [`009ec078`](#insn-009ec078) → [`009ebe60`](#insn-009ebe60)
- ブロック [`009ec07c`](#insn-009ec07c) 範囲 `[['009ec07c', '009ec0bf']]`
  - `CONDITIONAL_JUMP` [`009ec0bc`](#insn-009ec0bc) → [`009ec218`](#insn-009ec218)
  - `FALL_THROUGH` [`009ec0bc`](#insn-009ec0bc) → [`009ec0c0`](#insn-009ec0c0)
- ブロック [`009ec0c0`](#insn-009ec0c0) 範囲 `[['009ec0c0', '009ec0d3']]`
  - `FALL_THROUGH` [`009ec0d0`](#insn-009ec0d0) → [`009ec0d4`](#insn-009ec0d4)
- ブロック [`009ec0d4`](#insn-009ec0d4) 範囲 `[['009ec0d4', '009ec0db']]`
  - `CONDITIONAL_JUMP` [`009ec0d8`](#insn-009ec0d8) → [`009ec0e4`](#insn-009ec0e4)
  - `FALL_THROUGH` [`009ec0d8`](#insn-009ec0d8) → [`009ec0dc`](#insn-009ec0dc)
- ブロック [`009ec0dc`](#insn-009ec0dc) 範囲 `[['009ec0dc', '009ec0e3']]`
  - `FALL_THROUGH` [`009ec0e0`](#insn-009ec0e0) → [`009ec0e4`](#insn-009ec0e4)
- ブロック [`009ec0e4`](#insn-009ec0e4) 範囲 `[['009ec0e4', '009ec0e7']]`
  - `FALL_THROUGH` [`009ec0e4`](#insn-009ec0e4) → [`009ec0e8`](#insn-009ec0e8)
- ブロック [`009ec0e8`](#insn-009ec0e8) 範囲 `[['009ec0e8', '009ec0ef']]`
  - `CONDITIONAL_JUMP` [`009ec0ec`](#insn-009ec0ec) → [`009ec100`](#insn-009ec100)
  - `FALL_THROUGH` [`009ec0ec`](#insn-009ec0ec) → [`009ec0f0`](#insn-009ec0f0)
- ブロック [`009ec0f0`](#insn-009ec0f0) 範囲 `[['009ec0f0', '009ec0f3']]`
  - `UNCONDITIONAL_JUMP` [`009ec0f0`](#insn-009ec0f0) → [`009ec128`](#insn-009ec128)
- ブロック [`009ec0f4`](#insn-009ec0f4) 範囲 `[['009ec0f4', '009ec0f7']]`
  - `FALL_THROUGH` [`009ec0f4`](#insn-009ec0f4) → [`009ec0f8`](#insn-009ec0f8)
- ブロック [`009ec0f8`](#insn-009ec0f8) 範囲 `[['009ec0f8', '009ec0ff']]`
  - `CONDITIONAL_JUMP` [`009ec0fc`](#insn-009ec0fc) → [`009ec128`](#insn-009ec128)
  - `FALL_THROUGH` [`009ec0fc`](#insn-009ec0fc) → [`009ec100`](#insn-009ec100)
- ブロック [`009ec100`](#insn-009ec100) 範囲 `[['009ec100', '009ec10f']]`
  - `CONDITIONAL_JUMP` [`009ec10c`](#insn-009ec10c) → [`009ec128`](#insn-009ec128)
  - `FALL_THROUGH` [`009ec10c`](#insn-009ec10c) → [`009ec110`](#insn-009ec110)
- ブロック [`009ec110`](#insn-009ec110) 範囲 `[['009ec110', '009ec127']]`
  - `FALL_THROUGH` [`009ec124`](#insn-009ec124) → [`009ec128`](#insn-009ec128)
- ブロック [`009ec128`](#insn-009ec128) 範囲 `[['009ec128', '009ec12b']]`
  - `FALL_THROUGH` [`009ec128`](#insn-009ec128) → [`009ec12c`](#insn-009ec12c)
- ブロック [`009ec12c`](#insn-009ec12c) 範囲 `[['009ec12c', '009ec12f']]`
  - `FALL_THROUGH` [`009ec12c`](#insn-009ec12c) → [`009ec130`](#insn-009ec130)
- ブロック [`009ec130`](#insn-009ec130) 範囲 `[['009ec130', '009ec143']]`
  - `FALL_THROUGH` [`009ec140`](#insn-009ec140) → [`009ec144`](#insn-009ec144)
- ブロック [`009ec144`](#insn-009ec144) 範囲 `[['009ec144', '009ec16f']]`
  - `FALL_THROUGH` [`009ec16c`](#insn-009ec16c) → [`009ec170`](#insn-009ec170)
- ブロック [`009ec170`](#insn-009ec170) 範囲 `[['009ec170', '009ec177']]`
  - `CONDITIONAL_JUMP` [`009ec174`](#insn-009ec174) → [`009ec180`](#insn-009ec180)
  - `FALL_THROUGH` [`009ec174`](#insn-009ec174) → [`009ec178`](#insn-009ec178)
- ブロック [`009ec178`](#insn-009ec178) 範囲 `[['009ec178', '009ec17f']]`
  - `FALL_THROUGH` [`009ec17c`](#insn-009ec17c) → [`009ec180`](#insn-009ec180)
- ブロック [`009ec180`](#insn-009ec180) 範囲 `[['009ec180', '009ec1a3']]`
  - `CONDITIONAL_JUMP` [`009ec1a0`](#insn-009ec1a0) → [`009ec1ac`](#insn-009ec1ac)
  - `FALL_THROUGH` [`009ec1a0`](#insn-009ec1a0) → [`009ec1a4`](#insn-009ec1a4)
- ブロック [`009ec1a4`](#insn-009ec1a4) 範囲 `[['009ec1a4', '009ec1ab']]`
  - `FALL_THROUGH` [`009ec1a8`](#insn-009ec1a8) → [`009ec1ac`](#insn-009ec1ac)
- ブロック [`009ec1ac`](#insn-009ec1ac) 範囲 `[['009ec1ac', '009ec1b3']]`
  - `CONDITIONAL_JUMP` [`009ec1b0`](#insn-009ec1b0) → [`009ec1bc`](#insn-009ec1bc)
  - `FALL_THROUGH` [`009ec1b0`](#insn-009ec1b0) → [`009ec1b4`](#insn-009ec1b4)
- ブロック [`009ec1b4`](#insn-009ec1b4) 範囲 `[['009ec1b4', '009ec1bb']]`
  - `FALL_THROUGH` [`009ec1b8`](#insn-009ec1b8) → [`009ec1bc`](#insn-009ec1bc)
- ブロック [`009ec1bc`](#insn-009ec1bc) 範囲 `[['009ec1bc', '009ec1cb']]`
  - `CONDITIONAL_JUMP` [`009ec1c8`](#insn-009ec1c8) → [`009ec2e8`](#insn-009ec2e8)
  - `FALL_THROUGH` [`009ec1c8`](#insn-009ec1c8) → [`009ec1cc`](#insn-009ec1cc)
- ブロック [`009ec1cc`](#insn-009ec1cc) 範囲 `[['009ec1cc', '009ec1d7']]`
  - `FALL_THROUGH` [`009ec1d4`](#insn-009ec1d4) → [`009ec1d8`](#insn-009ec1d8)
- ブロック [`009ec1d8`](#insn-009ec1d8) 範囲 `[['009ec1d8', '009ec1ef']]`
- ブロック [`009ec1f0`](#insn-009ec1f0) 範囲 `[['009ec1f0', '009ec1f7']]`
  - `FALL_THROUGH` [`009ec1f4`](#insn-009ec1f4) → [`009ec1f8`](#insn-009ec1f8)
- ブロック [`009ec1f8`](#insn-009ec1f8) 範囲 `[['009ec1f8', '009ec1ff']]`
  - `CONDITIONAL_JUMP` [`009ec1fc`](#insn-009ec1fc) → [`009ec2e8`](#insn-009ec2e8)
  - `FALL_THROUGH` [`009ec1fc`](#insn-009ec1fc) → [`009ec200`](#insn-009ec200)
- ブロック [`009ec200`](#insn-009ec200) 範囲 `[['009ec200', '009ec203']]`
- ブロック [`009ec204`](#insn-009ec204) 範囲 `[['009ec204', '009ec213']]`
  - `CONDITIONAL_JUMP` [`009ec210`](#insn-009ec210) → [`009ec2e8`](#insn-009ec2e8)
  - `FALL_THROUGH` [`009ec210`](#insn-009ec210) → [`009ec214`](#insn-009ec214)
- ブロック [`009ec214`](#insn-009ec214) 範囲 `[['009ec214', '009ec217']]`
- ブロック [`009ec218`](#insn-009ec218) 範囲 `[['009ec218', '009ec227']]`
  - `CONDITIONAL_JUMP` [`009ec224`](#insn-009ec224) → [`009ec2e8`](#insn-009ec2e8)
  - `FALL_THROUGH` [`009ec224`](#insn-009ec224) → [`009ec228`](#insn-009ec228)
- ブロック [`009ec228`](#insn-009ec228) 範囲 `[['009ec228', '009ec22b']]`
- ブロック [`009ec2e8`](#insn-009ec2e8) 範囲 `[['009ec2e8', '009ec2eb']]`

## 命令位置別の参照

- [`009ebcdc`](#insn-009ebcdc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebce0`](#insn-009ebce0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebce4`](#insn-009ebce4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebce8`](#insn-009ebce8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebcec`](#insn-009ebcec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebcf0`](#insn-009ebcf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebcfc`](#insn-009ebcfc) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd14`](#insn-009ebd14) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd18`](#insn-009ebd18) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`009ebd24`](#insn-009ebd24) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009ebd24`](#insn-009ebd24) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd2c`](#insn-009ebd2c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ebd3c`](#insn-009ebd3c) → `002a0830`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebd40`](#insn-009ebd40) → `002a083c`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebd44`](#insn-009ebd44) → `002c3320`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd48`](#insn-009ebd48) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd54`](#insn-009ebd54) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd6c`](#insn-009ebd6c) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`009ebd70`](#insn-009ebd70) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd78`](#insn-009ebd78) → [`009ebd84`](#insn-009ebd84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd7c`](#insn-009ebd7c) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd80`](#insn-009ebd80) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ebd84`](#insn-009ebd84) → [`009ebfa0`](#insn-009ebfa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd90`](#insn-009ebd90) → `Stack[-0x210]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebd94`](#insn-009ebd94) → [`004887a4`](../00488/004887a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004887a4` · 推定シンボル `None` · 推定型 `None`
- [`009ebda0`](#insn-009ebda0) → [`00597978`](../00597/00597978.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00597978` · 推定シンボル `None` · 推定型 `None`
- [`009ebdac`](#insn-009ebdac) → [`0059729c`](../00597/0059729c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0059729c` · 推定シンボル `None` · 推定型 `None`
- [`009ebdb0`](#insn-009ebdb0) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebdb4`](#insn-009ebdb4) → [`009ebde0`](#insn-009ebde0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebdc0`](#insn-009ebdc0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009ebdc4`](#insn-009ebdc4) → [`009ebde0`](#insn-009ebde0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebddc`](#insn-009ebddc) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009ebde0`](#insn-009ebde0) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebde4`](#insn-009ebde4) → [`009ebdf0`](#insn-009ebdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebde8`](#insn-009ebde8) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebdec`](#insn-009ebdec) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ebdf4`](#insn-009ebdf4) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`009ebdf8`](#insn-009ebdf8) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebdfc`](#insn-009ebdfc) → [`009ec010`](#insn-009ec010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe0c`](#insn-009ebe0c) → `002a272b`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebe18`](#insn-009ebe18) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe1c`](#insn-009ebe1c) → `Stack[-0x1d8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe20`](#insn-009ebe20) → `Stack[-0x1df]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe24`](#insn-009ebe24) → `Stack[-0x1d4]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe30`](#insn-009ebe30) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`009ebe3c`](#insn-009ebe3c) → [`009ec06c`](#insn-009ec06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe50`](#insn-009ebe50) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe54`](#insn-009ebe54) → [`009ebe60`](#insn-009ebe60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe58`](#insn-009ebe58) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe5c`](#insn-009ebe5c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ebe60`](#insn-009ebe60) → [`009ec07c`](#insn-009ec07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe70`](#insn-009ebe70) → [`009ec0f4`](#insn-009ec0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe78`](#insn-009ebe78) → [`009ebe88`](#insn-009ebe88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe84`](#insn-009ebe84) → [`009ec0f4`](#insn-009ec0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebe94`](#insn-009ebe94) → [`00c59390`](../00c59/00c59390.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59390` · 推定シンボル `None` · 推定型 `None`
- [`009ebea0`](#insn-009ebea0) → [`009ec0f8`](#insn-009ec0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebeac`](#insn-009ebeac) → [`009ec0f8`](#insn-009ec0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebec0`](#insn-009ebec0) → [`009ebed4`](#insn-009ebed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebec4`](#insn-009ebec4) → [`009ebef8`](#insn-009ebef8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebed0`](#insn-009ebed0) → [`009ebef8`](#insn-009ebef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebee0`](#insn-009ebee0) → [`009ebec8`](#insn-009ebec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebee8`](#insn-009ebee8) → [`009ebf54`](#insn-009ebf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebef0`](#insn-009ebef0) → [`009ebed4`](#insn-009ebed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebefc`](#insn-009ebefc) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ebf30`](#insn-009ebf30) → [`009ebf3c`](#insn-009ebf3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf40`](#insn-009ebf40) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`009ebf50`](#insn-009ebf50) → [`009ebf58`](#insn-009ebf58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf58`](#insn-009ebf58) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf68`](#insn-009ebf68) → [`009eb6cc`](009eb6cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009eb6cc` · 推定シンボル `None` · 推定型 `None`
- [`009ebf6c`](#insn-009ebf6c) → [`009ec0e4`](#insn-009ec0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf74`](#insn-009ebf74) → [`009ebf88`](#insn-009ebf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf80`](#insn-009ebf80) → [`009ebf78`](#insn-009ebf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf84`](#insn-009ebf84) → [`009ebe7c`](#insn-009ebe7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf98`](#insn-009ebf98) → [`009ebf88`](#insn-009ebf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebf9c`](#insn-009ebf9c) → [`009ebe7c`](#insn-009ebe7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebfa4`](#insn-009ebfa4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ebfb4`](#insn-009ebfb4) → `002baa66`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebfb4`](#insn-009ebfb4) → `002baa76`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebfb8`](#insn-009ebfb8) → `002c2c30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebfbc`](#insn-009ebfbc) → `002baa96`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebfc0`](#insn-009ebfc0) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebfc4`](#insn-009ebfc4) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebfcc`](#insn-009ebfcc) → `002baa86`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ebfe0`](#insn-009ebfe0) → [`009ec1f0`](#insn-009ec1f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebff8`](#insn-009ebff8) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ebffc`](#insn-009ebffc) → [`009ec008`](#insn-009ec008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec000`](#insn-009ec000) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec004`](#insn-009ec004) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec00c`](#insn-009ec00c) → [`009ec12c`](#insn-009ec12c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec014`](#insn-009ec014) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ec024`](#insn-009ec024) → `002bcec5`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec024`](#insn-009ec024) → `002bced5`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec028`](#insn-009ec028) → `002bcee5`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec02c`](#insn-009ec02c) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec038`](#insn-009ec038) → `002c2600`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec040`](#insn-009ec040) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec044`](#insn-009ec044) → `002bceee`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec050`](#insn-009ec050) → [`009ec204`](#insn-009ec204) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec068`](#insn-009ec068) → [`009ec0d4`](#insn-009ec0d4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec070`](#insn-009ec070) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec074`](#insn-009ec074) → [`009ebe58`](#insn-009ebe58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec078`](#insn-009ec078) → [`009ebe60`](#insn-009ebe60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec080`](#insn-009ec080) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ec090`](#insn-009ec090) → `002af034`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec090`](#insn-009ec090) → `002af044`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec094`](#insn-009ec094) → `002c31a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec098`](#insn-009ec098) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec09c`](#insn-009ec09c) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0a4`](#insn-009ec0a4) → `002af053`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec0b0`](#insn-009ec0b0) → `002af014`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec0b0`](#insn-009ec0b0) → `002af024`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ec0bc`](#insn-009ec0bc) → [`009ec218`](#insn-009ec218) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0d4`](#insn-009ec0d4) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0d8`](#insn-009ec0d8) → [`009ec0e4`](#insn-009ec0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0dc`](#insn-009ec0dc) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0e0`](#insn-009ec0e0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec0e8`](#insn-009ec0e8) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0ec`](#insn-009ec0ec) → [`009ec100`](#insn-009ec100) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0f0`](#insn-009ec0f0) → [`009ec128`](#insn-009ec128) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0f8`](#insn-009ec0f8) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec0fc`](#insn-009ec0fc) → [`009ec128`](#insn-009ec128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec108`](#insn-009ec108) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009ec10c`](#insn-009ec10c) → [`009ec128`](#insn-009ec128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec124`](#insn-009ec124) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009ec128`](#insn-009ec128) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec138`](#insn-009ec138) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009ec13c`](#insn-009ec13c) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009ec144`](#insn-009ec144) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`009ec14c`](#insn-009ec14c) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009ec14c`](#insn-009ec14c) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec150`](#insn-009ec150) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009ec150`](#insn-009ec150) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec154`](#insn-009ec154) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`009ec158`](#insn-009ec158) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`009ec15c`](#insn-009ec15c) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009ec164`](#insn-009ec164) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009ec168`](#insn-009ec168) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec170`](#insn-009ec170) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`009ec170`](#insn-009ec170) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec174`](#insn-009ec174) → [`009ec180`](#insn-009ec180) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec178`](#insn-009ec178) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec17c`](#insn-009ec17c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec184`](#insn-009ec184) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`009ec188`](#insn-009ec188) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`009ec190`](#insn-009ec190) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec198`](#insn-009ec198) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`009ec19c`](#insn-009ec19c) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1a0`](#insn-009ec1a0) → [`009ec1ac`](#insn-009ec1ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1a4`](#insn-009ec1a4) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1a8`](#insn-009ec1a8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec1ac`](#insn-009ec1ac) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1b0`](#insn-009ec1b0) → [`009ec1bc`](#insn-009ec1bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1b4`](#insn-009ec1b4) → `Stack[-0x1b8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1b8`](#insn-009ec1b8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ec1c0`](#insn-009ec1c0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1c8`](#insn-009ec1c8) → [`009ec2e8`](#insn-009ec2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1d4`](#insn-009ec1d4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1d8`](#insn-009ec1d8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1dc`](#insn-009ec1dc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1e0`](#insn-009ec1e0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1e4`](#insn-009ec1e4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1e8`](#insn-009ec1e8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1f4`](#insn-009ec1f4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec1fc`](#insn-009ec1fc) → [`009ec2e8`](#insn-009ec2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec200`](#insn-009ec200) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`009ec208`](#insn-009ec208) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec210`](#insn-009ec210) → [`009ec2e8`](#insn-009ec2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec214`](#insn-009ec214) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`009ec21c`](#insn-009ec21c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec224`](#insn-009ec224) → [`009ec2e8`](#insn-009ec2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ec228`](#insn-009ec228) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`009ec2e8`](#insn-009ec2e8) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009ebcdc`](#insn-009ebcdc)

~~~json
{
  "source": "009ebcdc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebce0`](#insn-009ebce0)

~~~json
{
  "source": "009ebce0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebce4`](#insn-009ebce4)

~~~json
{
  "source": "009ebce4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebce8`](#insn-009ebce8)

~~~json
{
  "source": "009ebce8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebcec`](#insn-009ebcec)

~~~json
{
  "source": "009ebcec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebcf0`](#insn-009ebcf0)

~~~json
{
  "source": "009ebcf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebcfc`](#insn-009ebcfc)

~~~json
{
  "source": "009ebcfc",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd14`](#insn-009ebd14)

~~~json
{
  "source": "009ebd14",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd18`](#insn-009ebd18)

~~~json
{
  "source": "009ebd18",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebd24`](#insn-009ebd24)

~~~json
{
  "source": "009ebd24",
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
- 参照命令 [`009ebd24`](#insn-009ebd24)

~~~json
{
  "source": "009ebd24",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd2c`](#insn-009ebd2c)

~~~json
{
  "source": "009ebd2c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebd3c`](#insn-009ebd3c)

~~~json
{
  "source": "009ebd3c",
  "target": "002a0830",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0830",
  "offset": 0,
  "size": 29,
  "datatype": "string",
  "bytes": "526f6775656c696b65426f6e757342756666536b696c6c2e6a736f6e00",
  "capture_start": "002a0830",
  "capture_bytes": 29,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009ebd40`](#insn-009ebd40)

~~~json
{
  "source": "009ebd40",
  "target": "002a083c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0830",
  "offset": 12,
  "size": 29,
  "datatype": "string",
  "bytes": "526f6775656c696b65426f6e757342756666536b696c6c2e6a736f6e00",
  "capture_start": "002a0830",
  "capture_bytes": 29,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009ebd44`](#insn-009ebd44)

~~~json
{
  "source": "009ebd44",
  "target": "002c3320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd48`](#insn-009ebd48)

~~~json
{
  "source": "009ebd48",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd54`](#insn-009ebd54)

~~~json
{
  "source": "009ebd54",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd6c`](#insn-009ebd6c)

~~~json
{
  "source": "009ebd6c",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebd70`](#insn-009ebd70)

~~~json
{
  "source": "009ebd70",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd78`](#insn-009ebd78)

~~~json
{
  "source": "009ebd78",
  "target": "009ebd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd7c`](#insn-009ebd7c)

~~~json
{
  "source": "009ebd7c",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd80`](#insn-009ebd80)

~~~json
{
  "source": "009ebd80",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebd84`](#insn-009ebd84)

~~~json
{
  "source": "009ebd84",
  "target": "009ebfa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd90`](#insn-009ebd90)

~~~json
{
  "source": "009ebd90",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebd94`](#insn-009ebd94)

~~~json
{
  "source": "009ebd94",
  "target": "004887a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebda0`](#insn-009ebda0)

~~~json
{
  "source": "009ebda0",
  "target": "00597978",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebdac`](#insn-009ebdac)

~~~json
{
  "source": "009ebdac",
  "target": "0059729c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebdb0`](#insn-009ebdb0)

~~~json
{
  "source": "009ebdb0",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebdb4`](#insn-009ebdb4)

~~~json
{
  "source": "009ebdb4",
  "target": "009ebde0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebdc0`](#insn-009ebdc0)

~~~json
{
  "source": "009ebdc0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebdc4`](#insn-009ebdc4)

~~~json
{
  "source": "009ebdc4",
  "target": "009ebde0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebddc`](#insn-009ebddc)

~~~json
{
  "source": "009ebddc",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebde0`](#insn-009ebde0)

~~~json
{
  "source": "009ebde0",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebde4`](#insn-009ebde4)

~~~json
{
  "source": "009ebde4",
  "target": "009ebdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebde8`](#insn-009ebde8)

~~~json
{
  "source": "009ebde8",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebdec`](#insn-009ebdec)

~~~json
{
  "source": "009ebdec",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebdf4`](#insn-009ebdf4)

~~~json
{
  "source": "009ebdf4",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebdf8`](#insn-009ebdf8)

~~~json
{
  "source": "009ebdf8",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebdfc`](#insn-009ebdfc)

~~~json
{
  "source": "009ebdfc",
  "target": "009ec010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe0c`](#insn-009ebe0c)

~~~json
{
  "source": "009ebe0c",
  "target": "002a272b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a272b",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "42756666536b696c6c494400",
  "capture_start": "002a272b",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009ebe18`](#insn-009ebe18)

~~~json
{
  "source": "009ebe18",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe1c`](#insn-009ebe1c)

~~~json
{
  "source": "009ebe1c",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe20`](#insn-009ebe20)

~~~json
{
  "source": "009ebe20",
  "target": "Stack[-0x1df]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe24`](#insn-009ebe24)

~~~json
{
  "source": "009ebe24",
  "target": "Stack[-0x1d4]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe30`](#insn-009ebe30)

~~~json
{
  "source": "009ebe30",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebe3c`](#insn-009ebe3c)

~~~json
{
  "source": "009ebe3c",
  "target": "009ec06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe50`](#insn-009ebe50)

~~~json
{
  "source": "009ebe50",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe54`](#insn-009ebe54)

~~~json
{
  "source": "009ebe54",
  "target": "009ebe60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe58`](#insn-009ebe58)

~~~json
{
  "source": "009ebe58",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe5c`](#insn-009ebe5c)

~~~json
{
  "source": "009ebe5c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebe60`](#insn-009ebe60)

~~~json
{
  "source": "009ebe60",
  "target": "009ec07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe70`](#insn-009ebe70)

~~~json
{
  "source": "009ebe70",
  "target": "009ec0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe78`](#insn-009ebe78)

~~~json
{
  "source": "009ebe78",
  "target": "009ebe88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe84`](#insn-009ebe84)

~~~json
{
  "source": "009ebe84",
  "target": "009ec0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebe94`](#insn-009ebe94)

~~~json
{
  "source": "009ebe94",
  "target": "00c59390",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebea0`](#insn-009ebea0)

~~~json
{
  "source": "009ebea0",
  "target": "009ec0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebeac`](#insn-009ebeac)

~~~json
{
  "source": "009ebeac",
  "target": "009ec0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebec0`](#insn-009ebec0)

~~~json
{
  "source": "009ebec0",
  "target": "009ebed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebec4`](#insn-009ebec4)

~~~json
{
  "source": "009ebec4",
  "target": "009ebef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebed0`](#insn-009ebed0)

~~~json
{
  "source": "009ebed0",
  "target": "009ebef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebee0`](#insn-009ebee0)

~~~json
{
  "source": "009ebee0",
  "target": "009ebec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebee8`](#insn-009ebee8)

~~~json
{
  "source": "009ebee8",
  "target": "009ebf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebef0`](#insn-009ebef0)

~~~json
{
  "source": "009ebef0",
  "target": "009ebed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebefc`](#insn-009ebefc)

~~~json
{
  "source": "009ebefc",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebf30`](#insn-009ebf30)

~~~json
{
  "source": "009ebf30",
  "target": "009ebf3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf40`](#insn-009ebf40)

~~~json
{
  "source": "009ebf40",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebf50`](#insn-009ebf50)

~~~json
{
  "source": "009ebf50",
  "target": "009ebf58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf58`](#insn-009ebf58)

~~~json
{
  "source": "009ebf58",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf68`](#insn-009ebf68)

~~~json
{
  "source": "009ebf68",
  "target": "009eb6cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebf6c`](#insn-009ebf6c)

~~~json
{
  "source": "009ebf6c",
  "target": "009ec0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf74`](#insn-009ebf74)

~~~json
{
  "source": "009ebf74",
  "target": "009ebf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf80`](#insn-009ebf80)

~~~json
{
  "source": "009ebf80",
  "target": "009ebf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf84`](#insn-009ebf84)

~~~json
{
  "source": "009ebf84",
  "target": "009ebe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf98`](#insn-009ebf98)

~~~json
{
  "source": "009ebf98",
  "target": "009ebf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebf9c`](#insn-009ebf9c)

~~~json
{
  "source": "009ebf9c",
  "target": "009ebe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebfa4`](#insn-009ebfa4)

~~~json
{
  "source": "009ebfa4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ebfb4`](#insn-009ebfb4)

~~~json
{
  "source": "009ebfb4",
  "target": "002baa66",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baa66",
  "offset": 0,
  "size": 57,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002baa66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ebfb4`](#insn-009ebfb4)

~~~json
{
  "source": "009ebfb4",
  "target": "002baa76",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baa66",
  "offset": 16,
  "size": 57,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002baa66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ebfb8`](#insn-009ebfb8)

~~~json
{
  "source": "009ebfb8",
  "target": "002c2c30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebfbc`](#insn-009ebfbc)

~~~json
{
  "source": "009ebfbc",
  "target": "002baa96",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baa66",
  "offset": 48,
  "size": 57,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002baa66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ebfc0`](#insn-009ebfc0)

~~~json
{
  "source": "009ebfc0",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebfc4`](#insn-009ebfc4)

~~~json
{
  "source": "009ebfc4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebfcc`](#insn-009ebfcc)

~~~json
{
  "source": "009ebfcc",
  "target": "002baa86",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baa66",
  "offset": 32,
  "size": 57,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002baa66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ebfe0`](#insn-009ebfe0)

~~~json
{
  "source": "009ebfe0",
  "target": "009ec1f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebff8`](#insn-009ebff8)

~~~json
{
  "source": "009ebff8",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ebffc`](#insn-009ebffc)

~~~json
{
  "source": "009ebffc",
  "target": "009ec008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec000`](#insn-009ec000)

~~~json
{
  "source": "009ec000",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec004`](#insn-009ec004)

~~~json
{
  "source": "009ec004",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec00c`](#insn-009ec00c)

~~~json
{
  "source": "009ec00c",
  "target": "009ec12c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec014`](#insn-009ec014)

~~~json
{
  "source": "009ec014",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec024`](#insn-009ec024)

~~~json
{
  "source": "009ec024",
  "target": "002bcec5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcec5",
  "offset": 0,
  "size": 58,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002bcec5",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec024`](#insn-009ec024)

~~~json
{
  "source": "009ec024",
  "target": "002bced5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcec5",
  "offset": 16,
  "size": 58,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002bcec5",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec028`](#insn-009ec028)

~~~json
{
  "source": "009ec028",
  "target": "002bcee5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcec5",
  "offset": 32,
  "size": 58,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002bcec5",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec02c`](#insn-009ec02c)

~~~json
{
  "source": "009ec02c",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec038`](#insn-009ec038)

~~~json
{
  "source": "009ec038",
  "target": "002c2600",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec040`](#insn-009ec040)

~~~json
{
  "source": "009ec040",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec044`](#insn-009ec044)

~~~json
{
  "source": "009ec044",
  "target": "002bceee",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcec5",
  "offset": 41,
  "size": 58,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757342756666536b696c6c",
  "capture_start": "002bcec5",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec050`](#insn-009ec050)

~~~json
{
  "source": "009ec050",
  "target": "009ec204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec068`](#insn-009ec068)

~~~json
{
  "source": "009ec068",
  "target": "009ec0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec070`](#insn-009ec070)

~~~json
{
  "source": "009ec070",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec074`](#insn-009ec074)

~~~json
{
  "source": "009ec074",
  "target": "009ebe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec078`](#insn-009ec078)

~~~json
{
  "source": "009ec078",
  "target": "009ebe60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec080`](#insn-009ec080)

~~~json
{
  "source": "009ec080",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec090`](#insn-009ec090)

~~~json
{
  "source": "009ec090",
  "target": "002af034",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af014",
  "offset": 32,
  "size": 80,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757343686172612e6a736f",
  "capture_start": "002af014",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec090`](#insn-009ec090)

~~~json
{
  "source": "009ec090",
  "target": "002af044",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af014",
  "offset": 48,
  "size": 80,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757343686172612e6a736f",
  "capture_start": "002af014",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec094`](#insn-009ec094)

~~~json
{
  "source": "009ec094",
  "target": "002c31a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec098`](#insn-009ec098)

~~~json
{
  "source": "009ec098",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec09c`](#insn-009ec09c)

~~~json
{
  "source": "009ec09c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0a4`](#insn-009ec0a4)

~~~json
{
  "source": "009ec0a4",
  "target": "002af053",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af014",
  "offset": 63,
  "size": 80,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757343686172612e6a736f",
  "capture_start": "002af014",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec0b0`](#insn-009ec0b0)

~~~json
{
  "source": "009ec0b0",
  "target": "002af014",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af014",
  "offset": 0,
  "size": 80,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757343686172612e6a736f",
  "capture_start": "002af014",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec0b0`](#insn-009ec0b0)

~~~json
{
  "source": "009ec0b0",
  "target": "002af024",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af014",
  "offset": 16,
  "size": 80,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e757343686172612e6a736f",
  "capture_start": "002af014",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ec0bc`](#insn-009ec0bc)

~~~json
{
  "source": "009ec0bc",
  "target": "009ec218",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0d4`](#insn-009ec0d4)

~~~json
{
  "source": "009ec0d4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0d8`](#insn-009ec0d8)

~~~json
{
  "source": "009ec0d8",
  "target": "009ec0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0dc`](#insn-009ec0dc)

~~~json
{
  "source": "009ec0dc",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0e0`](#insn-009ec0e0)

~~~json
{
  "source": "009ec0e0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec0e8`](#insn-009ec0e8)

~~~json
{
  "source": "009ec0e8",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0ec`](#insn-009ec0ec)

~~~json
{
  "source": "009ec0ec",
  "target": "009ec100",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0f0`](#insn-009ec0f0)

~~~json
{
  "source": "009ec0f0",
  "target": "009ec128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0f8`](#insn-009ec0f8)

~~~json
{
  "source": "009ec0f8",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec0fc`](#insn-009ec0fc)

~~~json
{
  "source": "009ec0fc",
  "target": "009ec128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec108`](#insn-009ec108)

~~~json
{
  "source": "009ec108",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec10c`](#insn-009ec10c)

~~~json
{
  "source": "009ec10c",
  "target": "009ec128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec124`](#insn-009ec124)

~~~json
{
  "source": "009ec124",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec128`](#insn-009ec128)

~~~json
{
  "source": "009ec128",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec138`](#insn-009ec138)

~~~json
{
  "source": "009ec138",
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
- 参照命令 [`009ec13c`](#insn-009ec13c)

~~~json
{
  "source": "009ec13c",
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
- 参照命令 [`009ec144`](#insn-009ec144)

~~~json
{
  "source": "009ec144",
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
- 参照命令 [`009ec14c`](#insn-009ec14c)

~~~json
{
  "source": "009ec14c",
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
- 参照命令 [`009ec14c`](#insn-009ec14c)

~~~json
{
  "source": "009ec14c",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec150`](#insn-009ec150)

~~~json
{
  "source": "009ec150",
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
- 参照命令 [`009ec150`](#insn-009ec150)

~~~json
{
  "source": "009ec150",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec154`](#insn-009ec154)

~~~json
{
  "source": "009ec154",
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
- 参照命令 [`009ec158`](#insn-009ec158)

~~~json
{
  "source": "009ec158",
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
- 参照命令 [`009ec15c`](#insn-009ec15c)

~~~json
{
  "source": "009ec15c",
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
- 参照命令 [`009ec164`](#insn-009ec164)

~~~json
{
  "source": "009ec164",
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
- 参照命令 [`009ec168`](#insn-009ec168)

~~~json
{
  "source": "009ec168",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec170`](#insn-009ec170)

~~~json
{
  "source": "009ec170",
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
- 参照命令 [`009ec170`](#insn-009ec170)

~~~json
{
  "source": "009ec170",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec174`](#insn-009ec174)

~~~json
{
  "source": "009ec174",
  "target": "009ec180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec178`](#insn-009ec178)

~~~json
{
  "source": "009ec178",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec17c`](#insn-009ec17c)

~~~json
{
  "source": "009ec17c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec184`](#insn-009ec184)

~~~json
{
  "source": "009ec184",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec188`](#insn-009ec188)

~~~json
{
  "source": "009ec188",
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
- 参照命令 [`009ec190`](#insn-009ec190)

~~~json
{
  "source": "009ec190",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec198`](#insn-009ec198)

~~~json
{
  "source": "009ec198",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec19c`](#insn-009ec19c)

~~~json
{
  "source": "009ec19c",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1a0`](#insn-009ec1a0)

~~~json
{
  "source": "009ec1a0",
  "target": "009ec1ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1a4`](#insn-009ec1a4)

~~~json
{
  "source": "009ec1a4",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1a8`](#insn-009ec1a8)

~~~json
{
  "source": "009ec1a8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec1ac`](#insn-009ec1ac)

~~~json
{
  "source": "009ec1ac",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1b0`](#insn-009ec1b0)

~~~json
{
  "source": "009ec1b0",
  "target": "009ec1bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1b4`](#insn-009ec1b4)

~~~json
{
  "source": "009ec1b4",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1b8`](#insn-009ec1b8)

~~~json
{
  "source": "009ec1b8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec1c0`](#insn-009ec1c0)

~~~json
{
  "source": "009ec1c0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1c8`](#insn-009ec1c8)

~~~json
{
  "source": "009ec1c8",
  "target": "009ec2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1d4`](#insn-009ec1d4)

~~~json
{
  "source": "009ec1d4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1d8`](#insn-009ec1d8)

~~~json
{
  "source": "009ec1d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1dc`](#insn-009ec1dc)

~~~json
{
  "source": "009ec1dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1e0`](#insn-009ec1e0)

~~~json
{
  "source": "009ec1e0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1e4`](#insn-009ec1e4)

~~~json
{
  "source": "009ec1e4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1e8`](#insn-009ec1e8)

~~~json
{
  "source": "009ec1e8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1f4`](#insn-009ec1f4)

~~~json
{
  "source": "009ec1f4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec1fc`](#insn-009ec1fc)

~~~json
{
  "source": "009ec1fc",
  "target": "009ec2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec200`](#insn-009ec200)

~~~json
{
  "source": "009ec200",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec208`](#insn-009ec208)

~~~json
{
  "source": "009ec208",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec210`](#insn-009ec210)

~~~json
{
  "source": "009ec210",
  "target": "009ec2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec214`](#insn-009ec214)

~~~json
{
  "source": "009ec214",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec21c`](#insn-009ec21c)

~~~json
{
  "source": "009ec21c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec224`](#insn-009ec224)

~~~json
{
  "source": "009ec224",
  "target": "009ec2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ec228`](#insn-009ec228)

~~~json
{
  "source": "009ec228",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ec2e8`](#insn-009ec2e8)

~~~json
{
  "source": "009ec2e8",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
