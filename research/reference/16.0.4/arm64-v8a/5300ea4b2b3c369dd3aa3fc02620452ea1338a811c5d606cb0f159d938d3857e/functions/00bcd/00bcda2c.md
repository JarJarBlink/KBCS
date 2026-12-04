# 00bcda2c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd7a8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7a8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-d513fb8438f920d3ba66b4d79988ee6a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcda2c",
  "name": "_ZN8firebase4auth17signinmethodquery10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "46d385bd090db54f53ba5ef5cc82d35c3e619f4dde347a353dcf7f2523d0201a",
  "source_text_sha256": "46d385bd090db54f53ba5ef5cc82d35c3e619f4dde347a353dcf7f2523d0201a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcda2c",
        "00bcda6f"
      ]
    ],
    "bytes_sha256": "f9747caba735c0d44396acfc499e8224f6562d69ab8f2ab1143e19acdde306ab",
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
"%PG%com/google/firebase/auth/SignInMethodQueryResult"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 589 bytes

~~~c

long _ZN8firebase4auth17signinmethodquery10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127b10 == 0) {
                    /* try { // try from 00bcda44 to 00ccda9f has its CatchHandler @ 00bcd8b8 */
    DAT_01127b10 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/SignInMethodQueryResult",0
                             );
  }
  return DAT_01127b10;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcda2c"></a> `00bcda2c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcda30"></a> `00bcda30` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcda34"></a> `00bcda34` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcda38"></a> `00bcda38` | `d3 2a 00 d0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcda3c"></a> `00bcda3c` | `68 8a 45 f9` | ldr x8,[x19, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcda40"></a> `00bcda40` | `08 01 00 b5` | cbnz x8,0x00bcda60 | `CONDITIONAL_JUMP`
<a id="insn-00bcda44"></a> `00bcda44` | `a3 b6 ff b0` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bcda48"></a> `00bcda48` | `63 d4 32 91` | add x3,x3,#0xcb5 | `FALL_THROUGH`
<a id="insn-00bcda4c"></a> `00bcda4c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcda50"></a> `00bcda50` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bcda54"></a> `00bcda54` | `fb 39 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcda58"></a> `00bcda58` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bcda5c"></a> `00bcda5c` | `60 8a 05 f9` | str x0,[x19, #0xb10] | `FALL_THROUGH`
<a id="insn-00bcda60"></a> `00bcda60` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcda64"></a> `00bcda64` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bcda68"></a> `00bcda68` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcda6c"></a> `00bcda6c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcda2c`](#insn-00bcda2c) 範囲 `[['00bcda2c', '00bcda43']]`
  - `CONDITIONAL_JUMP` [`00bcda40`](#insn-00bcda40) → [`00bcda60`](#insn-00bcda60)
  - `FALL_THROUGH` [`00bcda40`](#insn-00bcda40) → [`00bcda44`](#insn-00bcda44)
- ブロック [`00bcda44`](#insn-00bcda44) 範囲 `[['00bcda44', '00bcda5f']]`
  - `FALL_THROUGH` [`00bcda5c`](#insn-00bcda5c) → [`00bcda60`](#insn-00bcda60)
- ブロック [`00bcda60`](#insn-00bcda60) 範囲 `[['00bcda60', '00bcda6f']]`

## 命令位置別の参照

- [`00bcda2c`](#insn-00bcda2c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda30`](#insn-00bcda30) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda3c`](#insn-00bcda3c) → `01127b10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcda40`](#insn-00bcda40) → [`00bcda60`](#insn-00bcda60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcda48`](#insn-00bcda48) → `002a2cb5`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcda54`](#insn-00bcda54) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcda5c`](#insn-00bcda5c) → `01127b10`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcda60`](#insn-00bcda60) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcda2c`](#insn-00bcda2c)

~~~json
{
  "source": "00bcda2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda30`](#insn-00bcda30)

~~~json
{
  "source": "00bcda30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda3c`](#insn-00bcda3c)

~~~json
{
  "source": "00bcda3c",
  "target": "01127b10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcda40`](#insn-00bcda40)

~~~json
{
  "source": "00bcda40",
  "target": "00bcda60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcda48`](#insn-00bcda48)

~~~json
{
  "source": "00bcda48",
  "target": "002a2cb5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2cb1",
  "offset": 4,
  "size": 53,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f536967",
  "capture_start": "002a2cb1",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcda54`](#insn-00bcda54)

~~~json
{
  "source": "00bcda54",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcda5c`](#insn-00bcda5c)

~~~json
{
  "source": "00bcda5c",
  "target": "01127b10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcda60`](#insn-00bcda60)

~~~json
{
  "source": "00bcda60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
