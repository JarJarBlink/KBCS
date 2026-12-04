# 00a3afec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a3ac84`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ac84.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0031.md#compare-9287680106b837a0fa2135a9a2ff3fed)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a3afec",
  "name": "FUN_00a3afec",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "db0ff1823fcd4fc2bdd2e1497710a4b0dbad8b065640221b3fd38f08e2bc7216",
  "source_text_sha256": "db0ff1823fcd4fc2bdd2e1497710a4b0dbad8b065640221b3fd38f08e2bc7216",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a3afec",
        "00a3b01f"
      ]
    ],
    "bytes_sha256": "d8cf46dd224133000b219d424e08febad511ca8f3031b6c329b0ddc9ffc556b1",
    "instruction_count": 13,
    "instruction_bytes": 52,
    "body_bytes": 52,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00a3b024](../00a3b/00a3b024.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 350 bytes

~~~c

void FUN_00a3afec(undefined8 *param_1)

{
                    /* try { // try from 00a3afec to 00b3b017 has its CatchHandler @ 00a3b478 */
  if ((*(byte *)(param_1 + 3) & 1) == 0) {
    FUN_00a3b024(*param_1,*(undefined8 *)param_1[2],*(undefined8 *)param_1[2],
                 *(undefined8 *)param_1[1],*(undefined8 *)param_1[1]);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a3afec"></a> `00a3afec` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00a3aff0"></a> `00a3aff0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a3aff4"></a> `00a3aff4` | `08 60 40 39` | ldrb w8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00a3aff8"></a> `00a3aff8` | `08 01 00 37` | tbnz w8,#0x0,0x00a3b018 | `CONDITIONAL_JUMP`
<a id="insn-00a3affc"></a> `00a3affc` | `09 a0 40 a9` | ldp x9,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00a3b000"></a> `00a3b000` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00a3b004"></a> `00a3b004` | `01 01 40 f9` | ldr x1,[x8] | `FALL_THROUGH`
<a id="insn-00a3b008"></a> `00a3b008` | `23 01 40 f9` | ldr x3,[x9] | `FALL_THROUGH`
<a id="insn-00a3b00c"></a> `00a3b00c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00a3b010"></a> `00a3b010` | `e4 03 03 aa` | mov x4,x3 | `FALL_THROUGH`
<a id="insn-00a3b014"></a> `00a3b014` | `04 00 00 94` | bl 0x00a3b024 | `UNCONDITIONAL_CALL`
<a id="insn-00a3b018"></a> `00a3b018` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00a3b01c"></a> `00a3b01c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a3afec`](#insn-00a3afec) 範囲 `[['00a3afec', '00a3affb']]`
  - `CONDITIONAL_JUMP` [`00a3aff8`](#insn-00a3aff8) → [`00a3b018`](#insn-00a3b018)
  - `FALL_THROUGH` [`00a3aff8`](#insn-00a3aff8) → [`00a3affc`](#insn-00a3affc)
- ブロック [`00a3affc`](#insn-00a3affc) 範囲 `[['00a3affc', '00a3b017']]`
  - `FALL_THROUGH` [`00a3b014`](#insn-00a3b014) → [`00a3b018`](#insn-00a3b018)
- ブロック [`00a3b018`](#insn-00a3b018) 範囲 `[['00a3b018', '00a3b01f']]`

## 命令位置別の参照

- [`00a3afec`](#insn-00a3afec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3aff8`](#insn-00a3aff8) → [`00a3b018`](#insn-00a3b018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3b014`](#insn-00a3b014) → [`00a3b024`](../00a3b/00a3b024.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a3b024` · 推定シンボル `None` · 推定型 `None`
- [`00a3b018`](#insn-00a3b018) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a3afec`](#insn-00a3afec)

~~~json
{
  "source": "00a3afec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3aff8`](#insn-00a3aff8)

~~~json
{
  "source": "00a3aff8",
  "target": "00a3b018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3b014`](#insn-00a3b014)

~~~json
{
  "source": "00a3b014",
  "target": "00a3b024",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a3b018`](#insn-00a3b018)

~~~json
{
  "source": "00a3b018",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
