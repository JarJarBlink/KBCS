# 00bde7bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde538`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde538.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-84316cf2565625af9c1db0179074873d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bde7bc",
  "name": "_ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b4ccb552d540ce51f0a07d4b604a60e9a5566adab02589d744ce574ec52abbb0",
  "source_text_sha256": "b4ccb552d540ce51f0a07d4b604a60e9a5566adab02589d744ce574ec52abbb0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bde7bc",
        "00bde7fb"
      ]
    ],
    "bytes_sha256": "7efd28e1dba5f41a9712eeda92c00e3e585f6f2a7dbec89488da6bc1cb1b48cb",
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
"%PG%com/google/firebase/auth/UserInfo"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 454 bytes

~~~c

long _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_011280f0 == 0) {
    DAT_011280f0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_011280f0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bde7bc"></a> `00bde7bc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bde7c0"></a> `00bde7c0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde7c4"></a> `00bde7c4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bde7c8"></a> `00bde7c8` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde7cc"></a> `00bde7cc` | `68 7a 40 f9` | ldr x8,[x19, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde7d0"></a> `00bde7d0` | `e8 00 00 b5` | cbnz x8,0x00bde7ec | `CONDITIONAL_JUMP`
<a id="insn-00bde7d4"></a> `00bde7d4` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bde7d8"></a> `00bde7d8` | `83 b6 ff f0` | adrp x3,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bde7dc"></a> `00bde7dc` | `63 b0 1d 91` | add x3,x3,#0x76c | `FALL_THROUGH`
<a id="insn-00bde7e0"></a> `00bde7e0` | `98 f6 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bde7e4"></a> `00bde7e4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bde7e8"></a> `00bde7e8` | `60 7a 00 f9` | str x0,[x19, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde7ec"></a> `00bde7ec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde7f0"></a> `00bde7f0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bde7f4"></a> `00bde7f4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bde7f8"></a> `00bde7f8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bde7bc`](#insn-00bde7bc) 範囲 `[['00bde7bc', '00bde7d3']]`
  - `CONDITIONAL_JUMP` [`00bde7d0`](#insn-00bde7d0) → [`00bde7ec`](#insn-00bde7ec)
  - `FALL_THROUGH` [`00bde7d0`](#insn-00bde7d0) → [`00bde7d4`](#insn-00bde7d4)
- ブロック [`00bde7d4`](#insn-00bde7d4) 範囲 `[['00bde7d4', '00bde7eb']]`
  - `FALL_THROUGH` [`00bde7e8`](#insn-00bde7e8) → [`00bde7ec`](#insn-00bde7ec)
- ブロック [`00bde7ec`](#insn-00bde7ec) 範囲 `[['00bde7ec', '00bde7fb']]`

## 命令位置別の参照

- [`00bde7bc`](#insn-00bde7bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde7c0`](#insn-00bde7c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde7cc`](#insn-00bde7cc) → `011280f0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde7d0`](#insn-00bde7d0) → [`00bde7ec`](#insn-00bde7ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde7dc`](#insn-00bde7dc) → `002b176c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bde7e0`](#insn-00bde7e0) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bde7e8`](#insn-00bde7e8) → `011280f0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde7ec`](#insn-00bde7ec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bde7bc`](#insn-00bde7bc)

~~~json
{
  "source": "00bde7bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde7c0`](#insn-00bde7c0)

~~~json
{
  "source": "00bde7c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde7cc`](#insn-00bde7cc)

~~~json
{
  "source": "00bde7cc",
  "target": "011280f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011280f0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde7d0`](#insn-00bde7d0)

~~~json
{
  "source": "00bde7d0",
  "target": "00bde7ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde7dc`](#insn-00bde7dc)

~~~json
{
  "source": "00bde7dc",
  "target": "002b176c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1768",
  "offset": 4,
  "size": 38,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f557365",
  "capture_start": "002b1768",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bde7e0`](#insn-00bde7e0)

~~~json
{
  "source": "00bde7e0",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde7e8`](#insn-00bde7e8)

~~~json
{
  "source": "00bde7e8",
  "target": "011280f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011280f0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde7ec`](#insn-00bde7ec)

~~~json
{
  "source": "00bde7ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
