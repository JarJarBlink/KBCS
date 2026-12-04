# 00bcdcb0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcda2c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda2c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-68930e89aa2ef52c71f253b1d0cc6d99)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdcb0",
  "name": "_ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0c1e0c98f632b27f3c482bc37959d6eaed3090af3b08e8655d893d54bbb07758",
  "source_text_sha256": "0c1e0c98f632b27f3c482bc37959d6eaed3090af3b08e8655d893d54bbb07758",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdcb0",
        "00bcdcef"
      ]
    ],
    "bytes_sha256": "6eaacfdaead432bd57a131090ff4b578e17933e3e5962979e783860640ee51f7",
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
"com/google/firebase/auth/internal/cpp/JniAuthStateListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 458 bytes

~~~c

long _ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01127b30 == 0) {
    DAT_01127b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01127b30;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdcb0"></a> `00bcdcb0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdcb4"></a> `00bcdcb4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdcb8"></a> `00bcdcb8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdcbc"></a> `00bcdcbc` | `d3 2a 00 d0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdcc0"></a> `00bcdcc0` | `68 9a 45 f9` | ldr x8,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdcc4"></a> `00bcdcc4` | `e8 00 00 b5` | cbnz x8,0x00bcdce0 | `CONDITIONAL_JUMP`
<a id="insn-00bcdcc8"></a> `00bcdcc8` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bcdccc"></a> `00bcdccc` | `43 b7 ff 90` | adrp x3,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdcd0"></a> `00bcdcd0` | `63 28 2f 91` | add x3,x3,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdcd4"></a> `00bcdcd4` | `5b 39 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdcd8"></a> `00bcdcd8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bcdcdc"></a> `00bcdcdc` | `60 9a 05 f9` | str x0,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdce0"></a> `00bcdce0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdce4"></a> `00bcdce4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bcdce8"></a> `00bcdce8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdcec"></a> `00bcdcec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdcb0`](#insn-00bcdcb0) 範囲 `[['00bcdcb0', '00bcdcc7']]`
  - `CONDITIONAL_JUMP` [`00bcdcc4`](#insn-00bcdcc4) → [`00bcdce0`](#insn-00bcdce0)
  - `FALL_THROUGH` [`00bcdcc4`](#insn-00bcdcc4) → [`00bcdcc8`](#insn-00bcdcc8)
- ブロック [`00bcdcc8`](#insn-00bcdcc8) 範囲 `[['00bcdcc8', '00bcdcdf']]`
  - `FALL_THROUGH` [`00bcdcdc`](#insn-00bcdcdc) → [`00bcdce0`](#insn-00bcdce0)
- ブロック [`00bcdce0`](#insn-00bcdce0) 範囲 `[['00bcdce0', '00bcdcef']]`

## 命令位置別の参照

- [`00bcdcb0`](#insn-00bcdcb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdcb4`](#insn-00bcdcb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdcc0`](#insn-00bcdcc0) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdcc4`](#insn-00bcdcc4) → [`00bcdce0`](#insn-00bcdce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdcd0`](#insn-00bcdcd0) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdcd4`](#insn-00bcdcd4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcdcdc`](#insn-00bcdcdc) → `01127b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdce0`](#insn-00bcdce0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdcb0`](#insn-00bcdcb0)

~~~json
{
  "source": "00bcdcb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdcb4`](#insn-00bcdcb4)

~~~json
{
  "source": "00bcdcb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdcc0`](#insn-00bcdcc0)

~~~json
{
  "source": "00bcdcc0",
  "target": "01127b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdcc4`](#insn-00bcdcc4)

~~~json
{
  "source": "00bcdcc4",
  "target": "00bcdce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdcd0`](#insn-00bcdcd0)

~~~json
{
  "source": "00bcdcd0",
  "target": "002b5bca",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5bca",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b5bca",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcdcd4`](#insn-00bcdcd4)

~~~json
{
  "source": "00bcdcd4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdcdc`](#insn-00bcdcdc)

~~~json
{
  "source": "00bcdcdc",
  "target": "01127b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdce0`](#insn-00bcdce0)

~~~json
{
  "source": "00bcdce0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
