# 00aaf7dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aaf558`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aaf/00aaf558.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-3177a8854481377663fc8599edb421ea)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aaf7dc",
  "name": "FUN_00aaf7dc",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8ec71384fe662793bff52ab8d7a9e5b68d896648419197eb923496c38cf6d230",
  "source_text_sha256": "8ec71384fe662793bff52ab8d7a9e5b68d896648419197eb923496c38cf6d230",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aaf7dc",
        "00aaf82b"
      ]
    ],
    "bytes_sha256": "6920823df24ceb0d8c662783b9e860e0f1a92515679b9ad903b101dda9153b96",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aa8bc8](../00aa8/00aa8bc8.md)
- [00aa978c](../00aa9/00aa978c.md)
- [00aaf7dc](../00aaf/00aaf7dc.md)

## 呼び出し先

- [00aaf7dc](../00aaf/00aaf7dc.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 406 bytes

~~~c

void FUN_00aaf7dc(undefined8 param_1,undefined8 *param_2)

{
  if (param_2 != (undefined8 *)0x0) {
    FUN_00aaf7dc(param_1,*param_2);
    FUN_00aaf7dc(param_1,param_2[1]);
    if ((*(byte *)(param_2 + 5) & 1) != 0) {
                    /* try { // try from 00aaf810 to 00baf833 has its CatchHandler @ 00aafb1c */
      _ZdlPv((void *)param_2[7]);
    }
    _ZdlPv(param_2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aaf7dc"></a> `00aaf7dc` | `61 02 00 b4` | cbz x1,0x00aaf828 | `CONDITIONAL_JUMP`
<a id="insn-00aaf7e0"></a> `00aaf7e0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aaf7e4"></a> `00aaf7e4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aaf7e8"></a> `00aaf7e8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aaf7ec"></a> `00aaf7ec` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00aaf7f0"></a> `00aaf7f0` | `21 00 40 f9` | ldr x1,[x1] | `FALL_THROUGH`
<a id="insn-00aaf7f4"></a> `00aaf7f4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aaf7f8"></a> `00aaf7f8` | `f9 ff ff 97` | bl 0x00aaf7dc | `UNCONDITIONAL_CALL`
<a id="insn-00aaf7fc"></a> `00aaf7fc` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aaf800"></a> `00aaf800` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aaf804"></a> `00aaf804` | `f6 ff ff 97` | bl 0x00aaf7dc | `UNCONDITIONAL_CALL`
<a id="insn-00aaf808"></a> `00aaf808` | `68 a2 40 39` | ldrb w8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00aaf80c"></a> `00aaf80c` | `68 00 00 36` | tbz w8,#0x0,0x00aaf818 | `CONDITIONAL_JUMP`
<a id="insn-00aaf810"></a> `00aaf810` | `60 1e 40 f9` | ldr x0,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00aaf814"></a> `00aaf814` | `73 a6 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aaf818"></a> `00aaf818` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aaf81c"></a> `00aaf81c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aaf820"></a> `00aaf820` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aaf824"></a> `00aaf824` | `6f a6 06 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00aaf828"></a> `00aaf828` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aaf7dc`](#insn-00aaf7dc) 範囲 `[['00aaf7dc', '00aaf7df']]`
  - `CONDITIONAL_JUMP` [`00aaf7dc`](#insn-00aaf7dc) → [`00aaf828`](#insn-00aaf828)
  - `FALL_THROUGH` [`00aaf7dc`](#insn-00aaf7dc) → [`00aaf7e0`](#insn-00aaf7e0)
- ブロック [`00aaf7e0`](#insn-00aaf7e0) 範囲 `[['00aaf7e0', '00aaf80f']]`
  - `CONDITIONAL_JUMP` [`00aaf80c`](#insn-00aaf80c) → [`00aaf818`](#insn-00aaf818)
  - `FALL_THROUGH` [`00aaf80c`](#insn-00aaf80c) → [`00aaf810`](#insn-00aaf810)
- ブロック [`00aaf810`](#insn-00aaf810) 範囲 `[['00aaf810', '00aaf817']]`
  - `FALL_THROUGH` [`00aaf814`](#insn-00aaf814) → [`00aaf818`](#insn-00aaf818)
- ブロック [`00aaf818`](#insn-00aaf818) 範囲 `[['00aaf818', '00aaf827']]`
- ブロック [`00aaf828`](#insn-00aaf828) 範囲 `[['00aaf828', '00aaf82b']]`

## 命令位置別の参照

- [`00aaf7dc`](#insn-00aaf7dc) → [`00aaf828`](#insn-00aaf828) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf7e0`](#insn-00aaf7e0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf7e4`](#insn-00aaf7e4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf7f8`](#insn-00aaf7f8) → [`00aaf7dc`](#insn-00aaf7dc) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aaf7dc` · 推定シンボル `None` · 推定型 `None`
- [`00aaf804`](#insn-00aaf804) → [`00aaf7dc`](#insn-00aaf7dc) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aaf7dc` · 推定シンボル `None` · 推定型 `None`
- [`00aaf80c`](#insn-00aaf80c) → [`00aaf818`](#insn-00aaf818) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf814`](#insn-00aaf814) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aaf81c`](#insn-00aaf81c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf820`](#insn-00aaf820) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaf824`](#insn-00aaf824) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aaf7dc`](#insn-00aaf7dc)

~~~json
{
  "source": "00aaf7dc",
  "target": "00aaf828",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf7e0`](#insn-00aaf7e0)

~~~json
{
  "source": "00aaf7e0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf7e4`](#insn-00aaf7e4)

~~~json
{
  "source": "00aaf7e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf7f8`](#insn-00aaf7f8)

~~~json
{
  "source": "00aaf7f8",
  "target": "00aaf7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaf804`](#insn-00aaf804)

~~~json
{
  "source": "00aaf804",
  "target": "00aaf7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaf80c`](#insn-00aaf80c)

~~~json
{
  "source": "00aaf80c",
  "target": "00aaf818",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf814`](#insn-00aaf814)

~~~json
{
  "source": "00aaf814",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaf81c`](#insn-00aaf81c)

~~~json
{
  "source": "00aaf81c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf820`](#insn-00aaf820)

~~~json
{
  "source": "00aaf820",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaf824`](#insn-00aaf824)

~~~json
{
  "source": "00aaf824",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
