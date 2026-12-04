# 00bcb3cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb148`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb148.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-489b76ea42911c22f734969cc4dd9462)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcb3cc",
  "name": "_ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1ERKS1_",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9411dc96de864af72d4964637d9a3a21f0dc49d53b02bc637b438753c2e050b6",
  "source_text_sha256": "9411dc96de864af72d4964637d9a3a21f0dc49d53b02bc637b438753c2e050b6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcb3cc",
        "00bcb407"
      ]
    ],
    "bytes_sha256": "3390de3694de4c06b41743cf999947c81521e07cabf04a64b9d48886f74fd8df",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bf30](../00c5b/00c5bf30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 876 bytes

~~~c

void _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1ERKS1_
               (long *param_1,long param_2)

{
  long lVar1;
  
                    /* try { // try from 00bcb3d4 to 00ccb3f7 has its CatchHandler @ 00bcb4d8 */
  *param_1 = (long)(PTR__ZTVN8firebase13remote_config32ConfigUpdateListenerRegistrationE_00c9cc58 +
                   0x10);
  lVar1 = *(long *)(param_2 + 8);
  param_1[2] = *(long *)(param_2 + 0x10);
  param_1[1] = lVar1;
  if (lVar1 != 0) {
                    /* try { // try from 00bcb3f8 to 00ccb557 has its CatchHandler @ 00bcb248 */
    _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E
              (lVar1 + 0x138,param_1,
               PTR__ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv_00c9cc50
              );
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcb3cc"></a> `00bcb3cc` | `89 06 00 b0` | adrp x9,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcb3d0"></a> `00bcb3d0` | `29 2d 46 f9` | ldr x9,[x9, #0xc58] | `FALL_THROUGH`
<a id="insn-00bcb3d4"></a> `00bcb3d4` | `29 41 00 91` | add x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bcb3d8"></a> `00bcb3d8` | `09 00 00 f9` | str x9,[x0] | `FALL_THROUGH`
<a id="insn-00bcb3dc"></a> `00bcb3dc` | `20 80 c0 3c` | ldur q0,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb3e0"></a> `00bcb3e0` | `09 00 66 9e` | fmov x9,d0 | `FALL_THROUGH`
<a id="insn-00bcb3e4"></a> `00bcb3e4` | `00 80 80 3c` | stur q0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb3e8"></a> `00bcb3e8` | `e9 00 00 b4` | cbz x9,0x00bcb404 | `CONDITIONAL_JUMP`
<a id="insn-00bcb3ec"></a> `00bcb3ec` | `82 06 00 b0` | adrp x2,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcb3f0"></a> `00bcb3f0` | `42 28 46 f9` | ldr x2,[x2, #0xc50] | `FALL_THROUGH`
<a id="insn-00bcb3f4"></a> `00bcb3f4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bcb3f8"></a> `00bcb3f8` | `20 e1 04 91` | add x0,x9,#0x138 | `FALL_THROUGH`
<a id="insn-00bcb3fc"></a> `00bcb3fc` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bcb400"></a> `00bcb400` | `cc 42 02 14` | b 0x00c5bf30 | `CALL_TERMINATOR`
<a id="insn-00bcb404"></a> `00bcb404` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcb3cc`](#insn-00bcb3cc) 範囲 `[['00bcb3cc', '00bcb3d3']]`
  - `FALL_THROUGH` [`00bcb3d0`](#insn-00bcb3d0) → [`00bcb3d4`](#insn-00bcb3d4)
- ブロック [`00bcb3d4`](#insn-00bcb3d4) 範囲 `[['00bcb3d4', '00bcb3eb']]`
  - `CONDITIONAL_JUMP` [`00bcb3e8`](#insn-00bcb3e8) → [`00bcb404`](#insn-00bcb404)
  - `FALL_THROUGH` [`00bcb3e8`](#insn-00bcb3e8) → [`00bcb3ec`](#insn-00bcb3ec)
- ブロック [`00bcb3ec`](#insn-00bcb3ec) 範囲 `[['00bcb3ec', '00bcb3f7']]`
  - `FALL_THROUGH` [`00bcb3f4`](#insn-00bcb3f4) → [`00bcb3f8`](#insn-00bcb3f8)
- ブロック [`00bcb3f8`](#insn-00bcb3f8) 範囲 `[['00bcb3f8', '00bcb403']]`
- ブロック [`00bcb404`](#insn-00bcb404) 範囲 `[['00bcb404', '00bcb407']]`

## 命令位置別の参照

- [`00bcb3d0`](#insn-00bcb3d0) → `00c9cc58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcb3d8`](#insn-00bcb3d8) → `00c92bd8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[32]`
- [`00bcb3e8`](#insn-00bcb3e8) → [`00bcb404`](#insn-00bcb404) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb3f0`](#insn-00bcb3f0) → `00c9cc50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcb3f0`](#insn-00bcb3f0) → [`00bcb674`](00bcb674.md) · `PARAM` · `ANALYSIS` · 関数 `00bcb674` · 推定シンボル `_ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv` · 推定型 `None`
- [`00bcb400`](#insn-00bcb400) → [`00c5bf30`](../00c5b/00c5bf30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcb3d0`](#insn-00bcb3d0)

~~~json
{
  "source": "00bcb3d0",
  "target": "00c9cc58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cc58",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcb3d8`](#insn-00bcb3d8)

~~~json
{
  "source": "00bcb3d8",
  "target": "00c92bd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92bc8",
  "offset": 16,
  "size": 32,
  "datatype": "undefined1[32]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bcb3e8`](#insn-00bcb3e8)

~~~json
{
  "source": "00bcb3e8",
  "target": "00bcb404",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb3f0`](#insn-00bcb3f0)

~~~json
{
  "source": "00bcb3f0",
  "target": "00c9cc50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cc50",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcb3f0`](#insn-00bcb3f0)

~~~json
{
  "source": "00bcb3f0",
  "target": "00bcb674",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb400`](#insn-00bcb400)

~~~json
{
  "source": "00bcb400",
  "target": "00c5bf30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
