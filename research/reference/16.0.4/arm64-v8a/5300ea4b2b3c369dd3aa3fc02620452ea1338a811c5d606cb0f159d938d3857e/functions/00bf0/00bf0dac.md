# 00bf0dac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf0b28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0022.md#compare-a93363044b8a30db698d5f47403692cc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf0dac",
  "name": "_ZNSt13exception_ptrC1ERKS_",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0c431036ad943dba3ab1aab53497a136aa5790b3b4b08b6337ac1a307246cd09",
  "source_text_sha256": "0c431036ad943dba3ab1aab53497a136aa5790b3b4b08b6337ac1a307246cd09",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf0dac",
        "00bf0dc3"
      ]
    ],
    "bytes_sha256": "c6c3331234af8942c62212d164f2d99237a6af2bb7df859b49b5ee04c785160a",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c597e0](../00c59/00c597e0.md)

## 呼び出し先

- [00c5f250](../00c5f/00c5f250.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 199 bytes

~~~c

void _ZNSt13exception_ptrC1ERKS_(undefined8 *param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *param_2;
  *param_1 = uVar1;
  __cxa_increment_exception_refcount(uVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf0dac"></a> `00bf0dac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bf0db0"></a> `00bf0db0` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00bf0db4"></a> `00bf0db4` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00bf0db8"></a> `00bf0db8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bf0dbc"></a> `00bf0dbc` | `28 01 00 f9` | str x8,[x9] | `FALL_THROUGH`
<a id="insn-00bf0dc0"></a> `00bf0dc0` | `24 b9 01 14` | b 0x00c5f250 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf0dac`](#insn-00bf0dac) 範囲 `[['00bf0dac', '00bf0dc3']]`

## 命令位置別の参照

- [`00bf0dc0`](#insn-00bf0dc0) → [`00c5f250`](../00c5f/00c5f250.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f250` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf0dc0`](#insn-00bf0dc0)

~~~json
{
  "source": "00bf0dc0",
  "target": "00c5f250",
  "target_space": "ram",
  "resolution": "function"
}
~~~
