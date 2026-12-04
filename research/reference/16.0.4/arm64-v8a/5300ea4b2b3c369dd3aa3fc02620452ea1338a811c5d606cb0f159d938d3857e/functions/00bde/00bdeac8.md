# 00bdeac8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde844`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde844.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-9fc521dbe910676b04c73a24a53462ec)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdeac8",
  "name": "_ZN8firebase4auth8userinfo10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "26edd7a8989e0e545e9b8d1a647b9c3c61165e28c0fa67cbe15e4fa5563a7f41",
  "source_text_sha256": "26edd7a8989e0e545e9b8d1a647b9c3c61165e28c0fa67cbe15e4fa5563a7f41",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdeac8",
        "00bdeb03"
      ]
    ],
    "bytes_sha256": "dfaabf8c3fb492e4863ff590d90c57ce5d600b3359d5a0a82148da0e1a211d10",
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
"field < kFieldCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 231 bytes

~~~c

undefined8 _ZN8firebase4auth8userinfo10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_01128138 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdeac8"></a> `00bdeac8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdeacc"></a> `00bdeacc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdead0"></a> `00bdead0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdead4"></a> `00bdead4` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdead8"></a> `00bdead8` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bdeadc"></a> `00bdeadc` | `8b 00 00 54` | b.lt 0x00bdeaec | `CONDITIONAL_JUMP`
<a id="insn-00bdeae0"></a> `00bdeae0` | `40 b6 ff f0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bdeae4"></a> `00bdeae4` | `00 3c 16 91` | add x0,x0,#0x58f | `FALL_THROUGH`
<a id="insn-00bdeae8"></a> `00bdeae8` | `12 f6 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeaec"></a> `00bdeaec` | `48 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdeaf0"></a> `00bdeaf0` | `08 e1 04 91` | add x8,x8,#0x138 | `FALL_THROUGH`
<a id="insn-00bdeaf4"></a> `00bdeaf4` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdeaf8"></a> `00bdeaf8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdeafc"></a> `00bdeafc` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdeb00"></a> `00bdeb00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdeac8`](#insn-00bdeac8) 範囲 `[['00bdeac8', '00bdeadf']]`
  - `CONDITIONAL_JUMP` [`00bdeadc`](#insn-00bdeadc) → [`00bdeaec`](#insn-00bdeaec)
  - `FALL_THROUGH` [`00bdeadc`](#insn-00bdeadc) → [`00bdeae0`](#insn-00bdeae0)
- ブロック [`00bdeae0`](#insn-00bdeae0) 範囲 `[['00bdeae0', '00bdeaeb']]`
  - `FALL_THROUGH` [`00bdeae8`](#insn-00bdeae8) → [`00bdeaec`](#insn-00bdeaec)
- ブロック [`00bdeaec`](#insn-00bdeaec) 範囲 `[['00bdeaec', '00bdeb03']]`

## 命令位置別の参照

- [`00bdeac8`](#insn-00bdeac8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeacc`](#insn-00bdeacc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeadc`](#insn-00bdeadc) → [`00bdeaec`](#insn-00bdeaec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeae4`](#insn-00bdeae4) → `002a958f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdeae8`](#insn-00bdeae8) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdeaf4`](#insn-00bdeaf4) → `01128138`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeaf8`](#insn-00bdeaf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdeac8`](#insn-00bdeac8)

~~~json
{
  "source": "00bdeac8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeacc`](#insn-00bdeacc)

~~~json
{
  "source": "00bdeacc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeadc`](#insn-00bdeadc)

~~~json
{
  "source": "00bdeadc",
  "target": "00bdeaec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeae4`](#insn-00bdeae4)

~~~json
{
  "source": "00bdeae4",
  "target": "002a958f",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a958f",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6669656c64203c206b4669656c64436f756e7400",
  "capture_start": "002a958f",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdeae8`](#insn-00bdeae8)

~~~json
{
  "source": "00bdeae8",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdeaf4`](#insn-00bdeaf4)

~~~json
{
  "source": "00bdeaf4",
  "target": "01128138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeaf8`](#insn-00bdeaf8)

~~~json
{
  "source": "00bdeaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
