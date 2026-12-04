# 00bbfbc4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbf940`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbf940.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-b08339508019707ae8b934147f90fd69)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbfbc4",
  "name": "_ZNK8firebase9messaging8internal13MessageReader20ConsumeTokenReceivedEPKN3com6google8firebase9messaging3cpp23SerializedTokenReceivedE",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "29430a25c36fd7f9630b12267291c2f6b78cc1ec8e3cc5b0d133476f822dbf27",
  "source_text_sha256": "29430a25c36fd7f9630b12267291c2f6b78cc1ec8e3cc5b0d133476f822dbf27",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbfbc4",
        "00bbfc0f"
      ]
    ],
    "bytes_sha256": "4bead7c628b9cc9a1e3d5635f2d7bd43f08561318f8f2db5d6354ba83e7f3316",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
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

## 疑似コード / UTF-8 887 bytes

~~~c

void _ZNK8firebase9messaging8internal13MessageReader20ConsumeTokenReceivedEPKN3com6google8firebase9messaging3cpp23SerializedTokenReceivedE
               (long param_1,int *param_2)

{
  uint *puVar1;
  undefined1 *puVar2;
  ulong uVar3;
  long lVar4;
  
  if (*(ushort *)((long)param_2 - (long)*param_2) < 5) {
    lVar4 = 0;
  }
  else {
    uVar3 = (ulong)((ushort *)((long)param_2 - (long)*param_2))[2];
    lVar4 = 0;
    if (uVar3 != 0) {
      puVar1 = (uint *)((long)param_2 + uVar3);
      lVar4 = (long)puVar1 + (ulong)*puVar1;
    }
  }
  puVar2 = &DAT_002a63ce;
  if (lVar4 != 0) {
    puVar2 = (undefined1 *)(lVar4 + 4);
  }
                    /* WARNING: Could not recover jumptable at 0x00bbfc0c. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(param_1 + 0x10))(puVar2,*(undefined8 *)(param_1 + 0x18));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbfbc4"></a> `00bbfbc4` | `28 00 80 b9` | ldrsw x8,[x1] | `FALL_THROUGH`
<a id="insn-00bbfbc8"></a> `00bbfbc8` | `28 00 08 cb` | sub x8,x1,x8 | `FALL_THROUGH`
<a id="insn-00bbfbcc"></a> `00bbfbcc` | `09 01 40 79` | ldrh w9,[x8] | `FALL_THROUGH`
<a id="insn-00bbfbd0"></a> `00bbfbd0` | `3f 15 00 71` | cmp w9,#0x5 | `FALL_THROUGH`
<a id="insn-00bbfbd4"></a> `00bbfbd4` | `e3 00 00 54` | b.cc 0x00bbfbf0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfbd8"></a> `00bbfbd8` | `08 09 40 79` | ldrh w8,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00bbfbdc"></a> `00bbfbdc` | `c8 00 00 b4` | cbz x8,0x00bbfbf4 | `CONDITIONAL_JUMP`
<a id="insn-00bbfbe0"></a> `00bbfbe0` | `28 00 08 8b` | add x8,x1,x8 | `FALL_THROUGH`
<a id="insn-00bbfbe4"></a> `00bbfbe4` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00bbfbe8"></a> `00bbfbe8` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00bbfbec"></a> `00bbfbec` | `02 00 00 14` | b 0x00bbfbf4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfbf0"></a> `00bbfbf0` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00bbfbf4"></a> `00bbfbf4` | `02 04 41 a9` | ldp x2,x1,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfbf8"></a> `00bbfbf8` | `2a b7 ff f0` | adrp x10,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bbfbfc"></a> `00bbfbfc` | `09 11 00 91` | add x9,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bbfc00"></a> `00bbfc00` | `4a 39 0f 91` | add x10,x10,#0x3ce | `FALL_THROUGH`
<a id="insn-00bbfc04"></a> `00bbfc04` | `1f 01 00 f1` | cmp x8,#0x0 | `FALL_THROUGH`
<a id="insn-00bbfc08"></a> `00bbfc08` | `40 01 89 9a` | csel x0,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bbfc0c"></a> `00bbfc0c` | `40 00 1f d6` | br x2 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bbfbc4`](#insn-00bbfbc4) 範囲 `[['00bbfbc4', '00bbfbd7']]`
  - `CONDITIONAL_JUMP` [`00bbfbd4`](#insn-00bbfbd4) → [`00bbfbf0`](#insn-00bbfbf0)
  - `FALL_THROUGH` [`00bbfbd4`](#insn-00bbfbd4) → [`00bbfbd8`](#insn-00bbfbd8)
- ブロック [`00bbfbd8`](#insn-00bbfbd8) 範囲 `[['00bbfbd8', '00bbfbdf']]`
  - `CONDITIONAL_JUMP` [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfbf4`](#insn-00bbfbf4)
  - `FALL_THROUGH` [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfbe0`](#insn-00bbfbe0)
- ブロック [`00bbfbe0`](#insn-00bbfbe0) 範囲 `[['00bbfbe0', '00bbfbef']]`
  - `UNCONDITIONAL_JUMP` [`00bbfbec`](#insn-00bbfbec) → [`00bbfbf4`](#insn-00bbfbf4)
- ブロック [`00bbfbf0`](#insn-00bbfbf0) 範囲 `[['00bbfbf0', '00bbfbf3']]`
  - `FALL_THROUGH` [`00bbfbf0`](#insn-00bbfbf0) → [`00bbfbf4`](#insn-00bbfbf4)
- ブロック [`00bbfbf4`](#insn-00bbfbf4) 範囲 `[['00bbfbf4', '00bbfc0f']]`

## 命令位置別の参照

- [`00bbfbd4`](#insn-00bbfbd4) → [`00bbfbf0`](#insn-00bbfbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfbf4`](#insn-00bbfbf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbec`](#insn-00bbfbec) → [`00bbfbf4`](#insn-00bbfbf4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbfbd4`](#insn-00bbfbd4)

~~~json
{
  "source": "00bbfbd4",
  "target": "00bbfbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbdc`](#insn-00bbfbdc)

~~~json
{
  "source": "00bbfbdc",
  "target": "00bbfbf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbec`](#insn-00bbfbec)

~~~json
{
  "source": "00bbfbec",
  "target": "00bbfbf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
