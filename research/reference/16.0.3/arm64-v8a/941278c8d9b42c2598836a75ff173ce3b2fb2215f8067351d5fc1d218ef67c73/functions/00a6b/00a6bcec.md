# 00a6bcec

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00a6acf8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00a6a/00a6acf8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/no_difference_in_scope-0012.md#compare-c1a8a9bba77068e527b84d9a6971a124)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a6bf70`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6bf70.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/no_difference_in_scope-0012.md#compare-4a5b487bde786061e52168a1845b6842)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a6bcec",
  "name": "FUN_00a6bcec",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4bc46716577d193d5063bd91db9e8c48501836817532556a5727b260ea017c35",
  "source_text_sha256": "4bc46716577d193d5063bd91db9e8c48501836817532556a5727b260ea017c35",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00a6bcec",
        "00a6bcff"
      ]
    ],
    "bytes_sha256": "a02f42eaf38cab6190cfcded5b98df47d92cc4c68b5a6193d863c39788b43fd6",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00700f00](../00700/00700f00.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 232 bytes

~~~c

bool FUN_00a6bcec(long param_1)

{
                    /* try { // try from 00a6bcec to 00b6bd2f has its CatchHandler @ 00a64fd8 */
  return *(int *)(param_1 + 0x84) != 0 && *(int *)(param_1 + 0x84) <= *(int *)(param_1 + 0x80);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a6bcec"></a> `00a6bcec` | `09 20 50 29` | ldp w9,w8,[x0, #0x80] | `FALL_THROUGH`
<a id="insn-00a6bcf0"></a> `00a6bcf0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00a6bcf4"></a> `00a6bcf4` | `00 11 49 7a` | ccmp w8,w9,#0x0,ne | `FALL_THROUGH`
<a id="insn-00a6bcf8"></a> `00a6bcf8` | `e0 c7 9f 1a` | cset w0,le | `FALL_THROUGH`
<a id="insn-00a6bcfc"></a> `00a6bcfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a6bcec`](#insn-00a6bcec) 範囲 `[['00a6bcec', '00a6bcff']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

