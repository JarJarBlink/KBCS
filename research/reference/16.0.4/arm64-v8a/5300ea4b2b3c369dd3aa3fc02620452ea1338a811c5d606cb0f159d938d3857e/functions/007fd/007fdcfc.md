# 007fdcfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007fdbbc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fd/007fdbbc.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0041.md#compare-e25ba407060394563bd73c5ce754004c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fdcfc",
  "name": "FUN_007fdcfc",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b0f3b05a679ce9c96a2aa354624f5883404ea3e2c6a5d8b30ef65a1497a323d0",
  "source_text_sha256": "b0f3b05a679ce9c96a2aa354624f5883404ea3e2c6a5d8b30ef65a1497a323d0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fdcfc",
        "007fdd13"
      ]
    ],
    "bytes_sha256": "c21dcd3695fa28a353e608463e8db5831ac29be9e6d618613824052d76cb92d4",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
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

## 疑似コード / UTF-8 204 bytes

~~~c

void FUN_007fdcfc(long param_1,undefined8 *param_2)

{
  undefined4 uVar1;
  
  uVar1 = *(undefined4 *)(param_1 + 8);
  *param_2 = &PTR_FUN_00c7e9e0;
  *(undefined4 *)(param_2 + 1) = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fdcfc"></a> `007fdcfc` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007fdd00"></a> `007fdd00` | `09 24 00 b0` | adrp x9,0xc7e000 | `FALL_THROUGH`
<a id="insn-007fdd04"></a> `007fdd04` | `29 81 27 91` | add x9,x9,#0x9e0 | `FALL_THROUGH`
<a id="insn-007fdd08"></a> `007fdd08` | `29 00 00 f9` | str x9,[x1] | `FALL_THROUGH`
<a id="insn-007fdd0c"></a> `007fdd0c` | `28 08 00 b9` | str w8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-007fdd10"></a> `007fdd10` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fdcfc`](#insn-007fdcfc) 範囲 `[['007fdcfc', '007fdd13']]`

## 命令位置別の参照

- [`007fdd08`](#insn-007fdd08) → `00c7e9e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fdd08`](#insn-007fdd08)

~~~json
{
  "source": "007fdd08",
  "target": "00c7e9e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7e9e0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
