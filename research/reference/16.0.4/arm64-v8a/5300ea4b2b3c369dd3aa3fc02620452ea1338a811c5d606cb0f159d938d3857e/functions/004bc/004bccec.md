# 004bccec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004bccdc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bccdc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0006.md#compare-56c3e7fd5151c1350cfac39c138e449d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bccec",
  "name": "_ZNK5Botan8CBC_Mode18update_granularityEv",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "76f24c7cbcd62af4ec09681f545ee6d7abf47867ec726159413eb5eeb66f86a3",
  "source_text_sha256": "76f24c7cbcd62af4ec09681f545ee6d7abf47867ec726159413eb5eeb66f86a3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bccec",
        "004bcd33"
      ]
    ],
    "bytes_sha256": "7794b36744b12964adc11edc734178a4d72a9c80f0595556f3fa19d801d181eb",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 277 bytes

~~~c

long _ZNK5Botan8CBC_Mode18update_granularityEv(long param_1)

{
  long lVar1;
  long lVar2;
  long *plVar3;
  
  plVar3 = *(long **)(param_1 + 8);
  lVar1 = (**(code **)(*plVar3 + 0x38))(plVar3);
  lVar2 = (**(code **)(*plVar3 + 0x30))(plVar3);
  return lVar1 * lVar2 * 4;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bccec"></a> `004bccec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-004bccf0"></a> `004bccf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bccf4"></a> `004bccf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004bccf8"></a> `004bccf8` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004bccfc"></a> `004bccfc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-004bcd00"></a> `004bcd00` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bcd04"></a> `004bcd04` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-004bcd08"></a> `004bcd08` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004bcd0c"></a> `004bcd0c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-004bcd10"></a> `004bcd10` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-004bcd14"></a> `004bcd14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bcd18"></a> `004bcd18` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-004bcd1c"></a> `004bcd1c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004bcd20"></a> `004bcd20` | `88 7e 00 9b` | mul x8,x20,x0 | `FALL_THROUGH`
<a id="insn-004bcd24"></a> `004bcd24` | `00 f5 7e d3` | lsl x0,x8,#0x2 | `FALL_THROUGH`
<a id="insn-004bcd28"></a> `004bcd28` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bcd2c"></a> `004bcd2c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-004bcd30"></a> `004bcd30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004bccec`](#insn-004bccec) 範囲 `[['004bccec', '004bcd33']]`

## 命令位置別の参照

- [`004bccec`](#insn-004bccec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bccf0`](#insn-004bccf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd28`](#insn-004bcd28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd2c`](#insn-004bcd2c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bccec`](#insn-004bccec)

~~~json
{
  "source": "004bccec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bccf0`](#insn-004bccf0)

~~~json
{
  "source": "004bccf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd28`](#insn-004bcd28)

~~~json
{
  "source": "004bcd28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd2c`](#insn-004bcd2c)

~~~json
{
  "source": "004bcd2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
