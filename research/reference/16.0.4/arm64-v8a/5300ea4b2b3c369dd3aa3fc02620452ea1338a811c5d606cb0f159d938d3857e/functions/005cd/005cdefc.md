# 005cdefc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `005cdeec`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdeec.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0004.md#compare-c4d0e7ad1d0d79115510c7cfddf0facb)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005cdefc",
  "name": "FUN_005cdefc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bf6c77191b31fa02a2344ec5289e0f33c5e10ebd97b7e03c01388c26b6c0a31a",
  "source_text_sha256": "bf6c77191b31fa02a2344ec5289e0f33c5e10ebd97b7e03c01388c26b6c0a31a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005cdefc",
        "005cdf33"
      ]
    ],
    "bytes_sha256": "d7d9794fe15d7790b380f9ed6b9987565372a12e76e864439e9bedb97eaf1c30",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005cda60](../005cd/005cda60.md)

## 呼び出し先

- [00c59220](../00c59/00c59220.md)
- [00c59240](../00c59/00c59240.md)
- [00c5bae0](../00c5b/00c5bae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 551 bytes

~~~c

void FUN_005cdefc(void)

{
  undefined8 uVar1;
  
  uVar1 = __cxa_allocate_exception(0x18);
                    /* try { // try from 005cdf18 to 006cdf1f has its CatchHandler @ 005cdf4c */
  _ZNSt6__ndk111regex_errorC1ENS_15regex_constants10error_typeE(uVar1,0x11);
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 005cdf30 to 006cdf47 has its CatchHandler @ 005cdf48 */
  __cxa_throw(uVar1,PTR__ZTINSt6__ndk111regex_errorE_00c9c6e0,
              PTR__ZNSt6__ndk111regex_errorD1Ev_00c9c6e8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005cdefc"></a> `005cdefc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-005cdf00"></a> `005cdf00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005cdf04"></a> `005cdf04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-005cdf08"></a> `005cdf08` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-005cdf0c"></a> `005cdf0c` | `c5 2c 1a 94` | bl 0x00c59220 | `UNCONDITIONAL_CALL`
<a id="insn-005cdf10"></a> `005cdf10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005cdf14"></a> `005cdf14` | `21 02 80 52` | mov w1,#0x11 | `FALL_THROUGH`
<a id="insn-005cdf18"></a> `005cdf18` | `f2 36 1a 94` | bl 0x00c5bae0 | `UNCONDITIONAL_CALL`
<a id="insn-005cdf1c"></a> `005cdf1c` | `61 36 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-005cdf20"></a> `005cdf20` | `62 36 00 f0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-005cdf24"></a> `005cdf24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-005cdf28"></a> `005cdf28` | `21 70 43 f9` | ldr x1,[x1, #0x6e0] | `FALL_THROUGH`
<a id="insn-005cdf2c"></a> `005cdf2c` | `42 74 43 f9` | ldr x2,[x2, #0x6e8] | `FALL_THROUGH`
<a id="insn-005cdf30"></a> `005cdf30` | `c4 2c 1a 94` | bl 0x00c59240 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005cdefc`](#insn-005cdefc) 範囲 `[['005cdefc', '005cdf17']]`
  - `FALL_THROUGH` [`005cdf14`](#insn-005cdf14) → [`005cdf18`](#insn-005cdf18)
- ブロック [`005cdf18`](#insn-005cdf18) 範囲 `[['005cdf18', '005cdf2f']]`
  - `FALL_THROUGH` [`005cdf2c`](#insn-005cdf2c) → [`005cdf30`](#insn-005cdf30)
- ブロック [`005cdf30`](#insn-005cdf30) 範囲 `[['005cdf30', '005cdf33']]`

## 命令位置別の参照

- [`005cdefc`](#insn-005cdefc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cdf00`](#insn-005cdf00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cdf0c`](#insn-005cdf0c) → [`00c59220`](../00c59/00c59220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59220` · 推定シンボル `None` · 推定型 `None`
- [`005cdf18`](#insn-005cdf18) → [`00c5bae0`](../00c5b/00c5bae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bae0` · 推定シンボル `None` · 推定型 `None`
- [`005cdf28`](#insn-005cdf28) → `00c9c6e0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`005cdf28`](#insn-005cdf28) → `00c978e8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTINSt6__ndk111regex_errorE` · 推定型 `pointer __((offset(0x10)))`
- [`005cdf2c`](#insn-005cdf2c) → `00c9c6e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`005cdf2c`](#insn-005cdf2c) → [`00c3859c`](../00c38/00c3859c.md) · `PARAM` · `ANALYSIS` · 関数 `00c3859c` · 推定シンボル `_ZNSt6__ndk111regex_errorD1Ev` · 推定型 `None`
- [`005cdf30`](#insn-005cdf30) → [`00c59240`](../00c59/00c59240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59240` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005cdefc`](#insn-005cdefc)

~~~json
{
  "source": "005cdefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cdf00`](#insn-005cdf00)

~~~json
{
  "source": "005cdf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cdf0c`](#insn-005cdf0c)

~~~json
{
  "source": "005cdf0c",
  "target": "00c59220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cdf18`](#insn-005cdf18)

~~~json
{
  "source": "005cdf18",
  "target": "00c5bae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cdf28`](#insn-005cdf28)

~~~json
{
  "source": "005cdf28",
  "target": "00c9c6e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c6e0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005cdf28`](#insn-005cdf28)

~~~json
{
  "source": "005cdf28",
  "target": "00c978e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c978e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005cdf2c`](#insn-005cdf2c)

~~~json
{
  "source": "005cdf2c",
  "target": "00c9c6e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c6e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005cdf2c`](#insn-005cdf2c)

~~~json
{
  "source": "005cdf2c",
  "target": "00c3859c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cdf30`](#insn-005cdf30)

~~~json
{
  "source": "005cdf30",
  "target": "00c59240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
