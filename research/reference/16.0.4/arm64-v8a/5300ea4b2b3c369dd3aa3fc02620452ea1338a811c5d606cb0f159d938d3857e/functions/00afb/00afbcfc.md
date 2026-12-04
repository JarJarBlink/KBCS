# 00afbcfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afba78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afba78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-9ae149f0c6b6f83dc249801e7055584f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbcfc",
  "name": "FUN_00afbcfc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8dfbd19aebfca066b64690f978763ffe70ef0a28514e21532460a18302499e5c",
  "source_text_sha256": "8dfbd19aebfca066b64690f978763ffe70ef0a28514e21532460a18302499e5c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbcfc",
        "00afbd47"
      ]
    ],
    "bytes_sha256": "c867661c67570a3d9b7117ebc2bf53fe1659c6b012713a6412d699526884aa8f",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 478 bytes

~~~c

void FUN_00afbcfc(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afb530 with catch @ 00afbd34 */
  *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84ca4) = param_3;
                    /* catch() { ... } // from try @ 00afb4a0 with catch @ 00afbd38 */
                    /* catch() { ... } // from try @ 00afbc30 with catch @ 00afbd40 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbcfc"></a> `00afbcfc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbd00"></a> `00afbd00` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbd04"></a> `00afbd04` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbd08"></a> `00afbd08` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbd0c"></a> `00afbd0c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afbd10"></a> `00afbd10` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afbd14"></a> `00afbd14` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afbd18"></a> `00afbd18` | `4f 5a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afbd1c"></a> `00afbd1c` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afbd20"></a> `00afbd20` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afbd24"></a> `00afbd24` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbd28"></a> `00afbd28` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afbd2c"></a> `00afbd2c` | `89 94 89 52` | mov w9,#0x4ca4 | `FALL_THROUGH`
<a id="insn-00afbd30"></a> `00afbd30` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbd34"></a> `00afbd34` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbd38"></a> `00afbd38` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbd3c"></a> `00afbd3c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbd40"></a> `00afbd40` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afbd44"></a> `00afbd44` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbcfc`](#insn-00afbcfc) 範囲 `[['00afbcfc', '00afbd33']]`
  - `FALL_THROUGH` [`00afbd30`](#insn-00afbd30) → [`00afbd34`](#insn-00afbd34)
- ブロック [`00afbd34`](#insn-00afbd34) 範囲 `[['00afbd34', '00afbd37']]`
  - `FALL_THROUGH` [`00afbd34`](#insn-00afbd34) → [`00afbd38`](#insn-00afbd38)
- ブロック [`00afbd38`](#insn-00afbd38) 範囲 `[['00afbd38', '00afbd3f']]`
  - `FALL_THROUGH` [`00afbd3c`](#insn-00afbd3c) → [`00afbd40`](#insn-00afbd40)
- ブロック [`00afbd40`](#insn-00afbd40) 範囲 `[['00afbd40', '00afbd47']]`

## 命令位置別の参照

- [`00afbcfc`](#insn-00afbcfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd00`](#insn-00afbd00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd04`](#insn-00afbd04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd18`](#insn-00afbd18) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afbd38`](#insn-00afbd38) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd3c`](#insn-00afbd3c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd40`](#insn-00afbd40) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbcfc`](#insn-00afbcfc)

~~~json
{
  "source": "00afbcfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd00`](#insn-00afbd00)

~~~json
{
  "source": "00afbd00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd04`](#insn-00afbd04)

~~~json
{
  "source": "00afbd04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd18`](#insn-00afbd18)

~~~json
{
  "source": "00afbd18",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbd38`](#insn-00afbd38)

~~~json
{
  "source": "00afbd38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd3c`](#insn-00afbd3c)

~~~json
{
  "source": "00afbd3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd40`](#insn-00afbd40)

~~~json
{
  "source": "00afbd40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
