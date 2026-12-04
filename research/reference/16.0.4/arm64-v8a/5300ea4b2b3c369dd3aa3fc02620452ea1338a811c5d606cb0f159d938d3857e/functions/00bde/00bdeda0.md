# 00bdeda0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdeb1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-62c7afb0f2fac2a362b2cd7d84e3f22c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdeda0",
  "name": "_ZN8firebase4auth8metadata13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "23b5d0437c61286bcfe871c445d6cd8b7f5765063dde2c35098d7b3b59b42ede",
  "source_text_sha256": "23b5d0437c61286bcfe871c445d6cd8b7f5765063dde2c35098d7b3b59b42ede",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdeda0",
        "00bdee0f"
      ]
    ],
    "bytes_sha256": "fcba6cbd02ee9a13bce749ddc503ea3dfa4743857f54fdd0611e756010939881",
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
"%PG%com/google/firebase/auth/FirebaseUserMetadata"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 662 bytes

~~~c

void _ZN8firebase4auth8metadata13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01128140 == 0) {
    DAT_01128140 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseUserMetadata",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01128140,&DAT_00310298,1,&DAT_01128160,
             "com/google/firebase/auth/FirebaseUserMetadata");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdeda0"></a> `00bdeda0` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdeda4"></a> `00bdeda4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdeda8"></a> `00bdeda8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdedac"></a> `00bdedac` | `54 2a 00 d0` | adrp x20,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdedb0"></a> `00bdedb0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdedb4"></a> `00bdedb4` | `81 a2 40 f9` | ldr x1,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bdedb8"></a> `00bdedb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdedbc"></a> `00bdedbc` | `41 01 00 b5` | cbnz x1,0x00bdede4 | `CONDITIONAL_JUMP`
<a id="insn-00bdedc0"></a> `00bdedc0` | `03 b7 ff 90` | adrp x3,0x2be000 | `FALL_THROUGH`
<a id="insn-00bdedc4"></a> `00bdedc4` | `63 dc 28 91` | add x3,x3,#0xa37 | `FALL_THROUGH`
<a id="insn-00bdedc8"></a> `00bdedc8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdedcc"></a> `00bdedcc` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdedd0"></a> `00bdedd0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdedd4"></a> `00bdedd4` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdedd8"></a> `00bdedd8` | `1a f5 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeddc"></a> `00bdeddc` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdede0"></a> `00bdede0` | `80 a2 00 f9` | str x0,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bdede4"></a> `00bdede4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdede8"></a> `00bdede8` | `82 b9 ff d0` | adrp x2,0x310000 | `FALL_THROUGH`
<a id="insn-00bdedec"></a> `00bdedec` | `44 2a 00 d0` | adrp x4,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdedf0"></a> `00bdedf0` | `05 b7 ff 90` | adrp x5,0x2be000 | `FALL_THROUGH`
<a id="insn-00bdedf4"></a> `00bdedf4` | `42 60 0a 91` | add x2,x2,#0x298 | `FALL_THROUGH`
<a id="insn-00bdedf8"></a> `00bdedf8` | `84 80 05 91` | add x4,x4,#0x160 | `FALL_THROUGH`
<a id="insn-00bdedfc"></a> `00bdedfc` | `a5 dc 28 91` | add x5,x5,#0xa37 | `FALL_THROUGH`
<a id="insn-00bdee00"></a> `00bdee00` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdee04"></a> `00bdee04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdee08"></a> `00bdee08` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdee0c"></a> `00bdee0c` | `05 f5 01 14` | b 0x00c5c220 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdeda0`](#insn-00bdeda0) 範囲 `[['00bdeda0', '00bdedbf']]`
  - `CONDITIONAL_JUMP` [`00bdedbc`](#insn-00bdedbc) → [`00bdede4`](#insn-00bdede4)
  - `FALL_THROUGH` [`00bdedbc`](#insn-00bdedbc) → [`00bdedc0`](#insn-00bdedc0)
- ブロック [`00bdedc0`](#insn-00bdedc0) 範囲 `[['00bdedc0', '00bdede3']]`
  - `FALL_THROUGH` [`00bdede0`](#insn-00bdede0) → [`00bdede4`](#insn-00bdede4)
- ブロック [`00bdede4`](#insn-00bdede4) 範囲 `[['00bdede4', '00bdee0f']]`

## 命令位置別の参照

- [`00bdeda0`](#insn-00bdeda0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeda4`](#insn-00bdeda4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedb4`](#insn-00bdedb4) → `01128140`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdedbc`](#insn-00bdedbc) → [`00bdede4`](#insn-00bdede4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedc4`](#insn-00bdedc4) → `002bea37`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdedd8`](#insn-00bdedd8) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bdede0`](#insn-00bdede0) → `01128140`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdede4`](#insn-00bdede4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedf4`](#insn-00bdedf4) → `00310298`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedf8`](#insn-00bdedf8) → `01128160`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedfc`](#insn-00bdedfc) → `002bea37`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdee0c`](#insn-00bdee0c) → [`00c5c220`](../00c5c/00c5c220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c220` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdeda0`](#insn-00bdeda0)

~~~json
{
  "source": "00bdeda0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeda4`](#insn-00bdeda4)

~~~json
{
  "source": "00bdeda4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedb4`](#insn-00bdedb4)

~~~json
{
  "source": "00bdedb4",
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
- 参照命令 [`00bdedbc`](#insn-00bdedbc)

~~~json
{
  "source": "00bdedbc",
  "target": "00bdede4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedc4`](#insn-00bdedc4)

~~~json
{
  "source": "00bdedc4",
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
- 参照命令 [`00bdedd8`](#insn-00bdedd8)

~~~json
{
  "source": "00bdedd8",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdede0`](#insn-00bdede0)

~~~json
{
  "source": "00bdede0",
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
- 参照命令 [`00bdede4`](#insn-00bdede4)

~~~json
{
  "source": "00bdede4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedf4`](#insn-00bdedf4)

~~~json
{
  "source": "00bdedf4",
  "target": "00310298",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedf8`](#insn-00bdedf8)

~~~json
{
  "source": "00bdedf8",
  "target": "01128160",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedfc`](#insn-00bdedfc)

~~~json
{
  "source": "00bdedfc",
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
- 参照命令 [`00bdee0c`](#insn-00bdee0c)

~~~json
{
  "source": "00bdee0c",
  "target": "00c5c220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
