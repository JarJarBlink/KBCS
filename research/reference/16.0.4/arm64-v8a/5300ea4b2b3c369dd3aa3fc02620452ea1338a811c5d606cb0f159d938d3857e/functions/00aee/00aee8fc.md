# 00aee8fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aee678`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aee/00aee678.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-76abd8245397b4f416f603692fc3ce73)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aee8fc",
  "name": "FUN_00aee8fc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "185835f27aaba2ebc813b6e9d346e2fd71fa8fd6de6b8254cfd6326c835e9e7f",
  "source_text_sha256": "185835f27aaba2ebc813b6e9d346e2fd71fa8fd6de6b8254cfd6326c835e9e7f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aee8fc",
        "00aee93b"
      ]
    ],
    "bytes_sha256": "89a4e180a04d6e37ccb0478eccba303ba533b7e5ba620c68fb789ee4658449cc",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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

## 疑似コード / UTF-8 825 bytes

~~~c

void FUN_00aee8fc(long param_1)

{
  undefined8 *puVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  
  puVar1 = (undefined8 *)_Znwm(0x20);
  uVar4 = *(undefined8 *)(param_1 + 0x10);
  uVar3 = *(undefined8 *)(param_1 + 8);
  uVar2 = *(undefined8 *)(param_1 + 0x18);
                    /* try { // try from 00aee920 to 00bee963 has its CatchHandler @ 00aee920
                       catch() { ... } // from try @ 00aee920 with catch @ 00aee920
                       catch() { ... } // from try @ 00aee9e8 with catch @ 00aee920
                       catch() { ... } // from try @ 00aeec94 with catch @ 00aee920
                       catch() { ... } // from try @ 00aeedd4 with catch @ 00aee920 */
  *puVar1 = &PTR_FUN_00c8ee28;
  puVar1[2] = uVar4;
  puVar1[1] = uVar3;
  puVar1[3] = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aee8fc"></a> `00aee8fc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aee900"></a> `00aee900` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aee904"></a> `00aee904` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aee908"></a> `00aee908` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aee90c"></a> `00aee90c` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00aee910"></a> `00aee910` | `2c aa 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aee914"></a> `00aee914` | `60 82 c0 3c` | ldur q0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aee918"></a> `00aee918` | `69 0e 40 f9` | ldr x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00aee91c"></a> `00aee91c` | `08 0d 00 90` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00aee920"></a> `00aee920` | `08 a1 38 91` | add x8,x8,#0xe28 | `FALL_THROUGH`
<a id="insn-00aee924"></a> `00aee924` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00aee928"></a> `00aee928` | `00 80 80 3c` | stur q0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00aee92c"></a> `00aee92c` | `09 0c 00 f9` | str x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00aee930"></a> `00aee930` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aee934"></a> `00aee934` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aee938"></a> `00aee938` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aee8fc`](#insn-00aee8fc) 範囲 `[['00aee8fc', '00aee91f']]`
  - `FALL_THROUGH` [`00aee91c`](#insn-00aee91c) → [`00aee920`](#insn-00aee920)
- ブロック [`00aee920`](#insn-00aee920) 範囲 `[['00aee920', '00aee93b']]`

## 命令位置別の参照

- [`00aee8fc`](#insn-00aee8fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aee900`](#insn-00aee900) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aee910`](#insn-00aee910) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aee924`](#insn-00aee924) → `00c8ee28`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00aee930`](#insn-00aee930) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aee934`](#insn-00aee934) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aee8fc`](#insn-00aee8fc)

~~~json
{
  "source": "00aee8fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aee900`](#insn-00aee900)

~~~json
{
  "source": "00aee900",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aee910`](#insn-00aee910)

~~~json
{
  "source": "00aee910",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aee924`](#insn-00aee924)

~~~json
{
  "source": "00aee924",
  "target": "00c8ee28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ee28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00aee930`](#insn-00aee930)

~~~json
{
  "source": "00aee930",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aee934`](#insn-00aee934)

~~~json
{
  "source": "00aee934",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
