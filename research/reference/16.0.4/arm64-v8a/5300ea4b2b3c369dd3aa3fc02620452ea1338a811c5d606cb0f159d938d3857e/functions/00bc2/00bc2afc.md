# 00bc2afc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc2878`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2878.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-f2e972a97fa02aa1f484db4678b807bb)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc2afc",
  "name": "_ZN8firebase13remote_config12RemoteConfigD1Ev",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f81c8a497aa081c9825d48514d7234ce8835b9941ecc36a36339ae6c48a9e279",
  "source_text_sha256": "f81c8a497aa081c9825d48514d7234ce8835b9941ecc36a36339ae6c48a9e279",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc2afc",
        "00bc2b0f"
      ]
    ],
    "bytes_sha256": "7e52cbf6c502b386931e55133321c8152ba07089beddec14854fc44ef8511d65",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5e9e0](../00c5e/00c5e9e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 139 bytes

~~~c

void _ZN8firebase13remote_config12RemoteConfigD1Ev(void)

{
  _ZN8firebase13remote_config12RemoteConfig14DeleteInternalEv();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc2afc"></a> `00bc2afc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bc2b00"></a> `00bc2b00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bc2b04"></a> `00bc2b04` | `b7 6f 02 94` | bl 0x00c5e9e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc2b08"></a> `00bc2b08` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bc2b0c"></a> `00bc2b0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc2afc`](#insn-00bc2afc) 範囲 `[['00bc2afc', '00bc2b0f']]`

## 命令位置別の参照

- [`00bc2afc`](#insn-00bc2afc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2b04`](#insn-00bc2b04) → [`00c5e9e0`](../00c5e/00c5e9e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e9e0` · 推定シンボル `None` · 推定型 `None`
- [`00bc2b08`](#insn-00bc2b08) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc2afc`](#insn-00bc2afc)

~~~json
{
  "source": "00bc2afc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2b04`](#insn-00bc2b04)

~~~json
{
  "source": "00bc2b04",
  "target": "00c5e9e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2b08`](#insn-00bc2b08)

~~~json
{
  "source": "00bc2b08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
