# 00afada8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afab24`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afa/00afab24.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0009.md#compare-f8d5b264a5e06cb19a6903aabad79a69)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afada8",
  "name": "FUN_00afada8",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "37080524a5be587c129ce8e3fedefcccaefbc8120c25ea7224544fad6e6ab8bb",
  "source_text_sha256": "37080524a5be587c129ce8e3fedefcccaefbc8120c25ea7224544fad6e6ab8bb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afada8",
        "00afadef"
      ]
    ],
    "bytes_sha256": "abeb8d85548d100c5aefc98064ee2cd01d84ae2eb1917124081ed17ec370e128",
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

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 377 bytes

~~~c

bool FUN_00afada8(int param_1,int param_2)

{
  long lVar1;
  
                    /* try { // try from 00afadb8 to 00bfadcf has its CatchHandler @ 00afb028 */
  lVar1 = FUN_00852654();
                    /* try { // try from 00afadd0 to 00bfaddb has its CatchHandler @ 00afaffc */
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x849a8) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afada8"></a> `00afada8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afadac"></a> `00afadac` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afadb0"></a> `00afadb0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afadb4"></a> `00afadb4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afadb8"></a> `00afadb8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afadbc"></a> `00afadbc` | `26 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afadc0"></a> `00afadc0` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afadc4"></a> `00afadc4` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afadc8"></a> `00afadc8` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afadcc"></a> `00afadcc` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afadd0"></a> `00afadd0` | `09 35 89 52` | mov w9,#0x49a8 | `FALL_THROUGH`
<a id="insn-00afadd4"></a> `00afadd4` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afadd8"></a> `00afadd8` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afaddc"></a> `00afaddc` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afade0"></a> `00afade0` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afade4"></a> `00afade4` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afade8"></a> `00afade8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afadec"></a> `00afadec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afada8`](#insn-00afada8) 範囲 `[['00afada8', '00afadb7']]`
  - `FALL_THROUGH` [`00afadb4`](#insn-00afadb4) → [`00afadb8`](#insn-00afadb8)
- ブロック [`00afadb8`](#insn-00afadb8) 範囲 `[['00afadb8', '00afadcf']]`
  - `FALL_THROUGH` [`00afadcc`](#insn-00afadcc) → [`00afadd0`](#insn-00afadd0)
- ブロック [`00afadd0`](#insn-00afadd0) 範囲 `[['00afadd0', '00afadef']]`

## 命令位置別の参照

- [`00afada8`](#insn-00afada8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afadac`](#insn-00afadac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afadbc`](#insn-00afadbc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afade4`](#insn-00afade4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afade8`](#insn-00afade8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afada8`](#insn-00afada8)

~~~json
{
  "source": "00afada8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afadac`](#insn-00afadac)

~~~json
{
  "source": "00afadac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afadbc`](#insn-00afadbc)

~~~json
{
  "source": "00afadbc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afade4`](#insn-00afade4)

~~~json
{
  "source": "00afade4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afade8`](#insn-00afade8)

~~~json
{
  "source": "00afade8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
