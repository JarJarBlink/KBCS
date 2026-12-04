# 00aeccc0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aeca3c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aec/00aeca3c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-7dc0a6fc89d63de792c385ccebd9a4c1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeccc0",
  "name": "FUN_00aeccc0",
  "size": 420,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "017d3191bfd2cd1d2e73c3e6173cab66c6d78708fb3ff0caadc2609b7a1f6ca9",
  "source_text_sha256": "017d3191bfd2cd1d2e73c3e6173cab66c6d78708fb3ff0caadc2609b7a1f6ca9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeccc0",
        "00aece5f"
      ],
      [
        "00aecea4",
        "00aecea7"
      ]
    ],
    "bytes_sha256": "e7f71d035f632c4dd7444ea483033be444d0d09ea75b3e23fb7e04930c55be57",
    "instruction_count": 105,
    "instruction_bytes": 420,
    "body_bytes": 420,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b2a268](../00b2a/00b2a268.md)

## 呼び出し先

- [00487c8c](../00487/00487c8c.md)
- [00487cac](../00487/00487cac.md)
- [00488190](../00488/00488190.md)
- [004889c8](../00488/004889c8.md)
- [00b12400](../00b12/00b12400.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592d0](../00c59/00c592d0.md)
- [00c592e0](../00c59/00c592e0.md)
- [00c592f0](../00c59/00c592f0.md)

## 関連文字列（未確認候補）

~~~text
"UnitSlot_UnlockData.csv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3980 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_00aeccc0(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined *puVar4;
  undefined4 uVar5;
  ulong uVar6;
  undefined4 *puVar7;
  long lVar8;
  ulong local_1c0;
  undefined8 uStack_1b8;
  char *local_1b0;
  undefined **local_1a0;
  void *local_198;
  void *local_190;
  byte local_180;
  void *local_170;
  long local_158;
  undefined *local_150 [8];
  byte local_110;
  void *local_100;
  undefined1 auStack_e8 [160];
  long local_48;
  
  lVar1 = tpidr_el0;
                    /* try { // try from 00aecce0 to 00becceb has its CatchHandler @ 00aed1a4 */
  local_48 = *(long *)(lVar1 + 0x28);
  FUN_00488190(&local_1a0);
  local_1a0 = &PTR_FUN_00c66068;
  local_1b0 = (char *)_Znwm(0x19);
  uStack_1b8 = _UNK_002c24e8;
  local_1c0 = _DAT_002c24e0;
  uVar3 = s_UnitSlot_UnlockData_csv_002a6f50._0_8_;
  uVar2 = CONCAT71(s_UnitSlot_UnlockData_csv_002a6f50._16_7_,s_UnitSlot_UnlockData_csv_002a6f50[0xf]
                  );
                    /* try { // try from 00aecd1c to 00becd2b has its CatchHandler @ 00aed1f8 */
  *(ulong *)(local_1b0 + 8) =
       CONCAT17(s_UnitSlot_UnlockData_csv_002a6f50[0xf],s_UnitSlot_UnlockData_csv_002a6f50._8_7_);
  *(undefined8 *)local_1b0 = uVar3;
  *(undefined8 *)(local_1b0 + 0xf) = uVar2;
                    /* try { // try from 00aecd2c to 00becd3b has its CatchHandler @ 00aed1f0 */
  local_1b0[0x17] = '\0';
                    /* try { // try from 00aecd3c to 00becd53 has its CatchHandler @ 00aed1e8 */
  uVar6 = FUN_00b12400(&local_1a0,&local_1c0,0,0);
  if ((local_1c0 & 1) != 0) {
    _ZdlPv(local_1b0);
  }
  if ((uVar6 & 1) != 0) {
    FUN_00487c8c(&local_1a0);
    lVar8 = 0x13;
                    /* try { // try from 00aecd6c to 00becd7b has its CatchHandler @ 00aed1a0 */
    puVar7 = (undefined4 *)((long)&fde_0039b988 + param_1);
    do {
      FUN_00487c8c(&local_1a0);
                    /* try { // try from 00aecd7c to 00becd9f has its CatchHandler @ 00aed1e0 */
      uVar5 = FUN_00487cac(&local_1a0,0);
      puVar7[-1] = uVar5;
      uVar5 = FUN_00487cac(&local_1a0,1);
      lVar8 = lVar8 + -1;
      *puVar7 = uVar5;
      puVar7 = puVar7 + 2;
    } while (lVar8 != 0);
    FUN_004889c8(&local_1a0);
  }
  puVar4 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_158 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_1a0 = (undefined **)(PTR_DAT_00c9bee0 + 0x10);
  *(undefined8 *)((long)&local_158 + *(long *)(local_158 + -0x18)) =
       *(undefined8 *)
        (PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8 +
        0x18);
                    /* try { // try from 00aecde8 to 00becdf7 has its CatchHandler @ 00aed1f4 */
  local_150[0] = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bef0
                 + 0x10;
  if ((local_110 & 1) != 0) {
                    /* try { // try from 00aecdf8 to 00bece07 has its CatchHandler @ 00aed1ec */
    _ZdlPv(local_100);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_150);
                    /* try { // try from 00aece08 to 00bece1f has its CatchHandler @ 00aed1e4 */
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_158,puVar4 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_e8);
  if ((local_180 & 1) != 0) {
    _ZdlPv(local_170);
  }
  if (local_198 != (void *)0x0) {
    local_190 = local_198;
    _ZdlPv(local_198);
  }
                    /* try { // try from 00aece38 to 00bece47 has its CatchHandler @ 00aed19c */
  if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* try { // try from 00aece48 to 00bece6b has its CatchHandler @ 00aed1dc */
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
<a id="insn-00aeccc0"></a> `00aeccc0` | `ff 03 07 d1` | sub sp,sp,#0x1c0 | `FALL_THROUGH`
<a id="insn-00aeccc4"></a> `00aeccc4` | `fd 7b 18 a9` | stp x29,x30,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00aeccc8"></a> `00aeccc8` | `fc cb 00 f9` | str x28,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00aecccc"></a> `00aecccc` | `f6 57 1a a9` | stp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00aeccd0"></a> `00aeccd0` | `f4 4f 1b a9` | stp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00aeccd4"></a> `00aeccd4` | `fd 03 06 91` | add x29,sp,#0x180 | `FALL_THROUGH`
<a id="insn-00aeccd8"></a> `00aeccd8` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aeccdc"></a> `00aeccdc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aecce0"></a> `00aecce0` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecce4"></a> `00aecce4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00aecce8"></a> `00aecce8` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aeccec"></a> `00aeccec` | `29 6d e6 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-00aeccf0"></a> `00aeccf0` | `c8 0b 00 d0` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-00aeccf4"></a> `00aeccf4` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-00aeccf8"></a> `00aeccf8` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeccfc"></a> `00aeccfc` | `20 03 80 52` | mov w0,#0x19 | `FALL_THROUGH`
<a id="insn-00aecd00"></a> `00aecd00` | `30 b1 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aecd04"></a> `00aecd04` | `c8 bd ff d0` | adrp x8,0x2a6000 | `FALL_THROUGH`
<a id="insn-00aecd08"></a> `00aecd08` | `08 41 3d 91` | add x8,x8,#0xf50 | `FALL_THROUGH`
<a id="insn-00aecd0c"></a> `00aecd0c` | `a9 be ff d0` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-00aecd10"></a> `00aecd10` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00aecd14"></a> `00aecd14` | `08 f1 40 f8` | ldur x8,[x8, #0xf] | `FALL_THROUGH`
<a id="insn-00aecd18"></a> `00aecd18` | `21 39 c1 3d` | ldr q1,[x9, #0x4e0] | `FALL_THROUGH`
<a id="insn-00aecd1c"></a> `00aecd1c` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aecd20"></a> `00aecd20` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-00aecd24"></a> `00aecd24` | `08 f0 00 f8` | stur x8,[x0, #0xf] | `FALL_THROUGH`
<a id="insn-00aecd28"></a> `00aecd28` | `e1 03 80 3d` | str q1,[sp] | `FALL_THROUGH`
<a id="insn-00aecd2c"></a> `00aecd2c` | `1f 5c 00 39` | strb wzr,[x0, #0x17] | `FALL_THROUGH`
<a id="insn-00aecd30"></a> `00aecd30` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecd34"></a> `00aecd34` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aecd38"></a> `00aecd38` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aecd3c"></a> `00aecd3c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00aecd40"></a> `00aecd40` | `b0 95 00 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-00aecd44"></a> `00aecd44` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00aecd48"></a> `00aecd48` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00aecd4c"></a> `00aecd4c` | `68 00 00 36` | tbz w8,#0x0,0x00aecd58 | `CONDITIONAL_JUMP`
<a id="insn-00aecd50"></a> `00aecd50` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aecd54"></a> `00aecd54` | `23 b1 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aecd58"></a> `00aecd58` | `94 02 00 36` | tbz w20,#0x0,0x00aecda8 | `CONDITIONAL_JUMP`
<a id="insn-00aecd5c"></a> `00aecd5c` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecd60"></a> `00aecd60` | `cb 6b e6 97` | bl 0x00487c8c | `UNCONDITIONAL_CALL`
<a id="insn-00aecd64"></a> `00aecd64` | `68 6e 4e 91` | add x8,x19,#0x39b, LSL #12 | `FALL_THROUGH`
<a id="insn-00aecd68"></a> `00aecd68` | `74 02 80 52` | mov w20,#0x13 | `FALL_THROUGH`
<a id="insn-00aecd6c"></a> `00aecd6c` | `13 21 26 91` | add x19,x8,#0x988 | `FALL_THROUGH`
<a id="insn-00aecd70"></a> `00aecd70` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecd74"></a> `00aecd74` | `c6 6b e6 97` | bl 0x00487c8c | `UNCONDITIONAL_CALL`
<a id="insn-00aecd78"></a> `00aecd78` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecd7c"></a> `00aecd7c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aecd80"></a> `00aecd80` | `cb 6b e6 97` | bl 0x00487cac | `UNCONDITIONAL_CALL`
<a id="insn-00aecd84"></a> `00aecd84` | `60 c2 1f b8` | stur w0,[x19, #-0x4] | `FALL_THROUGH`
<a id="insn-00aecd88"></a> `00aecd88` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecd8c"></a> `00aecd8c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aecd90"></a> `00aecd90` | `c7 6b e6 97` | bl 0x00487cac | `UNCONDITIONAL_CALL`
<a id="insn-00aecd94"></a> `00aecd94` | `94 06 00 f1` | subs x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00aecd98"></a> `00aecd98` | `60 86 00 b8` | str w0,[x19], #0x8 | `FALL_THROUGH`
<a id="insn-00aecd9c"></a> `00aecd9c` | `a1 fe ff 54` | b.ne 0x00aecd70 | `CONDITIONAL_JUMP`
<a id="insn-00aecda0"></a> `00aecda0` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecda4"></a> `00aecda4` | `09 6f e6 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-00aecda8"></a> `00aecda8` | `68 0d 00 f0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-00aecdac"></a> `00aecdac` | `76 0d 00 f0` | adrp x22,0xc9b000 | `FALL_THROUGH`
<a id="insn-00aecdb0"></a> `00aecdb0` | `f4 83 00 91` | add x20,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aecdb4"></a> `00aecdb4` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-00aecdb8"></a> `00aecdb8` | `d6 76 47 f9` | ldr x22,[x22, #0xee8] | `FALL_THROUGH`
<a id="insn-00aecdbc"></a> `00aecdbc` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-00aecdc0"></a> `00aecdc0` | `c9 02 40 f9` | ldr x9,[x22] | `FALL_THROUGH`
<a id="insn-00aecdc4"></a> `00aecdc4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00aecdc8"></a> `00aecdc8` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aecdcc"></a> `00aecdcc` | `e9 37 00 f9` | str x9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00aecdd0"></a> `00aecdd0` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00aecdd4"></a> `00aecdd4` | `c9 0e 40 f9` | ldr x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00aecdd8"></a> `00aecdd8` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aecddc"></a> `00aecddc` | `68 0d 00 f0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-00aecde0"></a> `00aecde0` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-00aecde4"></a> `00aecde4` | `e9 c3 42 39` | ldrb w9,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aecde8"></a> `00aecde8` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00aecdec"></a> `00aecdec` | `e8 3b 00 f9` | str x8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00aecdf0"></a> `00aecdf0` | `69 00 00 36` | tbz w9,#0x0,0x00aecdfc | `CONDITIONAL_JUMP`
<a id="insn-00aecdf4"></a> `00aecdf4` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aecdf8"></a> `00aecdf8` | `fa b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aecdfc"></a> `00aecdfc` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-00aece00"></a> `00aece00` | `34 b1 05 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-00aece04"></a> `00aece04` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00aece08"></a> `00aece08` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aece0c"></a> `00aece0c` | `35 b1 05 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aece10"></a> `00aece10` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-00aece14"></a> `00aece14` | `37 b1 05 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-00aece18"></a> `00aece18` | `e8 03 41 39` | ldrb w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aece1c"></a> `00aece1c` | `68 00 00 36` | tbz w8,#0x0,0x00aece28 | `CONDITIONAL_JUMP`
<a id="insn-00aece20"></a> `00aece20` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aece24"></a> `00aece24` | `ef b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aece28"></a> `00aece28` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aece2c"></a> `00aece2c` | `60 00 00 b4` | cbz x0,0x00aece38 | `CONDITIONAL_JUMP`
<a id="insn-00aece30"></a> `00aece30` | `e0 1b 00 f9` | str x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aece34"></a> `00aece34` | `eb b0 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aece38"></a> `00aece38` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00aece3c"></a> `00aece3c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aece40"></a> `00aece40` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aece44"></a> `00aece44` | `01 03 00 54` | b.ne 0x00aecea4 | `CONDITIONAL_JUMP`
<a id="insn-00aece48"></a> `00aece48` | `f4 4f 5b a9` | ldp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00aece4c"></a> `00aece4c` | `fc cb 40 f9` | ldr x28,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00aece50"></a> `00aece50` | `f6 57 5a a9` | ldp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00aece54"></a> `00aece54` | `fd 7b 58 a9` | ldp x29,x30,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00aece58"></a> `00aece58` | `ff 03 07 91` | add sp,sp,#0x1c0 | `FALL_THROUGH`
<a id="insn-00aece5c"></a> `00aece5c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aecea4"></a> `00aecea4` | `db b0 05 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeccc0`](#insn-00aeccc0) 範囲 `[['00aeccc0', '00aeccdf']]`
  - `FALL_THROUGH` [`00aeccdc`](#insn-00aeccdc) → [`00aecce0`](#insn-00aecce0)
- ブロック [`00aecce0`](#insn-00aecce0) 範囲 `[['00aecce0', '00aecd1b']]`
  - `FALL_THROUGH` [`00aecd18`](#insn-00aecd18) → [`00aecd1c`](#insn-00aecd1c)
- ブロック [`00aecd1c`](#insn-00aecd1c) 範囲 `[['00aecd1c', '00aecd2b']]`
  - `FALL_THROUGH` [`00aecd28`](#insn-00aecd28) → [`00aecd2c`](#insn-00aecd2c)
- ブロック [`00aecd2c`](#insn-00aecd2c) 範囲 `[['00aecd2c', '00aecd3b']]`
  - `FALL_THROUGH` [`00aecd38`](#insn-00aecd38) → [`00aecd3c`](#insn-00aecd3c)
- ブロック [`00aecd3c`](#insn-00aecd3c) 範囲 `[['00aecd3c', '00aecd4f']]`
  - `CONDITIONAL_JUMP` [`00aecd4c`](#insn-00aecd4c) → [`00aecd58`](#insn-00aecd58)
  - `FALL_THROUGH` [`00aecd4c`](#insn-00aecd4c) → [`00aecd50`](#insn-00aecd50)
- ブロック [`00aecd50`](#insn-00aecd50) 範囲 `[['00aecd50', '00aecd57']]`
  - `FALL_THROUGH` [`00aecd54`](#insn-00aecd54) → [`00aecd58`](#insn-00aecd58)
- ブロック [`00aecd58`](#insn-00aecd58) 範囲 `[['00aecd58', '00aecd5b']]`
  - `CONDITIONAL_JUMP` [`00aecd58`](#insn-00aecd58) → [`00aecda8`](#insn-00aecda8)
  - `FALL_THROUGH` [`00aecd58`](#insn-00aecd58) → [`00aecd5c`](#insn-00aecd5c)
- ブロック [`00aecd5c`](#insn-00aecd5c) 範囲 `[['00aecd5c', '00aecd6b']]`
  - `FALL_THROUGH` [`00aecd68`](#insn-00aecd68) → [`00aecd6c`](#insn-00aecd6c)
- ブロック [`00aecd6c`](#insn-00aecd6c) 範囲 `[['00aecd6c', '00aecd6f']]`
  - `FALL_THROUGH` [`00aecd6c`](#insn-00aecd6c) → [`00aecd70`](#insn-00aecd70)
- ブロック [`00aecd70`](#insn-00aecd70) 範囲 `[['00aecd70', '00aecd7b']]`
  - `FALL_THROUGH` [`00aecd78`](#insn-00aecd78) → [`00aecd7c`](#insn-00aecd7c)
- ブロック [`00aecd7c`](#insn-00aecd7c) 範囲 `[['00aecd7c', '00aecd9f']]`
  - `CONDITIONAL_JUMP` [`00aecd9c`](#insn-00aecd9c) → [`00aecd70`](#insn-00aecd70)
  - `FALL_THROUGH` [`00aecd9c`](#insn-00aecd9c) → [`00aecda0`](#insn-00aecda0)
- ブロック [`00aecda0`](#insn-00aecda0) 範囲 `[['00aecda0', '00aecda7']]`
  - `FALL_THROUGH` [`00aecda4`](#insn-00aecda4) → [`00aecda8`](#insn-00aecda8)
- ブロック [`00aecda8`](#insn-00aecda8) 範囲 `[['00aecda8', '00aecde7']]`
  - `FALL_THROUGH` [`00aecde4`](#insn-00aecde4) → [`00aecde8`](#insn-00aecde8)
- ブロック [`00aecde8`](#insn-00aecde8) 範囲 `[['00aecde8', '00aecdf3']]`
  - `CONDITIONAL_JUMP` [`00aecdf0`](#insn-00aecdf0) → [`00aecdfc`](#insn-00aecdfc)
  - `FALL_THROUGH` [`00aecdf0`](#insn-00aecdf0) → [`00aecdf4`](#insn-00aecdf4)
- ブロック [`00aecdf4`](#insn-00aecdf4) 範囲 `[['00aecdf4', '00aecdf7']]`
  - `FALL_THROUGH` [`00aecdf4`](#insn-00aecdf4) → [`00aecdf8`](#insn-00aecdf8)
- ブロック [`00aecdf8`](#insn-00aecdf8) 範囲 `[['00aecdf8', '00aecdfb']]`
  - `FALL_THROUGH` [`00aecdf8`](#insn-00aecdf8) → [`00aecdfc`](#insn-00aecdfc)
- ブロック [`00aecdfc`](#insn-00aecdfc) 範囲 `[['00aecdfc', '00aece07']]`
  - `FALL_THROUGH` [`00aece04`](#insn-00aece04) → [`00aece08`](#insn-00aece08)
- ブロック [`00aece08`](#insn-00aece08) 範囲 `[['00aece08', '00aece1f']]`
  - `CONDITIONAL_JUMP` [`00aece1c`](#insn-00aece1c) → [`00aece28`](#insn-00aece28)
  - `FALL_THROUGH` [`00aece1c`](#insn-00aece1c) → [`00aece20`](#insn-00aece20)
- ブロック [`00aece20`](#insn-00aece20) 範囲 `[['00aece20', '00aece27']]`
  - `FALL_THROUGH` [`00aece24`](#insn-00aece24) → [`00aece28`](#insn-00aece28)
- ブロック [`00aece28`](#insn-00aece28) 範囲 `[['00aece28', '00aece2f']]`
  - `CONDITIONAL_JUMP` [`00aece2c`](#insn-00aece2c) → [`00aece38`](#insn-00aece38)
  - `FALL_THROUGH` [`00aece2c`](#insn-00aece2c) → [`00aece30`](#insn-00aece30)
- ブロック [`00aece30`](#insn-00aece30) 範囲 `[['00aece30', '00aece37']]`
  - `FALL_THROUGH` [`00aece34`](#insn-00aece34) → [`00aece38`](#insn-00aece38)
- ブロック [`00aece38`](#insn-00aece38) 範囲 `[['00aece38', '00aece47']]`
  - `CONDITIONAL_JUMP` [`00aece44`](#insn-00aece44) → [`00aecea4`](#insn-00aecea4)
  - `FALL_THROUGH` [`00aece44`](#insn-00aece44) → [`00aece48`](#insn-00aece48)
- ブロック [`00aece48`](#insn-00aece48) 範囲 `[['00aece48', '00aece5f']]`
- ブロック [`00aecea4`](#insn-00aecea4) 範囲 `[['00aecea4', '00aecea7']]`

## 命令位置別の参照

- [`00aeccc4`](#insn-00aeccc4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccc8`](#insn-00aeccc8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecccc`](#insn-00aecccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccd0`](#insn-00aeccd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecce8`](#insn-00aecce8) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeccec`](#insn-00aeccec) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`00aeccf8`](#insn-00aeccf8) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00aeccf8`](#insn-00aeccf8) → `Stack[-0x1a0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd00`](#insn-00aecd00) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aecd10`](#insn-00aecd10) → `002a6f50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aecd14`](#insn-00aecd14) → `002a6f5f`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aecd18`](#insn-00aecd18) → `002c24e0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd1c`](#insn-00aecd1c) → `Stack[-0x1b0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd28`](#insn-00aecd28) → `Stack[-0x1c0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd40`](#insn-00aecd40) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`00aecd44`](#insn-00aecd44) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd4c`](#insn-00aecd4c) → [`00aecd58`](#insn-00aecd58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd50`](#insn-00aecd50) → `Stack[-0x1b0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd54`](#insn-00aecd54) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aecd58`](#insn-00aecd58) → [`00aecda8`](#insn-00aecda8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecd60`](#insn-00aecd60) → [`00487c8c`](../00487/00487c8c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487c8c` · 推定シンボル `None` · 推定型 `None`
- [`00aecd74`](#insn-00aecd74) → [`00487c8c`](../00487/00487c8c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487c8c` · 推定シンボル `None` · 推定型 `None`
- [`00aecd80`](#insn-00aecd80) → [`00487cac`](../00487/00487cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487cac` · 推定シンボル `None` · 推定型 `None`
- [`00aecd84`](#insn-00aecd84) → `0039b984`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aecd90`](#insn-00aecd90) → [`00487cac`](../00487/00487cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487cac` · 推定シンボル `None` · 推定型 `None`
- [`00aecd98`](#insn-00aecd98) → `0039b988`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_0039b988` · 推定型 `dword`
- [`00aecd9c`](#insn-00aecd9c) → [`00aecd70`](#insn-00aecd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecda4`](#insn-00aecda4) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`00aecdb4`](#insn-00aecdb4) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aecdb8`](#insn-00aecdb8) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aecdc0`](#insn-00aecdc0) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`00aecdc8`](#insn-00aecdc8) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00aecdc8`](#insn-00aecdc8) → `Stack[-0x1a0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdcc`](#insn-00aecdcc) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aecdcc`](#insn-00aecdcc) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdd0`](#insn-00aecdd0) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`00aecdd4`](#insn-00aecdd4) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`00aecdd8`](#insn-00aecdd8) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aecde0`](#insn-00aecde0) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00aecde4`](#insn-00aecde4) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdec`](#insn-00aecdec) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00aecdec`](#insn-00aecdec) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdf0`](#insn-00aecdf0) → [`00aecdfc`](#insn-00aecdfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdf4`](#insn-00aecdf4) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecdf8`](#insn-00aecdf8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aece00`](#insn-00aece00) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`00aece04`](#insn-00aece04) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`00aece0c`](#insn-00aece0c) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`00aece14`](#insn-00aece14) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`00aece18`](#insn-00aece18) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece1c`](#insn-00aece1c) → [`00aece28`](#insn-00aece28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece20`](#insn-00aece20) → `Stack[-0x170]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece24`](#insn-00aece24) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aece28`](#insn-00aece28) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece2c`](#insn-00aece2c) → [`00aece38`](#insn-00aece38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece30`](#insn-00aece30) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece34`](#insn-00aece34) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aece3c`](#insn-00aece3c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece44`](#insn-00aece44) → [`00aecea4`](#insn-00aecea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece48`](#insn-00aece48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece4c`](#insn-00aece4c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece50`](#insn-00aece50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aece54`](#insn-00aece54) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aecea4`](#insn-00aecea4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeccc4`](#insn-00aeccc4)

~~~json
{
  "source": "00aeccc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccc8`](#insn-00aeccc8)

~~~json
{
  "source": "00aeccc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecccc`](#insn-00aecccc)

~~~json
{
  "source": "00aecccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccd0`](#insn-00aeccd0)

~~~json
{
  "source": "00aeccd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecce8`](#insn-00aecce8)

~~~json
{
  "source": "00aecce8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeccec`](#insn-00aeccec)

~~~json
{
  "source": "00aeccec",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeccf8`](#insn-00aeccf8)

~~~json
{
  "source": "00aeccf8",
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
- 参照命令 [`00aeccf8`](#insn-00aeccf8)

~~~json
{
  "source": "00aeccf8",
  "target": "Stack[-0x1a0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd00`](#insn-00aecd00)

~~~json
{
  "source": "00aecd00",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd10`](#insn-00aecd10)

~~~json
{
  "source": "00aecd10",
  "target": "002a6f50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a6f50",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "556e6974536c6f745f556e6c6f636b446174612e63737600",
  "capture_start": "002a6f50",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecd14`](#insn-00aecd14)

~~~json
{
  "source": "00aecd14",
  "target": "002a6f5f",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a6f50",
  "offset": 15,
  "size": 24,
  "datatype": "string",
  "bytes": "556e6974536c6f745f556e6c6f636b446174612e63737600",
  "capture_start": "002a6f50",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecd18`](#insn-00aecd18)

~~~json
{
  "source": "00aecd18",
  "target": "002c24e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd1c`](#insn-00aecd1c)

~~~json
{
  "source": "00aecd1c",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd28`](#insn-00aecd28)

~~~json
{
  "source": "00aecd28",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd40`](#insn-00aecd40)

~~~json
{
  "source": "00aecd40",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd44`](#insn-00aecd44)

~~~json
{
  "source": "00aecd44",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd4c`](#insn-00aecd4c)

~~~json
{
  "source": "00aecd4c",
  "target": "00aecd58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd50`](#insn-00aecd50)

~~~json
{
  "source": "00aecd50",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd54`](#insn-00aecd54)

~~~json
{
  "source": "00aecd54",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd58`](#insn-00aecd58)

~~~json
{
  "source": "00aecd58",
  "target": "00aecda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecd60`](#insn-00aecd60)

~~~json
{
  "source": "00aecd60",
  "target": "00487c8c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd74`](#insn-00aecd74)

~~~json
{
  "source": "00aecd74",
  "target": "00487c8c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd80`](#insn-00aecd80)

~~~json
{
  "source": "00aecd80",
  "target": "00487cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd84`](#insn-00aecd84)

~~~json
{
  "source": "00aecd84",
  "target": "0039b984",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0039b980",
  "offset": 4,
  "size": 8,
  "datatype": "qword",
  "bytes": "1c00000000000000",
  "capture_start": "0039b980",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecd90`](#insn-00aecd90)

~~~json
{
  "source": "00aecd90",
  "target": "00487cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecd98`](#insn-00aecd98)

~~~json
{
  "source": "00aecd98",
  "target": "0039b988",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0039b988",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "10000000",
  "capture_start": "0039b988",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aecd9c`](#insn-00aecd9c)

~~~json
{
  "source": "00aecd9c",
  "target": "00aecd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecda4`](#insn-00aecda4)

~~~json
{
  "source": "00aecda4",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aecdb4`](#insn-00aecdb4)

~~~json
{
  "source": "00aecdb4",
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
- 参照命令 [`00aecdb8`](#insn-00aecdb8)

~~~json
{
  "source": "00aecdb8",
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
- 参照命令 [`00aecdc0`](#insn-00aecdc0)

~~~json
{
  "source": "00aecdc0",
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
- 参照命令 [`00aecdc8`](#insn-00aecdc8)

~~~json
{
  "source": "00aecdc8",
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
- 参照命令 [`00aecdc8`](#insn-00aecdc8)

~~~json
{
  "source": "00aecdc8",
  "target": "Stack[-0x1a0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdcc`](#insn-00aecdcc)

~~~json
{
  "source": "00aecdcc",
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
- 参照命令 [`00aecdcc`](#insn-00aecdcc)

~~~json
{
  "source": "00aecdcc",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdd0`](#insn-00aecdd0)

~~~json
{
  "source": "00aecdd0",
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
- 参照命令 [`00aecdd4`](#insn-00aecdd4)

~~~json
{
  "source": "00aecdd4",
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
- 参照命令 [`00aecdd8`](#insn-00aecdd8)

~~~json
{
  "source": "00aecdd8",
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
- 参照命令 [`00aecde0`](#insn-00aecde0)

~~~json
{
  "source": "00aecde0",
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
- 参照命令 [`00aecde4`](#insn-00aecde4)

~~~json
{
  "source": "00aecde4",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdec`](#insn-00aecdec)

~~~json
{
  "source": "00aecdec",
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
- 参照命令 [`00aecdec`](#insn-00aecdec)

~~~json
{
  "source": "00aecdec",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdf0`](#insn-00aecdf0)

~~~json
{
  "source": "00aecdf0",
  "target": "00aecdfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdf4`](#insn-00aecdf4)

~~~json
{
  "source": "00aecdf4",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecdf8`](#insn-00aecdf8)

~~~json
{
  "source": "00aecdf8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece00`](#insn-00aece00)

~~~json
{
  "source": "00aece00",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece04`](#insn-00aece04)

~~~json
{
  "source": "00aece04",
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
- 参照命令 [`00aece0c`](#insn-00aece0c)

~~~json
{
  "source": "00aece0c",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece14`](#insn-00aece14)

~~~json
{
  "source": "00aece14",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece18`](#insn-00aece18)

~~~json
{
  "source": "00aece18",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece1c`](#insn-00aece1c)

~~~json
{
  "source": "00aece1c",
  "target": "00aece28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece20`](#insn-00aece20)

~~~json
{
  "source": "00aece20",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece24`](#insn-00aece24)

~~~json
{
  "source": "00aece24",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece28`](#insn-00aece28)

~~~json
{
  "source": "00aece28",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece2c`](#insn-00aece2c)

~~~json
{
  "source": "00aece2c",
  "target": "00aece38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece30`](#insn-00aece30)

~~~json
{
  "source": "00aece30",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece34`](#insn-00aece34)

~~~json
{
  "source": "00aece34",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aece3c`](#insn-00aece3c)

~~~json
{
  "source": "00aece3c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece44`](#insn-00aece44)

~~~json
{
  "source": "00aece44",
  "target": "00aecea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece48`](#insn-00aece48)

~~~json
{
  "source": "00aece48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece4c`](#insn-00aece4c)

~~~json
{
  "source": "00aece4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece50`](#insn-00aece50)

~~~json
{
  "source": "00aece50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aece54`](#insn-00aece54)

~~~json
{
  "source": "00aece54",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aecea4`](#insn-00aecea4)

~~~json
{
  "source": "00aecea4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
