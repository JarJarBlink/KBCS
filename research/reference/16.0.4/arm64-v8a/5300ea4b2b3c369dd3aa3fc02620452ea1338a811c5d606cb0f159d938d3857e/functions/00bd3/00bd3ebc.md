# 00bd3ebc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd3c38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-79fb64cfa9b1eb796225c74e77755175)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd3ebc",
  "name": "_ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "17c90f2b452da964ac09a795705f7d12982d19a74b4af7c0965deb5a832362a0",
  "source_text_sha256": "17c90f2b452da964ac09a795705f7d12982d19a74b4af7c0965deb5a832362a0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd3ebc",
        "00bd3eff"
      ]
    ],
    "bytes_sha256": "2cbaceb675eca65cdf9d89a2ed002062c9cb8b78725aaed7c112b234aae69af8",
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
"%PG%com/google/firebase/auth/FirebaseAuthException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 466 bytes

~~~c

long _ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01127d08 == 0) {
    DAT_01127d08 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseAuthException",0);
  }
  return DAT_01127d08;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd3ebc"></a> `00bd3ebc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd3ec0"></a> `00bd3ec0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3ec4"></a> `00bd3ec4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd3ec8"></a> `00bd3ec8` | `b3 2a 00 90` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd3ecc"></a> `00bd3ecc` | `68 86 46 f9` | ldr x8,[x19, #0xd08] | `FALL_THROUGH`
<a id="insn-00bd3ed0"></a> `00bd3ed0` | `08 01 00 b5` | cbnz x8,0x00bd3ef0 | `CONDITIONAL_JUMP`
<a id="insn-00bd3ed4"></a> `00bd3ed4` | `43 b7 ff f0` | adrp x3,0x2be000 | `FALL_THROUGH`
<a id="insn-00bd3ed8"></a> `00bd3ed8` | `63 5c 25 91` | add x3,x3,#0x957 | `FALL_THROUGH`
<a id="insn-00bd3edc"></a> `00bd3edc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd3ee0"></a> `00bd3ee0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bd3ee4"></a> `00bd3ee4` | `d7 20 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bd3ee8"></a> `00bd3ee8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd3eec"></a> `00bd3eec` | `60 86 06 f9` | str x0,[x19, #0xd08] | `FALL_THROUGH`
<a id="insn-00bd3ef0"></a> `00bd3ef0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd3ef4"></a> `00bd3ef4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd3ef8"></a> `00bd3ef8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd3efc"></a> `00bd3efc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd3ebc`](#insn-00bd3ebc) 範囲 `[['00bd3ebc', '00bd3ed3']]`
  - `CONDITIONAL_JUMP` [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3ef0`](#insn-00bd3ef0)
  - `FALL_THROUGH` [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3ed4`](#insn-00bd3ed4)
- ブロック [`00bd3ed4`](#insn-00bd3ed4) 範囲 `[['00bd3ed4', '00bd3eef']]`
  - `FALL_THROUGH` [`00bd3eec`](#insn-00bd3eec) → [`00bd3ef0`](#insn-00bd3ef0)
- ブロック [`00bd3ef0`](#insn-00bd3ef0) 範囲 `[['00bd3ef0', '00bd3eff']]`

## 命令位置別の参照

- [`00bd3ebc`](#insn-00bd3ebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ec0`](#insn-00bd3ec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ecc`](#insn-00bd3ecc) → `01127d08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd3ed0`](#insn-00bd3ed0) → [`00bd3ef0`](#insn-00bd3ef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd3ed8`](#insn-00bd3ed8) → `002be957`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd3ee4`](#insn-00bd3ee4) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bd3eec`](#insn-00bd3eec) → `01127d08`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd3ef0`](#insn-00bd3ef0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd3ebc`](#insn-00bd3ebc)

~~~json
{
  "source": "00bd3ebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ec0`](#insn-00bd3ec0)

~~~json
{
  "source": "00bd3ec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ecc`](#insn-00bd3ecc)

~~~json
{
  "source": "00bd3ecc",
  "target": "01127d08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127d08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd3ed0`](#insn-00bd3ed0)

~~~json
{
  "source": "00bd3ed0",
  "target": "00bd3ef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd3ed8`](#insn-00bd3ed8)

~~~json
{
  "source": "00bd3ed8",
  "target": "002be957",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be953",
  "offset": 4,
  "size": 51,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002be953",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd3ee4`](#insn-00bd3ee4)

~~~json
{
  "source": "00bd3ee4",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd3eec`](#insn-00bd3eec)

~~~json
{
  "source": "00bd3eec",
  "target": "01127d08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127d08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd3ef0`](#insn-00bd3ef0)

~~~json
{
  "source": "00bd3ef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
