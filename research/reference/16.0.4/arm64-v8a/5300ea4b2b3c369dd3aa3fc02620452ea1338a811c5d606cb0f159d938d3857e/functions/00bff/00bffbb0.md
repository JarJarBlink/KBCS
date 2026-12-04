# 00bffbb0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bff92c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff92c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-ad70c4977fb89dd0f727b7bdbe3351a8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffbb0",
  "name": "_ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE",
  "size": 88,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a1ba556a72d938cbdd7456df0cf5b122089a716b589c355d3cb5769594076a01",
  "source_text_sha256": "a1ba556a72d938cbdd7456df0cf5b122089a716b589c355d3cb5769594076a01",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffbb0",
        "00bffc07"
      ]
    ],
    "bytes_sha256": "882754cf48e514823ff540179f37c52a1e7ac0402df0f20e5f6d06e41d9aeff7",
    "instruction_count": 22,
    "instruction_bytes": 88,
    "body_bytes": 88,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59510](../00c59/00c59510.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 445 bytes

~~~c

void _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE
               (long *param_1)

{
  undefined *puVar1;
  
  puVar1 = PTR__ZTVNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEE_00c9ce48;
  param_1[7] = 0;
  param_1[1] = (long)(puVar1 + 0x40);
  *param_1 = (long)(puVar1 + 0x18);
  _ZNSt6__ndk18ios_base4initEPv(param_1 + 1);
  param_1[0x12] = 0;
  *(undefined4 *)(param_1 + 0x13) = 0xffffffff;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffbb0"></a> `00bffbb0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffbb4"></a> `00bffbb4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bffbb8"></a> `00bffbb8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffbbc"></a> `00bffbbc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffbc0"></a> `00bffbc0` | `e8 04 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bffbc4"></a> `00bffbc4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bffbc8"></a> `00bffbc8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bffbcc"></a> `00bffbcc` | `08 25 47 f9` | ldr x8,[x8, #0xe48] | `FALL_THROUGH`
<a id="insn-00bffbd0"></a> `00bffbd0` | `1f 1c 00 f9` | str xzr,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00bffbd4"></a> `00bffbd4` | `09 01 01 91` | add x9,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bffbd8"></a> `00bffbd8` | `08 61 00 91` | add x8,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00bffbdc"></a> `00bffbdc` | `89 8e 00 f8` | str x9,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00bffbe0"></a> `00bffbe0` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00bffbe4"></a> `00bffbe4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bffbe8"></a> `00bffbe8` | `4a 66 01 94` | bl 0x00c59510 | `UNCONDITIONAL_CALL`
<a id="insn-00bffbec"></a> `00bffbec` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bffbf0"></a> `00bffbf0` | `7f 4a 00 f9` | str xzr,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bffbf4"></a> `00bffbf4` | `68 9a 00 b9` | str w8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00bffbf8"></a> `00bffbf8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffbfc"></a> `00bffbfc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bffc00"></a> `00bffc00` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffc04"></a> `00bffc04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffbb0`](#insn-00bffbb0) 範囲 `[['00bffbb0', '00bffc07']]`

## 命令位置別の参照

- [`00bffbb4`](#insn-00bffbb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffbb8`](#insn-00bffbb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffbcc`](#insn-00bffbcc) → `00c9ce48`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffbdc`](#insn-00bffbdc) → `00c941c8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffbe0`](#insn-00bffbe0) → `00c941a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffbe8`](#insn-00bffbe8) → [`00c59510`](../00c59/00c59510.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59510` · 推定シンボル `None` · 推定型 `None`
- [`00bffbf8`](#insn-00bffbf8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffbfc`](#insn-00bffbfc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffbb4`](#insn-00bffbb4)

~~~json
{
  "source": "00bffbb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffbb8`](#insn-00bffbb8)

~~~json
{
  "source": "00bffbb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffbcc`](#insn-00bffbcc)

~~~json
{
  "source": "00bffbcc",
  "target": "00c9ce48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce48",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffbdc`](#insn-00bffbdc)

~~~json
{
  "source": "00bffbdc",
  "target": "00c941c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c941c8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffbe0`](#insn-00bffbe0)

~~~json
{
  "source": "00bffbe0",
  "target": "00c941a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c941a0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffbe8`](#insn-00bffbe8)

~~~json
{
  "source": "00bffbe8",
  "target": "00c59510",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffbf8`](#insn-00bffbf8)

~~~json
{
  "source": "00bffbf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffbfc`](#insn-00bffbfc)

~~~json
{
  "source": "00bffbfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
