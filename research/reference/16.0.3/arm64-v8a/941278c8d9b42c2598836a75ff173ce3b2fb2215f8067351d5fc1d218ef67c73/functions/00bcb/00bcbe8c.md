# 00bcbe8c

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bcae98`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bca/00bcae98.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0081.md#compare-9fb6305ebdc585efa5f49659422c5b28)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcc110`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-2d5b0cddda0028b5acb09c45e87ed88b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcbe8c",
  "name": "_ZN8firebase4auth4Auth3appEv",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5d091b0ac1e4e2de17e851ba733b61c7dae759f81724e54341b7d3ae1144371b",
  "source_text_sha256": "5d091b0ac1e4e2de17e851ba733b61c7dae759f81724e54341b7d3ae1144371b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bcbe8c",
        "00bcbec3"
      ]
    ],
    "bytes_sha256": "ee25ada774501a871a6bfa58ecc92ea8a0a83f7ad6204f1df6fef5cf4b9417f7",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5eb20](../00c5e/00c5eb20.md)

## 呼び出し先

- [00c5c0a0](../00c5c/00c5c0a0.md)

## 関連文字列（未確認候補）

~~~text
"auth_data_ != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 282 bytes

~~~c

undefined8 _ZN8firebase4auth4Auth3appEv(undefined8 *param_1)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)*param_1;
  if (puVar1 == (undefined8 *)0x0) {
    _ZN8firebase9LogAssertEPKcz("auth_data_ != nullptr");
    puVar1 = (undefined8 *)*param_1;
  }
  return *puVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcbe8c"></a> `00bcbe8c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcbe90"></a> `00bcbe90` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbe94"></a> `00bcbe94` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcbe98"></a> `00bcbe98` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcbe9c"></a> `00bcbe9c` | `c8 00 00 b5` | cbnz x8,0x00bcbeb4 | `CONDITIONAL_JUMP`
<a id="insn-00bcbea0"></a> `00bcbea0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcbea4"></a> `00bcbea4` | `20 b7 ff d0` | adrp x0,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bcbea8"></a> `00bcbea8` | `00 0c 1e 91` | add x0,x0,#0x783 | `FALL_THROUGH`
<a id="insn-00bcbeac"></a> `00bcbeac` | `7d 40 02 94` | bl 0x00c5c0a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbeb0"></a> `00bcbeb0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcbeb4"></a> `00bcbeb4` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcbeb8"></a> `00bcbeb8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbebc"></a> `00bcbebc` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcbec0"></a> `00bcbec0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcbe8c`](#insn-00bcbe8c) 範囲 `[['00bcbe8c', '00bcbe9f']]`
  - `CONDITIONAL_JUMP` [`00bcbe9c`](#insn-00bcbe9c) → [`00bcbeb4`](#insn-00bcbeb4)
  - `FALL_THROUGH` [`00bcbe9c`](#insn-00bcbe9c) → [`00bcbea0`](#insn-00bcbea0)
- ブロック [`00bcbea0`](#insn-00bcbea0) 範囲 `[['00bcbea0', '00bcbeb3']]`
  - `FALL_THROUGH` [`00bcbeb0`](#insn-00bcbeb0) → [`00bcbeb4`](#insn-00bcbeb4)
- ブロック [`00bcbeb4`](#insn-00bcbeb4) 範囲 `[['00bcbeb4', '00bcbec3']]`

## 命令位置別の参照

- [`00bcbe8c`](#insn-00bcbe8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbe90`](#insn-00bcbe90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbe9c`](#insn-00bcbe9c) → [`00bcbeb4`](#insn-00bcbeb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbea8`](#insn-00bcbea8) → `002b1783`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcbeac`](#insn-00bcbeac) → [`00c5c0a0`](../00c5c/00c5c0a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0a0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbeb8`](#insn-00bcbeb8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcbe8c`](#insn-00bcbe8c)

~~~json
{
  "source": "00bcbe8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbe90`](#insn-00bcbe90)

~~~json
{
  "source": "00bcbe90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbe9c`](#insn-00bcbe9c)

~~~json
{
  "source": "00bcbe9c",
  "target": "00bcbeb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbea8`](#insn-00bcbea8)

~~~json
{
  "source": "00bcbea8",
  "target": "002b1783",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1783",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "617574685f646174615f20213d206e756c6c70747200",
  "capture_start": "002b1783",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bcbeac`](#insn-00bcbeac)

~~~json
{
  "source": "00bcbeac",
  "target": "00c5c0a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbeb8`](#insn-00bcbeb8)

~~~json
{
  "source": "00bcbeb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
