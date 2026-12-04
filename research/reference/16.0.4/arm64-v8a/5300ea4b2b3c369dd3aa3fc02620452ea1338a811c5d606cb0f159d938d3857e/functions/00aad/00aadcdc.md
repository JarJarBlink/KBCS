# 00aadcdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aada58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aad/00aada58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-ae851efd9845e547dcd3e1775d4dcd94)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aadcdc",
  "name": "FUN_00aadcdc",
  "size": 908,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "53fb7322b021ed17415b9f2c41e72f74b23e84f6ec918adbb1b51981d33cb6e8",
  "source_text_sha256": "53fb7322b021ed17415b9f2c41e72f74b23e84f6ec918adbb1b51981d33cb6e8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aadcdc",
        "00aae063"
      ],
      [
        "00aae184",
        "00aae187"
      ]
    ],
    "bytes_sha256": "a9c253631410abee8bc883426bab2e6af2acaac9ab573268c6121fe60ad59a61",
    "instruction_count": 227,
    "instruction_bytes": 908,
    "body_bytes": 908,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aa4748](../00aa4/00aa4748.md)
- [00aa510c](../00aa5/00aa510c.md)
- [00aa6c10](../00aa6/00aa6c10.md)
- [00aa73c8](../00aa7/00aa73c8.md)
- [00aa8404](../00aa8/00aa8404.md)
- [00aa8430](../00aa8/00aa8430.md)
- [00aaf278](../00aaf/00aaf278.md)

## 呼び出し先

- [008037b4](../00803/008037b4.md)
- [00803c54](../00803/00803c54.md)
- [00803da4](../00803/00803da4.md)
- [00803fdc](../00803/00803fdc.md)
- [00804e78](../00804/00804e78.md)
- [00852654](../00852/00852654.md)
- [0087a608](../0087a/0087a608.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bb60](../00c5b/00c5bb60.md)
- [00c5bb70](../00c5b/00c5bb70.md)

## 関連文字列（未確認候補）

~~~text
"MapID"
"MapType"
"StageID"
"ex_id"
"ex_type"
"sec1_id"
"sec1_type"
"sec2_id"
"sec2_type"
"sec3_id"
"sec3_type"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6006 bytes

~~~c

void FUN_00aadcdc(undefined8 param_1)

{
  long lVar1;
  int iVar2;
  ulong uVar3;
  long lVar4;
  undefined4 local_160 [2];
  char *local_158;
  char *local_148;
  undefined4 local_140 [2];
  undefined8 local_138;
  char *local_128;
  undefined4 local_120 [2];
  undefined8 local_118;
  char *local_108;
  undefined4 local_100 [2];
  undefined8 local_f8;
  char *local_e8;
  undefined4 local_e0 [2];
  undefined8 local_d8;
  char *local_c8;
  undefined4 local_c0 [2];
  undefined8 local_b8;
  char *local_a8;
  undefined4 local_a0 [2];
  undefined8 local_98;
  char *local_88;
  undefined4 local_80 [2];
  undefined8 local_78;
  char *local_68;
  undefined4 local_60 [2];
  undefined8 local_58;
  long local_48;
  
  lVar1 = tpidr_el0;
                    /* try { // try from 00aadd00 to 00badd0b has its CatchHandler @ 00aadd64 */
  local_48 = *(long *)(lVar1 + 0x28);
                    /* try { // try from 00aadd0c to 00badd8b has its CatchHandler @ 00aadc90 */
  local_148 = "sec1_type";
  local_140[0] = 0;
  local_138 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,4);
  local_158 = "MapID";
  _ZN8firebase7VariantaSEOS0_(local_140,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  iVar2 = FUN_00803c54(0);
                    /* catch() { ... } // from try @ 00aadd00 with catch @ 00aadd64 */
  local_128 = "sec1_id";
  local_120[0] = 0;
  local_118 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,1);
  local_158 = (char *)(long)iVar2;
  _ZN8firebase7VariantaSEOS0_(local_120,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  local_108 = "sec2_type";
  local_100[0] = 0;
  local_f8 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,4);
                    /* try { // try from 00aadddc to 00bade9f has its CatchHandler @ 00aadddc
                       catch() { ... } // from try @ 00aadddc with catch @ 00aadddc
                       catch() { ... } // from try @ 00aadebc with catch @ 00aadddc
                       catch() { ... } // from try @ 00aadef4 with catch @ 00aadddc */
  local_158 = "StageID";
  _ZN8firebase7VariantaSEOS0_(local_100,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  iVar2 = FUN_00803da4();
  local_e8 = "sec2_id";
  local_e0[0] = 0;
  local_d8 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,1);
  local_158 = (char *)(long)iVar2;
  _ZN8firebase7VariantaSEOS0_(local_e0,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  local_c8 = "sec3_type";
  local_c0[0] = 0;
  local_b8 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,4);
  local_158 = "Lv";
  _ZN8firebase7VariantaSEOS0_(local_c0,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
                    /* try { // try from 00aadea0 to 00badea7 has its CatchHandler @ 00aadf58 */
  uVar3 = FUN_00804e78(&local_148);
  if ((uVar3 & 1) == 0) {
    iVar2 = FUN_00803fdc();
                    /* try { // try from 00aadebc to 00badee7 has its CatchHandler @ 00aadddc */
  }
  else {
                    /* try { // try from 00aadeac to 00badebb has its CatchHandler @ 00aadf70 */
    iVar2 = FUN_00803fdc();
    iVar2 = iVar2 + 10;
  }
  local_a8 = "sec3_id";
  local_a0[0] = 0;
  local_98 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,1);
                    /* try { // try from 00aadee8 to 00badef3 has its CatchHandler @ 00aadf70 */
  local_158 = (char *)(long)iVar2;
                    /* try { // try from 00aadef4 to 00badf97 has its CatchHandler @ 00aadddc */
  _ZN8firebase7VariantaSEOS0_(local_a0,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  local_88 = "ex_type";
  local_80[0] = 0;
  local_78 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,4);
  local_158 = "MapType";
  _ZN8firebase7VariantaSEOS0_(local_80,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
                    /* catch() { ... } // from try @ 00aadea0 with catch @ 00aadf58 */
  iVar2 = FUN_008037b4(0);
                    /* catch() { ... } // from try @ 00aadeac with catch @ 00aadf70
                       catch() { ... } // from try @ 00aadee8 with catch @ 00aadf70 */
  local_68 = "ex_id";
  local_60[0] = 0;
  local_58 = 0;
  local_160[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,1);
  local_158 = (char *)(long)iVar2;
                    /* try { // try from 00aadf98 to 00bae057 has its CatchHandler @ 00aadf98
                       catch() { ... } // from try @ 00aadf98 with catch @ 00aadf98
                       catch() { ... } // from try @ 00aae068 with catch @ 00aadf98
                       catch() { ... } // from try @ 00aae0a8 with catch @ 00aadf98
                       catch() { ... } // from try @ 00aae124 with catch @ 00aadf98
                       catch() { ... } // from try @ 00aae154 with catch @ 00aadf98
                       catch() { ... } // from try @ 00aae194 with catch @ 00aadf98 */
  _ZN8firebase7VariantaSEOS0_(local_60,local_160);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_160,0);
  lVar4 = FUN_00852654();
  FUN_0087a608(*(undefined8 *)(lVar4 + 0x22b0),param_1,&local_148,8);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_60,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_80,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_a0,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_c0,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_e0,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_100,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_120,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_140,0);
  if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* try { // try from 00aae058 to 00bae05f has its CatchHandler @ 00aae218 */
                    /* try { // try from 00aae060 to 00bae067 has its CatchHandler @ 00aae210 */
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
<a id="insn-00aadcdc"></a> `00aadcdc` | `ff 83 05 d1` | sub sp,sp,#0x160 | `FALL_THROUGH`
<a id="insn-00aadce0"></a> `00aadce0` | `fd 7b 12 a9` | stp x29,x30,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00aadce4"></a> `00aadce4` | `fc 5f 13 a9` | stp x28,x23,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00aadce8"></a> `00aadce8` | `f6 57 14 a9` | stp x22,x21,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00aadcec"></a> `00aadcec` | `f4 4f 15 a9` | stp x20,x19,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00aadcf0"></a> `00aadcf0` | `fd 83 04 91` | add x29,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00aadcf4"></a> `00aadcf4` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aadcf8"></a> `00aadcf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aadcfc"></a> `00aadcfc` | `f4 63 00 91` | add x20,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadd00"></a> `00aadd00` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00aadd04"></a> `00aadd04` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aadd08"></a> `00aadd08` | `08 c0 ff b0` | adrp x8,0x2ae000 | `FALL_THROUGH`
<a id="insn-00aadd0c"></a> `00aadd0c` | `08 91 2b 91` | add x8,x8,#0xae4 | `FALL_THROUGH`
<a id="insn-00aadd10"></a> `00aadd10` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00aadd14"></a> `00aadd14` | `ff 23 00 b9` | str wzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aadd18"></a> `00aadd18` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aadd1c"></a> `00aadd1c` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aadd20"></a> `00aadd20` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadd24"></a> `00aadd24` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aadd28"></a> `00aadd28` | `8e b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd2c"></a> `00aadd2c` | `48 c0 ff d0` | adrp x8,0x2b7000 | `FALL_THROUGH`
<a id="insn-00aadd30"></a> `00aadd30` | `08 a5 17 91` | add x8,x8,#0x5e9 | `FALL_THROUGH`
<a id="insn-00aadd34"></a> `00aadd34` | `80 22 00 91` | add x0,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00aadd38"></a> `00aadd38` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadd3c"></a> `00aadd3c` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadd40"></a> `00aadd40` | `8c b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd44"></a> `00aadd44` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadd48"></a> `00aadd48` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadd4c"></a> `00aadd4c` | `85 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd50"></a> `00aadd50` | `f7 63 00 91` | add x23,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadd54"></a> `00aadd54` | `f4 82 00 91` | add x20,x23,#0x20 | `FALL_THROUGH`
<a id="insn-00aadd58"></a> `00aadd58` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00aadd5c"></a> `00aadd5c` | `be 57 f5 97` | bl 0x00803c54 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd60"></a> `00aadd60` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00aadd64"></a> `00aadd64` | `28 c0 ff 90` | adrp x8,0x2b1000 | `FALL_THROUGH`
<a id="insn-00aadd68"></a> `00aadd68` | `08 e1 38 91` | add x8,x8,#0xe38 | `FALL_THROUGH`
<a id="insn-00aadd6c"></a> `00aadd6c` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00aadd70"></a> `00aadd70` | `ff 43 00 b9` | str wzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aadd74"></a> `00aadd74` | `ff 27 00 f9` | str xzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aadd78"></a> `00aadd78` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aadd7c"></a> `00aadd7c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadd80"></a> `00aadd80` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aadd84"></a> `00aadd84` | `77 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd88"></a> `00aadd88` | `a8 7e 40 93` | sxtw x8,w21 | `FALL_THROUGH`
<a id="insn-00aadd8c"></a> `00aadd8c` | `e0 a2 00 91` | add x0,x23,#0x28 | `FALL_THROUGH`
<a id="insn-00aadd90"></a> `00aadd90` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadd94"></a> `00aadd94` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadd98"></a> `00aadd98` | `76 b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aadd9c"></a> `00aadd9c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadda0"></a> `00aadda0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadda4"></a> `00aadda4` | `6f b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadda8"></a> `00aadda8` | `f5 63 00 91` | add x21,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aaddac"></a> `00aaddac` | `c8 bf ff d0` | adrp x8,0x2a7000 | `FALL_THROUGH`
<a id="insn-00aaddb0"></a> `00aaddb0` | `08 ad 2c 91` | add x8,x8,#0xb2b | `FALL_THROUGH`
<a id="insn-00aaddb4"></a> `00aaddb4` | `b4 02 01 91` | add x20,x21,#0x40 | `FALL_THROUGH`
<a id="insn-00aaddb8"></a> `00aaddb8` | `e8 2f 00 f9` | str x8,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00aaddbc"></a> `00aaddbc` | `ff 63 00 b9` | str wzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00aaddc0"></a> `00aaddc0` | `ff 37 00 f9` | str xzr,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00aaddc4"></a> `00aaddc4` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aaddc8"></a> `00aaddc8` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aaddcc"></a> `00aaddcc` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aaddd0"></a> `00aaddd0` | `64 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aaddd4"></a> `00aaddd4` | `28 c0 ff d0` | adrp x8,0x2b3000 | `FALL_THROUGH`
<a id="insn-00aaddd8"></a> `00aaddd8` | `08 01 0d 91` | add x8,x8,#0x340 | `FALL_THROUGH`
<a id="insn-00aadddc"></a> `00aadddc` | `a0 22 01 91` | add x0,x21,#0x48 | `FALL_THROUGH`
<a id="insn-00aadde0"></a> `00aadde0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadde4"></a> `00aadde4` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadde8"></a> `00aadde8` | `62 b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aaddec"></a> `00aaddec` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aaddf0"></a> `00aaddf0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aaddf4"></a> `00aaddf4` | `5b b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aaddf8"></a> `00aaddf8` | `f7 63 00 91` | add x23,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aaddfc"></a> `00aaddfc` | `f4 82 01 91` | add x20,x23,#0x60 | `FALL_THROUGH`
<a id="insn-00aade00"></a> `00aade00` | `e9 57 f5 97` | bl 0x00803da4 | `UNCONDITIONAL_CALL`
<a id="insn-00aade04"></a> `00aade04` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00aade08"></a> `00aade08` | `08 c0 ff d0` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-00aade0c"></a> `00aade0c` | `08 6d 30 91` | add x8,x8,#0xc1b | `FALL_THROUGH`
<a id="insn-00aade10"></a> `00aade10` | `e8 3f 00 f9` | str x8,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00aade14"></a> `00aade14` | `ff 83 00 b9` | str wzr,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00aade18"></a> `00aade18` | `ff 47 00 f9` | str xzr,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00aade1c"></a> `00aade1c` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aade20"></a> `00aade20` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aade24"></a> `00aade24` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aade28"></a> `00aade28` | `4e b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aade2c"></a> `00aade2c` | `a8 7e 40 93` | sxtw x8,w21 | `FALL_THROUGH`
<a id="insn-00aade30"></a> `00aade30` | `e0 a2 01 91` | add x0,x23,#0x68 | `FALL_THROUGH`
<a id="insn-00aade34"></a> `00aade34` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aade38"></a> `00aade38` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aade3c"></a> `00aade3c` | `4d b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aade40"></a> `00aade40` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aade44"></a> `00aade44` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aade48"></a> `00aade48` | `46 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aade4c"></a> `00aade4c` | `f5 63 00 91` | add x21,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aade50"></a> `00aade50` | `c8 bf ff f0` | adrp x8,0x2a8000 | `FALL_THROUGH`
<a id="insn-00aade54"></a> `00aade54` | `08 51 0c 91` | add x8,x8,#0x314 | `FALL_THROUGH`
<a id="insn-00aade58"></a> `00aade58` | `b4 02 02 91` | add x20,x21,#0x80 | `FALL_THROUGH`
<a id="insn-00aade5c"></a> `00aade5c` | `e8 4f 00 f9` | str x8,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-00aade60"></a> `00aade60` | `ff a3 00 b9` | str wzr,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aade64"></a> `00aade64` | `ff 57 00 f9` | str xzr,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00aade68"></a> `00aade68` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aade6c"></a> `00aade6c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aade70"></a> `00aade70` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aade74"></a> `00aade74` | `3b b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aade78"></a> `00aade78` | `a8 bf ff f0` | adrp x8,0x2a4000 | `FALL_THROUGH`
<a id="insn-00aade7c"></a> `00aade7c` | `08 f5 2e 91` | add x8,x8,#0xbbd | `FALL_THROUGH`
<a id="insn-00aade80"></a> `00aade80` | `a0 22 02 91` | add x0,x21,#0x88 | `FALL_THROUGH`
<a id="insn-00aade84"></a> `00aade84` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aade88"></a> `00aade88` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aade8c"></a> `00aade8c` | `39 b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aade90"></a> `00aade90` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aade94"></a> `00aade94` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aade98"></a> `00aade98` | `32 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aade9c"></a> `00aade9c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadea0"></a> `00aadea0` | `14 81 02 91` | add x20,x8,#0xa0 | `FALL_THROUGH`
<a id="insn-00aadea4"></a> `00aadea4` | `f5 5b f5 97` | bl 0x00804e78 | `UNCONDITIONAL_CALL`
<a id="insn-00aadea8"></a> `00aadea8` | `80 00 00 36` | tbz w0,#0x0,0x00aadeb8 | `CONDITIONAL_JUMP`
<a id="insn-00aadeac"></a> `00aadeac` | `4c 58 f5 97` | bl 0x00803fdc | `UNCONDITIONAL_CALL`
<a id="insn-00aadeb0"></a> `00aadeb0` | `15 28 00 11` | add w21,w0,#0xa | `FALL_THROUGH`
<a id="insn-00aadeb4"></a> `00aadeb4` | `03 00 00 14` | b 0x00aadec0 | `UNCONDITIONAL_JUMP`
<a id="insn-00aadeb8"></a> `00aadeb8` | `49 58 f5 97` | bl 0x00803fdc | `UNCONDITIONAL_CALL`
<a id="insn-00aadebc"></a> `00aadebc` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00aadec0"></a> `00aadec0` | `28 c0 ff 90` | adrp x8,0x2b1000 | `FALL_THROUGH`
<a id="insn-00aadec4"></a> `00aadec4` | `08 15 11 91` | add x8,x8,#0x445 | `FALL_THROUGH`
<a id="insn-00aadec8"></a> `00aadec8` | `f7 63 00 91` | add x23,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadecc"></a> `00aadecc` | `e8 5f 00 f9` | str x8,[sp, #0xb8] | `FALL_THROUGH`
<a id="insn-00aaded0"></a> `00aaded0` | `ff c3 00 b9` | str wzr,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aaded4"></a> `00aaded4` | `ff 67 00 f9` | str xzr,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00aaded8"></a> `00aaded8` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aadedc"></a> `00aadedc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadee0"></a> `00aadee0` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aadee4"></a> `00aadee4` | `1f b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadee8"></a> `00aadee8` | `a8 7e 40 93` | sxtw x8,w21 | `FALL_THROUGH`
<a id="insn-00aadeec"></a> `00aadeec` | `e0 a2 02 91` | add x0,x23,#0xa8 | `FALL_THROUGH`
<a id="insn-00aadef0"></a> `00aadef0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadef4"></a> `00aadef4` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadef8"></a> `00aadef8` | `1e b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aadefc"></a> `00aadefc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadf00"></a> `00aadf00` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadf04"></a> `00aadf04` | `17 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf08"></a> `00aadf08` | `f5 63 00 91` | add x21,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadf0c"></a> `00aadf0c` | `c8 bf ff f0` | adrp x8,0x2a8000 | `FALL_THROUGH`
<a id="insn-00aadf10"></a> `00aadf10` | `08 a1 39 91` | add x8,x8,#0xe68 | `FALL_THROUGH`
<a id="insn-00aadf14"></a> `00aadf14` | `b4 02 03 91` | add x20,x21,#0xc0 | `FALL_THROUGH`
<a id="insn-00aadf18"></a> `00aadf18` | `e8 6f 00 f9` | str x8,[sp, #0xd8] | `FALL_THROUGH`
<a id="insn-00aadf1c"></a> `00aadf1c` | `ff e3 00 b9` | str wzr,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00aadf20"></a> `00aadf20` | `ff 77 00 f9` | str xzr,[sp, #0xe8] | `FALL_THROUGH`
<a id="insn-00aadf24"></a> `00aadf24` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aadf28"></a> `00aadf28` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadf2c"></a> `00aadf2c` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aadf30"></a> `00aadf30` | `0c b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf34"></a> `00aadf34` | `08 c0 ff d0` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-00aadf38"></a> `00aadf38` | `08 49 07 91` | add x8,x8,#0x1d2 | `FALL_THROUGH`
<a id="insn-00aadf3c"></a> `00aadf3c` | `a0 22 03 91` | add x0,x21,#0xc8 | `FALL_THROUGH`
<a id="insn-00aadf40"></a> `00aadf40` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadf44"></a> `00aadf44` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadf48"></a> `00aadf48` | `0a b7 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf4c"></a> `00aadf4c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadf50"></a> `00aadf50` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadf54"></a> `00aadf54` | `03 b7 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf58"></a> `00aadf58` | `f7 63 00 91` | add x23,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadf5c"></a> `00aadf5c` | `f4 82 03 91` | add x20,x23,#0xe0 | `FALL_THROUGH`
<a id="insn-00aadf60"></a> `00aadf60` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00aadf64"></a> `00aadf64` | `14 56 f5 97` | bl 0x008037b4 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf68"></a> `00aadf68` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00aadf6c"></a> `00aadf6c` | `88 c0 ff b0` | adrp x8,0x2be000 | `FALL_THROUGH`
<a id="insn-00aadf70"></a> `00aadf70` | `08 5d 3e 91` | add x8,x8,#0xf97 | `FALL_THROUGH`
<a id="insn-00aadf74"></a> `00aadf74` | `e8 7f 00 f9` | str x8,[sp, #0xf8] | `FALL_THROUGH`
<a id="insn-00aadf78"></a> `00aadf78` | `ff 03 01 b9` | str wzr,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00aadf7c"></a> `00aadf7c` | `ff 87 00 f9` | str xzr,[sp, #0x108] | `FALL_THROUGH`
<a id="insn-00aadf80"></a> `00aadf80` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aadf84"></a> `00aadf84` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadf88"></a> `00aadf88` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aadf8c"></a> `00aadf8c` | `f5 b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadf90"></a> `00aadf90` | `a8 7e 40 93` | sxtw x8,w21 | `FALL_THROUGH`
<a id="insn-00aadf94"></a> `00aadf94` | `e0 a2 03 91` | add x0,x23,#0xe8 | `FALL_THROUGH`
<a id="insn-00aadf98"></a> `00aadf98` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aadf9c"></a> `00aadf9c` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aadfa0"></a> `00aadfa0` | `f4 b6 06 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfa4"></a> `00aadfa4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aadfa8"></a> `00aadfa8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadfac"></a> `00aadfac` | `ed b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfb0"></a> `00aadfb0` | `a9 91 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfb4"></a> `00aadfb4` | `00 58 51 f9` | ldr x0,[x0, #0x22b0] | `FALL_THROUGH`
<a id="insn-00aadfb8"></a> `00aadfb8` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadfbc"></a> `00aadfbc` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aadfc0"></a> `00aadfc0` | `03 01 80 52` | mov w3,#0x8 | `FALL_THROUGH`
<a id="insn-00aadfc4"></a> `00aadfc4` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadfc8"></a> `00aadfc8` | `90 31 f7 97` | bl 0x0087a608 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfcc"></a> `00aadfcc` | `60 a2 03 91` | add x0,x19,#0xe8 | `FALL_THROUGH`
<a id="insn-00aadfd0"></a> `00aadfd0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadfd4"></a> `00aadfd4` | `e3 b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfd8"></a> `00aadfd8` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadfdc"></a> `00aadfdc` | `60 22 03 91` | add x0,x19,#0xc8 | `FALL_THROUGH`
<a id="insn-00aadfe0"></a> `00aadfe0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadfe4"></a> `00aadfe4` | `df b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadfe8"></a> `00aadfe8` | `60 a2 02 91` | add x0,x19,#0xa8 | `FALL_THROUGH`
<a id="insn-00aadfec"></a> `00aadfec` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aadff0"></a> `00aadff0` | `dc b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aadff4"></a> `00aadff4` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aadff8"></a> `00aadff8` | `60 22 02 91` | add x0,x19,#0x88 | `FALL_THROUGH`
<a id="insn-00aadffc"></a> `00aadffc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aae000"></a> `00aae000` | `d8 b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aae004"></a> `00aae004` | `60 a2 01 91` | add x0,x19,#0x68 | `FALL_THROUGH`
<a id="insn-00aae008"></a> `00aae008` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aae00c"></a> `00aae00c` | `d5 b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aae010"></a> `00aae010` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aae014"></a> `00aae014` | `60 22 01 91` | add x0,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00aae018"></a> `00aae018` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aae01c"></a> `00aae01c` | `d1 b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aae020"></a> `00aae020` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00aae024"></a> `00aae024` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aae028"></a> `00aae028` | `ce b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aae02c"></a> `00aae02c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aae030"></a> `00aae030` | `00 21 00 91` | add x0,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00aae034"></a> `00aae034` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aae038"></a> `00aae038` | `ca b6 06 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00aae03c"></a> `00aae03c` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00aae040"></a> `00aae040` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aae044"></a> `00aae044` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aae048"></a> `00aae048` | `e1 09 00 54` | b.ne 0x00aae184 | `CONDITIONAL_JUMP`
<a id="insn-00aae04c"></a> `00aae04c` | `f4 4f 55 a9` | ldp x20,x19,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00aae050"></a> `00aae050` | `f6 57 54 a9` | ldp x22,x21,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00aae054"></a> `00aae054` | `fc 5f 53 a9` | ldp x28,x23,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00aae058"></a> `00aae058` | `fd 7b 52 a9` | ldp x29,x30,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00aae05c"></a> `00aae05c` | `ff 83 05 91` | add sp,sp,#0x160 | `FALL_THROUGH`
<a id="insn-00aae060"></a> `00aae060` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aae184"></a> `00aae184` | `23 ac 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aadcdc`](#insn-00aadcdc) 範囲 `[['00aadcdc', '00aadcff']]`
  - `FALL_THROUGH` [`00aadcfc`](#insn-00aadcfc) → [`00aadd00`](#insn-00aadd00)
- ブロック [`00aadd00`](#insn-00aadd00) 範囲 `[['00aadd00', '00aadd0b']]`
  - `FALL_THROUGH` [`00aadd08`](#insn-00aadd08) → [`00aadd0c`](#insn-00aadd0c)
- ブロック [`00aadd0c`](#insn-00aadd0c) 範囲 `[['00aadd0c', '00aadd63']]`
  - `FALL_THROUGH` [`00aadd60`](#insn-00aadd60) → [`00aadd64`](#insn-00aadd64)
- ブロック [`00aadd64`](#insn-00aadd64) 範囲 `[['00aadd64', '00aadddb']]`
  - `FALL_THROUGH` [`00aaddd8`](#insn-00aaddd8) → [`00aadddc`](#insn-00aadddc)
- ブロック [`00aadddc`](#insn-00aadddc) 範囲 `[['00aadddc', '00aade9f']]`
  - `FALL_THROUGH` [`00aade9c`](#insn-00aade9c) → [`00aadea0`](#insn-00aadea0)
- ブロック [`00aadea0`](#insn-00aadea0) 範囲 `[['00aadea0', '00aadeab']]`
  - `CONDITIONAL_JUMP` [`00aadea8`](#insn-00aadea8) → [`00aadeb8`](#insn-00aadeb8)
  - `FALL_THROUGH` [`00aadea8`](#insn-00aadea8) → [`00aadeac`](#insn-00aadeac)
- ブロック [`00aadeac`](#insn-00aadeac) 範囲 `[['00aadeac', '00aadeb7']]`
  - `UNCONDITIONAL_JUMP` [`00aadeb4`](#insn-00aadeb4) → [`00aadec0`](#insn-00aadec0)
- ブロック [`00aadeb8`](#insn-00aadeb8) 範囲 `[['00aadeb8', '00aadebb']]`
  - `FALL_THROUGH` [`00aadeb8`](#insn-00aadeb8) → [`00aadebc`](#insn-00aadebc)
- ブロック [`00aadebc`](#insn-00aadebc) 範囲 `[['00aadebc', '00aadebf']]`
  - `FALL_THROUGH` [`00aadebc`](#insn-00aadebc) → [`00aadec0`](#insn-00aadec0)
- ブロック [`00aadec0`](#insn-00aadec0) 範囲 `[['00aadec0', '00aadee7']]`
  - `FALL_THROUGH` [`00aadee4`](#insn-00aadee4) → [`00aadee8`](#insn-00aadee8)
- ブロック [`00aadee8`](#insn-00aadee8) 範囲 `[['00aadee8', '00aadef3']]`
  - `FALL_THROUGH` [`00aadef0`](#insn-00aadef0) → [`00aadef4`](#insn-00aadef4)
- ブロック [`00aadef4`](#insn-00aadef4) 範囲 `[['00aadef4', '00aadf57']]`
  - `FALL_THROUGH` [`00aadf54`](#insn-00aadf54) → [`00aadf58`](#insn-00aadf58)
- ブロック [`00aadf58`](#insn-00aadf58) 範囲 `[['00aadf58', '00aadf6f']]`
  - `FALL_THROUGH` [`00aadf6c`](#insn-00aadf6c) → [`00aadf70`](#insn-00aadf70)
- ブロック [`00aadf70`](#insn-00aadf70) 範囲 `[['00aadf70', '00aadf97']]`
  - `FALL_THROUGH` [`00aadf94`](#insn-00aadf94) → [`00aadf98`](#insn-00aadf98)
- ブロック [`00aadf98`](#insn-00aadf98) 範囲 `[['00aadf98', '00aae04b']]`
  - `CONDITIONAL_JUMP` [`00aae048`](#insn-00aae048) → [`00aae184`](#insn-00aae184)
  - `FALL_THROUGH` [`00aae048`](#insn-00aae048) → [`00aae04c`](#insn-00aae04c)
- ブロック [`00aae04c`](#insn-00aae04c) 範囲 `[['00aae04c', '00aae057']]`
  - `FALL_THROUGH` [`00aae054`](#insn-00aae054) → [`00aae058`](#insn-00aae058)
- ブロック [`00aae058`](#insn-00aae058) 範囲 `[['00aae058', '00aae05f']]`
  - `FALL_THROUGH` [`00aae05c`](#insn-00aae05c) → [`00aae060`](#insn-00aae060)
- ブロック [`00aae060`](#insn-00aae060) 範囲 `[['00aae060', '00aae063']]`
- ブロック [`00aae184`](#insn-00aae184) 範囲 `[['00aae184', '00aae187']]`

## 命令位置別の参照

- [`00aadce0`](#insn-00aadce0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadce4`](#insn-00aadce4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadce8`](#insn-00aadce8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadcec`](#insn-00aadcec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd04`](#insn-00aadd04) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd10`](#insn-00aadd10) → `002aeae4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadd10`](#insn-00aadd10) → `Stack[-0x148]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd14`](#insn-00aadd14) → `Stack[-0x140]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd18`](#insn-00aadd18) → `Stack[-0x138]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd1c`](#insn-00aadd1c) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd28`](#insn-00aadd28) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadd3c`](#insn-00aadd3c) → `002b75e9`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadd3c`](#insn-00aadd3c) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd40`](#insn-00aadd40) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aadd4c`](#insn-00aadd4c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadd5c`](#insn-00aadd5c) → [`00803c54`](../00803/00803c54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803c54` · 推定シンボル `None` · 推定型 `None`
- [`00aadd6c`](#insn-00aadd6c) → `002b1e38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadd6c`](#insn-00aadd6c) → `Stack[-0x128]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd70`](#insn-00aadd70) → `Stack[-0x120]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd74`](#insn-00aadd74) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd78`](#insn-00aadd78) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd84`](#insn-00aadd84) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadd94`](#insn-00aadd94) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadd98`](#insn-00aadd98) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aadda4`](#insn-00aadda4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aaddb8`](#insn-00aaddb8) → `002a7b2b`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aaddb8`](#insn-00aaddb8) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaddbc`](#insn-00aaddbc) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaddc0`](#insn-00aaddc0) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaddc4`](#insn-00aaddc4) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaddd0`](#insn-00aaddd0) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadde4`](#insn-00aadde4) → `002b3340`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadde4`](#insn-00aadde4) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadde8`](#insn-00aadde8) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aaddf4`](#insn-00aaddf4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aade00`](#insn-00aade00) → [`00803da4`](../00803/00803da4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803da4` · 推定シンボル `None` · 推定型 `None`
- [`00aade10`](#insn-00aade10) → `002afc1b`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aade10`](#insn-00aade10) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade14`](#insn-00aade14) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade18`](#insn-00aade18) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade1c`](#insn-00aade1c) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade28`](#insn-00aade28) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aade38`](#insn-00aade38) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade3c`](#insn-00aade3c) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aade48`](#insn-00aade48) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aade5c`](#insn-00aade5c) → `002a8314`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aade5c`](#insn-00aade5c) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade60`](#insn-00aade60) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade64`](#insn-00aade64) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade68`](#insn-00aade68) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade74`](#insn-00aade74) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aade88`](#insn-00aade88) → `002a4bbd`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade88`](#insn-00aade88) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aade8c`](#insn-00aade8c) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aade98`](#insn-00aade98) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadea4`](#insn-00aadea4) → [`00804e78`](../00804/00804e78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00804e78` · 推定シンボル `None` · 推定型 `None`
- [`00aadea8`](#insn-00aadea8) → [`00aadeb8`](#insn-00aadeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadeac`](#insn-00aadeac) → [`00803fdc`](../00803/00803fdc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803fdc` · 推定シンボル `None` · 推定型 `None`
- [`00aadeb4`](#insn-00aadeb4) → [`00aadec0`](#insn-00aadec0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadeb8`](#insn-00aadeb8) → [`00803fdc`](../00803/00803fdc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803fdc` · 推定シンボル `None` · 推定型 `None`
- [`00aadecc`](#insn-00aadecc) → `002b1445`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadecc`](#insn-00aadecc) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaded0`](#insn-00aaded0) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaded4`](#insn-00aaded4) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaded8`](#insn-00aaded8) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadee4`](#insn-00aadee4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadef4`](#insn-00aadef4) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadef8`](#insn-00aadef8) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aadf04`](#insn-00aadf04) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadf18`](#insn-00aadf18) → `002a8e68`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadf18`](#insn-00aadf18) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf1c`](#insn-00aadf1c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf20`](#insn-00aadf20) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf24`](#insn-00aadf24) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf30`](#insn-00aadf30) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadf44`](#insn-00aadf44) → `002af1d2`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadf44`](#insn-00aadf44) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf48`](#insn-00aadf48) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aadf54`](#insn-00aadf54) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadf64`](#insn-00aadf64) → [`008037b4`](../00803/008037b4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008037b4` · 推定シンボル `None` · 推定型 `None`
- [`00aadf74`](#insn-00aadf74) → `002bef97`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aadf74`](#insn-00aadf74) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf78`](#insn-00aadf78) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf7c`](#insn-00aadf7c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf80`](#insn-00aadf80) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadf8c`](#insn-00aadf8c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadf9c`](#insn-00aadf9c) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aadfa0`](#insn-00aadfa0) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00aadfac`](#insn-00aadfac) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadfb0`](#insn-00aadfb0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00aadfc8`](#insn-00aadfc8) → [`0087a608`](../0087a/0087a608.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0087a608` · 推定シンボル `None` · 推定型 `None`
- [`00aadfd4`](#insn-00aadfd4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadfe4`](#insn-00aadfe4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aadff0`](#insn-00aadff0) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae000`](#insn-00aae000) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae00c`](#insn-00aae00c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae01c`](#insn-00aae01c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae028`](#insn-00aae028) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae038`](#insn-00aae038) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00aae040`](#insn-00aae040) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae048`](#insn-00aae048) → [`00aae184`](#insn-00aae184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae04c`](#insn-00aae04c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae050`](#insn-00aae050) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae054`](#insn-00aae054) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae058`](#insn-00aae058) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aae184`](#insn-00aae184) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aadce0`](#insn-00aadce0)

~~~json
{
  "source": "00aadce0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadce4`](#insn-00aadce4)

~~~json
{
  "source": "00aadce4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadce8`](#insn-00aadce8)

~~~json
{
  "source": "00aadce8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadcec`](#insn-00aadcec)

~~~json
{
  "source": "00aadcec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd04`](#insn-00aadd04)

~~~json
{
  "source": "00aadd04",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd10`](#insn-00aadd10)

~~~json
{
  "source": "00aadd10",
  "target": "002aeae4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aeae4",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "736563315f7479706500",
  "capture_start": "002aeae4",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadd10`](#insn-00aadd10)

~~~json
{
  "source": "00aadd10",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd14`](#insn-00aadd14)

~~~json
{
  "source": "00aadd14",
  "target": "Stack[-0x140]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd18`](#insn-00aadd18)

~~~json
{
  "source": "00aadd18",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd1c`](#insn-00aadd1c)

~~~json
{
  "source": "00aadd1c",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd28`](#insn-00aadd28)

~~~json
{
  "source": "00aadd28",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadd3c`](#insn-00aadd3c)

~~~json
{
  "source": "00aadd3c",
  "target": "002b75e9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b75e9",
  "offset": 0,
  "size": 6,
  "datatype": "string",
  "bytes": "4d6170494400",
  "capture_start": "002b75e9",
  "capture_bytes": 6,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadd3c`](#insn-00aadd3c)

~~~json
{
  "source": "00aadd3c",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd40`](#insn-00aadd40)

~~~json
{
  "source": "00aadd40",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadd4c`](#insn-00aadd4c)

~~~json
{
  "source": "00aadd4c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadd5c`](#insn-00aadd5c)

~~~json
{
  "source": "00aadd5c",
  "target": "00803c54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadd6c`](#insn-00aadd6c)

~~~json
{
  "source": "00aadd6c",
  "target": "002b1e38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1e38",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "736563315f696400",
  "capture_start": "002b1e38",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadd6c`](#insn-00aadd6c)

~~~json
{
  "source": "00aadd6c",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd70`](#insn-00aadd70)

~~~json
{
  "source": "00aadd70",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd74`](#insn-00aadd74)

~~~json
{
  "source": "00aadd74",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd78`](#insn-00aadd78)

~~~json
{
  "source": "00aadd78",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd84`](#insn-00aadd84)

~~~json
{
  "source": "00aadd84",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadd94`](#insn-00aadd94)

~~~json
{
  "source": "00aadd94",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadd98`](#insn-00aadd98)

~~~json
{
  "source": "00aadd98",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadda4`](#insn-00aadda4)

~~~json
{
  "source": "00aadda4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaddb8`](#insn-00aaddb8)

~~~json
{
  "source": "00aaddb8",
  "target": "002a7b2b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7b2b",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "736563325f7479706500",
  "capture_start": "002a7b2b",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aaddb8`](#insn-00aaddb8)

~~~json
{
  "source": "00aaddb8",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaddbc`](#insn-00aaddbc)

~~~json
{
  "source": "00aaddbc",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaddc0`](#insn-00aaddc0)

~~~json
{
  "source": "00aaddc0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaddc4`](#insn-00aaddc4)

~~~json
{
  "source": "00aaddc4",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaddd0`](#insn-00aaddd0)

~~~json
{
  "source": "00aaddd0",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadde4`](#insn-00aadde4)

~~~json
{
  "source": "00aadde4",
  "target": "002b3340",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b3340",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "5374616765494400",
  "capture_start": "002b3340",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadde4`](#insn-00aadde4)

~~~json
{
  "source": "00aadde4",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadde8`](#insn-00aadde8)

~~~json
{
  "source": "00aadde8",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaddf4`](#insn-00aaddf4)

~~~json
{
  "source": "00aaddf4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade00`](#insn-00aade00)

~~~json
{
  "source": "00aade00",
  "target": "00803da4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade10`](#insn-00aade10)

~~~json
{
  "source": "00aade10",
  "target": "002afc1b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002afc1b",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "736563325f696400",
  "capture_start": "002afc1b",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aade10`](#insn-00aade10)

~~~json
{
  "source": "00aade10",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade14`](#insn-00aade14)

~~~json
{
  "source": "00aade14",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade18`](#insn-00aade18)

~~~json
{
  "source": "00aade18",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade1c`](#insn-00aade1c)

~~~json
{
  "source": "00aade1c",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade28`](#insn-00aade28)

~~~json
{
  "source": "00aade28",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade38`](#insn-00aade38)

~~~json
{
  "source": "00aade38",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade3c`](#insn-00aade3c)

~~~json
{
  "source": "00aade3c",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade48`](#insn-00aade48)

~~~json
{
  "source": "00aade48",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade5c`](#insn-00aade5c)

~~~json
{
  "source": "00aade5c",
  "target": "002a8314",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8314",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "736563335f7479706500",
  "capture_start": "002a8314",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aade5c`](#insn-00aade5c)

~~~json
{
  "source": "00aade5c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade60`](#insn-00aade60)

~~~json
{
  "source": "00aade60",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade64`](#insn-00aade64)

~~~json
{
  "source": "00aade64",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade68`](#insn-00aade68)

~~~json
{
  "source": "00aade68",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade74`](#insn-00aade74)

~~~json
{
  "source": "00aade74",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade88`](#insn-00aade88)

~~~json
{
  "source": "00aade88",
  "target": "002a4bbd",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade88`](#insn-00aade88)

~~~json
{
  "source": "00aade88",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aade8c`](#insn-00aade8c)

~~~json
{
  "source": "00aade8c",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aade98`](#insn-00aade98)

~~~json
{
  "source": "00aade98",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadea4`](#insn-00aadea4)

~~~json
{
  "source": "00aadea4",
  "target": "00804e78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadea8`](#insn-00aadea8)

~~~json
{
  "source": "00aadea8",
  "target": "00aadeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadeac`](#insn-00aadeac)

~~~json
{
  "source": "00aadeac",
  "target": "00803fdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadeb4`](#insn-00aadeb4)

~~~json
{
  "source": "00aadeb4",
  "target": "00aadec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadeb8`](#insn-00aadeb8)

~~~json
{
  "source": "00aadeb8",
  "target": "00803fdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadecc`](#insn-00aadecc)

~~~json
{
  "source": "00aadecc",
  "target": "002b1445",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1445",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "736563335f696400",
  "capture_start": "002b1445",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadecc`](#insn-00aadecc)

~~~json
{
  "source": "00aadecc",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaded0`](#insn-00aaded0)

~~~json
{
  "source": "00aaded0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaded4`](#insn-00aaded4)

~~~json
{
  "source": "00aaded4",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaded8`](#insn-00aaded8)

~~~json
{
  "source": "00aaded8",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadee4`](#insn-00aadee4)

~~~json
{
  "source": "00aadee4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadef4`](#insn-00aadef4)

~~~json
{
  "source": "00aadef4",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadef8`](#insn-00aadef8)

~~~json
{
  "source": "00aadef8",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf04`](#insn-00aadf04)

~~~json
{
  "source": "00aadf04",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf18`](#insn-00aadf18)

~~~json
{
  "source": "00aadf18",
  "target": "002a8e68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8e68",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "65785f7479706500",
  "capture_start": "002a8e68",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadf18`](#insn-00aadf18)

~~~json
{
  "source": "00aadf18",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf1c`](#insn-00aadf1c)

~~~json
{
  "source": "00aadf1c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf20`](#insn-00aadf20)

~~~json
{
  "source": "00aadf20",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf24`](#insn-00aadf24)

~~~json
{
  "source": "00aadf24",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf30`](#insn-00aadf30)

~~~json
{
  "source": "00aadf30",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf44`](#insn-00aadf44)

~~~json
{
  "source": "00aadf44",
  "target": "002af1d2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af1d2",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "4d61705479706500",
  "capture_start": "002af1d2",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadf44`](#insn-00aadf44)

~~~json
{
  "source": "00aadf44",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf48`](#insn-00aadf48)

~~~json
{
  "source": "00aadf48",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf54`](#insn-00aadf54)

~~~json
{
  "source": "00aadf54",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf64`](#insn-00aadf64)

~~~json
{
  "source": "00aadf64",
  "target": "008037b4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf74`](#insn-00aadf74)

~~~json
{
  "source": "00aadf74",
  "target": "002bef97",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bef97",
  "offset": 0,
  "size": 6,
  "datatype": "string",
  "bytes": "65785f696400",
  "capture_start": "002bef97",
  "capture_bytes": 6,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aadf74`](#insn-00aadf74)

~~~json
{
  "source": "00aadf74",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf78`](#insn-00aadf78)

~~~json
{
  "source": "00aadf78",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf7c`](#insn-00aadf7c)

~~~json
{
  "source": "00aadf7c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf80`](#insn-00aadf80)

~~~json
{
  "source": "00aadf80",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadf8c`](#insn-00aadf8c)

~~~json
{
  "source": "00aadf8c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadf9c`](#insn-00aadf9c)

~~~json
{
  "source": "00aadf9c",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aadfa0`](#insn-00aadfa0)

~~~json
{
  "source": "00aadfa0",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadfac`](#insn-00aadfac)

~~~json
{
  "source": "00aadfac",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadfb0`](#insn-00aadfb0)

~~~json
{
  "source": "00aadfb0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadfc8`](#insn-00aadfc8)

~~~json
{
  "source": "00aadfc8",
  "target": "0087a608",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadfd4`](#insn-00aadfd4)

~~~json
{
  "source": "00aadfd4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadfe4`](#insn-00aadfe4)

~~~json
{
  "source": "00aadfe4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aadff0`](#insn-00aadff0)

~~~json
{
  "source": "00aadff0",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae000`](#insn-00aae000)

~~~json
{
  "source": "00aae000",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae00c`](#insn-00aae00c)

~~~json
{
  "source": "00aae00c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae01c`](#insn-00aae01c)

~~~json
{
  "source": "00aae01c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae028`](#insn-00aae028)

~~~json
{
  "source": "00aae028",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae038`](#insn-00aae038)

~~~json
{
  "source": "00aae038",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aae040`](#insn-00aae040)

~~~json
{
  "source": "00aae040",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae048`](#insn-00aae048)

~~~json
{
  "source": "00aae048",
  "target": "00aae184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae04c`](#insn-00aae04c)

~~~json
{
  "source": "00aae04c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae050`](#insn-00aae050)

~~~json
{
  "source": "00aae050",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae054`](#insn-00aae054)

~~~json
{
  "source": "00aae054",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae058`](#insn-00aae058)

~~~json
{
  "source": "00aae058",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aae184`](#insn-00aae184)

~~~json
{
  "source": "00aae184",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
