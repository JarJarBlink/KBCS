# 00aefdfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0061.md#review-0de1a233f75605d0466d35ffdf3787b6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aefdfc",
  "name": "FUN_00aefdfc",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "582df858930a9ca583bc4095b37962c5be826d790f1fe31cec9e59ce4419beb4",
  "source_text_sha256": "582df858930a9ca583bc4095b37962c5be826d790f1fe31cec9e59ce4419beb4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aefdfc",
        "00aefe07"
      ]
    ],
    "bytes_sha256": "66fb1dcc441d8f5db900ad514a1a473a150e9a13feb191ce69626c9361b8dc5a",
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

## 疑似コード / UTF-8 121 bytes

~~~c

pointer_____offset_0x10___ * FUN_00aefdfc(void)

{
  return &PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c8f0e8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aefdfc"></a> `00aefdfc` | `00 0d 00 90` | adrp x0,0xc8f000 | `FALL_THROUGH`
<a id="insn-00aefe00"></a> `00aefe00` | `00 a0 03 91` | add x0,x0,#0xe8 | `FALL_THROUGH`
<a id="insn-00aefe04"></a> `00aefe04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aefdfc`](#insn-00aefdfc) 範囲 `[['00aefdfc', '00aefe07']]`

## 命令位置別の参照

- [`00aefe00`](#insn-00aefe00) → `00c8f0e8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aefe00`](#insn-00aefe00)

~~~json
{
  "source": "00aefe00",
  "target": "00c8f0e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8f0e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
