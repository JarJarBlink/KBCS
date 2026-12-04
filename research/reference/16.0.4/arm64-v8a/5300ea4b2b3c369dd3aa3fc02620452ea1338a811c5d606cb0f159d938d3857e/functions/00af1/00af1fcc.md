# 00af1fcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00af1d48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00af1/00af1d48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0014.md#compare-2d2dfc9cbb9da2d2ad93461ea69f38ab)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af1fcc",
  "name": "FUN_00af1fcc",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "952d05890e6ad15141cee8bcd037c4fbca07939bf8013a5ed23bf4a08a2c4f9b",
  "source_text_sha256": "952d05890e6ad15141cee8bcd037c4fbca07939bf8013a5ed23bf4a08a2c4f9b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af1fcc",
        "00af1fe7"
      ]
    ],
    "bytes_sha256": "d338bc5bed14c1f9424299b9f692f07703001ce595cfb10f51204a4a70c4dcf1",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 223 bytes

~~~c

void FUN_00af1fcc(long param_1)

{
  *(int *)((long)&fde_table_entry_00336f60.initial_loc + *(long *)(param_1 + 8)) =
       *(int *)((long)&fde_table_entry_00336f60.initial_loc + *(long *)(param_1 + 8)) + 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af1fcc"></a> `00af1fcc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af1fd0"></a> `00af1fd0` | `09 ec 8d 52` | mov w9,#0x6f60 | `FALL_THROUGH`
<a id="insn-00af1fd4"></a> `00af1fd4` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00af1fd8"></a> `00af1fd8` | `0a 69 69 b8` | ldr w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af1fdc"></a> `00af1fdc` | `4a 05 00 11` | add w10,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00af1fe0"></a> `00af1fe0` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af1fe4"></a> `00af1fe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af1fcc`](#insn-00af1fcc) 範囲 `[['00af1fcc', '00af1fe7']]`

## 命令位置別の参照

- [`00af1fd8`](#insn-00af1fd8) → `00336f60`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00af1fe0`](#insn-00af1fe0) → `00336f60`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af1fd8`](#insn-00af1fd8)

~~~json
{
  "source": "00af1fd8",
  "target": "00336f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00336f60",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "cc81780054330a00",
  "capture_start": "00336f60",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af1fe0`](#insn-00af1fe0)

~~~json
{
  "source": "00af1fe0",
  "target": "00336f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00336f60",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "cc81780054330a00",
  "capture_start": "00336f60",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
