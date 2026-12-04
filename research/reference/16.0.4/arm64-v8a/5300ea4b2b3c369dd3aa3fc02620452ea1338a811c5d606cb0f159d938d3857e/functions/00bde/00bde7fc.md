# 00bde7fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde578`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde578.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-75b7578fe19ff97facd0fbda0caca347)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bde7fc",
  "name": "_ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5b32ba420875c36a4ae6cd4520802f5d073d54503fc38345c4642ecb0e31f588",
  "source_text_sha256": "5b32ba420875c36a4ae6cd4520802f5d073d54503fc38345c4642ecb0e31f588",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bde7fc",
        "00bde83b"
      ]
    ],
    "bytes_sha256": "3a0a5d93d9ac735e73efde8f98489c391bd23dd658bc0feb95a3e2392b30b147",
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

## 疑似コード / UTF-8 427 bytes

~~~c

long _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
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
<a id="insn-00bde7fc"></a> `00bde7fc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bde800"></a> `00bde800` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde804"></a> `00bde804` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bde808"></a> `00bde808` | `53 2a 00 d0` | adrp x19,0x1128000 | `FALL_THROUGH`
<a id="insn-00bde80c"></a> `00bde80c` | `68 7a 40 f9` | ldr x8,[x19, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde810"></a> `00bde810` | `e8 00 00 b5` | cbnz x8,0x00bde82c | `CONDITIONAL_JUMP`
<a id="insn-00bde814"></a> `00bde814` | `83 b6 ff f0` | adrp x3,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bde818"></a> `00bde818` | `63 b0 1d 91` | add x3,x3,#0x76c | `FALL_THROUGH`
<a id="insn-00bde81c"></a> `00bde81c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bde820"></a> `00bde820` | `88 f6 01 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bde824"></a> `00bde824` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bde828"></a> `00bde828` | `60 7a 00 f9` | str x0,[x19, #0xf0] | `FALL_THROUGH`
<a id="insn-00bde82c"></a> `00bde82c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde830"></a> `00bde830` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bde834"></a> `00bde834` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bde838"></a> `00bde838` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bde7fc`](#insn-00bde7fc) 範囲 `[['00bde7fc', '00bde813']]`
  - `CONDITIONAL_JUMP` [`00bde810`](#insn-00bde810) → [`00bde82c`](#insn-00bde82c)
  - `FALL_THROUGH` [`00bde810`](#insn-00bde810) → [`00bde814`](#insn-00bde814)
- ブロック [`00bde814`](#insn-00bde814) 範囲 `[['00bde814', '00bde82b']]`
  - `FALL_THROUGH` [`00bde828`](#insn-00bde828) → [`00bde82c`](#insn-00bde82c)
- ブロック [`00bde82c`](#insn-00bde82c) 範囲 `[['00bde82c', '00bde83b']]`

## 命令位置別の参照

- [`00bde7fc`](#insn-00bde7fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde800`](#insn-00bde800) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde80c`](#insn-00bde80c) → `011280f0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde810`](#insn-00bde810) → [`00bde82c`](#insn-00bde82c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde818`](#insn-00bde818) → `002b176c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bde820`](#insn-00bde820) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bde828`](#insn-00bde828) → `011280f0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde82c`](#insn-00bde82c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bde7fc`](#insn-00bde7fc)

~~~json
{
  "source": "00bde7fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde800`](#insn-00bde800)

~~~json
{
  "source": "00bde800",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde80c`](#insn-00bde80c)

~~~json
{
  "source": "00bde80c",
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
- 参照命令 [`00bde810`](#insn-00bde810)

~~~json
{
  "source": "00bde810",
  "target": "00bde82c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde818`](#insn-00bde818)

~~~json
{
  "source": "00bde818",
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
- 参照命令 [`00bde820`](#insn-00bde820)

~~~json
{
  "source": "00bde820",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde828`](#insn-00bde828)

~~~json
{
  "source": "00bde828",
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
- 参照命令 [`00bde82c`](#insn-00bde82c)

~~~json
{
  "source": "00bde82c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
