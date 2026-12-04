# 00bba4ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba228`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba228.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-3b84693c6f230fe1c0f430abc1355be1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba4ac",
  "name": "_ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5886373da71df5fc9f7c92840813dcfb77d461b0b8a053e739c8b0c20af56c98",
  "source_text_sha256": "5886373da71df5fc9f7c92840813dcfb77d461b0b8a053e739c8b0c20af56c98",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba4ac",
        "00bba51b"
      ]
    ],
    "bytes_sha256": "578108d1ca68082dd5348066413c1c0c85c52464fa52d23818e4339a8e8f7686",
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
"%PG%com/google/firebase/messaging/cpp/RegistrationIntentService"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 957 bytes

~~~c

void _ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127658 == 0) {
    DAT_01127658 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/messaging/cpp/RegistrationIntentService",0);
  }
                    /* try { // try from 00bba4f4 to 00cba4fb has its CatchHandler @ 00bba544 */
                    /* try { // try from 00bba4fc to 00cba53b has its CatchHandler @ 00bba4a0 */
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01127658,&PTR_s_<init>_00c926f8,1,&DAT_01127668,
             "com/google/firebase/messaging/cpp/RegistrationIntentService");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bba4ac"></a> `00bba4ac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba4b0"></a> `00bba4b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba4b4"></a> `00bba4b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba4b8"></a> `00bba4b8` | `74 2b 00 b0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bba4bc"></a> `00bba4bc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bba4c0"></a> `00bba4c0` | `81 2e 43 f9` | ldr x1,[x20, #0x658] | `FALL_THROUGH`
<a id="insn-00bba4c4"></a> `00bba4c4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bba4c8"></a> `00bba4c8` | `41 01 00 b5` | cbnz x1,0x00bba4f0 | `CONDITIONAL_JUMP`
<a id="insn-00bba4cc"></a> `00bba4cc` | `e3 b7 ff f0` | adrp x3,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bba4d0"></a> `00bba4d0` | `63 78 2d 91` | add x3,x3,#0xb5e | `FALL_THROUGH`
<a id="insn-00bba4d4"></a> `00bba4d4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bba4d8"></a> `00bba4d8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bba4dc"></a> `00bba4dc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bba4e0"></a> `00bba4e0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bba4e4"></a> `00bba4e4` | `57 87 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bba4e8"></a> `00bba4e8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bba4ec"></a> `00bba4ec` | `80 2e 03 f9` | str x0,[x20, #0x658] | `FALL_THROUGH`
<a id="insn-00bba4f0"></a> `00bba4f0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba4f4"></a> `00bba4f4` | `c2 06 00 90` | adrp x2,0xc92000 | `FALL_THROUGH`
<a id="insn-00bba4f8"></a> `00bba4f8` | `64 2b 00 b0` | adrp x4,0x1127000 | `FALL_THROUGH`
<a id="insn-00bba4fc"></a> `00bba4fc` | `e5 b7 ff f0` | adrp x5,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bba500"></a> `00bba500` | `42 e0 1b 91` | add x2,x2,#0x6f8 | `FALL_THROUGH`
<a id="insn-00bba504"></a> `00bba504` | `84 a0 19 91` | add x4,x4,#0x668 | `FALL_THROUGH`
<a id="insn-00bba508"></a> `00bba508` | `a5 78 2d 91` | add x5,x5,#0xb5e | `FALL_THROUGH`
<a id="insn-00bba50c"></a> `00bba50c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bba510"></a> `00bba510` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bba514"></a> `00bba514` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba518"></a> `00bba518` | `52 87 02 14` | b 0x00c5c260 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba4ac`](#insn-00bba4ac) 範囲 `[['00bba4ac', '00bba4cb']]`
  - `CONDITIONAL_JUMP` [`00bba4c8`](#insn-00bba4c8) → [`00bba4f0`](#insn-00bba4f0)
  - `FALL_THROUGH` [`00bba4c8`](#insn-00bba4c8) → [`00bba4cc`](#insn-00bba4cc)
- ブロック [`00bba4cc`](#insn-00bba4cc) 範囲 `[['00bba4cc', '00bba4ef']]`
  - `FALL_THROUGH` [`00bba4ec`](#insn-00bba4ec) → [`00bba4f0`](#insn-00bba4f0)
- ブロック [`00bba4f0`](#insn-00bba4f0) 範囲 `[['00bba4f0', '00bba4f3']]`
  - `FALL_THROUGH` [`00bba4f0`](#insn-00bba4f0) → [`00bba4f4`](#insn-00bba4f4)
- ブロック [`00bba4f4`](#insn-00bba4f4) 範囲 `[['00bba4f4', '00bba4fb']]`
  - `FALL_THROUGH` [`00bba4f8`](#insn-00bba4f8) → [`00bba4fc`](#insn-00bba4fc)
- ブロック [`00bba4fc`](#insn-00bba4fc) 範囲 `[['00bba4fc', '00bba51b']]`

## 命令位置別の参照

- [`00bba4ac`](#insn-00bba4ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba4b0`](#insn-00bba4b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba4c0`](#insn-00bba4c0) → `01127658`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba4c8`](#insn-00bba4c8) → [`00bba4f0`](#insn-00bba4f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba4d0`](#insn-00bba4d0) → `002b9b5e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bba4e4`](#insn-00bba4e4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bba4ec`](#insn-00bba4ec) → `01127658`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba4f0`](#insn-00bba4f0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba500`](#insn-00bba500) → `00c926f8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bba504`](#insn-00bba504) → `01127668`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba508`](#insn-00bba508) → `002b9b5e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bba518`](#insn-00bba518) → [`00c5c260`](../00c5c/00c5c260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c260` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba4ac`](#insn-00bba4ac)

~~~json
{
  "source": "00bba4ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba4b0`](#insn-00bba4b0)

~~~json
{
  "source": "00bba4b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba4c0`](#insn-00bba4c0)

~~~json
{
  "source": "00bba4c0",
  "target": "01127658",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127658",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bba4c8`](#insn-00bba4c8)

~~~json
{
  "source": "00bba4c8",
  "target": "00bba4f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba4d0`](#insn-00bba4d0)

~~~json
{
  "source": "00bba4d0",
  "target": "002b9b5e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9b5a",
  "offset": 4,
  "size": 64,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002b9b5a",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bba4e4`](#insn-00bba4e4)

~~~json
{
  "source": "00bba4e4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba4ec`](#insn-00bba4ec)

~~~json
{
  "source": "00bba4ec",
  "target": "01127658",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127658",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bba4f0`](#insn-00bba4f0)

~~~json
{
  "source": "00bba4f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba500`](#insn-00bba500)

~~~json
{
  "source": "00bba500",
  "target": "00c926f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c926f8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bba504`](#insn-00bba504)

~~~json
{
  "source": "00bba504",
  "target": "01127668",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba508`](#insn-00bba508)

~~~json
{
  "source": "00bba508",
  "target": "002b9b5e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9b5a",
  "offset": 4,
  "size": 64,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002b9b5a",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bba518`](#insn-00bba518)

~~~json
{
  "source": "00bba518",
  "target": "00c5c260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
