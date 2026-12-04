# 004ebfdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004ebfcc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0009.md#compare-8d7a76cae5f826cb488416f4831e5c99)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ebfdc",
  "name": "_ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEENS6_6chrono8durationIxNS6_5ratioILl1ELl1000EEEEESE_",
  "size": 1292,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4432625e135cd1538406e4b429466c94385c8fc05ab01fb3765bc5716173f485",
  "source_text_sha256": "4432625e135cd1538406e4b429466c94385c8fc05ab01fb3765bc5716173f485",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ebfdc",
        "004ec4e3"
      ],
      [
        "004ec5c4",
        "004ec5c7"
      ]
    ],
    "bytes_sha256": "a61133fd0415d47d245ff2202326375996fe533e42b3086b42689d19e0f95c8a",
    "instruction_count": 323,
    "instruction_bytes": 1292,
    "body_bytes": 1292,
    "indirect": 4,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5a930](../00c5a/00c5a930.md)

## 呼び出し先

- [0043be90](../0043b/0043be90.md)
- [004a7120](../004a7/004a7120.md)
- [004e27c4](../004e2/004e27c4.md)
- [00535ef0](../00535/00535ef0.md)
- [00536c4c](../00536/00536c4c.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59220](../00c59/00c59220.md)
- [00c59240](../00c59/00c59240.md)
- [00c593e0](../00c59/00c593e0.md)
- [00c59990](../00c59/00c59990.md)
- [00c599e0](../00c59/00c599e0.md)
- [00c59a00](../00c59/00c59a00.md)
- [00c59af0](../00c59/00c59af0.md)
- [00c59b50](../00c59/00c59b50.md)
- [00c59ec0](../00c59/00c59ec0.md)
- [00c5a070](../00c5a/00c5a070.md)
- [00c5a910](../00c5a/00c5a910.md)
- [0112b058](../0112b/0112b058.md)

## 関連文字列（未確認候補）

~~~text
"AES-256/CBC"
"AES-256/GCM"
"SHA-256"
"SHA-512"
"Unsupported PBE "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6829 bytes

~~~c

void _ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEENS6_6chrono8durationIxNS6_5ratioILl1ELl1000EEEEESE_
               (undefined8 param_1,long *param_2,undefined8 param_3,undefined8 param_4,ulong param_5
               ,ulong *param_6)

{
  ulong uVar1;
  byte *pbVar2;
  long *plVar3;
  byte bVar4;
  long lVar5;
  byte *pbVar6;
  void *pvVar7;
  void *pvVar8;
  undefined8 uVar9;
  void *local_180;
  void *pvStack_178;
  void *local_170;
  void *pvStack_168;
  void *local_160;
  undefined8 auStack_158 [2];
  byte local_148;
  undefined1 auStack_147 [15];
  long *local_138;
  ulong local_130;
  undefined8 uStack_128;
  void *local_120;
  ulong local_118;
  undefined8 uStack_110;
  void *local_108;
  ulong local_f8;
  undefined8 uStack_f0;
  void *local_e8;
  ulong local_e0;
  undefined8 uStack_d8;
  void *local_d0;
  char *local_c8;
  char *pcStack_c0;
  void *local_b8;
  undefined8 local_b0;
  ulong local_a8;
  byte *local_a0;
  byte *local_98;
  byte *local_90;
  byte *local_88;
  byte *local_80;
  byte *local_78;
  long local_68;
  
  lVar5 = tpidr_el0;
  local_68 = *(long *)(lVar5 + 0x28);
  (**(code **)(*(long *)((long)param_2 + *(long *)(*param_2 + -0x80)) + 0x10))
            (&local_148,(long)param_2 + *(long *)(*param_2 + -0x80));
  bVar4 = (byte)*param_6;
  uVar1 = (ulong)(bVar4 >> 1);
  if ((bVar4 & 1) != 0) {
    uVar1 = param_6[1];
  }
  if (uVar1 == 0) {
    uVar1 = (ulong)(local_148 >> 1);
    if ((local_148 & 1) != 0) {
      uVar1 = auStack_147._7_8_;
    }
    if (uVar1 == 8) {
      plVar3 = local_138;
      if ((local_148 & 1) == 0) {
        plVar3 = (long *)auStack_147;
      }
      if (*plVar3 == 0x656365696c45634d) {
LAB_004ec2a8:
        local_c8 = "AES-256/GCM";
        pcStack_c0 = "SHA-512";
        FUN_00536c4c(&local_130,&local_c8);
        goto LAB_004ec2c8;
      }
    }
    else if (uVar1 == 10) {
      plVar3 = local_138;
      if ((local_148 & 1) == 0) {
        plVar3 = (long *)auStack_147;
      }
      if (*plVar3 == 0x3535326576727543 && (short)plVar3[1] == 0x3931) goto LAB_004ec2a8;
    }
    local_c8 = "AES-256/CBC";
    pcStack_c0 = "SHA-256";
    FUN_00536c4c(&local_130,&local_c8);
LAB_004ec2c8:
    if ((local_148 & 1) != 0) {
      _ZdlPv(local_138);
    }
    _ZNK5Botan11Private_Key16private_key_infoEv(&local_180,param_2);
    local_e0 = param_5;
    FUN_004e27c4(&local_c8,&local_180,param_4,&local_e0,0,&local_130,&local_118,param_3);
    pvVar7 = local_180;
    if (local_180 != (void *)0x0) {
      pvStack_178 = local_180;
      (*(code *)PTR_memset_00c68a68)(local_180,0,(long)local_170 - (long)local_180);
      free(pvVar7);
    }
    pvStack_168 = (void *)0x0;
    local_170 = (void *)0x0;
    auStack_158[0] = 0;
    local_160 = (void *)0x0;
    pvStack_178 = (void *)0x0;
    local_180 = (void *)0x0;
    _ZN5Botan11DER_Encoder10start_consENS_8ASN1_TagES1_(&local_180,0x10,0);
    (**(code **)local_c8)(&local_c8,&local_180);
    _ZN5Botan11DER_Encoder10add_objectENS_8ASN1_TagES1_PKhm
              (&local_180,4,0,local_88,(long)local_80 - (long)local_88);
    _ZN5Botan11DER_Encoder8end_consEv(&local_180);
    FUN_004a7120(param_1,&local_180);
    pvVar8 = pvStack_168;
    pvVar7 = local_160;
    if (pvStack_168 != (void *)0x0) {
      while (pvVar7 != pvVar8) {
        FUN_00535ef0(auStack_158,(void *)((long)pvVar7 + -0x38));
        pvVar7 = (void *)((long)pvVar7 + -0x38);
      }
      local_160 = pvVar8;
      _ZdlPv(pvStack_168);
    }
    pvVar7 = local_180;
    if (local_180 != (void *)0x0) {
      pvStack_178 = local_180;
      (*(code *)PTR_memset_00c68a68)(local_180,0,(long)local_170 - (long)local_180);
      free(pvVar7);
    }
    if (local_88 != (byte *)0x0) {
      local_80 = local_88;
      _ZdlPv(local_88);
    }
    if (local_a0 != (byte *)0x0) {
      local_98 = local_a0;
      _ZdlPv(local_a0);
    }
    if (local_b8 != (void *)0x0) {
      local_b0 = local_b8;
      _ZdlPv(local_b8);
    }
    if ((local_118 & 1) != 0) {
      _ZdlPv(local_108);
    }
    if ((local_130 & 1) != 0) {
      _ZdlPv(local_120);
    }
    if (*(long *)(lVar5 + 0x28) == local_68) {
      return;
    }
  }
  else {
    if ((bVar4 & 1) == 0) {
      pvStack_178 = (void *)param_6[1];
      local_180 = (void *)*param_6;
      local_170 = (void *)param_6[2];
    }
    else {
      FUN_0043be90(&local_180,param_6[2]);
    }
    _ZN5Botan9SCAN_NameC1ENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
              (&local_c8,&local_180);
    if (((ulong)local_180 & 1) != 0) {
      _ZdlPv(local_170);
    }
    uVar1 = (ulong)local_b0 >> 1 & 0x7f;
    if (((ulong)local_b0 & 1) != 0) {
      uVar1 = local_a8;
    }
    if (uVar1 == 0xc) {
      pbVar2 = (byte *)((long)&local_b0 + 1);
      if (((ulong)local_b0 & 1) != 0) {
        pbVar2 = local_a0;
      }
      if ((*(long *)pbVar2 == 0x53434b502d454250 && *(int *)(pbVar2 + 8) == 0x30327635) &&
         ((long)local_90 - (long)local_98 == 0x30)) {
        _ZNK5Botan9SCAN_Name3argEm(&local_e0,&local_c8,1);
        _ZNK5Botan9SCAN_Name3argEm(&local_f8,&local_c8,0);
        pbVar2 = local_80;
        uStack_128 = uStack_d8;
        local_130 = local_e0;
        local_120 = local_d0;
        uStack_110 = uStack_f0;
        local_118 = local_f8;
        local_108 = local_e8;
        if (local_80 != (byte *)0x0) {
          while (pbVar6 = local_78, pbVar6 != pbVar2) {
            local_78 = pbVar6 + -0x18;
            if ((*local_78 & 1) != 0) {
              _ZdlPv(*(void **)(pbVar6 + -8));
            }
          }
          local_78 = pbVar2;
          _ZdlPv(local_80);
        }
        pbVar2 = local_98;
        if (local_98 != (byte *)0x0) {
          while (pbVar6 = local_90, pbVar6 != pbVar2) {
            local_90 = pbVar6 + -0x18;
            if ((*local_90 & 1) != 0) {
              _ZdlPv(*(void **)(pbVar6 + -8));
            }
          }
          local_90 = pbVar2;
          _ZdlPv(local_98);
        }
        if (((ulong)local_b0 & 1) != 0) {
          _ZdlPv(local_a0);
        }
        if (((ulong)local_c8 & 1) != 0) {
          _ZdlPv(local_b8);
        }
        goto LAB_004ec2c8;
      }
    }
    uVar9 = __cxa_allocate_exception(0x20);
    _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
              (&local_e0,"Unsupported PBE ",param_6);
    _ZN5Botan9ExceptionC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
              (uVar9,&local_e0);
    if (*(long *)(lVar5 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
      __cxa_throw(uVar9,PTR__ZTIN5Botan9ExceptionE_00c9c0b8,FUN_00535bd8);
    }
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ebfdc"></a> `004ebfdc` | `ff 03 06 d1` | sub sp,sp,#0x180 | `FALL_THROUGH`
<a id="insn-004ebfe0"></a> `004ebfe0` | `fd 7b 12 a9` | stp x29,x30,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-004ebfe4"></a> `004ebfe4` | `fc 9b 00 f9` | str x28,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-004ebfe8"></a> `004ebfe8` | `fa 67 14 a9` | stp x26,x25,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-004ebfec"></a> `004ebfec` | `f8 5f 15 a9` | stp x24,x23,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-004ebff0"></a> `004ebff0` | `f6 57 16 a9` | stp x22,x21,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-004ebff4"></a> `004ebff4` | `f4 4f 17 a9` | stp x20,x19,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-004ebff8"></a> `004ebff8` | `fd 83 04 91` | add x29,sp,#0x120 | `FALL_THROUGH`
<a id="insn-004ebffc"></a> `004ebffc` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004ec000"></a> `004ec000` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-004ec004"></a> `004ec004` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004ec008"></a> `004ec008` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004ec00c"></a> `004ec00c` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-004ec010"></a> `004ec010` | `f8 03 04 aa` | mov x24,x4 | `FALL_THROUGH`
<a id="insn-004ec014"></a> `004ec014` | `f6 03 03 aa` | mov x22,x3 | `FALL_THROUGH`
<a id="insn-004ec018"></a> `004ec018` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-004ec01c"></a> `004ec01c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-004ec020"></a> `004ec020` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004ec024"></a> `004ec024` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-004ec028"></a> `004ec028` | `29 01 58 f8` | ldur x9,[x9, #-0x80] | `FALL_THROUGH`
<a id="insn-004ec02c"></a> `004ec02c` | `0a 68 69 f8` | ldr x10,[x0, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-004ec030"></a> `004ec030` | `00 00 09 8b` | add x0,x0,x9 | `FALL_THROUGH`
<a id="insn-004ec034"></a> `004ec034` | `4a 09 40 f9` | ldr x10,[x10, #0x10] | `FALL_THROUGH`
<a id="insn-004ec038"></a> `004ec038` | `40 01 3f d6` | blr x10 | `COMPUTED_CALL`
<a id="insn-004ec03c"></a> `004ec03c` | `08 03 40 39` | ldrb w8,[x24] | `FALL_THROUGH`
<a id="insn-004ec040"></a> `004ec040` | `02 07 40 f9` | ldr x2,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-004ec044"></a> `004ec044` | `09 fd 41 d3` | lsr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec048"></a> `004ec048` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec04c"></a> `004ec04c` | `29 01 82 9a` | csel x9,x9,x2,eq | `FALL_THROUGH`
<a id="insn-004ec050"></a> `004ec050` | `e9 00 00 b4` | cbz x9,0x004ec06c | `CONDITIONAL_JUMP`
<a id="insn-004ec054"></a> `004ec054` | `c8 04 00 37` | tbnz w8,#0x0,0x004ec0ec | `CONDITIONAL_JUMP`
<a id="insn-004ec058"></a> `004ec058` | `00 03 c0 3d` | ldr q0,[x24] | `FALL_THROUGH`
<a id="insn-004ec05c"></a> `004ec05c` | `08 0b 40 f9` | ldr x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-004ec060"></a> `004ec060` | `e0 03 80 3d` | str q0,[sp] | `FALL_THROUGH`
<a id="insn-004ec064"></a> `004ec064` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ec068"></a> `004ec068` | `24 00 00 14` | b 0x004ec0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-004ec06c"></a> `004ec06c` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-004ec070"></a> `004ec070` | `e9 23 40 f9` | ldr x9,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004ec074"></a> `004ec074` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec078"></a> `004ec078` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec07c"></a> `004ec07c` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ec080"></a> `004ec080` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-004ec084"></a> `004ec084` | `c0 0f 00 54` | b.eq 0x004ec27c | `CONDITIONAL_JUMP`
<a id="insn-004ec088"></a> `004ec088` | `3f 29 00 f1` | cmp x9,#0xa | `FALL_THROUGH`
<a id="insn-004ec08c"></a> `004ec08c` | `e1 01 00 54` | b.ne 0x004ec0c8 | `CONDITIONAL_JUMP`
<a id="insn-004ec090"></a> `004ec090` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-004ec094"></a> `004ec094` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec098"></a> `004ec098` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-004ec09c"></a> `004ec09c` | `6a a8 8e d2` | mov x10,#0x7543 | `FALL_THROUGH`
<a id="insn-004ec0a0"></a> `004ec0a0` | `28 15 88 9a` | csinc x8,x9,x8,ne | `FALL_THROUGH`
<a id="insn-004ec0a4"></a> `004ec0a4` | `4a ce ae f2` | movk x10,#0x7672, LSL #16 | `FALL_THROUGH`
<a id="insn-004ec0a8"></a> `004ec0a8` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-004ec0ac"></a> `004ec0ac` | `aa 4c c6 f2` | movk x10,#0x3265, LSL #32 | `FALL_THROUGH`
<a id="insn-004ec0b0"></a> `004ec0b0` | `08 11 40 79` | ldrh w8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-004ec0b4"></a> `004ec0b4` | `aa a6 e6 f2` | movk x10,#0x3535, LSL #48 | `FALL_THROUGH`
<a id="insn-004ec0b8"></a> `004ec0b8` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-004ec0bc"></a> `004ec0bc` | `29 26 87 52` | mov w9,#0x3931 | `FALL_THROUGH`
<a id="insn-004ec0c0"></a> `004ec0c0` | `00 01 49 7a` | ccmp w8,w9,#0x0,eq | `FALL_THROUGH`
<a id="insn-004ec0c4"></a> `004ec0c4` | `20 0f 00 54` | b.eq 0x004ec2a8 | `CONDITIONAL_JUMP`
<a id="insn-004ec0c8"></a> `004ec0c8` | `88 ee ff d0` | adrp x8,0x2be000 | `FALL_THROUGH`
<a id="insn-004ec0cc"></a> `004ec0cc` | `08 11 34 91` | add x8,x8,#0xd04 | `FALL_THROUGH`
<a id="insn-004ec0d0"></a> `004ec0d0` | `e9 ed ff b0` | adrp x9,0x2a9000 | `FALL_THROUGH`
<a id="insn-004ec0d4"></a> `004ec0d4` | `29 51 2e 91` | add x9,x9,#0xb94 | `FALL_THROUGH`
<a id="insn-004ec0d8"></a> `004ec0d8` | `a8 a7 39 a9` | stp x8,x9,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-004ec0dc"></a> `004ec0dc` | `e0 43 01 91` | add x0,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004ec0e0"></a> `004ec0e0` | `a1 a3 01 d1` | sub x1,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec0e4"></a> `004ec0e4` | `da 2a 01 94` | bl 0x00536c4c | `UNCONDITIONAL_CALL`
<a id="insn-004ec0e8"></a> `004ec0e8` | `78 00 00 14` | b 0x004ec2c8 | `UNCONDITIONAL_JUMP`
<a id="insn-004ec0ec"></a> `004ec0ec` | `01 0b 40 f9` | ldr x1,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-004ec0f0"></a> `004ec0f0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec0f4"></a> `004ec0f4` | `67 3f fd 97` | bl 0x0043be90 | `UNCONDITIONAL_CALL`
<a id="insn-004ec0f8"></a> `004ec0f8` | `a0 a3 01 d1` | sub x0,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec0fc"></a> `004ec0fc` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-004ec100"></a> `004ec100` | `dc b7 1d 94` | bl 0x00c5a070 | `UNCONDITIONAL_CALL`
<a id="insn-004ec104"></a> `004ec104` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004ec108"></a> `004ec108` | `68 00 00 36` | tbz w8,#0x0,0x004ec114 | `CONDITIONAL_JUMP`
<a id="insn-004ec10c"></a> `004ec10c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ec110"></a> `004ec110` | `34 b4 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec114"></a> `004ec114` | `a8 03 5b 38` | ldurb w8,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-004ec118"></a> `004ec118` | `a9 83 5b f8` | ldur x9,[x29, #-0x48] | `FALL_THROUGH`
<a id="insn-004ec11c"></a> `004ec11c` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec120"></a> `004ec120` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec124"></a> `004ec124` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ec128"></a> `004ec128` | `3f 31 00 f1` | cmp x9,#0xc | `FALL_THROUGH`
<a id="insn-004ec12c"></a> `004ec12c` | `e1 1a 00 54` | b.ne 0x004ec488 | `CONDITIONAL_JUMP`
<a id="insn-004ec130"></a> `004ec130` | `a9 03 5c f8` | ldur x9,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-004ec134"></a> `004ec134` | `aa a3 01 d1` | sub x10,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec138"></a> `004ec138` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec13c"></a> `004ec13c` | `4a 65 00 91` | add x10,x10,#0x19 | `FALL_THROUGH`
<a id="insn-004ec140"></a> `004ec140` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ec144"></a> `004ec144` | `0a 4a 88 d2` | mov x10,#0x4250 | `FALL_THROUGH`
<a id="insn-004ec148"></a> `004ec148` | `aa a8 a5 f2` | movk x10,#0x2d45, LSL #16 | `FALL_THROUGH`
<a id="insn-004ec14c"></a> `004ec14c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-004ec150"></a> `004ec150` | `08 09 40 b9` | ldr w8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-004ec154"></a> `004ec154` | `0a 6a c9 f2` | movk x10,#0x4b50, LSL #32 | `FALL_THROUGH`
<a id="insn-004ec158"></a> `004ec158` | `6a 68 ea f2` | movk x10,#0x5343, LSL #48 | `FALL_THROUGH`
<a id="insn-004ec15c"></a> `004ec15c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-004ec160"></a> `004ec160` | `a9 c6 8e 52` | mov w9,#0x7635 | `FALL_THROUGH`
<a id="insn-004ec164"></a> `004ec164` | `49 06 a6 72` | movk w9,#0x3032, LSL #16 | `FALL_THROUGH`
<a id="insn-004ec168"></a> `004ec168` | `00 01 49 7a` | ccmp w8,w9,#0x0,eq | `FALL_THROUGH`
<a id="insn-004ec16c"></a> `004ec16c` | `e1 18 00 54` | b.ne 0x004ec488 | `CONDITIONAL_JUMP`
<a id="insn-004ec170"></a> `004ec170` | `a9 a3 7c a9` | ldp x9,x8,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-004ec174"></a> `004ec174` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-004ec178"></a> `004ec178` | `1f c1 00 f1` | cmp x8,#0x30 | `FALL_THROUGH`
<a id="insn-004ec17c"></a> `004ec17c` | `61 18 00 54` | b.ne 0x004ec488 | `CONDITIONAL_JUMP`
<a id="insn-004ec180"></a> `004ec180` | `a8 03 02 d1` | sub x8,x29,#0x80 | `FALL_THROUGH`
<a id="insn-004ec184"></a> `004ec184` | `a0 a3 01 d1` | sub x0,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec188"></a> `004ec188` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-004ec18c"></a> `004ec18c` | `4d b7 1d 94` | bl 0x00c59ec0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec190"></a> `004ec190` | `e8 23 02 91` | add x8,sp,#0x88 | `FALL_THROUGH`
<a id="insn-004ec194"></a> `004ec194` | `a0 a3 01 d1` | sub x0,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec198"></a> `004ec198` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-004ec19c"></a> `004ec19c` | `49 b7 1d 94` | bl 0x00c59ec0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec1a0"></a> `004ec1a0` | `a0 03 d8 3c` | ldur q0,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-004ec1a4"></a> `004ec1a4` | `a8 03 59 f8` | ldur x8,[x29, #-0x70] | `FALL_THROUGH`
<a id="insn-004ec1a8"></a> `004ec1a8` | `e1 83 c8 3c` | ldur q1,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-004ec1ac"></a> `004ec1ac` | `e9 4f 40 f9` | ldr x9,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-004ec1b0"></a> `004ec1b0` | `b8 03 5e f8` | ldur x24,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004ec1b4"></a> `004ec1b4` | `e0 17 80 3d` | str q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004ec1b8"></a> `004ec1b8` | `e8 33 00 f9` | str x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004ec1bc"></a> `004ec1bc` | `e1 83 86 3c` | stur q1,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-004ec1c0"></a> `004ec1c0` | `e9 3f 00 f9` | str x9,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-004ec1c4"></a> `004ec1c4` | `58 02 00 b4` | cbz x24,0x004ec20c | `CONDITIONAL_JUMP`
<a id="insn-004ec1c8"></a> `004ec1c8` | `a8 83 5e f8` | ldur x8,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-004ec1cc"></a> `004ec1cc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-004ec1d0"></a> `004ec1d0` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-004ec1d4"></a> `004ec1d4` | `80 01 00 54` | b.eq 0x004ec204 | `CONDITIONAL_JUMP`
<a id="insn-004ec1d8"></a> `004ec1d8` | `fa 03 08 aa` | mov x26,x8 | `FALL_THROUGH`
<a id="insn-004ec1dc"></a> `004ec1dc` | `04 00 00 14` | b 0x004ec1ec | `UNCONDITIONAL_JUMP`
<a id="insn-004ec1e0"></a> `004ec1e0` | `5f 03 18 eb` | cmp x26,x24 | `FALL_THROUGH`
<a id="insn-004ec1e4"></a> `004ec1e4` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-004ec1e8"></a> `004ec1e8` | `c0 00 00 54` | b.eq 0x004ec200 | `CONDITIONAL_JUMP`
<a id="insn-004ec1ec"></a> `004ec1ec` | `49 8f 5e 38` | ldrb w9,[x26, #-0x18]! | `FALL_THROUGH`
<a id="insn-004ec1f0"></a> `004ec1f0` | `89 ff 07 36` | tbz w9,#0x0,0x004ec1e0 | `CONDITIONAL_JUMP`
<a id="insn-004ec1f4"></a> `004ec1f4` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-004ec1f8"></a> `004ec1f8` | `fa b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec1fc"></a> `004ec1fc` | `f9 ff ff 17` | b 0x004ec1e0 | `UNCONDITIONAL_JUMP`
<a id="insn-004ec200"></a> `004ec200` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004ec204"></a> `004ec204` | `b8 83 1e f8` | stur x24,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-004ec208"></a> `004ec208` | `f6 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec20c"></a> `004ec20c` | `b8 83 5c f8` | ldur x24,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-004ec210"></a> `004ec210` | `58 02 00 b4` | cbz x24,0x004ec258 | `CONDITIONAL_JUMP`
<a id="insn-004ec214"></a> `004ec214` | `a8 03 5d f8` | ldur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004ec218"></a> `004ec218` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-004ec21c"></a> `004ec21c` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-004ec220"></a> `004ec220` | `80 01 00 54` | b.eq 0x004ec250 | `CONDITIONAL_JUMP`
<a id="insn-004ec224"></a> `004ec224` | `fa 03 08 aa` | mov x26,x8 | `FALL_THROUGH`
<a id="insn-004ec228"></a> `004ec228` | `04 00 00 14` | b 0x004ec238 | `UNCONDITIONAL_JUMP`
<a id="insn-004ec22c"></a> `004ec22c` | `5f 03 18 eb` | cmp x26,x24 | `FALL_THROUGH`
<a id="insn-004ec230"></a> `004ec230` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-004ec234"></a> `004ec234` | `c0 00 00 54` | b.eq 0x004ec24c | `CONDITIONAL_JUMP`
<a id="insn-004ec238"></a> `004ec238` | `49 8f 5e 38` | ldrb w9,[x26, #-0x18]! | `FALL_THROUGH`
<a id="insn-004ec23c"></a> `004ec23c` | `89 ff 07 36` | tbz w9,#0x0,0x004ec22c | `CONDITIONAL_JUMP`
<a id="insn-004ec240"></a> `004ec240` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-004ec244"></a> `004ec244` | `e7 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec248"></a> `004ec248` | `f9 ff ff 17` | b 0x004ec22c | `UNCONDITIONAL_JUMP`
<a id="insn-004ec24c"></a> `004ec24c` | `a0 83 5c f8` | ldur x0,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-004ec250"></a> `004ec250` | `b8 03 1d f8` | stur x24,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004ec254"></a> `004ec254` | `e3 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec258"></a> `004ec258` | `a8 03 5b 38` | ldurb w8,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-004ec25c"></a> `004ec25c` | `68 00 00 36` | tbz w8,#0x0,0x004ec268 | `CONDITIONAL_JUMP`
<a id="insn-004ec260"></a> `004ec260` | `a0 03 5c f8` | ldur x0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-004ec264"></a> `004ec264` | `df b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec268"></a> `004ec268` | `a8 83 59 38` | ldurb w8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-004ec26c"></a> `004ec26c` | `e8 02 00 36` | tbz w8,#0x0,0x004ec2c8 | `CONDITIONAL_JUMP`
<a id="insn-004ec270"></a> `004ec270` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-004ec274"></a> `004ec274` | `db b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec278"></a> `004ec278` | `14 00 00 14` | b 0x004ec2c8 | `UNCONDITIONAL_JUMP`
<a id="insn-004ec27c"></a> `004ec27c` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-004ec280"></a> `004ec280` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ec284"></a> `004ec284` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-004ec288"></a> `004ec288` | `28 15 88 9a` | csinc x8,x9,x8,ne | `FALL_THROUGH`
<a id="insn-004ec28c"></a> `004ec28c` | `a9 69 8c d2` | mov x9,#0x634d | `FALL_THROUGH`
<a id="insn-004ec290"></a> `004ec290` | `a9 88 ad f2` | movk x9,#0x6c45, LSL #16 | `FALL_THROUGH`
<a id="insn-004ec294"></a> `004ec294` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-004ec298"></a> `004ec298` | `29 ad cc f2` | movk x9,#0x6569, LSL #32 | `FALL_THROUGH`
<a id="insn-004ec29c"></a> `004ec29c` | `69 ac ec f2` | movk x9,#0x6563, LSL #48 | `FALL_THROUGH`
<a id="insn-004ec2a0"></a> `004ec2a0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004ec2a4"></a> `004ec2a4` | `21 f1 ff 54` | b.ne 0x004ec0c8 | `CONDITIONAL_JUMP`
<a id="insn-004ec2a8"></a> `004ec2a8` | `e8 ed ff f0` | adrp x8,0x2ab000 | `FALL_THROUGH`
<a id="insn-004ec2ac"></a> `004ec2ac` | `08 cd 0e 91` | add x8,x8,#0x3b3 | `FALL_THROUGH`
<a id="insn-004ec2b0"></a> `004ec2b0` | `69 ee ff f0` | adrp x9,0x2bb000 | `FALL_THROUGH`
<a id="insn-004ec2b4"></a> `004ec2b4` | `29 41 0b 91` | add x9,x9,#0x2d0 | `FALL_THROUGH`
<a id="insn-004ec2b8"></a> `004ec2b8` | `a8 a7 39 a9` | stp x8,x9,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-004ec2bc"></a> `004ec2bc` | `e0 43 01 91` | add x0,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004ec2c0"></a> `004ec2c0` | `a1 a3 01 d1` | sub x1,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec2c4"></a> `004ec2c4` | `62 2a 01 94` | bl 0x00536c4c | `UNCONDITIONAL_CALL`
<a id="insn-004ec2c8"></a> `004ec2c8` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-004ec2cc"></a> `004ec2cc` | `68 00 00 36` | tbz w8,#0x0,0x004ec2d8 | `CONDITIONAL_JUMP`
<a id="insn-004ec2d0"></a> `004ec2d0` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-004ec2d4"></a> `004ec2d4` | `c3 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec2d8"></a> `004ec2d8` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004ec2dc"></a> `004ec2dc` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-004ec2e0"></a> `004ec2e0` | `8c b9 1d 94` | bl 0x00c5a910 | `UNCONDITIONAL_CALL`
<a id="insn-004ec2e4"></a> `004ec2e4` | `e9 43 01 91` | add x9,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004ec2e8"></a> `004ec2e8` | `b6 03 18 f8` | stur x22,[x29, #-0x80] | `FALL_THROUGH`
<a id="insn-004ec2ec"></a> `004ec2ec` | `a8 a3 01 d1` | sub x8,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec2f0"></a> `004ec2f0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec2f4"></a> `004ec2f4` | `a2 03 02 d1` | sub x2,x29,#0x80 | `FALL_THROUGH`
<a id="insn-004ec2f8"></a> `004ec2f8` | `e4 43 01 91` | add x4,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004ec2fc"></a> `004ec2fc` | `25 61 00 91` | add x5,x9,#0x18 | `FALL_THROUGH`
<a id="insn-004ec300"></a> `004ec300` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-004ec304"></a> `004ec304` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-004ec308"></a> `004ec308` | `e6 03 14 aa` | mov x6,x20 | `FALL_THROUGH`
<a id="insn-004ec30c"></a> `004ec30c` | `2e d9 ff 97` | bl 0x004e27c4 | `UNCONDITIONAL_CALL`
<a id="insn-004ec310"></a> `004ec310` | `f4 03 40 f9` | ldr x20,[sp] | `FALL_THROUGH`
<a id="insn-004ec314"></a> `004ec314` | `f5 3b 00 90` | adrp x21,0xc68000 | `FALL_THROUGH`
<a id="insn-004ec318"></a> `004ec318` | `54 01 00 b4` | cbz x20,0x004ec340 | `CONDITIONAL_JUMP`
<a id="insn-004ec31c"></a> `004ec31c` | `f4 07 00 f9` | str x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004ec320"></a> `004ec320` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ec324"></a> `004ec324` | `a9 36 45 f9` | ldr x9,[x21, #0xa68] | `FALL_THROUGH`
<a id="insn-004ec328"></a> `004ec328` | `02 01 14 cb` | sub x2,x8,x20 | `FALL_THROUGH`
<a id="insn-004ec32c"></a> `004ec32c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ec330"></a> `004ec330` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-004ec334"></a> `004ec334` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004ec338"></a> `004ec338` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ec33c"></a> `004ec33c` | `95 b5 1d 94` | bl 0x00c59990 | `UNCONDITIONAL_CALL`
<a id="insn-004ec340"></a> `004ec340` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-004ec344"></a> `004ec344` | `e0 83 00 ad` | stp q0,q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ec348"></a> `004ec348` | `e0 03 80 3d` | str q0,[sp] | `FALL_THROUGH`
<a id="insn-004ec34c"></a> `004ec34c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec350"></a> `004ec350` | `01 02 80 52` | mov w1,#0x10 | `FALL_THROUGH`
<a id="insn-004ec354"></a> `004ec354` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-004ec358"></a> `004ec358` | `a2 b5 1d 94` | bl 0x00c599e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec35c"></a> `004ec35c` | `a8 83 59 f8` | ldur x8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-004ec360"></a> `004ec360` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-004ec364"></a> `004ec364` | `a0 a3 01 d1` | sub x0,x29,#0x68 | `FALL_THROUGH`
<a id="insn-004ec368"></a> `004ec368` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-004ec36c"></a> `004ec36c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004ec370"></a> `004ec370` | `a3 a3 7d a9` | ldp x3,x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-004ec374"></a> `004ec374` | `04 01 03 cb` | sub x4,x8,x3 | `FALL_THROUGH`
<a id="insn-004ec378"></a> `004ec378` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec37c"></a> `004ec37c` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-004ec380"></a> `004ec380` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-004ec384"></a> `004ec384` | `f3 b5 1d 94` | bl 0x00c59b50 | `UNCONDITIONAL_CALL`
<a id="insn-004ec388"></a> `004ec388` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec38c"></a> `004ec38c` | `9d b5 1d 94` | bl 0x00c59a00 | `UNCONDITIONAL_CALL`
<a id="insn-004ec390"></a> `004ec390` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004ec394"></a> `004ec394` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-004ec398"></a> `004ec398` | `62 eb fe 97` | bl 0x004a7120 | `UNCONDITIONAL_CALL`
<a id="insn-004ec39c"></a> `004ec39c` | `f4 0f 40 f9` | ldr x20,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004ec3a0"></a> `004ec3a0` | `f4 01 00 b4` | cbz x20,0x004ec3dc | `CONDITIONAL_JUMP`
<a id="insn-004ec3a4"></a> `004ec3a4` | `f3 13 40 f9` | ldr x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ec3a8"></a> `004ec3a8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ec3ac"></a> `004ec3ac` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-004ec3b0"></a> `004ec3b0` | `20 01 00 54` | b.eq 0x004ec3d4 | `CONDITIONAL_JUMP`
<a id="insn-004ec3b4"></a> `004ec3b4` | `f6 03 00 91` | mov x22,sp | `FALL_THROUGH`
<a id="insn-004ec3b8"></a> `004ec3b8` | `73 e2 00 d1` | sub x19,x19,#0x38 | `FALL_THROUGH`
<a id="insn-004ec3bc"></a> `004ec3bc` | `c0 a2 00 91` | add x0,x22,#0x28 | `FALL_THROUGH`
<a id="insn-004ec3c0"></a> `004ec3c0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-004ec3c4"></a> `004ec3c4` | `cb 26 01 94` | bl 0x00535ef0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec3c8"></a> `004ec3c8` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-004ec3cc"></a> `004ec3cc` | `61 ff ff 54` | b.ne 0x004ec3b8 | `CONDITIONAL_JUMP`
<a id="insn-004ec3d0"></a> `004ec3d0` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004ec3d4"></a> `004ec3d4` | `f4 13 00 f9` | str x20,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ec3d8"></a> `004ec3d8` | `82 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec3dc"></a> `004ec3dc` | `f3 03 40 f9` | ldr x19,[sp] | `FALL_THROUGH`
<a id="insn-004ec3e0"></a> `004ec3e0` | `53 01 00 b4` | cbz x19,0x004ec408 | `CONDITIONAL_JUMP`
<a id="insn-004ec3e4"></a> `004ec3e4` | `f3 07 00 f9` | str x19,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004ec3e8"></a> `004ec3e8` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ec3ec"></a> `004ec3ec` | `a9 36 45 f9` | ldr x9,[x21, #0xa68] | `FALL_THROUGH`
<a id="insn-004ec3f0"></a> `004ec3f0` | `02 01 13 cb` | sub x2,x8,x19 | `FALL_THROUGH`
<a id="insn-004ec3f4"></a> `004ec3f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ec3f8"></a> `004ec3f8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-004ec3fc"></a> `004ec3fc` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004ec400"></a> `004ec400` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ec404"></a> `004ec404` | `63 b5 1d 94` | bl 0x00c59990 | `UNCONDITIONAL_CALL`
<a id="insn-004ec408"></a> `004ec408` | `a0 83 5d f8` | ldur x0,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-004ec40c"></a> `004ec40c` | `60 00 00 b4` | cbz x0,0x004ec418 | `CONDITIONAL_JUMP`
<a id="insn-004ec410"></a> `004ec410` | `a0 03 1e f8` | stur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004ec414"></a> `004ec414` | `73 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec418"></a> `004ec418` | `a0 03 5c f8` | ldur x0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-004ec41c"></a> `004ec41c` | `60 00 00 b4` | cbz x0,0x004ec428 | `CONDITIONAL_JUMP`
<a id="insn-004ec420"></a> `004ec420` | `a0 83 1c f8` | stur x0,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-004ec424"></a> `004ec424` | `6f b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec428"></a> `004ec428` | `a0 83 5a f8` | ldur x0,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-004ec42c"></a> `004ec42c` | `60 00 00 b4` | cbz x0,0x004ec438 | `CONDITIONAL_JUMP`
<a id="insn-004ec430"></a> `004ec430` | `a0 03 1b f8` | stur x0,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-004ec434"></a> `004ec434` | `6b b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec438"></a> `004ec438` | `e8 a3 41 39` | ldrb w8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-004ec43c"></a> `004ec43c` | `68 00 00 36` | tbz w8,#0x0,0x004ec448 | `CONDITIONAL_JUMP`
<a id="insn-004ec440"></a> `004ec440` | `e0 3f 40 f9` | ldr x0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-004ec444"></a> `004ec444` | `67 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec448"></a> `004ec448` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004ec44c"></a> `004ec44c` | `68 00 00 36` | tbz w8,#0x0,0x004ec458 | `CONDITIONAL_JUMP`
<a id="insn-004ec450"></a> `004ec450` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004ec454"></a> `004ec454` | `63 b3 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec458"></a> `004ec458` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004ec45c"></a> `004ec45c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004ec460"></a> `004ec460` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004ec464"></a> `004ec464` | `01 0b 00 54` | b.ne 0x004ec5c4 | `CONDITIONAL_JUMP`
<a id="insn-004ec468"></a> `004ec468` | `f4 4f 57 a9` | ldp x20,x19,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-004ec46c"></a> `004ec46c` | `fc 9b 40 f9` | ldr x28,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-004ec470"></a> `004ec470` | `f6 57 56 a9` | ldp x22,x21,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-004ec474"></a> `004ec474` | `f8 5f 55 a9` | ldp x24,x23,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-004ec478"></a> `004ec478` | `fa 67 54 a9` | ldp x26,x25,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-004ec47c"></a> `004ec47c` | `fd 7b 52 a9` | ldp x29,x30,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-004ec480"></a> `004ec480` | `ff 03 06 91` | add sp,sp,#0x180 | `FALL_THROUGH`
<a id="insn-004ec484"></a> `004ec484` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004ec488"></a> `004ec488` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-004ec48c"></a> `004ec48c` | `65 b3 1d 94` | bl 0x00c59220 | `UNCONDITIONAL_CALL`
<a id="insn-004ec490"></a> `004ec490` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-004ec494"></a> `004ec494` | `80 ee ff 90` | adrp x0,0x2bc000 | `FALL_THROUGH`
<a id="insn-004ec498"></a> `004ec498` | `00 04 1b 91` | add x0,x0,#0x6c1 | `FALL_THROUGH`
<a id="insn-004ec49c"></a> `004ec49c` | `a8 03 02 d1` | sub x8,x29,#0x80 | `FALL_THROUGH`
<a id="insn-004ec4a0"></a> `004ec4a0` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-004ec4a4"></a> `004ec4a4` | `cf b3 1d 94` | bl 0x00c593e0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec4a8"></a> `004ec4a8` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-004ec4ac"></a> `004ec4ac` | `a1 03 02 d1` | sub x1,x29,#0x80 | `FALL_THROUGH`
<a id="insn-004ec4b0"></a> `004ec4b0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ec4b4"></a> `004ec4b4` | `8f b5 1d 94` | bl 0x00c59af0 | `UNCONDITIONAL_CALL`
<a id="insn-004ec4b8"></a> `004ec4b8` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004ec4bc"></a> `004ec4bc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004ec4c0"></a> `004ec4c0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004ec4c4"></a> `004ec4c4` | `01 08 00 54` | b.ne 0x004ec5c4 | `CONDITIONAL_JUMP`
<a id="insn-004ec4c8"></a> `004ec4c8` | `81 3d 00 90` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-004ec4cc"></a> `004ec4cc` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-004ec4d0"></a> `004ec4d0` | `42 b8 24 10` | adr x2,0x535bd8 | `FALL_THROUGH`
<a id="insn-004ec4d4"></a> `004ec4d4` | `21 5c 40 f9` | ldr x1,[x1, #0xb8] | `FALL_THROUGH`
<a id="insn-004ec4d8"></a> `004ec4d8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ec4dc"></a> `004ec4dc` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-004ec4e0"></a> `004ec4e0` | `58 b3 1d 94` | bl 0x00c59240 | `CALL_TERMINATOR`
<a id="insn-004ec5c4"></a> `004ec5c4` | `13 b3 1d 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ebfdc`](#insn-004ebfdc) 範囲 `[['004ebfdc', '004ec053']]`
  - `CONDITIONAL_JUMP` [`004ec050`](#insn-004ec050) → [`004ec06c`](#insn-004ec06c)
  - `FALL_THROUGH` [`004ec050`](#insn-004ec050) → [`004ec054`](#insn-004ec054)
- ブロック [`004ec054`](#insn-004ec054) 範囲 `[['004ec054', '004ec057']]`
  - `CONDITIONAL_JUMP` [`004ec054`](#insn-004ec054) → [`004ec0ec`](#insn-004ec0ec)
  - `FALL_THROUGH` [`004ec054`](#insn-004ec054) → [`004ec058`](#insn-004ec058)
- ブロック [`004ec058`](#insn-004ec058) 範囲 `[['004ec058', '004ec06b']]`
  - `UNCONDITIONAL_JUMP` [`004ec068`](#insn-004ec068) → [`004ec0f8`](#insn-004ec0f8)
- ブロック [`004ec06c`](#insn-004ec06c) 範囲 `[['004ec06c', '004ec087']]`
  - `CONDITIONAL_JUMP` [`004ec084`](#insn-004ec084) → [`004ec27c`](#insn-004ec27c)
  - `FALL_THROUGH` [`004ec084`](#insn-004ec084) → [`004ec088`](#insn-004ec088)
- ブロック [`004ec088`](#insn-004ec088) 範囲 `[['004ec088', '004ec08f']]`
  - `CONDITIONAL_JUMP` [`004ec08c`](#insn-004ec08c) → [`004ec0c8`](#insn-004ec0c8)
  - `FALL_THROUGH` [`004ec08c`](#insn-004ec08c) → [`004ec090`](#insn-004ec090)
- ブロック [`004ec090`](#insn-004ec090) 範囲 `[['004ec090', '004ec0c7']]`
  - `CONDITIONAL_JUMP` [`004ec0c4`](#insn-004ec0c4) → [`004ec2a8`](#insn-004ec2a8)
  - `FALL_THROUGH` [`004ec0c4`](#insn-004ec0c4) → [`004ec0c8`](#insn-004ec0c8)
- ブロック [`004ec0c8`](#insn-004ec0c8) 範囲 `[['004ec0c8', '004ec0eb']]`
  - `UNCONDITIONAL_JUMP` [`004ec0e8`](#insn-004ec0e8) → [`004ec2c8`](#insn-004ec2c8)
- ブロック [`004ec0ec`](#insn-004ec0ec) 範囲 `[['004ec0ec', '004ec0f7']]`
  - `FALL_THROUGH` [`004ec0f4`](#insn-004ec0f4) → [`004ec0f8`](#insn-004ec0f8)
- ブロック [`004ec0f8`](#insn-004ec0f8) 範囲 `[['004ec0f8', '004ec10b']]`
  - `CONDITIONAL_JUMP` [`004ec108`](#insn-004ec108) → [`004ec114`](#insn-004ec114)
  - `FALL_THROUGH` [`004ec108`](#insn-004ec108) → [`004ec10c`](#insn-004ec10c)
- ブロック [`004ec10c`](#insn-004ec10c) 範囲 `[['004ec10c', '004ec113']]`
  - `FALL_THROUGH` [`004ec110`](#insn-004ec110) → [`004ec114`](#insn-004ec114)
- ブロック [`004ec114`](#insn-004ec114) 範囲 `[['004ec114', '004ec12f']]`
  - `CONDITIONAL_JUMP` [`004ec12c`](#insn-004ec12c) → [`004ec488`](#insn-004ec488)
  - `FALL_THROUGH` [`004ec12c`](#insn-004ec12c) → [`004ec130`](#insn-004ec130)
- ブロック [`004ec130`](#insn-004ec130) 範囲 `[['004ec130', '004ec16f']]`
  - `CONDITIONAL_JUMP` [`004ec16c`](#insn-004ec16c) → [`004ec488`](#insn-004ec488)
  - `FALL_THROUGH` [`004ec16c`](#insn-004ec16c) → [`004ec170`](#insn-004ec170)
- ブロック [`004ec170`](#insn-004ec170) 範囲 `[['004ec170', '004ec17f']]`
  - `CONDITIONAL_JUMP` [`004ec17c`](#insn-004ec17c) → [`004ec488`](#insn-004ec488)
  - `FALL_THROUGH` [`004ec17c`](#insn-004ec17c) → [`004ec180`](#insn-004ec180)
- ブロック [`004ec180`](#insn-004ec180) 範囲 `[['004ec180', '004ec1c7']]`
  - `CONDITIONAL_JUMP` [`004ec1c4`](#insn-004ec1c4) → [`004ec20c`](#insn-004ec20c)
  - `FALL_THROUGH` [`004ec1c4`](#insn-004ec1c4) → [`004ec1c8`](#insn-004ec1c8)
- ブロック [`004ec1c8`](#insn-004ec1c8) 範囲 `[['004ec1c8', '004ec1d7']]`
  - `CONDITIONAL_JUMP` [`004ec1d4`](#insn-004ec1d4) → [`004ec204`](#insn-004ec204)
  - `FALL_THROUGH` [`004ec1d4`](#insn-004ec1d4) → [`004ec1d8`](#insn-004ec1d8)
- ブロック [`004ec1d8`](#insn-004ec1d8) 範囲 `[['004ec1d8', '004ec1df']]`
  - `UNCONDITIONAL_JUMP` [`004ec1dc`](#insn-004ec1dc) → [`004ec1ec`](#insn-004ec1ec)
- ブロック [`004ec1e0`](#insn-004ec1e0) 範囲 `[['004ec1e0', '004ec1eb']]`
  - `CONDITIONAL_JUMP` [`004ec1e8`](#insn-004ec1e8) → [`004ec200`](#insn-004ec200)
  - `FALL_THROUGH` [`004ec1e8`](#insn-004ec1e8) → [`004ec1ec`](#insn-004ec1ec)
- ブロック [`004ec1ec`](#insn-004ec1ec) 範囲 `[['004ec1ec', '004ec1f3']]`
  - `CONDITIONAL_JUMP` [`004ec1f0`](#insn-004ec1f0) → [`004ec1e0`](#insn-004ec1e0)
  - `FALL_THROUGH` [`004ec1f0`](#insn-004ec1f0) → [`004ec1f4`](#insn-004ec1f4)
- ブロック [`004ec1f4`](#insn-004ec1f4) 範囲 `[['004ec1f4', '004ec1ff']]`
  - `UNCONDITIONAL_JUMP` [`004ec1fc`](#insn-004ec1fc) → [`004ec1e0`](#insn-004ec1e0)
- ブロック [`004ec200`](#insn-004ec200) 範囲 `[['004ec200', '004ec203']]`
  - `FALL_THROUGH` [`004ec200`](#insn-004ec200) → [`004ec204`](#insn-004ec204)
- ブロック [`004ec204`](#insn-004ec204) 範囲 `[['004ec204', '004ec20b']]`
  - `FALL_THROUGH` [`004ec208`](#insn-004ec208) → [`004ec20c`](#insn-004ec20c)
- ブロック [`004ec20c`](#insn-004ec20c) 範囲 `[['004ec20c', '004ec213']]`
  - `CONDITIONAL_JUMP` [`004ec210`](#insn-004ec210) → [`004ec258`](#insn-004ec258)
  - `FALL_THROUGH` [`004ec210`](#insn-004ec210) → [`004ec214`](#insn-004ec214)
- ブロック [`004ec214`](#insn-004ec214) 範囲 `[['004ec214', '004ec223']]`
  - `CONDITIONAL_JUMP` [`004ec220`](#insn-004ec220) → [`004ec250`](#insn-004ec250)
  - `FALL_THROUGH` [`004ec220`](#insn-004ec220) → [`004ec224`](#insn-004ec224)
- ブロック [`004ec224`](#insn-004ec224) 範囲 `[['004ec224', '004ec22b']]`
  - `UNCONDITIONAL_JUMP` [`004ec228`](#insn-004ec228) → [`004ec238`](#insn-004ec238)
- ブロック [`004ec22c`](#insn-004ec22c) 範囲 `[['004ec22c', '004ec237']]`
  - `CONDITIONAL_JUMP` [`004ec234`](#insn-004ec234) → [`004ec24c`](#insn-004ec24c)
  - `FALL_THROUGH` [`004ec234`](#insn-004ec234) → [`004ec238`](#insn-004ec238)
- ブロック [`004ec238`](#insn-004ec238) 範囲 `[['004ec238', '004ec23f']]`
  - `CONDITIONAL_JUMP` [`004ec23c`](#insn-004ec23c) → [`004ec22c`](#insn-004ec22c)
  - `FALL_THROUGH` [`004ec23c`](#insn-004ec23c) → [`004ec240`](#insn-004ec240)
- ブロック [`004ec240`](#insn-004ec240) 範囲 `[['004ec240', '004ec24b']]`
  - `UNCONDITIONAL_JUMP` [`004ec248`](#insn-004ec248) → [`004ec22c`](#insn-004ec22c)
- ブロック [`004ec24c`](#insn-004ec24c) 範囲 `[['004ec24c', '004ec24f']]`
  - `FALL_THROUGH` [`004ec24c`](#insn-004ec24c) → [`004ec250`](#insn-004ec250)
- ブロック [`004ec250`](#insn-004ec250) 範囲 `[['004ec250', '004ec257']]`
  - `FALL_THROUGH` [`004ec254`](#insn-004ec254) → [`004ec258`](#insn-004ec258)
- ブロック [`004ec258`](#insn-004ec258) 範囲 `[['004ec258', '004ec25f']]`
  - `CONDITIONAL_JUMP` [`004ec25c`](#insn-004ec25c) → [`004ec268`](#insn-004ec268)
  - `FALL_THROUGH` [`004ec25c`](#insn-004ec25c) → [`004ec260`](#insn-004ec260)
- ブロック [`004ec260`](#insn-004ec260) 範囲 `[['004ec260', '004ec267']]`
  - `FALL_THROUGH` [`004ec264`](#insn-004ec264) → [`004ec268`](#insn-004ec268)
- ブロック [`004ec268`](#insn-004ec268) 範囲 `[['004ec268', '004ec26f']]`
  - `CONDITIONAL_JUMP` [`004ec26c`](#insn-004ec26c) → [`004ec2c8`](#insn-004ec2c8)
  - `FALL_THROUGH` [`004ec26c`](#insn-004ec26c) → [`004ec270`](#insn-004ec270)
- ブロック [`004ec270`](#insn-004ec270) 範囲 `[['004ec270', '004ec27b']]`
  - `UNCONDITIONAL_JUMP` [`004ec278`](#insn-004ec278) → [`004ec2c8`](#insn-004ec2c8)
- ブロック [`004ec27c`](#insn-004ec27c) 範囲 `[['004ec27c', '004ec2a7']]`
  - `CONDITIONAL_JUMP` [`004ec2a4`](#insn-004ec2a4) → [`004ec0c8`](#insn-004ec0c8)
  - `FALL_THROUGH` [`004ec2a4`](#insn-004ec2a4) → [`004ec2a8`](#insn-004ec2a8)
- ブロック [`004ec2a8`](#insn-004ec2a8) 範囲 `[['004ec2a8', '004ec2c7']]`
  - `FALL_THROUGH` [`004ec2c4`](#insn-004ec2c4) → [`004ec2c8`](#insn-004ec2c8)
- ブロック [`004ec2c8`](#insn-004ec2c8) 範囲 `[['004ec2c8', '004ec2cf']]`
  - `CONDITIONAL_JUMP` [`004ec2cc`](#insn-004ec2cc) → [`004ec2d8`](#insn-004ec2d8)
  - `FALL_THROUGH` [`004ec2cc`](#insn-004ec2cc) → [`004ec2d0`](#insn-004ec2d0)
- ブロック [`004ec2d0`](#insn-004ec2d0) 範囲 `[['004ec2d0', '004ec2d7']]`
  - `FALL_THROUGH` [`004ec2d4`](#insn-004ec2d4) → [`004ec2d8`](#insn-004ec2d8)
- ブロック [`004ec2d8`](#insn-004ec2d8) 範囲 `[['004ec2d8', '004ec31b']]`
  - `CONDITIONAL_JUMP` [`004ec318`](#insn-004ec318) → [`004ec340`](#insn-004ec340)
  - `FALL_THROUGH` [`004ec318`](#insn-004ec318) → [`004ec31c`](#insn-004ec31c)
- ブロック [`004ec31c`](#insn-004ec31c) 範囲 `[['004ec31c', '004ec33f']]`
  - `FALL_THROUGH` [`004ec33c`](#insn-004ec33c) → [`004ec340`](#insn-004ec340)
- ブロック [`004ec340`](#insn-004ec340) 範囲 `[['004ec340', '004ec3a3']]`
  - `CONDITIONAL_JUMP` [`004ec3a0`](#insn-004ec3a0) → [`004ec3dc`](#insn-004ec3dc)
  - `FALL_THROUGH` [`004ec3a0`](#insn-004ec3a0) → [`004ec3a4`](#insn-004ec3a4)
- ブロック [`004ec3a4`](#insn-004ec3a4) 範囲 `[['004ec3a4', '004ec3b3']]`
  - `CONDITIONAL_JUMP` [`004ec3b0`](#insn-004ec3b0) → [`004ec3d4`](#insn-004ec3d4)
  - `FALL_THROUGH` [`004ec3b0`](#insn-004ec3b0) → [`004ec3b4`](#insn-004ec3b4)
- ブロック [`004ec3b4`](#insn-004ec3b4) 範囲 `[['004ec3b4', '004ec3b7']]`
  - `FALL_THROUGH` [`004ec3b4`](#insn-004ec3b4) → [`004ec3b8`](#insn-004ec3b8)
- ブロック [`004ec3b8`](#insn-004ec3b8) 範囲 `[['004ec3b8', '004ec3cf']]`
  - `CONDITIONAL_JUMP` [`004ec3cc`](#insn-004ec3cc) → [`004ec3b8`](#insn-004ec3b8)
  - `FALL_THROUGH` [`004ec3cc`](#insn-004ec3cc) → [`004ec3d0`](#insn-004ec3d0)
- ブロック [`004ec3d0`](#insn-004ec3d0) 範囲 `[['004ec3d0', '004ec3d3']]`
  - `FALL_THROUGH` [`004ec3d0`](#insn-004ec3d0) → [`004ec3d4`](#insn-004ec3d4)
- ブロック [`004ec3d4`](#insn-004ec3d4) 範囲 `[['004ec3d4', '004ec3db']]`
  - `FALL_THROUGH` [`004ec3d8`](#insn-004ec3d8) → [`004ec3dc`](#insn-004ec3dc)
- ブロック [`004ec3dc`](#insn-004ec3dc) 範囲 `[['004ec3dc', '004ec3e3']]`
  - `CONDITIONAL_JUMP` [`004ec3e0`](#insn-004ec3e0) → [`004ec408`](#insn-004ec408)
  - `FALL_THROUGH` [`004ec3e0`](#insn-004ec3e0) → [`004ec3e4`](#insn-004ec3e4)
- ブロック [`004ec3e4`](#insn-004ec3e4) 範囲 `[['004ec3e4', '004ec407']]`
  - `FALL_THROUGH` [`004ec404`](#insn-004ec404) → [`004ec408`](#insn-004ec408)
- ブロック [`004ec408`](#insn-004ec408) 範囲 `[['004ec408', '004ec40f']]`
  - `CONDITIONAL_JUMP` [`004ec40c`](#insn-004ec40c) → [`004ec418`](#insn-004ec418)
  - `FALL_THROUGH` [`004ec40c`](#insn-004ec40c) → [`004ec410`](#insn-004ec410)
- ブロック [`004ec410`](#insn-004ec410) 範囲 `[['004ec410', '004ec417']]`
  - `FALL_THROUGH` [`004ec414`](#insn-004ec414) → [`004ec418`](#insn-004ec418)
- ブロック [`004ec418`](#insn-004ec418) 範囲 `[['004ec418', '004ec41f']]`
  - `CONDITIONAL_JUMP` [`004ec41c`](#insn-004ec41c) → [`004ec428`](#insn-004ec428)
  - `FALL_THROUGH` [`004ec41c`](#insn-004ec41c) → [`004ec420`](#insn-004ec420)
- ブロック [`004ec420`](#insn-004ec420) 範囲 `[['004ec420', '004ec427']]`
  - `FALL_THROUGH` [`004ec424`](#insn-004ec424) → [`004ec428`](#insn-004ec428)
- ブロック [`004ec428`](#insn-004ec428) 範囲 `[['004ec428', '004ec42f']]`
  - `CONDITIONAL_JUMP` [`004ec42c`](#insn-004ec42c) → [`004ec438`](#insn-004ec438)
  - `FALL_THROUGH` [`004ec42c`](#insn-004ec42c) → [`004ec430`](#insn-004ec430)
- ブロック [`004ec430`](#insn-004ec430) 範囲 `[['004ec430', '004ec437']]`
  - `FALL_THROUGH` [`004ec434`](#insn-004ec434) → [`004ec438`](#insn-004ec438)
- ブロック [`004ec438`](#insn-004ec438) 範囲 `[['004ec438', '004ec43f']]`
  - `CONDITIONAL_JUMP` [`004ec43c`](#insn-004ec43c) → [`004ec448`](#insn-004ec448)
  - `FALL_THROUGH` [`004ec43c`](#insn-004ec43c) → [`004ec440`](#insn-004ec440)
- ブロック [`004ec440`](#insn-004ec440) 範囲 `[['004ec440', '004ec447']]`
  - `FALL_THROUGH` [`004ec444`](#insn-004ec444) → [`004ec448`](#insn-004ec448)
- ブロック [`004ec448`](#insn-004ec448) 範囲 `[['004ec448', '004ec44f']]`
  - `CONDITIONAL_JUMP` [`004ec44c`](#insn-004ec44c) → [`004ec458`](#insn-004ec458)
  - `FALL_THROUGH` [`004ec44c`](#insn-004ec44c) → [`004ec450`](#insn-004ec450)
- ブロック [`004ec450`](#insn-004ec450) 範囲 `[['004ec450', '004ec457']]`
  - `FALL_THROUGH` [`004ec454`](#insn-004ec454) → [`004ec458`](#insn-004ec458)
- ブロック [`004ec458`](#insn-004ec458) 範囲 `[['004ec458', '004ec467']]`
  - `CONDITIONAL_JUMP` [`004ec464`](#insn-004ec464) → [`004ec5c4`](#insn-004ec5c4)
  - `FALL_THROUGH` [`004ec464`](#insn-004ec464) → [`004ec468`](#insn-004ec468)
- ブロック [`004ec468`](#insn-004ec468) 範囲 `[['004ec468', '004ec487']]`
- ブロック [`004ec488`](#insn-004ec488) 範囲 `[['004ec488', '004ec4c7']]`
  - `CONDITIONAL_JUMP` [`004ec4c4`](#insn-004ec4c4) → [`004ec5c4`](#insn-004ec5c4)
  - `FALL_THROUGH` [`004ec4c4`](#insn-004ec4c4) → [`004ec4c8`](#insn-004ec4c8)
- ブロック [`004ec4c8`](#insn-004ec4c8) 範囲 `[['004ec4c8', '004ec4e3']]`
- ブロック [`004ec5c4`](#insn-004ec5c4) 範囲 `[['004ec5c4', '004ec5c7']]`

## 命令位置別の参照

- [`004ebfe0`](#insn-004ebfe0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ebfe4`](#insn-004ebfe4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ebfe8`](#insn-004ebfe8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ebfec`](#insn-004ebfec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ebff0`](#insn-004ebff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ebff4`](#insn-004ebff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec020`](#insn-004ec020) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec050`](#insn-004ec050) → [`004ec06c`](#insn-004ec06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec054`](#insn-004ec054) → [`004ec0ec`](#insn-004ec0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec060`](#insn-004ec060) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec064`](#insn-004ec064) → `Stack[-0x170]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec068`](#insn-004ec068) → [`004ec0f8`](#insn-004ec0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec06c`](#insn-004ec06c) → `Stack[-0x148]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec070`](#insn-004ec070) → `Stack[-0x140]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec084`](#insn-004ec084) → [`004ec27c`](#insn-004ec27c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec08c`](#insn-004ec08c) → [`004ec0c8`](#insn-004ec0c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec090`](#insn-004ec090) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0a8`](#insn-004ec0a8) → `Stack[-0x147]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0b0`](#insn-004ec0b0) → `Stack[-0x13f]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0c4`](#insn-004ec0c4) → [`004ec2a8`](#insn-004ec2a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0d8`](#insn-004ec0d8) → `002bed04`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004ec0d8`](#insn-004ec0d8) → `002a9b94`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004ec0d8`](#insn-004ec0d8) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0e4`](#insn-004ec0e4) → [`00536c4c`](../00536/00536c4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00536c4c` · 推定シンボル `None` · 推定型 `None`
- [`004ec0e8`](#insn-004ec0e8) → [`004ec2c8`](#insn-004ec2c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec0f4`](#insn-004ec0f4) → [`0043be90`](../0043b/0043be90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043be90` · 推定シンボル `None` · 推定型 `None`
- [`004ec100`](#insn-004ec100) → [`00c5a070`](../00c5a/00c5a070.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a070` · 推定シンボル `None` · 推定型 `None`
- [`004ec104`](#insn-004ec104) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec108`](#insn-004ec108) → [`004ec114`](#insn-004ec114) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec10c`](#insn-004ec10c) → `Stack[-0x170]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec110`](#insn-004ec110) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec114`](#insn-004ec114) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec118`](#insn-004ec118) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec12c`](#insn-004ec12c) → [`004ec488`](#insn-004ec488) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec130`](#insn-004ec130) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec14c`](#insn-004ec14c) → `Stack[-0xaf]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec150`](#insn-004ec150) → `Stack[-0xa7]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec16c`](#insn-004ec16c) → [`004ec488`](#insn-004ec488) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec170`](#insn-004ec170) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec17c`](#insn-004ec17c) → [`004ec488`](#insn-004ec488) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec18c`](#insn-004ec18c) → [`00c59ec0`](../00c59/00c59ec0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59ec0` · 推定シンボル `None` · 推定型 `None`
- [`004ec19c`](#insn-004ec19c) → [`00c59ec0`](../00c59/00c59ec0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59ec0` · 推定シンボル `None` · 推定型 `None`
- [`004ec1a0`](#insn-004ec1a0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1a4`](#insn-004ec1a4) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1a8`](#insn-004ec1a8) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1ac`](#insn-004ec1ac) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1b0`](#insn-004ec1b0) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1b4`](#insn-004ec1b4) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1b8`](#insn-004ec1b8) → `Stack[-0x120]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1bc`](#insn-004ec1bc) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1c0`](#insn-004ec1c0) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1c4`](#insn-004ec1c4) → [`004ec20c`](#insn-004ec20c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1c8`](#insn-004ec1c8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1d4`](#insn-004ec1d4) → [`004ec204`](#insn-004ec204) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1dc`](#insn-004ec1dc) → [`004ec1ec`](#insn-004ec1ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1e8`](#insn-004ec1e8) → [`004ec200`](#insn-004ec200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1f0`](#insn-004ec1f0) → [`004ec1e0`](#insn-004ec1e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec1f8`](#insn-004ec1f8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec1fc`](#insn-004ec1fc) → [`004ec1e0`](#insn-004ec1e0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec200`](#insn-004ec200) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec204`](#insn-004ec204) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec208`](#insn-004ec208) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec20c`](#insn-004ec20c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec210`](#insn-004ec210) → [`004ec258`](#insn-004ec258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec214`](#insn-004ec214) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec220`](#insn-004ec220) → [`004ec250`](#insn-004ec250) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec228`](#insn-004ec228) → [`004ec238`](#insn-004ec238) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec234`](#insn-004ec234) → [`004ec24c`](#insn-004ec24c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec23c`](#insn-004ec23c) → [`004ec22c`](#insn-004ec22c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec244`](#insn-004ec244) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec248`](#insn-004ec248) → [`004ec22c`](#insn-004ec22c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec24c`](#insn-004ec24c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec250`](#insn-004ec250) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec254`](#insn-004ec254) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec258`](#insn-004ec258) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec25c`](#insn-004ec25c) → [`004ec268`](#insn-004ec268) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec260`](#insn-004ec260) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec264`](#insn-004ec264) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec268`](#insn-004ec268) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec26c`](#insn-004ec26c) → [`004ec2c8`](#insn-004ec2c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec270`](#insn-004ec270) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec274`](#insn-004ec274) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec278`](#insn-004ec278) → [`004ec2c8`](#insn-004ec2c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec27c`](#insn-004ec27c) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec294`](#insn-004ec294) → `Stack[-0x147]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2a4`](#insn-004ec2a4) → [`004ec0c8`](#insn-004ec0c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2b8`](#insn-004ec2b8) → `002ab3b3`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004ec2b8`](#insn-004ec2b8) → `002bb2d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004ec2b8`](#insn-004ec2b8) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2c4`](#insn-004ec2c4) → [`00536c4c`](../00536/00536c4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00536c4c` · 推定シンボル `None` · 推定型 `None`
- [`004ec2c8`](#insn-004ec2c8) → `Stack[-0x148]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2cc`](#insn-004ec2cc) → [`004ec2d8`](#insn-004ec2d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2d0`](#insn-004ec2d0) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec2d4`](#insn-004ec2d4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec2e0`](#insn-004ec2e0) → [`00c5a910`](../00c5a/00c5a910.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a910` · 推定シンボル `None` · 推定型 `None`
- [`004ec2e8`](#insn-004ec2e8) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec30c`](#insn-004ec30c) → [`004e27c4`](../004e2/004e27c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004e27c4` · 推定シンボル `None` · 推定型 `None`
- [`004ec310`](#insn-004ec310) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec318`](#insn-004ec318) → [`004ec340`](#insn-004ec340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec31c`](#insn-004ec31c) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec320`](#insn-004ec320) → `Stack[-0x170]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec324`](#insn-004ec324) → `00c68a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004ec334`](#insn-004ec334) → [`0112b058`](../0112b/0112b058.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0112b058` · 推定シンボル `None` · 推定型 `None`
- [`004ec33c`](#insn-004ec33c) → [`00c59990`](../00c59/00c59990.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59990` · 推定シンボル `None` · 推定型 `None`
- [`004ec344`](#insn-004ec344) → `Stack[-0x170]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec348`](#insn-004ec348) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec358`](#insn-004ec358) → [`00c599e0`](../00c59/00c599e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c599e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec35c`](#insn-004ec35c) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec370`](#insn-004ec370) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec384`](#insn-004ec384) → [`00c59b50`](../00c59/00c59b50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59b50` · 推定シンボル `None` · 推定型 `None`
- [`004ec38c`](#insn-004ec38c) → [`00c59a00`](../00c59/00c59a00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59a00` · 推定シンボル `None` · 推定型 `None`
- [`004ec398`](#insn-004ec398) → [`004a7120`](../004a7/004a7120.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004a7120` · 推定シンボル `None` · 推定型 `None`
- [`004ec39c`](#insn-004ec39c) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3a0`](#insn-004ec3a0) → [`004ec3dc`](#insn-004ec3dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3a4`](#insn-004ec3a4) → `Stack[-0x160]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3b0`](#insn-004ec3b0) → [`004ec3d4`](#insn-004ec3d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3c4`](#insn-004ec3c4) → [`00535ef0`](../00535/00535ef0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00535ef0` · 推定シンボル `None` · 推定型 `None`
- [`004ec3cc`](#insn-004ec3cc) → [`004ec3b8`](#insn-004ec3b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3d0`](#insn-004ec3d0) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3d4`](#insn-004ec3d4) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3d8`](#insn-004ec3d8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec3dc`](#insn-004ec3dc) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3e0`](#insn-004ec3e0) → [`004ec408`](#insn-004ec408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3e4`](#insn-004ec3e4) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3e8`](#insn-004ec3e8) → `Stack[-0x170]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec3ec`](#insn-004ec3ec) → `00c68a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004ec3fc`](#insn-004ec3fc) → [`0112b058`](../0112b/0112b058.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0112b058` · 推定シンボル `None` · 推定型 `None`
- [`004ec404`](#insn-004ec404) → [`00c59990`](../00c59/00c59990.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59990` · 推定シンボル `None` · 推定型 `None`
- [`004ec408`](#insn-004ec408) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec40c`](#insn-004ec40c) → [`004ec418`](#insn-004ec418) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec410`](#insn-004ec410) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec414`](#insn-004ec414) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec418`](#insn-004ec418) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec41c`](#insn-004ec41c) → [`004ec428`](#insn-004ec428) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec420`](#insn-004ec420) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec424`](#insn-004ec424) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec428`](#insn-004ec428) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec42c`](#insn-004ec42c) → [`004ec438`](#insn-004ec438) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec430`](#insn-004ec430) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec434`](#insn-004ec434) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec438`](#insn-004ec438) → `Stack[-0x118]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec43c`](#insn-004ec43c) → [`004ec448`](#insn-004ec448) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec440`](#insn-004ec440) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec444`](#insn-004ec444) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec448`](#insn-004ec448) → `Stack[-0x130]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec44c`](#insn-004ec44c) → [`004ec458`](#insn-004ec458) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec450`](#insn-004ec450) → `Stack[-0x120]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec454`](#insn-004ec454) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec45c`](#insn-004ec45c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec464`](#insn-004ec464) → [`004ec5c4`](#insn-004ec5c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec468`](#insn-004ec468) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec46c`](#insn-004ec46c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec470`](#insn-004ec470) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec474`](#insn-004ec474) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec478`](#insn-004ec478) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec47c`](#insn-004ec47c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec48c`](#insn-004ec48c) → [`00c59220`](../00c59/00c59220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59220` · 推定シンボル `None` · 推定型 `None`
- [`004ec498`](#insn-004ec498) → `002bc6c1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004ec4a4`](#insn-004ec4a4) → [`00c593e0`](../00c59/00c593e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593e0` · 推定シンボル `None` · 推定型 `None`
- [`004ec4b4`](#insn-004ec4b4) → [`00c59af0`](../00c59/00c59af0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59af0` · 推定シンボル `None` · 推定型 `None`
- [`004ec4bc`](#insn-004ec4bc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec4c4`](#insn-004ec4c4) → [`004ec5c4`](#insn-004ec5c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ec4d0`](#insn-004ec4d0) → [`00535bd8`](../00535/00535bd8.md) · `PARAM` · `ANALYSIS` · 関数 `00535bd8` · 推定シンボル `None` · 推定型 `None`
- [`004ec4d4`](#insn-004ec4d4) → `00c9c0b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004ec4d4`](#insn-004ec4d4) → `00c67578`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTIN5Botan9ExceptionE` · 推定型 `pointer __((offset(0x10)))`
- [`004ec4e0`](#insn-004ec4e0) → [`00c59240`](../00c59/00c59240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59240` · 推定シンボル `None` · 推定型 `None`
- [`004ec5c4`](#insn-004ec5c4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ebfe0`](#insn-004ebfe0)

~~~json
{
  "source": "004ebfe0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ebfe4`](#insn-004ebfe4)

~~~json
{
  "source": "004ebfe4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ebfe8`](#insn-004ebfe8)

~~~json
{
  "source": "004ebfe8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ebfec`](#insn-004ebfec)

~~~json
{
  "source": "004ebfec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ebff0`](#insn-004ebff0)

~~~json
{
  "source": "004ebff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ebff4`](#insn-004ebff4)

~~~json
{
  "source": "004ebff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec020`](#insn-004ec020)

~~~json
{
  "source": "004ec020",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec050`](#insn-004ec050)

~~~json
{
  "source": "004ec050",
  "target": "004ec06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec054`](#insn-004ec054)

~~~json
{
  "source": "004ec054",
  "target": "004ec0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec060`](#insn-004ec060)

~~~json
{
  "source": "004ec060",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec064`](#insn-004ec064)

~~~json
{
  "source": "004ec064",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec068`](#insn-004ec068)

~~~json
{
  "source": "004ec068",
  "target": "004ec0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec06c`](#insn-004ec06c)

~~~json
{
  "source": "004ec06c",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec070`](#insn-004ec070)

~~~json
{
  "source": "004ec070",
  "target": "Stack[-0x140]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec084`](#insn-004ec084)

~~~json
{
  "source": "004ec084",
  "target": "004ec27c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec08c`](#insn-004ec08c)

~~~json
{
  "source": "004ec08c",
  "target": "004ec0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec090`](#insn-004ec090)

~~~json
{
  "source": "004ec090",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0a8`](#insn-004ec0a8)

~~~json
{
  "source": "004ec0a8",
  "target": "Stack[-0x147]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0b0`](#insn-004ec0b0)

~~~json
{
  "source": "004ec0b0",
  "target": "Stack[-0x13f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0c4`](#insn-004ec0c4)

~~~json
{
  "source": "004ec0c4",
  "target": "004ec2a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0d8`](#insn-004ec0d8)

~~~json
{
  "source": "004ec0d8",
  "target": "002bed04",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bed04",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "4145532d3235362f43424300",
  "capture_start": "002bed04",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004ec0d8`](#insn-004ec0d8)

~~~json
{
  "source": "004ec0d8",
  "target": "002a9b94",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a9b94",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "5348412d32353600",
  "capture_start": "002a9b94",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004ec0d8`](#insn-004ec0d8)

~~~json
{
  "source": "004ec0d8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0e4`](#insn-004ec0e4)

~~~json
{
  "source": "004ec0e4",
  "target": "00536c4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec0e8`](#insn-004ec0e8)

~~~json
{
  "source": "004ec0e8",
  "target": "004ec2c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec0f4`](#insn-004ec0f4)

~~~json
{
  "source": "004ec0f4",
  "target": "0043be90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec100`](#insn-004ec100)

~~~json
{
  "source": "004ec100",
  "target": "00c5a070",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec104`](#insn-004ec104)

~~~json
{
  "source": "004ec104",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec108`](#insn-004ec108)

~~~json
{
  "source": "004ec108",
  "target": "004ec114",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec10c`](#insn-004ec10c)

~~~json
{
  "source": "004ec10c",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec110`](#insn-004ec110)

~~~json
{
  "source": "004ec110",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec114`](#insn-004ec114)

~~~json
{
  "source": "004ec114",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec118`](#insn-004ec118)

~~~json
{
  "source": "004ec118",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec12c`](#insn-004ec12c)

~~~json
{
  "source": "004ec12c",
  "target": "004ec488",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec130`](#insn-004ec130)

~~~json
{
  "source": "004ec130",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec14c`](#insn-004ec14c)

~~~json
{
  "source": "004ec14c",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec150`](#insn-004ec150)

~~~json
{
  "source": "004ec150",
  "target": "Stack[-0xa7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec16c`](#insn-004ec16c)

~~~json
{
  "source": "004ec16c",
  "target": "004ec488",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec170`](#insn-004ec170)

~~~json
{
  "source": "004ec170",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec17c`](#insn-004ec17c)

~~~json
{
  "source": "004ec17c",
  "target": "004ec488",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec18c`](#insn-004ec18c)

~~~json
{
  "source": "004ec18c",
  "target": "00c59ec0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec19c`](#insn-004ec19c)

~~~json
{
  "source": "004ec19c",
  "target": "00c59ec0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec1a0`](#insn-004ec1a0)

~~~json
{
  "source": "004ec1a0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1a4`](#insn-004ec1a4)

~~~json
{
  "source": "004ec1a4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1a8`](#insn-004ec1a8)

~~~json
{
  "source": "004ec1a8",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1ac`](#insn-004ec1ac)

~~~json
{
  "source": "004ec1ac",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1b0`](#insn-004ec1b0)

~~~json
{
  "source": "004ec1b0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1b4`](#insn-004ec1b4)

~~~json
{
  "source": "004ec1b4",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1b8`](#insn-004ec1b8)

~~~json
{
  "source": "004ec1b8",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1bc`](#insn-004ec1bc)

~~~json
{
  "source": "004ec1bc",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1c0`](#insn-004ec1c0)

~~~json
{
  "source": "004ec1c0",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1c4`](#insn-004ec1c4)

~~~json
{
  "source": "004ec1c4",
  "target": "004ec20c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1c8`](#insn-004ec1c8)

~~~json
{
  "source": "004ec1c8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1d4`](#insn-004ec1d4)

~~~json
{
  "source": "004ec1d4",
  "target": "004ec204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1dc`](#insn-004ec1dc)

~~~json
{
  "source": "004ec1dc",
  "target": "004ec1ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1e8`](#insn-004ec1e8)

~~~json
{
  "source": "004ec1e8",
  "target": "004ec200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1f0`](#insn-004ec1f0)

~~~json
{
  "source": "004ec1f0",
  "target": "004ec1e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec1f8`](#insn-004ec1f8)

~~~json
{
  "source": "004ec1f8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec1fc`](#insn-004ec1fc)

~~~json
{
  "source": "004ec1fc",
  "target": "004ec1e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec200`](#insn-004ec200)

~~~json
{
  "source": "004ec200",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec204`](#insn-004ec204)

~~~json
{
  "source": "004ec204",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec208`](#insn-004ec208)

~~~json
{
  "source": "004ec208",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec20c`](#insn-004ec20c)

~~~json
{
  "source": "004ec20c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec210`](#insn-004ec210)

~~~json
{
  "source": "004ec210",
  "target": "004ec258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec214`](#insn-004ec214)

~~~json
{
  "source": "004ec214",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec220`](#insn-004ec220)

~~~json
{
  "source": "004ec220",
  "target": "004ec250",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec228`](#insn-004ec228)

~~~json
{
  "source": "004ec228",
  "target": "004ec238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec234`](#insn-004ec234)

~~~json
{
  "source": "004ec234",
  "target": "004ec24c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec23c`](#insn-004ec23c)

~~~json
{
  "source": "004ec23c",
  "target": "004ec22c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec244`](#insn-004ec244)

~~~json
{
  "source": "004ec244",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec248`](#insn-004ec248)

~~~json
{
  "source": "004ec248",
  "target": "004ec22c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec24c`](#insn-004ec24c)

~~~json
{
  "source": "004ec24c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec250`](#insn-004ec250)

~~~json
{
  "source": "004ec250",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec254`](#insn-004ec254)

~~~json
{
  "source": "004ec254",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec258`](#insn-004ec258)

~~~json
{
  "source": "004ec258",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec25c`](#insn-004ec25c)

~~~json
{
  "source": "004ec25c",
  "target": "004ec268",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec260`](#insn-004ec260)

~~~json
{
  "source": "004ec260",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec264`](#insn-004ec264)

~~~json
{
  "source": "004ec264",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec268`](#insn-004ec268)

~~~json
{
  "source": "004ec268",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec26c`](#insn-004ec26c)

~~~json
{
  "source": "004ec26c",
  "target": "004ec2c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec270`](#insn-004ec270)

~~~json
{
  "source": "004ec270",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec274`](#insn-004ec274)

~~~json
{
  "source": "004ec274",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec278`](#insn-004ec278)

~~~json
{
  "source": "004ec278",
  "target": "004ec2c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec27c`](#insn-004ec27c)

~~~json
{
  "source": "004ec27c",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec294`](#insn-004ec294)

~~~json
{
  "source": "004ec294",
  "target": "Stack[-0x147]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2a4`](#insn-004ec2a4)

~~~json
{
  "source": "004ec2a4",
  "target": "004ec0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2b8`](#insn-004ec2b8)

~~~json
{
  "source": "004ec2b8",
  "target": "002ab3b3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ab3b3",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "4145532d3235362f47434d00",
  "capture_start": "002ab3b3",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004ec2b8`](#insn-004ec2b8)

~~~json
{
  "source": "004ec2b8",
  "target": "002bb2d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bb2d0",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "5348412d35313200",
  "capture_start": "002bb2d0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004ec2b8`](#insn-004ec2b8)

~~~json
{
  "source": "004ec2b8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2c4`](#insn-004ec2c4)

~~~json
{
  "source": "004ec2c4",
  "target": "00536c4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec2c8`](#insn-004ec2c8)

~~~json
{
  "source": "004ec2c8",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2cc`](#insn-004ec2cc)

~~~json
{
  "source": "004ec2cc",
  "target": "004ec2d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2d0`](#insn-004ec2d0)

~~~json
{
  "source": "004ec2d0",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec2d4`](#insn-004ec2d4)

~~~json
{
  "source": "004ec2d4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec2e0`](#insn-004ec2e0)

~~~json
{
  "source": "004ec2e0",
  "target": "00c5a910",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec2e8`](#insn-004ec2e8)

~~~json
{
  "source": "004ec2e8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec30c`](#insn-004ec30c)

~~~json
{
  "source": "004ec30c",
  "target": "004e27c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec310`](#insn-004ec310)

~~~json
{
  "source": "004ec310",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec318`](#insn-004ec318)

~~~json
{
  "source": "004ec318",
  "target": "004ec340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec31c`](#insn-004ec31c)

~~~json
{
  "source": "004ec31c",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec320`](#insn-004ec320)

~~~json
{
  "source": "004ec320",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec324`](#insn-004ec324)

~~~json
{
  "source": "004ec324",
  "target": "00c68a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c68a68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ec334`](#insn-004ec334)

~~~json
{
  "source": "004ec334",
  "target": "0112b058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec33c`](#insn-004ec33c)

~~~json
{
  "source": "004ec33c",
  "target": "00c59990",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec344`](#insn-004ec344)

~~~json
{
  "source": "004ec344",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec348`](#insn-004ec348)

~~~json
{
  "source": "004ec348",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec358`](#insn-004ec358)

~~~json
{
  "source": "004ec358",
  "target": "00c599e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec35c`](#insn-004ec35c)

~~~json
{
  "source": "004ec35c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec370`](#insn-004ec370)

~~~json
{
  "source": "004ec370",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec384`](#insn-004ec384)

~~~json
{
  "source": "004ec384",
  "target": "00c59b50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec38c`](#insn-004ec38c)

~~~json
{
  "source": "004ec38c",
  "target": "00c59a00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec398`](#insn-004ec398)

~~~json
{
  "source": "004ec398",
  "target": "004a7120",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec39c`](#insn-004ec39c)

~~~json
{
  "source": "004ec39c",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3a0`](#insn-004ec3a0)

~~~json
{
  "source": "004ec3a0",
  "target": "004ec3dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3a4`](#insn-004ec3a4)

~~~json
{
  "source": "004ec3a4",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3b0`](#insn-004ec3b0)

~~~json
{
  "source": "004ec3b0",
  "target": "004ec3d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3c4`](#insn-004ec3c4)

~~~json
{
  "source": "004ec3c4",
  "target": "00535ef0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec3cc`](#insn-004ec3cc)

~~~json
{
  "source": "004ec3cc",
  "target": "004ec3b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3d0`](#insn-004ec3d0)

~~~json
{
  "source": "004ec3d0",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3d4`](#insn-004ec3d4)

~~~json
{
  "source": "004ec3d4",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3d8`](#insn-004ec3d8)

~~~json
{
  "source": "004ec3d8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec3dc`](#insn-004ec3dc)

~~~json
{
  "source": "004ec3dc",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3e0`](#insn-004ec3e0)

~~~json
{
  "source": "004ec3e0",
  "target": "004ec408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3e4`](#insn-004ec3e4)

~~~json
{
  "source": "004ec3e4",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3e8`](#insn-004ec3e8)

~~~json
{
  "source": "004ec3e8",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec3ec`](#insn-004ec3ec)

~~~json
{
  "source": "004ec3ec",
  "target": "00c68a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c68a68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ec3fc`](#insn-004ec3fc)

~~~json
{
  "source": "004ec3fc",
  "target": "0112b058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec404`](#insn-004ec404)

~~~json
{
  "source": "004ec404",
  "target": "00c59990",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec408`](#insn-004ec408)

~~~json
{
  "source": "004ec408",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec40c`](#insn-004ec40c)

~~~json
{
  "source": "004ec40c",
  "target": "004ec418",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec410`](#insn-004ec410)

~~~json
{
  "source": "004ec410",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec414`](#insn-004ec414)

~~~json
{
  "source": "004ec414",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec418`](#insn-004ec418)

~~~json
{
  "source": "004ec418",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec41c`](#insn-004ec41c)

~~~json
{
  "source": "004ec41c",
  "target": "004ec428",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec420`](#insn-004ec420)

~~~json
{
  "source": "004ec420",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec424`](#insn-004ec424)

~~~json
{
  "source": "004ec424",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec428`](#insn-004ec428)

~~~json
{
  "source": "004ec428",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec42c`](#insn-004ec42c)

~~~json
{
  "source": "004ec42c",
  "target": "004ec438",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec430`](#insn-004ec430)

~~~json
{
  "source": "004ec430",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec434`](#insn-004ec434)

~~~json
{
  "source": "004ec434",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec438`](#insn-004ec438)

~~~json
{
  "source": "004ec438",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec43c`](#insn-004ec43c)

~~~json
{
  "source": "004ec43c",
  "target": "004ec448",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec440`](#insn-004ec440)

~~~json
{
  "source": "004ec440",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec444`](#insn-004ec444)

~~~json
{
  "source": "004ec444",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec448`](#insn-004ec448)

~~~json
{
  "source": "004ec448",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec44c`](#insn-004ec44c)

~~~json
{
  "source": "004ec44c",
  "target": "004ec458",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec450`](#insn-004ec450)

~~~json
{
  "source": "004ec450",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec454`](#insn-004ec454)

~~~json
{
  "source": "004ec454",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec45c`](#insn-004ec45c)

~~~json
{
  "source": "004ec45c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec464`](#insn-004ec464)

~~~json
{
  "source": "004ec464",
  "target": "004ec5c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec468`](#insn-004ec468)

~~~json
{
  "source": "004ec468",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec46c`](#insn-004ec46c)

~~~json
{
  "source": "004ec46c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec470`](#insn-004ec470)

~~~json
{
  "source": "004ec470",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec474`](#insn-004ec474)

~~~json
{
  "source": "004ec474",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec478`](#insn-004ec478)

~~~json
{
  "source": "004ec478",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec47c`](#insn-004ec47c)

~~~json
{
  "source": "004ec47c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec48c`](#insn-004ec48c)

~~~json
{
  "source": "004ec48c",
  "target": "00c59220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec498`](#insn-004ec498)

~~~json
{
  "source": "004ec498",
  "target": "002bc6c1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bc6c1",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "556e737570706f72746564205042452000",
  "capture_start": "002bc6c1",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004ec4a4`](#insn-004ec4a4)

~~~json
{
  "source": "004ec4a4",
  "target": "00c593e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec4b4`](#insn-004ec4b4)

~~~json
{
  "source": "004ec4b4",
  "target": "00c59af0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec4bc`](#insn-004ec4bc)

~~~json
{
  "source": "004ec4bc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec4c4`](#insn-004ec4c4)

~~~json
{
  "source": "004ec4c4",
  "target": "004ec5c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ec4d0`](#insn-004ec4d0)

~~~json
{
  "source": "004ec4d0",
  "target": "00535bd8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec4d4`](#insn-004ec4d4)

~~~json
{
  "source": "004ec4d4",
  "target": "00c9c0b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c0b8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ec4d4`](#insn-004ec4d4)

~~~json
{
  "source": "004ec4d4",
  "target": "00c67578",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67578",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ec4e0`](#insn-004ec4e0)

~~~json
{
  "source": "004ec4e0",
  "target": "00c59240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ec5c4`](#insn-004ec5c4)

~~~json
{
  "source": "004ec5c4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
