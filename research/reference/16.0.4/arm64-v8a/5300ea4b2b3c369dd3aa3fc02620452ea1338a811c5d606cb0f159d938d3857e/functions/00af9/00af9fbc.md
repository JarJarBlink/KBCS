# 00af9fbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00af9d38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00af9/00af9d38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0009.md#compare-5b9e8bb25d45d780ff0d7baff6270718)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af9fbc",
  "name": "FUN_00af9fbc",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1379548cc3aaa85b4d187937c5039f8de6e4400369e57cdbf2baf27b39ac9ab4",
  "source_text_sha256": "1379548cc3aaa85b4d187937c5039f8de6e4400369e57cdbf2baf27b39ac9ab4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af9fbc",
        "00afa003"
      ]
    ],
    "bytes_sha256": "37d326d43f33c4d76ec65469d080b2eca7abbd5d554d1df13354b6ab4d0a082c",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00714138](../00714/00714138.md)
- [00af4800](../00af4/00af4800.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 270 bytes

~~~c

bool FUN_00af9fbc(int param_1,int param_2)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00af9b60 with catch @ 00af9fc4 */
  lVar1 = FUN_00852654();
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84990) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af9fbc"></a> `00af9fbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af9fc0"></a> `00af9fc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9fc4"></a> `00af9fc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af9fc8"></a> `00af9fc8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00af9fcc"></a> `00af9fcc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00af9fd0"></a> `00af9fd0` | `a1 61 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00af9fd4"></a> `00af9fd4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00af9fd8"></a> `00af9fd8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00af9fdc"></a> `00af9fdc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00af9fe0"></a> `00af9fe0` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00af9fe4"></a> `00af9fe4` | `09 32 89 52` | mov w9,#0x4990 | `FALL_THROUGH`
<a id="insn-00af9fe8"></a> `00af9fe8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af9fec"></a> `00af9fec` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af9ff0"></a> `00af9ff0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00af9ff4"></a> `00af9ff4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00af9ff8"></a> `00af9ff8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9ffc"></a> `00af9ffc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afa000"></a> `00afa000` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af9fbc`](#insn-00af9fbc) 範囲 `[['00af9fbc', '00af9fc3']]`
  - `FALL_THROUGH` [`00af9fc0`](#insn-00af9fc0) → [`00af9fc4`](#insn-00af9fc4)
- ブロック [`00af9fc4`](#insn-00af9fc4) 範囲 `[['00af9fc4', '00afa003']]`

## 命令位置別の参照

- [`00af9fbc`](#insn-00af9fbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9fc0`](#insn-00af9fc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9fd0`](#insn-00af9fd0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00af9ff8`](#insn-00af9ff8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9ffc`](#insn-00af9ffc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af9fbc`](#insn-00af9fbc)

~~~json
{
  "source": "00af9fbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9fc0`](#insn-00af9fc0)

~~~json
{
  "source": "00af9fc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9fd0`](#insn-00af9fd0)

~~~json
{
  "source": "00af9fd0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af9ff8`](#insn-00af9ff8)

~~~json
{
  "source": "00af9ff8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9ffc`](#insn-00af9ffc)

~~~json
{
  "source": "00af9ffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
