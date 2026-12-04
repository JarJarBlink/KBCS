# 00bdec0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bde988`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde988.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-866bfa9d254c3bcd2f13f2f9efc55923)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdec0c",
  "name": "_ZN8firebase4auth8metadata8GetClassEv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4d329e98537d59d38272dff86c67e3dd2a2aaeb2c9e2097c88f7450a78771f45",
  "source_text_sha256": "4d329e98537d59d38272dff86c67e3dd2a2aaeb2c9e2097c88f7450a78771f45",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdec0c",
        "00bdec17"
      ]
    ],
    "bytes_sha256": "9b77e2d8d0884eebf44a3b057fd8992e55cf27a86ef27494805c633ce46c15ab",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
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

## 疑似コード / UTF-8 85 bytes

~~~c

undefined8 _ZN8firebase4auth8metadata8GetClassEv(void)

{
  return DAT_01128140;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdec0c"></a> `00bdec0c` | `48 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdec10"></a> `00bdec10` | `00 a1 40 f9` | ldr x0,[x8, #0x140] | `FALL_THROUGH`
<a id="insn-00bdec14"></a> `00bdec14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdec0c`](#insn-00bdec0c) 範囲 `[['00bdec0c', '00bdec17']]`

## 命令位置別の参照

- [`00bdec10`](#insn-00bdec10) → `01128140`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdec10`](#insn-00bdec10)

~~~json
{
  "source": "00bdec10",
  "target": "01128140",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128140",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
