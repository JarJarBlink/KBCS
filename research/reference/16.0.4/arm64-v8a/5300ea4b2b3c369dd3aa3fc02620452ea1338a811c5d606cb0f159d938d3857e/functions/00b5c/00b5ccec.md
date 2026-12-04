# 00b5ccec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5ca68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5ca68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0008.md#compare-a6157f2a2c168cf8a49a044c7477d55f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5ccec",
  "name": "_ZN8firebase8callback9TerminateEb",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "efc7abc69c9bb2d8cb9919ee685ea50453e6c01e90b8bf7c01f77f38038587b6",
  "source_text_sha256": "efc7abc69c9bb2d8cb9919ee685ea50453e6c01e90b8bf7c01f77f38038587b6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5ccec",
        "00b5cd3f"
      ]
    ],
    "bytes_sha256": "77e535a32950d4eb8b724459d0f15a807bf0c3aabe71674f5e67873f4b9fe4e9",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cb10](../00c5c/00c5cb10.md)

## 呼び出し先

- [00b5ce48](../00b5c/00b5ce48.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5ce50](../00c5c/00c5ce50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 419 bytes

~~~c

void _ZN8firebase8callback9TerminateEb(ulong param_1)

{
  undefined8 uVar1;
  int iVar2;
  
  uVar1 = DAT_01127320;
  _ZN8firebase5Mutex7AcquireEv(DAT_01127320);
  iVar2 = 1;
  if ((DAT_01127330 != 0) && ((param_1 & 1) != 0)) {
    iVar2 = _ZN8firebase8callback18CallbackDispatcher14FlushCallbacksEv(DAT_01127330);
    iVar2 = iVar2 + 1;
  }
  FUN_00b5ce48(iVar2);
  _ZN8firebase5Mutex7ReleaseEv(uVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5ccec"></a> `00b5ccec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b5ccf0"></a> `00b5ccf0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ccf4"></a> `00b5ccf4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b5ccf8"></a> `00b5ccf8` | `48 2e 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00b5ccfc"></a> `00b5ccfc` | `13 91 41 f9` | ldr x19,[x8, #0x320] | `FALL_THROUGH`
<a id="insn-00b5cd00"></a> `00b5cd00` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00b5cd04"></a> `00b5cd04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5cd08"></a> `00b5cd08` | `0a fc 03 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cd0c"></a> `00b5cd0c` | `48 2e 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00b5cd10"></a> `00b5cd10` | `08 99 41 f9` | ldr x8,[x8, #0x330] | `FALL_THROUGH`
<a id="insn-00b5cd14"></a> `00b5cd14` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00b5cd18"></a> `00b5cd18` | `a8 00 00 b4` | cbz x8,0x00b5cd2c | `CONDITIONAL_JUMP`
<a id="insn-00b5cd1c"></a> `00b5cd1c` | `94 00 00 36` | tbz w20,#0x0,0x00b5cd2c | `CONDITIONAL_JUMP`
<a id="insn-00b5cd20"></a> `00b5cd20` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b5cd24"></a> `00b5cd24` | `4b 00 04 94` | bl 0x00c5ce50 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cd28"></a> `00b5cd28` | `00 04 00 11` | add w0,w0,#0x1 | `FALL_THROUGH`
<a id="insn-00b5cd2c"></a> `00b5cd2c` | `47 00 00 94` | bl 0x00b5ce48 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cd30"></a> `00b5cd30` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cd34"></a> `00b5cd34` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5cd38"></a> `00b5cd38` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b5cd3c"></a> `00b5cd3c` | `01 fc 03 14` | b 0x00c5bd40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5ccec`](#insn-00b5ccec) 範囲 `[['00b5ccec', '00b5cd1b']]`
  - `CONDITIONAL_JUMP` [`00b5cd18`](#insn-00b5cd18) → [`00b5cd2c`](#insn-00b5cd2c)
  - `FALL_THROUGH` [`00b5cd18`](#insn-00b5cd18) → [`00b5cd1c`](#insn-00b5cd1c)
- ブロック [`00b5cd1c`](#insn-00b5cd1c) 範囲 `[['00b5cd1c', '00b5cd1f']]`
  - `CONDITIONAL_JUMP` [`00b5cd1c`](#insn-00b5cd1c) → [`00b5cd2c`](#insn-00b5cd2c)
  - `FALL_THROUGH` [`00b5cd1c`](#insn-00b5cd1c) → [`00b5cd20`](#insn-00b5cd20)
- ブロック [`00b5cd20`](#insn-00b5cd20) 範囲 `[['00b5cd20', '00b5cd2b']]`
  - `FALL_THROUGH` [`00b5cd28`](#insn-00b5cd28) → [`00b5cd2c`](#insn-00b5cd2c)
- ブロック [`00b5cd2c`](#insn-00b5cd2c) 範囲 `[['00b5cd2c', '00b5cd3f']]`

## 命令位置別の参照

- [`00b5ccec`](#insn-00b5ccec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ccf0`](#insn-00b5ccf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ccfc`](#insn-00b5ccfc) → `01127320`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b5cd08`](#insn-00b5cd08) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd10`](#insn-00b5cd10) → `01127330`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b5cd18`](#insn-00b5cd18) → [`00b5cd2c`](#insn-00b5cd2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd1c`](#insn-00b5cd1c) → [`00b5cd2c`](#insn-00b5cd2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd24`](#insn-00b5cd24) → [`00c5ce50`](../00c5c/00c5ce50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ce50` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd2c`](#insn-00b5cd2c) → [`00b5ce48`](00b5ce48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b5ce48` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd30`](#insn-00b5cd30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cd3c`](#insn-00b5cd3c) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5ccec`](#insn-00b5ccec)

~~~json
{
  "source": "00b5ccec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ccf0`](#insn-00b5ccf0)

~~~json
{
  "source": "00b5ccf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ccfc`](#insn-00b5ccfc)

~~~json
{
  "source": "00b5ccfc",
  "target": "01127320",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127320",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b5cd08`](#insn-00b5cd08)

~~~json
{
  "source": "00b5cd08",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cd10`](#insn-00b5cd10)

~~~json
{
  "source": "00b5cd10",
  "target": "01127330",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127330",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b5cd18`](#insn-00b5cd18)

~~~json
{
  "source": "00b5cd18",
  "target": "00b5cd2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cd1c`](#insn-00b5cd1c)

~~~json
{
  "source": "00b5cd1c",
  "target": "00b5cd2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cd24`](#insn-00b5cd24)

~~~json
{
  "source": "00b5cd24",
  "target": "00c5ce50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cd2c`](#insn-00b5cd2c)

~~~json
{
  "source": "00b5cd2c",
  "target": "00b5ce48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cd30`](#insn-00b5cd30)

~~~json
{
  "source": "00b5cd30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cd3c`](#insn-00b5cd3c)

~~~json
{
  "source": "00b5cd3c",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
