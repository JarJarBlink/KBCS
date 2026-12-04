# 00bdecf4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdea70`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea70.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-0411bf7ad3442d7cd7589092842c8691)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdecf4",
  "name": "_ZN8firebase4auth8metadata14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c4a5c1b1f894b307671dd8183402093e3abbd6db26b8f072fbfc65d1ae1847f4",
  "source_text_sha256": "c4a5c1b1f894b307671dd8183402093e3abbd6db26b8f072fbfc65d1ae1847f4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdecf4",
        "00bded63"
      ]
    ],
    "bytes_sha256": "9ffd993d15ebc6171187ff236ebebad375634573a660e7923bd00368cac7029b",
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
"%PG%com/google/firebase/auth/FirebaseUserMetadata"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 695 bytes

~~~c

void _ZN8firebase4auth8metadata14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01128140 == 0) {
    DAT_01128140 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseUserMetadata",0);
  }
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01128140,&PTR_s_getLastSignInTimestamp_00c93b38,2,&DAT_01128150,
             "com/google/firebase/auth/FirebaseUserMetadata");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdecf4"></a> `00bdecf4` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdecf8"></a> `00bdecf8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdecfc"></a> `00bdecfc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bded00"></a> `00bded00` | `54 2a 00 d0` | adrp x20,0x1128000 | `FALL_THROUGH`
<a id="insn-00bded04"></a> `00bded04` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bded08"></a> `00bded08` | `81 a2 40 f9` | ldr x1,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bded0c"></a> `00bded0c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bded10"></a> `00bded10` | `41 01 00 b5` | cbnz x1,0x00bded38 | `CONDITIONAL_JUMP`
<a id="insn-00bded14"></a> `00bded14` | `03 b7 ff 90` | adrp x3,0x2be000 | `FALL_THROUGH`
<a id="insn-00bded18"></a> `00bded18` | `63 dc 28 91` | add x3,x3,#0xa37 | `FALL_THROUGH`
<a id="insn-00bded1c"></a> `00bded1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bded20"></a> `00bded20` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bded24"></a> `00bded24` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bded28"></a> `00bded28` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bded2c"></a> `00bded2c` | `45 f5 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bded30"></a> `00bded30` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bded34"></a> `00bded34` | `80 a2 00 f9` | str x0,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bded38"></a> `00bded38` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bded3c"></a> `00bded3c` | `a2 05 00 b0` | adrp x2,0xc93000 | `FALL_THROUGH`
<a id="insn-00bded40"></a> `00bded40` | `44 2a 00 d0` | adrp x4,0x1128000 | `FALL_THROUGH`
<a id="insn-00bded44"></a> `00bded44` | `05 b7 ff 90` | adrp x5,0x2be000 | `FALL_THROUGH`
<a id="insn-00bded48"></a> `00bded48` | `42 e0 2c 91` | add x2,x2,#0xb38 | `FALL_THROUGH`
<a id="insn-00bded4c"></a> `00bded4c` | `84 40 05 91` | add x4,x4,#0x150 | `FALL_THROUGH`
<a id="insn-00bded50"></a> `00bded50` | `a5 dc 28 91` | add x5,x5,#0xa37 | `FALL_THROUGH`
<a id="insn-00bded54"></a> `00bded54` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00bded58"></a> `00bded58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bded5c"></a> `00bded5c` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bded60"></a> `00bded60` | `40 f5 01 14` | b 0x00c5c260 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdecf4`](#insn-00bdecf4) 範囲 `[['00bdecf4', '00bded13']]`
  - `CONDITIONAL_JUMP` [`00bded10`](#insn-00bded10) → [`00bded38`](#insn-00bded38)
  - `FALL_THROUGH` [`00bded10`](#insn-00bded10) → [`00bded14`](#insn-00bded14)
- ブロック [`00bded14`](#insn-00bded14) 範囲 `[['00bded14', '00bded37']]`
  - `FALL_THROUGH` [`00bded34`](#insn-00bded34) → [`00bded38`](#insn-00bded38)
- ブロック [`00bded38`](#insn-00bded38) 範囲 `[['00bded38', '00bded63']]`

## 命令位置別の参照

- [`00bdecf4`](#insn-00bdecf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdecf8`](#insn-00bdecf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded08`](#insn-00bded08) → `01128140`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bded10`](#insn-00bded10) → [`00bded38`](#insn-00bded38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded18`](#insn-00bded18) → `002bea37`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded2c`](#insn-00bded2c) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bded34`](#insn-00bded34) → `01128140`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bded38`](#insn-00bded38) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded48`](#insn-00bded48) → `00c93b38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bded4c`](#insn-00bded4c) → `01128150`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bded50`](#insn-00bded50) → `002bea37`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded60`](#insn-00bded60) → [`00c5c260`](../00c5c/00c5c260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c260` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdecf4`](#insn-00bdecf4)

~~~json
{
  "source": "00bdecf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdecf8`](#insn-00bdecf8)

~~~json
{
  "source": "00bdecf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded08`](#insn-00bded08)

~~~json
{
  "source": "00bded08",
  "target": "01128140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128140",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bded10`](#insn-00bded10)

~~~json
{
  "source": "00bded10",
  "target": "00bded38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded18`](#insn-00bded18)

~~~json
{
  "source": "00bded18",
  "target": "002bea37",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bea33",
  "offset": 4,
  "size": 50,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002bea33",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bded2c`](#insn-00bded2c)

~~~json
{
  "source": "00bded2c",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded34`](#insn-00bded34)

~~~json
{
  "source": "00bded34",
  "target": "01128140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128140",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bded38`](#insn-00bded38)

~~~json
{
  "source": "00bded38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded48`](#insn-00bded48)

~~~json
{
  "source": "00bded48",
  "target": "00c93b38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c93b38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bded4c`](#insn-00bded4c)

~~~json
{
  "source": "00bded4c",
  "target": "01128150",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128150",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bded50`](#insn-00bded50)

~~~json
{
  "source": "00bded50",
  "target": "002bea37",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bea33",
  "offset": 4,
  "size": 50,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002bea33",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bded60`](#insn-00bded60)

~~~json
{
  "source": "00bded60",
  "target": "00c5c260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
