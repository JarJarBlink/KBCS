# 00afdfb4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afdd30`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afd/00afdd30.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-793e00282f691937709b381aa3cdddf3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afdfb4",
  "name": "FUN_00afdfb4",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9365affecff66f676b546f28b81e0dc526d216d9a2262fffc2429445cbd9470b",
  "source_text_sha256": "9365affecff66f676b546f28b81e0dc526d216d9a2262fffc2429445cbd9470b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afdfb4",
        "00afe007"
      ]
    ],
    "bytes_sha256": "6ac7df4b2ccd9f45acd0800e642319a8444d9578ee34e2ad43b3d086cd498d1c",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f3168](../005f3/005f3168.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 509 bytes

~~~c

void FUN_00afdfb4(int param_1,int param_2,int param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afdcb0 with catch @ 00afdfc8 */
  lVar1 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afd1dc with catch @ 00afdfe0 */
  lVar1 = lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec;
  *(int *)(lVar1 + 0x84c10) = *(int *)(lVar1 + 0x84c10) + param_3;
                    /* catch() { ... } // from try @ 00afdc7c with catch @ 00afe000 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afdfb4"></a> `00afdfb4` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afdfb8"></a> `00afdfb8` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdfbc"></a> `00afdfbc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdfc0"></a> `00afdfc0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdfc4"></a> `00afdfc4` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afdfc8"></a> `00afdfc8` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afdfcc"></a> `00afdfcc` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afdfd0"></a> `00afdfd0` | `a1 51 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afdfd4"></a> `00afdfd4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afdfd8"></a> `00afdfd8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afdfdc"></a> `00afdfdc` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afdfe0"></a> `00afdfe0` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afdfe4"></a> `00afdfe4` | `09 82 89 52` | mov w9,#0x4c10 | `FALL_THROUGH`
<a id="insn-00afdfe8"></a> `00afdfe8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afdfec"></a> `00afdfec` | `0a 69 69 b8` | ldr w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdff0"></a> `00afdff0` | `4a 01 13 0b` | add w10,w10,w19 | `FALL_THROUGH`
<a id="insn-00afdff4"></a> `00afdff4` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdff8"></a> `00afdff8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdffc"></a> `00afdffc` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afe000"></a> `00afe000` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afe004"></a> `00afe004` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afdfb4`](#insn-00afdfb4) 範囲 `[['00afdfb4', '00afdfc7']]`
  - `FALL_THROUGH` [`00afdfc4`](#insn-00afdfc4) → [`00afdfc8`](#insn-00afdfc8)
- ブロック [`00afdfc8`](#insn-00afdfc8) 範囲 `[['00afdfc8', '00afdfdf']]`
  - `FALL_THROUGH` [`00afdfdc`](#insn-00afdfdc) → [`00afdfe0`](#insn-00afdfe0)
- ブロック [`00afdfe0`](#insn-00afdfe0) 範囲 `[['00afdfe0', '00afdfff']]`
  - `FALL_THROUGH` [`00afdffc`](#insn-00afdffc) → [`00afe000`](#insn-00afe000)
- ブロック [`00afe000`](#insn-00afe000) 範囲 `[['00afe000', '00afe007']]`

## 命令位置別の参照

- [`00afdfb4`](#insn-00afdfb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdfb8`](#insn-00afdfb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdfbc`](#insn-00afdfbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdfd0`](#insn-00afdfd0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afdff8`](#insn-00afdff8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdffc`](#insn-00afdffc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afe000`](#insn-00afe000) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afdfb4`](#insn-00afdfb4)

~~~json
{
  "source": "00afdfb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdfb8`](#insn-00afdfb8)

~~~json
{
  "source": "00afdfb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdfbc`](#insn-00afdfbc)

~~~json
{
  "source": "00afdfbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdfd0`](#insn-00afdfd0)

~~~json
{
  "source": "00afdfd0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afdff8`](#insn-00afdff8)

~~~json
{
  "source": "00afdff8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdffc`](#insn-00afdffc)

~~~json
{
  "source": "00afdffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afe000`](#insn-00afe000)

~~~json
{
  "source": "00afe000",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
