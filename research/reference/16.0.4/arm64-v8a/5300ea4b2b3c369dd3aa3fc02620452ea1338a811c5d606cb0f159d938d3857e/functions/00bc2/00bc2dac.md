# 00bc2dac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc2b28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-9d47938afe7f3367dd145592433c38a4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc2dac",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d59a61475ee70f5b2516af57eb4151cf0a9f1c334967ec5321829337d2dc1a70",
  "source_text_sha256": "d59a61475ee70f5b2516af57eb4151cf0a9f1c334967ec5321829337d2dc1a70",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc2dac",
        "00bc2deb"
      ]
    ],
    "bytes_sha256": "47ee7170d153b9031e4b59bd7457f257ee32c5015bbc53987316ae30aa05a26b",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ebe0](../00c5e/00c5ebe0.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5ebe0](../00c5e/00c5ebe0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 822 bytes

~~~c

void _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
               (undefined8 param_1,undefined8 *param_2)

{
  if (param_2 != (undefined8 *)0x0) {
    _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
              (param_1,*param_2);
    _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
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
<a id="insn-00bc2dac"></a> `00bc2dac` | `e1 01 00 b4` | cbz x1,0x00bc2de8 | `CONDITIONAL_JUMP`
<a id="insn-00bc2db0"></a> `00bc2db0` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc2db4"></a> `00bc2db4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc2db8"></a> `00bc2db8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc2dbc"></a> `00bc2dbc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bc2dc0"></a> `00bc2dc0` | `21 00 40 f9` | ldr x1,[x1] | `FALL_THROUGH`
<a id="insn-00bc2dc4"></a> `00bc2dc4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bc2dc8"></a> `00bc2dc8` | `86 6f 02 94` | bl 0x00c5ebe0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc2dcc"></a> `00bc2dcc` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bc2dd0"></a> `00bc2dd0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc2dd4"></a> `00bc2dd4` | `83 6f 02 94` | bl 0x00c5ebe0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc2dd8"></a> `00bc2dd8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc2ddc"></a> `00bc2ddc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc2de0"></a> `00bc2de0` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc2de4"></a> `00bc2de4` | `ff 58 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bc2de8"></a> `00bc2de8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc2dac`](#insn-00bc2dac) 範囲 `[['00bc2dac', '00bc2daf']]`
  - `CONDITIONAL_JUMP` [`00bc2dac`](#insn-00bc2dac) → [`00bc2de8`](#insn-00bc2de8)
  - `FALL_THROUGH` [`00bc2dac`](#insn-00bc2dac) → [`00bc2db0`](#insn-00bc2db0)
- ブロック [`00bc2db0`](#insn-00bc2db0) 範囲 `[['00bc2db0', '00bc2de7']]`
- ブロック [`00bc2de8`](#insn-00bc2de8) 範囲 `[['00bc2de8', '00bc2deb']]`

## 命令位置別の参照

- [`00bc2dac`](#insn-00bc2dac) → [`00bc2de8`](#insn-00bc2de8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2db0`](#insn-00bc2db0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2db4`](#insn-00bc2db4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2dc8`](#insn-00bc2dc8) → [`00c5ebe0`](../00c5e/00c5ebe0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ebe0` · 推定シンボル `None` · 推定型 `None`
- [`00bc2dd4`](#insn-00bc2dd4) → [`00c5ebe0`](../00c5e/00c5ebe0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ebe0` · 推定シンボル `None` · 推定型 `None`
- [`00bc2dd8`](#insn-00bc2dd8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2de4`](#insn-00bc2de4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc2dac`](#insn-00bc2dac)

~~~json
{
  "source": "00bc2dac",
  "target": "00bc2de8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2db0`](#insn-00bc2db0)

~~~json
{
  "source": "00bc2db0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2db4`](#insn-00bc2db4)

~~~json
{
  "source": "00bc2db4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2dc8`](#insn-00bc2dc8)

~~~json
{
  "source": "00bc2dc8",
  "target": "00c5ebe0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2dd4`](#insn-00bc2dd4)

~~~json
{
  "source": "00bc2dd4",
  "target": "00c5ebe0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2dd8`](#insn-00bc2dd8)

~~~json
{
  "source": "00bc2dd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2de4`](#insn-00bc2de4)

~~~json
{
  "source": "00bc2de4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
