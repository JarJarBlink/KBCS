# 00bcda7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd7f8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7f8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-ccf284e60da4bb0b3cc6555745d94b7d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcda7c",
  "name": "_ZN8firebase4auth17signinmethodquery15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "19bda780e4cfaa165c0833a14cc0cf73c1712f51be53c0bb679e687945e0f302",
  "source_text_sha256": "19bda780e4cfaa165c0833a14cc0cf73c1712f51be53c0bb679e687945e0f302",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcda7c",
        "00bcdae7"
      ]
    ],
    "bytes_sha256": "ba534376a7c6f3902173ee0b74f428f43179f53dda7fccab55defca981a27e25",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c290](../00c5c/00c5c290.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 687 bytes

~~~c

bool _ZN8firebase4auth17signinmethodquery15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01127b18 == '\0') {
                    /* try { // try from 00bcdaa0 to 00ccdaab has its CatchHandler @ 00bcfc00 */
                    /* try { // try from 00bcdaac to 00ccdb6f has its CatchHandler @ 00bcd8b8 */
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01127b10,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01127b18 = iVar2 == 0;
    bVar1 = (bool)DAT_01127b18;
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
<a id="insn-00bcda7c"></a> `00bcda7c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcda80"></a> `00bcda80` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcda84"></a> `00bcda84` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcda88"></a> `00bcda88` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcda8c"></a> `00bcda8c` | `d5 2a 00 d0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcda90"></a> `00bcda90` | `a8 62 6c 39` | ldrb w8,[x21, #0xb18] | `FALL_THROUGH`
<a id="insn-00bcda94"></a> `00bcda94` | `68 00 00 34` | cbz w8,0x00bcdaa0 | `CONDITIONAL_JUMP`
<a id="insn-00bcda98"></a> `00bcda98` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bcda9c"></a> `00bcda9c` | `0f 00 00 14` | b 0x00bcdad8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcdaa0"></a> `00bcdaa0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcdaa4"></a> `00bcdaa4` | `c9 2a 00 d0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdaa8"></a> `00bcdaa8` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bcdaac"></a> `00bcdaac` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bcdab0"></a> `00bcdab0` | `21 89 45 f9` | ldr x1,[x9, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcdab4"></a> `00bcdab4` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bcdab8"></a> `00bcdab8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcdabc"></a> `00bcdabc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcdac0"></a> `00bcdac0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bcdac4"></a> `00bcdac4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdac8"></a> `00bcdac8` | `f2 39 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdacc"></a> `00bcdacc` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bcdad0"></a> `00bcdad0` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bcdad4"></a> `00bcdad4` | `a0 62 2c 39` | strb w0,[x21, #0xb18] | `FALL_THROUGH`
<a id="insn-00bcdad8"></a> `00bcdad8` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcdadc"></a> `00bcdadc` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdae0"></a> `00bcdae0` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcdae4"></a> `00bcdae4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcda7c`](#insn-00bcda7c) 範囲 `[['00bcda7c', '00bcda97']]`
  - `CONDITIONAL_JUMP` [`00bcda94`](#insn-00bcda94) → [`00bcdaa0`](#insn-00bcdaa0)
  - `FALL_THROUGH` [`00bcda94`](#insn-00bcda94) → [`00bcda98`](#insn-00bcda98)
- ブロック [`00bcda98`](#insn-00bcda98) 範囲 `[['00bcda98', '00bcda9f']]`
  - `UNCONDITIONAL_JUMP` [`00bcda9c`](#insn-00bcda9c) → [`00bcdad8`](#insn-00bcdad8)
- ブロック [`00bcdaa0`](#insn-00bcdaa0) 範囲 `[['00bcdaa0', '00bcdaab']]`
  - `FALL_THROUGH` [`00bcdaa8`](#insn-00bcdaa8) → [`00bcdaac`](#insn-00bcdaac)
- ブロック [`00bcdaac`](#insn-00bcdaac) 範囲 `[['00bcdaac', '00bcdad7']]`
  - `FALL_THROUGH` [`00bcdad4`](#insn-00bcdad4) → [`00bcdad8`](#insn-00bcdad8)
- ブロック [`00bcdad8`](#insn-00bcdad8) 範囲 `[['00bcdad8', '00bcdae7']]`

## 命令位置別の参照

- [`00bcda7c`](#insn-00bcda7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda80`](#insn-00bcda80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda84`](#insn-00bcda84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda90`](#insn-00bcda90) → `01127b18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcda94`](#insn-00bcda94) → [`00bcdaa0`](#insn-00bcdaa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda9c`](#insn-00bcda9c) → [`00bcdad8`](#insn-00bcdad8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdab0`](#insn-00bcdab0) → `01127b10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdac8`](#insn-00bcdac8) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bcdad4`](#insn-00bcdad4) → `01127b18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcdad8`](#insn-00bcdad8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdadc`](#insn-00bcdadc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcda7c`](#insn-00bcda7c)

~~~json
{
  "source": "00bcda7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda80`](#insn-00bcda80)

~~~json
{
  "source": "00bcda80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda84`](#insn-00bcda84)

~~~json
{
  "source": "00bcda84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda90`](#insn-00bcda90)

~~~json
{
  "source": "00bcda90",
  "target": "01127b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b18",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcda94`](#insn-00bcda94)

~~~json
{
  "source": "00bcda94",
  "target": "00bcdaa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda9c`](#insn-00bcda9c)

~~~json
{
  "source": "00bcda9c",
  "target": "00bcdad8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdab0`](#insn-00bcdab0)

~~~json
{
  "source": "00bcdab0",
  "target": "01127b10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdac8`](#insn-00bcdac8)

~~~json
{
  "source": "00bcdac8",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdad4`](#insn-00bcdad4)

~~~json
{
  "source": "00bcdad4",
  "target": "01127b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b18",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdad8`](#insn-00bcdad8)

~~~json
{
  "source": "00bcdad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdadc`](#insn-00bcdadc)

~~~json
{
  "source": "00bcdadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
