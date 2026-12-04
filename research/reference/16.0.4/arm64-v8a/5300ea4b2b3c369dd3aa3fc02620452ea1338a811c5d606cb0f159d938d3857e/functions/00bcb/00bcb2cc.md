# 00bcb2cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb048`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb048.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-53dd07fbfa7392af5c80e9d74094fe3e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcb2cc",
  "name": "FUN_00bcb2cc",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4d88910695425f315ee6646fed86ff410af6d038dd10d1aa6d06d858f5a4516d",
  "source_text_sha256": "4d88910695425f315ee6646fed86ff410af6d038dd10d1aa6d06d858f5a4516d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcb2cc",
        "00bcb2e3"
      ]
    ],
    "bytes_sha256": "da326546e19b789ddd729841f35c36db80b2bd7f0cd0b8b0a355e91dd4fc4791",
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

## 疑似コード / UTF-8 243 bytes

~~~c

void FUN_00bcb2cc(long param_1,undefined8 *param_2)

{
  *param_2 = &PTR_FUN_00c92b58;
                    /* try { // try from 00bcb2dc to 00ccb2f3 has its CatchHandler @ 00bcb4d4 */
  param_2[1] = *(undefined8 *)(param_1 + 8);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcb2cc"></a> `00bcb2cc` | `28 06 00 f0` | adrp x8,0xc92000 | `FALL_THROUGH`
<a id="insn-00bcb2d0"></a> `00bcb2d0` | `08 61 2d 91` | add x8,x8,#0xb58 | `FALL_THROUGH`
<a id="insn-00bcb2d4"></a> `00bcb2d4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00bcb2d8"></a> `00bcb2d8` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb2dc"></a> `00bcb2dc` | `28 04 00 f9` | str x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb2e0"></a> `00bcb2e0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcb2cc`](#insn-00bcb2cc) 範囲 `[['00bcb2cc', '00bcb2db']]`
  - `FALL_THROUGH` [`00bcb2d8`](#insn-00bcb2d8) → [`00bcb2dc`](#insn-00bcb2dc)
- ブロック [`00bcb2dc`](#insn-00bcb2dc) 範囲 `[['00bcb2dc', '00bcb2e3']]`

## 命令位置別の参照

- [`00bcb2d4`](#insn-00bcb2d4) → `00c92b58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcb2d4`](#insn-00bcb2d4)

~~~json
{
  "source": "00bcb2d4",
  "target": "00c92b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
