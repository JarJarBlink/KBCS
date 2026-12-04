# 00bdefcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bded48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bded48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-d2bcc5da88d364f605aaa6ddfac44fe3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdefcc",
  "name": "_ZN8firebase4auth18userprofilebuilder12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fa9dcc6e205fb4d5e60f25ead290b96bb763e85c690261001ca0c9f53001ebda",
  "source_text_sha256": "fa9dcc6e205fb4d5e60f25ead290b96bb763e85c690261001ca0c9f53001ebda",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdefcc",
        "00bdf03b"
      ]
    ],
    "bytes_sha256": "15a9cee63cbdfe108f48e1b39d842c626a62dad531a4707273274803d60e4fea",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c290](../00c5c/00c5c290.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 393 bytes

~~~c

void _ZN8firebase4auth18userprofilebuilder12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01128168 != 0) {
    if (DAT_01128170 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01128170 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01128168);
    DAT_01128168 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdefcc"></a> `00bdefcc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdefd0"></a> `00bdefd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdefd4"></a> `00bdefd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdefd8"></a> `00bdefd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdefdc"></a> `00bdefdc` | `54 2a 00 d0` | adrp x20,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdefe0"></a> `00bdefe0` | `81 b6 40 f9` | ldr x1,[x20, #0x168] | `FALL_THROUGH`
<a id="insn-00bdefe4"></a> `00bdefe4` | `41 02 00 b4` | cbz x1,0x00bdf02c | `CONDITIONAL_JUMP`
<a id="insn-00bdefe8"></a> `00bdefe8` | `55 2a 00 d0` | adrp x21,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdefec"></a> `00bdefec` | `a8 c2 45 39` | ldrb w8,[x21, #0x170] | `FALL_THROUGH`
<a id="insn-00bdeff0"></a> `00bdeff0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdeff4"></a> `00bdeff4` | `c8 00 00 34` | cbz w8,0x00bdf00c | `CONDITIONAL_JUMP`
<a id="insn-00bdeff8"></a> `00bdeff8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdeffc"></a> `00bdeffc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdf000"></a> `00bdf000` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bdf004"></a> `00bdf004` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf008"></a> `00bdf008` | `bf c2 05 39` | strb wzr,[x21, #0x170] | `FALL_THROUGH`
<a id="insn-00bdf00c"></a> `00bdf00c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdf010"></a> `00bdf010` | `a0 f4 01 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf014"></a> `00bdf014` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdf018"></a> `00bdf018` | `81 b6 40 f9` | ldr x1,[x20, #0x168] | `FALL_THROUGH`
<a id="insn-00bdf01c"></a> `00bdf01c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdf020"></a> `00bdf020` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bdf024"></a> `00bdf024` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf028"></a> `00bdf028` | `9f b6 00 f9` | str xzr,[x20, #0x168] | `FALL_THROUGH`
<a id="insn-00bdf02c"></a> `00bdf02c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdf030"></a> `00bdf030` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf034"></a> `00bdf034` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdf038"></a> `00bdf038` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdefcc`](#insn-00bdefcc) 範囲 `[['00bdefcc', '00bdefe7']]`
  - `CONDITIONAL_JUMP` [`00bdefe4`](#insn-00bdefe4) → [`00bdf02c`](#insn-00bdf02c)
  - `FALL_THROUGH` [`00bdefe4`](#insn-00bdefe4) → [`00bdefe8`](#insn-00bdefe8)
- ブロック [`00bdefe8`](#insn-00bdefe8) 範囲 `[['00bdefe8', '00bdeff7']]`
  - `CONDITIONAL_JUMP` [`00bdeff4`](#insn-00bdeff4) → [`00bdf00c`](#insn-00bdf00c)
  - `FALL_THROUGH` [`00bdeff4`](#insn-00bdeff4) → [`00bdeff8`](#insn-00bdeff8)
- ブロック [`00bdeff8`](#insn-00bdeff8) 範囲 `[['00bdeff8', '00bdf00b']]`
  - `FALL_THROUGH` [`00bdf008`](#insn-00bdf008) → [`00bdf00c`](#insn-00bdf00c)
- ブロック [`00bdf00c`](#insn-00bdf00c) 範囲 `[['00bdf00c', '00bdf02b']]`
  - `FALL_THROUGH` [`00bdf028`](#insn-00bdf028) → [`00bdf02c`](#insn-00bdf02c)
- ブロック [`00bdf02c`](#insn-00bdf02c) 範囲 `[['00bdf02c', '00bdf03b']]`

## 命令位置別の参照

- [`00bdefcc`](#insn-00bdefcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdefd0`](#insn-00bdefd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdefd4`](#insn-00bdefd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdefe0`](#insn-00bdefe0) → `01128168`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdefe4`](#insn-00bdefe4) → [`00bdf02c`](#insn-00bdf02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdefec`](#insn-00bdefec) → `01128170`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdeff4`](#insn-00bdeff4) → [`00bdf00c`](#insn-00bdf00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf008`](#insn-00bdf008) → `01128170`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdf010`](#insn-00bdf010) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdf018`](#insn-00bdf018) → `01128168`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf028`](#insn-00bdf028) → `01128168`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf02c`](#insn-00bdf02c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf030`](#insn-00bdf030) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdefcc`](#insn-00bdefcc)

~~~json
{
  "source": "00bdefcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdefd0`](#insn-00bdefd0)

~~~json
{
  "source": "00bdefd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdefd4`](#insn-00bdefd4)

~~~json
{
  "source": "00bdefd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdefe0`](#insn-00bdefe0)

~~~json
{
  "source": "00bdefe0",
  "target": "01128168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128168",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdefe4`](#insn-00bdefe4)

~~~json
{
  "source": "00bdefe4",
  "target": "00bdf02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdefec`](#insn-00bdefec)

~~~json
{
  "source": "00bdefec",
  "target": "01128170",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128170",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdeff4`](#insn-00bdeff4)

~~~json
{
  "source": "00bdeff4",
  "target": "00bdf00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf008`](#insn-00bdf008)

~~~json
{
  "source": "00bdf008",
  "target": "01128170",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128170",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf010`](#insn-00bdf010)

~~~json
{
  "source": "00bdf010",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf018`](#insn-00bdf018)

~~~json
{
  "source": "00bdf018",
  "target": "01128168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128168",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf028`](#insn-00bdf028)

~~~json
{
  "source": "00bdf028",
  "target": "01128168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128168",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf02c`](#insn-00bdf02c)

~~~json
{
  "source": "00bdf02c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf030`](#insn-00bdf030)

~~~json
{
  "source": "00bdf030",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
