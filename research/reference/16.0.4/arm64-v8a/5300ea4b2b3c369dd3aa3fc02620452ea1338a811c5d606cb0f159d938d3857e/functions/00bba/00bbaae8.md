# 00bbaae8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba864`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba864.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-9aba491b177e5d1d9aa3813a6cd96187)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbaae8",
  "name": "_ZN8firebase9messaging10FileLockerD1Ev",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c69a2c1073c2f43307b2f36526299604451d7e1e4f585dabb61e9f283d1a3caa",
  "source_text_sha256": "c69a2c1073c2f43307b2f36526299604451d7e1e4f585dabb61e9f283d1a3caa",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbaae8",
        "00bbab27"
      ]
    ],
    "bytes_sha256": "567a59612426aee59b8c125346f40766a9eb2955b4847f5d59f942ba34f31d3a",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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

## 疑似コード / UTF-8 272 bytes

~~~c

void _ZN8firebase9messaging10FileLockerD1Ev(undefined8 *param_1)

{
  int __fd;
  
  __fd = *(int *)(param_1 + 1);
  if (-1 < __fd) {
    remove((char *)*param_1);
    close(__fd);
    if (DAT_01127698 != 0) {
      _ZN8firebase5Mutex7ReleaseEv();
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbaae8"></a> `00bbaae8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbaaec"></a> `00bbaaec` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbaaf0"></a> `00bbaaf0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbaaf4"></a> `00bbaaf4` | `13 08 40 b9` | ldr w19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bbaaf8"></a> `00bbaaf8` | `33 01 f8 37` | tbnz w19,#0x1f,0x00bbab1c | `CONDITIONAL_JUMP`
<a id="insn-00bbaafc"></a> `00bbaafc` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bbab00"></a> `00bbab00` | `a4 82 02 94` | bl 0x00c5b590 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab04"></a> `00bbab04` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bbab08"></a> `00bbab08` | `fe 7f 02 94` | bl 0x00c5ab00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab0c"></a> `00bbab0c` | `68 2b 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbab10"></a> `00bbab10` | `00 4d 43 f9` | ldr x0,[x8, #0x698] | `FALL_THROUGH`
<a id="insn-00bbab14"></a> `00bbab14` | `40 00 00 b4` | cbz x0,0x00bbab1c | `CONDITIONAL_JUMP`
<a id="insn-00bbab18"></a> `00bbab18` | `8a 84 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab1c"></a> `00bbab1c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbab20"></a> `00bbab20` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbab24"></a> `00bbab24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbaae8`](#insn-00bbaae8) 範囲 `[['00bbaae8', '00bbaafb']]`
  - `CONDITIONAL_JUMP` [`00bbaaf8`](#insn-00bbaaf8) → [`00bbab1c`](#insn-00bbab1c)
  - `FALL_THROUGH` [`00bbaaf8`](#insn-00bbaaf8) → [`00bbaafc`](#insn-00bbaafc)
- ブロック [`00bbaafc`](#insn-00bbaafc) 範囲 `[['00bbaafc', '00bbab17']]`
  - `CONDITIONAL_JUMP` [`00bbab14`](#insn-00bbab14) → [`00bbab1c`](#insn-00bbab1c)
  - `FALL_THROUGH` [`00bbab14`](#insn-00bbab14) → [`00bbab18`](#insn-00bbab18)
- ブロック [`00bbab18`](#insn-00bbab18) 範囲 `[['00bbab18', '00bbab1b']]`
  - `FALL_THROUGH` [`00bbab18`](#insn-00bbab18) → [`00bbab1c`](#insn-00bbab1c)
- ブロック [`00bbab1c`](#insn-00bbab1c) 範囲 `[['00bbab1c', '00bbab27']]`

## 命令位置別の参照

- [`00bbaae8`](#insn-00bbaae8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaaec`](#insn-00bbaaec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaaf8`](#insn-00bbaaf8) → [`00bbab1c`](#insn-00bbab1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab00`](#insn-00bbab00) → [`00c5b590`](../00c5b/00c5b590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b590` · 推定シンボル `None` · 推定型 `None`
- [`00bbab08`](#insn-00bbab08) → [`00c5ab00`](../00c5a/00c5ab00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ab00` · 推定シンボル `None` · 推定型 `None`
- [`00bbab10`](#insn-00bbab10) → `01127698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbab14`](#insn-00bbab14) → [`00bbab1c`](#insn-00bbab1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab18`](#insn-00bbab18) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbab1c`](#insn-00bbab1c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbaae8`](#insn-00bbaae8)

~~~json
{
  "source": "00bbaae8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaaec`](#insn-00bbaaec)

~~~json
{
  "source": "00bbaaec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaaf8`](#insn-00bbaaf8)

~~~json
{
  "source": "00bbaaf8",
  "target": "00bbab1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab00`](#insn-00bbab00)

~~~json
{
  "source": "00bbab00",
  "target": "00c5b590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab08`](#insn-00bbab08)

~~~json
{
  "source": "00bbab08",
  "target": "00c5ab00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab10`](#insn-00bbab10)

~~~json
{
  "source": "00bbab10",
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
- 参照命令 [`00bbab14`](#insn-00bbab14)

~~~json
{
  "source": "00bbab14",
  "target": "00bbab1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab18`](#insn-00bbab18)

~~~json
{
  "source": "00bbab18",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab1c`](#insn-00bbab1c)

~~~json
{
  "source": "00bbab1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
