# 00bfd3fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfd178`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd178.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-fcfa0264e467de52d688ac8f32fe2087)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd3fc",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE",
  "size": 88,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "141db57abfd10393ee77bdfc218465ba1fde4c7e02ab083765fd581031508809",
  "source_text_sha256": "141db57abfd10393ee77bdfc218465ba1fde4c7e02ab083765fd581031508809",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd3fc",
        "00bfd453"
      ]
    ],
    "bytes_sha256": "9f351d359d9605fa67d921f2a047db1b7faefe6a83de6aef6d15563a57dca566",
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

## 疑似コード / UTF-8 463 bytes

~~~c

void _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE
               (long *param_1)

{
  undefined *puVar1;
  
  puVar1 = PTR__ZTVNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEE_00c9c560;
  param_1[8] = 0;
  param_1[2] = (long)(puVar1 + 0x40);
  *param_1 = (long)(puVar1 + 0x18);
  param_1[1] = 0;
  _ZNSt6__ndk18ios_base4initEPv(param_1 + 2);
  param_1[0x13] = 0;
  *(undefined4 *)(param_1 + 0x14) = 0xffffffff;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd3fc"></a> `00bfd3fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfd400"></a> `00bfd400` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfd404"></a> `00bfd404` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd408"></a> `00bfd408` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfd40c"></a> `00bfd40c` | `e8 04 00 f0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfd410"></a> `00bfd410` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfd414"></a> `00bfd414` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfd418"></a> `00bfd418` | `08 b1 42 f9` | ldr x8,[x8, #0x560] | `FALL_THROUGH`
<a id="insn-00bfd41c"></a> `00bfd41c` | `1f 20 00 f9` | str xzr,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00bfd420"></a> `00bfd420` | `09 01 01 91` | add x9,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bfd424"></a> `00bfd424` | `08 61 00 91` | add x8,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00bfd428"></a> `00bfd428` | `89 0e 01 f8` | str x9,[x20, #0x10]! | `FALL_THROUGH`
<a id="insn-00bfd42c"></a> `00bfd42c` | `08 7c 00 a9` | stp x8,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfd430"></a> `00bfd430` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfd434"></a> `00bfd434` | `37 70 01 94` | bl 0x00c59510 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd438"></a> `00bfd438` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bfd43c"></a> `00bfd43c` | `7f 4e 00 f9` | str xzr,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00bfd440"></a> `00bfd440` | `68 a2 00 b9` | str w8,[x19, #0xa0] | `FALL_THROUGH`
<a id="insn-00bfd444"></a> `00bfd444` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd448"></a> `00bfd448` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfd44c"></a> `00bfd44c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfd450"></a> `00bfd450` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfd3fc`](#insn-00bfd3fc) 範囲 `[['00bfd3fc', '00bfd453']]`

## 命令位置別の参照

- [`00bfd400`](#insn-00bfd400) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd404`](#insn-00bfd404) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd418`](#insn-00bfd418) → `00c9c560`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd428`](#insn-00bfd428) → `00c94168`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd42c`](#insn-00bfd42c) → `00c94140`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd434`](#insn-00bfd434) → [`00c59510`](../00c59/00c59510.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59510` · 推定シンボル `None` · 推定型 `None`
- [`00bfd444`](#insn-00bfd444) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd448`](#insn-00bfd448) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd400`](#insn-00bfd400)

~~~json
{
  "source": "00bfd400",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd404`](#insn-00bfd404)

~~~json
{
  "source": "00bfd404",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd418`](#insn-00bfd418)

~~~json
{
  "source": "00bfd418",
  "target": "00c9c560",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c560",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd428`](#insn-00bfd428)

~~~json
{
  "source": "00bfd428",
  "target": "00c94168",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94168",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd42c`](#insn-00bfd42c)

~~~json
{
  "source": "00bfd42c",
  "target": "00c94140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94140",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd434`](#insn-00bfd434)

~~~json
{
  "source": "00bfd434",
  "target": "00c59510",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd444`](#insn-00bfd444)

~~~json
{
  "source": "00bfd444",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd448`](#insn-00bfd448)

~~~json
{
  "source": "00bfd448",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
