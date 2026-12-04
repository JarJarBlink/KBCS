# 00abbab8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abb834`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abb/00abb834.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-393c5c42e108cbacb19ffedee1a22183)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abbab8",
  "name": "_INIT_241",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6c0443e589e7f9bc26cabfe3449bf6e6dc94fecfd60271ec168a927f5cec3108",
  "source_text_sha256": "6c0443e589e7f9bc26cabfe3449bf6e6dc94fecfd60271ec168a927f5cec3108",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abbab8",
        "00abbd77"
      ],
      [
        "00abbe44",
        "00abbe47"
      ]
    ],
    "bytes_sha256": "9030fd19cb230be6ac61c4336d3d86c342e9c13ec1d1d56efed94d41f6b18172",
    "instruction_count": 177,
    "instruction_bytes": 708,
    "body_bytes": 708,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0043bb68](../0043b/0043bb68.md)
- [00c59160](../00c59/00c59160.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

## 関連文字列（未確認候補）

~~~text
"CgkIjM3y_ZQaEAIQAg"
"CgkIjM3y_ZQaEAIQAw"
"CgkIjM3y_ZQaEAIQBA"
"CgkIjM3y_ZQaEAIQBQ"
"CgkIjM3y_ZQaEAIQBg"
"CgkIjM3y_ZQaEAIQBw"
"CgkIjM3y_ZQaEAIQCA"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4947 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_241(void)

{
  long lVar1;
  undefined4 local_118 [2];
  byte local_110;
  char local_10f [8];
  undefined7 uStack_107;
  char cStack_100;
  undefined2 uStack_ff;
  undefined1 uStack_fd;
  undefined4 uStack_fc;
  undefined4 local_f8 [2];
  byte local_f0;
  char local_ef [8];
  undefined7 uStack_e7;
  char cStack_e0;
  undefined2 uStack_df;
  undefined1 uStack_dd;
  undefined4 uStack_dc;
  undefined4 local_d8 [2];
  byte local_d0;
  char local_cf [8];
  undefined7 uStack_c7;
  char cStack_c0;
  undefined2 uStack_bf;
  undefined1 uStack_bd;
  undefined4 uStack_bc;
  undefined4 local_b8 [2];
  byte local_b0;
  char local_af [8];
  undefined7 uStack_a7;
  char cStack_a0;
  undefined2 uStack_9f;
  undefined1 uStack_9d;
  undefined4 uStack_9c;
  undefined4 local_98 [2];
  byte local_90;
  char local_8f [8];
  undefined7 uStack_87;
  char cStack_80;
  undefined2 uStack_7f;
  undefined1 uStack_7d;
  undefined4 uStack_7c;
  undefined4 local_78 [2];
  byte local_70;
  char local_6f [8];
  undefined7 uStack_67;
  char cStack_60;
  undefined2 uStack_5f;
  undefined1 uStack_5d;
  undefined4 uStack_5c;
  undefined4 local_58 [2];
  byte local_50;
  char local_4f [8];
  undefined7 uStack_47;
  char cStack_40;
  undefined2 uStack_3f;
  undefined1 uStack_3d;
  undefined4 uStack_3c;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  uStack_ff = 0x6741;
  local_f8[0] = 1;
  uStack_107 = (undefined7)s_CgkIjM3y_ZQaEAIQAg_002b7fa1._8_8_;
  cStack_100 = SUB81(s_CgkIjM3y_ZQaEAIQAg_002b7fa1._8_8_,7);
  local_10f = (char  [8])s_CgkIjM3y_ZQaEAIQAg_002b7fa1._0_8_;
  uStack_df = 0x4142;
  local_d8[0] = 2;
  uStack_e7 = (undefined7)s_CgkIjM3y_ZQaEAIQBA_002b7fb4._8_8_;
  cStack_e0 = SUB81(s_CgkIjM3y_ZQaEAIQBA_002b7fb4._8_8_,7);
  local_ef = (char  [8])s_CgkIjM3y_ZQaEAIQBA_002b7fb4._0_8_;
                    /* catch() { ... } // from try @ 00abb8bc with catch @ 00abbb38 */
  uStack_bf = 0x6742;
  local_b8[0] = 3;
  uStack_c7 = (undefined7)s_CgkIjM3y_ZQaEAIQBg_002b8da9._8_8_;
  cStack_c0 = SUB81(s_CgkIjM3y_ZQaEAIQBg_002b8da9._8_8_,7);
  local_cf = (char  [8])s_CgkIjM3y_ZQaEAIQBg_002b8da9._0_8_;
  uStack_9f = 0x7741;
  local_98[0] = 4;
  uStack_a7 = (undefined7)s_CgkIjM3y_ZQaEAIQAw_002a2f55._8_8_;
  cStack_a0 = SUB81(s_CgkIjM3y_ZQaEAIQAw_002a2f55._8_8_,7);
  local_af = (char  [8])s_CgkIjM3y_ZQaEAIQAw_002a2f55._0_8_;
  uStack_7f = 0x5142;
  local_78[0] = 5;
  uStack_87 = (undefined7)s_CgkIjM3y_ZQaEAIQBQ_002ac5b8._8_8_;
  cStack_80 = SUB81(s_CgkIjM3y_ZQaEAIQBQ_002ac5b8._8_8_,7);
  local_8f = (char  [8])s_CgkIjM3y_ZQaEAIQBQ_002ac5b8._0_8_;
  uStack_5f = 0x7742;
  local_58[0] = 6;
  uStack_67 = (undefined7)s_CgkIjM3y_ZQaEAIQBw_002a0f50._8_8_;
  cStack_60 = SUB81(s_CgkIjM3y_ZQaEAIQBw_002a0f50._8_8_,7);
  local_6f = (char  [8])s_CgkIjM3y_ZQaEAIQBw_002a0f50._0_8_;
  local_110 = 0x24;
  local_f0 = 0x24;
  local_d0 = 0x24;
  local_b0 = 0x24;
  local_90 = 0x24;
  local_70 = 0x24;
  local_50 = 0x24;
  local_118[0] = 0;
  uStack_fd = 0;
  uStack_dd = 0;
  uStack_bd = 0;
  uStack_9d = 0;
  uStack_7d = 0;
  uStack_5d = 0;
  uStack_3f = 0x4143;
  uStack_47 = (undefined7)s_CgkIjM3y_ZQaEAIQCA_002a3efc._8_8_;
  cStack_40 = SUB81(s_CgkIjM3y_ZQaEAIQCA_002a3efc._8_8_,7);
  local_4f = (char  [8])s_CgkIjM3y_ZQaEAIQCA_002a3efc._0_8_;
  uStack_3d = 0;
  DAT_01125fb0 = 0;
  DAT_01125fa8 = 0;
  DAT_01125fa0 = &DAT_01125fa8;
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_118,local_118);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_f8,local_f8);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_d8,local_d8);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_b8,local_b8);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_98,local_98);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_78,local_78);
  FUN_0043bb68(&DAT_01125fa0,&DAT_01125fa8,local_58,local_58);
  if ((local_50 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_3c,CONCAT13(uStack_3d,CONCAT21(uStack_3f,cStack_40))));
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_5c,CONCAT13(uStack_5d,CONCAT21(uStack_5f,cStack_60))));
  }
  if ((local_90 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_7c,CONCAT13(uStack_7d,CONCAT21(uStack_7f,cStack_80))));
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_9c,CONCAT13(uStack_9d,CONCAT21(uStack_9f,cStack_a0))));
  }
  if ((local_d0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_bc,CONCAT13(uStack_bd,CONCAT21(uStack_bf,cStack_c0))));
  }
  if ((local_f0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_dc,CONCAT13(uStack_dd,CONCAT21(uStack_df,cStack_e0))));
  }
  if ((local_110 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_fc,CONCAT13(uStack_fd,CONCAT21(uStack_ff,cStack_100))));
  }
  __cxa_atexit(FUN_0043b1e0,&DAT_01125fa0,&PTR_LOOP_00c642c0);
  if (*(long *)(lVar1 + 0x28) == local_38) {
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
<a id="insn-00abbab8"></a> `00abbab8` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abbabc"></a> `00abbabc` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abbac0"></a> `00abbac0` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abbac4"></a> `00abbac4` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abbac8"></a> `00abbac8` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00abbacc"></a> `00abbacc` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abbad0"></a> `00abbad0` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00abbad4"></a> `00abbad4` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abbad8"></a> `00abbad8` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abbadc"></a> `00abbadc` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00abbae0"></a> `00abbae0` | `53 33 00 d0` | adrp x19,0x1125000 | `FALL_THROUGH`
<a id="insn-00abbae4"></a> `00abbae4` | `73 82 3e 91` | add x19,x19,#0xfa0 | `FALL_THROUGH`
<a id="insn-00abbae8"></a> `00abbae8` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abbaec"></a> `00abbaec` | `e9 bf ff 90` | adrp x9,0x2b7000 | `FALL_THROUGH`
<a id="insn-00abbaf0"></a> `00abbaf0` | `29 85 3e 91` | add x9,x9,#0xfa1 | `FALL_THROUGH`
<a id="insn-00abbaf4"></a> `00abbaf4` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abbaf8"></a> `00abbaf8` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00abbafc"></a> `00abbafc` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00abbb00"></a> `00abbb00` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abbb04"></a> `00abbb04` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00abbb08"></a> `00abbb08` | `ea bf ff 90` | adrp x10,0x2b7000 | `FALL_THROUGH`
<a id="insn-00abbb0c"></a> `00abbb0c` | `4a d1 3e 91` | add x10,x10,#0xfb4 | `FALL_THROUGH`
<a id="insn-00abbb10"></a> `00abbb10` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00abbb14"></a> `00abbb14` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00abbb18"></a> `00abbb18` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abbb1c"></a> `00abbb1c` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00abbb20"></a> `00abbb20` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00abbb24"></a> `00abbb24` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abbb28"></a> `00abbb28` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00abbb2c"></a> `00abbb2c` | `ea bf ff b0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abbb30"></a> `00abbb30` | `4a a5 36 91` | add x10,x10,#0xda9 | `FALL_THROUGH`
<a id="insn-00abbb34"></a> `00abbb34` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00abbb38"></a> `00abbb38` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abbb3c"></a> `00abbb3c` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00abbb40"></a> `00abbb40` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00abbb44"></a> `00abbb44` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00abbb48"></a> `00abbb48` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00abbb4c"></a> `00abbb4c` | `2a bf ff f0` | adrp x10,0x2a2000 | `FALL_THROUGH`
<a id="insn-00abbb50"></a> `00abbb50` | `4a 55 3d 91` | add x10,x10,#0xf55 | `FALL_THROUGH`
<a id="insn-00abbb54"></a> `00abbb54` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00abbb58"></a> `00abbb58` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abbb5c"></a> `00abbb5c` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00abbb60"></a> `00abbb60` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00abbb64"></a> `00abbb64` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00abbb68"></a> `00abbb68` | `89 bf ff b0` | adrp x9,0x2ac000 | `FALL_THROUGH`
<a id="insn-00abbb6c"></a> `00abbb6c` | `29 e1 16 91` | add x9,x9,#0x5b8 | `FALL_THROUGH`
<a id="insn-00abbb70"></a> `00abbb70` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00abbb74"></a> `00abbb74` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abbb78"></a> `00abbb78` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00abbb7c"></a> `00abbb7c` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00abbb80"></a> `00abbb80` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00abbb84"></a> `00abbb84` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00abbb88"></a> `00abbb88` | `29 bf ff b0` | adrp x9,0x2a0000 | `FALL_THROUGH`
<a id="insn-00abbb8c"></a> `00abbb8c` | `29 41 3d 91` | add x9,x9,#0xf50 | `FALL_THROUGH`
<a id="insn-00abbb90"></a> `00abbb90` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00abbb94"></a> `00abbb94` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abbb98"></a> `00abbb98` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00abbb9c"></a> `00abbb9c` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00abbba0"></a> `00abbba0` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00abbba4"></a> `00abbba4` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00abbba8"></a> `00abbba8` | `49 bf ff 90` | adrp x9,0x2a3000 | `FALL_THROUGH`
<a id="insn-00abbbac"></a> `00abbbac` | `29 f1 3b 91` | add x9,x9,#0xefc | `FALL_THROUGH`
<a id="insn-00abbbb0"></a> `00abbbb0` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00abbbb4"></a> `00abbbb4` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abbbb8"></a> `00abbbb8` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abbbbc"></a> `00abbbbc` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abbbc0"></a> `00abbbc0` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abbbc4"></a> `00abbbc4` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abbbc8"></a> `00abbbc8` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abbbcc"></a> `00abbbcc` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abbbd0"></a> `00abbbd0` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abbbd4"></a> `00abbbd4` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00abbbd8"></a> `00abbbd8` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abbbdc"></a> `00abbbdc` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00abbbe0"></a> `00abbbe0` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00abbbe4"></a> `00abbbe4` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00abbbe8"></a> `00abbbe8` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00abbbec"></a> `00abbbec` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00abbbf0"></a> `00abbbf0` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00abbbf4"></a> `00abbbf4` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00abbbf8"></a> `00abbbf8` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00abbbfc"></a> `00abbbfc` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00abbc00"></a> `00abbc00` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abbc04"></a> `00abbc04` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00abbc08"></a> `00abbc08` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00abbc0c"></a> `00abbc0c` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc10"></a> `00abbc10` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc14"></a> `00abbc14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc18"></a> `00abbc18` | `d4 ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc1c"></a> `00abbc1c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc20"></a> `00abbc20` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abbc24"></a> `00abbc24` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abbc28"></a> `00abbc28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc2c"></a> `00abbc2c` | `cf ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc30"></a> `00abbc30` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc34"></a> `00abbc34` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abbc38"></a> `00abbc38` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abbc3c"></a> `00abbc3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc40"></a> `00abbc40` | `ca ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc44"></a> `00abbc44` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc48"></a> `00abbc48` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abbc4c"></a> `00abbc4c` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abbc50"></a> `00abbc50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc54"></a> `00abbc54` | `c5 ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc58"></a> `00abbc58` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc5c"></a> `00abbc5c` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abbc60"></a> `00abbc60` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abbc64"></a> `00abbc64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc68"></a> `00abbc68` | `c0 ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc6c"></a> `00abbc6c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc70"></a> `00abbc70` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abbc74"></a> `00abbc74` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abbc78"></a> `00abbc78` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc7c"></a> `00abbc7c` | `bb ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc80"></a> `00abbc80` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abbc84"></a> `00abbc84` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abbc88"></a> `00abbc88` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abbc8c"></a> `00abbc8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abbc90"></a> `00abbc90` | `b6 ff e5 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00abbc94"></a> `00abbc94` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abbc98"></a> `00abbc98` | `e8 03 00 37` | tbnz w8,#0x0,0x00abbd14 | `CONDITIONAL_JUMP`
<a id="insn-00abbc9c"></a> `00abbc9c` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abbca0"></a> `00abbca0` | `28 04 00 37` | tbnz w8,#0x0,0x00abbd24 | `CONDITIONAL_JUMP`
<a id="insn-00abbca4"></a> `00abbca4` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abbca8"></a> `00abbca8` | `68 04 00 37` | tbnz w8,#0x0,0x00abbd34 | `CONDITIONAL_JUMP`
<a id="insn-00abbcac"></a> `00abbcac` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abbcb0"></a> `00abbcb0` | `a8 04 00 37` | tbnz w8,#0x0,0x00abbd44 | `CONDITIONAL_JUMP`
<a id="insn-00abbcb4"></a> `00abbcb4` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abbcb8"></a> `00abbcb8` | `e8 04 00 37` | tbnz w8,#0x0,0x00abbd54 | `CONDITIONAL_JUMP`
<a id="insn-00abbcbc"></a> `00abbcbc` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abbcc0"></a> `00abbcc0` | `28 05 00 37` | tbnz w8,#0x0,0x00abbd64 | `CONDITIONAL_JUMP`
<a id="insn-00abbcc4"></a> `00abbcc4` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abbcc8"></a> `00abbcc8` | `68 00 00 36` | tbz w8,#0x0,0x00abbcd4 | `CONDITIONAL_JUMP`
<a id="insn-00abbccc"></a> `00abbccc` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abbcd0"></a> `00abbcd0` | `44 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbcd4"></a> `00abbcd4` | `00 cc ff 90` | adrp x0,0x43b000 | `FALL_THROUGH`
<a id="insn-00abbcd8"></a> `00abbcd8` | `00 80 07 91` | add x0,x0,#0x1e0 | `FALL_THROUGH`
<a id="insn-00abbcdc"></a> `00abbcdc` | `41 33 00 d0` | adrp x1,0x1125000 | `FALL_THROUGH`
<a id="insn-00abbce0"></a> `00abbce0` | `21 80 3e 91` | add x1,x1,#0xfa0 | `FALL_THROUGH`
<a id="insn-00abbce4"></a> `00abbce4` | `42 0d 00 b0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00abbce8"></a> `00abbce8` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00abbcec"></a> `00abbcec` | `1d 75 06 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00abbcf0"></a> `00abbcf0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abbcf4"></a> `00abbcf4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abbcf8"></a> `00abbcf8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abbcfc"></a> `00abbcfc` | `41 0a 00 54` | b.ne 0x00abbe44 | `CONDITIONAL_JUMP`
<a id="insn-00abbd00"></a> `00abbd00` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abbd04"></a> `00abbd04` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abbd08"></a> `00abbd08` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abbd0c"></a> `00abbd0c` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abbd10"></a> `00abbd10` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abbd14"></a> `00abbd14` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00abbd18"></a> `00abbd18` | `32 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd1c"></a> `00abbd1c` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abbd20"></a> `00abbd20` | `28 fc 07 36` | tbz w8,#0x0,0x00abbca4 | `CONDITIONAL_JUMP`
<a id="insn-00abbd24"></a> `00abbd24` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00abbd28"></a> `00abbd28` | `2e 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd2c"></a> `00abbd2c` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abbd30"></a> `00abbd30` | `e8 fb 07 36` | tbz w8,#0x0,0x00abbcac | `CONDITIONAL_JUMP`
<a id="insn-00abbd34"></a> `00abbd34` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00abbd38"></a> `00abbd38` | `2a 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd3c"></a> `00abbd3c` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abbd40"></a> `00abbd40` | `a8 fb 07 36` | tbz w8,#0x0,0x00abbcb4 | `CONDITIONAL_JUMP`
<a id="insn-00abbd44"></a> `00abbd44` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abbd48"></a> `00abbd48` | `26 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd4c"></a> `00abbd4c` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abbd50"></a> `00abbd50` | `68 fb 07 36` | tbz w8,#0x0,0x00abbcbc | `CONDITIONAL_JUMP`
<a id="insn-00abbd54"></a> `00abbd54` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abbd58"></a> `00abbd58` | `22 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd5c"></a> `00abbd5c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abbd60"></a> `00abbd60` | `28 fb 07 36` | tbz w8,#0x0,0x00abbcc4 | `CONDITIONAL_JUMP`
<a id="insn-00abbd64"></a> `00abbd64` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abbd68"></a> `00abbd68` | `1e 75 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abbd6c"></a> `00abbd6c` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abbd70"></a> `00abbd70` | `e8 fa 07 37` | tbnz w8,#0x0,0x00abbccc | `CONDITIONAL_JUMP`
<a id="insn-00abbd74"></a> `00abbd74` | `d8 ff ff 17` | b 0x00abbcd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00abbe44"></a> `00abbe44` | `f3 74 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abbab8`](#insn-00abbab8) 範囲 `[['00abbab8', '00abbb37']]`
  - `FALL_THROUGH` [`00abbb34`](#insn-00abbb34) → [`00abbb38`](#insn-00abbb38)
- ブロック [`00abbb38`](#insn-00abbb38) 範囲 `[['00abbb38', '00abbc9b']]`
  - `CONDITIONAL_JUMP` [`00abbc98`](#insn-00abbc98) → [`00abbd14`](#insn-00abbd14)
  - `FALL_THROUGH` [`00abbc98`](#insn-00abbc98) → [`00abbc9c`](#insn-00abbc9c)
- ブロック [`00abbc9c`](#insn-00abbc9c) 範囲 `[['00abbc9c', '00abbca3']]`
  - `CONDITIONAL_JUMP` [`00abbca0`](#insn-00abbca0) → [`00abbd24`](#insn-00abbd24)
  - `FALL_THROUGH` [`00abbca0`](#insn-00abbca0) → [`00abbca4`](#insn-00abbca4)
- ブロック [`00abbca4`](#insn-00abbca4) 範囲 `[['00abbca4', '00abbcab']]`
  - `CONDITIONAL_JUMP` [`00abbca8`](#insn-00abbca8) → [`00abbd34`](#insn-00abbd34)
  - `FALL_THROUGH` [`00abbca8`](#insn-00abbca8) → [`00abbcac`](#insn-00abbcac)
- ブロック [`00abbcac`](#insn-00abbcac) 範囲 `[['00abbcac', '00abbcb3']]`
  - `CONDITIONAL_JUMP` [`00abbcb0`](#insn-00abbcb0) → [`00abbd44`](#insn-00abbd44)
  - `FALL_THROUGH` [`00abbcb0`](#insn-00abbcb0) → [`00abbcb4`](#insn-00abbcb4)
- ブロック [`00abbcb4`](#insn-00abbcb4) 範囲 `[['00abbcb4', '00abbcbb']]`
  - `CONDITIONAL_JUMP` [`00abbcb8`](#insn-00abbcb8) → [`00abbd54`](#insn-00abbd54)
  - `FALL_THROUGH` [`00abbcb8`](#insn-00abbcb8) → [`00abbcbc`](#insn-00abbcbc)
- ブロック [`00abbcbc`](#insn-00abbcbc) 範囲 `[['00abbcbc', '00abbcc3']]`
  - `CONDITIONAL_JUMP` [`00abbcc0`](#insn-00abbcc0) → [`00abbd64`](#insn-00abbd64)
  - `FALL_THROUGH` [`00abbcc0`](#insn-00abbcc0) → [`00abbcc4`](#insn-00abbcc4)
- ブロック [`00abbcc4`](#insn-00abbcc4) 範囲 `[['00abbcc4', '00abbccb']]`
  - `CONDITIONAL_JUMP` [`00abbcc8`](#insn-00abbcc8) → [`00abbcd4`](#insn-00abbcd4)
  - `FALL_THROUGH` [`00abbcc8`](#insn-00abbcc8) → [`00abbccc`](#insn-00abbccc)
- ブロック [`00abbccc`](#insn-00abbccc) 範囲 `[['00abbccc', '00abbcd3']]`
  - `FALL_THROUGH` [`00abbcd0`](#insn-00abbcd0) → [`00abbcd4`](#insn-00abbcd4)
- ブロック [`00abbcd4`](#insn-00abbcd4) 範囲 `[['00abbcd4', '00abbcff']]`
  - `CONDITIONAL_JUMP` [`00abbcfc`](#insn-00abbcfc) → [`00abbe44`](#insn-00abbe44)
  - `FALL_THROUGH` [`00abbcfc`](#insn-00abbcfc) → [`00abbd00`](#insn-00abbd00)
- ブロック [`00abbd00`](#insn-00abbd00) 範囲 `[['00abbd00', '00abbd13']]`
- ブロック [`00abbd14`](#insn-00abbd14) 範囲 `[['00abbd14', '00abbd23']]`
  - `CONDITIONAL_JUMP` [`00abbd20`](#insn-00abbd20) → [`00abbca4`](#insn-00abbca4)
  - `FALL_THROUGH` [`00abbd20`](#insn-00abbd20) → [`00abbd24`](#insn-00abbd24)
- ブロック [`00abbd24`](#insn-00abbd24) 範囲 `[['00abbd24', '00abbd33']]`
  - `CONDITIONAL_JUMP` [`00abbd30`](#insn-00abbd30) → [`00abbcac`](#insn-00abbcac)
  - `FALL_THROUGH` [`00abbd30`](#insn-00abbd30) → [`00abbd34`](#insn-00abbd34)
- ブロック [`00abbd34`](#insn-00abbd34) 範囲 `[['00abbd34', '00abbd43']]`
  - `CONDITIONAL_JUMP` [`00abbd40`](#insn-00abbd40) → [`00abbcb4`](#insn-00abbcb4)
  - `FALL_THROUGH` [`00abbd40`](#insn-00abbd40) → [`00abbd44`](#insn-00abbd44)
- ブロック [`00abbd44`](#insn-00abbd44) 範囲 `[['00abbd44', '00abbd53']]`
  - `CONDITIONAL_JUMP` [`00abbd50`](#insn-00abbd50) → [`00abbcbc`](#insn-00abbcbc)
  - `FALL_THROUGH` [`00abbd50`](#insn-00abbd50) → [`00abbd54`](#insn-00abbd54)
- ブロック [`00abbd54`](#insn-00abbd54) 範囲 `[['00abbd54', '00abbd63']]`
  - `CONDITIONAL_JUMP` [`00abbd60`](#insn-00abbd60) → [`00abbcc4`](#insn-00abbcc4)
  - `FALL_THROUGH` [`00abbd60`](#insn-00abbd60) → [`00abbd64`](#insn-00abbd64)
- ブロック [`00abbd64`](#insn-00abbd64) 範囲 `[['00abbd64', '00abbd73']]`
  - `CONDITIONAL_JUMP` [`00abbd70`](#insn-00abbd70) → [`00abbccc`](#insn-00abbccc)
  - `FALL_THROUGH` [`00abbd70`](#insn-00abbd70) → [`00abbd74`](#insn-00abbd74)
- ブロック [`00abbd74`](#insn-00abbd74) 範囲 `[['00abbd74', '00abbd77']]`
  - `UNCONDITIONAL_JUMP` [`00abbd74`](#insn-00abbd74) → [`00abbcd4`](#insn-00abbcd4)
- ブロック [`00abbe44`](#insn-00abbe44) 範囲 `[['00abbe44', '00abbe47']]`

## 命令位置別の参照

- [`00abbabc`](#insn-00abbabc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbac0`](#insn-00abbac0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbac4`](#insn-00abbac4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbae8`](#insn-00abbae8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbaf4`](#insn-00abbaf4) → `002b7fa1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbafc`](#insn-00abbafc) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb00`](#insn-00abbb00) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb10`](#insn-00abbb10) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb18`](#insn-00abbb18) → `002b7fb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbb1c`](#insn-00abbb1c) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb24`](#insn-00abbb24) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb34`](#insn-00abbb34) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb38`](#insn-00abbb38) → `002b8da9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbb3c`](#insn-00abbb3c) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb44`](#insn-00abbb44) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb54`](#insn-00abbb54) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb58`](#insn-00abbb58) → `002a2f55`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbb5c`](#insn-00abbb5c) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb64`](#insn-00abbb64) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb70`](#insn-00abbb70) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb74`](#insn-00abbb74) → `002ac5b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbb7c`](#insn-00abbb7c) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb84`](#insn-00abbb84) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb90`](#insn-00abbb90) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbb94`](#insn-00abbb94) → `002a0f50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbb9c`](#insn-00abbb9c) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbba4`](#insn-00abbba4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbb0`](#insn-00abbbb0) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbb4`](#insn-00abbbb4) → `002a3efc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abbbb8`](#insn-00abbbb8) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbbc`](#insn-00abbbbc) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbc0`](#insn-00abbbc0) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbc4`](#insn-00abbbc4) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbc8`](#insn-00abbbc8) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbcc`](#insn-00abbbcc) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbd0`](#insn-00abbbd0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbd8`](#insn-00abbbd8) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbdc`](#insn-00abbbdc) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbe0`](#insn-00abbbe0) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbe4`](#insn-00abbbe4) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbe8`](#insn-00abbbe8) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbec`](#insn-00abbbec) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbf0`](#insn-00abbbf0) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbf4`](#insn-00abbbf4) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbf8`](#insn-00abbbf8) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbbfc`](#insn-00abbbfc) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbc00`](#insn-00abbc00) → `01125fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc04`](#insn-00abbc04) → `01125fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc08`](#insn-00abbc08) → `01125fa0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc08`](#insn-00abbc08) → `01125fa8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc14`](#insn-00abbc14) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc18`](#insn-00abbc18) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc1c`](#insn-00abbc1c) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc28`](#insn-00abbc28) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc2c`](#insn-00abbc2c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc30`](#insn-00abbc30) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc3c`](#insn-00abbc3c) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc40`](#insn-00abbc40) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc44`](#insn-00abbc44) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc50`](#insn-00abbc50) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc54`](#insn-00abbc54) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc58`](#insn-00abbc58) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc64`](#insn-00abbc64) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc68`](#insn-00abbc68) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc6c`](#insn-00abbc6c) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc78`](#insn-00abbc78) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc7c`](#insn-00abbc7c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc80`](#insn-00abbc80) → `01125fa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc8c`](#insn-00abbc8c) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbc90`](#insn-00abbc90) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00abbc94`](#insn-00abbc94) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbc98`](#insn-00abbc98) → [`00abbd14`](#insn-00abbd14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbc9c`](#insn-00abbc9c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbca0`](#insn-00abbca0) → [`00abbd24`](#insn-00abbd24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbca4`](#insn-00abbca4) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbca8`](#insn-00abbca8) → [`00abbd34`](#insn-00abbd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcac`](#insn-00abbcac) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcb0`](#insn-00abbcb0) → [`00abbd44`](#insn-00abbd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcb4`](#insn-00abbcb4) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcb8`](#insn-00abbcb8) → [`00abbd54`](#insn-00abbd54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcbc`](#insn-00abbcbc) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcc0`](#insn-00abbcc0) → [`00abbd64`](#insn-00abbd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcc4`](#insn-00abbcc4) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcc8`](#insn-00abbcc8) → [`00abbcd4`](#insn-00abbcd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbccc`](#insn-00abbccc) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcd0`](#insn-00abbcd0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbcd8`](#insn-00abbcd8) → [`0043b1e0`](../0043b/0043b1e0.md) · `PARAM` · `ANALYSIS` · 関数 `0043b1e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbce0`](#insn-00abbce0) → `01125fa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abbce8`](#insn-00abbce8) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abbcec`](#insn-00abbcec) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00abbcf4`](#insn-00abbcf4) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbcfc`](#insn-00abbcfc) → [`00abbe44`](#insn-00abbe44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd00`](#insn-00abbd00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd04`](#insn-00abbd04) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd08`](#insn-00abbd08) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd14`](#insn-00abbd14) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd18`](#insn-00abbd18) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd1c`](#insn-00abbd1c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd20`](#insn-00abbd20) → [`00abbca4`](#insn-00abbca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd24`](#insn-00abbd24) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd28`](#insn-00abbd28) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd2c`](#insn-00abbd2c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd30`](#insn-00abbd30) → [`00abbcac`](#insn-00abbcac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd34`](#insn-00abbd34) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd38`](#insn-00abbd38) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd3c`](#insn-00abbd3c) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd40`](#insn-00abbd40) → [`00abbcb4`](#insn-00abbcb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd44`](#insn-00abbd44) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd48`](#insn-00abbd48) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd4c`](#insn-00abbd4c) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd50`](#insn-00abbd50) → [`00abbcbc`](#insn-00abbcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd54`](#insn-00abbd54) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd58`](#insn-00abbd58) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd5c`](#insn-00abbd5c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd60`](#insn-00abbd60) → [`00abbcc4`](#insn-00abbcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd64`](#insn-00abbd64) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd68`](#insn-00abbd68) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abbd6c`](#insn-00abbd6c) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd70`](#insn-00abbd70) → [`00abbccc`](#insn-00abbccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbd74`](#insn-00abbd74) → [`00abbcd4`](#insn-00abbcd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abbe44`](#insn-00abbe44) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abbabc`](#insn-00abbabc)

~~~json
{
  "source": "00abbabc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbac0`](#insn-00abbac0)

~~~json
{
  "source": "00abbac0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbac4`](#insn-00abbac4)

~~~json
{
  "source": "00abbac4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbae8`](#insn-00abbae8)

~~~json
{
  "source": "00abbae8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbaf4`](#insn-00abbaf4)

~~~json
{
  "source": "00abbaf4",
  "target": "002b7fa1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7fa1",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951416700",
  "capture_start": "002b7fa1",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbafc`](#insn-00abbafc)

~~~json
{
  "source": "00abbafc",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb00`](#insn-00abbb00)

~~~json
{
  "source": "00abbb00",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb10`](#insn-00abbb10)

~~~json
{
  "source": "00abbb10",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb18`](#insn-00abbb18)

~~~json
{
  "source": "00abbb18",
  "target": "002b7fb4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7fb4",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951424100",
  "capture_start": "002b7fb4",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbb1c`](#insn-00abbb1c)

~~~json
{
  "source": "00abbb1c",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb24`](#insn-00abbb24)

~~~json
{
  "source": "00abbb24",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb34`](#insn-00abbb34)

~~~json
{
  "source": "00abbb34",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb38`](#insn-00abbb38)

~~~json
{
  "source": "00abbb38",
  "target": "002b8da9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8da9",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951426700",
  "capture_start": "002b8da9",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbb3c`](#insn-00abbb3c)

~~~json
{
  "source": "00abbb3c",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb44`](#insn-00abbb44)

~~~json
{
  "source": "00abbb44",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb54`](#insn-00abbb54)

~~~json
{
  "source": "00abbb54",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb58`](#insn-00abbb58)

~~~json
{
  "source": "00abbb58",
  "target": "002a2f55",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2f55",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951417700",
  "capture_start": "002a2f55",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbb5c`](#insn-00abbb5c)

~~~json
{
  "source": "00abbb5c",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb64`](#insn-00abbb64)

~~~json
{
  "source": "00abbb64",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb70`](#insn-00abbb70)

~~~json
{
  "source": "00abbb70",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb74`](#insn-00abbb74)

~~~json
{
  "source": "00abbb74",
  "target": "002ac5b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac5b8",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951425100",
  "capture_start": "002ac5b8",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbb7c`](#insn-00abbb7c)

~~~json
{
  "source": "00abbb7c",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb84`](#insn-00abbb84)

~~~json
{
  "source": "00abbb84",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb90`](#insn-00abbb90)

~~~json
{
  "source": "00abbb90",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbb94`](#insn-00abbb94)

~~~json
{
  "source": "00abbb94",
  "target": "002a0f50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0f50",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951427700",
  "capture_start": "002a0f50",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbb9c`](#insn-00abbb9c)

~~~json
{
  "source": "00abbb9c",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbba4`](#insn-00abbba4)

~~~json
{
  "source": "00abbba4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbb0`](#insn-00abbbb0)

~~~json
{
  "source": "00abbbb0",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbb4`](#insn-00abbbb4)

~~~json
{
  "source": "00abbbb4",
  "target": "002a3efc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3efc",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951434100",
  "capture_start": "002a3efc",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abbbb8`](#insn-00abbbb8)

~~~json
{
  "source": "00abbbb8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbbc`](#insn-00abbbbc)

~~~json
{
  "source": "00abbbbc",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbc0`](#insn-00abbbc0)

~~~json
{
  "source": "00abbbc0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbc4`](#insn-00abbbc4)

~~~json
{
  "source": "00abbbc4",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbc8`](#insn-00abbbc8)

~~~json
{
  "source": "00abbbc8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbcc`](#insn-00abbbcc)

~~~json
{
  "source": "00abbbcc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbd0`](#insn-00abbbd0)

~~~json
{
  "source": "00abbbd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbd8`](#insn-00abbbd8)

~~~json
{
  "source": "00abbbd8",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbdc`](#insn-00abbbdc)

~~~json
{
  "source": "00abbbdc",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbe0`](#insn-00abbbe0)

~~~json
{
  "source": "00abbbe0",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbe4`](#insn-00abbbe4)

~~~json
{
  "source": "00abbbe4",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbe8`](#insn-00abbbe8)

~~~json
{
  "source": "00abbbe8",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbec`](#insn-00abbbec)

~~~json
{
  "source": "00abbbec",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbf0`](#insn-00abbbf0)

~~~json
{
  "source": "00abbbf0",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbf4`](#insn-00abbbf4)

~~~json
{
  "source": "00abbbf4",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbf8`](#insn-00abbbf8)

~~~json
{
  "source": "00abbbf8",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbbfc`](#insn-00abbbfc)

~~~json
{
  "source": "00abbbfc",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbc00`](#insn-00abbc00)

~~~json
{
  "source": "00abbc00",
  "target": "01125fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc04`](#insn-00abbc04)

~~~json
{
  "source": "00abbc04",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc08`](#insn-00abbc08)

~~~json
{
  "source": "00abbc08",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc08`](#insn-00abbc08)

~~~json
{
  "source": "00abbc08",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc14`](#insn-00abbc14)

~~~json
{
  "source": "00abbc14",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc18`](#insn-00abbc18)

~~~json
{
  "source": "00abbc18",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc1c`](#insn-00abbc1c)

~~~json
{
  "source": "00abbc1c",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc28`](#insn-00abbc28)

~~~json
{
  "source": "00abbc28",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc2c`](#insn-00abbc2c)

~~~json
{
  "source": "00abbc2c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc30`](#insn-00abbc30)

~~~json
{
  "source": "00abbc30",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc3c`](#insn-00abbc3c)

~~~json
{
  "source": "00abbc3c",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc40`](#insn-00abbc40)

~~~json
{
  "source": "00abbc40",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc44`](#insn-00abbc44)

~~~json
{
  "source": "00abbc44",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc50`](#insn-00abbc50)

~~~json
{
  "source": "00abbc50",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc54`](#insn-00abbc54)

~~~json
{
  "source": "00abbc54",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc58`](#insn-00abbc58)

~~~json
{
  "source": "00abbc58",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc64`](#insn-00abbc64)

~~~json
{
  "source": "00abbc64",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc68`](#insn-00abbc68)

~~~json
{
  "source": "00abbc68",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc6c`](#insn-00abbc6c)

~~~json
{
  "source": "00abbc6c",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc78`](#insn-00abbc78)

~~~json
{
  "source": "00abbc78",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc7c`](#insn-00abbc7c)

~~~json
{
  "source": "00abbc7c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc80`](#insn-00abbc80)

~~~json
{
  "source": "00abbc80",
  "target": "01125fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc8c`](#insn-00abbc8c)

~~~json
{
  "source": "00abbc8c",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbc90`](#insn-00abbc90)

~~~json
{
  "source": "00abbc90",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbc94`](#insn-00abbc94)

~~~json
{
  "source": "00abbc94",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbc98`](#insn-00abbc98)

~~~json
{
  "source": "00abbc98",
  "target": "00abbd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbc9c`](#insn-00abbc9c)

~~~json
{
  "source": "00abbc9c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbca0`](#insn-00abbca0)

~~~json
{
  "source": "00abbca0",
  "target": "00abbd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbca4`](#insn-00abbca4)

~~~json
{
  "source": "00abbca4",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbca8`](#insn-00abbca8)

~~~json
{
  "source": "00abbca8",
  "target": "00abbd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcac`](#insn-00abbcac)

~~~json
{
  "source": "00abbcac",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcb0`](#insn-00abbcb0)

~~~json
{
  "source": "00abbcb0",
  "target": "00abbd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcb4`](#insn-00abbcb4)

~~~json
{
  "source": "00abbcb4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcb8`](#insn-00abbcb8)

~~~json
{
  "source": "00abbcb8",
  "target": "00abbd54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcbc`](#insn-00abbcbc)

~~~json
{
  "source": "00abbcbc",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcc0`](#insn-00abbcc0)

~~~json
{
  "source": "00abbcc0",
  "target": "00abbd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcc4`](#insn-00abbcc4)

~~~json
{
  "source": "00abbcc4",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcc8`](#insn-00abbcc8)

~~~json
{
  "source": "00abbcc8",
  "target": "00abbcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbccc`](#insn-00abbccc)

~~~json
{
  "source": "00abbccc",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcd0`](#insn-00abbcd0)

~~~json
{
  "source": "00abbcd0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbcd8`](#insn-00abbcd8)

~~~json
{
  "source": "00abbcd8",
  "target": "0043b1e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbce0`](#insn-00abbce0)

~~~json
{
  "source": "00abbce0",
  "target": "01125fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abbce8`](#insn-00abbce8)

~~~json
{
  "source": "00abbce8",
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
- 参照命令 [`00abbcec`](#insn-00abbcec)

~~~json
{
  "source": "00abbcec",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbcf4`](#insn-00abbcf4)

~~~json
{
  "source": "00abbcf4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbcfc`](#insn-00abbcfc)

~~~json
{
  "source": "00abbcfc",
  "target": "00abbe44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd00`](#insn-00abbd00)

~~~json
{
  "source": "00abbd00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd04`](#insn-00abbd04)

~~~json
{
  "source": "00abbd04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd08`](#insn-00abbd08)

~~~json
{
  "source": "00abbd08",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd14`](#insn-00abbd14)

~~~json
{
  "source": "00abbd14",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd18`](#insn-00abbd18)

~~~json
{
  "source": "00abbd18",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd1c`](#insn-00abbd1c)

~~~json
{
  "source": "00abbd1c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd20`](#insn-00abbd20)

~~~json
{
  "source": "00abbd20",
  "target": "00abbca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd24`](#insn-00abbd24)

~~~json
{
  "source": "00abbd24",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd28`](#insn-00abbd28)

~~~json
{
  "source": "00abbd28",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd2c`](#insn-00abbd2c)

~~~json
{
  "source": "00abbd2c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd30`](#insn-00abbd30)

~~~json
{
  "source": "00abbd30",
  "target": "00abbcac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd34`](#insn-00abbd34)

~~~json
{
  "source": "00abbd34",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd38`](#insn-00abbd38)

~~~json
{
  "source": "00abbd38",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd3c`](#insn-00abbd3c)

~~~json
{
  "source": "00abbd3c",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd40`](#insn-00abbd40)

~~~json
{
  "source": "00abbd40",
  "target": "00abbcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd44`](#insn-00abbd44)

~~~json
{
  "source": "00abbd44",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd48`](#insn-00abbd48)

~~~json
{
  "source": "00abbd48",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd4c`](#insn-00abbd4c)

~~~json
{
  "source": "00abbd4c",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd50`](#insn-00abbd50)

~~~json
{
  "source": "00abbd50",
  "target": "00abbcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd54`](#insn-00abbd54)

~~~json
{
  "source": "00abbd54",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd58`](#insn-00abbd58)

~~~json
{
  "source": "00abbd58",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd5c`](#insn-00abbd5c)

~~~json
{
  "source": "00abbd5c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd60`](#insn-00abbd60)

~~~json
{
  "source": "00abbd60",
  "target": "00abbcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd64`](#insn-00abbd64)

~~~json
{
  "source": "00abbd64",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd68`](#insn-00abbd68)

~~~json
{
  "source": "00abbd68",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abbd6c`](#insn-00abbd6c)

~~~json
{
  "source": "00abbd6c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd70`](#insn-00abbd70)

~~~json
{
  "source": "00abbd70",
  "target": "00abbccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbd74`](#insn-00abbd74)

~~~json
{
  "source": "00abbd74",
  "target": "00abbcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abbe44`](#insn-00abbe44)

~~~json
{
  "source": "00abbe44",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
