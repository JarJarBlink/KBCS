# 00bfbbdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfb958`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-8887a38e584b0e8e133363b115e8e05e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbbdc",
  "name": "FUN_00bfbbdc",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "53ae735da987c866f6d4ac419bdcfa40169535dd27577d9361d3e8e969252f80",
  "source_text_sha256": "53ae735da987c866f6d4ac419bdcfa40169535dd27577d9361d3e8e969252f80",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbbdc",
        "00bfbc0f"
      ]
    ],
    "bytes_sha256": "cb609ffb83191ce8a7d632e508576db76b8cb45c74f3569bb4bd844552c1b989",
    "instruction_count": 13,
    "instruction_bytes": 52,
    "body_bytes": 52,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfbb58](../00bfb/00bfbb58.md)

## 呼び出し先

- [00c59450](../00c59/00c59450.md)
- [00c5b630](../00c5b/00c5b630.md)

## 関連文字列（未確認候補）

~~~text
"__thread_specific_ptr construction failed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 309 bytes

~~~c

void FUN_00bfbbdc(pthread_key_t *param_1)

{
  int iVar1;
  
  iVar1 = pthread_key_create(param_1,FUN_00bfbf90);
  if (iVar1 == 0) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(iVar1,"__thread_specific_ptr construction failed");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbbdc"></a> `00bfbbdc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbbe0"></a> `00bfbbe0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfbbe4"></a> `00bfbbe4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbbe8"></a> `00bfbbe8` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bfbbec"></a> `00bfbbec` | `21 1d 00 10` | adr x1,0xbfbf90 | `FALL_THROUGH`
<a id="insn-00bfbbf0"></a> `00bfbbf0` | `90 7e 01 94` | bl 0x00c5b630 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbbf4"></a> `00bfbbf4` | `80 00 00 35` | cbnz w0,0x00bfbc04 | `CONDITIONAL_JUMP`
<a id="insn-00bfbbf8"></a> `00bfbbf8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfbbfc"></a> `00bfbbfc` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbc00"></a> `00bfbc00` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfbc04"></a> `00bfbc04` | `41 b5 ff 90` | adrp x1,0x2a3000 | `FALL_THROUGH`
<a id="insn-00bfbc08"></a> `00bfbc08` | `21 8c 37 91` | add x1,x1,#0xde3 | `FALL_THROUGH`
<a id="insn-00bfbc0c"></a> `00bfbc0c` | `11 76 01 94` | bl 0x00c59450 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbbdc`](#insn-00bfbbdc) 範囲 `[['00bfbbdc', '00bfbbf7']]`
  - `CONDITIONAL_JUMP` [`00bfbbf4`](#insn-00bfbbf4) → [`00bfbc04`](#insn-00bfbc04)
  - `FALL_THROUGH` [`00bfbbf4`](#insn-00bfbbf4) → [`00bfbbf8`](#insn-00bfbbf8)
- ブロック [`00bfbbf8`](#insn-00bfbbf8) 範囲 `[['00bfbbf8', '00bfbc03']]`
- ブロック [`00bfbc04`](#insn-00bfbc04) 範囲 `[['00bfbc04', '00bfbc0f']]`

## 命令位置別の参照

- [`00bfbbe0`](#insn-00bfbbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbbec`](#insn-00bfbbec) → [`00bfbf90`](00bfbf90.md) · `PARAM` · `ANALYSIS` · 関数 `00bfbf90` · 推定シンボル `None` · 推定型 `None`
- [`00bfbbf0`](#insn-00bfbbf0) → [`00c5b630`](../00c5b/00c5b630.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b630` · 推定シンボル `None` · 推定型 `None`
- [`00bfbbf4`](#insn-00bfbbf4) → [`00bfbc04`](#insn-00bfbc04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbbf8`](#insn-00bfbbf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbc08`](#insn-00bfbc08) → `002a3de3`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfbc0c`](#insn-00bfbc0c) → [`00c59450`](../00c59/00c59450.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59450` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbbe0`](#insn-00bfbbe0)

~~~json
{
  "source": "00bfbbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbbec`](#insn-00bfbbec)

~~~json
{
  "source": "00bfbbec",
  "target": "00bfbf90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbbf0`](#insn-00bfbbf0)

~~~json
{
  "source": "00bfbbf0",
  "target": "00c5b630",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbbf4`](#insn-00bfbbf4)

~~~json
{
  "source": "00bfbbf4",
  "target": "00bfbc04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbbf8`](#insn-00bfbbf8)

~~~json
{
  "source": "00bfbbf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbc08`](#insn-00bfbc08)

~~~json
{
  "source": "00bfbc08",
  "target": "002a3de3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3de3",
  "offset": 0,
  "size": 42,
  "datatype": "string",
  "bytes": "5f5f7468726561645f73706563696669635f70747220636f6e73747275637469",
  "capture_start": "002a3de3",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bfbc0c`](#insn-00bfbc0c)

~~~json
{
  "source": "00bfbc0c",
  "target": "00c59450",
  "target_space": "ram",
  "resolution": "function"
}
~~~
