# 00b4dbdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4d958`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d958.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0074.md#compare-4ad08a959368cee5827f13d920df4f92)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4dbdc",
  "name": "_ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2241b17989f64f7970b68c242b3c7861343a280690722b33d0c708461f877050",
  "source_text_sha256": "2241b17989f64f7970b68c242b3c7861343a280690722b33d0c708461f877050",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4dbdc",
        "00b4dc1f"
      ]
    ],
    "bytes_sha256": "0b7eccda8b4c36e766491ae800a359f4851adf89a31a91c3546ee84f68ea473a",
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
"java/util/Map"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 396 bytes

~~~c

long _ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobject(undefined8 param_1,undefined8 param_2)

{
  if (DAT_01126f78 == 0) {
    DAT_01126f78 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"java/util/Map",0);
  }
  return DAT_01126f78;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4dbdc"></a> `00b4dbdc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4dbe0"></a> `00b4dbe0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4dbe4"></a> `00b4dbe4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4dbe8"></a> `00b4dbe8` | `d3 2e 00 b0` | adrp x19,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4dbec"></a> `00b4dbec` | `68 be 47 f9` | ldr x8,[x19, #0xf78] | `FALL_THROUGH`
<a id="insn-00b4dbf0"></a> `00b4dbf0` | `08 01 00 b5` | cbnz x8,0x00b4dc10 | `CONDITIONAL_JUMP`
<a id="insn-00b4dbf4"></a> `00b4dbf4` | `23 bb ff 90` | adrp x3,0x2b1000 | `FALL_THROUGH`
<a id="insn-00b4dbf8"></a> `00b4dbf8` | `63 28 17 91` | add x3,x3,#0x5ca | `FALL_THROUGH`
<a id="insn-00b4dbfc"></a> `00b4dbfc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4dc00"></a> `00b4dc00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4dc04"></a> `00b4dc04` | `8f 39 04 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00b4dc08"></a> `00b4dc08` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4dc0c"></a> `00b4dc0c` | `60 be 07 f9` | str x0,[x19, #0xf78] | `FALL_THROUGH`
<a id="insn-00b4dc10"></a> `00b4dc10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4dc14"></a> `00b4dc14` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4dc18"></a> `00b4dc18` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4dc1c"></a> `00b4dc1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4dbdc`](#insn-00b4dbdc) 範囲 `[['00b4dbdc', '00b4dbf3']]`
  - `CONDITIONAL_JUMP` [`00b4dbf0`](#insn-00b4dbf0) → [`00b4dc10`](#insn-00b4dc10)
  - `FALL_THROUGH` [`00b4dbf0`](#insn-00b4dbf0) → [`00b4dbf4`](#insn-00b4dbf4)
- ブロック [`00b4dbf4`](#insn-00b4dbf4) 範囲 `[['00b4dbf4', '00b4dc0f']]`
  - `FALL_THROUGH` [`00b4dc0c`](#insn-00b4dc0c) → [`00b4dc10`](#insn-00b4dc10)
- ブロック [`00b4dc10`](#insn-00b4dc10) 範囲 `[['00b4dc10', '00b4dc1f']]`

## 命令位置別の参照

- [`00b4dbdc`](#insn-00b4dbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dbe0`](#insn-00b4dbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dbec`](#insn-00b4dbec) → `01126f78`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4dbf0`](#insn-00b4dbf0) → [`00b4dc10`](#insn-00b4dc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dbf8`](#insn-00b4dbf8) → `002b15ca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4dc04`](#insn-00b4dc04) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00b4dc0c`](#insn-00b4dc0c) → `01126f78`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4dc10`](#insn-00b4dc10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4dbdc`](#insn-00b4dbdc)

~~~json
{
  "source": "00b4dbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dbe0`](#insn-00b4dbe0)

~~~json
{
  "source": "00b4dbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dbec`](#insn-00b4dbec)

~~~json
{
  "source": "00b4dbec",
  "target": "01126f78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126f78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4dbf0`](#insn-00b4dbf0)

~~~json
{
  "source": "00b4dbf0",
  "target": "00b4dc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dbf8`](#insn-00b4dbf8)

~~~json
{
  "source": "00b4dbf8",
  "target": "002b15ca",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b15ca",
  "offset": 0,
  "size": 14,
  "datatype": "string",
  "bytes": "6a6176612f7574696c2f4d617000",
  "capture_start": "002b15ca",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4dc04`](#insn-00b4dc04)

~~~json
{
  "source": "00b4dc04",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4dc0c`](#insn-00b4dc0c)

~~~json
{
  "source": "00b4dc0c",
  "target": "01126f78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126f78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4dc10`](#insn-00b4dc10)

~~~json
{
  "source": "00b4dc10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
