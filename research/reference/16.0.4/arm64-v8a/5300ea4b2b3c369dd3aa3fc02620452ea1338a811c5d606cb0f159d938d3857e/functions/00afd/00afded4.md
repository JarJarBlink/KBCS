# 00afded4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afdc50`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afd/00afdc50.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-487d96ebe52ef0fc203504eca7603856)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afded4",
  "name": "FUN_00afded4",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5f8800cf5167f7bb7ef1fe98fed19706b3a303a4d28676dd4bcfaa623285706a",
  "source_text_sha256": "5f8800cf5167f7bb7ef1fe98fed19706b3a303a4d28676dd4bcfaa623285706a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afded4",
        "00afdf27"
      ]
    ],
    "bytes_sha256": "0559258cd73f56a4b6e9465a130a23e44dc40babfca0022850d26a766891f046",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007171a4](../00717/007171a4.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 938 bytes

~~~c

void FUN_00afded4(int param_1,int param_2,int param_3)

{
  long lVar1;
  
  lVar1 = FUN_00852654();
  lVar1 = lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec;
                    /* catch() { ... } // from try @ 00afd3cc with catch @ 00afdf10 */
                    /* catch() { ... } // from try @ 00afd39c with catch @ 00afdf14
                       catch() { ... } // from try @ 00afd478 with catch @ 00afdf14 */
  *(int *)(lVar1 + 0x84bd4) = *(int *)(lVar1 + 0x84bd4) + param_3;
                    /* catch() { ... } // from try @ 00afd258 with catch @ 00afdf18 */
                    /* catch() { ... } // from try @ 00afda84 with catch @ 00afdf1c */
                    /* catch() { ... } // from try @ 00afda48 with catch @ 00afdf20
                       catch() { ... } // from try @ 00afdb2c with catch @ 00afdf20 */
                    /* catch() { ... } // from try @ 00afd804 with catch @ 00afdf24 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afded4"></a> `00afded4` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afded8"></a> `00afded8` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdedc"></a> `00afdedc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdee0"></a> `00afdee0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdee4"></a> `00afdee4` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afdee8"></a> `00afdee8` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afdeec"></a> `00afdeec` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afdef0"></a> `00afdef0` | `d9 51 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afdef4"></a> `00afdef4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afdef8"></a> `00afdef8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afdefc"></a> `00afdefc` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afdf00"></a> `00afdf00` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afdf04"></a> `00afdf04` | `89 7a 89 52` | mov w9,#0x4bd4 | `FALL_THROUGH`
<a id="insn-00afdf08"></a> `00afdf08` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afdf0c"></a> `00afdf0c` | `0a 69 69 b8` | ldr w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdf10"></a> `00afdf10` | `4a 01 13 0b` | add w10,w10,w19 | `FALL_THROUGH`
<a id="insn-00afdf14"></a> `00afdf14` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdf18"></a> `00afdf18` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdf1c"></a> `00afdf1c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdf20"></a> `00afdf20` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afdf24"></a> `00afdf24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afded4`](#insn-00afded4) 範囲 `[['00afded4', '00afdf0f']]`
  - `FALL_THROUGH` [`00afdf0c`](#insn-00afdf0c) → [`00afdf10`](#insn-00afdf10)
- ブロック [`00afdf10`](#insn-00afdf10) 範囲 `[['00afdf10', '00afdf13']]`
  - `FALL_THROUGH` [`00afdf10`](#insn-00afdf10) → [`00afdf14`](#insn-00afdf14)
- ブロック [`00afdf14`](#insn-00afdf14) 範囲 `[['00afdf14', '00afdf17']]`
  - `FALL_THROUGH` [`00afdf14`](#insn-00afdf14) → [`00afdf18`](#insn-00afdf18)
- ブロック [`00afdf18`](#insn-00afdf18) 範囲 `[['00afdf18', '00afdf1b']]`
  - `FALL_THROUGH` [`00afdf18`](#insn-00afdf18) → [`00afdf1c`](#insn-00afdf1c)
- ブロック [`00afdf1c`](#insn-00afdf1c) 範囲 `[['00afdf1c', '00afdf1f']]`
  - `FALL_THROUGH` [`00afdf1c`](#insn-00afdf1c) → [`00afdf20`](#insn-00afdf20)
- ブロック [`00afdf20`](#insn-00afdf20) 範囲 `[['00afdf20', '00afdf23']]`
  - `FALL_THROUGH` [`00afdf20`](#insn-00afdf20) → [`00afdf24`](#insn-00afdf24)
- ブロック [`00afdf24`](#insn-00afdf24) 範囲 `[['00afdf24', '00afdf27']]`

## 命令位置別の参照

- [`00afded4`](#insn-00afded4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afded8`](#insn-00afded8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdedc`](#insn-00afdedc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdef0`](#insn-00afdef0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afdf18`](#insn-00afdf18) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdf1c`](#insn-00afdf1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdf20`](#insn-00afdf20) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afded4`](#insn-00afded4)

~~~json
{
  "source": "00afded4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afded8`](#insn-00afded8)

~~~json
{
  "source": "00afded8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdedc`](#insn-00afdedc)

~~~json
{
  "source": "00afdedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdef0`](#insn-00afdef0)

~~~json
{
  "source": "00afdef0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afdf18`](#insn-00afdf18)

~~~json
{
  "source": "00afdf18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdf1c`](#insn-00afdf1c)

~~~json
{
  "source": "00afdf1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdf20`](#insn-00afdf20)

~~~json
{
  "source": "00afdf20",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
