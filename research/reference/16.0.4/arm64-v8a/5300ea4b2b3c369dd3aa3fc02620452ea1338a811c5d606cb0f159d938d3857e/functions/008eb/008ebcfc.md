# 008ebcfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008eb994`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008eb/008eb994.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0015.md#compare-acd6b723f718e1ddc79f6f336dc7af27)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ebcfc",
  "name": "_ZdlPv",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c08683a008aef9df5e3543be74eb56de0e2f8a62d80db669b7f2cc0e4aa2a6cd",
  "source_text_sha256": "c08683a008aef9df5e3543be74eb56de0e2f8a62d80db669b7f2cc0e4aa2a6cd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ebcfc",
        "008ebcff"
      ]
    ],
    "bytes_sha256": "5c8a6a839978557b2e22b785de5b9019c7a3c2adc7dda679eb2edcf2ff415ee6",
    "instruction_count": 1,
    "instruction_bytes": 4,
    "body_bytes": 4,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008e7a14](../008e7/008e7a14.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 156 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _ZdlPv(void *__ptr)

{
  (*(code *)PTR__ZdlPv_00c9d248)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ebcfc"></a> `008ebcfc` | `39 b5 0d 14` | b 0x00c591e0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`008ebcfc`](#insn-008ebcfc) 範囲 `[['008ebcfc', '008ebcff']]`
  - `UNCONDITIONAL_JUMP` [`008ebcfc`](#insn-008ebcfc) → [`00c591e0`](../00c59/00c591e0.md)

## 命令位置別の参照

- [`008ebcfc`](#insn-008ebcfc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ebcfc`](#insn-008ebcfc)

~~~json
{
  "source": "008ebcfc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
