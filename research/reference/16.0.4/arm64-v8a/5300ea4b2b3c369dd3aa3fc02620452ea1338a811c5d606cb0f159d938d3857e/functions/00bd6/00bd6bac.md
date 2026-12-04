# 00bd6bac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd6928`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6928.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0081.md#compare-724400fd85da090df3680282ececd634)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6bac",
  "name": "_ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cb21d90414c38e4716ae01b7d5125c98399c3329d81ef57498ef672fb829ce8c",
  "source_text_sha256": "cb21d90414c38e4716ae01b7d5125c98399c3329d81ef57498ef672fb829ce8c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6bac",
        "00bd6beb"
      ]
    ],
    "bytes_sha256": "bbb0b1a1ca6343936803461db3df463dd58758479f20587fa34c2df5cb7309a3",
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
"%PG%com/google/firebase/auth/GithubAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 624 bytes

~~~c

long _ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
                    /* try { // try from 00bd6bac to 00cd6bc3 has its CatchHandler @ 00bd79c4 */
  if (DAT_01127de8 == 0) {
                    /* try { // try from 00bd6bd0 to 00cd6bd7 has its CatchHandler @ 00bd79bc */
    DAT_01127de8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01127de8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6bac"></a> `00bd6bac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd6bb0"></a> `00bd6bb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6bb4"></a> `00bd6bb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd6bb8"></a> `00bd6bb8` | `93 2a 00 b0` | adrp x19,0x1127000 | `FALL_THROUGH`
<a id="insn-00bd6bbc"></a> `00bd6bbc` | `68 f6 46 f9` | ldr x8,[x19, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6bc0"></a> `00bd6bc0` | `e8 00 00 b5` | cbnz x8,0x00bd6bdc | `CONDITIONAL_JUMP`
<a id="insn-00bd6bc4"></a> `00bd6bc4` | `43 b7 ff f0` | adrp x3,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bd6bc8"></a> `00bd6bc8` | `63 b0 39 91` | add x3,x3,#0xe6c | `FALL_THROUGH`
<a id="insn-00bd6bcc"></a> `00bd6bcc` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bd6bd0"></a> `00bd6bd0` | `9c 15 02 94` | bl 0x00c5c240 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6bd4"></a> `00bd6bd4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd6bd8"></a> `00bd6bd8` | `60 f6 06 f9` | str x0,[x19, #0xde8] | `FALL_THROUGH`
<a id="insn-00bd6bdc"></a> `00bd6bdc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6be0"></a> `00bd6be0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd6be4"></a> `00bd6be4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd6be8"></a> `00bd6be8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6bac`](#insn-00bd6bac) 範囲 `[['00bd6bac', '00bd6bc3']]`
  - `CONDITIONAL_JUMP` [`00bd6bc0`](#insn-00bd6bc0) → [`00bd6bdc`](#insn-00bd6bdc)
  - `FALL_THROUGH` [`00bd6bc0`](#insn-00bd6bc0) → [`00bd6bc4`](#insn-00bd6bc4)
- ブロック [`00bd6bc4`](#insn-00bd6bc4) 範囲 `[['00bd6bc4', '00bd6bcf']]`
  - `FALL_THROUGH` [`00bd6bcc`](#insn-00bd6bcc) → [`00bd6bd0`](#insn-00bd6bd0)
- ブロック [`00bd6bd0`](#insn-00bd6bd0) 範囲 `[['00bd6bd0', '00bd6bdb']]`
  - `FALL_THROUGH` [`00bd6bd8`](#insn-00bd6bd8) → [`00bd6bdc`](#insn-00bd6bdc)
- ブロック [`00bd6bdc`](#insn-00bd6bdc) 範囲 `[['00bd6bdc', '00bd6beb']]`

## 命令位置別の参照

- [`00bd6bac`](#insn-00bd6bac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bb0`](#insn-00bd6bb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bbc`](#insn-00bd6bbc) → `01127de8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6bc0`](#insn-00bd6bc0) → [`00bd6bdc`](#insn-00bd6bdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bc8`](#insn-00bd6bc8) → `002c1e6c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd6bd0`](#insn-00bd6bd0) → [`00c5c240`](../00c5c/00c5c240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c240` · 推定シンボル `None` · 推定型 `None`
- [`00bd6bd8`](#insn-00bd6bd8) → `01127de8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6bdc`](#insn-00bd6bdc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6bac`](#insn-00bd6bac)

~~~json
{
  "source": "00bd6bac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6bb0`](#insn-00bd6bb0)

~~~json
{
  "source": "00bd6bb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6bbc`](#insn-00bd6bbc)

~~~json
{
  "source": "00bd6bbc",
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
- 参照命令 [`00bd6bc0`](#insn-00bd6bc0)

~~~json
{
  "source": "00bd6bc0",
  "target": "00bd6bdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6bc8`](#insn-00bd6bc8)

~~~json
{
  "source": "00bd6bc8",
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
- 参照命令 [`00bd6bd0`](#insn-00bd6bd0)

~~~json
{
  "source": "00bd6bd0",
  "target": "00c5c240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6bd8`](#insn-00bd6bd8)

~~~json
{
  "source": "00bd6bd8",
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
- 参照命令 [`00bd6bdc`](#insn-00bd6bdc)

~~~json
{
  "source": "00bd6bdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
