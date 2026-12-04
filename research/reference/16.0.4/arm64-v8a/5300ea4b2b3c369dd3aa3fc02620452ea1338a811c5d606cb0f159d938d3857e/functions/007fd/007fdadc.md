# 007fdadc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007fd99c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fd/007fd99c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0041.md#compare-cd06d3b892561f9417e150ee688ff962)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fdadc",
  "name": "FUN_007fdadc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9cf4439f342ccd5c657d9e456af3f0373764d324661216dd361a3057b3078a85",
  "source_text_sha256": "9cf4439f342ccd5c657d9e456af3f0373764d324661216dd361a3057b3078a85",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fdadc",
        "007fdaff"
      ]
    ],
    "bytes_sha256": "2d58e6b353e5516d7803d27cf31de69ad87e6ffe147a4d4ba722577e9fcb1337",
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

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 135 bytes

~~~c

void FUN_007fdadc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c7e8e0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fdadc"></a> `007fdadc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-007fdae0"></a> `007fdae0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007fdae4"></a> `007fdae4` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-007fdae8"></a> `007fdae8` | `b6 6d 11 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007fdaec"></a> `007fdaec` | `08 24 00 b0` | adrp x8,0xc7e000 | `FALL_THROUGH`
<a id="insn-007fdaf0"></a> `007fdaf0` | `08 81 23 91` | add x8,x8,#0x8e0 | `FALL_THROUGH`
<a id="insn-007fdaf4"></a> `007fdaf4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-007fdaf8"></a> `007fdaf8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-007fdafc"></a> `007fdafc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fdadc`](#insn-007fdadc) 範囲 `[['007fdadc', '007fdaff']]`

## 命令位置別の参照

- [`007fdadc`](#insn-007fdadc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdae8`](#insn-007fdae8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007fdaf4`](#insn-007fdaf4) → `00c7e8e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007fdaf8`](#insn-007fdaf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fdadc`](#insn-007fdadc)

~~~json
{
  "source": "007fdadc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdae8`](#insn-007fdae8)

~~~json
{
  "source": "007fdae8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdaf4`](#insn-007fdaf4)

~~~json
{
  "source": "007fdaf4",
  "target": "00c7e8e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7e8e0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007fdaf8`](#insn-007fdaf8)

~~~json
{
  "source": "007fdaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
