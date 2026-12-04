# 00afbeb8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afbc34`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afb/00afbc34.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-3657eed6fd14ab4bccd83118ece4ee1e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbeb8",
  "name": "FUN_00afbeb8",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4d0e0bdf279150faf1059a135d5f881d5f6e28824ecb9ffd0d175d111f312805",
  "source_text_sha256": "4d0e0bdf279150faf1059a135d5f881d5f6e28824ecb9ffd0d175d111f312805",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbeb8",
        "00afbf03"
      ]
    ],
    "bytes_sha256": "094bb1a7175a2b43b4b503e7a2841db0374781a77924bd2d3e96f8c592c28ba6",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 296 bytes

~~~c

void FUN_00afbeb8(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afb54c with catch @ 00afbebc */
  lVar1 = FUN_00852654();
  *(uint *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a28) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbeb8"></a> `00afbeb8` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbebc"></a> `00afbebc` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbec0"></a> `00afbec0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbec4"></a> `00afbec4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbec8"></a> `00afbec8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbecc"></a> `00afbecc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbed0"></a> `00afbed0` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00afbed4"></a> `00afbed4` | `e0 59 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afbed8"></a> `00afbed8` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afbedc"></a> `00afbedc` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afbee0"></a> `00afbee0` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbee4"></a> `00afbee4` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afbee8"></a> `00afbee8` | `09 45 89 52` | mov w9,#0x4a28 | `FALL_THROUGH`
<a id="insn-00afbeec"></a> `00afbeec` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbef0"></a> `00afbef0` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbef4"></a> `00afbef4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbef8"></a> `00afbef8` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbefc"></a> `00afbefc` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afbf00"></a> `00afbf00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbeb8`](#insn-00afbeb8) 範囲 `[['00afbeb8', '00afbebb']]`
  - `FALL_THROUGH` [`00afbeb8`](#insn-00afbeb8) → [`00afbebc`](#insn-00afbebc)
- ブロック [`00afbebc`](#insn-00afbebc) 範囲 `[['00afbebc', '00afbf03']]`

## 命令位置別の参照

- [`00afbeb8`](#insn-00afbeb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbebc`](#insn-00afbebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbec0`](#insn-00afbec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbed4`](#insn-00afbed4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afbef4`](#insn-00afbef4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbef8`](#insn-00afbef8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbefc`](#insn-00afbefc) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbeb8`](#insn-00afbeb8)

~~~json
{
  "source": "00afbeb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbebc`](#insn-00afbebc)

~~~json
{
  "source": "00afbebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbec0`](#insn-00afbec0)

~~~json
{
  "source": "00afbec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbed4`](#insn-00afbed4)

~~~json
{
  "source": "00afbed4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbef4`](#insn-00afbef4)

~~~json
{
  "source": "00afbef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbef8`](#insn-00afbef8)

~~~json
{
  "source": "00afbef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbefc`](#insn-00afbefc)

~~~json
{
  "source": "00afbefc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
