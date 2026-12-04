# 00acc4bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acc238`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acc/00acc238.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-c3045252e3474d30b1b7ddbc1cad36aa)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acc4bc",
  "name": "FUN_00acc4bc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "420ccbbb6dcc1a59af1979bd120024cbe42c917e6482f5a74ba63d814cd69ce1",
  "source_text_sha256": "420ccbbb6dcc1a59af1979bd120024cbe42c917e6482f5a74ba63d814cd69ce1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acc4bc",
        "00acc4df"
      ]
    ],
    "bytes_sha256": "120047d2cdf8fca9cda18f6e8e4b3f6fb1b7f1bb7b5d147f8c12b43752159dc7",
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

void FUN_00acc4bc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c8ea70;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acc4bc"></a> `00acc4bc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00acc4c0"></a> `00acc4c0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acc4c4"></a> `00acc4c4` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00acc4c8"></a> `00acc4c8` | `3e 33 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00acc4cc"></a> `00acc4cc` | `08 0e 00 d0` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00acc4d0"></a> `00acc4d0` | `08 c1 29 91` | add x8,x8,#0xa70 | `FALL_THROUGH`
<a id="insn-00acc4d4"></a> `00acc4d4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00acc4d8"></a> `00acc4d8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00acc4dc"></a> `00acc4dc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acc4bc`](#insn-00acc4bc) 範囲 `[['00acc4bc', '00acc4df']]`

## 命令位置別の参照

- [`00acc4bc`](#insn-00acc4bc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc4c8`](#insn-00acc4c8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00acc4d4`](#insn-00acc4d4) → `00c8ea70`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acc4d8`](#insn-00acc4d8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acc4bc`](#insn-00acc4bc)

~~~json
{
  "source": "00acc4bc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc4c8`](#insn-00acc4c8)

~~~json
{
  "source": "00acc4c8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc4d4`](#insn-00acc4d4)

~~~json
{
  "source": "00acc4d4",
  "target": "00c8ea70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ea70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acc4d8`](#insn-00acc4d8)

~~~json
{
  "source": "00acc4d8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
