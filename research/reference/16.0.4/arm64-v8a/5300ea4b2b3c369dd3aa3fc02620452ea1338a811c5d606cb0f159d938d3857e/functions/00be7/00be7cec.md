# 00be7cec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00be7a68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be7/00be7a68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-b9968d5274d9cbf22a9e510a51ab0cde)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be7cec",
  "name": "_ZNSt6__ndk16__sortIRNS_6__lessIxxEEPxEEvT0_S5_T_",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "692832a18111a731cdd9184d8dc9cc6a3966f24ad9c53d9f4194f9fc7d62282d",
  "source_text_sha256": "692832a18111a731cdd9184d8dc9cc6a3966f24ad9c53d9f4194f9fc7d62282d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be7cec",
        "00be7d0b"
      ]
    ],
    "bytes_sha256": "94826312a48c9ec8a7c2121a3f46bf227c9db47286c97cc5371c070349930627",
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

- [00be7d0c](../00be7/00be7d0c.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 96 bytes

~~~c

void _ZNSt6__ndk16__sortIRNS_6__lessIxxEEPxEEvT0_S5_T_(void)

{
  FUN_00be7d0c();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be7cec"></a> `00be7cec` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00be7cf0"></a> `00be7cf0` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00be7cf4"></a> `00be7cf4` | `c8 0f 80 52` | mov w8,#0x7e | `FALL_THROUGH`
<a id="insn-00be7cf8"></a> `00be7cf8` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00be7cfc"></a> `00be7cfc` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00be7d00"></a> `00be7d00` | `29 11 c0 da` | clz x9,x9 | `FALL_THROUGH`
<a id="insn-00be7d04"></a> `00be7d04` | `03 05 09 cb` | sub x3,x8,x9, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00be7d08"></a> `00be7d08` | `01 00 00 14` | b 0x00be7d0c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be7cec`](#insn-00be7cec) 範囲 `[['00be7cec', '00be7d0b']]`

## 命令位置別の参照

- [`00be7d08`](#insn-00be7d08) → [`00be7d0c`](00be7d0c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00be7d0c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be7d08`](#insn-00be7d08)

~~~json
{
  "source": "00be7d08",
  "target": "00be7d0c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
