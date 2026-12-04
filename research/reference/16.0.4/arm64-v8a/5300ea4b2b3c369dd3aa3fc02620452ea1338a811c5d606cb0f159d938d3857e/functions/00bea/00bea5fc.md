# 00bea5fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0063.md#review-a49838131d9473f5c8dcb3eebbcffc52)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bea5fc",
  "name": "FUN_00bea5fc",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1fb8603bf3ef349fe05737ec364e141098657becc21f7413c6ea0370d8041058",
  "source_text_sha256": "1fb8603bf3ef349fe05737ec364e141098657becc21f7413c6ea0370d8041058",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bea5fc",
        "00bea723"
      ]
    ],
    "bytes_sha256": "80d8c1d4f692d7efe2bbe2b5a82f5f3b3076665ed8038558ff5d1f4848ea3f3f",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be357c](../00be3/00be357c.md)
- [00bea33c](../00bea/00bea33c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1481 bytes

~~~c

void FUN_00bea5fc(byte *param_1,byte *param_2,byte *param_3,byte *param_4,byte *param_5)

{
  byte bVar1;
  byte bVar2;
  byte bVar3;
  
  bVar1 = *param_2;
  bVar2 = *param_1;
  bVar3 = *param_3;
  if (bVar1 < bVar2) {
    if (bVar3 < bVar1) {
      *param_1 = bVar3;
    }
    else {
      *param_1 = bVar1;
      *param_2 = bVar2;
      bVar3 = *param_3;
      if (bVar2 <= bVar3) goto LAB_00bea67c;
      *param_2 = bVar3;
    }
    *param_3 = bVar2;
    bVar3 = bVar2;
  }
  else if (bVar3 < bVar1) {
    *param_2 = bVar3;
    *param_3 = bVar1;
    bVar2 = *param_1;
    bVar3 = bVar1;
    if (*param_2 < bVar2) {
      *param_1 = *param_2;
      *param_2 = bVar2;
      bVar3 = *param_3;
    }
  }
LAB_00bea67c:
  if (*param_4 < bVar3) {
    *param_3 = *param_4;
    *param_4 = bVar3;
    bVar1 = *param_2;
    if (*param_3 < bVar1) {
      *param_2 = *param_3;
      *param_3 = bVar1;
      bVar1 = *param_1;
      if (*param_2 < bVar1) {
        *param_1 = *param_2;
        *param_2 = bVar1;
      }
    }
  }
  bVar1 = *param_4;
  if (*param_5 < bVar1) {
    *param_4 = *param_5;
    *param_5 = bVar1;
    bVar1 = *param_3;
    if (*param_4 < bVar1) {
      *param_3 = *param_4;
      *param_4 = bVar1;
      bVar1 = *param_2;
      if (*param_3 < bVar1) {
        *param_2 = *param_3;
        *param_3 = bVar1;
        bVar1 = *param_1;
        if (*param_2 < bVar1) {
          *param_1 = *param_2;
          *param_2 = bVar1;
        }
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bea5fc"></a> `00bea5fc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bea600"></a> `00bea600` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea604"></a> `00bea604` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bea608"></a> `00bea608` | `4a 00 40 39` | ldrb w10,[x2] | `FALL_THROUGH`
<a id="insn-00bea60c"></a> `00bea60c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea610"></a> `00bea610` | `a2 00 00 54` | b.cs 0x00bea624 | `CONDITIONAL_JUMP`
<a id="insn-00bea614"></a> `00bea614` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00bea618"></a> `00bea618` | `e2 01 00 54` | b.cs 0x00bea654 | `CONDITIONAL_JUMP`
<a id="insn-00bea61c"></a> `00bea61c` | `0a 00 00 39` | strb w10,[x0] | `FALL_THROUGH`
<a id="insn-00bea620"></a> `00bea620` | `13 00 00 14` | b 0x00bea66c | `UNCONDITIONAL_JUMP`
<a id="insn-00bea624"></a> `00bea624` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00bea628"></a> `00bea628` | `82 02 00 54` | b.cs 0x00bea678 | `CONDITIONAL_JUMP`
<a id="insn-00bea62c"></a> `00bea62c` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00bea630"></a> `00bea630` | `48 00 00 39` | strb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea634"></a> `00bea634` | `29 00 40 39` | ldrb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea638"></a> `00bea638` | `0a 00 40 39` | ldrb w10,[x0] | `FALL_THROUGH`
<a id="insn-00bea63c"></a> `00bea63c` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00bea640"></a> `00bea640` | `e2 01 00 54` | b.cs 0x00bea67c | `CONDITIONAL_JUMP`
<a id="insn-00bea644"></a> `00bea644` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bea648"></a> `00bea648` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00bea64c"></a> `00bea64c` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea650"></a> `00bea650` | `0b 00 00 14` | b 0x00bea67c | `UNCONDITIONAL_JUMP`
<a id="insn-00bea654"></a> `00bea654` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bea658"></a> `00bea658` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea65c"></a> `00bea65c` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea660"></a> `00bea660` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea664"></a> `00bea664` | `c2 00 00 54` | b.cs 0x00bea67c | `CONDITIONAL_JUMP`
<a id="insn-00bea668"></a> `00bea668` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea66c"></a> `00bea66c` | `e8 03 09 2a` | mov w8,w9 | `FALL_THROUGH`
<a id="insn-00bea670"></a> `00bea670` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00bea674"></a> `00bea674` | `02 00 00 14` | b 0x00bea67c | `UNCONDITIONAL_JUMP`
<a id="insn-00bea678"></a> `00bea678` | `e8 03 0a 2a` | mov w8,w10 | `FALL_THROUGH`
<a id="insn-00bea67c"></a> `00bea67c` | `69 00 40 39` | ldrb w9,[x3] | `FALL_THROUGH`
<a id="insn-00bea680"></a> `00bea680` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bea684"></a> `00bea684` | `e2 01 00 54` | b.cs 0x00bea6c0 | `CONDITIONAL_JUMP`
<a id="insn-00bea688"></a> `00bea688` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00bea68c"></a> `00bea68c` | `68 00 00 39` | strb w8,[x3] | `FALL_THROUGH`
<a id="insn-00bea690"></a> `00bea690` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea694"></a> `00bea694` | `29 00 40 39` | ldrb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea698"></a> `00bea698` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea69c"></a> `00bea69c` | `22 01 00 54` | b.cs 0x00bea6c0 | `CONDITIONAL_JUMP`
<a id="insn-00bea6a0"></a> `00bea6a0` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea6a4"></a> `00bea6a4` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00bea6a8"></a> `00bea6a8` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea6ac"></a> `00bea6ac` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bea6b0"></a> `00bea6b0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea6b4"></a> `00bea6b4` | `62 00 00 54` | b.cs 0x00bea6c0 | `CONDITIONAL_JUMP`
<a id="insn-00bea6b8"></a> `00bea6b8` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bea6bc"></a> `00bea6bc` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea6c0"></a> `00bea6c0` | `88 00 40 39` | ldrb w8,[x4] | `FALL_THROUGH`
<a id="insn-00bea6c4"></a> `00bea6c4` | `69 00 40 39` | ldrb w9,[x3] | `FALL_THROUGH`
<a id="insn-00bea6c8"></a> `00bea6c8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea6cc"></a> `00bea6cc` | `a2 02 00 54` | b.cs 0x00bea720 | `CONDITIONAL_JUMP`
<a id="insn-00bea6d0"></a> `00bea6d0` | `68 00 00 39` | strb w8,[x3] | `FALL_THROUGH`
<a id="insn-00bea6d4"></a> `00bea6d4` | `89 00 00 39` | strb w9,[x4] | `FALL_THROUGH`
<a id="insn-00bea6d8"></a> `00bea6d8` | `68 00 40 39` | ldrb w8,[x3] | `FALL_THROUGH`
<a id="insn-00bea6dc"></a> `00bea6dc` | `49 00 40 39` | ldrb w9,[x2] | `FALL_THROUGH`
<a id="insn-00bea6e0"></a> `00bea6e0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea6e4"></a> `00bea6e4` | `e2 01 00 54` | b.cs 0x00bea720 | `CONDITIONAL_JUMP`
<a id="insn-00bea6e8"></a> `00bea6e8` | `48 00 00 39` | strb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea6ec"></a> `00bea6ec` | `69 00 00 39` | strb w9,[x3] | `FALL_THROUGH`
<a id="insn-00bea6f0"></a> `00bea6f0` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bea6f4"></a> `00bea6f4` | `29 00 40 39` | ldrb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea6f8"></a> `00bea6f8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea6fc"></a> `00bea6fc` | `22 01 00 54` | b.cs 0x00bea720 | `CONDITIONAL_JUMP`
<a id="insn-00bea700"></a> `00bea700` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea704"></a> `00bea704` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00bea708"></a> `00bea708` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bea70c"></a> `00bea70c` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bea710"></a> `00bea710` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bea714"></a> `00bea714` | `62 00 00 54` | b.cs 0x00bea720 | `CONDITIONAL_JUMP`
<a id="insn-00bea718"></a> `00bea718` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bea71c"></a> `00bea71c` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00bea720"></a> `00bea720` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bea5fc`](#insn-00bea5fc) 範囲 `[['00bea5fc', '00bea613']]`
  - `CONDITIONAL_JUMP` [`00bea610`](#insn-00bea610) → [`00bea624`](#insn-00bea624)
  - `FALL_THROUGH` [`00bea610`](#insn-00bea610) → [`00bea614`](#insn-00bea614)
- ブロック [`00bea614`](#insn-00bea614) 範囲 `[['00bea614', '00bea61b']]`
  - `CONDITIONAL_JUMP` [`00bea618`](#insn-00bea618) → [`00bea654`](#insn-00bea654)
  - `FALL_THROUGH` [`00bea618`](#insn-00bea618) → [`00bea61c`](#insn-00bea61c)
- ブロック [`00bea61c`](#insn-00bea61c) 範囲 `[['00bea61c', '00bea623']]`
  - `UNCONDITIONAL_JUMP` [`00bea620`](#insn-00bea620) → [`00bea66c`](#insn-00bea66c)
- ブロック [`00bea624`](#insn-00bea624) 範囲 `[['00bea624', '00bea62b']]`
  - `CONDITIONAL_JUMP` [`00bea628`](#insn-00bea628) → [`00bea678`](#insn-00bea678)
  - `FALL_THROUGH` [`00bea628`](#insn-00bea628) → [`00bea62c`](#insn-00bea62c)
- ブロック [`00bea62c`](#insn-00bea62c) 範囲 `[['00bea62c', '00bea643']]`
  - `CONDITIONAL_JUMP` [`00bea640`](#insn-00bea640) → [`00bea67c`](#insn-00bea67c)
  - `FALL_THROUGH` [`00bea640`](#insn-00bea640) → [`00bea644`](#insn-00bea644)
- ブロック [`00bea644`](#insn-00bea644) 範囲 `[['00bea644', '00bea653']]`
  - `UNCONDITIONAL_JUMP` [`00bea650`](#insn-00bea650) → [`00bea67c`](#insn-00bea67c)
- ブロック [`00bea654`](#insn-00bea654) 範囲 `[['00bea654', '00bea667']]`
  - `CONDITIONAL_JUMP` [`00bea664`](#insn-00bea664) → [`00bea67c`](#insn-00bea67c)
  - `FALL_THROUGH` [`00bea664`](#insn-00bea664) → [`00bea668`](#insn-00bea668)
- ブロック [`00bea668`](#insn-00bea668) 範囲 `[['00bea668', '00bea66b']]`
  - `FALL_THROUGH` [`00bea668`](#insn-00bea668) → [`00bea66c`](#insn-00bea66c)
- ブロック [`00bea66c`](#insn-00bea66c) 範囲 `[['00bea66c', '00bea677']]`
  - `UNCONDITIONAL_JUMP` [`00bea674`](#insn-00bea674) → [`00bea67c`](#insn-00bea67c)
- ブロック [`00bea678`](#insn-00bea678) 範囲 `[['00bea678', '00bea67b']]`
  - `FALL_THROUGH` [`00bea678`](#insn-00bea678) → [`00bea67c`](#insn-00bea67c)
- ブロック [`00bea67c`](#insn-00bea67c) 範囲 `[['00bea67c', '00bea687']]`
  - `CONDITIONAL_JUMP` [`00bea684`](#insn-00bea684) → [`00bea6c0`](#insn-00bea6c0)
  - `FALL_THROUGH` [`00bea684`](#insn-00bea684) → [`00bea688`](#insn-00bea688)
- ブロック [`00bea688`](#insn-00bea688) 範囲 `[['00bea688', '00bea69f']]`
  - `CONDITIONAL_JUMP` [`00bea69c`](#insn-00bea69c) → [`00bea6c0`](#insn-00bea6c0)
  - `FALL_THROUGH` [`00bea69c`](#insn-00bea69c) → [`00bea6a0`](#insn-00bea6a0)
- ブロック [`00bea6a0`](#insn-00bea6a0) 範囲 `[['00bea6a0', '00bea6b7']]`
  - `CONDITIONAL_JUMP` [`00bea6b4`](#insn-00bea6b4) → [`00bea6c0`](#insn-00bea6c0)
  - `FALL_THROUGH` [`00bea6b4`](#insn-00bea6b4) → [`00bea6b8`](#insn-00bea6b8)
- ブロック [`00bea6b8`](#insn-00bea6b8) 範囲 `[['00bea6b8', '00bea6bf']]`
  - `FALL_THROUGH` [`00bea6bc`](#insn-00bea6bc) → [`00bea6c0`](#insn-00bea6c0)
- ブロック [`00bea6c0`](#insn-00bea6c0) 範囲 `[['00bea6c0', '00bea6cf']]`
  - `CONDITIONAL_JUMP` [`00bea6cc`](#insn-00bea6cc) → [`00bea720`](#insn-00bea720)
  - `FALL_THROUGH` [`00bea6cc`](#insn-00bea6cc) → [`00bea6d0`](#insn-00bea6d0)
- ブロック [`00bea6d0`](#insn-00bea6d0) 範囲 `[['00bea6d0', '00bea6e7']]`
  - `CONDITIONAL_JUMP` [`00bea6e4`](#insn-00bea6e4) → [`00bea720`](#insn-00bea720)
  - `FALL_THROUGH` [`00bea6e4`](#insn-00bea6e4) → [`00bea6e8`](#insn-00bea6e8)
- ブロック [`00bea6e8`](#insn-00bea6e8) 範囲 `[['00bea6e8', '00bea6ff']]`
  - `CONDITIONAL_JUMP` [`00bea6fc`](#insn-00bea6fc) → [`00bea720`](#insn-00bea720)
  - `FALL_THROUGH` [`00bea6fc`](#insn-00bea6fc) → [`00bea700`](#insn-00bea700)
- ブロック [`00bea700`](#insn-00bea700) 範囲 `[['00bea700', '00bea717']]`
  - `CONDITIONAL_JUMP` [`00bea714`](#insn-00bea714) → [`00bea720`](#insn-00bea720)
  - `FALL_THROUGH` [`00bea714`](#insn-00bea714) → [`00bea718`](#insn-00bea718)
- ブロック [`00bea718`](#insn-00bea718) 範囲 `[['00bea718', '00bea71f']]`
  - `FALL_THROUGH` [`00bea71c`](#insn-00bea71c) → [`00bea720`](#insn-00bea720)
- ブロック [`00bea720`](#insn-00bea720) 範囲 `[['00bea720', '00bea723']]`

## 命令位置別の参照

- [`00bea610`](#insn-00bea610) → [`00bea624`](#insn-00bea624) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea618`](#insn-00bea618) → [`00bea654`](#insn-00bea654) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea620`](#insn-00bea620) → [`00bea66c`](#insn-00bea66c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea628`](#insn-00bea628) → [`00bea678`](#insn-00bea678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea640`](#insn-00bea640) → [`00bea67c`](#insn-00bea67c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea650`](#insn-00bea650) → [`00bea67c`](#insn-00bea67c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea664`](#insn-00bea664) → [`00bea67c`](#insn-00bea67c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea674`](#insn-00bea674) → [`00bea67c`](#insn-00bea67c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea684`](#insn-00bea684) → [`00bea6c0`](#insn-00bea6c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea69c`](#insn-00bea69c) → [`00bea6c0`](#insn-00bea6c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea6b4`](#insn-00bea6b4) → [`00bea6c0`](#insn-00bea6c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea6cc`](#insn-00bea6cc) → [`00bea720`](#insn-00bea720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea6e4`](#insn-00bea6e4) → [`00bea720`](#insn-00bea720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea6fc`](#insn-00bea6fc) → [`00bea720`](#insn-00bea720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bea714`](#insn-00bea714) → [`00bea720`](#insn-00bea720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bea610`](#insn-00bea610)

~~~json
{
  "source": "00bea610",
  "target": "00bea624",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea618`](#insn-00bea618)

~~~json
{
  "source": "00bea618",
  "target": "00bea654",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea620`](#insn-00bea620)

~~~json
{
  "source": "00bea620",
  "target": "00bea66c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea628`](#insn-00bea628)

~~~json
{
  "source": "00bea628",
  "target": "00bea678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea640`](#insn-00bea640)

~~~json
{
  "source": "00bea640",
  "target": "00bea67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea650`](#insn-00bea650)

~~~json
{
  "source": "00bea650",
  "target": "00bea67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea664`](#insn-00bea664)

~~~json
{
  "source": "00bea664",
  "target": "00bea67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea674`](#insn-00bea674)

~~~json
{
  "source": "00bea674",
  "target": "00bea67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea684`](#insn-00bea684)

~~~json
{
  "source": "00bea684",
  "target": "00bea6c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea69c`](#insn-00bea69c)

~~~json
{
  "source": "00bea69c",
  "target": "00bea6c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea6b4`](#insn-00bea6b4)

~~~json
{
  "source": "00bea6b4",
  "target": "00bea6c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea6cc`](#insn-00bea6cc)

~~~json
{
  "source": "00bea6cc",
  "target": "00bea720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea6e4`](#insn-00bea6e4)

~~~json
{
  "source": "00bea6e4",
  "target": "00bea720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea6fc`](#insn-00bea6fc)

~~~json
{
  "source": "00bea6fc",
  "target": "00bea720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bea714`](#insn-00bea714)

~~~json
{
  "source": "00bea714",
  "target": "00bea720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
