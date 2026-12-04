# 00becefc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00becc78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00becc78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/no_difference_in_scope-0013.md#compare-5b4595a9b2c352d4efbf67029f942872)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00becefc",
  "name": "FUN_00becefc",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0b5516f4da1aea2a1a50fb27c0f4bb25b45f9c09f44cde5a150dede3ca76187b",
  "source_text_sha256": "0b5516f4da1aea2a1a50fb27c0f4bb25b45f9c09f44cde5a150dede3ca76187b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00becefc",
        "00bed023"
      ]
    ],
    "bytes_sha256": "54649e004bb31c060d4ebf17684a63401074f44dafc9fe8def557da592222551",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be60ac](../00be6/00be60ac.md)
- [00becc5c](../00bec/00becc5c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1473 bytes

~~~c

void FUN_00becefc(int *param_1,int *param_2,int *param_3,int *param_4,int *param_5)

{
  int iVar1;
  int iVar2;
  int iVar3;
  
  iVar1 = *param_2;
  iVar2 = *param_1;
  iVar3 = *param_3;
  if (iVar1 < iVar2) {
    if (iVar3 < iVar1) {
      *param_1 = iVar3;
    }
    else {
      *param_1 = iVar1;
      *param_2 = iVar2;
      iVar3 = *param_3;
      if (iVar2 <= iVar3) goto LAB_00becf7c;
      *param_2 = iVar3;
    }
    *param_3 = iVar2;
    iVar3 = iVar2;
  }
  else if (iVar3 < iVar1) {
    *param_2 = iVar3;
    *param_3 = iVar1;
    iVar2 = *param_1;
    iVar3 = iVar1;
    if (*param_2 < iVar2) {
      *param_1 = *param_2;
      *param_2 = iVar2;
      iVar3 = *param_3;
    }
  }
LAB_00becf7c:
  if (*param_4 < iVar3) {
    *param_3 = *param_4;
    *param_4 = iVar3;
    iVar1 = *param_2;
    if (*param_3 < iVar1) {
      *param_2 = *param_3;
      *param_3 = iVar1;
      iVar1 = *param_1;
      if (*param_2 < iVar1) {
        *param_1 = *param_2;
        *param_2 = iVar1;
      }
    }
  }
  iVar1 = *param_4;
  if (*param_5 < iVar1) {
    *param_4 = *param_5;
    *param_5 = iVar1;
    iVar1 = *param_3;
    if (*param_4 < iVar1) {
      *param_3 = *param_4;
      *param_4 = iVar1;
      iVar1 = *param_2;
      if (*param_3 < iVar1) {
        *param_2 = *param_3;
        *param_3 = iVar1;
        iVar1 = *param_1;
        if (*param_2 < iVar1) {
          *param_1 = *param_2;
          *param_2 = iVar1;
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
<a id="insn-00becefc"></a> `00becefc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00becf00"></a> `00becf00` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00becf04"></a> `00becf04` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00becf08"></a> `00becf08` | `4a 00 40 b9` | ldr w10,[x2] | `FALL_THROUGH`
<a id="insn-00becf0c"></a> `00becf0c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becf10"></a> `00becf10` | `aa 00 00 54` | b.ge 0x00becf24 | `CONDITIONAL_JUMP`
<a id="insn-00becf14"></a> `00becf14` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00becf18"></a> `00becf18` | `ea 01 00 54` | b.ge 0x00becf54 | `CONDITIONAL_JUMP`
<a id="insn-00becf1c"></a> `00becf1c` | `0a 00 00 b9` | str w10,[x0] | `FALL_THROUGH`
<a id="insn-00becf20"></a> `00becf20` | `13 00 00 14` | b 0x00becf6c | `UNCONDITIONAL_JUMP`
<a id="insn-00becf24"></a> `00becf24` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00becf28"></a> `00becf28` | `8a 02 00 54` | b.ge 0x00becf78 | `CONDITIONAL_JUMP`
<a id="insn-00becf2c"></a> `00becf2c` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00becf30"></a> `00becf30` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00becf34"></a> `00becf34` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00becf38"></a> `00becf38` | `0a 00 40 b9` | ldr w10,[x0] | `FALL_THROUGH`
<a id="insn-00becf3c"></a> `00becf3c` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00becf40"></a> `00becf40` | `ea 01 00 54` | b.ge 0x00becf7c | `CONDITIONAL_JUMP`
<a id="insn-00becf44"></a> `00becf44` | `09 00 00 b9` | str w9,[x0] | `FALL_THROUGH`
<a id="insn-00becf48"></a> `00becf48` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00becf4c"></a> `00becf4c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00becf50"></a> `00becf50` | `0b 00 00 14` | b 0x00becf7c | `UNCONDITIONAL_JUMP`
<a id="insn-00becf54"></a> `00becf54` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00becf58"></a> `00becf58` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00becf5c"></a> `00becf5c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00becf60"></a> `00becf60` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becf64"></a> `00becf64` | `ca 00 00 54` | b.ge 0x00becf7c | `CONDITIONAL_JUMP`
<a id="insn-00becf68"></a> `00becf68` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00becf6c"></a> `00becf6c` | `e8 03 09 2a` | mov w8,w9 | `FALL_THROUGH`
<a id="insn-00becf70"></a> `00becf70` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00becf74"></a> `00becf74` | `02 00 00 14` | b 0x00becf7c | `UNCONDITIONAL_JUMP`
<a id="insn-00becf78"></a> `00becf78` | `e8 03 0a 2a` | mov w8,w10 | `FALL_THROUGH`
<a id="insn-00becf7c"></a> `00becf7c` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00becf80"></a> `00becf80` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00becf84"></a> `00becf84` | `ea 01 00 54` | b.ge 0x00becfc0 | `CONDITIONAL_JUMP`
<a id="insn-00becf88"></a> `00becf88` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00becf8c"></a> `00becf8c` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00becf90"></a> `00becf90` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00becf94"></a> `00becf94` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00becf98"></a> `00becf98` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becf9c"></a> `00becf9c` | `2a 01 00 54` | b.ge 0x00becfc0 | `CONDITIONAL_JUMP`
<a id="insn-00becfa0"></a> `00becfa0` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00becfa4"></a> `00becfa4` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00becfa8"></a> `00becfa8` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00becfac"></a> `00becfac` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00becfb0"></a> `00becfb0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becfb4"></a> `00becfb4` | `6a 00 00 54` | b.ge 0x00becfc0 | `CONDITIONAL_JUMP`
<a id="insn-00becfb8"></a> `00becfb8` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00becfbc"></a> `00becfbc` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00becfc0"></a> `00becfc0` | `88 00 40 b9` | ldr w8,[x4] | `FALL_THROUGH`
<a id="insn-00becfc4"></a> `00becfc4` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00becfc8"></a> `00becfc8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becfcc"></a> `00becfcc` | `aa 02 00 54` | b.ge 0x00bed020 | `CONDITIONAL_JUMP`
<a id="insn-00becfd0"></a> `00becfd0` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00becfd4"></a> `00becfd4` | `89 00 00 b9` | str w9,[x4] | `FALL_THROUGH`
<a id="insn-00becfd8"></a> `00becfd8` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-00becfdc"></a> `00becfdc` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-00becfe0"></a> `00becfe0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becfe4"></a> `00becfe4` | `ea 01 00 54` | b.ge 0x00bed020 | `CONDITIONAL_JUMP`
<a id="insn-00becfe8"></a> `00becfe8` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00becfec"></a> `00becfec` | `69 00 00 b9` | str w9,[x3] | `FALL_THROUGH`
<a id="insn-00becff0"></a> `00becff0` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00becff4"></a> `00becff4` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00becff8"></a> `00becff8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00becffc"></a> `00becffc` | `2a 01 00 54` | b.ge 0x00bed020 | `CONDITIONAL_JUMP`
<a id="insn-00bed000"></a> `00bed000` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bed004"></a> `00bed004` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bed008"></a> `00bed008` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00bed00c"></a> `00bed00c` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00bed010"></a> `00bed010` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bed014"></a> `00bed014` | `6a 00 00 54` | b.ge 0x00bed020 | `CONDITIONAL_JUMP`
<a id="insn-00bed018"></a> `00bed018` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bed01c"></a> `00bed01c` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bed020"></a> `00bed020` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00becefc`](#insn-00becefc) 範囲 `[['00becefc', '00becf13']]`
  - `CONDITIONAL_JUMP` [`00becf10`](#insn-00becf10) → [`00becf24`](#insn-00becf24)
  - `FALL_THROUGH` [`00becf10`](#insn-00becf10) → [`00becf14`](#insn-00becf14)
- ブロック [`00becf14`](#insn-00becf14) 範囲 `[['00becf14', '00becf1b']]`
  - `CONDITIONAL_JUMP` [`00becf18`](#insn-00becf18) → [`00becf54`](#insn-00becf54)
  - `FALL_THROUGH` [`00becf18`](#insn-00becf18) → [`00becf1c`](#insn-00becf1c)
- ブロック [`00becf1c`](#insn-00becf1c) 範囲 `[['00becf1c', '00becf23']]`
  - `UNCONDITIONAL_JUMP` [`00becf20`](#insn-00becf20) → [`00becf6c`](#insn-00becf6c)
- ブロック [`00becf24`](#insn-00becf24) 範囲 `[['00becf24', '00becf2b']]`
  - `CONDITIONAL_JUMP` [`00becf28`](#insn-00becf28) → [`00becf78`](#insn-00becf78)
  - `FALL_THROUGH` [`00becf28`](#insn-00becf28) → [`00becf2c`](#insn-00becf2c)
- ブロック [`00becf2c`](#insn-00becf2c) 範囲 `[['00becf2c', '00becf43']]`
  - `CONDITIONAL_JUMP` [`00becf40`](#insn-00becf40) → [`00becf7c`](#insn-00becf7c)
  - `FALL_THROUGH` [`00becf40`](#insn-00becf40) → [`00becf44`](#insn-00becf44)
- ブロック [`00becf44`](#insn-00becf44) 範囲 `[['00becf44', '00becf53']]`
  - `UNCONDITIONAL_JUMP` [`00becf50`](#insn-00becf50) → [`00becf7c`](#insn-00becf7c)
- ブロック [`00becf54`](#insn-00becf54) 範囲 `[['00becf54', '00becf67']]`
  - `CONDITIONAL_JUMP` [`00becf64`](#insn-00becf64) → [`00becf7c`](#insn-00becf7c)
  - `FALL_THROUGH` [`00becf64`](#insn-00becf64) → [`00becf68`](#insn-00becf68)
- ブロック [`00becf68`](#insn-00becf68) 範囲 `[['00becf68', '00becf6b']]`
  - `FALL_THROUGH` [`00becf68`](#insn-00becf68) → [`00becf6c`](#insn-00becf6c)
- ブロック [`00becf6c`](#insn-00becf6c) 範囲 `[['00becf6c', '00becf77']]`
  - `UNCONDITIONAL_JUMP` [`00becf74`](#insn-00becf74) → [`00becf7c`](#insn-00becf7c)
- ブロック [`00becf78`](#insn-00becf78) 範囲 `[['00becf78', '00becf7b']]`
  - `FALL_THROUGH` [`00becf78`](#insn-00becf78) → [`00becf7c`](#insn-00becf7c)
- ブロック [`00becf7c`](#insn-00becf7c) 範囲 `[['00becf7c', '00becf87']]`
  - `CONDITIONAL_JUMP` [`00becf84`](#insn-00becf84) → [`00becfc0`](#insn-00becfc0)
  - `FALL_THROUGH` [`00becf84`](#insn-00becf84) → [`00becf88`](#insn-00becf88)
- ブロック [`00becf88`](#insn-00becf88) 範囲 `[['00becf88', '00becf9f']]`
  - `CONDITIONAL_JUMP` [`00becf9c`](#insn-00becf9c) → [`00becfc0`](#insn-00becfc0)
  - `FALL_THROUGH` [`00becf9c`](#insn-00becf9c) → [`00becfa0`](#insn-00becfa0)
- ブロック [`00becfa0`](#insn-00becfa0) 範囲 `[['00becfa0', '00becfb7']]`
  - `CONDITIONAL_JUMP` [`00becfb4`](#insn-00becfb4) → [`00becfc0`](#insn-00becfc0)
  - `FALL_THROUGH` [`00becfb4`](#insn-00becfb4) → [`00becfb8`](#insn-00becfb8)
- ブロック [`00becfb8`](#insn-00becfb8) 範囲 `[['00becfb8', '00becfbf']]`
  - `FALL_THROUGH` [`00becfbc`](#insn-00becfbc) → [`00becfc0`](#insn-00becfc0)
- ブロック [`00becfc0`](#insn-00becfc0) 範囲 `[['00becfc0', '00becfcf']]`
  - `CONDITIONAL_JUMP` [`00becfcc`](#insn-00becfcc) → [`00bed020`](#insn-00bed020)
  - `FALL_THROUGH` [`00becfcc`](#insn-00becfcc) → [`00becfd0`](#insn-00becfd0)
- ブロック [`00becfd0`](#insn-00becfd0) 範囲 `[['00becfd0', '00becfe7']]`
  - `CONDITIONAL_JUMP` [`00becfe4`](#insn-00becfe4) → [`00bed020`](#insn-00bed020)
  - `FALL_THROUGH` [`00becfe4`](#insn-00becfe4) → [`00becfe8`](#insn-00becfe8)
- ブロック [`00becfe8`](#insn-00becfe8) 範囲 `[['00becfe8', '00becfff']]`
  - `CONDITIONAL_JUMP` [`00becffc`](#insn-00becffc) → [`00bed020`](#insn-00bed020)
  - `FALL_THROUGH` [`00becffc`](#insn-00becffc) → [`00bed000`](#insn-00bed000)
- ブロック [`00bed000`](#insn-00bed000) 範囲 `[['00bed000', '00bed017']]`
  - `CONDITIONAL_JUMP` [`00bed014`](#insn-00bed014) → [`00bed020`](#insn-00bed020)
  - `FALL_THROUGH` [`00bed014`](#insn-00bed014) → [`00bed018`](#insn-00bed018)
- ブロック [`00bed018`](#insn-00bed018) 範囲 `[['00bed018', '00bed01f']]`
  - `FALL_THROUGH` [`00bed01c`](#insn-00bed01c) → [`00bed020`](#insn-00bed020)
- ブロック [`00bed020`](#insn-00bed020) 範囲 `[['00bed020', '00bed023']]`

## 命令位置別の参照

- [`00becf10`](#insn-00becf10) → [`00becf24`](#insn-00becf24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf18`](#insn-00becf18) → [`00becf54`](#insn-00becf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf20`](#insn-00becf20) → [`00becf6c`](#insn-00becf6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf28`](#insn-00becf28) → [`00becf78`](#insn-00becf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf40`](#insn-00becf40) → [`00becf7c`](#insn-00becf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf50`](#insn-00becf50) → [`00becf7c`](#insn-00becf7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf64`](#insn-00becf64) → [`00becf7c`](#insn-00becf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf74`](#insn-00becf74) → [`00becf7c`](#insn-00becf7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf84`](#insn-00becf84) → [`00becfc0`](#insn-00becfc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becf9c`](#insn-00becf9c) → [`00becfc0`](#insn-00becfc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becfb4`](#insn-00becfb4) → [`00becfc0`](#insn-00becfc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becfcc`](#insn-00becfcc) → [`00bed020`](#insn-00bed020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becfe4`](#insn-00becfe4) → [`00bed020`](#insn-00bed020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00becffc`](#insn-00becffc) → [`00bed020`](#insn-00bed020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bed014`](#insn-00bed014) → [`00bed020`](#insn-00bed020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00becf10`](#insn-00becf10)

~~~json
{
  "source": "00becf10",
  "target": "00becf24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf18`](#insn-00becf18)

~~~json
{
  "source": "00becf18",
  "target": "00becf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf20`](#insn-00becf20)

~~~json
{
  "source": "00becf20",
  "target": "00becf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf28`](#insn-00becf28)

~~~json
{
  "source": "00becf28",
  "target": "00becf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf40`](#insn-00becf40)

~~~json
{
  "source": "00becf40",
  "target": "00becf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf50`](#insn-00becf50)

~~~json
{
  "source": "00becf50",
  "target": "00becf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf64`](#insn-00becf64)

~~~json
{
  "source": "00becf64",
  "target": "00becf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf74`](#insn-00becf74)

~~~json
{
  "source": "00becf74",
  "target": "00becf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf84`](#insn-00becf84)

~~~json
{
  "source": "00becf84",
  "target": "00becfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becf9c`](#insn-00becf9c)

~~~json
{
  "source": "00becf9c",
  "target": "00becfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becfb4`](#insn-00becfb4)

~~~json
{
  "source": "00becfb4",
  "target": "00becfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becfcc`](#insn-00becfcc)

~~~json
{
  "source": "00becfcc",
  "target": "00bed020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becfe4`](#insn-00becfe4)

~~~json
{
  "source": "00becfe4",
  "target": "00bed020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00becffc`](#insn-00becffc)

~~~json
{
  "source": "00becffc",
  "target": "00bed020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bed014`](#insn-00bed014)

~~~json
{
  "source": "00bed014",
  "target": "00bed020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
