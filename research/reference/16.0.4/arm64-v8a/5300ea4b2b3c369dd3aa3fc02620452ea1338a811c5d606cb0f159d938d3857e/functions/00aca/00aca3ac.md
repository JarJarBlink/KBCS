# 00aca3ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aca128`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aca/00aca128.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-68e493ce230831fcbb19ad49d7a0bac6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aca3ac",
  "name": "FUN_00aca3ac",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "04362bae73951cb35411e53ec1801145105c0ecc33d721b739194c3c97e05294",
  "source_text_sha256": "04362bae73951cb35411e53ec1801145105c0ecc33d721b739194c3c97e05294",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aca3ac",
        "00aca3c7"
      ]
    ],
    "bytes_sha256": "fb7c321262ba6d1ede6c84b35a5d173a7cfb0414fadaf76d0afa115721624ed7",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0065838c](../00658/0065838c.md)
- [0068aea0](../0068a/0068aea0.md)
- [006d4250](../006d4/006d4250.md)
- [0070056c](../00700/0070056c.md)
- [0076a1c4](../0076a/0076a1c4.md)
- [00836898](../00836/00836898.md)
- [008c16a0](../008c1/008c16a0.md)
- [00a02858](../00a02/00a02858.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 174 bytes

~~~c

void FUN_00aca3ac(float param_1,long param_2)

{
  *(float *)(param_2 + 0x1f0) =
       -param_1 / (*(float *)(param_2 + 0x1dc) - *(float *)(param_2 + 0x1e0));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aca3ac"></a> `00aca3ac` | `01 dc 41 bd` | ldr s1,[x0, #0x1dc] | `FALL_THROUGH`
<a id="insn-00aca3b0"></a> `00aca3b0` | `02 e0 41 bd` | ldr s2,[x0, #0x1e0] | `FALL_THROUGH`
<a id="insn-00aca3b4"></a> `00aca3b4` | `00 40 21 1e` | fneg s0,s0 | `FALL_THROUGH`
<a id="insn-00aca3b8"></a> `00aca3b8` | `21 38 22 1e` | fsub s1,s1,s2 | `FALL_THROUGH`
<a id="insn-00aca3bc"></a> `00aca3bc` | `00 18 21 1e` | fdiv s0,s0,s1 | `FALL_THROUGH`
<a id="insn-00aca3c0"></a> `00aca3c0` | `00 f0 01 bd` | str s0,[x0, #0x1f0] | `FALL_THROUGH`
<a id="insn-00aca3c4"></a> `00aca3c4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aca3ac`](#insn-00aca3ac) 範囲 `[['00aca3ac', '00aca3c7']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

