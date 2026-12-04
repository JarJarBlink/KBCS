# 00bcd5ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd368`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd368.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-800728b5bccd363aa863cefe1f419598)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcd5ec",
  "name": "_ZNK8firebase4auth4UserneERKS1_",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2913831d54303c2433eff895af8bc88f8fb5d1ca167486668c33f8c0ee299d7a",
  "source_text_sha256": "2913831d54303c2433eff895af8bc88f8fb5d1ca167486668c33f8c0ee299d7a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcd5ec",
        "00bcd61f"
      ]
    ],
    "bytes_sha256": "0566843433756dfade51e6668af30712ad5e3c70edb44282c79138a94b24ae02",
    "instruction_count": 13,
    "instruction_bytes": 52,
    "body_bytes": 52,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bd90](../00c5b/00c5bd90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 247 bytes

~~~c

uint _ZNK8firebase4auth4UserneERKS1_(undefined8 param_1,undefined8 param_2)

{
  uint uVar1;
  uint uVar2;
  
  uVar1 = _ZNK8firebase4auth4User8is_validEv();
  uVar2 = _ZNK8firebase4auth4User8is_validEv(param_2);
  return (uVar1 ^ uVar2) & 1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcd5ec"></a> `00bcd5ec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcd5f0"></a> `00bcd5f0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd5f4"></a> `00bcd5f4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcd5f8"></a> `00bcd5f8` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcd5fc"></a> `00bcd5fc` | `e5 39 02 94` | bl 0x00c5bd90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd600"></a> `00bcd600` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bcd604"></a> `00bcd604` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcd608"></a> `00bcd608` | `e2 39 02 94` | bl 0x00c5bd90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd60c"></a> `00bcd60c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd610"></a> `00bcd610` | `88 02 00 4a` | eor w8,w20,w0 | `FALL_THROUGH`
<a id="insn-00bcd614"></a> `00bcd614` | `00 01 00 12` | and w0,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd618"></a> `00bcd618` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcd61c"></a> `00bcd61c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcd5ec`](#insn-00bcd5ec) 範囲 `[['00bcd5ec', '00bcd61f']]`

## 命令位置別の参照

- [`00bcd5ec`](#insn-00bcd5ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd5f0`](#insn-00bcd5f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd5fc`](#insn-00bcd5fc) → [`00c5bd90`](../00c5b/00c5bd90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd90` · 推定シンボル `None` · 推定型 `None`
- [`00bcd608`](#insn-00bcd608) → [`00c5bd90`](../00c5b/00c5bd90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd90` · 推定シンボル `None` · 推定型 `None`
- [`00bcd60c`](#insn-00bcd60c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcd5ec`](#insn-00bcd5ec)

~~~json
{
  "source": "00bcd5ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd5f0`](#insn-00bcd5f0)

~~~json
{
  "source": "00bcd5f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd5fc`](#insn-00bcd5fc)

~~~json
{
  "source": "00bcd5fc",
  "target": "00c5bd90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd608`](#insn-00bcd608)

~~~json
{
  "source": "00bcd608",
  "target": "00c5bd90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd60c`](#insn-00bcd60c)

~~~json
{
  "source": "00bcd60c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
