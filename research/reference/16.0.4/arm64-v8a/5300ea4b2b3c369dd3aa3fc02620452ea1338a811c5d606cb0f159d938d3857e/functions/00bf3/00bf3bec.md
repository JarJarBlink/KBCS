# 00bf3bec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf3968`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-57f40b8e59e15a1a1f7cb46e7f9ac073)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf3bec",
  "name": "FUN_00bf3bec",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dcdfeed3a2e9369d0346f621c919b5d1c378b6a83a3b95497757971b83b1bd92",
  "source_text_sha256": "dcdfeed3a2e9369d0346f621c919b5d1c378b6a83a3b95497757971b83b1bd92",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf3bec",
        "00bf3c03"
      ]
    ],
    "bytes_sha256": "d8ed5469e156c82ab7998cc175de946c5f50b31f89c776bc4cd9a0e24ea62f83",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bf3a14](../00bf3/00bf3a14.md)
- [00bf40f0](../00bf4/00bf40f0.md)
- [00bf4330](../00bf4/00bf4330.md)
- [00bf4378](../00bf4/00bf4378.md)
- [00bf4524](../00bf4/00bf4524.md)
- [00bf4a34](../00bf4/00bf4a34.md)
- [00bf4a88](../00bf4/00bf4a88.md)
- [00bf4afc](../00bf4/00bf4afc.md)
- [00bf52bc](../00bf5/00bf52bc.md)
- [00bf53d0](../00bf5/00bf53d0.md)
- [00bf54dc](../00bf5/00bf54dc.md)
- [00bf5574](../00bf5/00bf5574.md)
- [00bf5600](../00bf5/00bf5600.md)
- [00bf56b8](../00bf5/00bf56b8.md)
- [00bf5b80](../00bf5/00bf5b80.md)
- [00bf5e34](../00bf5/00bf5e34.md)
- [00c37424](../00c37/00c37424.md)

## 呼び出し先

- [00442ca0](../00442/00442ca0.md)

## 関連文字列（未確認候補）

~~~text
"basic_string"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 125 bytes

~~~c

void FUN_00bf3bec(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_00442ca0("basic_string");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf3bec"></a> `00bf3bec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf3bf0"></a> `00bf3bf0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bf3bf4"></a> `00bf3bf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf3bf8"></a> `00bf3bf8` | `20 b6 ff d0` | adrp x0,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bf3bfc"></a> `00bf3bfc` | `00 28 3c 91` | add x0,x0,#0xf0a | `FALL_THROUGH`
<a id="insn-00bf3c00"></a> `00bf3c00` | `28 3c e1 97` | bl 0x00442ca0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf3bec`](#insn-00bf3bec) 範囲 `[['00bf3bec', '00bf3c03']]`

## 命令位置別の参照

- [`00bf3bf0`](#insn-00bf3bf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf3bfc`](#insn-00bf3bfc) → `002b9f0a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bf3c00`](#insn-00bf3c00) → [`00442ca0`](../00442/00442ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00442ca0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf3bf0`](#insn-00bf3bf0)

~~~json
{
  "source": "00bf3bf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf3bfc`](#insn-00bf3bfc)

~~~json
{
  "source": "00bf3bfc",
  "target": "002b9f0a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9f0a",
  "offset": 0,
  "size": 13,
  "datatype": "string",
  "bytes": "62617369635f737472696e6700",
  "capture_start": "002b9f0a",
  "capture_bytes": 13,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bf3c00`](#insn-00bf3c00)

~~~json
{
  "source": "00bf3c00",
  "target": "00442ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
