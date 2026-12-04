# 00bcd8bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcd638`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd638.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-ebcbb0a292118aa47bbf01f2562c6efb)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcd8bc",
  "name": "_ZN8firebase4auth4auth13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2ed228c01f30a5c2b4ad46735838416c0fb4f36cb12930a2a7419c40528148b8",
  "source_text_sha256": "2ed228c01f30a5c2b4ad46735838416c0fb4f36cb12930a2a7419c40528148b8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcd8bc",
        "00bcd92b"
      ]
    ],
    "bytes_sha256": "4947a232eebcf45906f94916a4919b1154dcef71eb8dbc935bdac220d4c91a63",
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
"%PG%com/google/firebase/auth/FirebaseAuth"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 642 bytes

~~~c

void _ZN8firebase4auth4auth13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127a68 == 0) {
    DAT_01127a68 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseAuth",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01127a68,&DAT_0030f0f8,1,&DAT_01127b08,
             "com/google/firebase/auth/FirebaseAuth");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcd8bc"></a> `00bcd8bc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcd8c0"></a> `00bcd8c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd8c4"></a> `00bcd8c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcd8c8"></a> `00bcd8c8` | `d4 2a 00 d0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcd8cc"></a> `00bcd8cc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bcd8d0"></a> `00bcd8d0` | `81 36 45 f9` | ldr x1,[x20, #0xa68] | `FALL_THROUGH`
<a id="insn-00bcd8d4"></a> `00bcd8d4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcd8d8"></a> `00bcd8d8` | `41 01 00 b5` | cbnz x1,0x00bcd900 | `CONDITIONAL_JUMP`
<a id="insn-00bcd8dc"></a> `00bcd8dc` | `e3 b6 ff f0` | adrp x3,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bcd8e0"></a> `00bcd8e0` | `63 88 08 91` | add x3,x3,#0x222 | `FALL_THROUGH`
<a id="insn-00bcd8e4"></a> `00bcd8e4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcd8e8"></a> `00bcd8e8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bcd8ec"></a> `00bcd8ec` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcd8f0"></a> `00bcd8f0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bcd8f4"></a> `00bcd8f4` | `53 3a 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd8f8"></a> `00bcd8f8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bcd8fc"></a> `00bcd8fc` | `80 36 05 f9` | str x0,[x20, #0xa68] | `FALL_THROUGH`
<a id="insn-00bcd900"></a> `00bcd900` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd904"></a> `00bcd904` | `02 ba ff d0` | adrp x2,0x30f000 | `FALL_THROUGH`
<a id="insn-00bcd908"></a> `00bcd908` | `c4 2a 00 d0` | adrp x4,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcd90c"></a> `00bcd90c` | `e5 b6 ff f0` | adrp x5,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bcd910"></a> `00bcd910` | `42 e0 03 91` | add x2,x2,#0xf8 | `FALL_THROUGH`
<a id="insn-00bcd914"></a> `00bcd914` | `84 20 2c 91` | add x4,x4,#0xb08 | `FALL_THROUGH`
<a id="insn-00bcd918"></a> `00bcd918` | `a5 88 08 91` | add x5,x5,#0x222 | `FALL_THROUGH`
<a id="insn-00bcd91c"></a> `00bcd91c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd920"></a> `00bcd920` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcd924"></a> `00bcd924` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcd928"></a> `00bcd928` | `3e 3a 02 14` | b 0x00c5c220 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcd8bc`](#insn-00bcd8bc) 範囲 `[['00bcd8bc', '00bcd8db']]`
  - `CONDITIONAL_JUMP` [`00bcd8d8`](#insn-00bcd8d8) → [`00bcd900`](#insn-00bcd900)
  - `FALL_THROUGH` [`00bcd8d8`](#insn-00bcd8d8) → [`00bcd8dc`](#insn-00bcd8dc)
- ブロック [`00bcd8dc`](#insn-00bcd8dc) 範囲 `[['00bcd8dc', '00bcd8ff']]`
  - `FALL_THROUGH` [`00bcd8fc`](#insn-00bcd8fc) → [`00bcd900`](#insn-00bcd900)
- ブロック [`00bcd900`](#insn-00bcd900) 範囲 `[['00bcd900', '00bcd92b']]`

## 命令位置別の参照

- [`00bcd8bc`](#insn-00bcd8bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd8c0`](#insn-00bcd8c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd8d0`](#insn-00bcd8d0) → `01127a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcd8d8`](#insn-00bcd8d8) → [`00bcd900`](#insn-00bcd900) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd8e0`](#insn-00bcd8e0) → `002ac222`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcd8f4`](#insn-00bcd8f4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcd8fc`](#insn-00bcd8fc) → `01127a68`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcd900`](#insn-00bcd900) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd910`](#insn-00bcd910) → `0030f0f8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd914`](#insn-00bcd914) → `01127b08`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd918`](#insn-00bcd918) → `002ac222`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcd928`](#insn-00bcd928) → [`00c5c220`](../00c5c/00c5c220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c220` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcd8bc`](#insn-00bcd8bc)

~~~json
{
  "source": "00bcd8bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd8c0`](#insn-00bcd8c0)

~~~json
{
  "source": "00bcd8c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd8d0`](#insn-00bcd8d0)

~~~json
{
  "source": "00bcd8d0",
  "target": "01127a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127a68",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcd8d8`](#insn-00bcd8d8)

~~~json
{
  "source": "00bcd8d8",
  "target": "00bcd900",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd8e0`](#insn-00bcd8e0)

~~~json
{
  "source": "00bcd8e0",
  "target": "002ac222",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac21e",
  "offset": 4,
  "size": 42,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002ac21e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcd8f4`](#insn-00bcd8f4)

~~~json
{
  "source": "00bcd8f4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd8fc`](#insn-00bcd8fc)

~~~json
{
  "source": "00bcd8fc",
  "target": "01127a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127a68",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcd900`](#insn-00bcd900)

~~~json
{
  "source": "00bcd900",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd910`](#insn-00bcd910)

~~~json
{
  "source": "00bcd910",
  "target": "0030f0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd914`](#insn-00bcd914)

~~~json
{
  "source": "00bcd914",
  "target": "01127b08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd918`](#insn-00bcd918)

~~~json
{
  "source": "00bcd918",
  "target": "002ac222",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac21e",
  "offset": 4,
  "size": 42,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002ac21e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcd928`](#insn-00bcd928)

~~~json
{
  "source": "00bcd928",
  "target": "00c5c220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
