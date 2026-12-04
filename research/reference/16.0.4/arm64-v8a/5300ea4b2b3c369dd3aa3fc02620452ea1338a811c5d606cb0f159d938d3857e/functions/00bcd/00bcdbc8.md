# 00bcdbc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd944`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd944.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-9d1f751de3373f785b1c7efbfc3f278d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdbc8",
  "name": "_ZN8firebase4auth17signinmethodquery11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1e2c625d7cf4229d776f747b2a29b2a7aeb3e8419b41dbf17fa88812594c11be",
  "source_text_sha256": "1e2c625d7cf4229d776f747b2a29b2a7aeb3e8419b41dbf17fa88812594c11be",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdbc8",
        "00bcdc03"
      ]
    ],
    "bytes_sha256": "8e244b5e0300e9b1bf8e67d9a06b022ad8b318395c5e7de8fa6c42a8ee45a2dc",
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

## 疑似コード / UTF-8 218 bytes

~~~c

undefined8 _ZN8firebase4auth17signinmethodquery11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01127b20)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdbc8"></a> `00bcdbc8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdbcc"></a> `00bcdbcc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdbd0"></a> `00bcdbd0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdbd4"></a> `00bcdbd4` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bcdbd8"></a> `00bcdbd8` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bcdbdc"></a> `00bcdbdc` | `8b 00 00 54` | b.lt 0x00bcdbec | `CONDITIONAL_JUMP`
<a id="insn-00bcdbe0"></a> `00bcdbe0` | `c0 b6 ff f0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bcdbe4"></a> `00bcdbe4` | `00 60 0f 91` | add x0,x0,#0x3d8 | `FALL_THROUGH`
<a id="insn-00bcdbe8"></a> `00bcdbe8` | `d2 39 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdbec"></a> `00bcdbec` | `c8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdbf0"></a> `00bcdbf0` | `08 81 2c 91` | add x8,x8,#0xb20 | `FALL_THROUGH`
<a id="insn-00bcdbf4"></a> `00bcdbf4` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bcdbf8"></a> `00bcdbf8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdbfc"></a> `00bcdbfc` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdc00"></a> `00bcdc00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdbc8`](#insn-00bcdbc8) 範囲 `[['00bcdbc8', '00bcdbdf']]`
  - `CONDITIONAL_JUMP` [`00bcdbdc`](#insn-00bcdbdc) → [`00bcdbec`](#insn-00bcdbec)
  - `FALL_THROUGH` [`00bcdbdc`](#insn-00bcdbdc) → [`00bcdbe0`](#insn-00bcdbe0)
- ブロック [`00bcdbe0`](#insn-00bcdbe0) 範囲 `[['00bcdbe0', '00bcdbeb']]`
  - `FALL_THROUGH` [`00bcdbe8`](#insn-00bcdbe8) → [`00bcdbec`](#insn-00bcdbec)
- ブロック [`00bcdbec`](#insn-00bcdbec) 範囲 `[['00bcdbec', '00bcdc03']]`

## 命令位置別の参照

- [`00bcdbc8`](#insn-00bcdbc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdbcc`](#insn-00bcdbcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdbdc`](#insn-00bcdbdc) → [`00bcdbec`](#insn-00bcdbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdbe4`](#insn-00bcdbe4) → `002a83d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdbe8`](#insn-00bcdbe8) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bcdbf4`](#insn-00bcdbf4) → `01127b20`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdbf8`](#insn-00bcdbf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdbc8`](#insn-00bcdbc8)

~~~json
{
  "source": "00bcdbc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdbcc`](#insn-00bcdbcc)

~~~json
{
  "source": "00bcdbcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdbdc`](#insn-00bcdbdc)

~~~json
{
  "source": "00bcdbdc",
  "target": "00bcdbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdbe4`](#insn-00bcdbe4)

~~~json
{
  "source": "00bcdbe4",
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
- 参照命令 [`00bcdbe8`](#insn-00bcdbe8)

~~~json
{
  "source": "00bcdbe8",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdbf4`](#insn-00bcdbf4)

~~~json
{
  "source": "00bcdbf4",
  "target": "01127b20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b20",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdbf8`](#insn-00bcdbf8)

~~~json
{
  "source": "00bcdbf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
