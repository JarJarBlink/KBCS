# 00beacb8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0063.md#review-6f70496fc34acce27396d2efdbda10e5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beacb8",
  "name": "FUN_00beacb8",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a9b6e784fe5c3cdde1e73c39761ef0747148b8b1cd9c6a7cc57fd0299a3f189c",
  "source_text_sha256": "a9b6e784fe5c3cdde1e73c39761ef0747148b8b1cd9c6a7cc57fd0299a3f189c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beacb8",
        "00beaddf"
      ]
    ],
    "bytes_sha256": "54ceae893e1f992d6b8a29e0deb252a10562ceafadb0e91e8fa56f29a378983e",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be3cb4](../00be3/00be3cb4.md)
- [00beaa18](../00bea/00beaa18.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1675 bytes

~~~c

void FUN_00beacb8(uint *param_1,uint *param_2,uint *param_3,uint *param_4,uint *param_5)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  
  uVar1 = *param_2;
  uVar2 = *param_1;
  uVar3 = *param_3;
  if (uVar1 < uVar2) {
    if (uVar3 < uVar1) {
      *param_1 = uVar3;
    }
    else {
      *param_1 = uVar1;
      *param_2 = uVar2;
      uVar3 = *param_3;
      if (uVar2 <= uVar3) goto LAB_00bead38;
      *param_2 = uVar3;
    }
    *param_3 = uVar2;
    uVar3 = uVar2;
  }
  else if (uVar3 < uVar1) {
    *param_2 = uVar3;
    *param_3 = uVar1;
    uVar2 = *param_1;
    uVar3 = uVar1;
    if (*param_2 < uVar2) {
      *param_1 = *param_2;
      *param_2 = uVar2;
      uVar3 = *param_3;
    }
  }
LAB_00bead38:
  if (*param_4 < uVar3) {
    *param_3 = *param_4;
    *param_4 = uVar3;
    uVar1 = *param_2;
    if (*param_3 < uVar1) {
      *param_2 = *param_3;
      *param_3 = uVar1;
      uVar1 = *param_1;
      if (*param_2 < uVar1) {
        *param_1 = *param_2;
        *param_2 = uVar1;
      }
    }
  }
  uVar1 = *param_4;
                    /* try { // try from 00bead88 to 00ceadaf has its CatchHandler @ 00beb560 */
  if (*param_5 < uVar1) {
    *param_4 = *param_5;
    *param_5 = uVar1;
    uVar1 = *param_3;
    if (*param_4 < uVar1) {
      *param_3 = *param_4;
      *param_4 = uVar1;
      uVar1 = *param_2;
      if (*param_3 < uVar1) {
        *param_2 = *param_3;
        *param_3 = uVar1;
        uVar1 = *param_1;
                    /* try { // try from 00beadd0 to 00ceadf7 has its CatchHandler @ 00beb55c */
        if (*param_2 < uVar1) {
          *param_1 = *param_2;
          *param_2 = uVar1;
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
<a id="insn-00beacb8"></a> `00beacb8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beacbc"></a> `00beacbc` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00beacc0"></a> `00beacc0` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00beacc4"></a> `00beacc4` | `4a 00 40 b9` | ldr w10,[x2] | `FALL_THROUGH`
<a id="insn-00beacc8"></a> `00beacc8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beaccc"></a> `00beaccc` | `a2 00 00 54` | b.cs 0x00beace0 | `CONDITIONAL_JUMP`
<a id="insn-00beacd0"></a> `00beacd0` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00beacd4"></a> `00beacd4` | `e2 01 00 54` | b.cs 0x00bead10 | `CONDITIONAL_JUMP`
<a id="insn-00beacd8"></a> `00beacd8` | `0a 00 00 b9` | str w10,[x0] | `FALL_THROUGH`
<a id="insn-00beacdc"></a> `00beacdc` | `13 00 00 14` | b 0x00bead28 | `UNCONDITIONAL_JUMP`
<a id="insn-00beace0"></a> `00beace0` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00beace4"></a> `00beace4` | `82 02 00 54` | b.cs 0x00bead34 | `CONDITIONAL_JUMP`
<a id="insn-00beace8"></a> `00beace8` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00beacec"></a> `00beacec` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00beacf0"></a> `00beacf0` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00beacf4"></a> `00beacf4` | `0a 00 40 b9` | ldr w10,[x0] | `FALL_THROUGH`
<a id="insn-00beacf8"></a> `00beacf8` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00beacfc"></a> `00beacfc` | `e2 01 00 54` | b.cs 0x00bead38 | `CONDITIONAL_JUMP`
<a id="insn-00bead00"></a> `00bead00` | `09 00 00 b9` | str w9,[x0] | `FALL_THROUGH`
<a id="insn-00bead04"></a> `00bead04` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00bead08"></a> `00bead08` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bead0c"></a> `00bead0c` | `0b 00 00 14` | b 0x00bead38 | `UNCONDITIONAL_JUMP`
<a id="insn-00bead10"></a> `00bead10` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bead14"></a> `00bead14` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bead18"></a> `00bead18` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bead1c"></a> `00bead1c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bead20"></a> `00bead20` | `c2 00 00 54` | b.cs 0x00bead38 | `CONDITIONAL_JUMP`
<a id="insn-00bead24"></a> `00bead24` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bead28"></a> `00bead28` | `e8 03 09 2a` | mov w8,w9 | `FALL_THROUGH`
<a id="insn-00bead2c"></a> `00bead2c` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bead30"></a> `00bead30` | `02 00 00 14` | b 0x00bead38 | `UNCONDITIONAL_JUMP`
<a id="insn-00bead34"></a> `00bead34` | `e8 03 0a 2a` | mov w8,w10 | `FALL_THROUGH`
<a id="insn-00bead38"></a> `00bead38` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00bead3c"></a> `00bead3c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bead40"></a> `00bead40` | `e2 01 00 54` | b.cs 0x00bead7c | `CONDITIONAL_JUMP`
<a id="insn-00bead44"></a> `00bead44` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bead48"></a> `00bead48` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00bead4c"></a> `00bead4c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bead50"></a> `00bead50` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00bead54"></a> `00bead54` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bead58"></a> `00bead58` | `22 01 00 54` | b.cs 0x00bead7c | `CONDITIONAL_JUMP`
<a id="insn-00bead5c"></a> `00bead5c` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bead60"></a> `00bead60` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bead64"></a> `00bead64` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00bead68"></a> `00bead68` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00bead6c"></a> `00bead6c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bead70"></a> `00bead70` | `62 00 00 54` | b.cs 0x00bead7c | `CONDITIONAL_JUMP`
<a id="insn-00bead74"></a> `00bead74` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bead78"></a> `00bead78` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bead7c"></a> `00bead7c` | `88 00 40 b9` | ldr w8,[x4] | `FALL_THROUGH`
<a id="insn-00bead80"></a> `00bead80` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00bead84"></a> `00bead84` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bead88"></a> `00bead88` | `a2 02 00 54` | b.cs 0x00beaddc | `CONDITIONAL_JUMP`
<a id="insn-00bead8c"></a> `00bead8c` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00bead90"></a> `00bead90` | `89 00 00 b9` | str w9,[x4] | `FALL_THROUGH`
<a id="insn-00bead94"></a> `00bead94` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-00bead98"></a> `00bead98` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-00bead9c"></a> `00bead9c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beada0"></a> `00beada0` | `e2 01 00 54` | b.cs 0x00beaddc | `CONDITIONAL_JUMP`
<a id="insn-00beada4"></a> `00beada4` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00beada8"></a> `00beada8` | `69 00 00 b9` | str w9,[x3] | `FALL_THROUGH`
<a id="insn-00beadac"></a> `00beadac` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00beadb0"></a> `00beadb0` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00beadb4"></a> `00beadb4` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beadb8"></a> `00beadb8` | `22 01 00 54` | b.cs 0x00beaddc | `CONDITIONAL_JUMP`
<a id="insn-00beadbc"></a> `00beadbc` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00beadc0"></a> `00beadc0` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00beadc4"></a> `00beadc4` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00beadc8"></a> `00beadc8` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00beadcc"></a> `00beadcc` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beadd0"></a> `00beadd0` | `62 00 00 54` | b.cs 0x00beaddc | `CONDITIONAL_JUMP`
<a id="insn-00beadd4"></a> `00beadd4` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00beadd8"></a> `00beadd8` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00beaddc"></a> `00beaddc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00beacb8`](#insn-00beacb8) 範囲 `[['00beacb8', '00beaccf']]`
  - `CONDITIONAL_JUMP` [`00beaccc`](#insn-00beaccc) → [`00beace0`](#insn-00beace0)
  - `FALL_THROUGH` [`00beaccc`](#insn-00beaccc) → [`00beacd0`](#insn-00beacd0)
- ブロック [`00beacd0`](#insn-00beacd0) 範囲 `[['00beacd0', '00beacd7']]`
  - `CONDITIONAL_JUMP` [`00beacd4`](#insn-00beacd4) → [`00bead10`](#insn-00bead10)
  - `FALL_THROUGH` [`00beacd4`](#insn-00beacd4) → [`00beacd8`](#insn-00beacd8)
- ブロック [`00beacd8`](#insn-00beacd8) 範囲 `[['00beacd8', '00beacdf']]`
  - `UNCONDITIONAL_JUMP` [`00beacdc`](#insn-00beacdc) → [`00bead28`](#insn-00bead28)
- ブロック [`00beace0`](#insn-00beace0) 範囲 `[['00beace0', '00beace7']]`
  - `CONDITIONAL_JUMP` [`00beace4`](#insn-00beace4) → [`00bead34`](#insn-00bead34)
  - `FALL_THROUGH` [`00beace4`](#insn-00beace4) → [`00beace8`](#insn-00beace8)
- ブロック [`00beace8`](#insn-00beace8) 範囲 `[['00beace8', '00beacff']]`
  - `CONDITIONAL_JUMP` [`00beacfc`](#insn-00beacfc) → [`00bead38`](#insn-00bead38)
  - `FALL_THROUGH` [`00beacfc`](#insn-00beacfc) → [`00bead00`](#insn-00bead00)
- ブロック [`00bead00`](#insn-00bead00) 範囲 `[['00bead00', '00bead0f']]`
  - `UNCONDITIONAL_JUMP` [`00bead0c`](#insn-00bead0c) → [`00bead38`](#insn-00bead38)
- ブロック [`00bead10`](#insn-00bead10) 範囲 `[['00bead10', '00bead23']]`
  - `CONDITIONAL_JUMP` [`00bead20`](#insn-00bead20) → [`00bead38`](#insn-00bead38)
  - `FALL_THROUGH` [`00bead20`](#insn-00bead20) → [`00bead24`](#insn-00bead24)
- ブロック [`00bead24`](#insn-00bead24) 範囲 `[['00bead24', '00bead27']]`
  - `FALL_THROUGH` [`00bead24`](#insn-00bead24) → [`00bead28`](#insn-00bead28)
- ブロック [`00bead28`](#insn-00bead28) 範囲 `[['00bead28', '00bead33']]`
  - `UNCONDITIONAL_JUMP` [`00bead30`](#insn-00bead30) → [`00bead38`](#insn-00bead38)
- ブロック [`00bead34`](#insn-00bead34) 範囲 `[['00bead34', '00bead37']]`
  - `FALL_THROUGH` [`00bead34`](#insn-00bead34) → [`00bead38`](#insn-00bead38)
- ブロック [`00bead38`](#insn-00bead38) 範囲 `[['00bead38', '00bead43']]`
  - `CONDITIONAL_JUMP` [`00bead40`](#insn-00bead40) → [`00bead7c`](#insn-00bead7c)
  - `FALL_THROUGH` [`00bead40`](#insn-00bead40) → [`00bead44`](#insn-00bead44)
- ブロック [`00bead44`](#insn-00bead44) 範囲 `[['00bead44', '00bead5b']]`
  - `CONDITIONAL_JUMP` [`00bead58`](#insn-00bead58) → [`00bead7c`](#insn-00bead7c)
  - `FALL_THROUGH` [`00bead58`](#insn-00bead58) → [`00bead5c`](#insn-00bead5c)
- ブロック [`00bead5c`](#insn-00bead5c) 範囲 `[['00bead5c', '00bead73']]`
  - `CONDITIONAL_JUMP` [`00bead70`](#insn-00bead70) → [`00bead7c`](#insn-00bead7c)
  - `FALL_THROUGH` [`00bead70`](#insn-00bead70) → [`00bead74`](#insn-00bead74)
- ブロック [`00bead74`](#insn-00bead74) 範囲 `[['00bead74', '00bead7b']]`
  - `FALL_THROUGH` [`00bead78`](#insn-00bead78) → [`00bead7c`](#insn-00bead7c)
- ブロック [`00bead7c`](#insn-00bead7c) 範囲 `[['00bead7c', '00bead87']]`
  - `FALL_THROUGH` [`00bead84`](#insn-00bead84) → [`00bead88`](#insn-00bead88)
- ブロック [`00bead88`](#insn-00bead88) 範囲 `[['00bead88', '00bead8b']]`
  - `CONDITIONAL_JUMP` [`00bead88`](#insn-00bead88) → [`00beaddc`](#insn-00beaddc)
  - `FALL_THROUGH` [`00bead88`](#insn-00bead88) → [`00bead8c`](#insn-00bead8c)
- ブロック [`00bead8c`](#insn-00bead8c) 範囲 `[['00bead8c', '00beada3']]`
  - `CONDITIONAL_JUMP` [`00beada0`](#insn-00beada0) → [`00beaddc`](#insn-00beaddc)
  - `FALL_THROUGH` [`00beada0`](#insn-00beada0) → [`00beada4`](#insn-00beada4)
- ブロック [`00beada4`](#insn-00beada4) 範囲 `[['00beada4', '00beadbb']]`
  - `CONDITIONAL_JUMP` [`00beadb8`](#insn-00beadb8) → [`00beaddc`](#insn-00beaddc)
  - `FALL_THROUGH` [`00beadb8`](#insn-00beadb8) → [`00beadbc`](#insn-00beadbc)
- ブロック [`00beadbc`](#insn-00beadbc) 範囲 `[['00beadbc', '00beadcf']]`
  - `FALL_THROUGH` [`00beadcc`](#insn-00beadcc) → [`00beadd0`](#insn-00beadd0)
- ブロック [`00beadd0`](#insn-00beadd0) 範囲 `[['00beadd0', '00beadd3']]`
  - `CONDITIONAL_JUMP` [`00beadd0`](#insn-00beadd0) → [`00beaddc`](#insn-00beaddc)
  - `FALL_THROUGH` [`00beadd0`](#insn-00beadd0) → [`00beadd4`](#insn-00beadd4)
- ブロック [`00beadd4`](#insn-00beadd4) 範囲 `[['00beadd4', '00beaddb']]`
  - `FALL_THROUGH` [`00beadd8`](#insn-00beadd8) → [`00beaddc`](#insn-00beaddc)
- ブロック [`00beaddc`](#insn-00beaddc) 範囲 `[['00beaddc', '00beaddf']]`

## 命令位置別の参照

- [`00beaccc`](#insn-00beaccc) → [`00beace0`](#insn-00beace0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beacd4`](#insn-00beacd4) → [`00bead10`](#insn-00bead10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beacdc`](#insn-00beacdc) → [`00bead28`](#insn-00bead28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beace4`](#insn-00beace4) → [`00bead34`](#insn-00bead34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beacfc`](#insn-00beacfc) → [`00bead38`](#insn-00bead38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead0c`](#insn-00bead0c) → [`00bead38`](#insn-00bead38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead20`](#insn-00bead20) → [`00bead38`](#insn-00bead38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead30`](#insn-00bead30) → [`00bead38`](#insn-00bead38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead40`](#insn-00bead40) → [`00bead7c`](#insn-00bead7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead58`](#insn-00bead58) → [`00bead7c`](#insn-00bead7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead70`](#insn-00bead70) → [`00bead7c`](#insn-00bead7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bead88`](#insn-00bead88) → [`00beaddc`](#insn-00beaddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beada0`](#insn-00beada0) → [`00beaddc`](#insn-00beaddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beadb8`](#insn-00beadb8) → [`00beaddc`](#insn-00beaddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beadd0`](#insn-00beadd0) → [`00beaddc`](#insn-00beaddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beaccc`](#insn-00beaccc)

~~~json
{
  "source": "00beaccc",
  "target": "00beace0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beacd4`](#insn-00beacd4)

~~~json
{
  "source": "00beacd4",
  "target": "00bead10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beacdc`](#insn-00beacdc)

~~~json
{
  "source": "00beacdc",
  "target": "00bead28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beace4`](#insn-00beace4)

~~~json
{
  "source": "00beace4",
  "target": "00bead34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beacfc`](#insn-00beacfc)

~~~json
{
  "source": "00beacfc",
  "target": "00bead38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead0c`](#insn-00bead0c)

~~~json
{
  "source": "00bead0c",
  "target": "00bead38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead20`](#insn-00bead20)

~~~json
{
  "source": "00bead20",
  "target": "00bead38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead30`](#insn-00bead30)

~~~json
{
  "source": "00bead30",
  "target": "00bead38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead40`](#insn-00bead40)

~~~json
{
  "source": "00bead40",
  "target": "00bead7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead58`](#insn-00bead58)

~~~json
{
  "source": "00bead58",
  "target": "00bead7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead70`](#insn-00bead70)

~~~json
{
  "source": "00bead70",
  "target": "00bead7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bead88`](#insn-00bead88)

~~~json
{
  "source": "00bead88",
  "target": "00beaddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beada0`](#insn-00beada0)

~~~json
{
  "source": "00beada0",
  "target": "00beaddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beadb8`](#insn-00beadb8)

~~~json
{
  "source": "00beadb8",
  "target": "00beaddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beadd0`](#insn-00beadd0)

~~~json
{
  "source": "00beadd0",
  "target": "00beaddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
