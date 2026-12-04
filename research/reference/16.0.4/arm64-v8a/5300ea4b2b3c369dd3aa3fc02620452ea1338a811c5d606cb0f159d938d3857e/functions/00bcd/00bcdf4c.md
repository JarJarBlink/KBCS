# 00bcdf4c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcdcc8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdcc8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-6899377d0cbc6f6dd2e56f1f30ebfdf6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdf4c",
  "name": "_ZN8firebase4auth11jnilistener13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9299592532cd30b3e4eb1419be47ba919515a6b6a2df87255f63cf8dd0d8f681",
  "source_text_sha256": "9299592532cd30b3e4eb1419be47ba919515a6b6a2df87255f63cf8dd0d8f681",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdf4c",
        "00bcdfbb"
      ]
    ],
    "bytes_sha256": "b8332527e93ac4ed7359f37d990e53d01149d5dccad9e9d938667b8be042e8d2",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c220](../00c5c/00c5c220.md)
- [00c5c240](../00c5c/00c5c240.md)

## 関連文字列（未確認候補）

~~~text
"com/google/firebase/auth/internal/cpp/JniAuthStateListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 723 bytes

~~~c

void _ZN8firebase4auth11jnilistener13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127b30 == 0) {
    DAT_01127b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniAuthStateListener",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01127b30,&DAT_0030f128,1,&DAT_01127b50,
             "com/google/firebase/auth/internal/cpp/JniAuthStateListener");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdf4c"></a> `00bcdf4c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdf50"></a> `00bcdf50` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdf54"></a> `00bcdf54` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdf58"></a> `00bcdf58` | `d4 2a 00 d0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdf5c"></a> `00bcdf5c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bcdf60"></a> `00bcdf60` | `81 9a 45 f9` | ldr x1,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdf64"></a> `00bcdf64` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcdf68"></a> `00bcdf68` | `41 01 00 b5` | cbnz x1,0x00bcdf90 | `CONDITIONAL_JUMP`
<a id="insn-00bcdf6c"></a> `00bcdf6c` | `43 b7 ff 90` | adrp x3,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdf70"></a> `00bcdf70` | `63 28 2f 91` | add x3,x3,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdf74"></a> `00bcdf74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdf78"></a> `00bcdf78` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bcdf7c"></a> `00bcdf7c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcdf80"></a> `00bcdf80` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bcdf84"></a> `00bcdf84` | `af 38 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdf88"></a> `00bcdf88` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bcdf8c"></a> `00bcdf8c` | `80 9a 05 f9` | str x0,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdf90"></a> `00bcdf90` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdf94"></a> `00bcdf94` | `02 ba ff d0` | adrp x2,0x30f000 | `FALL_THROUGH`
<a id="insn-00bcdf98"></a> `00bcdf98` | `c4 2a 00 d0` | adrp x4,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdf9c"></a> `00bcdf9c` | `45 b7 ff 90` | adrp x5,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdfa0"></a> `00bcdfa0` | `42 a0 04 91` | add x2,x2,#0x128 | `FALL_THROUGH`
<a id="insn-00bcdfa4"></a> `00bcdfa4` | `84 40 2d 91` | add x4,x4,#0xb50 | `FALL_THROUGH`
<a id="insn-00bcdfa8"></a> `00bcdfa8` | `a5 28 2f 91` | add x5,x5,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdfac"></a> `00bcdfac` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bcdfb0"></a> `00bcdfb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdfb4"></a> `00bcdfb4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdfb8"></a> `00bcdfb8` | `9a 38 02 14` | b 0x00c5c220 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdf4c`](#insn-00bcdf4c) 範囲 `[['00bcdf4c', '00bcdf6b']]`
  - `CONDITIONAL_JUMP` [`00bcdf68`](#insn-00bcdf68) → [`00bcdf90`](#insn-00bcdf90)
  - `FALL_THROUGH` [`00bcdf68`](#insn-00bcdf68) → [`00bcdf6c`](#insn-00bcdf6c)
- ブロック [`00bcdf6c`](#insn-00bcdf6c) 範囲 `[['00bcdf6c', '00bcdf8f']]`
  - `FALL_THROUGH` [`00bcdf8c`](#insn-00bcdf8c) → [`00bcdf90`](#insn-00bcdf90)
- ブロック [`00bcdf90`](#insn-00bcdf90) 範囲 `[['00bcdf90', '00bcdfbb']]`

## 命令位置別の参照

- [`00bcdf4c`](#insn-00bcdf4c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdf50`](#insn-00bcdf50) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdf60`](#insn-00bcdf60) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdf68`](#insn-00bcdf68) → [`00bcdf90`](#insn-00bcdf90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdf70`](#insn-00bcdf70) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdf84`](#insn-00bcdf84) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcdf8c`](#insn-00bcdf8c) → `01127b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdf90`](#insn-00bcdf90) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfa0`](#insn-00bcdfa0) → `0030f128`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfa4`](#insn-00bcdfa4) → `01127b50`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdfa8`](#insn-00bcdfa8) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdfb8`](#insn-00bcdfb8) → [`00c5c220`](../00c5c/00c5c220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c220` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdf4c`](#insn-00bcdf4c)

~~~json
{
  "source": "00bcdf4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdf50`](#insn-00bcdf50)

~~~json
{
  "source": "00bcdf50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdf60`](#insn-00bcdf60)

~~~json
{
  "source": "00bcdf60",
  "target": "01127b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdf68`](#insn-00bcdf68)

~~~json
{
  "source": "00bcdf68",
  "target": "00bcdf90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdf70`](#insn-00bcdf70)

~~~json
{
  "source": "00bcdf70",
  "target": "002b5bca",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5bca",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b5bca",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcdf84`](#insn-00bcdf84)

~~~json
{
  "source": "00bcdf84",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdf8c`](#insn-00bcdf8c)

~~~json
{
  "source": "00bcdf8c",
  "target": "01127b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdf90`](#insn-00bcdf90)

~~~json
{
  "source": "00bcdf90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfa0`](#insn-00bcdfa0)

~~~json
{
  "source": "00bcdfa0",
  "target": "0030f128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfa4`](#insn-00bcdfa4)

~~~json
{
  "source": "00bcdfa4",
  "target": "01127b50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdfa8`](#insn-00bcdfa8)

~~~json
{
  "source": "00bcdfa8",
  "target": "002b5bca",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5bca",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b5bca",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcdfb8`](#insn-00bcdfb8)

~~~json
{
  "source": "00bcdfb8",
  "target": "00c5c220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
