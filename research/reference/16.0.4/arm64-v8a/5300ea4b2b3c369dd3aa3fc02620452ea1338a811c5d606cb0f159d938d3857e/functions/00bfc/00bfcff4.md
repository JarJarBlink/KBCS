# 00bfcff4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfcd70`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcd70.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/reference_unresolved-0001.md#compare-18e7470bfa50c0be7ffc39e2c35bda08)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcff4",
  "name": "_ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE8in_availEv",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0433081850907ab9160dfdfb0b41ffcd2a5c213fd628c6b391b17947057cc218",
  "source_text_sha256": "0433081850907ab9160dfdfb0b41ffcd2a5c213fd628c6b391b17947057cc218",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcff4",
        "00bfd017"
      ]
    ],
    "bytes_sha256": "dd2ec22c9dc3b866fe2bde634e2ff493d8c08390b7bde8fed0df555cd79f8014",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 417 bytes

~~~c

long _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE8in_availEv(long *param_1)

{
  long lVar1;
  
  if ((ulong)param_1[3] < (ulong)param_1[4]) {
    return param_1[4] - param_1[3];
  }
                    /* WARNING: Could not recover jumptable at 0x00bfd014. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  lVar1 = (**(code **)(*param_1 + 0x38))();
  return lVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcff4"></a> `00bfcff4` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfcff8"></a> `00bfcff8` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfcffc"></a> `00bfcffc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfd000"></a> `00bfd000` | `62 00 00 54` | b.cs 0x00bfd00c | `CONDITIONAL_JUMP`
<a id="insn-00bfd004"></a> `00bfd004` | `20 01 08 cb` | sub x0,x9,x8 | `FALL_THROUGH`
<a id="insn-00bfd008"></a> `00bfd008` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd00c"></a> `00bfd00c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd010"></a> `00bfd010` | `10 1d 40 f9` | ldr x16,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bfd014"></a> `00bfd014` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfcff4`](#insn-00bfcff4) 範囲 `[['00bfcff4', '00bfd003']]`
  - `CONDITIONAL_JUMP` [`00bfd000`](#insn-00bfd000) → [`00bfd00c`](#insn-00bfd00c)
  - `FALL_THROUGH` [`00bfd000`](#insn-00bfd000) → [`00bfd004`](#insn-00bfd004)
- ブロック [`00bfd004`](#insn-00bfd004) 範囲 `[['00bfd004', '00bfd00b']]`
- ブロック [`00bfd00c`](#insn-00bfd00c) 範囲 `[['00bfd00c', '00bfd017']]`

## 命令位置別の参照

- [`00bfd000`](#insn-00bfd000) → [`00bfd00c`](#insn-00bfd00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd000`](#insn-00bfd000)

~~~json
{
  "source": "00bfd000",
  "target": "00bfd00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
