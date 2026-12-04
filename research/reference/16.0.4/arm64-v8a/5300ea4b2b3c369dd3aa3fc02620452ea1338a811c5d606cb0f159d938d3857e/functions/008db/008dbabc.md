# 008dbabc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008db754`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008db/008db754.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0027.md#compare-4c04893be6383d3554789e2d1e529e72)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008dbabc",
  "name": "FUN_008dbabc",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6636ce71a8fec684e7becf133a867a2b1ef5246b8177449992822828a3a3f00e",
  "source_text_sha256": "6636ce71a8fec684e7becf133a867a2b1ef5246b8177449992822828a3a3f00e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008dbabc",
        "008dbb0b"
      ]
    ],
    "bytes_sha256": "8d67edabb7c409c34f43a653ecae874b7e9fc95fb2c69579aace2ac23099da6a",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [008d67f4](../008d6/008d67f4.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 406 bytes

~~~c

void FUN_008dbabc(void *param_1)

{
  long *plVar1;
  long *plVar2;
  long lVar3;
  
  plVar1 = *(long **)((long)param_1 + 0x40);
  plVar2 = (long *)((long)param_1 + 0x20);
  if (plVar1 == plVar2) {
    lVar3 = 0x20;
  }
  else {
    if (plVar1 == (long *)0x0) goto LAB_008dbafc;
    lVar3 = 0x28;
    plVar2 = plVar1;
  }
  (**(code **)(*plVar2 + lVar3))();
LAB_008dbafc:
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008dbabc"></a> `008dbabc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-008dbac0"></a> `008dbac0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008dbac4"></a> `008dbac4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008dbac8"></a> `008dbac8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008dbacc"></a> `008dbacc` | `00 20 40 f9` | ldr x0,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-008dbad0"></a> `008dbad0` | `69 82 00 91` | add x9,x19,#0x20 | `FALL_THROUGH`
<a id="insn-008dbad4"></a> `008dbad4` | `1f 00 09 eb` | cmp x0,x9 | `FALL_THROUGH`
<a id="insn-008dbad8"></a> `008dbad8` | `80 00 00 54` | b.eq 0x008dbae8 | `CONDITIONAL_JUMP`
<a id="insn-008dbadc"></a> `008dbadc` | `00 01 00 b4` | cbz x0,0x008dbafc | `CONDITIONAL_JUMP`
<a id="insn-008dbae0"></a> `008dbae0` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-008dbae4"></a> `008dbae4` | `03 00 00 14` | b 0x008dbaf0 | `UNCONDITIONAL_JUMP`
<a id="insn-008dbae8"></a> `008dbae8` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-008dbaec"></a> `008dbaec` | `e0 03 09 aa` | mov x0,x9 | `FALL_THROUGH`
<a id="insn-008dbaf0"></a> `008dbaf0` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-008dbaf4"></a> `008dbaf4` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-008dbaf8"></a> `008dbaf8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008dbafc"></a> `008dbafc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008dbb00"></a> `008dbb00` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008dbb04"></a> `008dbb04` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-008dbb08"></a> `008dbb08` | `b6 f5 0d 14` | b 0x00c591e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008dbabc`](#insn-008dbabc) 範囲 `[['008dbabc', '008dbadb']]`
  - `CONDITIONAL_JUMP` [`008dbad8`](#insn-008dbad8) → [`008dbae8`](#insn-008dbae8)
  - `FALL_THROUGH` [`008dbad8`](#insn-008dbad8) → [`008dbadc`](#insn-008dbadc)
- ブロック [`008dbadc`](#insn-008dbadc) 範囲 `[['008dbadc', '008dbadf']]`
  - `CONDITIONAL_JUMP` [`008dbadc`](#insn-008dbadc) → [`008dbafc`](#insn-008dbafc)
  - `FALL_THROUGH` [`008dbadc`](#insn-008dbadc) → [`008dbae0`](#insn-008dbae0)
- ブロック [`008dbae0`](#insn-008dbae0) 範囲 `[['008dbae0', '008dbae7']]`
  - `UNCONDITIONAL_JUMP` [`008dbae4`](#insn-008dbae4) → [`008dbaf0`](#insn-008dbaf0)
- ブロック [`008dbae8`](#insn-008dbae8) 範囲 `[['008dbae8', '008dbaef']]`
  - `FALL_THROUGH` [`008dbaec`](#insn-008dbaec) → [`008dbaf0`](#insn-008dbaf0)
- ブロック [`008dbaf0`](#insn-008dbaf0) 範囲 `[['008dbaf0', '008dbafb']]`
  - `FALL_THROUGH` [`008dbaf8`](#insn-008dbaf8) → [`008dbafc`](#insn-008dbafc)
- ブロック [`008dbafc`](#insn-008dbafc) 範囲 `[['008dbafc', '008dbb0b']]`

## 命令位置別の参照

- [`008dbabc`](#insn-008dbabc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbac0`](#insn-008dbac0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbad8`](#insn-008dbad8) → [`008dbae8`](#insn-008dbae8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbadc`](#insn-008dbadc) → [`008dbafc`](#insn-008dbafc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbae4`](#insn-008dbae4) → [`008dbaf0`](#insn-008dbaf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbb00`](#insn-008dbb00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbb04`](#insn-008dbb04) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008dbb08`](#insn-008dbb08) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008dbabc`](#insn-008dbabc)

~~~json
{
  "source": "008dbabc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbac0`](#insn-008dbac0)

~~~json
{
  "source": "008dbac0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbad8`](#insn-008dbad8)

~~~json
{
  "source": "008dbad8",
  "target": "008dbae8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbadc`](#insn-008dbadc)

~~~json
{
  "source": "008dbadc",
  "target": "008dbafc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbae4`](#insn-008dbae4)

~~~json
{
  "source": "008dbae4",
  "target": "008dbaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbb00`](#insn-008dbb00)

~~~json
{
  "source": "008dbb00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbb04`](#insn-008dbb04)

~~~json
{
  "source": "008dbb04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008dbb08`](#insn-008dbb08)

~~~json
{
  "source": "008dbb08",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
