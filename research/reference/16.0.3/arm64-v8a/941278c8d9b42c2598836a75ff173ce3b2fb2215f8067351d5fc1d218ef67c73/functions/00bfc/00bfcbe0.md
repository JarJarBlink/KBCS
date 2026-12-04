# 00bfcbe0

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bfbbec`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bfb/00bfbbec.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/inspection-0038.md#compare-81f8c58ae8e46beb16079a078d600e9d)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfce64`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce64.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-84fd2464e0c3e9bed095ab99d11b2a3a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcbe0",
  "name": "_ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED0Ev",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "67bfe29a72f6e96397eba1abfdf93da23d29996393dc0d5b352ad13be166092b",
  "source_text_sha256": "67bfe29a72f6e96397eba1abfdf93da23d29996393dc0d5b352ad13be166092b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bfcbe0",
        "00bfcc0b"
      ]
    ],
    "bytes_sha256": "c610fcd1dd0ae7226196f504bc1a5a9b62ac8c6a37d332900ad9aab179c9c90d",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c58f50](../00c58/00c58f50.md)
- [00c5f3e0](../00c5f/00c5f3e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 161 bytes

~~~c

void _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED0Ev(void *param_1)

{
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev();
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcbe0"></a> `00bfcbe0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfcbe4"></a> `00bfcbe4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfcbe8"></a> `00bfcbe8` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcbec"></a> `00bfcbec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfcbf0"></a> `00bfcbf0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfcbf4"></a> `00bfcbf4` | `fb 89 01 94` | bl 0x00c5f3e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcbf8"></a> `00bfcbf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfcbfc"></a> `00bfcbfc` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcc00"></a> `00bfcc00` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfcc04"></a> `00bfcc04` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfcc08"></a> `00bfcc08` | `d2 70 01 14` | b 0x00c58f50 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcbe0`](#insn-00bfcbe0) 範囲 `[['00bfcbe0', '00bfcc0b']]`

## 命令位置別の参照

- [`00bfcbe4`](#insn-00bfcbe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbe8`](#insn-00bfcbe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbf4`](#insn-00bfcbf4) → [`00c5f3e0`](../00c5f/00c5f3e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f3e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbfc`](#insn-00bfcbfc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc00`](#insn-00bfcc00) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc08`](#insn-00bfcc08) → [`00c58f50`](../00c58/00c58f50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58f50` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcbe4`](#insn-00bfcbe4)

~~~json
{
  "source": "00bfcbe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbe8`](#insn-00bfcbe8)

~~~json
{
  "source": "00bfcbe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbf4`](#insn-00bfcbf4)

~~~json
{
  "source": "00bfcbf4",
  "target": "00c5f3e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcbfc`](#insn-00bfcbfc)

~~~json
{
  "source": "00bfcbfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc00`](#insn-00bfcc00)

~~~json
{
  "source": "00bfcc00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc08`](#insn-00bfcc08)

~~~json
{
  "source": "00bfcc08",
  "target": "00c58f50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
