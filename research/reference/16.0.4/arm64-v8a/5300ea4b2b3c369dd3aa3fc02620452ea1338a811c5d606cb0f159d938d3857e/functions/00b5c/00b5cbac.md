# 00b5cbac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5c928`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c928.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0021.md#compare-2df3ddba2c9b111186d1ede031250ef7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5cbac",
  "name": "_ZN8firebase6LoggerD0Ev",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "41e1f8e75bc1db3e956f5616c4b9e52b39d9bd407c6d5447d9d6e5f178cdf73d",
  "source_text_sha256": "41e1f8e75bc1db3e956f5616c4b9e52b39d9bd407c6d5447d9d6e5f178cdf73d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5cbac",
        "00b5cbaf"
      ]
    ],
    "bytes_sha256": "28b8d845d3c3506d9780f70bcf1bea8db7f50f5349e70877d9d7fe916cf827cf",
    "instruction_count": 1,
    "instruction_bytes": 4,
    "body_bytes": 4,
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

## 疑似コード / UTF-8 173 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _ZN8firebase6LoggerD0Ev(void *__ptr)

{
  (*(code *)PTR__ZdlPv_00c9d248)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5cbac"></a> `00b5cbac` | `8d f1 03 14` | b 0x00c591e0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00b5cbac`](#insn-00b5cbac) 範囲 `[['00b5cbac', '00b5cbaf']]`
  - `UNCONDITIONAL_JUMP` [`00b5cbac`](#insn-00b5cbac) → [`00c591e0`](../00c59/00c591e0.md)

## 命令位置別の参照

- [`00b5cbac`](#insn-00b5cbac) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5cbac`](#insn-00b5cbac)

~~~json
{
  "source": "00b5cbac",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
