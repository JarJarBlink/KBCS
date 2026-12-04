# 00c2bcac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c2ba28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2ba28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0018.md#compare-da8d7e5b5eed2f7a6bd16a6739b35e4b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2bcac",
  "name": "_ZNKSt6__ndk115__codecvt_utf16IwLb1EE6do_outER9mbstate_tPKwS5_RS5_PcS7_RS7_",
  "size": 212,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "df72e2486e87e3428b62f823eabb483b320954a450af7f78c7489b170e707c3d",
  "source_text_sha256": "df72e2486e87e3428b62f823eabb483b320954a450af7f78c7489b170e707c3d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2bcac",
        "00c2bd7f"
      ]
    ],
    "bytes_sha256": "06c671ab25216d05790a04a670c179d698088658f0e39e259f71bb1c68eb9041",
    "instruction_count": 53,
    "instruction_bytes": 212,
    "body_bytes": 212,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1475 bytes

~~~c

undefined8
_ZNKSt6__ndk115__codecvt_utf16IwLb1EE6do_outER9mbstate_tPKwS5_RS5_PcS7_RS7_
          (long param_1,undefined8 param_2,uint *param_3,uint *param_4,undefined8 *param_5,
          byte *param_6,long param_7,undefined8 *param_8)

{
  int iVar1;
  uint uVar2;
  undefined8 uVar3;
  byte *pbVar4;
  ulong uVar5;
  
  uVar5 = *(ulong *)(param_1 + 0x18);
  if ((*(byte *)(param_1 + 0x20) >> 1 & 1) != 0) {
    if (param_7 - (long)param_6 < 2) {
LAB_00c2bcc8:
      uVar3 = 1;
      goto LAB_00c2bd74;
    }
    param_6[0] = 0xff;
    param_6[1] = 0xfe;
    param_6 = param_6 + 2;
  }
  for (; param_3 < param_4; param_3 = param_3 + 1) {
    uVar2 = *param_3;
                    /* catch() { ... } // from try @ 00c2bc78 with catch @ 00c2bcfc */
    if (uVar2 >> 0xb == 0x1b || uVar5 < uVar2) {
      uVar3 = 2;
      goto LAB_00c2bd74;
    }
    if ((uVar2 & 0xffff0000) == 0) {
      if (param_7 - (long)param_6 < 2) goto LAB_00c2bcc8;
      pbVar4 = param_6 + 2;
      *(short *)param_6 = (short)uVar2;
    }
    else {
      if (param_7 - (long)param_6 < 4) goto LAB_00c2bcc8;
      param_6[2] = (byte)uVar2;
      iVar1 = (uVar2 >> 10 & 0x7c0) + 0x3fc0;
      param_6[3] = (byte)(uVar2 >> 8) & 3 | 0xdc;
      pbVar4 = param_6 + 4;
      *param_6 = (byte)iVar1 | (byte)(uVar2 >> 10) & 0x3f;
      param_6[1] = (byte)((uint)iVar1 >> 8) | 0xd8;
    }
    param_6 = pbVar4;
  }
  uVar3 = 0;
LAB_00c2bd74:
  *param_5 = param_3;
  *param_8 = param_6;
  return uVar3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2bcac"></a> `00c2bcac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c2bcb0"></a> `00c2bcb0` | `09 80 40 39` | ldrb w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00c2bcb4"></a> `00c2bcb4` | `08 0c 40 f9` | ldr x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00c2bcb8"></a> `00c2bcb8` | `09 01 08 36` | tbz w9,#0x1,0x00c2bcd8 | `CONDITIONAL_JUMP`
<a id="insn-00c2bcbc"></a> `00c2bcbc` | `c9 00 05 cb` | sub x9,x6,x5 | `FALL_THROUGH`
<a id="insn-00c2bcc0"></a> `00c2bcc0` | `3f 09 00 f1` | cmp x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c2bcc4"></a> `00c2bcc4` | `6a 00 00 54` | b.ge 0x00c2bcd0 | `CONDITIONAL_JUMP`
<a id="insn-00c2bcc8"></a> `00c2bcc8` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c2bccc"></a> `00c2bccc` | `2a 00 00 14` | b 0x00c2bd74 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2bcd0"></a> `00c2bcd0` | `e9 df 9f 52` | mov w9,#0xfeff | `FALL_THROUGH`
<a id="insn-00c2bcd4"></a> `00c2bcd4` | `a9 24 00 78` | strh w9,[x5], #0x2 | `FALL_THROUGH`
<a id="insn-00c2bcd8"></a> `00c2bcd8` | `5f 00 03 eb` | cmp x2,x3 | `FALL_THROUGH`
<a id="insn-00c2bcdc"></a> `00c2bcdc` | `62 04 00 54` | b.cs 0x00c2bd68 | `CONDITIONAL_JUMP`
<a id="insn-00c2bce0"></a> `00c2bce0` | `09 f8 87 52` | mov w9,#0x3fc0 | `FALL_THROUGH`
<a id="insn-00c2bce4"></a> `00c2bce4` | `0a 1b 80 52` | mov w10,#0xd8 | `FALL_THROUGH`
<a id="insn-00c2bce8"></a> `00c2bce8` | `04 00 00 14` | b 0x00c2bcf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2bcec"></a> `00c2bcec` | `42 10 00 91` | add x2,x2,#0x4 | `FALL_THROUGH`
<a id="insn-00c2bcf0"></a> `00c2bcf0` | `5f 00 03 eb` | cmp x2,x3 | `FALL_THROUGH`
<a id="insn-00c2bcf4"></a> `00c2bcf4` | `a2 03 00 54` | b.cs 0x00c2bd68 | `CONDITIONAL_JUMP`
<a id="insn-00c2bcf8"></a> `00c2bcf8` | `4b 00 40 b9` | ldr w11,[x2] | `FALL_THROUGH`
<a id="insn-00c2bcfc"></a> `00c2bcfc` | `6c 7d 0b 53` | lsr w12,w11,#0xb | `FALL_THROUGH`
<a id="insn-00c2bd00"></a> `00c2bd00` | `9f 6d 00 71` | cmp w12,#0x1b | `FALL_THROUGH`
<a id="insn-00c2bd04"></a> `00c2bd04` | `00 11 4b fa` | ccmp x8,x11,#0x0,ne | `FALL_THROUGH`
<a id="insn-00c2bd08"></a> `00c2bd08` | `43 03 00 54` | b.cc 0x00c2bd70 | `CONDITIONAL_JUMP`
<a id="insn-00c2bd0c"></a> `00c2bd0c` | `6d 7d 10 53` | lsr w13,w11,#0x10 | `FALL_THROUGH`
<a id="insn-00c2bd10"></a> `00c2bd10` | `cc 00 05 cb` | sub x12,x6,x5 | `FALL_THROUGH`
<a id="insn-00c2bd14"></a> `00c2bd14` | `ad 00 00 35` | cbnz w13,0x00c2bd28 | `CONDITIONAL_JUMP`
<a id="insn-00c2bd18"></a> `00c2bd18` | `9f 09 00 f1` | cmp x12,#0x2 | `FALL_THROUGH`
<a id="insn-00c2bd1c"></a> `00c2bd1c` | `6b fd ff 54` | b.lt 0x00c2bcc8 | `CONDITIONAL_JUMP`
<a id="insn-00c2bd20"></a> `00c2bd20` | `ab 24 00 78` | strh w11,[x5], #0x2 | `FALL_THROUGH`
<a id="insn-00c2bd24"></a> `00c2bd24` | `f2 ff ff 17` | b 0x00c2bcec | `UNCONDITIONAL_JUMP`
<a id="insn-00c2bd28"></a> `00c2bd28` | `9f 11 00 f1` | cmp x12,#0x4 | `FALL_THROUGH`
<a id="insn-00c2bd2c"></a> `00c2bd2c` | `eb fc ff 54` | b.lt 0x00c2bcc8 | `CONDITIONAL_JUMP`
<a id="insn-00c2bd30"></a> `00c2bd30` | `6c 7d 0a 53` | lsr w12,w11,#0xa | `FALL_THROUGH`
<a id="insn-00c2bd34"></a> `00c2bd34` | `8e 1b 80 52` | mov w14,#0xdc | `FALL_THROUGH`
<a id="insn-00c2bd38"></a> `00c2bd38` | `ab 08 00 39` | strb w11,[x5, #0x2] | `FALL_THROUGH`
<a id="insn-00c2bd3c"></a> `00c2bd3c` | `6e 25 08 33` | bfxil w14,w11,#0x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c2bd40"></a> `00c2bd40` | `8c 11 1a 12` | and w12,w12,#0x7c0 | `FALL_THROUGH`
<a id="insn-00c2bd44"></a> `00c2bd44` | `8c 01 09 0b` | add w12,w12,w9 | `FALL_THROUGH`
<a id="insn-00c2bd48"></a> `00c2bd48` | `ae 0c 00 39` | strb w14,[x5, #0x3] | `FALL_THROUGH`
<a id="insn-00c2bd4c"></a> `00c2bd4c` | `4d 21 4c 2a` | orr w13,w10,w12, LSR #0x8 | `FALL_THROUGH`
<a id="insn-00c2bd50"></a> `00c2bd50` | `6c 3d 0a 33` | bfxil w12,w11,#0xa,#0x6 | `FALL_THROUGH`
<a id="insn-00c2bd54"></a> `00c2bd54` | `ab 10 00 91` | add x11,x5,#0x4 | `FALL_THROUGH`
<a id="insn-00c2bd58"></a> `00c2bd58` | `ac 00 00 39` | strb w12,[x5] | `FALL_THROUGH`
<a id="insn-00c2bd5c"></a> `00c2bd5c` | `ad 04 00 39` | strb w13,[x5, #0x1] | `FALL_THROUGH`
<a id="insn-00c2bd60"></a> `00c2bd60` | `e5 03 0b aa` | mov x5,x11 | `FALL_THROUGH`
<a id="insn-00c2bd64"></a> `00c2bd64` | `e2 ff ff 17` | b 0x00c2bcec | `UNCONDITIONAL_JUMP`
<a id="insn-00c2bd68"></a> `00c2bd68` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c2bd6c"></a> `00c2bd6c` | `02 00 00 14` | b 0x00c2bd74 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2bd70"></a> `00c2bd70` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00c2bd74"></a> `00c2bd74` | `82 00 00 f9` | str x2,[x4] | `FALL_THROUGH`
<a id="insn-00c2bd78"></a> `00c2bd78` | `e5 00 00 f9` | str x5,[x7] | `FALL_THROUGH`
<a id="insn-00c2bd7c"></a> `00c2bd7c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2bcac`](#insn-00c2bcac) 範囲 `[['00c2bcac', '00c2bcbb']]`
  - `CONDITIONAL_JUMP` [`00c2bcb8`](#insn-00c2bcb8) → [`00c2bcd8`](#insn-00c2bcd8)
  - `FALL_THROUGH` [`00c2bcb8`](#insn-00c2bcb8) → [`00c2bcbc`](#insn-00c2bcbc)
- ブロック [`00c2bcbc`](#insn-00c2bcbc) 範囲 `[['00c2bcbc', '00c2bcc7']]`
  - `CONDITIONAL_JUMP` [`00c2bcc4`](#insn-00c2bcc4) → [`00c2bcd0`](#insn-00c2bcd0)
  - `FALL_THROUGH` [`00c2bcc4`](#insn-00c2bcc4) → [`00c2bcc8`](#insn-00c2bcc8)
- ブロック [`00c2bcc8`](#insn-00c2bcc8) 範囲 `[['00c2bcc8', '00c2bccf']]`
  - `UNCONDITIONAL_JUMP` [`00c2bccc`](#insn-00c2bccc) → [`00c2bd74`](#insn-00c2bd74)
- ブロック [`00c2bcd0`](#insn-00c2bcd0) 範囲 `[['00c2bcd0', '00c2bcd7']]`
  - `FALL_THROUGH` [`00c2bcd4`](#insn-00c2bcd4) → [`00c2bcd8`](#insn-00c2bcd8)
- ブロック [`00c2bcd8`](#insn-00c2bcd8) 範囲 `[['00c2bcd8', '00c2bcdf']]`
  - `CONDITIONAL_JUMP` [`00c2bcdc`](#insn-00c2bcdc) → [`00c2bd68`](#insn-00c2bd68)
  - `FALL_THROUGH` [`00c2bcdc`](#insn-00c2bcdc) → [`00c2bce0`](#insn-00c2bce0)
- ブロック [`00c2bce0`](#insn-00c2bce0) 範囲 `[['00c2bce0', '00c2bceb']]`
  - `UNCONDITIONAL_JUMP` [`00c2bce8`](#insn-00c2bce8) → [`00c2bcf8`](#insn-00c2bcf8)
- ブロック [`00c2bcec`](#insn-00c2bcec) 範囲 `[['00c2bcec', '00c2bcf7']]`
  - `CONDITIONAL_JUMP` [`00c2bcf4`](#insn-00c2bcf4) → [`00c2bd68`](#insn-00c2bd68)
  - `FALL_THROUGH` [`00c2bcf4`](#insn-00c2bcf4) → [`00c2bcf8`](#insn-00c2bcf8)
- ブロック [`00c2bcf8`](#insn-00c2bcf8) 範囲 `[['00c2bcf8', '00c2bcfb']]`
  - `FALL_THROUGH` [`00c2bcf8`](#insn-00c2bcf8) → [`00c2bcfc`](#insn-00c2bcfc)
- ブロック [`00c2bcfc`](#insn-00c2bcfc) 範囲 `[['00c2bcfc', '00c2bd0b']]`
  - `CONDITIONAL_JUMP` [`00c2bd08`](#insn-00c2bd08) → [`00c2bd70`](#insn-00c2bd70)
  - `FALL_THROUGH` [`00c2bd08`](#insn-00c2bd08) → [`00c2bd0c`](#insn-00c2bd0c)
- ブロック [`00c2bd0c`](#insn-00c2bd0c) 範囲 `[['00c2bd0c', '00c2bd17']]`
  - `CONDITIONAL_JUMP` [`00c2bd14`](#insn-00c2bd14) → [`00c2bd28`](#insn-00c2bd28)
  - `FALL_THROUGH` [`00c2bd14`](#insn-00c2bd14) → [`00c2bd18`](#insn-00c2bd18)
- ブロック [`00c2bd18`](#insn-00c2bd18) 範囲 `[['00c2bd18', '00c2bd1f']]`
  - `CONDITIONAL_JUMP` [`00c2bd1c`](#insn-00c2bd1c) → [`00c2bcc8`](#insn-00c2bcc8)
  - `FALL_THROUGH` [`00c2bd1c`](#insn-00c2bd1c) → [`00c2bd20`](#insn-00c2bd20)
- ブロック [`00c2bd20`](#insn-00c2bd20) 範囲 `[['00c2bd20', '00c2bd27']]`
  - `UNCONDITIONAL_JUMP` [`00c2bd24`](#insn-00c2bd24) → [`00c2bcec`](#insn-00c2bcec)
- ブロック [`00c2bd28`](#insn-00c2bd28) 範囲 `[['00c2bd28', '00c2bd2f']]`
  - `CONDITIONAL_JUMP` [`00c2bd2c`](#insn-00c2bd2c) → [`00c2bcc8`](#insn-00c2bcc8)
  - `FALL_THROUGH` [`00c2bd2c`](#insn-00c2bd2c) → [`00c2bd30`](#insn-00c2bd30)
- ブロック [`00c2bd30`](#insn-00c2bd30) 範囲 `[['00c2bd30', '00c2bd67']]`
  - `UNCONDITIONAL_JUMP` [`00c2bd64`](#insn-00c2bd64) → [`00c2bcec`](#insn-00c2bcec)
- ブロック [`00c2bd68`](#insn-00c2bd68) 範囲 `[['00c2bd68', '00c2bd6f']]`
  - `UNCONDITIONAL_JUMP` [`00c2bd6c`](#insn-00c2bd6c) → [`00c2bd74`](#insn-00c2bd74)
- ブロック [`00c2bd70`](#insn-00c2bd70) 範囲 `[['00c2bd70', '00c2bd73']]`
  - `FALL_THROUGH` [`00c2bd70`](#insn-00c2bd70) → [`00c2bd74`](#insn-00c2bd74)
- ブロック [`00c2bd74`](#insn-00c2bd74) 範囲 `[['00c2bd74', '00c2bd7f']]`

## 命令位置別の参照

- [`00c2bcb8`](#insn-00c2bcb8) → [`00c2bcd8`](#insn-00c2bcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bcc4`](#insn-00c2bcc4) → [`00c2bcd0`](#insn-00c2bcd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bccc`](#insn-00c2bccc) → [`00c2bd74`](#insn-00c2bd74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bcdc`](#insn-00c2bcdc) → [`00c2bd68`](#insn-00c2bd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bce8`](#insn-00c2bce8) → [`00c2bcf8`](#insn-00c2bcf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bcf4`](#insn-00c2bcf4) → [`00c2bd68`](#insn-00c2bd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd08`](#insn-00c2bd08) → [`00c2bd70`](#insn-00c2bd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd14`](#insn-00c2bd14) → [`00c2bd28`](#insn-00c2bd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd1c`](#insn-00c2bd1c) → [`00c2bcc8`](#insn-00c2bcc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd24`](#insn-00c2bd24) → [`00c2bcec`](#insn-00c2bcec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd2c`](#insn-00c2bd2c) → [`00c2bcc8`](#insn-00c2bcc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd64`](#insn-00c2bd64) → [`00c2bcec`](#insn-00c2bcec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2bd6c`](#insn-00c2bd6c) → [`00c2bd74`](#insn-00c2bd74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2bcb8`](#insn-00c2bcb8)

~~~json
{
  "source": "00c2bcb8",
  "target": "00c2bcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bcc4`](#insn-00c2bcc4)

~~~json
{
  "source": "00c2bcc4",
  "target": "00c2bcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bccc`](#insn-00c2bccc)

~~~json
{
  "source": "00c2bccc",
  "target": "00c2bd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bcdc`](#insn-00c2bcdc)

~~~json
{
  "source": "00c2bcdc",
  "target": "00c2bd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bce8`](#insn-00c2bce8)

~~~json
{
  "source": "00c2bce8",
  "target": "00c2bcf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bcf4`](#insn-00c2bcf4)

~~~json
{
  "source": "00c2bcf4",
  "target": "00c2bd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd08`](#insn-00c2bd08)

~~~json
{
  "source": "00c2bd08",
  "target": "00c2bd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd14`](#insn-00c2bd14)

~~~json
{
  "source": "00c2bd14",
  "target": "00c2bd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd1c`](#insn-00c2bd1c)

~~~json
{
  "source": "00c2bd1c",
  "target": "00c2bcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd24`](#insn-00c2bd24)

~~~json
{
  "source": "00c2bd24",
  "target": "00c2bcec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd2c`](#insn-00c2bd2c)

~~~json
{
  "source": "00c2bd2c",
  "target": "00c2bcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd64`](#insn-00c2bd64)

~~~json
{
  "source": "00c2bd64",
  "target": "00c2bcec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2bd6c`](#insn-00c2bd6c)

~~~json
{
  "source": "00c2bd6c",
  "target": "00c2bd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
