# 00afdd1c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afda98`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afd/00afda98.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-378fc7fef132f02962370d64c2d9b6a9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afdd1c",
  "name": "FUN_00afdd1c",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6cc716243f52ef2d82ff1260bcdff848573a4367265dc037467e6538acb216e2",
  "source_text_sha256": "6cc716243f52ef2d82ff1260bcdff848573a4367265dc037467e6538acb216e2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afdd1c",
        "00afdd67"
      ]
    ],
    "bytes_sha256": "5e34ed2d35de5a2c188e2b6bf2ed101862eb9e51480b21d21e83e2792ec0fb70",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00700f0c](../00700/00700f0c.md)
- [007171a4](../00717/007171a4.md)
- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 652 bytes

~~~c

void FUN_00afdd1c(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afcac8 with catch @ 00afdd20 */
                    /* catch() { ... } // from try @ 00afc8a0 with catch @ 00afdd28 */
  lVar1 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afc890 with catch @ 00afdd40 */
  *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84bc8) = param_3;
                    /* catch() { ... } // from try @ 00afda60 with catch @ 00afdd58 */
                    /* catch() { ... } // from try @ 00afd8d4 with catch @ 00afdd5c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afdd1c"></a> `00afdd1c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afdd20"></a> `00afdd20` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdd24"></a> `00afdd24` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdd28"></a> `00afdd28` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdd2c"></a> `00afdd2c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afdd30"></a> `00afdd30` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afdd34"></a> `00afdd34` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afdd38"></a> `00afdd38` | `47 52 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afdd3c"></a> `00afdd3c` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afdd40"></a> `00afdd40` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afdd44"></a> `00afdd44` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afdd48"></a> `00afdd48` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afdd4c"></a> `00afdd4c` | `09 79 89 52` | mov w9,#0x4bc8 | `FALL_THROUGH`
<a id="insn-00afdd50"></a> `00afdd50` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afdd54"></a> `00afdd54` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdd58"></a> `00afdd58` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afdd5c"></a> `00afdd5c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdd60"></a> `00afdd60` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afdd64"></a> `00afdd64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afdd1c`](#insn-00afdd1c) 範囲 `[['00afdd1c', '00afdd1f']]`
  - `FALL_THROUGH` [`00afdd1c`](#insn-00afdd1c) → [`00afdd20`](#insn-00afdd20)
- ブロック [`00afdd20`](#insn-00afdd20) 範囲 `[['00afdd20', '00afdd27']]`
  - `FALL_THROUGH` [`00afdd24`](#insn-00afdd24) → [`00afdd28`](#insn-00afdd28)
- ブロック [`00afdd28`](#insn-00afdd28) 範囲 `[['00afdd28', '00afdd3f']]`
  - `FALL_THROUGH` [`00afdd3c`](#insn-00afdd3c) → [`00afdd40`](#insn-00afdd40)
- ブロック [`00afdd40`](#insn-00afdd40) 範囲 `[['00afdd40', '00afdd57']]`
  - `FALL_THROUGH` [`00afdd54`](#insn-00afdd54) → [`00afdd58`](#insn-00afdd58)
- ブロック [`00afdd58`](#insn-00afdd58) 範囲 `[['00afdd58', '00afdd5b']]`
  - `FALL_THROUGH` [`00afdd58`](#insn-00afdd58) → [`00afdd5c`](#insn-00afdd5c)
- ブロック [`00afdd5c`](#insn-00afdd5c) 範囲 `[['00afdd5c', '00afdd67']]`

## 命令位置別の参照

- [`00afdd1c`](#insn-00afdd1c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd20`](#insn-00afdd20) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd24`](#insn-00afdd24) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd38`](#insn-00afdd38) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afdd58`](#insn-00afdd58) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd5c`](#insn-00afdd5c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdd60`](#insn-00afdd60) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afdd1c`](#insn-00afdd1c)

~~~json
{
  "source": "00afdd1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd20`](#insn-00afdd20)

~~~json
{
  "source": "00afdd20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd24`](#insn-00afdd24)

~~~json
{
  "source": "00afdd24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd38`](#insn-00afdd38)

~~~json
{
  "source": "00afdd38",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afdd58`](#insn-00afdd58)

~~~json
{
  "source": "00afdd58",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd5c`](#insn-00afdd5c)

~~~json
{
  "source": "00afdd5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdd60`](#insn-00afdd60)

~~~json
{
  "source": "00afdd60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
