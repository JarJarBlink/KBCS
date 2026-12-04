# 00bfd0ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfce68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfce68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/reference_unresolved-0001.md#compare-94c573a0f9d4eb9cb3a4db7df771c4e2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd0ec",
  "name": "_ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE5sgetnEPcl",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "305b057d97324a3c0e6fa86d6bdabf9541515698b587c8459b2bd2d95407cc78",
  "source_text_sha256": "305b057d97324a3c0e6fa86d6bdabf9541515698b587c8459b2bd2d95407cc78",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd0ec",
        "00bfd0fb"
      ]
    ],
    "bytes_sha256": "4661a99447e2b4f582b8d8713238adf75ffc7b54250e90c643e9676dc56aa588",
    "instruction_count": 4,
    "instruction_bytes": 16,
    "body_bytes": 16,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 298 bytes

~~~c

void _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE5sgetnEPcl(long *param_1)

{
                    /* WARNING: Could not recover jumptable at 0x00bfd0f8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*param_1 + 0x40))();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd0ec"></a> `00bfd0ec` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfd0f0"></a> `00bfd0f0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd0f4"></a> `00bfd0f4` | `10 21 40 f9` | ldr x16,[x8, #0x40] | `FALL_THROUGH`
<a id="insn-00bfd0f8"></a> `00bfd0f8` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfd0ec`](#insn-00bfd0ec) 範囲 `[['00bfd0ec', '00bfd0fb']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

