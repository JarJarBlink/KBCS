# 00acadbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acab38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aca/00acab38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-e369420d0a70ac8d2fcce0d66d8183f6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acadbc",
  "name": "FUN_00acadbc",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cebedfa95c890f16285f45bae01a4a70e0dfdd65c8454b27e2788a970f08031d",
  "source_text_sha256": "cebedfa95c890f16285f45bae01a4a70e0dfdd65c8454b27e2788a970f08031d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acadbc",
        "00acadd3"
      ]
    ],
    "bytes_sha256": "79caa22d10d60ec1b4b538c4780980db55c577a8476a40ced12079e88aed0c8b",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008cbf28](../008cb/008cbf28.md)
- [00a74818](../00a74/00a74818.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 554 bytes

~~~c

void FUN_00acadbc(long param_1,undefined8 param_2,undefined4 param_3,undefined8 param_4,
                 undefined4 param_5,undefined1 param_6,undefined1 param_7)

{
  *(undefined4 *)(param_1 + 0x1b0) = param_3;
  *(undefined8 *)(param_1 + 0x1a0) = param_2;
  *(undefined8 *)(param_1 + 0x1a8) = param_4;
                    /* try { // try from 00acadc4 to 00bcae2f has its CatchHandler @ 00aca734 */
  *(undefined4 *)(param_1 + 0x1b4) = param_5;
  *(undefined1 *)(param_1 + 0x1b8) = param_6;
  *(undefined1 *)(param_1 + 0x1b9) = param_7;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acadbc"></a> `00acadbc` | `02 b0 01 b9` | str w2,[x0, #0x1b0] | `FALL_THROUGH`
<a id="insn-00acadc0"></a> `00acadc0` | `01 0c 1a a9` | stp x1,x3,[x0, #0x1a0] | `FALL_THROUGH`
<a id="insn-00acadc4"></a> `00acadc4` | `04 b4 01 b9` | str w4,[x0, #0x1b4] | `FALL_THROUGH`
<a id="insn-00acadc8"></a> `00acadc8` | `05 e0 06 39` | strb w5,[x0, #0x1b8] | `FALL_THROUGH`
<a id="insn-00acadcc"></a> `00acadcc` | `06 e4 06 39` | strb w6,[x0, #0x1b9] | `FALL_THROUGH`
<a id="insn-00acadd0"></a> `00acadd0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acadbc`](#insn-00acadbc) 範囲 `[['00acadbc', '00acadc3']]`
  - `FALL_THROUGH` [`00acadc0`](#insn-00acadc0) → [`00acadc4`](#insn-00acadc4)
- ブロック [`00acadc4`](#insn-00acadc4) 範囲 `[['00acadc4', '00acadd3']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

