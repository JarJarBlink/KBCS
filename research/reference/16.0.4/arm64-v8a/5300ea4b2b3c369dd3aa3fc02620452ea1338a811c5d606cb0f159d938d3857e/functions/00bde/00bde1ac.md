# 00bde1ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bddf28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-c4a0c90b851da5fdf7175a0fd273b7f0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bde1ac",
  "name": "_ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d78237f07643f3b69743f512a39906e7250bb27b0214f05281a94c400d66c8e5",
  "source_text_sha256": "d78237f07643f3b69743f512a39906e7250bb27b0214f05281a94c400d66c8e5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bde1ac",
        "00bde1ef"
      ]
    ],
    "bytes_sha256": "546c9dda16d0ba3cf151bdade46fdc05c22699bcdba3242c0e8899f7771e0404",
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
"%PG%com/google/firebase/auth/GetTokenResult"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 499 bytes

~~~c

long _ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01128040 == 0) {
    DAT_01128040 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/GetTokenResult",param_3);
  }
  return DAT_01128040;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bde1ac"></a> `00bde1ac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bde1b0"></a> `00bde1b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde1b4"></a> `00bde1b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bde1b8"></a> `00bde1b8` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde1bc"></a> `00bde1bc` | `68 22 40 f9` | ldr x8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bde1c0"></a> `00bde1c0` | `08 01 00 b5` | cbnz x8,0x00bde1e0 | `CONDITIONAL_JUMP`
<a id="insn-00bde1c4"></a> `00bde1c4` | `e3 b6 ff d0` | adrp x3,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bde1c8"></a> `00bde1c8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bde1cc"></a> `00bde1cc` | `63 dc 08 91` | add x3,x3,#0x237 | `FALL_THROUGH`
<a id="insn-00bde1d0"></a> `00bde1d0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bde1d4"></a> `00bde1d4` | `1b f8 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bde1d8"></a> `00bde1d8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bde1dc"></a> `00bde1dc` | `60 22 00 f9` | str x0,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bde1e0"></a> `00bde1e0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde1e4"></a> `00bde1e4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bde1e8"></a> `00bde1e8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bde1ec"></a> `00bde1ec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bde1ac`](#insn-00bde1ac) 範囲 `[['00bde1ac', '00bde1c3']]`
  - `CONDITIONAL_JUMP` [`00bde1c0`](#insn-00bde1c0) → [`00bde1e0`](#insn-00bde1e0)
  - `FALL_THROUGH` [`00bde1c0`](#insn-00bde1c0) → [`00bde1c4`](#insn-00bde1c4)
- ブロック [`00bde1c4`](#insn-00bde1c4) 範囲 `[['00bde1c4', '00bde1df']]`
  - `FALL_THROUGH` [`00bde1dc`](#insn-00bde1dc) → [`00bde1e0`](#insn-00bde1e0)
- ブロック [`00bde1e0`](#insn-00bde1e0) 範囲 `[['00bde1e0', '00bde1ef']]`

## 命令位置別の参照

- [`00bde1ac`](#insn-00bde1ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde1b0`](#insn-00bde1b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde1bc`](#insn-00bde1bc) → `01128040`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde1c0`](#insn-00bde1c0) → [`00bde1e0`](#insn-00bde1e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde1cc`](#insn-00bde1cc) → `002bc237`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bde1d4`](#insn-00bde1d4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bde1dc`](#insn-00bde1dc) → `01128040`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde1e0`](#insn-00bde1e0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bde1ac`](#insn-00bde1ac)

~~~json
{
  "source": "00bde1ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde1b0`](#insn-00bde1b0)

~~~json
{
  "source": "00bde1b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde1bc`](#insn-00bde1bc)

~~~json
{
  "source": "00bde1bc",
  "target": "01128040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde1c0`](#insn-00bde1c0)

~~~json
{
  "source": "00bde1c0",
  "target": "00bde1e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde1cc`](#insn-00bde1cc)

~~~json
{
  "source": "00bde1cc",
  "target": "002bc237",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bc233",
  "offset": 4,
  "size": 44,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f476574",
  "capture_start": "002bc233",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bde1d4`](#insn-00bde1d4)

~~~json
{
  "source": "00bde1d4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde1dc`](#insn-00bde1dc)

~~~json
{
  "source": "00bde1dc",
  "target": "01128040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128040",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde1e0`](#insn-00bde1e0)

~~~json
{
  "source": "00bde1e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
