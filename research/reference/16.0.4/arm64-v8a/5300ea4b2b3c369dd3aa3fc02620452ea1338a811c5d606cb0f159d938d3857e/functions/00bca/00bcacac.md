# 00bcacac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcaa28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-dce73605eeb9cd1bb2909e8f30e5db58)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcacac",
  "name": "FUN_00bcacac",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "14ee5851c62bb6358d8d2330f7ae0fa65cf2a59f27148f162f7e6e7d249e24c9",
  "source_text_sha256": "14ee5851c62bb6358d8d2330f7ae0fa65cf2a59f27148f162f7e6e7d249e24c9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcacac",
        "00bcacd7"
      ]
    ],
    "bytes_sha256": "288ec28fced275461c683d6963ac146cbd2b7abf4a51827d84e94f965bf8363c",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5e9c0](../00c5e/00c5e9c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 209 bytes

~~~c

void FUN_00bcacac(void *param_1)

{
  if (param_1 != (void *)0x0) {
    _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalD1Ev();
    _ZdlPv(param_1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcacac"></a> `00bcacac` | `40 01 00 b4` | cbz x0,0x00bcacd4 | `CONDITIONAL_JUMP`
<a id="insn-00bcacb0"></a> `00bcacb0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcacb4"></a> `00bcacb4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcacb8"></a> `00bcacb8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcacbc"></a> `00bcacbc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcacc0"></a> `00bcacc0` | `40 4f 02 94` | bl 0x00c5e9c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcacc4"></a> `00bcacc4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcacc8"></a> `00bcacc8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcaccc"></a> `00bcaccc` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcacd0"></a> `00bcacd0` | `44 39 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bcacd4"></a> `00bcacd4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcacac`](#insn-00bcacac) 範囲 `[['00bcacac', '00bcacaf']]`
  - `CONDITIONAL_JUMP` [`00bcacac`](#insn-00bcacac) → [`00bcacd4`](#insn-00bcacd4)
  - `FALL_THROUGH` [`00bcacac`](#insn-00bcacac) → [`00bcacb0`](#insn-00bcacb0)
- ブロック [`00bcacb0`](#insn-00bcacb0) 範囲 `[['00bcacb0', '00bcacd3']]`
- ブロック [`00bcacd4`](#insn-00bcacd4) 範囲 `[['00bcacd4', '00bcacd7']]`

## 命令位置別の参照

- [`00bcacac`](#insn-00bcacac) → [`00bcacd4`](#insn-00bcacd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacb0`](#insn-00bcacb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacb4`](#insn-00bcacb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacc0`](#insn-00bcacc0) → [`00c5e9c0`](../00c5e/00c5e9c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e9c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcacc4`](#insn-00bcacc4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacd0`](#insn-00bcacd0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcacac`](#insn-00bcacac)

~~~json
{
  "source": "00bcacac",
  "target": "00bcacd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacb0`](#insn-00bcacb0)

~~~json
{
  "source": "00bcacb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacb4`](#insn-00bcacb4)

~~~json
{
  "source": "00bcacb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacc0`](#insn-00bcacc0)

~~~json
{
  "source": "00bcacc0",
  "target": "00c5e9c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcacc4`](#insn-00bcacc4)

~~~json
{
  "source": "00bcacc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacd0`](#insn-00bcacd0)

~~~json
{
  "source": "00bcacd0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
