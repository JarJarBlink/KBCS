# 00bfc7ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfc568`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc568.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-50e970887c29c1151a7c3fbc84a859b1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfc7ec",
  "name": "_ZNSt6__ndk18ios_baseD0Ev",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d66432cdc9bd3c4dbf9b2b3636db2f61152feeecfc74abd7a4b3ed31d1354925",
  "source_text_sha256": "d66432cdc9bd3c4dbf9b2b3636db2f61152feeecfc74abd7a4b3ed31d1354925",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfc7ec",
        "00bfc817"
      ]
    ],
    "bytes_sha256": "395d1e28bcb446646af05b5af1f68d19fe5251b7df3171ac05496ee623e369b0",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5f620](../00c5f/00c5f620.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 113 bytes

~~~c

void _ZNSt6__ndk18ios_baseD0Ev(void *param_1)

{
  _ZNSt6__ndk18ios_baseD1Ev();
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfc7ec"></a> `00bfc7ec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfc7f0"></a> `00bfc7f0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfc7f4"></a> `00bfc7f4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc7f8"></a> `00bfc7f8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfc7fc"></a> `00bfc7fc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfc800"></a> `00bfc800` | `88 8b 01 94` | bl 0x00c5f620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc804"></a> `00bfc804` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfc808"></a> `00bfc808` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc80c"></a> `00bfc80c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfc810"></a> `00bfc810` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfc814"></a> `00bfc814` | `73 72 01 14` | b 0x00c591e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfc7ec`](#insn-00bfc7ec) 範囲 `[['00bfc7ec', '00bfc817']]`

## 命令位置別の参照

- [`00bfc7f0`](#insn-00bfc7f0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7f4`](#insn-00bfc7f4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc800`](#insn-00bfc800) → [`00c5f620`](../00c5f/00c5f620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f620` · 推定シンボル `None` · 推定型 `None`
- [`00bfc808`](#insn-00bfc808) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc80c`](#insn-00bfc80c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc814`](#insn-00bfc814) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfc7f0`](#insn-00bfc7f0)

~~~json
{
  "source": "00bfc7f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7f4`](#insn-00bfc7f4)

~~~json
{
  "source": "00bfc7f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc800`](#insn-00bfc800)

~~~json
{
  "source": "00bfc800",
  "target": "00c5f620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc808`](#insn-00bfc808)

~~~json
{
  "source": "00bfc808",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc80c`](#insn-00bfc80c)

~~~json
{
  "source": "00bfc80c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc814`](#insn-00bfc814)

~~~json
{
  "source": "00bfc814",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
