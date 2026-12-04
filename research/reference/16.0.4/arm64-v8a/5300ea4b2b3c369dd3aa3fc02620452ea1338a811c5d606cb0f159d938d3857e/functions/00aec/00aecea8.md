# 00aecea8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aecc24`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aec/00aecc24.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-8312f7000b7f5043c87a2ef34619fe14)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aecea8",
  "name": "FUN_00aecea8",
  "size": 872,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d5e6a4813158434f23517dfe3aec579227559d0c1c2f2ffc19c0954516015e1a",
  "source_text_sha256": "d5e6a4813158434f23517dfe3aec579227559d0c1c2f2ffc19c0954516015e1a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aecea8",
        "00aed20b"
      ],
      [
        "00aed280",
        "00aed283"
      ]
    ],
    "bytes_sha256": "0cbe986f762b82aa603bc664ce87ced728ff13f5b025b32bf1e936ae83a7ddb7",
    "instruction_count": 218,
    "instruction_bytes": 872,
    "body_bytes": 872,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00af141c](../00af1/00af141c.md)
- [00af19d4](../00af1/00af19d4.md)

## 呼び出し先

- [0047e97c](../0047e/0047e97c.md)
- [0048d1c4](../0048d/0048d1c4.md)
- [00666164](../00666/00666164.md)
- [00c55020](../00c55/00c55020.md)
- [00c59160](../00c59/00c59160.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59940](../00c59/00c59940.md)

## 関連文字列（未確認候補）

~~~text
"uni.imgcut"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7590 bytes

~~~c

void FUN_00aecea8(long param_1)

{
  byte *pbVar1;
  uint uVar2;
  long lVar3;
  long *plVar4;
  undefined8 uVar5;
  ulong uVar6;
  int iVar7;
  long lVar8;
  long *plVar9;
  long *plVar10;
  char *pcVar11;
  long lVar12;
  byte local_d0 [11];
  undefined1 local_c5;
  void *local_c0;
  byte local_b8 [8];
  undefined1 local_b0;
  void *local_a8;
  ulong local_a0;
  long *plStack_98;
  void *local_90;
  long local_80;
  long *plStack_78;
  long local_68;
  
                    /* try { // try from 00aeceb0 to 00becebf has its CatchHandler @ 00aed170 */
  lVar3 = tpidr_el0;
                    /* try { // try from 00aeced0 to 00beced7 has its CatchHandler @ 00aed1b4 */
  local_68 = *(long *)(lVar3 + 0x28);
                    /* try { // try from 00aeced8 to 00becf67 has its CatchHandler @ 00aec2ec */
  if (DAT_00ca5cb8 == 0) {
    lVar8 = 0;
  }
  else {
    lVar8 = __dynamic_cast(DAT_00ca5cb8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c67188,
                           &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c8ec80,0);
  }
  lVar12 = 0;
  pcVar11 = (char *)((ulong)local_d0 | 1);
  plVar9 = (long *)(lVar8 + 0x348);
  do {
    lVar8 = param_1 + 0xc5b8 + (long)*(int *)((long)&DWORD_0039b97c + param_1) * 0x2c;
    pbVar1 = (byte *)(param_1 + 0xc5b8 +
                     lVar12 + (long)*(int *)((long)&DWORD_0039b97c + param_1) * 0x2c);
                    /* try { // try from 00aecf68 to 00becf73 has its CatchHandler @ 00aed18c */
                    /* try { // try from 00aecf74 to 00becfbf has its CatchHandler @ 00aec2ec */
    uVar2 = (uint)(*(byte *)(lVar8 + 0x2a) ^ pbVar1[2]) << 0x10 |
            (uint)(*(byte *)(lVar8 + 0x2b) ^ pbVar1[3]) << 0x18 |
            (uint)(*(byte *)(lVar8 + 0x29) ^ pbVar1[1]) << 8 |
            (uint)(*(byte *)(lVar8 + 0x28) ^ *pbVar1);
    if (uVar2 == 0xffffffff) {
                    /* catch() { ... } // from try @ 00aecf68 with catch @ 00aed18c */
      if (((DAT_00ca6278 & 1) == 0) && (iVar7 = __cxa_guard_acquire(&DAT_00ca6278), iVar7 != 0)) {
                    /* catch() { ... } // from try @ 00aece38 with catch @ 00aed19c */
                    /* catch() { ... } // from try @ 00aecd6c with catch @ 00aed1a0 */
                    /* catch() { ... } // from try @ 00aecce0 with catch @ 00aed1a4 */
        DAT_00ca6248 = 0;
        DAT_00ca6240 = &DAT_00ca6248;
                    /* catch() { ... } // from try @ 00aeced0 with catch @ 00aed1b4
                       catch() { ... } // from try @ 00aed16c with catch @ 00aed1b4 */
        DAT_00ca6268 = 0;
        DAT_00ca6270 = 0;
        DAT_00ca6260 = 0;
        DAT_00ca6250 = 0;
        DAT_00ca6258 = &DAT_00ca6260;
        __cxa_atexit(FUN_0047f124,&DAT_00ca6240,&PTR_LOOP_00c642c0);
        __cxa_guard_release(&DAT_00ca6278);
      }
      local_b0 = 0;
      local_b8[0] = 0xe;
      *(undefined4 *)((ulong)local_b8 | 1) = 0x2e696e75;
      *(undefined4 *)((long)((ulong)local_b8 | 1) + 3) = 0x676e702e;
      FUN_0048d1c4(&local_a0,local_b8);
      uVar5 = s_uni_imgcut_002caba4._0_8_;
                    /* try { // try from 00aed05c to 00bed07f has its CatchHandler @ 00aed340 */
      local_c5 = 0;
      local_d0[0] = 0x14;
      pcVar11[8] = 'u';
      pcVar11[9] = 't';
      *(undefined8 *)pcVar11 = uVar5;
      FUN_0047e97c(&local_80,&DAT_00ca6240,&local_a0,local_d0,0x2601);
      plVar4 = plStack_78;
      lVar8 = local_80;
      local_80 = 0;
      plStack_78 = (long *)0x0;
      plVar10 = (long *)*plVar9;
      *plVar9 = (long)plVar4;
      plVar9[-1] = lVar8;
      plVar4 = plStack_78;
      if ((plVar10 != (long *)0x0) &&
         (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar10 + 1), plVar4 = plStack_78, lVar8 == 0)) {
                    /* try { // try from 00aed11c to 00bed11f has its CatchHandler @ 00aed3a0 */
        (**(code **)(*plVar10 + 0x10))(plVar10);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar10);
        plVar4 = plStack_78;
                    /* try { // try from 00aed130 to 00bed133 has its CatchHandler @ 00aed39c */
      }
      plStack_78 = plVar4;
      if ((plVar4 != (long *)0x0) &&
         (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar4 + 1), lVar8 == 0)) {
        (**(code **)(*plVar4 + 0x10))(plVar4);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
      }
      if ((local_d0[0] & 1) != 0) {
                    /* try { // try from 00aed158 to 00bed15b has its CatchHandler @ 00aed360 */
        _ZdlPv(local_c0);
      }
      if ((local_a0 & 1) != 0) {
        _ZdlPv(local_90);
                    /* try { // try from 00aed16c to 00bed16f has its CatchHandler @ 00aed1b4 */
      }
                    /* catch() { ... } // from try @ 00aeceb0 with catch @ 00aed170
                       try { // try from 00aed170 to 00bed3df has its CatchHandler @ 00aec2ec */
      if ((local_b8[0] & 1) != 0) {
                    /* catch() { ... } // from try @ 00aece98 with catch @ 00aed178 */
        _ZdlPv(local_a8);
                    /* catch() { ... } // from try @ 00aecfc0 with catch @ 00aed17c */
      }
    }
    else {
                    /* try { // try from 00aecfc0 to 00becfcb has its CatchHandler @ 00aed17c */
      FUN_00666164(&local_a0,uVar2 - 2,
                   *(undefined4 *)((long)&fde_table_entry_003339b8.initial_loc + lVar12 + param_1),0
                  );
      plVar4 = plStack_98;
      uVar6 = local_a0;
      local_a0 = 0;
      plStack_98 = (long *)0x0;
      plVar10 = (long *)*plVar9;
      *plVar9 = (long)plVar4;
      plVar9[-1] = uVar6;
      plVar4 = plStack_98;
      if ((plVar10 != (long *)0x0) &&
         (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar10 + 1), plVar4 = plStack_98, lVar8 == 0)) {
        (**(code **)(*plVar10 + 0x10))(plVar10);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar10);
        plVar4 = plStack_98;
      }
      plStack_98 = plVar4;
                    /* try { // try from 00aecff8 to 00bed01b has its CatchHandler @ 00aed344 */
      if ((plVar4 != (long *)0x0) &&
         (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar4 + 1), lVar8 == 0)) {
        (**(code **)(*plVar4 + 0x10))(plVar4);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
      }
    }
    lVar12 = lVar12 + 4;
    plVar9 = plVar9 + 2;
  } while (lVar12 != 0x28);
                    /* catch() { ... } // from try @ 00aece48 with catch @ 00aed1dc */
                    /* catch() { ... } // from try @ 00aecd7c with catch @ 00aed1e0 */
                    /* catch() { ... } // from try @ 00aece08 with catch @ 00aed1e4 */
                    /* catch() { ... } // from try @ 00aecd3c with catch @ 00aed1e8 */
  if (*(long *)(lVar3 + 0x28) == local_68) {
                    /* catch() { ... } // from try @ 00aecdf8 with catch @ 00aed1ec */
                    /* catch() { ... } // from try @ 00aecd2c with catch @ 00aed1f0 */
                    /* catch() { ... } // from try @ 00aecde8 with catch @ 00aed1f4 */
                    /* catch() { ... } // from try @ 00aecd1c with catch @ 00aed1f8 */
                    /* catch() { ... } // from try @ 00aecb70 with catch @ 00aed1fc */
                    /* catch() { ... } // from try @ 00aecb1c with catch @ 00aed200 */
                    /* catch() { ... } // from try @ 00aecac8 with catch @ 00aed204 */
                    /* catch() { ... } // from try @ 00aecb80 with catch @ 00aed208 */
    return;
  }
                    /* WARNING: Subroutine does not return */
                    /* catch() { ... } // from try @ 00aec8e8 with catch @ 00aed280 */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aecea8"></a> `00aecea8` | `ff 83 03 d1` | sub sp,sp,#0xe0 | `FALL_THROUGH`
<a id="insn-00aeceac"></a> `00aeceac` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00aeceb0"></a> `00aeceb0` | `fc 6f 09 a9` | stp x28,x27,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00aeceb4"></a> `00aeceb4` | `fa 67 0a a9` | stp x26,x25,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aeceb8"></a> `00aeceb8` | `f8 5f 0b a9` | stp x24,x23,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aecebc"></a> `00aecebc` | `f6 57 0c a9` | stp x22,x21,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aecec0"></a> `00aecec0` | `f4 4f 0d a9` | stp x20,x19,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aecec4"></a> `00aecec4` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00aecec8"></a> `00aecec8` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aececc"></a> `00aececc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aeced0"></a> `00aeced0` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aeced4"></a> `00aeced4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00aeced8"></a> `00aeced8` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aecedc"></a> `00aecedc` | `c8 0d 00 b0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-00aecee0"></a> `00aecee0` | `08 5d 46 f9` | ldr x8,[x8, #0xcb8] | `FALL_THROUGH`
<a id="insn-00aecee4"></a> `00aecee4` | `28 01 00 b4` | cbz x8,0x00aecf08 | `CONDITIONAL_JUMP`
<a id="insn-00aecee8"></a> `00aecee8` | `c1 0b 00 f0` | adrp x1,0xc67000 | `FALL_THROUGH`
<a id="insn-00aeceec"></a> `00aeceec` | `21 20 06 91` | add x1,x1,#0x188 | `FALL_THROUGH`
<a id="insn-00aecef0"></a> `00aecef0` | `02 0d 00 d0` | adrp x2,0xc8e000 | `FALL_THROUGH`
<a id="insn-00aecef4"></a> `00aecef4` | `42 00 32 91` | add x2,x2,#0xc80 | `FALL_THROUGH`
<a id="insn-00aecef8"></a> `00aecef8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00aecefc"></a> `00aecefc` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00aecf00"></a> `00aecf00` | `90 b2 05 94` | bl 0x00c59940 | `UNCONDITIONAL_CALL`
<a id="insn-00aecf04"></a> `00aecf04` | `02 00 00 14` | b 0x00aecf0c | `UNCONDITIONAL_JUMP`
<a id="insn-00aecf08"></a> `00aecf08` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00aecf0c"></a> `00aecf0c` | `08 b7 98 52` | mov w8,#0xc5b8 | `FALL_THROUGH`
<a id="insn-00aecf10"></a> `00aecf10` | `9b 2f 97 52` | mov w27,#0xb97c | `FALL_THROUGH`
<a id="insn-00aecf14"></a> `00aecf14` | `69 ce 4c 91` | add x9,x19,#0x333, LSL #12 | `FALL_THROUGH`
<a id="insn-00aecf18"></a> `00aecf18` | `ea a3 00 91` | add x10,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00aecf1c"></a> `00aecf1c` | `7c 02 08 8b` | add x28,x19,x8 | `FALL_THROUGH`
<a id="insn-00aecf20"></a> `00aecf20` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00aecf24"></a> `00aecf24` | `fa 03 1f aa` | mov x26,xzr | `FALL_THROUGH`
<a id="insn-00aecf28"></a> `00aecf28` | `3b 07 a0 72` | movk w27,#0x39, LSL #16 | `FALL_THROUGH`
<a id="insn-00aecf2c"></a> `00aecf2c` | `36 e1 26 91` | add x22,x9,#0x9b8 | `FALL_THROUGH`
<a id="insn-00aecf30"></a> `00aecf30` | `57 01 40 b2` | orr x23,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00aecf34"></a> `00aecf34` | `19 01 40 b2` | orr x25,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00aecf38"></a> `00aecf38` | `14 20 0d 91` | add x20,x0,#0x348 | `FALL_THROUGH`
<a id="insn-00aecf3c"></a> `00aecf3c` | `95 05 80 52` | mov w21,#0x2c | `FALL_THROUGH`
<a id="insn-00aecf40"></a> `00aecf40` | `05 00 00 14` | b 0x00aecf54 | `UNCONDITIONAL_JUMP`
<a id="insn-00aecf44"></a> `00aecf44` | `5a 13 00 91` | add x26,x26,#0x4 | `FALL_THROUGH`
<a id="insn-00aecf48"></a> `00aecf48` | `94 42 00 91` | add x20,x20,#0x10 | `FALL_THROUGH`
<a id="insn-00aecf4c"></a> `00aecf4c` | `5f a3 00 f1` | cmp x26,#0x28 | `FALL_THROUGH`
<a id="insn-00aecf50"></a> `00aecf50` | `40 14 00 54` | b.eq 0x00aed1d8 | `CONDITIONAL_JUMP`
<a id="insn-00aecf54"></a> `00aecf54` | `68 6a bb b8` | ldrsw x8,[x19, x27, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aecf58"></a> `00aecf58` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00aecf5c"></a> `00aecf5c` | `09 69 35 9b` | smaddl x9,w8,w21,x26 | `FALL_THROUGH`
<a id="insn-00aecf60"></a> `00aecf60` | `08 71 35 9b` | smaddl x8,w8,w21,x28 | `FALL_THROUGH`
<a id="insn-00aecf64"></a> `00aecf64` | `89 03 09 8b` | add x9,x28,x9 | `FALL_THROUGH`
<a id="insn-00aecf68"></a> `00aecf68` | `2a 09 40 39` | ldrb w10,[x9, #0x2] | `FALL_THROUGH`
<a id="insn-00aecf6c"></a> `00aecf6c` | `0b a9 40 39` | ldrb w11,[x8, #0x2a] | `FALL_THROUGH`
<a id="insn-00aecf70"></a> `00aecf70` | `0c ad 40 39` | ldrb w12,[x8, #0x2b] | `FALL_THROUGH`
<a id="insn-00aecf74"></a> `00aecf74` | `2d 05 40 39` | ldrb w13,[x9, #0x1] | `FALL_THROUGH`
<a id="insn-00aecf78"></a> `00aecf78` | `6a 01 0a 4a` | eor w10,w11,w10 | `FALL_THROUGH`
<a id="insn-00aecf7c"></a> `00aecf7c` | `2b 0d 40 39` | ldrb w11,[x9, #0x3] | `FALL_THROUGH`
<a id="insn-00aecf80"></a> `00aecf80` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00aecf84"></a> `00aecf84` | `4a 3d 10 53` | lsl w10,w10,#0x10 | `FALL_THROUGH`
<a id="insn-00aecf88"></a> `00aecf88` | `8b 01 0b 4a` | eor w11,w12,w11 | `FALL_THROUGH`
<a id="insn-00aecf8c"></a> `00aecf8c` | `0c a5 40 39` | ldrb w12,[x8, #0x29] | `FALL_THROUGH`
<a id="insn-00aecf90"></a> `00aecf90` | `08 a1 40 39` | ldrb w8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00aecf94"></a> `00aecf94` | `4a 61 0b 2a` | orr w10,w10,w11, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00aecf98"></a> `00aecf98` | `8b 01 0d 4a` | eor w11,w12,w13 | `FALL_THROUGH`
<a id="insn-00aecf9c"></a> `00aecf9c` | `08 01 09 4a` | eor w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00aecfa0"></a> `00aecfa0` | `4a 21 0b 2a` | orr w10,w10,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00aecfa4"></a> `00aecfa4` | `48 01 08 2a` | orr w8,w10,w8 | `FALL_THROUGH`
<a id="insn-00aecfa8"></a> `00aecfa8` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00aecfac"></a> `00aecfac` | `80 03 00 54` | b.eq 0x00aed01c | `CONDITIONAL_JUMP`
<a id="insn-00aecfb0"></a> `00aecfb0` | `c1 6a 7a b8` | ldr w1,[x22, x26, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aecfb4"></a> `00aecfb4` | `00 09 00 51` | sub w0,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00aecfb8"></a> `00aecfb8` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00aecfbc"></a> `00aecfbc` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aecfc0"></a> `00aecfc0` | `69 e4 ed 97` | bl 0x00666164 | `UNCONDITIONAL_CALL`
<a id="insn-00aecfc4"></a> `00aecfc4` | `e0 13 c0 3d` | ldr q0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aecfc8"></a> `00aecfc8` | `ff 7f 04 a9` | stp xzr,xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aecfcc"></a> `00aecfcc` | `98 02 40 f9` | ldr x24,[x20] | `FALL_THROUGH`
<a id="insn-00aecfd0"></a> `00aecfd0` | `80 82 9f 3c` | stur q0,[x20, #-0x8] | `FALL_THROUGH`
<a id="insn-00aecfd4"></a> `00aecfd4` | `b8 00 00 b4` | cbz x24,0x00aecfe8 | `CONDITIONAL_JUMP`
<a id="insn-00aecfd8"></a> `00aecfd8` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00aecfdc"></a> `00aecfdc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00aecfe0"></a> `00aecfe0` | `10 a0 05 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00aecfe4"></a> `00aecfe4` | `80 08 00 b4` | cbz x0,0x00aed0f4 | `CONDITIONAL_JUMP`
<a id="insn-00aecfe8"></a> `00aecfe8` | `f8 27 40 f9` | ldr x24,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aecfec"></a> `00aecfec` | `d8 fa ff b4` | cbz x24,0x00aecf44 | `CONDITIONAL_JUMP`
<a id="insn-00aecff0"></a> `00aecff0` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00aecff4"></a> `00aecff4` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00aecff8"></a> `00aecff8` | `0a a0 05 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00aecffc"></a> `00aecffc` | `40 fa ff b5` | cbnz x0,0x00aecf44 | `CONDITIONAL_JUMP`
<a id="insn-00aed000"></a> `00aed000` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00aed004"></a> `00aed004` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed008"></a> `00aed008` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00aed00c"></a> `00aed00c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00aed010"></a> `00aed010` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed014"></a> `00aed014` | `67 b0 05 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed018"></a> `00aed018` | `cb ff ff 17` | b 0x00aecf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00aed01c"></a> `00aed01c` | `c8 0d 00 b0` | adrp x8,0xca6000 | `FALL_THROUGH`
<a id="insn-00aed020"></a> `00aed020` | `08 e1 09 91` | add x8,x8,#0x278 | `FALL_THROUGH`
<a id="insn-00aed024"></a> `00aed024` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00aed028"></a> `00aed028` | `c8 0a 00 36` | tbz w8,#0x0,0x00aed180 | `CONDITIONAL_JUMP`
<a id="insn-00aed02c"></a> `00aed02c` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-00aed030"></a> `00aed030` | `ff c3 00 39` | strb wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aed034"></a> `00aed034` | `e8 a3 00 39` | strb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aed038"></a> `00aed038` | `a8 ce 8d 52` | mov w8,#0x6e75 | `FALL_THROUGH`
<a id="insn-00aed03c"></a> `00aed03c` | `28 cd a5 72` | movk w8,#0x2e69, LSL #16 | `FALL_THROUGH`
<a id="insn-00aed040"></a> `00aed040` | `e8 02 00 b9` | str w8,[x23] | `FALL_THROUGH`
<a id="insn-00aed044"></a> `00aed044` | `c8 05 8e 52` | mov w8,#0x702e | `FALL_THROUGH`
<a id="insn-00aed048"></a> `00aed048` | `c8 ed ac 72` | movk w8,#0x676e, LSL #16 | `FALL_THROUGH`
<a id="insn-00aed04c"></a> `00aed04c` | `e8 32 00 b8` | stur w8,[x23, #0x3] | `FALL_THROUGH`
<a id="insn-00aed050"></a> `00aed050` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00aed054"></a> `00aed054` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00aed058"></a> `00aed058` | `5b 80 e6 97` | bl 0x0048d1c4 | `UNCONDITIONAL_CALL`
<a id="insn-00aed05c"></a> `00aed05c` | `88 02 80 52` | mov w8,#0x14 | `FALL_THROUGH`
<a id="insn-00aed060"></a> `00aed060` | `a9 8e 8e 52` | mov w9,#0x7475 | `FALL_THROUGH`
<a id="insn-00aed064"></a> `00aed064` | `ff 6f 00 39` | strb wzr,[sp, #0x1b] | `FALL_THROUGH`
<a id="insn-00aed068"></a> `00aed068` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aed06c"></a> `00aed06c` | `e8 be ff b0` | adrp x8,0x2ca000 | `FALL_THROUGH`
<a id="insn-00aed070"></a> `00aed070` | `08 91 2e 91` | add x8,x8,#0xba4 | `FALL_THROUGH`
<a id="insn-00aed074"></a> `00aed074` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00aed078"></a> `00aed078` | `29 13 00 79` | strh w9,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00aed07c"></a> `00aed07c` | `28 03 00 f9` | str x8,[x25] | `FALL_THROUGH`
<a id="insn-00aed080"></a> `00aed080` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00aed084"></a> `00aed084` | `e1 03 01 91` | add x1,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00aed088"></a> `00aed088` | `e2 43 00 91` | add x2,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00aed08c"></a> `00aed08c` | `c0 0d 00 b0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00aed090"></a> `00aed090` | `00 00 09 91` | add x0,x0,#0x240 | `FALL_THROUGH`
<a id="insn-00aed094"></a> `00aed094` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-00aed098"></a> `00aed098` | `39 46 e6 97` | bl 0x0047e97c | `UNCONDITIONAL_CALL`
<a id="insn-00aed09c"></a> `00aed09c` | `a0 03 de 3c` | ldur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00aed0a0"></a> `00aed0a0` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00aed0a4"></a> `00aed0a4` | `98 02 40 f9` | ldr x24,[x20] | `FALL_THROUGH`
<a id="insn-00aed0a8"></a> `00aed0a8` | `80 82 9f 3c` | stur q0,[x20, #-0x8] | `FALL_THROUGH`
<a id="insn-00aed0ac"></a> `00aed0ac` | `b8 00 00 b4` | cbz x24,0x00aed0c0 | `CONDITIONAL_JUMP`
<a id="insn-00aed0b0"></a> `00aed0b0` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00aed0b4"></a> `00aed0b4` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00aed0b8"></a> `00aed0b8` | `da 9f 05 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00aed0bc"></a> `00aed0bc` | `e0 02 00 b4` | cbz x0,0x00aed118 | `CONDITIONAL_JUMP`
<a id="insn-00aed0c0"></a> `00aed0c0` | `b8 83 5e f8` | ldur x24,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00aed0c4"></a> `00aed0c4` | `b8 03 00 b4` | cbz x24,0x00aed138 | `CONDITIONAL_JUMP`
<a id="insn-00aed0c8"></a> `00aed0c8` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00aed0cc"></a> `00aed0cc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00aed0d0"></a> `00aed0d0` | `d4 9f 05 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00aed0d4"></a> `00aed0d4` | `20 03 00 b5` | cbnz x0,0x00aed138 | `CONDITIONAL_JUMP`
<a id="insn-00aed0d8"></a> `00aed0d8` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00aed0dc"></a> `00aed0dc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed0e0"></a> `00aed0e0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00aed0e4"></a> `00aed0e4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00aed0e8"></a> `00aed0e8` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed0ec"></a> `00aed0ec` | `31 b0 05 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed0f0"></a> `00aed0f0` | `12 00 00 14` | b 0x00aed138 | `UNCONDITIONAL_JUMP`
<a id="insn-00aed0f4"></a> `00aed0f4` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00aed0f8"></a> `00aed0f8` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed0fc"></a> `00aed0fc` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00aed100"></a> `00aed100` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00aed104"></a> `00aed104` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed108"></a> `00aed108` | `2a b0 05 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed10c"></a> `00aed10c` | `f8 27 40 f9` | ldr x24,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aed110"></a> `00aed110` | `18 f7 ff b5` | cbnz x24,0x00aecff0 | `CONDITIONAL_JUMP`
<a id="insn-00aed114"></a> `00aed114` | `8c ff ff 17` | b 0x00aecf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00aed118"></a> `00aed118` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00aed11c"></a> `00aed11c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed120"></a> `00aed120` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00aed124"></a> `00aed124` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00aed128"></a> `00aed128` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00aed12c"></a> `00aed12c` | `21 b0 05 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed130"></a> `00aed130` | `b8 83 5e f8` | ldur x24,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00aed134"></a> `00aed134` | `b8 fc ff b5` | cbnz x24,0x00aed0c8 | `CONDITIONAL_JUMP`
<a id="insn-00aed138"></a> `00aed138` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aed13c"></a> `00aed13c` | `c8 00 00 37` | tbnz w8,#0x0,0x00aed154 | `CONDITIONAL_JUMP`
<a id="insn-00aed140"></a> `00aed140` | `e8 03 41 39` | ldrb w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aed144"></a> `00aed144` | `08 01 00 37` | tbnz w8,#0x0,0x00aed164 | `CONDITIONAL_JUMP`
<a id="insn-00aed148"></a> `00aed148` | `e8 a3 40 39` | ldrb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aed14c"></a> `00aed14c` | `c8 ef 07 36` | tbz w8,#0x0,0x00aecf44 | `CONDITIONAL_JUMP`
<a id="insn-00aed150"></a> `00aed150` | `09 00 00 14` | b 0x00aed174 | `UNCONDITIONAL_JUMP`
<a id="insn-00aed154"></a> `00aed154` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aed158"></a> `00aed158` | `22 b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed15c"></a> `00aed15c` | `e8 03 41 39` | ldrb w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aed160"></a> `00aed160` | `48 ff 07 36` | tbz w8,#0x0,0x00aed148 | `CONDITIONAL_JUMP`
<a id="insn-00aed164"></a> `00aed164` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aed168"></a> `00aed168` | `1e b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed16c"></a> `00aed16c` | `e8 a3 40 39` | ldrb w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aed170"></a> `00aed170` | `a8 ee 07 36` | tbz w8,#0x0,0x00aecf44 | `CONDITIONAL_JUMP`
<a id="insn-00aed174"></a> `00aed174` | `e0 1f 40 f9` | ldr x0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00aed178"></a> `00aed178` | `1a b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed17c"></a> `00aed17c` | `72 ff ff 17` | b 0x00aecf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00aed180"></a> `00aed180` | `c0 0d 00 b0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00aed184"></a> `00aed184` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00aed188"></a> `00aed188` | `fe af 05 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00aed18c"></a> `00aed18c` | `00 f5 ff 34` | cbz w0,0x00aed02c | `CONDITIONAL_JUMP`
<a id="insn-00aed190"></a> `00aed190` | `c1 0d 00 b0` | adrp x1,0xca6000 | `FALL_THROUGH`
<a id="insn-00aed194"></a> `00aed194` | `21 00 09 91` | add x1,x1,#0x240 | `FALL_THROUGH`
<a id="insn-00aed198"></a> `00aed198` | `80 cc ff d0` | adrp x0,0x47f000 | `FALL_THROUGH`
<a id="insn-00aed19c"></a> `00aed19c` | `00 90 04 91` | add x0,x0,#0x124 | `FALL_THROUGH`
<a id="insn-00aed1a0"></a> `00aed1a0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00aed1a4"></a> `00aed1a4` | `a2 0b 00 f0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00aed1a8"></a> `00aed1a8` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00aed1ac"></a> `00aed1ac` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00aed1b0"></a> `00aed1b0` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00aed1b4"></a> `00aed1b4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00aed1b8"></a> `00aed1b8` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-00aed1bc"></a> `00aed1bc` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00aed1c0"></a> `00aed1c0` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00aed1c4"></a> `00aed1c4` | `e7 af 05 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00aed1c8"></a> `00aed1c8` | `c0 0d 00 b0` | adrp x0,0xca6000 | `FALL_THROUGH`
<a id="insn-00aed1cc"></a> `00aed1cc` | `00 e0 09 91` | add x0,x0,#0x278 | `FALL_THROUGH`
<a id="insn-00aed1d0"></a> `00aed1d0` | `f4 af 05 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00aed1d4"></a> `00aed1d4` | `96 ff ff 17` | b 0x00aed02c | `UNCONDITIONAL_JUMP`
<a id="insn-00aed1d8"></a> `00aed1d8` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aed1dc"></a> `00aed1dc` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00aed1e0"></a> `00aed1e0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aed1e4"></a> `00aed1e4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aed1e8"></a> `00aed1e8` | `c1 04 00 54` | b.ne 0x00aed280 | `CONDITIONAL_JUMP`
<a id="insn-00aed1ec"></a> `00aed1ec` | `f4 4f 4d a9` | ldp x20,x19,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aed1f0"></a> `00aed1f0` | `f6 57 4c a9` | ldp x22,x21,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aed1f4"></a> `00aed1f4` | `f8 5f 4b a9` | ldp x24,x23,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aed1f8"></a> `00aed1f8` | `fa 67 4a a9` | ldp x26,x25,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aed1fc"></a> `00aed1fc` | `fc 6f 49 a9` | ldp x28,x27,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00aed200"></a> `00aed200` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00aed204"></a> `00aed204` | `ff 83 03 91` | add sp,sp,#0xe0 | `FALL_THROUGH`
<a id="insn-00aed208"></a> `00aed208` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aed280"></a> `00aed280` | `e4 af 05 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aecea8`](#insn-00aecea8) 範囲 `[['00aecea8', '00aeceaf']]`
  - `FALL_THROUGH` [`00aeceac`](#insn-00aeceac) → [`00aeceb0`](#insn-00aeceb0)
- ブロック [`00aeceb0`](#insn-00aeceb0) 範囲 `[['00aeceb0', '00aececf']]`
  - `FALL_THROUGH` [`00aececc`](#insn-00aececc) → [`00aeced0`](#insn-00aeced0)
- ブロック [`00aeced0`](#insn-00aeced0) 範囲 `[['00aeced0', '00aeced7']]`
  - `FALL_THROUGH` [`00aeced4`](#insn-00aeced4) → [`00aeced8`](#insn-00aeced8)
- ブロック [`00aeced8`](#insn-00aeced8) 範囲 `[['00aeced8', '00aecee7']]`
  - `CONDITIONAL_JUMP` [`00aecee4`](#insn-00aecee4) → [`00aecf08`](#insn-00aecf08)
  - `FALL_THROUGH` [`00aecee4`](#insn-00aecee4) → [`00aecee8`](#insn-00aecee8)
- ブロック [`00aecee8`](#insn-00aecee8) 範囲 `[['00aecee8', '00aecf07']]`
  - `UNCONDITIONAL_JUMP` [`00aecf04`](#insn-00aecf04) → [`00aecf0c`](#insn-00aecf0c)
- ブロック [`00aecf08`](#insn-00aecf08) 範囲 `[['00aecf08', '00aecf0b']]`
  - `FALL_THROUGH` [`00aecf08`](#insn-00aecf08) → [`00aecf0c`](#insn-00aecf0c)
- ブロック [`00aecf0c`](#insn-00aecf0c) 範囲 `[['00aecf0c', '00aecf43']]`
  - `UNCONDITIONAL_JUMP` [`00aecf40`](#insn-00aecf40) → [`00aecf54`](#insn-00aecf54)
- ブロック [`00aecf44`](#insn-00aecf44) 範囲 `[['00aecf44', '00aecf53']]`
  - `CONDITIONAL_JUMP` [`00aecf50`](#insn-00aecf50) → [`00aed1d8`](#insn-00aed1d8)
  - `FALL_THROUGH` [`00aecf50`](#insn-00aecf50) → [`00aecf54`](#insn-00aecf54)
- ブロック [`00aecf54`](#insn-00aecf54) 範囲 `[['00aecf54', '00aecf67']]`
  - `FALL_THROUGH` [`00aecf64`](#insn-00aecf64) → [`00aecf68`](#insn-00aecf68)
- ブロック [`00aecf68`](#insn-00aecf68) 範囲 `[['00aecf68', '00aecf73']]`
  - `FALL_THROUGH` [`00aecf70`](#insn-00aecf70) → [`00aecf74`](#insn-00aecf74)
- ブロック [`00aecf74`](#insn-00aecf74) 範囲 `[['00aecf74', '00aecfaf']]`
  - `CONDITIONAL_JUMP` [`00aecfac`](#insn-00aecfac) → [`00aed01c`](#insn-00aed01c)
  - `FALL_THROUGH` [`00aecfac`](#insn-00aecfac) → [`00aecfb0`](#insn-00aecfb0)
- ブロック [`00aecfb0`](#insn-00aecfb0) 範囲 `[['00aecfb0', '00aecfbf']]`
  - `FALL_THROUGH` [`00aecfbc`](#insn-00aecfbc) → [`00aecfc0`](#insn-00aecfc0)
- ブロック [`00aecfc0`](#insn-00aecfc0) 範囲 `[['00aecfc0', '00aecfd7']]`
  - `CONDITIONAL_JUMP` [`00aecfd4`](#insn-00aecfd4) → [`00aecfe8`](#insn-00aecfe8)
  - `FALL_THROUGH` [`00aecfd4`](#insn-00aecfd4) → [`00aecfd8`](#insn-00aecfd8)
- ブロック [`00aecfd8`](#insn-00aecfd8) 範囲 `[['00aecfd8', '00aecfe7']]`
  - `CONDITIONAL_JUMP` [`00aecfe4`](#insn-00aecfe4) → [`00aed0f4`](#insn-00aed0f4)
  - `FALL_THROUGH` [`00aecfe4`](#insn-00aecfe4) → [`00aecfe8`](#insn-00aecfe8)
- ブロック [`00aecfe8`](#insn-00aecfe8) 範囲 `[['00aecfe8', '00aecfef']]`
  - `CONDITIONAL_JUMP` [`00aecfec`](#insn-00aecfec) → [`00aecf44`](#insn-00aecf44)
  - `FALL_THROUGH` [`00aecfec`](#insn-00aecfec) → [`00aecff0`](#insn-00aecff0)
- ブロック [`00aecff0`](#insn-00aecff0) 範囲 `[['00aecff0', '00aecff7']]`
  - `FALL_THROUGH` [`00aecff4`](#insn-00aecff4) → [`00aecff8`](#insn-00aecff8)
- ブロック [`00aecff8`](#insn-00aecff8) 範囲 `[['00aecff8', '00aecfff']]`
  - `CONDITIONAL_JUMP` [`00aecffc`](#insn-00aecffc) → [`00aecf44`](#insn-00aecf44)
  - `FALL_THROUGH` [`00aecffc`](#insn-00aecffc) → [`00aed000`](#insn-00aed000)
- ブロック [`00aed000`](#insn-00aed000) 範囲 `[['00aed000', '00aed01b']]`
  - `UNCONDITIONAL_JUMP` [`00aed018`](#insn-00aed018) → [`00aecf44`](#insn-00aecf44)
- ブロック [`00aed01c`](#insn-00aed01c) 範囲 `[['00aed01c', '00aed02b']]`
  - `CONDITIONAL_JUMP` [`00aed028`](#insn-00aed028) → [`00aed180`](#insn-00aed180)
  - `FALL_THROUGH` [`00aed028`](#insn-00aed028) → [`00aed02c`](#insn-00aed02c)
- ブロック [`00aed02c`](#insn-00aed02c) 範囲 `[['00aed02c', '00aed05b']]`
  - `FALL_THROUGH` [`00aed058`](#insn-00aed058) → [`00aed05c`](#insn-00aed05c)
- ブロック [`00aed05c`](#insn-00aed05c) 範囲 `[['00aed05c', '00aed0af']]`
  - `CONDITIONAL_JUMP` [`00aed0ac`](#insn-00aed0ac) → [`00aed0c0`](#insn-00aed0c0)
  - `FALL_THROUGH` [`00aed0ac`](#insn-00aed0ac) → [`00aed0b0`](#insn-00aed0b0)
- ブロック [`00aed0b0`](#insn-00aed0b0) 範囲 `[['00aed0b0', '00aed0bf']]`
  - `CONDITIONAL_JUMP` [`00aed0bc`](#insn-00aed0bc) → [`00aed118`](#insn-00aed118)
  - `FALL_THROUGH` [`00aed0bc`](#insn-00aed0bc) → [`00aed0c0`](#insn-00aed0c0)
- ブロック [`00aed0c0`](#insn-00aed0c0) 範囲 `[['00aed0c0', '00aed0c3']]`
  - `FALL_THROUGH` [`00aed0c0`](#insn-00aed0c0) → [`00aed0c4`](#insn-00aed0c4)
- ブロック [`00aed0c4`](#insn-00aed0c4) 範囲 `[['00aed0c4', '00aed0c7']]`
  - `CONDITIONAL_JUMP` [`00aed0c4`](#insn-00aed0c4) → [`00aed138`](#insn-00aed138)
  - `FALL_THROUGH` [`00aed0c4`](#insn-00aed0c4) → [`00aed0c8`](#insn-00aed0c8)
- ブロック [`00aed0c8`](#insn-00aed0c8) 範囲 `[['00aed0c8', '00aed0d7']]`
  - `CONDITIONAL_JUMP` [`00aed0d4`](#insn-00aed0d4) → [`00aed138`](#insn-00aed138)
  - `FALL_THROUGH` [`00aed0d4`](#insn-00aed0d4) → [`00aed0d8`](#insn-00aed0d8)
- ブロック [`00aed0d8`](#insn-00aed0d8) 範囲 `[['00aed0d8', '00aed0f3']]`
  - `UNCONDITIONAL_JUMP` [`00aed0f0`](#insn-00aed0f0) → [`00aed138`](#insn-00aed138)
- ブロック [`00aed0f4`](#insn-00aed0f4) 範囲 `[['00aed0f4', '00aed113']]`
  - `CONDITIONAL_JUMP` [`00aed110`](#insn-00aed110) → [`00aecff0`](#insn-00aecff0)
  - `FALL_THROUGH` [`00aed110`](#insn-00aed110) → [`00aed114`](#insn-00aed114)
- ブロック [`00aed114`](#insn-00aed114) 範囲 `[['00aed114', '00aed117']]`
  - `UNCONDITIONAL_JUMP` [`00aed114`](#insn-00aed114) → [`00aecf44`](#insn-00aecf44)
- ブロック [`00aed118`](#insn-00aed118) 範囲 `[['00aed118', '00aed11b']]`
  - `FALL_THROUGH` [`00aed118`](#insn-00aed118) → [`00aed11c`](#insn-00aed11c)
- ブロック [`00aed11c`](#insn-00aed11c) 範囲 `[['00aed11c', '00aed12f']]`
  - `FALL_THROUGH` [`00aed12c`](#insn-00aed12c) → [`00aed130`](#insn-00aed130)
- ブロック [`00aed130`](#insn-00aed130) 範囲 `[['00aed130', '00aed137']]`
  - `CONDITIONAL_JUMP` [`00aed134`](#insn-00aed134) → [`00aed0c8`](#insn-00aed0c8)
  - `FALL_THROUGH` [`00aed134`](#insn-00aed134) → [`00aed138`](#insn-00aed138)
- ブロック [`00aed138`](#insn-00aed138) 範囲 `[['00aed138', '00aed13f']]`
  - `CONDITIONAL_JUMP` [`00aed13c`](#insn-00aed13c) → [`00aed154`](#insn-00aed154)
  - `FALL_THROUGH` [`00aed13c`](#insn-00aed13c) → [`00aed140`](#insn-00aed140)
- ブロック [`00aed140`](#insn-00aed140) 範囲 `[['00aed140', '00aed143']]`
  - `FALL_THROUGH` [`00aed140`](#insn-00aed140) → [`00aed144`](#insn-00aed144)
- ブロック [`00aed144`](#insn-00aed144) 範囲 `[['00aed144', '00aed147']]`
  - `CONDITIONAL_JUMP` [`00aed144`](#insn-00aed144) → [`00aed164`](#insn-00aed164)
  - `FALL_THROUGH` [`00aed144`](#insn-00aed144) → [`00aed148`](#insn-00aed148)
- ブロック [`00aed148`](#insn-00aed148) 範囲 `[['00aed148', '00aed14f']]`
  - `CONDITIONAL_JUMP` [`00aed14c`](#insn-00aed14c) → [`00aecf44`](#insn-00aecf44)
  - `FALL_THROUGH` [`00aed14c`](#insn-00aed14c) → [`00aed150`](#insn-00aed150)
- ブロック [`00aed150`](#insn-00aed150) 範囲 `[['00aed150', '00aed153']]`
  - `UNCONDITIONAL_JUMP` [`00aed150`](#insn-00aed150) → [`00aed174`](#insn-00aed174)
- ブロック [`00aed154`](#insn-00aed154) 範囲 `[['00aed154', '00aed157']]`
  - `FALL_THROUGH` [`00aed154`](#insn-00aed154) → [`00aed158`](#insn-00aed158)
- ブロック [`00aed158`](#insn-00aed158) 範囲 `[['00aed158', '00aed163']]`
  - `CONDITIONAL_JUMP` [`00aed160`](#insn-00aed160) → [`00aed148`](#insn-00aed148)
  - `FALL_THROUGH` [`00aed160`](#insn-00aed160) → [`00aed164`](#insn-00aed164)
- ブロック [`00aed164`](#insn-00aed164) 範囲 `[['00aed164', '00aed16b']]`
  - `FALL_THROUGH` [`00aed168`](#insn-00aed168) → [`00aed16c`](#insn-00aed16c)
- ブロック [`00aed16c`](#insn-00aed16c) 範囲 `[['00aed16c', '00aed16f']]`
  - `FALL_THROUGH` [`00aed16c`](#insn-00aed16c) → [`00aed170`](#insn-00aed170)
- ブロック [`00aed170`](#insn-00aed170) 範囲 `[['00aed170', '00aed173']]`
  - `CONDITIONAL_JUMP` [`00aed170`](#insn-00aed170) → [`00aecf44`](#insn-00aecf44)
  - `FALL_THROUGH` [`00aed170`](#insn-00aed170) → [`00aed174`](#insn-00aed174)
- ブロック [`00aed174`](#insn-00aed174) 範囲 `[['00aed174', '00aed177']]`
  - `FALL_THROUGH` [`00aed174`](#insn-00aed174) → [`00aed178`](#insn-00aed178)
- ブロック [`00aed178`](#insn-00aed178) 範囲 `[['00aed178', '00aed17b']]`
  - `FALL_THROUGH` [`00aed178`](#insn-00aed178) → [`00aed17c`](#insn-00aed17c)
- ブロック [`00aed17c`](#insn-00aed17c) 範囲 `[['00aed17c', '00aed17f']]`
  - `UNCONDITIONAL_JUMP` [`00aed17c`](#insn-00aed17c) → [`00aecf44`](#insn-00aecf44)
- ブロック [`00aed180`](#insn-00aed180) 範囲 `[['00aed180', '00aed18b']]`
  - `FALL_THROUGH` [`00aed188`](#insn-00aed188) → [`00aed18c`](#insn-00aed18c)
- ブロック [`00aed18c`](#insn-00aed18c) 範囲 `[['00aed18c', '00aed18f']]`
  - `CONDITIONAL_JUMP` [`00aed18c`](#insn-00aed18c) → [`00aed02c`](#insn-00aed02c)
  - `FALL_THROUGH` [`00aed18c`](#insn-00aed18c) → [`00aed190`](#insn-00aed190)
- ブロック [`00aed190`](#insn-00aed190) 範囲 `[['00aed190', '00aed19b']]`
  - `FALL_THROUGH` [`00aed198`](#insn-00aed198) → [`00aed19c`](#insn-00aed19c)
- ブロック [`00aed19c`](#insn-00aed19c) 範囲 `[['00aed19c', '00aed19f']]`
  - `FALL_THROUGH` [`00aed19c`](#insn-00aed19c) → [`00aed1a0`](#insn-00aed1a0)
- ブロック [`00aed1a0`](#insn-00aed1a0) 範囲 `[['00aed1a0', '00aed1a3']]`
  - `FALL_THROUGH` [`00aed1a0`](#insn-00aed1a0) → [`00aed1a4`](#insn-00aed1a4)
- ブロック [`00aed1a4`](#insn-00aed1a4) 範囲 `[['00aed1a4', '00aed1b3']]`
  - `FALL_THROUGH` [`00aed1b0`](#insn-00aed1b0) → [`00aed1b4`](#insn-00aed1b4)
- ブロック [`00aed1b4`](#insn-00aed1b4) 範囲 `[['00aed1b4', '00aed1d7']]`
  - `UNCONDITIONAL_JUMP` [`00aed1d4`](#insn-00aed1d4) → [`00aed02c`](#insn-00aed02c)
- ブロック [`00aed1d8`](#insn-00aed1d8) 範囲 `[['00aed1d8', '00aed1db']]`
  - `FALL_THROUGH` [`00aed1d8`](#insn-00aed1d8) → [`00aed1dc`](#insn-00aed1dc)
- ブロック [`00aed1dc`](#insn-00aed1dc) 範囲 `[['00aed1dc', '00aed1df']]`
  - `FALL_THROUGH` [`00aed1dc`](#insn-00aed1dc) → [`00aed1e0`](#insn-00aed1e0)
- ブロック [`00aed1e0`](#insn-00aed1e0) 範囲 `[['00aed1e0', '00aed1e3']]`
  - `FALL_THROUGH` [`00aed1e0`](#insn-00aed1e0) → [`00aed1e4`](#insn-00aed1e4)
- ブロック [`00aed1e4`](#insn-00aed1e4) 範囲 `[['00aed1e4', '00aed1e7']]`
  - `FALL_THROUGH` [`00aed1e4`](#insn-00aed1e4) → [`00aed1e8`](#insn-00aed1e8)
- ブロック [`00aed1e8`](#insn-00aed1e8) 範囲 `[['00aed1e8', '00aed1eb']]`
  - `CONDITIONAL_JUMP` [`00aed1e8`](#insn-00aed1e8) → [`00aed280`](#insn-00aed280)
  - `FALL_THROUGH` [`00aed1e8`](#insn-00aed1e8) → [`00aed1ec`](#insn-00aed1ec)
- ブロック [`00aed1ec`](#insn-00aed1ec) 範囲 `[['00aed1ec', '00aed1ef']]`
  - `FALL_THROUGH` [`00aed1ec`](#insn-00aed1ec) → [`00aed1f0`](#insn-00aed1f0)
- ブロック [`00aed1f0`](#insn-00aed1f0) 範囲 `[['00aed1f0', '00aed1f3']]`
  - `FALL_THROUGH` [`00aed1f0`](#insn-00aed1f0) → [`00aed1f4`](#insn-00aed1f4)
- ブロック [`00aed1f4`](#insn-00aed1f4) 範囲 `[['00aed1f4', '00aed1f7']]`
  - `FALL_THROUGH` [`00aed1f4`](#insn-00aed1f4) → [`00aed1f8`](#insn-00aed1f8)
- ブロック [`00aed1f8`](#insn-00aed1f8) 範囲 `[['00aed1f8', '00aed1fb']]`
  - `FALL_THROUGH` [`00aed1f8`](#insn-00aed1f8) → [`00aed1fc`](#insn-00aed1fc)
- ブロック [`00aed1fc`](#insn-00aed1fc) 範囲 `[['00aed1fc', '00aed1ff']]`
  - `FALL_THROUGH` [`00aed1fc`](#insn-00aed1fc) → [`00aed200`](#insn-00aed200)
- ブロック [`00aed200`](#insn-00aed200) 範囲 `[['00aed200', '00aed203']]`
  - `FALL_THROUGH` [`00aed200`](#insn-00aed200) → [`00aed204`](#insn-00aed204)
- ブロック [`00aed204`](#insn-00aed204) 範囲 `[['00aed204', '00aed207']]`
  - `FALL_THROUGH` [`00aed204`](#insn-00aed204) → [`00aed208`](#insn-00aed208)
- ブロック [`00aed208`](#insn-00aed208) 範囲 `[['00aed208', '00aed20b']]`
- ブロック [`00aed280`](#insn-00aed280) 範囲 `[['00aed280', '00aed283']]`

## 命令位置別の参照

- [`00aeceac`](#insn-00aeceac) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeceb0`](#insn-00aeceb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeceb4`](#insn-00aeceb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeceb8`](#insn-00aeceb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecebc`](#insn-00aecebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecec0`](#insn-00aecec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeced0`](#insn-00aeced0) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeced8`](#insn-00aeced8) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecee0`](#insn-00aecee0) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aecee4`](#insn-00aecee4) → [`00aecf08`](#insn-00aecf08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeceec`](#insn-00aeceec) → `00c67188`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00aecef4`](#insn-00aecef4) → `00c8ec80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00aecf00`](#insn-00aecf00) → [`00c59940`](../00c59/00c59940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59940` · 推定シンボル `None` · 推定型 `None`
- [`00aecf04`](#insn-00aecf04) → [`00aecf0c`](#insn-00aecf0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecf40`](#insn-00aecf40) → [`00aecf54`](#insn-00aecf54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecf50`](#insn-00aecf50) → [`00aed1d8`](#insn-00aed1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecf54`](#insn-00aecf54) → `0039b97c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00aecfac`](#insn-00aecfac) → [`00aed01c`](#insn-00aed01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfb0`](#insn-00aecfb0) → `003339b8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aecfc0`](#insn-00aecfc0) → [`00666164`](../00666/00666164.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00666164` · 推定シンボル `None` · 推定型 `None`
- [`00aecfc4`](#insn-00aecfc4) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfc8`](#insn-00aecfc8) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfd4`](#insn-00aecfd4) → [`00aecfe8`](#insn-00aecfe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfe0`](#insn-00aecfe0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00aecfe4`](#insn-00aecfe4) → [`00aed0f4`](#insn-00aed0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfe8`](#insn-00aecfe8) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecfec`](#insn-00aecfec) → [`00aecf44`](#insn-00aecf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecff8`](#insn-00aecff8) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00aecffc`](#insn-00aecffc) → [`00aecf44`](#insn-00aecf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed014`](#insn-00aed014) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00aed018`](#insn-00aed018) → [`00aecf44`](#insn-00aecf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed024`](#insn-00aed024) → `00ca6278`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00aed028`](#insn-00aed028) → [`00aed180`](#insn-00aed180) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed030`](#insn-00aed030) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed034`](#insn-00aed034) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed058`](#insn-00aed058) → [`0048d1c4`](../0048d/0048d1c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048d1c4` · 推定シンボル `None` · 推定型 `None`
- [`00aed064`](#insn-00aed064) → `Stack[-0xc5]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed068`](#insn-00aed068) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed074`](#insn-00aed074) → `002caba4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aed090`](#insn-00aed090) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed098`](#insn-00aed098) → [`0047e97c`](../0047e/0047e97c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047e97c` · 推定シンボル `None` · 推定型 `None`
- [`00aed09c`](#insn-00aed09c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0a0`](#insn-00aed0a0) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0ac`](#insn-00aed0ac) → [`00aed0c0`](#insn-00aed0c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0b8`](#insn-00aed0b8) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00aed0bc`](#insn-00aed0bc) → [`00aed118`](#insn-00aed118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0c0`](#insn-00aed0c0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0c4`](#insn-00aed0c4) → [`00aed138`](#insn-00aed138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0d0`](#insn-00aed0d0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00aed0d4`](#insn-00aed0d4) → [`00aed138`](#insn-00aed138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed0ec`](#insn-00aed0ec) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00aed0f0`](#insn-00aed0f0) → [`00aed138`](#insn-00aed138) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed108`](#insn-00aed108) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00aed10c`](#insn-00aed10c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed110`](#insn-00aed110) → [`00aecff0`](#insn-00aecff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed114`](#insn-00aed114) → [`00aecf44`](#insn-00aecf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed12c`](#insn-00aed12c) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00aed130`](#insn-00aed130) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed134`](#insn-00aed134) → [`00aed0c8`](#insn-00aed0c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed138`](#insn-00aed138) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed13c`](#insn-00aed13c) → [`00aed154`](#insn-00aed154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed140`](#insn-00aed140) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed144`](#insn-00aed144) → [`00aed164`](#insn-00aed164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed148`](#insn-00aed148) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed14c`](#insn-00aed14c) → [`00aecf44`](#insn-00aecf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed150`](#insn-00aed150) → [`00aed174`](#insn-00aed174) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed154`](#insn-00aed154) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed158`](#insn-00aed158) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aed15c`](#insn-00aed15c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed160`](#insn-00aed160) → [`00aed148`](#insn-00aed148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed164`](#insn-00aed164) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed168`](#insn-00aed168) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aed16c`](#insn-00aed16c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed170`](#insn-00aed170) → [`00aecf44`](#insn-00aecf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed174`](#insn-00aed174) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed178`](#insn-00aed178) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aed17c`](#insn-00aed17c) → [`00aecf44`](#insn-00aecf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed184`](#insn-00aed184) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00aed188`](#insn-00aed188) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00aed18c`](#insn-00aed18c) → [`00aed02c`](#insn-00aed02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed194`](#insn-00aed194) → `00ca6240`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed19c`](#insn-00aed19c) → [`0047f124`](../0047f/0047f124.md) · `PARAM` · `ANALYSIS` · 関数 `0047f124` · 推定シンボル `None` · 推定型 `None`
- [`00aed1a8`](#insn-00aed1a8) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aed1ac`](#insn-00aed1ac) → `00ca6248`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1b0`](#insn-00aed1b0) → `00ca6240`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1b0`](#insn-00aed1b0) → `00ca6248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1b8`](#insn-00aed1b8) → `00ca6268`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1b8`](#insn-00aed1b8) → `00ca6270`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1bc`](#insn-00aed1bc) → `00ca6260`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1c0`](#insn-00aed1c0) → `00ca6250`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1c0`](#insn-00aed1c0) → `00ca6258`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1c0`](#insn-00aed1c0) → `00ca6260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00aed1c4`](#insn-00aed1c4) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00aed1cc`](#insn-00aed1cc) → `00ca6278`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00aed1d0`](#insn-00aed1d0) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00aed1d4`](#insn-00aed1d4) → [`00aed02c`](#insn-00aed02c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1d8`](#insn-00aed1d8) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1e0`](#insn-00aed1e0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1e8`](#insn-00aed1e8) → [`00aed280`](#insn-00aed280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1ec`](#insn-00aed1ec) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1f0`](#insn-00aed1f0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1f4`](#insn-00aed1f4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1f8`](#insn-00aed1f8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed1fc`](#insn-00aed1fc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed200`](#insn-00aed200) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aed280`](#insn-00aed280) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeceac`](#insn-00aeceac)

~~~json
{
  "source": "00aeceac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeceb0`](#insn-00aeceb0)

~~~json
{
  "source": "00aeceb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeceb4`](#insn-00aeceb4)

~~~json
{
  "source": "00aeceb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeceb8`](#insn-00aeceb8)

~~~json
{
  "source": "00aeceb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecebc`](#insn-00aecebc)

~~~json
{
  "source": "00aecebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecec0`](#insn-00aecec0)

~~~json
{
  "source": "00aecec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeced0`](#insn-00aeced0)

~~~json
{
  "source": "00aeced0",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeced8`](#insn-00aeced8)

~~~json
{
  "source": "00aeced8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecee0`](#insn-00aecee0)

~~~json
{
  "source": "00aecee0",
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
- 参照命令 [`00aecee4`](#insn-00aecee4)

~~~json
{
  "source": "00aecee4",
  "target": "00aecf08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeceec`](#insn-00aeceec)

~~~json
{
  "source": "00aeceec",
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
- 参照命令 [`00aecef4`](#insn-00aecef4)

~~~json
{
  "source": "00aecef4",
  "target": "00c8ec80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ec80",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00aecf00`](#insn-00aecf00)

~~~json
{
  "source": "00aecf00",
  "target": "00c59940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecf04`](#insn-00aecf04)

~~~json
{
  "source": "00aecf04",
  "target": "00aecf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecf40`](#insn-00aecf40)

~~~json
{
  "source": "00aecf40",
  "target": "00aecf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecf50`](#insn-00aecf50)

~~~json
{
  "source": "00aecf50",
  "target": "00aed1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecf54`](#insn-00aecf54)

~~~json
{
  "source": "00aecf54",
  "target": "0039b97c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0039b97c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "948f4f00",
  "capture_start": "0039b97c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecfac`](#insn-00aecfac)

~~~json
{
  "source": "00aecfac",
  "target": "00aed01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfb0`](#insn-00aecfb0)

~~~json
{
  "source": "00aecfb0",
  "target": "003339b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003339b8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "d0b56a00301d1100",
  "capture_start": "003339b8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecfc0`](#insn-00aecfc0)

~~~json
{
  "source": "00aecfc0",
  "target": "00666164",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecfc4`](#insn-00aecfc4)

~~~json
{
  "source": "00aecfc4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfc8`](#insn-00aecfc8)

~~~json
{
  "source": "00aecfc8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfd4`](#insn-00aecfd4)

~~~json
{
  "source": "00aecfd4",
  "target": "00aecfe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfe0`](#insn-00aecfe0)

~~~json
{
  "source": "00aecfe0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecfe4`](#insn-00aecfe4)

~~~json
{
  "source": "00aecfe4",
  "target": "00aed0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfe8`](#insn-00aecfe8)

~~~json
{
  "source": "00aecfe8",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecfec`](#insn-00aecfec)

~~~json
{
  "source": "00aecfec",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecff8`](#insn-00aecff8)

~~~json
{
  "source": "00aecff8",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecffc`](#insn-00aecffc)

~~~json
{
  "source": "00aecffc",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed014`](#insn-00aed014)

~~~json
{
  "source": "00aed014",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed018`](#insn-00aed018)

~~~json
{
  "source": "00aed018",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed024`](#insn-00aed024)

~~~json
{
  "source": "00aed024",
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
- 参照命令 [`00aed028`](#insn-00aed028)

~~~json
{
  "source": "00aed028",
  "target": "00aed180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed030`](#insn-00aed030)

~~~json
{
  "source": "00aed030",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed034`](#insn-00aed034)

~~~json
{
  "source": "00aed034",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed058`](#insn-00aed058)

~~~json
{
  "source": "00aed058",
  "target": "0048d1c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed064`](#insn-00aed064)

~~~json
{
  "source": "00aed064",
  "target": "Stack[-0xc5]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed068`](#insn-00aed068)

~~~json
{
  "source": "00aed068",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed074`](#insn-00aed074)

~~~json
{
  "source": "00aed074",
  "target": "002caba4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002caba4",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "756e692e696d6763757400",
  "capture_start": "002caba4",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aed090`](#insn-00aed090)

~~~json
{
  "source": "00aed090",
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
- 参照命令 [`00aed098`](#insn-00aed098)

~~~json
{
  "source": "00aed098",
  "target": "0047e97c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed09c`](#insn-00aed09c)

~~~json
{
  "source": "00aed09c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0a0`](#insn-00aed0a0)

~~~json
{
  "source": "00aed0a0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0ac`](#insn-00aed0ac)

~~~json
{
  "source": "00aed0ac",
  "target": "00aed0c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0b8`](#insn-00aed0b8)

~~~json
{
  "source": "00aed0b8",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed0bc`](#insn-00aed0bc)

~~~json
{
  "source": "00aed0bc",
  "target": "00aed118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0c0`](#insn-00aed0c0)

~~~json
{
  "source": "00aed0c0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0c4`](#insn-00aed0c4)

~~~json
{
  "source": "00aed0c4",
  "target": "00aed138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0d0`](#insn-00aed0d0)

~~~json
{
  "source": "00aed0d0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed0d4`](#insn-00aed0d4)

~~~json
{
  "source": "00aed0d4",
  "target": "00aed138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed0ec`](#insn-00aed0ec)

~~~json
{
  "source": "00aed0ec",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed0f0`](#insn-00aed0f0)

~~~json
{
  "source": "00aed0f0",
  "target": "00aed138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed108`](#insn-00aed108)

~~~json
{
  "source": "00aed108",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed10c`](#insn-00aed10c)

~~~json
{
  "source": "00aed10c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed110`](#insn-00aed110)

~~~json
{
  "source": "00aed110",
  "target": "00aecff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed114`](#insn-00aed114)

~~~json
{
  "source": "00aed114",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed12c`](#insn-00aed12c)

~~~json
{
  "source": "00aed12c",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed130`](#insn-00aed130)

~~~json
{
  "source": "00aed130",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed134`](#insn-00aed134)

~~~json
{
  "source": "00aed134",
  "target": "00aed0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed138`](#insn-00aed138)

~~~json
{
  "source": "00aed138",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed13c`](#insn-00aed13c)

~~~json
{
  "source": "00aed13c",
  "target": "00aed154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed140`](#insn-00aed140)

~~~json
{
  "source": "00aed140",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed144`](#insn-00aed144)

~~~json
{
  "source": "00aed144",
  "target": "00aed164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed148`](#insn-00aed148)

~~~json
{
  "source": "00aed148",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed14c`](#insn-00aed14c)

~~~json
{
  "source": "00aed14c",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed150`](#insn-00aed150)

~~~json
{
  "source": "00aed150",
  "target": "00aed174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed154`](#insn-00aed154)

~~~json
{
  "source": "00aed154",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed158`](#insn-00aed158)

~~~json
{
  "source": "00aed158",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed15c`](#insn-00aed15c)

~~~json
{
  "source": "00aed15c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed160`](#insn-00aed160)

~~~json
{
  "source": "00aed160",
  "target": "00aed148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed164`](#insn-00aed164)

~~~json
{
  "source": "00aed164",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed168`](#insn-00aed168)

~~~json
{
  "source": "00aed168",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed16c`](#insn-00aed16c)

~~~json
{
  "source": "00aed16c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed170`](#insn-00aed170)

~~~json
{
  "source": "00aed170",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed174`](#insn-00aed174)

~~~json
{
  "source": "00aed174",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed178`](#insn-00aed178)

~~~json
{
  "source": "00aed178",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed17c`](#insn-00aed17c)

~~~json
{
  "source": "00aed17c",
  "target": "00aecf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed184`](#insn-00aed184)

~~~json
{
  "source": "00aed184",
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
- 参照命令 [`00aed188`](#insn-00aed188)

~~~json
{
  "source": "00aed188",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed18c`](#insn-00aed18c)

~~~json
{
  "source": "00aed18c",
  "target": "00aed02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed194`](#insn-00aed194)

~~~json
{
  "source": "00aed194",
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
- 参照命令 [`00aed19c`](#insn-00aed19c)

~~~json
{
  "source": "00aed19c",
  "target": "0047f124",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed1a8`](#insn-00aed1a8)

~~~json
{
  "source": "00aed1a8",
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
- 参照命令 [`00aed1ac`](#insn-00aed1ac)

~~~json
{
  "source": "00aed1ac",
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
- 参照命令 [`00aed1b0`](#insn-00aed1b0)

~~~json
{
  "source": "00aed1b0",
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
- 参照命令 [`00aed1b0`](#insn-00aed1b0)

~~~json
{
  "source": "00aed1b0",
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
- 参照命令 [`00aed1b8`](#insn-00aed1b8)

~~~json
{
  "source": "00aed1b8",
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
- 参照命令 [`00aed1b8`](#insn-00aed1b8)

~~~json
{
  "source": "00aed1b8",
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
- 参照命令 [`00aed1bc`](#insn-00aed1bc)

~~~json
{
  "source": "00aed1bc",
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
- 参照命令 [`00aed1c0`](#insn-00aed1c0)

~~~json
{
  "source": "00aed1c0",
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
- 参照命令 [`00aed1c0`](#insn-00aed1c0)

~~~json
{
  "source": "00aed1c0",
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
- 参照命令 [`00aed1c0`](#insn-00aed1c0)

~~~json
{
  "source": "00aed1c0",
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
- 参照命令 [`00aed1c4`](#insn-00aed1c4)

~~~json
{
  "source": "00aed1c4",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed1cc`](#insn-00aed1cc)

~~~json
{
  "source": "00aed1cc",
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
- 参照命令 [`00aed1d0`](#insn-00aed1d0)

~~~json
{
  "source": "00aed1d0",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aed1d4`](#insn-00aed1d4)

~~~json
{
  "source": "00aed1d4",
  "target": "00aed02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1d8`](#insn-00aed1d8)

~~~json
{
  "source": "00aed1d8",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1e0`](#insn-00aed1e0)

~~~json
{
  "source": "00aed1e0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1e8`](#insn-00aed1e8)

~~~json
{
  "source": "00aed1e8",
  "target": "00aed280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1ec`](#insn-00aed1ec)

~~~json
{
  "source": "00aed1ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1f0`](#insn-00aed1f0)

~~~json
{
  "source": "00aed1f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1f4`](#insn-00aed1f4)

~~~json
{
  "source": "00aed1f4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1f8`](#insn-00aed1f8)

~~~json
{
  "source": "00aed1f8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed1fc`](#insn-00aed1fc)

~~~json
{
  "source": "00aed1fc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed200`](#insn-00aed200)

~~~json
{
  "source": "00aed200",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aed280`](#insn-00aed280)

~~~json
{
  "source": "00aed280",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
