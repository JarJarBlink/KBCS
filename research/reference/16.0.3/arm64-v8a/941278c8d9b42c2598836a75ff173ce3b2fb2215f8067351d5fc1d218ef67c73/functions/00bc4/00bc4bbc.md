# 00bc4bbc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bc3bc8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bc3/00bc3bc8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0080.md#compare-7bd22e3d5f33e2f4f79e1923bab78b94)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc4e40`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-7a97d112d41db6c1f187d4aa95f15252)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc4bbc",
  "name": "_ZN8firebase13remote_config8internal35config_update_listener_registration11GetMethodIdENS2_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eaa88eae6a17a02bd6d2d0631cb44484c33c29bd0a15fd804ae3eb527a4cd41b",
  "source_text_sha256": "eaa88eae6a17a02bd6d2d0631cb44484c33c29bd0a15fd804ae3eb527a4cd41b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bc4bbc",
        "00bc4bf7"
      ]
    ],
    "bytes_sha256": "7441b732c98d7a4cce01dfc896eb66e4177552b236b87c08fd47416274d275de",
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

- [00c5c0a0](../00c5c/00c5c0a0.md)

## 関連文字列（未確認候補）

~~~text
"method < kMethodCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 266 bytes

~~~c

undefined8
_ZN8firebase13remote_config8internal35config_update_listener_registration11GetMethodIdENS2_6MethodE
          (uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01127768)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc4bbc"></a> `00bc4bbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc4bc0"></a> `00bc4bc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc4bc4"></a> `00bc4bc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc4bc8"></a> `00bc4bc8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bc4bcc"></a> `00bc4bcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bc4bd0"></a> `00bc4bd0` | `8b 00 00 54` | b.lt 0x00bc4be0 | `CONDITIONAL_JUMP`
<a id="insn-00bc4bd4"></a> `00bc4bd4` | `20 b7 ff 90` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bc4bd8"></a> `00bc4bd8` | `00 8c 11 91` | add x0,x0,#0x463 | `FALL_THROUGH`
<a id="insn-00bc4bdc"></a> `00bc4bdc` | `31 5d 02 94` | bl 0x00c5c0a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc4be0"></a> `00bc4be0` | `08 2b 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc4be4"></a> `00bc4be4` | `08 a1 1d 91` | add x8,x8,#0x768 | `FALL_THROUGH`
<a id="insn-00bc4be8"></a> `00bc4be8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bc4bec"></a> `00bc4bec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc4bf0"></a> `00bc4bf0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc4bf4"></a> `00bc4bf4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc4bbc`](#insn-00bc4bbc) 範囲 `[['00bc4bbc', '00bc4bd3']]`
  - `CONDITIONAL_JUMP` [`00bc4bd0`](#insn-00bc4bd0) → [`00bc4be0`](#insn-00bc4be0)
  - `FALL_THROUGH` [`00bc4bd0`](#insn-00bc4bd0) → [`00bc4bd4`](#insn-00bc4bd4)
- ブロック [`00bc4bd4`](#insn-00bc4bd4) 範囲 `[['00bc4bd4', '00bc4bdf']]`
  - `FALL_THROUGH` [`00bc4bdc`](#insn-00bc4bdc) → [`00bc4be0`](#insn-00bc4be0)
- ブロック [`00bc4be0`](#insn-00bc4be0) 範囲 `[['00bc4be0', '00bc4bf7']]`

## 命令位置別の参照

- [`00bc4bbc`](#insn-00bc4bbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc4bc0`](#insn-00bc4bc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc4bd0`](#insn-00bc4bd0) → [`00bc4be0`](#insn-00bc4be0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc4bd8`](#insn-00bc4bd8) → `002a8463`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc4bdc`](#insn-00bc4bdc) → [`00c5c0a0`](../00c5c/00c5c0a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0a0` · 推定シンボル `None` · 推定型 `None`
- [`00bc4be8`](#insn-00bc4be8) → `01127768`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc4bec`](#insn-00bc4bec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc4bbc`](#insn-00bc4bbc)

~~~json
{
  "source": "00bc4bbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc4bc0`](#insn-00bc4bc0)

~~~json
{
  "source": "00bc4bc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc4bd0`](#insn-00bc4bd0)

~~~json
{
  "source": "00bc4bd0",
  "target": "00bc4be0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc4bd8`](#insn-00bc4bd8)

~~~json
{
  "source": "00bc4bd8",
  "target": "002a8463",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8463",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "6d6574686f64203c206b4d6574686f64436f756e7400",
  "capture_start": "002a8463",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc4bdc`](#insn-00bc4bdc)

~~~json
{
  "source": "00bc4bdc",
  "target": "00c5c0a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc4be8`](#insn-00bc4be8)

~~~json
{
  "source": "00bc4be8",
  "target": "01127768",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127768",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc4bec`](#insn-00bc4bec)

~~~json
{
  "source": "00bc4bec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
