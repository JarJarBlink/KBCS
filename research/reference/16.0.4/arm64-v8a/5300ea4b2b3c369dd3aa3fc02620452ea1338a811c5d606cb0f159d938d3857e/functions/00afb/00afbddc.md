# 00afbddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afbb58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afbb58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-c316de88cebee9ff9696272707862bf9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbddc",
  "name": "FUN_00afbddc",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ebc7bc22207d93c19c378b410b59848ff15b0b1e9c880bc09cc9c8351d77c2bc",
  "source_text_sha256": "ebc7bc22207d93c19c378b410b59848ff15b0b1e9c880bc09cc9c8351d77c2bc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbddc",
        "00afbe23"
      ]
    ],
    "bytes_sha256": "44d4d2e510cdb853d2f1d93531d639c1aea6b4d3afd7fe1696a105cbb5b271c4",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f7d40](../005f7/005f7d40.md)
- [005fbd3c](../005fb/005fbd3c.md)
- [00714ffc](../00714/00714ffc.md)
- [007151cc](../00715/007151cc.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 444 bytes

~~~c

bool FUN_00afbddc(int param_1,int param_2)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afb648 with catch @ 00afbde0 */
  lVar1 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afb4cc with catch @ 00afbe18 */
                    /* catch() { ... } // from try @ 00afb434 with catch @ 00afbe20 */
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a24) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbddc"></a> `00afbddc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afbde0"></a> `00afbde0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbde4"></a> `00afbde4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbde8"></a> `00afbde8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbdec"></a> `00afbdec` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbdf0"></a> `00afbdf0` | `19 5a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afbdf4"></a> `00afbdf4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afbdf8"></a> `00afbdf8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afbdfc"></a> `00afbdfc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbe00"></a> `00afbe00` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afbe04"></a> `00afbe04` | `89 44 89 52` | mov w9,#0x4a24 | `FALL_THROUGH`
<a id="insn-00afbe08"></a> `00afbe08` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbe0c"></a> `00afbe0c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbe10"></a> `00afbe10` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbe14"></a> `00afbe14` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afbe18"></a> `00afbe18` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbe1c"></a> `00afbe1c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afbe20"></a> `00afbe20` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbddc`](#insn-00afbddc) 範囲 `[['00afbddc', '00afbddf']]`
  - `FALL_THROUGH` [`00afbddc`](#insn-00afbddc) → [`00afbde0`](#insn-00afbde0)
- ブロック [`00afbde0`](#insn-00afbde0) 範囲 `[['00afbde0', '00afbe17']]`
  - `FALL_THROUGH` [`00afbe14`](#insn-00afbe14) → [`00afbe18`](#insn-00afbe18)
- ブロック [`00afbe18`](#insn-00afbe18) 範囲 `[['00afbe18', '00afbe1f']]`
  - `FALL_THROUGH` [`00afbe1c`](#insn-00afbe1c) → [`00afbe20`](#insn-00afbe20)
- ブロック [`00afbe20`](#insn-00afbe20) 範囲 `[['00afbe20', '00afbe23']]`

## 命令位置別の参照

- [`00afbddc`](#insn-00afbddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbde0`](#insn-00afbde0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbdf0`](#insn-00afbdf0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afbe18`](#insn-00afbe18) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbe1c`](#insn-00afbe1c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbddc`](#insn-00afbddc)

~~~json
{
  "source": "00afbddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbde0`](#insn-00afbde0)

~~~json
{
  "source": "00afbde0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbdf0`](#insn-00afbdf0)

~~~json
{
  "source": "00afbdf0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbe18`](#insn-00afbe18)

~~~json
{
  "source": "00afbe18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbe1c`](#insn-00afbe1c)

~~~json
{
  "source": "00afbe1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
