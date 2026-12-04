# 00bdee8c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdec08`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec08.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-e1f5f2a37b33f0e8ab671655b8a47819)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdee8c",
  "name": "_ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "55d6402dd9cd89e229d8866207582df16bd6fe7a3b9c146a9442e91161c06866",
  "source_text_sha256": "55d6402dd9cd89e229d8866207582df16bd6fe7a3b9c146a9442e91161c06866",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdee8c",
        "00bdeecb"
      ]
    ],
    "bytes_sha256": "0787037ddd8e4d3d67f7bd64f2d6c0438347feb0745491c206d3a49063217dad",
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

## 疑似コード / UTF-8 438 bytes

~~~c

long _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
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
<a id="insn-00bdee8c"></a> `00bdee8c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdee90"></a> `00bdee90` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdee94"></a> `00bdee94` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdee98"></a> `00bdee98` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdee9c"></a> `00bdee9c` | `68 b6 40 f9` | ldr x8,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdeea0"></a> `00bdeea0` | `e8 00 00 b5` | cbnz x8,0x00bdeebc | `CONDITIONAL_JUMP`
<a id="insn-00bdeea4"></a> `00bdeea4` | `63 b6 ff f0` | adrp x3,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bdeea8"></a> `00bdeea8` | `63 b8 11 91` | add x3,x3,#0x46e | `FALL_THROUGH`
<a id="insn-00bdeeac"></a> `00bdeeac` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdeeb0"></a> `00bdeeb0` | `e4 f4 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeeb4"></a> `00bdeeb4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdeeb8"></a> `00bdeeb8` | `60 b6 00 f9` | str x0,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdeebc"></a> `00bdeebc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdeec0"></a> `00bdeec0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdeec4"></a> `00bdeec4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdeec8"></a> `00bdeec8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdee8c`](#insn-00bdee8c) 範囲 `[['00bdee8c', '00bdeea3']]`
  - `CONDITIONAL_JUMP` [`00bdeea0`](#insn-00bdeea0) → [`00bdeebc`](#insn-00bdeebc)
  - `FALL_THROUGH` [`00bdeea0`](#insn-00bdeea0) → [`00bdeea4`](#insn-00bdeea4)
- ブロック [`00bdeea4`](#insn-00bdeea4) 範囲 `[['00bdeea4', '00bdeebb']]`
  - `FALL_THROUGH` [`00bdeeb8`](#insn-00bdeeb8) → [`00bdeebc`](#insn-00bdeebc)
- ブロック [`00bdeebc`](#insn-00bdeebc) 範囲 `[['00bdeebc', '00bdeecb']]`

## 命令位置別の参照

- [`00bdee8c`](#insn-00bdee8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee90`](#insn-00bdee90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee9c`](#insn-00bdee9c) → `01128168`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdeea0`](#insn-00bdeea0) → [`00bdeebc`](#insn-00bdeebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeea8`](#insn-00bdeea8) → `002ad46e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdeeb0`](#insn-00bdeeb0) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bdeeb8`](#insn-00bdeeb8) → `01128168`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdeebc`](#insn-00bdeebc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdee8c`](#insn-00bdee8c)

~~~json
{
  "source": "00bdee8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee90`](#insn-00bdee90)

~~~json
{
  "source": "00bdee90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee9c`](#insn-00bdee9c)

~~~json
{
  "source": "00bdee9c",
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
- 参照命令 [`00bdeea0`](#insn-00bdeea0)

~~~json
{
  "source": "00bdeea0",
  "target": "00bdeebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeea8`](#insn-00bdeea8)

~~~json
{
  "source": "00bdeea8",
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
- 参照命令 [`00bdeeb0`](#insn-00bdeeb0)

~~~json
{
  "source": "00bdeeb0",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdeeb8`](#insn-00bdeeb8)

~~~json
{
  "source": "00bdeeb8",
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
- 参照命令 [`00bdeebc`](#insn-00bdeebc)

~~~json
{
  "source": "00bdeebc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
