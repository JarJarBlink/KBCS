# 00bd7cdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd7a58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-3f1ed7d440cf7063bbfa71f60c23b771)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7cdc",
  "name": "_ZN8firebase4auth8timeunit8GetClassEv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "abab49bad883083ea32332c72cbde322ecdce6ec8e5d57673f9e890fabb16b40",
  "source_text_sha256": "abab49bad883083ea32332c72cbde322ecdce6ec8e5d57673f9e890fabb16b40",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7cdc",
        "00bd7ce7"
      ]
    ],
    "bytes_sha256": "b7053a8a5992626c3065d1c187695bd1ebcf9cc0e04ac59ce113e9fbdda303d0",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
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

## 疑似コード / UTF-8 85 bytes

~~~c

undefined8 _ZN8firebase4auth8timeunit8GetClassEv(void)

{
  return DAT_01127e98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7cdc"></a> `00bd7cdc` | `88 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd7ce0"></a> `00bd7ce0` | `00 4d 47 f9` | ldr x0,[x8, #0xe98] | `FALL_THROUGH`
<a id="insn-00bd7ce4"></a> `00bd7ce4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7cdc`](#insn-00bd7cdc) 範囲 `[['00bd7cdc', '00bd7ce7']]`

## 命令位置別の参照

- [`00bd7ce0`](#insn-00bd7ce0) → `01127e98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7ce0`](#insn-00bd7ce0)

~~~json
{
  "source": "00bd7ce0",
  "target": "01127e98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
