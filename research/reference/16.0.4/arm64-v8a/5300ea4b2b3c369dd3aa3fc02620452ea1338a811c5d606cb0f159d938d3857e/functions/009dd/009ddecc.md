# 009ddecc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009ddb64`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddb64.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0059.md#compare-8c30378188c718afd6d1cbece06938a7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009ddecc",
  "name": "FUN_009ddecc",
  "size": 664,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "da81177b1f6b58a05e0427f61696403fda80a8d16468722eed17ac2957538c48",
  "source_text_sha256": "da81177b1f6b58a05e0427f61696403fda80a8d16468722eed17ac2957538c48",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009ddecc",
        "009de15f"
      ],
      [
        "009de1a4",
        "009de1a7"
      ]
    ],
    "bytes_sha256": "0855b3a44119b6d4caa23d66d7c9851b1726426d1efcfb1e754685fdf108ff0b",
    "instruction_count": 166,
    "instruction_bytes": 664,
    "body_bytes": 664,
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
- [004888c8](../00488/004888c8.md)
- [004889c8](../00488/004889c8.md)
- [00b12400](../00b12/00b12400.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592d0](../00c59/00c592d0.md)
- [00c592e0](../00c59/00c592e0.md)
- [00c592f0](../00c59/00c592f0.md)

## 関連文字列（未確認候補）

~~~text
"t_unit.csv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5594 bytes

~~~c

void FUN_009ddecc(long param_1)

{
  undefined8 *puVar1;
  long lVar2;
  undefined8 uVar3;
  undefined *puVar4;
  int iVar5;
  undefined4 uVar6;
  int *piVar7;
  ulong uVar8;
  long lVar9;
  long lVar10;
  undefined8 uVar11;
  byte local_1f0;
  char local_1ef [8];
  undefined2 local_1e7;
  undefined1 local_1e5;
  void *local_1e0;
  undefined **local_1d8;
  void *local_1d0;
  void *local_1c8;
  byte local_1b8;
  void *local_1a8;
  long local_190;
  undefined *local_188 [8];
  byte local_148;
  void *local_138;
  undefined1 auStack_120 [160];
  long local_80;
  
                    /* try { // try from 009ddee8 to 00addf6f has its CatchHandler @ 009ddc9c */
  lVar2 = tpidr_el0;
  local_80 = *(long *)(lVar2 + 0x28);
  FUN_00488190(&local_1d8);
  local_1d8 = &PTR_FUN_00c66068;
  local_1f0 = 0x14;
  local_1e7 = 0x7673;
  local_1e5 = 0;
  local_1ef[0] = s_t_unit_csv_002acde5[0];
  local_1ef[1] = s_t_unit_csv_002acde5[1];
  local_1ef[2] = s_t_unit_csv_002acde5[2];
  local_1ef[3] = s_t_unit_csv_002acde5[3];
  local_1ef[4] = s_t_unit_csv_002acde5[4];
  local_1ef[5] = s_t_unit_csv_002acde5[5];
  local_1ef[6] = s_t_unit_csv_002acde5[6];
  local_1ef[7] = s_t_unit_csv_002acde5[7];
  FUN_00b12400(&local_1d8,&local_1f0,0,0);
  if ((local_1f0 & 1) != 0) {
    _ZdlPv(local_1e0);
  }
  uVar3 = DAT_002c40c0;
  lVar9 = 0;
  lVar10 = param_1 + 0x23d290;
                    /* try { // try from 009ddf70 to 00addf77 has its CatchHandler @ 009de2c8 */
                    /* try { // try from 009ddf78 to 00addfa3 has its CatchHandler @ 009ddc9c */
  do {
    FUN_00487c8c(&local_1d8);
    uVar8 = 0;
    puVar1 = (undefined8 *)(param_1 + 0x23d290 + lVar9 * 0x1c4);
    puVar1[1] = 0;
    *puVar1 = 0;
    puVar1[3] = 0;
    puVar1[2] = 0;
    puVar1[5] = 0;
    puVar1[4] = 0;
    puVar1[7] = 0;
    puVar1[6] = 0;
    puVar1[9] = 0;
    puVar1[8] = 0;
    puVar1[0xb] = 0;
    puVar1[10] = 0;
    puVar1[0xd] = 0;
    puVar1[0xc] = 0;
    puVar1[0xf] = 0;
    puVar1[0xe] = 0;
    puVar1[0x11] = 0;
    puVar1[0x10] = 0;
    puVar1[0x13] = 0;
    puVar1[0x12] = 0;
    puVar1[0x15] = 0;
    puVar1[0x14] = 0;
    puVar1[0x17] = 0;
    puVar1[0x16] = 0;
    puVar1[0x19] = 0;
    puVar1[0x18] = 0;
    puVar1[0x1b] = 0;
    puVar1[0x1a] = 0;
    puVar1[0x1d] = 0;
    puVar1[0x1c] = 0;
    puVar1[0x1f] = 0;
    puVar1[0x1e] = 0;
    puVar1[0x21] = 0;
    puVar1[0x20] = 0;
    puVar1[0x23] = 0;
    puVar1[0x22] = 0;
    puVar1[0x25] = 0;
    puVar1[0x24] = 0;
    puVar1[0x27] = 0;
    puVar1[0x26] = 0;
    puVar1[0x29] = 0;
    puVar1[0x28] = 0;
    puVar1[0x2b] = 0;
    puVar1[0x2a] = 0;
    puVar1[0x2d] = 0;
    puVar1[0x2c] = 0;
    puVar1[0x2f] = 0;
    puVar1[0x2e] = 0;
    puVar1[0x31] = 0;
    puVar1[0x30] = 0;
    puVar1[0x33] = 0;
    puVar1[0x32] = 0;
    puVar1[0x35] = 0;
    puVar1[0x34] = 0;
    puVar1[0x37] = 0;
    puVar1[0x36] = 0;
    *(undefined4 *)(puVar1 + 0x38) = 0;
    *(undefined4 *)((long)puVar1 + 0xd4) = 0xffffffff;
    *(undefined4 *)((long)puVar1 + 0xec) = 1;
    puVar1[0x19] = 0xffffffffffffffff;
    do {
      iVar5 = FUN_004888c8(&local_1d8);
      if ((long)uVar8 < (long)iVar5) {
        uVar6 = FUN_00487cac(&local_1d8,uVar8 & 0xffffffff);
        *(undefined4 *)(lVar10 + uVar8 * 4) = uVar6;
      }
      uVar8 = uVar8 + 1;
    } while (uVar8 != 0x71);
    lVar9 = lVar9 + 1;
    uVar11 = NEON_ushl(puVar1[2],uVar3,4);
    lVar10 = lVar10 + 0x1c4;
                    /* try { // try from 009ddfa4 to 00addfaf has its CatchHandler @ 009de2c4 */
    puVar1[2] = uVar11;
                    /* try { // try from 009ddfb0 to 00ade077 has its CatchHandler @ 009ddc9c */
    *(int *)(puVar1 + 1) = *(int *)(puVar1 + 1) << 1;
    *(int *)(puVar1 + 4) = *(int *)(puVar1 + 4) << 2;
    *(ulong *)((long)puVar1 + 0x8c) =
         CONCAT44((int)((ulong)*(undefined8 *)((long)puVar1 + 0x8c) >> 0x20) << 2,
                  (int)*(undefined8 *)((long)puVar1 + 0x8c) << 2);
  } while (lVar9 != 0x324);
  lVar9 = 0x324;
  piVar7 = (int *)((long)&__DT_JMPREL[0x100].r_addend + param_1);
  do {
    lVar9 = lVar9 + -2;
                    /* try { // try from 009de078 to 00ade07f has its CatchHandler @ 009de36c */
                    /* try { // try from 009de080 to 00ade1ab has its CatchHandler @ 009ddc9c */
    *piVar7 = *piVar7 * 100;
    piVar7[0x71] = piVar7[0x71] * 100;
    piVar7 = piVar7 + 0xe2;
  } while (lVar9 != 0);
  FUN_004889c8(&local_1d8);
  puVar4 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_190 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8
  ;
  local_1d8 = (undefined **)(PTR_DAT_00c9bee0 + 0x10);
  *(undefined8 *)((long)&local_190 + *(long *)(local_190 + -0x18)) =
       *(undefined8 *)
        (PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bee8 +
        0x18);
  local_188[0] = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9bef0
                 + 0x10;
  if ((local_148 & 1) != 0) {
    _ZdlPv(local_138);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_188);
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_190,puVar4 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_120);
  if ((local_1b8 & 1) != 0) {
    _ZdlPv(local_1a8);
  }
  if (local_1d0 != (void *)0x0) {
    local_1c8 = local_1d0;
    _ZdlPv(local_1d0);
  }
  if (*(long *)(lVar2 + 0x28) == local_80) {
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
<a id="insn-009ddecc"></a> `009ddecc` | `ff c3 07 d1` | sub sp,sp,#0x1f0 | `FALL_THROUGH`
<a id="insn-009dded0"></a> `009dded0` | `e8 c3 00 fd` | str d8,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-009dded4"></a> `009dded4` | `fd 7b 19 a9` | stp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-009dded8"></a> `009dded8` | `fc 6f 1a a9` | stp x28,x27,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-009ddedc"></a> `009ddedc` | `fa 67 1b a9` | stp x26,x25,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-009ddee0"></a> `009ddee0` | `f8 5f 1c a9` | stp x24,x23,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-009ddee4"></a> `009ddee4` | `f6 57 1d a9` | stp x22,x21,[sp, #0x1d0] | `FALL_THROUGH`
<a id="insn-009ddee8"></a> `009ddee8` | `f4 4f 1e a9` | stp x20,x19,[sp, #0x1e0] | `FALL_THROUGH`
<a id="insn-009ddeec"></a> `009ddeec` | `fd 43 06 91` | add x29,sp,#0x190 | `FALL_THROUGH`
<a id="insn-009ddef0"></a> `009ddef0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009ddef4"></a> `009ddef4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-009ddef8"></a> `009ddef8` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009ddefc"></a> `009ddefc` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-009ddf00"></a> `009ddf00` | `a8 03 1e f8` | stur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-009ddf04"></a> `009ddf04` | `a3 a8 ea 97` | bl 0x00488190 | `UNCONDITIONAL_CALL`
<a id="insn-009ddf08"></a> `009ddf08` | `48 14 00 b0` | adrp x8,0xc66000 | `FALL_THROUGH`
<a id="insn-009ddf0c"></a> `009ddf0c` | `08 a1 01 91` | add x8,x8,#0x68 | `FALL_THROUGH`
<a id="insn-009ddf10"></a> `009ddf10` | `69 ce 8e 52` | mov w9,#0x7673 | `FALL_THROUGH`
<a id="insn-009ddf14"></a> `009ddf14` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009ddf18"></a> `009ddf18` | `88 02 80 52` | mov w8,#0x14 | `FALL_THROUGH`
<a id="insn-009ddf1c"></a> `009ddf1c` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-009ddf20"></a> `009ddf20` | `68 c6 ff f0` | adrp x8,0x2ac000 | `FALL_THROUGH`
<a id="insn-009ddf24"></a> `009ddf24` | `08 95 37 91` | add x8,x8,#0xde5 | `FALL_THROUGH`
<a id="insn-009ddf28"></a> `009ddf28` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-009ddf2c"></a> `009ddf2c` | `e9 93 00 78` | sturh w9,[sp, #0x9] | `FALL_THROUGH`
<a id="insn-009ddf30"></a> `009ddf30` | `ff 2f 00 39` | strb wzr,[sp, #0xb] | `FALL_THROUGH`
<a id="insn-009ddf34"></a> `009ddf34` | `e8 13 00 f8` | stur x8,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-009ddf38"></a> `009ddf38` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009ddf3c"></a> `009ddf3c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-009ddf40"></a> `009ddf40` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-009ddf44"></a> `009ddf44` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-009ddf48"></a> `009ddf48` | `2e d1 04 94` | bl 0x00b12400 | `UNCONDITIONAL_CALL`
<a id="insn-009ddf4c"></a> `009ddf4c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-009ddf50"></a> `009ddf50` | `68 00 00 36` | tbz w8,#0x0,0x009ddf5c | `CONDITIONAL_JUMP`
<a id="insn-009ddf54"></a> `009ddf54` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009ddf58"></a> `009ddf58` | `a2 ec 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009ddf5c"></a> `009ddf5c` | `68 f6 48 91` | add x8,x19,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-009ddf60"></a> `009ddf60` | `29 c7 ff f0` | adrp x9,0x2c4000 | `FALL_THROUGH`
<a id="insn-009ddf64"></a> `009ddf64` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-009ddf68"></a> `009ddf68` | `17 41 0a 91` | add x23,x8,#0x290 | `FALL_THROUGH`
<a id="insn-009ddf6c"></a> `009ddf6c` | `28 61 40 fd` | ldr d8,[x9, #0xc0] | `FALL_THROUGH`
<a id="insn-009ddf70"></a> `009ddf70` | `98 38 80 52` | mov w24,#0x1c4 | `FALL_THROUGH`
<a id="insn-009ddf74"></a> `009ddf74` | `19 00 80 12` | mov w25,#0xffffffff | `FALL_THROUGH`
<a id="insn-009ddf78"></a> `009ddf78` | `3a 00 80 52` | mov w26,#0x1 | `FALL_THROUGH`
<a id="insn-009ddf7c"></a> `009ddf7c` | `fb 03 17 aa` | mov x27,x23 | `FALL_THROUGH`
<a id="insn-009ddf80"></a> `009ddf80` | `11 00 00 14` | b 0x009ddfc4 | `UNCONDITIONAL_JUMP`
<a id="insn-009ddf84"></a> `009ddf84` | `80 0b 40 fd` | ldr d0,[x28, #0x10] | `FALL_THROUGH`
<a id="insn-009ddf88"></a> `009ddf88` | `81 c3 48 fc` | ldur d1,[x28, #0x8c] | `FALL_THROUGH`
<a id="insn-009ddf8c"></a> `009ddf8c` | `d6 06 00 91` | add x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-009ddf90"></a> `009ddf90` | `88 0b 40 b9` | ldr w8,[x28, #0x8] | `FALL_THROUGH`
<a id="insn-009ddf94"></a> `009ddf94` | `89 23 40 b9` | ldr w9,[x28, #0x20] | `FALL_THROUGH`
<a id="insn-009ddf98"></a> `009ddf98` | `df 92 0c f1` | cmp x22,#0x324 | `FALL_THROUGH`
<a id="insn-009ddf9c"></a> `009ddf9c` | `00 44 a8 2e` | ushl v0.2S,v0.2S,v8.2S | `FALL_THROUGH`
<a id="insn-009ddfa0"></a> `009ddfa0` | `7b 13 07 91` | add x27,x27,#0x1c4 | `FALL_THROUGH`
<a id="insn-009ddfa4"></a> `009ddfa4` | `08 79 1f 53` | lsl w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-009ddfa8"></a> `009ddfa8` | `29 75 1e 53` | lsl w9,w9,#0x2 | `FALL_THROUGH`
<a id="insn-009ddfac"></a> `009ddfac` | `80 0b 00 fd` | str d0,[x28, #0x10] | `FALL_THROUGH`
<a id="insn-009ddfb0"></a> `009ddfb0` | `20 54 22 0f` | shl v0.2S,v1.2S,0x2 | `FALL_THROUGH`
<a id="insn-009ddfb4"></a> `009ddfb4` | `88 0b 00 b9` | str w8,[x28, #0x8] | `FALL_THROUGH`
<a id="insn-009ddfb8"></a> `009ddfb8` | `89 23 00 b9` | str w9,[x28, #0x20] | `FALL_THROUGH`
<a id="insn-009ddfbc"></a> `009ddfbc` | `80 c3 08 fc` | stur d0,[x28, #0x8c] | `FALL_THROUGH`
<a id="insn-009ddfc0"></a> `009ddfc0` | `e0 04 00 54` | b.eq 0x009de05c | `CONDITIONAL_JUMP`
<a id="insn-009ddfc4"></a> `009ddfc4` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009ddfc8"></a> `009ddfc8` | `31 a7 ea 97` | bl 0x00487c8c | `UNCONDITIONAL_CALL`
<a id="insn-009ddfcc"></a> `009ddfcc` | `c8 7e 18 9b` | mul x8,x22,x24 | `FALL_THROUGH`
<a id="insn-009ddfd0"></a> `009ddfd0` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-009ddfd4"></a> `009ddfd4` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-009ddfd8"></a> `009ddfd8` | `fc 02 08 8b` | add x28,x23,x8 | `FALL_THROUGH`
<a id="insn-009ddfdc"></a> `009ddfdc` | `80 03 00 ad` | stp q0,q0,[x28] | `FALL_THROUGH`
<a id="insn-009ddfe0"></a> `009ddfe0` | `80 03 01 ad` | stp q0,q0,[x28, #0x20] | `FALL_THROUGH`
<a id="insn-009ddfe4"></a> `009ddfe4` | `80 03 02 ad` | stp q0,q0,[x28, #0x40] | `FALL_THROUGH`
<a id="insn-009ddfe8"></a> `009ddfe8` | `80 03 03 ad` | stp q0,q0,[x28, #0x60] | `FALL_THROUGH`
<a id="insn-009ddfec"></a> `009ddfec` | `80 03 04 ad` | stp q0,q0,[x28, #0x80] | `FALL_THROUGH`
<a id="insn-009ddff0"></a> `009ddff0` | `80 03 05 ad` | stp q0,q0,[x28, #0xa0] | `FALL_THROUGH`
<a id="insn-009ddff4"></a> `009ddff4` | `80 03 06 ad` | stp q0,q0,[x28, #0xc0] | `FALL_THROUGH`
<a id="insn-009ddff8"></a> `009ddff8` | `80 03 07 ad` | stp q0,q0,[x28, #0xe0] | `FALL_THROUGH`
<a id="insn-009ddffc"></a> `009ddffc` | `80 03 08 ad` | stp q0,q0,[x28, #0x100] | `FALL_THROUGH`
<a id="insn-009de000"></a> `009de000` | `80 03 09 ad` | stp q0,q0,[x28, #0x120] | `FALL_THROUGH`
<a id="insn-009de004"></a> `009de004` | `80 03 0a ad` | stp q0,q0,[x28, #0x140] | `FALL_THROUGH`
<a id="insn-009de008"></a> `009de008` | `80 03 0b ad` | stp q0,q0,[x28, #0x160] | `FALL_THROUGH`
<a id="insn-009de00c"></a> `009de00c` | `80 03 0c ad` | stp q0,q0,[x28, #0x180] | `FALL_THROUGH`
<a id="insn-009de010"></a> `009de010` | `80 03 0d ad` | stp q0,q0,[x28, #0x1a0] | `FALL_THROUGH`
<a id="insn-009de014"></a> `009de014` | `e0 e7 07 6f` | movi v0.2D,#-0x1 | `FALL_THROUGH`
<a id="insn-009de018"></a> `009de018` | `9f c3 01 b9` | str wzr,[x28, #0x1c0] | `FALL_THROUGH`
<a id="insn-009de01c"></a> `009de01c` | `99 d7 00 b9` | str w25,[x28, #0xd4] | `FALL_THROUGH`
<a id="insn-009de020"></a> `009de020` | `9a ef 00 b9` | str w26,[x28, #0xec] | `FALL_THROUGH`
<a id="insn-009de024"></a> `009de024` | `80 67 00 fd` | str d0,[x28, #0xc8] | `FALL_THROUGH`
<a id="insn-009de028"></a> `009de028` | `04 00 00 14` | b 0x009de038 | `UNCONDITIONAL_JUMP`
<a id="insn-009de02c"></a> `009de02c` | `94 06 00 91` | add x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-009de030"></a> `009de030` | `9f c6 01 f1` | cmp x20,#0x71 | `FALL_THROUGH`
<a id="insn-009de034"></a> `009de034` | `80 fa ff 54` | b.eq 0x009ddf84 | `CONDITIONAL_JUMP`
<a id="insn-009de038"></a> `009de038` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009de03c"></a> `009de03c` | `23 aa ea 97` | bl 0x004888c8 | `UNCONDITIONAL_CALL`
<a id="insn-009de040"></a> `009de040` | `9f c2 20 eb` | cmp x20,w0, SXTW  | `FALL_THROUGH`
<a id="insn-009de044"></a> `009de044` | `4a ff ff 54` | b.ge 0x009de02c | `CONDITIONAL_JUMP`
<a id="insn-009de048"></a> `009de048` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009de04c"></a> `009de04c` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-009de050"></a> `009de050` | `17 a7 ea 97` | bl 0x00487cac | `UNCONDITIONAL_CALL`
<a id="insn-009de054"></a> `009de054` | `60 7b 34 b8` | str w0,[x27, x20, LSL #0x2] | `FALL_THROUGH`
<a id="insn-009de058"></a> `009de058` | `f5 ff ff 17` | b 0x009de02c | `UNCONDITIONAL_JUMP`
<a id="insn-009de05c"></a> `009de05c` | `68 f6 48 91` | add x8,x19,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-009de060"></a> `009de060` | `89 64 80 52` | mov w9,#0x324 | `FALL_THROUGH`
<a id="insn-009de064"></a> `009de064` | `8a 0c 80 52` | mov w10,#0x64 | `FALL_THROUGH`
<a id="insn-009de068"></a> `009de068` | `08 a1 0a 91` | add x8,x8,#0x2a8 | `FALL_THROUGH`
<a id="insn-009de06c"></a> `009de06c` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-009de070"></a> `009de070` | `0c c5 41 b9` | ldr w12,[x8, #0x1c4] | `FALL_THROUGH`
<a id="insn-009de074"></a> `009de074` | `29 09 00 f1` | subs x9,x9,#0x2 | `FALL_THROUGH`
<a id="insn-009de078"></a> `009de078` | `6b 7d 0a 1b` | mul w11,w11,w10 | `FALL_THROUGH`
<a id="insn-009de07c"></a> `009de07c` | `8c 7d 0a 1b` | mul w12,w12,w10 | `FALL_THROUGH`
<a id="insn-009de080"></a> `009de080` | `0b 01 00 b9` | str w11,[x8] | `FALL_THROUGH`
<a id="insn-009de084"></a> `009de084` | `0c c5 01 b9` | str w12,[x8, #0x1c4] | `FALL_THROUGH`
<a id="insn-009de088"></a> `009de088` | `08 21 0e 91` | add x8,x8,#0x388 | `FALL_THROUGH`
<a id="insn-009de08c"></a> `009de08c` | `01 ff ff 54` | b.ne 0x009de06c | `CONDITIONAL_JUMP`
<a id="insn-009de090"></a> `009de090` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009de094"></a> `009de094` | `f4 63 00 91` | add x20,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009de098"></a> `009de098` | `4c aa ea 97` | bl 0x004889c8 | `UNCONDITIONAL_CALL`
<a id="insn-009de09c"></a> `009de09c` | `e8 15 00 b0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009de0a0"></a> `009de0a0` | `f6 15 00 b0` | adrp x22,0xc9b000 | `FALL_THROUGH`
<a id="insn-009de0a4"></a> `009de0a4` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-009de0a8"></a> `009de0a8` | `08 71 47 f9` | ldr x8,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-009de0ac"></a> `009de0ac` | `d6 76 47 f9` | ldr x22,[x22, #0xee8] | `FALL_THROUGH`
<a id="insn-009de0b0"></a> `009de0b0` | `c9 02 40 f9` | ldr x9,[x22] | `FALL_THROUGH`
<a id="insn-009de0b4"></a> `009de0b4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009de0b8"></a> `009de0b8` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009de0bc"></a> `009de0bc` | `e9 33 00 f9` | str x9,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009de0c0"></a> `009de0c0` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-009de0c4"></a> `009de0c4` | `c9 0e 40 f9` | ldr x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-009de0c8"></a> `009de0c8` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009de0cc"></a> `009de0cc` | `e8 15 00 b0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-009de0d0"></a> `009de0d0` | `08 79 47 f9` | ldr x8,[x8, #0xef0] | `FALL_THROUGH`
<a id="insn-009de0d4"></a> `009de0d4` | `e9 a3 42 39` | ldrb w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-009de0d8"></a> `009de0d8` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-009de0dc"></a> `009de0dc` | `e8 37 00 f9` | str x8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-009de0e0"></a> `009de0e0` | `69 00 00 36` | tbz w9,#0x0,0x009de0ec | `CONDITIONAL_JUMP`
<a id="insn-009de0e4"></a> `009de0e4` | `e0 5f 40 f9` | ldr x0,[sp, #0xb8] | `FALL_THROUGH`
<a id="insn-009de0e8"></a> `009de0e8` | `3e ec 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009de0ec"></a> `009de0ec` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-009de0f0"></a> `009de0f0` | `78 ec 09 94` | bl 0x00c592d0 | `UNCONDITIONAL_CALL`
<a id="insn-009de0f4"></a> `009de0f4` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-009de0f8"></a> `009de0f8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009de0fc"></a> `009de0fc` | `79 ec 09 94` | bl 0x00c592e0 | `UNCONDITIONAL_CALL`
<a id="insn-009de100"></a> `009de100` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009de104"></a> `009de104` | `00 e1 02 91` | add x0,x8,#0xb8 | `FALL_THROUGH`
<a id="insn-009de108"></a> `009de108` | `7a ec 09 94` | bl 0x00c592f0 | `UNCONDITIONAL_CALL`
<a id="insn-009de10c"></a> `009de10c` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-009de110"></a> `009de110` | `68 00 00 36` | tbz w8,#0x0,0x009de11c | `CONDITIONAL_JUMP`
<a id="insn-009de114"></a> `009de114` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009de118"></a> `009de118` | `32 ec 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009de11c"></a> `009de11c` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009de120"></a> `009de120` | `60 00 00 b4` | cbz x0,0x009de12c | `CONDITIONAL_JUMP`
<a id="insn-009de124"></a> `009de124` | `e0 17 00 f9` | str x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009de128"></a> `009de128` | `2e ec 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009de12c"></a> `009de12c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-009de130"></a> `009de130` | `a9 03 5e f8` | ldur x9,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-009de134"></a> `009de134` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009de138"></a> `009de138` | `61 03 00 54` | b.ne 0x009de1a4 | `CONDITIONAL_JUMP`
<a id="insn-009de13c"></a> `009de13c` | `f4 4f 5e a9` | ldp x20,x19,[sp, #0x1e0] | `FALL_THROUGH`
<a id="insn-009de140"></a> `009de140` | `e8 c3 40 fd` | ldr d8,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-009de144"></a> `009de144` | `f6 57 5d a9` | ldp x22,x21,[sp, #0x1d0] | `FALL_THROUGH`
<a id="insn-009de148"></a> `009de148` | `f8 5f 5c a9` | ldp x24,x23,[sp, #0x1c0] | `FALL_THROUGH`
<a id="insn-009de14c"></a> `009de14c` | `fa 67 5b a9` | ldp x26,x25,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-009de150"></a> `009de150` | `fc 6f 5a a9` | ldp x28,x27,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-009de154"></a> `009de154` | `fd 7b 59 a9` | ldp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-009de158"></a> `009de158` | `ff c3 07 91` | add sp,sp,#0x1f0 | `FALL_THROUGH`
<a id="insn-009de15c"></a> `009de15c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009de1a4"></a> `009de1a4` | `1b ec 09 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009ddecc`](#insn-009ddecc) 範囲 `[['009ddecc', '009ddee7']]`
  - `FALL_THROUGH` [`009ddee4`](#insn-009ddee4) → [`009ddee8`](#insn-009ddee8)
- ブロック [`009ddee8`](#insn-009ddee8) 範囲 `[['009ddee8', '009ddf53']]`
  - `CONDITIONAL_JUMP` [`009ddf50`](#insn-009ddf50) → [`009ddf5c`](#insn-009ddf5c)
  - `FALL_THROUGH` [`009ddf50`](#insn-009ddf50) → [`009ddf54`](#insn-009ddf54)
- ブロック [`009ddf54`](#insn-009ddf54) 範囲 `[['009ddf54', '009ddf5b']]`
  - `FALL_THROUGH` [`009ddf58`](#insn-009ddf58) → [`009ddf5c`](#insn-009ddf5c)
- ブロック [`009ddf5c`](#insn-009ddf5c) 範囲 `[['009ddf5c', '009ddf6f']]`
  - `FALL_THROUGH` [`009ddf6c`](#insn-009ddf6c) → [`009ddf70`](#insn-009ddf70)
- ブロック [`009ddf70`](#insn-009ddf70) 範囲 `[['009ddf70', '009ddf77']]`
  - `FALL_THROUGH` [`009ddf74`](#insn-009ddf74) → [`009ddf78`](#insn-009ddf78)
- ブロック [`009ddf78`](#insn-009ddf78) 範囲 `[['009ddf78', '009ddf83']]`
  - `UNCONDITIONAL_JUMP` [`009ddf80`](#insn-009ddf80) → [`009ddfc4`](#insn-009ddfc4)
- ブロック [`009ddf84`](#insn-009ddf84) 範囲 `[['009ddf84', '009ddfa3']]`
  - `FALL_THROUGH` [`009ddfa0`](#insn-009ddfa0) → [`009ddfa4`](#insn-009ddfa4)
- ブロック [`009ddfa4`](#insn-009ddfa4) 範囲 `[['009ddfa4', '009ddfaf']]`
  - `FALL_THROUGH` [`009ddfac`](#insn-009ddfac) → [`009ddfb0`](#insn-009ddfb0)
- ブロック [`009ddfb0`](#insn-009ddfb0) 範囲 `[['009ddfb0', '009ddfc3']]`
  - `CONDITIONAL_JUMP` [`009ddfc0`](#insn-009ddfc0) → [`009de05c`](#insn-009de05c)
  - `FALL_THROUGH` [`009ddfc0`](#insn-009ddfc0) → [`009ddfc4`](#insn-009ddfc4)
- ブロック [`009ddfc4`](#insn-009ddfc4) 範囲 `[['009ddfc4', '009de02b']]`
  - `UNCONDITIONAL_JUMP` [`009de028`](#insn-009de028) → [`009de038`](#insn-009de038)
- ブロック [`009de02c`](#insn-009de02c) 範囲 `[['009de02c', '009de037']]`
  - `CONDITIONAL_JUMP` [`009de034`](#insn-009de034) → [`009ddf84`](#insn-009ddf84)
  - `FALL_THROUGH` [`009de034`](#insn-009de034) → [`009de038`](#insn-009de038)
- ブロック [`009de038`](#insn-009de038) 範囲 `[['009de038', '009de047']]`
  - `CONDITIONAL_JUMP` [`009de044`](#insn-009de044) → [`009de02c`](#insn-009de02c)
  - `FALL_THROUGH` [`009de044`](#insn-009de044) → [`009de048`](#insn-009de048)
- ブロック [`009de048`](#insn-009de048) 範囲 `[['009de048', '009de05b']]`
  - `UNCONDITIONAL_JUMP` [`009de058`](#insn-009de058) → [`009de02c`](#insn-009de02c)
- ブロック [`009de05c`](#insn-009de05c) 範囲 `[['009de05c', '009de06b']]`
  - `FALL_THROUGH` [`009de068`](#insn-009de068) → [`009de06c`](#insn-009de06c)
- ブロック [`009de06c`](#insn-009de06c) 範囲 `[['009de06c', '009de077']]`
  - `FALL_THROUGH` [`009de074`](#insn-009de074) → [`009de078`](#insn-009de078)
- ブロック [`009de078`](#insn-009de078) 範囲 `[['009de078', '009de07f']]`
  - `FALL_THROUGH` [`009de07c`](#insn-009de07c) → [`009de080`](#insn-009de080)
- ブロック [`009de080`](#insn-009de080) 範囲 `[['009de080', '009de08f']]`
  - `CONDITIONAL_JUMP` [`009de08c`](#insn-009de08c) → [`009de06c`](#insn-009de06c)
  - `FALL_THROUGH` [`009de08c`](#insn-009de08c) → [`009de090`](#insn-009de090)
- ブロック [`009de090`](#insn-009de090) 範囲 `[['009de090', '009de0e3']]`
  - `CONDITIONAL_JUMP` [`009de0e0`](#insn-009de0e0) → [`009de0ec`](#insn-009de0ec)
  - `FALL_THROUGH` [`009de0e0`](#insn-009de0e0) → [`009de0e4`](#insn-009de0e4)
- ブロック [`009de0e4`](#insn-009de0e4) 範囲 `[['009de0e4', '009de0eb']]`
  - `FALL_THROUGH` [`009de0e8`](#insn-009de0e8) → [`009de0ec`](#insn-009de0ec)
- ブロック [`009de0ec`](#insn-009de0ec) 範囲 `[['009de0ec', '009de113']]`
  - `CONDITIONAL_JUMP` [`009de110`](#insn-009de110) → [`009de11c`](#insn-009de11c)
  - `FALL_THROUGH` [`009de110`](#insn-009de110) → [`009de114`](#insn-009de114)
- ブロック [`009de114`](#insn-009de114) 範囲 `[['009de114', '009de11b']]`
  - `FALL_THROUGH` [`009de118`](#insn-009de118) → [`009de11c`](#insn-009de11c)
- ブロック [`009de11c`](#insn-009de11c) 範囲 `[['009de11c', '009de123']]`
  - `CONDITIONAL_JUMP` [`009de120`](#insn-009de120) → [`009de12c`](#insn-009de12c)
  - `FALL_THROUGH` [`009de120`](#insn-009de120) → [`009de124`](#insn-009de124)
- ブロック [`009de124`](#insn-009de124) 範囲 `[['009de124', '009de12b']]`
  - `FALL_THROUGH` [`009de128`](#insn-009de128) → [`009de12c`](#insn-009de12c)
- ブロック [`009de12c`](#insn-009de12c) 範囲 `[['009de12c', '009de13b']]`
  - `CONDITIONAL_JUMP` [`009de138`](#insn-009de138) → [`009de1a4`](#insn-009de1a4)
  - `FALL_THROUGH` [`009de138`](#insn-009de138) → [`009de13c`](#insn-009de13c)
- ブロック [`009de13c`](#insn-009de13c) 範囲 `[['009de13c', '009de15f']]`
- ブロック [`009de1a4`](#insn-009de1a4) 範囲 `[['009de1a4', '009de1a7']]`

## 命令位置別の参照

- [`009dded0`](#insn-009dded0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dded4`](#insn-009dded4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dded8`](#insn-009dded8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddedc`](#insn-009ddedc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddee0`](#insn-009ddee0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddee4`](#insn-009ddee4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddee8`](#insn-009ddee8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf00`](#insn-009ddf00) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf04`](#insn-009ddf04) → [`00488190`](../00488/00488190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00488190` · 推定シンボル `None` · 推定型 `None`
- [`009ddf14`](#insn-009ddf14) → `00c66068`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009ddf14`](#insn-009ddf14) → `Stack[-0x1d8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf1c`](#insn-009ddf1c) → `Stack[-0x1f0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf28`](#insn-009ddf28) → `002acde5`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ddf2c`](#insn-009ddf2c) → `Stack[-0x1e7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf30`](#insn-009ddf30) → `Stack[-0x1e5]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf34`](#insn-009ddf34) → `Stack[-0x1ef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf48`](#insn-009ddf48) → [`00b12400`](../00b12/00b12400.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b12400` · 推定シンボル `None` · 推定型 `None`
- [`009ddf4c`](#insn-009ddf4c) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf50`](#insn-009ddf50) → [`009ddf5c`](#insn-009ddf5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf54`](#insn-009ddf54) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf58`](#insn-009ddf58) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009ddf6c`](#insn-009ddf6c) → `002c40c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009ddf80`](#insn-009ddf80) → [`009ddfc4`](#insn-009ddfc4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddf84`](#insn-009ddf84) → `0023d2a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddf88`](#insn-009ddf88) → `0023d31c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddf90`](#insn-009ddf90) → `0023d298`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddf94`](#insn-009ddf94) → `0023d2b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfac`](#insn-009ddfac) → `0023d2a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfb4`](#insn-009ddfb4) → `0023d298`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfb8`](#insn-009ddfb8) → `0023d2b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfbc`](#insn-009ddfbc) → `0023d31c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfc0`](#insn-009ddfc0) → [`009de05c`](#insn-009de05c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ddfc8`](#insn-009ddfc8) → [`00487c8c`](../00487/00487c8c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487c8c` · 推定シンボル `None` · 推定型 `None`
- [`009ddfdc`](#insn-009ddfdc) → `0023d290`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfdc`](#insn-009ddfdc) → `0023d2a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe0`](#insn-009ddfe0) → `0023d2b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe0`](#insn-009ddfe0) → `0023d2c0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe4`](#insn-009ddfe4) → `0023d2d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe4`](#insn-009ddfe4) → `0023d2e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe8`](#insn-009ddfe8) → `0023d2f0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfe8`](#insn-009ddfe8) → `0023d300`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfec`](#insn-009ddfec) → `0023d310`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddfec`](#insn-009ddfec) → `0023d320`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff0`](#insn-009ddff0) → `0023d330`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff0`](#insn-009ddff0) → `0023d340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff4`](#insn-009ddff4) → `0023d350`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff4`](#insn-009ddff4) → `0023d360`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff8`](#insn-009ddff8) → `0023d370`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddff8`](#insn-009ddff8) → `0023d380`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddffc`](#insn-009ddffc) → `0023d390`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009ddffc`](#insn-009ddffc) → `0023d3a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de000`](#insn-009de000) → `0023d3b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de000`](#insn-009de000) → `0023d3c0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de004`](#insn-009de004) → `0023d3d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de004`](#insn-009de004) → `0023d3e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de008`](#insn-009de008) → `0023d3f0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de008`](#insn-009de008) → `0023d400`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de00c`](#insn-009de00c) → `0023d410`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de00c`](#insn-009de00c) → `0023d420`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de010`](#insn-009de010) → `0023d430`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de010`](#insn-009de010) → `0023d440`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de018`](#insn-009de018) → `0023d450`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de01c`](#insn-009de01c) → `0023d364`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de020`](#insn-009de020) → `0023d37c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de024`](#insn-009de024) → `0023d358`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de028`](#insn-009de028) → [`009de038`](#insn-009de038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de034`](#insn-009de034) → [`009ddf84`](#insn-009ddf84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de03c`](#insn-009de03c) → [`004888c8`](../00488/004888c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004888c8` · 推定シンボル `None` · 推定型 `None`
- [`009de044`](#insn-009de044) → [`009de02c`](#insn-009de02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de050`](#insn-009de050) → [`00487cac`](../00487/00487cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00487cac` · 推定シンボル `None` · 推定型 `None`
- [`009de054`](#insn-009de054) → `0023d290`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de058`](#insn-009de058) → [`009de02c`](#insn-009de02c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de06c`](#insn-009de06c) → `0023d2a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de06c`](#insn-009de06c) → `0023d630`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de070`](#insn-009de070) → `0023d46c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de070`](#insn-009de070) → `0023d7f4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de080`](#insn-009de080) → `0023d2a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de080`](#insn-009de080) → `0023d630`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de084`](#insn-009de084) → `0023d46c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de084`](#insn-009de084) → `0023d7f4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`009de08c`](#insn-009de08c) → [`009de06c`](#insn-009de06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de098`](#insn-009de098) → [`004889c8`](../00488/004889c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004889c8` · 推定シンボル `None` · 推定型 `None`
- [`009de0a8`](#insn-009de0a8) → `00c9bee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009de0ac`](#insn-009de0ac) → `00c9bee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009de0b0`](#insn-009de0b0) → `00c94530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`009de0b8`](#insn-009de0b8) → `00c66b48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009de0b8`](#insn-009de0b8) → `Stack[-0x1d8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0bc`](#insn-009de0bc) → `00c92340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009de0bc`](#insn-009de0bc) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0c0`](#insn-009de0c0) → `00c92328`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`009de0c4`](#insn-009de0c4) → `00c94548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`009de0c8`](#insn-009de0c8) → `00c92368`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009de0d0`](#insn-009de0d0) → `00c9bef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009de0d4`](#insn-009de0d4) → `Stack[-0x148]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0dc`](#insn-009de0dc) → `00c91f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`009de0dc`](#insn-009de0dc) → `Stack[-0x188]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0e0`](#insn-009de0e0) → [`009de0ec`](#insn-009de0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0e4`](#insn-009de0e4) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de0e8`](#insn-009de0e8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009de0f0`](#insn-009de0f0) → [`00c592d0`](../00c59/00c592d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592d0` · 推定シンボル `None` · 推定型 `None`
- [`009de0f4`](#insn-009de0f4) → `00c94538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`009de0fc`](#insn-009de0fc) → [`00c592e0`](../00c59/00c592e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592e0` · 推定シンボル `None` · 推定型 `None`
- [`009de108`](#insn-009de108) → [`00c592f0`](../00c59/00c592f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592f0` · 推定シンボル `None` · 推定型 `None`
- [`009de10c`](#insn-009de10c) → `Stack[-0x1b8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de110`](#insn-009de110) → [`009de11c`](#insn-009de11c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de114`](#insn-009de114) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de118`](#insn-009de118) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009de11c`](#insn-009de11c) → `Stack[-0x1d0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de120`](#insn-009de120) → [`009de12c`](#insn-009de12c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de124`](#insn-009de124) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de128`](#insn-009de128) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009de130`](#insn-009de130) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de138`](#insn-009de138) → [`009de1a4`](#insn-009de1a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de13c`](#insn-009de13c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de140`](#insn-009de140) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de144`](#insn-009de144) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de148`](#insn-009de148) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de14c`](#insn-009de14c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de150`](#insn-009de150) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de154`](#insn-009de154) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009de1a4`](#insn-009de1a4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009dded0`](#insn-009dded0)

~~~json
{
  "source": "009dded0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dded4`](#insn-009dded4)

~~~json
{
  "source": "009dded4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dded8`](#insn-009dded8)

~~~json
{
  "source": "009dded8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddedc`](#insn-009ddedc)

~~~json
{
  "source": "009ddedc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddee0`](#insn-009ddee0)

~~~json
{
  "source": "009ddee0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddee4`](#insn-009ddee4)

~~~json
{
  "source": "009ddee4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddee8`](#insn-009ddee8)

~~~json
{
  "source": "009ddee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf00`](#insn-009ddf00)

~~~json
{
  "source": "009ddf00",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf04`](#insn-009ddf04)

~~~json
{
  "source": "009ddf04",
  "target": "00488190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ddf14`](#insn-009ddf14)

~~~json
{
  "source": "009ddf14",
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
- 参照命令 [`009ddf14`](#insn-009ddf14)

~~~json
{
  "source": "009ddf14",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf1c`](#insn-009ddf1c)

~~~json
{
  "source": "009ddf1c",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf28`](#insn-009ddf28)

~~~json
{
  "source": "009ddf28",
  "target": "002acde5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002acde5",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "745f756e69742e63737600",
  "capture_start": "002acde5",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009ddf2c`](#insn-009ddf2c)

~~~json
{
  "source": "009ddf2c",
  "target": "Stack[-0x1e7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf30`](#insn-009ddf30)

~~~json
{
  "source": "009ddf30",
  "target": "Stack[-0x1e5]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf34`](#insn-009ddf34)

~~~json
{
  "source": "009ddf34",
  "target": "Stack[-0x1ef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf48`](#insn-009ddf48)

~~~json
{
  "source": "009ddf48",
  "target": "00b12400",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ddf4c`](#insn-009ddf4c)

~~~json
{
  "source": "009ddf4c",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf50`](#insn-009ddf50)

~~~json
{
  "source": "009ddf50",
  "target": "009ddf5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf54`](#insn-009ddf54)

~~~json
{
  "source": "009ddf54",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf58`](#insn-009ddf58)

~~~json
{
  "source": "009ddf58",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ddf6c`](#insn-009ddf6c)

~~~json
{
  "source": "009ddf6c",
  "target": "002c40c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c40c0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "0100000002000000",
  "capture_start": "002c40c0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009ddf80`](#insn-009ddf80)

~~~json
{
  "source": "009ddf80",
  "target": "009ddfc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddf84`](#insn-009ddf84)

~~~json
{
  "source": "009ddf84",
  "target": "0023d2a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6152,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddf88`](#insn-009ddf88)

~~~json
{
  "source": "009ddf88",
  "target": "0023d31c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6276,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddf90`](#insn-009ddf90)

~~~json
{
  "source": "009ddf90",
  "target": "0023d298",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6144,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddf94`](#insn-009ddf94)

~~~json
{
  "source": "009ddf94",
  "target": "0023d2b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6168,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfac`](#insn-009ddfac)

~~~json
{
  "source": "009ddfac",
  "target": "0023d2a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6152,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfb4`](#insn-009ddfb4)

~~~json
{
  "source": "009ddfb4",
  "target": "0023d298",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6144,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfb8`](#insn-009ddfb8)

~~~json
{
  "source": "009ddfb8",
  "target": "0023d2b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6168,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfbc`](#insn-009ddfbc)

~~~json
{
  "source": "009ddfbc",
  "target": "0023d31c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6276,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfc0`](#insn-009ddfc0)

~~~json
{
  "source": "009ddfc0",
  "target": "009de05c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ddfc8`](#insn-009ddfc8)

~~~json
{
  "source": "009ddfc8",
  "target": "00487c8c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ddfdc`](#insn-009ddfdc)

~~~json
{
  "source": "009ddfdc",
  "target": "0023d290",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6136,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfdc`](#insn-009ddfdc)

~~~json
{
  "source": "009ddfdc",
  "target": "0023d2a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6152,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe0`](#insn-009ddfe0)

~~~json
{
  "source": "009ddfe0",
  "target": "0023d2b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6168,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe0`](#insn-009ddfe0)

~~~json
{
  "source": "009ddfe0",
  "target": "0023d2c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6184,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe4`](#insn-009ddfe4)

~~~json
{
  "source": "009ddfe4",
  "target": "0023d2d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6200,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe4`](#insn-009ddfe4)

~~~json
{
  "source": "009ddfe4",
  "target": "0023d2e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6216,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe8`](#insn-009ddfe8)

~~~json
{
  "source": "009ddfe8",
  "target": "0023d2f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6232,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfe8`](#insn-009ddfe8)

~~~json
{
  "source": "009ddfe8",
  "target": "0023d300",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6248,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfec`](#insn-009ddfec)

~~~json
{
  "source": "009ddfec",
  "target": "0023d310",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6264,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddfec`](#insn-009ddfec)

~~~json
{
  "source": "009ddfec",
  "target": "0023d320",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6280,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff0`](#insn-009ddff0)

~~~json
{
  "source": "009ddff0",
  "target": "0023d330",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6296,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff0`](#insn-009ddff0)

~~~json
{
  "source": "009ddff0",
  "target": "0023d340",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6312,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff4`](#insn-009ddff4)

~~~json
{
  "source": "009ddff4",
  "target": "0023d350",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6328,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff4`](#insn-009ddff4)

~~~json
{
  "source": "009ddff4",
  "target": "0023d360",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6344,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff8`](#insn-009ddff8)

~~~json
{
  "source": "009ddff8",
  "target": "0023d370",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6360,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddff8`](#insn-009ddff8)

~~~json
{
  "source": "009ddff8",
  "target": "0023d380",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6376,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddffc`](#insn-009ddffc)

~~~json
{
  "source": "009ddffc",
  "target": "0023d390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6392,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009ddffc`](#insn-009ddffc)

~~~json
{
  "source": "009ddffc",
  "target": "0023d3a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6408,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de000`](#insn-009de000)

~~~json
{
  "source": "009de000",
  "target": "0023d3b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6424,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de000`](#insn-009de000)

~~~json
{
  "source": "009de000",
  "target": "0023d3c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6440,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de004`](#insn-009de004)

~~~json
{
  "source": "009de004",
  "target": "0023d3d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6456,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de004`](#insn-009de004)

~~~json
{
  "source": "009de004",
  "target": "0023d3e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6472,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de008`](#insn-009de008)

~~~json
{
  "source": "009de008",
  "target": "0023d3f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6488,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de008`](#insn-009de008)

~~~json
{
  "source": "009de008",
  "target": "0023d400",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6504,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de00c`](#insn-009de00c)

~~~json
{
  "source": "009de00c",
  "target": "0023d410",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6520,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de00c`](#insn-009de00c)

~~~json
{
  "source": "009de00c",
  "target": "0023d420",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6536,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de010`](#insn-009de010)

~~~json
{
  "source": "009de010",
  "target": "0023d430",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6552,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de010`](#insn-009de010)

~~~json
{
  "source": "009de010",
  "target": "0023d440",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6568,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de018`](#insn-009de018)

~~~json
{
  "source": "009de018",
  "target": "0023d450",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6584,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de01c`](#insn-009de01c)

~~~json
{
  "source": "009de01c",
  "target": "0023d364",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6348,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de020`](#insn-009de020)

~~~json
{
  "source": "009de020",
  "target": "0023d37c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6372,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de024`](#insn-009de024)

~~~json
{
  "source": "009de024",
  "target": "0023d358",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6336,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de028`](#insn-009de028)

~~~json
{
  "source": "009de028",
  "target": "009de038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de034`](#insn-009de034)

~~~json
{
  "source": "009de034",
  "target": "009ddf84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de03c`](#insn-009de03c)

~~~json
{
  "source": "009de03c",
  "target": "004888c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de044`](#insn-009de044)

~~~json
{
  "source": "009de044",
  "target": "009de02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de050`](#insn-009de050)

~~~json
{
  "source": "009de050",
  "target": "00487cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de054`](#insn-009de054)

~~~json
{
  "source": "009de054",
  "target": "0023d290",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6136,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de058`](#insn-009de058)

~~~json
{
  "source": "009de058",
  "target": "009de02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de06c`](#insn-009de06c)

~~~json
{
  "source": "009de06c",
  "target": "0023d2a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6160,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de06c`](#insn-009de06c)

~~~json
{
  "source": "009de06c",
  "target": "0023d630",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 7064,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de070`](#insn-009de070)

~~~json
{
  "source": "009de070",
  "target": "0023d46c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6612,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de070`](#insn-009de070)

~~~json
{
  "source": "009de070",
  "target": "0023d7f4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 7516,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de080`](#insn-009de080)

~~~json
{
  "source": "009de080",
  "target": "0023d2a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6160,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de080`](#insn-009de080)

~~~json
{
  "source": "009de080",
  "target": "0023d630",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 7064,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de084`](#insn-009de084)

~~~json
{
  "source": "009de084",
  "target": "0023d46c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6612,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de084`](#insn-009de084)

~~~json
{
  "source": "009de084",
  "target": "0023d7f4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 7516,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009de08c`](#insn-009de08c)

~~~json
{
  "source": "009de08c",
  "target": "009de06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de098`](#insn-009de098)

~~~json
{
  "source": "009de098",
  "target": "004889c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de0a8`](#insn-009de0a8)

~~~json
{
  "source": "009de0a8",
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
- 参照命令 [`009de0ac`](#insn-009de0ac)

~~~json
{
  "source": "009de0ac",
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
- 参照命令 [`009de0b0`](#insn-009de0b0)

~~~json
{
  "source": "009de0b0",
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
- 参照命令 [`009de0b8`](#insn-009de0b8)

~~~json
{
  "source": "009de0b8",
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
- 参照命令 [`009de0b8`](#insn-009de0b8)

~~~json
{
  "source": "009de0b8",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0bc`](#insn-009de0bc)

~~~json
{
  "source": "009de0bc",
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
- 参照命令 [`009de0bc`](#insn-009de0bc)

~~~json
{
  "source": "009de0bc",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0c0`](#insn-009de0c0)

~~~json
{
  "source": "009de0c0",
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
- 参照命令 [`009de0c4`](#insn-009de0c4)

~~~json
{
  "source": "009de0c4",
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
- 参照命令 [`009de0c8`](#insn-009de0c8)

~~~json
{
  "source": "009de0c8",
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
- 参照命令 [`009de0d0`](#insn-009de0d0)

~~~json
{
  "source": "009de0d0",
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
- 参照命令 [`009de0d4`](#insn-009de0d4)

~~~json
{
  "source": "009de0d4",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0dc`](#insn-009de0dc)

~~~json
{
  "source": "009de0dc",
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
- 参照命令 [`009de0dc`](#insn-009de0dc)

~~~json
{
  "source": "009de0dc",
  "target": "Stack[-0x188]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0e0`](#insn-009de0e0)

~~~json
{
  "source": "009de0e0",
  "target": "009de0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0e4`](#insn-009de0e4)

~~~json
{
  "source": "009de0e4",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de0e8`](#insn-009de0e8)

~~~json
{
  "source": "009de0e8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de0f0`](#insn-009de0f0)

~~~json
{
  "source": "009de0f0",
  "target": "00c592d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de0f4`](#insn-009de0f4)

~~~json
{
  "source": "009de0f4",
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
- 参照命令 [`009de0fc`](#insn-009de0fc)

~~~json
{
  "source": "009de0fc",
  "target": "00c592e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de108`](#insn-009de108)

~~~json
{
  "source": "009de108",
  "target": "00c592f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de10c`](#insn-009de10c)

~~~json
{
  "source": "009de10c",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de110`](#insn-009de110)

~~~json
{
  "source": "009de110",
  "target": "009de11c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de114`](#insn-009de114)

~~~json
{
  "source": "009de114",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de118`](#insn-009de118)

~~~json
{
  "source": "009de118",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de11c`](#insn-009de11c)

~~~json
{
  "source": "009de11c",
  "target": "Stack[-0x1d0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de120`](#insn-009de120)

~~~json
{
  "source": "009de120",
  "target": "009de12c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de124`](#insn-009de124)

~~~json
{
  "source": "009de124",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de128`](#insn-009de128)

~~~json
{
  "source": "009de128",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009de130`](#insn-009de130)

~~~json
{
  "source": "009de130",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de138`](#insn-009de138)

~~~json
{
  "source": "009de138",
  "target": "009de1a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de13c`](#insn-009de13c)

~~~json
{
  "source": "009de13c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de140`](#insn-009de140)

~~~json
{
  "source": "009de140",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de144`](#insn-009de144)

~~~json
{
  "source": "009de144",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de148`](#insn-009de148)

~~~json
{
  "source": "009de148",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de14c`](#insn-009de14c)

~~~json
{
  "source": "009de14c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de150`](#insn-009de150)

~~~json
{
  "source": "009de150",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de154`](#insn-009de154)

~~~json
{
  "source": "009de154",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009de1a4`](#insn-009de1a4)

~~~json
{
  "source": "009de1a4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
