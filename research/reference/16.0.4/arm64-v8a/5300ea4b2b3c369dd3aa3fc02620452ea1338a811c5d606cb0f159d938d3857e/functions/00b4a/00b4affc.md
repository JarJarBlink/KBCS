# 00b4affc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4ad78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0072.md#compare-7b164e0def0cd6c59da8094a982dc027)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4affc",
  "name": "_ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "05c2a3d408b1554c8a5ee2473a3edde2ac6f490101b3329f4822e197e88b4d17",
  "source_text_sha256": "05c2a3d408b1554c8a5ee2473a3edde2ac6f490101b3329f4822e197e88b4d17",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4affc",
        "00b4b03f"
      ]
    ],
    "bytes_sha256": "ccb7b1aa9df80c06e227e9910a3b8b996cbfd2a09b850f5479ca923155d104c2",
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
"java/util/Date"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 592 bytes

~~~c

long _ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobject(undefined8 param_1,undefined8 param_2)

{
  if (DAT_01126d50 == 0) {
                    /* try { // try from 00b4b020 to 00c4b02f has its CatchHandler @ 00b50324 */
    DAT_01126d50 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"java/util/Date",0);
  }
                    /* try { // try from 00b4b030 to 00c4b09f has its CatchHandler @ 00b492b0 */
  return DAT_01126d50;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4affc"></a> `00b4affc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4b000"></a> `00b4b000` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4b004"></a> `00b4b004` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4b008"></a> `00b4b008` | `d3 2e 00 f0` | adrp x19,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4b00c"></a> `00b4b00c` | `68 aa 46 f9` | ldr x8,[x19, #0xd50] | `FALL_THROUGH`
<a id="insn-00b4b010"></a> `00b4b010` | `08 01 00 b5` | cbnz x8,0x00b4b030 | `CONDITIONAL_JUMP`
<a id="insn-00b4b014"></a> `00b4b014` | `e3 ba ff b0` | adrp x3,0x2a8000 | `FALL_THROUGH`
<a id="insn-00b4b018"></a> `00b4b018` | `63 3c 12 91` | add x3,x3,#0x48f | `FALL_THROUGH`
<a id="insn-00b4b01c"></a> `00b4b01c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4b020"></a> `00b4b020` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4b024"></a> `00b4b024` | `87 44 04 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00b4b028"></a> `00b4b028` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4b02c"></a> `00b4b02c` | `60 aa 06 f9` | str x0,[x19, #0xd50] | `FALL_THROUGH`
<a id="insn-00b4b030"></a> `00b4b030` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4b034"></a> `00b4b034` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4b038"></a> `00b4b038` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4b03c"></a> `00b4b03c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4affc`](#insn-00b4affc) 範囲 `[['00b4affc', '00b4b013']]`
  - `CONDITIONAL_JUMP` [`00b4b010`](#insn-00b4b010) → [`00b4b030`](#insn-00b4b030)
  - `FALL_THROUGH` [`00b4b010`](#insn-00b4b010) → [`00b4b014`](#insn-00b4b014)
- ブロック [`00b4b014`](#insn-00b4b014) 範囲 `[['00b4b014', '00b4b01f']]`
  - `FALL_THROUGH` [`00b4b01c`](#insn-00b4b01c) → [`00b4b020`](#insn-00b4b020)
- ブロック [`00b4b020`](#insn-00b4b020) 範囲 `[['00b4b020', '00b4b02f']]`
  - `FALL_THROUGH` [`00b4b02c`](#insn-00b4b02c) → [`00b4b030`](#insn-00b4b030)
- ブロック [`00b4b030`](#insn-00b4b030) 範囲 `[['00b4b030', '00b4b03f']]`

## 命令位置別の参照

- [`00b4affc`](#insn-00b4affc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4b000`](#insn-00b4b000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4b00c`](#insn-00b4b00c) → `01126d50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4b010`](#insn-00b4b010) → [`00b4b030`](#insn-00b4b030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4b018`](#insn-00b4b018) → `002a848f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4b024`](#insn-00b4b024) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00b4b02c`](#insn-00b4b02c) → `01126d50`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4b030`](#insn-00b4b030) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4affc`](#insn-00b4affc)

~~~json
{
  "source": "00b4affc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4b000`](#insn-00b4b000)

~~~json
{
  "source": "00b4b000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4b00c`](#insn-00b4b00c)

~~~json
{
  "source": "00b4b00c",
  "target": "01126d50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126d50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4b010`](#insn-00b4b010)

~~~json
{
  "source": "00b4b010",
  "target": "00b4b030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4b018`](#insn-00b4b018)

~~~json
{
  "source": "00b4b018",
  "target": "002a848f",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a848f",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "6a6176612f7574696c2f4461746500",
  "capture_start": "002a848f",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4b024`](#insn-00b4b024)

~~~json
{
  "source": "00b4b024",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4b02c`](#insn-00b4b02c)

~~~json
{
  "source": "00b4b02c",
  "target": "01126d50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126d50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4b030`](#insn-00b4b030)

~~~json
{
  "source": "00b4b030",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
