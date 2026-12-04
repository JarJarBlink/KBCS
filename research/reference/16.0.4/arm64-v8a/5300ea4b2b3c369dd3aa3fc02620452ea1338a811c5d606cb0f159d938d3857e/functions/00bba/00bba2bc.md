# 00bba2bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba038`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba038.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-1743b07202abfd714ff5135f15df7fa5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba2bc",
  "name": "_ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e2acb41e484384718ce5a766c7add9496f1d48443b76cfdb51383ee497233168",
  "source_text_sha256": "e2acb41e484384718ce5a766c7add9496f1d48443b76cfdb51383ee497233168",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba2bc",
        "00bba2fb"
      ]
    ],
    "bytes_sha256": "695c9c945f04b5c123f3718befaa2261a495f6a302fba0c661023995aa1e4a84",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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
"%PG%com/google/firebase/messaging/cpp/RegistrationIntentService"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 479 bytes

~~~c

long _ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01127658 == 0) {
    DAT_01127658 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01127658;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bba2bc"></a> `00bba2bc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba2c0"></a> `00bba2c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba2c4"></a> `00bba2c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba2c8"></a> `00bba2c8` | `73 2b 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bba2cc"></a> `00bba2cc` | `68 2e 43 f9` | ldr x8,[x19, #0x658] | `FALL_THROUGH`
<a id="insn-00bba2d0"></a> `00bba2d0` | `e8 00 00 b5` | cbnz x8,0x00bba2ec | `CONDITIONAL_JUMP`
<a id="insn-00bba2d4"></a> `00bba2d4` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bba2d8"></a> `00bba2d8` | `e3 b7 ff f0` | adrp x3,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bba2dc"></a> `00bba2dc` | `63 78 2d 91` | add x3,x3,#0xb5e | `FALL_THROUGH`
<a id="insn-00bba2e0"></a> `00bba2e0` | `d8 87 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bba2e4"></a> `00bba2e4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bba2e8"></a> `00bba2e8` | `60 2e 03 f9` | str x0,[x19, #0x658] | `FALL_THROUGH`
<a id="insn-00bba2ec"></a> `00bba2ec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba2f0"></a> `00bba2f0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bba2f4"></a> `00bba2f4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba2f8"></a> `00bba2f8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba2bc`](#insn-00bba2bc) 範囲 `[['00bba2bc', '00bba2d3']]`
  - `CONDITIONAL_JUMP` [`00bba2d0`](#insn-00bba2d0) → [`00bba2ec`](#insn-00bba2ec)
  - `FALL_THROUGH` [`00bba2d0`](#insn-00bba2d0) → [`00bba2d4`](#insn-00bba2d4)
- ブロック [`00bba2d4`](#insn-00bba2d4) 範囲 `[['00bba2d4', '00bba2eb']]`
  - `FALL_THROUGH` [`00bba2e8`](#insn-00bba2e8) → [`00bba2ec`](#insn-00bba2ec)
- ブロック [`00bba2ec`](#insn-00bba2ec) 範囲 `[['00bba2ec', '00bba2fb']]`

## 命令位置別の参照

- [`00bba2bc`](#insn-00bba2bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba2c0`](#insn-00bba2c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba2cc`](#insn-00bba2cc) → `01127658`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba2d0`](#insn-00bba2d0) → [`00bba2ec`](#insn-00bba2ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba2dc`](#insn-00bba2dc) → `002b9b5e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bba2e0`](#insn-00bba2e0) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bba2e8`](#insn-00bba2e8) → `01127658`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba2ec`](#insn-00bba2ec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba2bc`](#insn-00bba2bc)

~~~json
{
  "source": "00bba2bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba2c0`](#insn-00bba2c0)

~~~json
{
  "source": "00bba2c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba2cc`](#insn-00bba2cc)

~~~json
{
  "source": "00bba2cc",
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
- 参照命令 [`00bba2d0`](#insn-00bba2d0)

~~~json
{
  "source": "00bba2d0",
  "target": "00bba2ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba2dc`](#insn-00bba2dc)

~~~json
{
  "source": "00bba2dc",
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
- 参照命令 [`00bba2e0`](#insn-00bba2e0)

~~~json
{
  "source": "00bba2e0",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba2e8`](#insn-00bba2e8)

~~~json
{
  "source": "00bba2e8",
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
- 参照命令 [`00bba2ec`](#insn-00bba2ec)

~~~json
{
  "source": "00bba2ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
