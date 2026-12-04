# 00bfdccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfda48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfda48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0016.md#compare-e4f4e071e06f1d18badefcc5bc20f05f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdccc",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsERi",
  "size": 8,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9035706a16a953b4f0224111a3c8a21f5859a3b338bca97680a6e78180ccc962",
  "source_text_sha256": "9035706a16a953b4f0224111a3c8a21f5859a3b338bca97680a6e78180ccc962",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdccc",
        "00bfdcd3"
      ]
    ],
    "bytes_sha256": "224d4df0836ae187285a713f6eab38d506f106d5205135a58ab1548d5684fce9",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00bfdcd4](../00bfd/00bfdcd4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 102 bytes

~~~c

void _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsERi(void)

{
  FUN_00bfdcd4();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdccc"></a> `00bfdccc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfdcd0"></a> `00bfdcd0` | `01 00 00 14` | b 0x00bfdcd4 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdccc`](#insn-00bfdccc) 範囲 `[['00bfdccc', '00bfdcd3']]`

## 命令位置別の参照

- [`00bfdcd0`](#insn-00bfdcd0) → [`00bfdcd4`](00bfdcd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfdcd4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdcd0`](#insn-00bfdcd0)

~~~json
{
  "source": "00bfdcd0",
  "target": "00bfdcd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
