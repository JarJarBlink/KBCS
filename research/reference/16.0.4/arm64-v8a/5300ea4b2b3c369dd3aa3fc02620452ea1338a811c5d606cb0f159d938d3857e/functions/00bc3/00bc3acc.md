# 00bc3acc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc3848`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3848.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0078.md#compare-56ba54f6ee50fba03228bb04af6b1f7e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc3acc",
  "name": "_ZN8firebase13remote_config8internal15config_settings13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4f88ea8b78951747502b0df950a2c73adca3dd6e39fd10ad99bd68ebc8edc947",
  "source_text_sha256": "4f88ea8b78951747502b0df950a2c73adca3dd6e39fd10ad99bd68ebc8edc947",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc3acc",
        "00bc3b3b"
      ]
    ],
    "bytes_sha256": "136af2104b27385239e9f4f82eeb4256ba7f3042042d49bea799809b76d2f096",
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
"%PG%com/google/firebase/remoteconfig/FirebaseRemoteConfigSettings"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 946 bytes

~~~c

void _ZN8firebase13remote_config8internal15config_settings13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011278d8 == 0) {
                    /* try { // try from 00bc3aec to 00cc3b03 has its CatchHandler @ 00bc4218 */
                    /* try { // try from 00bc3b04 to 00cc3b77 has its CatchHandler @ 00bc35c4 */
    DAT_011278d8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/remoteconfig/FirebaseRemoteConfigSettings",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_011278d8,&DAT_0030ea78,1,&DAT_011278f8,
             "com/google/firebase/remoteconfig/FirebaseRemoteConfigSettings");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc3acc"></a> `00bc3acc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc3ad0"></a> `00bc3ad0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc3ad4"></a> `00bc3ad4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc3ad8"></a> `00bc3ad8` | `34 2b 00 90` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc3adc"></a> `00bc3adc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bc3ae0"></a> `00bc3ae0` | `81 6e 44 f9` | ldr x1,[x20, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bc3ae4"></a> `00bc3ae4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bc3ae8"></a> `00bc3ae8` | `41 01 00 b5` | cbnz x1,0x00bc3b10 | `CONDITIONAL_JUMP`
<a id="insn-00bc3aec"></a> `00bc3aec` | `a3 b7 ff b0` | adrp x3,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bc3af0"></a> `00bc3af0` | `63 1c 30 91` | add x3,x3,#0xc07 | `FALL_THROUGH`
<a id="insn-00bc3af4"></a> `00bc3af4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc3af8"></a> `00bc3af8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bc3afc"></a> `00bc3afc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bc3b00"></a> `00bc3b00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bc3b04"></a> `00bc3b04` | `cf 61 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bc3b08"></a> `00bc3b08` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bc3b0c"></a> `00bc3b0c` | `80 6e 04 f9` | str x0,[x20, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bc3b10"></a> `00bc3b10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc3b14"></a> `00bc3b14` | `42 ba ff f0` | adrp x2,0x30e000 | `FALL_THROUGH`
<a id="insn-00bc3b18"></a> `00bc3b18` | `24 2b 00 90` | adrp x4,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc3b1c"></a> `00bc3b1c` | `a5 b7 ff b0` | adrp x5,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bc3b20"></a> `00bc3b20` | `42 e0 29 91` | add x2,x2,#0xa78 | `FALL_THROUGH`
<a id="insn-00bc3b24"></a> `00bc3b24` | `84 e0 23 91` | add x4,x4,#0x8f8 | `FALL_THROUGH`
<a id="insn-00bc3b28"></a> `00bc3b28` | `a5 1c 30 91` | add x5,x5,#0xc07 | `FALL_THROUGH`
<a id="insn-00bc3b2c"></a> `00bc3b2c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bc3b30"></a> `00bc3b30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc3b34"></a> `00bc3b34` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc3b38"></a> `00bc3b38` | `ba 61 02 14` | b 0x00c5c220 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc3acc`](#insn-00bc3acc) 範囲 `[['00bc3acc', '00bc3aeb']]`
  - `CONDITIONAL_JUMP` [`00bc3ae8`](#insn-00bc3ae8) → [`00bc3b10`](#insn-00bc3b10)
  - `FALL_THROUGH` [`00bc3ae8`](#insn-00bc3ae8) → [`00bc3aec`](#insn-00bc3aec)
- ブロック [`00bc3aec`](#insn-00bc3aec) 範囲 `[['00bc3aec', '00bc3b03']]`
  - `FALL_THROUGH` [`00bc3b00`](#insn-00bc3b00) → [`00bc3b04`](#insn-00bc3b04)
- ブロック [`00bc3b04`](#insn-00bc3b04) 範囲 `[['00bc3b04', '00bc3b0f']]`
  - `FALL_THROUGH` [`00bc3b0c`](#insn-00bc3b0c) → [`00bc3b10`](#insn-00bc3b10)
- ブロック [`00bc3b10`](#insn-00bc3b10) 範囲 `[['00bc3b10', '00bc3b3b']]`

## 命令位置別の参照

- [`00bc3acc`](#insn-00bc3acc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3ad0`](#insn-00bc3ad0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3ae0`](#insn-00bc3ae0) → `011278d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc3ae8`](#insn-00bc3ae8) → [`00bc3b10`](#insn-00bc3b10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3af0`](#insn-00bc3af0) → `002b8c07`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc3b04`](#insn-00bc3b04) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bc3b0c`](#insn-00bc3b0c) → `011278d8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc3b10`](#insn-00bc3b10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3b20`](#insn-00bc3b20) → `0030ea78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3b24`](#insn-00bc3b24) → `011278f8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc3b28`](#insn-00bc3b28) → `002b8c07`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc3b38`](#insn-00bc3b38) → [`00c5c220`](../00c5c/00c5c220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c220` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc3acc`](#insn-00bc3acc)

~~~json
{
  "source": "00bc3acc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3ad0`](#insn-00bc3ad0)

~~~json
{
  "source": "00bc3ad0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3ae0`](#insn-00bc3ae0)

~~~json
{
  "source": "00bc3ae0",
  "target": "011278d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011278d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc3ae8`](#insn-00bc3ae8)

~~~json
{
  "source": "00bc3ae8",
  "target": "00bc3b10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3af0`](#insn-00bc3af0)

~~~json
{
  "source": "00bc3af0",
  "target": "002b8c07",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8c03",
  "offset": 4,
  "size": 66,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002b8c03",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc3b04`](#insn-00bc3b04)

~~~json
{
  "source": "00bc3b04",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc3b0c`](#insn-00bc3b0c)

~~~json
{
  "source": "00bc3b0c",
  "target": "011278d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011278d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc3b10`](#insn-00bc3b10)

~~~json
{
  "source": "00bc3b10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3b20`](#insn-00bc3b20)

~~~json
{
  "source": "00bc3b20",
  "target": "0030ea78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3b24`](#insn-00bc3b24)

~~~json
{
  "source": "00bc3b24",
  "target": "011278f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc3b28`](#insn-00bc3b28)

~~~json
{
  "source": "00bc3b28",
  "target": "002b8c07",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8c03",
  "offset": 4,
  "size": 66,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002b8c03",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc3b38`](#insn-00bc3b38)

~~~json
{
  "source": "00bc3b38",
  "target": "00c5c220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
