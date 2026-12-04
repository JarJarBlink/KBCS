# 00afea7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afe7f8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afe/00afe7f8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0035.md#compare-4a58b7dbb02b97181c6883b7e262dd62)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afea7c",
  "name": "FUN_00afea7c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "63e952ff172c9ad899874526d88dd5272c4f89daba122f531cab2eb4bd356a6f",
  "source_text_sha256": "63e952ff172c9ad899874526d88dd5272c4f89daba122f531cab2eb4bd356a6f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afea7c",
        "00afeaeb"
      ]
    ],
    "bytes_sha256": "2f77fd27c42b73a465d1ca2840af2fbce460f6474af396b31588c76112a6e870",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007171a4](../00717/007171a4.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afea7c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00852654();
  uVar3 = FUN_005e7820(lVar2 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00852654();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a90) != 0;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afea7c"></a> `00afea7c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afea80"></a> `00afea80` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afea84"></a> `00afea84` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afea88"></a> `00afea88` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afea8c"></a> `00afea8c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afea90"></a> `00afea90` | `f1 4e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afea94"></a> `00afea94` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afea98"></a> `00afea98` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afea9c"></a> `00afea9c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeaa0"></a> `00afeaa0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afeaa4"></a> `00afeaa4` | `5f a3 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afeaa8"></a> `00afeaa8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afeadc | `CONDITIONAL_JUMP`
<a id="insn-00afeaac"></a> `00afeaac` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afeab0"></a> `00afeab0` | `e9 4e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afeab4"></a> `00afeab4` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afeab8"></a> `00afeab8` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afeabc"></a> `00afeabc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeac0"></a> `00afeac0` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afeac4"></a> `00afeac4` | `09 52 89 52` | mov w9,#0x4a90 | `FALL_THROUGH`
<a id="insn-00afeac8"></a> `00afeac8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afeacc"></a> `00afeacc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afead0"></a> `00afead0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afead4"></a> `00afead4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afead8"></a> `00afead8` | `02 00 00 14` | b 0x00afeae0 | `UNCONDITIONAL_JUMP`
<a id="insn-00afeadc"></a> `00afeadc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afeae0"></a> `00afeae0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afeae4"></a> `00afeae4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afeae8"></a> `00afeae8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afea7c`](#insn-00afea7c) 範囲 `[['00afea7c', '00afeaab']]`
  - `CONDITIONAL_JUMP` [`00afeaa8`](#insn-00afeaa8) → [`00afeadc`](#insn-00afeadc)
  - `FALL_THROUGH` [`00afeaa8`](#insn-00afeaa8) → [`00afeaac`](#insn-00afeaac)
- ブロック [`00afeaac`](#insn-00afeaac) 範囲 `[['00afeaac', '00afeadb']]`
  - `UNCONDITIONAL_JUMP` [`00afead8`](#insn-00afead8) → [`00afeae0`](#insn-00afeae0)
- ブロック [`00afeadc`](#insn-00afeadc) 範囲 `[['00afeadc', '00afeadf']]`
  - `FALL_THROUGH` [`00afeadc`](#insn-00afeadc) → [`00afeae0`](#insn-00afeae0)
- ブロック [`00afeae0`](#insn-00afeae0) 範囲 `[['00afeae0', '00afeaeb']]`

## 命令位置別の参照

- [`00afea7c`](#insn-00afea7c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea80`](#insn-00afea80) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea90`](#insn-00afea90) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afeaa4`](#insn-00afeaa4) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afeaa8`](#insn-00afeaa8) → [`00afeadc`](#insn-00afeadc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeab0`](#insn-00afeab0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afead8`](#insn-00afead8) → [`00afeae0`](#insn-00afeae0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeae0`](#insn-00afeae0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeae4`](#insn-00afeae4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afea7c`](#insn-00afea7c)

~~~json
{
  "source": "00afea7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea80`](#insn-00afea80)

~~~json
{
  "source": "00afea80",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea90`](#insn-00afea90)

~~~json
{
  "source": "00afea90",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeaa4`](#insn-00afeaa4)

~~~json
{
  "source": "00afeaa4",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeaa8`](#insn-00afeaa8)

~~~json
{
  "source": "00afeaa8",
  "target": "00afeadc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeab0`](#insn-00afeab0)

~~~json
{
  "source": "00afeab0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afead8`](#insn-00afead8)

~~~json
{
  "source": "00afead8",
  "target": "00afeae0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeae0`](#insn-00afeae0)

~~~json
{
  "source": "00afeae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeae4`](#insn-00afeae4)

~~~json
{
  "source": "00afeae4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
