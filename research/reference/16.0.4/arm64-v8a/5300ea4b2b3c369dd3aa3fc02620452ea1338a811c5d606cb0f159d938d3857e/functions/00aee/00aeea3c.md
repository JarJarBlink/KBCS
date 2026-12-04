# 00aeea3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aee7b8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aee/00aee7b8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-0c9184fac6feded9b2944597840e14b2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeea3c",
  "name": "FUN_00aeea3c",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "97c17f8e032cf9d61142bf4a2f9ab8b195ba8c7f389661cf2d16116bc3d00289",
  "source_text_sha256": "97c17f8e032cf9d61142bf4a2f9ab8b195ba8c7f389661cf2d16116bc3d00289",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeea3c",
        "00aeea6f"
      ]
    ],
    "bytes_sha256": "b80c1ed4d520408b964f24b10bad9d206b07d2bcf3bf62b87cb48f9bd7da271f",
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

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 321 bytes

~~~c

void FUN_00aeea3c(long param_1)

{
  undefined8 *puVar1;
  undefined8 uVar2;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  uVar2 = *(undefined8 *)(param_1 + 8);
                    /* try { // try from 00aeea60 to 00beea6b has its CatchHandler @ 00aeede0 */
  *puVar1 = &PTR_FUN_00c8eea8;
  puVar1[1] = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aeea3c"></a> `00aeea3c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aeea40"></a> `00aeea40` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeea44"></a> `00aeea44` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aeea48"></a> `00aeea48` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aeea4c"></a> `00aeea4c` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00aeea50"></a> `00aeea50` | `dc a9 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aeea54"></a> `00aeea54` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aeea58"></a> `00aeea58` | `08 0d 00 90` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00aeea5c"></a> `00aeea5c` | `08 a1 3a 91` | add x8,x8,#0xea8 | `FALL_THROUGH`
<a id="insn-00aeea60"></a> `00aeea60` | `08 24 00 a9` | stp x8,x9,[x0] | `FALL_THROUGH`
<a id="insn-00aeea64"></a> `00aeea64` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeea68"></a> `00aeea68` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aeea6c"></a> `00aeea6c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeea3c`](#insn-00aeea3c) 範囲 `[['00aeea3c', '00aeea5f']]`
  - `FALL_THROUGH` [`00aeea5c`](#insn-00aeea5c) → [`00aeea60`](#insn-00aeea60)
- ブロック [`00aeea60`](#insn-00aeea60) 範囲 `[['00aeea60', '00aeea6f']]`

## 命令位置別の参照

- [`00aeea3c`](#insn-00aeea3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeea40`](#insn-00aeea40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeea50`](#insn-00aeea50) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00aeea60`](#insn-00aeea60) → `00c8eea8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00aeea64`](#insn-00aeea64) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeea68`](#insn-00aeea68) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeea3c`](#insn-00aeea3c)

~~~json
{
  "source": "00aeea3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeea40`](#insn-00aeea40)

~~~json
{
  "source": "00aeea40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeea50`](#insn-00aeea50)

~~~json
{
  "source": "00aeea50",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeea60`](#insn-00aeea60)

~~~json
{
  "source": "00aeea60",
  "target": "00c8eea8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8eea8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00aeea64`](#insn-00aeea64)

~~~json
{
  "source": "00aeea64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeea68`](#insn-00aeea68)

~~~json
{
  "source": "00aeea68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
