# 004ebecc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004ebebc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebebc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0002.md#compare-d31e867516456cb18215bb775c29cde3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ebecc",
  "name": "_ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyE",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b06f5c61c175fdafea295830b82bbabea276a0bd0aac3a4a335645143c44a4ad",
  "source_text_sha256": "b06f5c61c175fdafea295830b82bbabea276a0bd0aac3a4a335645143c44a4ad",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ebecc",
        "004ebecf"
      ]
    ],
    "bytes_sha256": "757340c7bf484903e23e0aad57e14f47359a630bca082204a38173edcb6c2972",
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

## 疑似コード / UTF-8 149 bytes

~~~c

void _ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyE(void)

{
  (*(code *)PTR__ZNK5Botan11Private_Key16private_key_infoEv_00c9dde0)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ebecc"></a> `004ebecc` | `91 ba 1d 14` | b 0x00c5a910 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`004ebecc`](#insn-004ebecc) 範囲 `[['004ebecc', '004ebecf']]`
  - `UNCONDITIONAL_JUMP` [`004ebecc`](#insn-004ebecc) → [`00c5a910`](../00c5a/00c5a910.md)

## 命令位置別の参照

- [`004ebecc`](#insn-004ebecc) → [`00c5a910`](../00c5a/00c5a910.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c5a910` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ebecc`](#insn-004ebecc)

~~~json
{
  "source": "004ebecc",
  "target": "00c5a910",
  "target_space": "ram",
  "resolution": "function"
}
~~~
