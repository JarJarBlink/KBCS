# 00bd3ebc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bd2ec8`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bd2/00bd2ec8.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0083.md#compare-a3b4e2a4371eea31f1929b02dc1f210a)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd4140`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-1a0e19a21d3ec9db1ba53013799cc9d8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd3ebc",
  "name": "_ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e658c6e177687a66bf4ae1a5d03ddf128162573c02f0f7e6c32cfda4cf7edd2e",
  "source_text_sha256": "e658c6e177687a66bf4ae1a5d03ddf128162573c02f0f7e6c32cfda4cf7edd2e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bd3ebc",
        "00bd3efb"
      ]
    ],
    "bytes_sha256": "48ed0898dff1d58a9965b3b52d9057b78fc0523857e67aed283cd3bfe9f618b1",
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

- [00c5bfb0](../00c5b/00c5bfb0.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/FirebaseNetworkException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 473 bytes

~~~c

long _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01127aa8 == 0) {
    DAT_01127aa8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01127aa8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd3ebc"></a> `00bd3ebc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd3ec0"></a> `00bd3ec0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3ec4"></a> `00bd3ec4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd3ec8"></a> `00bd3ec8` | `b3 2a 00 90` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd3ecc"></a> `00bd3ecc` | `68 56 45 f9` | ldr x8,[x19, #0xaa8] | `FALL_THROUGH`
<a id="insn-00bd3ed0"></a> `00bd3ed0` | `e8 00 00 b5` | cbnz x8,0x00bd3eec | `CONDITIONAL_JUMP`
<a id="insn-00bd3ed4"></a> `00bd3ed4` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bd3ed8"></a> `00bd3ed8` | `63 b7 ff 90` | adrp x3,0x2bf000 | `FALL_THROUGH`
<a id="insn-00bd3edc"></a> `00bd3edc` | `63 84 2b 91` | add x3,x3,#0xae1 | `FALL_THROUGH`
<a id="insn-00bd3ee0"></a> `00bd3ee0` | `34 20 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3ee4"></a> `00bd3ee4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd3ee8"></a> `00bd3ee8` | `60 56 05 f9` | str x0,[x19, #0xaa8] | `FALL_THROUGH`
<a id="insn-00bd3eec"></a> `00bd3eec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3ef0"></a> `00bd3ef0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd3ef4"></a> `00bd3ef4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd3ef8"></a> `00bd3ef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd3ebc`](#insn-00bd3ebc) 範囲 `[['00bd3ebc', '00bd3ed3']]`
  - `CONDITIONAL_JUMP` [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3eec`](#insn-00bd3eec)
  - `FALL_THROUGH` [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3ed4`](#insn-00bd3ed4)
- ブロック [`00bd3ed4`](#insn-00bd3ed4) 範囲 `[['00bd3ed4', '00bd3eeb']]`
  - `FALL_THROUGH` [`00bd3ee8`](#insn-00bd3ee8) → [`00bd3eec`](#insn-00bd3eec)
- ブロック [`00bd3eec`](#insn-00bd3eec) 範囲 `[['00bd3eec', '00bd3efb']]`

## 命令位置別の参照

- [`00bd3ebc`](#insn-00bd3ebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ec0`](#insn-00bd3ec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ecc`](#insn-00bd3ecc) → `01127aa8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3eec`](#insn-00bd3eec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3edc`](#insn-00bd3edc) → `002bfae1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd3ee0`](#insn-00bd3ee0) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ee8`](#insn-00bd3ee8) → `01127aa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd3eec`](#insn-00bd3eec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd3ebc`](#insn-00bd3ebc)

~~~json
{
  "source": "00bd3ebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ec0`](#insn-00bd3ec0)

~~~json
{
  "source": "00bd3ec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ecc`](#insn-00bd3ecc)

~~~json
{
  "source": "00bd3ecc",
  "target": "01127aa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127aa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd3ed0`](#insn-00bd3ed0)

~~~json
{
  "source": "00bd3ed0",
  "target": "00bd3eec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3edc`](#insn-00bd3edc)

~~~json
{
  "source": "00bd3edc",
  "target": "002bfae1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bfadd",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f4669726562617365",
  "capture_start": "002bfadd",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd3ee0`](#insn-00bd3ee0)

~~~json
{
  "source": "00bd3ee0",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3ee8`](#insn-00bd3ee8)

~~~json
{
  "source": "00bd3ee8",
  "target": "01127aa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127aa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd3eec`](#insn-00bd3eec)

~~~json
{
  "source": "00bd3eec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
