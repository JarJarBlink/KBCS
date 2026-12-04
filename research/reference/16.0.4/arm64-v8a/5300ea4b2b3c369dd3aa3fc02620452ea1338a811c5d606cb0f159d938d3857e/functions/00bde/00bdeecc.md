# 00bdeecc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdec48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-492fa8847ce57564164a55a0b197791c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdeecc",
  "name": "_ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9367787ee2714507d679b6fb975e8cbae74182bea6589ffb4bdb018e73d55048",
  "source_text_sha256": "9367787ee2714507d679b6fb975e8cbae74182bea6589ffb4bdb018e73d55048",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdeecc",
        "00bdef0f"
      ]
    ],
    "bytes_sha256": "9a0760a425e590bd63b90bb62604da7c60bac431e91ac30462cf419af36e5f8c",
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
"%PG%com/google/firebase/auth/UserProfileChangeRequest$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 555 bytes

~~~c

long _ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01128168 == 0) {
    DAT_01128168 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/UserProfileChangeRequest$Builder",param_3);
  }
  return DAT_01128168;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdeecc"></a> `00bdeecc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdeed0"></a> `00bdeed0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdeed4"></a> `00bdeed4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdeed8"></a> `00bdeed8` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdeedc"></a> `00bdeedc` | `68 b6 40 f9` | ldr x8,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdeee0"></a> `00bdeee0` | `08 01 00 b5` | cbnz x8,0x00bdef00 | `CONDITIONAL_JUMP`
<a id="insn-00bdeee4"></a> `00bdeee4` | `63 b6 ff f0` | adrp x3,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bdeee8"></a> `00bdeee8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bdeeec"></a> `00bdeeec` | `63 b8 11 91` | add x3,x3,#0x46e | `FALL_THROUGH`
<a id="insn-00bdeef0"></a> `00bdeef0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdeef4"></a> `00bdeef4` | `d3 f4 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeef8"></a> `00bdeef8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdeefc"></a> `00bdeefc` | `60 b6 00 f9` | str x0,[x19, #0x168] | `FALL_THROUGH`
<a id="insn-00bdef00"></a> `00bdef00` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdef04"></a> `00bdef04` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdef08"></a> `00bdef08` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdef0c"></a> `00bdef0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdeecc`](#insn-00bdeecc) 範囲 `[['00bdeecc', '00bdeee3']]`
  - `CONDITIONAL_JUMP` [`00bdeee0`](#insn-00bdeee0) → [`00bdef00`](#insn-00bdef00)
  - `FALL_THROUGH` [`00bdeee0`](#insn-00bdeee0) → [`00bdeee4`](#insn-00bdeee4)
- ブロック [`00bdeee4`](#insn-00bdeee4) 範囲 `[['00bdeee4', '00bdeeff']]`
  - `FALL_THROUGH` [`00bdeefc`](#insn-00bdeefc) → [`00bdef00`](#insn-00bdef00)
- ブロック [`00bdef00`](#insn-00bdef00) 範囲 `[['00bdef00', '00bdef0f']]`

## 命令位置別の参照

- [`00bdeecc`](#insn-00bdeecc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeed0`](#insn-00bdeed0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeedc`](#insn-00bdeedc) → `01128168`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdeee0`](#insn-00bdeee0) → [`00bdef00`](#insn-00bdef00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeeec`](#insn-00bdeeec) → `002ad46e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdeef4`](#insn-00bdeef4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bdeefc`](#insn-00bdeefc) → `01128168`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdef00`](#insn-00bdef00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdeecc`](#insn-00bdeecc)

~~~json
{
  "source": "00bdeecc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeed0`](#insn-00bdeed0)

~~~json
{
  "source": "00bdeed0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeedc`](#insn-00bdeedc)

~~~json
{
  "source": "00bdeedc",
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
- 参照命令 [`00bdeee0`](#insn-00bdeee0)

~~~json
{
  "source": "00bdeee0",
  "target": "00bdef00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeeec`](#insn-00bdeeec)

~~~json
{
  "source": "00bdeeec",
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
- 参照命令 [`00bdeef4`](#insn-00bdeef4)

~~~json
{
  "source": "00bdeef4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdeefc`](#insn-00bdeefc)

~~~json
{
  "source": "00bdeefc",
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
- 参照命令 [`00bdef00`](#insn-00bdef00)

~~~json
{
  "source": "00bdef00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
