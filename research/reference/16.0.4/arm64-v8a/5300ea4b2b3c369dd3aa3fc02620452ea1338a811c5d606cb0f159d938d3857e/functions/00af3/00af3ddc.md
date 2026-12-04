# 00af3ddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00af3b58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00af3/00af3b58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-be6a19f3b736f28ac89df25e5f89c1c7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af3ddc",
  "name": "FUN_00af3ddc",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e007a4b31f554d2bc902b669b5f80e5283811e565da10688f78309849e7cc316",
  "source_text_sha256": "e007a4b31f554d2bc902b669b5f80e5283811e565da10688f78309849e7cc316",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af3ddc",
        "00af3e0f"
      ]
    ],
    "bytes_sha256": "a6731c7d0027619378d7eecadff7c4530ec855a28ef9f77e1128b5ef2ed21a9e",
    "instruction_count": 13,
    "instruction_bytes": 52,
    "body_bytes": 52,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f7054](../005f7/005f7054.md)
- [005fe058](../005fe/005fe058.md)
- [007082f4](../00708/007082f4.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 155 bytes

~~~c

undefined4 FUN_00af3ddc(int param_1)

{
  long lVar1;
  
  lVar1 = FUN_00852654();
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + 0x848f8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af3ddc"></a> `00af3ddc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af3de0"></a> `00af3de0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af3de4"></a> `00af3de4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af3de8"></a> `00af3de8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00af3dec"></a> `00af3dec` | `1a 7a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00af3df0"></a> `00af3df0` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00af3df4"></a> `00af3df4` | `09 1f 89 52` | mov w9,#0x48f8 | `FALL_THROUGH`
<a id="insn-00af3df8"></a> `00af3df8` | `68 02 28 9b` | smaddl x8,w19,w8,x0 | `FALL_THROUGH`
<a id="insn-00af3dfc"></a> `00af3dfc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af3e00"></a> `00af3e00` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af3e04"></a> `00af3e04` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af3e08"></a> `00af3e08` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af3e0c"></a> `00af3e0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af3ddc`](#insn-00af3ddc) 範囲 `[['00af3ddc', '00af3e0f']]`

## 命令位置別の参照

- [`00af3ddc`](#insn-00af3ddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3de0`](#insn-00af3de0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3dec`](#insn-00af3dec) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00af3e04`](#insn-00af3e04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3e08`](#insn-00af3e08) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af3ddc`](#insn-00af3ddc)

~~~json
{
  "source": "00af3ddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3de0`](#insn-00af3de0)

~~~json
{
  "source": "00af3de0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3dec`](#insn-00af3dec)

~~~json
{
  "source": "00af3dec",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af3e04`](#insn-00af3e04)

~~~json
{
  "source": "00af3e04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3e08`](#insn-00af3e08)

~~~json
{
  "source": "00af3e08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
