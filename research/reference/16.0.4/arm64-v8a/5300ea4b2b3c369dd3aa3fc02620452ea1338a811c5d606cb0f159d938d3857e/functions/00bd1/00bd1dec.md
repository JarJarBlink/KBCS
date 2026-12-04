# 00bd1dec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd1b68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0080.md#compare-f37f7d7afefebd6a7247d24b132f9fdc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd1dec",
  "name": "_ZN8firebase4auth20additional_user_info10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "76c0ceb545a3064210363594a7cbcf7a0ec956e92eac7bb67fa450e5484f4e21",
  "source_text_sha256": "76c0ceb545a3064210363594a7cbcf7a0ec956e92eac7bb67fa450e5484f4e21",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd1dec",
        "00bd1e2f"
      ]
    ],
    "bytes_sha256": "ce3b4aee8e99b59fe9238221ff9daeebde82e7220042bd9521395df1ecb2ecb7",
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
"%PG%com/google/firebase/auth/AdditionalUserInfo"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 460 bytes

~~~c

long _ZN8firebase4auth20additional_user_info10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127bb8 == 0) {
    DAT_01127bb8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/AdditionalUserInfo",0);
  }
  return DAT_01127bb8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd1dec"></a> `00bd1dec` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd1df0"></a> `00bd1df0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1df4"></a> `00bd1df4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd1df8"></a> `00bd1df8` | `b3 2a 00 d0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd1dfc"></a> `00bd1dfc` | `68 de 45 f9` | ldr x8,[x19, #0xbb8] | `FALL_THROUGH`
<a id="insn-00bd1e00"></a> `00bd1e00` | `08 01 00 b5` | cbnz x8,0x00bd1e20 | `CONDITIONAL_JUMP`
<a id="insn-00bd1e04"></a> `00bd1e04` | `c3 b6 ff f0` | adrp x3,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bd1e08"></a> `00bd1e08` | `63 00 0b 91` | add x3,x3,#0x2c0 | `FALL_THROUGH`
<a id="insn-00bd1e0c"></a> `00bd1e0c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd1e10"></a> `00bd1e10` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bd1e14"></a> `00bd1e14` | `0b 29 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1e18"></a> `00bd1e18` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd1e1c"></a> `00bd1e1c` | `60 de 05 f9` | str x0,[x19, #0xbb8] | `FALL_THROUGH`
<a id="insn-00bd1e20"></a> `00bd1e20` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1e24"></a> `00bd1e24` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd1e28"></a> `00bd1e28` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd1e2c"></a> `00bd1e2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd1dec`](#insn-00bd1dec) 範囲 `[['00bd1dec', '00bd1e03']]`
  - `CONDITIONAL_JUMP` [`00bd1e00`](#insn-00bd1e00) → [`00bd1e20`](#insn-00bd1e20)
  - `FALL_THROUGH` [`00bd1e00`](#insn-00bd1e00) → [`00bd1e04`](#insn-00bd1e04)
- ブロック [`00bd1e04`](#insn-00bd1e04) 範囲 `[['00bd1e04', '00bd1e1f']]`
  - `FALL_THROUGH` [`00bd1e1c`](#insn-00bd1e1c) → [`00bd1e20`](#insn-00bd1e20)
- ブロック [`00bd1e20`](#insn-00bd1e20) 範囲 `[['00bd1e20', '00bd1e2f']]`

## 命令位置別の参照

- [`00bd1dec`](#insn-00bd1dec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1df0`](#insn-00bd1df0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1dfc`](#insn-00bd1dfc) → `01127bb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1e00`](#insn-00bd1e00) → [`00bd1e20`](#insn-00bd1e20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1e08`](#insn-00bd1e08) → `002ac2c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd1e14`](#insn-00bd1e14) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bd1e1c`](#insn-00bd1e1c) → `01127bb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1e20`](#insn-00bd1e20) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd1dec`](#insn-00bd1dec)

~~~json
{
  "source": "00bd1dec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1df0`](#insn-00bd1df0)

~~~json
{
  "source": "00bd1df0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1dfc`](#insn-00bd1dfc)

~~~json
{
  "source": "00bd1dfc",
  "target": "01127bb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127bb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1e00`](#insn-00bd1e00)

~~~json
{
  "source": "00bd1e00",
  "target": "00bd1e20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1e08`](#insn-00bd1e08)

~~~json
{
  "source": "00bd1e08",
  "target": "002ac2c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac2bc",
  "offset": 4,
  "size": 48,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f416464",
  "capture_start": "002ac2bc",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd1e14`](#insn-00bd1e14)

~~~json
{
  "source": "00bd1e14",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1e1c`](#insn-00bd1e1c)

~~~json
{
  "source": "00bd1e1c",
  "target": "01127bb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127bb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1e20`](#insn-00bd1e20)

~~~json
{
  "source": "00bd1e20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
