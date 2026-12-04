# 004bbedc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004bbecc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bbecc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0007.md#compare-9133d381596d551ebcbd29c6a6e1eb46)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bbedc",
  "name": "FUN_004bbedc",
  "size": 188,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5d345d695f39557a26090fd863d339e452b73e8e01baa0ee023af6b7cbab80cf",
  "source_text_sha256": "5d345d695f39557a26090fd863d339e452b73e8e01baa0ee023af6b7cbab80cf",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bbedc",
        "004bbf93"
      ],
      [
        "004bbfe0",
        "004bbfe3"
      ]
    ],
    "bytes_sha256": "e856d1c13bd6aaf992363df8cef0294bff3c18753addae79cfd53d1ed6e11683",
    "instruction_count": 47,
    "instruction_bytes": 188,
    "body_bytes": 188,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [004b6a98](../004b6/004b6a98.md)
- [004b9c6c](../004b9/004b9c6c.md)
- [004ba808](../004ba/004ba808.md)
- [004de278](../004de/004de278.md)

## 呼び出し先

- [0043e148](../0043e/0043e148.md)
- [00c59210](../00c59/00c59210.md)
- [00c59220](../00c59/00c59220.md)
- [00c59240](../00c59/00c59240.md)
- [00c599a0](../00c59/00c599a0.md)

## 関連文字列（未確認候補）

~~~text
"bigint_divop divide by zero"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 972 bytes

~~~c

ulong FUN_004bbedc(long param_1,ulong param_2,uint param_3)

{
  ulong uVar1;
  long lVar2;
  undefined8 uVar3;
  undefined1 auStack_50 [24];
  long local_38;
  
  lVar2 = tpidr_el0;
  local_38 = *(long *)(lVar2 + 0x28);
  if (param_3 == 0) {
    uVar3 = __cxa_allocate_exception(0x20);
    FUN_0043e148(auStack_50,"bigint_divop divide by zero");
    _ZN5Botan16Invalid_ArgumentC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
              (uVar3,auStack_50);
    if (*(long *)(lVar2 + 0x28) == local_38) {
                    /* WARNING: Subroutine does not return */
      __cxa_throw(uVar3,PTR__ZTIN5Botan16Invalid_ArgumentE_00c9c060,FUN_00535bd8);
    }
  }
  else if (*(long *)(lVar2 + 0x28) == local_38) {
    uVar1 = 0;
    if ((ulong)param_3 != 0) {
      uVar1 = (param_2 & 0xffffffff | param_1 << 0x20) / (ulong)param_3;
    }
    return uVar1;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bbedc"></a> `004bbedc` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-004bbee0"></a> `004bbee0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bbee4"></a> `004bbee4` | `f5 23 00 f9` | str x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bbee8"></a> `004bbee8` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004bbeec"></a> `004bbeec` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-004bbef0"></a> `004bbef0` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004bbef4"></a> `004bbef4` | `09 15 40 f9` | ldr x9,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-004bbef8"></a> `004bbef8` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bbefc"></a> `004bbefc` | `c2 01 00 34` | cbz w2,0x004bbf34 | `CONDITIONAL_JUMP`
<a id="insn-004bbf00"></a> `004bbf00` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-004bbf04"></a> `004bbf04` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bbf08"></a> `004bbf08` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bbf0c"></a> `004bbf0c` | `a1 06 00 54` | b.ne 0x004bbfe0 | `CONDITIONAL_JUMP`
<a id="insn-004bbf10"></a> `004bbf10` | `e8 03 01 2a` | mov w8,w1 | `FALL_THROUGH`
<a id="insn-004bbf14"></a> `004bbf14` | `e9 03 02 2a` | mov w9,w2 | `FALL_THROUGH`
<a id="insn-004bbf18"></a> `004bbf18` | `08 81 00 aa` | orr x8,x8,x0, LSL #0x20 | `FALL_THROUGH`
<a id="insn-004bbf1c"></a> `004bbf1c` | `00 09 c9 9a` | udiv x0,x8,x9 | `FALL_THROUGH`
<a id="insn-004bbf20"></a> `004bbf20` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004bbf24"></a> `004bbf24` | `f5 23 40 f9` | ldr x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bbf28"></a> `004bbf28` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bbf2c"></a> `004bbf2c` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-004bbf30"></a> `004bbf30` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bbf34"></a> `004bbf34` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-004bbf38"></a> `004bbf38` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004bbf3c"></a> `004bbf3c` | `b9 74 1e 94` | bl 0x00c59220 | `UNCONDITIONAL_CALL`
<a id="insn-004bbf40"></a> `004bbf40` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004bbf44"></a> `004bbf44` | `c1 ef ff b0` | adrp x1,0x2b4000 | `FALL_THROUGH`
<a id="insn-004bbf48"></a> `004bbf48` | `21 50 36 91` | add x1,x1,#0xd94 | `FALL_THROUGH`
<a id="insn-004bbf4c"></a> `004bbf4c` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-004bbf50"></a> `004bbf50` | `7e 08 fe 97` | bl 0x0043e148 | `UNCONDITIONAL_CALL`
<a id="insn-004bbf54"></a> `004bbf54` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-004bbf58"></a> `004bbf58` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-004bbf5c"></a> `004bbf5c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bbf60"></a> `004bbf60` | `90 76 1e 94` | bl 0x00c599a0 | `UNCONDITIONAL_CALL`
<a id="insn-004bbf64"></a> `004bbf64` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004bbf68"></a> `004bbf68` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-004bbf6c"></a> `004bbf6c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bbf70"></a> `004bbf70` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bbf74"></a> `004bbf74` | `61 03 00 54` | b.ne 0x004bbfe0 | `CONDITIONAL_JUMP`
<a id="insn-004bbf78"></a> `004bbf78` | `01 3f 00 b0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-004bbf7c"></a> `004bbf7c` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-004bbf80"></a> `004bbf80` | `c2 e2 3c 10` | adr x2,0x535bd8 | `FALL_THROUGH`
<a id="insn-004bbf84"></a> `004bbf84` | `21 30 40 f9` | ldr x1,[x1, #0x60] | `FALL_THROUGH`
<a id="insn-004bbf88"></a> `004bbf88` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bbf8c"></a> `004bbf8c` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-004bbf90"></a> `004bbf90` | `ac 74 1e 94` | bl 0x00c59240 | `CALL_TERMINATOR`
<a id="insn-004bbfe0"></a> `004bbfe0` | `8c 74 1e 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004bbedc`](#insn-004bbedc) 範囲 `[['004bbedc', '004bbeff']]`
  - `CONDITIONAL_JUMP` [`004bbefc`](#insn-004bbefc) → [`004bbf34`](#insn-004bbf34)
  - `FALL_THROUGH` [`004bbefc`](#insn-004bbefc) → [`004bbf00`](#insn-004bbf00)
- ブロック [`004bbf00`](#insn-004bbf00) 範囲 `[['004bbf00', '004bbf0f']]`
  - `CONDITIONAL_JUMP` [`004bbf0c`](#insn-004bbf0c) → [`004bbfe0`](#insn-004bbfe0)
  - `FALL_THROUGH` [`004bbf0c`](#insn-004bbf0c) → [`004bbf10`](#insn-004bbf10)
- ブロック [`004bbf10`](#insn-004bbf10) 範囲 `[['004bbf10', '004bbf33']]`
- ブロック [`004bbf34`](#insn-004bbf34) 範囲 `[['004bbf34', '004bbf77']]`
  - `CONDITIONAL_JUMP` [`004bbf74`](#insn-004bbf74) → [`004bbfe0`](#insn-004bbfe0)
  - `FALL_THROUGH` [`004bbf74`](#insn-004bbf74) → [`004bbf78`](#insn-004bbf78)
- ブロック [`004bbf78`](#insn-004bbf78) 範囲 `[['004bbf78', '004bbf93']]`
- ブロック [`004bbfe0`](#insn-004bbfe0) 範囲 `[['004bbfe0', '004bbfe3']]`

## 命令位置別の参照

- [`004bbee0`](#insn-004bbee0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbee4`](#insn-004bbee4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbee8`](#insn-004bbee8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbef8`](#insn-004bbef8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbefc`](#insn-004bbefc) → [`004bbf34`](#insn-004bbf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf04`](#insn-004bbf04) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf0c`](#insn-004bbf0c) → [`004bbfe0`](#insn-004bbfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf20`](#insn-004bbf20) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf24`](#insn-004bbf24) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf28`](#insn-004bbf28) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf38`](#insn-004bbf38) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf3c`](#insn-004bbf3c) → [`00c59220`](../00c59/00c59220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59220` · 推定シンボル `None` · 推定型 `None`
- [`004bbf48`](#insn-004bbf48) → `002b4d94`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bbf50`](#insn-004bbf50) → [`0043e148`](../0043e/0043e148.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e148` · 推定シンボル `None` · 推定型 `None`
- [`004bbf60`](#insn-004bbf60) → [`00c599a0`](../00c59/00c599a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c599a0` · 推定シンボル `None` · 推定型 `None`
- [`004bbf64`](#insn-004bbf64) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf6c`](#insn-004bbf6c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf74`](#insn-004bbf74) → [`004bbfe0`](#insn-004bbfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bbf80`](#insn-004bbf80) → [`00535bd8`](../00535/00535bd8.md) · `PARAM` · `ANALYSIS` · 関数 `00535bd8` · 推定シンボル `None` · 推定型 `None`
- [`004bbf84`](#insn-004bbf84) → `00c9c060`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004bbf84`](#insn-004bbf84) → `00c675d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTIN5Botan16Invalid_ArgumentE` · 推定型 `pointer __((offset(0x10)))`
- [`004bbf90`](#insn-004bbf90) → [`00c59240`](../00c59/00c59240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59240` · 推定シンボル `None` · 推定型 `None`
- [`004bbfe0`](#insn-004bbfe0) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bbee0`](#insn-004bbee0)

~~~json
{
  "source": "004bbee0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbee4`](#insn-004bbee4)

~~~json
{
  "source": "004bbee4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbee8`](#insn-004bbee8)

~~~json
{
  "source": "004bbee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbef8`](#insn-004bbef8)

~~~json
{
  "source": "004bbef8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbefc`](#insn-004bbefc)

~~~json
{
  "source": "004bbefc",
  "target": "004bbf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf04`](#insn-004bbf04)

~~~json
{
  "source": "004bbf04",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf0c`](#insn-004bbf0c)

~~~json
{
  "source": "004bbf0c",
  "target": "004bbfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf20`](#insn-004bbf20)

~~~json
{
  "source": "004bbf20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf24`](#insn-004bbf24)

~~~json
{
  "source": "004bbf24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf28`](#insn-004bbf28)

~~~json
{
  "source": "004bbf28",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf38`](#insn-004bbf38)

~~~json
{
  "source": "004bbf38",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf3c`](#insn-004bbf3c)

~~~json
{
  "source": "004bbf3c",
  "target": "00c59220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bbf48`](#insn-004bbf48)

~~~json
{
  "source": "004bbf48",
  "target": "002b4d94",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4d94",
  "offset": 0,
  "size": 28,
  "datatype": "string",
  "bytes": "626967696e745f6469766f7020646976696465206279207a65726f00",
  "capture_start": "002b4d94",
  "capture_bytes": 28,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bbf50`](#insn-004bbf50)

~~~json
{
  "source": "004bbf50",
  "target": "0043e148",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bbf60`](#insn-004bbf60)

~~~json
{
  "source": "004bbf60",
  "target": "00c599a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bbf64`](#insn-004bbf64)

~~~json
{
  "source": "004bbf64",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf6c`](#insn-004bbf6c)

~~~json
{
  "source": "004bbf6c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf74`](#insn-004bbf74)

~~~json
{
  "source": "004bbf74",
  "target": "004bbfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bbf80`](#insn-004bbf80)

~~~json
{
  "source": "004bbf80",
  "target": "00535bd8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bbf84`](#insn-004bbf84)

~~~json
{
  "source": "004bbf84",
  "target": "00c9c060",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c060",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004bbf84`](#insn-004bbf84)

~~~json
{
  "source": "004bbf84",
  "target": "00c675d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c675d8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004bbf90`](#insn-004bbf90)

~~~json
{
  "source": "004bbf90",
  "target": "00c59240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bbfe0`](#insn-004bbfe0)

~~~json
{
  "source": "004bbfe0",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
