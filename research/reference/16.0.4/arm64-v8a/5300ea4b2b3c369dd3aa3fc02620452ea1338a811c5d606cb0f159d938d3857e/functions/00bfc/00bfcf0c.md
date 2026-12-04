# 00bfcf0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfcc88`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcc88.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-7f001d69d1703492cd775b9ce6d2dcb0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcf0c",
  "name": "_ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED1Ev",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eebb73402ce8b12602db51d2dc03ee6ba92fcc600b1b2ee16f4d4facaf3a093b",
  "source_text_sha256": "eebb73402ce8b12602db51d2dc03ee6ba92fcc600b1b2ee16f4d4facaf3a093b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcf0c",
        "00bfcf23"
      ]
    ],
    "bytes_sha256": "4417ac6cbfed9ee9c3c663ed579da22cf2c2854f390a1293666250bfb37b7612",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f680](../00c5f/00c5f680.md)

## 呼び出し先

- [00c595c0](../00c59/00c595c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 232 bytes

~~~c

void _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED1Ev(long *param_1)

{
  *param_1 = (long)(PTR__ZTVNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEE_00c9cb78 + 0x10);
  _ZNSt6__ndk16localeD1Ev(param_1 + 1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcf0c"></a> `00bfcf0c` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfcf10"></a> `00bfcf10` | `08 05 00 90` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfcf14"></a> `00bfcf14` | `08 bd 45 f9` | ldr x8,[x8, #0xb78] | `FALL_THROUGH`
<a id="insn-00bfcf18"></a> `00bfcf18` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfcf1c"></a> `00bfcf1c` | `08 84 00 f8` | str x8,[x0], #0x8 | `FALL_THROUGH`
<a id="insn-00bfcf20"></a> `00bfcf20` | `a8 71 01 14` | b 0x00c595c0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcf0c`](#insn-00bfcf0c) 範囲 `[['00bfcf0c', '00bfcf23']]`

## 命令位置別の参照

- [`00bfcf14`](#insn-00bfcf14) → `00c9cb78`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfcf1c`](#insn-00bfcf1c) → `00c91fe0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfcf20`](#insn-00bfcf20) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcf14`](#insn-00bfcf14)

~~~json
{
  "source": "00bfcf14",
  "target": "00c9cb78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cb78",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfcf1c`](#insn-00bfcf1c)

~~~json
{
  "source": "00bfcf1c",
  "target": "00c91fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91fe0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfcf20`](#insn-00bfcf20)

~~~json
{
  "source": "00bfcf20",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
