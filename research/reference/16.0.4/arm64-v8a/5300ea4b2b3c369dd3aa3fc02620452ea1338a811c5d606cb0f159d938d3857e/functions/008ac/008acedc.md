# 008acedc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008acb74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ac/008acb74.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0050.md#compare-41aac17d448efbd72dd4523d2b1069ce)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008acedc",
  "name": "FUN_008acedc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1817abe98948105b6124bd691bf912ccb98b52fd35c6d582d6cd70d424727191",
  "source_text_sha256": "1817abe98948105b6124bd691bf912ccb98b52fd35c6d582d6cd70d424727191",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008acedc",
        "008aceef"
      ]
    ],
    "bytes_sha256": "9963263db3e87f9eeb3b292701dec2cdf39ac544fc87335fd2d0ef2d25d251c9",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008ac624](../008ac/008ac624.md)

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

void FUN_008acedc(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_0043bae8("vector");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008acedc"></a> `008acedc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-008acee0"></a> `008acee0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008acee4"></a> `008acee4` | `40 d0 ff f0` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-008acee8"></a> `008acee8` | `00 1c 3f 91` | add x0,x0,#0xfc7 | `FALL_THROUGH`
<a id="insn-008aceec"></a> `008aceec` | `ff 3a ee 97` | bl 0x0043bae8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008acedc`](#insn-008acedc) 範囲 `[['008acedc', '008aceef']]`

## 命令位置別の参照

- [`008acedc`](#insn-008acedc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008acee8`](#insn-008acee8) → `002b7fc7`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008aceec`](#insn-008aceec) → [`0043bae8`](../0043b/0043bae8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bae8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008acedc`](#insn-008acedc)

~~~json
{
  "source": "008acedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008acee8`](#insn-008acee8)

~~~json
{
  "source": "008acee8",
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
- 参照命令 [`008aceec`](#insn-008aceec)

~~~json
{
  "source": "008aceec",
  "target": "0043bae8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
