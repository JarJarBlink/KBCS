# 00bd6cec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd6a68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6a68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-cb4e80ef78644a593174b6b6bf63b04d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6cec",
  "name": "_ZN8firebase4auth10githubcred12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "790d8d1cf06eb3bca1c830242ebbaa2f1666130128992acd4e6ca2e17b74b3f7",
  "source_text_sha256": "790d8d1cf06eb3bca1c830242ebbaa2f1666130128992acd4e6ca2e17b74b3f7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6cec",
        "00bd6d5b"
      ]
    ],
    "bytes_sha256": "401bea4b9a4fc4babf3b53717d4fdec80f3a795ebcce96350374f8e66597ad10",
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

## 疑似コード / UTF-8 676 bytes

~~~c

void _ZN8firebase4auth10githubcred12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01127de8 != 0) {
    if (DAT_01127df0 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
                    /* try { // try from 00bd6d28 to 00cd6d2f has its CatchHandler @ 00bd7c9c */
      DAT_01127df0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
                    /* try { // try from 00bd6d34 to 00cd6d4b has its CatchHandler @ 00bd793c */
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01127de8);
    DAT_01127de8 = 0;
  }
                    /* try { // try from 00bd6d58 to 00cd6d5f has its CatchHandler @ 00bd7934 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6cec"></a> `00bd6cec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd6cf0"></a> `00bd6cf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6cf4"></a> `00bd6cf4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd6cf8"></a> `00bd6cf8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd6cfc"></a> `00bd6cfc` | `94 2a 00 b0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd6d00"></a> `00bd6d00` | `81 f6 46 f9` | ldr x1,[x20, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6d04"></a> `00bd6d04` | `41 02 00 b4` | cbz x1,0x00bd6d4c | `CONDITIONAL_JUMP`
<a id="insn-00bd6d08"></a> `00bd6d08` | `95 2a 00 b0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd6d0c"></a> `00bd6d0c` | `a8 c2 77 39` | ldrb w8,[x21, #0xdf0] | `FALL_THROUGH`
<a id="insn-00bd6d10"></a> `00bd6d10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd6d14"></a> `00bd6d14` | `c8 00 00 34` | cbz w8,0x00bd6d2c | `CONDITIONAL_JUMP`
<a id="insn-00bd6d18"></a> `00bd6d18` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd6d1c"></a> `00bd6d1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6d20"></a> `00bd6d20` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd6d24"></a> `00bd6d24` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd6d28"></a> `00bd6d28` | `bf c2 37 39` | strb wzr,[x21, #0xdf0] | `FALL_THROUGH`
<a id="insn-00bd6d2c"></a> `00bd6d2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6d30"></a> `00bd6d30` | `58 15 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6d34"></a> `00bd6d34` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd6d38"></a> `00bd6d38` | `81 f6 46 f9` | ldr x1,[x20, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6d3c"></a> `00bd6d3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd6d40"></a> `00bd6d40` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd6d44"></a> `00bd6d44` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd6d48"></a> `00bd6d48` | `9f f6 06 f9` | str xzr,[x20, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6d4c"></a> `00bd6d4c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd6d50"></a> `00bd6d50` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6d54"></a> `00bd6d54` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd6d58"></a> `00bd6d58` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6cec`](#insn-00bd6cec) 範囲 `[['00bd6cec', '00bd6d07']]`
  - `CONDITIONAL_JUMP` [`00bd6d04`](#insn-00bd6d04) → [`00bd6d4c`](#insn-00bd6d4c)
  - `FALL_THROUGH` [`00bd6d04`](#insn-00bd6d04) → [`00bd6d08`](#insn-00bd6d08)
- ブロック [`00bd6d08`](#insn-00bd6d08) 範囲 `[['00bd6d08', '00bd6d17']]`
  - `CONDITIONAL_JUMP` [`00bd6d14`](#insn-00bd6d14) → [`00bd6d2c`](#insn-00bd6d2c)
  - `FALL_THROUGH` [`00bd6d14`](#insn-00bd6d14) → [`00bd6d18`](#insn-00bd6d18)
- ブロック [`00bd6d18`](#insn-00bd6d18) 範囲 `[['00bd6d18', '00bd6d27']]`
  - `FALL_THROUGH` [`00bd6d24`](#insn-00bd6d24) → [`00bd6d28`](#insn-00bd6d28)
- ブロック [`00bd6d28`](#insn-00bd6d28) 範囲 `[['00bd6d28', '00bd6d2b']]`
  - `FALL_THROUGH` [`00bd6d28`](#insn-00bd6d28) → [`00bd6d2c`](#insn-00bd6d2c)
- ブロック [`00bd6d2c`](#insn-00bd6d2c) 範囲 `[['00bd6d2c', '00bd6d33']]`
  - `FALL_THROUGH` [`00bd6d30`](#insn-00bd6d30) → [`00bd6d34`](#insn-00bd6d34)
- ブロック [`00bd6d34`](#insn-00bd6d34) 範囲 `[['00bd6d34', '00bd6d4b']]`
  - `FALL_THROUGH` [`00bd6d48`](#insn-00bd6d48) → [`00bd6d4c`](#insn-00bd6d4c)
- ブロック [`00bd6d4c`](#insn-00bd6d4c) 範囲 `[['00bd6d4c', '00bd6d57']]`
  - `FALL_THROUGH` [`00bd6d54`](#insn-00bd6d54) → [`00bd6d58`](#insn-00bd6d58)
- ブロック [`00bd6d58`](#insn-00bd6d58) 範囲 `[['00bd6d58', '00bd6d5b']]`

## 命令位置別の参照

- [`00bd6cec`](#insn-00bd6cec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6cf0`](#insn-00bd6cf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6cf4`](#insn-00bd6cf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6d00`](#insn-00bd6d00) → `01127de8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6d04`](#insn-00bd6d04) → [`00bd6d4c`](#insn-00bd6d4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6d0c`](#insn-00bd6d0c) → `01127df0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd6d14`](#insn-00bd6d14) → [`00bd6d2c`](#insn-00bd6d2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6d28`](#insn-00bd6d28) → `01127df0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd6d30`](#insn-00bd6d30) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bd6d38`](#insn-00bd6d38) → `01127de8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6d48`](#insn-00bd6d48) → `01127de8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6d4c`](#insn-00bd6d4c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6d50`](#insn-00bd6d50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6cec`](#insn-00bd6cec)

~~~json
{
  "source": "00bd6cec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6cf0`](#insn-00bd6cf0)

~~~json
{
  "source": "00bd6cf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6cf4`](#insn-00bd6cf4)

~~~json
{
  "source": "00bd6cf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6d00`](#insn-00bd6d00)

~~~json
{
  "source": "00bd6d00",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6d04`](#insn-00bd6d04)

~~~json
{
  "source": "00bd6d04",
  "target": "00bd6d4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6d0c`](#insn-00bd6d0c)

~~~json
{
  "source": "00bd6d0c",
  "target": "01127df0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127df0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6d14`](#insn-00bd6d14)

~~~json
{
  "source": "00bd6d14",
  "target": "00bd6d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6d28`](#insn-00bd6d28)

~~~json
{
  "source": "00bd6d28",
  "target": "01127df0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127df0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6d30`](#insn-00bd6d30)

~~~json
{
  "source": "00bd6d30",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6d38`](#insn-00bd6d38)

~~~json
{
  "source": "00bd6d38",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6d48`](#insn-00bd6d48)

~~~json
{
  "source": "00bd6d48",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6d4c`](#insn-00bd6d4c)

~~~json
{
  "source": "00bd6d4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6d50`](#insn-00bd6d50)

~~~json
{
  "source": "00bd6d50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
