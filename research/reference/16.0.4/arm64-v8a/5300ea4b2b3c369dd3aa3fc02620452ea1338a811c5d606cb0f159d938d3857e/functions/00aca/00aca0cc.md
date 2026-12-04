# 00aca0cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ac9e48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ac9/00ac9e48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/no_difference_in_scope-0012.md#compare-ab397788198aea0d9cda40d5a5a3dfbb)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aca0cc",
  "name": "FUN_00aca0cc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "62d805e64f5bcafda8ecf3b85e973a412416cd6deb726bf47eb5ec8e71a94d8d",
  "source_text_sha256": "62d805e64f5bcafda8ecf3b85e973a412416cd6deb726bf47eb5ec8e71a94d8d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aca0cc",
        "00aca0d3"
      ]
    ],
    "bytes_sha256": "b3090d71f53a3b0a2c9b382c39b36715d4a10e0e1c6767c5778eaadd82991ead",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078a220](../0078a/0078a220.md)
- [0082bdb4](../0082b/0082bdb4.md)
- [008c9b60](../008c9/008c9b60.md)
- [008c9d64](../008c9/008c9d64.md)
- [008cac74](../008ca/008cac74.md)
- [008cb110](../008cb/008cb110.md)
- [00a77094](../00a77/00a77094.md)
- [00a7aeec](../00a7a/00a7aeec.md)
- [00ac1d84](../00ac1/00ac1d84.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 87 bytes

~~~c

undefined4 FUN_00aca0cc(long param_1)

{
  return *(undefined4 *)(param_1 + 0x4c);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aca0cc"></a> `00aca0cc` | `00 4c 40 b9` | ldr w0,[x0, #0x4c] | `FALL_THROUGH`
<a id="insn-00aca0d0"></a> `00aca0d0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aca0cc`](#insn-00aca0cc) 範囲 `[['00aca0cc', '00aca0d3']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

