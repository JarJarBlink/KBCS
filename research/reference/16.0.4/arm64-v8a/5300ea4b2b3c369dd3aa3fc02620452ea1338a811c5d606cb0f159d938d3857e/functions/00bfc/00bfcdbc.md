# 00bfcdbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfcb38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-e1c7bb56a998467dfcf0c3c386dc6612)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcdbc",
  "name": "_ZNSt6__ndk18ios_base33__set_badbit_and_consider_rethrowEv",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8f7d10083c6ede280d951c7fe6f4f93c01f3dd30c0a05e4cca6d59595d0e6cc0",
  "source_text_sha256": "8f7d10083c6ede280d951c7fe6f4f93c01f3dd30c0a05e4cca6d59595d0e6cc0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcdbc",
        "00bfcde7"
      ]
    ],
    "bytes_sha256": "15ad1bb2fe58b08e09e1bca66c285c2736ef8b27e6854d7e3d7b90f12f363f7b",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c595f0](../00c59/00c595f0.md)

## 呼び出し先

- [00c59830](../00c59/00c59830.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 509 bytes

~~~c

ulong _ZNSt6__ndk18ios_base33__set_badbit_and_consider_rethrowEv(ulong param_1)

{
  undefined1 uVar1;
  ulong uVar2;
  
  *(uint *)(param_1 + 0x20) = *(uint *)(param_1 + 0x20) | 1;
  if ((*(byte *)(param_1 + 0x24) & 1) == 0) {
    return param_1;
  }
  uVar2 = __cxa_rethrow();
  *(uint *)(uVar2 + 0x20) = *(uint *)(uVar2 + 0x20) | 4;
  if ((*(byte *)(uVar2 + 0x24) >> 2 & 1) == 0) {
    return uVar2;
  }
  uVar1 = __cxa_rethrow();
  uVar2 = (ulong)DAT_00ca5b38;
  DAT_00ca5b38 = uVar1;
  return uVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcdbc"></a> `00bfcdbc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfcdc0"></a> `00bfcdc0` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdc4"></a> `00bfcdc4` | `09 90 40 39` | ldrb w9,[x0, #0x24] | `FALL_THROUGH`
<a id="insn-00bfcdc8"></a> `00bfcdc8` | `08 01 00 32` | orr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcdcc"></a> `00bfcdcc` | `08 20 00 b9` | str w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdd0"></a> `00bfcdd0` | `49 00 00 37` | tbnz w9,#0x0,0x00bfcdd8 | `CONDITIONAL_JUMP`
<a id="insn-00bfcdd4"></a> `00bfcdd4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfcdd8"></a> `00bfcdd8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfcddc"></a> `00bfcddc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfcde0"></a> `00bfcde0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfcde4"></a> `00bfcde4` | `93 72 01 94` | bl 0x00c59830 | `UNCONDITIONAL_CALL`

## 基本ブロックと分岐先

- ブロック [`00bfcdbc`](#insn-00bfcdbc) 範囲 `[['00bfcdbc', '00bfcdd3']]`
  - `CONDITIONAL_JUMP` [`00bfcdd0`](#insn-00bfcdd0) → [`00bfcdd8`](#insn-00bfcdd8)
  - `FALL_THROUGH` [`00bfcdd0`](#insn-00bfcdd0) → [`00bfcdd4`](#insn-00bfcdd4)
- ブロック [`00bfcdd4`](#insn-00bfcdd4) 範囲 `[['00bfcdd4', '00bfcdd7']]`
- ブロック [`00bfcdd8`](#insn-00bfcdd8) 範囲 `[['00bfcdd8', '00bfcde7']]`
  - `FALL_THROUGH` [`00bfcde4`](#insn-00bfcde4) → [`00bfcde8`](00bfcde8.md)

## 命令位置別の参照

- [`00bfcdd0`](#insn-00bfcdd0) → [`00bfcdd8`](#insn-00bfcdd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcddc`](#insn-00bfcddc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcde4`](#insn-00bfcde4) → [`00c59830`](../00c59/00c59830.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59830` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcdd0`](#insn-00bfcdd0)

~~~json
{
  "source": "00bfcdd0",
  "target": "00bfcdd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcddc`](#insn-00bfcddc)

~~~json
{
  "source": "00bfcddc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcde4`](#insn-00bfcde4)

~~~json
{
  "source": "00bfcde4",
  "target": "00c59830",
  "target_space": "ram",
  "resolution": "function"
}
~~~
