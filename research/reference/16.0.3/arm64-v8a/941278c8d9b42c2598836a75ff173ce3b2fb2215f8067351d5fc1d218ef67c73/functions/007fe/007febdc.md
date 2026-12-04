# 007febdc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `007fdc78`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/007fd/007fdc78.md) · 移動量 `+0xf64`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0043.md#compare-3d79ef35d45e413d996b94b3d51fdcf2)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `007fed1c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed1c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0041.md#compare-6d6ae33417dddf52975f526dc2c17626)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007febdc",
  "name": "FUN_007febdc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "38b8b7e0c0c87f220b263642c0945b5514ab3a8c17a92e2a287b8cf26a1e980d",
  "source_text_sha256": "38b8b7e0c0c87f220b263642c0945b5514ab3a8c17a92e2a287b8cf26a1e980d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "007febdc",
        "007febff"
      ]
    ],
    "bytes_sha256": "99f7102fa91db9722918ff4d9dad8cad5afe31115aee589bad5477a753f4ed9a",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c58f30](../00c58/00c58f30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 222 bytes

~~~c

void FUN_007febdc(void)

{
  undefined8 *puVar1;
  
                    /* catch() { ... } // from try @ 007feb50 with catch @ 007febdc */
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c7ebb0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007febdc"></a> `007febdc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-007febe0"></a> `007febe0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007febe4"></a> `007febe4` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-007febe8"></a> `007febe8` | `d2 68 11 94` | bl 0x00c58f30 | `UNCONDITIONAL_CALL`
<a id="insn-007febec"></a> `007febec` | `08 24 00 90` | adrp x8,0xc7e000 | `FALL_THROUGH`
<a id="insn-007febf0"></a> `007febf0` | `08 c1 2e 91` | add x8,x8,#0xbb0 | `FALL_THROUGH`
<a id="insn-007febf4"></a> `007febf4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-007febf8"></a> `007febf8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-007febfc"></a> `007febfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007febdc`](#insn-007febdc) 範囲 `[['007febdc', '007febff']]`

## 命令位置別の参照

- [`007febdc`](#insn-007febdc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007febe8`](#insn-007febe8) → [`00c58f30`](../00c58/00c58f30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58f30` · 推定シンボル `None` · 推定型 `None`
- [`007febf4`](#insn-007febf4) → `00c7ebb0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007febf8`](#insn-007febf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007febdc`](#insn-007febdc)

~~~json
{
  "source": "007febdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007febe8`](#insn-007febe8)

~~~json
{
  "source": "007febe8",
  "target": "00c58f30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007febf4`](#insn-007febf4)

~~~json
{
  "source": "007febf4",
  "target": "00c7ebb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7ebb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007febf8`](#insn-007febf8)

~~~json
{
  "source": "007febf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
