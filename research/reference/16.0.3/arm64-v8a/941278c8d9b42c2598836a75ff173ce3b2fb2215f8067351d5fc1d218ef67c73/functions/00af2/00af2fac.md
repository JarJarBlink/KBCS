# 00af2fac

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00af1fb8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00af1/00af1fb8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0068.md#compare-39d289bd3d5ca9e4c4611ec929e68cc0)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0033.md#review-3bdbd93827493671210be5eca96c7cbc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af2fac",
  "name": "FUN_00af2fac",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "10174a034f402183df6c8f8da72b10e2073866fa6b398ec931808b30f353f817",
  "source_text_sha256": "10174a034f402183df6c8f8da72b10e2073866fa6b398ec931808b30f353f817",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00af2fac",
        "00af2fbb"
      ]
    ],
    "bytes_sha256": "d4280b227e1165e60a2f91ded4372cc8b102967edf2cfb5d4909b412336b7a3a",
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

void FUN_00af2fac(undefined8 param_1,undefined8 *param_2)

{
  *param_2 = &PTR_FUN_00c8fd18;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af2fac"></a> `00af2fac` | `e8 0c 00 b0` | adrp x8,0xc8f000 | `FALL_THROUGH`
<a id="insn-00af2fb0"></a> `00af2fb0` | `08 61 34 91` | add x8,x8,#0xd18 | `FALL_THROUGH`
<a id="insn-00af2fb4"></a> `00af2fb4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00af2fb8"></a> `00af2fb8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af2fac`](#insn-00af2fac) 範囲 `[['00af2fac', '00af2fbb']]`

## 命令位置別の参照

- [`00af2fb4`](#insn-00af2fb4) → `00c8fd18`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af2fb4`](#insn-00af2fb4)

~~~json
{
  "source": "00af2fb4",
  "target": "00c8fd18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8fd18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
