# 00bd8cbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd8a38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0082.md#compare-52c17afa212f6c25c5e16570da001c23)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd8cbc",
  "name": "_ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a9ef0e70690b1f26ab536a7f7ddc2bd6d1515e7e09fa2d210a930d4d679103f8",
  "source_text_sha256": "a9ef0e70690b1f26ab536a7f7ddc2bd6d1515e7e09fa2d210a930d4d679103f8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd8cbc",
        "00bd8cff"
      ]
    ],
    "bytes_sha256": "03bcc3aac5c7af6e707d6045b5560bd6258f23376edf0ee39e1fd829ba9a91a5",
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
"%PG%com/google/firebase/auth/FirebaseAuth"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 493 bytes

~~~c

long _ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01127fa8 == 0) {
    DAT_01127fa8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseAuth",param_3);
  }
  return DAT_01127fa8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd8cbc"></a> `00bd8cbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd8cc0"></a> `00bd8cc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd8cc4"></a> `00bd8cc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd8cc8"></a> `00bd8cc8` | `73 2a 00 f0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd8ccc"></a> `00bd8ccc` | `68 d6 47 f9` | ldr x8,[x19, #0xfa8] | `FALL_THROUGH`
<a id="insn-00bd8cd0"></a> `00bd8cd0` | `08 01 00 b5` | cbnz x8,0x00bd8cf0 | `CONDITIONAL_JUMP`
<a id="insn-00bd8cd4"></a> `00bd8cd4` | `a3 b6 ff 90` | adrp x3,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bd8cd8"></a> `00bd8cd8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bd8cdc"></a> `00bd8cdc` | `63 88 08 91` | add x3,x3,#0x222 | `FALL_THROUGH`
<a id="insn-00bd8ce0"></a> `00bd8ce0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd8ce4"></a> `00bd8ce4` | `57 0d 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bd8ce8"></a> `00bd8ce8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd8cec"></a> `00bd8cec` | `60 d6 07 f9` | str x0,[x19, #0xfa8] | `FALL_THROUGH`
<a id="insn-00bd8cf0"></a> `00bd8cf0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd8cf4"></a> `00bd8cf4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd8cf8"></a> `00bd8cf8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd8cfc"></a> `00bd8cfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd8cbc`](#insn-00bd8cbc) 範囲 `[['00bd8cbc', '00bd8cd3']]`
  - `CONDITIONAL_JUMP` [`00bd8cd0`](#insn-00bd8cd0) → [`00bd8cf0`](#insn-00bd8cf0)
  - `FALL_THROUGH` [`00bd8cd0`](#insn-00bd8cd0) → [`00bd8cd4`](#insn-00bd8cd4)
- ブロック [`00bd8cd4`](#insn-00bd8cd4) 範囲 `[['00bd8cd4', '00bd8cef']]`
  - `FALL_THROUGH` [`00bd8cec`](#insn-00bd8cec) → [`00bd8cf0`](#insn-00bd8cf0)
- ブロック [`00bd8cf0`](#insn-00bd8cf0) 範囲 `[['00bd8cf0', '00bd8cff']]`

## 命令位置別の参照

- [`00bd8cbc`](#insn-00bd8cbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8cc0`](#insn-00bd8cc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8ccc`](#insn-00bd8ccc) → `01127fa8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd8cd0`](#insn-00bd8cd0) → [`00bd8cf0`](#insn-00bd8cf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd8cdc`](#insn-00bd8cdc) → `002ac222`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd8ce4`](#insn-00bd8ce4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bd8cec`](#insn-00bd8cec) → `01127fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd8cf0`](#insn-00bd8cf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd8cbc`](#insn-00bd8cbc)

~~~json
{
  "source": "00bd8cbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8cc0`](#insn-00bd8cc0)

~~~json
{
  "source": "00bd8cc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8ccc`](#insn-00bd8ccc)

~~~json
{
  "source": "00bd8ccc",
  "target": "01127fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8cd0`](#insn-00bd8cd0)

~~~json
{
  "source": "00bd8cd0",
  "target": "00bd8cf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd8cdc`](#insn-00bd8cdc)

~~~json
{
  "source": "00bd8cdc",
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
- 参照命令 [`00bd8ce4`](#insn-00bd8ce4)

~~~json
{
  "source": "00bd8ce4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd8cec`](#insn-00bd8cec)

~~~json
{
  "source": "00bd8cec",
  "target": "01127fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd8cf0`](#insn-00bd8cf0)

~~~json
{
  "source": "00bd8cf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
