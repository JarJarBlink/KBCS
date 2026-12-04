# 00bcb0dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcae58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0022.md#compare-58e3e235b9e1bdf538147bb567d29f02)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcb0dc",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a31314f634adb6bc37d15e256dd9fb32a54282c035be7fe00ad50c4e5a8e575a",
  "source_text_sha256": "a31314f634adb6bc37d15e256dd9fb32a54282c035be7fe00ad50c4e5a8e575a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcb0dc",
        "00bcb0e7"
      ]
    ],
    "bytes_sha256": "9da4aec8f07c659e99cb6d90a0c31c8c7dedc8fbcd97352fba38af97a0680b78",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 162 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv(void *param_1)

{
  if (param_1 != (void *)0x0) {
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
<a id="insn-00bcb0dc"></a> `00bcb0dc` | `40 00 00 b4` | cbz x0,0x00bcb0e4 | `CONDITIONAL_JUMP`
<a id="insn-00bcb0e0"></a> `00bcb0e0` | `40 38 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bcb0e4"></a> `00bcb0e4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcb0dc`](#insn-00bcb0dc) 範囲 `[['00bcb0dc', '00bcb0df']]`
  - `CONDITIONAL_JUMP` [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb0e4`](#insn-00bcb0e4)
  - `FALL_THROUGH` [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb0e0`](#insn-00bcb0e0)
- ブロック [`00bcb0e0`](#insn-00bcb0e0) 範囲 `[['00bcb0e0', '00bcb0e3']]`
- ブロック [`00bcb0e4`](#insn-00bcb0e4) 範囲 `[['00bcb0e4', '00bcb0e7']]`

## 命令位置別の参照

- [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb0e4`](#insn-00bcb0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0e0`](#insn-00bcb0e0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcb0dc`](#insn-00bcb0dc)

~~~json
{
  "source": "00bcb0dc",
  "target": "00bcb0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0e0`](#insn-00bcb0e0)

~~~json
{
  "source": "00bcb0e0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
