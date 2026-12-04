# 007fdbdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007fda9c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fd/007fda9c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0041.md#compare-9b4eba4145303e20ad74459077773fc9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fdbdc",
  "name": "FUN_007fdbdc",
  "size": 188,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "47286285d9b4b24c443cbe84e32bab20c5a382aec283938df65c9020ea5163f8",
  "source_text_sha256": "47286285d9b4b24c443cbe84e32bab20c5a382aec283938df65c9020ea5163f8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fdbdc",
        "007fdc97"
      ]
    ],
    "bytes_sha256": "228892f6c4d602b4f27576721c98ccea050233a55fb3602ec4fc14546c566b6c",
    "instruction_count": 47,
    "instruction_bytes": 188,
    "body_bytes": 188,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [00852654](../00852/00852654.md)
- [008b8284](../008b8/008b8284.md)
- [008b8d34](../008b8/008b8d34.md)
- [008ba4e4](../008ba/008ba4e4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 797 bytes

~~~c

void FUN_007fdbdc(long param_1,undefined8 *param_2,int *param_3,int *param_4)

{
  undefined8 uVar1;
  long lVar2;
  long lVar3;
  undefined8 uVar4;
  
  lVar3 = *(long *)(param_1 + 8);
  if ((*param_3 == 2) && (*param_4 == 0)) {
    uVar4 = *param_2;
    uVar1 = FUN_0047b064();
    FUN_0047d144(uVar1,0xb,0);
    FUN_008ba4e4(uVar4);
    return;
  }
  if ((*param_3 == 5) && (*param_4 == 0)) {
    *(undefined4 *)(lVar3 + 0x3398) = 1;
    *(undefined1 *)((long)&fde_table_entry_00332a30.initial_loc + lVar3 + 1) = 1;
    uVar1 = FUN_008b8d34(lVar3 + 0x2f38,7);
    FUN_008b8284(uVar1,0);
    lVar2 = FUN_00852654();
    lVar2 = FUN_008b8d34(lVar2 + 0x2f38,5);
    if (lVar2 != 0) {
      uVar1 = FUN_008b8d34(lVar3 + 0x2f38,5);
      FUN_008b8284(uVar1,0);
      return;
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fdbdc"></a> `007fdbdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-007fdbe0"></a> `007fdbe0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fdbe4"></a> `007fdbe4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007fdbe8"></a> `007fdbe8` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-007fdbec"></a> `007fdbec` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-007fdbf0"></a> `007fdbf0` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007fdbf4"></a> `007fdbf4` | `3f 09 00 71` | cmp w9,#0x2 | `FALL_THROUGH`
<a id="insn-007fdbf8"></a> `007fdbf8` | `61 01 00 54` | b.ne 0x007fdc24 | `CONDITIONAL_JUMP`
<a id="insn-007fdbfc"></a> `007fdbfc` | `48 01 00 35` | cbnz w8,0x007fdc24 | `CONDITIONAL_JUMP`
<a id="insn-007fdc00"></a> `007fdc00` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-007fdc04"></a> `007fdc04` | `18 f5 f1 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc08"></a> `007fdc08` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-007fdc0c"></a> `007fdc0c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-007fdc10"></a> `007fdc10` | `4d fd f1 97` | bl 0x0047d144 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc14"></a> `007fdc14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007fdc18"></a> `007fdc18` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fdc1c"></a> `007fdc1c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007fdc20"></a> `007fdc20` | `31 f2 02 14` | b 0x008ba4e4 | `CALL_TERMINATOR`
<a id="insn-007fdc24"></a> `007fdc24` | `3f 15 00 71` | cmp w9,#0x5 | `FALL_THROUGH`
<a id="insn-007fdc28"></a> `007fdc28` | `21 03 00 54` | b.ne 0x007fdc8c | `CONDITIONAL_JUMP`
<a id="insn-007fdc2c"></a> `007fdc2c` | `08 03 00 35` | cbnz w8,0x007fdc8c | `CONDITIONAL_JUMP`
<a id="insn-007fdc30"></a> `007fdc30` | `29 46 85 52` | mov w9,#0x2a31 | `FALL_THROUGH`
<a id="insn-007fdc34"></a> `007fdc34` | `14 e7 85 52` | mov w20,#0x2f38 | `FALL_THROUGH`
<a id="insn-007fdc38"></a> `007fdc38` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-007fdc3c"></a> `007fdc3c` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-007fdc40"></a> `007fdc40` | `60 02 14 8b` | add x0,x19,x20 | `FALL_THROUGH`
<a id="insn-007fdc44"></a> `007fdc44` | `e1 00 80 52` | mov w1,#0x7 | `FALL_THROUGH`
<a id="insn-007fdc48"></a> `007fdc48` | `68 9a 33 b9` | str w8,[x19, #0x3398] | `FALL_THROUGH`
<a id="insn-007fdc4c"></a> `007fdc4c` | `68 6a 29 38` | strb w8,[x19, x9, LSL ] | `FALL_THROUGH`
<a id="insn-007fdc50"></a> `007fdc50` | `39 ec 02 94` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc54"></a> `007fdc54` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-007fdc58"></a> `007fdc58` | `8b e9 02 94` | bl 0x008b8284 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc5c"></a> `007fdc5c` | `7e 52 01 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc60"></a> `007fdc60` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-007fdc64"></a> `007fdc64` | `a1 00 80 52` | mov w1,#0x5 | `FALL_THROUGH`
<a id="insn-007fdc68"></a> `007fdc68` | `33 ec 02 94` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc6c"></a> `007fdc6c` | `00 01 00 b4` | cbz x0,0x007fdc8c | `CONDITIONAL_JUMP`
<a id="insn-007fdc70"></a> `007fdc70` | `60 02 14 8b` | add x0,x19,x20 | `FALL_THROUGH`
<a id="insn-007fdc74"></a> `007fdc74` | `a1 00 80 52` | mov w1,#0x5 | `FALL_THROUGH`
<a id="insn-007fdc78"></a> `007fdc78` | `2f ec 02 94` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-007fdc7c"></a> `007fdc7c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-007fdc80"></a> `007fdc80` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fdc84"></a> `007fdc84` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007fdc88"></a> `007fdc88` | `7f e9 02 14` | b 0x008b8284 | `CALL_TERMINATOR`
<a id="insn-007fdc8c"></a> `007fdc8c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fdc90"></a> `007fdc90` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007fdc94"></a> `007fdc94` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fdbdc`](#insn-007fdbdc) 範囲 `[['007fdbdc', '007fdbfb']]`
  - `CONDITIONAL_JUMP` [`007fdbf8`](#insn-007fdbf8) → [`007fdc24`](#insn-007fdc24)
  - `FALL_THROUGH` [`007fdbf8`](#insn-007fdbf8) → [`007fdbfc`](#insn-007fdbfc)
- ブロック [`007fdbfc`](#insn-007fdbfc) 範囲 `[['007fdbfc', '007fdbff']]`
  - `CONDITIONAL_JUMP` [`007fdbfc`](#insn-007fdbfc) → [`007fdc24`](#insn-007fdc24)
  - `FALL_THROUGH` [`007fdbfc`](#insn-007fdbfc) → [`007fdc00`](#insn-007fdc00)
- ブロック [`007fdc00`](#insn-007fdc00) 範囲 `[['007fdc00', '007fdc23']]`
- ブロック [`007fdc24`](#insn-007fdc24) 範囲 `[['007fdc24', '007fdc2b']]`
  - `CONDITIONAL_JUMP` [`007fdc28`](#insn-007fdc28) → [`007fdc8c`](#insn-007fdc8c)
  - `FALL_THROUGH` [`007fdc28`](#insn-007fdc28) → [`007fdc2c`](#insn-007fdc2c)
- ブロック [`007fdc2c`](#insn-007fdc2c) 範囲 `[['007fdc2c', '007fdc2f']]`
  - `CONDITIONAL_JUMP` [`007fdc2c`](#insn-007fdc2c) → [`007fdc8c`](#insn-007fdc8c)
  - `FALL_THROUGH` [`007fdc2c`](#insn-007fdc2c) → [`007fdc30`](#insn-007fdc30)
- ブロック [`007fdc30`](#insn-007fdc30) 範囲 `[['007fdc30', '007fdc6f']]`
  - `CONDITIONAL_JUMP` [`007fdc6c`](#insn-007fdc6c) → [`007fdc8c`](#insn-007fdc8c)
  - `FALL_THROUGH` [`007fdc6c`](#insn-007fdc6c) → [`007fdc70`](#insn-007fdc70)
- ブロック [`007fdc70`](#insn-007fdc70) 範囲 `[['007fdc70', '007fdc8b']]`
- ブロック [`007fdc8c`](#insn-007fdc8c) 範囲 `[['007fdc8c', '007fdc97']]`

## 命令位置別の参照

- [`007fdbdc`](#insn-007fdbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdbe0`](#insn-007fdbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdbf8`](#insn-007fdbf8) → [`007fdc24`](#insn-007fdc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdbfc`](#insn-007fdbfc) → [`007fdc24`](#insn-007fdc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc04`](#insn-007fdc04) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`007fdc10`](#insn-007fdc10) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`007fdc18`](#insn-007fdc18) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc1c`](#insn-007fdc1c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc20`](#insn-007fdc20) → [`008ba4e4`](../008ba/008ba4e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba4e4` · 推定シンボル `None` · 推定型 `None`
- [`007fdc28`](#insn-007fdc28) → [`007fdc8c`](#insn-007fdc8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc2c`](#insn-007fdc2c) → [`007fdc8c`](#insn-007fdc8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc4c`](#insn-007fdc4c) → `00332a31`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`007fdc50`](#insn-007fdc50) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`007fdc58`](#insn-007fdc58) → [`008b8284`](../008b8/008b8284.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8284` · 推定シンボル `None` · 推定型 `None`
- [`007fdc5c`](#insn-007fdc5c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`007fdc68`](#insn-007fdc68) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`007fdc6c`](#insn-007fdc6c) → [`007fdc8c`](#insn-007fdc8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc78`](#insn-007fdc78) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`007fdc80`](#insn-007fdc80) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc84`](#insn-007fdc84) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc88`](#insn-007fdc88) → [`008b8284`](../008b8/008b8284.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8284` · 推定シンボル `None` · 推定型 `None`
- [`007fdc8c`](#insn-007fdc8c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fdc90`](#insn-007fdc90) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fdbdc`](#insn-007fdbdc)

~~~json
{
  "source": "007fdbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdbe0`](#insn-007fdbe0)

~~~json
{
  "source": "007fdbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdbf8`](#insn-007fdbf8)

~~~json
{
  "source": "007fdbf8",
  "target": "007fdc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdbfc`](#insn-007fdbfc)

~~~json
{
  "source": "007fdbfc",
  "target": "007fdc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc04`](#insn-007fdc04)

~~~json
{
  "source": "007fdc04",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc10`](#insn-007fdc10)

~~~json
{
  "source": "007fdc10",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc18`](#insn-007fdc18)

~~~json
{
  "source": "007fdc18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc1c`](#insn-007fdc1c)

~~~json
{
  "source": "007fdc1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc20`](#insn-007fdc20)

~~~json
{
  "source": "007fdc20",
  "target": "008ba4e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc28`](#insn-007fdc28)

~~~json
{
  "source": "007fdc28",
  "target": "007fdc8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc2c`](#insn-007fdc2c)

~~~json
{
  "source": "007fdc2c",
  "target": "007fdc8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc4c`](#insn-007fdc4c)

~~~json
{
  "source": "007fdc4c",
  "target": "00332a31",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a30",
  "offset": 1,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "480a690050470900",
  "capture_start": "00332a30",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`007fdc50`](#insn-007fdc50)

~~~json
{
  "source": "007fdc50",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc58`](#insn-007fdc58)

~~~json
{
  "source": "007fdc58",
  "target": "008b8284",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc5c`](#insn-007fdc5c)

~~~json
{
  "source": "007fdc5c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc68`](#insn-007fdc68)

~~~json
{
  "source": "007fdc68",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc6c`](#insn-007fdc6c)

~~~json
{
  "source": "007fdc6c",
  "target": "007fdc8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc78`](#insn-007fdc78)

~~~json
{
  "source": "007fdc78",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc80`](#insn-007fdc80)

~~~json
{
  "source": "007fdc80",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc84`](#insn-007fdc84)

~~~json
{
  "source": "007fdc84",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc88`](#insn-007fdc88)

~~~json
{
  "source": "007fdc88",
  "target": "008b8284",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fdc8c`](#insn-007fdc8c)

~~~json
{
  "source": "007fdc8c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fdc90`](#insn-007fdc90)

~~~json
{
  "source": "007fdc90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
