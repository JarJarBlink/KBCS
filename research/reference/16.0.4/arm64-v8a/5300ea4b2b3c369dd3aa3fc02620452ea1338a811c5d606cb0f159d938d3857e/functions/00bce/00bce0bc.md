# 00bce0bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcde38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-f725d924926a2ecf6d291ee3a5b907ea)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bce0bc",
  "name": "_ZN8firebase4auth21jni_id_token_listener10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e06a6ecc51dce310e80bd7c0513a2713f4495840aa23cc26f8b334d1da3de196",
  "source_text_sha256": "e06a6ecc51dce310e80bd7c0513a2713f4495840aa23cc26f8b334d1da3de196",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bce0bc",
        "00bce0ff"
      ]
    ],
    "bytes_sha256": "9eee07793ca9d151c8e7b5e9e92dddb4034aba1bc728f848b02db8e48ad4580a",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c240](../00c5c/00c5c240.md)

## 関連文字列（未確認候補）

~~~text
"com/google/firebase/auth/internal/cpp/JniIdTokenListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 602 bytes

~~~c

long _ZN8firebase4auth21jni_id_token_listener10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* try { // try from 00bce0cc to 00cce177 has its CatchHandler @ 00bcd8b8 */
  if (DAT_01127b58 == 0) {
    DAT_01127b58 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniIdTokenListener",0);
  }
  return DAT_01127b58;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bce0bc"></a> `00bce0bc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bce0c0"></a> `00bce0c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bce0c4"></a> `00bce0c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bce0c8"></a> `00bce0c8` | `d3 2a 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bce0cc"></a> `00bce0cc` | `68 ae 45 f9` | ldr x8,[x19, #0xb58] | `FALL_THROUGH`
<a id="insn-00bce0d0"></a> `00bce0d0` | `08 01 00 b5` | cbnz x8,0x00bce0f0 | `CONDITIONAL_JUMP`
<a id="insn-00bce0d4"></a> `00bce0d4` | `e3 b6 ff 90` | adrp x3,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bce0d8"></a> `00bce0d8` | `63 c0 25 91` | add x3,x3,#0x970 | `FALL_THROUGH`
<a id="insn-00bce0dc"></a> `00bce0dc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bce0e0"></a> `00bce0e0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bce0e4"></a> `00bce0e4` | `57 38 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bce0e8"></a> `00bce0e8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bce0ec"></a> `00bce0ec` | `60 ae 05 f9` | str x0,[x19, #0xb58] | `FALL_THROUGH`
<a id="insn-00bce0f0"></a> `00bce0f0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bce0f4"></a> `00bce0f4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bce0f8"></a> `00bce0f8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bce0fc"></a> `00bce0fc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bce0bc`](#insn-00bce0bc) 範囲 `[['00bce0bc', '00bce0cb']]`
  - `FALL_THROUGH` [`00bce0c8`](#insn-00bce0c8) → [`00bce0cc`](#insn-00bce0cc)
- ブロック [`00bce0cc`](#insn-00bce0cc) 範囲 `[['00bce0cc', '00bce0d3']]`
  - `CONDITIONAL_JUMP` [`00bce0d0`](#insn-00bce0d0) → [`00bce0f0`](#insn-00bce0f0)
  - `FALL_THROUGH` [`00bce0d0`](#insn-00bce0d0) → [`00bce0d4`](#insn-00bce0d4)
- ブロック [`00bce0d4`](#insn-00bce0d4) 範囲 `[['00bce0d4', '00bce0ef']]`
  - `FALL_THROUGH` [`00bce0ec`](#insn-00bce0ec) → [`00bce0f0`](#insn-00bce0f0)
- ブロック [`00bce0f0`](#insn-00bce0f0) 範囲 `[['00bce0f0', '00bce0ff']]`

## 命令位置別の参照

- [`00bce0bc`](#insn-00bce0bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bce0c0`](#insn-00bce0c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bce0cc`](#insn-00bce0cc) → `01127b58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bce0d0`](#insn-00bce0d0) → [`00bce0f0`](#insn-00bce0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bce0d8`](#insn-00bce0d8) → `002aa970`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bce0e4`](#insn-00bce0e4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bce0ec`](#insn-00bce0ec) → `01127b58`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bce0f0`](#insn-00bce0f0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bce0bc`](#insn-00bce0bc)

~~~json
{
  "source": "00bce0bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bce0c0`](#insn-00bce0c0)

~~~json
{
  "source": "00bce0c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bce0cc`](#insn-00bce0cc)

~~~json
{
  "source": "00bce0cc",
  "target": "01127b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bce0d0`](#insn-00bce0d0)

~~~json
{
  "source": "00bce0d0",
  "target": "00bce0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bce0d8`](#insn-00bce0d8)

~~~json
{
  "source": "00bce0d8",
  "target": "002aa970",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa970",
  "offset": 0,
  "size": 57,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002aa970",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bce0e4`](#insn-00bce0e4)

~~~json
{
  "source": "00bce0e4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bce0ec`](#insn-00bce0ec)

~~~json
{
  "source": "00bce0ec",
  "target": "01127b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bce0f0`](#insn-00bce0f0)

~~~json
{
  "source": "00bce0f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
