# 00beea0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0063.md#review-754fb6ca98977083ae2bf4400d3f1f25)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beea0c",
  "name": "FUN_00beea0c",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dd9589f3f120d28e4688561fc5e90d089308e6216b5a5af990c0cd7f934affa9",
  "source_text_sha256": "dd9589f3f120d28e4688561fc5e90d089308e6216b5a5af990c0cd7f934affa9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beea0c",
        "00beeb33"
      ]
    ],
    "bytes_sha256": "7af8958b2e3b37bc1438b9e225358afb247dcc98f171dd23589f0eba4b23784e",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be7d0c](../00be7/00be7d0c.md)
- [00bee76c](../00bee/00bee76c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1481 bytes

~~~c

void FUN_00beea0c(long *param_1,long *param_2,long *param_3,long *param_4,long *param_5)

{
  long lVar1;
  long lVar2;
  long lVar3;
  
  lVar1 = *param_2;
  lVar2 = *param_1;
  lVar3 = *param_3;
  if (lVar1 < lVar2) {
    if (lVar3 < lVar1) {
      *param_1 = lVar3;
    }
    else {
      *param_1 = lVar1;
      *param_2 = lVar2;
      lVar3 = *param_3;
      if (lVar2 <= lVar3) goto LAB_00beea8c;
      *param_2 = lVar3;
    }
    *param_3 = lVar2;
    lVar3 = lVar2;
  }
  else if (lVar3 < lVar1) {
    *param_2 = lVar3;
    *param_3 = lVar1;
    lVar2 = *param_1;
    lVar3 = lVar1;
    if (*param_2 < lVar2) {
      *param_1 = *param_2;
      *param_2 = lVar2;
      lVar3 = *param_3;
    }
  }
LAB_00beea8c:
  if (*param_4 < lVar3) {
    *param_3 = *param_4;
    *param_4 = lVar3;
    lVar3 = *param_2;
    if (*param_3 < lVar3) {
      *param_2 = *param_3;
      *param_3 = lVar3;
      lVar3 = *param_1;
      if (*param_2 < lVar3) {
        *param_1 = *param_2;
        *param_2 = lVar3;
      }
    }
  }
  lVar3 = *param_4;
  if (*param_5 < lVar3) {
    *param_4 = *param_5;
    *param_5 = lVar3;
    lVar3 = *param_3;
    if (*param_4 < lVar3) {
      *param_3 = *param_4;
      *param_4 = lVar3;
      lVar3 = *param_2;
      if (*param_3 < lVar3) {
        *param_2 = *param_3;
        *param_3 = lVar3;
        lVar3 = *param_1;
        if (*param_2 < lVar3) {
          *param_1 = *param_2;
          *param_2 = lVar3;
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
<a id="insn-00beea0c"></a> `00beea0c` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beea10"></a> `00beea10` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00beea14"></a> `00beea14` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00beea18"></a> `00beea18` | `4a 00 40 f9` | ldr x10,[x2] | `FALL_THROUGH`
<a id="insn-00beea1c"></a> `00beea1c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beea20"></a> `00beea20` | `aa 00 00 54` | b.ge 0x00beea34 | `CONDITIONAL_JUMP`
<a id="insn-00beea24"></a> `00beea24` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-00beea28"></a> `00beea28` | `ea 01 00 54` | b.ge 0x00beea64 | `CONDITIONAL_JUMP`
<a id="insn-00beea2c"></a> `00beea2c` | `0a 00 00 f9` | str x10,[x0] | `FALL_THROUGH`
<a id="insn-00beea30"></a> `00beea30` | `13 00 00 14` | b 0x00beea7c | `UNCONDITIONAL_JUMP`
<a id="insn-00beea34"></a> `00beea34` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-00beea38"></a> `00beea38` | `8a 02 00 54` | b.ge 0x00beea88 | `CONDITIONAL_JUMP`
<a id="insn-00beea3c"></a> `00beea3c` | `2a 00 00 f9` | str x10,[x1] | `FALL_THROUGH`
<a id="insn-00beea40"></a> `00beea40` | `48 00 00 f9` | str x8,[x2] | `FALL_THROUGH`
<a id="insn-00beea44"></a> `00beea44` | `29 00 40 f9` | ldr x9,[x1] | `FALL_THROUGH`
<a id="insn-00beea48"></a> `00beea48` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00beea4c"></a> `00beea4c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00beea50"></a> `00beea50` | `ea 01 00 54` | b.ge 0x00beea8c | `CONDITIONAL_JUMP`
<a id="insn-00beea54"></a> `00beea54` | `09 00 00 f9` | str x9,[x0] | `FALL_THROUGH`
<a id="insn-00beea58"></a> `00beea58` | `2a 00 00 f9` | str x10,[x1] | `FALL_THROUGH`
<a id="insn-00beea5c"></a> `00beea5c` | `48 00 40 f9` | ldr x8,[x2] | `FALL_THROUGH`
<a id="insn-00beea60"></a> `00beea60` | `0b 00 00 14` | b 0x00beea8c | `UNCONDITIONAL_JUMP`
<a id="insn-00beea64"></a> `00beea64` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00beea68"></a> `00beea68` | `29 00 00 f9` | str x9,[x1] | `FALL_THROUGH`
<a id="insn-00beea6c"></a> `00beea6c` | `48 00 40 f9` | ldr x8,[x2] | `FALL_THROUGH`
<a id="insn-00beea70"></a> `00beea70` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beea74"></a> `00beea74` | `ca 00 00 54` | b.ge 0x00beea8c | `CONDITIONAL_JUMP`
<a id="insn-00beea78"></a> `00beea78` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00beea7c"></a> `00beea7c` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00beea80"></a> `00beea80` | `49 00 00 f9` | str x9,[x2] | `FALL_THROUGH`
<a id="insn-00beea84"></a> `00beea84` | `02 00 00 14` | b 0x00beea8c | `UNCONDITIONAL_JUMP`
<a id="insn-00beea88"></a> `00beea88` | `e8 03 0a aa` | mov x8,x10 | `FALL_THROUGH`
<a id="insn-00beea8c"></a> `00beea8c` | `69 00 40 f9` | ldr x9,[x3] | `FALL_THROUGH`
<a id="insn-00beea90"></a> `00beea90` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00beea94"></a> `00beea94` | `ea 01 00 54` | b.ge 0x00beead0 | `CONDITIONAL_JUMP`
<a id="insn-00beea98"></a> `00beea98` | `49 00 00 f9` | str x9,[x2] | `FALL_THROUGH`
<a id="insn-00beea9c"></a> `00beea9c` | `68 00 00 f9` | str x8,[x3] | `FALL_THROUGH`
<a id="insn-00beeaa0"></a> `00beeaa0` | `48 00 40 f9` | ldr x8,[x2] | `FALL_THROUGH`
<a id="insn-00beeaa4"></a> `00beeaa4` | `29 00 40 f9` | ldr x9,[x1] | `FALL_THROUGH`
<a id="insn-00beeaa8"></a> `00beeaa8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeaac"></a> `00beeaac` | `2a 01 00 54` | b.ge 0x00beead0 | `CONDITIONAL_JUMP`
<a id="insn-00beeab0"></a> `00beeab0` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00beeab4"></a> `00beeab4` | `49 00 00 f9` | str x9,[x2] | `FALL_THROUGH`
<a id="insn-00beeab8"></a> `00beeab8` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00beeabc"></a> `00beeabc` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00beeac0"></a> `00beeac0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeac4"></a> `00beeac4` | `6a 00 00 54` | b.ge 0x00beead0 | `CONDITIONAL_JUMP`
<a id="insn-00beeac8"></a> `00beeac8` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00beeacc"></a> `00beeacc` | `29 00 00 f9` | str x9,[x1] | `FALL_THROUGH`
<a id="insn-00beead0"></a> `00beead0` | `88 00 40 f9` | ldr x8,[x4] | `FALL_THROUGH`
<a id="insn-00beead4"></a> `00beead4` | `69 00 40 f9` | ldr x9,[x3] | `FALL_THROUGH`
<a id="insn-00beead8"></a> `00beead8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeadc"></a> `00beeadc` | `aa 02 00 54` | b.ge 0x00beeb30 | `CONDITIONAL_JUMP`
<a id="insn-00beeae0"></a> `00beeae0` | `68 00 00 f9` | str x8,[x3] | `FALL_THROUGH`
<a id="insn-00beeae4"></a> `00beeae4` | `89 00 00 f9` | str x9,[x4] | `FALL_THROUGH`
<a id="insn-00beeae8"></a> `00beeae8` | `68 00 40 f9` | ldr x8,[x3] | `FALL_THROUGH`
<a id="insn-00beeaec"></a> `00beeaec` | `49 00 40 f9` | ldr x9,[x2] | `FALL_THROUGH`
<a id="insn-00beeaf0"></a> `00beeaf0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeaf4"></a> `00beeaf4` | `ea 01 00 54` | b.ge 0x00beeb30 | `CONDITIONAL_JUMP`
<a id="insn-00beeaf8"></a> `00beeaf8` | `48 00 00 f9` | str x8,[x2] | `FALL_THROUGH`
<a id="insn-00beeafc"></a> `00beeafc` | `69 00 00 f9` | str x9,[x3] | `FALL_THROUGH`
<a id="insn-00beeb00"></a> `00beeb00` | `48 00 40 f9` | ldr x8,[x2] | `FALL_THROUGH`
<a id="insn-00beeb04"></a> `00beeb04` | `29 00 40 f9` | ldr x9,[x1] | `FALL_THROUGH`
<a id="insn-00beeb08"></a> `00beeb08` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeb0c"></a> `00beeb0c` | `2a 01 00 54` | b.ge 0x00beeb30 | `CONDITIONAL_JUMP`
<a id="insn-00beeb10"></a> `00beeb10` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00beeb14"></a> `00beeb14` | `49 00 00 f9` | str x9,[x2] | `FALL_THROUGH`
<a id="insn-00beeb18"></a> `00beeb18` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00beeb1c"></a> `00beeb1c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00beeb20"></a> `00beeb20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00beeb24"></a> `00beeb24` | `6a 00 00 54` | b.ge 0x00beeb30 | `CONDITIONAL_JUMP`
<a id="insn-00beeb28"></a> `00beeb28` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00beeb2c"></a> `00beeb2c` | `29 00 00 f9` | str x9,[x1] | `FALL_THROUGH`
<a id="insn-00beeb30"></a> `00beeb30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00beea0c`](#insn-00beea0c) 範囲 `[['00beea0c', '00beea23']]`
  - `CONDITIONAL_JUMP` [`00beea20`](#insn-00beea20) → [`00beea34`](#insn-00beea34)
  - `FALL_THROUGH` [`00beea20`](#insn-00beea20) → [`00beea24`](#insn-00beea24)
- ブロック [`00beea24`](#insn-00beea24) 範囲 `[['00beea24', '00beea2b']]`
  - `CONDITIONAL_JUMP` [`00beea28`](#insn-00beea28) → [`00beea64`](#insn-00beea64)
  - `FALL_THROUGH` [`00beea28`](#insn-00beea28) → [`00beea2c`](#insn-00beea2c)
- ブロック [`00beea2c`](#insn-00beea2c) 範囲 `[['00beea2c', '00beea33']]`
  - `UNCONDITIONAL_JUMP` [`00beea30`](#insn-00beea30) → [`00beea7c`](#insn-00beea7c)
- ブロック [`00beea34`](#insn-00beea34) 範囲 `[['00beea34', '00beea3b']]`
  - `CONDITIONAL_JUMP` [`00beea38`](#insn-00beea38) → [`00beea88`](#insn-00beea88)
  - `FALL_THROUGH` [`00beea38`](#insn-00beea38) → [`00beea3c`](#insn-00beea3c)
- ブロック [`00beea3c`](#insn-00beea3c) 範囲 `[['00beea3c', '00beea53']]`
  - `CONDITIONAL_JUMP` [`00beea50`](#insn-00beea50) → [`00beea8c`](#insn-00beea8c)
  - `FALL_THROUGH` [`00beea50`](#insn-00beea50) → [`00beea54`](#insn-00beea54)
- ブロック [`00beea54`](#insn-00beea54) 範囲 `[['00beea54', '00beea63']]`
  - `UNCONDITIONAL_JUMP` [`00beea60`](#insn-00beea60) → [`00beea8c`](#insn-00beea8c)
- ブロック [`00beea64`](#insn-00beea64) 範囲 `[['00beea64', '00beea77']]`
  - `CONDITIONAL_JUMP` [`00beea74`](#insn-00beea74) → [`00beea8c`](#insn-00beea8c)
  - `FALL_THROUGH` [`00beea74`](#insn-00beea74) → [`00beea78`](#insn-00beea78)
- ブロック [`00beea78`](#insn-00beea78) 範囲 `[['00beea78', '00beea7b']]`
  - `FALL_THROUGH` [`00beea78`](#insn-00beea78) → [`00beea7c`](#insn-00beea7c)
- ブロック [`00beea7c`](#insn-00beea7c) 範囲 `[['00beea7c', '00beea87']]`
  - `UNCONDITIONAL_JUMP` [`00beea84`](#insn-00beea84) → [`00beea8c`](#insn-00beea8c)
- ブロック [`00beea88`](#insn-00beea88) 範囲 `[['00beea88', '00beea8b']]`
  - `FALL_THROUGH` [`00beea88`](#insn-00beea88) → [`00beea8c`](#insn-00beea8c)
- ブロック [`00beea8c`](#insn-00beea8c) 範囲 `[['00beea8c', '00beea97']]`
  - `CONDITIONAL_JUMP` [`00beea94`](#insn-00beea94) → [`00beead0`](#insn-00beead0)
  - `FALL_THROUGH` [`00beea94`](#insn-00beea94) → [`00beea98`](#insn-00beea98)
- ブロック [`00beea98`](#insn-00beea98) 範囲 `[['00beea98', '00beeaaf']]`
  - `CONDITIONAL_JUMP` [`00beeaac`](#insn-00beeaac) → [`00beead0`](#insn-00beead0)
  - `FALL_THROUGH` [`00beeaac`](#insn-00beeaac) → [`00beeab0`](#insn-00beeab0)
- ブロック [`00beeab0`](#insn-00beeab0) 範囲 `[['00beeab0', '00beeac7']]`
  - `CONDITIONAL_JUMP` [`00beeac4`](#insn-00beeac4) → [`00beead0`](#insn-00beead0)
  - `FALL_THROUGH` [`00beeac4`](#insn-00beeac4) → [`00beeac8`](#insn-00beeac8)
- ブロック [`00beeac8`](#insn-00beeac8) 範囲 `[['00beeac8', '00beeacf']]`
  - `FALL_THROUGH` [`00beeacc`](#insn-00beeacc) → [`00beead0`](#insn-00beead0)
- ブロック [`00beead0`](#insn-00beead0) 範囲 `[['00beead0', '00beeadf']]`
  - `CONDITIONAL_JUMP` [`00beeadc`](#insn-00beeadc) → [`00beeb30`](#insn-00beeb30)
  - `FALL_THROUGH` [`00beeadc`](#insn-00beeadc) → [`00beeae0`](#insn-00beeae0)
- ブロック [`00beeae0`](#insn-00beeae0) 範囲 `[['00beeae0', '00beeaf7']]`
  - `CONDITIONAL_JUMP` [`00beeaf4`](#insn-00beeaf4) → [`00beeb30`](#insn-00beeb30)
  - `FALL_THROUGH` [`00beeaf4`](#insn-00beeaf4) → [`00beeaf8`](#insn-00beeaf8)
- ブロック [`00beeaf8`](#insn-00beeaf8) 範囲 `[['00beeaf8', '00beeb0f']]`
  - `CONDITIONAL_JUMP` [`00beeb0c`](#insn-00beeb0c) → [`00beeb30`](#insn-00beeb30)
  - `FALL_THROUGH` [`00beeb0c`](#insn-00beeb0c) → [`00beeb10`](#insn-00beeb10)
- ブロック [`00beeb10`](#insn-00beeb10) 範囲 `[['00beeb10', '00beeb27']]`
  - `CONDITIONAL_JUMP` [`00beeb24`](#insn-00beeb24) → [`00beeb30`](#insn-00beeb30)
  - `FALL_THROUGH` [`00beeb24`](#insn-00beeb24) → [`00beeb28`](#insn-00beeb28)
- ブロック [`00beeb28`](#insn-00beeb28) 範囲 `[['00beeb28', '00beeb2f']]`
  - `FALL_THROUGH` [`00beeb2c`](#insn-00beeb2c) → [`00beeb30`](#insn-00beeb30)
- ブロック [`00beeb30`](#insn-00beeb30) 範囲 `[['00beeb30', '00beeb33']]`

## 命令位置別の参照

- [`00beea20`](#insn-00beea20) → [`00beea34`](#insn-00beea34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea28`](#insn-00beea28) → [`00beea64`](#insn-00beea64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea30`](#insn-00beea30) → [`00beea7c`](#insn-00beea7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea38`](#insn-00beea38) → [`00beea88`](#insn-00beea88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea50`](#insn-00beea50) → [`00beea8c`](#insn-00beea8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea60`](#insn-00beea60) → [`00beea8c`](#insn-00beea8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea74`](#insn-00beea74) → [`00beea8c`](#insn-00beea8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea84`](#insn-00beea84) → [`00beea8c`](#insn-00beea8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beea94`](#insn-00beea94) → [`00beead0`](#insn-00beead0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeaac`](#insn-00beeaac) → [`00beead0`](#insn-00beead0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeac4`](#insn-00beeac4) → [`00beead0`](#insn-00beead0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeadc`](#insn-00beeadc) → [`00beeb30`](#insn-00beeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeaf4`](#insn-00beeaf4) → [`00beeb30`](#insn-00beeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeb0c`](#insn-00beeb0c) → [`00beeb30`](#insn-00beeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeb24`](#insn-00beeb24) → [`00beeb30`](#insn-00beeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beea20`](#insn-00beea20)

~~~json
{
  "source": "00beea20",
  "target": "00beea34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea28`](#insn-00beea28)

~~~json
{
  "source": "00beea28",
  "target": "00beea64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea30`](#insn-00beea30)

~~~json
{
  "source": "00beea30",
  "target": "00beea7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea38`](#insn-00beea38)

~~~json
{
  "source": "00beea38",
  "target": "00beea88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea50`](#insn-00beea50)

~~~json
{
  "source": "00beea50",
  "target": "00beea8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea60`](#insn-00beea60)

~~~json
{
  "source": "00beea60",
  "target": "00beea8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea74`](#insn-00beea74)

~~~json
{
  "source": "00beea74",
  "target": "00beea8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea84`](#insn-00beea84)

~~~json
{
  "source": "00beea84",
  "target": "00beea8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beea94`](#insn-00beea94)

~~~json
{
  "source": "00beea94",
  "target": "00beead0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeaac`](#insn-00beeaac)

~~~json
{
  "source": "00beeaac",
  "target": "00beead0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeac4`](#insn-00beeac4)

~~~json
{
  "source": "00beeac4",
  "target": "00beead0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeadc`](#insn-00beeadc)

~~~json
{
  "source": "00beeadc",
  "target": "00beeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeaf4`](#insn-00beeaf4)

~~~json
{
  "source": "00beeaf4",
  "target": "00beeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeb0c`](#insn-00beeb0c)

~~~json
{
  "source": "00beeb0c",
  "target": "00beeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeb24`](#insn-00beeb24)

~~~json
{
  "source": "00beeb24",
  "target": "00beeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
