# 00bba2fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba078`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba078.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-cf15788c6d8b99be78beabe9952acc1e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba2fc",
  "name": "_ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9416fd99e9ab7025487f2874c00dd53c55f4999791273c8ede17bb0528769344",
  "source_text_sha256": "9416fd99e9ab7025487f2874c00dd53c55f4999791273c8ede17bb0528769344",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba2fc",
        "00bba33b"
      ]
    ],
    "bytes_sha256": "37a9617cb7772df3df8b4c12a5420a4a4b9e57e9e973401299b93a88f5ad3448",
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

## 疑似コード / UTF-8 452 bytes

~~~c

long _ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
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
<a id="insn-00bba2fc"></a> `00bba2fc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba300"></a> `00bba300` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba304"></a> `00bba304` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba308"></a> `00bba308` | `73 2b 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bba30c"></a> `00bba30c` | `68 2e 43 f9` | ldr x8,[x19, #0x658] | `FALL_THROUGH`
<a id="insn-00bba310"></a> `00bba310` | `e8 00 00 b5` | cbnz x8,0x00bba32c | `CONDITIONAL_JUMP`
<a id="insn-00bba314"></a> `00bba314` | `e3 b7 ff f0` | adrp x3,0x2b9000 | `FALL_THROUGH`
<a id="insn-00bba318"></a> `00bba318` | `63 78 2d 91` | add x3,x3,#0xb5e | `FALL_THROUGH`
<a id="insn-00bba31c"></a> `00bba31c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bba320"></a> `00bba320` | `c8 87 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bba324"></a> `00bba324` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bba328"></a> `00bba328` | `60 2e 03 f9` | str x0,[x19, #0x658] | `FALL_THROUGH`
<a id="insn-00bba32c"></a> `00bba32c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba330"></a> `00bba330` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bba334"></a> `00bba334` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba338"></a> `00bba338` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba2fc`](#insn-00bba2fc) 範囲 `[['00bba2fc', '00bba313']]`
  - `CONDITIONAL_JUMP` [`00bba310`](#insn-00bba310) → [`00bba32c`](#insn-00bba32c)
  - `FALL_THROUGH` [`00bba310`](#insn-00bba310) → [`00bba314`](#insn-00bba314)
- ブロック [`00bba314`](#insn-00bba314) 範囲 `[['00bba314', '00bba32b']]`
  - `FALL_THROUGH` [`00bba328`](#insn-00bba328) → [`00bba32c`](#insn-00bba32c)
- ブロック [`00bba32c`](#insn-00bba32c) 範囲 `[['00bba32c', '00bba33b']]`

## 命令位置別の参照

- [`00bba2fc`](#insn-00bba2fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba300`](#insn-00bba300) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba30c`](#insn-00bba30c) → `01127658`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba310`](#insn-00bba310) → [`00bba32c`](#insn-00bba32c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba318`](#insn-00bba318) → `002b9b5e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bba320`](#insn-00bba320) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bba328`](#insn-00bba328) → `01127658`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bba32c`](#insn-00bba32c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba2fc`](#insn-00bba2fc)

~~~json
{
  "source": "00bba2fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba300`](#insn-00bba300)

~~~json
{
  "source": "00bba300",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba30c`](#insn-00bba30c)

~~~json
{
  "source": "00bba30c",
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
- 参照命令 [`00bba310`](#insn-00bba310)

~~~json
{
  "source": "00bba310",
  "target": "00bba32c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba318`](#insn-00bba318)

~~~json
{
  "source": "00bba318",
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
- 参照命令 [`00bba320`](#insn-00bba320)

~~~json
{
  "source": "00bba320",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba328`](#insn-00bba328)

~~~json
{
  "source": "00bba328",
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
- 参照命令 [`00bba32c`](#insn-00bba32c)

~~~json
{
  "source": "00bba32c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
