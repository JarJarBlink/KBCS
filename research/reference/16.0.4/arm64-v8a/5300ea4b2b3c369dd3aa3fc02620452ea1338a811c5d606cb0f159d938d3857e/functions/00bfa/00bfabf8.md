# 00bfabf8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfa974`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa974.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-2a2898b4b76b72b97e50e639490cd331)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfabf8",
  "name": "_ZNSt6__ndk117__assoc_sub_state12__make_readyEv",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "39355b725554471a5c00678c765415b701d16cbca6b5b06940ba7081639a7853",
  "source_text_sha256": "39355b725554471a5c00678c765415b701d16cbca6b5b06940ba7081639a7853",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfabf8",
        "00bfac3b"
      ]
    ],
    "bytes_sha256": "586f36826d0adc46886c66f4423c2a9fa679740f69204991cca9281fa8fe18f8",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f580](../00c5f/00c5f580.md)

## 呼び出し先

- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)
- [00c596b0](../00c59/00c596b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 303 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state12__make_readyEv(long param_1)

{
  _ZNSt6__ndk15mutex4lockEv(param_1 + 0x18);
  *(uint *)(param_1 + 0x70) = *(uint *)(param_1 + 0x70) | 4;
  _ZNSt6__ndk118condition_variable10notify_allEv(param_1 + 0x40);
  _ZNSt6__ndk15mutex6unlockEv(param_1 + 0x18);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfabf8"></a> `00bfabf8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfabfc"></a> `00bfabfc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfac00"></a> `00bfac00` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfac04"></a> `00bfac04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfac08"></a> `00bfac08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfac0c"></a> `00bfac0c` | `00 60 00 91` | add x0,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfac10"></a> `00bfac10` | `00 7a 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac14"></a> `00bfac14` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac18"></a> `00bfac18` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfac1c"></a> `00bfac1c` | `08 01 1e 32` | orr w8,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfac20"></a> `00bfac20` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac24"></a> `00bfac24` | `a3 7a 01 94` | bl 0x00c596b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac28"></a> `00bfac28` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfac2c"></a> `00bfac2c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfac30"></a> `00bfac30` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfac34"></a> `00bfac34` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfac38"></a> `00bfac38` | `fa 79 01 14` | b 0x00c59420 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfabf8`](#insn-00bfabf8) 範囲 `[['00bfabf8', '00bfac3b']]`

## 命令位置別の参照

- [`00bfabfc`](#insn-00bfabfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac00`](#insn-00bfac00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac10`](#insn-00bfac10) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfac24`](#insn-00bfac24) → [`00c596b0`](../00c59/00c596b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c596b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfac2c`](#insn-00bfac2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac30`](#insn-00bfac30) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac38`](#insn-00bfac38) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfabfc`](#insn-00bfabfc)

~~~json
{
  "source": "00bfabfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac00`](#insn-00bfac00)

~~~json
{
  "source": "00bfac00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac10`](#insn-00bfac10)

~~~json
{
  "source": "00bfac10",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac24`](#insn-00bfac24)

~~~json
{
  "source": "00bfac24",
  "target": "00c596b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac2c`](#insn-00bfac2c)

~~~json
{
  "source": "00bfac2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac30`](#insn-00bfac30)

~~~json
{
  "source": "00bfac30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac38`](#insn-00bfac38)

~~~json
{
  "source": "00bfac38",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
