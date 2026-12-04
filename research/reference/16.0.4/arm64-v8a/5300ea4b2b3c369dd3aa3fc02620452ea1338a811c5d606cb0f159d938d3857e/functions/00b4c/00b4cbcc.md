# 00b4cbcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4c948`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c948.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0073.md#compare-2702f23df6538d0064c0443a5a5cae39)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4cbcc",
  "name": "_ZN8firebase4util6intent13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "62034300ceeb45afb9c7a56e68ce3c51548e7ddd4b8fd33dafc2b454807dd9af",
  "source_text_sha256": "62034300ceeb45afb9c7a56e68ce3c51548e7ddd4b8fd33dafc2b454807dd9af",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4cbcc",
        "00b4cc3b"
      ]
    ],
    "bytes_sha256": "ea979026bd32032c541add333ad7c246d9fd1f4944635f8d4d01bc75a306ae9e",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c220](../00c5c/00c5c220.md)
- [00c5c240](../00c5c/00c5c240.md)

## 関連文字列（未確認候補）

~~~text
"android/content/Intent"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 600 bytes

~~~c

void _ZN8firebase4util6intent13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01126e98 == 0) {
    DAT_01126e98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"android/content/Intent",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01126e98,&DAT_0030b928,1,&DAT_01126ed0,"android/content/Intent");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4cbcc"></a> `00b4cbcc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4cbd0"></a> `00b4cbd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4cbd4"></a> `00b4cbd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4cbd8"></a> `00b4cbd8` | `d4 2e 00 d0` | adrp x20,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4cbdc"></a> `00b4cbdc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00b4cbe0"></a> `00b4cbe0` | `81 4e 47 f9` | ldr x1,[x20, #0xe98] | `FALL_THROUGH`
<a id="insn-00b4cbe4"></a> `00b4cbe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4cbe8"></a> `00b4cbe8` | `41 01 00 b5` | cbnz x1,0x00b4cc10 | `CONDITIONAL_JUMP`
<a id="insn-00b4cbec"></a> `00b4cbec` | `a3 ba ff d0` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00b4cbf0"></a> `00b4cbf0` | `63 90 28 91` | add x3,x3,#0xa24 | `FALL_THROUGH`
<a id="insn-00b4cbf4"></a> `00b4cbf4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4cbf8"></a> `00b4cbf8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00b4cbfc"></a> `00b4cbfc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4cc00"></a> `00b4cc00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4cc04"></a> `00b4cc04` | `8f 3d 04 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00b4cc08"></a> `00b4cc08` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00b4cc0c"></a> `00b4cc0c` | `80 4e 07 f9` | str x0,[x20, #0xe98] | `FALL_THROUGH`
<a id="insn-00b4cc10"></a> `00b4cc10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4cc14"></a> `00b4cc14` | `e2 bd ff f0` | adrp x2,0x30b000 | `FALL_THROUGH`
<a id="insn-00b4cc18"></a> `00b4cc18` | `c4 2e 00 d0` | adrp x4,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4cc1c"></a> `00b4cc1c` | `a5 ba ff d0` | adrp x5,0x2a2000 | `FALL_THROUGH`
<a id="insn-00b4cc20"></a> `00b4cc20` | `42 a0 24 91` | add x2,x2,#0x928 | `FALL_THROUGH`
<a id="insn-00b4cc24"></a> `00b4cc24` | `84 40 3b 91` | add x4,x4,#0xed0 | `FALL_THROUGH`
<a id="insn-00b4cc28"></a> `00b4cc28` | `a5 90 28 91` | add x5,x5,#0xa24 | `FALL_THROUGH`
<a id="insn-00b4cc2c"></a> `00b4cc2c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00b4cc30"></a> `00b4cc30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4cc34"></a> `00b4cc34` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4cc38"></a> `00b4cc38` | `7a 3d 04 14` | b 0x00c5c220 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4cbcc`](#insn-00b4cbcc) 範囲 `[['00b4cbcc', '00b4cbeb']]`
  - `CONDITIONAL_JUMP` [`00b4cbe8`](#insn-00b4cbe8) → [`00b4cc10`](#insn-00b4cc10)
  - `FALL_THROUGH` [`00b4cbe8`](#insn-00b4cbe8) → [`00b4cbec`](#insn-00b4cbec)
- ブロック [`00b4cbec`](#insn-00b4cbec) 範囲 `[['00b4cbec', '00b4cc0f']]`
  - `FALL_THROUGH` [`00b4cc0c`](#insn-00b4cc0c) → [`00b4cc10`](#insn-00b4cc10)
- ブロック [`00b4cc10`](#insn-00b4cc10) 範囲 `[['00b4cc10', '00b4cc3b']]`

## 命令位置別の参照

- [`00b4cbcc`](#insn-00b4cbcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cbd0`](#insn-00b4cbd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cbe0`](#insn-00b4cbe0) → `01126e98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4cbe8`](#insn-00b4cbe8) → [`00b4cc10`](#insn-00b4cc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cbf0`](#insn-00b4cbf0) → `002a2a24`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4cc04`](#insn-00b4cc04) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00b4cc0c`](#insn-00b4cc0c) → `01126e98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4cc10`](#insn-00b4cc10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cc20`](#insn-00b4cc20) → `0030b928`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cc24`](#insn-00b4cc24) → `01126ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4cc28`](#insn-00b4cc28) → `002a2a24`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4cc38`](#insn-00b4cc38) → [`00c5c220`](../00c5c/00c5c220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c220` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4cbcc`](#insn-00b4cbcc)

~~~json
{
  "source": "00b4cbcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cbd0`](#insn-00b4cbd0)

~~~json
{
  "source": "00b4cbd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cbe0`](#insn-00b4cbe0)

~~~json
{
  "source": "00b4cbe0",
  "target": "01126e98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126e98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4cbe8`](#insn-00b4cbe8)

~~~json
{
  "source": "00b4cbe8",
  "target": "00b4cc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cbf0`](#insn-00b4cbf0)

~~~json
{
  "source": "00b4cbf0",
  "target": "002a2a24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2a24",
  "offset": 0,
  "size": 23,
  "datatype": "string",
  "bytes": "616e64726f69642f636f6e74656e742f496e74656e7400",
  "capture_start": "002a2a24",
  "capture_bytes": 23,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4cc04`](#insn-00b4cc04)

~~~json
{
  "source": "00b4cc04",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4cc0c`](#insn-00b4cc0c)

~~~json
{
  "source": "00b4cc0c",
  "target": "01126e98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126e98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4cc10`](#insn-00b4cc10)

~~~json
{
  "source": "00b4cc10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cc20`](#insn-00b4cc20)

~~~json
{
  "source": "00b4cc20",
  "target": "0030b928",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cc24`](#insn-00b4cc24)

~~~json
{
  "source": "00b4cc24",
  "target": "01126ed0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4cc28`](#insn-00b4cc28)

~~~json
{
  "source": "00b4cc28",
  "target": "002a2a24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2a24",
  "offset": 0,
  "size": 23,
  "datatype": "string",
  "bytes": "616e64726f69642f636f6e74656e742f496e74656e7400",
  "capture_start": "002a2a24",
  "capture_bytes": 23,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4cc38`](#insn-00b4cc38)

~~~json
{
  "source": "00b4cc38",
  "target": "00c5c220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
