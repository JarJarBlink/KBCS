# 00afadf0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afab6c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afa/00afab6c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0009.md#compare-49ba92ed23cbb62241fd8f57c15dde73)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afadf0",
  "name": "FUN_00afadf0",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "649d6ec7073554a902c2e1203aec3468f4eb56b600afeb6f5cf5cd6d3f683d9b",
  "source_text_sha256": "649d6ec7073554a902c2e1203aec3468f4eb56b600afeb6f5cf5cd6d3f683d9b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afadf0",
        "00afae2f"
      ]
    ],
    "bytes_sha256": "0f44adf265b45ac772529de2fc853e78310adee77460a8a17d18eafc5c6b6275",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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

## 疑似コード / UTF-8 482 bytes

~~~c

undefined4 FUN_00afadf0(int param_1,int param_2)

{
  long lVar1;
  
                    /* try { // try from 00afadf4 to 00bfadfb has its CatchHandler @ 00afafe4 */
                    /* try { // try from 00afae00 to 00bfae17 has its CatchHandler @ 00afb014 */
  lVar1 = FUN_00852654();
                    /* try { // try from 00afae18 to 00bfae23 has its CatchHandler @ 00afafdc */
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x849a8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afadf0"></a> `00afadf0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afadf4"></a> `00afadf4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afadf8"></a> `00afadf8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afadfc"></a> `00afadfc` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afae00"></a> `00afae00` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afae04"></a> `00afae04` | `14 5e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afae08"></a> `00afae08` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afae0c"></a> `00afae0c` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afae10"></a> `00afae10` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afae14"></a> `00afae14` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afae18"></a> `00afae18` | `09 35 89 52` | mov w9,#0x49a8 | `FALL_THROUGH`
<a id="insn-00afae1c"></a> `00afae1c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afae20"></a> `00afae20` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afae24"></a> `00afae24` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afae28"></a> `00afae28` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afae2c"></a> `00afae2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afadf0`](#insn-00afadf0) 範囲 `[['00afadf0', '00afadf3']]`
  - `FALL_THROUGH` [`00afadf0`](#insn-00afadf0) → [`00afadf4`](#insn-00afadf4)
- ブロック [`00afadf4`](#insn-00afadf4) 範囲 `[['00afadf4', '00afadff']]`
  - `FALL_THROUGH` [`00afadfc`](#insn-00afadfc) → [`00afae00`](#insn-00afae00)
- ブロック [`00afae00`](#insn-00afae00) 範囲 `[['00afae00', '00afae17']]`
  - `FALL_THROUGH` [`00afae14`](#insn-00afae14) → [`00afae18`](#insn-00afae18)
- ブロック [`00afae18`](#insn-00afae18) 範囲 `[['00afae18', '00afae2f']]`

## 命令位置別の参照

- [`00afadf0`](#insn-00afadf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afadf4`](#insn-00afadf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae04`](#insn-00afae04) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afae24`](#insn-00afae24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae28`](#insn-00afae28) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afadf0`](#insn-00afadf0)

~~~json
{
  "source": "00afadf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afadf4`](#insn-00afadf4)

~~~json
{
  "source": "00afadf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae04`](#insn-00afae04)

~~~json
{
  "source": "00afae04",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afae24`](#insn-00afae24)

~~~json
{
  "source": "00afae24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae28`](#insn-00afae28)

~~~json
{
  "source": "00afae28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
