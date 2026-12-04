# 00bd6dcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd6b48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-cad14b5945a810a56a323f92aafec5c1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6dcc",
  "name": "_ZN8firebase4auth10githubcred11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5dc7e843b8f15830beef3bdab1b6b026ef0b313010b9f93116e38ed85de0d510",
  "source_text_sha256": "5dc7e843b8f15830beef3bdab1b6b026ef0b313010b9f93116e38ed85de0d510",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6dcc",
        "00bd6e07"
      ]
    ],
    "bytes_sha256": "fdf9e8bdcccdc2e6666a1d47c35b3e570d753daa0059461b38d9d13d30efdff8",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c330](../00c5c/00c5c330.md)

## 関連文字列（未確認候補）

~~~text
"method < kMethodCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 308 bytes

~~~c

undefined8 _ZN8firebase4auth10githubcred11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (0 < (int)param_1) {
                    /* try { // try from 00bd6de4 to 00cd6eb3 has its CatchHandler @ 00bd1c40 */
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01127df8)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6dcc"></a> `00bd6dcc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd6dd0"></a> `00bd6dd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6dd4"></a> `00bd6dd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd6dd8"></a> `00bd6dd8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd6ddc"></a> `00bd6ddc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd6de0"></a> `00bd6de0` | `8b 00 00 54` | b.lt 0x00bd6df0 | `CONDITIONAL_JUMP`
<a id="insn-00bd6de4"></a> `00bd6de4` | `80 b6 ff d0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bd6de8"></a> `00bd6de8` | `00 60 0f 91` | add x0,x0,#0x3d8 | `FALL_THROUGH`
<a id="insn-00bd6dec"></a> `00bd6dec` | `51 15 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6df0"></a> `00bd6df0` | `88 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd6df4"></a> `00bd6df4` | `08 e1 37 91` | add x8,x8,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bd6df8"></a> `00bd6df8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd6dfc"></a> `00bd6dfc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6e00"></a> `00bd6e00` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd6e04"></a> `00bd6e04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6dcc`](#insn-00bd6dcc) 範囲 `[['00bd6dcc', '00bd6de3']]`
  - `CONDITIONAL_JUMP` [`00bd6de0`](#insn-00bd6de0) → [`00bd6df0`](#insn-00bd6df0)
  - `FALL_THROUGH` [`00bd6de0`](#insn-00bd6de0) → [`00bd6de4`](#insn-00bd6de4)
- ブロック [`00bd6de4`](#insn-00bd6de4) 範囲 `[['00bd6de4', '00bd6def']]`
  - `FALL_THROUGH` [`00bd6dec`](#insn-00bd6dec) → [`00bd6df0`](#insn-00bd6df0)
- ブロック [`00bd6df0`](#insn-00bd6df0) 範囲 `[['00bd6df0', '00bd6e07']]`

## 命令位置別の参照

- [`00bd6dcc`](#insn-00bd6dcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6dd0`](#insn-00bd6dd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6de0`](#insn-00bd6de0) → [`00bd6df0`](#insn-00bd6df0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6de8`](#insn-00bd6de8) → `002a83d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd6dec`](#insn-00bd6dec) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bd6df8`](#insn-00bd6df8) → `01127df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6dfc`](#insn-00bd6dfc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6dcc`](#insn-00bd6dcc)

~~~json
{
  "source": "00bd6dcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6dd0`](#insn-00bd6dd0)

~~~json
{
  "source": "00bd6dd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6de0`](#insn-00bd6de0)

~~~json
{
  "source": "00bd6de0",
  "target": "00bd6df0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6de8`](#insn-00bd6de8)

~~~json
{
  "source": "00bd6de8",
  "target": "002a83d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a83d8",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "6d6574686f64203c206b4d6574686f64436f756e7400",
  "capture_start": "002a83d8",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bd6dec`](#insn-00bd6dec)

~~~json
{
  "source": "00bd6dec",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6df8`](#insn-00bd6df8)

~~~json
{
  "source": "00bd6df8",
  "target": "01127df8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127df8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6dfc`](#insn-00bd6dfc)

~~~json
{
  "source": "00bd6dfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
