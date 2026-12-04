# 00a9cfbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a9cd38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9c/00a9cd38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0063.md#compare-318579fbe70579164b2235e819adc98c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a9cfbc",
  "name": "_INIT_232",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "11b4202dd4fe8c49168fc975bb3ec96bb8168d28db19da9bf0ea8171303d6bb9",
  "source_text_sha256": "11b4202dd4fe8c49168fc975bb3ec96bb8168d28db19da9bf0ea8171303d6bb9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a9cfbc",
        "00a9d27b"
      ],
      [
        "00a9d348",
        "00a9d34b"
      ]
    ],
    "bytes_sha256": "5eb49ac02cf0abcd4307956c24652f7136055cbba211c1b7a910a17c7ff82d5b",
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

## 疑似コード / UTF-8 4860 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_232(void)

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
  DAT_01125470 = 0;
  DAT_01125468 = 0;
  DAT_01125460 = &DAT_01125468;
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_118,local_118);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_f8,local_f8);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_d8,local_d8);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_b8,local_b8);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_98,local_98);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_78,local_78);
  FUN_0043bb68(&DAT_01125460,&DAT_01125468,local_58,local_58);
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
  __cxa_atexit(FUN_0043b1e0,&DAT_01125460,&PTR_LOOP_00c642c0);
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
<a id="insn-00a9cfbc"></a> `00a9cfbc` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00a9cfc0"></a> `00a9cfc0` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9cfc4"></a> `00a9cfc4` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00a9cfc8"></a> `00a9cfc8` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00a9cfcc"></a> `00a9cfcc` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00a9cfd0"></a> `00a9cfd0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00a9cfd4"></a> `00a9cfd4` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00a9cfd8"></a> `00a9cfd8` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00a9cfdc"></a> `00a9cfdc` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9cfe0"></a> `00a9cfe0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00a9cfe4"></a> `00a9cfe4` | `53 34 00 b0` | adrp x19,0x1125000 | `FALL_THROUGH`
<a id="insn-00a9cfe8"></a> `00a9cfe8` | `73 82 11 91` | add x19,x19,#0x460 | `FALL_THROUGH`
<a id="insn-00a9cfec"></a> `00a9cfec` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9cff0"></a> `00a9cff0` | `c9 c0 ff f0` | adrp x9,0x2b7000 | `FALL_THROUGH`
<a id="insn-00a9cff4"></a> `00a9cff4` | `29 85 3e 91` | add x9,x9,#0xfa1 | `FALL_THROUGH`
<a id="insn-00a9cff8"></a> `00a9cff8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00a9cffc"></a> `00a9cffc` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00a9d000"></a> `00a9d000` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00a9d004"></a> `00a9d004` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00a9d008"></a> `00a9d008` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00a9d00c"></a> `00a9d00c` | `ca c0 ff d0` | adrp x10,0x2b7000 | `FALL_THROUGH`
<a id="insn-00a9d010"></a> `00a9d010` | `4a d1 3e 91` | add x10,x10,#0xfb4 | `FALL_THROUGH`
<a id="insn-00a9d014"></a> `00a9d014` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00a9d018"></a> `00a9d018` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00a9d01c"></a> `00a9d01c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00a9d020"></a> `00a9d020` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00a9d024"></a> `00a9d024` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00a9d028"></a> `00a9d028` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00a9d02c"></a> `00a9d02c` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00a9d030"></a> `00a9d030` | `ca c0 ff f0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00a9d034"></a> `00a9d034` | `4a a5 36 91` | add x10,x10,#0xda9 | `FALL_THROUGH`
<a id="insn-00a9d038"></a> `00a9d038` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00a9d03c"></a> `00a9d03c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00a9d040"></a> `00a9d040` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00a9d044"></a> `00a9d044` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00a9d048"></a> `00a9d048` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00a9d04c"></a> `00a9d04c` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00a9d050"></a> `00a9d050` | `2a c0 ff b0` | adrp x10,0x2a2000 | `FALL_THROUGH`
<a id="insn-00a9d054"></a> `00a9d054` | `4a 55 3d 91` | add x10,x10,#0xf55 | `FALL_THROUGH`
<a id="insn-00a9d058"></a> `00a9d058` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00a9d05c"></a> `00a9d05c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00a9d060"></a> `00a9d060` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00a9d064"></a> `00a9d064` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00a9d068"></a> `00a9d068` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00a9d06c"></a> `00a9d06c` | `69 c0 ff f0` | adrp x9,0x2ac000 | `FALL_THROUGH`
<a id="insn-00a9d070"></a> `00a9d070` | `29 e1 16 91` | add x9,x9,#0x5b8 | `FALL_THROUGH`
<a id="insn-00a9d074"></a> `00a9d074` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00a9d078"></a> `00a9d078` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00a9d07c"></a> `00a9d07c` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00a9d080"></a> `00a9d080` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00a9d084"></a> `00a9d084` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00a9d088"></a> `00a9d088` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00a9d08c"></a> `00a9d08c` | `09 c0 ff f0` | adrp x9,0x2a0000 | `FALL_THROUGH`
<a id="insn-00a9d090"></a> `00a9d090` | `29 41 3d 91` | add x9,x9,#0xf50 | `FALL_THROUGH`
<a id="insn-00a9d094"></a> `00a9d094` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00a9d098"></a> `00a9d098` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00a9d09c"></a> `00a9d09c` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00a9d0a0"></a> `00a9d0a0` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00a9d0a4"></a> `00a9d0a4` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00a9d0a8"></a> `00a9d0a8` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00a9d0ac"></a> `00a9d0ac` | `29 c0 ff d0` | adrp x9,0x2a3000 | `FALL_THROUGH`
<a id="insn-00a9d0b0"></a> `00a9d0b0` | `29 f1 3b 91` | add x9,x9,#0xefc | `FALL_THROUGH`
<a id="insn-00a9d0b4"></a> `00a9d0b4` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00a9d0b8"></a> `00a9d0b8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00a9d0bc"></a> `00a9d0bc` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a9d0c0"></a> `00a9d0c0` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a9d0c4"></a> `00a9d0c4` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9d0c8"></a> `00a9d0c8` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a9d0cc"></a> `00a9d0cc` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00a9d0d0"></a> `00a9d0d0` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00a9d0d4"></a> `00a9d0d4` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9d0d8"></a> `00a9d0d8` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00a9d0dc"></a> `00a9d0dc` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a9d0e0"></a> `00a9d0e0` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00a9d0e4"></a> `00a9d0e4` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00a9d0e8"></a> `00a9d0e8` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00a9d0ec"></a> `00a9d0ec` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00a9d0f0"></a> `00a9d0f0` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00a9d0f4"></a> `00a9d0f4` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00a9d0f8"></a> `00a9d0f8` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00a9d0fc"></a> `00a9d0fc` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00a9d100"></a> `00a9d100` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00a9d104"></a> `00a9d104` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00a9d108"></a> `00a9d108` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00a9d10c"></a> `00a9d10c` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00a9d110"></a> `00a9d110` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d114"></a> `00a9d114` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d118"></a> `00a9d118` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d11c"></a> `00a9d11c` | `93 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d120"></a> `00a9d120` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d124"></a> `00a9d124` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00a9d128"></a> `00a9d128` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00a9d12c"></a> `00a9d12c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d130"></a> `00a9d130` | `8e 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d134"></a> `00a9d134` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d138"></a> `00a9d138` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00a9d13c"></a> `00a9d13c` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00a9d140"></a> `00a9d140` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d144"></a> `00a9d144` | `89 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d148"></a> `00a9d148` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d14c"></a> `00a9d14c` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00a9d150"></a> `00a9d150` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00a9d154"></a> `00a9d154` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d158"></a> `00a9d158` | `84 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d15c"></a> `00a9d15c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d160"></a> `00a9d160` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00a9d164"></a> `00a9d164` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00a9d168"></a> `00a9d168` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d16c"></a> `00a9d16c` | `7f 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d170"></a> `00a9d170` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d174"></a> `00a9d174` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00a9d178"></a> `00a9d178` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00a9d17c"></a> `00a9d17c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d180"></a> `00a9d180` | `7a 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d184"></a> `00a9d184` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9d188"></a> `00a9d188` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00a9d18c"></a> `00a9d18c` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00a9d190"></a> `00a9d190` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9d194"></a> `00a9d194` | `75 7a e6 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d198"></a> `00a9d198` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9d19c"></a> `00a9d19c` | `e8 03 00 37` | tbnz w8,#0x0,0x00a9d218 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1a0"></a> `00a9d1a0` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00a9d1a4"></a> `00a9d1a4` | `28 04 00 37` | tbnz w8,#0x0,0x00a9d228 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1a8"></a> `00a9d1a8` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00a9d1ac"></a> `00a9d1ac` | `68 04 00 37` | tbnz w8,#0x0,0x00a9d238 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1b0"></a> `00a9d1b0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a9d1b4"></a> `00a9d1b4` | `a8 04 00 37` | tbnz w8,#0x0,0x00a9d248 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1b8"></a> `00a9d1b8` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9d1bc"></a> `00a9d1bc` | `e8 04 00 37` | tbnz w8,#0x0,0x00a9d258 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1c0"></a> `00a9d1c0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a9d1c4"></a> `00a9d1c4` | `28 05 00 37` | tbnz w8,#0x0,0x00a9d268 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1c8"></a> `00a9d1c8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a9d1cc"></a> `00a9d1cc` | `68 00 00 36` | tbz w8,#0x0,0x00a9d1d8 | `CONDITIONAL_JUMP`
<a id="insn-00a9d1d0"></a> `00a9d1d0` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a9d1d4"></a> `00a9d1d4` | `03 f0 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d1d8"></a> `00a9d1d8` | `e0 cc ff d0` | adrp x0,0x43b000 | `FALL_THROUGH`
<a id="insn-00a9d1dc"></a> `00a9d1dc` | `00 80 07 91` | add x0,x0,#0x1e0 | `FALL_THROUGH`
<a id="insn-00a9d1e0"></a> `00a9d1e0` | `41 34 00 90` | adrp x1,0x1125000 | `FALL_THROUGH`
<a id="insn-00a9d1e4"></a> `00a9d1e4` | `21 80 11 91` | add x1,x1,#0x460 | `FALL_THROUGH`
<a id="insn-00a9d1e8"></a> `00a9d1e8` | `22 0e 00 f0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-00a9d1ec"></a> `00a9d1ec` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-00a9d1f0"></a> `00a9d1f0` | `dc ef 06 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d1f4"></a> `00a9d1f4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9d1f8"></a> `00a9d1f8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9d1fc"></a> `00a9d1fc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9d200"></a> `00a9d200` | `41 0a 00 54` | b.ne 0x00a9d348 | `CONDITIONAL_JUMP`
<a id="insn-00a9d204"></a> `00a9d204` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00a9d208"></a> `00a9d208` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00a9d20c"></a> `00a9d20c` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9d210"></a> `00a9d210` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00a9d214"></a> `00a9d214` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a9d218"></a> `00a9d218` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00a9d21c"></a> `00a9d21c` | `f1 ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d220"></a> `00a9d220` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00a9d224"></a> `00a9d224` | `28 fc 07 36` | tbz w8,#0x0,0x00a9d1a8 | `CONDITIONAL_JUMP`
<a id="insn-00a9d228"></a> `00a9d228` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00a9d22c"></a> `00a9d22c` | `ed ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d230"></a> `00a9d230` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00a9d234"></a> `00a9d234` | `e8 fb 07 36` | tbz w8,#0x0,0x00a9d1b0 | `CONDITIONAL_JUMP`
<a id="insn-00a9d238"></a> `00a9d238` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00a9d23c"></a> `00a9d23c` | `e9 ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d240"></a> `00a9d240` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a9d244"></a> `00a9d244` | `a8 fb 07 36` | tbz w8,#0x0,0x00a9d1b8 | `CONDITIONAL_JUMP`
<a id="insn-00a9d248"></a> `00a9d248` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00a9d24c"></a> `00a9d24c` | `e5 ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d250"></a> `00a9d250` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9d254"></a> `00a9d254` | `68 fb 07 36` | tbz w8,#0x0,0x00a9d1c0 | `CONDITIONAL_JUMP`
<a id="insn-00a9d258"></a> `00a9d258` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00a9d25c"></a> `00a9d25c` | `e1 ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d260"></a> `00a9d260` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a9d264"></a> `00a9d264` | `28 fb 07 36` | tbz w8,#0x0,0x00a9d1c8 | `CONDITIONAL_JUMP`
<a id="insn-00a9d268"></a> `00a9d268` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00a9d26c"></a> `00a9d26c` | `dd ef 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d270"></a> `00a9d270` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a9d274"></a> `00a9d274` | `e8 fa 07 37` | tbnz w8,#0x0,0x00a9d1d0 | `CONDITIONAL_JUMP`
<a id="insn-00a9d278"></a> `00a9d278` | `d8 ff ff 17` | b 0x00a9d1d8 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9d348"></a> `00a9d348` | `b2 ef 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a9cfbc`](#insn-00a9cfbc) 範囲 `[['00a9cfbc', '00a9d19f']]`
  - `CONDITIONAL_JUMP` [`00a9d19c`](#insn-00a9d19c) → [`00a9d218`](#insn-00a9d218)
  - `FALL_THROUGH` [`00a9d19c`](#insn-00a9d19c) → [`00a9d1a0`](#insn-00a9d1a0)
- ブロック [`00a9d1a0`](#insn-00a9d1a0) 範囲 `[['00a9d1a0', '00a9d1a7']]`
  - `CONDITIONAL_JUMP` [`00a9d1a4`](#insn-00a9d1a4) → [`00a9d228`](#insn-00a9d228)
  - `FALL_THROUGH` [`00a9d1a4`](#insn-00a9d1a4) → [`00a9d1a8`](#insn-00a9d1a8)
- ブロック [`00a9d1a8`](#insn-00a9d1a8) 範囲 `[['00a9d1a8', '00a9d1af']]`
  - `CONDITIONAL_JUMP` [`00a9d1ac`](#insn-00a9d1ac) → [`00a9d238`](#insn-00a9d238)
  - `FALL_THROUGH` [`00a9d1ac`](#insn-00a9d1ac) → [`00a9d1b0`](#insn-00a9d1b0)
- ブロック [`00a9d1b0`](#insn-00a9d1b0) 範囲 `[['00a9d1b0', '00a9d1b7']]`
  - `CONDITIONAL_JUMP` [`00a9d1b4`](#insn-00a9d1b4) → [`00a9d248`](#insn-00a9d248)
  - `FALL_THROUGH` [`00a9d1b4`](#insn-00a9d1b4) → [`00a9d1b8`](#insn-00a9d1b8)
- ブロック [`00a9d1b8`](#insn-00a9d1b8) 範囲 `[['00a9d1b8', '00a9d1bf']]`
  - `CONDITIONAL_JUMP` [`00a9d1bc`](#insn-00a9d1bc) → [`00a9d258`](#insn-00a9d258)
  - `FALL_THROUGH` [`00a9d1bc`](#insn-00a9d1bc) → [`00a9d1c0`](#insn-00a9d1c0)
- ブロック [`00a9d1c0`](#insn-00a9d1c0) 範囲 `[['00a9d1c0', '00a9d1c7']]`
  - `CONDITIONAL_JUMP` [`00a9d1c4`](#insn-00a9d1c4) → [`00a9d268`](#insn-00a9d268)
  - `FALL_THROUGH` [`00a9d1c4`](#insn-00a9d1c4) → [`00a9d1c8`](#insn-00a9d1c8)
- ブロック [`00a9d1c8`](#insn-00a9d1c8) 範囲 `[['00a9d1c8', '00a9d1cf']]`
  - `CONDITIONAL_JUMP` [`00a9d1cc`](#insn-00a9d1cc) → [`00a9d1d8`](#insn-00a9d1d8)
  - `FALL_THROUGH` [`00a9d1cc`](#insn-00a9d1cc) → [`00a9d1d0`](#insn-00a9d1d0)
- ブロック [`00a9d1d0`](#insn-00a9d1d0) 範囲 `[['00a9d1d0', '00a9d1d7']]`
  - `FALL_THROUGH` [`00a9d1d4`](#insn-00a9d1d4) → [`00a9d1d8`](#insn-00a9d1d8)
- ブロック [`00a9d1d8`](#insn-00a9d1d8) 範囲 `[['00a9d1d8', '00a9d203']]`
  - `CONDITIONAL_JUMP` [`00a9d200`](#insn-00a9d200) → [`00a9d348`](#insn-00a9d348)
  - `FALL_THROUGH` [`00a9d200`](#insn-00a9d200) → [`00a9d204`](#insn-00a9d204)
- ブロック [`00a9d204`](#insn-00a9d204) 範囲 `[['00a9d204', '00a9d217']]`
- ブロック [`00a9d218`](#insn-00a9d218) 範囲 `[['00a9d218', '00a9d227']]`
  - `CONDITIONAL_JUMP` [`00a9d224`](#insn-00a9d224) → [`00a9d1a8`](#insn-00a9d1a8)
  - `FALL_THROUGH` [`00a9d224`](#insn-00a9d224) → [`00a9d228`](#insn-00a9d228)
- ブロック [`00a9d228`](#insn-00a9d228) 範囲 `[['00a9d228', '00a9d237']]`
  - `CONDITIONAL_JUMP` [`00a9d234`](#insn-00a9d234) → [`00a9d1b0`](#insn-00a9d1b0)
  - `FALL_THROUGH` [`00a9d234`](#insn-00a9d234) → [`00a9d238`](#insn-00a9d238)
- ブロック [`00a9d238`](#insn-00a9d238) 範囲 `[['00a9d238', '00a9d247']]`
  - `CONDITIONAL_JUMP` [`00a9d244`](#insn-00a9d244) → [`00a9d1b8`](#insn-00a9d1b8)
  - `FALL_THROUGH` [`00a9d244`](#insn-00a9d244) → [`00a9d248`](#insn-00a9d248)
- ブロック [`00a9d248`](#insn-00a9d248) 範囲 `[['00a9d248', '00a9d257']]`
  - `CONDITIONAL_JUMP` [`00a9d254`](#insn-00a9d254) → [`00a9d1c0`](#insn-00a9d1c0)
  - `FALL_THROUGH` [`00a9d254`](#insn-00a9d254) → [`00a9d258`](#insn-00a9d258)
- ブロック [`00a9d258`](#insn-00a9d258) 範囲 `[['00a9d258', '00a9d267']]`
  - `CONDITIONAL_JUMP` [`00a9d264`](#insn-00a9d264) → [`00a9d1c8`](#insn-00a9d1c8)
  - `FALL_THROUGH` [`00a9d264`](#insn-00a9d264) → [`00a9d268`](#insn-00a9d268)
- ブロック [`00a9d268`](#insn-00a9d268) 範囲 `[['00a9d268', '00a9d277']]`
  - `CONDITIONAL_JUMP` [`00a9d274`](#insn-00a9d274) → [`00a9d1d0`](#insn-00a9d1d0)
  - `FALL_THROUGH` [`00a9d274`](#insn-00a9d274) → [`00a9d278`](#insn-00a9d278)
- ブロック [`00a9d278`](#insn-00a9d278) 範囲 `[['00a9d278', '00a9d27b']]`
  - `UNCONDITIONAL_JUMP` [`00a9d278`](#insn-00a9d278) → [`00a9d1d8`](#insn-00a9d1d8)
- ブロック [`00a9d348`](#insn-00a9d348) 範囲 `[['00a9d348', '00a9d34b']]`

## 命令位置別の参照

- [`00a9cfc0`](#insn-00a9cfc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfc4`](#insn-00a9cfc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfc8`](#insn-00a9cfc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfec`](#insn-00a9cfec) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cff8`](#insn-00a9cff8) → `002b7fa1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d000`](#insn-00a9d000) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d004`](#insn-00a9d004) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d014`](#insn-00a9d014) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d01c`](#insn-00a9d01c) → `002b7fb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d020`](#insn-00a9d020) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d028`](#insn-00a9d028) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d038`](#insn-00a9d038) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d03c`](#insn-00a9d03c) → `002b8da9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d040`](#insn-00a9d040) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d048`](#insn-00a9d048) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d058`](#insn-00a9d058) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d05c`](#insn-00a9d05c) → `002a2f55`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d060`](#insn-00a9d060) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d068`](#insn-00a9d068) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d074`](#insn-00a9d074) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d078`](#insn-00a9d078) → `002ac5b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d080`](#insn-00a9d080) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d088`](#insn-00a9d088) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d094`](#insn-00a9d094) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d098`](#insn-00a9d098) → `002a0f50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d0a0`](#insn-00a9d0a0) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0a8`](#insn-00a9d0a8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0b4`](#insn-00a9d0b4) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0b8`](#insn-00a9d0b8) → `002a3efc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9d0bc`](#insn-00a9d0bc) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0c0`](#insn-00a9d0c0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0c4`](#insn-00a9d0c4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0c8`](#insn-00a9d0c8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0cc`](#insn-00a9d0cc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0d0`](#insn-00a9d0d0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0d4`](#insn-00a9d0d4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0dc`](#insn-00a9d0dc) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0e0`](#insn-00a9d0e0) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0e4`](#insn-00a9d0e4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0e8`](#insn-00a9d0e8) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0ec`](#insn-00a9d0ec) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0f0`](#insn-00a9d0f0) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0f4`](#insn-00a9d0f4) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0f8`](#insn-00a9d0f8) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0fc`](#insn-00a9d0fc) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d100`](#insn-00a9d100) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d104`](#insn-00a9d104) → `01125470`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d108`](#insn-00a9d108) → `01125468`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d10c`](#insn-00a9d10c) → `01125460`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d10c`](#insn-00a9d10c) → `01125468`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d118`](#insn-00a9d118) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d11c`](#insn-00a9d11c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d120`](#insn-00a9d120) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d12c`](#insn-00a9d12c) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d130`](#insn-00a9d130) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d134`](#insn-00a9d134) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d140`](#insn-00a9d140) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d144`](#insn-00a9d144) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d148`](#insn-00a9d148) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d154`](#insn-00a9d154) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d158`](#insn-00a9d158) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d15c`](#insn-00a9d15c) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d168`](#insn-00a9d168) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d16c`](#insn-00a9d16c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d170`](#insn-00a9d170) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d17c`](#insn-00a9d17c) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d180`](#insn-00a9d180) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d184`](#insn-00a9d184) → `01125468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d190`](#insn-00a9d190) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d194`](#insn-00a9d194) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`00a9d198`](#insn-00a9d198) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d19c`](#insn-00a9d19c) → [`00a9d218`](#insn-00a9d218) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1a0`](#insn-00a9d1a0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1a4`](#insn-00a9d1a4) → [`00a9d228`](#insn-00a9d228) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1a8`](#insn-00a9d1a8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1ac`](#insn-00a9d1ac) → [`00a9d238`](#insn-00a9d238) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1b0`](#insn-00a9d1b0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1b4`](#insn-00a9d1b4) → [`00a9d248`](#insn-00a9d248) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1b8`](#insn-00a9d1b8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1bc`](#insn-00a9d1bc) → [`00a9d258`](#insn-00a9d258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1c0`](#insn-00a9d1c0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1c4`](#insn-00a9d1c4) → [`00a9d268`](#insn-00a9d268) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1c8`](#insn-00a9d1c8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1cc`](#insn-00a9d1cc) → [`00a9d1d8`](#insn-00a9d1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1d0`](#insn-00a9d1d0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1d4`](#insn-00a9d1d4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1dc`](#insn-00a9d1dc) → [`0043b1e0`](../0043b/0043b1e0.md) · `PARAM` · `ANALYSIS` · 関数 `0043b1e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1e4`](#insn-00a9d1e4) → `01125460`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00a9d1ec`](#insn-00a9d1ec) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a9d1f0`](#insn-00a9d1f0) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00a9d1f8`](#insn-00a9d1f8) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d200`](#insn-00a9d200) → [`00a9d348`](#insn-00a9d348) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d204`](#insn-00a9d204) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d208`](#insn-00a9d208) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d20c`](#insn-00a9d20c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d218`](#insn-00a9d218) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d21c`](#insn-00a9d21c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d220`](#insn-00a9d220) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d224`](#insn-00a9d224) → [`00a9d1a8`](#insn-00a9d1a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d228`](#insn-00a9d228) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d22c`](#insn-00a9d22c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d230`](#insn-00a9d230) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d234`](#insn-00a9d234) → [`00a9d1b0`](#insn-00a9d1b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d238`](#insn-00a9d238) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d23c`](#insn-00a9d23c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d240`](#insn-00a9d240) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d244`](#insn-00a9d244) → [`00a9d1b8`](#insn-00a9d1b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d248`](#insn-00a9d248) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d24c`](#insn-00a9d24c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d250`](#insn-00a9d250) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d254`](#insn-00a9d254) → [`00a9d1c0`](#insn-00a9d1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d258`](#insn-00a9d258) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d25c`](#insn-00a9d25c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d260`](#insn-00a9d260) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d264`](#insn-00a9d264) → [`00a9d1c8`](#insn-00a9d1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d268`](#insn-00a9d268) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d26c`](#insn-00a9d26c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9d270`](#insn-00a9d270) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d274`](#insn-00a9d274) → [`00a9d1d0`](#insn-00a9d1d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d278`](#insn-00a9d278) → [`00a9d1d8`](#insn-00a9d1d8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d348`](#insn-00a9d348) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a9cfc0`](#insn-00a9cfc0)

~~~json
{
  "source": "00a9cfc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cfc4`](#insn-00a9cfc4)

~~~json
{
  "source": "00a9cfc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cfc8`](#insn-00a9cfc8)

~~~json
{
  "source": "00a9cfc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cfec`](#insn-00a9cfec)

~~~json
{
  "source": "00a9cfec",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cff8`](#insn-00a9cff8)

~~~json
{
  "source": "00a9cff8",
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
- 参照命令 [`00a9d000`](#insn-00a9d000)

~~~json
{
  "source": "00a9d000",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d004`](#insn-00a9d004)

~~~json
{
  "source": "00a9d004",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d014`](#insn-00a9d014)

~~~json
{
  "source": "00a9d014",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d01c`](#insn-00a9d01c)

~~~json
{
  "source": "00a9d01c",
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
- 参照命令 [`00a9d020`](#insn-00a9d020)

~~~json
{
  "source": "00a9d020",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d028`](#insn-00a9d028)

~~~json
{
  "source": "00a9d028",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d038`](#insn-00a9d038)

~~~json
{
  "source": "00a9d038",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d03c`](#insn-00a9d03c)

~~~json
{
  "source": "00a9d03c",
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
- 参照命令 [`00a9d040`](#insn-00a9d040)

~~~json
{
  "source": "00a9d040",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d048`](#insn-00a9d048)

~~~json
{
  "source": "00a9d048",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d058`](#insn-00a9d058)

~~~json
{
  "source": "00a9d058",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d05c`](#insn-00a9d05c)

~~~json
{
  "source": "00a9d05c",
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
- 参照命令 [`00a9d060`](#insn-00a9d060)

~~~json
{
  "source": "00a9d060",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d068`](#insn-00a9d068)

~~~json
{
  "source": "00a9d068",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d074`](#insn-00a9d074)

~~~json
{
  "source": "00a9d074",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d078`](#insn-00a9d078)

~~~json
{
  "source": "00a9d078",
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
- 参照命令 [`00a9d080`](#insn-00a9d080)

~~~json
{
  "source": "00a9d080",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d088`](#insn-00a9d088)

~~~json
{
  "source": "00a9d088",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d094`](#insn-00a9d094)

~~~json
{
  "source": "00a9d094",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d098`](#insn-00a9d098)

~~~json
{
  "source": "00a9d098",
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
- 参照命令 [`00a9d0a0`](#insn-00a9d0a0)

~~~json
{
  "source": "00a9d0a0",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0a8`](#insn-00a9d0a8)

~~~json
{
  "source": "00a9d0a8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0b4`](#insn-00a9d0b4)

~~~json
{
  "source": "00a9d0b4",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0b8`](#insn-00a9d0b8)

~~~json
{
  "source": "00a9d0b8",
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
- 参照命令 [`00a9d0bc`](#insn-00a9d0bc)

~~~json
{
  "source": "00a9d0bc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0c0`](#insn-00a9d0c0)

~~~json
{
  "source": "00a9d0c0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0c4`](#insn-00a9d0c4)

~~~json
{
  "source": "00a9d0c4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0c8`](#insn-00a9d0c8)

~~~json
{
  "source": "00a9d0c8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0cc`](#insn-00a9d0cc)

~~~json
{
  "source": "00a9d0cc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0d0`](#insn-00a9d0d0)

~~~json
{
  "source": "00a9d0d0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0d4`](#insn-00a9d0d4)

~~~json
{
  "source": "00a9d0d4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0dc`](#insn-00a9d0dc)

~~~json
{
  "source": "00a9d0dc",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0e0`](#insn-00a9d0e0)

~~~json
{
  "source": "00a9d0e0",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0e4`](#insn-00a9d0e4)

~~~json
{
  "source": "00a9d0e4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0e8`](#insn-00a9d0e8)

~~~json
{
  "source": "00a9d0e8",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0ec`](#insn-00a9d0ec)

~~~json
{
  "source": "00a9d0ec",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0f0`](#insn-00a9d0f0)

~~~json
{
  "source": "00a9d0f0",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0f4`](#insn-00a9d0f4)

~~~json
{
  "source": "00a9d0f4",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0f8`](#insn-00a9d0f8)

~~~json
{
  "source": "00a9d0f8",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0fc`](#insn-00a9d0fc)

~~~json
{
  "source": "00a9d0fc",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d100`](#insn-00a9d100)

~~~json
{
  "source": "00a9d100",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d104`](#insn-00a9d104)

~~~json
{
  "source": "00a9d104",
  "target": "01125470",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125470",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d108`](#insn-00a9d108)

~~~json
{
  "source": "00a9d108",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d10c`](#insn-00a9d10c)

~~~json
{
  "source": "00a9d10c",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d10c`](#insn-00a9d10c)

~~~json
{
  "source": "00a9d10c",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d118`](#insn-00a9d118)

~~~json
{
  "source": "00a9d118",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d11c`](#insn-00a9d11c)

~~~json
{
  "source": "00a9d11c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d120`](#insn-00a9d120)

~~~json
{
  "source": "00a9d120",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d12c`](#insn-00a9d12c)

~~~json
{
  "source": "00a9d12c",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d130`](#insn-00a9d130)

~~~json
{
  "source": "00a9d130",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d134`](#insn-00a9d134)

~~~json
{
  "source": "00a9d134",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d140`](#insn-00a9d140)

~~~json
{
  "source": "00a9d140",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d144`](#insn-00a9d144)

~~~json
{
  "source": "00a9d144",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d148`](#insn-00a9d148)

~~~json
{
  "source": "00a9d148",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d154`](#insn-00a9d154)

~~~json
{
  "source": "00a9d154",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d158`](#insn-00a9d158)

~~~json
{
  "source": "00a9d158",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d15c`](#insn-00a9d15c)

~~~json
{
  "source": "00a9d15c",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d168`](#insn-00a9d168)

~~~json
{
  "source": "00a9d168",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d16c`](#insn-00a9d16c)

~~~json
{
  "source": "00a9d16c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d170`](#insn-00a9d170)

~~~json
{
  "source": "00a9d170",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d17c`](#insn-00a9d17c)

~~~json
{
  "source": "00a9d17c",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d180`](#insn-00a9d180)

~~~json
{
  "source": "00a9d180",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d184`](#insn-00a9d184)

~~~json
{
  "source": "00a9d184",
  "target": "01125468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d190`](#insn-00a9d190)

~~~json
{
  "source": "00a9d190",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d194`](#insn-00a9d194)

~~~json
{
  "source": "00a9d194",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d198`](#insn-00a9d198)

~~~json
{
  "source": "00a9d198",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d19c`](#insn-00a9d19c)

~~~json
{
  "source": "00a9d19c",
  "target": "00a9d218",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1a0`](#insn-00a9d1a0)

~~~json
{
  "source": "00a9d1a0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1a4`](#insn-00a9d1a4)

~~~json
{
  "source": "00a9d1a4",
  "target": "00a9d228",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1a8`](#insn-00a9d1a8)

~~~json
{
  "source": "00a9d1a8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1ac`](#insn-00a9d1ac)

~~~json
{
  "source": "00a9d1ac",
  "target": "00a9d238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1b0`](#insn-00a9d1b0)

~~~json
{
  "source": "00a9d1b0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1b4`](#insn-00a9d1b4)

~~~json
{
  "source": "00a9d1b4",
  "target": "00a9d248",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1b8`](#insn-00a9d1b8)

~~~json
{
  "source": "00a9d1b8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1bc`](#insn-00a9d1bc)

~~~json
{
  "source": "00a9d1bc",
  "target": "00a9d258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1c0`](#insn-00a9d1c0)

~~~json
{
  "source": "00a9d1c0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1c4`](#insn-00a9d1c4)

~~~json
{
  "source": "00a9d1c4",
  "target": "00a9d268",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1c8`](#insn-00a9d1c8)

~~~json
{
  "source": "00a9d1c8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1cc`](#insn-00a9d1cc)

~~~json
{
  "source": "00a9d1cc",
  "target": "00a9d1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1d0`](#insn-00a9d1d0)

~~~json
{
  "source": "00a9d1d0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d1d4`](#insn-00a9d1d4)

~~~json
{
  "source": "00a9d1d4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d1dc`](#insn-00a9d1dc)

~~~json
{
  "source": "00a9d1dc",
  "target": "0043b1e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d1e4`](#insn-00a9d1e4)

~~~json
{
  "source": "00a9d1e4",
  "target": "01125460",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125460",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00a9d1ec`](#insn-00a9d1ec)

~~~json
{
  "source": "00a9d1ec",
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
- 参照命令 [`00a9d1f0`](#insn-00a9d1f0)

~~~json
{
  "source": "00a9d1f0",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d1f8`](#insn-00a9d1f8)

~~~json
{
  "source": "00a9d1f8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d200`](#insn-00a9d200)

~~~json
{
  "source": "00a9d200",
  "target": "00a9d348",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d204`](#insn-00a9d204)

~~~json
{
  "source": "00a9d204",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d208`](#insn-00a9d208)

~~~json
{
  "source": "00a9d208",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d20c`](#insn-00a9d20c)

~~~json
{
  "source": "00a9d20c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d218`](#insn-00a9d218)

~~~json
{
  "source": "00a9d218",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d21c`](#insn-00a9d21c)

~~~json
{
  "source": "00a9d21c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d220`](#insn-00a9d220)

~~~json
{
  "source": "00a9d220",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d224`](#insn-00a9d224)

~~~json
{
  "source": "00a9d224",
  "target": "00a9d1a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d228`](#insn-00a9d228)

~~~json
{
  "source": "00a9d228",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d22c`](#insn-00a9d22c)

~~~json
{
  "source": "00a9d22c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d230`](#insn-00a9d230)

~~~json
{
  "source": "00a9d230",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d234`](#insn-00a9d234)

~~~json
{
  "source": "00a9d234",
  "target": "00a9d1b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d238`](#insn-00a9d238)

~~~json
{
  "source": "00a9d238",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d23c`](#insn-00a9d23c)

~~~json
{
  "source": "00a9d23c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d240`](#insn-00a9d240)

~~~json
{
  "source": "00a9d240",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d244`](#insn-00a9d244)

~~~json
{
  "source": "00a9d244",
  "target": "00a9d1b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d248`](#insn-00a9d248)

~~~json
{
  "source": "00a9d248",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d24c`](#insn-00a9d24c)

~~~json
{
  "source": "00a9d24c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d250`](#insn-00a9d250)

~~~json
{
  "source": "00a9d250",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d254`](#insn-00a9d254)

~~~json
{
  "source": "00a9d254",
  "target": "00a9d1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d258`](#insn-00a9d258)

~~~json
{
  "source": "00a9d258",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d25c`](#insn-00a9d25c)

~~~json
{
  "source": "00a9d25c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d260`](#insn-00a9d260)

~~~json
{
  "source": "00a9d260",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d264`](#insn-00a9d264)

~~~json
{
  "source": "00a9d264",
  "target": "00a9d1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d268`](#insn-00a9d268)

~~~json
{
  "source": "00a9d268",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d26c`](#insn-00a9d26c)

~~~json
{
  "source": "00a9d26c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d270`](#insn-00a9d270)

~~~json
{
  "source": "00a9d270",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d274`](#insn-00a9d274)

~~~json
{
  "source": "00a9d274",
  "target": "00a9d1d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d278`](#insn-00a9d278)

~~~json
{
  "source": "00a9d278",
  "target": "00a9d1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d348`](#insn-00a9d348)

~~~json
{
  "source": "00a9d348",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
