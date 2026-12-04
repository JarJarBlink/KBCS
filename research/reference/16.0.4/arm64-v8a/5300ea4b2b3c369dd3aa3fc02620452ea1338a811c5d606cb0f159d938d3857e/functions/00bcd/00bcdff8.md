# 00bcdff8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcdd74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd74.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-f472cf7e0035e292fa529115bd8a14b1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdff8",
  "name": "_ZN8firebase4auth21jni_id_token_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "de35b5c97c7ad0cfe18b644f8d238534196165e3b6e6d8f06c19ede2862b87c8",
  "source_text_sha256": "de35b5c97c7ad0cfe18b644f8d238534196165e3b6e6d8f06c19ede2862b87c8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdff8",
        "00bce037"
      ]
    ],
    "bytes_sha256": "94af800f820a2d43c2d0d91ea94c8f77980333c5d8d4f855f7b3edc8e5962cd9",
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
"com/google/firebase/auth/internal/cpp/JniIdTokenListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 565 bytes

~~~c

long _ZN8firebase4auth21jni_id_token_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
                    /* try { // try from 00bce000 to 00cce0b3 has its CatchHandler @ 00bcd8b8 */
  if (DAT_01127b58 == 0) {
    DAT_01127b58 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01127b58;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdff8"></a> `00bcdff8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdffc"></a> `00bcdffc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bce000"></a> `00bce000` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bce004"></a> `00bce004` | `d3 2a 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bce008"></a> `00bce008` | `68 ae 45 f9` | ldr x8,[x19, #0xb58] | `FALL_THROUGH`
<a id="insn-00bce00c"></a> `00bce00c` | `e8 00 00 b5` | cbnz x8,0x00bce028 | `CONDITIONAL_JUMP`
<a id="insn-00bce010"></a> `00bce010` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bce014"></a> `00bce014` | `e3 b6 ff 90` | adrp x3,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bce018"></a> `00bce018` | `63 c0 25 91` | add x3,x3,#0x970 | `FALL_THROUGH`
<a id="insn-00bce01c"></a> `00bce01c` | `89 38 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bce020"></a> `00bce020` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bce024"></a> `00bce024` | `60 ae 05 f9` | str x0,[x19, #0xb58] | `FALL_THROUGH`
<a id="insn-00bce028"></a> `00bce028` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bce02c"></a> `00bce02c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bce030"></a> `00bce030` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bce034"></a> `00bce034` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdff8`](#insn-00bcdff8) 範囲 `[['00bcdff8', '00bcdfff']]`
  - `FALL_THROUGH` [`00bcdffc`](#insn-00bcdffc) → [`00bce000`](#insn-00bce000)
- ブロック [`00bce000`](#insn-00bce000) 範囲 `[['00bce000', '00bce00f']]`
  - `CONDITIONAL_JUMP` [`00bce00c`](#insn-00bce00c) → [`00bce028`](#insn-00bce028)
  - `FALL_THROUGH` [`00bce00c`](#insn-00bce00c) → [`00bce010`](#insn-00bce010)
- ブロック [`00bce010`](#insn-00bce010) 範囲 `[['00bce010', '00bce027']]`
  - `FALL_THROUGH` [`00bce024`](#insn-00bce024) → [`00bce028`](#insn-00bce028)
- ブロック [`00bce028`](#insn-00bce028) 範囲 `[['00bce028', '00bce037']]`

## 命令位置別の参照

- [`00bcdff8`](#insn-00bcdff8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdffc`](#insn-00bcdffc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bce008`](#insn-00bce008) → `01127b58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bce00c`](#insn-00bce00c) → [`00bce028`](#insn-00bce028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bce018`](#insn-00bce018) → `002aa970`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bce01c`](#insn-00bce01c) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bce024`](#insn-00bce024) → `01127b58`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bce028`](#insn-00bce028) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdff8`](#insn-00bcdff8)

~~~json
{
  "source": "00bcdff8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdffc`](#insn-00bcdffc)

~~~json
{
  "source": "00bcdffc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bce008`](#insn-00bce008)

~~~json
{
  "source": "00bce008",
  "target": "01127b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bce00c`](#insn-00bce00c)

~~~json
{
  "source": "00bce00c",
  "target": "00bce028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bce018`](#insn-00bce018)

~~~json
{
  "source": "00bce018",
  "target": "002aa970",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa970",
  "offset": 0,
  "size": 57,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002aa970",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bce01c`](#insn-00bce01c)

~~~json
{
  "source": "00bce01c",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bce024`](#insn-00bce024)

~~~json
{
  "source": "00bce024",
  "target": "01127b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bce028`](#insn-00bce028)

~~~json
{
  "source": "00bce028",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
