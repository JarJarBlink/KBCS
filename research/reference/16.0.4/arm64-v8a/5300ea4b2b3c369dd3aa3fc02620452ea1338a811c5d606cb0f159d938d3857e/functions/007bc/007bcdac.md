# 007bcdac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0049.md#review-c3942b6c7f5981d243cee3928384c5be)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007bcdac",
  "name": "FUN_007bcdac",
  "size": 152,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "38c8ba01bb92ce9a0654968276b6194175e564ff801c64affe6e0e3102a8dbea",
  "source_text_sha256": "38c8ba01bb92ce9a0654968276b6194175e564ff801c64affe6e0e3102a8dbea",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007bcdac",
        "007bce43"
      ]
    ],
    "bytes_sha256": "4a9b2382fb7ff0dc683ca45d8c5705f0447c94e432cf3631989fc186269327a5",
    "instruction_count": 38,
    "instruction_bytes": 152,
    "body_bytes": 152,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006bf170](../006bf/006bf170.md)
- [007beb40](../007be/007beb40.md)
- [007e01e4](../007e0/007e01e4.md)
- [008037b4](../00803/008037b4.md)
- [009353e0](../00935/009353e0.md)
- [009dac94](../009da/009dac94.md)
- [00a492b0](../00a49/00a492b0.md)
- [00aff720](../00aff/00aff720.md)
- [00b00940](../00b00/00b00940.md)

## 呼び出し先

- [008012c8](../00801/008012c8.md)
- [00803fdc](../00803/00803fdc.md)
- [008088f4](../00808/008088f4.md)
- [00852654](../00852/00852654.md)
- [00a670d4](../00a67/00a670d4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 547 bytes

~~~c

undefined8 FUN_007bcdac(long param_1)

{
  int iVar1;
  long lVar2;
  ulong uVar3;
  undefined8 uVar4;
  
  lVar2 = FUN_00852654();
  iVar1 = FUN_008012c8(*(undefined4 *)(BYTE_ARRAY_0038f271 + lVar2 + 0x13));
  if ((((iVar1 == -9) && (*(int *)(BYTE_ARRAY_00344435 + param_1 + 0xb) == 0x30)) &&
      (iVar1 = FUN_00803fdc(), iVar1 == 3)) &&
     ((uVar3 = FUN_008088f4(0xfffffff7,0x30,3,0), (uVar3 & 1) != 0 &&
      (iVar1 = FUN_00a670d4(0xfffffff8,0x45,0,0,0), iVar1 == 0)))) {
    uVar4 = 1;
  }
  else {
    uVar4 = 0;
  }
  return uVar4;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007bcdac"></a> `007bcdac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-007bcdb0"></a> `007bcdb0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007bcdb4"></a> `007bcdb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007bcdb8"></a> `007bcdb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007bcdbc"></a> `007bcdbc` | `26 56 02 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-007bcdc0"></a> `007bcdc0` | `88 50 9e 52` | mov w8,#0xf284 | `FALL_THROUGH`
<a id="insn-007bcdc4"></a> `007bcdc4` | `08 07 a0 72` | movk w8,#0x38, LSL #16 | `FALL_THROUGH`
<a id="insn-007bcdc8"></a> `007bcdc8` | `00 68 68 b8` | ldr w0,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007bcdcc"></a> `007bcdcc` | `3f 11 01 94` | bl 0x008012c8 | `UNCONDITIONAL_CALL`
<a id="insn-007bcdd0"></a> `007bcdd0` | `1f 24 00 31` | cmn w0,#0x9 | `FALL_THROUGH`
<a id="insn-007bcdd4"></a> `007bcdd4` | `c1 02 00 54` | b.ne 0x007bce2c | `CONDITIONAL_JUMP`
<a id="insn-007bcdd8"></a> `007bcdd8` | `08 88 88 52` | mov w8,#0x4440 | `FALL_THROUGH`
<a id="insn-007bcddc"></a> `007bcddc` | `88 06 a0 72` | movk w8,#0x34, LSL #16 | `FALL_THROUGH`
<a id="insn-007bcde0"></a> `007bcde0` | `68 6a 68 b8` | ldr w8,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007bcde4"></a> `007bcde4` | `1f c1 00 71` | cmp w8,#0x30 | `FALL_THROUGH`
<a id="insn-007bcde8"></a> `007bcde8` | `21 02 00 54` | b.ne 0x007bce2c | `CONDITIONAL_JUMP`
<a id="insn-007bcdec"></a> `007bcdec` | `7c 1c 01 94` | bl 0x00803fdc | `UNCONDITIONAL_CALL`
<a id="insn-007bcdf0"></a> `007bcdf0` | `1f 0c 00 71` | cmp w0,#0x3 | `FALL_THROUGH`
<a id="insn-007bcdf4"></a> `007bcdf4` | `c1 01 00 54` | b.ne 0x007bce2c | `CONDITIONAL_JUMP`
<a id="insn-007bcdf8"></a> `007bcdf8` | `00 01 80 12` | mov w0,#0xfffffff7 | `FALL_THROUGH`
<a id="insn-007bcdfc"></a> `007bcdfc` | `01 06 80 52` | mov w1,#0x30 | `FALL_THROUGH`
<a id="insn-007bce00"></a> `007bce00` | `62 00 80 52` | mov w2,#0x3 | `FALL_THROUGH`
<a id="insn-007bce04"></a> `007bce04` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-007bce08"></a> `007bce08` | `bb 2e 01 94` | bl 0x008088f4 | `UNCONDITIONAL_CALL`
<a id="insn-007bce0c"></a> `007bce0c` | `00 01 00 36` | tbz w0,#0x0,0x007bce2c | `CONDITIONAL_JUMP`
<a id="insn-007bce10"></a> `007bce10` | `e0 00 80 12` | mov w0,#0xfffffff8 | `FALL_THROUGH`
<a id="insn-007bce14"></a> `007bce14` | `a1 08 80 52` | mov w1,#0x45 | `FALL_THROUGH`
<a id="insn-007bce18"></a> `007bce18` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-007bce1c"></a> `007bce1c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-007bce20"></a> `007bce20` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-007bce24"></a> `007bce24` | `ac a8 0a 94` | bl 0x00a670d4 | `UNCONDITIONAL_CALL`
<a id="insn-007bce28"></a> `007bce28` | `a0 00 00 34` | cbz w0,0x007bce3c | `CONDITIONAL_JUMP`
<a id="insn-007bce2c"></a> `007bce2c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-007bce30"></a> `007bce30` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007bce34"></a> `007bce34` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007bce38"></a> `007bce38` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007bce3c"></a> `007bce3c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007bce40"></a> `007bce40` | `fc ff ff 17` | b 0x007bce30 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`007bcdac`](#insn-007bcdac) 範囲 `[['007bcdac', '007bcdd7']]`
  - `CONDITIONAL_JUMP` [`007bcdd4`](#insn-007bcdd4) → [`007bce2c`](#insn-007bce2c)
  - `FALL_THROUGH` [`007bcdd4`](#insn-007bcdd4) → [`007bcdd8`](#insn-007bcdd8)
- ブロック [`007bcdd8`](#insn-007bcdd8) 範囲 `[['007bcdd8', '007bcdeb']]`
  - `CONDITIONAL_JUMP` [`007bcde8`](#insn-007bcde8) → [`007bce2c`](#insn-007bce2c)
  - `FALL_THROUGH` [`007bcde8`](#insn-007bcde8) → [`007bcdec`](#insn-007bcdec)
- ブロック [`007bcdec`](#insn-007bcdec) 範囲 `[['007bcdec', '007bcdf7']]`
  - `CONDITIONAL_JUMP` [`007bcdf4`](#insn-007bcdf4) → [`007bce2c`](#insn-007bce2c)
  - `FALL_THROUGH` [`007bcdf4`](#insn-007bcdf4) → [`007bcdf8`](#insn-007bcdf8)
- ブロック [`007bcdf8`](#insn-007bcdf8) 範囲 `[['007bcdf8', '007bce0f']]`
  - `CONDITIONAL_JUMP` [`007bce0c`](#insn-007bce0c) → [`007bce2c`](#insn-007bce2c)
  - `FALL_THROUGH` [`007bce0c`](#insn-007bce0c) → [`007bce10`](#insn-007bce10)
- ブロック [`007bce10`](#insn-007bce10) 範囲 `[['007bce10', '007bce2b']]`
  - `CONDITIONAL_JUMP` [`007bce28`](#insn-007bce28) → [`007bce3c`](#insn-007bce3c)
  - `FALL_THROUGH` [`007bce28`](#insn-007bce28) → [`007bce2c`](#insn-007bce2c)
- ブロック [`007bce2c`](#insn-007bce2c) 範囲 `[['007bce2c', '007bce2f']]`
  - `FALL_THROUGH` [`007bce2c`](#insn-007bce2c) → [`007bce30`](#insn-007bce30)
- ブロック [`007bce30`](#insn-007bce30) 範囲 `[['007bce30', '007bce3b']]`
- ブロック [`007bce3c`](#insn-007bce3c) 範囲 `[['007bce3c', '007bce43']]`
  - `UNCONDITIONAL_JUMP` [`007bce40`](#insn-007bce40) → [`007bce30`](#insn-007bce30)

## 命令位置別の参照

- [`007bcdac`](#insn-007bcdac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bcdb0`](#insn-007bcdb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bcdbc`](#insn-007bcdbc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`007bcdc8`](#insn-007bcdc8) → `0038f284`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[79]`
- [`007bcdcc`](#insn-007bcdcc) → [`008012c8`](../00801/008012c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008012c8` · 推定シンボル `None` · 推定型 `None`
- [`007bcdd4`](#insn-007bcdd4) → [`007bce2c`](#insn-007bce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bcde0`](#insn-007bcde0) → `00344440`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[23]`
- [`007bcde8`](#insn-007bcde8) → [`007bce2c`](#insn-007bce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bcdec`](#insn-007bcdec) → [`00803fdc`](../00803/00803fdc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803fdc` · 推定シンボル `None` · 推定型 `None`
- [`007bcdf4`](#insn-007bcdf4) → [`007bce2c`](#insn-007bce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bce08`](#insn-007bce08) → [`008088f4`](../00808/008088f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008088f4` · 推定シンボル `None` · 推定型 `None`
- [`007bce0c`](#insn-007bce0c) → [`007bce2c`](#insn-007bce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bce24`](#insn-007bce24) → [`00a670d4`](../00a67/00a670d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a670d4` · 推定シンボル `None` · 推定型 `None`
- [`007bce28`](#insn-007bce28) → [`007bce3c`](#insn-007bce3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bce30`](#insn-007bce30) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bce34`](#insn-007bce34) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007bce40`](#insn-007bce40) → [`007bce30`](#insn-007bce30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007bcdac`](#insn-007bcdac)

~~~json
{
  "source": "007bcdac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bcdb0`](#insn-007bcdb0)

~~~json
{
  "source": "007bcdb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bcdbc`](#insn-007bcdbc)

~~~json
{
  "source": "007bcdbc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007bcdc8`](#insn-007bcdc8)

~~~json
{
  "source": "007bcdc8",
  "target": "0038f284",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0038f271",
  "offset": 19,
  "size": 79,
  "datatype": "byte[79]",
  "bytes": "440e60580c1d609302940495069608970a980c990e9a109b129c149e169d180a",
  "capture_start": "0038f271",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`007bcdcc`](#insn-007bcdcc)

~~~json
{
  "source": "007bcdcc",
  "target": "008012c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007bcdd4`](#insn-007bcdd4)

~~~json
{
  "source": "007bcdd4",
  "target": "007bce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bcde0`](#insn-007bcde0)

~~~json
{
  "source": "007bcde0",
  "target": "00344440",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00344435",
  "offset": 11,
  "size": 23,
  "datatype": "byte[23]",
  "bytes": "440e20480c1d2093049e069d085c0c1f20480e00d3dedd",
  "capture_start": "00344435",
  "capture_bytes": 23,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`007bcde8`](#insn-007bcde8)

~~~json
{
  "source": "007bcde8",
  "target": "007bce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bcdec`](#insn-007bcdec)

~~~json
{
  "source": "007bcdec",
  "target": "00803fdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007bcdf4`](#insn-007bcdf4)

~~~json
{
  "source": "007bcdf4",
  "target": "007bce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bce08`](#insn-007bce08)

~~~json
{
  "source": "007bce08",
  "target": "008088f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007bce0c`](#insn-007bce0c)

~~~json
{
  "source": "007bce0c",
  "target": "007bce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bce24`](#insn-007bce24)

~~~json
{
  "source": "007bce24",
  "target": "00a670d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007bce28`](#insn-007bce28)

~~~json
{
  "source": "007bce28",
  "target": "007bce3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bce30`](#insn-007bce30)

~~~json
{
  "source": "007bce30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bce34`](#insn-007bce34)

~~~json
{
  "source": "007bce34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007bce40`](#insn-007bce40)

~~~json
{
  "source": "007bce40",
  "target": "007bce30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
