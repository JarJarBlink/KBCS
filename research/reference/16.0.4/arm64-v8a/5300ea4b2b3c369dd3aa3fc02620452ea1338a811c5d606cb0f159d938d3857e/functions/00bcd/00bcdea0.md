# 00bcdea0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcdc1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-0a4b5e66c95e7c4439d91cad8dcadaa0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdea0",
  "name": "_ZN8firebase4auth11jnilistener14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "70d44fc981c41c0abba0977e8148f09036d42e4b149e27bc77753102b68122c5",
  "source_text_sha256": "70d44fc981c41c0abba0977e8148f09036d42e4b149e27bc77753102b68122c5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdea0",
        "00bcdf0f"
      ]
    ],
    "bytes_sha256": "c06f11e2465b8359cf9bd646e7ae0e607b8fa39040b79eb8b4ef4a9eee318f53",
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

- [00c5c240](../00c5c/00c5c240.md)
- [00c5c260](../00c5c/00c5c260.md)

## 関連文字列（未確認候補）

~~~text
"com/google/firebase/auth/internal/cpp/JniAuthStateListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 934 bytes

~~~c

void _ZN8firebase4auth11jnilistener14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* try { // try from 00bcdea4 to 00ccdebb has its CatchHandler @ 00bcfbec */
                    /* try { // try from 00bcdebc to 00ccdf17 has its CatchHandler @ 00bcd8b8 */
  if (DAT_01127b30 == 0) {
    DAT_01127b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniAuthStateListener",0);
  }
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01127b30,&PTR_s_<init>_00c92e80,2,&DAT_01127b40,
             "com/google/firebase/auth/internal/cpp/JniAuthStateListener");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdea0"></a> `00bcdea0` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdea4"></a> `00bcdea4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdea8"></a> `00bcdea8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdeac"></a> `00bcdeac` | `d4 2a 00 d0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdeb0"></a> `00bcdeb0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bcdeb4"></a> `00bcdeb4` | `81 9a 45 f9` | ldr x1,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdeb8"></a> `00bcdeb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcdebc"></a> `00bcdebc` | `41 01 00 b5` | cbnz x1,0x00bcdee4 | `CONDITIONAL_JUMP`
<a id="insn-00bcdec0"></a> `00bcdec0` | `43 b7 ff 90` | adrp x3,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdec4"></a> `00bcdec4` | `63 28 2f 91` | add x3,x3,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdec8"></a> `00bcdec8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdecc"></a> `00bcdecc` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bcded0"></a> `00bcded0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcded4"></a> `00bcded4` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bcded8"></a> `00bcded8` | `da 38 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdedc"></a> `00bcdedc` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bcdee0"></a> `00bcdee0` | `80 9a 05 f9` | str x0,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdee4"></a> `00bcdee4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdee8"></a> `00bcdee8` | `22 06 00 b0` | adrp x2,0xc92000 | `FALL_THROUGH`
<a id="insn-00bcdeec"></a> `00bcdeec` | `c4 2a 00 d0` | adrp x4,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdef0"></a> `00bcdef0` | `45 b7 ff 90` | adrp x5,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdef4"></a> `00bcdef4` | `42 00 3a 91` | add x2,x2,#0xe80 | `FALL_THROUGH`
<a id="insn-00bcdef8"></a> `00bcdef8` | `84 00 2d 91` | add x4,x4,#0xb40 | `FALL_THROUGH`
<a id="insn-00bcdefc"></a> `00bcdefc` | `a5 28 2f 91` | add x5,x5,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdf00"></a> `00bcdf00` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00bcdf04"></a> `00bcdf04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcdf08"></a> `00bcdf08` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdf0c"></a> `00bcdf0c` | `d5 38 02 14` | b 0x00c5c260 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdea0`](#insn-00bcdea0) 範囲 `[['00bcdea0', '00bcdea3']]`
  - `FALL_THROUGH` [`00bcdea0`](#insn-00bcdea0) → [`00bcdea4`](#insn-00bcdea4)
- ブロック [`00bcdea4`](#insn-00bcdea4) 範囲 `[['00bcdea4', '00bcdebb']]`
  - `FALL_THROUGH` [`00bcdeb8`](#insn-00bcdeb8) → [`00bcdebc`](#insn-00bcdebc)
- ブロック [`00bcdebc`](#insn-00bcdebc) 範囲 `[['00bcdebc', '00bcdebf']]`
  - `CONDITIONAL_JUMP` [`00bcdebc`](#insn-00bcdebc) → [`00bcdee4`](#insn-00bcdee4)
  - `FALL_THROUGH` [`00bcdebc`](#insn-00bcdebc) → [`00bcdec0`](#insn-00bcdec0)
- ブロック [`00bcdec0`](#insn-00bcdec0) 範囲 `[['00bcdec0', '00bcdee3']]`
  - `FALL_THROUGH` [`00bcdee0`](#insn-00bcdee0) → [`00bcdee4`](#insn-00bcdee4)
- ブロック [`00bcdee4`](#insn-00bcdee4) 範囲 `[['00bcdee4', '00bcdf0f']]`

## 命令位置別の参照

- [`00bcdea0`](#insn-00bcdea0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdea4`](#insn-00bcdea4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdeb4`](#insn-00bcdeb4) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdebc`](#insn-00bcdebc) → [`00bcdee4`](#insn-00bcdee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdec4`](#insn-00bcdec4) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcded8`](#insn-00bcded8) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcdee0`](#insn-00bcdee0) → `01127b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdee4`](#insn-00bcdee4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdef4`](#insn-00bcdef4) → `00c92e80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcdef8`](#insn-00bcdef8) → `01127b40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdefc`](#insn-00bcdefc) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdf0c`](#insn-00bcdf0c) → [`00c5c260`](../00c5c/00c5c260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c260` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdea0`](#insn-00bcdea0)

~~~json
{
  "source": "00bcdea0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdea4`](#insn-00bcdea4)

~~~json
{
  "source": "00bcdea4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdeb4`](#insn-00bcdeb4)

~~~json
{
  "source": "00bcdeb4",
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
- 参照命令 [`00bcdebc`](#insn-00bcdebc)

~~~json
{
  "source": "00bcdebc",
  "target": "00bcdee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdec4`](#insn-00bcdec4)

~~~json
{
  "source": "00bcdec4",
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
- 参照命令 [`00bcded8`](#insn-00bcded8)

~~~json
{
  "source": "00bcded8",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdee0`](#insn-00bcdee0)

~~~json
{
  "source": "00bcdee0",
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
- 参照命令 [`00bcdee4`](#insn-00bcdee4)

~~~json
{
  "source": "00bcdee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdef4`](#insn-00bcdef4)

~~~json
{
  "source": "00bcdef4",
  "target": "00c92e80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92e80",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcdef8`](#insn-00bcdef8)

~~~json
{
  "source": "00bcdef8",
  "target": "01127b40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdefc`](#insn-00bcdefc)

~~~json
{
  "source": "00bcdefc",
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
- 参照命令 [`00bcdf0c`](#insn-00bcdf0c)

~~~json
{
  "source": "00bcdf0c",
  "target": "00c5c260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
