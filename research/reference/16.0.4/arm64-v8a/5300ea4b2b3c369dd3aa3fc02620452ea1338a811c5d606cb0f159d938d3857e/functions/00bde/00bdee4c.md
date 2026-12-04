# 00bdee4c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdebc8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdebc8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-bd3e97de2bf977a9df2fe441907413c7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdee4c",
  "name": "_ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f58f7ffb3185e6890d28e117df01b3e9028aa34157b59ccf90b3531e39af026a",
  "source_text_sha256": "f58f7ffb3185e6890d28e117df01b3e9028aa34157b59ccf90b3531e39af026a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdee4c",
        "00bdee8b"
      ]
    ],
    "bytes_sha256": "af9f304819fbcca41a16f4aa4f2992faecff069157fa6583aff8897f27395e1f",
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
"%PG%com/google/firebase/auth/UserProfileChangeRequest$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 465 bytes

~~~c

long _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01128168 == 0) {
    DAT_01128168 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01128168;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdee4c"></a> `00bdee4c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdee50"></a> `00bdee50` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdee54"></a> `00bdee54` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdee58"></a> `00bdee58` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdee5c"></a> `00bdee5c` | `68 b6 40 f9` | ldr x8,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdee60"></a> `00bdee60` | `e8 00 00 b5` | cbnz x8,0x00bdee7c | `CONDITIONAL_JUMP`
<a id="insn-00bdee64"></a> `00bdee64` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bdee68"></a> `00bdee68` | `63 b6 ff f0` | adrp x3,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bdee6c"></a> `00bdee6c` | `63 b8 11 91` | add x3,x3,#0x46e | `FALL_THROUGH`
<a id="insn-00bdee70"></a> `00bdee70` | `f4 f4 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bdee74"></a> `00bdee74` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdee78"></a> `00bdee78` | `60 b6 00 f9` | str x0,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdee7c"></a> `00bdee7c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdee80"></a> `00bdee80` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdee84"></a> `00bdee84` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdee88"></a> `00bdee88` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdee4c`](#insn-00bdee4c) 範囲 `[['00bdee4c', '00bdee63']]`
  - `CONDITIONAL_JUMP` [`00bdee60`](#insn-00bdee60) → [`00bdee7c`](#insn-00bdee7c)
  - `FALL_THROUGH` [`00bdee60`](#insn-00bdee60) → [`00bdee64`](#insn-00bdee64)
- ブロック [`00bdee64`](#insn-00bdee64) 範囲 `[['00bdee64', '00bdee7b']]`
  - `FALL_THROUGH` [`00bdee78`](#insn-00bdee78) → [`00bdee7c`](#insn-00bdee7c)
- ブロック [`00bdee7c`](#insn-00bdee7c) 範囲 `[['00bdee7c', '00bdee8b']]`

## 命令位置別の参照

- [`00bdee4c`](#insn-00bdee4c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee50`](#insn-00bdee50) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee5c`](#insn-00bdee5c) → `01128168`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdee60`](#insn-00bdee60) → [`00bdee7c`](#insn-00bdee7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee6c`](#insn-00bdee6c) → `002ad46e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdee70`](#insn-00bdee70) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bdee78`](#insn-00bdee78) → `01128168`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdee7c`](#insn-00bdee7c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdee4c`](#insn-00bdee4c)

~~~json
{
  "source": "00bdee4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee50`](#insn-00bdee50)

~~~json
{
  "source": "00bdee50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee5c`](#insn-00bdee5c)

~~~json
{
  "source": "00bdee5c",
  "target": "01128168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128168",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdee60`](#insn-00bdee60)

~~~json
{
  "source": "00bdee60",
  "target": "00bdee7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee6c`](#insn-00bdee6c)

~~~json
{
  "source": "00bdee6c",
  "target": "002ad46e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad46a",
  "offset": 4,
  "size": 62,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f557365",
  "capture_start": "002ad46a",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdee70`](#insn-00bdee70)

~~~json
{
  "source": "00bdee70",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee78`](#insn-00bdee78)

~~~json
{
  "source": "00bdee78",
  "target": "01128168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128168",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdee7c`](#insn-00bdee7c)

~~~json
{
  "source": "00bdee7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
