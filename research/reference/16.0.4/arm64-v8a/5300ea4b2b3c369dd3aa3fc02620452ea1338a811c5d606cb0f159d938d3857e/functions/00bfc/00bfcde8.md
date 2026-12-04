# 00bfcde8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfcb64`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb64.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-5d0d5d2689e54d7f7e7bd39d09f7aefa)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcde8",
  "name": "_ZNSt6__ndk18ios_base34__set_failbit_and_consider_rethrowEv",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e73ca1bb78ec98fb032e92ccb1d6c107496e9599841c574d91981fe9ac06e3bd",
  "source_text_sha256": "e73ca1bb78ec98fb032e92ccb1d6c107496e9599841c574d91981fe9ac06e3bd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcde8",
        "00bfce13"
      ]
    ],
    "bytes_sha256": "18316daf3bf4ecc2adc9ce8579dce890bd811ffe6cb6f1178ad1d06b0c0d1791",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f660](../00c5f/00c5f660.md)

## 呼び出し先

- [00c59830](../00c59/00c59830.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 360 bytes

~~~c

ulong _ZNSt6__ndk18ios_base34__set_failbit_and_consider_rethrowEv(ulong param_1)

{
  undefined1 uVar1;
  ulong uVar2;
  
  *(uint *)(param_1 + 0x20) = *(uint *)(param_1 + 0x20) | 4;
  if ((*(byte *)(param_1 + 0x24) >> 2 & 1) == 0) {
    return param_1;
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
<a id="insn-00bfcde8"></a> `00bfcde8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfcdec"></a> `00bfcdec` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdf0"></a> `00bfcdf0` | `09 90 40 39` | ldrb w9,[x0, #0x24] | `FALL_THROUGH`
<a id="insn-00bfcdf4"></a> `00bfcdf4` | `08 01 1e 32` | orr w8,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfcdf8"></a> `00bfcdf8` | `08 20 00 b9` | str w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdfc"></a> `00bfcdfc` | `49 00 10 37` | tbnz w9,#0x2,0x00bfce04 | `CONDITIONAL_JUMP`
<a id="insn-00bfce00"></a> `00bfce00` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfce04"></a> `00bfce04` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfce08"></a> `00bfce08` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfce0c"></a> `00bfce0c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfce10"></a> `00bfce10` | `88 72 01 94` | bl 0x00c59830 | `UNCONDITIONAL_CALL`

## 基本ブロックと分岐先

- ブロック [`00bfcde8`](#insn-00bfcde8) 範囲 `[['00bfcde8', '00bfcdff']]`
  - `CONDITIONAL_JUMP` [`00bfcdfc`](#insn-00bfcdfc) → [`00bfce04`](#insn-00bfce04)
  - `FALL_THROUGH` [`00bfcdfc`](#insn-00bfcdfc) → [`00bfce00`](#insn-00bfce00)
- ブロック [`00bfce00`](#insn-00bfce00) 範囲 `[['00bfce00', '00bfce03']]`
- ブロック [`00bfce04`](#insn-00bfce04) 範囲 `[['00bfce04', '00bfce13']]`
  - `FALL_THROUGH` [`00bfce10`](#insn-00bfce10) → [`00bfce14`](00bfce14.md)

## 命令位置別の参照

- [`00bfcdfc`](#insn-00bfcdfc) → [`00bfce04`](#insn-00bfce04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfce08`](#insn-00bfce08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfce10`](#insn-00bfce10) → [`00c59830`](../00c59/00c59830.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59830` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcdfc`](#insn-00bfcdfc)

~~~json
{
  "source": "00bfcdfc",
  "target": "00bfce04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfce08`](#insn-00bfce08)

~~~json
{
  "source": "00bfce08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfce10`](#insn-00bfce10)

~~~json
{
  "source": "00bfce10",
  "target": "00c59830",
  "target_space": "ram",
  "resolution": "function"
}
~~~
