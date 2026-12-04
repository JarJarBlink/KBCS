# 00b4abcc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00b49bd8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00b49/00b49bd8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0074.md#compare-56d62a7b7b7cfec6150add2af78dc8f0)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4ae50`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae50.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0011.md#compare-728b3bc7b364d0de43e3e85abe2755ca)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4abcc",
  "name": "_ZN8firebase4util6cursor11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0e6a1e0b953b4eaec4ab34270038cf2eb3561c0412443ae065e50be4b3fcae33",
  "source_text_sha256": "0e6a1e0b953b4eaec4ab34270038cf2eb3561c0412443ae065e50be4b3fcae33",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00b4abcc",
        "00b4ac07"
      ]
    ],
    "bytes_sha256": "e2b47419f48a7fcb149a9b7aa65aa68984c8d786b2d92e4c3fce506fa195225a",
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

## 疑似コード / UTF-8 233 bytes

~~~c

undefined8 _ZN8firebase4util6cursor11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (3 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return *(undefined8 *)(&DAT_01126aa8 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4abcc"></a> `00b4abcc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4abd0"></a> `00b4abd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4abd4"></a> `00b4abd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4abd8"></a> `00b4abd8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00b4abdc"></a> `00b4abdc` | `1f 10 00 71` | cmp w0,#0x4 | `FALL_THROUGH`
<a id="insn-00b4abe0"></a> `00b4abe0` | `8b 00 00 54` | b.lt 0x00b4abf0 | `CONDITIONAL_JUMP`
<a id="insn-00b4abe4"></a> `00b4abe4` | `e0 ba ff d0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00b4abe8"></a> `00b4abe8` | `00 8c 11 91` | add x0,x0,#0x463 | `FALL_THROUGH`
<a id="insn-00b4abec"></a> `00b4abec` | `2d 45 04 94` | bl 0x00c5c0a0 | `UNCONDITIONAL_CALL`
<a id="insn-00b4abf0"></a> `00b4abf0` | `e8 2e 00 90` | adrp x8,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4abf4"></a> `00b4abf4` | `08 a1 2a 91` | add x8,x8,#0xaa8 | `FALL_THROUGH`
<a id="insn-00b4abf8"></a> `00b4abf8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b4abfc"></a> `00b4abfc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ac00"></a> `00b4ac00` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4ac04"></a> `00b4ac04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4abcc`](#insn-00b4abcc) 範囲 `[['00b4abcc', '00b4abe3']]`
  - `CONDITIONAL_JUMP` [`00b4abe0`](#insn-00b4abe0) → [`00b4abf0`](#insn-00b4abf0)
  - `FALL_THROUGH` [`00b4abe0`](#insn-00b4abe0) → [`00b4abe4`](#insn-00b4abe4)
- ブロック [`00b4abe4`](#insn-00b4abe4) 範囲 `[['00b4abe4', '00b4abef']]`
  - `FALL_THROUGH` [`00b4abec`](#insn-00b4abec) → [`00b4abf0`](#insn-00b4abf0)
- ブロック [`00b4abf0`](#insn-00b4abf0) 範囲 `[['00b4abf0', '00b4ac07']]`

## 命令位置別の参照

- [`00b4abcc`](#insn-00b4abcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4abd0`](#insn-00b4abd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4abe0`](#insn-00b4abe0) → [`00b4abf0`](#insn-00b4abf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4abe8`](#insn-00b4abe8) → `002a8463`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4abec`](#insn-00b4abec) → [`00c5c0a0`](../00c5c/00c5c0a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0a0` · 推定シンボル `None` · 推定型 `None`
- [`00b4abf8`](#insn-00b4abf8) → `01126aa8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4abfc`](#insn-00b4abfc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4abcc`](#insn-00b4abcc)

~~~json
{
  "source": "00b4abcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4abd0`](#insn-00b4abd0)

~~~json
{
  "source": "00b4abd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4abe0`](#insn-00b4abe0)

~~~json
{
  "source": "00b4abe0",
  "target": "00b4abf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4abe8`](#insn-00b4abe8)

~~~json
{
  "source": "00b4abe8",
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
- 参照命令 [`00b4abec`](#insn-00b4abec)

~~~json
{
  "source": "00b4abec",
  "target": "00c5c0a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4abf8`](#insn-00b4abf8)

~~~json
{
  "source": "00b4abf8",
  "target": "01126aa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4abfc`](#insn-00b4abfc)

~~~json
{
  "source": "00b4abfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
