# 00afcb3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afc8b8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afc/00afc8b8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-d21e6c74174a86d8480de42064104bd4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afcb3c",
  "name": "FUN_00afcb3c",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8c91ec4d753e790f050dd97469607d2f7b5c2c2f9bbe5d90931209cdfee823ac",
  "source_text_sha256": "8c91ec4d753e790f050dd97469607d2f7b5c2c2f9bbe5d90931209cdfee823ac",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afcb3c",
        "00afcb83"
      ]
    ],
    "bytes_sha256": "85eed7394666d4348f3d09b62cf567fa0f16de8cab32527905b6e44371f7b6f9",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00700f0c](../00700/00700f0c.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 377 bytes

~~~c

bool FUN_00afcb3c(int param_1,int param_2)

{
  long lVar1;
  
                    /* try { // try from 00afcb40 to 00bfcb63 has its CatchHandler @ 00afdce8 */
  lVar1 = FUN_00852654();
                    /* try { // try from 00afcb68 to 00bfcb6f has its CatchHandler @ 00afde34 */
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84960) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afcb3c"></a> `00afcb3c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afcb40"></a> `00afcb40` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcb44"></a> `00afcb44` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afcb48"></a> `00afcb48` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afcb4c"></a> `00afcb4c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afcb50"></a> `00afcb50` | `c1 56 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afcb54"></a> `00afcb54` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afcb58"></a> `00afcb58` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afcb5c"></a> `00afcb5c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcb60"></a> `00afcb60` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afcb64"></a> `00afcb64` | `09 2c 89 52` | mov w9,#0x4960 | `FALL_THROUGH`
<a id="insn-00afcb68"></a> `00afcb68` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afcb6c"></a> `00afcb6c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcb70"></a> `00afcb70` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afcb74"></a> `00afcb74` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afcb78"></a> `00afcb78` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcb7c"></a> `00afcb7c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afcb80"></a> `00afcb80` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afcb3c`](#insn-00afcb3c) 範囲 `[['00afcb3c', '00afcb3f']]`
  - `FALL_THROUGH` [`00afcb3c`](#insn-00afcb3c) → [`00afcb40`](#insn-00afcb40)
- ブロック [`00afcb40`](#insn-00afcb40) 範囲 `[['00afcb40', '00afcb67']]`
  - `FALL_THROUGH` [`00afcb64`](#insn-00afcb64) → [`00afcb68`](#insn-00afcb68)
- ブロック [`00afcb68`](#insn-00afcb68) 範囲 `[['00afcb68', '00afcb83']]`

## 命令位置別の参照

- [`00afcb3c`](#insn-00afcb3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcb40`](#insn-00afcb40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcb50`](#insn-00afcb50) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afcb78`](#insn-00afcb78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcb7c`](#insn-00afcb7c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afcb3c`](#insn-00afcb3c)

~~~json
{
  "source": "00afcb3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcb40`](#insn-00afcb40)

~~~json
{
  "source": "00afcb40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcb50`](#insn-00afcb50)

~~~json
{
  "source": "00afcb50",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afcb78`](#insn-00afcb78)

~~~json
{
  "source": "00afcb78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcb7c`](#insn-00afcb7c)

~~~json
{
  "source": "00afcb7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
