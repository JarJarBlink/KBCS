# 00afddf4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afdb70`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afd/00afdb70.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-693bfb2c5d693dcbeae731a8fc854b52)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afddf4",
  "name": "FUN_00afddf4",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "537f2edcbf5290ed31e5b8a32107f9ebd77d718852ef2ef86c518cde60c4c45b",
  "source_text_sha256": "537f2edcbf5290ed31e5b8a32107f9ebd77d718852ef2ef86c518cde60c4c45b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afddf4",
        "00afde47"
      ]
    ],
    "bytes_sha256": "9557269c5e29e5588bfc3ea58cd3eba3c37ff010fbde2e3ab2a9f337c57a74f6",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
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

## 疑似コード / UTF-8 509 bytes

~~~c

void FUN_00afddf4(int param_1,int param_2,int param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afcd44 with catch @ 00afddfc */
  lVar1 = FUN_00852654();
  lVar1 = lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec;
                    /* catch() { ... } // from try @ 00afcb68 with catch @ 00afde34 */
  *(int *)(lVar1 + 0x84bcc) = *(int *)(lVar1 + 0x84bcc) + param_3;
                    /* catch() { ... } // from try @ 00afca58 with catch @ 00afde3c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afddf4"></a> `00afddf4` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afddf8"></a> `00afddf8` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afddfc"></a> `00afddfc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afde00"></a> `00afde00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afde04"></a> `00afde04` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afde08"></a> `00afde08` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afde0c"></a> `00afde0c` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afde10"></a> `00afde10` | `11 52 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afde14"></a> `00afde14` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afde18"></a> `00afde18` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afde1c"></a> `00afde1c` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afde20"></a> `00afde20` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afde24"></a> `00afde24` | `89 79 89 52` | mov w9,#0x4bcc | `FALL_THROUGH`
<a id="insn-00afde28"></a> `00afde28` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afde2c"></a> `00afde2c` | `0a 69 69 b8` | ldr w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afde30"></a> `00afde30` | `4a 01 13 0b` | add w10,w10,w19 | `FALL_THROUGH`
<a id="insn-00afde34"></a> `00afde34` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afde38"></a> `00afde38` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afde3c"></a> `00afde3c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afde40"></a> `00afde40` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afde44"></a> `00afde44` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afddf4`](#insn-00afddf4) 範囲 `[['00afddf4', '00afddfb']]`
  - `FALL_THROUGH` [`00afddf8`](#insn-00afddf8) → [`00afddfc`](#insn-00afddfc)
- ブロック [`00afddfc`](#insn-00afddfc) 範囲 `[['00afddfc', '00afde33']]`
  - `FALL_THROUGH` [`00afde30`](#insn-00afde30) → [`00afde34`](#insn-00afde34)
- ブロック [`00afde34`](#insn-00afde34) 範囲 `[['00afde34', '00afde3b']]`
  - `FALL_THROUGH` [`00afde38`](#insn-00afde38) → [`00afde3c`](#insn-00afde3c)
- ブロック [`00afde3c`](#insn-00afde3c) 範囲 `[['00afde3c', '00afde47']]`

## 命令位置別の参照

- [`00afddf4`](#insn-00afddf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afddf8`](#insn-00afddf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afddfc`](#insn-00afddfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afde10`](#insn-00afde10) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afde38`](#insn-00afde38) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afde3c`](#insn-00afde3c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afde40`](#insn-00afde40) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afddf4`](#insn-00afddf4)

~~~json
{
  "source": "00afddf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afddf8`](#insn-00afddf8)

~~~json
{
  "source": "00afddf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afddfc`](#insn-00afddfc)

~~~json
{
  "source": "00afddfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afde10`](#insn-00afde10)

~~~json
{
  "source": "00afde10",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afde38`](#insn-00afde38)

~~~json
{
  "source": "00afde38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afde3c`](#insn-00afde3c)

~~~json
{
  "source": "00afde3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afde40`](#insn-00afde40)

~~~json
{
  "source": "00afde40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
