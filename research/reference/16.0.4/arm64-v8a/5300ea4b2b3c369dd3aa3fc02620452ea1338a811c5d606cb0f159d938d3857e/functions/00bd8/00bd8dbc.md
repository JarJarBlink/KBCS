# 00bd8dbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd8b38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8b38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0082.md#compare-fc2f26508b4550a39c9a2b64e2fc1c81)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd8dbc",
  "name": "_ZN8firebase4auth8auth_idp12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1abb7374e530a94a1365717a1f2ea6e7bb5aab1d20d59673be5f7d5f409a80a6",
  "source_text_sha256": "1abb7374e530a94a1365717a1f2ea6e7bb5aab1d20d59673be5f7d5f409a80a6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd8dbc",
        "00bd8e2b"
      ]
    ],
    "bytes_sha256": "a2ef1fe44d8b1520450575a6c037d7f39a1f5292eb8dc450e51e5b85c0f2d882",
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

## 疑似コード / UTF-8 382 bytes

~~~c

void _ZN8firebase4auth8auth_idp12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01127fa8 != 0) {
    if (DAT_01127fb0 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01127fb0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01127fa8);
    DAT_01127fa8 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd8dbc"></a> `00bd8dbc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd8dc0"></a> `00bd8dc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd8dc4"></a> `00bd8dc4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd8dc8"></a> `00bd8dc8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd8dcc"></a> `00bd8dcc` | `74 2a 00 f0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd8dd0"></a> `00bd8dd0` | `81 d6 47 f9` | ldr x1,[x20, #0xfa8] | `FALL_THROUGH`
<a id="insn-00bd8dd4"></a> `00bd8dd4` | `41 02 00 b4` | cbz x1,0x00bd8e1c | `CONDITIONAL_JUMP`
<a id="insn-00bd8dd8"></a> `00bd8dd8` | `75 2a 00 f0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd8ddc"></a> `00bd8ddc` | `a8 c2 7e 39` | ldrb w8,[x21, #0xfb0] | `FALL_THROUGH`
<a id="insn-00bd8de0"></a> `00bd8de0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd8de4"></a> `00bd8de4` | `c8 00 00 34` | cbz w8,0x00bd8dfc | `CONDITIONAL_JUMP`
<a id="insn-00bd8de8"></a> `00bd8de8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd8dec"></a> `00bd8dec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd8df0"></a> `00bd8df0` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd8df4"></a> `00bd8df4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd8df8"></a> `00bd8df8` | `bf c2 3e 39` | strb wzr,[x21, #0xfb0] | `FALL_THROUGH`
<a id="insn-00bd8dfc"></a> `00bd8dfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd8e00"></a> `00bd8e00` | `24 0d 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bd8e04"></a> `00bd8e04` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd8e08"></a> `00bd8e08` | `81 d6 47 f9` | ldr x1,[x20, #0xfa8] | `FALL_THROUGH`
<a id="insn-00bd8e0c"></a> `00bd8e0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd8e10"></a> `00bd8e10` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd8e14"></a> `00bd8e14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd8e18"></a> `00bd8e18` | `9f d6 07 f9` | str xzr,[x20, #0xfa8] | `FALL_THROUGH`
<a id="insn-00bd8e1c"></a> `00bd8e1c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd8e20"></a> `00bd8e20` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd8e24"></a> `00bd8e24` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd8e28"></a> `00bd8e28` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd8dbc`](#insn-00bd8dbc) 範囲 `[['00bd8dbc', '00bd8dd7']]`
  - `CONDITIONAL_JUMP` [`00bd8dd4`](#insn-00bd8dd4) → [`00bd8e1c`](#insn-00bd8e1c)
  - `FALL_THROUGH` [`00bd8dd4`](#insn-00bd8dd4) → [`00bd8dd8`](#insn-00bd8dd8)
- ブロック [`00bd8dd8`](#insn-00bd8dd8) 範囲 `[['00bd8dd8', '00bd8de7']]`
  - `CONDITIONAL_JUMP` [`00bd8de4`](#insn-00bd8de4) → [`00bd8dfc`](#insn-00bd8dfc)
  - `FALL_THROUGH` [`00bd8de4`](#insn-00bd8de4) → [`00bd8de8`](#insn-00bd8de8)
- ブロック [`00bd8de8`](#insn-00bd8de8) 範囲 `[['00bd8de8', '00bd8dfb']]`
  - `FALL_THROUGH` [`00bd8df8`](#insn-00bd8df8) → [`00bd8dfc`](#insn-00bd8dfc)
- ブロック [`00bd8dfc`](#insn-00bd8dfc) 範囲 `[['00bd8dfc', '00bd8e1b']]`
  - `FALL_THROUGH` [`00bd8e18`](#insn-00bd8e18) → [`00bd8e1c`](#insn-00bd8e1c)
- ブロック [`00bd8e1c`](#insn-00bd8e1c) 範囲 `[['00bd8e1c', '00bd8e2b']]`

## 命令位置別の参照

- [`00bd8dbc`](#insn-00bd8dbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8dc0`](#insn-00bd8dc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8dc4`](#insn-00bd8dc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8dd0`](#insn-00bd8dd0) → `01127fa8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd8dd4`](#insn-00bd8dd4) → [`00bd8e1c`](#insn-00bd8e1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8ddc`](#insn-00bd8ddc) → `01127fb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd8de4`](#insn-00bd8de4) → [`00bd8dfc`](#insn-00bd8dfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8df8`](#insn-00bd8df8) → `01127fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd8e00`](#insn-00bd8e00) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bd8e08`](#insn-00bd8e08) → `01127fa8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd8e18`](#insn-00bd8e18) → `01127fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd8e1c`](#insn-00bd8e1c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8e20`](#insn-00bd8e20) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd8dbc`](#insn-00bd8dbc)

~~~json
{
  "source": "00bd8dbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8dc0`](#insn-00bd8dc0)

~~~json
{
  "source": "00bd8dc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8dc4`](#insn-00bd8dc4)

~~~json
{
  "source": "00bd8dc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8dd0`](#insn-00bd8dd0)

~~~json
{
  "source": "00bd8dd0",
  "target": "01127fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8dd4`](#insn-00bd8dd4)

~~~json
{
  "source": "00bd8dd4",
  "target": "00bd8e1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8ddc`](#insn-00bd8ddc)

~~~json
{
  "source": "00bd8ddc",
  "target": "01127fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fb0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8de4`](#insn-00bd8de4)

~~~json
{
  "source": "00bd8de4",
  "target": "00bd8dfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8df8`](#insn-00bd8df8)

~~~json
{
  "source": "00bd8df8",
  "target": "01127fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fb0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8e00`](#insn-00bd8e00)

~~~json
{
  "source": "00bd8e00",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd8e08`](#insn-00bd8e08)

~~~json
{
  "source": "00bd8e08",
  "target": "01127fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8e18`](#insn-00bd8e18)

~~~json
{
  "source": "00bd8e18",
  "target": "01127fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8e1c`](#insn-00bd8e1c)

~~~json
{
  "source": "00bd8e1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8e20`](#insn-00bd8e20)

~~~json
{
  "source": "00bd8e20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
