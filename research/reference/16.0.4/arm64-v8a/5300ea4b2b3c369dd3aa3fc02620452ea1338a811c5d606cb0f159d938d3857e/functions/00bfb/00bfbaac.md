# 00bfbaac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfb828`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb828.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-e7f06d177600478492185b6e8182c675)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbaac",
  "name": "_ZNSt6__ndk16thread20hardware_concurrencyEv",
  "size": 40,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f169211fcbfaa41962fb1da25df52d9e51068321c870e9b2cd984cda37770925",
  "source_text_sha256": "f169211fcbfaa41962fb1da25df52d9e51068321c870e9b2cd984cda37770925",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbaac",
        "00bfbad3"
      ]
    ],
    "bytes_sha256": "694afb3805f045e181945df2e9d677d4b869a028ec365e27a5ffc57a5b4e958d",
    "instruction_count": 10,
    "instruction_bytes": 40,
    "body_bytes": 40,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5f5c0](../00c5f/00c5f5c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 165 bytes

~~~c

uint _ZNSt6__ndk16thread20hardware_concurrencyEv(void)

{
  long lVar1;
  
  lVar1 = sysconf(0x61);
  return (uint)lVar1 & ((uint)(lVar1 >> 0x3f) ^ 0xffffffff);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbaac"></a> `00bfbaac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbab0"></a> `00bfbab0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfbab4"></a> `00bfbab4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbab8"></a> `00bfbab8` | `20 0c 80 52` | mov w0,#0x61 | `FALL_THROUGH`
<a id="insn-00bfbabc"></a> `00bfbabc` | `c1 8e 01 94` | bl 0x00c5f5c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbac0"></a> `00bfbac0` | `08 fc 7f 93` | asr x8,x0,#0x3f | `FALL_THROUGH`
<a id="insn-00bfbac4"></a> `00bfbac4` | `00 00 28 0a` | bic w0,w0,w8 | `FALL_THROUGH`
<a id="insn-00bfbac8"></a> `00bfbac8` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfbacc"></a> `00bfbacc` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbad0"></a> `00bfbad0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbaac`](#insn-00bfbaac) 範囲 `[['00bfbaac', '00bfbad3']]`

## 命令位置別の参照

- [`00bfbab0`](#insn-00bfbab0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbabc`](#insn-00bfbabc) → [`00c5f5c0`](../00c5f/00c5f5c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f5c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbac8`](#insn-00bfbac8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbab0`](#insn-00bfbab0)

~~~json
{
  "source": "00bfbab0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbabc`](#insn-00bfbabc)

~~~json
{
  "source": "00bfbabc",
  "target": "00c5f5c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbac8`](#insn-00bfbac8)

~~~json
{
  "source": "00bfbac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
