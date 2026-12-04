# 00bc3cbc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bc2cc8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bc2/00bc2cc8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0080.md#compare-21207a74125d5841f3493435cbde26b6)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc3f40`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0078.md#compare-a5a8e9092e6cce0ee2a05b3b0d761335)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc3cbc",
  "name": "_ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ed1414fb1853ef7a01abea013db63d846fa8f5d09a3123a0b53b0d65d2e16762",
  "source_text_sha256": "ed1414fb1853ef7a01abea013db63d846fa8f5d09a3123a0b53b0d65d2e16762",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bc3cbc",
        "00bc3cff"
      ]
    ],
    "bytes_sha256": "22081e1ef7ca11937f44119e95fb7471852ff5f91f4ce02dbc6e95a6c6279b04",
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

- [00c5bfb0](../00c5b/00c5bfb0.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/remoteconfig/CustomSignals$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 575 bytes

~~~c

long _ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_011276b8 == 0) {
    DAT_011276b8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/remoteconfig/CustomSignals$Builder",param_3);
  }
  return DAT_011276b8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc3cbc"></a> `00bc3cbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc3cc0"></a> `00bc3cc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc3cc4"></a> `00bc3cc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc3cc8"></a> `00bc3cc8` | `33 2b 00 90` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc3ccc"></a> `00bc3ccc` | `68 5e 43 f9` | ldr x8,[x19, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bc3cd0"></a> `00bc3cd0` | `08 01 00 b5` | cbnz x8,0x00bc3cf0 | `CONDITIONAL_JUMP`
<a id="insn-00bc3cd4"></a> `00bc3cd4` | `43 b7 ff f0` | adrp x3,0x2ae000 | `FALL_THROUGH`
<a id="insn-00bc3cd8"></a> `00bc3cd8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bc3cdc"></a> `00bc3cdc` | `63 70 11 91` | add x3,x3,#0x45c | `FALL_THROUGH`
<a id="insn-00bc3ce0"></a> `00bc3ce0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bc3ce4"></a> `00bc3ce4` | `b3 60 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc3ce8"></a> `00bc3ce8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bc3cec"></a> `00bc3cec` | `60 5e 03 f9` | str x0,[x19, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bc3cf0"></a> `00bc3cf0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc3cf4"></a> `00bc3cf4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bc3cf8"></a> `00bc3cf8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc3cfc"></a> `00bc3cfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc3cbc`](#insn-00bc3cbc) 範囲 `[['00bc3cbc', '00bc3cd3']]`
  - `CONDITIONAL_JUMP` [`00bc3cd0`](#insn-00bc3cd0) → [`00bc3cf0`](#insn-00bc3cf0)
  - `FALL_THROUGH` [`00bc3cd0`](#insn-00bc3cd0) → [`00bc3cd4`](#insn-00bc3cd4)
- ブロック [`00bc3cd4`](#insn-00bc3cd4) 範囲 `[['00bc3cd4', '00bc3cef']]`
  - `FALL_THROUGH` [`00bc3cec`](#insn-00bc3cec) → [`00bc3cf0`](#insn-00bc3cf0)
- ブロック [`00bc3cf0`](#insn-00bc3cf0) 範囲 `[['00bc3cf0', '00bc3cff']]`

## 命令位置別の参照

- [`00bc3cbc`](#insn-00bc3cbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3cc0`](#insn-00bc3cc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3ccc`](#insn-00bc3ccc) → `011276b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc3cd0`](#insn-00bc3cd0) → [`00bc3cf0`](#insn-00bc3cf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3cdc`](#insn-00bc3cdc) → `002ae45c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc3ce4`](#insn-00bc3ce4) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bc3cec`](#insn-00bc3cec) → `011276b8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc3cf0`](#insn-00bc3cf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc3cbc`](#insn-00bc3cbc)

~~~json
{
  "source": "00bc3cbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3cc0`](#insn-00bc3cc0)

~~~json
{
  "source": "00bc3cc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3ccc`](#insn-00bc3ccc)

~~~json
{
  "source": "00bc3ccc",
  "target": "011276b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc3cd0`](#insn-00bc3cd0)

~~~json
{
  "source": "00bc3cd0",
  "target": "00bc3cf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3cdc`](#insn-00bc3cdc)

~~~json
{
  "source": "00bc3cdc",
  "target": "002ae45c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ae458",
  "offset": 4,
  "size": 59,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002ae458",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc3ce4`](#insn-00bc3ce4)

~~~json
{
  "source": "00bc3ce4",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc3cec`](#insn-00bc3cec)

~~~json
{
  "source": "00bc3cec",
  "target": "011276b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc3cf0`](#insn-00bc3cf0)

~~~json
{
  "source": "00bc3cf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
