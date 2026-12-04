# 00bdf0ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdee28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-12562b8afa168a842eda4471ae2ce6ee)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdf0ac",
  "name": "_ZN8firebase4auth18userprofilebuilder11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c3f47c942f0aaeb6d96ba4d3c193a78021266fb99fe9ea0f49ba378339c67893",
  "source_text_sha256": "c3f47c942f0aaeb6d96ba4d3c193a78021266fb99fe9ea0f49ba378339c67893",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdf0ac",
        "00bdf0e7"
      ]
    ],
    "bytes_sha256": "a789be7c37adaacfe0b234c8079c7a2819a27d9a19bdf03dfd0bc9977fe3a335",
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

## 疑似コード / UTF-8 219 bytes

~~~c

undefined8 _ZN8firebase4auth18userprofilebuilder11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (3 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01128178)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdf0ac"></a> `00bdf0ac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdf0b0"></a> `00bdf0b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf0b4"></a> `00bdf0b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdf0b8"></a> `00bdf0b8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdf0bc"></a> `00bdf0bc` | `1f 10 00 71` | cmp w0,#0x4 | `FALL_THROUGH`
<a id="insn-00bdf0c0"></a> `00bdf0c0` | `8b 00 00 54` | b.lt 0x00bdf0d0 | `CONDITIONAL_JUMP`
<a id="insn-00bdf0c4"></a> `00bdf0c4` | `40 b6 ff b0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bdf0c8"></a> `00bdf0c8` | `00 60 0f 91` | add x0,x0,#0x3d8 | `FALL_THROUGH`
<a id="insn-00bdf0cc"></a> `00bdf0cc` | `99 f4 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf0d0"></a> `00bdf0d0` | `48 2a 00 b0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdf0d4"></a> `00bdf0d4` | `08 e1 05 91` | add x8,x8,#0x178 | `FALL_THROUGH`
<a id="insn-00bdf0d8"></a> `00bdf0d8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdf0dc"></a> `00bdf0dc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf0e0"></a> `00bdf0e0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdf0e4"></a> `00bdf0e4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdf0ac`](#insn-00bdf0ac) 範囲 `[['00bdf0ac', '00bdf0c3']]`
  - `CONDITIONAL_JUMP` [`00bdf0c0`](#insn-00bdf0c0) → [`00bdf0d0`](#insn-00bdf0d0)
  - `FALL_THROUGH` [`00bdf0c0`](#insn-00bdf0c0) → [`00bdf0c4`](#insn-00bdf0c4)
- ブロック [`00bdf0c4`](#insn-00bdf0c4) 範囲 `[['00bdf0c4', '00bdf0cf']]`
  - `FALL_THROUGH` [`00bdf0cc`](#insn-00bdf0cc) → [`00bdf0d0`](#insn-00bdf0d0)
- ブロック [`00bdf0d0`](#insn-00bdf0d0) 範囲 `[['00bdf0d0', '00bdf0e7']]`

## 命令位置別の参照

- [`00bdf0ac`](#insn-00bdf0ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf0b0`](#insn-00bdf0b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf0c0`](#insn-00bdf0c0) → [`00bdf0d0`](#insn-00bdf0d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf0c8`](#insn-00bdf0c8) → `002a83d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdf0cc`](#insn-00bdf0cc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdf0d8`](#insn-00bdf0d8) → `01128178`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf0dc`](#insn-00bdf0dc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdf0ac`](#insn-00bdf0ac)

~~~json
{
  "source": "00bdf0ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf0b0`](#insn-00bdf0b0)

~~~json
{
  "source": "00bdf0b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf0c0`](#insn-00bdf0c0)

~~~json
{
  "source": "00bdf0c0",
  "target": "00bdf0d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf0c8`](#insn-00bdf0c8)

~~~json
{
  "source": "00bdf0c8",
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
- 参照命令 [`00bdf0cc`](#insn-00bdf0cc)

~~~json
{
  "source": "00bdf0cc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf0d8`](#insn-00bdf0d8)

~~~json
{
  "source": "00bdf0d8",
  "target": "01128178",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128178",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf0dc`](#insn-00bdf0dc)

~~~json
{
  "source": "00bdf0dc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
