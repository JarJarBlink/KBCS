# 00a3ffec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a3fc84`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3f/00a3fc84.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0014.md#compare-bf5a3da4d7867de8b6d48d168ef0cc6f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a3ffec",
  "name": "FUN_00a3ffec",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "71fba2bfade9ab4591122dd571cbdde1fead3a9ec58c9c2903a02953ce59fe44",
  "source_text_sha256": "71fba2bfade9ab4591122dd571cbdde1fead3a9ec58c9c2903a02953ce59fe44",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a3ffec",
        "00a40007"
      ]
    ],
    "bytes_sha256": "9141feaf680ed8e72d2a4ed190cf186f15b512ca42c5d3aaae0fa3b2afe5ae41",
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

## 疑似コード / UTF-8 358 bytes

~~~c

long FUN_00a3ffec(long param_1,long param_2)

{
                    /* catch() { ... } // from try @ 00a3d9ec with catch @ 00a3ffec */
                    /* catch() { ... } // from try @ 00a3d9f8 with catch @ 00a3fff4 */
  param_1 = param_1 + 8;
  if (*(char **)(param_2 + 8) != "ZN11SlotMachine6updateEvE3$_1") {
    param_1 = 0;
  }
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a3ffec"></a> `00a3ffec` | `28 04 40 f9` | ldr x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00a3fff0"></a> `00a3fff0` | `29 c6 ff b0` | adrp x9,0x304000 | `FALL_THROUGH`
<a id="insn-00a3fff4"></a> `00a3fff4` | `29 bd 39 91` | add x9,x9,#0xe6f | `FALL_THROUGH`
<a id="insn-00a3fff8"></a> `00a3fff8` | `0a 20 00 91` | add x10,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00a3fffc"></a> `00a3fffc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a40000"></a> `00a40000` | `40 01 9f 9a` | csel x0,x10,xzr,eq | `FALL_THROUGH`
<a id="insn-00a40004"></a> `00a40004` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a3ffec`](#insn-00a3ffec) 範囲 `[['00a3ffec', '00a3fff3']]`
  - `FALL_THROUGH` [`00a3fff0`](#insn-00a3fff0) → [`00a3fff4`](#insn-00a3fff4)
- ブロック [`00a3fff4`](#insn-00a3fff4) 範囲 `[['00a3fff4', '00a40007']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

