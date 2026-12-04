# 00bde2ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde028`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde028.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-65d3c7596e7e1596e6fb388b4abfe5ae)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bde2ac",
  "name": "_ZN8firebase4auth11tokenresult12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "78f237b1449b945123b63b10b378a0f319bc54aae1d73b3046077d2521364dd8",
  "source_text_sha256": "78f237b1449b945123b63b10b378a0f319bc54aae1d73b3046077d2521364dd8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bde2ac",
        "00bde31b"
      ]
    ],
    "bytes_sha256": "c3c15255241ba2884b4e64fd8e74af6df2d5663ffc2384573304550d355156a8",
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

## 疑似コード / UTF-8 386 bytes

~~~c

void _ZN8firebase4auth11tokenresult12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01128040 != 0) {
    if (DAT_01128048 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01128048 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01128040);
    DAT_01128040 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bde2ac"></a> `00bde2ac` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bde2b0"></a> `00bde2b0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde2b4"></a> `00bde2b4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde2b8"></a> `00bde2b8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bde2bc"></a> `00bde2bc` | `54 2a 00 d0` | adrp x20,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde2c0"></a> `00bde2c0` | `81 22 40 f9` | ldr x1,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bde2c4"></a> `00bde2c4` | `41 02 00 b4` | cbz x1,0x00bde30c | `CONDITIONAL_JUMP`
<a id="insn-00bde2c8"></a> `00bde2c8` | `55 2a 00 d0` | adrp x21,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde2cc"></a> `00bde2cc` | `a8 22 41 39` | ldrb w8,[x21, #0x48] | `FALL_THROUGH`
<a id="insn-00bde2d0"></a> `00bde2d0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bde2d4"></a> `00bde2d4` | `c8 00 00 34` | cbz w8,0x00bde2ec | `CONDITIONAL_JUMP`
<a id="insn-00bde2d8"></a> `00bde2d8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bde2dc"></a> `00bde2dc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde2e0"></a> `00bde2e0` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bde2e4"></a> `00bde2e4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bde2e8"></a> `00bde2e8` | `bf 22 01 39` | strb wzr,[x21, #0x48] | `FALL_THROUGH`
<a id="insn-00bde2ec"></a> `00bde2ec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde2f0"></a> `00bde2f0` | `e8 f7 01 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bde2f4"></a> `00bde2f4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bde2f8"></a> `00bde2f8` | `81 22 40 f9` | ldr x1,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bde2fc"></a> `00bde2fc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde300"></a> `00bde300` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bde304"></a> `00bde304` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bde308"></a> `00bde308` | `9f 22 00 f9` | str xzr,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bde30c"></a> `00bde30c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde310"></a> `00bde310` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde314"></a> `00bde314` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bde318"></a> `00bde318` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bde2ac`](#insn-00bde2ac) 範囲 `[['00bde2ac', '00bde2c7']]`
  - `CONDITIONAL_JUMP` [`00bde2c4`](#insn-00bde2c4) → [`00bde30c`](#insn-00bde30c)
  - `FALL_THROUGH` [`00bde2c4`](#insn-00bde2c4) → [`00bde2c8`](#insn-00bde2c8)
- ブロック [`00bde2c8`](#insn-00bde2c8) 範囲 `[['00bde2c8', '00bde2d7']]`
  - `CONDITIONAL_JUMP` [`00bde2d4`](#insn-00bde2d4) → [`00bde2ec`](#insn-00bde2ec)
  - `FALL_THROUGH` [`00bde2d4`](#insn-00bde2d4) → [`00bde2d8`](#insn-00bde2d8)
- ブロック [`00bde2d8`](#insn-00bde2d8) 範囲 `[['00bde2d8', '00bde2eb']]`
  - `FALL_THROUGH` [`00bde2e8`](#insn-00bde2e8) → [`00bde2ec`](#insn-00bde2ec)
- ブロック [`00bde2ec`](#insn-00bde2ec) 範囲 `[['00bde2ec', '00bde30b']]`
  - `FALL_THROUGH` [`00bde308`](#insn-00bde308) → [`00bde30c`](#insn-00bde30c)
- ブロック [`00bde30c`](#insn-00bde30c) 範囲 `[['00bde30c', '00bde31b']]`

## 命令位置別の参照

- [`00bde2ac`](#insn-00bde2ac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde2b0`](#insn-00bde2b0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde2b4`](#insn-00bde2b4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde2c0`](#insn-00bde2c0) → `01128040`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde2c4`](#insn-00bde2c4) → [`00bde30c`](#insn-00bde30c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde2cc`](#insn-00bde2cc) → `01128048`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bde2d4`](#insn-00bde2d4) → [`00bde2ec`](#insn-00bde2ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde2e8`](#insn-00bde2e8) → `01128048`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bde2f0`](#insn-00bde2f0) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bde2f8`](#insn-00bde2f8) → `01128040`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde308`](#insn-00bde308) → `01128040`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde30c`](#insn-00bde30c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde310`](#insn-00bde310) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bde2ac`](#insn-00bde2ac)

~~~json
{
  "source": "00bde2ac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde2b0`](#insn-00bde2b0)

~~~json
{
  "source": "00bde2b0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde2b4`](#insn-00bde2b4)

~~~json
{
  "source": "00bde2b4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde2c0`](#insn-00bde2c0)

~~~json
{
  "source": "00bde2c0",
  "target": "01128040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde2c4`](#insn-00bde2c4)

~~~json
{
  "source": "00bde2c4",
  "target": "00bde30c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde2cc`](#insn-00bde2cc)

~~~json
{
  "source": "00bde2cc",
  "target": "01128048",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128048",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde2d4`](#insn-00bde2d4)

~~~json
{
  "source": "00bde2d4",
  "target": "00bde2ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde2e8`](#insn-00bde2e8)

~~~json
{
  "source": "00bde2e8",
  "target": "01128048",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128048",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde2f0`](#insn-00bde2f0)

~~~json
{
  "source": "00bde2f0",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde2f8`](#insn-00bde2f8)

~~~json
{
  "source": "00bde2f8",
  "target": "01128040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde308`](#insn-00bde308)

~~~json
{
  "source": "00bde308",
  "target": "01128040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde30c`](#insn-00bde30c)

~~~json
{
  "source": "00bde30c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde310`](#insn-00bde310)

~~~json
{
  "source": "00bde310",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
