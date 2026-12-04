# 00bdebc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde944`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde944.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-205486cd6fa00726801a2ce84d89d41e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdebc8",
  "name": "_ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e42bbc47b4a178356b444a463eb75ff407add976333ad5566c7c7a6006de9363",
  "source_text_sha256": "e42bbc47b4a178356b444a463eb75ff407add976333ad5566c7c7a6006de9363",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdebc8",
        "00bdec0b"
      ]
    ],
    "bytes_sha256": "358a9a854e424780ed9b13e56feb538396a98511417e65ed8c3b7ddb3df17b1f",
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
"%PG%com/google/firebase/auth/FirebaseUserMetadata"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 546 bytes

~~~c

long _ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01128140 == 0) {
    DAT_01128140 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseUserMetadata",0);
  }
                    /* try { // try from 00bdec08 to 00cdec13 has its CatchHandler @ 00bdfe70 */
  return DAT_01128140;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdebc8"></a> `00bdebc8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdebcc"></a> `00bdebcc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdebd0"></a> `00bdebd0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdebd4"></a> `00bdebd4` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdebd8"></a> `00bdebd8` | `68 a2 40 f9` | ldr x8,[x19, #0x140] | `FALL_THROUGH`
<a id="insn-00bdebdc"></a> `00bdebdc` | `08 01 00 b5` | cbnz x8,0x00bdebfc | `CONDITIONAL_JUMP`
<a id="insn-00bdebe0"></a> `00bdebe0` | `03 b7 ff 90` | adrp x3,0x2be000 | `FALL_THROUGH`
<a id="insn-00bdebe4"></a> `00bdebe4` | `63 dc 28 91` | add x3,x3,#0xa37 | `FALL_THROUGH`
<a id="insn-00bdebe8"></a> `00bdebe8` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdebec"></a> `00bdebec` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdebf0"></a> `00bdebf0` | `94 f5 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bdebf4"></a> `00bdebf4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdebf8"></a> `00bdebf8` | `60 a2 00 f9` | str x0,[x19, #0x140] | `FALL_THROUGH`
<a id="insn-00bdebfc"></a> `00bdebfc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdec00"></a> `00bdec00` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdec04"></a> `00bdec04` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdec08"></a> `00bdec08` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdebc8`](#insn-00bdebc8) 範囲 `[['00bdebc8', '00bdebdf']]`
  - `CONDITIONAL_JUMP` [`00bdebdc`](#insn-00bdebdc) → [`00bdebfc`](#insn-00bdebfc)
  - `FALL_THROUGH` [`00bdebdc`](#insn-00bdebdc) → [`00bdebe0`](#insn-00bdebe0)
- ブロック [`00bdebe0`](#insn-00bdebe0) 範囲 `[['00bdebe0', '00bdebfb']]`
  - `FALL_THROUGH` [`00bdebf8`](#insn-00bdebf8) → [`00bdebfc`](#insn-00bdebfc)
- ブロック [`00bdebfc`](#insn-00bdebfc) 範囲 `[['00bdebfc', '00bdec07']]`
  - `FALL_THROUGH` [`00bdec04`](#insn-00bdec04) → [`00bdec08`](#insn-00bdec08)
- ブロック [`00bdec08`](#insn-00bdec08) 範囲 `[['00bdec08', '00bdec0b']]`

## 命令位置別の参照

- [`00bdebc8`](#insn-00bdebc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebcc`](#insn-00bdebcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebd8`](#insn-00bdebd8) → `01128140`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdebdc`](#insn-00bdebdc) → [`00bdebfc`](#insn-00bdebfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebe4`](#insn-00bdebe4) → `002bea37`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdebf0`](#insn-00bdebf0) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bdebf8`](#insn-00bdebf8) → `01128140`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdebfc`](#insn-00bdebfc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdebc8`](#insn-00bdebc8)

~~~json
{
  "source": "00bdebc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebcc`](#insn-00bdebcc)

~~~json
{
  "source": "00bdebcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebd8`](#insn-00bdebd8)

~~~json
{
  "source": "00bdebd8",
  "target": "01128140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128140",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdebdc`](#insn-00bdebdc)

~~~json
{
  "source": "00bdebdc",
  "target": "00bdebfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebe4`](#insn-00bdebe4)

~~~json
{
  "source": "00bdebe4",
  "target": "002bea37",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bea33",
  "offset": 4,
  "size": 50,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002bea33",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdebf0`](#insn-00bdebf0)

~~~json
{
  "source": "00bdebf0",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdebf8`](#insn-00bdebf8)

~~~json
{
  "source": "00bdebf8",
  "target": "01128140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128140",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdebfc`](#insn-00bdebfc)

~~~json
{
  "source": "00bdebfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
