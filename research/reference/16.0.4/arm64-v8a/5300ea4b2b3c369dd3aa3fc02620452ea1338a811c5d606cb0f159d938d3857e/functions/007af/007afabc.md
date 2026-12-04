# 007afabc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007af97c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af97c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0009.md#compare-132e98f812da19adff8553035ef78257)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007afabc",
  "name": "FUN_007afabc",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eaa14bd7ab0bf8a133c3910a8bc202d4bc82603f6f5ea9c6c20ee8878a543edc",
  "source_text_sha256": "eaa14bd7ab0bf8a133c3910a8bc202d4bc82603f6f5ea9c6c20ee8878a543edc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007afabc",
        "007afad7"
      ]
    ],
    "bytes_sha256": "e8f8bd2cf0c5a89077c9c1b2d5c5b64373a662b833580ebac424e2c5d13af0d9",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [007b1928](../007b1/007b1928.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 180 bytes

~~~c

void FUN_007afabc(long param_1)

{
  if (**(long **)(param_1 + 8) != 0) {
    FUN_007b1928(**(long **)(param_1 + 8),*(undefined4 *)(param_1 + 0x10));
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007afabc"></a> `007afabc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007afac0"></a> `007afac0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-007afac4"></a> `007afac4` | `88 00 00 b4` | cbz x8,0x007afad4 | `CONDITIONAL_JUMP`
<a id="insn-007afac8"></a> `007afac8` | `01 10 40 b9` | ldr w1,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-007afacc"></a> `007afacc` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-007afad0"></a> `007afad0` | `96 07 00 14` | b 0x007b1928 | `CALL_TERMINATOR`
<a id="insn-007afad4"></a> `007afad4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007afabc`](#insn-007afabc) 範囲 `[['007afabc', '007afac7']]`
  - `CONDITIONAL_JUMP` [`007afac4`](#insn-007afac4) → [`007afad4`](#insn-007afad4)
  - `FALL_THROUGH` [`007afac4`](#insn-007afac4) → [`007afac8`](#insn-007afac8)
- ブロック [`007afac8`](#insn-007afac8) 範囲 `[['007afac8', '007afad3']]`
- ブロック [`007afad4`](#insn-007afad4) 範囲 `[['007afad4', '007afad7']]`

## 命令位置別の参照

- [`007afac4`](#insn-007afac4) → [`007afad4`](#insn-007afad4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007afad0`](#insn-007afad0) → [`007b1928`](../007b1/007b1928.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007b1928` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007afac4`](#insn-007afac4)

~~~json
{
  "source": "007afac4",
  "target": "007afad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007afad0`](#insn-007afad0)

~~~json
{
  "source": "007afad0",
  "target": "007b1928",
  "target_space": "ram",
  "resolution": "function"
}
~~~
