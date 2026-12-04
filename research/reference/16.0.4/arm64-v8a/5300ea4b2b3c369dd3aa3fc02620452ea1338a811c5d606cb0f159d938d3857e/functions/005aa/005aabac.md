# 005aabac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `005aab9c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0021.md#compare-8d0c3ae058512ae964c53bc0c3cac547)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005aabac",
  "name": "FUN_005aabac",
  "size": 1508,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e3bead087752ad6baa4bf3e8743cabe6c22a413ce3ed2f7d374706f4864b9ae8",
  "source_text_sha256": "e3bead087752ad6baa4bf3e8743cabe6c22a413ce3ed2f7d374706f4864b9ae8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005aabac",
        "005ab18b"
      ],
      [
        "005ab260",
        "005ab263"
      ]
    ],
    "bytes_sha256": "fad6179247fb3e155c5ffc6ebfee09b1616dddb51b6f321bb3a7503d29010507",
    "instruction_count": 377,
    "instruction_bytes": 1508,
    "body_bytes": 1508,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [004413fc](../00441/004413fc.md)
- [005aaa38](../005aa/005aaa38.md)
- [009b4b00](../009b4/009b4b00.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

## 関連文字列（未確認候補）

~~~text
"accountCode"
"completed"
"rankingTitleKey"
"statusCode"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 8298 bytes

~~~c

void FUN_005aabac(long *param_1,undefined8 param_2,long *param_3)

{
  long lVar1;
  byte bVar2;
  byte bVar3;
  undefined4 uVar4;
  undefined4 uVar5;
  undefined4 uVar6;
  long lVar7;
  long lVar8;
  undefined8 *puVar9;
  long lVar10;
  byte local_108;
  undefined7 local_107;
  undefined4 uStack_100;
  uint uStack_fc;
  undefined1 local_f8;
  undefined7 uStack_f7;
  byte local_f0;
  char cStack_ef;
  undefined2 uStack_ee;
  char cStack_ec;
  char cStack_eb;
  char cStack_ea;
  char cStack_e9;
  char cStack_e8;
  undefined2 uStack_e7;
  undefined5 uStack_e5;
  void *local_e0;
  void *local_d8;
  void *local_d0;
  undefined8 local_c8;
  ulong local_c0;
  undefined8 uStack_b8;
  void *local_b0;
  undefined8 local_a0;
  ulong uStack_98;
  void *local_90;
  byte local_88;
  char cStack_87;
  undefined7 uStack_86;
  undefined2 local_7f;
  undefined1 local_7d;
  void *local_78;
  undefined4 local_6e;
  undefined2 local_6a;
  long local_68;
  
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  local_88 = 0x14;
  lVar10 = *param_3;
  local_7f = 0x6564;
  local_7d = 0;
  cStack_87 = (char)s_statusCode_002b7195._0_8_;
  uStack_86 = SUB87(s_statusCode_002b7195._0_8_,1);
  lVar7 = FUN_004413fc(lVar10 + 0x10,&local_88);
  if (lVar10 + 0x18 == lVar7) {
    uVar4 = 0;
  }
  else {
    uVar4 = (**(code **)(**(long **)(lVar7 + 0x38) + 0x18))();
  }
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
  lVar10 = *param_3;
  local_a0 = CONCAT17(local_a0._7_1_,0x65636e6f6e0a);
  lVar7 = FUN_004413fc(lVar10 + 0x10,&local_a0);
  if (lVar10 + 0x18 == lVar7) {
    local_88 = 0;
    cStack_87 = '\0';
  }
  else {
    (**(code **)(**(long **)(lVar7 + 0x38) + 0x30))(&local_88);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  lVar10 = *param_3;
  local_a0 = 0x64616f6c7961700e;
  uStack_98 = uStack_98 & 0xffffffffffffff00;
  lVar7 = FUN_004413fc(lVar10 + 0x10,&local_a0);
  if (lVar10 + 0x18 == lVar7) {
    lVar7 = 0;
  }
  else {
    lVar7 = *(long *)(lVar7 + 0x38);
    if (*(int *)(lVar7 + 8) != 7) {
      lVar7 = 0;
    }
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  local_a0 = 0;
  uStack_98 = 0;
  local_90 = (void *)0x0;
  local_c0 = 0;
  uStack_b8 = 0;
  local_b0 = (void *)0x0;
  local_d8 = (void *)0x0;
  local_d0 = (void *)0x0;
  local_c8 = 0;
  if (lVar7 == 0) {
    uVar5 = 0;
    uVar6 = 0;
    bVar2 = 0;
    bVar3 = 0;
  }
  else {
    local_108 = 0x16;
    local_107 = (undefined7)s_accountCode_0029ff20._0_8_;
    uStack_100 = CONCAT31(0x65646f,SUB81(s_accountCode_0029ff20._0_8_,7));
    uStack_fc = uStack_fc & 0xffffff00;
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_108);
    lVar10 = lVar7 + 0x18;
    if (lVar10 == lVar8) {
      local_f0 = 0;
      cStack_ef = 0;
      uStack_ee = (undefined2)local_6e;
      cStack_ec = (char)((uint)local_6e >> 0x10);
      cStack_eb = (char)((uint)local_6e >> 0x18);
      cStack_ea = (char)local_6a;
      cStack_e9 = (char)((ushort)local_6a >> 8);
    }
    else {
      (**(code **)(**(long **)(lVar8 + 0x38) + 0x30))(&local_f0);
    }
    if ((local_a0 & 1) != 0) {
      _ZdlPv(local_90);
    }
    uStack_98 = CONCAT53(uStack_e5,CONCAT21(uStack_e7,cStack_e8));
    local_a0 = CONCAT17(cStack_e9,
                        CONCAT16(cStack_ea,
                                 CONCAT15(cStack_eb,
                                          CONCAT14(cStack_ec,
                                                   CONCAT22(uStack_ee,CONCAT11(cStack_ef,local_f0)))
                                         )));
    local_f0 = 0;
    cStack_ef = 0;
    local_90 = local_e0;
    if ((local_108 & 1) != 0) {
      _ZdlPv((void *)CONCAT71(uStack_f7,local_f8));
    }
    cStack_e8 = 0;
    local_f0 = 0xe;
    cStack_ef = 0x72;
    uStack_ee = 0x6e61;
    cStack_ec = 0x6b;
    cStack_eb = 0x69;
    cStack_ea = 0x6e;
    cStack_e9 = 0x67;
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      uVar5 = 0;
    }
    else {
      uVar5 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x18))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 10;
    cStack_ef = 0x73;
    uStack_ee = 0x6f63;
    cStack_ec = 0x72;
    cStack_eb = 0x65;
    cStack_ea = 0;
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      uVar6 = 0;
    }
    else {
      uVar6 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x18))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_108 = 0x1e;
    local_f8 = 0;
    local_107._0_1_ = s_rankingTitleKey_002b90b9[0];
    local_107._1_1_ = s_rankingTitleKey_002b90b9[1];
    local_107._2_1_ = s_rankingTitleKey_002b90b9[2];
    local_107._3_1_ = s_rankingTitleKey_002b90b9[3];
    local_107._4_1_ = s_rankingTitleKey_002b90b9[4];
    local_107._5_1_ = s_rankingTitleKey_002b90b9[5];
    local_107._6_1_ = s_rankingTitleKey_002b90b9[6];
    uStack_100 = (undefined4)
                 CONCAT71(s_rankingTitleKey_002b90b9._8_7_,s_rankingTitleKey_002b90b9[7]);
    uStack_fc = SUB74(s_rankingTitleKey_002b90b9._8_7_,3);
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_108);
    if (lVar10 == lVar8) {
      local_f0 = 0;
      cStack_ef = 0;
      uStack_ee = (undefined2)local_6e;
      cStack_ec = (char)((uint)local_6e >> 0x10);
      cStack_eb = (char)((uint)local_6e >> 0x18);
      cStack_ea = (char)local_6a;
      cStack_e9 = (char)((ushort)local_6a >> 8);
    }
    else {
      (**(code **)(**(long **)(lVar8 + 0x38) + 0x30))(&local_f0);
    }
    if ((local_c0 & 1) != 0) {
      _ZdlPv(local_b0);
    }
    uStack_b8 = CONCAT53(uStack_e5,CONCAT21(uStack_e7,cStack_e8));
    local_c0 = CONCAT17(cStack_e9,
                        CONCAT16(cStack_ea,
                                 CONCAT15(cStack_eb,
                                          CONCAT14(cStack_ec,
                                                   CONCAT22(uStack_ee,CONCAT11(cStack_ef,local_f0)))
                                         )));
    local_f0 = 0;
    cStack_ef = 0;
    local_b0 = local_e0;
    if ((local_108 & 1) != 0) {
      _ZdlPv((void *)CONCAT71(uStack_f7,local_f8));
    }
    cStack_e8 = 0;
    local_f0 = 0xe;
    cStack_ef = 0x72;
    uStack_ee = 0x7765;
    cStack_ec = 0x61;
    cStack_eb = 0x72;
    cStack_ea = 100;
    cStack_e9 = 0x73;
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      lVar8 = 0;
    }
    else {
      lVar8 = *(long *)(lVar8 + 0x38);
      if (*(int *)(lVar8 + 8) != 6) {
        lVar8 = 0;
      }
    }
    FUN_009b4b00(lVar8,&local_d8);
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 0x12;
    uStack_e7 = 100;
    cStack_ef = (char)s_completed_0029f1dc._0_8_;
    uStack_ee = SUB82(s_completed_0029f1dc._0_8_,1);
    cStack_ec = SUB81(s_completed_0029f1dc._0_8_,3);
    cStack_eb = SUB81(s_completed_0029f1dc._0_8_,4);
    cStack_ea = SUB81(s_completed_0029f1dc._0_8_,5);
    cStack_e9 = SUB81(s_completed_0029f1dc._0_8_,6);
    cStack_e8 = SUB81(s_completed_0029f1dc._0_8_,7);
    lVar8 = FUN_004413fc(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      bVar2 = 0;
    }
    else {
      bVar2 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x10))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 10;
    cStack_ef = 99;
    uStack_ee = 0x6f6c;
    cStack_ec = 0x73;
    cStack_eb = 0x65;
    cStack_ea = 0;
    lVar7 = FUN_004413fc(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar7) {
      bVar3 = 0;
    }
    else {
      bVar3 = (**(code **)(**(long **)(lVar7 + 0x38) + 0x10))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
  }
  puVar9 = (undefined8 *)_Znwm(0x98);
  puVar9[1] = 0;
  puVar9[2] = 0;
  *puVar9 = &PTR_FUN_00c70630;
  FUN_005aaa38(puVar9 + 3,uVar4,&local_88,&local_a0,uVar5,uVar6,&local_c0,&local_d8,bVar2 & 1,
               bVar3 & 1);
  *param_1 = (long)(puVar9 + 3);
  param_1[1] = (long)puVar9;
  if (local_d8 != (void *)0x0) {
    local_d0 = local_d8;
    _ZdlPv(local_d8);
  }
  if ((local_c0 & 1) != 0) {
    _ZdlPv(local_b0);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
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
<a id="insn-005aabac"></a> `005aabac` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-005aabb0"></a> `005aabb0` | `fd 7b 0c a9` | stp x29,x30,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005aabb4"></a> `005aabb4` | `fc 6f 0d a9` | stp x28,x27,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005aabb8"></a> `005aabb8` | `fa 67 0e a9` | stp x26,x25,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005aabbc"></a> `005aabbc` | `f8 5f 0f a9` | stp x24,x23,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-005aabc0"></a> `005aabc0` | `f6 57 10 a9` | stp x22,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-005aabc4"></a> `005aabc4` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-005aabc8"></a> `005aabc8` | `fd 03 03 91` | add x29,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-005aabcc"></a> `005aabcc` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005aabd0"></a> `005aabd0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-005aabd4"></a> `005aabd4` | `89 02 80 52` | mov w9,#0x14 | `FALL_THROUGH`
<a id="insn-005aabd8"></a> `005aabd8` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-005aabdc"></a> `005aabdc` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-005aabe0"></a> `005aabe0` | `b7 a3 00 d1` | sub x23,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005aabe4"></a> `005aabe4` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005aabe8"></a> `005aabe8` | `88 ac 8c 52` | mov w8,#0x6564 | `FALL_THROUGH`
<a id="insn-005aabec"></a> `005aabec` | `a9 83 1d 38` | sturb w9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005aabf0"></a> `005aabf0` | `69 e8 ff b0` | adrp x9,0x2b7000 | `FALL_THROUGH`
<a id="insn-005aabf4"></a> `005aabf4` | `29 55 06 91` | add x9,x9,#0x195 | `FALL_THROUGH`
<a id="insn-005aabf8"></a> `005aabf8` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005aabfc"></a> `005aabfc` | `34 00 40 f9` | ldr x20,[x1] | `FALL_THROUGH`
<a id="insn-005aac00"></a> `005aac00` | `e8 92 00 78` | sturh w8,[x23, #0x9] | `FALL_THROUGH`
<a id="insn-005aac04"></a> `005aac04` | `bf 33 1e 38` | sturb wzr,[x29, #-0x1d] | `FALL_THROUGH`
<a id="insn-005aac08"></a> `005aac08` | `e9 12 00 f8` | stur x9,[x23, #0x1] | `FALL_THROUGH`
<a id="insn-005aac0c"></a> `005aac0c` | `80 42 00 91` | add x0,x20,#0x10 | `FALL_THROUGH`
<a id="insn-005aac10"></a> `005aac10` | `a1 a3 00 d1` | sub x1,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005aac14"></a> `005aac14` | `fa 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aac18"></a> `005aac18` | `88 62 00 91` | add x8,x20,#0x18 | `FALL_THROUGH`
<a id="insn-005aac1c"></a> `005aac1c` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005aac20"></a> `005aac20` | `20 18 00 54` | b.eq 0x005aaf24 | `CONDITIONAL_JUMP`
<a id="insn-005aac24"></a> `005aac24` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aac28"></a> `005aac28` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aac2c"></a> `005aac2c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005aac30"></a> `005aac30` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005aac34"></a> `005aac34` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005aac38"></a> `005aac38` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005aac3c"></a> `005aac3c` | `68 00 00 36` | tbz w8,#0x0,0x005aac48 | `CONDITIONAL_JUMP`
<a id="insn-005aac40"></a> `005aac40` | `a0 83 5e f8` | ldur x0,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005aac44"></a> `005aac44` | `67 b9 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aac48"></a> `005aac48` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005aac4c"></a> `005aac4c` | `c9 ed 8d 52` | mov w9,#0x6f6e | `FALL_THROUGH`
<a id="insn-005aac50"></a> `005aac50` | `b6 02 40 f9` | ldr x22,[x21] | `FALL_THROUGH`
<a id="insn-005aac54"></a> `005aac54` | `c9 6d ac 72` | movk w9,#0x636e, LSL #16 | `FALL_THROUGH`
<a id="insn-005aac58"></a> `005aac58` | `a8 03 1c 38` | sturb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aac5c"></a> `005aac5c` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005aac60"></a> `005aac60` | `a9 13 1c b8` | stur w9,[x29, #-0x3f] | `FALL_THROUGH`
<a id="insn-005aac64"></a> `005aac64` | `a8 53 1c 78` | sturh w8,[x29, #-0x3b] | `FALL_THROUGH`
<a id="insn-005aac68"></a> `005aac68` | `c0 42 00 91` | add x0,x22,#0x10 | `FALL_THROUGH`
<a id="insn-005aac6c"></a> `005aac6c` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005aac70"></a> `005aac70` | `e3 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aac74"></a> `005aac74` | `c8 62 00 91` | add x8,x22,#0x18 | `FALL_THROUGH`
<a id="insn-005aac78"></a> `005aac78` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005aac7c"></a> `005aac7c` | `c0 15 00 54` | b.eq 0x005aaf34 | `CONDITIONAL_JUMP`
<a id="insn-005aac80"></a> `005aac80` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aac84"></a> `005aac84` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aac88"></a> `005aac88` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005aac8c"></a> `005aac8c` | `a8 a3 00 d1` | sub x8,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005aac90"></a> `005aac90` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005aac94"></a> `005aac94` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aac98"></a> `005aac98` | `68 00 00 36` | tbz w8,#0x0,0x005aaca4 | `CONDITIONAL_JUMP`
<a id="insn-005aac9c"></a> `005aac9c` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aaca0"></a> `005aaca0` | `50 b9 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aaca4"></a> `005aaca4` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005aaca8"></a> `005aaca8` | `09 2e 8c 52` | mov w9,#0x6170 | `FALL_THROUGH`
<a id="insn-005aacac"></a> `005aacac` | `b5 02 40 f9` | ldr x21,[x21] | `FALL_THROUGH`
<a id="insn-005aacb0"></a> `005aacb0` | `a8 03 1c 38` | sturb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aacb4"></a> `005aacb4` | `88 ed 8d 52` | mov w8,#0x6f6c | `FALL_THROUGH`
<a id="insn-005aacb8"></a> `005aacb8` | `29 8f ad 72` | movk w9,#0x6c79, LSL #16 | `FALL_THROUGH`
<a id="insn-005aacbc"></a> `005aacbc` | `28 8c ac 72` | movk w8,#0x6461, LSL #16 | `FALL_THROUGH`
<a id="insn-005aacc0"></a> `005aacc0` | `a9 13 1c b8` | stur w9,[x29, #-0x3f] | `FALL_THROUGH`
<a id="insn-005aacc4"></a> `005aacc4` | `a8 43 1c b8` | stur w8,[x29, #-0x3c] | `FALL_THROUGH`
<a id="insn-005aacc8"></a> `005aacc8` | `bf 83 1c 38` | sturb wzr,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-005aaccc"></a> `005aaccc` | `a0 42 00 91` | add x0,x21,#0x10 | `FALL_THROUGH`
<a id="insn-005aacd0"></a> `005aacd0` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005aacd4"></a> `005aacd4` | `ca 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aacd8"></a> `005aacd8` | `a8 62 00 91` | add x8,x21,#0x18 | `FALL_THROUGH`
<a id="insn-005aacdc"></a> `005aacdc` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005aace0"></a> `005aace0` | `20 13 00 54` | b.eq 0x005aaf44 | `CONDITIONAL_JUMP`
<a id="insn-005aace4"></a> `005aace4` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aace8"></a> `005aace8` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-005aacec"></a> `005aacec` | `3f 1d 00 71` | cmp w9,#0x7 | `FALL_THROUGH`
<a id="insn-005aacf0"></a> `005aacf0` | `18 01 9f 9a` | csel x24,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-005aacf4"></a> `005aacf4` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aacf8"></a> `005aacf8` | `68 00 00 36` | tbz w8,#0x0,0x005aad04 | `CONDITIONAL_JUMP`
<a id="insn-005aacfc"></a> `005aacfc` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aad00"></a> `005aad00` | `38 b9 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aad04"></a> `005aad04` | `bf 7f 3c a9` | stp xzr,xzr,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aad08"></a> `005aad08` | `bf 03 1d f8` | stur xzr,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aad0c"></a> `005aad0c` | `ff 7f 06 a9` | stp xzr,xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005aad10"></a> `005aad10` | `ff 3b 00 f9` | str xzr,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005aad14"></a> `005aad14` | `ff ff 04 a9` | stp xzr,xzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005aad18"></a> `005aad18` | `ff 2f 00 f9` | str xzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-005aad1c"></a> `005aad1c` | `d8 11 00 b4` | cbz x24,0x005aaf54 | `CONDITIONAL_JUMP`
<a id="insn-005aad20"></a> `005aad20` | `a9 e7 ff b0` | adrp x9,0x29f000 | `FALL_THROUGH`
<a id="insn-005aad24"></a> `005aad24` | `29 81 3c 91` | add x9,x9,#0xf20 | `FALL_THROUGH`
<a id="insn-005aad28"></a> `005aad28` | `6a e8 8d 52` | mov w10,#0x6f43 | `FALL_THROUGH`
<a id="insn-005aad2c"></a> `005aad2c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005aad30"></a> `005aad30` | `c8 02 80 52` | mov w8,#0x16 | `FALL_THROUGH`
<a id="insn-005aad34"></a> `005aad34` | `8a ac ac 72` | movk w10,#0x6564, LSL #16 | `FALL_THROUGH`
<a id="insn-005aad38"></a> `005aad38` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005aad3c"></a> `005aad3c` | `ea 23 00 b9` | str w10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005aad40"></a> `005aad40` | `e9 93 01 f8` | stur x9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-005aad44"></a> `005aad44` | `ff 93 00 39` | strb wzr,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-005aad48"></a> `005aad48` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005aad4c"></a> `005aad4c` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005aad50"></a> `005aad50` | `ab 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aad54"></a> `005aad54` | `19 63 00 91` | add x25,x24,#0x18 | `FALL_THROUGH`
<a id="insn-005aad58"></a> `005aad58` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005aad5c"></a> `005aad5c` | `60 10 00 54` | b.eq 0x005aaf68 | `CONDITIONAL_JUMP`
<a id="insn-005aad60"></a> `005aad60` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aad64"></a> `005aad64` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aad68"></a> `005aad68` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005aad6c"></a> `005aad6c` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005aad70"></a> `005aad70` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005aad74"></a> `005aad74` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aad78"></a> `005aad78` | `68 00 00 36` | tbz w8,#0x0,0x005aad84 | `CONDITIONAL_JUMP`
<a id="insn-005aad7c"></a> `005aad7c` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aad80"></a> `005aad80` | `18 b9 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aad84"></a> `005aad84` | `e0 0f c0 3d` | ldr q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aad88"></a> `005aad88` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aad8c"></a> `005aad8c` | `e9 63 40 39` | ldrb w9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005aad90"></a> `005aad90` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aad94"></a> `005aad94` | `a0 03 9c 3c` | stur q0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aad98"></a> `005aad98` | `a8 03 1d f8` | stur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aad9c"></a> `005aad9c` | `69 00 00 36` | tbz w9,#0x0,0x005aada8 | `CONDITIONAL_JUMP`
<a id="insn-005aada0"></a> `005aada0` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005aada4"></a> `005aada4` | `0f b9 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aada8"></a> `005aada8` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005aadac"></a> `005aadac` | `49 2e 8c 52` | mov w9,#0x6172 | `FALL_THROUGH`
<a id="insn-005aadb0"></a> `005aadb0` | `ff e3 00 39` | strb wzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005aadb4"></a> `005aadb4` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aadb8"></a> `005aadb8` | `68 2d 8d 52` | mov w8,#0x696b | `FALL_THROUGH`
<a id="insn-005aadbc"></a> `005aadbc` | `c9 6d ad 72` | movk w9,#0x6b6e, LSL #16 | `FALL_THROUGH`
<a id="insn-005aadc0"></a> `005aadc0` | `c8 ed ac 72` | movk w8,#0x676e, LSL #16 | `FALL_THROUGH`
<a id="insn-005aadc4"></a> `005aadc4` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005aadc8"></a> `005aadc8` | `e8 37 00 b9` | str w8,[sp, #0x34] | `FALL_THROUGH`
<a id="insn-005aadcc"></a> `005aadcc` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005aadd0"></a> `005aadd0` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005aadd4"></a> `005aadd4` | `8a 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aadd8"></a> `005aadd8` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005aaddc"></a> `005aaddc` | `60 0d 00 54` | b.eq 0x005aaf88 | `CONDITIONAL_JUMP`
<a id="insn-005aade0"></a> `005aade0` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aade4"></a> `005aade4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aade8"></a> `005aade8` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005aadec"></a> `005aadec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005aadf0"></a> `005aadf0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-005aadf4"></a> `005aadf4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aadf8"></a> `005aadf8` | `68 00 00 36` | tbz w8,#0x0,0x005aae04 | `CONDITIONAL_JUMP`
<a id="insn-005aadfc"></a> `005aadfc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aae00"></a> `005aae00` | `f8 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aae04"></a> `005aae04` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005aae08"></a> `005aae08` | `69 6e 8c 52` | mov w9,#0x6373 | `FALL_THROUGH`
<a id="insn-005aae0c"></a> `005aae0c` | `e9 4d ae 72` | movk w9,#0x726f, LSL #16 | `FALL_THROUGH`
<a id="insn-005aae10"></a> `005aae10` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aae14"></a> `005aae14` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005aae18"></a> `005aae18` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005aae1c"></a> `005aae1c` | `e8 53 03 78` | sturh w8,[sp, #0x35] | `FALL_THROUGH`
<a id="insn-005aae20"></a> `005aae20` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005aae24"></a> `005aae24` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005aae28"></a> `005aae28` | `75 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aae2c"></a> `005aae2c` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005aae30"></a> `005aae30` | `40 0b 00 54` | b.eq 0x005aaf98 | `CONDITIONAL_JUMP`
<a id="insn-005aae34"></a> `005aae34` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aae38"></a> `005aae38` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aae3c"></a> `005aae3c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005aae40"></a> `005aae40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005aae44"></a> `005aae44` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-005aae48"></a> `005aae48` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aae4c"></a> `005aae4c` | `68 00 00 36` | tbz w8,#0x0,0x005aae58 | `CONDITIONAL_JUMP`
<a id="insn-005aae50"></a> `005aae50` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aae54"></a> `005aae54` | `e3 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aae58"></a> `005aae58` | `69 e8 ff f0` | adrp x9,0x2b9000 | `FALL_THROUGH`
<a id="insn-005aae5c"></a> `005aae5c` | `29 e5 02 91` | add x9,x9,#0xb9 | `FALL_THROUGH`
<a id="insn-005aae60"></a> `005aae60` | `c8 03 80 52` | mov w8,#0x1e | `FALL_THROUGH`
<a id="insn-005aae64"></a> `005aae64` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-005aae68"></a> `005aae68` | `29 71 40 f8` | ldur x9,[x9, #0x7] | `FALL_THROUGH`
<a id="insn-005aae6c"></a> `005aae6c` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005aae70"></a> `005aae70` | `ff a3 00 39` | strb wzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005aae74"></a> `005aae74` | `ea 93 01 f8` | stur x10,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-005aae78"></a> `005aae78` | `e9 13 00 f9` | str x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005aae7c"></a> `005aae7c` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005aae80"></a> `005aae80` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005aae84"></a> `005aae84` | `5e 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aae88"></a> `005aae88` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005aae8c"></a> `005aae8c` | `e0 08 00 54` | b.eq 0x005aafa8 | `CONDITIONAL_JUMP`
<a id="insn-005aae90"></a> `005aae90` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aae94"></a> `005aae94` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aae98"></a> `005aae98` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005aae9c"></a> `005aae9c` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005aaea0"></a> `005aaea0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005aaea4"></a> `005aaea4` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005aaea8"></a> `005aaea8` | `68 00 00 36` | tbz w8,#0x0,0x005aaeb4 | `CONDITIONAL_JUMP`
<a id="insn-005aaeac"></a> `005aaeac` | `e0 3b 40 f9` | ldr x0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005aaeb0"></a> `005aaeb0` | `cc b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aaeb4"></a> `005aaeb4` | `e0 0f c0 3d` | ldr q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaeb8"></a> `005aaeb8` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aaebc"></a> `005aaebc` | `e9 63 40 39` | ldrb w9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005aaec0"></a> `005aaec0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaec4"></a> `005aaec4` | `e0 1b 80 3d` | str q0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005aaec8"></a> `005aaec8` | `e8 3b 00 f9` | str x8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005aaecc"></a> `005aaecc` | `69 00 00 36` | tbz w9,#0x0,0x005aaed8 | `CONDITIONAL_JUMP`
<a id="insn-005aaed0"></a> `005aaed0` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005aaed4"></a> `005aaed4` | `c3 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aaed8"></a> `005aaed8` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005aaedc"></a> `005aaedc` | `49 ae 8c 52` | mov w9,#0x6572 | `FALL_THROUGH`
<a id="insn-005aaee0"></a> `005aaee0` | `ff e3 00 39` | strb wzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005aaee4"></a> `005aaee4` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaee8"></a> `005aaee8` | `28 4c 8e 52` | mov w8,#0x7261 | `FALL_THROUGH`
<a id="insn-005aaeec"></a> `005aaeec` | `e9 2e ac 72` | movk w9,#0x6177, LSL #16 | `FALL_THROUGH`
<a id="insn-005aaef0"></a> `005aaef0` | `88 6c ae 72` | movk w8,#0x7364, LSL #16 | `FALL_THROUGH`
<a id="insn-005aaef4"></a> `005aaef4` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005aaef8"></a> `005aaef8` | `e8 37 00 b9` | str w8,[sp, #0x34] | `FALL_THROUGH`
<a id="insn-005aaefc"></a> `005aaefc` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005aaf00"></a> `005aaf00` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005aaf04"></a> `005aaf04` | `3e 59 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005aaf08"></a> `005aaf08` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005aaf0c"></a> `005aaf0c` | `e0 05 00 54` | b.eq 0x005aafc8 | `CONDITIONAL_JUMP`
<a id="insn-005aaf10"></a> `005aaf10` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aaf14"></a> `005aaf14` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-005aaf18"></a> `005aaf18` | `3f 19 00 71` | cmp w9,#0x6 | `FALL_THROUGH`
<a id="insn-005aaf1c"></a> `005aaf1c` | `00 01 9f 9a` | csel x0,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-005aaf20"></a> `005aaf20` | `2b 00 00 14` | b 0x005aafcc | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf24"></a> `005aaf24` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-005aaf28"></a> `005aaf28` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005aaf2c"></a> `005aaf2c` | `a8 e8 07 37` | tbnz w8,#0x0,0x005aac40 | `CONDITIONAL_JUMP`
<a id="insn-005aaf30"></a> `005aaf30` | `46 ff ff 17` | b 0x005aac48 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf34"></a> `005aaf34` | `bf 83 1d 78` | sturh wzr,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005aaf38"></a> `005aaf38` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aaf3c"></a> `005aaf3c` | `08 eb 07 37` | tbnz w8,#0x0,0x005aac9c | `CONDITIONAL_JUMP`
<a id="insn-005aaf40"></a> `005aaf40` | `59 ff ff 17` | b 0x005aaca4 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf44"></a> `005aaf44` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-005aaf48"></a> `005aaf48` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aaf4c"></a> `005aaf4c` | `88 ed 07 37` | tbnz w8,#0x0,0x005aacfc | `CONDITIONAL_JUMP`
<a id="insn-005aaf50"></a> `005aaf50` | `6d ff ff 17` | b 0x005aad04 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf54"></a> `005aaf54` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-005aaf58"></a> `005aaf58` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-005aaf5c"></a> `005aaf5c` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-005aaf60"></a> `005aaf60` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-005aaf64"></a> `005aaf64` | `4b 00 00 14` | b 0x005ab090 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf68"></a> `005aaf68` | `e8 a2 41 b8` | ldur w8,[x23, #0x1a] | `FALL_THROUGH`
<a id="insn-005aaf6c"></a> `005aaf6c` | `a9 63 5f 78` | ldurh w9,[x29, #-0xa] | `FALL_THROUGH`
<a id="insn-005aaf70"></a> `005aaf70` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaf74"></a> `005aaf74` | `e8 23 03 b8` | stur w8,[sp, #0x32] | `FALL_THROUGH`
<a id="insn-005aaf78"></a> `005aaf78` | `e9 6f 00 79` | strh w9,[sp, #0x36] | `FALL_THROUGH`
<a id="insn-005aaf7c"></a> `005aaf7c` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005aaf80"></a> `005aaf80` | `e8 ef 07 37` | tbnz w8,#0x0,0x005aad7c | `CONDITIONAL_JUMP`
<a id="insn-005aaf84"></a> `005aaf84` | `80 ff ff 17` | b 0x005aad84 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf88"></a> `005aaf88` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-005aaf8c"></a> `005aaf8c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaf90"></a> `005aaf90` | `68 f3 07 37` | tbnz w8,#0x0,0x005aadfc | `CONDITIONAL_JUMP`
<a id="insn-005aaf94"></a> `005aaf94` | `9c ff ff 17` | b 0x005aae04 | `UNCONDITIONAL_JUMP`
<a id="insn-005aaf98"></a> `005aaf98` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-005aaf9c"></a> `005aaf9c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aafa0"></a> `005aafa0` | `88 f5 07 37` | tbnz w8,#0x0,0x005aae50 | `CONDITIONAL_JUMP`
<a id="insn-005aafa4"></a> `005aafa4` | `ad ff ff 17` | b 0x005aae58 | `UNCONDITIONAL_JUMP`
<a id="insn-005aafa8"></a> `005aafa8` | `e8 a2 41 b8` | ldur w8,[x23, #0x1a] | `FALL_THROUGH`
<a id="insn-005aafac"></a> `005aafac` | `a9 63 5f 78` | ldurh w9,[x29, #-0xa] | `FALL_THROUGH`
<a id="insn-005aafb0"></a> `005aafb0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aafb4"></a> `005aafb4` | `e8 23 03 b8` | stur w8,[sp, #0x32] | `FALL_THROUGH`
<a id="insn-005aafb8"></a> `005aafb8` | `e9 6f 00 79` | strh w9,[sp, #0x36] | `FALL_THROUGH`
<a id="insn-005aafbc"></a> `005aafbc` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005aafc0"></a> `005aafc0` | `68 f7 07 37` | tbnz w8,#0x0,0x005aaeac | `CONDITIONAL_JUMP`
<a id="insn-005aafc4"></a> `005aafc4` | `bc ff ff 17` | b 0x005aaeb4 | `UNCONDITIONAL_JUMP`
<a id="insn-005aafc8"></a> `005aafc8` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-005aafcc"></a> `005aafcc` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-005aafd0"></a> `005aafd0` | `cc 26 10 94` | bl 0x009b4b00 | `UNCONDITIONAL_CALL`
<a id="insn-005aafd4"></a> `005aafd4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aafd8"></a> `005aafd8` | `68 00 00 36` | tbz w8,#0x0,0x005aafe4 | `CONDITIONAL_JUMP`
<a id="insn-005aafdc"></a> `005aafdc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aafe0"></a> `005aafe0` | `80 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005aafe4"></a> `005aafe4` | `a9 e7 ff b0` | adrp x9,0x29f000 | `FALL_THROUGH`
<a id="insn-005aafe8"></a> `005aafe8` | `29 71 07 91` | add x9,x9,#0x1dc | `FALL_THROUGH`
<a id="insn-005aafec"></a> `005aafec` | `48 02 80 52` | mov w8,#0x12 | `FALL_THROUGH`
<a id="insn-005aaff0"></a> `005aaff0` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005aaff4"></a> `005aaff4` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aaff8"></a> `005aaff8` | `88 0c 80 52` | mov w8,#0x64 | `FALL_THROUGH`
<a id="insn-005aaffc"></a> `005aaffc` | `e8 93 03 78` | sturh w8,[sp, #0x39] | `FALL_THROUGH`
<a id="insn-005ab000"></a> `005ab000` | `e9 13 03 f8` | stur x9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ab004"></a> `005ab004` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ab008"></a> `005ab008` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ab00c"></a> `005ab00c` | `fc 58 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005ab010"></a> `005ab010` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ab014"></a> `005ab014` | `c0 0a 00 54` | b.eq 0x005ab16c | `CONDITIONAL_JUMP`
<a id="insn-005ab018"></a> `005ab018` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ab01c"></a> `005ab01c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ab020"></a> `005ab020` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-005ab024"></a> `005ab024` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ab028"></a> `005ab028` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-005ab02c"></a> `005ab02c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ab030"></a> `005ab030` | `68 00 00 36` | tbz w8,#0x0,0x005ab03c | `CONDITIONAL_JUMP`
<a id="insn-005ab034"></a> `005ab034` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ab038"></a> `005ab038` | `6a b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab03c"></a> `005ab03c` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005ab040"></a> `005ab040` | `69 8c 8d 52` | mov w9,#0x6c63 | `FALL_THROUGH`
<a id="insn-005ab044"></a> `005ab044` | `e9 6d ae 72` | movk w9,#0x736f, LSL #16 | `FALL_THROUGH`
<a id="insn-005ab048"></a> `005ab048` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ab04c"></a> `005ab04c` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005ab050"></a> `005ab050` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ab054"></a> `005ab054` | `e8 53 03 78` | sturh w8,[sp, #0x35] | `FALL_THROUGH`
<a id="insn-005ab058"></a> `005ab058` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ab05c"></a> `005ab05c` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ab060"></a> `005ab060` | `e7 58 fa 97` | bl 0x004413fc | `UNCONDITIONAL_CALL`
<a id="insn-005ab064"></a> `005ab064` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ab068"></a> `005ab068` | `a0 08 00 54` | b.eq 0x005ab17c | `CONDITIONAL_JUMP`
<a id="insn-005ab06c"></a> `005ab06c` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ab070"></a> `005ab070` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ab074"></a> `005ab074` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-005ab078"></a> `005ab078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ab07c"></a> `005ab07c` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-005ab080"></a> `005ab080` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ab084"></a> `005ab084` | `68 00 00 36` | tbz w8,#0x0,0x005ab090 | `CONDITIONAL_JUMP`
<a id="insn-005ab088"></a> `005ab088` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ab08c"></a> `005ab08c` | `55 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab090"></a> `005ab090` | `00 13 80 52` | mov w0,#0x98 | `FALL_THROUGH`
<a id="insn-005ab094"></a> `005ab094` | `4b b8 1a 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab098"></a> `005ab098` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-005ab09c"></a> `005ab09c` | `28 36 00 b0` | adrp x8,0xc70000 | `FALL_THROUGH`
<a id="insn-005ab0a0"></a> `005ab0a0` | `08 c1 18 91` | add x8,x8,#0x630 | `FALL_THROUGH`
<a id="insn-005ab0a4"></a> `005ab0a4` | `1a 60 00 91` | add x26,x0,#0x18 | `FALL_THROUGH`
<a id="insn-005ab0a8"></a> `005ab0a8` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005ab0ac"></a> `005ab0ac` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-005ab0b0"></a> `005ab0b0` | `28 03 00 12` | and w8,w25,#0x1 | `FALL_THROUGH`
<a id="insn-005ab0b4"></a> `005ab0b4` | `e9 02 00 12` | and w9,w23,#0x1 | `FALL_THROUGH`
<a id="insn-005ab0b8"></a> `005ab0b8` | `a2 a3 00 d1` | sub x2,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005ab0bc"></a> `005ab0bc` | `a3 03 01 d1` | sub x3,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005ab0c0"></a> `005ab0c0` | `e6 83 01 91` | add x6,sp,#0x60 | `FALL_THROUGH`
<a id="insn-005ab0c4"></a> `005ab0c4` | `e7 23 01 91` | add x7,sp,#0x48 | `FALL_THROUGH`
<a id="insn-005ab0c8"></a> `005ab0c8` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-005ab0cc"></a> `005ab0cc` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-005ab0d0"></a> `005ab0d0` | `e4 03 15 2a` | mov w4,w21 | `FALL_THROUGH`
<a id="insn-005ab0d4"></a> `005ab0d4` | `e5 03 16 2a` | mov w5,w22 | `FALL_THROUGH`
<a id="insn-005ab0d8"></a> `005ab0d8` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005ab0dc"></a> `005ab0dc` | `e9 03 00 39` | strb w9,[sp] | `FALL_THROUGH`
<a id="insn-005ab0e0"></a> `005ab0e0` | `56 fe ff 97` | bl 0x005aaa38 | `UNCONDITIONAL_CALL`
<a id="insn-005ab0e4"></a> `005ab0e4` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005ab0e8"></a> `005ab0e8` | `7a 62 00 a9` | stp x26,x24,[x19] | `FALL_THROUGH`
<a id="insn-005ab0ec"></a> `005ab0ec` | `60 00 00 b4` | cbz x0,0x005ab0f8 | `CONDITIONAL_JUMP`
<a id="insn-005ab0f0"></a> `005ab0f0` | `e0 2b 00 f9` | str x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005ab0f4"></a> `005ab0f4` | `3b b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab0f8"></a> `005ab0f8` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ab0fc"></a> `005ab0fc` | `68 02 00 37` | tbnz w8,#0x0,0x005ab148 | `CONDITIONAL_JUMP`
<a id="insn-005ab100"></a> `005ab100` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ab104"></a> `005ab104` | `a8 02 00 37` | tbnz w8,#0x0,0x005ab158 | `CONDITIONAL_JUMP`
<a id="insn-005ab108"></a> `005ab108` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ab10c"></a> `005ab10c` | `68 00 00 36` | tbz w8,#0x0,0x005ab118 | `CONDITIONAL_JUMP`
<a id="insn-005ab110"></a> `005ab110` | `a0 83 5e f8` | ldur x0,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005ab114"></a> `005ab114` | `33 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab118"></a> `005ab118` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-005ab11c"></a> `005ab11c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ab120"></a> `005ab120` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005ab124"></a> `005ab124` | `e1 09 00 54` | b.ne 0x005ab260 | `CONDITIONAL_JUMP`
<a id="insn-005ab128"></a> `005ab128` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-005ab12c"></a> `005ab12c` | `f6 57 50 a9` | ldp x22,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-005ab130"></a> `005ab130` | `f8 5f 4f a9` | ldp x24,x23,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-005ab134"></a> `005ab134` | `fa 67 4e a9` | ldp x26,x25,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005ab138"></a> `005ab138` | `fc 6f 4d a9` | ldp x28,x27,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005ab13c"></a> `005ab13c` | `fd 7b 4c a9` | ldp x29,x30,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005ab140"></a> `005ab140` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-005ab144"></a> `005ab144` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005ab148"></a> `005ab148` | `e0 3b 40 f9` | ldr x0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005ab14c"></a> `005ab14c` | `25 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab150"></a> `005ab150` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ab154"></a> `005ab154` | `a8 fd 07 36` | tbz w8,#0x0,0x005ab108 | `CONDITIONAL_JUMP`
<a id="insn-005ab158"></a> `005ab158` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005ab15c"></a> `005ab15c` | `21 b8 1a 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-005ab160"></a> `005ab160` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ab164"></a> `005ab164` | `68 fd 07 37` | tbnz w8,#0x0,0x005ab110 | `CONDITIONAL_JUMP`
<a id="insn-005ab168"></a> `005ab168` | `ec ff ff 17` | b 0x005ab118 | `UNCONDITIONAL_JUMP`
<a id="insn-005ab16c"></a> `005ab16c` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-005ab170"></a> `005ab170` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ab174"></a> `005ab174` | `08 f6 07 37` | tbnz w8,#0x0,0x005ab034 | `CONDITIONAL_JUMP`
<a id="insn-005ab178"></a> `005ab178` | `b1 ff ff 17` | b 0x005ab03c | `UNCONDITIONAL_JUMP`
<a id="insn-005ab17c"></a> `005ab17c` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-005ab180"></a> `005ab180` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ab184"></a> `005ab184` | `28 f8 07 37` | tbnz w8,#0x0,0x005ab088 | `CONDITIONAL_JUMP`
<a id="insn-005ab188"></a> `005ab188` | `c2 ff ff 17` | b 0x005ab090 | `UNCONDITIONAL_JUMP`
<a id="insn-005ab260"></a> `005ab260` | `ec b7 1a 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005aabac`](#insn-005aabac) 範囲 `[['005aabac', '005aac23']]`
  - `CONDITIONAL_JUMP` [`005aac20`](#insn-005aac20) → [`005aaf24`](#insn-005aaf24)
  - `FALL_THROUGH` [`005aac20`](#insn-005aac20) → [`005aac24`](#insn-005aac24)
- ブロック [`005aac24`](#insn-005aac24) 範囲 `[['005aac24', '005aac3f']]`
  - `CONDITIONAL_JUMP` [`005aac3c`](#insn-005aac3c) → [`005aac48`](#insn-005aac48)
  - `FALL_THROUGH` [`005aac3c`](#insn-005aac3c) → [`005aac40`](#insn-005aac40)
- ブロック [`005aac40`](#insn-005aac40) 範囲 `[['005aac40', '005aac47']]`
  - `FALL_THROUGH` [`005aac44`](#insn-005aac44) → [`005aac48`](#insn-005aac48)
- ブロック [`005aac48`](#insn-005aac48) 範囲 `[['005aac48', '005aac7f']]`
  - `CONDITIONAL_JUMP` [`005aac7c`](#insn-005aac7c) → [`005aaf34`](#insn-005aaf34)
  - `FALL_THROUGH` [`005aac7c`](#insn-005aac7c) → [`005aac80`](#insn-005aac80)
- ブロック [`005aac80`](#insn-005aac80) 範囲 `[['005aac80', '005aac9b']]`
  - `CONDITIONAL_JUMP` [`005aac98`](#insn-005aac98) → [`005aaca4`](#insn-005aaca4)
  - `FALL_THROUGH` [`005aac98`](#insn-005aac98) → [`005aac9c`](#insn-005aac9c)
- ブロック [`005aac9c`](#insn-005aac9c) 範囲 `[['005aac9c', '005aaca3']]`
  - `FALL_THROUGH` [`005aaca0`](#insn-005aaca0) → [`005aaca4`](#insn-005aaca4)
- ブロック [`005aaca4`](#insn-005aaca4) 範囲 `[['005aaca4', '005aace3']]`
  - `CONDITIONAL_JUMP` [`005aace0`](#insn-005aace0) → [`005aaf44`](#insn-005aaf44)
  - `FALL_THROUGH` [`005aace0`](#insn-005aace0) → [`005aace4`](#insn-005aace4)
- ブロック [`005aace4`](#insn-005aace4) 範囲 `[['005aace4', '005aacfb']]`
  - `CONDITIONAL_JUMP` [`005aacf8`](#insn-005aacf8) → [`005aad04`](#insn-005aad04)
  - `FALL_THROUGH` [`005aacf8`](#insn-005aacf8) → [`005aacfc`](#insn-005aacfc)
- ブロック [`005aacfc`](#insn-005aacfc) 範囲 `[['005aacfc', '005aad03']]`
  - `FALL_THROUGH` [`005aad00`](#insn-005aad00) → [`005aad04`](#insn-005aad04)
- ブロック [`005aad04`](#insn-005aad04) 範囲 `[['005aad04', '005aad1f']]`
  - `CONDITIONAL_JUMP` [`005aad1c`](#insn-005aad1c) → [`005aaf54`](#insn-005aaf54)
  - `FALL_THROUGH` [`005aad1c`](#insn-005aad1c) → [`005aad20`](#insn-005aad20)
- ブロック [`005aad20`](#insn-005aad20) 範囲 `[['005aad20', '005aad5f']]`
  - `CONDITIONAL_JUMP` [`005aad5c`](#insn-005aad5c) → [`005aaf68`](#insn-005aaf68)
  - `FALL_THROUGH` [`005aad5c`](#insn-005aad5c) → [`005aad60`](#insn-005aad60)
- ブロック [`005aad60`](#insn-005aad60) 範囲 `[['005aad60', '005aad7b']]`
  - `CONDITIONAL_JUMP` [`005aad78`](#insn-005aad78) → [`005aad84`](#insn-005aad84)
  - `FALL_THROUGH` [`005aad78`](#insn-005aad78) → [`005aad7c`](#insn-005aad7c)
- ブロック [`005aad7c`](#insn-005aad7c) 範囲 `[['005aad7c', '005aad83']]`
  - `FALL_THROUGH` [`005aad80`](#insn-005aad80) → [`005aad84`](#insn-005aad84)
- ブロック [`005aad84`](#insn-005aad84) 範囲 `[['005aad84', '005aad9f']]`
  - `CONDITIONAL_JUMP` [`005aad9c`](#insn-005aad9c) → [`005aada8`](#insn-005aada8)
  - `FALL_THROUGH` [`005aad9c`](#insn-005aad9c) → [`005aada0`](#insn-005aada0)
- ブロック [`005aada0`](#insn-005aada0) 範囲 `[['005aada0', '005aada7']]`
  - `FALL_THROUGH` [`005aada4`](#insn-005aada4) → [`005aada8`](#insn-005aada8)
- ブロック [`005aada8`](#insn-005aada8) 範囲 `[['005aada8', '005aaddf']]`
  - `CONDITIONAL_JUMP` [`005aaddc`](#insn-005aaddc) → [`005aaf88`](#insn-005aaf88)
  - `FALL_THROUGH` [`005aaddc`](#insn-005aaddc) → [`005aade0`](#insn-005aade0)
- ブロック [`005aade0`](#insn-005aade0) 範囲 `[['005aade0', '005aadfb']]`
  - `CONDITIONAL_JUMP` [`005aadf8`](#insn-005aadf8) → [`005aae04`](#insn-005aae04)
  - `FALL_THROUGH` [`005aadf8`](#insn-005aadf8) → [`005aadfc`](#insn-005aadfc)
- ブロック [`005aadfc`](#insn-005aadfc) 範囲 `[['005aadfc', '005aae03']]`
  - `FALL_THROUGH` [`005aae00`](#insn-005aae00) → [`005aae04`](#insn-005aae04)
- ブロック [`005aae04`](#insn-005aae04) 範囲 `[['005aae04', '005aae33']]`
  - `CONDITIONAL_JUMP` [`005aae30`](#insn-005aae30) → [`005aaf98`](#insn-005aaf98)
  - `FALL_THROUGH` [`005aae30`](#insn-005aae30) → [`005aae34`](#insn-005aae34)
- ブロック [`005aae34`](#insn-005aae34) 範囲 `[['005aae34', '005aae4f']]`
  - `CONDITIONAL_JUMP` [`005aae4c`](#insn-005aae4c) → [`005aae58`](#insn-005aae58)
  - `FALL_THROUGH` [`005aae4c`](#insn-005aae4c) → [`005aae50`](#insn-005aae50)
- ブロック [`005aae50`](#insn-005aae50) 範囲 `[['005aae50', '005aae57']]`
  - `FALL_THROUGH` [`005aae54`](#insn-005aae54) → [`005aae58`](#insn-005aae58)
- ブロック [`005aae58`](#insn-005aae58) 範囲 `[['005aae58', '005aae8f']]`
  - `CONDITIONAL_JUMP` [`005aae8c`](#insn-005aae8c) → [`005aafa8`](#insn-005aafa8)
  - `FALL_THROUGH` [`005aae8c`](#insn-005aae8c) → [`005aae90`](#insn-005aae90)
- ブロック [`005aae90`](#insn-005aae90) 範囲 `[['005aae90', '005aaeab']]`
  - `CONDITIONAL_JUMP` [`005aaea8`](#insn-005aaea8) → [`005aaeb4`](#insn-005aaeb4)
  - `FALL_THROUGH` [`005aaea8`](#insn-005aaea8) → [`005aaeac`](#insn-005aaeac)
- ブロック [`005aaeac`](#insn-005aaeac) 範囲 `[['005aaeac', '005aaeb3']]`
  - `FALL_THROUGH` [`005aaeb0`](#insn-005aaeb0) → [`005aaeb4`](#insn-005aaeb4)
- ブロック [`005aaeb4`](#insn-005aaeb4) 範囲 `[['005aaeb4', '005aaecf']]`
  - `CONDITIONAL_JUMP` [`005aaecc`](#insn-005aaecc) → [`005aaed8`](#insn-005aaed8)
  - `FALL_THROUGH` [`005aaecc`](#insn-005aaecc) → [`005aaed0`](#insn-005aaed0)
- ブロック [`005aaed0`](#insn-005aaed0) 範囲 `[['005aaed0', '005aaed7']]`
  - `FALL_THROUGH` [`005aaed4`](#insn-005aaed4) → [`005aaed8`](#insn-005aaed8)
- ブロック [`005aaed8`](#insn-005aaed8) 範囲 `[['005aaed8', '005aaf0f']]`
  - `CONDITIONAL_JUMP` [`005aaf0c`](#insn-005aaf0c) → [`005aafc8`](#insn-005aafc8)
  - `FALL_THROUGH` [`005aaf0c`](#insn-005aaf0c) → [`005aaf10`](#insn-005aaf10)
- ブロック [`005aaf10`](#insn-005aaf10) 範囲 `[['005aaf10', '005aaf23']]`
  - `UNCONDITIONAL_JUMP` [`005aaf20`](#insn-005aaf20) → [`005aafcc`](#insn-005aafcc)
- ブロック [`005aaf24`](#insn-005aaf24) 範囲 `[['005aaf24', '005aaf2f']]`
  - `CONDITIONAL_JUMP` [`005aaf2c`](#insn-005aaf2c) → [`005aac40`](#insn-005aac40)
  - `FALL_THROUGH` [`005aaf2c`](#insn-005aaf2c) → [`005aaf30`](#insn-005aaf30)
- ブロック [`005aaf30`](#insn-005aaf30) 範囲 `[['005aaf30', '005aaf33']]`
  - `UNCONDITIONAL_JUMP` [`005aaf30`](#insn-005aaf30) → [`005aac48`](#insn-005aac48)
- ブロック [`005aaf34`](#insn-005aaf34) 範囲 `[['005aaf34', '005aaf3f']]`
  - `CONDITIONAL_JUMP` [`005aaf3c`](#insn-005aaf3c) → [`005aac9c`](#insn-005aac9c)
  - `FALL_THROUGH` [`005aaf3c`](#insn-005aaf3c) → [`005aaf40`](#insn-005aaf40)
- ブロック [`005aaf40`](#insn-005aaf40) 範囲 `[['005aaf40', '005aaf43']]`
  - `UNCONDITIONAL_JUMP` [`005aaf40`](#insn-005aaf40) → [`005aaca4`](#insn-005aaca4)
- ブロック [`005aaf44`](#insn-005aaf44) 範囲 `[['005aaf44', '005aaf4f']]`
  - `CONDITIONAL_JUMP` [`005aaf4c`](#insn-005aaf4c) → [`005aacfc`](#insn-005aacfc)
  - `FALL_THROUGH` [`005aaf4c`](#insn-005aaf4c) → [`005aaf50`](#insn-005aaf50)
- ブロック [`005aaf50`](#insn-005aaf50) 範囲 `[['005aaf50', '005aaf53']]`
  - `UNCONDITIONAL_JUMP` [`005aaf50`](#insn-005aaf50) → [`005aad04`](#insn-005aad04)
- ブロック [`005aaf54`](#insn-005aaf54) 範囲 `[['005aaf54', '005aaf67']]`
  - `UNCONDITIONAL_JUMP` [`005aaf64`](#insn-005aaf64) → [`005ab090`](#insn-005ab090)
- ブロック [`005aaf68`](#insn-005aaf68) 範囲 `[['005aaf68', '005aaf83']]`
  - `CONDITIONAL_JUMP` [`005aaf80`](#insn-005aaf80) → [`005aad7c`](#insn-005aad7c)
  - `FALL_THROUGH` [`005aaf80`](#insn-005aaf80) → [`005aaf84`](#insn-005aaf84)
- ブロック [`005aaf84`](#insn-005aaf84) 範囲 `[['005aaf84', '005aaf87']]`
  - `UNCONDITIONAL_JUMP` [`005aaf84`](#insn-005aaf84) → [`005aad84`](#insn-005aad84)
- ブロック [`005aaf88`](#insn-005aaf88) 範囲 `[['005aaf88', '005aaf93']]`
  - `CONDITIONAL_JUMP` [`005aaf90`](#insn-005aaf90) → [`005aadfc`](#insn-005aadfc)
  - `FALL_THROUGH` [`005aaf90`](#insn-005aaf90) → [`005aaf94`](#insn-005aaf94)
- ブロック [`005aaf94`](#insn-005aaf94) 範囲 `[['005aaf94', '005aaf97']]`
  - `UNCONDITIONAL_JUMP` [`005aaf94`](#insn-005aaf94) → [`005aae04`](#insn-005aae04)
- ブロック [`005aaf98`](#insn-005aaf98) 範囲 `[['005aaf98', '005aafa3']]`
  - `CONDITIONAL_JUMP` [`005aafa0`](#insn-005aafa0) → [`005aae50`](#insn-005aae50)
  - `FALL_THROUGH` [`005aafa0`](#insn-005aafa0) → [`005aafa4`](#insn-005aafa4)
- ブロック [`005aafa4`](#insn-005aafa4) 範囲 `[['005aafa4', '005aafa7']]`
  - `UNCONDITIONAL_JUMP` [`005aafa4`](#insn-005aafa4) → [`005aae58`](#insn-005aae58)
- ブロック [`005aafa8`](#insn-005aafa8) 範囲 `[['005aafa8', '005aafc3']]`
  - `CONDITIONAL_JUMP` [`005aafc0`](#insn-005aafc0) → [`005aaeac`](#insn-005aaeac)
  - `FALL_THROUGH` [`005aafc0`](#insn-005aafc0) → [`005aafc4`](#insn-005aafc4)
- ブロック [`005aafc4`](#insn-005aafc4) 範囲 `[['005aafc4', '005aafc7']]`
  - `UNCONDITIONAL_JUMP` [`005aafc4`](#insn-005aafc4) → [`005aaeb4`](#insn-005aaeb4)
- ブロック [`005aafc8`](#insn-005aafc8) 範囲 `[['005aafc8', '005aafcb']]`
  - `FALL_THROUGH` [`005aafc8`](#insn-005aafc8) → [`005aafcc`](#insn-005aafcc)
- ブロック [`005aafcc`](#insn-005aafcc) 範囲 `[['005aafcc', '005aafdb']]`
  - `CONDITIONAL_JUMP` [`005aafd8`](#insn-005aafd8) → [`005aafe4`](#insn-005aafe4)
  - `FALL_THROUGH` [`005aafd8`](#insn-005aafd8) → [`005aafdc`](#insn-005aafdc)
- ブロック [`005aafdc`](#insn-005aafdc) 範囲 `[['005aafdc', '005aafe3']]`
  - `FALL_THROUGH` [`005aafe0`](#insn-005aafe0) → [`005aafe4`](#insn-005aafe4)
- ブロック [`005aafe4`](#insn-005aafe4) 範囲 `[['005aafe4', '005ab017']]`
  - `CONDITIONAL_JUMP` [`005ab014`](#insn-005ab014) → [`005ab16c`](#insn-005ab16c)
  - `FALL_THROUGH` [`005ab014`](#insn-005ab014) → [`005ab018`](#insn-005ab018)
- ブロック [`005ab018`](#insn-005ab018) 範囲 `[['005ab018', '005ab033']]`
  - `CONDITIONAL_JUMP` [`005ab030`](#insn-005ab030) → [`005ab03c`](#insn-005ab03c)
  - `FALL_THROUGH` [`005ab030`](#insn-005ab030) → [`005ab034`](#insn-005ab034)
- ブロック [`005ab034`](#insn-005ab034) 範囲 `[['005ab034', '005ab03b']]`
  - `FALL_THROUGH` [`005ab038`](#insn-005ab038) → [`005ab03c`](#insn-005ab03c)
- ブロック [`005ab03c`](#insn-005ab03c) 範囲 `[['005ab03c', '005ab06b']]`
  - `CONDITIONAL_JUMP` [`005ab068`](#insn-005ab068) → [`005ab17c`](#insn-005ab17c)
  - `FALL_THROUGH` [`005ab068`](#insn-005ab068) → [`005ab06c`](#insn-005ab06c)
- ブロック [`005ab06c`](#insn-005ab06c) 範囲 `[['005ab06c', '005ab087']]`
  - `CONDITIONAL_JUMP` [`005ab084`](#insn-005ab084) → [`005ab090`](#insn-005ab090)
  - `FALL_THROUGH` [`005ab084`](#insn-005ab084) → [`005ab088`](#insn-005ab088)
- ブロック [`005ab088`](#insn-005ab088) 範囲 `[['005ab088', '005ab08f']]`
  - `FALL_THROUGH` [`005ab08c`](#insn-005ab08c) → [`005ab090`](#insn-005ab090)
- ブロック [`005ab090`](#insn-005ab090) 範囲 `[['005ab090', '005ab0ef']]`
  - `CONDITIONAL_JUMP` [`005ab0ec`](#insn-005ab0ec) → [`005ab0f8`](#insn-005ab0f8)
  - `FALL_THROUGH` [`005ab0ec`](#insn-005ab0ec) → [`005ab0f0`](#insn-005ab0f0)
- ブロック [`005ab0f0`](#insn-005ab0f0) 範囲 `[['005ab0f0', '005ab0f7']]`
  - `FALL_THROUGH` [`005ab0f4`](#insn-005ab0f4) → [`005ab0f8`](#insn-005ab0f8)
- ブロック [`005ab0f8`](#insn-005ab0f8) 範囲 `[['005ab0f8', '005ab0ff']]`
  - `CONDITIONAL_JUMP` [`005ab0fc`](#insn-005ab0fc) → [`005ab148`](#insn-005ab148)
  - `FALL_THROUGH` [`005ab0fc`](#insn-005ab0fc) → [`005ab100`](#insn-005ab100)
- ブロック [`005ab100`](#insn-005ab100) 範囲 `[['005ab100', '005ab107']]`
  - `CONDITIONAL_JUMP` [`005ab104`](#insn-005ab104) → [`005ab158`](#insn-005ab158)
  - `FALL_THROUGH` [`005ab104`](#insn-005ab104) → [`005ab108`](#insn-005ab108)
- ブロック [`005ab108`](#insn-005ab108) 範囲 `[['005ab108', '005ab10f']]`
  - `CONDITIONAL_JUMP` [`005ab10c`](#insn-005ab10c) → [`005ab118`](#insn-005ab118)
  - `FALL_THROUGH` [`005ab10c`](#insn-005ab10c) → [`005ab110`](#insn-005ab110)
- ブロック [`005ab110`](#insn-005ab110) 範囲 `[['005ab110', '005ab117']]`
  - `FALL_THROUGH` [`005ab114`](#insn-005ab114) → [`005ab118`](#insn-005ab118)
- ブロック [`005ab118`](#insn-005ab118) 範囲 `[['005ab118', '005ab127']]`
  - `CONDITIONAL_JUMP` [`005ab124`](#insn-005ab124) → [`005ab260`](#insn-005ab260)
  - `FALL_THROUGH` [`005ab124`](#insn-005ab124) → [`005ab128`](#insn-005ab128)
- ブロック [`005ab128`](#insn-005ab128) 範囲 `[['005ab128', '005ab147']]`
- ブロック [`005ab148`](#insn-005ab148) 範囲 `[['005ab148', '005ab157']]`
  - `CONDITIONAL_JUMP` [`005ab154`](#insn-005ab154) → [`005ab108`](#insn-005ab108)
  - `FALL_THROUGH` [`005ab154`](#insn-005ab154) → [`005ab158`](#insn-005ab158)
- ブロック [`005ab158`](#insn-005ab158) 範囲 `[['005ab158', '005ab167']]`
  - `CONDITIONAL_JUMP` [`005ab164`](#insn-005ab164) → [`005ab110`](#insn-005ab110)
  - `FALL_THROUGH` [`005ab164`](#insn-005ab164) → [`005ab168`](#insn-005ab168)
- ブロック [`005ab168`](#insn-005ab168) 範囲 `[['005ab168', '005ab16b']]`
  - `UNCONDITIONAL_JUMP` [`005ab168`](#insn-005ab168) → [`005ab118`](#insn-005ab118)
- ブロック [`005ab16c`](#insn-005ab16c) 範囲 `[['005ab16c', '005ab177']]`
  - `CONDITIONAL_JUMP` [`005ab174`](#insn-005ab174) → [`005ab034`](#insn-005ab034)
  - `FALL_THROUGH` [`005ab174`](#insn-005ab174) → [`005ab178`](#insn-005ab178)
- ブロック [`005ab178`](#insn-005ab178) 範囲 `[['005ab178', '005ab17b']]`
  - `UNCONDITIONAL_JUMP` [`005ab178`](#insn-005ab178) → [`005ab03c`](#insn-005ab03c)
- ブロック [`005ab17c`](#insn-005ab17c) 範囲 `[['005ab17c', '005ab187']]`
  - `CONDITIONAL_JUMP` [`005ab184`](#insn-005ab184) → [`005ab088`](#insn-005ab088)
  - `FALL_THROUGH` [`005ab184`](#insn-005ab184) → [`005ab188`](#insn-005ab188)
- ブロック [`005ab188`](#insn-005ab188) 範囲 `[['005ab188', '005ab18b']]`
  - `UNCONDITIONAL_JUMP` [`005ab188`](#insn-005ab188) → [`005ab090`](#insn-005ab090)
- ブロック [`005ab260`](#insn-005ab260) 範囲 `[['005ab260', '005ab263']]`

## 命令位置別の参照

- [`005aabb0`](#insn-005aabb0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabb4`](#insn-005aabb4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabb8`](#insn-005aabb8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabbc`](#insn-005aabbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabc0`](#insn-005aabc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabc4`](#insn-005aabc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabe4`](#insn-005aabe4) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabec`](#insn-005aabec) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabf8`](#insn-005aabf8) → `002b7195`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aac00`](#insn-005aac00) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac04`](#insn-005aac04) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac08`](#insn-005aac08) → `Stack[-0x87]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac14`](#insn-005aac14) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aac20`](#insn-005aac20) → [`005aaf24`](#insn-005aaf24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac38`](#insn-005aac38) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac3c`](#insn-005aac3c) → [`005aac48`](#insn-005aac48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac40`](#insn-005aac40) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac44`](#insn-005aac44) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aac58`](#insn-005aac58) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac60`](#insn-005aac60) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac64`](#insn-005aac64) → `Stack[-0x9b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac70`](#insn-005aac70) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aac7c`](#insn-005aac7c) → [`005aaf34`](#insn-005aaf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac94`](#insn-005aac94) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac98`](#insn-005aac98) → [`005aaca4`](#insn-005aaca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac9c`](#insn-005aac9c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaca0`](#insn-005aaca0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aacb0`](#insn-005aacb0) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacc0`](#insn-005aacc0) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacc4`](#insn-005aacc4) → `Stack[-0x9c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacc8`](#insn-005aacc8) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacd4`](#insn-005aacd4) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aace0`](#insn-005aace0) → [`005aaf44`](#insn-005aaf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacf4`](#insn-005aacf4) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacf8`](#insn-005aacf8) → [`005aad04`](#insn-005aad04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacfc`](#insn-005aacfc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad00`](#insn-005aad00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aad04`](#insn-005aad04) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad08`](#insn-005aad08) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad0c`](#insn-005aad0c) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad10`](#insn-005aad10) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad14`](#insn-005aad14) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad18`](#insn-005aad18) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad1c`](#insn-005aad1c) → [`005aaf54`](#insn-005aaf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad2c`](#insn-005aad2c) → `0029ff20`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aad38`](#insn-005aad38) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad3c`](#insn-005aad3c) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad40`](#insn-005aad40) → `Stack[-0x107]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad44`](#insn-005aad44) → `Stack[-0xfc]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad50`](#insn-005aad50) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aad5c`](#insn-005aad5c) → [`005aaf68`](#insn-005aaf68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad74`](#insn-005aad74) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad78`](#insn-005aad78) → [`005aad84`](#insn-005aad84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad7c`](#insn-005aad7c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad80`](#insn-005aad80) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aad84`](#insn-005aad84) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad88`](#insn-005aad88) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad8c`](#insn-005aad8c) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad90`](#insn-005aad90) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad94`](#insn-005aad94) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad98`](#insn-005aad98) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aad9c`](#insn-005aad9c) → [`005aada8`](#insn-005aada8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aada0`](#insn-005aada0) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aada4`](#insn-005aada4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aadb0`](#insn-005aadb0) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadb4`](#insn-005aadb4) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadc4`](#insn-005aadc4) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadc8`](#insn-005aadc8) → `Stack[-0xec]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadd4`](#insn-005aadd4) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aaddc`](#insn-005aaddc) → [`005aaf88`](#insn-005aaf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadf4`](#insn-005aadf4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadf8`](#insn-005aadf8) → [`005aae04`](#insn-005aae04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aadfc`](#insn-005aadfc) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae00`](#insn-005aae00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aae10`](#insn-005aae10) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae18`](#insn-005aae18) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae1c`](#insn-005aae1c) → `Stack[-0xeb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae28`](#insn-005aae28) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aae30`](#insn-005aae30) → [`005aaf98`](#insn-005aaf98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae48`](#insn-005aae48) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae4c`](#insn-005aae4c) → [`005aae58`](#insn-005aae58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae50`](#insn-005aae50) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae54`](#insn-005aae54) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aae64`](#insn-005aae64) → `002b90b9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aae68`](#insn-005aae68) → `002b90c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aae6c`](#insn-005aae6c) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae70`](#insn-005aae70) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae74`](#insn-005aae74) → `Stack[-0x107]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae78`](#insn-005aae78) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aae84`](#insn-005aae84) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aae8c`](#insn-005aae8c) → [`005aafa8`](#insn-005aafa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaea4`](#insn-005aaea4) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaea8`](#insn-005aaea8) → [`005aaeb4`](#insn-005aaeb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaeac`](#insn-005aaeac) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaeb0`](#insn-005aaeb0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aaeb4`](#insn-005aaeb4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaeb8`](#insn-005aaeb8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaebc`](#insn-005aaebc) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaec0`](#insn-005aaec0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaec4`](#insn-005aaec4) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaec8`](#insn-005aaec8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaecc`](#insn-005aaecc) → [`005aaed8`](#insn-005aaed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaed0`](#insn-005aaed0) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaed4`](#insn-005aaed4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aaee0`](#insn-005aaee0) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaee4`](#insn-005aaee4) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaef4`](#insn-005aaef4) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaef8`](#insn-005aaef8) → `Stack[-0xec]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf04`](#insn-005aaf04) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005aaf0c`](#insn-005aaf0c) → [`005aafc8`](#insn-005aafc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf20`](#insn-005aaf20) → [`005aafcc`](#insn-005aafcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf28`](#insn-005aaf28) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf2c`](#insn-005aaf2c) → [`005aac40`](#insn-005aac40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf30`](#insn-005aaf30) → [`005aac48`](#insn-005aac48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf34`](#insn-005aaf34) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf38`](#insn-005aaf38) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf3c`](#insn-005aaf3c) → [`005aac9c`](#insn-005aac9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf40`](#insn-005aaf40) → [`005aaca4`](#insn-005aaca4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf48`](#insn-005aaf48) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf4c`](#insn-005aaf4c) → [`005aacfc`](#insn-005aacfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf50`](#insn-005aaf50) → [`005aad04`](#insn-005aad04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf64`](#insn-005aaf64) → [`005ab090`](#insn-005ab090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf68`](#insn-005aaf68) → `Stack[-0x6e]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf6c`](#insn-005aaf6c) → `Stack[-0x6a]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf70`](#insn-005aaf70) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf74`](#insn-005aaf74) → `Stack[-0xee]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf78`](#insn-005aaf78) → `Stack[-0xea]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf7c`](#insn-005aaf7c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf80`](#insn-005aaf80) → [`005aad7c`](#insn-005aad7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf84`](#insn-005aaf84) → [`005aad84`](#insn-005aad84) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf8c`](#insn-005aaf8c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf90`](#insn-005aaf90) → [`005aadfc`](#insn-005aadfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf94`](#insn-005aaf94) → [`005aae04`](#insn-005aae04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaf9c`](#insn-005aaf9c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafa0`](#insn-005aafa0) → [`005aae50`](#insn-005aae50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafa4`](#insn-005aafa4) → [`005aae58`](#insn-005aae58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafa8`](#insn-005aafa8) → `Stack[-0x6e]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafac`](#insn-005aafac) → `Stack[-0x6a]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafb0`](#insn-005aafb0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafb4`](#insn-005aafb4) → `Stack[-0xee]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafb8`](#insn-005aafb8) → `Stack[-0xea]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafbc`](#insn-005aafbc) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafc0`](#insn-005aafc0) → [`005aaeac`](#insn-005aaeac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafc4`](#insn-005aafc4) → [`005aaeb4`](#insn-005aaeb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafd0`](#insn-005aafd0) → [`009b4b00`](../009b4/009b4b00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b4b00` · 推定シンボル `None` · 推定型 `None`
- [`005aafd4`](#insn-005aafd4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafd8`](#insn-005aafd8) → [`005aafe4`](#insn-005aafe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafdc`](#insn-005aafdc) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aafe0`](#insn-005aafe0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005aaff0`](#insn-005aaff0) → `0029f1dc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aaff4`](#insn-005aaff4) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aaffc`](#insn-005aaffc) → `Stack[-0xe7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab000`](#insn-005ab000) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab00c`](#insn-005ab00c) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005ab014`](#insn-005ab014) → [`005ab16c`](#insn-005ab16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab02c`](#insn-005ab02c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab030`](#insn-005ab030) → [`005ab03c`](#insn-005ab03c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab034`](#insn-005ab034) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab038`](#insn-005ab038) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab048`](#insn-005ab048) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab050`](#insn-005ab050) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab054`](#insn-005ab054) → `Stack[-0xeb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab060`](#insn-005ab060) → [`004413fc`](../00441/004413fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004413fc` · 推定シンボル `None` · 推定型 `None`
- [`005ab068`](#insn-005ab068) → [`005ab17c`](#insn-005ab17c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab080`](#insn-005ab080) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab084`](#insn-005ab084) → [`005ab090`](#insn-005ab090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab088`](#insn-005ab088) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab08c`](#insn-005ab08c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab094`](#insn-005ab094) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`005ab0ac`](#insn-005ab0ac) → `00c70630`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005ab0d8`](#insn-005ab0d8) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0dc`](#insn-005ab0dc) → `Stack[-0x120]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0e0`](#insn-005ab0e0) → [`005aaa38`](005aaa38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005aaa38` · 推定シンボル `None` · 推定型 `None`
- [`005ab0e4`](#insn-005ab0e4) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0ec`](#insn-005ab0ec) → [`005ab0f8`](#insn-005ab0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0f0`](#insn-005ab0f0) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0f4`](#insn-005ab0f4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab0f8`](#insn-005ab0f8) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab0fc`](#insn-005ab0fc) → [`005ab148`](#insn-005ab148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab100`](#insn-005ab100) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab104`](#insn-005ab104) → [`005ab158`](#insn-005ab158) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab108`](#insn-005ab108) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab10c`](#insn-005ab10c) → [`005ab118`](#insn-005ab118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab110`](#insn-005ab110) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab114`](#insn-005ab114) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab11c`](#insn-005ab11c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab124`](#insn-005ab124) → [`005ab260`](#insn-005ab260) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab128`](#insn-005ab128) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab12c`](#insn-005ab12c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab130`](#insn-005ab130) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab134`](#insn-005ab134) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab138`](#insn-005ab138) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab13c`](#insn-005ab13c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab148`](#insn-005ab148) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab14c`](#insn-005ab14c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab150`](#insn-005ab150) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab154`](#insn-005ab154) → [`005ab108`](#insn-005ab108) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab158`](#insn-005ab158) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab15c`](#insn-005ab15c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`005ab160`](#insn-005ab160) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab164`](#insn-005ab164) → [`005ab110`](#insn-005ab110) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab168`](#insn-005ab168) → [`005ab118`](#insn-005ab118) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab170`](#insn-005ab170) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab174`](#insn-005ab174) → [`005ab034`](#insn-005ab034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab178`](#insn-005ab178) → [`005ab03c`](#insn-005ab03c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab180`](#insn-005ab180) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab184`](#insn-005ab184) → [`005ab088`](#insn-005ab088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab188`](#insn-005ab188) → [`005ab090`](#insn-005ab090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ab260`](#insn-005ab260) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005aabb0`](#insn-005aabb0)

~~~json
{
  "source": "005aabb0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabb4`](#insn-005aabb4)

~~~json
{
  "source": "005aabb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabb8`](#insn-005aabb8)

~~~json
{
  "source": "005aabb8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabbc`](#insn-005aabbc)

~~~json
{
  "source": "005aabbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabc0`](#insn-005aabc0)

~~~json
{
  "source": "005aabc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabc4`](#insn-005aabc4)

~~~json
{
  "source": "005aabc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabe4`](#insn-005aabe4)

~~~json
{
  "source": "005aabe4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabec`](#insn-005aabec)

~~~json
{
  "source": "005aabec",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabf8`](#insn-005aabf8)

~~~json
{
  "source": "005aabf8",
  "target": "002b7195",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7195",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "737461747573436f646500",
  "capture_start": "002b7195",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aac00`](#insn-005aac00)

~~~json
{
  "source": "005aac00",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac04`](#insn-005aac04)

~~~json
{
  "source": "005aac04",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac08`](#insn-005aac08)

~~~json
{
  "source": "005aac08",
  "target": "Stack[-0x87]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac14`](#insn-005aac14)

~~~json
{
  "source": "005aac14",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac20`](#insn-005aac20)

~~~json
{
  "source": "005aac20",
  "target": "005aaf24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac38`](#insn-005aac38)

~~~json
{
  "source": "005aac38",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac3c`](#insn-005aac3c)

~~~json
{
  "source": "005aac3c",
  "target": "005aac48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac40`](#insn-005aac40)

~~~json
{
  "source": "005aac40",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac44`](#insn-005aac44)

~~~json
{
  "source": "005aac44",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac58`](#insn-005aac58)

~~~json
{
  "source": "005aac58",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac60`](#insn-005aac60)

~~~json
{
  "source": "005aac60",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac64`](#insn-005aac64)

~~~json
{
  "source": "005aac64",
  "target": "Stack[-0x9b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac70`](#insn-005aac70)

~~~json
{
  "source": "005aac70",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac7c`](#insn-005aac7c)

~~~json
{
  "source": "005aac7c",
  "target": "005aaf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac94`](#insn-005aac94)

~~~json
{
  "source": "005aac94",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac98`](#insn-005aac98)

~~~json
{
  "source": "005aac98",
  "target": "005aaca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac9c`](#insn-005aac9c)

~~~json
{
  "source": "005aac9c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaca0`](#insn-005aaca0)

~~~json
{
  "source": "005aaca0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aacb0`](#insn-005aacb0)

~~~json
{
  "source": "005aacb0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacc0`](#insn-005aacc0)

~~~json
{
  "source": "005aacc0",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacc4`](#insn-005aacc4)

~~~json
{
  "source": "005aacc4",
  "target": "Stack[-0x9c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacc8`](#insn-005aacc8)

~~~json
{
  "source": "005aacc8",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacd4`](#insn-005aacd4)

~~~json
{
  "source": "005aacd4",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aace0`](#insn-005aace0)

~~~json
{
  "source": "005aace0",
  "target": "005aaf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacf4`](#insn-005aacf4)

~~~json
{
  "source": "005aacf4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacf8`](#insn-005aacf8)

~~~json
{
  "source": "005aacf8",
  "target": "005aad04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacfc`](#insn-005aacfc)

~~~json
{
  "source": "005aacfc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad00`](#insn-005aad00)

~~~json
{
  "source": "005aad00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aad04`](#insn-005aad04)

~~~json
{
  "source": "005aad04",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad08`](#insn-005aad08)

~~~json
{
  "source": "005aad08",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad0c`](#insn-005aad0c)

~~~json
{
  "source": "005aad0c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad10`](#insn-005aad10)

~~~json
{
  "source": "005aad10",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad14`](#insn-005aad14)

~~~json
{
  "source": "005aad14",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad18`](#insn-005aad18)

~~~json
{
  "source": "005aad18",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad1c`](#insn-005aad1c)

~~~json
{
  "source": "005aad1c",
  "target": "005aaf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad2c`](#insn-005aad2c)

~~~json
{
  "source": "005aad2c",
  "target": "0029ff20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0029ff20",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "6163636f756e74436f646500",
  "capture_start": "0029ff20",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aad38`](#insn-005aad38)

~~~json
{
  "source": "005aad38",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad3c`](#insn-005aad3c)

~~~json
{
  "source": "005aad3c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad40`](#insn-005aad40)

~~~json
{
  "source": "005aad40",
  "target": "Stack[-0x107]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad44`](#insn-005aad44)

~~~json
{
  "source": "005aad44",
  "target": "Stack[-0xfc]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad50`](#insn-005aad50)

~~~json
{
  "source": "005aad50",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aad5c`](#insn-005aad5c)

~~~json
{
  "source": "005aad5c",
  "target": "005aaf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad74`](#insn-005aad74)

~~~json
{
  "source": "005aad74",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad78`](#insn-005aad78)

~~~json
{
  "source": "005aad78",
  "target": "005aad84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad7c`](#insn-005aad7c)

~~~json
{
  "source": "005aad7c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad80`](#insn-005aad80)

~~~json
{
  "source": "005aad80",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aad84`](#insn-005aad84)

~~~json
{
  "source": "005aad84",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad88`](#insn-005aad88)

~~~json
{
  "source": "005aad88",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad8c`](#insn-005aad8c)

~~~json
{
  "source": "005aad8c",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad90`](#insn-005aad90)

~~~json
{
  "source": "005aad90",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad94`](#insn-005aad94)

~~~json
{
  "source": "005aad94",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad98`](#insn-005aad98)

~~~json
{
  "source": "005aad98",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aad9c`](#insn-005aad9c)

~~~json
{
  "source": "005aad9c",
  "target": "005aada8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aada0`](#insn-005aada0)

~~~json
{
  "source": "005aada0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aada4`](#insn-005aada4)

~~~json
{
  "source": "005aada4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aadb0`](#insn-005aadb0)

~~~json
{
  "source": "005aadb0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadb4`](#insn-005aadb4)

~~~json
{
  "source": "005aadb4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadc4`](#insn-005aadc4)

~~~json
{
  "source": "005aadc4",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadc8`](#insn-005aadc8)

~~~json
{
  "source": "005aadc8",
  "target": "Stack[-0xec]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadd4`](#insn-005aadd4)

~~~json
{
  "source": "005aadd4",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aaddc`](#insn-005aaddc)

~~~json
{
  "source": "005aaddc",
  "target": "005aaf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadf4`](#insn-005aadf4)

~~~json
{
  "source": "005aadf4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadf8`](#insn-005aadf8)

~~~json
{
  "source": "005aadf8",
  "target": "005aae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aadfc`](#insn-005aadfc)

~~~json
{
  "source": "005aadfc",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae00`](#insn-005aae00)

~~~json
{
  "source": "005aae00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aae10`](#insn-005aae10)

~~~json
{
  "source": "005aae10",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae18`](#insn-005aae18)

~~~json
{
  "source": "005aae18",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae1c`](#insn-005aae1c)

~~~json
{
  "source": "005aae1c",
  "target": "Stack[-0xeb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae28`](#insn-005aae28)

~~~json
{
  "source": "005aae28",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aae30`](#insn-005aae30)

~~~json
{
  "source": "005aae30",
  "target": "005aaf98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae48`](#insn-005aae48)

~~~json
{
  "source": "005aae48",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae4c`](#insn-005aae4c)

~~~json
{
  "source": "005aae4c",
  "target": "005aae58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae50`](#insn-005aae50)

~~~json
{
  "source": "005aae50",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae54`](#insn-005aae54)

~~~json
{
  "source": "005aae54",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aae64`](#insn-005aae64)

~~~json
{
  "source": "005aae64",
  "target": "002b90b9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b90b9",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "72616e6b696e675469746c654b657900",
  "capture_start": "002b90b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aae68`](#insn-005aae68)

~~~json
{
  "source": "005aae68",
  "target": "002b90c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b90b9",
  "offset": 7,
  "size": 16,
  "datatype": "string",
  "bytes": "72616e6b696e675469746c654b657900",
  "capture_start": "002b90b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aae6c`](#insn-005aae6c)

~~~json
{
  "source": "005aae6c",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae70`](#insn-005aae70)

~~~json
{
  "source": "005aae70",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae74`](#insn-005aae74)

~~~json
{
  "source": "005aae74",
  "target": "Stack[-0x107]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae78`](#insn-005aae78)

~~~json
{
  "source": "005aae78",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aae84`](#insn-005aae84)

~~~json
{
  "source": "005aae84",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aae8c`](#insn-005aae8c)

~~~json
{
  "source": "005aae8c",
  "target": "005aafa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaea4`](#insn-005aaea4)

~~~json
{
  "source": "005aaea4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaea8`](#insn-005aaea8)

~~~json
{
  "source": "005aaea8",
  "target": "005aaeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaeac`](#insn-005aaeac)

~~~json
{
  "source": "005aaeac",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaeb0`](#insn-005aaeb0)

~~~json
{
  "source": "005aaeb0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aaeb4`](#insn-005aaeb4)

~~~json
{
  "source": "005aaeb4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaeb8`](#insn-005aaeb8)

~~~json
{
  "source": "005aaeb8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaebc`](#insn-005aaebc)

~~~json
{
  "source": "005aaebc",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaec0`](#insn-005aaec0)

~~~json
{
  "source": "005aaec0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaec4`](#insn-005aaec4)

~~~json
{
  "source": "005aaec4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaec8`](#insn-005aaec8)

~~~json
{
  "source": "005aaec8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaecc`](#insn-005aaecc)

~~~json
{
  "source": "005aaecc",
  "target": "005aaed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaed0`](#insn-005aaed0)

~~~json
{
  "source": "005aaed0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaed4`](#insn-005aaed4)

~~~json
{
  "source": "005aaed4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aaee0`](#insn-005aaee0)

~~~json
{
  "source": "005aaee0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaee4`](#insn-005aaee4)

~~~json
{
  "source": "005aaee4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaef4`](#insn-005aaef4)

~~~json
{
  "source": "005aaef4",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaef8`](#insn-005aaef8)

~~~json
{
  "source": "005aaef8",
  "target": "Stack[-0xec]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf04`](#insn-005aaf04)

~~~json
{
  "source": "005aaf04",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aaf0c`](#insn-005aaf0c)

~~~json
{
  "source": "005aaf0c",
  "target": "005aafc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf20`](#insn-005aaf20)

~~~json
{
  "source": "005aaf20",
  "target": "005aafcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf28`](#insn-005aaf28)

~~~json
{
  "source": "005aaf28",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf2c`](#insn-005aaf2c)

~~~json
{
  "source": "005aaf2c",
  "target": "005aac40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf30`](#insn-005aaf30)

~~~json
{
  "source": "005aaf30",
  "target": "005aac48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf34`](#insn-005aaf34)

~~~json
{
  "source": "005aaf34",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf38`](#insn-005aaf38)

~~~json
{
  "source": "005aaf38",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf3c`](#insn-005aaf3c)

~~~json
{
  "source": "005aaf3c",
  "target": "005aac9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf40`](#insn-005aaf40)

~~~json
{
  "source": "005aaf40",
  "target": "005aaca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf48`](#insn-005aaf48)

~~~json
{
  "source": "005aaf48",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf4c`](#insn-005aaf4c)

~~~json
{
  "source": "005aaf4c",
  "target": "005aacfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf50`](#insn-005aaf50)

~~~json
{
  "source": "005aaf50",
  "target": "005aad04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf64`](#insn-005aaf64)

~~~json
{
  "source": "005aaf64",
  "target": "005ab090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf68`](#insn-005aaf68)

~~~json
{
  "source": "005aaf68",
  "target": "Stack[-0x6e]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf6c`](#insn-005aaf6c)

~~~json
{
  "source": "005aaf6c",
  "target": "Stack[-0x6a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf70`](#insn-005aaf70)

~~~json
{
  "source": "005aaf70",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf74`](#insn-005aaf74)

~~~json
{
  "source": "005aaf74",
  "target": "Stack[-0xee]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf78`](#insn-005aaf78)

~~~json
{
  "source": "005aaf78",
  "target": "Stack[-0xea]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf7c`](#insn-005aaf7c)

~~~json
{
  "source": "005aaf7c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf80`](#insn-005aaf80)

~~~json
{
  "source": "005aaf80",
  "target": "005aad7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf84`](#insn-005aaf84)

~~~json
{
  "source": "005aaf84",
  "target": "005aad84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf8c`](#insn-005aaf8c)

~~~json
{
  "source": "005aaf8c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf90`](#insn-005aaf90)

~~~json
{
  "source": "005aaf90",
  "target": "005aadfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf94`](#insn-005aaf94)

~~~json
{
  "source": "005aaf94",
  "target": "005aae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaf9c`](#insn-005aaf9c)

~~~json
{
  "source": "005aaf9c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafa0`](#insn-005aafa0)

~~~json
{
  "source": "005aafa0",
  "target": "005aae50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafa4`](#insn-005aafa4)

~~~json
{
  "source": "005aafa4",
  "target": "005aae58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafa8`](#insn-005aafa8)

~~~json
{
  "source": "005aafa8",
  "target": "Stack[-0x6e]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafac`](#insn-005aafac)

~~~json
{
  "source": "005aafac",
  "target": "Stack[-0x6a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafb0`](#insn-005aafb0)

~~~json
{
  "source": "005aafb0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafb4`](#insn-005aafb4)

~~~json
{
  "source": "005aafb4",
  "target": "Stack[-0xee]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafb8`](#insn-005aafb8)

~~~json
{
  "source": "005aafb8",
  "target": "Stack[-0xea]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafbc`](#insn-005aafbc)

~~~json
{
  "source": "005aafbc",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafc0`](#insn-005aafc0)

~~~json
{
  "source": "005aafc0",
  "target": "005aaeac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafc4`](#insn-005aafc4)

~~~json
{
  "source": "005aafc4",
  "target": "005aaeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafd0`](#insn-005aafd0)

~~~json
{
  "source": "005aafd0",
  "target": "009b4b00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aafd4`](#insn-005aafd4)

~~~json
{
  "source": "005aafd4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafd8`](#insn-005aafd8)

~~~json
{
  "source": "005aafd8",
  "target": "005aafe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafdc`](#insn-005aafdc)

~~~json
{
  "source": "005aafdc",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aafe0`](#insn-005aafe0)

~~~json
{
  "source": "005aafe0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aaff0`](#insn-005aaff0)

~~~json
{
  "source": "005aaff0",
  "target": "0029f1dc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0029f1dc",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "636f6d706c6574656400",
  "capture_start": "0029f1dc",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aaff4`](#insn-005aaff4)

~~~json
{
  "source": "005aaff4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aaffc`](#insn-005aaffc)

~~~json
{
  "source": "005aaffc",
  "target": "Stack[-0xe7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab000`](#insn-005ab000)

~~~json
{
  "source": "005ab000",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab00c`](#insn-005ab00c)

~~~json
{
  "source": "005ab00c",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab014`](#insn-005ab014)

~~~json
{
  "source": "005ab014",
  "target": "005ab16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab02c`](#insn-005ab02c)

~~~json
{
  "source": "005ab02c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab030`](#insn-005ab030)

~~~json
{
  "source": "005ab030",
  "target": "005ab03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab034`](#insn-005ab034)

~~~json
{
  "source": "005ab034",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab038`](#insn-005ab038)

~~~json
{
  "source": "005ab038",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab048`](#insn-005ab048)

~~~json
{
  "source": "005ab048",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab050`](#insn-005ab050)

~~~json
{
  "source": "005ab050",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab054`](#insn-005ab054)

~~~json
{
  "source": "005ab054",
  "target": "Stack[-0xeb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab060`](#insn-005ab060)

~~~json
{
  "source": "005ab060",
  "target": "004413fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab068`](#insn-005ab068)

~~~json
{
  "source": "005ab068",
  "target": "005ab17c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab080`](#insn-005ab080)

~~~json
{
  "source": "005ab080",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab084`](#insn-005ab084)

~~~json
{
  "source": "005ab084",
  "target": "005ab090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab088`](#insn-005ab088)

~~~json
{
  "source": "005ab088",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab08c`](#insn-005ab08c)

~~~json
{
  "source": "005ab08c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab094`](#insn-005ab094)

~~~json
{
  "source": "005ab094",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab0ac`](#insn-005ab0ac)

~~~json
{
  "source": "005ab0ac",
  "target": "00c70630",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c70630",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005ab0d8`](#insn-005ab0d8)

~~~json
{
  "source": "005ab0d8",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0dc`](#insn-005ab0dc)

~~~json
{
  "source": "005ab0dc",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0e0`](#insn-005ab0e0)

~~~json
{
  "source": "005ab0e0",
  "target": "005aaa38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab0e4`](#insn-005ab0e4)

~~~json
{
  "source": "005ab0e4",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0ec`](#insn-005ab0ec)

~~~json
{
  "source": "005ab0ec",
  "target": "005ab0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0f0`](#insn-005ab0f0)

~~~json
{
  "source": "005ab0f0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0f4`](#insn-005ab0f4)

~~~json
{
  "source": "005ab0f4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab0f8`](#insn-005ab0f8)

~~~json
{
  "source": "005ab0f8",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab0fc`](#insn-005ab0fc)

~~~json
{
  "source": "005ab0fc",
  "target": "005ab148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab100`](#insn-005ab100)

~~~json
{
  "source": "005ab100",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab104`](#insn-005ab104)

~~~json
{
  "source": "005ab104",
  "target": "005ab158",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab108`](#insn-005ab108)

~~~json
{
  "source": "005ab108",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab10c`](#insn-005ab10c)

~~~json
{
  "source": "005ab10c",
  "target": "005ab118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab110`](#insn-005ab110)

~~~json
{
  "source": "005ab110",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab114`](#insn-005ab114)

~~~json
{
  "source": "005ab114",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab11c`](#insn-005ab11c)

~~~json
{
  "source": "005ab11c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab124`](#insn-005ab124)

~~~json
{
  "source": "005ab124",
  "target": "005ab260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab128`](#insn-005ab128)

~~~json
{
  "source": "005ab128",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab12c`](#insn-005ab12c)

~~~json
{
  "source": "005ab12c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab130`](#insn-005ab130)

~~~json
{
  "source": "005ab130",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab134`](#insn-005ab134)

~~~json
{
  "source": "005ab134",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab138`](#insn-005ab138)

~~~json
{
  "source": "005ab138",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab13c`](#insn-005ab13c)

~~~json
{
  "source": "005ab13c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab148`](#insn-005ab148)

~~~json
{
  "source": "005ab148",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab14c`](#insn-005ab14c)

~~~json
{
  "source": "005ab14c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab150`](#insn-005ab150)

~~~json
{
  "source": "005ab150",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab154`](#insn-005ab154)

~~~json
{
  "source": "005ab154",
  "target": "005ab108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab158`](#insn-005ab158)

~~~json
{
  "source": "005ab158",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab15c`](#insn-005ab15c)

~~~json
{
  "source": "005ab15c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ab160`](#insn-005ab160)

~~~json
{
  "source": "005ab160",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab164`](#insn-005ab164)

~~~json
{
  "source": "005ab164",
  "target": "005ab110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab168`](#insn-005ab168)

~~~json
{
  "source": "005ab168",
  "target": "005ab118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab170`](#insn-005ab170)

~~~json
{
  "source": "005ab170",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab174`](#insn-005ab174)

~~~json
{
  "source": "005ab174",
  "target": "005ab034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab178`](#insn-005ab178)

~~~json
{
  "source": "005ab178",
  "target": "005ab03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab180`](#insn-005ab180)

~~~json
{
  "source": "005ab180",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab184`](#insn-005ab184)

~~~json
{
  "source": "005ab184",
  "target": "005ab088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab188`](#insn-005ab188)

~~~json
{
  "source": "005ab188",
  "target": "005ab090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ab260`](#insn-005ab260)

~~~json
{
  "source": "005ab260",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
