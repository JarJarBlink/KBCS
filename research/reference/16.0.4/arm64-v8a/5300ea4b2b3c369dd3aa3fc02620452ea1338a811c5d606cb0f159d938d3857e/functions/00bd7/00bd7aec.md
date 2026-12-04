# 00bd7aec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd7868`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7868.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0082.md#compare-cfee11b0f0aa45902a177761e7abd76a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7aec",
  "name": "_ZN8firebase4auth13oauthprovider11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e7e09fc4f578a57c8ce68453fd164bc050405e7bab373352fa95960044bdf92a",
  "source_text_sha256": "e7e09fc4f578a57c8ce68453fd164bc050405e7bab373352fa95960044bdf92a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7aec",
        "00bd7b27"
      ]
    ],
    "bytes_sha256": "0d2c9284a5a22fd6ebd4038b186bf89d65ff523d2f51c86602344e46c4d6c032",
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

## 疑似コード / UTF-8 301 bytes

~~~c

undefined8 _ZN8firebase4auth13oauthprovider11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (2 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
                    /* catch() { ... } // from try @ 00bd229c with catch @ 00bd7b1c */
  return (&DAT_01127e78)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7aec"></a> `00bd7aec` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd7af0"></a> `00bd7af0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7af4"></a> `00bd7af4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd7af8"></a> `00bd7af8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd7afc"></a> `00bd7afc` | `1f 0c 00 71` | cmp w0,#0x3 | `FALL_THROUGH`
<a id="insn-00bd7b00"></a> `00bd7b00` | `8b 00 00 54` | b.lt 0x00bd7b10 | `CONDITIONAL_JUMP`
<a id="insn-00bd7b04"></a> `00bd7b04` | `80 b6 ff b0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bd7b08"></a> `00bd7b08` | `00 60 0f 91` | add x0,x0,#0x3d8 | `FALL_THROUGH`
<a id="insn-00bd7b0c"></a> `00bd7b0c` | `09 12 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bd7b10"></a> `00bd7b10` | `88 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd7b14"></a> `00bd7b14` | `08 e1 39 91` | add x8,x8,#0xe78 | `FALL_THROUGH`
<a id="insn-00bd7b18"></a> `00bd7b18` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd7b1c"></a> `00bd7b1c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7b20"></a> `00bd7b20` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd7b24"></a> `00bd7b24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7aec`](#insn-00bd7aec) 範囲 `[['00bd7aec', '00bd7b03']]`
  - `CONDITIONAL_JUMP` [`00bd7b00`](#insn-00bd7b00) → [`00bd7b10`](#insn-00bd7b10)
  - `FALL_THROUGH` [`00bd7b00`](#insn-00bd7b00) → [`00bd7b04`](#insn-00bd7b04)
- ブロック [`00bd7b04`](#insn-00bd7b04) 範囲 `[['00bd7b04', '00bd7b0f']]`
  - `FALL_THROUGH` [`00bd7b0c`](#insn-00bd7b0c) → [`00bd7b10`](#insn-00bd7b10)
- ブロック [`00bd7b10`](#insn-00bd7b10) 範囲 `[['00bd7b10', '00bd7b1b']]`
  - `FALL_THROUGH` [`00bd7b18`](#insn-00bd7b18) → [`00bd7b1c`](#insn-00bd7b1c)
- ブロック [`00bd7b1c`](#insn-00bd7b1c) 範囲 `[['00bd7b1c', '00bd7b27']]`

## 命令位置別の参照

- [`00bd7aec`](#insn-00bd7aec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7af0`](#insn-00bd7af0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b00`](#insn-00bd7b00) → [`00bd7b10`](#insn-00bd7b10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b08`](#insn-00bd7b08) → `002a83d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd7b0c`](#insn-00bd7b0c) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b18`](#insn-00bd7b18) → `01127e78`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7b1c`](#insn-00bd7b1c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7aec`](#insn-00bd7aec)

~~~json
{
  "source": "00bd7aec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7af0`](#insn-00bd7af0)

~~~json
{
  "source": "00bd7af0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7b00`](#insn-00bd7b00)

~~~json
{
  "source": "00bd7b00",
  "target": "00bd7b10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7b08`](#insn-00bd7b08)

~~~json
{
  "source": "00bd7b08",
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
- 参照命令 [`00bd7b0c`](#insn-00bd7b0c)

~~~json
{
  "source": "00bd7b0c",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd7b18`](#insn-00bd7b18)

~~~json
{
  "source": "00bd7b18",
  "target": "01127e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7b1c`](#insn-00bd7b1c)

~~~json
{
  "source": "00bd7b1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
