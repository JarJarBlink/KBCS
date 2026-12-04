# 00bb9ffc

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bb9008`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bb9/00bb9008.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0079.md#compare-ac0dab25e5e40d8845127d9019c30abe)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba280`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-8ff5571f8ee29fa2537c7b4a79ea0aea)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb9ffc",
  "name": "_ZN8firebase9messaging18firebase_messaging10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "db8c9ddf50b1095627d9a4097b4f6f382536caeed5289bc36acba80b587e911c",
  "source_text_sha256": "db8c9ddf50b1095627d9a4097b4f6f382536caeed5289bc36acba80b587e911c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bb9ffc",
        "00bba037"
      ]
    ],
    "bytes_sha256": "949a3b23012f5f9fd5202c1f889ce2f94e54a8a83b5844cd67f369890ec5d022",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c0a0](../00c5c/00c5c0a0.md)

## 関連文字列（未確認候補）

~~~text
"field < kFieldCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 247 bytes

~~~c

undefined8 _ZN8firebase9messaging18firebase_messaging10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_011273d0 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb9ffc"></a> `00bb9ffc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba000"></a> `00bba000` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba004"></a> `00bba004` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba008"></a> `00bba008` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bba00c"></a> `00bba00c` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bba010"></a> `00bba010` | `8b 00 00 54` | b.lt 0x00bba020 | `CONDITIONAL_JUMP`
<a id="insn-00bba014"></a> `00bba014` | `60 b7 ff f0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bba018"></a> `00bba018` | `00 68 18 91` | add x0,x0,#0x61a | `FALL_THROUGH`
<a id="insn-00bba01c"></a> `00bba01c` | `21 88 02 94` | bl 0x00c5c0a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bba020"></a> `00bba020` | `68 2b 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bba024"></a> `00bba024` | `08 41 0f 91` | add x8,x8,#0x3d0 | `FALL_THROUGH`
<a id="insn-00bba028"></a> `00bba028` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bba02c"></a> `00bba02c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba030"></a> `00bba030` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba034"></a> `00bba034` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb9ffc`](#insn-00bb9ffc) 範囲 `[['00bb9ffc', '00bba013']]`
  - `CONDITIONAL_JUMP` [`00bba010`](#insn-00bba010) → [`00bba020`](#insn-00bba020)
  - `FALL_THROUGH` [`00bba010`](#insn-00bba010) → [`00bba014`](#insn-00bba014)
- ブロック [`00bba014`](#insn-00bba014) 範囲 `[['00bba014', '00bba01f']]`
  - `FALL_THROUGH` [`00bba01c`](#insn-00bba01c) → [`00bba020`](#insn-00bba020)
- ブロック [`00bba020`](#insn-00bba020) 範囲 `[['00bba020', '00bba037']]`

## 命令位置別の参照

- [`00bb9ffc`](#insn-00bb9ffc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba000`](#insn-00bba000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba010`](#insn-00bba010) → [`00bba020`](#insn-00bba020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba018`](#insn-00bba018) → `002a961a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bba01c`](#insn-00bba01c) → [`00c5c0a0`](../00c5c/00c5c0a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0a0` · 推定シンボル `None` · 推定型 `None`
- [`00bba028`](#insn-00bba028) → `011273d0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba02c`](#insn-00bba02c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb9ffc`](#insn-00bb9ffc)

~~~json
{
  "source": "00bb9ffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba000`](#insn-00bba000)

~~~json
{
  "source": "00bba000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba010`](#insn-00bba010)

~~~json
{
  "source": "00bba010",
  "target": "00bba020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba018`](#insn-00bba018)

~~~json
{
  "source": "00bba018",
  "target": "002a961a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a961a",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6669656c64203c206b4669656c64436f756e7400",
  "capture_start": "002a961a",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bba01c`](#insn-00bba01c)

~~~json
{
  "source": "00bba01c",
  "target": "00c5c0a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba028`](#insn-00bba028)

~~~json
{
  "source": "00bba028",
  "target": "011273d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba02c`](#insn-00bba02c)

~~~json
{
  "source": "00bba02c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
