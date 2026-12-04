# 00afbb7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afb8f8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afb8f8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-d484d65e9e94474dc504c4f816d7130c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbb7c",
  "name": "FUN_00afbb7c",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "816309985aec70d4f5aa9f016c292373db0ab6956e92cfd71677b6d02609a179",
  "source_text_sha256": "816309985aec70d4f5aa9f016c292373db0ab6956e92cfd71677b6d02609a179",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbb7c",
        "00afbbe7"
      ]
    ],
    "bytes_sha256": "76212f0ae4eb9d1040e655fcdbd7a780a4e0dd0a342fe4d4e36b5b593cb212cd",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 453 bytes

~~~c

void FUN_00afbb7c(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  ulong uVar2;
  
                    /* try { // try from 00afbb88 to 00bfbc07 has its CatchHandler @ 00afb248 */
  lVar1 = FUN_00852654();
  uVar2 = FUN_005e7820(lVar1 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar2 & 1) != 0) {
    lVar1 = FUN_00852654();
    *(undefined4 *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84c30) = param_3;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbb7c"></a> `00afbb7c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbb80"></a> `00afbb80` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbb84"></a> `00afbb84` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbb88"></a> `00afbb88` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbb8c"></a> `00afbb8c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afbb90"></a> `00afbb90` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afbb94"></a> `00afbb94` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afbb98"></a> `00afbb98` | `af 5a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afbb9c"></a> `00afbb9c` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afbba0"></a> `00afbba0` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afbba4"></a> `00afbba4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbba8"></a> `00afbba8` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afbbac"></a> `00afbbac` | `1d af eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afbbb0"></a> `00afbbb0` | `40 01 00 36` | tbz w0,#0x0,0x00afbbd8 | `CONDITIONAL_JUMP`
<a id="insn-00afbbb4"></a> `00afbbb4` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afbbb8"></a> `00afbbb8` | `a7 5a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afbbbc"></a> `00afbbbc` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afbbc0"></a> `00afbbc0` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afbbc4"></a> `00afbbc4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbbc8"></a> `00afbbc8` | `88 22 29 9b` | smaddl x8,w20,w9,x8 | `FALL_THROUGH`
<a id="insn-00afbbcc"></a> `00afbbcc` | `09 86 89 52` | mov w9,#0x4c30 | `FALL_THROUGH`
<a id="insn-00afbbd0"></a> `00afbbd0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbbd4"></a> `00afbbd4` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbbd8"></a> `00afbbd8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbbdc"></a> `00afbbdc` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbbe0"></a> `00afbbe0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afbbe4"></a> `00afbbe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbb7c`](#insn-00afbb7c) 範囲 `[['00afbb7c', '00afbb87']]`
  - `FALL_THROUGH` [`00afbb84`](#insn-00afbb84) → [`00afbb88`](#insn-00afbb88)
- ブロック [`00afbb88`](#insn-00afbb88) 範囲 `[['00afbb88', '00afbbb3']]`
  - `CONDITIONAL_JUMP` [`00afbbb0`](#insn-00afbbb0) → [`00afbbd8`](#insn-00afbbd8)
  - `FALL_THROUGH` [`00afbbb0`](#insn-00afbbb0) → [`00afbbb4`](#insn-00afbbb4)
- ブロック [`00afbbb4`](#insn-00afbbb4) 範囲 `[['00afbbb4', '00afbbd7']]`
  - `FALL_THROUGH` [`00afbbd4`](#insn-00afbbd4) → [`00afbbd8`](#insn-00afbbd8)
- ブロック [`00afbbd8`](#insn-00afbbd8) 範囲 `[['00afbbd8', '00afbbe7']]`

## 命令位置別の参照

- [`00afbb7c`](#insn-00afbb7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbb80`](#insn-00afbb80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbb84`](#insn-00afbb84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbb98`](#insn-00afbb98) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afbbac`](#insn-00afbbac) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afbbb0`](#insn-00afbbb0) → [`00afbbd8`](#insn-00afbbd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbbb8`](#insn-00afbbb8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afbbd8`](#insn-00afbbd8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbbdc`](#insn-00afbbdc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbbe0`](#insn-00afbbe0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbb7c`](#insn-00afbb7c)

~~~json
{
  "source": "00afbb7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbb80`](#insn-00afbb80)

~~~json
{
  "source": "00afbb80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbb84`](#insn-00afbb84)

~~~json
{
  "source": "00afbb84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbb98`](#insn-00afbb98)

~~~json
{
  "source": "00afbb98",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbbac`](#insn-00afbbac)

~~~json
{
  "source": "00afbbac",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbbb0`](#insn-00afbbb0)

~~~json
{
  "source": "00afbbb0",
  "target": "00afbbd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbbb8`](#insn-00afbbb8)

~~~json
{
  "source": "00afbbb8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbbd8`](#insn-00afbbd8)

~~~json
{
  "source": "00afbbd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbbdc`](#insn-00afbbdc)

~~~json
{
  "source": "00afbbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbbe0`](#insn-00afbbe0)

~~~json
{
  "source": "00afbbe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
