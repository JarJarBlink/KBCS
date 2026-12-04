# 00afdcdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afda58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afd/00afda58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-26c1d987b435968f42af7e9eaa732d04)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afdcdc",
  "name": "FUN_00afdcdc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6b596ac1b0d57ce6be23f761e32e2de1f5de95c9dbe67499ddb75e6c56babc0e",
  "source_text_sha256": "6b596ac1b0d57ce6be23f761e32e2de1f5de95c9dbe67499ddb75e6c56babc0e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afdcdc",
        "00afdd1b"
      ]
    ],
    "bytes_sha256": "0be69600a87bfa1b3d061a19adb12998f84b92aeaf2db1d61ce940e9e1f74e47",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00700f0c](../00700/00700f0c.md)
- [007082f4](../00708/007082f4.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 539 bytes

~~~c

undefined4 FUN_00afdcdc(int param_1,int param_2)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afc96c with catch @ 00afdcdc */
                    /* catch() { ... } // from try @ 00afc8f8 with catch @ 00afdce0 */
                    /* catch() { ... } // from try @ 00afc8e8 with catch @ 00afdce4 */
                    /* catch() { ... } // from try @ 00afcb40 with catch @ 00afdce8 */
  lVar1 = FUN_00852654();
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84bc8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afdcdc"></a> `00afdcdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afdce0"></a> `00afdce0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdce4"></a> `00afdce4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdce8"></a> `00afdce8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afdcec"></a> `00afdcec` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afdcf0"></a> `00afdcf0` | `59 52 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afdcf4"></a> `00afdcf4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afdcf8"></a> `00afdcf8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afdcfc"></a> `00afdcfc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afdd00"></a> `00afdd00` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afdd04"></a> `00afdd04` | `09 79 89 52` | mov w9,#0x4bc8 | `FALL_THROUGH`
<a id="insn-00afdd08"></a> `00afdd08` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afdd0c"></a> `00afdd0c` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdd10"></a> `00afdd10` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdd14"></a> `00afdd14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afdd18"></a> `00afdd18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afdcdc`](#insn-00afdcdc) 範囲 `[['00afdcdc', '00afdcdf']]`
  - `FALL_THROUGH` [`00afdcdc`](#insn-00afdcdc) → [`00afdce0`](#insn-00afdce0)
- ブロック [`00afdce0`](#insn-00afdce0) 範囲 `[['00afdce0', '00afdce3']]`
  - `FALL_THROUGH` [`00afdce0`](#insn-00afdce0) → [`00afdce4`](#insn-00afdce4)
- ブロック [`00afdce4`](#insn-00afdce4) 範囲 `[['00afdce4', '00afdce7']]`
  - `FALL_THROUGH` [`00afdce4`](#insn-00afdce4) → [`00afdce8`](#insn-00afdce8)
- ブロック [`00afdce8`](#insn-00afdce8) 範囲 `[['00afdce8', '00afdd1b']]`

## 命令位置別の参照

- [`00afdcdc`](#insn-00afdcdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdce0`](#insn-00afdce0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdcf0`](#insn-00afdcf0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afdd10`](#insn-00afdd10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd14`](#insn-00afdd14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afdcdc`](#insn-00afdcdc)

~~~json
{
  "source": "00afdcdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdce0`](#insn-00afdce0)

~~~json
{
  "source": "00afdce0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdcf0`](#insn-00afdcf0)

~~~json
{
  "source": "00afdcf0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afdd10`](#insn-00afdd10)

~~~json
{
  "source": "00afdd10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd14`](#insn-00afdd14)

~~~json
{
  "source": "00afdd14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
