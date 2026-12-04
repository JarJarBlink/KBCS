# 00bd4adc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd4858`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4858.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-10156ab2242b29bf3dcef13b73cafe3f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd4adc",
  "name": "_ZN8firebase4auth18firebase_exception10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "058e63e41356330661931a7e68e9ffd2f8b365f9a164f3eae3e9484390195164",
  "source_text_sha256": "058e63e41356330661931a7e68e9ffd2f8b365f9a164f3eae3e9484390195164",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd4adc",
        "00bd4b17"
      ]
    ],
    "bytes_sha256": "f9aca521fb6ed432ce8f63374396797eb7e5d30d71d1ceab5f4e9ac44f03644d",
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

## 疑似コード / UTF-8 242 bytes

~~~c

undefined8 _ZN8firebase4auth18firebase_exception10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_01127d80 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd4adc"></a> `00bd4adc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd4ae0"></a> `00bd4ae0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd4ae4"></a> `00bd4ae4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd4ae8"></a> `00bd4ae8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd4aec"></a> `00bd4aec` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd4af0"></a> `00bd4af0` | `8b 00 00 54` | b.lt 0x00bd4b00 | `CONDITIONAL_JUMP`
<a id="insn-00bd4af4"></a> `00bd4af4` | `a0 b6 ff b0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bd4af8"></a> `00bd4af8` | `00 3c 16 91` | add x0,x0,#0x58f | `FALL_THROUGH`
<a id="insn-00bd4afc"></a> `00bd4afc` | `0d 1e 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bd4b00"></a> `00bd4b00` | `88 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd4b04"></a> `00bd4b04` | `08 01 36 91` | add x8,x8,#0xd80 | `FALL_THROUGH`
<a id="insn-00bd4b08"></a> `00bd4b08` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd4b0c"></a> `00bd4b0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd4b10"></a> `00bd4b10` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd4b14"></a> `00bd4b14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd4adc`](#insn-00bd4adc) 範囲 `[['00bd4adc', '00bd4af3']]`
  - `CONDITIONAL_JUMP` [`00bd4af0`](#insn-00bd4af0) → [`00bd4b00`](#insn-00bd4b00)
  - `FALL_THROUGH` [`00bd4af0`](#insn-00bd4af0) → [`00bd4af4`](#insn-00bd4af4)
- ブロック [`00bd4af4`](#insn-00bd4af4) 範囲 `[['00bd4af4', '00bd4aff']]`
  - `FALL_THROUGH` [`00bd4afc`](#insn-00bd4afc) → [`00bd4b00`](#insn-00bd4b00)
- ブロック [`00bd4b00`](#insn-00bd4b00) 範囲 `[['00bd4b00', '00bd4b17']]`

## 命令位置別の参照

- [`00bd4adc`](#insn-00bd4adc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd4ae0`](#insn-00bd4ae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd4af0`](#insn-00bd4af0) → [`00bd4b00`](#insn-00bd4b00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd4af8`](#insn-00bd4af8) → `002a958f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd4afc`](#insn-00bd4afc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bd4b08`](#insn-00bd4b08) → `01127d80`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd4b0c`](#insn-00bd4b0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd4adc`](#insn-00bd4adc)

~~~json
{
  "source": "00bd4adc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd4ae0`](#insn-00bd4ae0)

~~~json
{
  "source": "00bd4ae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd4af0`](#insn-00bd4af0)

~~~json
{
  "source": "00bd4af0",
  "target": "00bd4b00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd4af8`](#insn-00bd4af8)

~~~json
{
  "source": "00bd4af8",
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
- 参照命令 [`00bd4afc`](#insn-00bd4afc)

~~~json
{
  "source": "00bd4afc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd4b08`](#insn-00bd4b08)

~~~json
{
  "source": "00bd4b08",
  "target": "01127d80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd4b0c`](#insn-00bd4b0c)

~~~json
{
  "source": "00bd4b0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
