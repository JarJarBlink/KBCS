# 00bfa4dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfa258`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa258.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0016.md#compare-c876080ee216dd24d8629270f550006e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfa4dc",
  "name": "_ZNKSt6__ndk114error_category10equivalentERKNS_10error_codeEi",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "41e6fcdb41948d92a124f059039cfbe4f3b16fbaf090e08f6cba662ca6989e9f",
  "source_text_sha256": "41e6fcdb41948d92a124f059039cfbe4f3b16fbaf090e08f6cba662ca6989e9f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfa4dc",
        "00bfa4f7"
      ]
    ],
    "bytes_sha256": "b6f8c11f3eb769da958a6ec34a26e07db91387b605f9254ad4a4068d420f6ff0",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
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

## 疑似コード / UTF-8 196 bytes

~~~c

bool _ZNKSt6__ndk114error_category10equivalentERKNS_10error_codeEi
               (long param_1,int *param_2,int param_3)

{
  return *(long *)(param_2 + 2) == param_1 && *param_2 == param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfa4dc"></a> `00bfa4dc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfa4e0"></a> `00bfa4e0` | `28 04 40 f9` | ldr x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bfa4e4"></a> `00bfa4e4` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00bfa4e8"></a> `00bfa4e8` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-00bfa4ec"></a> `00bfa4ec` | `20 01 42 7a` | ccmp w9,w2,#0x0,eq | `FALL_THROUGH`
<a id="insn-00bfa4f0"></a> `00bfa4f0` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bfa4f4"></a> `00bfa4f4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfa4dc`](#insn-00bfa4dc) 範囲 `[['00bfa4dc', '00bfa4f7']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

