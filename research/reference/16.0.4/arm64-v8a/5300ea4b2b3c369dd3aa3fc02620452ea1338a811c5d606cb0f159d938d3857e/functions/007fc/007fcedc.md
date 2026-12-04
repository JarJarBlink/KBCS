# 007fcedc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007fcd9c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fc/007fcd9c.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0040.md#compare-7b63ad26427a18fd1c04c661f2ca8f27)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fcedc",
  "name": "FUN_007fcedc",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f736c7ba590edd35d908b9455260f2e11e53c498176f64d3d9ac387597f74e85",
  "source_text_sha256": "f736c7ba590edd35d908b9455260f2e11e53c498176f64d3d9ac387597f74e85",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fcedc",
        "007fcefb"
      ]
    ],
    "bytes_sha256": "0580c9affcf1063bf603a16d4b861bc8dc2def0bcb7166577e00df731c8b43b0",
    "instruction_count": 8,
    "instruction_bytes": 32,
    "body_bytes": 32,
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

## 疑似コード / UTF-8 404 bytes

~~~c

void FUN_007fcedc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  
  *param_2 = &PTR_FUN_00c7e260;
  uVar1 = *(undefined8 *)(param_1 + 0x18);
  uVar3 = *(undefined8 *)(param_1 + 0x10);
  uVar2 = *(undefined8 *)(param_1 + 8);
  param_2[4] = *(undefined8 *)(param_1 + 0x20);
  param_2[3] = uVar1;
  param_2[2] = uVar3;
  param_2[1] = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fcedc"></a> `007fcedc` | `08 24 00 d0` | adrp x8,0xc7e000 | `FALL_THROUGH`
<a id="insn-007fcee0"></a> `007fcee0` | `08 81 09 91` | add x8,x8,#0x260 | `FALL_THROUGH`
<a id="insn-007fcee4"></a> `007fcee4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-007fcee8"></a> `007fcee8` | `00 80 c1 3c` | ldur q0,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-007fceec"></a> `007fceec` | `01 80 c0 3c` | ldur q1,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007fcef0"></a> `007fcef0` | `20 80 81 3c` | stur q0,[x1, #0x18] | `FALL_THROUGH`
<a id="insn-007fcef4"></a> `007fcef4` | `21 80 80 3c` | stur q1,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-007fcef8"></a> `007fcef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fcedc`](#insn-007fcedc) 範囲 `[['007fcedc', '007fcefb']]`

## 命令位置別の参照

- [`007fcee4`](#insn-007fcee4) → `00c7e260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fcee4`](#insn-007fcee4)

~~~json
{
  "source": "007fcee4",
  "target": "00c7e260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7e260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
