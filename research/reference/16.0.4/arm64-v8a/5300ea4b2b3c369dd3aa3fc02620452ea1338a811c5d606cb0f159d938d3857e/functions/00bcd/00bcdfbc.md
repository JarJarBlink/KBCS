# 00bcdfbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcdd38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-afdaaaec162708e55da36884b90d0e57)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdfbc",
  "name": "_ZN8firebase4auth11jnilistener10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "972d3920fe33b82c316652cc636664be51f95345aa16ca7edbe8f6ec870ab185",
  "source_text_sha256": "972d3920fe33b82c316652cc636664be51f95345aa16ca7edbe8f6ec870ab185",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdfbc",
        "00bcdff7"
      ]
    ],
    "bytes_sha256": "57938f154881fbfcea9a68291312f6a18ba0525ade14e2484b9f8f76b274d522",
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

## 疑似コード / UTF-8 332 bytes

~~~c

undefined8 _ZN8firebase4auth11jnilistener10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
                    /* try { // try from 00bcdfe8 to 00ccdfff has its CatchHandler @ 00bcfbe4 */
  return *(undefined8 *)(&DAT_01127b50 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdfbc"></a> `00bcdfbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdfc0"></a> `00bcdfc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdfc4"></a> `00bcdfc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdfc8"></a> `00bcdfc8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bcdfcc"></a> `00bcdfcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bcdfd0"></a> `00bcdfd0` | `8b 00 00 54` | b.lt 0x00bcdfe0 | `CONDITIONAL_JUMP`
<a id="insn-00bcdfd4"></a> `00bcdfd4` | `e0 b6 ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bcdfd8"></a> `00bcdfd8` | `00 3c 16 91` | add x0,x0,#0x58f | `FALL_THROUGH`
<a id="insn-00bcdfdc"></a> `00bcdfdc` | `d5 38 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdfe0"></a> `00bcdfe0` | `c8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdfe4"></a> `00bcdfe4` | `08 41 2d 91` | add x8,x8,#0xb50 | `FALL_THROUGH`
<a id="insn-00bcdfe8"></a> `00bcdfe8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bcdfec"></a> `00bcdfec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdff0"></a> `00bcdff0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdff4"></a> `00bcdff4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdfbc`](#insn-00bcdfbc) 範囲 `[['00bcdfbc', '00bcdfd3']]`
  - `CONDITIONAL_JUMP` [`00bcdfd0`](#insn-00bcdfd0) → [`00bcdfe0`](#insn-00bcdfe0)
  - `FALL_THROUGH` [`00bcdfd0`](#insn-00bcdfd0) → [`00bcdfd4`](#insn-00bcdfd4)
- ブロック [`00bcdfd4`](#insn-00bcdfd4) 範囲 `[['00bcdfd4', '00bcdfdf']]`
  - `FALL_THROUGH` [`00bcdfdc`](#insn-00bcdfdc) → [`00bcdfe0`](#insn-00bcdfe0)
- ブロック [`00bcdfe0`](#insn-00bcdfe0) 範囲 `[['00bcdfe0', '00bcdfe7']]`
  - `FALL_THROUGH` [`00bcdfe4`](#insn-00bcdfe4) → [`00bcdfe8`](#insn-00bcdfe8)
- ブロック [`00bcdfe8`](#insn-00bcdfe8) 範囲 `[['00bcdfe8', '00bcdff7']]`

## 命令位置別の参照

- [`00bcdfbc`](#insn-00bcdfbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfc0`](#insn-00bcdfc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfd0`](#insn-00bcdfd0) → [`00bcdfe0`](#insn-00bcdfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfd8`](#insn-00bcdfd8) → `002a958f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdfdc`](#insn-00bcdfdc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfe8`](#insn-00bcdfe8) → `01127b50`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfec`](#insn-00bcdfec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdfbc`](#insn-00bcdfbc)

~~~json
{
  "source": "00bcdfbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfc0`](#insn-00bcdfc0)

~~~json
{
  "source": "00bcdfc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfd0`](#insn-00bcdfd0)

~~~json
{
  "source": "00bcdfd0",
  "target": "00bcdfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfd8`](#insn-00bcdfd8)

~~~json
{
  "source": "00bcdfd8",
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
- 参照命令 [`00bcdfdc`](#insn-00bcdfdc)

~~~json
{
  "source": "00bcdfdc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdfe8`](#insn-00bcdfe8)

~~~json
{
  "source": "00bcdfe8",
  "target": "01127b50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfec`](#insn-00bcdfec)

~~~json
{
  "source": "00bcdfec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
