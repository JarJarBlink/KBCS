# 00af2adc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00af2858`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00af2/00af2858.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0066.md#compare-2fbc2e0d4b96338e5b07cf6453ef9586)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af2adc",
  "name": "FUN_00af2adc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9e52fa0f95c684716f97432170e58f100ca9fd4c8224930d3bdc466b836b84f1",
  "source_text_sha256": "9e52fa0f95c684716f97432170e58f100ca9fd4c8224930d3bdc466b836b84f1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af2adc",
        "00af2aff"
      ]
    ],
    "bytes_sha256": "2815f0c9472bd2cdb8a3eea4b96bb84380d9366ca46f71e699f84dfae0f3f0de",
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

void FUN_00af2adc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c8fea8;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af2adc"></a> `00af2adc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00af2ae0"></a> `00af2ae0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af2ae4"></a> `00af2ae4` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00af2ae8"></a> `00af2ae8` | `b6 99 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00af2aec"></a> `00af2aec` | `e8 0c 00 b0` | adrp x8,0xc8f000 | `FALL_THROUGH`
<a id="insn-00af2af0"></a> `00af2af0` | `08 a1 3a 91` | add x8,x8,#0xea8 | `FALL_THROUGH`
<a id="insn-00af2af4"></a> `00af2af4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00af2af8"></a> `00af2af8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00af2afc"></a> `00af2afc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af2adc`](#insn-00af2adc) 範囲 `[['00af2adc', '00af2aff']]`

## 命令位置別の参照

- [`00af2adc`](#insn-00af2adc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af2ae8`](#insn-00af2ae8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00af2af4`](#insn-00af2af4) → `00c8fea8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00af2af8`](#insn-00af2af8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af2adc`](#insn-00af2adc)

~~~json
{
  "source": "00af2adc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af2ae8`](#insn-00af2ae8)

~~~json
{
  "source": "00af2ae8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af2af4`](#insn-00af2af4)

~~~json
{
  "source": "00af2af4",
  "target": "00c8fea8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8fea8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af2af8`](#insn-00af2af8)

~~~json
{
  "source": "00af2af8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
