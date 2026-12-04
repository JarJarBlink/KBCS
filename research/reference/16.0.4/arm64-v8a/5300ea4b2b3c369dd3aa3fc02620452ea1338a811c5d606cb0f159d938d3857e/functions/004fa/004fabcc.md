# 004fabcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004fabbc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fabbc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0010.md#compare-038b15baa6deda845d0617f0edf67c17)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004fabcc",
  "name": "_ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_",
  "size": 496,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "beafa90c54e6e038f6206ce14a68c06639fe764f7f54b49ee80d660e3ce1d186",
  "source_text_sha256": "beafa90c54e6e038f6206ce14a68c06639fe764f7f54b49ee80d660e3ce1d186",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004fabcc",
        "004fadb7"
      ],
      [
        "004fae24",
        "004fae27"
      ]
    ],
    "bytes_sha256": "bdee6c3a61977a3e9755243bea8609d816ee36c279660e348b59910eb18c1bd7",
    "instruction_count": 124,
    "instruction_bytes": 496,
    "body_bytes": 496,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5a080](../00c5a/00c5a080.md)

## 呼び出し先

- [0043be90](../0043b/0043be90.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592a0](../00c59/00c592a0.md)
- [00c592b0](../00c59/00c592b0.md)
- [00c593e0](../00c59/00c593e0.md)

## 関連文字列（未確認候補）

~~~text
" for provider "
"Unavailable "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3844 bytes

~~~c

void _ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
               (long *param_1,undefined8 param_2,byte *param_3,byte *param_4)

{
  long lVar1;
  void *pvVar2;
  undefined4 uVar3;
  byte bVar4;
  long lVar5;
  undefined *puVar6;
  ulong *puVar7;
  byte *pbVar8;
  ulong uVar9;
  void *pvVar10;
  void *pvVar11;
  undefined2 local_b0;
  void *local_a8;
  void *local_a0;
  byte local_98 [16];
  void *local_88;
  ulong local_80;
  ulong uStack_78;
  void *local_70;
  ulong local_60;
  ulong uStack_58;
  void *local_50;
  undefined4 local_40;
  undefined3 uStack_3c;
  long local_38;
  
  lVar5 = tpidr_el0;
  local_38 = *(long *)(lVar5 + 0x28);
  _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
            (local_98,"Unavailable ");
  puVar7 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                              (local_98,&DAT_002a0fba);
  local_70 = (void *)puVar7[2];
  uStack_78 = puVar7[1];
  local_80 = *puVar7;
  puVar7[1] = 0;
  puVar7[2] = 0;
  *puVar7 = 0;
  uVar9 = *(ulong *)(param_3 + 8);
  pbVar8 = *(byte **)(param_3 + 0x10);
  if ((*param_3 & 1) == 0) {
    pbVar8 = param_3 + 1;
    uVar9 = (ulong)(*param_3 >> 1);
  }
  puVar7 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                              (&local_80,pbVar8,uVar9);
  local_50 = (void *)puVar7[2];
  uStack_58 = puVar7[1];
  local_60 = *puVar7;
  puVar7[1] = 0;
  puVar7[2] = 0;
  *puVar7 = 0;
  pvVar10 = *(void **)(param_4 + 8);
  pvVar11 = (void *)(ulong)(*param_4 >> 1);
  pvVar2 = pvVar11;
  if ((*param_4 & 1) != 0) {
    pvVar2 = pvVar10;
  }
  if (pvVar2 == (void *)0x0) {
    local_b0 = 0;
    uVar9 = 0;
  }
  else {
    _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
              (&local_b0," for provider ",param_4);
    uVar9 = (ulong)(byte)local_b0;
    pvVar10 = local_a8;
    pvVar11 = local_a0;
  }
  if ((uVar9 & 1) == 0) {
    pvVar11 = (void *)((long)&local_b0 + 1);
    pvVar10 = (void *)(uVar9 >> 1);
  }
  pbVar8 = (byte *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                             (&local_60,pvVar11,pvVar10);
  uVar3 = *(undefined4 *)(pbVar8 + 4);
  lVar1 = *(long *)(pbVar8 + 8);
  pvVar2 = *(void **)(pbVar8 + 0x10);
  pbVar8[0x10] = 0;
  puVar6 = PTR__ZTVN5Botan9ExceptionE_00c9c100;
  pbVar8[0x11] = 0;
  pbVar8[0x12] = 0;
  pbVar8[0x13] = 0;
  pbVar8[0x14] = 0;
  pbVar8[0x15] = 0;
  pbVar8[0x16] = 0;
  pbVar8[0x17] = 0;
  local_40._0_3_ = (undefined3)*(undefined4 *)(pbVar8 + 1);
  local_40._3_1_ = (undefined1)uVar3;
  uStack_3c = (undefined3)((uint)uVar3 >> 8);
  bVar4 = *pbVar8;
  pbVar8[0] = 0;
  pbVar8[1] = 0;
  pbVar8[2] = 0;
  pbVar8[3] = 0;
  pbVar8[4] = 0;
  pbVar8[5] = 0;
  pbVar8[6] = 0;
  pbVar8[7] = 0;
  pbVar8[8] = 0;
  pbVar8[9] = 0;
  pbVar8[10] = 0;
  pbVar8[0xb] = 0;
  pbVar8[0xc] = 0;
  pbVar8[0xd] = 0;
  pbVar8[0xe] = 0;
  pbVar8[0xf] = 0;
  *param_1 = (long)(puVar6 + 0x10);
  if ((bVar4 & 1) == 0) {
    *(byte *)(param_1 + 1) = bVar4;
    param_1[2] = lVar1;
    param_1[3] = (long)pvVar2;
    *(undefined4 *)((long)param_1 + 9) = local_40;
    *(undefined4 *)((long)param_1 + 0xc) = uVar3;
  }
  else {
    FUN_0043be90(param_1 + 1,pvVar2);
    _ZdlPv(pvVar2);
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv(local_a0);
  }
  if ((local_60 & 1) != 0) {
    _ZdlPv(local_50);
  }
  if ((local_80 & 1) != 0) {
    _ZdlPv(local_70);
  }
  if ((local_98[0] & 1) != 0) {
    _ZdlPv(local_88);
  }
  *param_1 = (long)(PTR__ZTVN5Botan12Lookup_ErrorE_00c9c320 + 0x10);
  if (*(long *)(lVar5 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004fabcc"></a> `004fabcc` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-004fabd0"></a> `004fabd0` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004fabd4"></a> `004fabd4` | `f6 57 09 a9` | stp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004fabd8"></a> `004fabd8` | `f4 4f 0a a9` | stp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-004fabdc"></a> `004fabdc` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004fabe0"></a> `004fabe0` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004fabe4"></a> `004fabe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004fabe8"></a> `004fabe8` | `20 ee ff b0` | adrp x0,0x2bf000 | `FALL_THROUGH`
<a id="insn-004fabec"></a> `004fabec` | `00 84 3a 91` | add x0,x0,#0xea1 | `FALL_THROUGH`
<a id="insn-004fabf0"></a> `004fabf0` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-004fabf4"></a> `004fabf4` | `f4 03 03 aa` | mov x20,x3 | `FALL_THROUGH`
<a id="insn-004fabf8"></a> `004fabf8` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-004fabfc"></a> `004fabfc` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004fac00"></a> `004fac00` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004fac04"></a> `004fac04` | `f7 79 1d 94` | bl 0x00c593e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fac08"></a> `004fac08` | `21 ed ff d0` | adrp x1,0x2a0000 | `FALL_THROUGH`
<a id="insn-004fac0c"></a> `004fac0c` | `21 e8 3e 91` | add x1,x1,#0xfba | `FALL_THROUGH`
<a id="insn-004fac10"></a> `004fac10` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004fac14"></a> `004fac14` | `a3 79 1d 94` | bl 0x00c592a0 | `UNCONDITIONAL_CALL`
<a id="insn-004fac18"></a> `004fac18` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004fac1c"></a> `004fac1c` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004fac20"></a> `004fac20` | `e8 23 00 f9` | str x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004fac24"></a> `004fac24` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fac28"></a> `004fac28` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004fac2c"></a> `004fac2c` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004fac30"></a> `004fac30` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-004fac34"></a> `004fac34` | `aa a6 40 a9` | ldp x10,x9,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-004fac38"></a> `004fac38` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004fac3c"></a> `004fac3c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fac40"></a> `004fac40` | `21 15 95 9a` | csinc x1,x9,x21,ne | `FALL_THROUGH`
<a id="insn-004fac44"></a> `004fac44` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-004fac48"></a> `004fac48` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-004fac4c"></a> `004fac4c` | `99 79 1d 94` | bl 0x00c592b0 | `UNCONDITIONAL_CALL`
<a id="insn-004fac50"></a> `004fac50` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004fac54"></a> `004fac54` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004fac58"></a> `004fac58` | `a8 03 1e f8` | stur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004fac5c"></a> `004fac5c` | `a0 03 9d 3c` | stur q0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004fac60"></a> `004fac60` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004fac64"></a> `004fac64` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004fac68"></a> `004fac68` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-004fac6c"></a> `004fac6c` | `89 06 40 f9` | ldr x9,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-004fac70"></a> `004fac70` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004fac74"></a> `004fac74` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fac78"></a> `004fac78` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004fac7c"></a> `004fac7c` | `28 01 00 b4` | cbz x8,0x004faca0 | `CONDITIONAL_JUMP`
<a id="insn-004fac80"></a> `004fac80` | `80 ed ff d0` | adrp x0,0x2ac000 | `FALL_THROUGH`
<a id="insn-004fac84"></a> `004fac84` | `00 98 20 91` | add x0,x0,#0x826 | `FALL_THROUGH`
<a id="insn-004fac88"></a> `004fac88` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004fac8c"></a> `004fac8c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-004fac90"></a> `004fac90` | `d4 79 1d 94` | bl 0x00c593e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fac94"></a> `004fac94` | `e9 ab 40 a9` | ldp x9,x10,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004fac98"></a> `004fac98` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fac9c"></a> `004fac9c` | `02 00 00 14` | b 0x004faca4 | `UNCONDITIONAL_JUMP`
<a id="insn-004faca0"></a> `004faca0` | `ff 03 00 79` | strh wzr,[sp] | `FALL_THROUGH`
<a id="insn-004faca4"></a> `004faca4` | `0b 7d 01 53` | lsr w11,w8,#0x1 | `FALL_THROUGH`
<a id="insn-004faca8"></a> `004faca8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004facac"></a> `004facac` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004facb0"></a> `004facb0` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-004facb4"></a> `004facb4` | `62 01 89 9a` | csel x2,x11,x9,eq | `FALL_THROUGH`
<a id="insn-004facb8"></a> `004facb8` | `a0 c3 00 d1` | sub x0,x29,#0x30 | `FALL_THROUGH`
<a id="insn-004facbc"></a> `004facbc` | `7d 79 1d 94` | bl 0x00c592b0 | `UNCONDITIONAL_CALL`
<a id="insn-004facc0"></a> `004facc0` | `08 10 40 b8` | ldur w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-004facc4"></a> `004facc4` | `09 04 40 b9` | ldr w9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-004facc8"></a> `004facc8` | `02 d4 40 a9` | ldp x2,x21,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004faccc"></a> `004faccc` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004facd0"></a> `004facd0` | `a8 03 1f b8` | stur w8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004facd4"></a> `004facd4` | `08 3d 00 d0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-004facd8"></a> `004facd8` | `a9 33 1f b8` | stur w9,[x29, #-0xd] | `FALL_THROUGH`
<a id="insn-004facdc"></a> `004facdc` | `08 81 40 f9` | ldr x8,[x8, #0x100] | `FALL_THROUGH`
<a id="insn-004face0"></a> `004face0` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-004face4"></a> `004face4` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-004face8"></a> `004face8` | `0a 41 00 91` | add x10,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004facec"></a> `004facec` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-004facf0"></a> `004facf0` | `0a 85 00 f8` | str x10,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004facf4"></a> `004facf4` | `09 04 00 37` | tbnz w9,#0x0,0x004fad74 | `CONDITIONAL_JUMP`
<a id="insn-004facf8"></a> `004facf8` | `a8 03 5f b8` | ldur w8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004facfc"></a> `004facfc` | `69 22 00 39` | strb w9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004fad00"></a> `004fad00` | `a9 33 5f b8` | ldur w9,[x29, #-0xd] | `FALL_THROUGH`
<a id="insn-004fad04"></a> `004fad04` | `62 56 01 a9` | stp x2,x21,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004fad08"></a> `004fad08` | `68 92 00 b8` | stur w8,[x19, #0x9] | `FALL_THROUGH`
<a id="insn-004fad0c"></a> `004fad0c` | `69 0e 00 b9` | str w9,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-004fad10"></a> `004fad10` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fad14"></a> `004fad14` | `68 00 00 36` | tbz w8,#0x0,0x004fad20 | `CONDITIONAL_JUMP`
<a id="insn-004fad18"></a> `004fad18` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004fad1c"></a> `004fad1c` | `31 79 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fad20"></a> `004fad20` | `a8 03 5d 38` | ldurb w8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004fad24"></a> `004fad24` | `88 03 00 37` | tbnz w8,#0x0,0x004fad94 | `CONDITIONAL_JUMP`
<a id="insn-004fad28"></a> `004fad28` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fad2c"></a> `004fad2c` | `c8 03 00 37` | tbnz w8,#0x0,0x004fada4 | `CONDITIONAL_JUMP`
<a id="insn-004fad30"></a> `004fad30` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004fad34"></a> `004fad34` | `68 00 00 36` | tbz w8,#0x0,0x004fad40 | `CONDITIONAL_JUMP`
<a id="insn-004fad38"></a> `004fad38` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-004fad3c"></a> `004fad3c` | `29 79 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fad40"></a> `004fad40` | `08 3d 00 d0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-004fad44"></a> `004fad44` | `08 91 41 f9` | ldr x8,[x8, #0x320] | `FALL_THROUGH`
<a id="insn-004fad48"></a> `004fad48` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004fad4c"></a> `004fad4c` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-004fad50"></a> `004fad50` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-004fad54"></a> `004fad54` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004fad58"></a> `004fad58` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004fad5c"></a> `004fad5c` | `41 06 00 54` | b.ne 0x004fae24 | `CONDITIONAL_JUMP`
<a id="insn-004fad60"></a> `004fad60` | `f4 4f 4a a9` | ldp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-004fad64"></a> `004fad64` | `f6 57 49 a9` | ldp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004fad68"></a> `004fad68` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004fad6c"></a> `004fad6c` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-004fad70"></a> `004fad70` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004fad74"></a> `004fad74` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004fad78"></a> `004fad78` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-004fad7c"></a> `004fad7c` | `45 04 fd 97` | bl 0x0043be90 | `UNCONDITIONAL_CALL`
<a id="insn-004fad80"></a> `004fad80` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004fad84"></a> `004fad84` | `17 79 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fad88"></a> `004fad88` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fad8c"></a> `004fad8c` | `68 fc 07 37` | tbnz w8,#0x0,0x004fad18 | `CONDITIONAL_JUMP`
<a id="insn-004fad90"></a> `004fad90` | `e4 ff ff 17` | b 0x004fad20 | `UNCONDITIONAL_JUMP`
<a id="insn-004fad94"></a> `004fad94` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004fad98"></a> `004fad98` | `12 79 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fad9c"></a> `004fad9c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fada0"></a> `004fada0` | `88 fc 07 36` | tbz w8,#0x0,0x004fad30 | `CONDITIONAL_JUMP`
<a id="insn-004fada4"></a> `004fada4` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004fada8"></a> `004fada8` | `0e 79 1d 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-004fadac"></a> `004fadac` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004fadb0"></a> `004fadb0` | `48 fc 07 37` | tbnz w8,#0x0,0x004fad38 | `CONDITIONAL_JUMP`
<a id="insn-004fadb4"></a> `004fadb4` | `e3 ff ff 17` | b 0x004fad40 | `UNCONDITIONAL_JUMP`
<a id="insn-004fae24"></a> `004fae24` | `fb 78 1d 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004fabcc`](#insn-004fabcc) 範囲 `[['004fabcc', '004fac7f']]`
  - `CONDITIONAL_JUMP` [`004fac7c`](#insn-004fac7c) → [`004faca0`](#insn-004faca0)
  - `FALL_THROUGH` [`004fac7c`](#insn-004fac7c) → [`004fac80`](#insn-004fac80)
- ブロック [`004fac80`](#insn-004fac80) 範囲 `[['004fac80', '004fac9f']]`
  - `UNCONDITIONAL_JUMP` [`004fac9c`](#insn-004fac9c) → [`004faca4`](#insn-004faca4)
- ブロック [`004faca0`](#insn-004faca0) 範囲 `[['004faca0', '004faca3']]`
  - `FALL_THROUGH` [`004faca0`](#insn-004faca0) → [`004faca4`](#insn-004faca4)
- ブロック [`004faca4`](#insn-004faca4) 範囲 `[['004faca4', '004facf7']]`
  - `CONDITIONAL_JUMP` [`004facf4`](#insn-004facf4) → [`004fad74`](#insn-004fad74)
  - `FALL_THROUGH` [`004facf4`](#insn-004facf4) → [`004facf8`](#insn-004facf8)
- ブロック [`004facf8`](#insn-004facf8) 範囲 `[['004facf8', '004fad17']]`
  - `CONDITIONAL_JUMP` [`004fad14`](#insn-004fad14) → [`004fad20`](#insn-004fad20)
  - `FALL_THROUGH` [`004fad14`](#insn-004fad14) → [`004fad18`](#insn-004fad18)
- ブロック [`004fad18`](#insn-004fad18) 範囲 `[['004fad18', '004fad1f']]`
  - `FALL_THROUGH` [`004fad1c`](#insn-004fad1c) → [`004fad20`](#insn-004fad20)
- ブロック [`004fad20`](#insn-004fad20) 範囲 `[['004fad20', '004fad27']]`
  - `CONDITIONAL_JUMP` [`004fad24`](#insn-004fad24) → [`004fad94`](#insn-004fad94)
  - `FALL_THROUGH` [`004fad24`](#insn-004fad24) → [`004fad28`](#insn-004fad28)
- ブロック [`004fad28`](#insn-004fad28) 範囲 `[['004fad28', '004fad2f']]`
  - `CONDITIONAL_JUMP` [`004fad2c`](#insn-004fad2c) → [`004fada4`](#insn-004fada4)
  - `FALL_THROUGH` [`004fad2c`](#insn-004fad2c) → [`004fad30`](#insn-004fad30)
- ブロック [`004fad30`](#insn-004fad30) 範囲 `[['004fad30', '004fad37']]`
  - `CONDITIONAL_JUMP` [`004fad34`](#insn-004fad34) → [`004fad40`](#insn-004fad40)
  - `FALL_THROUGH` [`004fad34`](#insn-004fad34) → [`004fad38`](#insn-004fad38)
- ブロック [`004fad38`](#insn-004fad38) 範囲 `[['004fad38', '004fad3f']]`
  - `FALL_THROUGH` [`004fad3c`](#insn-004fad3c) → [`004fad40`](#insn-004fad40)
- ブロック [`004fad40`](#insn-004fad40) 範囲 `[['004fad40', '004fad5f']]`
  - `CONDITIONAL_JUMP` [`004fad5c`](#insn-004fad5c) → [`004fae24`](#insn-004fae24)
  - `FALL_THROUGH` [`004fad5c`](#insn-004fad5c) → [`004fad60`](#insn-004fad60)
- ブロック [`004fad60`](#insn-004fad60) 範囲 `[['004fad60', '004fad73']]`
- ブロック [`004fad74`](#insn-004fad74) 範囲 `[['004fad74', '004fad8f']]`
  - `CONDITIONAL_JUMP` [`004fad8c`](#insn-004fad8c) → [`004fad18`](#insn-004fad18)
  - `FALL_THROUGH` [`004fad8c`](#insn-004fad8c) → [`004fad90`](#insn-004fad90)
- ブロック [`004fad90`](#insn-004fad90) 範囲 `[['004fad90', '004fad93']]`
  - `UNCONDITIONAL_JUMP` [`004fad90`](#insn-004fad90) → [`004fad20`](#insn-004fad20)
- ブロック [`004fad94`](#insn-004fad94) 範囲 `[['004fad94', '004fada3']]`
  - `CONDITIONAL_JUMP` [`004fada0`](#insn-004fada0) → [`004fad30`](#insn-004fad30)
  - `FALL_THROUGH` [`004fada0`](#insn-004fada0) → [`004fada4`](#insn-004fada4)
- ブロック [`004fada4`](#insn-004fada4) 範囲 `[['004fada4', '004fadb3']]`
  - `CONDITIONAL_JUMP` [`004fadb0`](#insn-004fadb0) → [`004fad38`](#insn-004fad38)
  - `FALL_THROUGH` [`004fadb0`](#insn-004fadb0) → [`004fadb4`](#insn-004fadb4)
- ブロック [`004fadb4`](#insn-004fadb4) 範囲 `[['004fadb4', '004fadb7']]`
  - `UNCONDITIONAL_JUMP` [`004fadb4`](#insn-004fadb4) → [`004fad40`](#insn-004fad40)
- ブロック [`004fae24`](#insn-004fae24) 範囲 `[['004fae24', '004fae27']]`

## 命令位置別の参照

- [`004fabd0`](#insn-004fabd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fabd4`](#insn-004fabd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fabd8`](#insn-004fabd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fabec`](#insn-004fabec) → `002bfea1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004fabfc`](#insn-004fabfc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac04`](#insn-004fac04) → [`00c593e0`](../00c59/00c593e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593e0` · 推定シンボル `None` · 推定型 `None`
- [`004fac0c`](#insn-004fac0c) → `002a0fba`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac14`](#insn-004fac14) → [`00c592a0`](../00c59/00c592a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592a0` · 推定シンボル `None` · 推定型 `None`
- [`004fac20`](#insn-004fac20) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac24`](#insn-004fac24) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac4c`](#insn-004fac4c) → [`00c592b0`](../00c59/00c592b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592b0` · 推定シンボル `None` · 推定型 `None`
- [`004fac58`](#insn-004fac58) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac5c`](#insn-004fac5c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac7c`](#insn-004fac7c) → [`004faca0`](#insn-004faca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac84`](#insn-004fac84) → `002ac826`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004fac90`](#insn-004fac90) → [`00c593e0`](../00c59/00c593e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593e0` · 推定シンボル `None` · 推定型 `None`
- [`004fac94`](#insn-004fac94) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac98`](#insn-004fac98) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fac9c`](#insn-004fac9c) → [`004faca4`](#insn-004faca4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004faca0`](#insn-004faca0) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004facbc`](#insn-004facbc) → [`00c592b0`](../00c59/00c592b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592b0` · 推定シンボル `None` · 推定型 `None`
- [`004facd0`](#insn-004facd0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004facd8`](#insn-004facd8) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004facdc`](#insn-004facdc) → `00c9c100`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004facf0`](#insn-004facf0) → `00c68758`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004facf4`](#insn-004facf4) → [`004fad74`](#insn-004fad74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004facf8`](#insn-004facf8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad00`](#insn-004fad00) → `Stack[-0x3d]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad10`](#insn-004fad10) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad14`](#insn-004fad14) → [`004fad20`](#insn-004fad20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad18`](#insn-004fad18) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad1c`](#insn-004fad1c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004fad20`](#insn-004fad20) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad24`](#insn-004fad24) → [`004fad94`](#insn-004fad94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad28`](#insn-004fad28) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad2c`](#insn-004fad2c) → [`004fada4`](#insn-004fada4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad30`](#insn-004fad30) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad34`](#insn-004fad34) → [`004fad40`](#insn-004fad40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad38`](#insn-004fad38) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad3c`](#insn-004fad3c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004fad44`](#insn-004fad44) → `00c9c320`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004fad4c`](#insn-004fad4c) → `00c687a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004fad54`](#insn-004fad54) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad5c`](#insn-004fad5c) → [`004fae24`](#insn-004fae24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad60`](#insn-004fad60) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad64`](#insn-004fad64) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad68`](#insn-004fad68) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad7c`](#insn-004fad7c) → [`0043be90`](../0043b/0043be90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043be90` · 推定シンボル `None` · 推定型 `None`
- [`004fad84`](#insn-004fad84) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004fad88`](#insn-004fad88) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad8c`](#insn-004fad8c) → [`004fad18`](#insn-004fad18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad90`](#insn-004fad90) → [`004fad20`](#insn-004fad20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad94`](#insn-004fad94) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fad98`](#insn-004fad98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004fad9c`](#insn-004fad9c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fada0`](#insn-004fada0) → [`004fad30`](#insn-004fad30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fada4`](#insn-004fada4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fada8`](#insn-004fada8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`004fadac`](#insn-004fadac) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fadb0`](#insn-004fadb0) → [`004fad38`](#insn-004fad38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fadb4`](#insn-004fadb4) → [`004fad40`](#insn-004fad40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fae24`](#insn-004fae24) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004fabd0`](#insn-004fabd0)

~~~json
{
  "source": "004fabd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fabd4`](#insn-004fabd4)

~~~json
{
  "source": "004fabd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fabd8`](#insn-004fabd8)

~~~json
{
  "source": "004fabd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fabec`](#insn-004fabec)

~~~json
{
  "source": "004fabec",
  "target": "002bfea1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bfea1",
  "offset": 0,
  "size": 13,
  "datatype": "string",
  "bytes": "556e617661696c61626c652000",
  "capture_start": "002bfea1",
  "capture_bytes": 13,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004fabfc`](#insn-004fabfc)

~~~json
{
  "source": "004fabfc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac04`](#insn-004fac04)

~~~json
{
  "source": "004fac04",
  "target": "00c593e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fac0c`](#insn-004fac0c)

~~~json
{
  "source": "004fac0c",
  "target": "002a0fba",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac14`](#insn-004fac14)

~~~json
{
  "source": "004fac14",
  "target": "00c592a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fac20`](#insn-004fac20)

~~~json
{
  "source": "004fac20",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac24`](#insn-004fac24)

~~~json
{
  "source": "004fac24",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac4c`](#insn-004fac4c)

~~~json
{
  "source": "004fac4c",
  "target": "00c592b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fac58`](#insn-004fac58)

~~~json
{
  "source": "004fac58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac5c`](#insn-004fac5c)

~~~json
{
  "source": "004fac5c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac7c`](#insn-004fac7c)

~~~json
{
  "source": "004fac7c",
  "target": "004faca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac84`](#insn-004fac84)

~~~json
{
  "source": "004fac84",
  "target": "002ac826",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac826",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "20666f722070726f76696465722000",
  "capture_start": "002ac826",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004fac90`](#insn-004fac90)

~~~json
{
  "source": "004fac90",
  "target": "00c593e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fac94`](#insn-004fac94)

~~~json
{
  "source": "004fac94",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac98`](#insn-004fac98)

~~~json
{
  "source": "004fac98",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fac9c`](#insn-004fac9c)

~~~json
{
  "source": "004fac9c",
  "target": "004faca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004faca0`](#insn-004faca0)

~~~json
{
  "source": "004faca0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004facbc`](#insn-004facbc)

~~~json
{
  "source": "004facbc",
  "target": "00c592b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004facd0`](#insn-004facd0)

~~~json
{
  "source": "004facd0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004facd8`](#insn-004facd8)

~~~json
{
  "source": "004facd8",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004facdc`](#insn-004facdc)

~~~json
{
  "source": "004facdc",
  "target": "00c9c100",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c100",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004facf0`](#insn-004facf0)

~~~json
{
  "source": "004facf0",
  "target": "00c68758",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c68748",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004facf4`](#insn-004facf4)

~~~json
{
  "source": "004facf4",
  "target": "004fad74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004facf8`](#insn-004facf8)

~~~json
{
  "source": "004facf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad00`](#insn-004fad00)

~~~json
{
  "source": "004fad00",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad10`](#insn-004fad10)

~~~json
{
  "source": "004fad10",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad14`](#insn-004fad14)

~~~json
{
  "source": "004fad14",
  "target": "004fad20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad18`](#insn-004fad18)

~~~json
{
  "source": "004fad18",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad1c`](#insn-004fad1c)

~~~json
{
  "source": "004fad1c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fad20`](#insn-004fad20)

~~~json
{
  "source": "004fad20",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad24`](#insn-004fad24)

~~~json
{
  "source": "004fad24",
  "target": "004fad94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad28`](#insn-004fad28)

~~~json
{
  "source": "004fad28",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad2c`](#insn-004fad2c)

~~~json
{
  "source": "004fad2c",
  "target": "004fada4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad30`](#insn-004fad30)

~~~json
{
  "source": "004fad30",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad34`](#insn-004fad34)

~~~json
{
  "source": "004fad34",
  "target": "004fad40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad38`](#insn-004fad38)

~~~json
{
  "source": "004fad38",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad3c`](#insn-004fad3c)

~~~json
{
  "source": "004fad3c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fad44`](#insn-004fad44)

~~~json
{
  "source": "004fad44",
  "target": "00c9c320",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c320",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004fad4c`](#insn-004fad4c)

~~~json
{
  "source": "004fad4c",
  "target": "00c687a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c68798",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004fad54`](#insn-004fad54)

~~~json
{
  "source": "004fad54",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad5c`](#insn-004fad5c)

~~~json
{
  "source": "004fad5c",
  "target": "004fae24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad60`](#insn-004fad60)

~~~json
{
  "source": "004fad60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad64`](#insn-004fad64)

~~~json
{
  "source": "004fad64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad68`](#insn-004fad68)

~~~json
{
  "source": "004fad68",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad7c`](#insn-004fad7c)

~~~json
{
  "source": "004fad7c",
  "target": "0043be90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fad84`](#insn-004fad84)

~~~json
{
  "source": "004fad84",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fad88`](#insn-004fad88)

~~~json
{
  "source": "004fad88",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad8c`](#insn-004fad8c)

~~~json
{
  "source": "004fad8c",
  "target": "004fad18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad90`](#insn-004fad90)

~~~json
{
  "source": "004fad90",
  "target": "004fad20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad94`](#insn-004fad94)

~~~json
{
  "source": "004fad94",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fad98`](#insn-004fad98)

~~~json
{
  "source": "004fad98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fad9c`](#insn-004fad9c)

~~~json
{
  "source": "004fad9c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fada0`](#insn-004fada0)

~~~json
{
  "source": "004fada0",
  "target": "004fad30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fada4`](#insn-004fada4)

~~~json
{
  "source": "004fada4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fada8`](#insn-004fada8)

~~~json
{
  "source": "004fada8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fadac`](#insn-004fadac)

~~~json
{
  "source": "004fadac",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fadb0`](#insn-004fadb0)

~~~json
{
  "source": "004fadb0",
  "target": "004fad38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fadb4`](#insn-004fadb4)

~~~json
{
  "source": "004fadb4",
  "target": "004fad40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fae24`](#insn-004fae24)

~~~json
{
  "source": "004fae24",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
