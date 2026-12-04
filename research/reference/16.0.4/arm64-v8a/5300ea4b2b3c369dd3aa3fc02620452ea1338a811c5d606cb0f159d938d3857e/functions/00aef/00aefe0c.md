# 00aefe0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aefb88`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aef/00aefb88.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0066.md#compare-ed2d6c45bc84a67f431d7b49716a5c74)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aefe0c",
  "name": "FUN_00aefe0c",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "58647be7e7ccfbdccf72191a0fb1f0279c89a735b9d307685af5955a83cb4ec4",
  "source_text_sha256": "58647be7e7ccfbdccf72191a0fb1f0279c89a735b9d307685af5955a83cb4ec4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aefe0c",
        "00aefe2f"
      ]
    ],
    "bytes_sha256": "b510cbcc4f3bafc741bb4ae177f821fcdae668bfcf228df9c71b1a9d057dd0d9",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 329 bytes

~~~c

void FUN_00aefe0c(void)

{
  undefined8 *puVar1;
  
                    /* try { // try from 00aefe18 to 00befe23 has its CatchHandler @ 00aeffc0 */
  puVar1 = (undefined8 *)_Znwm(0x10);
                    /* try { // try from 00aefe24 to 00beffbb has its CatchHandler @ 00aefcd8 */
  *puVar1 = &PTR_FUN_00c8f108;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aefe0c"></a> `00aefe0c` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00aefe10"></a> `00aefe10` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aefe14"></a> `00aefe14` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00aefe18"></a> `00aefe18` | `ea a4 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aefe1c"></a> `00aefe1c` | `08 0d 00 90` | adrp x8,0xc8f000 | `FALL_THROUGH`
<a id="insn-00aefe20"></a> `00aefe20` | `08 21 04 91` | add x8,x8,#0x108 | `FALL_THROUGH`
<a id="insn-00aefe24"></a> `00aefe24` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00aefe28"></a> `00aefe28` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00aefe2c"></a> `00aefe2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aefe0c`](#insn-00aefe0c) 範囲 `[['00aefe0c', '00aefe17']]`
  - `FALL_THROUGH` [`00aefe14`](#insn-00aefe14) → [`00aefe18`](#insn-00aefe18)
- ブロック [`00aefe18`](#insn-00aefe18) 範囲 `[['00aefe18', '00aefe23']]`
  - `FALL_THROUGH` [`00aefe20`](#insn-00aefe20) → [`00aefe24`](#insn-00aefe24)
- ブロック [`00aefe24`](#insn-00aefe24) 範囲 `[['00aefe24', '00aefe2f']]`

## 命令位置別の参照

- [`00aefe0c`](#insn-00aefe0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefe18`](#insn-00aefe18) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aefe24`](#insn-00aefe24) → `00c8f108`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00aefe28`](#insn-00aefe28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aefe0c`](#insn-00aefe0c)

~~~json
{
  "source": "00aefe0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefe18`](#insn-00aefe18)

~~~json
{
  "source": "00aefe18",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefe24`](#insn-00aefe24)

~~~json
{
  "source": "00aefe24",
  "target": "00c8f108",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8f108",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00aefe28`](#insn-00aefe28)

~~~json
{
  "source": "00aefe28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
