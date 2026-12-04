# 00b2becc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b2bc48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bc48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0069.md#compare-ff815d963450939a394296e75f473be5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b2becc",
  "name": "FUN_00b2becc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0aa49d5fc1b728a333fdc971a5eb3fe7f20203ad85a2cadc85a6418107802324",
  "source_text_sha256": "0aa49d5fc1b728a333fdc971a5eb3fe7f20203ad85a2cadc85a6418107802324",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b2becc",
        "00b2bedf"
      ]
    ],
    "bytes_sha256": "670836e450f4cc160420aa709a56b4a3b983f2bc1874418c3264ddfba90cd3c1",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b2073c](../00b20/00b2073c.md)

## 呼び出し先

- [0043bae8](../0043b/0043bae8.md)

## 関連文字列（未確認候補）

~~~text
"vector"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 119 bytes

~~~c

void FUN_00b2becc(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_0043bae8("vector");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b2becc"></a> `00b2becc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00b2bed0"></a> `00b2bed0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b2bed4"></a> `00b2bed4` | `60 bc ff 90` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-00b2bed8"></a> `00b2bed8` | `00 1c 3f 91` | add x0,x0,#0xfc7 | `FALL_THROUGH`
<a id="insn-00b2bedc"></a> `00b2bedc` | `03 3f e4 97` | bl 0x0043bae8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b2becc`](#insn-00b2becc) 範囲 `[['00b2becc', '00b2bedf']]`

## 命令位置別の参照

- [`00b2becc`](#insn-00b2becc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2bed8`](#insn-00b2bed8) → `002b7fc7`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b2bedc`](#insn-00b2bedc) → [`0043bae8`](../0043b/0043bae8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bae8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b2becc`](#insn-00b2becc)

~~~json
{
  "source": "00b2becc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2bed8`](#insn-00b2bed8)

~~~json
{
  "source": "00b2bed8",
  "target": "002b7fc7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7fc7",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "766563746f7200",
  "capture_start": "002b7fc7",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b2bedc`](#insn-00b2bedc)

~~~json
{
  "source": "00b2bedc",
  "target": "0043bae8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
