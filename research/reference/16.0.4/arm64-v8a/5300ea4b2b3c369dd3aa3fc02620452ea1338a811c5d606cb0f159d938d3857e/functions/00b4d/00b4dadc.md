# 00b4dadc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4d858`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d858.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0074.md#compare-bf0377b1a06be0465fdf5fccc1e48e60)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4dadc",
  "name": "_ZN8firebase4util10long_class10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fd7963f30edd6d02bb72ebad8336576caef49a189407760f0978765d27114a62",
  "source_text_sha256": "fd7963f30edd6d02bb72ebad8336576caef49a189407760f0978765d27114a62",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4dadc",
        "00b4db17"
      ]
    ],
    "bytes_sha256": "445b0b58ae453dbabfe93e9808874772786fd9176d18f4d2cf44a9622a41b505",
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

## 疑似コード / UTF-8 234 bytes

~~~c

undefined8 _ZN8firebase4util10long_class10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_01126f70 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4dadc"></a> `00b4dadc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4dae0"></a> `00b4dae0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4dae4"></a> `00b4dae4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4dae8"></a> `00b4dae8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00b4daec"></a> `00b4daec` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00b4daf0"></a> `00b4daf0` | `8b 00 00 54` | b.lt 0x00b4db00 | `CONDITIONAL_JUMP`
<a id="insn-00b4daf4"></a> `00b4daf4` | `e0 ba ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00b4daf8"></a> `00b4daf8` | `00 3c 16 91` | add x0,x0,#0x58f | `FALL_THROUGH`
<a id="insn-00b4dafc"></a> `00b4dafc` | `0d 3a 04 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00b4db00"></a> `00b4db00` | `c8 2e 00 b0` | adrp x8,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4db04"></a> `00b4db04` | `08 c1 3d 91` | add x8,x8,#0xf70 | `FALL_THROUGH`
<a id="insn-00b4db08"></a> `00b4db08` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b4db0c"></a> `00b4db0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4db10"></a> `00b4db10` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4db14"></a> `00b4db14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4dadc`](#insn-00b4dadc) 範囲 `[['00b4dadc', '00b4daf3']]`
  - `CONDITIONAL_JUMP` [`00b4daf0`](#insn-00b4daf0) → [`00b4db00`](#insn-00b4db00)
  - `FALL_THROUGH` [`00b4daf0`](#insn-00b4daf0) → [`00b4daf4`](#insn-00b4daf4)
- ブロック [`00b4daf4`](#insn-00b4daf4) 範囲 `[['00b4daf4', '00b4daff']]`
  - `FALL_THROUGH` [`00b4dafc`](#insn-00b4dafc) → [`00b4db00`](#insn-00b4db00)
- ブロック [`00b4db00`](#insn-00b4db00) 範囲 `[['00b4db00', '00b4db17']]`

## 命令位置別の参照

- [`00b4dadc`](#insn-00b4dadc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dae0`](#insn-00b4dae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4daf0`](#insn-00b4daf0) → [`00b4db00`](#insn-00b4db00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4daf8`](#insn-00b4daf8) → `002a958f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4dafc`](#insn-00b4dafc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00b4db08`](#insn-00b4db08) → `01126f70`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4db0c`](#insn-00b4db0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4dadc`](#insn-00b4dadc)

~~~json
{
  "source": "00b4dadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dae0`](#insn-00b4dae0)

~~~json
{
  "source": "00b4dae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4daf0`](#insn-00b4daf0)

~~~json
{
  "source": "00b4daf0",
  "target": "00b4db00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4daf8`](#insn-00b4daf8)

~~~json
{
  "source": "00b4daf8",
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
- 参照命令 [`00b4dafc`](#insn-00b4dafc)

~~~json
{
  "source": "00b4dafc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4db08`](#insn-00b4db08)

~~~json
{
  "source": "00b4db08",
  "target": "01126f70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4db0c`](#insn-00b4db0c)

~~~json
{
  "source": "00b4db0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
