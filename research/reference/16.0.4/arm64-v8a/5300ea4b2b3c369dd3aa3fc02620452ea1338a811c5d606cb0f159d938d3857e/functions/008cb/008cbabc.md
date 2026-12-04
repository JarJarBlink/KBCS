# 008cbabc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008cb754`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008cb/008cb754.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0051.md#compare-c2b54eae7cf75e7eeb071b459f3e82c1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008cbabc",
  "name": "FUN_008cbabc",
  "size": 872,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1daa783c55d86f28305a527ad1a49b1fc3d7230c0593834b8be095f2bc20fd85",
  "source_text_sha256": "1daa783c55d86f28305a527ad1a49b1fc3d7230c0593834b8be095f2bc20fd85",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008cbabc",
        "008cbe1f"
      ],
      [
        "008cbea4",
        "008cbea7"
      ]
    ],
    "bytes_sha256": "cfdee6594c08c72afc93e91e635a290d49fb2e914a637341762178ab8d09b0ed",
    "instruction_count": 218,
    "instruction_bytes": 872,
    "body_bytes": 872,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b1f39c](../00b1f/00b1f39c.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [00470bb0](../00470/00470bb0.md)
- [00487c9c](../00487/00487c9c.md)
- [00487cac](../00487/00487cac.md)
- [00488190](../00488/00488190.md)
- [004888c8](../00488/004888c8.md)
- [004889c8](../00488/004889c8.md)
- [006162e0](../00616/006162e0.md)
- [00b12400](../00b12/00b12400.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592d0](../00c59/00c592d0.md)
- [00c592e0](../00c59/00c592e0.md)
- [00c592f0](../00c59/00c592f0.md)
- [00c59330](../00c59/00c59330.md)

## 関連文字列（未確認候補）

~~~text
"NyancomboFilter.tsv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 8846 bytes

~~~c

void FUN_008cbabc(long param_1)

{
  undefined4 *puVar1;
  undefined4 *puVar2;
  size_t __n;
  long lVar3;
  undefined4 *puVar4;
  undefined8 *puVar5;
  undefined *puVar6;
  int iVar7;
  undefined4 uVar8;
  void *pvVar9;
  ulong uVar10;
  void *pvVar11;
  undefined8 *puVar12;
  ulong uVar13;
  int iVar14;
  undefined8 *puVar15;
  undefined4 *puVar16;
  long lVar17;
  byte local_1e0;
  undefined7 uStack_1df;
  byte bStack_1d8;
  undefined7 uStack_1d7;
  undefined8 uStack_1d0;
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
  
  lVar3 = tpidr_el0;
  local_70 = *(long *)(lVar3 + 0x28);
  FUN_00488190(&local_1c8);
                    /* catch() { ... } // from try @ 008cb858 with catch @ 008cbafc */
  local_1c8 = &PTR_FUN_00c66068;
                    /* catch() { ... } // from try @ 008cb788 with catch @ 008cbb04 */
  puVar12 = *(undefined8 **)(param_1 + 0x1d0);
  puVar15 = *(undefined8 **)(param_1 + 0x1d8);
  *(undefined8 *)(param_1 + 0x1d0) = 0;
                    /* catch() { ... } // from try @ 008cb750 with catch @ 008cbb0c */
  *(undefined8 *)(param_1 + 0x1d8) = 0;
  *(undefined8 *)(param_1 + 0x1e0) = 0;
  if (puVar12 != (undefined8 *)0x0) {
                    /* catch() { ... } // from try @ 008cb738 with catch @ 008cbb14 */
    while (puVar5 = puVar15, puVar5 != puVar12) {
      puVar15 = puVar5 + -3;
      pvVar9 = (void *)*puVar15;
                    /* catch() { ... } // from try @ 008cb6f4 with catch @ 008cbb34 */
      if (pvVar9 != (void *)0x0) {
        puVar5[-2] = pvVar9;
                    /* catch() { ... } // from try @ 008cb9d4 with catch @ 008cbb3c */
        _ZdlPv(pvVar9);
      }
    }
    _ZdlPv(puVar12);
  }
  local_1e0 = 0x26;
  uStack_1d7 = (undefined7)s_NyancomboFilter_tsv_002a49fb._8_8_;
  uStack_1d0._0_4_ = CONCAT31(0x767374,SUB81(s_NyancomboFilter_tsv_002a49fb._8_8_,7));
  uStack_1df = (undefined7)s_NyancomboFilter_tsv_002a49fb._0_8_;
  bStack_1d8 = SUB81(s_NyancomboFilter_tsv_002a49fb._0_8_,7);
  uStack_1d0._4_4_ = uStack_1d0._4_4_ & 0xffffff00;
                    /* catch() { ... } // from try @ 008cb7a8 with catch @ 008cbb7c */
                    /* catch() { ... } // from try @ 008cb8e4 with catch @ 008cbb80 */
  uVar10 = FUN_00b12400(&local_1c8,&local_1e0,0,0);
                    /* catch() { ... } // from try @ 008cb910 with catch @ 008cbb88 */
  if ((local_1e0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_1d0._4_4_,(undefined4)uStack_1d0));
  }
  if ((uVar10 & 1) != 0) {
    while( true ) {
      uVar10 = FUN_00487c9c(&local_1c8);
      if ((uVar10 & 1) == 0) break;
      iVar14 = 0;
      local_1e0 = 0;
      uStack_1df = 0;
      bStack_1d8 = 0;
      uStack_1d7 = 0;
      uStack_1d0 = (undefined4 *)0x0;
      while( true ) {
        iVar7 = FUN_004888c8(&local_1c8);
        if (iVar7 <= iVar14) break;
        uVar8 = FUN_00487cac(&local_1c8,iVar14);
        puVar4 = (undefined4 *)CONCAT71(uStack_1d7,bStack_1d8);
        if (puVar4 < uStack_1d0) {
          puVar16 = puVar4 + 1;
                    /* try { // try from 008cbbc4 to 009cbd0f has its CatchHandler @ 008cbbc4
                       catch() { ... } // from try @ 008cbbc4 with catch @ 008cbbc4
                       catch() { ... } // from try @ 008cbde4 with catch @ 008cbbc4
                       catch() { ... } // from try @ 008cc074 with catch @ 008cbbc4
                       catch() { ... } // from try @ 008cc1cc with catch @ 008cbbc4
                       catch() { ... } // from try @ 008cc420 with catch @ 008cbbc4 */
          *puVar4 = uVar8;
        }
        else {
          pvVar9 = (void *)CONCAT71(uStack_1df,local_1e0);
          lVar17 = (long)puVar4 - (long)pvVar9 >> 2;
          uVar10 = lVar17 + 1;
          if (uVar10 >> 0x3e != 0) {
                    /* try { // try from 008cbdd8 to 009cbde3 has its CatchHandler @ 008cc52c */
            if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* try { // try from 008cbde4 to 009cbe7b has its CatchHandler @ 008cbbc4 */
                    /* WARNING: Subroutine does not return */
              FUN_00470bb0(&local_1e0);
            }
            goto LAB_008cbea4;
          }
          uVar13 = (long)uStack_1d0 - (long)pvVar9 >> 1;
          if (uVar13 <= uVar10) {
            uVar13 = uVar10;
          }
          if (0x7ffffffffffffffb < (ulong)((long)uStack_1d0 - (long)pvVar9)) {
            uVar13 = 0x3fffffffffffffff;
          }
          if (uVar13 == 0) {
            pvVar11 = (void *)0x0;
          }
          else {
            if (uVar13 >> 0x3e != 0) {
              if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
                FUN_00441230();
              }
              goto LAB_008cbea4;
            }
            pvVar11 = (void *)_Znwm(uVar13 << 2);
          }
          puVar1 = (undefined4 *)((long)pvVar11 + lVar17 * 4);
          puVar2 = (undefined4 *)((long)pvVar11 + uVar13 * 4);
          puVar16 = puVar1 + 1;
          *puVar1 = uVar8;
          memcpy(pvVar11,pvVar9,(long)puVar4 - (long)pvVar9);
          local_1e0 = (byte)pvVar11;
          uStack_1df = (undefined7)((ulong)pvVar11 >> 8);
          bStack_1d8 = (byte)puVar16;
          uStack_1d7 = (undefined7)((ulong)puVar16 >> 8);
          uStack_1d0 = puVar2;
          if (pvVar9 != (void *)0x0) {
            _ZdlPv(pvVar9);
          }
        }
        bStack_1d8 = (byte)puVar16;
        uStack_1d7 = (undefined7)((ulong)puVar16 >> 8);
        iVar14 = iVar14 + 1;
      }
      puVar12 = *(undefined8 **)(param_1 + 0x1d8);
      if (puVar12 < *(undefined8 **)(param_1 + 0x1e0)) {
        *puVar12 = 0;
        puVar12[1] = 0;
        puVar12[2] = 0;
        pvVar9 = (void *)CONCAT71(uStack_1df,local_1e0);
        __n = CONCAT71(uStack_1d7,bStack_1d8) - (long)pvVar9;
        if (__n != 0) {
          if ((long)__n < 0) {
            if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
              FUN_00470bb0(puVar12);
            }
            goto LAB_008cbea4;
          }
          pvVar11 = (void *)_Znwm(__n);
          *puVar12 = pvVar11;
          puVar12[1] = pvVar11;
          puVar12[2] = (long)pvVar11 + __n;
          memcpy(pvVar11,pvVar9,__n);
          puVar12[1] = (long)pvVar11 + __n;
        }
        puVar12 = puVar12 + 3;
        *(undefined8 **)(param_1 + 0x1d8) = puVar12;
      }
      else {
        puVar12 = (undefined8 *)FUN_006162e0(param_1 + 0x1d0,&local_1e0);
      }
      *(undefined8 **)(param_1 + 0x1d8) = puVar12;
      if ((void *)CONCAT71(uStack_1df,local_1e0) != (void *)0x0) {
        bStack_1d8 = local_1e0;
        uStack_1d7 = uStack_1df;
        _ZdlPv((void *)CONCAT71(uStack_1df,local_1e0));
      }
    }
    FUN_004889c8(&local_1c8);
  }
  puVar6 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
                    /* try { // try from 008cbd10 to 009cbd17 has its CatchHandler @ 008cc5a8 */
  local_180 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_1c8 = (undefined **)(PTR_DAT_00c9bee0 + 0x10);
                    /* try { // try from 008cbd30 to 009cbd37 has its CatchHandler @ 008cc588 */
                    /* try { // try from 008cbd38 to 009cbd43 has its CatchHandler @ 008cc578 */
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
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_180,puVar6 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_110);
  if ((local_1a8 & 1) != 0) {
                    /* try { // try from 008cbd84 to 009cbd97 has its CatchHandler @ 008cc564 */
    _ZdlPv(local_198);
  }
  if (local_1c0 != (void *)0x0) {
    local_1b8 = local_1c0;
    _ZdlPv(local_1c0);
  }
                    /* try { // try from 008cbda4 to 009cbdab has its CatchHandler @ 008cc54c */
  if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* try { // try from 008cbdb8 to 009cbdcb has its CatchHandler @ 008cc544 */
    return;
  }
LAB_008cbea4:
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 008cbea4 to 009cbeaf has its CatchHandler @ 008cc524 */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008cbabc"></a> `008cbabc` | `ff c3 07 d1` | sub sp,sp,#0x1f0 | `FALL_THROUGH`
<a id="insn-008cbac0"></a> `008cbac0` | `fd 7b 19 a9` | stp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-008cbac4"></a> `008cbac4` | `fc 6f 1a a9` | stp x28,x27,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-008cbac8"></a> `008cbac8` | `fa 67 1b a9` | stp x26,x25,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-008cbacc"></a> `008cbacc` | `f8 5f 1c a9` | stp x24,x23,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-008cbad0"></a> `008cbad0` | `f6 57 1d a9` | stp x22,x21,[sp, #0x1d0] | `FALL_THROUGH`
<a id="insn-008cbad4"></a> `008cbad4` | `f4 4f 1e a9` | stp x20,x19,[sp, #0x1e0] | `FALL_THROUGH`
<a id="insn-008cbad8"></a> `008cbad8` | `fd 43 06 91` | add x29,sp,#0x190 | `FALL_THROUGH`
<a id="insn-008cbadc"></a> `008cbadc` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008cbae0"></a> `008cbae0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008cbae4"></a> `008cbae4` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbae8"></a> `008cbae8` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008cbaec"></a> `008cbaec` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008cbaf0"></a> `008cbaf0` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbaf4"></a> `008cbaf4` | `a7 f1 ee 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-008cbaf8"></a> `008cbaf8` | `c8 1c 00 f0` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-008cbafc"></a> `008cbafc` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-008cbb00"></a> `008cbb00` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008cbb04"></a> `008cbb04` | `74 22 5d a9` | ldp x20,x8,[x19, #0x1d0] | `FALL_THROUGH`
<a id="insn-008cbb08"></a> `008cbb08` | `7f ea 00 f9` | str xzr,[x19, #0x1d0] | `FALL_THROUGH`
<a id="insn-008cbb0c"></a> `008cbb0c` | `7f fe 1d a9` | stp xzr,xzr,[x19, #0x1d8] | `FALL_THROUGH`
<a id="insn-008cbb10"></a> `008cbb10` | `f4 01 00 b4` | cbz x20,0x008cbb4c | `CONDITIONAL_JUMP`
<a id="insn-008cbb14"></a> `008cbb14` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-008cbb18"></a> `008cbb18` | `60 01 00 54` | b.eq 0x008cbb44 | `CONDITIONAL_JUMP`
<a id="insn-008cbb1c"></a> `008cbb1c` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-008cbb20"></a> `008cbb20` | `04 00 00 14` | b 0x008cbb30 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbb24"></a> `008cbb24` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008cbb28"></a> `008cbb28` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-008cbb2c"></a> `008cbb2c` | `c0 00 00 54` | b.eq 0x008cbb44 | `CONDITIONAL_JUMP`
<a id="insn-008cbb30"></a> `008cbb30` | `a0 8e 5e f8` | ldr x0,[x21, #-0x18]! | `FALL_THROUGH`
<a id="insn-008cbb34"></a> `008cbb34` | `80 ff ff b4` | cbz x0,0x008cbb24 | `CONDITIONAL_JUMP`
<a id="insn-008cbb38"></a> `008cbb38` | `00 01 1f f8` | stur x0,[x8, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbb3c"></a> `008cbb3c` | `a9 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbb40"></a> `008cbb40` | `f9 ff ff 17` | b 0x008cbb24 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbb44"></a> `008cbb44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008cbb48"></a> `008cbb48` | `a6 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbb4c"></a> `008cbb4c` | `c9 ce ff b0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-008cbb50"></a> `008cbb50` | `29 ed 27 91` | add x9,x9,#0x9fb | `FALL_THROUGH`
<a id="insn-008cbb54"></a> `008cbb54` | `ca 85 8e 52` | mov w10,#0x742e | `FALL_THROUGH`
<a id="insn-008cbb58"></a> `008cbb58` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008cbb5c"></a> `008cbb5c` | `c8 04 80 52` | mov w8,#0x26 | `FALL_THROUGH`
<a id="insn-008cbb60"></a> `008cbb60` | `6a ce ae 72` | movk w10,#0x7673, LSL #16 | `FALL_THROUGH`
<a id="insn-008cbb64"></a> `008cbb64` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbb68"></a> `008cbb68` | `ea 23 00 b9` | str w10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008cbb6c"></a> `008cbb6c` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-008cbb70"></a> `008cbb70` | `ff 93 00 39` | strb wzr,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-008cbb74"></a> `008cbb74` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbb78"></a> `008cbb78` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008cbb7c"></a> `008cbb7c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-008cbb80"></a> `008cbb80` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-008cbb84"></a> `008cbb84` | `1f 1a 09 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-008cbb88"></a> `008cbb88` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbb8c"></a> `008cbb8c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-008cbb90"></a> `008cbb90` | `68 00 00 36` | tbz w8,#0x0,0x008cbb9c | `CONDITIONAL_JUMP`
<a id="insn-008cbb94"></a> `008cbb94` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008cbb98"></a> `008cbb98` | `92 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbb9c"></a> `008cbb9c` | `94 0b 00 36` | tbz w20,#0x0,0x008cbd0c | `CONDITIONAL_JUMP`
<a id="insn-008cbba0"></a> `008cbba0` | `f9 f3 7e b2` | orr x25,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-008cbba4"></a> `008cbba4` | `1a 00 f8 92` | mov x26,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-008cbba8"></a> `008cbba8` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbbac"></a> `008cbbac` | `3c f0 ee 97` | bl 0x00487c9c | `UNCONDITIONAL_CALL`
<a id="insn-008cbbb0"></a> `008cbbb0` | `a0 0a 00 36` | tbz w0,#0x0,0x008cbd04 | `CONDITIONAL_JUMP`
<a id="insn-008cbbb4"></a> `008cbbb4` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-008cbbb8"></a> `008cbbb8` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbbbc"></a> `008cbbbc` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008cbbc0"></a> `008cbbc0` | `04 00 00 14` | b 0x008cbbd0 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbbc4"></a> `008cbbc4` | `60 47 00 b8` | str w0,[x27], #0x4 | `FALL_THROUGH`
<a id="insn-008cbbc8"></a> `008cbbc8` | `fb 0f 00 f9` | str x27,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008cbbcc"></a> `008cbbcc` | `94 06 00 11` | add w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-008cbbd0"></a> `008cbbd0` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbbd4"></a> `008cbbd4` | `3d f3 ee 97` | bl 0x004888c8 | `UNCONDITIONAL_CALL`
<a id="insn-008cbbd8"></a> `008cbbd8` | `9f 02 00 6b` | cmp w20,w0 | `FALL_THROUGH`
<a id="insn-008cbbdc"></a> `008cbbdc` | `6a 05 00 54` | b.ge 0x008cbc88 | `CONDITIONAL_JUMP`
<a id="insn-008cbbe0"></a> `008cbbe0` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbbe4"></a> `008cbbe4` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-008cbbe8"></a> `008cbbe8` | `31 f0 ee 97` | bl 0x00487cac | `UNCONDITIONAL_CALL`
<a id="insn-008cbbec"></a> `008cbbec` | `fb a3 41 a9` | ldp x27,x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008cbbf0"></a> `008cbbf0` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-008cbbf4"></a> `008cbbf4` | `83 fe ff 54` | b.cc 0x008cbbc4 | `CONDITIONAL_JUMP`
<a id="insn-008cbbf8"></a> `008cbbf8` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbbfc"></a> `008cbbfc` | `76 03 15 cb` | sub x22,x27,x21 | `FALL_THROUGH`
<a id="insn-008cbc00"></a> `008cbc00` | `db fe 42 93` | asr x27,x22,#0x2 | `FALL_THROUGH`
<a id="insn-008cbc04"></a> `008cbc04` | `69 07 00 91` | add x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-008cbc08"></a> `008cbc08` | `2a fd 7e d3` | lsr x10,x9,#0x3e | `FALL_THROUGH`
<a id="insn-008cbc0c"></a> `008cbc0c` | `2a 0e 00 b5` | cbnz x10,0x008cbdd0 | `CONDITIONAL_JUMP`
<a id="insn-008cbc10"></a> `008cbc10` | `08 01 15 cb` | sub x8,x8,x21 | `FALL_THROUGH`
<a id="insn-008cbc14"></a> `008cbc14` | `0a fd 41 93` | asr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008cbc18"></a> `008cbc18` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-008cbc1c"></a> `008cbc1c` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-008cbc20"></a> `008cbc20` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-008cbc24"></a> `008cbc24` | `3c 31 9a 9a` | csel x28,x9,x26,cc | `FALL_THROUGH`
<a id="insn-008cbc28"></a> `008cbc28` | `5c 01 00 b4` | cbz x28,0x008cbc50 | `CONDITIONAL_JUMP`
<a id="insn-008cbc2c"></a> `008cbc2c` | `88 ff 7e d3` | lsr x8,x28,#0x3e | `FALL_THROUGH`
<a id="insn-008cbc30"></a> `008cbc30` | `e8 0d 00 b5` | cbnz x8,0x008cbdec | `CONDITIONAL_JUMP`
<a id="insn-008cbc34"></a> `008cbc34` | `88 f7 7e d3` | lsl x8,x28,#0x2 | `FALL_THROUGH`
<a id="insn-008cbc38"></a> `008cbc38` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-008cbc3c"></a> `008cbc3c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-008cbc40"></a> `008cbc40` | `60 35 0e 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbc44"></a> `008cbc44` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-008cbc48"></a> `008cbc48` | `e0 03 18 2a` | mov w0,w24 | `FALL_THROUGH`
<a id="insn-008cbc4c"></a> `008cbc4c` | `02 00 00 14` | b 0x008cbc54 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbc50"></a> `008cbc50` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-008cbc54"></a> `008cbc54` | `fb 0a 1b 8b` | add x27,x23,x27, LSL #0x2 | `FALL_THROUGH`
<a id="insn-008cbc58"></a> `008cbc58` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-008cbc5c"></a> `008cbc5c` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-008cbc60"></a> `008cbc60` | `f8 0a 1c 8b` | add x24,x23,x28, LSL #0x2 | `FALL_THROUGH`
<a id="insn-008cbc64"></a> `008cbc64` | `60 47 00 b8` | str w0,[x27], #0x4 | `FALL_THROUGH`
<a id="insn-008cbc68"></a> `008cbc68` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-008cbc6c"></a> `008cbc6c` | `b1 35 0e 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-008cbc70"></a> `008cbc70` | `f7 6f 01 a9` | stp x23,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbc74"></a> `008cbc74` | `f8 13 00 f9` | str x24,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008cbc78"></a> `008cbc78` | `95 fa ff b4` | cbz x21,0x008cbbc8 | `CONDITIONAL_JUMP`
<a id="insn-008cbc7c"></a> `008cbc7c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-008cbc80"></a> `008cbc80` | `58 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbc84"></a> `008cbc84` | `d1 ff ff 17` | b 0x008cbbc8 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbc88"></a> `008cbc88` | `75 a2 5d a9` | ldp x21,x8,[x19, #0x1d8] | `FALL_THROUGH`
<a id="insn-008cbc8c"></a> `008cbc8c` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-008cbc90"></a> `008cbc90` | `62 02 00 54` | b.cs 0x008cbcdc | `CONDITIONAL_JUMP`
<a id="insn-008cbc94"></a> `008cbc94` | `bf 7e 00 a9` | stp xzr,xzr,[x21] | `FALL_THROUGH`
<a id="insn-008cbc98"></a> `008cbc98` | `bf 0a 00 f9` | str xzr,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-008cbc9c"></a> `008cbc9c` | `f4 23 41 a9` | ldp x20,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbca0"></a> `008cbca0` | `16 01 14 eb` | subs x22,x8,x20 | `FALL_THROUGH`
<a id="insn-008cbca4"></a> `008cbca4` | `60 01 00 54` | b.eq 0x008cbcd0 | `CONDITIONAL_JUMP`
<a id="insn-008cbca8"></a> `008cbca8` | `f6 0a f8 b7` | tbnz x22,#0x3f,0x008cbe04 | `CONDITIONAL_JUMP`
<a id="insn-008cbcac"></a> `008cbcac` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008cbcb0"></a> `008cbcb0` | `44 35 0e 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbcb4"></a> `008cbcb4` | `17 00 16 8b` | add x23,x0,x22 | `FALL_THROUGH`
<a id="insn-008cbcb8"></a> `008cbcb8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-008cbcbc"></a> `008cbcbc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-008cbcc0"></a> `008cbcc0` | `a0 02 00 a9` | stp x0,x0,[x21] | `FALL_THROUGH`
<a id="insn-008cbcc4"></a> `008cbcc4` | `b7 0a 00 f9` | str x23,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-008cbcc8"></a> `008cbcc8` | `9a 35 0e 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-008cbccc"></a> `008cbccc` | `b7 06 00 f9` | str x23,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-008cbcd0"></a> `008cbcd0` | `a0 62 00 91` | add x0,x21,#0x18 | `FALL_THROUGH`
<a id="insn-008cbcd4"></a> `008cbcd4` | `60 ee 00 f9` | str x0,[x19, #0x1d8] | `FALL_THROUGH`
<a id="insn-008cbcd8"></a> `008cbcd8` | `04 00 00 14` | b 0x008cbce8 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbcdc"></a> `008cbcdc` | `60 42 07 91` | add x0,x19,#0x1d0 | `FALL_THROUGH`
<a id="insn-008cbce0"></a> `008cbce0` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008cbce4"></a> `008cbce4` | `7f 29 f5 97` | bl 0x006162e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbce8"></a> `008cbce8` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cbcec"></a> `008cbcec` | `60 ee 00 f9` | str x0,[x19, #0x1d8] | `FALL_THROUGH`
<a id="insn-008cbcf0"></a> `008cbcf0` | `c8 f5 ff b4` | cbz x8,0x008cbba8 | `CONDITIONAL_JUMP`
<a id="insn-008cbcf4"></a> `008cbcf4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-008cbcf8"></a> `008cbcf8` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008cbcfc"></a> `008cbcfc` | `39 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd00"></a> `008cbd00` | `aa ff ff 17` | b 0x008cbba8 | `UNCONDITIONAL_JUMP`
<a id="insn-008cbd04"></a> `008cbd04` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbd08"></a> `008cbd08` | `30 f3 ee 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd0c"></a> `008cbd0c` | `88 1e 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-008cbd10"></a> `008cbd10` | `95 1e 00 90` | adrp x21,0xc9b000 | `FALL_THROUGH`
<a id="insn-008cbd14"></a> `008cbd14` | `f4 a3 00 91` | add x20,sp,#0x28 | `FALL_THROUGH`
<a id="insn-008cbd18"></a> `008cbd18` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-008cbd1c"></a> `008cbd1c` | `b5 76 47 f9` | ldr x21,[x21, #0xee8] | `FALL_THROUGH`
<a id="insn-008cbd20"></a> `008cbd20` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-008cbd24"></a> `008cbd24` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-008cbd28"></a> `008cbd28` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-008cbd2c"></a> `008cbd2c` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008cbd30"></a> `008cbd30` | `e9 3b 00 f9` | str x9,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008cbd34"></a> `008cbd34` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-008cbd38"></a> `008cbd38` | `a9 0e 40 f9` | ldr x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-008cbd3c"></a> `008cbd3c` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-008cbd40"></a> `008cbd40` | `88 1e 00 90` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-008cbd44"></a> `008cbd44` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-008cbd48"></a> `008cbd48` | `e9 e3 42 39` | ldrb w9,[sp, #0xb8] | `FALL_THROUGH`
<a id="insn-008cbd4c"></a> `008cbd4c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-008cbd50"></a> `008cbd50` | `e8 3f 00 f9` | str x8,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-008cbd54"></a> `008cbd54` | `69 00 00 36` | tbz w9,#0x0,0x008cbd60 | `CONDITIONAL_JUMP`
<a id="insn-008cbd58"></a> `008cbd58` | `e0 67 40 f9` | ldr x0,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-008cbd5c"></a> `008cbd5c` | `21 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd60"></a> `008cbd60` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-008cbd64"></a> `008cbd64` | `5b 35 0e 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd68"></a> `008cbd68` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-008cbd6c"></a> `008cbd6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008cbd70"></a> `008cbd70` | `5c 35 0e 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd74"></a> `008cbd74` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-008cbd78"></a> `008cbd78` | `5e 35 0e 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd7c"></a> `008cbd7c` | `e8 23 41 39` | ldrb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-008cbd80"></a> `008cbd80` | `68 00 00 36` | tbz w8,#0x0,0x008cbd8c | `CONDITIONAL_JUMP`
<a id="insn-008cbd84"></a> `008cbd84` | `e0 2f 40 f9` | ldr x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-008cbd88"></a> `008cbd88` | `16 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd8c"></a> `008cbd8c` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008cbd90"></a> `008cbd90` | `60 00 00 b4` | cbz x0,0x008cbd9c | `CONDITIONAL_JUMP`
<a id="insn-008cbd94"></a> `008cbd94` | `e0 1f 00 f9` | str x0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-008cbd98"></a> `008cbd98` | `12 35 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008cbd9c"></a> `008cbd9c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008cbda0"></a> `008cbda0` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008cbda4"></a> `008cbda4` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbda8"></a> `008cbda8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008cbdac"></a> `008cbdac` | `c1 07 00 54` | b.ne 0x008cbea4 | `CONDITIONAL_JUMP`
<a id="insn-008cbdb0"></a> `008cbdb0` | `f4 4f 5e a9` | ldp x20,x19,[sp, #0x1e0] | `FALL_THROUGH`
<a id="insn-008cbdb4"></a> `008cbdb4` | `f6 57 5d a9` | ldp x22,x21,[sp, #0x1d0] | `FALL_THROUGH`
<a id="insn-008cbdb8"></a> `008cbdb8` | `f8 5f 5c a9` | ldp x24,x23,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-008cbdbc"></a> `008cbdbc` | `fa 67 5b a9` | ldp x26,x25,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-008cbdc0"></a> `008cbdc0` | `fc 6f 5a a9` | ldp x28,x27,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-008cbdc4"></a> `008cbdc4` | `fd 7b 59 a9` | ldp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-008cbdc8"></a> `008cbdc8` | `ff c3 07 91` | add sp,sp,#0x1f0 | `FALL_THROUGH`
<a id="insn-008cbdcc"></a> `008cbdcc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008cbdd0"></a> `008cbdd0` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008cbdd4"></a> `008cbdd4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008cbdd8"></a> `008cbdd8` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbddc"></a> `008cbddc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008cbde0"></a> `008cbde0` | `21 06 00 54` | b.ne 0x008cbea4 | `CONDITIONAL_JUMP`
<a id="insn-008cbde4"></a> `008cbde4` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008cbde8"></a> `008cbde8` | `72 93 ee 97` | bl 0x00470bb0 | `CALL_TERMINATOR`
<a id="insn-008cbdec"></a> `008cbdec` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008cbdf0"></a> `008cbdf0` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008cbdf4"></a> `008cbdf4` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbdf8"></a> `008cbdf8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008cbdfc"></a> `008cbdfc` | `41 05 00 54` | b.ne 0x008cbea4 | `CONDITIONAL_JUMP`
<a id="insn-008cbe00"></a> `008cbe00` | `0c d5 ed 97` | bl 0x00441230 | `CALL_TERMINATOR`
<a id="insn-008cbe04"></a> `008cbe04` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008cbe08"></a> `008cbe08` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008cbe0c"></a> `008cbe0c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-008cbe10"></a> `008cbe10` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008cbe14"></a> `008cbe14` | `81 04 00 54` | b.ne 0x008cbea4 | `CONDITIONAL_JUMP`
<a id="insn-008cbe18"></a> `008cbe18` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-008cbe1c"></a> `008cbe1c` | `65 93 ee 97` | bl 0x00470bb0 | `CALL_TERMINATOR`
<a id="insn-008cbea4"></a> `008cbea4` | `db 34 0e 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008cbabc`](#insn-008cbabc) 範囲 `[['008cbabc', '008cbafb']]`
  - `FALL_THROUGH` [`008cbaf8`](#insn-008cbaf8) → [`008cbafc`](#insn-008cbafc)
- ブロック [`008cbafc`](#insn-008cbafc) 範囲 `[['008cbafc', '008cbb03']]`
  - `FALL_THROUGH` [`008cbb00`](#insn-008cbb00) → [`008cbb04`](#insn-008cbb04)
- ブロック [`008cbb04`](#insn-008cbb04) 範囲 `[['008cbb04', '008cbb0b']]`
  - `FALL_THROUGH` [`008cbb08`](#insn-008cbb08) → [`008cbb0c`](#insn-008cbb0c)
- ブロック [`008cbb0c`](#insn-008cbb0c) 範囲 `[['008cbb0c', '008cbb13']]`
  - `CONDITIONAL_JUMP` [`008cbb10`](#insn-008cbb10) → [`008cbb4c`](#insn-008cbb4c)
  - `FALL_THROUGH` [`008cbb10`](#insn-008cbb10) → [`008cbb14`](#insn-008cbb14)
- ブロック [`008cbb14`](#insn-008cbb14) 範囲 `[['008cbb14', '008cbb1b']]`
  - `CONDITIONAL_JUMP` [`008cbb18`](#insn-008cbb18) → [`008cbb44`](#insn-008cbb44)
  - `FALL_THROUGH` [`008cbb18`](#insn-008cbb18) → [`008cbb1c`](#insn-008cbb1c)
- ブロック [`008cbb1c`](#insn-008cbb1c) 範囲 `[['008cbb1c', '008cbb23']]`
  - `UNCONDITIONAL_JUMP` [`008cbb20`](#insn-008cbb20) → [`008cbb30`](#insn-008cbb30)
- ブロック [`008cbb24`](#insn-008cbb24) 範囲 `[['008cbb24', '008cbb2b']]`
  - `FALL_THROUGH` [`008cbb28`](#insn-008cbb28) → [`008cbb2c`](#insn-008cbb2c)
- ブロック [`008cbb2c`](#insn-008cbb2c) 範囲 `[['008cbb2c', '008cbb2f']]`
  - `CONDITIONAL_JUMP` [`008cbb2c`](#insn-008cbb2c) → [`008cbb44`](#insn-008cbb44)
  - `FALL_THROUGH` [`008cbb2c`](#insn-008cbb2c) → [`008cbb30`](#insn-008cbb30)
- ブロック [`008cbb30`](#insn-008cbb30) 範囲 `[['008cbb30', '008cbb33']]`
  - `FALL_THROUGH` [`008cbb30`](#insn-008cbb30) → [`008cbb34`](#insn-008cbb34)
- ブロック [`008cbb34`](#insn-008cbb34) 範囲 `[['008cbb34', '008cbb37']]`
  - `CONDITIONAL_JUMP` [`008cbb34`](#insn-008cbb34) → [`008cbb24`](#insn-008cbb24)
  - `FALL_THROUGH` [`008cbb34`](#insn-008cbb34) → [`008cbb38`](#insn-008cbb38)
- ブロック [`008cbb38`](#insn-008cbb38) 範囲 `[['008cbb38', '008cbb3b']]`
  - `FALL_THROUGH` [`008cbb38`](#insn-008cbb38) → [`008cbb3c`](#insn-008cbb3c)
- ブロック [`008cbb3c`](#insn-008cbb3c) 範囲 `[['008cbb3c', '008cbb43']]`
  - `UNCONDITIONAL_JUMP` [`008cbb40`](#insn-008cbb40) → [`008cbb24`](#insn-008cbb24)
- ブロック [`008cbb44`](#insn-008cbb44) 範囲 `[['008cbb44', '008cbb4b']]`
  - `FALL_THROUGH` [`008cbb48`](#insn-008cbb48) → [`008cbb4c`](#insn-008cbb4c)
- ブロック [`008cbb4c`](#insn-008cbb4c) 範囲 `[['008cbb4c', '008cbb7b']]`
  - `FALL_THROUGH` [`008cbb78`](#insn-008cbb78) → [`008cbb7c`](#insn-008cbb7c)
- ブロック [`008cbb7c`](#insn-008cbb7c) 範囲 `[['008cbb7c', '008cbb7f']]`
  - `FALL_THROUGH` [`008cbb7c`](#insn-008cbb7c) → [`008cbb80`](#insn-008cbb80)
- ブロック [`008cbb80`](#insn-008cbb80) 範囲 `[['008cbb80', '008cbb87']]`
  - `FALL_THROUGH` [`008cbb84`](#insn-008cbb84) → [`008cbb88`](#insn-008cbb88)
- ブロック [`008cbb88`](#insn-008cbb88) 範囲 `[['008cbb88', '008cbb93']]`
  - `CONDITIONAL_JUMP` [`008cbb90`](#insn-008cbb90) → [`008cbb9c`](#insn-008cbb9c)
  - `FALL_THROUGH` [`008cbb90`](#insn-008cbb90) → [`008cbb94`](#insn-008cbb94)
- ブロック [`008cbb94`](#insn-008cbb94) 範囲 `[['008cbb94', '008cbb9b']]`
  - `FALL_THROUGH` [`008cbb98`](#insn-008cbb98) → [`008cbb9c`](#insn-008cbb9c)
- ブロック [`008cbb9c`](#insn-008cbb9c) 範囲 `[['008cbb9c', '008cbb9f']]`
  - `CONDITIONAL_JUMP` [`008cbb9c`](#insn-008cbb9c) → [`008cbd0c`](#insn-008cbd0c)
  - `FALL_THROUGH` [`008cbb9c`](#insn-008cbb9c) → [`008cbba0`](#insn-008cbba0)
- ブロック [`008cbba0`](#insn-008cbba0) 範囲 `[['008cbba0', '008cbba7']]`
  - `FALL_THROUGH` [`008cbba4`](#insn-008cbba4) → [`008cbba8`](#insn-008cbba8)
- ブロック [`008cbba8`](#insn-008cbba8) 範囲 `[['008cbba8', '008cbbb3']]`
  - `CONDITIONAL_JUMP` [`008cbbb0`](#insn-008cbbb0) → [`008cbd04`](#insn-008cbd04)
  - `FALL_THROUGH` [`008cbbb0`](#insn-008cbbb0) → [`008cbbb4`](#insn-008cbbb4)
- ブロック [`008cbbb4`](#insn-008cbbb4) 範囲 `[['008cbbb4', '008cbbc3']]`
  - `UNCONDITIONAL_JUMP` [`008cbbc0`](#insn-008cbbc0) → [`008cbbd0`](#insn-008cbbd0)
- ブロック [`008cbbc4`](#insn-008cbbc4) 範囲 `[['008cbbc4', '008cbbc7']]`
  - `FALL_THROUGH` [`008cbbc4`](#insn-008cbbc4) → [`008cbbc8`](#insn-008cbbc8)
- ブロック [`008cbbc8`](#insn-008cbbc8) 範囲 `[['008cbbc8', '008cbbcf']]`
  - `FALL_THROUGH` [`008cbbcc`](#insn-008cbbcc) → [`008cbbd0`](#insn-008cbbd0)
- ブロック [`008cbbd0`](#insn-008cbbd0) 範囲 `[['008cbbd0', '008cbbdf']]`
  - `CONDITIONAL_JUMP` [`008cbbdc`](#insn-008cbbdc) → [`008cbc88`](#insn-008cbc88)
  - `FALL_THROUGH` [`008cbbdc`](#insn-008cbbdc) → [`008cbbe0`](#insn-008cbbe0)
- ブロック [`008cbbe0`](#insn-008cbbe0) 範囲 `[['008cbbe0', '008cbbf7']]`
  - `CONDITIONAL_JUMP` [`008cbbf4`](#insn-008cbbf4) → [`008cbbc4`](#insn-008cbbc4)
  - `FALL_THROUGH` [`008cbbf4`](#insn-008cbbf4) → [`008cbbf8`](#insn-008cbbf8)
- ブロック [`008cbbf8`](#insn-008cbbf8) 範囲 `[['008cbbf8', '008cbc0f']]`
  - `CONDITIONAL_JUMP` [`008cbc0c`](#insn-008cbc0c) → [`008cbdd0`](#insn-008cbdd0)
  - `FALL_THROUGH` [`008cbc0c`](#insn-008cbc0c) → [`008cbc10`](#insn-008cbc10)
- ブロック [`008cbc10`](#insn-008cbc10) 範囲 `[['008cbc10', '008cbc2b']]`
  - `CONDITIONAL_JUMP` [`008cbc28`](#insn-008cbc28) → [`008cbc50`](#insn-008cbc50)
  - `FALL_THROUGH` [`008cbc28`](#insn-008cbc28) → [`008cbc2c`](#insn-008cbc2c)
- ブロック [`008cbc2c`](#insn-008cbc2c) 範囲 `[['008cbc2c', '008cbc33']]`
  - `CONDITIONAL_JUMP` [`008cbc30`](#insn-008cbc30) → [`008cbdec`](#insn-008cbdec)
  - `FALL_THROUGH` [`008cbc30`](#insn-008cbc30) → [`008cbc34`](#insn-008cbc34)
- ブロック [`008cbc34`](#insn-008cbc34) 範囲 `[['008cbc34', '008cbc4f']]`
  - `UNCONDITIONAL_JUMP` [`008cbc4c`](#insn-008cbc4c) → [`008cbc54`](#insn-008cbc54)
- ブロック [`008cbc50`](#insn-008cbc50) 範囲 `[['008cbc50', '008cbc53']]`
  - `FALL_THROUGH` [`008cbc50`](#insn-008cbc50) → [`008cbc54`](#insn-008cbc54)
- ブロック [`008cbc54`](#insn-008cbc54) 範囲 `[['008cbc54', '008cbc7b']]`
  - `CONDITIONAL_JUMP` [`008cbc78`](#insn-008cbc78) → [`008cbbc8`](#insn-008cbbc8)
  - `FALL_THROUGH` [`008cbc78`](#insn-008cbc78) → [`008cbc7c`](#insn-008cbc7c)
- ブロック [`008cbc7c`](#insn-008cbc7c) 範囲 `[['008cbc7c', '008cbc87']]`
  - `UNCONDITIONAL_JUMP` [`008cbc84`](#insn-008cbc84) → [`008cbbc8`](#insn-008cbbc8)
- ブロック [`008cbc88`](#insn-008cbc88) 範囲 `[['008cbc88', '008cbc93']]`
  - `CONDITIONAL_JUMP` [`008cbc90`](#insn-008cbc90) → [`008cbcdc`](#insn-008cbcdc)
  - `FALL_THROUGH` [`008cbc90`](#insn-008cbc90) → [`008cbc94`](#insn-008cbc94)
- ブロック [`008cbc94`](#insn-008cbc94) 範囲 `[['008cbc94', '008cbca7']]`
  - `CONDITIONAL_JUMP` [`008cbca4`](#insn-008cbca4) → [`008cbcd0`](#insn-008cbcd0)
  - `FALL_THROUGH` [`008cbca4`](#insn-008cbca4) → [`008cbca8`](#insn-008cbca8)
- ブロック [`008cbca8`](#insn-008cbca8) 範囲 `[['008cbca8', '008cbcab']]`
  - `CONDITIONAL_JUMP` [`008cbca8`](#insn-008cbca8) → [`008cbe04`](#insn-008cbe04)
  - `FALL_THROUGH` [`008cbca8`](#insn-008cbca8) → [`008cbcac`](#insn-008cbcac)
- ブロック [`008cbcac`](#insn-008cbcac) 範囲 `[['008cbcac', '008cbccf']]`
  - `FALL_THROUGH` [`008cbccc`](#insn-008cbccc) → [`008cbcd0`](#insn-008cbcd0)
- ブロック [`008cbcd0`](#insn-008cbcd0) 範囲 `[['008cbcd0', '008cbcdb']]`
  - `UNCONDITIONAL_JUMP` [`008cbcd8`](#insn-008cbcd8) → [`008cbce8`](#insn-008cbce8)
- ブロック [`008cbcdc`](#insn-008cbcdc) 範囲 `[['008cbcdc', '008cbce7']]`
  - `FALL_THROUGH` [`008cbce4`](#insn-008cbce4) → [`008cbce8`](#insn-008cbce8)
- ブロック [`008cbce8`](#insn-008cbce8) 範囲 `[['008cbce8', '008cbcf3']]`
  - `CONDITIONAL_JUMP` [`008cbcf0`](#insn-008cbcf0) → [`008cbba8`](#insn-008cbba8)
  - `FALL_THROUGH` [`008cbcf0`](#insn-008cbcf0) → [`008cbcf4`](#insn-008cbcf4)
- ブロック [`008cbcf4`](#insn-008cbcf4) 範囲 `[['008cbcf4', '008cbd03']]`
  - `UNCONDITIONAL_JUMP` [`008cbd00`](#insn-008cbd00) → [`008cbba8`](#insn-008cbba8)
- ブロック [`008cbd04`](#insn-008cbd04) 範囲 `[['008cbd04', '008cbd0b']]`
  - `FALL_THROUGH` [`008cbd08`](#insn-008cbd08) → [`008cbd0c`](#insn-008cbd0c)
- ブロック [`008cbd0c`](#insn-008cbd0c) 範囲 `[['008cbd0c', '008cbd0f']]`
  - `FALL_THROUGH` [`008cbd0c`](#insn-008cbd0c) → [`008cbd10`](#insn-008cbd10)
- ブロック [`008cbd10`](#insn-008cbd10) 範囲 `[['008cbd10', '008cbd2f']]`
  - `FALL_THROUGH` [`008cbd2c`](#insn-008cbd2c) → [`008cbd30`](#insn-008cbd30)
- ブロック [`008cbd30`](#insn-008cbd30) 範囲 `[['008cbd30', '008cbd37']]`
  - `FALL_THROUGH` [`008cbd34`](#insn-008cbd34) → [`008cbd38`](#insn-008cbd38)
- ブロック [`008cbd38`](#insn-008cbd38) 範囲 `[['008cbd38', '008cbd57']]`
  - `CONDITIONAL_JUMP` [`008cbd54`](#insn-008cbd54) → [`008cbd60`](#insn-008cbd60)
  - `FALL_THROUGH` [`008cbd54`](#insn-008cbd54) → [`008cbd58`](#insn-008cbd58)
- ブロック [`008cbd58`](#insn-008cbd58) 範囲 `[['008cbd58', '008cbd5f']]`
  - `FALL_THROUGH` [`008cbd5c`](#insn-008cbd5c) → [`008cbd60`](#insn-008cbd60)
- ブロック [`008cbd60`](#insn-008cbd60) 範囲 `[['008cbd60', '008cbd83']]`
  - `CONDITIONAL_JUMP` [`008cbd80`](#insn-008cbd80) → [`008cbd8c`](#insn-008cbd8c)
  - `FALL_THROUGH` [`008cbd80`](#insn-008cbd80) → [`008cbd84`](#insn-008cbd84)
- ブロック [`008cbd84`](#insn-008cbd84) 範囲 `[['008cbd84', '008cbd8b']]`
  - `FALL_THROUGH` [`008cbd88`](#insn-008cbd88) → [`008cbd8c`](#insn-008cbd8c)
- ブロック [`008cbd8c`](#insn-008cbd8c) 範囲 `[['008cbd8c', '008cbd93']]`
  - `CONDITIONAL_JUMP` [`008cbd90`](#insn-008cbd90) → [`008cbd9c`](#insn-008cbd9c)
  - `FALL_THROUGH` [`008cbd90`](#insn-008cbd90) → [`008cbd94`](#insn-008cbd94)
- ブロック [`008cbd94`](#insn-008cbd94) 範囲 `[['008cbd94', '008cbd9b']]`
  - `FALL_THROUGH` [`008cbd98`](#insn-008cbd98) → [`008cbd9c`](#insn-008cbd9c)
- ブロック [`008cbd9c`](#insn-008cbd9c) 範囲 `[['008cbd9c', '008cbda3']]`
  - `FALL_THROUGH` [`008cbda0`](#insn-008cbda0) → [`008cbda4`](#insn-008cbda4)
- ブロック [`008cbda4`](#insn-008cbda4) 範囲 `[['008cbda4', '008cbdaf']]`
  - `CONDITIONAL_JUMP` [`008cbdac`](#insn-008cbdac) → [`008cbea4`](#insn-008cbea4)
  - `FALL_THROUGH` [`008cbdac`](#insn-008cbdac) → [`008cbdb0`](#insn-008cbdb0)
- ブロック [`008cbdb0`](#insn-008cbdb0) 範囲 `[['008cbdb0', '008cbdb7']]`
  - `FALL_THROUGH` [`008cbdb4`](#insn-008cbdb4) → [`008cbdb8`](#insn-008cbdb8)
- ブロック [`008cbdb8`](#insn-008cbdb8) 範囲 `[['008cbdb8', '008cbdcf']]`
- ブロック [`008cbdd0`](#insn-008cbdd0) 範囲 `[['008cbdd0', '008cbdd7']]`
  - `FALL_THROUGH` [`008cbdd4`](#insn-008cbdd4) → [`008cbdd8`](#insn-008cbdd8)
- ブロック [`008cbdd8`](#insn-008cbdd8) 範囲 `[['008cbdd8', '008cbde3']]`
  - `CONDITIONAL_JUMP` [`008cbde0`](#insn-008cbde0) → [`008cbea4`](#insn-008cbea4)
  - `FALL_THROUGH` [`008cbde0`](#insn-008cbde0) → [`008cbde4`](#insn-008cbde4)
- ブロック [`008cbde4`](#insn-008cbde4) 範囲 `[['008cbde4', '008cbdeb']]`
- ブロック [`008cbdec`](#insn-008cbdec) 範囲 `[['008cbdec', '008cbdff']]`
  - `CONDITIONAL_JUMP` [`008cbdfc`](#insn-008cbdfc) → [`008cbea4`](#insn-008cbea4)
  - `FALL_THROUGH` [`008cbdfc`](#insn-008cbdfc) → [`008cbe00`](#insn-008cbe00)
- ブロック [`008cbe00`](#insn-008cbe00) 範囲 `[['008cbe00', '008cbe03']]`
- ブロック [`008cbe04`](#insn-008cbe04) 範囲 `[['008cbe04', '008cbe17']]`
  - `CONDITIONAL_JUMP` [`008cbe14`](#insn-008cbe14) → [`008cbea4`](#insn-008cbea4)
  - `FALL_THROUGH` [`008cbe14`](#insn-008cbe14) → [`008cbe18`](#insn-008cbe18)
- ブロック [`008cbe18`](#insn-008cbe18) 範囲 `[['008cbe18', '008cbe1f']]`
- ブロック [`008cbea4`](#insn-008cbea4) 範囲 `[['008cbea4', '008cbea7']]`

## 命令位置別の参照

- [`008cbac0`](#insn-008cbac0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbac4`](#insn-008cbac4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbac8`](#insn-008cbac8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbacc`](#insn-008cbacc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbad0`](#insn-008cbad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbad4`](#insn-008cbad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbae8`](#insn-008cbae8) → `Stack[-0x1e8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbaf0`](#insn-008cbaf0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbaf4`](#insn-008cbaf4) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`008cbb00`](#insn-008cbb00) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`008cbb00`](#insn-008cbb00) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb10`](#insn-008cbb10) → [`008cbb4c`](#insn-008cbb4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb18`](#insn-008cbb18) → [`008cbb44`](#insn-008cbb44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb20`](#insn-008cbb20) → [`008cbb30`](#insn-008cbb30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb2c`](#insn-008cbb2c) → [`008cbb44`](#insn-008cbb44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb34`](#insn-008cbb34) → [`008cbb24`](#insn-008cbb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb3c`](#insn-008cbb3c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbb40`](#insn-008cbb40) → [`008cbb24`](#insn-008cbb24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb48`](#insn-008cbb48) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbb58`](#insn-008cbb58) → `002a49fb`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008cbb64`](#insn-008cbb64) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb68`](#insn-008cbb68) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb6c`](#insn-008cbb6c) → `Stack[-0x1df]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb70`](#insn-008cbb70) → `Stack[-0x1cc]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb84`](#insn-008cbb84) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`008cbb88`](#insn-008cbb88) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb90`](#insn-008cbb90) → [`008cbb9c`](#insn-008cbb9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb94`](#insn-008cbb94) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbb98`](#insn-008cbb98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbb9c`](#insn-008cbb9c) → [`008cbd0c`](#insn-008cbd0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbac`](#insn-008cbbac) → [`00487c9c`](../00487/00487c9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487c9c` · 推定シンボル `None` · 推定型 `None`
- [`008cbbb0`](#insn-008cbbb0) → [`008cbd04`](#insn-008cbd04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbb8`](#insn-008cbbb8) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbbc`](#insn-008cbbbc) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbc0`](#insn-008cbbc0) → [`008cbbd0`](#insn-008cbbd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbc8`](#insn-008cbbc8) → `Stack[-0x1d8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbd4`](#insn-008cbbd4) → [`004888c8`](../00488/004888c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004888c8` · 推定シンボル `None` · 推定型 `None`
- [`008cbbdc`](#insn-008cbbdc) → [`008cbc88`](#insn-008cbc88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbe8`](#insn-008cbbe8) → [`00487cac`](../00487/00487cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487cac` · 推定シンボル `None` · 推定型 `None`
- [`008cbbec`](#insn-008cbbec) → `Stack[-0x1d8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbf4`](#insn-008cbbf4) → [`008cbbc4`](#insn-008cbbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbbf8`](#insn-008cbbf8) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc0c`](#insn-008cbc0c) → [`008cbdd0`](#insn-008cbdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc28`](#insn-008cbc28) → [`008cbc50`](#insn-008cbc50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc30`](#insn-008cbc30) → [`008cbdec`](#insn-008cbdec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc40`](#insn-008cbc40) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`008cbc4c`](#insn-008cbc4c) → [`008cbc54`](#insn-008cbc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc6c`](#insn-008cbc6c) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`008cbc70`](#insn-008cbc70) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc74`](#insn-008cbc74) → `Stack[-0x1d0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc78`](#insn-008cbc78) → [`008cbbc8`](#insn-008cbbc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc80`](#insn-008cbc80) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbc84`](#insn-008cbc84) → [`008cbbc8`](#insn-008cbbc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc90`](#insn-008cbc90) → [`008cbcdc`](#insn-008cbcdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbc9c`](#insn-008cbc9c) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbca4`](#insn-008cbca4) → [`008cbcd0`](#insn-008cbcd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbca8`](#insn-008cbca8) → [`008cbe04`](#insn-008cbe04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbcb0`](#insn-008cbcb0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`008cbcc8`](#insn-008cbcc8) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`008cbcd8`](#insn-008cbcd8) → [`008cbce8`](#insn-008cbce8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbce4`](#insn-008cbce4) → [`006162e0`](../00616/006162e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006162e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbce8`](#insn-008cbce8) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbcf0`](#insn-008cbcf0) → [`008cbba8`](#insn-008cbba8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbcf8`](#insn-008cbcf8) → `Stack[-0x1d8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbcfc`](#insn-008cbcfc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd00`](#insn-008cbd00) → [`008cbba8`](#insn-008cbba8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd08`](#insn-008cbd08) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`008cbd18`](#insn-008cbd18) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008cbd1c`](#insn-008cbd1c) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008cbd24`](#insn-008cbd24) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`008cbd2c`](#insn-008cbd2c) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`008cbd2c`](#insn-008cbd2c) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd30`](#insn-008cbd30) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008cbd30`](#insn-008cbd30) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd34`](#insn-008cbd34) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`008cbd38`](#insn-008cbd38) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`008cbd3c`](#insn-008cbd3c) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008cbd44`](#insn-008cbd44) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008cbd48`](#insn-008cbd48) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd50`](#insn-008cbd50) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`008cbd50`](#insn-008cbd50) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd54`](#insn-008cbd54) → [`008cbd60`](#insn-008cbd60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd58`](#insn-008cbd58) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd5c`](#insn-008cbd5c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd64`](#insn-008cbd64) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd68`](#insn-008cbd68) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`008cbd70`](#insn-008cbd70) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd78`](#insn-008cbd78) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd7c`](#insn-008cbd7c) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd80`](#insn-008cbd80) → [`008cbd8c`](#insn-008cbd8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd84`](#insn-008cbd84) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd88`](#insn-008cbd88) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd8c`](#insn-008cbd8c) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd90`](#insn-008cbd90) → [`008cbd9c`](#insn-008cbd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd94`](#insn-008cbd94) → `Stack[-0x1b8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbd98`](#insn-008cbd98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008cbd9c`](#insn-008cbd9c) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbda4`](#insn-008cbda4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdac`](#insn-008cbdac) → [`008cbea4`](#insn-008cbea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdb0`](#insn-008cbdb0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdb4`](#insn-008cbdb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdb8`](#insn-008cbdb8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdbc`](#insn-008cbdbc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdc0`](#insn-008cbdc0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdc4`](#insn-008cbdc4) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdd0`](#insn-008cbdd0) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdd8`](#insn-008cbdd8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbde0`](#insn-008cbde0) → [`008cbea4`](#insn-008cbea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbde8`](#insn-008cbde8) → [`00470bb0`](../00470/00470bb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00470bb0` · 推定シンボル `None` · 推定型 `None`
- [`008cbdec`](#insn-008cbdec) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdf4`](#insn-008cbdf4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbdfc`](#insn-008cbdfc) → [`008cbea4`](#insn-008cbea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbe00`](#insn-008cbe00) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`
- [`008cbe04`](#insn-008cbe04) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbe0c`](#insn-008cbe0c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbe14`](#insn-008cbe14) → [`008cbea4`](#insn-008cbea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cbe1c`](#insn-008cbe1c) → [`00470bb0`](../00470/00470bb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00470bb0` · 推定シンボル `None` · 推定型 `None`
- [`008cbea4`](#insn-008cbea4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008cbac0`](#insn-008cbac0)

~~~json
{
  "source": "008cbac0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbac4`](#insn-008cbac4)

~~~json
{
  "source": "008cbac4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbac8`](#insn-008cbac8)

~~~json
{
  "source": "008cbac8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbacc`](#insn-008cbacc)

~~~json
{
  "source": "008cbacc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbad0`](#insn-008cbad0)

~~~json
{
  "source": "008cbad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbad4`](#insn-008cbad4)

~~~json
{
  "source": "008cbad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbae8`](#insn-008cbae8)

~~~json
{
  "source": "008cbae8",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbaf0`](#insn-008cbaf0)

~~~json
{
  "source": "008cbaf0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbaf4`](#insn-008cbaf4)

~~~json
{
  "source": "008cbaf4",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbb00`](#insn-008cbb00)

~~~json
{
  "source": "008cbb00",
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
- 参照命令 [`008cbb00`](#insn-008cbb00)

~~~json
{
  "source": "008cbb00",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb10`](#insn-008cbb10)

~~~json
{
  "source": "008cbb10",
  "target": "008cbb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb18`](#insn-008cbb18)

~~~json
{
  "source": "008cbb18",
  "target": "008cbb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb20`](#insn-008cbb20)

~~~json
{
  "source": "008cbb20",
  "target": "008cbb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb2c`](#insn-008cbb2c)

~~~json
{
  "source": "008cbb2c",
  "target": "008cbb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb34`](#insn-008cbb34)

~~~json
{
  "source": "008cbb34",
  "target": "008cbb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb3c`](#insn-008cbb3c)

~~~json
{
  "source": "008cbb3c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbb40`](#insn-008cbb40)

~~~json
{
  "source": "008cbb40",
  "target": "008cbb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb48`](#insn-008cbb48)

~~~json
{
  "source": "008cbb48",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbb58`](#insn-008cbb58)

~~~json
{
  "source": "008cbb58",
  "target": "002a49fb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a49fb",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "4e79616e636f6d626f46696c7465722e74737600",
  "capture_start": "002a49fb",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008cbb64`](#insn-008cbb64)

~~~json
{
  "source": "008cbb64",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb68`](#insn-008cbb68)

~~~json
{
  "source": "008cbb68",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb6c`](#insn-008cbb6c)

~~~json
{
  "source": "008cbb6c",
  "target": "Stack[-0x1df]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb70`](#insn-008cbb70)

~~~json
{
  "source": "008cbb70",
  "target": "Stack[-0x1cc]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb84`](#insn-008cbb84)

~~~json
{
  "source": "008cbb84",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbb88`](#insn-008cbb88)

~~~json
{
  "source": "008cbb88",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb90`](#insn-008cbb90)

~~~json
{
  "source": "008cbb90",
  "target": "008cbb9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb94`](#insn-008cbb94)

~~~json
{
  "source": "008cbb94",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbb98`](#insn-008cbb98)

~~~json
{
  "source": "008cbb98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbb9c`](#insn-008cbb9c)

~~~json
{
  "source": "008cbb9c",
  "target": "008cbd0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbac`](#insn-008cbbac)

~~~json
{
  "source": "008cbbac",
  "target": "00487c9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbbb0`](#insn-008cbbb0)

~~~json
{
  "source": "008cbbb0",
  "target": "008cbd04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbb8`](#insn-008cbbb8)

~~~json
{
  "source": "008cbbb8",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbbc`](#insn-008cbbbc)

~~~json
{
  "source": "008cbbbc",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbc0`](#insn-008cbbc0)

~~~json
{
  "source": "008cbbc0",
  "target": "008cbbd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbc8`](#insn-008cbbc8)

~~~json
{
  "source": "008cbbc8",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbd4`](#insn-008cbbd4)

~~~json
{
  "source": "008cbbd4",
  "target": "004888c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbbdc`](#insn-008cbbdc)

~~~json
{
  "source": "008cbbdc",
  "target": "008cbc88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbe8`](#insn-008cbbe8)

~~~json
{
  "source": "008cbbe8",
  "target": "00487cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbbec`](#insn-008cbbec)

~~~json
{
  "source": "008cbbec",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbf4`](#insn-008cbbf4)

~~~json
{
  "source": "008cbbf4",
  "target": "008cbbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbbf8`](#insn-008cbbf8)

~~~json
{
  "source": "008cbbf8",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc0c`](#insn-008cbc0c)

~~~json
{
  "source": "008cbc0c",
  "target": "008cbdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc28`](#insn-008cbc28)

~~~json
{
  "source": "008cbc28",
  "target": "008cbc50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc30`](#insn-008cbc30)

~~~json
{
  "source": "008cbc30",
  "target": "008cbdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc40`](#insn-008cbc40)

~~~json
{
  "source": "008cbc40",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbc4c`](#insn-008cbc4c)

~~~json
{
  "source": "008cbc4c",
  "target": "008cbc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc6c`](#insn-008cbc6c)

~~~json
{
  "source": "008cbc6c",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbc70`](#insn-008cbc70)

~~~json
{
  "source": "008cbc70",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc74`](#insn-008cbc74)

~~~json
{
  "source": "008cbc74",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc78`](#insn-008cbc78)

~~~json
{
  "source": "008cbc78",
  "target": "008cbbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc80`](#insn-008cbc80)

~~~json
{
  "source": "008cbc80",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbc84`](#insn-008cbc84)

~~~json
{
  "source": "008cbc84",
  "target": "008cbbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc90`](#insn-008cbc90)

~~~json
{
  "source": "008cbc90",
  "target": "008cbcdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbc9c`](#insn-008cbc9c)

~~~json
{
  "source": "008cbc9c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbca4`](#insn-008cbca4)

~~~json
{
  "source": "008cbca4",
  "target": "008cbcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbca8`](#insn-008cbca8)

~~~json
{
  "source": "008cbca8",
  "target": "008cbe04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbcb0`](#insn-008cbcb0)

~~~json
{
  "source": "008cbcb0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbcc8`](#insn-008cbcc8)

~~~json
{
  "source": "008cbcc8",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbcd8`](#insn-008cbcd8)

~~~json
{
  "source": "008cbcd8",
  "target": "008cbce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbce4`](#insn-008cbce4)

~~~json
{
  "source": "008cbce4",
  "target": "006162e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbce8`](#insn-008cbce8)

~~~json
{
  "source": "008cbce8",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbcf0`](#insn-008cbcf0)

~~~json
{
  "source": "008cbcf0",
  "target": "008cbba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbcf8`](#insn-008cbcf8)

~~~json
{
  "source": "008cbcf8",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbcfc`](#insn-008cbcfc)

~~~json
{
  "source": "008cbcfc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd00`](#insn-008cbd00)

~~~json
{
  "source": "008cbd00",
  "target": "008cbba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd08`](#insn-008cbd08)

~~~json
{
  "source": "008cbd08",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd18`](#insn-008cbd18)

~~~json
{
  "source": "008cbd18",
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
- 参照命令 [`008cbd1c`](#insn-008cbd1c)

~~~json
{
  "source": "008cbd1c",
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
- 参照命令 [`008cbd24`](#insn-008cbd24)

~~~json
{
  "source": "008cbd24",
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
- 参照命令 [`008cbd2c`](#insn-008cbd2c)

~~~json
{
  "source": "008cbd2c",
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
- 参照命令 [`008cbd2c`](#insn-008cbd2c)

~~~json
{
  "source": "008cbd2c",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd30`](#insn-008cbd30)

~~~json
{
  "source": "008cbd30",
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
- 参照命令 [`008cbd30`](#insn-008cbd30)

~~~json
{
  "source": "008cbd30",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd34`](#insn-008cbd34)

~~~json
{
  "source": "008cbd34",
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
- 参照命令 [`008cbd38`](#insn-008cbd38)

~~~json
{
  "source": "008cbd38",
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
- 参照命令 [`008cbd3c`](#insn-008cbd3c)

~~~json
{
  "source": "008cbd3c",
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
- 参照命令 [`008cbd44`](#insn-008cbd44)

~~~json
{
  "source": "008cbd44",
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
- 参照命令 [`008cbd48`](#insn-008cbd48)

~~~json
{
  "source": "008cbd48",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd50`](#insn-008cbd50)

~~~json
{
  "source": "008cbd50",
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
- 参照命令 [`008cbd50`](#insn-008cbd50)

~~~json
{
  "source": "008cbd50",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd54`](#insn-008cbd54)

~~~json
{
  "source": "008cbd54",
  "target": "008cbd60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd58`](#insn-008cbd58)

~~~json
{
  "source": "008cbd58",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd5c`](#insn-008cbd5c)

~~~json
{
  "source": "008cbd5c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd64`](#insn-008cbd64)

~~~json
{
  "source": "008cbd64",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd68`](#insn-008cbd68)

~~~json
{
  "source": "008cbd68",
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
- 参照命令 [`008cbd70`](#insn-008cbd70)

~~~json
{
  "source": "008cbd70",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd78`](#insn-008cbd78)

~~~json
{
  "source": "008cbd78",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd7c`](#insn-008cbd7c)

~~~json
{
  "source": "008cbd7c",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd80`](#insn-008cbd80)

~~~json
{
  "source": "008cbd80",
  "target": "008cbd8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd84`](#insn-008cbd84)

~~~json
{
  "source": "008cbd84",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd88`](#insn-008cbd88)

~~~json
{
  "source": "008cbd88",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd8c`](#insn-008cbd8c)

~~~json
{
  "source": "008cbd8c",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd90`](#insn-008cbd90)

~~~json
{
  "source": "008cbd90",
  "target": "008cbd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd94`](#insn-008cbd94)

~~~json
{
  "source": "008cbd94",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbd98`](#insn-008cbd98)

~~~json
{
  "source": "008cbd98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbd9c`](#insn-008cbd9c)

~~~json
{
  "source": "008cbd9c",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbda4`](#insn-008cbda4)

~~~json
{
  "source": "008cbda4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdac`](#insn-008cbdac)

~~~json
{
  "source": "008cbdac",
  "target": "008cbea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdb0`](#insn-008cbdb0)

~~~json
{
  "source": "008cbdb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdb4`](#insn-008cbdb4)

~~~json
{
  "source": "008cbdb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdb8`](#insn-008cbdb8)

~~~json
{
  "source": "008cbdb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdbc`](#insn-008cbdbc)

~~~json
{
  "source": "008cbdbc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdc0`](#insn-008cbdc0)

~~~json
{
  "source": "008cbdc0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdc4`](#insn-008cbdc4)

~~~json
{
  "source": "008cbdc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdd0`](#insn-008cbdd0)

~~~json
{
  "source": "008cbdd0",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdd8`](#insn-008cbdd8)

~~~json
{
  "source": "008cbdd8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbde0`](#insn-008cbde0)

~~~json
{
  "source": "008cbde0",
  "target": "008cbea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbde8`](#insn-008cbde8)

~~~json
{
  "source": "008cbde8",
  "target": "00470bb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbdec`](#insn-008cbdec)

~~~json
{
  "source": "008cbdec",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdf4`](#insn-008cbdf4)

~~~json
{
  "source": "008cbdf4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbdfc`](#insn-008cbdfc)

~~~json
{
  "source": "008cbdfc",
  "target": "008cbea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbe00`](#insn-008cbe00)

~~~json
{
  "source": "008cbe00",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbe04`](#insn-008cbe04)

~~~json
{
  "source": "008cbe04",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbe0c`](#insn-008cbe0c)

~~~json
{
  "source": "008cbe0c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbe14`](#insn-008cbe14)

~~~json
{
  "source": "008cbe14",
  "target": "008cbea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cbe1c`](#insn-008cbe1c)

~~~json
{
  "source": "008cbe1c",
  "target": "00470bb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cbea4`](#insn-008cbea4)

~~~json
{
  "source": "008cbea4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
