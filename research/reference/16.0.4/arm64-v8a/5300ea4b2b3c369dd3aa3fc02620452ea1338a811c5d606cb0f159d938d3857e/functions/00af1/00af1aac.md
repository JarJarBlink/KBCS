# 00af1aac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0061.md#review-fa9e3484bde5df7bb6fc33a2888fb4e0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af1aac",
  "name": "FUN_00af1aac",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dc86f2469dcf739005d3d6cb82f2ab21a04971808312cbb6d99a664fb726f00c",
  "source_text_sha256": "dc86f2469dcf739005d3d6cb82f2ab21a04971808312cbb6d99a664fb726f00c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af1aac",
        "00af1abb"
      ]
    ],
    "bytes_sha256": "cb8bcd979e3d210d19fdacb24a014c0d9e092f87e6d4c2fc4d75817abf5d79a4",
    "instruction_count": 4,
    "instruction_bytes": 16,
    "body_bytes": 16,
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

## 疑似コード / UTF-8 107 bytes

~~~c

void FUN_00af1aac(undefined8 param_1,undefined8 *param_2)

{
  *param_2 = &PTR_FUN_00c8f7a8;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af1aac"></a> `00af1aac` | `e8 0c 00 d0` | adrp x8,0xc8f000 | `FALL_THROUGH`
<a id="insn-00af1ab0"></a> `00af1ab0` | `08 a1 1e 91` | add x8,x8,#0x7a8 | `FALL_THROUGH`
<a id="insn-00af1ab4"></a> `00af1ab4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00af1ab8"></a> `00af1ab8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af1aac`](#insn-00af1aac) 範囲 `[['00af1aac', '00af1abb']]`

## 命令位置別の参照

- [`00af1ab4`](#insn-00af1ab4) → `00c8f7a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af1ab4`](#insn-00af1ab4)

~~~json
{
  "source": "00af1ab4",
  "target": "00c8f7a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8f7a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
