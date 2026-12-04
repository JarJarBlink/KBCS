# 00bba9fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba778`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba778.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-14621a583458a0f193a27735baa4447c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba9fc",
  "name": "_ZN8firebase9messaging10FileLocker11ReleaseLockEPKci",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f85bfc6fc40b4d57c8938447a5452f6e557701574f94145081bc95d23bb460e",
  "source_text_sha256": "0f85bfc6fc40b4d57c8938447a5452f6e557701574f94145081bc95d23bb460e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba9fc",
        "00bbaa3f"
      ]
    ],
    "bytes_sha256": "3b2008e699781fe71ddac82ed57c3f0a0b981b1c50ce7cc26460e7c198ff84f8",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5ab00](../00c5a/00c5ab00.md)
- [00c5b590](../00c5b/00c5b590.md)
- [00c5bd40](../00c5b/00c5bd40.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 248 bytes

~~~c

void _ZN8firebase9messaging10FileLocker11ReleaseLockEPKci(char *param_1,int param_2)

{
  if (-1 < param_2) {
    remove(param_1);
    close(param_2);
  }
  if (DAT_01127698 != 0) {
    _ZN8firebase5Mutex7ReleaseEv();
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bba9fc"></a> `00bba9fc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbaa00"></a> `00bbaa00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbaa04"></a> `00bbaa04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbaa08"></a> `00bbaa08` | `a1 00 f8 37` | tbnz w1,#0x1f,0x00bbaa1c | `CONDITIONAL_JUMP`
<a id="insn-00bbaa0c"></a> `00bbaa0c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00bbaa10"></a> `00bbaa10` | `e0 82 02 94` | bl 0x00c5b590 | `UNCONDITIONAL_CALL`
<a id="insn-00bbaa14"></a> `00bbaa14` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bbaa18"></a> `00bbaa18` | `3a 80 02 94` | bl 0x00c5ab00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbaa1c"></a> `00bbaa1c` | `68 2b 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbaa20"></a> `00bbaa20` | `00 4d 43 f9` | ldr x0,[x8, #0x698] | `FALL_THROUGH`
<a id="insn-00bbaa24"></a> `00bbaa24` | `80 00 00 b4` | cbz x0,0x00bbaa34 | `CONDITIONAL_JUMP`
<a id="insn-00bbaa28"></a> `00bbaa28` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbaa2c"></a> `00bbaa2c` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbaa30"></a> `00bbaa30` | `c4 84 02 14` | b 0x00c5bd40 | `CALL_TERMINATOR`
<a id="insn-00bbaa34"></a> `00bbaa34` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbaa38"></a> `00bbaa38` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbaa3c"></a> `00bbaa3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba9fc`](#insn-00bba9fc) 範囲 `[['00bba9fc', '00bbaa0b']]`
  - `CONDITIONAL_JUMP` [`00bbaa08`](#insn-00bbaa08) → [`00bbaa1c`](#insn-00bbaa1c)
  - `FALL_THROUGH` [`00bbaa08`](#insn-00bbaa08) → [`00bbaa0c`](#insn-00bbaa0c)
- ブロック [`00bbaa0c`](#insn-00bbaa0c) 範囲 `[['00bbaa0c', '00bbaa1b']]`
  - `FALL_THROUGH` [`00bbaa18`](#insn-00bbaa18) → [`00bbaa1c`](#insn-00bbaa1c)
- ブロック [`00bbaa1c`](#insn-00bbaa1c) 範囲 `[['00bbaa1c', '00bbaa27']]`
  - `CONDITIONAL_JUMP` [`00bbaa24`](#insn-00bbaa24) → [`00bbaa34`](#insn-00bbaa34)
  - `FALL_THROUGH` [`00bbaa24`](#insn-00bbaa24) → [`00bbaa28`](#insn-00bbaa28)
- ブロック [`00bbaa28`](#insn-00bbaa28) 範囲 `[['00bbaa28', '00bbaa33']]`
- ブロック [`00bbaa34`](#insn-00bbaa34) 範囲 `[['00bbaa34', '00bbaa3f']]`

## 命令位置別の参照

- [`00bba9fc`](#insn-00bba9fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa00`](#insn-00bbaa00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa08`](#insn-00bbaa08) → [`00bbaa1c`](#insn-00bbaa1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa10`](#insn-00bbaa10) → [`00c5b590`](../00c5b/00c5b590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b590` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa18`](#insn-00bbaa18) → [`00c5ab00`](../00c5a/00c5ab00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ab00` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa20`](#insn-00bbaa20) → `01127698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbaa24`](#insn-00bbaa24) → [`00bbaa34`](#insn-00bbaa34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa28`](#insn-00bbaa28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa30`](#insn-00bbaa30) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbaa34`](#insn-00bbaa34) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba9fc`](#insn-00bba9fc)

~~~json
{
  "source": "00bba9fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaa00`](#insn-00bbaa00)

~~~json
{
  "source": "00bbaa00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaa08`](#insn-00bbaa08)

~~~json
{
  "source": "00bbaa08",
  "target": "00bbaa1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaa10`](#insn-00bbaa10)

~~~json
{
  "source": "00bbaa10",
  "target": "00c5b590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbaa18`](#insn-00bbaa18)

~~~json
{
  "source": "00bbaa18",
  "target": "00c5ab00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbaa20`](#insn-00bbaa20)

~~~json
{
  "source": "00bbaa20",
  "target": "01127698",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127698",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbaa24`](#insn-00bbaa24)

~~~json
{
  "source": "00bbaa24",
  "target": "00bbaa34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaa28`](#insn-00bbaa28)

~~~json
{
  "source": "00bbaa28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaa30`](#insn-00bbaa30)

~~~json
{
  "source": "00bbaa30",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbaa34`](#insn-00bbaa34)

~~~json
{
  "source": "00bbaa34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
