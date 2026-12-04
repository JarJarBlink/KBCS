# 00aef8dc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 要確認
  - [v16.0.2 → v16.0.3 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/review-0081.md#review-eaf5a60fa9a91636f65343bee9d56e7d)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aefb60`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-4972fa96c0994ec6073f8eb72cc57d0a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aef8dc",
  "name": "FUN_00aef8dc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "78c7ef7fd52813f1234cad0f3e5b2f4d123936a47d924643e457632b4636a745",
  "source_text_sha256": "78c7ef7fd52813f1234cad0f3e5b2f4d123936a47d924643e457632b4636a745",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00aef8dc",
        "00aef8ef"
      ]
    ],
    "bytes_sha256": "aa99336a54a7a7071e5e3a8cbb475d30b81f2c0bff61596df4e7b4368adceee1",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 273 bytes

~~~c

void FUN_00aef8dc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *(undefined8 *)(param_1 + 8);
                    /* catch() { ... } // from try @ 00aef3ec with catch @ 00aef8e0 */
  *param_2 = &PTR_FUN_00c8ed78;
  param_2[1] = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aef8dc"></a> `00aef8dc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00aef8e0"></a> `00aef8e0` | `e9 0c 00 f0` | adrp x9,0xc8e000 | `FALL_THROUGH`
<a id="insn-00aef8e4"></a> `00aef8e4` | `29 e1 35 91` | add x9,x9,#0xd78 | `FALL_THROUGH`
<a id="insn-00aef8e8"></a> `00aef8e8` | `29 20 00 a9` | stp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-00aef8ec"></a> `00aef8ec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aef8dc`](#insn-00aef8dc) 範囲 `[['00aef8dc', '00aef8df']]`
  - `FALL_THROUGH` [`00aef8dc`](#insn-00aef8dc) → [`00aef8e0`](#insn-00aef8e0)
- ブロック [`00aef8e0`](#insn-00aef8e0) 範囲 `[['00aef8e0', '00aef8ef']]`

## 命令位置別の参照

- [`00aef8e8`](#insn-00aef8e8) → `00c8ed78`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aef8e8`](#insn-00aef8e8)

~~~json
{
  "source": "00aef8e8",
  "target": "00c8ed78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ed78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
