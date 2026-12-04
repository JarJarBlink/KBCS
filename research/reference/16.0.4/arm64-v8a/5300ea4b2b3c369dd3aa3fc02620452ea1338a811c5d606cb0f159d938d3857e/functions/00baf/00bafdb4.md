# 00bafdb4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bafb30`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb30.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-d5797f0ee4e10f40726a353070f51c0a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bafdb4",
  "name": "_ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "82ebf1a068c0c6901ca3b65dd23ed6e7b5db7c633352f2a184ffe9f5f5ff060f",
  "source_text_sha256": "82ebf1a068c0c6901ca3b65dd23ed6e7b5db7c633352f2a184ffe9f5f5ff060f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bafdb4",
        "00bafdf3"
      ]
    ],
    "bytes_sha256": "a1701a123c82e5e578fa82d9425dd3ad4075a5165141e79d5e78622acf53adab",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e2e0](../00c5e/00c5e2e0.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5e2e0](../00c5e/00c5e2e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 651 bytes

~~~c

void _ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
               (undefined8 param_1,undefined8 *param_2)

{
  if (param_2 != (undefined8 *)0x0) {
    _ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
              (param_1,*param_2);
    _ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
              (param_1,param_2[1]);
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
<a id="insn-00bafdb4"></a> `00bafdb4` | `e1 01 00 b4` | cbz x1,0x00bafdf0 | `CONDITIONAL_JUMP`
<a id="insn-00bafdb8"></a> `00bafdb8` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bafdbc"></a> `00bafdbc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafdc0"></a> `00bafdc0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bafdc4"></a> `00bafdc4` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bafdc8"></a> `00bafdc8` | `21 00 40 f9` | ldr x1,[x1] | `FALL_THROUGH`
<a id="insn-00bafdcc"></a> `00bafdcc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bafdd0"></a> `00bafdd0` | `44 b9 02 94` | bl 0x00c5e2e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bafdd4"></a> `00bafdd4` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bafdd8"></a> `00bafdd8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bafddc"></a> `00bafddc` | `41 b9 02 94` | bl 0x00c5e2e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bafde0"></a> `00bafde0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafde4"></a> `00bafde4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bafde8"></a> `00bafde8` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bafdec"></a> `00bafdec` | `fd a4 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bafdf0"></a> `00bafdf0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bafdb4`](#insn-00bafdb4) 範囲 `[['00bafdb4', '00bafdb7']]`
  - `CONDITIONAL_JUMP` [`00bafdb4`](#insn-00bafdb4) → [`00bafdf0`](#insn-00bafdf0)
  - `FALL_THROUGH` [`00bafdb4`](#insn-00bafdb4) → [`00bafdb8`](#insn-00bafdb8)
- ブロック [`00bafdb8`](#insn-00bafdb8) 範囲 `[['00bafdb8', '00bafdef']]`
- ブロック [`00bafdf0`](#insn-00bafdf0) 範囲 `[['00bafdf0', '00bafdf3']]`

## 命令位置別の参照

- [`00bafdb4`](#insn-00bafdb4) → [`00bafdf0`](#insn-00bafdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdb8`](#insn-00bafdb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdbc`](#insn-00bafdbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdd0`](#insn-00bafdd0) → [`00c5e2e0`](../00c5e/00c5e2e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e2e0` · 推定シンボル `None` · 推定型 `None`
- [`00bafddc`](#insn-00bafddc) → [`00c5e2e0`](../00c5e/00c5e2e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e2e0` · 推定シンボル `None` · 推定型 `None`
- [`00bafde0`](#insn-00bafde0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdec`](#insn-00bafdec) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bafdb4`](#insn-00bafdb4)

~~~json
{
  "source": "00bafdb4",
  "target": "00bafdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdb8`](#insn-00bafdb8)

~~~json
{
  "source": "00bafdb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdbc`](#insn-00bafdbc)

~~~json
{
  "source": "00bafdbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdd0`](#insn-00bafdd0)

~~~json
{
  "source": "00bafdd0",
  "target": "00c5e2e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafddc`](#insn-00bafddc)

~~~json
{
  "source": "00bafddc",
  "target": "00c5e2e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafde0`](#insn-00bafde0)

~~~json
{
  "source": "00bafde0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdec`](#insn-00bafdec)

~~~json
{
  "source": "00bafdec",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
