# 00bccca0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcca1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0022.md#compare-33406da540d405d48511ab1293fbc8f6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccca0",
  "name": "FUN_00bccca0",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fab919889b00986869deed7c58207a6b26641748feccf6c6e8b025eead340a7f",
  "source_text_sha256": "fab919889b00986869deed7c58207a6b26641748feccf6c6e8b025eead340a7f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccca0",
        "00bcccb7"
      ]
    ],
    "bytes_sha256": "15c7c3e50558fe2805d874df4ef2fa9bf436a0e205fe5f5e5564182cbf59c2eb",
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

- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 191 bytes

~~~c

void FUN_00bccca0(undefined8 *param_1)

{
  void *__ptr;
  
  __ptr = (void *)*param_1;
  if (__ptr != (void *)0x0) {
    param_1[1] = __ptr;
    _ZdlPv(__ptr);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccca0"></a> `00bccca0` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bccca4"></a> `00bccca4` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bccca8"></a> `00bccca8` | `60 00 00 b4` | cbz x0,0x00bcccb4 | `CONDITIONAL_JUMP`
<a id="insn-00bcccac"></a> `00bcccac` | `00 05 00 f9` | str x0,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bcccb0"></a> `00bcccb0` | `4c 31 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bcccb4"></a> `00bcccb4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccca0`](#insn-00bccca0) 範囲 `[['00bccca0', '00bcccab']]`
  - `CONDITIONAL_JUMP` [`00bccca8`](#insn-00bccca8) → [`00bcccb4`](#insn-00bcccb4)
  - `FALL_THROUGH` [`00bccca8`](#insn-00bccca8) → [`00bcccac`](#insn-00bcccac)
- ブロック [`00bcccac`](#insn-00bcccac) 範囲 `[['00bcccac', '00bcccb3']]`
- ブロック [`00bcccb4`](#insn-00bcccb4) 範囲 `[['00bcccb4', '00bcccb7']]`

## 命令位置別の参照

- [`00bccca8`](#insn-00bccca8) → [`00bcccb4`](#insn-00bcccb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccb0`](#insn-00bcccb0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccca8`](#insn-00bccca8)

~~~json
{
  "source": "00bccca8",
  "target": "00bcccb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccb0`](#insn-00bcccb0)

~~~json
{
  "source": "00bcccb0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
