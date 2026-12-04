# 00bd6bec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd6968`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6968.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-53e5c6a8a7b14583b78016803d222b7a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6bec",
  "name": "_ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "be2289a6ab73b6664ff3fbdf71e705d8e03c216223e1169d9bffad77b3aa2c71",
  "source_text_sha256": "be2289a6ab73b6664ff3fbdf71e705d8e03c216223e1169d9bffad77b3aa2c71",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6bec",
        "00bd6c2f"
      ]
    ],
    "bytes_sha256": "f525c9ceb104568a3ec387c40869bd20761c73e9b5142e2a7124cf40a84f4dbb",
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
"%PG%com/google/firebase/auth/GithubAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 630 bytes

~~~c

long _ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01127de8 == 0) {
                    /* try { // try from 00bd6c04 to 00cd6c57 has its CatchHandler @ 00bd7b80 */
    DAT_01127de8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/GithubAuthProvider",
                              param_3);
  }
  return DAT_01127de8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6bec"></a> `00bd6bec` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd6bf0"></a> `00bd6bf0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6bf4"></a> `00bd6bf4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd6bf8"></a> `00bd6bf8` | `93 2a 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd6bfc"></a> `00bd6bfc` | `68 f6 46 f9` | ldr x8,[x19, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6c00"></a> `00bd6c00` | `08 01 00 b5` | cbnz x8,0x00bd6c20 | `CONDITIONAL_JUMP`
<a id="insn-00bd6c04"></a> `00bd6c04` | `43 b7 ff f0` | adrp x3,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bd6c08"></a> `00bd6c08` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bd6c0c"></a> `00bd6c0c` | `63 b0 39 91` | add x3,x3,#0xe6c | `FALL_THROUGH`
<a id="insn-00bd6c10"></a> `00bd6c10` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd6c14"></a> `00bd6c14` | `8b 15 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6c18"></a> `00bd6c18` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd6c1c"></a> `00bd6c1c` | `60 f6 06 f9` | str x0,[x19, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6c20"></a> `00bd6c20` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6c24"></a> `00bd6c24` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd6c28"></a> `00bd6c28` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd6c2c"></a> `00bd6c2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6bec`](#insn-00bd6bec) 範囲 `[['00bd6bec', '00bd6c03']]`
  - `CONDITIONAL_JUMP` [`00bd6c00`](#insn-00bd6c00) → [`00bd6c20`](#insn-00bd6c20)
  - `FALL_THROUGH` [`00bd6c00`](#insn-00bd6c00) → [`00bd6c04`](#insn-00bd6c04)
- ブロック [`00bd6c04`](#insn-00bd6c04) 範囲 `[['00bd6c04', '00bd6c1f']]`
  - `FALL_THROUGH` [`00bd6c1c`](#insn-00bd6c1c) → [`00bd6c20`](#insn-00bd6c20)
- ブロック [`00bd6c20`](#insn-00bd6c20) 範囲 `[['00bd6c20', '00bd6c2f']]`

## 命令位置別の参照

- [`00bd6bec`](#insn-00bd6bec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bf0`](#insn-00bd6bf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bfc`](#insn-00bd6bfc) → `01127de8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6c00`](#insn-00bd6c00) → [`00bd6c20`](#insn-00bd6c20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6c0c`](#insn-00bd6c0c) → `002c1e6c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd6c14`](#insn-00bd6c14) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bd6c1c`](#insn-00bd6c1c) → `01127de8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6c20`](#insn-00bd6c20) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6bec`](#insn-00bd6bec)

~~~json
{
  "source": "00bd6bec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6bf0`](#insn-00bd6bf0)

~~~json
{
  "source": "00bd6bf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6bfc`](#insn-00bd6bfc)

~~~json
{
  "source": "00bd6bfc",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6c00`](#insn-00bd6c00)

~~~json
{
  "source": "00bd6c00",
  "target": "00bd6c20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6c0c`](#insn-00bd6c0c)

~~~json
{
  "source": "00bd6c0c",
  "target": "002c1e6c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1e68",
  "offset": 4,
  "size": 48,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f476974",
  "capture_start": "002c1e68",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd6c14`](#insn-00bd6c14)

~~~json
{
  "source": "00bd6c14",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6c1c`](#insn-00bd6c1c)

~~~json
{
  "source": "00bd6c1c",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6c20`](#insn-00bd6c20)

~~~json
{
  "source": "00bd6c20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
