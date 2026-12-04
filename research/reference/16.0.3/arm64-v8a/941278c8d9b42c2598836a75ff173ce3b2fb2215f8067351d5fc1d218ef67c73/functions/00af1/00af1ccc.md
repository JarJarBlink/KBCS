# 00af1ccc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 要確認
  - [v16.0.2 → v16.0.3 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/review-0082.md#review-802707aa73a44d1cd7d1e09b8f613c05)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00af1f50`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af1f50.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0066.md#compare-12f5ea642c18780748162c37a38d5439)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af1ccc",
  "name": "FUN_00af1ccc",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "62066d4b0ea66d568342c2c93b1e7d12819b24e7528588787a950bf695ac144a",
  "source_text_sha256": "62066d4b0ea66d568342c2c93b1e7d12819b24e7528588787a950bf695ac144a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00af1ccc",
        "00af1ce7"
      ]
    ],
    "bytes_sha256": "daa83a2c83232b14c61524271ee8d9b775823bfbaa5006e5e45dc5449835411b",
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

## 疑似コード / UTF-8 521 bytes

~~~c

long FUN_00af1ccc(long param_1,long param_2)

{
                    /* catch() { ... } // from try @ 00af18a0 with catch @ 00af1ccc
                       catch() { ... } // from try @ 00af19d8 with catch @ 00af1ccc */
  param_1 = param_1 + 8;
  if (*(char **)(param_2 + 8) !=
      "ZZN13MyApplication18UnitAdoptionUpdateEvENK3$_1clEP9NewDialog20NewDialogChangeStateiEUlS2_S3_iE_"
     ) {
    param_1 = 0;
  }
                    /* catch() { ... } // from try @ 00af170c with catch @ 00af1ce4 */
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af1ccc"></a> `00af1ccc` | `28 04 40 f9` | ldr x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00af1cd0"></a> `00af1cd0` | `c9 c0 ff 90` | adrp x9,0x309000 | `FALL_THROUGH`
<a id="insn-00af1cd4"></a> `00af1cd4` | `29 91 1f 91` | add x9,x9,#0x7e4 | `FALL_THROUGH`
<a id="insn-00af1cd8"></a> `00af1cd8` | `0a 20 00 91` | add x10,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00af1cdc"></a> `00af1cdc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00af1ce0"></a> `00af1ce0` | `40 01 9f 9a` | csel x0,x10,xzr,eq | `FALL_THROUGH`
<a id="insn-00af1ce4"></a> `00af1ce4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af1ccc`](#insn-00af1ccc) 範囲 `[['00af1ccc', '00af1ce3']]`
  - `FALL_THROUGH` [`00af1ce0`](#insn-00af1ce0) → [`00af1ce4`](#insn-00af1ce4)
- ブロック [`00af1ce4`](#insn-00af1ce4) 範囲 `[['00af1ce4', '00af1ce7']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

