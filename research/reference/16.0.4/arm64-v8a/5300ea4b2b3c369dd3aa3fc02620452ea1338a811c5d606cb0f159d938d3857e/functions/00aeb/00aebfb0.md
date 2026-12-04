# 00aebfb0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aebd2c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aeb/00aebd2c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-4ba55cb62f90d37413991e3ade96a987)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aebfb0",
  "name": "FUN_00aebfb0",
  "size": 340,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c73b8e9238486b51a370a1e95d66d88aab250a4c4fb004a9412d1143a2242760",
  "source_text_sha256": "c73b8e9238486b51a370a1e95d66d88aab250a4c4fb004a9412d1143a2242760",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aebfb0",
        "00aec103"
      ]
    ],
    "bytes_sha256": "44a3b71f9b0c96d3f0a963695fe863b846eac4f39d854be96a30485c7165d3ec",
    "instruction_count": 85,
    "instruction_bytes": 340,
    "body_bytes": 340,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007fc32c](../007fc/007fc32c.md)
- [009983a4](../00998/009983a4.md)
- [009fe994](../009fe/009fe994.md)
- [00a01ae4](../00a01/00a01ae4.md)
- [00a03640](../00a03/00a03640.md)
- [00a051d0](../00a05/00a051d0.md)
- [00ae25a0](../00ae2/00ae25a0.md)

## 呼び出し先

- [00467bd0](../00467/00467bd0.md)
- [00467e9c](../00467/00467e9c.md)
- [004682c4](../00468/004682c4.md)
- [0046cd34](../0046c/0046cd34.md)
- [0046cdf4](../0046c/0046cdf4.md)
- [00852654](../00852/00852654.md)
- [00a83cb8](../00a83/00a83cb8.md)
- [00a84870](../00a84/00a84870.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1698 bytes

~~~c

void FUN_00aebfb0(long param_1,int param_2)

{
  int iVar1;
  int iVar2;
  int iVar3;
  undefined8 uVar4;
  long lVar5;
  
  iVar2 = FUN_00a83cb8(param_1 + 0x3078,0x65);
  uVar4 = FUN_00467bd0();
  FUN_00852654();
                    /* try { // try from 00aebfec to 00bebff7 has its CatchHandler @ 00aec284 */
  iVar3 = FUN_0046cdf4();
  iVar2 = iVar2 * 0x27;
  lVar5 = FUN_00852654();
  if (param_2 == 0) {
    iVar1 = iVar2;
    if (iVar2 < 0) {
      iVar1 = iVar2 + 1;
    }
    if (iVar3 < 0) {
      iVar3 = iVar3 + 1;
    }
    param_2 = (((iVar3 >> 1) - (iVar1 >> 1)) -
              *(int *)((long)&fde_table_entry_003339e8.initial_loc + lVar5)) + 0x12;
  }
  else {
    iVar3 = iVar2 + 0x18;
    if (-0x18 < iVar2) {
      iVar3 = iVar2 + 0x17;
    }
                    /* try { // try from 00aec010 to 00bec017 has its CatchHandler @ 00aec230 */
    param_2 = param_2 - (iVar3 >> 1);
  }
                    /* try { // try from 00aec05c to 00bec067 has its CatchHandler @ 00aec23c */
  FUN_00467e9c(uVar4,0xff,0xff,0xff,0xe6);
  iVar3 = FUN_0046cd34(param_1);
                    /* try { // try from 00aec07c to 00bec083 has its CatchHandler @ 00aec22c */
  FUN_004682c4(uVar4,(int)((double)iVar3 * 0.5 + -430.0),param_2,0x35c,iVar2 + 0x17);
  FUN_00467e9c(uVar4,0,0,0,0xff);
  iVar3 = FUN_0046cd34(param_1);
  if (iVar3 < 0) {
    iVar3 = iVar3 + 1;
  }
                    /* try { // try from 00aec0c8 to 00bec0d3 has its CatchHandler @ 00aec234 */
                    /* try { // try from 00aec0d4 to 00bec1ff has its CatchHandler @ 00aebcdc */
  FUN_00a84870(0x3f800000,param_1 + 0x3078,0x65,iVar3 >> 1,param_2 + 0xd,1);
  FUN_00467e9c(uVar4,0xff,0xff,0xff,0xff);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aebfb0"></a> `00aebfb0` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00aebfb4"></a> `00aebfb4` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aebfb8"></a> `00aebfb8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aebfbc"></a> `00aebfbc` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aebfc0"></a> `00aebfc0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aebfc4"></a> `00aebfc4` | `17 0f 86 52` | mov w23,#0x3078 | `FALL_THROUGH`
<a id="insn-00aebfc8"></a> `00aebfc8` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00aebfcc"></a> `00aebfcc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aebfd0"></a> `00aebfd0` | `00 00 17 8b` | add x0,x0,x23 | `FALL_THROUGH`
<a id="insn-00aebfd4"></a> `00aebfd4` | `a1 0c 80 52` | mov w1,#0x65 | `FALL_THROUGH`
<a id="insn-00aebfd8"></a> `00aebfd8` | `38 5f fe 97` | bl 0x00a83cb8 | `UNCONDITIONAL_CALL`
<a id="insn-00aebfdc"></a> `00aebfdc` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00aebfe0"></a> `00aebfe0` | `fc ee e5 97` | bl 0x00467bd0 | `UNCONDITIONAL_CALL`
<a id="insn-00aebfe4"></a> `00aebfe4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aebfe8"></a> `00aebfe8` | `9b 99 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00aebfec"></a> `00aebfec` | `82 03 e6 97` | bl 0x0046cdf4 | `UNCONDITIONAL_CALL`
<a id="insn-00aebff0"></a> `00aebff0` | `e8 04 80 52` | mov w8,#0x27 | `FALL_THROUGH`
<a id="insn-00aebff4"></a> `00aebff4` | `d8 7e 08 1b` | mul w24,w22,w8 | `FALL_THROUGH`
<a id="insn-00aebff8"></a> `00aebff8` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00aebffc"></a> `00aebffc` | `96 99 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00aec000"></a> `00aec000` | `d5 00 00 34` | cbz w21,0x00aec018 | `CONDITIONAL_JUMP`
<a id="insn-00aec004"></a> `00aec004` | `16 5f 00 31` | adds w22,w24,#0x17 | `FALL_THROUGH`
<a id="insn-00aec008"></a> `00aec008` | `08 63 00 11` | add w8,w24,#0x18 | `FALL_THROUGH`
<a id="insn-00aec00c"></a> `00aec00c` | `08 b1 96 1a` | csel w8,w8,w22,lt | `FALL_THROUGH`
<a id="insn-00aec010"></a> `00aec010` | `b5 06 88 4b` | sub w21,w21,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00aec014"></a> `00aec014` | `0d 00 00 14` | b 0x00aec048 | `UNCONDITIONAL_JUMP`
<a id="insn-00aec018"></a> `00aec018` | `1f 03 00 71` | cmp w24,#0x0 | `FALL_THROUGH`
<a id="insn-00aec01c"></a> `00aec01c` | `0a 3d 87 52` | mov w10,#0x39e8 | `FALL_THROUGH`
<a id="insn-00aec020"></a> `00aec020` | `08 a7 98 1a` | cinc w8,w24,lt | `FALL_THROUGH`
<a id="insn-00aec024"></a> `00aec024` | `df 02 00 71` | cmp w22,#0x0 | `FALL_THROUGH`
<a id="insn-00aec028"></a> `00aec028` | `6a 06 a0 72` | movk w10,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00aec02c"></a> `00aec02c` | `c9 a6 96 1a` | cinc w9,w22,lt | `FALL_THROUGH`
<a id="insn-00aec030"></a> `00aec030` | `16 5f 00 11` | add w22,w24,#0x17 | `FALL_THROUGH`
<a id="insn-00aec034"></a> `00aec034` | `29 7d 01 13` | asr w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00aec038"></a> `00aec038` | `28 05 88 4b` | sub w8,w9,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00aec03c"></a> `00aec03c` | `09 68 6a b8` | ldr w9,[x0, x10, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aec040"></a> `00aec040` | `08 01 09 4b` | sub w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00aec044"></a> `00aec044` | `15 49 00 11` | add w21,w8,#0x12 | `FALL_THROUGH`
<a id="insn-00aec048"></a> `00aec048` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aec04c"></a> `00aec04c` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00aec050"></a> `00aec050` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00aec054"></a> `00aec054` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00aec058"></a> `00aec058` | `c4 1c 80 52` | mov w4,#0xe6 | `FALL_THROUGH`
<a id="insn-00aec05c"></a> `00aec05c` | `90 ef e5 97` | bl 0x00467e9c | `UNCONDITIONAL_CALL`
<a id="insn-00aec060"></a> `00aec060` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aec064"></a> `00aec064` | `34 03 e6 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00aec068"></a> `00aec068` | `08 00 dc d2` | mov x8,#0xe00000000000 | `FALL_THROUGH`
<a id="insn-00aec06c"></a> `00aec06c` | `00 00 62 1e` | scvtf d0,w0 | `FALL_THROUGH`
<a id="insn-00aec070"></a> `00aec070` | `01 10 6c 1e` | fmov d1,0x3fe0000000000000 | `FALL_THROUGH`
<a id="insn-00aec074"></a> `00aec074` | `48 0f f8 f2` | movk x8,#0xc07a, LSL #48 | `FALL_THROUGH`
<a id="insn-00aec078"></a> `00aec078` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aec07c"></a> `00aec07c` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-00aec080"></a> `00aec080` | `02 01 67 9e` | fmov d2,x8 | `FALL_THROUGH`
<a id="insn-00aec084"></a> `00aec084` | `83 6b 80 52` | mov w3,#0x35c | `FALL_THROUGH`
<a id="insn-00aec088"></a> `00aec088` | `e4 03 16 2a` | mov w4,w22 | `FALL_THROUGH`
<a id="insn-00aec08c"></a> `00aec08c` | `00 08 41 1f` | fmadd d0,d0,d1,d2 | `FALL_THROUGH`
<a id="insn-00aec090"></a> `00aec090` | `01 00 78 1e` | fcvtzs w1,d0 | `FALL_THROUGH`
<a id="insn-00aec094"></a> `00aec094` | `8c f0 e5 97` | bl 0x004682c4 | `UNCONDITIONAL_CALL`
<a id="insn-00aec098"></a> `00aec098` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aec09c"></a> `00aec09c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aec0a0"></a> `00aec0a0` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aec0a4"></a> `00aec0a4` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00aec0a8"></a> `00aec0a8` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00aec0ac"></a> `00aec0ac` | `7c ef e5 97` | bl 0x00467e9c | `UNCONDITIONAL_CALL`
<a id="insn-00aec0b0"></a> `00aec0b0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aec0b4"></a> `00aec0b4` | `20 03 e6 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00aec0b8"></a> `00aec0b8` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00aec0bc"></a> `00aec0bc` | `00 10 2e 1e` | fmov s0,0x3f800000 | `FALL_THROUGH`
<a id="insn-00aec0c0"></a> `00aec0c0` | `a3 36 00 11` | add w3,w21,#0xd | `FALL_THROUGH`
<a id="insn-00aec0c4"></a> `00aec0c4` | `08 a4 80 1a` | cinc w8,w0,lt | `FALL_THROUGH`
<a id="insn-00aec0c8"></a> `00aec0c8` | `60 02 17 8b` | add x0,x19,x23 | `FALL_THROUGH`
<a id="insn-00aec0cc"></a> `00aec0cc` | `a1 0c 80 52` | mov w1,#0x65 | `FALL_THROUGH`
<a id="insn-00aec0d0"></a> `00aec0d0` | `02 7d 01 13` | asr w2,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00aec0d4"></a> `00aec0d4` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00aec0d8"></a> `00aec0d8` | `e6 61 fe 97` | bl 0x00a84870 | `UNCONDITIONAL_CALL`
<a id="insn-00aec0dc"></a> `00aec0dc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aec0e0"></a> `00aec0e0` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00aec0e4"></a> `00aec0e4` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00aec0e8"></a> `00aec0e8` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00aec0ec"></a> `00aec0ec` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00aec0f0"></a> `00aec0f0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aec0f4"></a> `00aec0f4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aec0f8"></a> `00aec0f8` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aec0fc"></a> `00aec0fc` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00aec100"></a> `00aec100` | `67 ef e5 17` | b 0x00467e9c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aebfb0`](#insn-00aebfb0) 範囲 `[['00aebfb0', '00aebfeb']]`
  - `FALL_THROUGH` [`00aebfe8`](#insn-00aebfe8) → [`00aebfec`](#insn-00aebfec)
- ブロック [`00aebfec`](#insn-00aebfec) 範囲 `[['00aebfec', '00aec003']]`
  - `CONDITIONAL_JUMP` [`00aec000`](#insn-00aec000) → [`00aec018`](#insn-00aec018)
  - `FALL_THROUGH` [`00aec000`](#insn-00aec000) → [`00aec004`](#insn-00aec004)
- ブロック [`00aec004`](#insn-00aec004) 範囲 `[['00aec004', '00aec00f']]`
  - `FALL_THROUGH` [`00aec00c`](#insn-00aec00c) → [`00aec010`](#insn-00aec010)
- ブロック [`00aec010`](#insn-00aec010) 範囲 `[['00aec010', '00aec017']]`
  - `UNCONDITIONAL_JUMP` [`00aec014`](#insn-00aec014) → [`00aec048`](#insn-00aec048)
- ブロック [`00aec018`](#insn-00aec018) 範囲 `[['00aec018', '00aec047']]`
  - `FALL_THROUGH` [`00aec044`](#insn-00aec044) → [`00aec048`](#insn-00aec048)
- ブロック [`00aec048`](#insn-00aec048) 範囲 `[['00aec048', '00aec05b']]`
  - `FALL_THROUGH` [`00aec058`](#insn-00aec058) → [`00aec05c`](#insn-00aec05c)
- ブロック [`00aec05c`](#insn-00aec05c) 範囲 `[['00aec05c', '00aec07b']]`
  - `FALL_THROUGH` [`00aec078`](#insn-00aec078) → [`00aec07c`](#insn-00aec07c)
- ブロック [`00aec07c`](#insn-00aec07c) 範囲 `[['00aec07c', '00aec0c7']]`
  - `FALL_THROUGH` [`00aec0c4`](#insn-00aec0c4) → [`00aec0c8`](#insn-00aec0c8)
- ブロック [`00aec0c8`](#insn-00aec0c8) 範囲 `[['00aec0c8', '00aec0d3']]`
  - `FALL_THROUGH` [`00aec0d0`](#insn-00aec0d0) → [`00aec0d4`](#insn-00aec0d4)
- ブロック [`00aec0d4`](#insn-00aec0d4) 範囲 `[['00aec0d4', '00aec103']]`

## 命令位置別の参照

- [`00aebfb0`](#insn-00aebfb0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aebfb4`](#insn-00aebfb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aebfb8`](#insn-00aebfb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aebfbc`](#insn-00aebfbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aebfd8`](#insn-00aebfd8) → [`00a83cb8`](../00a83/00a83cb8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a83cb8` · 推定シンボル `None` · 推定型 `None`
- [`00aebfe0`](#insn-00aebfe0) → [`00467bd0`](../00467/00467bd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467bd0` · 推定シンボル `None` · 推定型 `None`
- [`00aebfe8`](#insn-00aebfe8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00aebfec`](#insn-00aebfec) → [`0046cdf4`](../0046c/0046cdf4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cdf4` · 推定シンボル `None` · 推定型 `None`
- [`00aebffc`](#insn-00aebffc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00aec000`](#insn-00aec000) → [`00aec018`](#insn-00aec018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec014`](#insn-00aec014) → [`00aec048`](#insn-00aec048) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec03c`](#insn-00aec03c) → `003339e8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aec05c`](#insn-00aec05c) → [`00467e9c`](../00467/00467e9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467e9c` · 推定シンボル `None` · 推定型 `None`
- [`00aec064`](#insn-00aec064) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00aec094`](#insn-00aec094) → [`004682c4`](../00468/004682c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004682c4` · 推定シンボル `None` · 推定型 `None`
- [`00aec0ac`](#insn-00aec0ac) → [`00467e9c`](../00467/00467e9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467e9c` · 推定シンボル `None` · 推定型 `None`
- [`00aec0b4`](#insn-00aec0b4) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00aec0d8`](#insn-00aec0d8) → [`00a84870`](../00a84/00a84870.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a84870` · 推定シンボル `None` · 推定型 `None`
- [`00aec0f0`](#insn-00aec0f0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec0f4`](#insn-00aec0f4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec0f8`](#insn-00aec0f8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec0fc`](#insn-00aec0fc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aec100`](#insn-00aec100) → [`00467e9c`](../00467/00467e9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467e9c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aebfb0`](#insn-00aebfb0)

~~~json
{
  "source": "00aebfb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aebfb4`](#insn-00aebfb4)

~~~json
{
  "source": "00aebfb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aebfb8`](#insn-00aebfb8)

~~~json
{
  "source": "00aebfb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aebfbc`](#insn-00aebfbc)

~~~json
{
  "source": "00aebfbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aebfd8`](#insn-00aebfd8)

~~~json
{
  "source": "00aebfd8",
  "target": "00a83cb8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aebfe0`](#insn-00aebfe0)

~~~json
{
  "source": "00aebfe0",
  "target": "00467bd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aebfe8`](#insn-00aebfe8)

~~~json
{
  "source": "00aebfe8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aebfec`](#insn-00aebfec)

~~~json
{
  "source": "00aebfec",
  "target": "0046cdf4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aebffc`](#insn-00aebffc)

~~~json
{
  "source": "00aebffc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec000`](#insn-00aec000)

~~~json
{
  "source": "00aec000",
  "target": "00aec018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec014`](#insn-00aec014)

~~~json
{
  "source": "00aec014",
  "target": "00aec048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec03c`](#insn-00aec03c)

~~~json
{
  "source": "00aec03c",
  "target": "003339e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003339e8",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "38c76a0074780900",
  "capture_start": "003339e8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aec05c`](#insn-00aec05c)

~~~json
{
  "source": "00aec05c",
  "target": "00467e9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec064`](#insn-00aec064)

~~~json
{
  "source": "00aec064",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec094`](#insn-00aec094)

~~~json
{
  "source": "00aec094",
  "target": "004682c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec0ac`](#insn-00aec0ac)

~~~json
{
  "source": "00aec0ac",
  "target": "00467e9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec0b4`](#insn-00aec0b4)

~~~json
{
  "source": "00aec0b4",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec0d8`](#insn-00aec0d8)

~~~json
{
  "source": "00aec0d8",
  "target": "00a84870",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aec0f0`](#insn-00aec0f0)

~~~json
{
  "source": "00aec0f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec0f4`](#insn-00aec0f4)

~~~json
{
  "source": "00aec0f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec0f8`](#insn-00aec0f8)

~~~json
{
  "source": "00aec0f8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec0fc`](#insn-00aec0fc)

~~~json
{
  "source": "00aec0fc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aec100`](#insn-00aec100)

~~~json
{
  "source": "00aec100",
  "target": "00467e9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
