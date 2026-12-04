# 00abb7fc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00aba808`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00aba/00aba808.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0066.md#compare-4eef7d880afea1aa33a360b619d4aaa9)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abba80`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba80.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-4c40aa4410958afd0841cf4a053af7c0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abb7fc",
  "name": "FUN_00abb7fc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8ea8e871dc3e5831ac335b6601ee2c3449122d98b40c5a9c17a1a87dfbbee140",
  "source_text_sha256": "8ea8e871dc3e5831ac335b6601ee2c3449122d98b40c5a9c17a1a87dfbbee140",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00abb7fc",
        "00abb833"
      ]
    ],
    "bytes_sha256": "e76f2bf2342f7114b5d69f4fa0133d6ab96a19ac73d9978f81d69efbc5d037c7",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a2c310](../00a2c/00a2c310.md)

## 呼び出し先

- [00481188](../00481/00481188.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 145 bytes

~~~c

void FUN_00abb7fc(undefined4 *param_1,undefined8 param_2)

{
  FUN_00481188(param_2,*param_1);
  FUN_00481188(param_2,param_1[8]);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abb7fc"></a> `00abb7fc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00abb800"></a> `00abb800` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abb804"></a> `00abb804` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abb808"></a> `00abb808` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-00abb80c"></a> `00abb80c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abb810"></a> `00abb810` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00abb814"></a> `00abb814` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00abb818"></a> `00abb818` | `e1 03 08 2a` | mov w1,w8 | `FALL_THROUGH`
<a id="insn-00abb81c"></a> `00abb81c` | `5b 16 e7 97` | bl 0x00481188 | `UNCONDITIONAL_CALL`
<a id="insn-00abb820"></a> `00abb820` | `61 22 40 b9` | ldr w1,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abb824"></a> `00abb824` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abb828"></a> `00abb828` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abb82c"></a> `00abb82c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00abb830"></a> `00abb830` | `56 16 e7 17` | b 0x00481188 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abb7fc`](#insn-00abb7fc) 範囲 `[['00abb7fc', '00abb833']]`

## 命令位置別の参照

- [`00abb7fc`](#insn-00abb7fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abb800`](#insn-00abb800) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abb81c`](#insn-00abb81c) → [`00481188`](../00481/00481188.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00481188` · 推定シンボル `None` · 推定型 `None`
- [`00abb828`](#insn-00abb828) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abb82c`](#insn-00abb82c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abb830`](#insn-00abb830) → [`00481188`](../00481/00481188.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00481188` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abb7fc`](#insn-00abb7fc)

~~~json
{
  "source": "00abb7fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abb800`](#insn-00abb800)

~~~json
{
  "source": "00abb800",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abb81c`](#insn-00abb81c)

~~~json
{
  "source": "00abb81c",
  "target": "00481188",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abb828`](#insn-00abb828)

~~~json
{
  "source": "00abb828",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abb82c`](#insn-00abb82c)

~~~json
{
  "source": "00abb82c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abb830`](#insn-00abb830)

~~~json
{
  "source": "00abb830",
  "target": "00481188",
  "target_space": "ram",
  "resolution": "function"
}
~~~
