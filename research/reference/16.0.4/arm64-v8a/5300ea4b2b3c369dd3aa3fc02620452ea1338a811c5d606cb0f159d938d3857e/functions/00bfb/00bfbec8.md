# 00bfbec8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfbc44`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc44.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-68c479a33842b16acc87c022355d7289)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbec8",
  "name": "_ZNSt6__ndk115__thread_structC1Ev",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f61aa855640c1f0ce494933542efe4238457915152f0ef5ee4edceb53acc669b",
  "source_text_sha256": "f61aa855640c1f0ce494933542efe4238457915152f0ef5ee4edceb53acc669b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbec8",
        "00bfbf03"
      ]
    ],
    "bytes_sha256": "13f4c20de093d6c3a6314db62d321bfb8b274372d71fb6d7571db04999bed00e",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c59430](../00c59/00c59430.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 261 bytes

~~~c

void _ZNSt6__ndk115__thread_structC1Ev(undefined8 *param_1)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x30);
  *param_1 = puVar1;
  puVar1[1] = 0;
  *puVar1 = 0;
  puVar1[3] = 0;
  puVar1[2] = 0;
  puVar1[5] = 0;
  puVar1[4] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbec8"></a> `00bfbec8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbecc"></a> `00bfbecc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfbed0"></a> `00bfbed0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbed4"></a> `00bfbed4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbed8"></a> `00bfbed8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfbedc"></a> `00bfbedc` | `00 06 80 52` | mov w0,#0x30 | `FALL_THROUGH`
<a id="insn-00bfbee0"></a> `00bfbee0` | `b8 74 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbee4"></a> `00bfbee4` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bfbee8"></a> `00bfbee8` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00bfbeec"></a> `00bfbeec` | `00 00 00 ad` | stp q0,q0,[x0] | `FALL_THROUGH`
<a id="insn-00bfbef0"></a> `00bfbef0` | `00 08 80 3d` | str q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbef4"></a> `00bfbef4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbef8"></a> `00bfbef8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfbefc"></a> `00bfbefc` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbf00"></a> `00bfbf00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbec8`](#insn-00bfbec8) 範囲 `[['00bfbec8', '00bfbf03']]`

## 命令位置別の参照

- [`00bfbecc`](#insn-00bfbecc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbed0`](#insn-00bfbed0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbee0`](#insn-00bfbee0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbef4`](#insn-00bfbef4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbef8`](#insn-00bfbef8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbecc`](#insn-00bfbecc)

~~~json
{
  "source": "00bfbecc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbed0`](#insn-00bfbed0)

~~~json
{
  "source": "00bfbed0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbee0`](#insn-00bfbee0)

~~~json
{
  "source": "00bfbee0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbef4`](#insn-00bfbef4)

~~~json
{
  "source": "00bfbef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbef8`](#insn-00bfbef8)

~~~json
{
  "source": "00bfbef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
