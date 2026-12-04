# 00bfbcf4

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bfad00`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bfa/00bfad00.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0086.md#compare-7255158982946e1a46255efd89c0599c)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfbf78`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-a1436173e0b31e4b9db0b5a90179560e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbcf4",
  "name": "FUN_00bfbcf4",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1ddae8f30b35e3ece013e622ec985fc1e810df57a7212004764c90658b2f88c8",
  "source_text_sha256": "1ddae8f30b35e3ece013e622ec985fc1e810df57a7212004764c90658b2f88c8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bfbcf4",
        "00bfbd0b"
      ]
    ],
    "bytes_sha256": "1f8ddfe73c81b705be9ef7474ff78e0163e6ac35399534d13301d8fea07ff377",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfbb54](../00bfb/00bfbb54.md)

## 呼び出し先

- [0043bad8](../0043b/0043bad8.md)

## 関連文字列（未確認候補）

~~~text
"vector"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 119 bytes

~~~c

void FUN_00bfbcf4(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_0043bad8("vector");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbcf4"></a> `00bfbcf4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbcf8"></a> `00bfbcf8` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfbcfc"></a> `00bfbcfc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbd00"></a> `00bfbd00` | `e0 b5 ff b0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bfbd04"></a> `00bfbd04` | `00 6c 01 91` | add x0,x0,#0x5b | `FALL_THROUGH`
<a id="insn-00bfbd08"></a> `00bfbd08` | `74 ff e0 97` | bl 0x0043bad8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbcf4`](#insn-00bfbcf4) 範囲 `[['00bfbcf4', '00bfbd0b']]`

## 命令位置別の参照

- [`00bfbcf8`](#insn-00bfbcf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd04`](#insn-00bfbd04) → `002b805b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfbd08`](#insn-00bfbd08) → [`0043bad8`](../0043b/0043bad8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bad8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbcf8`](#insn-00bfbcf8)

~~~json
{
  "source": "00bfbcf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd04`](#insn-00bfbd04)

~~~json
{
  "source": "00bfbd04",
  "target": "002b805b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b805b",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "766563746f7200",
  "capture_start": "002b805b",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfbd08`](#insn-00bfbd08)

~~~json
{
  "source": "00bfbd08",
  "target": "0043bad8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
