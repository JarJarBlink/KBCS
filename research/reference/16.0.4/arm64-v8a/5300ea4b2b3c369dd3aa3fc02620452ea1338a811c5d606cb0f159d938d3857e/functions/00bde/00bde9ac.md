# 00bde9ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde728`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde728.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-e4b43f063249669e34313319a713d194)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bde9ac",
  "name": "_ZN8firebase4auth8userinfo14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2652d82e6224472bbbc7a59330600f164b5400c146c21a6649a2bff3d5aec4f1",
  "source_text_sha256": "2652d82e6224472bbbc7a59330600f164b5400c146c21a6649a2bff3d5aec4f1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bde9ac",
        "00bdea1b"
      ]
    ],
    "bytes_sha256": "65729f57ed03d5dc2a831581b6db7e00d0df7ef645a8fe7f336e8bf8b4bf748f",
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
"%PG%com/google/firebase/auth/UserInfo"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 849 bytes

~~~c

void _ZN8firebase4auth8userinfo14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011280f0 == 0) {
                    /* try { // try from 00bde9d8 to 00cde9e3 has its CatchHandler @ 00bdfe74 */
    DAT_011280f0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/UserInfo",0);
  }
                    /* try { // try from 00bde9f8 to 00cdea23 has its CatchHandler @ 00bdfe94 */
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_011280f0,&PTR_s_getUid_00c93a90,7,&DAT_01128100,
             "com/google/firebase/auth/UserInfo");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bde9ac"></a> `00bde9ac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bde9b0"></a> `00bde9b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde9b4"></a> `00bde9b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bde9b8"></a> `00bde9b8` | `54 2a 00 d0` | adrp x20,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde9bc"></a> `00bde9bc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bde9c0"></a> `00bde9c0` | `81 7a 40 f9` | ldr x1,[x20, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde9c4"></a> `00bde9c4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bde9c8"></a> `00bde9c8` | `41 01 00 b5` | cbnz x1,0x00bde9f0 | `CONDITIONAL_JUMP`
<a id="insn-00bde9cc"></a> `00bde9cc` | `83 b6 ff f0` | adrp x3,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bde9d0"></a> `00bde9d0` | `63 b0 1d 91` | add x3,x3,#0x76c | `FALL_THROUGH`
<a id="insn-00bde9d4"></a> `00bde9d4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde9d8"></a> `00bde9d8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bde9dc"></a> `00bde9dc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bde9e0"></a> `00bde9e0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bde9e4"></a> `00bde9e4` | `17 f6 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bde9e8"></a> `00bde9e8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bde9ec"></a> `00bde9ec` | `80 7a 00 f9` | str x0,[x20, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde9f0"></a> `00bde9f0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde9f4"></a> `00bde9f4` | `a2 05 00 b0` | adrp x2,0xc93000 | `FALL_THROUGH`
<a id="insn-00bde9f8"></a> `00bde9f8` | `44 2a 00 d0` | adrp x4,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde9fc"></a> `00bde9fc` | `85 b6 ff f0` | adrp x5,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bdea00"></a> `00bdea00` | `42 40 2a 91` | add x2,x2,#0xa90 | `FALL_THROUGH`
<a id="insn-00bdea04"></a> `00bdea04` | `84 00 04 91` | add x4,x4,#0x100 | `FALL_THROUGH`
<a id="insn-00bdea08"></a> `00bdea08` | `a5 b0 1d 91` | add x5,x5,#0x76c | `FALL_THROUGH`
<a id="insn-00bdea0c"></a> `00bdea0c` | `e3 00 80 52` | mov w3,#0x7 | `FALL_THROUGH`
<a id="insn-00bdea10"></a> `00bdea10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdea14"></a> `00bdea14` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdea18"></a> `00bdea18` | `12 f6 01 14` | b 0x00c5c260 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bde9ac`](#insn-00bde9ac) 範囲 `[['00bde9ac', '00bde9cb']]`
  - `CONDITIONAL_JUMP` [`00bde9c8`](#insn-00bde9c8) → [`00bde9f0`](#insn-00bde9f0)
  - `FALL_THROUGH` [`00bde9c8`](#insn-00bde9c8) → [`00bde9cc`](#insn-00bde9cc)
- ブロック [`00bde9cc`](#insn-00bde9cc) 範囲 `[['00bde9cc', '00bde9d7']]`
  - `FALL_THROUGH` [`00bde9d4`](#insn-00bde9d4) → [`00bde9d8`](#insn-00bde9d8)
- ブロック [`00bde9d8`](#insn-00bde9d8) 範囲 `[['00bde9d8', '00bde9ef']]`
  - `FALL_THROUGH` [`00bde9ec`](#insn-00bde9ec) → [`00bde9f0`](#insn-00bde9f0)
- ブロック [`00bde9f0`](#insn-00bde9f0) 範囲 `[['00bde9f0', '00bde9f7']]`
  - `FALL_THROUGH` [`00bde9f4`](#insn-00bde9f4) → [`00bde9f8`](#insn-00bde9f8)
- ブロック [`00bde9f8`](#insn-00bde9f8) 範囲 `[['00bde9f8', '00bdea1b']]`

## 命令位置別の参照

- [`00bde9ac`](#insn-00bde9ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde9b0`](#insn-00bde9b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde9c0`](#insn-00bde9c0) → `011280f0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde9c8`](#insn-00bde9c8) → [`00bde9f0`](#insn-00bde9f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde9d0`](#insn-00bde9d0) → `002b176c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bde9e4`](#insn-00bde9e4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bde9ec`](#insn-00bde9ec) → `011280f0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde9f0`](#insn-00bde9f0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdea00`](#insn-00bdea00) → `00c93a90`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdea04`](#insn-00bdea04) → `01128100`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdea08`](#insn-00bdea08) → `002b176c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdea18`](#insn-00bdea18) → [`00c5c260`](../00c5c/00c5c260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c260` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bde9ac`](#insn-00bde9ac)

~~~json
{
  "source": "00bde9ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde9b0`](#insn-00bde9b0)

~~~json
{
  "source": "00bde9b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde9c0`](#insn-00bde9c0)

~~~json
{
  "source": "00bde9c0",
  "target": "011280f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011280f0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde9c8`](#insn-00bde9c8)

~~~json
{
  "source": "00bde9c8",
  "target": "00bde9f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde9d0`](#insn-00bde9d0)

~~~json
{
  "source": "00bde9d0",
  "target": "002b176c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1768",
  "offset": 4,
  "size": 38,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f557365",
  "capture_start": "002b1768",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bde9e4`](#insn-00bde9e4)

~~~json
{
  "source": "00bde9e4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde9ec`](#insn-00bde9ec)

~~~json
{
  "source": "00bde9ec",
  "target": "011280f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011280f0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde9f0`](#insn-00bde9f0)

~~~json
{
  "source": "00bde9f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdea00`](#insn-00bdea00)

~~~json
{
  "source": "00bdea00",
  "target": "00c93a90",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c93a90",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdea04`](#insn-00bdea04)

~~~json
{
  "source": "00bdea04",
  "target": "01128100",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128100",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdea08`](#insn-00bdea08)

~~~json
{
  "source": "00bdea08",
  "target": "002b176c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1768",
  "offset": 4,
  "size": 38,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f557365",
  "capture_start": "002b1768",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdea18`](#insn-00bdea18)

~~~json
{
  "source": "00bdea18",
  "target": "00c5c260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
