# 00b4befc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00b4af08`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00b4a/00b4af08.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0075.md#compare-79246123935d29238a2e0ee0d3ad931d)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4c180`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c180.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0011.md#compare-72df60a65873e647581b930b105a17cc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4befc",
  "name": "_ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f2af59e5b9ddc914ac296c7a43cb3d3dbc6b2fbdf7b108e53b46f746ec26bf9",
  "source_text_sha256": "9f2af59e5b9ddc914ac296c7a43cb3d3dbc6b2fbdf7b108e53b46f746ec26bf9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00b4befc",
        "00b4bf3b"
      ]
    ],
    "bytes_sha256": "e2c6c94091be6ce329642ab2f78ee221245d106adbbba9b85b2a56c592e2bb5b",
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
"java/util/HashMap"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 547 bytes

~~~c

long _ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16ClassRequirementE
               (void)

{
  if (DAT_01126bd0 == 0) {
                    /* try { // try from 00b4bf18 to 00c4c337 has its CatchHandler @ 00b48f48 */
    DAT_01126bd0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01126bd0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4befc"></a> `00b4befc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4bf00"></a> `00b4bf00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bf04"></a> `00b4bf04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4bf08"></a> `00b4bf08` | `d3 2e 00 f0` | adrp x19,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4bf0c"></a> `00b4bf0c` | `68 ea 45 f9` | ldr x8,[x19, #0xbd0] | `FALL_THROUGH`
<a id="insn-00b4bf10"></a> `00b4bf10` | `e8 00 00 b5` | cbnz x8,0x00b4bf2c | `CONDITIONAL_JUMP`
<a id="insn-00b4bf14"></a> `00b4bf14` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00b4bf18"></a> `00b4bf18` | `c3 ba ff f0` | adrp x3,0x2a6000 | `FALL_THROUGH`
<a id="insn-00b4bf1c"></a> `00b4bf1c` | `63 88 23 91` | add x3,x3,#0x8e2 | `FALL_THROUGH`
<a id="insn-00b4bf20"></a> `00b4bf20` | `24 40 04 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00b4bf24"></a> `00b4bf24` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4bf28"></a> `00b4bf28` | `60 ea 05 f9` | str x0,[x19, #0xbd0] | `FALL_THROUGH`
<a id="insn-00b4bf2c"></a> `00b4bf2c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bf30"></a> `00b4bf30` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4bf34"></a> `00b4bf34` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4bf38"></a> `00b4bf38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4befc`](#insn-00b4befc) 範囲 `[['00b4befc', '00b4bf13']]`
  - `CONDITIONAL_JUMP` [`00b4bf10`](#insn-00b4bf10) → [`00b4bf2c`](#insn-00b4bf2c)
  - `FALL_THROUGH` [`00b4bf10`](#insn-00b4bf10) → [`00b4bf14`](#insn-00b4bf14)
- ブロック [`00b4bf14`](#insn-00b4bf14) 範囲 `[['00b4bf14', '00b4bf17']]`
  - `FALL_THROUGH` [`00b4bf14`](#insn-00b4bf14) → [`00b4bf18`](#insn-00b4bf18)
- ブロック [`00b4bf18`](#insn-00b4bf18) 範囲 `[['00b4bf18', '00b4bf2b']]`
  - `FALL_THROUGH` [`00b4bf28`](#insn-00b4bf28) → [`00b4bf2c`](#insn-00b4bf2c)
- ブロック [`00b4bf2c`](#insn-00b4bf2c) 範囲 `[['00b4bf2c', '00b4bf3b']]`

## 命令位置別の参照

- [`00b4befc`](#insn-00b4befc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf00`](#insn-00b4bf00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf0c`](#insn-00b4bf0c) → `01126bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4bf10`](#insn-00b4bf10) → [`00b4bf2c`](#insn-00b4bf2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf1c`](#insn-00b4bf1c) → `002a68e2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4bf20`](#insn-00b4bf20) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf28`](#insn-00b4bf28) → `01126bd0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4bf2c`](#insn-00b4bf2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4befc`](#insn-00b4befc)

~~~json
{
  "source": "00b4befc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf00`](#insn-00b4bf00)

~~~json
{
  "source": "00b4bf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf0c`](#insn-00b4bf0c)

~~~json
{
  "source": "00b4bf0c",
  "target": "01126bd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126bd0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bf10`](#insn-00b4bf10)

~~~json
{
  "source": "00b4bf10",
  "target": "00b4bf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf1c`](#insn-00b4bf1c)

~~~json
{
  "source": "00b4bf1c",
  "target": "002a68e2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a68e2",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "6a6176612f7574696c2f486173684d617000",
  "capture_start": "002a68e2",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4bf20`](#insn-00b4bf20)

~~~json
{
  "source": "00b4bf20",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4bf28`](#insn-00b4bf28)

~~~json
{
  "source": "00b4bf28",
  "target": "01126bd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126bd0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bf2c`](#insn-00b4bf2c)

~~~json
{
  "source": "00b4bf2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
