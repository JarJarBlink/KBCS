# 004ccfbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004ccfac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccfac.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0002.md#compare-cca99e75941cb0fb57f6f6b2c5a91837)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ccfbc",
  "name": "_ZNK5Botan4HMAC8key_specEv",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e8b116368ba39baff9f2ac6943fc77b3178affa605be413849706b673e67d761",
  "source_text_sha256": "e8b116368ba39baff9f2ac6943fc77b3178affa605be413849706b673e67d761",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ccfbc",
        "004ccfd3"
      ]
    ],
    "bytes_sha256": "514238e37cb5654f864e6bca7fae85a9df6058134b8af6037f2034f05760bf42",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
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

## 疑似コード / UTF-8 309 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void _ZNK5Botan4HMAC8key_specEv(undefined8 *param_1)

{
  undefined8 uVar1;
  undefined8 uVar2;
  
  uVar2 = _UNK_002c30e8;
  uVar1 = _DAT_002c30e0;
  param_1[2] = 1;
  param_1[1] = uVar2;
  *param_1 = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ccfbc"></a> `004ccfbc` | `a9 ef ff f0` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-004ccfc0"></a> `004ccfc0` | `20 39 c0 3d` | ldr q0,[x9, #0xe0] | `FALL_THROUGH`
<a id="insn-004ccfc4"></a> `004ccfc4` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-004ccfc8"></a> `004ccfc8` | `09 09 00 f9` | str x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-004ccfcc"></a> `004ccfcc` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-004ccfd0"></a> `004ccfd0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ccfbc`](#insn-004ccfbc) 範囲 `[['004ccfbc', '004ccfd3']]`

## 命令位置別の参照

- [`004ccfc0`](#insn-004ccfc0) → `002c30e0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ccfc0`](#insn-004ccfc0)

~~~json
{
  "source": "004ccfc0",
  "target": "002c30e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
