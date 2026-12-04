# 00aee7ec

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 要確認
  - [v16.0.2 → v16.0.3 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/review-0081.md#review-3afbecee86e357b354aa1a6b667d6a8c)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0032.md#review-3afbecee86e357b354aa1a6b667d6a8c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aee7ec",
  "name": "FUN_00aee7ec",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ad5012715cfd541ece8a22f9f8d325afe0b02791c86941cfd8ccced96195b6b1",
  "source_text_sha256": "ad5012715cfd541ece8a22f9f8d325afe0b02791c86941cfd8ccced96195b6b1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00aee7ec",
        "00aee7ff"
      ]
    ],
    "bytes_sha256": "1e381e7d17feedc43ab814b26fa71606c883c637c8fb5aa9f400c13143e40c2c",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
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

## 疑似コード / UTF-8 283 bytes

~~~c

void FUN_00aee7ec(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *(undefined8 *)(param_1 + 8);
                    /* try { // try from 00aee7f8 to 00bee7ff has its CatchHandler @ 00aeeab8 */
  *param_2 = &PTR_FUN_00c8ec18;
  param_2[1] = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aee7ec"></a> `00aee7ec` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00aee7f0"></a> `00aee7f0` | `09 0d 00 90` | adrp x9,0xc8e000 | `FALL_THROUGH`
<a id="insn-00aee7f4"></a> `00aee7f4` | `29 61 30 91` | add x9,x9,#0xc18 | `FALL_THROUGH`
<a id="insn-00aee7f8"></a> `00aee7f8` | `29 20 00 a9` | stp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-00aee7fc"></a> `00aee7fc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aee7ec`](#insn-00aee7ec) 範囲 `[['00aee7ec', '00aee7f7']]`
  - `FALL_THROUGH` [`00aee7f4`](#insn-00aee7f4) → [`00aee7f8`](#insn-00aee7f8)
- ブロック [`00aee7f8`](#insn-00aee7f8) 範囲 `[['00aee7f8', '00aee7ff']]`

## 命令位置別の参照

- [`00aee7f8`](#insn-00aee7f8) → `00c8ec18`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aee7f8`](#insn-00aee7f8)

~~~json
{
  "source": "00aee7f8",
  "target": "00c8ec18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ec18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
