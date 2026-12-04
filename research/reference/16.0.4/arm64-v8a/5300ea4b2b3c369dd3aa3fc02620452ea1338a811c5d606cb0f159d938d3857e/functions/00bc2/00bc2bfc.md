# 00bc2bfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc2978`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2978.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0022.md#compare-56c946329f31779aef53d4a7106dae73)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc2bfc",
  "name": "_ZN8firebase13remote_config12RemoteConfig7GetLongEPKc",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d60163cb6a09bfe0834a1cce274e5531e82b7d1fc2382c1349a3baa1d0ce9195",
  "source_text_sha256": "d60163cb6a09bfe0834a1cce274e5531e82b7d1fc2382c1349a3baa1d0ce9195",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc2bfc",
        "00bc2c07"
      ]
    ],
    "bytes_sha256": "e9599282b419805f5f681126c13c5b70755a2fa65939b6f9fc0a30ca7a99c824",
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

- [00c5eb60](../00c5e/00c5eb60.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 252 bytes

~~~c

void _ZN8firebase13remote_config12RemoteConfig7GetLongEPKc(long param_1,undefined8 param_2)

{
  _ZN8firebase13remote_config8internal20RemoteConfigInternal7GetLongEPKcPNS0_9ValueInfoE
            (*(undefined8 *)(param_1 + 8),param_2,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc2bfc"></a> `00bc2bfc` | `00 04 40 f9` | ldr x0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bc2c00"></a> `00bc2c00` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bc2c04"></a> `00bc2c04` | `d7 6f 02 14` | b 0x00c5eb60 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc2bfc`](#insn-00bc2bfc) 範囲 `[['00bc2bfc', '00bc2c07']]`

## 命令位置別の参照

- [`00bc2c04`](#insn-00bc2c04) → [`00c5eb60`](../00c5e/00c5eb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eb60` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc2c04`](#insn-00bc2c04)

~~~json
{
  "source": "00bc2c04",
  "target": "00c5eb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
