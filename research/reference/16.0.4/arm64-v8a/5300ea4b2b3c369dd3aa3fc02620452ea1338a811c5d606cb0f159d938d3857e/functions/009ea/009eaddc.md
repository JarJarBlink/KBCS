# 009eaddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009eaa74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ea/009eaa74.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0059.md#compare-2d27085a1552e8621d44b34ca1fd9711)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009eaddc",
  "name": "FUN_009eaddc",
  "size": 1120,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ee67a0bf95b71310a72f03df46f4540fb357ba1d421e6b3bcd17bc14f5651a4a",
  "source_text_sha256": "ee67a0bf95b71310a72f03df46f4540fb357ba1d421e6b3bcd17bc14f5651a4a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009eaddc",
        "009eb237"
      ],
      [
        "009eb2e4",
        "009eb2e7"
      ]
    ],
    "bytes_sha256": "d0fc6644bdaece355da39577129dc205c59fb50a80ea45f22853f7ee27bfa28d",
    "instruction_count": 280,
    "instruction_bytes": 1120,
    "body_bytes": 1120,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [009f0c48](../009f0/009f0c48.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [0045a0e4](../0045a/0045a0e4.md)
- [00488190](../00488/00488190.md)
- [004887a4](../00488/004887a4.md)
- [004889c8](../00488/004889c8.md)
- [0059729c](../00597/0059729c.md)
- [00597978](../00597/00597978.md)
- [009eb2e8](../009eb/009eb2e8.md)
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
"RoguelikeBonusEffectAbility.json"
"The file RoguelikeBonusEffectAbility.json could not be found"
"The file RoguelikeBonusEffectAbility.json could not be parsed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 9255 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined4 FUN_009eaddc(long *param_1,long param_2)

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
  long *plVar15;
  long *plVar16;
  long *plVar17;
  undefined1 auStack_200 [8];
  long *local_1f8;
  long local_1f0;
  long *local_1e8;
  ulong local_1e0;
  undefined8 uStack_1d8;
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
  local_1d0 = (char *)_Znwm(0x28);
  uVar4 = s_RoguelikeBonusEffectAbility_json_002a4af3._24_8_;
  uVar3 = s_RoguelikeBonusEffectAbility_json_002a4af3._16_8_;
  uVar2 = s_RoguelikeBonusEffectAbility_json_002a4af3._0_8_;
  uStack_1d8 = _UNK_002c2818;
  local_1e0 = _DAT_002c2810;
  *(undefined8 *)(local_1d0 + 8) = s_RoguelikeBonusEffectAbility_json_002a4af3._8_8_;
  *(undefined8 *)local_1d0 = uVar2;
  *(undefined8 *)(local_1d0 + 0x18) = uVar4;
  *(undefined8 *)(local_1d0 + 0x10) = uVar3;
  local_1d0[0x20] = '\0';
  uVar10 = FUN_00b12400(&local_1c8,&local_1e0,0,0);
  if ((local_1e0 & 1) != 0) {
    _ZdlPv(local_1d0);
  }
  if ((uVar10 & 1) == 0) {
    local_1d0 = (char *)_Znwm(0x40);
    uVar6 = s_The_file_RoguelikeBonusEffectAbi_002a5d66._32_8_;
    uVar5 = s_The_file_RoguelikeBonusEffectAbi_002a5d66._24_8_;
    uVar4 = s_The_file_RoguelikeBonusEffectAbi_002a5d66._16_8_;
    uVar3 = s_The_file_RoguelikeBonusEffectAbi_002a5d66._8_8_;
    uVar2 = s_The_file_RoguelikeBonusEffectAbi_002a5d66._0_8_;
    *(ulong *)(local_1d0 + 0x28) =
         CONCAT44(s_The_file_RoguelikeBonusEffectAbi_002a5d66._44_4_,
                  s_The_file_RoguelikeBonusEffectAbi_002a5d66._40_4_);
    *(undefined8 *)(local_1d0 + 0x20) = uVar6;
    *(undefined8 *)(local_1d0 + 8) = uVar3;
    *(undefined8 *)local_1d0 = uVar2;
    *(undefined8 *)(local_1d0 + 0x18) = uVar5;
    *(undefined8 *)(local_1d0 + 0x10) = uVar4;
    uStack_1d8 = _UNK_002c2d38;
    local_1e0 = _DAT_002c2d30;
    local_1d0[0x3c] = '\0';
    uVar2 = CONCAT44(s_The_file_RoguelikeBonusEffectAbi_002a5d66._48_4_,
                     s_The_file_RoguelikeBonusEffectAbi_002a5d66._44_4_);
    plVar16 = *(long **)(param_2 + 0x20);
    *(undefined8 *)(local_1d0 + 0x34) = s_The_file_RoguelikeBonusEffectAbi_002a5d66._52_8_;
    *(undefined8 *)(local_1d0 + 0x2c) = uVar2;
    if (plVar16 == (long *)0x0) {
                    /* try { // try from 009eb218 to 00aeb23b has its CatchHandler @ 009eb3b0 */
      if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
        FUN_0045a0e4();
      }
      goto LAB_009eb2e4;
    }
    (**(code **)(*plVar16 + 0x30))(plVar16,&local_1e0);
    if ((local_1e0 & 1) != 0) {
      _ZdlPv(local_1d0);
    }
    uVar14 = 0;
  }
  else {
    FUN_004887a4(&local_1e0,&local_1c8);
    thunk_FUN_0058b138(auStack_200,&local_1e0);
    FUN_0059729c(&local_1f0,auStack_200);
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
      uVar6 = s_The_file_RoguelikeBonusEffectAbi_002b7aed._32_8_;
      uVar5 = s_The_file_RoguelikeBonusEffectAbi_002b7aed._24_8_;
      uVar4 = s_The_file_RoguelikeBonusEffectAbi_002b7aed._16_8_;
      uVar3 = s_The_file_RoguelikeBonusEffectAbi_002b7aed._8_8_;
      uVar2 = s_The_file_RoguelikeBonusEffectAbi_002b7aed._0_8_;
      *(ulong *)(local_1d0 + 0x28) =
           CONCAT35(s_The_file_RoguelikeBonusEffectAbi_002b7aed._45_3_,
                    s_The_file_RoguelikeBonusEffectAbi_002b7aed._40_5_);
      *(undefined8 *)(local_1d0 + 0x20) = uVar6;
      *(undefined8 *)(local_1d0 + 8) = uVar3;
      *(undefined8 *)local_1d0 = uVar2;
      *(undefined8 *)(local_1d0 + 0x18) = uVar5;
      *(undefined8 *)(local_1d0 + 0x10) = uVar4;
      uStack_1d8 = _UNK_002c3138;
      local_1e0 = _DAT_002c3130;
      local_1d0[0x3d] = '\0';
      uVar2 = CONCAT53(s_The_file_RoguelikeBonusEffectAbi_002b7aed._48_5_,
                       s_The_file_RoguelikeBonusEffectAbi_002b7aed._45_3_);
      plVar16 = *(long **)(param_2 + 0x20);
      *(undefined8 *)(local_1d0 + 0x35) = s_The_file_RoguelikeBonusEffectAbi_002b7aed._53_8_;
      *(undefined8 *)(local_1d0 + 0x2d) = uVar2;
      if (plVar16 == (long *)0x0) {
        if (*(long *)(lVar1 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
          FUN_0045a0e4();
        }
        goto LAB_009eb2e4;
      }
      (**(code **)(*plVar16 + 0x30))(plVar16,&local_1e0);
      if ((local_1e0 & 1) != 0) {
        _ZdlPv(local_1d0);
      }
LAB_009eb0fc:
      uVar14 = 0;
      plVar15 = local_1e8;
    }
    else {
      plVar16 = *(long **)(local_1f0 + 0x10);
      if (plVar16 != (long *)(local_1f0 + 0x18)) {
        do {
          iVar9 = _ZNSt6__ndk14stoiERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
                            (plVar16 + 4,0,10);
          lVar11 = plVar16[7];
          uVar14 = 0;
          plVar15 = local_1e8;
          if ((lVar11 == 0) || (*(int *)(lVar11 + 8) != 7)) goto joined_r0x009eb104;
          plVar13 = (long *)param_1[1];
          plVar15 = param_1 + 1;
          while (plVar17 = plVar15, plVar13 != (long *)0x0) {
            while (plVar12 = plVar13, *(int *)((long)plVar12 + 0x1c) <= iVar9) {
              if (iVar9 <= *(int *)((long)plVar12 + 0x1c)) goto LAB_009eafe0;
              plVar13 = (long *)plVar12[1];
              if ((long *)plVar12[1] == (long *)0x0) {
                plVar15 = plVar12 + 1;
                plVar17 = plVar12;
                goto LAB_009eaf88;
              }
            }
            plVar15 = plVar12;
            plVar13 = (long *)*plVar12;
          }
LAB_009eaf88:
          plVar12 = (long *)_Znwm(0x38);
          *(int *)((long)plVar12 + 0x1c) = iVar9;
          plVar12[5] = 0;
          plVar12[6] = 0;
          plVar12[4] = 0;
          *plVar12 = 0;
          plVar12[1] = 0;
          plVar12[2] = (long)plVar17;
          *plVar15 = (long)plVar12;
          plVar13 = plVar12;
          if (*(long *)*param_1 != 0) {
            *param_1 = *(long *)*param_1;
            plVar13 = (long *)*plVar15;
          }
          FUN_0043bf14(param_1[1],plVar13);
          param_1[2] = param_1[2] + 1;
LAB_009eafe0:
          uVar10 = FUN_009eb2e8(plVar12 + 4,lVar11,param_2);
          if ((uVar10 & 1) == 0) goto LAB_009eb0fc;
          plVar15 = (long *)plVar16[1];
          plVar13 = plVar16;
          if ((long *)plVar16[1] == (long *)0x0) {
            do {
              plVar16 = (long *)plVar13[2];
              bVar8 = (long *)*plVar16 != plVar13;
              plVar13 = plVar16;
            } while (bVar8);
          }
          else {
            do {
              plVar16 = plVar15;
              plVar15 = (long *)*plVar16;
            } while ((long *)*plVar16 != (long *)0x0);
          }
        } while (plVar16 != (long *)(local_1f0 + 0x18));
      }
      uVar14 = 1;
      plVar15 = local_1e8;
    }
joined_r0x009eb104:
    if ((plVar15 != (long *)0x0) &&
       (lVar11 = FUN_00c55020(0xffffffffffffffff,plVar15 + 1), lVar11 == 0)) {
      (**(code **)(*plVar15 + 0x10))(plVar15);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar15);
    }
  }
  puVar7 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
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
                    /* try { // try from 009eb1f4 to 00aeb1ff has its CatchHandler @ 009eb39c */
    return uVar14;
  }
LAB_009eb2e4:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009eaddc"></a> `009eaddc` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-009eade0"></a> `009eade0` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009eade4"></a> `009eade4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009eade8"></a> `009eade8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eadec"></a> `009eadec` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eadf0"></a> `009eadf0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009eadf4"></a> `009eadf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009eadf8"></a> `009eadf8` | `ff c3 06 d1` | sub sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-009eadfc"></a> `009eadfc` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009eae00"></a> `009eae00` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-009eae04"></a> `009eae04` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009eae08"></a> `009eae08` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009eae0c"></a> `009eae0c` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-009eae10"></a> `009eae10` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eae14"></a> `009eae14` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009eae18"></a> `009eae18` | `de 74 ea 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-009eae1c"></a> `009eae1c` | `e8 13 00 90` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-009eae20"></a> `009eae20` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-009eae24"></a> `009eae24` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009eae28"></a> `009eae28` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-009eae2c"></a> `009eae2c` | `e5 b8 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009eae30"></a> `009eae30` | `c8 c5 ff d0` | adrp x8,0x2a4000 | `FALL_THROUGH`
<a id="insn-009eae34"></a> `009eae34` | `08 cd 2b 91` | add x8,x8,#0xaf3 | `FALL_THROUGH`
<a id="insn-009eae38"></a> `009eae38` | `c9 c6 ff 90` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-009eae3c"></a> `009eae3c` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009eae40"></a> `009eae40` | `22 05 c2 3d` | ldr q2,[x9, #0x810] | `FALL_THROUGH`
<a id="insn-009eae44"></a> `009eae44` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eae48"></a> `009eae48` | `e2 0f 80 3d` | str q2,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eae4c"></a> `009eae4c` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009eae50"></a> `009eae50` | `1f 80 00 39` | strb wzr,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009eae54"></a> `009eae54` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009eae58"></a> `009eae58` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009eae5c"></a> `009eae5c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-009eae60"></a> `009eae60` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-009eae64"></a> `009eae64` | `67 9d 04 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-009eae68"></a> `009eae68` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eae6c"></a> `009eae6c` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-009eae70"></a> `009eae70` | `68 00 00 36` | tbz w8,#0x0,0x009eae7c | `CONDITIONAL_JUMP`
<a id="insn-009eae74"></a> `009eae74` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eae78"></a> `009eae78` | `da b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eae7c"></a> `009eae7c` | `55 0d 00 36` | tbz w21,#0x0,0x009eb024 | `CONDITIONAL_JUMP`
<a id="insn-009eae80"></a> `009eae80` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009eae84"></a> `009eae84` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009eae88"></a> `009eae88` | `47 76 ea 97` | bl 0x004887a4 | `UNCONDITIONAL_CALL`
<a id="insn-009eae8c"></a> `009eae8c` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-009eae90"></a> `009eae90` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009eae94"></a> `009eae94` | `b9 b2 ee 97` | bl 0x00597978 | `UNCONDITIONAL_CALL`
<a id="insn-009eae98"></a> `009eae98` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-009eae9c"></a> `009eae9c` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-009eaea0"></a> `009eaea0` | `ff b0 ee 97` | bl 0x0059729c | `UNCONDITIONAL_CALL`
<a id="insn-009eaea4"></a> `009eaea4` | `f5 0f 40 f9` | ldr x21,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009eaea8"></a> `009eaea8` | `75 01 00 b4` | cbz x21,0x009eaed4 | `CONDITIONAL_JUMP`
<a id="insn-009eaeac"></a> `009eaeac` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009eaeb0"></a> `009eaeb0` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009eaeb4"></a> `009eaeb4` | `5b a8 09 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009eaeb8"></a> `009eaeb8` | `e0 00 00 b5` | cbnz x0,0x009eaed4 | `CONDITIONAL_JUMP`
<a id="insn-009eaebc"></a> `009eaebc` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-009eaec0"></a> `009eaec0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009eaec4"></a> `009eaec4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009eaec8"></a> `009eaec8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009eaecc"></a> `009eaecc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009eaed0"></a> `009eaed0` | `b8 b8 09 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009eaed4"></a> `009eaed4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eaed8"></a> `009eaed8` | `68 00 00 36` | tbz w8,#0x0,0x009eaee4 | `CONDITIONAL_JUMP`
<a id="insn-009eaedc"></a> `009eaedc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eaee0"></a> `009eaee0` | `c0 b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eaee4"></a> `009eaee4` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009eaee8"></a> `009eaee8` | `b8 76 ea 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-009eaeec"></a> `009eaeec` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009eaef0"></a> `009eaef0` | `28 0d 00 b4` | cbz x8,0x009eb094 | `CONDITIONAL_JUMP`
<a id="insn-009eaef4"></a> `009eaef4` | `1b 09 40 f9` | ldr x27,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009eaef8"></a> `009eaef8` | `19 61 00 91` | add x25,x8,#0x18 | `FALL_THROUGH`
<a id="insn-009eaefc"></a> `009eaefc` | `7f 03 19 eb` | cmp x27,x25 | `FALL_THROUGH`
<a id="insn-009eaf00"></a> `009eaf00` | `60 10 00 54` | b.eq 0x009eb10c | `CONDITIONAL_JUMP`
<a id="insn-009eaf04"></a> `009eaf04` | `98 22 00 91` | add x24,x20,#0x8 | `FALL_THROUGH`
<a id="insn-009eaf08"></a> `009eaf08` | `04 00 00 14` | b 0x009eaf18 | `UNCONDITIONAL_JUMP`
<a id="insn-009eaf0c"></a> `009eaf0c` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-009eaf10"></a> `009eaf10` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-009eaf14"></a> `009eaf14` | `c0 0f 00 54` | b.eq 0x009eb10c | `CONDITIONAL_JUMP`
<a id="insn-009eaf18"></a> `009eaf18` | `60 83 00 91` | add x0,x27,#0x20 | `FALL_THROUGH`
<a id="insn-009eaf1c"></a> `009eaf1c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-009eaf20"></a> `009eaf20` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-009eaf24"></a> `009eaf24` | `1b b9 09 94` | bl 0x00c59390 | `UNCONDITIONAL_CALL`
<a id="insn-009eaf28"></a> `009eaf28` | `76 1f 40 f9` | ldr x22,[x27, #0x38] | `FALL_THROUGH`
<a id="insn-009eaf2c"></a> `009eaf2c` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-009eaf30"></a> `009eaf30` | `16 0f 00 b4` | cbz x22,0x009eb110 | `CONDITIONAL_JUMP`
<a id="insn-009eaf34"></a> `009eaf34` | `c8 0a 40 b9` | ldr w8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-009eaf38"></a> `009eaf38` | `1f 1d 00 71` | cmp w8,#0x7 | `FALL_THROUGH`
<a id="insn-009eaf3c"></a> `009eaf3c` | `a1 0e 00 54` | b.ne 0x009eb110 | `CONDITIONAL_JUMP`
<a id="insn-009eaf40"></a> `009eaf40` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-009eaf44"></a> `009eaf44` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-009eaf48"></a> `009eaf48` | `fa 03 18 aa` | mov x26,x24 | `FALL_THROUGH`
<a id="insn-009eaf4c"></a> `009eaf4c` | `fc 03 18 aa` | mov x28,x24 | `FALL_THROUGH`
<a id="insn-009eaf50"></a> `009eaf50` | `a8 00 00 b5` | cbnz x8,0x009eaf64 | `CONDITIONAL_JUMP`
<a id="insn-009eaf54"></a> `009eaf54` | `0d 00 00 14` | b 0x009eaf88 | `UNCONDITIONAL_JUMP`
<a id="insn-009eaf58"></a> `009eaf58` | `88 03 40 f9` | ldr x8,[x28] | `FALL_THROUGH`
<a id="insn-009eaf5c"></a> `009eaf5c` | `fa 03 1c aa` | mov x26,x28 | `FALL_THROUGH`
<a id="insn-009eaf60"></a> `009eaf60` | `48 01 00 b4` | cbz x8,0x009eaf88 | `CONDITIONAL_JUMP`
<a id="insn-009eaf64"></a> `009eaf64` | `fc 03 08 aa` | mov x28,x8 | `FALL_THROUGH`
<a id="insn-009eaf68"></a> `009eaf68` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-009eaf6c"></a> `009eaf6c` | `ff 02 08 6b` | cmp w23,w8 | `FALL_THROUGH`
<a id="insn-009eaf70"></a> `009eaf70` | `4b ff ff 54` | b.lt 0x009eaf58 | `CONDITIONAL_JUMP`
<a id="insn-009eaf74"></a> `009eaf74` | `1f 01 17 6b` | cmp w8,w23 | `FALL_THROUGH`
<a id="insn-009eaf78"></a> `009eaf78` | `2a 03 00 54` | b.ge 0x009eafdc | `CONDITIONAL_JUMP`
<a id="insn-009eaf7c"></a> `009eaf7c` | `88 07 40 f9` | ldr x8,[x28, #0x8] | `FALL_THROUGH`
<a id="insn-009eaf80"></a> `009eaf80` | `28 ff ff b5` | cbnz x8,0x009eaf64 | `CONDITIONAL_JUMP`
<a id="insn-009eaf84"></a> `009eaf84` | `9a 23 00 91` | add x26,x28,#0x8 | `FALL_THROUGH`
<a id="insn-009eaf88"></a> `009eaf88` | `00 07 80 52` | mov w0,#0x38 | `FALL_THROUGH`
<a id="insn-009eaf8c"></a> `009eaf8c` | `8d b8 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009eaf90"></a> `009eaf90` | `17 1c 00 b9` | str w23,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-009eaf94"></a> `009eaf94` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-009eaf98"></a> `009eaf98` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-009eaf9c"></a> `009eaf9c` | `1f fc 02 a9` | stp xzr,xzr,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-009eafa0"></a> `009eafa0` | `1f 10 00 f9` | str xzr,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009eafa4"></a> `009eafa4` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-009eafa8"></a> `009eafa8` | `1c 08 00 f9` | str x28,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-009eafac"></a> `009eafac` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-009eafb0"></a> `009eafb0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-009eafb4"></a> `009eafb4` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-009eafb8"></a> `009eafb8` | `68 00 00 b4` | cbz x8,0x009eafc4 | `CONDITIONAL_JUMP`
<a id="insn-009eafbc"></a> `009eafbc` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-009eafc0"></a> `009eafc0` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-009eafc4"></a> `009eafc4` | `80 06 40 f9` | ldr x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009eafc8"></a> `009eafc8` | `d3 43 e9 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-009eafcc"></a> `009eafcc` | `88 0a 40 f9` | ldr x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-009eafd0"></a> `009eafd0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-009eafd4"></a> `009eafd4` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-009eafd8"></a> `009eafd8` | `02 00 00 14` | b 0x009eafe0 | `UNCONDITIONAL_JUMP`
<a id="insn-009eafdc"></a> `009eafdc` | `f5 03 1c aa` | mov x21,x28 | `FALL_THROUGH`
<a id="insn-009eafe0"></a> `009eafe0` | `a0 82 00 91` | add x0,x21,#0x20 | `FALL_THROUGH`
<a id="insn-009eafe4"></a> `009eafe4` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-009eafe8"></a> `009eafe8` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-009eafec"></a> `009eafec` | `bf 00 00 94` | bl 0x009eb2e8 | `UNCONDITIONAL_CALL`
<a id="insn-009eaff0"></a> `009eaff0` | `60 08 00 36` | tbz w0,#0x0,0x009eb0fc | `CONDITIONAL_JUMP`
<a id="insn-009eaff4"></a> `009eaff4` | `69 07 40 f9` | ldr x9,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-009eaff8"></a> `009eaff8` | `a9 00 00 b4` | cbz x9,0x009eb00c | `CONDITIONAL_JUMP`
<a id="insn-009eaffc"></a> `009eaffc` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-009eb000"></a> `009eb000` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-009eb004"></a> `009eb004` | `c9 ff ff b5` | cbnz x9,0x009eaffc | `CONDITIONAL_JUMP`
<a id="insn-009eb008"></a> `009eb008` | `c1 ff ff 17` | b 0x009eaf0c | `UNCONDITIONAL_JUMP`
<a id="insn-009eb00c"></a> `009eb00c` | `68 0b 40 f9` | ldr x8,[x27, #0x10] | `FALL_THROUGH`
<a id="insn-009eb010"></a> `009eb010` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009eb014"></a> `009eb014` | `3f 01 1b eb` | cmp x9,x27 | `FALL_THROUGH`
<a id="insn-009eb018"></a> `009eb018` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-009eb01c"></a> `009eb01c` | `81 ff ff 54` | b.ne 0x009eb00c | `CONDITIONAL_JUMP`
<a id="insn-009eb020"></a> `009eb020` | `bb ff ff 17` | b 0x009eaf0c | `UNCONDITIONAL_JUMP`
<a id="insn-009eb024"></a> `009eb024` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-009eb028"></a> `009eb028` | `66 b8 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb02c"></a> `009eb02c` | `c8 c5 ff d0` | adrp x8,0x2a5000 | `FALL_THROUGH`
<a id="insn-009eb030"></a> `009eb030` | `08 99 35 91` | add x8,x8,#0xd66 | `FALL_THROUGH`
<a id="insn-009eb034"></a> `009eb034` | `a9 c6 ff f0` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-009eb038"></a> `009eb038` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009eb03c"></a> `009eb03c` | `02 09 c0 3d` | ldr q2,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009eb040"></a> `009eb040` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eb044"></a> `009eb044` | `02 08 80 3d` | str q2,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009eb048"></a> `009eb048` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009eb04c"></a> `009eb04c` | `20 4d c3 3d` | ldr q0,[x9, #0xd30] | `FALL_THROUGH`
<a id="insn-009eb050"></a> `009eb050` | `1f f0 00 39` | strb wzr,[x0, #0x3c] | `FALL_THROUGH`
<a id="insn-009eb054"></a> `009eb054` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eb058"></a> `009eb058` | `00 c1 c2 3c` | ldur q0,[x8, #0x2c] | `FALL_THROUGH`
<a id="insn-009eb05c"></a> `009eb05c` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-009eb060"></a> `009eb060` | `00 c0 82 3c` | stur q0,[x0, #0x2c] | `FALL_THROUGH`
<a id="insn-009eb064"></a> `009eb064` | `28 0d 00 b4` | cbz x8,0x009eb208 | `CONDITIONAL_JUMP`
<a id="insn-009eb068"></a> `009eb068` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009eb06c"></a> `009eb06c` | `29 19 40 f9` | ldr x9,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-009eb070"></a> `009eb070` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009eb074"></a> `009eb074` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009eb078"></a> `009eb078` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009eb07c"></a> `009eb07c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eb080"></a> `009eb080` | `68 00 00 36` | tbz w8,#0x0,0x009eb08c | `CONDITIONAL_JUMP`
<a id="insn-009eb084"></a> `009eb084` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eb088"></a> `009eb088` | `56 b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb08c"></a> `009eb08c` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-009eb090"></a> `009eb090` | `2c 00 00 14` | b 0x009eb140 | `UNCONDITIONAL_JUMP`
<a id="insn-009eb094"></a> `009eb094` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-009eb098"></a> `009eb098` | `4a b8 09 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb09c"></a> `009eb09c` | `68 c6 ff 90` | adrp x8,0x2b7000 | `FALL_THROUGH`
<a id="insn-009eb0a0"></a> `009eb0a0` | `08 b5 2b 91` | add x8,x8,#0xaed | `FALL_THROUGH`
<a id="insn-009eb0a4"></a> `009eb0a4` | `c9 c6 ff 90` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-009eb0a8"></a> `009eb0a8` | `00 05 40 ad` | ldp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-009eb0ac"></a> `009eb0ac` | `02 09 c0 3d` | ldr q2,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-009eb0b0"></a> `009eb0b0` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eb0b4"></a> `009eb0b4` | `02 08 80 3d` | str q2,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-009eb0b8"></a> `009eb0b8` | `00 04 00 ad` | stp q0,q1,[x0] | `FALL_THROUGH`
<a id="insn-009eb0bc"></a> `009eb0bc` | `20 4d c0 3d` | ldr q0,[x9, #0x130] | `FALL_THROUGH`
<a id="insn-009eb0c0"></a> `009eb0c0` | `1f f4 00 39` | strb wzr,[x0, #0x3d] | `FALL_THROUGH`
<a id="insn-009eb0c4"></a> `009eb0c4` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eb0c8"></a> `009eb0c8` | `00 d1 c2 3c` | ldur q0,[x8, #0x2d] | `FALL_THROUGH`
<a id="insn-009eb0cc"></a> `009eb0cc` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-009eb0d0"></a> `009eb0d0` | `00 d0 82 3c` | stur q0,[x0, #0x2d] | `FALL_THROUGH`
<a id="insn-009eb0d4"></a> `009eb0d4` | `68 0a 00 b4` | cbz x8,0x009eb220 | `CONDITIONAL_JUMP`
<a id="insn-009eb0d8"></a> `009eb0d8` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009eb0dc"></a> `009eb0dc` | `29 19 40 f9` | ldr x9,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-009eb0e0"></a> `009eb0e0` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-009eb0e4"></a> `009eb0e4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009eb0e8"></a> `009eb0e8` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009eb0ec"></a> `009eb0ec` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eb0f0"></a> `009eb0f0` | `68 00 00 36` | tbz w8,#0x0,0x009eb0fc | `CONDITIONAL_JUMP`
<a id="insn-009eb0f4"></a> `009eb0f4` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eb0f8"></a> `009eb0f8` | `3a b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb0fc"></a> `009eb0fc` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-009eb100"></a> `009eb100` | `f3 17 40 f9` | ldr x19,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009eb104"></a> `009eb104` | `b3 00 00 b5` | cbnz x19,0x009eb118 | `CONDITIONAL_JUMP`
<a id="insn-009eb108"></a> `009eb108` | `0e 00 00 14` | b 0x009eb140 | `UNCONDITIONAL_JUMP`
<a id="insn-009eb10c"></a> `009eb10c` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-009eb110"></a> `009eb110` | `f3 17 40 f9` | ldr x19,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009eb114"></a> `009eb114` | `73 01 00 b4` | cbz x19,0x009eb140 | `CONDITIONAL_JUMP`
<a id="insn-009eb118"></a> `009eb118` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009eb11c"></a> `009eb11c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009eb120"></a> `009eb120` | `c0 a7 09 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009eb124"></a> `009eb124` | `e0 00 00 b5` | cbnz x0,0x009eb140 | `CONDITIONAL_JUMP`
<a id="insn-009eb128"></a> `009eb128` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-009eb12c"></a> `009eb12c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009eb130"></a> `009eb130` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009eb134"></a> `009eb134` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009eb138"></a> `009eb138` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009eb13c"></a> `009eb13c` | `1d b8 09 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb140"></a> `009eb140` | `88 15 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009eb144"></a> `009eb144` | `96 15 00 90` | adrp x22,0xc9b000 | `FALL_THROUGH`
<a id="insn-009eb148"></a> `009eb148` | `f4 23 01 91` | add x20,sp,#0x48 | `FALL_THROUGH`
<a id="insn-009eb14c"></a> `009eb14c` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-009eb150"></a> `009eb150` | `d6 76 47 f9` | ldr x22,[x22, #0xee8] | `FALL_THROUGH`
<a id="insn-009eb154"></a> `009eb154` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-009eb158"></a> `009eb158` | `c9 02 40 f9` | ldr x9,[x22] | `FALL_THROUGH`
<a id="insn-009eb15c"></a> `009eb15c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009eb160"></a> `009eb160` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009eb164"></a> `009eb164` | `e9 4b 00 f9` | str x9,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-009eb168"></a> `009eb168` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-009eb16c"></a> `009eb16c` | `c9 0e 40 f9` | ldr x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-009eb170"></a> `009eb170` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009eb174"></a> `009eb174` | `88 15 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009eb178"></a> `009eb178` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-009eb17c"></a> `009eb17c` | `e9 63 43 39` | ldrb w9,[sp, #0xd8] | `FALL_THROUGH`
<a id="insn-009eb180"></a> `009eb180` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009eb184"></a> `009eb184` | `e8 4f 00 f9` | str x8,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-009eb188"></a> `009eb188` | `69 00 00 36` | tbz w9,#0x0,0x009eb194 | `CONDITIONAL_JUMP`
<a id="insn-009eb18c"></a> `009eb18c` | `e0 77 40 f9` | ldr x0,[sp, #0xe8] | `FALL_THROUGH`
<a id="insn-009eb190"></a> `009eb190` | `14 b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb194"></a> `009eb194` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-009eb198"></a> `009eb198` | `4e b8 09 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb19c"></a> `009eb19c` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-009eb1a0"></a> `009eb1a0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009eb1a4"></a> `009eb1a4` | `4f b8 09 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb1a8"></a> `009eb1a8` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-009eb1ac"></a> `009eb1ac` | `51 b8 09 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb1b0"></a> `009eb1b0` | `e8 a3 41 39` | ldrb w8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-009eb1b4"></a> `009eb1b4` | `68 00 00 36` | tbz w8,#0x0,0x009eb1c0 | `CONDITIONAL_JUMP`
<a id="insn-009eb1b8"></a> `009eb1b8` | `e0 3f 40 f9` | ldr x0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-009eb1bc"></a> `009eb1bc` | `09 b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb1c0"></a> `009eb1c0` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009eb1c4"></a> `009eb1c4` | `60 00 00 b4` | cbz x0,0x009eb1d0 | `CONDITIONAL_JUMP`
<a id="insn-009eb1c8"></a> `009eb1c8` | `e0 2f 00 f9` | str x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-009eb1cc"></a> `009eb1cc` | `05 b8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009eb1d0"></a> `009eb1d0` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009eb1d4"></a> `009eb1d4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eb1d8"></a> `009eb1d8` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009eb1dc"></a> `009eb1dc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009eb1e0"></a> `009eb1e0` | `21 08 00 54` | b.ne 0x009eb2e4 | `CONDITIONAL_JUMP`
<a id="insn-009eb1e4"></a> `009eb1e4` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-009eb1e8"></a> `009eb1e8` | `ff c3 06 91` | add sp,sp,#0x1b0 | `FALL_THROUGH`
<a id="insn-009eb1ec"></a> `009eb1ec` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009eb1f0"></a> `009eb1f0` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009eb1f4"></a> `009eb1f4` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009eb1f8"></a> `009eb1f8` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009eb1fc"></a> `009eb1fc` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009eb200"></a> `009eb200` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-009eb204"></a> `009eb204` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009eb208"></a> `009eb208` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009eb20c"></a> `009eb20c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eb210"></a> `009eb210` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009eb214"></a> `009eb214` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009eb218"></a> `009eb218` | `61 06 00 54` | b.ne 0x009eb2e4 | `CONDITIONAL_JUMP`
<a id="insn-009eb21c"></a> `009eb21c` | `b2 bb e9 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-009eb220"></a> `009eb220` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009eb224"></a> `009eb224` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eb228"></a> `009eb228` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-009eb22c"></a> `009eb22c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009eb230"></a> `009eb230` | `a1 05 00 54` | b.ne 0x009eb2e4 | `CONDITIONAL_JUMP`
<a id="insn-009eb234"></a> `009eb234` | `ac bb e9 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-009eb2e4"></a> `009eb2e4` | `cb b7 09 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009eaddc`](#insn-009eaddc) 範囲 `[['009eaddc', '009eae73']]`
  - `CONDITIONAL_JUMP` [`009eae70`](#insn-009eae70) → [`009eae7c`](#insn-009eae7c)
  - `FALL_THROUGH` [`009eae70`](#insn-009eae70) → [`009eae74`](#insn-009eae74)
- ブロック [`009eae74`](#insn-009eae74) 範囲 `[['009eae74', '009eae7b']]`
  - `FALL_THROUGH` [`009eae78`](#insn-009eae78) → [`009eae7c`](#insn-009eae7c)
- ブロック [`009eae7c`](#insn-009eae7c) 範囲 `[['009eae7c', '009eae7f']]`
  - `CONDITIONAL_JUMP` [`009eae7c`](#insn-009eae7c) → [`009eb024`](#insn-009eb024)
  - `FALL_THROUGH` [`009eae7c`](#insn-009eae7c) → [`009eae80`](#insn-009eae80)
- ブロック [`009eae80`](#insn-009eae80) 範囲 `[['009eae80', '009eaeab']]`
  - `CONDITIONAL_JUMP` [`009eaea8`](#insn-009eaea8) → [`009eaed4`](#insn-009eaed4)
  - `FALL_THROUGH` [`009eaea8`](#insn-009eaea8) → [`009eaeac`](#insn-009eaeac)
- ブロック [`009eaeac`](#insn-009eaeac) 範囲 `[['009eaeac', '009eaebb']]`
  - `CONDITIONAL_JUMP` [`009eaeb8`](#insn-009eaeb8) → [`009eaed4`](#insn-009eaed4)
  - `FALL_THROUGH` [`009eaeb8`](#insn-009eaeb8) → [`009eaebc`](#insn-009eaebc)
- ブロック [`009eaebc`](#insn-009eaebc) 範囲 `[['009eaebc', '009eaed3']]`
  - `FALL_THROUGH` [`009eaed0`](#insn-009eaed0) → [`009eaed4`](#insn-009eaed4)
- ブロック [`009eaed4`](#insn-009eaed4) 範囲 `[['009eaed4', '009eaedb']]`
  - `CONDITIONAL_JUMP` [`009eaed8`](#insn-009eaed8) → [`009eaee4`](#insn-009eaee4)
  - `FALL_THROUGH` [`009eaed8`](#insn-009eaed8) → [`009eaedc`](#insn-009eaedc)
- ブロック [`009eaedc`](#insn-009eaedc) 範囲 `[['009eaedc', '009eaee3']]`
  - `FALL_THROUGH` [`009eaee0`](#insn-009eaee0) → [`009eaee4`](#insn-009eaee4)
- ブロック [`009eaee4`](#insn-009eaee4) 範囲 `[['009eaee4', '009eaef3']]`
  - `CONDITIONAL_JUMP` [`009eaef0`](#insn-009eaef0) → [`009eb094`](#insn-009eb094)
  - `FALL_THROUGH` [`009eaef0`](#insn-009eaef0) → [`009eaef4`](#insn-009eaef4)
- ブロック [`009eaef4`](#insn-009eaef4) 範囲 `[['009eaef4', '009eaf03']]`
  - `CONDITIONAL_JUMP` [`009eaf00`](#insn-009eaf00) → [`009eb10c`](#insn-009eb10c)
  - `FALL_THROUGH` [`009eaf00`](#insn-009eaf00) → [`009eaf04`](#insn-009eaf04)
- ブロック [`009eaf04`](#insn-009eaf04) 範囲 `[['009eaf04', '009eaf0b']]`
  - `UNCONDITIONAL_JUMP` [`009eaf08`](#insn-009eaf08) → [`009eaf18`](#insn-009eaf18)
- ブロック [`009eaf0c`](#insn-009eaf0c) 範囲 `[['009eaf0c', '009eaf17']]`
  - `CONDITIONAL_JUMP` [`009eaf14`](#insn-009eaf14) → [`009eb10c`](#insn-009eb10c)
  - `FALL_THROUGH` [`009eaf14`](#insn-009eaf14) → [`009eaf18`](#insn-009eaf18)
- ブロック [`009eaf18`](#insn-009eaf18) 範囲 `[['009eaf18', '009eaf33']]`
  - `CONDITIONAL_JUMP` [`009eaf30`](#insn-009eaf30) → [`009eb110`](#insn-009eb110)
  - `FALL_THROUGH` [`009eaf30`](#insn-009eaf30) → [`009eaf34`](#insn-009eaf34)
- ブロック [`009eaf34`](#insn-009eaf34) 範囲 `[['009eaf34', '009eaf3f']]`
  - `CONDITIONAL_JUMP` [`009eaf3c`](#insn-009eaf3c) → [`009eb110`](#insn-009eb110)
  - `FALL_THROUGH` [`009eaf3c`](#insn-009eaf3c) → [`009eaf40`](#insn-009eaf40)
- ブロック [`009eaf40`](#insn-009eaf40) 範囲 `[['009eaf40', '009eaf53']]`
  - `CONDITIONAL_JUMP` [`009eaf50`](#insn-009eaf50) → [`009eaf64`](#insn-009eaf64)
  - `FALL_THROUGH` [`009eaf50`](#insn-009eaf50) → [`009eaf54`](#insn-009eaf54)
- ブロック [`009eaf54`](#insn-009eaf54) 範囲 `[['009eaf54', '009eaf57']]`
  - `UNCONDITIONAL_JUMP` [`009eaf54`](#insn-009eaf54) → [`009eaf88`](#insn-009eaf88)
- ブロック [`009eaf58`](#insn-009eaf58) 範囲 `[['009eaf58', '009eaf63']]`
  - `CONDITIONAL_JUMP` [`009eaf60`](#insn-009eaf60) → [`009eaf88`](#insn-009eaf88)
  - `FALL_THROUGH` [`009eaf60`](#insn-009eaf60) → [`009eaf64`](#insn-009eaf64)
- ブロック [`009eaf64`](#insn-009eaf64) 範囲 `[['009eaf64', '009eaf73']]`
  - `CONDITIONAL_JUMP` [`009eaf70`](#insn-009eaf70) → [`009eaf58`](#insn-009eaf58)
  - `FALL_THROUGH` [`009eaf70`](#insn-009eaf70) → [`009eaf74`](#insn-009eaf74)
- ブロック [`009eaf74`](#insn-009eaf74) 範囲 `[['009eaf74', '009eaf7b']]`
  - `CONDITIONAL_JUMP` [`009eaf78`](#insn-009eaf78) → [`009eafdc`](#insn-009eafdc)
  - `FALL_THROUGH` [`009eaf78`](#insn-009eaf78) → [`009eaf7c`](#insn-009eaf7c)
- ブロック [`009eaf7c`](#insn-009eaf7c) 範囲 `[['009eaf7c', '009eaf83']]`
  - `CONDITIONAL_JUMP` [`009eaf80`](#insn-009eaf80) → [`009eaf64`](#insn-009eaf64)
  - `FALL_THROUGH` [`009eaf80`](#insn-009eaf80) → [`009eaf84`](#insn-009eaf84)
- ブロック [`009eaf84`](#insn-009eaf84) 範囲 `[['009eaf84', '009eaf87']]`
  - `FALL_THROUGH` [`009eaf84`](#insn-009eaf84) → [`009eaf88`](#insn-009eaf88)
- ブロック [`009eaf88`](#insn-009eaf88) 範囲 `[['009eaf88', '009eafbb']]`
  - `CONDITIONAL_JUMP` [`009eafb8`](#insn-009eafb8) → [`009eafc4`](#insn-009eafc4)
  - `FALL_THROUGH` [`009eafb8`](#insn-009eafb8) → [`009eafbc`](#insn-009eafbc)
- ブロック [`009eafbc`](#insn-009eafbc) 範囲 `[['009eafbc', '009eafc3']]`
  - `FALL_THROUGH` [`009eafc0`](#insn-009eafc0) → [`009eafc4`](#insn-009eafc4)
- ブロック [`009eafc4`](#insn-009eafc4) 範囲 `[['009eafc4', '009eafdb']]`
  - `UNCONDITIONAL_JUMP` [`009eafd8`](#insn-009eafd8) → [`009eafe0`](#insn-009eafe0)
- ブロック [`009eafdc`](#insn-009eafdc) 範囲 `[['009eafdc', '009eafdf']]`
  - `FALL_THROUGH` [`009eafdc`](#insn-009eafdc) → [`009eafe0`](#insn-009eafe0)
- ブロック [`009eafe0`](#insn-009eafe0) 範囲 `[['009eafe0', '009eaff3']]`
  - `CONDITIONAL_JUMP` [`009eaff0`](#insn-009eaff0) → [`009eb0fc`](#insn-009eb0fc)
  - `FALL_THROUGH` [`009eaff0`](#insn-009eaff0) → [`009eaff4`](#insn-009eaff4)
- ブロック [`009eaff4`](#insn-009eaff4) 範囲 `[['009eaff4', '009eaffb']]`
  - `CONDITIONAL_JUMP` [`009eaff8`](#insn-009eaff8) → [`009eb00c`](#insn-009eb00c)
  - `FALL_THROUGH` [`009eaff8`](#insn-009eaff8) → [`009eaffc`](#insn-009eaffc)
- ブロック [`009eaffc`](#insn-009eaffc) 範囲 `[['009eaffc', '009eb007']]`
  - `CONDITIONAL_JUMP` [`009eb004`](#insn-009eb004) → [`009eaffc`](#insn-009eaffc)
  - `FALL_THROUGH` [`009eb004`](#insn-009eb004) → [`009eb008`](#insn-009eb008)
- ブロック [`009eb008`](#insn-009eb008) 範囲 `[['009eb008', '009eb00b']]`
  - `UNCONDITIONAL_JUMP` [`009eb008`](#insn-009eb008) → [`009eaf0c`](#insn-009eaf0c)
- ブロック [`009eb00c`](#insn-009eb00c) 範囲 `[['009eb00c', '009eb01f']]`
  - `CONDITIONAL_JUMP` [`009eb01c`](#insn-009eb01c) → [`009eb00c`](#insn-009eb00c)
  - `FALL_THROUGH` [`009eb01c`](#insn-009eb01c) → [`009eb020`](#insn-009eb020)
- ブロック [`009eb020`](#insn-009eb020) 範囲 `[['009eb020', '009eb023']]`
  - `UNCONDITIONAL_JUMP` [`009eb020`](#insn-009eb020) → [`009eaf0c`](#insn-009eaf0c)
- ブロック [`009eb024`](#insn-009eb024) 範囲 `[['009eb024', '009eb067']]`
  - `CONDITIONAL_JUMP` [`009eb064`](#insn-009eb064) → [`009eb208`](#insn-009eb208)
  - `FALL_THROUGH` [`009eb064`](#insn-009eb064) → [`009eb068`](#insn-009eb068)
- ブロック [`009eb068`](#insn-009eb068) 範囲 `[['009eb068', '009eb083']]`
  - `CONDITIONAL_JUMP` [`009eb080`](#insn-009eb080) → [`009eb08c`](#insn-009eb08c)
  - `FALL_THROUGH` [`009eb080`](#insn-009eb080) → [`009eb084`](#insn-009eb084)
- ブロック [`009eb084`](#insn-009eb084) 範囲 `[['009eb084', '009eb08b']]`
  - `FALL_THROUGH` [`009eb088`](#insn-009eb088) → [`009eb08c`](#insn-009eb08c)
- ブロック [`009eb08c`](#insn-009eb08c) 範囲 `[['009eb08c', '009eb093']]`
  - `UNCONDITIONAL_JUMP` [`009eb090`](#insn-009eb090) → [`009eb140`](#insn-009eb140)
- ブロック [`009eb094`](#insn-009eb094) 範囲 `[['009eb094', '009eb0d7']]`
  - `CONDITIONAL_JUMP` [`009eb0d4`](#insn-009eb0d4) → [`009eb220`](#insn-009eb220)
  - `FALL_THROUGH` [`009eb0d4`](#insn-009eb0d4) → [`009eb0d8`](#insn-009eb0d8)
- ブロック [`009eb0d8`](#insn-009eb0d8) 範囲 `[['009eb0d8', '009eb0f3']]`
  - `CONDITIONAL_JUMP` [`009eb0f0`](#insn-009eb0f0) → [`009eb0fc`](#insn-009eb0fc)
  - `FALL_THROUGH` [`009eb0f0`](#insn-009eb0f0) → [`009eb0f4`](#insn-009eb0f4)
- ブロック [`009eb0f4`](#insn-009eb0f4) 範囲 `[['009eb0f4', '009eb0fb']]`
  - `FALL_THROUGH` [`009eb0f8`](#insn-009eb0f8) → [`009eb0fc`](#insn-009eb0fc)
- ブロック [`009eb0fc`](#insn-009eb0fc) 範囲 `[['009eb0fc', '009eb107']]`
  - `CONDITIONAL_JUMP` [`009eb104`](#insn-009eb104) → [`009eb118`](#insn-009eb118)
  - `FALL_THROUGH` [`009eb104`](#insn-009eb104) → [`009eb108`](#insn-009eb108)
- ブロック [`009eb108`](#insn-009eb108) 範囲 `[['009eb108', '009eb10b']]`
  - `UNCONDITIONAL_JUMP` [`009eb108`](#insn-009eb108) → [`009eb140`](#insn-009eb140)
- ブロック [`009eb10c`](#insn-009eb10c) 範囲 `[['009eb10c', '009eb10f']]`
  - `FALL_THROUGH` [`009eb10c`](#insn-009eb10c) → [`009eb110`](#insn-009eb110)
- ブロック [`009eb110`](#insn-009eb110) 範囲 `[['009eb110', '009eb117']]`
  - `CONDITIONAL_JUMP` [`009eb114`](#insn-009eb114) → [`009eb140`](#insn-009eb140)
  - `FALL_THROUGH` [`009eb114`](#insn-009eb114) → [`009eb118`](#insn-009eb118)
- ブロック [`009eb118`](#insn-009eb118) 範囲 `[['009eb118', '009eb127']]`
  - `CONDITIONAL_JUMP` [`009eb124`](#insn-009eb124) → [`009eb140`](#insn-009eb140)
  - `FALL_THROUGH` [`009eb124`](#insn-009eb124) → [`009eb128`](#insn-009eb128)
- ブロック [`009eb128`](#insn-009eb128) 範囲 `[['009eb128', '009eb13f']]`
  - `FALL_THROUGH` [`009eb13c`](#insn-009eb13c) → [`009eb140`](#insn-009eb140)
- ブロック [`009eb140`](#insn-009eb140) 範囲 `[['009eb140', '009eb18b']]`
  - `CONDITIONAL_JUMP` [`009eb188`](#insn-009eb188) → [`009eb194`](#insn-009eb194)
  - `FALL_THROUGH` [`009eb188`](#insn-009eb188) → [`009eb18c`](#insn-009eb18c)
- ブロック [`009eb18c`](#insn-009eb18c) 範囲 `[['009eb18c', '009eb193']]`
  - `FALL_THROUGH` [`009eb190`](#insn-009eb190) → [`009eb194`](#insn-009eb194)
- ブロック [`009eb194`](#insn-009eb194) 範囲 `[['009eb194', '009eb1b7']]`
  - `CONDITIONAL_JUMP` [`009eb1b4`](#insn-009eb1b4) → [`009eb1c0`](#insn-009eb1c0)
  - `FALL_THROUGH` [`009eb1b4`](#insn-009eb1b4) → [`009eb1b8`](#insn-009eb1b8)
- ブロック [`009eb1b8`](#insn-009eb1b8) 範囲 `[['009eb1b8', '009eb1bf']]`
  - `FALL_THROUGH` [`009eb1bc`](#insn-009eb1bc) → [`009eb1c0`](#insn-009eb1c0)
- ブロック [`009eb1c0`](#insn-009eb1c0) 範囲 `[['009eb1c0', '009eb1c7']]`
  - `CONDITIONAL_JUMP` [`009eb1c4`](#insn-009eb1c4) → [`009eb1d0`](#insn-009eb1d0)
  - `FALL_THROUGH` [`009eb1c4`](#insn-009eb1c4) → [`009eb1c8`](#insn-009eb1c8)
- ブロック [`009eb1c8`](#insn-009eb1c8) 範囲 `[['009eb1c8', '009eb1cf']]`
  - `FALL_THROUGH` [`009eb1cc`](#insn-009eb1cc) → [`009eb1d0`](#insn-009eb1d0)
- ブロック [`009eb1d0`](#insn-009eb1d0) 範囲 `[['009eb1d0', '009eb1e3']]`
  - `CONDITIONAL_JUMP` [`009eb1e0`](#insn-009eb1e0) → [`009eb2e4`](#insn-009eb2e4)
  - `FALL_THROUGH` [`009eb1e0`](#insn-009eb1e0) → [`009eb1e4`](#insn-009eb1e4)
- ブロック [`009eb1e4`](#insn-009eb1e4) 範囲 `[['009eb1e4', '009eb1f3']]`
  - `FALL_THROUGH` [`009eb1f0`](#insn-009eb1f0) → [`009eb1f4`](#insn-009eb1f4)
- ブロック [`009eb1f4`](#insn-009eb1f4) 範囲 `[['009eb1f4', '009eb207']]`
- ブロック [`009eb208`](#insn-009eb208) 範囲 `[['009eb208', '009eb217']]`
  - `FALL_THROUGH` [`009eb214`](#insn-009eb214) → [`009eb218`](#insn-009eb218)
- ブロック [`009eb218`](#insn-009eb218) 範囲 `[['009eb218', '009eb21b']]`
  - `CONDITIONAL_JUMP` [`009eb218`](#insn-009eb218) → [`009eb2e4`](#insn-009eb2e4)
  - `FALL_THROUGH` [`009eb218`](#insn-009eb218) → [`009eb21c`](#insn-009eb21c)
- ブロック [`009eb21c`](#insn-009eb21c) 範囲 `[['009eb21c', '009eb21f']]`
- ブロック [`009eb220`](#insn-009eb220) 範囲 `[['009eb220', '009eb233']]`
  - `CONDITIONAL_JUMP` [`009eb230`](#insn-009eb230) → [`009eb2e4`](#insn-009eb2e4)
  - `FALL_THROUGH` [`009eb230`](#insn-009eb230) → [`009eb234`](#insn-009eb234)
- ブロック [`009eb234`](#insn-009eb234) 範囲 `[['009eb234', '009eb237']]`
- ブロック [`009eb2e4`](#insn-009eb2e4) 範囲 `[['009eb2e4', '009eb2e7']]`

## 命令位置別の参照

- [`009eaddc`](#insn-009eaddc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eade0`](#insn-009eade0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eade4`](#insn-009eade4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eade8`](#insn-009eade8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eadec`](#insn-009eadec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eadf0`](#insn-009eadf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae08`](#insn-009eae08) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae14`](#insn-009eae14) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae18`](#insn-009eae18) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`009eae24`](#insn-009eae24) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009eae24`](#insn-009eae24) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae2c`](#insn-009eae2c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009eae3c`](#insn-009eae3c) → `002a4af3`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eae3c`](#insn-009eae3c) → `002a4b03`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eae40`](#insn-009eae40) → `002c2810`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae44`](#insn-009eae44) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae48`](#insn-009eae48) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae64`](#insn-009eae64) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`009eae68`](#insn-009eae68) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae70`](#insn-009eae70) → [`009eae7c`](#insn-009eae7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae74`](#insn-009eae74) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae78`](#insn-009eae78) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eae7c`](#insn-009eae7c) → [`009eb024`](#insn-009eb024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eae88`](#insn-009eae88) → [`004887a4`](../00488/004887a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004887a4` · 推定シンボル `None` · 推定型 `None`
- [`009eae94`](#insn-009eae94) → [`00597978`](../00597/00597978.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00597978` · 推定シンボル `None` · 推定型 `None`
- [`009eaea0`](#insn-009eaea0) → [`0059729c`](../00597/0059729c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0059729c` · 推定シンボル `None` · 推定型 `None`
- [`009eaea4`](#insn-009eaea4) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaea8`](#insn-009eaea8) → [`009eaed4`](#insn-009eaed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaeb4`](#insn-009eaeb4) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009eaeb8`](#insn-009eaeb8) → [`009eaed4`](#insn-009eaed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaed0`](#insn-009eaed0) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009eaed4`](#insn-009eaed4) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaed8`](#insn-009eaed8) → [`009eaee4`](#insn-009eaee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaedc`](#insn-009eaedc) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaee0`](#insn-009eaee0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eaee8`](#insn-009eaee8) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`009eaeec`](#insn-009eaeec) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaef0`](#insn-009eaef0) → [`009eb094`](#insn-009eb094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf00`](#insn-009eaf00) → [`009eb10c`](#insn-009eb10c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf08`](#insn-009eaf08) → [`009eaf18`](#insn-009eaf18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf14`](#insn-009eaf14) → [`009eb10c`](#insn-009eb10c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf24`](#insn-009eaf24) → [`00c59390`](../00c59/00c59390.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59390` · 推定シンボル `None` · 推定型 `None`
- [`009eaf30`](#insn-009eaf30) → [`009eb110`](#insn-009eb110) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf3c`](#insn-009eaf3c) → [`009eb110`](#insn-009eb110) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf50`](#insn-009eaf50) → [`009eaf64`](#insn-009eaf64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf54`](#insn-009eaf54) → [`009eaf88`](#insn-009eaf88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf60`](#insn-009eaf60) → [`009eaf88`](#insn-009eaf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf70`](#insn-009eaf70) → [`009eaf58`](#insn-009eaf58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf78`](#insn-009eaf78) → [`009eafdc`](#insn-009eafdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf80`](#insn-009eaf80) → [`009eaf64`](#insn-009eaf64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaf8c`](#insn-009eaf8c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009eafb8`](#insn-009eafb8) → [`009eafc4`](#insn-009eafc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eafc8`](#insn-009eafc8) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`009eafd8`](#insn-009eafd8) → [`009eafe0`](#insn-009eafe0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eafec`](#insn-009eafec) → [`009eb2e8`](../009eb/009eb2e8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009eb2e8` · 推定シンボル `None` · 推定型 `None`
- [`009eaff0`](#insn-009eaff0) → [`009eb0fc`](#insn-009eb0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaff8`](#insn-009eaff8) → [`009eb00c`](#insn-009eb00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb004`](#insn-009eb004) → [`009eaffc`](#insn-009eaffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb008`](#insn-009eb008) → [`009eaf0c`](#insn-009eaf0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb01c`](#insn-009eb01c) → [`009eb00c`](#insn-009eb00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb020`](#insn-009eb020) → [`009eaf0c`](#insn-009eaf0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb028`](#insn-009eb028) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009eb038`](#insn-009eb038) → `002a5d66`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb038`](#insn-009eb038) → `002a5d76`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb03c`](#insn-009eb03c) → `002a5d86`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb040`](#insn-009eb040) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb04c`](#insn-009eb04c) → `002c2d30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb054`](#insn-009eb054) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb058`](#insn-009eb058) → `002a5d92`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb064`](#insn-009eb064) → [`009eb208`](#insn-009eb208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb07c`](#insn-009eb07c) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb080`](#insn-009eb080) → [`009eb08c`](#insn-009eb08c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb084`](#insn-009eb084) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb088`](#insn-009eb088) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb090`](#insn-009eb090) → [`009eb140`](#insn-009eb140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb098`](#insn-009eb098) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009eb0a8`](#insn-009eb0a8) → `002b7aed`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb0a8`](#insn-009eb0a8) → `002b7afd`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb0ac`](#insn-009eb0ac) → `002b7b0d`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb0b0`](#insn-009eb0b0) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0bc`](#insn-009eb0bc) → `002c3130`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0c4`](#insn-009eb0c4) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0c8`](#insn-009eb0c8) → `002b7b1a`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009eb0d4`](#insn-009eb0d4) → [`009eb220`](#insn-009eb220) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0ec`](#insn-009eb0ec) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0f0`](#insn-009eb0f0) → [`009eb0fc`](#insn-009eb0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0f4`](#insn-009eb0f4) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb0f8`](#insn-009eb0f8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb100`](#insn-009eb100) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb104`](#insn-009eb104) → [`009eb118`](#insn-009eb118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb108`](#insn-009eb108) → [`009eb140`](#insn-009eb140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb110`](#insn-009eb110) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb114`](#insn-009eb114) → [`009eb140`](#insn-009eb140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb120`](#insn-009eb120) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009eb124`](#insn-009eb124) → [`009eb140`](#insn-009eb140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb13c`](#insn-009eb13c) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009eb14c`](#insn-009eb14c) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009eb150`](#insn-009eb150) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009eb158`](#insn-009eb158) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`009eb160`](#insn-009eb160) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009eb160`](#insn-009eb160) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb164`](#insn-009eb164) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009eb164`](#insn-009eb164) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb168`](#insn-009eb168) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`009eb16c`](#insn-009eb16c) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`009eb170`](#insn-009eb170) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009eb178`](#insn-009eb178) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009eb17c`](#insn-009eb17c) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb184`](#insn-009eb184) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`009eb184`](#insn-009eb184) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb188`](#insn-009eb188) → [`009eb194`](#insn-009eb194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb18c`](#insn-009eb18c) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb190`](#insn-009eb190) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb198`](#insn-009eb198) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`009eb19c`](#insn-009eb19c) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`009eb1a4`](#insn-009eb1a4) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb1ac`](#insn-009eb1ac) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`009eb1b0`](#insn-009eb1b0) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1b4`](#insn-009eb1b4) → [`009eb1c0`](#insn-009eb1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1b8`](#insn-009eb1b8) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1bc`](#insn-009eb1bc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb1c0`](#insn-009eb1c0) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1c4`](#insn-009eb1c4) → [`009eb1d0`](#insn-009eb1d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1c8`](#insn-009eb1c8) → `Stack[-0x1b8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1cc`](#insn-009eb1cc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009eb1d0`](#insn-009eb1d0) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1d8`](#insn-009eb1d8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1e0`](#insn-009eb1e0) → [`009eb2e4`](#insn-009eb2e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1ec`](#insn-009eb1ec) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1f0`](#insn-009eb1f0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1f4`](#insn-009eb1f4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1f8`](#insn-009eb1f8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb1fc`](#insn-009eb1fc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb200`](#insn-009eb200) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb208`](#insn-009eb208) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb210`](#insn-009eb210) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb218`](#insn-009eb218) → [`009eb2e4`](#insn-009eb2e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb21c`](#insn-009eb21c) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`009eb220`](#insn-009eb220) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb228`](#insn-009eb228) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb230`](#insn-009eb230) → [`009eb2e4`](#insn-009eb2e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eb234`](#insn-009eb234) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`009eb2e4`](#insn-009eb2e4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009eaddc`](#insn-009eaddc)

~~~json
{
  "source": "009eaddc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eade0`](#insn-009eade0)

~~~json
{
  "source": "009eade0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eade4`](#insn-009eade4)

~~~json
{
  "source": "009eade4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eade8`](#insn-009eade8)

~~~json
{
  "source": "009eade8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eadec`](#insn-009eadec)

~~~json
{
  "source": "009eadec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eadf0`](#insn-009eadf0)

~~~json
{
  "source": "009eadf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae08`](#insn-009eae08)

~~~json
{
  "source": "009eae08",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae14`](#insn-009eae14)

~~~json
{
  "source": "009eae14",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae18`](#insn-009eae18)

~~~json
{
  "source": "009eae18",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eae24`](#insn-009eae24)

~~~json
{
  "source": "009eae24",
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
- 参照命令 [`009eae24`](#insn-009eae24)

~~~json
{
  "source": "009eae24",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae2c`](#insn-009eae2c)

~~~json
{
  "source": "009eae2c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eae3c`](#insn-009eae3c)

~~~json
{
  "source": "009eae3c",
  "target": "002a4af3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4af3",
  "offset": 0,
  "size": 33,
  "datatype": "string",
  "bytes": "526f6775656c696b65426f6e75734566666563744162696c6974792e6a736f6e",
  "capture_start": "002a4af3",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eae3c`](#insn-009eae3c)

~~~json
{
  "source": "009eae3c",
  "target": "002a4b03",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4af3",
  "offset": 16,
  "size": 33,
  "datatype": "string",
  "bytes": "526f6775656c696b65426f6e75734566666563744162696c6974792e6a736f6e",
  "capture_start": "002a4af3",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eae40`](#insn-009eae40)

~~~json
{
  "source": "009eae40",
  "target": "002c2810",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae44`](#insn-009eae44)

~~~json
{
  "source": "009eae44",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae48`](#insn-009eae48)

~~~json
{
  "source": "009eae48",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae64`](#insn-009eae64)

~~~json
{
  "source": "009eae64",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eae68`](#insn-009eae68)

~~~json
{
  "source": "009eae68",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae70`](#insn-009eae70)

~~~json
{
  "source": "009eae70",
  "target": "009eae7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae74`](#insn-009eae74)

~~~json
{
  "source": "009eae74",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae78`](#insn-009eae78)

~~~json
{
  "source": "009eae78",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eae7c`](#insn-009eae7c)

~~~json
{
  "source": "009eae7c",
  "target": "009eb024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eae88`](#insn-009eae88)

~~~json
{
  "source": "009eae88",
  "target": "004887a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eae94`](#insn-009eae94)

~~~json
{
  "source": "009eae94",
  "target": "00597978",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaea0`](#insn-009eaea0)

~~~json
{
  "source": "009eaea0",
  "target": "0059729c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaea4`](#insn-009eaea4)

~~~json
{
  "source": "009eaea4",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaea8`](#insn-009eaea8)

~~~json
{
  "source": "009eaea8",
  "target": "009eaed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaeb4`](#insn-009eaeb4)

~~~json
{
  "source": "009eaeb4",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaeb8`](#insn-009eaeb8)

~~~json
{
  "source": "009eaeb8",
  "target": "009eaed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaed0`](#insn-009eaed0)

~~~json
{
  "source": "009eaed0",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaed4`](#insn-009eaed4)

~~~json
{
  "source": "009eaed4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaed8`](#insn-009eaed8)

~~~json
{
  "source": "009eaed8",
  "target": "009eaee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaedc`](#insn-009eaedc)

~~~json
{
  "source": "009eaedc",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaee0`](#insn-009eaee0)

~~~json
{
  "source": "009eaee0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaee8`](#insn-009eaee8)

~~~json
{
  "source": "009eaee8",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaeec`](#insn-009eaeec)

~~~json
{
  "source": "009eaeec",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaef0`](#insn-009eaef0)

~~~json
{
  "source": "009eaef0",
  "target": "009eb094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf00`](#insn-009eaf00)

~~~json
{
  "source": "009eaf00",
  "target": "009eb10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf08`](#insn-009eaf08)

~~~json
{
  "source": "009eaf08",
  "target": "009eaf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf14`](#insn-009eaf14)

~~~json
{
  "source": "009eaf14",
  "target": "009eb10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf24`](#insn-009eaf24)

~~~json
{
  "source": "009eaf24",
  "target": "00c59390",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaf30`](#insn-009eaf30)

~~~json
{
  "source": "009eaf30",
  "target": "009eb110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf3c`](#insn-009eaf3c)

~~~json
{
  "source": "009eaf3c",
  "target": "009eb110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf50`](#insn-009eaf50)

~~~json
{
  "source": "009eaf50",
  "target": "009eaf64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf54`](#insn-009eaf54)

~~~json
{
  "source": "009eaf54",
  "target": "009eaf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf60`](#insn-009eaf60)

~~~json
{
  "source": "009eaf60",
  "target": "009eaf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf70`](#insn-009eaf70)

~~~json
{
  "source": "009eaf70",
  "target": "009eaf58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf78`](#insn-009eaf78)

~~~json
{
  "source": "009eaf78",
  "target": "009eafdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf80`](#insn-009eaf80)

~~~json
{
  "source": "009eaf80",
  "target": "009eaf64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaf8c`](#insn-009eaf8c)

~~~json
{
  "source": "009eaf8c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eafb8`](#insn-009eafb8)

~~~json
{
  "source": "009eafb8",
  "target": "009eafc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eafc8`](#insn-009eafc8)

~~~json
{
  "source": "009eafc8",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eafd8`](#insn-009eafd8)

~~~json
{
  "source": "009eafd8",
  "target": "009eafe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eafec`](#insn-009eafec)

~~~json
{
  "source": "009eafec",
  "target": "009eb2e8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaff0`](#insn-009eaff0)

~~~json
{
  "source": "009eaff0",
  "target": "009eb0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaff8`](#insn-009eaff8)

~~~json
{
  "source": "009eaff8",
  "target": "009eb00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb004`](#insn-009eb004)

~~~json
{
  "source": "009eb004",
  "target": "009eaffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb008`](#insn-009eb008)

~~~json
{
  "source": "009eb008",
  "target": "009eaf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb01c`](#insn-009eb01c)

~~~json
{
  "source": "009eb01c",
  "target": "009eb00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb020`](#insn-009eb020)

~~~json
{
  "source": "009eb020",
  "target": "009eaf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb028`](#insn-009eb028)

~~~json
{
  "source": "009eb028",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb038`](#insn-009eb038)

~~~json
{
  "source": "009eb038",
  "target": "002a5d66",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5d66",
  "offset": 0,
  "size": 61,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002a5d66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb038`](#insn-009eb038)

~~~json
{
  "source": "009eb038",
  "target": "002a5d76",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5d66",
  "offset": 16,
  "size": 61,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002a5d66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb03c`](#insn-009eb03c)

~~~json
{
  "source": "009eb03c",
  "target": "002a5d86",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5d66",
  "offset": 32,
  "size": 61,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002a5d66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb040`](#insn-009eb040)

~~~json
{
  "source": "009eb040",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb04c`](#insn-009eb04c)

~~~json
{
  "source": "009eb04c",
  "target": "002c2d30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb054`](#insn-009eb054)

~~~json
{
  "source": "009eb054",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb058`](#insn-009eb058)

~~~json
{
  "source": "009eb058",
  "target": "002a5d92",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5d66",
  "offset": 44,
  "size": 61,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002a5d66",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb064`](#insn-009eb064)

~~~json
{
  "source": "009eb064",
  "target": "009eb208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb07c`](#insn-009eb07c)

~~~json
{
  "source": "009eb07c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb080`](#insn-009eb080)

~~~json
{
  "source": "009eb080",
  "target": "009eb08c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb084`](#insn-009eb084)

~~~json
{
  "source": "009eb084",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb088`](#insn-009eb088)

~~~json
{
  "source": "009eb088",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb090`](#insn-009eb090)

~~~json
{
  "source": "009eb090",
  "target": "009eb140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb098`](#insn-009eb098)

~~~json
{
  "source": "009eb098",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb0a8`](#insn-009eb0a8)

~~~json
{
  "source": "009eb0a8",
  "target": "002b7aed",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7aed",
  "offset": 0,
  "size": 62,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002b7aed",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb0a8`](#insn-009eb0a8)

~~~json
{
  "source": "009eb0a8",
  "target": "002b7afd",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7aed",
  "offset": 16,
  "size": 62,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002b7aed",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb0ac`](#insn-009eb0ac)

~~~json
{
  "source": "009eb0ac",
  "target": "002b7b0d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7aed",
  "offset": 32,
  "size": 62,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002b7aed",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb0b0`](#insn-009eb0b0)

~~~json
{
  "source": "009eb0b0",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0bc`](#insn-009eb0bc)

~~~json
{
  "source": "009eb0bc",
  "target": "002c3130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0c4`](#insn-009eb0c4)

~~~json
{
  "source": "009eb0c4",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0c8`](#insn-009eb0c8)

~~~json
{
  "source": "009eb0c8",
  "target": "002b7b1a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7aed",
  "offset": 45,
  "size": 62,
  "datatype": "string",
  "bytes": "5468652066696c6520526f6775656c696b65426f6e7573456666656374416269",
  "capture_start": "002b7aed",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009eb0d4`](#insn-009eb0d4)

~~~json
{
  "source": "009eb0d4",
  "target": "009eb220",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0ec`](#insn-009eb0ec)

~~~json
{
  "source": "009eb0ec",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0f0`](#insn-009eb0f0)

~~~json
{
  "source": "009eb0f0",
  "target": "009eb0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0f4`](#insn-009eb0f4)

~~~json
{
  "source": "009eb0f4",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb0f8`](#insn-009eb0f8)

~~~json
{
  "source": "009eb0f8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb100`](#insn-009eb100)

~~~json
{
  "source": "009eb100",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb104`](#insn-009eb104)

~~~json
{
  "source": "009eb104",
  "target": "009eb118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb108`](#insn-009eb108)

~~~json
{
  "source": "009eb108",
  "target": "009eb140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb110`](#insn-009eb110)

~~~json
{
  "source": "009eb110",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb114`](#insn-009eb114)

~~~json
{
  "source": "009eb114",
  "target": "009eb140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb120`](#insn-009eb120)

~~~json
{
  "source": "009eb120",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb124`](#insn-009eb124)

~~~json
{
  "source": "009eb124",
  "target": "009eb140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb13c`](#insn-009eb13c)

~~~json
{
  "source": "009eb13c",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb14c`](#insn-009eb14c)

~~~json
{
  "source": "009eb14c",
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
- 参照命令 [`009eb150`](#insn-009eb150)

~~~json
{
  "source": "009eb150",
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
- 参照命令 [`009eb158`](#insn-009eb158)

~~~json
{
  "source": "009eb158",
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
- 参照命令 [`009eb160`](#insn-009eb160)

~~~json
{
  "source": "009eb160",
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
- 参照命令 [`009eb160`](#insn-009eb160)

~~~json
{
  "source": "009eb160",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb164`](#insn-009eb164)

~~~json
{
  "source": "009eb164",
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
- 参照命令 [`009eb164`](#insn-009eb164)

~~~json
{
  "source": "009eb164",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb168`](#insn-009eb168)

~~~json
{
  "source": "009eb168",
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
- 参照命令 [`009eb16c`](#insn-009eb16c)

~~~json
{
  "source": "009eb16c",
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
- 参照命令 [`009eb170`](#insn-009eb170)

~~~json
{
  "source": "009eb170",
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
- 参照命令 [`009eb178`](#insn-009eb178)

~~~json
{
  "source": "009eb178",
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
- 参照命令 [`009eb17c`](#insn-009eb17c)

~~~json
{
  "source": "009eb17c",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb184`](#insn-009eb184)

~~~json
{
  "source": "009eb184",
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
- 参照命令 [`009eb184`](#insn-009eb184)

~~~json
{
  "source": "009eb184",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb188`](#insn-009eb188)

~~~json
{
  "source": "009eb188",
  "target": "009eb194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb18c`](#insn-009eb18c)

~~~json
{
  "source": "009eb18c",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb190`](#insn-009eb190)

~~~json
{
  "source": "009eb190",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb198`](#insn-009eb198)

~~~json
{
  "source": "009eb198",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb19c`](#insn-009eb19c)

~~~json
{
  "source": "009eb19c",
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
- 参照命令 [`009eb1a4`](#insn-009eb1a4)

~~~json
{
  "source": "009eb1a4",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb1ac`](#insn-009eb1ac)

~~~json
{
  "source": "009eb1ac",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb1b0`](#insn-009eb1b0)

~~~json
{
  "source": "009eb1b0",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1b4`](#insn-009eb1b4)

~~~json
{
  "source": "009eb1b4",
  "target": "009eb1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1b8`](#insn-009eb1b8)

~~~json
{
  "source": "009eb1b8",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1bc`](#insn-009eb1bc)

~~~json
{
  "source": "009eb1bc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb1c0`](#insn-009eb1c0)

~~~json
{
  "source": "009eb1c0",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1c4`](#insn-009eb1c4)

~~~json
{
  "source": "009eb1c4",
  "target": "009eb1d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1c8`](#insn-009eb1c8)

~~~json
{
  "source": "009eb1c8",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1cc`](#insn-009eb1cc)

~~~json
{
  "source": "009eb1cc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb1d0`](#insn-009eb1d0)

~~~json
{
  "source": "009eb1d0",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1d8`](#insn-009eb1d8)

~~~json
{
  "source": "009eb1d8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1e0`](#insn-009eb1e0)

~~~json
{
  "source": "009eb1e0",
  "target": "009eb2e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1ec`](#insn-009eb1ec)

~~~json
{
  "source": "009eb1ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1f0`](#insn-009eb1f0)

~~~json
{
  "source": "009eb1f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1f4`](#insn-009eb1f4)

~~~json
{
  "source": "009eb1f4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1f8`](#insn-009eb1f8)

~~~json
{
  "source": "009eb1f8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb1fc`](#insn-009eb1fc)

~~~json
{
  "source": "009eb1fc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb200`](#insn-009eb200)

~~~json
{
  "source": "009eb200",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb208`](#insn-009eb208)

~~~json
{
  "source": "009eb208",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb210`](#insn-009eb210)

~~~json
{
  "source": "009eb210",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb218`](#insn-009eb218)

~~~json
{
  "source": "009eb218",
  "target": "009eb2e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb21c`](#insn-009eb21c)

~~~json
{
  "source": "009eb21c",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb220`](#insn-009eb220)

~~~json
{
  "source": "009eb220",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb228`](#insn-009eb228)

~~~json
{
  "source": "009eb228",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb230`](#insn-009eb230)

~~~json
{
  "source": "009eb230",
  "target": "009eb2e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eb234`](#insn-009eb234)

~~~json
{
  "source": "009eb234",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eb2e4`](#insn-009eb2e4)

~~~json
{
  "source": "009eb2e4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
