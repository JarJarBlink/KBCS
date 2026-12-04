# 00afeaec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afe868`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afe/00afe868.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0035.md#compare-48c2baf8dca3206e960539de70b273a4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afeaec",
  "name": "FUN_00afeaec",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "228fbf564df1962882434ad3e1fb92bcf073aa1182396054016b5fe302fdeeea",
  "source_text_sha256": "228fbf564df1962882434ad3e1fb92bcf073aa1182396054016b5fe302fdeeea",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afeaec",
        "00afeb5b"
      ]
    ],
    "bytes_sha256": "04c298076190fc01c2270d3823191d57c50f1aedf187fba49b19df60eff2043a",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00700f0c](../00700/00700f0c.md)
- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 348 bytes

~~~c

void FUN_00afeaec(int param_1,int param_2,uint param_3)

{
  long lVar1;
  ulong uVar2;
  
  lVar1 = FUN_00852654();
  uVar2 = FUN_005e7820(lVar1 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar2 & 1) == 0) {
    lVar1 = FUN_00852654();
    *(uint *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a90) = param_3 & 1;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afeaec"></a> `00afeaec` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afeaf0"></a> `00afeaf0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afeaf4"></a> `00afeaf4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afeaf8"></a> `00afeaf8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afeafc"></a> `00afeafc` | `f4 03 02 2a` | mov w20,w2 | `FALL_THROUGH`
<a id="insn-00afeb00"></a> `00afeb00` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afeb04"></a> `00afeb04` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afeb08"></a> `00afeb08` | `d3 4e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afeb0c"></a> `00afeb0c` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afeb10"></a> `00afeb10` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afeb14"></a> `00afeb14` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeb18"></a> `00afeb18` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afeb1c"></a> `00afeb1c` | `41 a3 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afeb20"></a> `00afeb20` | `60 01 00 37` | tbnz w0,#0x0,0x00afeb4c | `CONDITIONAL_JUMP`
<a id="insn-00afeb24"></a> `00afeb24` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afeb28"></a> `00afeb28` | `94 02 00 12` | and w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00afeb2c"></a> `00afeb2c` | `ca 4e f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afeb30"></a> `00afeb30` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afeb34"></a> `00afeb34` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afeb38"></a> `00afeb38` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeb3c"></a> `00afeb3c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afeb40"></a> `00afeb40` | `09 52 89 52` | mov w9,#0x4a90 | `FALL_THROUGH`
<a id="insn-00afeb44"></a> `00afeb44` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afeb48"></a> `00afeb48` | `14 69 29 b8` | str w20,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afeb4c"></a> `00afeb4c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afeb50"></a> `00afeb50` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afeb54"></a> `00afeb54` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afeb58"></a> `00afeb58` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afeaec`](#insn-00afeaec) 範囲 `[['00afeaec', '00afeb23']]`
  - `CONDITIONAL_JUMP` [`00afeb20`](#insn-00afeb20) → [`00afeb4c`](#insn-00afeb4c)
  - `FALL_THROUGH` [`00afeb20`](#insn-00afeb20) → [`00afeb24`](#insn-00afeb24)
- ブロック [`00afeb24`](#insn-00afeb24) 範囲 `[['00afeb24', '00afeb4b']]`
  - `FALL_THROUGH` [`00afeb48`](#insn-00afeb48) → [`00afeb4c`](#insn-00afeb4c)
- ブロック [`00afeb4c`](#insn-00afeb4c) 範囲 `[['00afeb4c', '00afeb5b']]`

## 命令位置別の参照

- [`00afeaec`](#insn-00afeaec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeaf0`](#insn-00afeaf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeaf4`](#insn-00afeaf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeb08`](#insn-00afeb08) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afeb1c`](#insn-00afeb1c) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afeb20`](#insn-00afeb20) → [`00afeb4c`](#insn-00afeb4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeb2c`](#insn-00afeb2c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afeb4c`](#insn-00afeb4c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeb50`](#insn-00afeb50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeb54`](#insn-00afeb54) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afeaec`](#insn-00afeaec)

~~~json
{
  "source": "00afeaec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeaf0`](#insn-00afeaf0)

~~~json
{
  "source": "00afeaf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeaf4`](#insn-00afeaf4)

~~~json
{
  "source": "00afeaf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeb08`](#insn-00afeb08)

~~~json
{
  "source": "00afeb08",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeb1c`](#insn-00afeb1c)

~~~json
{
  "source": "00afeb1c",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeb20`](#insn-00afeb20)

~~~json
{
  "source": "00afeb20",
  "target": "00afeb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeb2c`](#insn-00afeb2c)

~~~json
{
  "source": "00afeb2c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeb4c`](#insn-00afeb4c)

~~~json
{
  "source": "00afeb4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeb50`](#insn-00afeb50)

~~~json
{
  "source": "00afeb50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeb54`](#insn-00afeb54)

~~~json
{
  "source": "00afeb54",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
