# 00bdea1c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde798`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde798.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-aaf50fbf474f4e9dfbcd3a9bc7eab5db)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdea1c",
  "name": "_ZN8firebase4auth8userinfo11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e7b397b640100205d310bc5a10f918bd74ea048c0ee33f4a74c0ffc0040ae74f",
  "source_text_sha256": "e7b397b640100205d310bc5a10f918bd74ea048c0ee33f4a74c0ffc0040ae74f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdea1c",
        "00bdea57"
      ]
    ],
    "bytes_sha256": "0079417c19c455b665cf026ee425c900d49bbe0f4bed6e696de4d005025daa8d",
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

## 疑似コード / UTF-8 305 bytes

~~~c

undefined8 _ZN8firebase4auth8userinfo11GetMethodIdENS1_6MethodE(uint param_1)

{
                    /* try { // try from 00bdea24 to 00cdec07 has its CatchHandler @ 00bd8234 */
  if (6 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01128100)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdea1c"></a> `00bdea1c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdea20"></a> `00bdea20` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdea24"></a> `00bdea24` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdea28"></a> `00bdea28` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdea2c"></a> `00bdea2c` | `1f 1c 00 71` | cmp w0,#0x7 | `FALL_THROUGH`
<a id="insn-00bdea30"></a> `00bdea30` | `8b 00 00 54` | b.lt 0x00bdea40 | `CONDITIONAL_JUMP`
<a id="insn-00bdea34"></a> `00bdea34` | `40 b6 ff d0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bdea38"></a> `00bdea38` | `00 60 0f 91` | add x0,x0,#0x3d8 | `FALL_THROUGH`
<a id="insn-00bdea3c"></a> `00bdea3c` | `3d f6 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdea40"></a> `00bdea40` | `48 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdea44"></a> `00bdea44` | `08 01 04 91` | add x8,x8,#0x100 | `FALL_THROUGH`
<a id="insn-00bdea48"></a> `00bdea48` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdea4c"></a> `00bdea4c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdea50"></a> `00bdea50` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdea54"></a> `00bdea54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdea1c`](#insn-00bdea1c) 範囲 `[['00bdea1c', '00bdea23']]`
  - `FALL_THROUGH` [`00bdea20`](#insn-00bdea20) → [`00bdea24`](#insn-00bdea24)
- ブロック [`00bdea24`](#insn-00bdea24) 範囲 `[['00bdea24', '00bdea33']]`
  - `CONDITIONAL_JUMP` [`00bdea30`](#insn-00bdea30) → [`00bdea40`](#insn-00bdea40)
  - `FALL_THROUGH` [`00bdea30`](#insn-00bdea30) → [`00bdea34`](#insn-00bdea34)
- ブロック [`00bdea34`](#insn-00bdea34) 範囲 `[['00bdea34', '00bdea3f']]`
  - `FALL_THROUGH` [`00bdea3c`](#insn-00bdea3c) → [`00bdea40`](#insn-00bdea40)
- ブロック [`00bdea40`](#insn-00bdea40) 範囲 `[['00bdea40', '00bdea57']]`

## 命令位置別の参照

- [`00bdea1c`](#insn-00bdea1c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdea20`](#insn-00bdea20) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdea30`](#insn-00bdea30) → [`00bdea40`](#insn-00bdea40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdea38`](#insn-00bdea38) → `002a83d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdea3c`](#insn-00bdea3c) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdea48`](#insn-00bdea48) → `01128100`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdea4c`](#insn-00bdea4c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdea1c`](#insn-00bdea1c)

~~~json
{
  "source": "00bdea1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdea20`](#insn-00bdea20)

~~~json
{
  "source": "00bdea20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdea30`](#insn-00bdea30)

~~~json
{
  "source": "00bdea30",
  "target": "00bdea40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdea38`](#insn-00bdea38)

~~~json
{
  "source": "00bdea38",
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
- 参照命令 [`00bdea3c`](#insn-00bdea3c)

~~~json
{
  "source": "00bdea3c",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdea48`](#insn-00bdea48)

~~~json
{
  "source": "00bdea48",
  "target": "01128100",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128100",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdea4c`](#insn-00bdea4c)

~~~json
{
  "source": "00bdea4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
