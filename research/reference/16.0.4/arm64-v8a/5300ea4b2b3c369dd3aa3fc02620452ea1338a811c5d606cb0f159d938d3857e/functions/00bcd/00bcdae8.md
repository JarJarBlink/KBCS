# 00bcdae8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd864`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd864.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-69bfe2406a1e0a921ee5c01b29755466)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdae8",
  "name": "_ZN8firebase4auth17signinmethodquery12ReleaseClassEP7_JNIEnv",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9d5bdf0c0bc98edb8e49ab10cfa5a55c0b200dce37112e50dde8789578100927",
  "source_text_sha256": "9d5bdf0c0bc98edb8e49ab10cfa5a55c0b200dce37112e50dde8789578100927",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdae8",
        "00bcdb57"
      ]
    ],
    "bytes_sha256": "720ea996bf579e2a890668823665260890de29564097dd84fffb4affc11dc80e",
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

## 疑似コード / UTF-8 392 bytes

~~~c

void _ZN8firebase4auth17signinmethodquery12ReleaseClassEP7_JNIEnv(long *param_1)

{
  if (DAT_01127b10 != 0) {
    if (DAT_01127b18 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01127b18 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01127b10);
    DAT_01127b10 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdae8"></a> `00bcdae8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcdaec"></a> `00bcdaec` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdaf0"></a> `00bcdaf0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcdaf4"></a> `00bcdaf4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcdaf8"></a> `00bcdaf8` | `d4 2a 00 d0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdafc"></a> `00bcdafc` | `81 8a 45 f9` | ldr x1,[x20, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcdb00"></a> `00bcdb00` | `41 02 00 b4` | cbz x1,0x00bcdb48 | `CONDITIONAL_JUMP`
<a id="insn-00bcdb04"></a> `00bcdb04` | `d5 2a 00 d0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdb08"></a> `00bcdb08` | `a8 62 6c 39` | ldrb w8,[x21, #0xb18] | `FALL_THROUGH`
<a id="insn-00bcdb0c"></a> `00bcdb0c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcdb10"></a> `00bcdb10` | `c8 00 00 34` | cbz w8,0x00bcdb28 | `CONDITIONAL_JUMP`
<a id="insn-00bcdb14"></a> `00bcdb14` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcdb18"></a> `00bcdb18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdb1c"></a> `00bcdb1c` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bcdb20"></a> `00bcdb20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcdb24"></a> `00bcdb24` | `bf 62 2c 39` | strb wzr,[x21, #0xb18] | `FALL_THROUGH`
<a id="insn-00bcdb28"></a> `00bcdb28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdb2c"></a> `00bcdb2c` | `d9 39 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdb30"></a> `00bcdb30` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcdb34"></a> `00bcdb34` | `81 8a 45 f9` | ldr x1,[x20, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcdb38"></a> `00bcdb38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdb3c"></a> `00bcdb3c` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bcdb40"></a> `00bcdb40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcdb44"></a> `00bcdb44` | `9f 8a 05 f9` | str xzr,[x20, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcdb48"></a> `00bcdb48` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcdb4c"></a> `00bcdb4c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdb50"></a> `00bcdb50` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcdb54"></a> `00bcdb54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdae8`](#insn-00bcdae8) 範囲 `[['00bcdae8', '00bcdb03']]`
  - `CONDITIONAL_JUMP` [`00bcdb00`](#insn-00bcdb00) → [`00bcdb48`](#insn-00bcdb48)
  - `FALL_THROUGH` [`00bcdb00`](#insn-00bcdb00) → [`00bcdb04`](#insn-00bcdb04)
- ブロック [`00bcdb04`](#insn-00bcdb04) 範囲 `[['00bcdb04', '00bcdb13']]`
  - `CONDITIONAL_JUMP` [`00bcdb10`](#insn-00bcdb10) → [`00bcdb28`](#insn-00bcdb28)
  - `FALL_THROUGH` [`00bcdb10`](#insn-00bcdb10) → [`00bcdb14`](#insn-00bcdb14)
- ブロック [`00bcdb14`](#insn-00bcdb14) 範囲 `[['00bcdb14', '00bcdb27']]`
  - `FALL_THROUGH` [`00bcdb24`](#insn-00bcdb24) → [`00bcdb28`](#insn-00bcdb28)
- ブロック [`00bcdb28`](#insn-00bcdb28) 範囲 `[['00bcdb28', '00bcdb47']]`
  - `FALL_THROUGH` [`00bcdb44`](#insn-00bcdb44) → [`00bcdb48`](#insn-00bcdb48)
- ブロック [`00bcdb48`](#insn-00bcdb48) 範囲 `[['00bcdb48', '00bcdb57']]`

## 命令位置別の参照

- [`00bcdae8`](#insn-00bcdae8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdaec`](#insn-00bcdaec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdaf0`](#insn-00bcdaf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdafc`](#insn-00bcdafc) → `01127b10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdb00`](#insn-00bcdb00) → [`00bcdb48`](#insn-00bcdb48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdb08`](#insn-00bcdb08) → `01127b18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcdb10`](#insn-00bcdb10) → [`00bcdb28`](#insn-00bcdb28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdb24`](#insn-00bcdb24) → `01127b18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcdb2c`](#insn-00bcdb2c) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bcdb34`](#insn-00bcdb34) → `01127b10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdb44`](#insn-00bcdb44) → `01127b10`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdb48`](#insn-00bcdb48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdb4c`](#insn-00bcdb4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdae8`](#insn-00bcdae8)

~~~json
{
  "source": "00bcdae8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdaec`](#insn-00bcdaec)

~~~json
{
  "source": "00bcdaec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdaf0`](#insn-00bcdaf0)

~~~json
{
  "source": "00bcdaf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdafc`](#insn-00bcdafc)

~~~json
{
  "source": "00bcdafc",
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
- 参照命令 [`00bcdb00`](#insn-00bcdb00)

~~~json
{
  "source": "00bcdb00",
  "target": "00bcdb48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdb08`](#insn-00bcdb08)

~~~json
{
  "source": "00bcdb08",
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
- 参照命令 [`00bcdb10`](#insn-00bcdb10)

~~~json
{
  "source": "00bcdb10",
  "target": "00bcdb28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdb24`](#insn-00bcdb24)

~~~json
{
  "source": "00bcdb24",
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
- 参照命令 [`00bcdb2c`](#insn-00bcdb2c)

~~~json
{
  "source": "00bcdb2c",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdb34`](#insn-00bcdb34)

~~~json
{
  "source": "00bcdb34",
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
- 参照命令 [`00bcdb44`](#insn-00bcdb44)

~~~json
{
  "source": "00bcdb44",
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
- 参照命令 [`00bcdb48`](#insn-00bcdb48)

~~~json
{
  "source": "00bcdb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdb4c`](#insn-00bcdb4c)

~~~json
{
  "source": "00bcdb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
