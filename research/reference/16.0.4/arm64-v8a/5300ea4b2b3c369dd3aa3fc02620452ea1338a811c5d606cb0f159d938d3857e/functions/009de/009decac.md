# 009decac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009de944`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009de/009de944.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0059.md#compare-71297399bedbc88a20b5f046848d68da)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009decac",
  "name": "_INIT_202",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "857f5c8975575c08083c61a19341cbd5d385a1eccf27b786063e6d3e5695bb36",
  "source_text_sha256": "857f5c8975575c08083c61a19341cbd5d385a1eccf27b786063e6d3e5695bb36",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009decac",
        "009def6b"
      ],
      [
        "009df038",
        "009df03b"
      ]
    ],
    "bytes_sha256": "25da042d090bcf91f704b44d8788127b495925aecf1a941a5792d45cbef32ac3",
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

## 疑似コード / UTF-8 6240 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_202(void)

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
  
                    /* catch() { ... } // from try @ 009de964 with catch @ 009decac */
                    /* catch() { ... } // from try @ 009de92c with catch @ 009decb0 */
                    /* catch() { ... } // from try @ 009debc4 with catch @ 009decb4 */
  lVar1 = tpidr_el0;
                    /* catch() { ... } // from try @ 009debac with catch @ 009deccc */
  local_38 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 009deb64 with catch @ 009decd0 */
                    /* catch() { ... } // from try @ 009deb20 with catch @ 009dece8 */
  uStack_ff = 0x6741;
  local_f8[0] = 1;
  uStack_107 = (undefined7)s_CgkIjM3y_ZQaEAIQAg_002b7fa1._8_8_;
  cStack_100 = SUB81(s_CgkIjM3y_ZQaEAIQAg_002b7fa1._8_8_,7);
                    /* catch() { ... } // from try @ 009de858 with catch @ 009ded00 */
                    /* catch() { ... } // from try @ 009de864 with catch @ 009ded04
                       catch() { ... } // from try @ 009de928 with catch @ 009ded04
                       catch() { ... } // from try @ 009dea60 with catch @ 009ded04
                       catch() { ... } // from try @ 009deba8 with catch @ 009ded04 */
  local_10f = (char  [8])s_CgkIjM3y_ZQaEAIQAg_002b7fa1._0_8_;
  uStack_df = 0x4142;
  local_d8[0] = 2;
  uStack_e7 = (undefined7)s_CgkIjM3y_ZQaEAIQBA_002b7fb4._8_8_;
  cStack_e0 = SUB81(s_CgkIjM3y_ZQaEAIQBA_002b7fb4._8_8_,7);
  local_ef = (char  [8])s_CgkIjM3y_ZQaEAIQBA_002b7fb4._0_8_;
                    /* catch() { ... } // from try @ 009de718 with catch @ 009ded2c */
                    /* catch() { ... } // from try @ 009de684 with catch @ 009ded30 */
  uStack_bf = 0x6742;
  local_b8[0] = 3;
  uStack_c7 = (undefined7)s_CgkIjM3y_ZQaEAIQBg_002b8da9._8_8_;
  cStack_c0 = SUB81(s_CgkIjM3y_ZQaEAIQBg_002b8da9._8_8_,7);
                    /* catch() { ... } // from try @ 009dec54 with catch @ 009ded3c */
                    /* catch() { ... } // from try @ 009de5f8 with catch @ 009ded40
                       catch() { ... } // from try @ 009de69c with catch @ 009ded40 */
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
  DAT_01125040 = 0;
  DAT_01125038 = 0;
  DAT_01125030 = &DAT_01125038;
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_118,local_118);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_f8,local_f8);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_d8,local_d8);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_b8,local_b8);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_98,local_98);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_78,local_78);
  FUN_0043bb68(&DAT_01125030,&DAT_01125038,local_58,local_58);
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
  __cxa_atexit(FUN_0043b1e0,&DAT_01125030,&PTR_LOOP_00c642c0);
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
<a id="insn-009decac"></a> `009decac` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-009decb0"></a> `009decb0` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-009decb4"></a> `009decb4` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-009decb8"></a> `009decb8` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-009decbc"></a> `009decbc` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-009decc0"></a> `009decc0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009decc4"></a> `009decc4` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-009decc8"></a> `009decc8` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-009deccc"></a> `009deccc` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-009decd0"></a> `009decd0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-009decd4"></a> `009decd4` | `33 3a 00 f0` | adrp x19,0x1125000 | `FALL_THROUGH`
<a id="insn-009decd8"></a> `009decd8` | `73 c2 00 91` | add x19,x19,#0x30 | `FALL_THROUGH`
<a id="insn-009decdc"></a> `009decdc` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009dece0"></a> `009dece0` | `c9 c6 ff b0` | adrp x9,0x2b7000 | `FALL_THROUGH`
<a id="insn-009dece4"></a> `009dece4` | `29 85 3e 91` | add x9,x9,#0xfa1 | `FALL_THROUGH`
<a id="insn-009dece8"></a> `009dece8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-009decec"></a> `009decec` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-009decf0"></a> `009decf0` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-009decf4"></a> `009decf4` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009decf8"></a> `009decf8` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-009decfc"></a> `009decfc` | `ca c6 ff b0` | adrp x10,0x2b7000 | `FALL_THROUGH`
<a id="insn-009ded00"></a> `009ded00` | `4a d1 3e 91` | add x10,x10,#0xfb4 | `FALL_THROUGH`
<a id="insn-009ded04"></a> `009ded04` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-009ded08"></a> `009ded08` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-009ded0c"></a> `009ded0c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-009ded10"></a> `009ded10` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-009ded14"></a> `009ded14` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-009ded18"></a> `009ded18` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-009ded1c"></a> `009ded1c` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-009ded20"></a> `009ded20` | `ca c6 ff d0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-009ded24"></a> `009ded24` | `4a a5 36 91` | add x10,x10,#0xda9 | `FALL_THROUGH`
<a id="insn-009ded28"></a> `009ded28` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-009ded2c"></a> `009ded2c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-009ded30"></a> `009ded30` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-009ded34"></a> `009ded34` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-009ded38"></a> `009ded38` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-009ded3c"></a> `009ded3c` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-009ded40"></a> `009ded40` | `2a c6 ff 90` | adrp x10,0x2a2000 | `FALL_THROUGH`
<a id="insn-009ded44"></a> `009ded44` | `4a 55 3d 91` | add x10,x10,#0xf55 | `FALL_THROUGH`
<a id="insn-009ded48"></a> `009ded48` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-009ded4c"></a> `009ded4c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-009ded50"></a> `009ded50` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-009ded54"></a> `009ded54` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-009ded58"></a> `009ded58` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-009ded5c"></a> `009ded5c` | `69 c6 ff d0` | adrp x9,0x2ac000 | `FALL_THROUGH`
<a id="insn-009ded60"></a> `009ded60` | `29 e1 16 91` | add x9,x9,#0x5b8 | `FALL_THROUGH`
<a id="insn-009ded64"></a> `009ded64` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-009ded68"></a> `009ded68` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-009ded6c"></a> `009ded6c` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-009ded70"></a> `009ded70` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-009ded74"></a> `009ded74` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-009ded78"></a> `009ded78` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-009ded7c"></a> `009ded7c` | `09 c6 ff d0` | adrp x9,0x2a0000 | `FALL_THROUGH`
<a id="insn-009ded80"></a> `009ded80` | `29 41 3d 91` | add x9,x9,#0xf50 | `FALL_THROUGH`
<a id="insn-009ded84"></a> `009ded84` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-009ded88"></a> `009ded88` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-009ded8c"></a> `009ded8c` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-009ded90"></a> `009ded90` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-009ded94"></a> `009ded94` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-009ded98"></a> `009ded98` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-009ded9c"></a> `009ded9c` | `29 c6 ff b0` | adrp x9,0x2a3000 | `FALL_THROUGH`
<a id="insn-009deda0"></a> `009deda0` | `29 f1 3b 91` | add x9,x9,#0xefc | `FALL_THROUGH`
<a id="insn-009deda4"></a> `009deda4` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-009deda8"></a> `009deda8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-009dedac"></a> `009dedac` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009dedb0"></a> `009dedb0` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009dedb4"></a> `009dedb4` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009dedb8"></a> `009dedb8` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009dedbc"></a> `009dedbc` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-009dedc0"></a> `009dedc0` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-009dedc4"></a> `009dedc4` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-009dedc8"></a> `009dedc8` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-009dedcc"></a> `009dedcc` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009dedd0"></a> `009dedd0` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-009dedd4"></a> `009dedd4` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-009dedd8"></a> `009dedd8` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-009deddc"></a> `009deddc` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-009dede0"></a> `009dede0` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-009dede4"></a> `009dede4` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-009dede8"></a> `009dede8` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-009dedec"></a> `009dedec` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-009dedf0"></a> `009dedf0` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-009dedf4"></a> `009dedf4` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-009dedf8"></a> `009dedf8` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-009dedfc"></a> `009dedfc` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-009dee00"></a> `009dee00` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-009dee04"></a> `009dee04` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-009dee08"></a> `009dee08` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee0c"></a> `009dee0c` | `57 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee10"></a> `009dee10` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee14"></a> `009dee14` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-009dee18"></a> `009dee18` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-009dee1c"></a> `009dee1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee20"></a> `009dee20` | `52 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee24"></a> `009dee24` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee28"></a> `009dee28` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-009dee2c"></a> `009dee2c` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-009dee30"></a> `009dee30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee34"></a> `009dee34` | `4d 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee38"></a> `009dee38` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee3c"></a> `009dee3c` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-009dee40"></a> `009dee40` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-009dee44"></a> `009dee44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee48"></a> `009dee48` | `48 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee4c"></a> `009dee4c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee50"></a> `009dee50` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-009dee54"></a> `009dee54` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-009dee58"></a> `009dee58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee5c"></a> `009dee5c` | `43 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee60"></a> `009dee60` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee64"></a> `009dee64` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-009dee68"></a> `009dee68` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-009dee6c"></a> `009dee6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee70"></a> `009dee70` | `3e 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee74"></a> `009dee74` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-009dee78"></a> `009dee78` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-009dee7c"></a> `009dee7c` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-009dee80"></a> `009dee80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dee84"></a> `009dee84` | `39 73 e9 97` | bl 0x0043bb68 | `UNCONDITIONAL_CALL`
<a id="insn-009dee88"></a> `009dee88` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-009dee8c"></a> `009dee8c` | `e8 03 00 37` | tbnz w8,#0x0,0x009def08 | `CONDITIONAL_JUMP`
<a id="insn-009dee90"></a> `009dee90` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-009dee94"></a> `009dee94` | `28 04 00 37` | tbnz w8,#0x0,0x009def18 | `CONDITIONAL_JUMP`
<a id="insn-009dee98"></a> `009dee98` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-009dee9c"></a> `009dee9c` | `68 04 00 37` | tbnz w8,#0x0,0x009def28 | `CONDITIONAL_JUMP`
<a id="insn-009deea0"></a> `009deea0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009deea4"></a> `009deea4` | `a8 04 00 37` | tbnz w8,#0x0,0x009def38 | `CONDITIONAL_JUMP`
<a id="insn-009deea8"></a> `009deea8` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009deeac"></a> `009deeac` | `e8 04 00 37` | tbnz w8,#0x0,0x009def48 | `CONDITIONAL_JUMP`
<a id="insn-009deeb0"></a> `009deeb0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009deeb4"></a> `009deeb4` | `28 05 00 37` | tbnz w8,#0x0,0x009def58 | `CONDITIONAL_JUMP`
<a id="insn-009deeb8"></a> `009deeb8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009deebc"></a> `009deebc` | `68 00 00 36` | tbz w8,#0x0,0x009deec8 | `CONDITIONAL_JUMP`
<a id="insn-009deec0"></a> `009deec0` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009deec4"></a> `009deec4` | `c7 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009deec8"></a> `009deec8` | `e0 d2 ff b0` | adrp x0,0x43b000 | `FALL_THROUGH`
<a id="insn-009deecc"></a> `009deecc` | `00 80 07 91` | add x0,x0,#0x1e0 | `FALL_THROUGH`
<a id="insn-009deed0"></a> `009deed0` | `21 3a 00 f0` | adrp x1,0x1125000 | `FALL_THROUGH`
<a id="insn-009deed4"></a> `009deed4` | `21 c0 00 91` | add x1,x1,#0x30 | `FALL_THROUGH`
<a id="insn-009deed8"></a> `009deed8` | `22 14 00 d0` | adrp x2,0xc64000 | `FALL_THROUGH`
<a id="insn-009deedc"></a> `009deedc` | `42 00 0b 91` | add x2,x2,#0x2c0 | `FALL_THROUGH`
<a id="insn-009deee0"></a> `009deee0` | `a0 e8 09 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-009deee4"></a> `009deee4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-009deee8"></a> `009deee8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009deeec"></a> `009deeec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009deef0"></a> `009deef0` | `41 0a 00 54` | b.ne 0x009df038 | `CONDITIONAL_JUMP`
<a id="insn-009deef4"></a> `009deef4` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-009deef8"></a> `009deef8` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-009deefc"></a> `009deefc` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-009def00"></a> `009def00` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-009def04"></a> `009def04` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009def08"></a> `009def08` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-009def0c"></a> `009def0c` | `b5 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def10"></a> `009def10` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-009def14"></a> `009def14` | `28 fc 07 36` | tbz w8,#0x0,0x009dee98 | `CONDITIONAL_JUMP`
<a id="insn-009def18"></a> `009def18` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-009def1c"></a> `009def1c` | `b1 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def20"></a> `009def20` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-009def24"></a> `009def24` | `e8 fb 07 36` | tbz w8,#0x0,0x009deea0 | `CONDITIONAL_JUMP`
<a id="insn-009def28"></a> `009def28` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-009def2c"></a> `009def2c` | `ad e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def30"></a> `009def30` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009def34"></a> `009def34` | `a8 fb 07 36` | tbz w8,#0x0,0x009deea8 | `CONDITIONAL_JUMP`
<a id="insn-009def38"></a> `009def38` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-009def3c"></a> `009def3c` | `a9 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def40"></a> `009def40` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009def44"></a> `009def44` | `68 fb 07 36` | tbz w8,#0x0,0x009deeb0 | `CONDITIONAL_JUMP`
<a id="insn-009def48"></a> `009def48` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009def4c"></a> `009def4c` | `a5 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def50"></a> `009def50` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009def54"></a> `009def54` | `28 fb 07 36` | tbz w8,#0x0,0x009deeb8 | `CONDITIONAL_JUMP`
<a id="insn-009def58"></a> `009def58` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009def5c"></a> `009def5c` | `a1 e8 09 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-009def60"></a> `009def60` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009def64"></a> `009def64` | `e8 fa 07 37` | tbnz w8,#0x0,0x009deec0 | `CONDITIONAL_JUMP`
<a id="insn-009def68"></a> `009def68` | `d8 ff ff 17` | b 0x009deec8 | `UNCONDITIONAL_JUMP`
<a id="insn-009df038"></a> `009df038` | `76 e8 09 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009decac`](#insn-009decac) 範囲 `[['009decac', '009decaf']]`
  - `FALL_THROUGH` [`009decac`](#insn-009decac) → [`009decb0`](#insn-009decb0)
- ブロック [`009decb0`](#insn-009decb0) 範囲 `[['009decb0', '009decb3']]`
  - `FALL_THROUGH` [`009decb0`](#insn-009decb0) → [`009decb4`](#insn-009decb4)
- ブロック [`009decb4`](#insn-009decb4) 範囲 `[['009decb4', '009deccb']]`
  - `FALL_THROUGH` [`009decc8`](#insn-009decc8) → [`009deccc`](#insn-009deccc)
- ブロック [`009deccc`](#insn-009deccc) 範囲 `[['009deccc', '009deccf']]`
  - `FALL_THROUGH` [`009deccc`](#insn-009deccc) → [`009decd0`](#insn-009decd0)
- ブロック [`009decd0`](#insn-009decd0) 範囲 `[['009decd0', '009dece7']]`
  - `FALL_THROUGH` [`009dece4`](#insn-009dece4) → [`009dece8`](#insn-009dece8)
- ブロック [`009dece8`](#insn-009dece8) 範囲 `[['009dece8', '009decff']]`
  - `FALL_THROUGH` [`009decfc`](#insn-009decfc) → [`009ded00`](#insn-009ded00)
- ブロック [`009ded00`](#insn-009ded00) 範囲 `[['009ded00', '009ded03']]`
  - `FALL_THROUGH` [`009ded00`](#insn-009ded00) → [`009ded04`](#insn-009ded04)
- ブロック [`009ded04`](#insn-009ded04) 範囲 `[['009ded04', '009ded2b']]`
  - `FALL_THROUGH` [`009ded28`](#insn-009ded28) → [`009ded2c`](#insn-009ded2c)
- ブロック [`009ded2c`](#insn-009ded2c) 範囲 `[['009ded2c', '009ded2f']]`
  - `FALL_THROUGH` [`009ded2c`](#insn-009ded2c) → [`009ded30`](#insn-009ded30)
- ブロック [`009ded30`](#insn-009ded30) 範囲 `[['009ded30', '009ded3b']]`
  - `FALL_THROUGH` [`009ded38`](#insn-009ded38) → [`009ded3c`](#insn-009ded3c)
- ブロック [`009ded3c`](#insn-009ded3c) 範囲 `[['009ded3c', '009ded3f']]`
  - `FALL_THROUGH` [`009ded3c`](#insn-009ded3c) → [`009ded40`](#insn-009ded40)
- ブロック [`009ded40`](#insn-009ded40) 範囲 `[['009ded40', '009dee8f']]`
  - `CONDITIONAL_JUMP` [`009dee8c`](#insn-009dee8c) → [`009def08`](#insn-009def08)
  - `FALL_THROUGH` [`009dee8c`](#insn-009dee8c) → [`009dee90`](#insn-009dee90)
- ブロック [`009dee90`](#insn-009dee90) 範囲 `[['009dee90', '009dee97']]`
  - `CONDITIONAL_JUMP` [`009dee94`](#insn-009dee94) → [`009def18`](#insn-009def18)
  - `FALL_THROUGH` [`009dee94`](#insn-009dee94) → [`009dee98`](#insn-009dee98)
- ブロック [`009dee98`](#insn-009dee98) 範囲 `[['009dee98', '009dee9f']]`
  - `CONDITIONAL_JUMP` [`009dee9c`](#insn-009dee9c) → [`009def28`](#insn-009def28)
  - `FALL_THROUGH` [`009dee9c`](#insn-009dee9c) → [`009deea0`](#insn-009deea0)
- ブロック [`009deea0`](#insn-009deea0) 範囲 `[['009deea0', '009deea7']]`
  - `CONDITIONAL_JUMP` [`009deea4`](#insn-009deea4) → [`009def38`](#insn-009def38)
  - `FALL_THROUGH` [`009deea4`](#insn-009deea4) → [`009deea8`](#insn-009deea8)
- ブロック [`009deea8`](#insn-009deea8) 範囲 `[['009deea8', '009deeaf']]`
  - `CONDITIONAL_JUMP` [`009deeac`](#insn-009deeac) → [`009def48`](#insn-009def48)
  - `FALL_THROUGH` [`009deeac`](#insn-009deeac) → [`009deeb0`](#insn-009deeb0)
- ブロック [`009deeb0`](#insn-009deeb0) 範囲 `[['009deeb0', '009deeb7']]`
  - `CONDITIONAL_JUMP` [`009deeb4`](#insn-009deeb4) → [`009def58`](#insn-009def58)
  - `FALL_THROUGH` [`009deeb4`](#insn-009deeb4) → [`009deeb8`](#insn-009deeb8)
- ブロック [`009deeb8`](#insn-009deeb8) 範囲 `[['009deeb8', '009deebf']]`
  - `CONDITIONAL_JUMP` [`009deebc`](#insn-009deebc) → [`009deec8`](#insn-009deec8)
  - `FALL_THROUGH` [`009deebc`](#insn-009deebc) → [`009deec0`](#insn-009deec0)
- ブロック [`009deec0`](#insn-009deec0) 範囲 `[['009deec0', '009deec7']]`
  - `FALL_THROUGH` [`009deec4`](#insn-009deec4) → [`009deec8`](#insn-009deec8)
- ブロック [`009deec8`](#insn-009deec8) 範囲 `[['009deec8', '009deef3']]`
  - `CONDITIONAL_JUMP` [`009deef0`](#insn-009deef0) → [`009df038`](#insn-009df038)
  - `FALL_THROUGH` [`009deef0`](#insn-009deef0) → [`009deef4`](#insn-009deef4)
- ブロック [`009deef4`](#insn-009deef4) 範囲 `[['009deef4', '009def07']]`
- ブロック [`009def08`](#insn-009def08) 範囲 `[['009def08', '009def17']]`
  - `CONDITIONAL_JUMP` [`009def14`](#insn-009def14) → [`009dee98`](#insn-009dee98)
  - `FALL_THROUGH` [`009def14`](#insn-009def14) → [`009def18`](#insn-009def18)
- ブロック [`009def18`](#insn-009def18) 範囲 `[['009def18', '009def27']]`
  - `CONDITIONAL_JUMP` [`009def24`](#insn-009def24) → [`009deea0`](#insn-009deea0)
  - `FALL_THROUGH` [`009def24`](#insn-009def24) → [`009def28`](#insn-009def28)
- ブロック [`009def28`](#insn-009def28) 範囲 `[['009def28', '009def37']]`
  - `CONDITIONAL_JUMP` [`009def34`](#insn-009def34) → [`009deea8`](#insn-009deea8)
  - `FALL_THROUGH` [`009def34`](#insn-009def34) → [`009def38`](#insn-009def38)
- ブロック [`009def38`](#insn-009def38) 範囲 `[['009def38', '009def47']]`
  - `CONDITIONAL_JUMP` [`009def44`](#insn-009def44) → [`009deeb0`](#insn-009deeb0)
  - `FALL_THROUGH` [`009def44`](#insn-009def44) → [`009def48`](#insn-009def48)
- ブロック [`009def48`](#insn-009def48) 範囲 `[['009def48', '009def57']]`
  - `CONDITIONAL_JUMP` [`009def54`](#insn-009def54) → [`009deeb8`](#insn-009deeb8)
  - `FALL_THROUGH` [`009def54`](#insn-009def54) → [`009def58`](#insn-009def58)
- ブロック [`009def58`](#insn-009def58) 範囲 `[['009def58', '009def67']]`
  - `CONDITIONAL_JUMP` [`009def64`](#insn-009def64) → [`009deec0`](#insn-009deec0)
  - `FALL_THROUGH` [`009def64`](#insn-009def64) → [`009def68`](#insn-009def68)
- ブロック [`009def68`](#insn-009def68) 範囲 `[['009def68', '009def6b']]`
  - `UNCONDITIONAL_JUMP` [`009def68`](#insn-009def68) → [`009deec8`](#insn-009deec8)
- ブロック [`009df038`](#insn-009df038) 範囲 `[['009df038', '009df03b']]`

## 命令位置別の参照

- [`009decb0`](#insn-009decb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009decb4`](#insn-009decb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009decb8`](#insn-009decb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009decdc`](#insn-009decdc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dece8`](#insn-009dece8) → `002b7fa1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009decf0`](#insn-009decf0) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009decf4`](#insn-009decf4) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded04`](#insn-009ded04) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded0c`](#insn-009ded0c) → `002b7fb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ded10`](#insn-009ded10) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded18`](#insn-009ded18) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded28`](#insn-009ded28) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded2c`](#insn-009ded2c) → `002b8da9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ded30`](#insn-009ded30) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded38`](#insn-009ded38) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded48`](#insn-009ded48) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded4c`](#insn-009ded4c) → `002a2f55`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ded50`](#insn-009ded50) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded58`](#insn-009ded58) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded64`](#insn-009ded64) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded68`](#insn-009ded68) → `002ac5b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ded70`](#insn-009ded70) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded78`](#insn-009ded78) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded84`](#insn-009ded84) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded88`](#insn-009ded88) → `002a0f50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009ded90`](#insn-009ded90) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ded98`](#insn-009ded98) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deda4`](#insn-009deda4) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deda8`](#insn-009deda8) → `002a3efc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009dedac`](#insn-009dedac) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedb0`](#insn-009dedb0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedb4`](#insn-009dedb4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedb8`](#insn-009dedb8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedbc`](#insn-009dedbc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedc0`](#insn-009dedc0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedc4`](#insn-009dedc4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedcc`](#insn-009dedcc) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedd0`](#insn-009dedd0) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedd4`](#insn-009dedd4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedd8`](#insn-009dedd8) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deddc`](#insn-009deddc) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dede0`](#insn-009dede0) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dede4`](#insn-009dede4) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dede8`](#insn-009dede8) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedec`](#insn-009dedec) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedf0`](#insn-009dedf0) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dedf4`](#insn-009dedf4) → `01125040`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dedf8`](#insn-009dedf8) → `01125038`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dedfc`](#insn-009dedfc) → `01125030`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dedfc`](#insn-009dedfc) → `01125038`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee08`](#insn-009dee08) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee0c`](#insn-009dee0c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee10`](#insn-009dee10) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee1c`](#insn-009dee1c) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee20`](#insn-009dee20) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee24`](#insn-009dee24) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee30`](#insn-009dee30) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee34`](#insn-009dee34) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee38`](#insn-009dee38) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee44`](#insn-009dee44) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee48`](#insn-009dee48) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee4c`](#insn-009dee4c) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee58`](#insn-009dee58) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee5c`](#insn-009dee5c) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee60`](#insn-009dee60) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee6c`](#insn-009dee6c) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee70`](#insn-009dee70) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee74`](#insn-009dee74) → `01125038`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee80`](#insn-009dee80) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dee84`](#insn-009dee84) → [`0043bb68`](../0043b/0043bb68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bb68` · 推定シンボル `None` · 推定型 `None`
- [`009dee88`](#insn-009dee88) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dee8c`](#insn-009dee8c) → [`009def08`](#insn-009def08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dee90`](#insn-009dee90) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dee94`](#insn-009dee94) → [`009def18`](#insn-009def18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dee98`](#insn-009dee98) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dee9c`](#insn-009dee9c) → [`009def28`](#insn-009def28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deea0`](#insn-009deea0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deea4`](#insn-009deea4) → [`009def38`](#insn-009def38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deea8`](#insn-009deea8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deeac`](#insn-009deeac) → [`009def48`](#insn-009def48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deeb0`](#insn-009deeb0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deeb4`](#insn-009deeb4) → [`009def58`](#insn-009def58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deeb8`](#insn-009deeb8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deebc`](#insn-009deebc) → [`009deec8`](#insn-009deec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deec0`](#insn-009deec0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deec4`](#insn-009deec4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009deecc`](#insn-009deecc) → [`0043b1e0`](../0043b/0043b1e0.md) · `PARAM` · `ANALYSIS` · 関数 `0043b1e0` · 推定シンボル `None` · 推定型 `None`
- [`009deed4`](#insn-009deed4) → `01125030`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009deedc`](#insn-009deedc) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009deee0`](#insn-009deee0) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`009deee8`](#insn-009deee8) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deef0`](#insn-009deef0) → [`009df038`](#insn-009df038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deef4`](#insn-009deef4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deef8`](#insn-009deef8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009deefc`](#insn-009deefc) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def08`](#insn-009def08) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def0c`](#insn-009def0c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def10`](#insn-009def10) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def14`](#insn-009def14) → [`009dee98`](#insn-009dee98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def18`](#insn-009def18) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def1c`](#insn-009def1c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def20`](#insn-009def20) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def24`](#insn-009def24) → [`009deea0`](#insn-009deea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def28`](#insn-009def28) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def2c`](#insn-009def2c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def30`](#insn-009def30) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def34`](#insn-009def34) → [`009deea8`](#insn-009deea8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def38`](#insn-009def38) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def3c`](#insn-009def3c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def40`](#insn-009def40) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def44`](#insn-009def44) → [`009deeb0`](#insn-009deeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def48`](#insn-009def48) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def4c`](#insn-009def4c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def50`](#insn-009def50) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def54`](#insn-009def54) → [`009deeb8`](#insn-009deeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def58`](#insn-009def58) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def5c`](#insn-009def5c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`009def60`](#insn-009def60) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def64`](#insn-009def64) → [`009deec0`](#insn-009deec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009def68`](#insn-009def68) → [`009deec8`](#insn-009deec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009df038`](#insn-009df038) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009decb0`](#insn-009decb0)

~~~json
{
  "source": "009decb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009decb4`](#insn-009decb4)

~~~json
{
  "source": "009decb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009decb8`](#insn-009decb8)

~~~json
{
  "source": "009decb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009decdc`](#insn-009decdc)

~~~json
{
  "source": "009decdc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dece8`](#insn-009dece8)

~~~json
{
  "source": "009dece8",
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
- 参照命令 [`009decf0`](#insn-009decf0)

~~~json
{
  "source": "009decf0",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009decf4`](#insn-009decf4)

~~~json
{
  "source": "009decf4",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded04`](#insn-009ded04)

~~~json
{
  "source": "009ded04",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded0c`](#insn-009ded0c)

~~~json
{
  "source": "009ded0c",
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
- 参照命令 [`009ded10`](#insn-009ded10)

~~~json
{
  "source": "009ded10",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded18`](#insn-009ded18)

~~~json
{
  "source": "009ded18",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded28`](#insn-009ded28)

~~~json
{
  "source": "009ded28",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded2c`](#insn-009ded2c)

~~~json
{
  "source": "009ded2c",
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
- 参照命令 [`009ded30`](#insn-009ded30)

~~~json
{
  "source": "009ded30",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded38`](#insn-009ded38)

~~~json
{
  "source": "009ded38",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded48`](#insn-009ded48)

~~~json
{
  "source": "009ded48",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded4c`](#insn-009ded4c)

~~~json
{
  "source": "009ded4c",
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
- 参照命令 [`009ded50`](#insn-009ded50)

~~~json
{
  "source": "009ded50",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded58`](#insn-009ded58)

~~~json
{
  "source": "009ded58",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded64`](#insn-009ded64)

~~~json
{
  "source": "009ded64",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded68`](#insn-009ded68)

~~~json
{
  "source": "009ded68",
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
- 参照命令 [`009ded70`](#insn-009ded70)

~~~json
{
  "source": "009ded70",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded78`](#insn-009ded78)

~~~json
{
  "source": "009ded78",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded84`](#insn-009ded84)

~~~json
{
  "source": "009ded84",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded88`](#insn-009ded88)

~~~json
{
  "source": "009ded88",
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
- 参照命令 [`009ded90`](#insn-009ded90)

~~~json
{
  "source": "009ded90",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ded98`](#insn-009ded98)

~~~json
{
  "source": "009ded98",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deda4`](#insn-009deda4)

~~~json
{
  "source": "009deda4",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deda8`](#insn-009deda8)

~~~json
{
  "source": "009deda8",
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
- 参照命令 [`009dedac`](#insn-009dedac)

~~~json
{
  "source": "009dedac",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedb0`](#insn-009dedb0)

~~~json
{
  "source": "009dedb0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedb4`](#insn-009dedb4)

~~~json
{
  "source": "009dedb4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedb8`](#insn-009dedb8)

~~~json
{
  "source": "009dedb8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedbc`](#insn-009dedbc)

~~~json
{
  "source": "009dedbc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedc0`](#insn-009dedc0)

~~~json
{
  "source": "009dedc0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedc4`](#insn-009dedc4)

~~~json
{
  "source": "009dedc4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedcc`](#insn-009dedcc)

~~~json
{
  "source": "009dedcc",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedd0`](#insn-009dedd0)

~~~json
{
  "source": "009dedd0",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedd4`](#insn-009dedd4)

~~~json
{
  "source": "009dedd4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedd8`](#insn-009dedd8)

~~~json
{
  "source": "009dedd8",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deddc`](#insn-009deddc)

~~~json
{
  "source": "009deddc",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dede0`](#insn-009dede0)

~~~json
{
  "source": "009dede0",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dede4`](#insn-009dede4)

~~~json
{
  "source": "009dede4",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dede8`](#insn-009dede8)

~~~json
{
  "source": "009dede8",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedec`](#insn-009dedec)

~~~json
{
  "source": "009dedec",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedf0`](#insn-009dedf0)

~~~json
{
  "source": "009dedf0",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dedf4`](#insn-009dedf4)

~~~json
{
  "source": "009dedf4",
  "target": "01125040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dedf8`](#insn-009dedf8)

~~~json
{
  "source": "009dedf8",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dedfc`](#insn-009dedfc)

~~~json
{
  "source": "009dedfc",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dedfc`](#insn-009dedfc)

~~~json
{
  "source": "009dedfc",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee08`](#insn-009dee08)

~~~json
{
  "source": "009dee08",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee0c`](#insn-009dee0c)

~~~json
{
  "source": "009dee0c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee10`](#insn-009dee10)

~~~json
{
  "source": "009dee10",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee1c`](#insn-009dee1c)

~~~json
{
  "source": "009dee1c",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee20`](#insn-009dee20)

~~~json
{
  "source": "009dee20",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee24`](#insn-009dee24)

~~~json
{
  "source": "009dee24",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee30`](#insn-009dee30)

~~~json
{
  "source": "009dee30",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee34`](#insn-009dee34)

~~~json
{
  "source": "009dee34",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee38`](#insn-009dee38)

~~~json
{
  "source": "009dee38",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee44`](#insn-009dee44)

~~~json
{
  "source": "009dee44",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee48`](#insn-009dee48)

~~~json
{
  "source": "009dee48",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee4c`](#insn-009dee4c)

~~~json
{
  "source": "009dee4c",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee58`](#insn-009dee58)

~~~json
{
  "source": "009dee58",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee5c`](#insn-009dee5c)

~~~json
{
  "source": "009dee5c",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee60`](#insn-009dee60)

~~~json
{
  "source": "009dee60",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee6c`](#insn-009dee6c)

~~~json
{
  "source": "009dee6c",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee70`](#insn-009dee70)

~~~json
{
  "source": "009dee70",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee74`](#insn-009dee74)

~~~json
{
  "source": "009dee74",
  "target": "01125038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125038",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee80`](#insn-009dee80)

~~~json
{
  "source": "009dee80",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dee84`](#insn-009dee84)

~~~json
{
  "source": "009dee84",
  "target": "0043bb68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dee88`](#insn-009dee88)

~~~json
{
  "source": "009dee88",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dee8c`](#insn-009dee8c)

~~~json
{
  "source": "009dee8c",
  "target": "009def08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dee90`](#insn-009dee90)

~~~json
{
  "source": "009dee90",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dee94`](#insn-009dee94)

~~~json
{
  "source": "009dee94",
  "target": "009def18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dee98`](#insn-009dee98)

~~~json
{
  "source": "009dee98",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dee9c`](#insn-009dee9c)

~~~json
{
  "source": "009dee9c",
  "target": "009def28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deea0`](#insn-009deea0)

~~~json
{
  "source": "009deea0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deea4`](#insn-009deea4)

~~~json
{
  "source": "009deea4",
  "target": "009def38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deea8`](#insn-009deea8)

~~~json
{
  "source": "009deea8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deeac`](#insn-009deeac)

~~~json
{
  "source": "009deeac",
  "target": "009def48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deeb0`](#insn-009deeb0)

~~~json
{
  "source": "009deeb0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deeb4`](#insn-009deeb4)

~~~json
{
  "source": "009deeb4",
  "target": "009def58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deeb8`](#insn-009deeb8)

~~~json
{
  "source": "009deeb8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deebc`](#insn-009deebc)

~~~json
{
  "source": "009deebc",
  "target": "009deec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deec0`](#insn-009deec0)

~~~json
{
  "source": "009deec0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deec4`](#insn-009deec4)

~~~json
{
  "source": "009deec4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009deecc`](#insn-009deecc)

~~~json
{
  "source": "009deecc",
  "target": "0043b1e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009deed4`](#insn-009deed4)

~~~json
{
  "source": "009deed4",
  "target": "01125030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01125030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009deedc`](#insn-009deedc)

~~~json
{
  "source": "009deedc",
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
- 参照命令 [`009deee0`](#insn-009deee0)

~~~json
{
  "source": "009deee0",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009deee8`](#insn-009deee8)

~~~json
{
  "source": "009deee8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deef0`](#insn-009deef0)

~~~json
{
  "source": "009deef0",
  "target": "009df038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deef4`](#insn-009deef4)

~~~json
{
  "source": "009deef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deef8`](#insn-009deef8)

~~~json
{
  "source": "009deef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009deefc`](#insn-009deefc)

~~~json
{
  "source": "009deefc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def08`](#insn-009def08)

~~~json
{
  "source": "009def08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def0c`](#insn-009def0c)

~~~json
{
  "source": "009def0c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def10`](#insn-009def10)

~~~json
{
  "source": "009def10",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def14`](#insn-009def14)

~~~json
{
  "source": "009def14",
  "target": "009dee98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def18`](#insn-009def18)

~~~json
{
  "source": "009def18",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def1c`](#insn-009def1c)

~~~json
{
  "source": "009def1c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def20`](#insn-009def20)

~~~json
{
  "source": "009def20",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def24`](#insn-009def24)

~~~json
{
  "source": "009def24",
  "target": "009deea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def28`](#insn-009def28)

~~~json
{
  "source": "009def28",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def2c`](#insn-009def2c)

~~~json
{
  "source": "009def2c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def30`](#insn-009def30)

~~~json
{
  "source": "009def30",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def34`](#insn-009def34)

~~~json
{
  "source": "009def34",
  "target": "009deea8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def38`](#insn-009def38)

~~~json
{
  "source": "009def38",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def3c`](#insn-009def3c)

~~~json
{
  "source": "009def3c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def40`](#insn-009def40)

~~~json
{
  "source": "009def40",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def44`](#insn-009def44)

~~~json
{
  "source": "009def44",
  "target": "009deeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def48`](#insn-009def48)

~~~json
{
  "source": "009def48",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def4c`](#insn-009def4c)

~~~json
{
  "source": "009def4c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def50`](#insn-009def50)

~~~json
{
  "source": "009def50",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def54`](#insn-009def54)

~~~json
{
  "source": "009def54",
  "target": "009deeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def58`](#insn-009def58)

~~~json
{
  "source": "009def58",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def5c`](#insn-009def5c)

~~~json
{
  "source": "009def5c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009def60`](#insn-009def60)

~~~json
{
  "source": "009def60",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def64`](#insn-009def64)

~~~json
{
  "source": "009def64",
  "target": "009deec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009def68`](#insn-009def68)

~~~json
{
  "source": "009def68",
  "target": "009deec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009df038`](#insn-009df038)

~~~json
{
  "source": "009df038",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
