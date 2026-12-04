# 00afcd7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afcaf8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afc/00afcaf8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-7decf9db0c99ebd38d17b7800c39df98)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afcd7c",
  "name": "FUN_00afcd7c",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3fa087159deb01c68e9ef5921d5f0cadf760cc4f5b92f7f883da88ddcdcc0002",
  "source_text_sha256": "3fa087159deb01c68e9ef5921d5f0cadf760cc4f5b92f7f883da88ddcdcc0002",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afcd7c",
        "00afcdcf"
      ]
    ],
    "bytes_sha256": "c68dd95a63038816bc38923dbd31363f7fa59941308d8eb939a49cafa6a841e1",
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

## 疑似コード / UTF-8 442 bytes

~~~c

void FUN_00afcd7c(int param_1,int param_2,int param_3)

{
  long lVar1;
  
                    /* try { // try from 00afcd90 to 00bfcd9b has its CatchHandler @ 00afdde0 */
  lVar1 = FUN_00852654();
                    /* try { // try from 00afcd9c to 00bfcf13 has its CatchHandler @ 00afc7b4 */
  lVar1 = lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec;
  *(int *)(lVar1 + 0x849bc) = *(int *)(lVar1 + 0x849bc) + param_3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afcd7c"></a> `00afcd7c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afcd80"></a> `00afcd80` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcd84"></a> `00afcd84` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afcd88"></a> `00afcd88` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afcd8c"></a> `00afcd8c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afcd90"></a> `00afcd90` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afcd94"></a> `00afcd94` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afcd98"></a> `00afcd98` | `2f 56 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afcd9c"></a> `00afcd9c` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afcda0"></a> `00afcda0` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afcda4"></a> `00afcda4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcda8"></a> `00afcda8` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afcdac"></a> `00afcdac` | `89 37 89 52` | mov w9,#0x49bc | `FALL_THROUGH`
<a id="insn-00afcdb0"></a> `00afcdb0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afcdb4"></a> `00afcdb4` | `0a 69 69 b8` | ldr w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcdb8"></a> `00afcdb8` | `4a 01 13 0b` | add w10,w10,w19 | `FALL_THROUGH`
<a id="insn-00afcdbc"></a> `00afcdbc` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcdc0"></a> `00afcdc0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afcdc4"></a> `00afcdc4` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcdc8"></a> `00afcdc8` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afcdcc"></a> `00afcdcc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afcd7c`](#insn-00afcd7c) 範囲 `[['00afcd7c', '00afcd8f']]`
  - `FALL_THROUGH` [`00afcd8c`](#insn-00afcd8c) → [`00afcd90`](#insn-00afcd90)
- ブロック [`00afcd90`](#insn-00afcd90) 範囲 `[['00afcd90', '00afcd9b']]`
  - `FALL_THROUGH` [`00afcd98`](#insn-00afcd98) → [`00afcd9c`](#insn-00afcd9c)
- ブロック [`00afcd9c`](#insn-00afcd9c) 範囲 `[['00afcd9c', '00afcdcf']]`

## 命令位置別の参照

- [`00afcd7c`](#insn-00afcd7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd80`](#insn-00afcd80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd84`](#insn-00afcd84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd98`](#insn-00afcd98) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afcdc0`](#insn-00afcdc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcdc4`](#insn-00afcdc4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcdc8`](#insn-00afcdc8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afcd7c`](#insn-00afcd7c)

~~~json
{
  "source": "00afcd7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd80`](#insn-00afcd80)

~~~json
{
  "source": "00afcd80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd84`](#insn-00afcd84)

~~~json
{
  "source": "00afcd84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd98`](#insn-00afcd98)

~~~json
{
  "source": "00afcd98",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afcdc0`](#insn-00afcdc0)

~~~json
{
  "source": "00afcdc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcdc4`](#insn-00afcdc4)

~~~json
{
  "source": "00afcdc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcdc8`](#insn-00afcdc8)

~~~json
{
  "source": "00afcdc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
