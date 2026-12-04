# 00bd3dbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd3b38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-4c27a955dff4ef14de2983c73484dcb0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd3dbc",
  "name": "_ZN8firebase4auth21android_web_exception10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2d4619d187ac099f704fa7634353d3195aa1da3cb5c54ad83151f4e7f9e05dd2",
  "source_text_sha256": "2d4619d187ac099f704fa7634353d3195aa1da3cb5c54ad83151f4e7f9e05dd2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd3dbc",
        "00bd3df7"
      ]
    ],
    "bytes_sha256": "18783605e3cd04b16c9c18819940e1116f9dd7c3a894670f4cf7b4eff28c1098",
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

## 疑似コード / UTF-8 439 bytes

~~~c

undefined8 _ZN8firebase4auth21android_web_exception10GetFieldIdENS1_5FieldE(uint param_1)

{
                    /* try { // try from 00bd3dcc to 00cd3dd3 has its CatchHandler @ 00bd7984 */
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
                    /* try { // try from 00bd3dec to 00cd3e03 has its CatchHandler @ 00bd7920 */
  return *(undefined8 *)(&DAT_01127d00 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd3dbc"></a> `00bd3dbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd3dc0"></a> `00bd3dc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3dc4"></a> `00bd3dc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd3dc8"></a> `00bd3dc8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd3dcc"></a> `00bd3dcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd3dd0"></a> `00bd3dd0` | `8b 00 00 54` | b.lt 0x00bd3de0 | `CONDITIONAL_JUMP`
<a id="insn-00bd3dd4"></a> `00bd3dd4` | `a0 b6 ff d0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bd3dd8"></a> `00bd3dd8` | `00 3c 16 91` | add x0,x0,#0x58f | `FALL_THROUGH`
<a id="insn-00bd3ddc"></a> `00bd3ddc` | `55 21 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3de0"></a> `00bd3de0` | `a8 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd3de4"></a> `00bd3de4` | `08 01 34 91` | add x8,x8,#0xd00 | `FALL_THROUGH`
<a id="insn-00bd3de8"></a> `00bd3de8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd3dec"></a> `00bd3dec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3df0"></a> `00bd3df0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd3df4"></a> `00bd3df4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd3dbc`](#insn-00bd3dbc) 範囲 `[['00bd3dbc', '00bd3dcb']]`
  - `FALL_THROUGH` [`00bd3dc8`](#insn-00bd3dc8) → [`00bd3dcc`](#insn-00bd3dcc)
- ブロック [`00bd3dcc`](#insn-00bd3dcc) 範囲 `[['00bd3dcc', '00bd3dd3']]`
  - `CONDITIONAL_JUMP` [`00bd3dd0`](#insn-00bd3dd0) → [`00bd3de0`](#insn-00bd3de0)
  - `FALL_THROUGH` [`00bd3dd0`](#insn-00bd3dd0) → [`00bd3dd4`](#insn-00bd3dd4)
- ブロック [`00bd3dd4`](#insn-00bd3dd4) 範囲 `[['00bd3dd4', '00bd3ddf']]`
  - `FALL_THROUGH` [`00bd3ddc`](#insn-00bd3ddc) → [`00bd3de0`](#insn-00bd3de0)
- ブロック [`00bd3de0`](#insn-00bd3de0) 範囲 `[['00bd3de0', '00bd3deb']]`
  - `FALL_THROUGH` [`00bd3de8`](#insn-00bd3de8) → [`00bd3dec`](#insn-00bd3dec)
- ブロック [`00bd3dec`](#insn-00bd3dec) 範囲 `[['00bd3dec', '00bd3df7']]`

## 命令位置別の参照

- [`00bd3dbc`](#insn-00bd3dbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3dc0`](#insn-00bd3dc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3dd0`](#insn-00bd3dd0) → [`00bd3de0`](#insn-00bd3de0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3dd8`](#insn-00bd3dd8) → `002a958f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd3ddc`](#insn-00bd3ddc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bd3de8`](#insn-00bd3de8) → `01127d00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3dec`](#insn-00bd3dec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd3dbc`](#insn-00bd3dbc)

~~~json
{
  "source": "00bd3dbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3dc0`](#insn-00bd3dc0)

~~~json
{
  "source": "00bd3dc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3dd0`](#insn-00bd3dd0)

~~~json
{
  "source": "00bd3dd0",
  "target": "00bd3de0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3dd8`](#insn-00bd3dd8)

~~~json
{
  "source": "00bd3dd8",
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
- 参照命令 [`00bd3ddc`](#insn-00bd3ddc)

~~~json
{
  "source": "00bd3ddc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3de8`](#insn-00bd3de8)

~~~json
{
  "source": "00bd3de8",
  "target": "01127d00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3dec`](#insn-00bd3dec)

~~~json
{
  "source": "00bd3dec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
