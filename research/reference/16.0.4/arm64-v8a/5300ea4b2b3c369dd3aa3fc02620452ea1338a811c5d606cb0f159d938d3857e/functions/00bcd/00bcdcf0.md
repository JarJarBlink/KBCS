# 00bcdcf0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcda6c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda6c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-4e5f3b2267ac04195cfa895e2092ac2d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcdcf0",
  "name": "_ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d933b2df78f3691141e5ebc9bb7cf08a5915042a7f1e022fcc38a176f16b57a5",
  "source_text_sha256": "d933b2df78f3691141e5ebc9bb7cf08a5915042a7f1e022fcc38a176f16b57a5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcdcf0",
        "00bcdd2f"
      ]
    ],
    "bytes_sha256": "eb17c4e7fb5da3ccb9cc6789af2884b466740af500be25610318d78d23bbe0f7",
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

## 疑似コード / UTF-8 625 bytes

~~~c

long _ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
  if (DAT_01127b30 == 0) {
                    /* try { // try from 00bcdd0c to 00ccdd23 has its CatchHandler @ 00bcfbf4 */
    DAT_01127b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
                    /* try { // try from 00bcdd24 to 00ccddd7 has its CatchHandler @ 00bcd8b8 */
  return DAT_01127b30;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcdcf0"></a> `00bcdcf0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcdcf4"></a> `00bcdcf4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdcf8"></a> `00bcdcf8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcdcfc"></a> `00bcdcfc` | `d3 2a 00 d0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcdd00"></a> `00bcdd00` | `68 9a 45 f9` | ldr x8,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdd04"></a> `00bcdd04` | `e8 00 00 b5` | cbnz x8,0x00bcdd20 | `CONDITIONAL_JUMP`
<a id="insn-00bcdd08"></a> `00bcdd08` | `43 b7 ff 90` | adrp x3,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bcdd0c"></a> `00bcdd0c` | `63 28 2f 91` | add x3,x3,#0xbca | `FALL_THROUGH`
<a id="insn-00bcdd10"></a> `00bcdd10` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bcdd14"></a> `00bcdd14` | `4b 39 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bcdd18"></a> `00bcdd18` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bcdd1c"></a> `00bcdd1c` | `60 9a 05 f9` | str x0,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcdd20"></a> `00bcdd20` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcdd24"></a> `00bcdd24` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bcdd28"></a> `00bcdd28` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcdd2c"></a> `00bcdd2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcdcf0`](#insn-00bcdcf0) 範囲 `[['00bcdcf0', '00bcdd07']]`
  - `CONDITIONAL_JUMP` [`00bcdd04`](#insn-00bcdd04) → [`00bcdd20`](#insn-00bcdd20)
  - `FALL_THROUGH` [`00bcdd04`](#insn-00bcdd04) → [`00bcdd08`](#insn-00bcdd08)
- ブロック [`00bcdd08`](#insn-00bcdd08) 範囲 `[['00bcdd08', '00bcdd0b']]`
  - `FALL_THROUGH` [`00bcdd08`](#insn-00bcdd08) → [`00bcdd0c`](#insn-00bcdd0c)
- ブロック [`00bcdd0c`](#insn-00bcdd0c) 範囲 `[['00bcdd0c', '00bcdd1f']]`
  - `FALL_THROUGH` [`00bcdd1c`](#insn-00bcdd1c) → [`00bcdd20`](#insn-00bcdd20)
- ブロック [`00bcdd20`](#insn-00bcdd20) 範囲 `[['00bcdd20', '00bcdd23']]`
  - `FALL_THROUGH` [`00bcdd20`](#insn-00bcdd20) → [`00bcdd24`](#insn-00bcdd24)
- ブロック [`00bcdd24`](#insn-00bcdd24) 範囲 `[['00bcdd24', '00bcdd2f']]`

## 命令位置別の参照

- [`00bcdcf0`](#insn-00bcdcf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdcf4`](#insn-00bcdcf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdd00`](#insn-00bcdd00) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdd04`](#insn-00bcdd04) → [`00bcdd20`](#insn-00bcdd20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdd0c`](#insn-00bcdd0c) → `002b5bca`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcdd14`](#insn-00bcdd14) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bcdd1c`](#insn-00bcdd1c) → `01127b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcdd20`](#insn-00bcdd20) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcdcf0`](#insn-00bcdcf0)

~~~json
{
  "source": "00bcdcf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdcf4`](#insn-00bcdcf4)

~~~json
{
  "source": "00bcdcf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdd00`](#insn-00bcdd00)

~~~json
{
  "source": "00bcdd00",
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
- 参照命令 [`00bcdd04`](#insn-00bcdd04)

~~~json
{
  "source": "00bcdd04",
  "target": "00bcdd20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdd0c`](#insn-00bcdd0c)

~~~json
{
  "source": "00bcdd0c",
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
- 参照命令 [`00bcdd14`](#insn-00bcdd14)

~~~json
{
  "source": "00bcdd14",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcdd1c`](#insn-00bcdd1c)

~~~json
{
  "source": "00bcdd1c",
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
- 参照命令 [`00bcdd20`](#insn-00bcdd20)

~~~json
{
  "source": "00bcdd20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
