# 00bcb2ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb068`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb068.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-0871108c3d9de1eacc22b2f9e8129c2a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcb2ec",
  "name": "FUN_00bcb2ec",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d6954bdb0056a6b9c6e6493db88e8d54f2923072e52ec8b4b019e4dbf5378cb5",
  "source_text_sha256": "d6954bdb0056a6b9c6e6493db88e8d54f2923072e52ec8b4b019e4dbf5378cb5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcb2ec",
        "00bcb347"
      ]
    ],
    "bytes_sha256": "cf835b61767528cb386c31ba4e387131e0bf1c0af25bc5d888d2cafc580f70af",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0057505c](../00575/0057505c.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c670](../00c5c/00c5c670.md)

## 関連文字列（未確認候補）

~~~text
"!util::CheckAndClearJniExceptions(env)"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 815 bytes

~~~c

void FUN_00bcb2ec(long param_1)

{
  long *plVar1;
  ulong uVar2;
  
                    /* try { // try from 00bcb2fc to 00ccb317 has its CatchHandler @ 00bcb518 */
  plVar1 = (long *)_ZN8firebase4util16GetJNIEnvFromAppEv();
  FUN_0057505c(plVar1,*(undefined8 *)(param_1 + 8),DAT_011279e8);
                    /* try { // try from 00bcb318 to 00ccb3a7 has its CatchHandler @ 00bcb248 */
  uVar2 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
  if ((uVar2 & 1) != 0) {
    _ZN8firebase9LogAssertEPKcz("!util::CheckAndClearJniExceptions(env)");
  }
                    /* WARNING: Could not recover jumptable at 0x00bcb344. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*plVar1 + 0xb0))(plVar1,*(undefined8 *)(param_1 + 8));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcb2ec"></a> `00bcb2ec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcb2f0"></a> `00bcb2f0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcb2f4"></a> `00bcb2f4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcb2f8"></a> `00bcb2f8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcb2fc"></a> `00bcb2fc` | `dd 44 02 94` | bl 0x00c5c670 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb300"></a> `00bcb300` | `e8 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcb304"></a> `00bcb304` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb308"></a> `00bcb308` | `02 f5 44 f9` | ldr x2,[x8, #0x9e8] | `FALL_THROUGH`
<a id="insn-00bcb30c"></a> `00bcb30c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcb310"></a> `00bcb310` | `53 a7 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bcb314"></a> `00bcb314` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcb318"></a> `00bcb318` | `de 43 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb31c"></a> `00bcb31c` | `80 00 00 36` | tbz w0,#0x0,0x00bcb32c | `CONDITIONAL_JUMP`
<a id="insn-00bcb320"></a> `00bcb320` | `a0 b6 ff d0` | adrp x0,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bcb324"></a> `00bcb324` | `00 6c 30 91` | add x0,x0,#0xc1b | `FALL_THROUGH`
<a id="insn-00bcb328"></a> `00bcb328` | `02 44 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb32c"></a> `00bcb32c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcb330"></a> `00bcb330` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb334"></a> `00bcb334` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcb338"></a> `00bcb338` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcb33c"></a> `00bcb33c` | `02 59 40 f9` | ldr x2,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bcb340"></a> `00bcb340` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcb344"></a> `00bcb344` | `40 00 1f d6` | br x2 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bcb2ec`](#insn-00bcb2ec) 範囲 `[['00bcb2ec', '00bcb2fb']]`
  - `FALL_THROUGH` [`00bcb2f8`](#insn-00bcb2f8) → [`00bcb2fc`](#insn-00bcb2fc)
- ブロック [`00bcb2fc`](#insn-00bcb2fc) 範囲 `[['00bcb2fc', '00bcb317']]`
  - `FALL_THROUGH` [`00bcb314`](#insn-00bcb314) → [`00bcb318`](#insn-00bcb318)
- ブロック [`00bcb318`](#insn-00bcb318) 範囲 `[['00bcb318', '00bcb31f']]`
  - `CONDITIONAL_JUMP` [`00bcb31c`](#insn-00bcb31c) → [`00bcb32c`](#insn-00bcb32c)
  - `FALL_THROUGH` [`00bcb31c`](#insn-00bcb31c) → [`00bcb320`](#insn-00bcb320)
- ブロック [`00bcb320`](#insn-00bcb320) 範囲 `[['00bcb320', '00bcb32b']]`
  - `FALL_THROUGH` [`00bcb328`](#insn-00bcb328) → [`00bcb32c`](#insn-00bcb32c)
- ブロック [`00bcb32c`](#insn-00bcb32c) 範囲 `[['00bcb32c', '00bcb347']]`

## 命令位置別の参照

- [`00bcb2ec`](#insn-00bcb2ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb2f0`](#insn-00bcb2f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb2fc`](#insn-00bcb2fc) → [`00c5c670`](../00c5c/00c5c670.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c670` · 推定シンボル `None` · 推定型 `None`
- [`00bcb308`](#insn-00bcb308) → `011279e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcb310`](#insn-00bcb310) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bcb318`](#insn-00bcb318) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bcb31c`](#insn-00bcb31c) → [`00bcb32c`](#insn-00bcb32c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb324`](#insn-00bcb324) → `002a1c1b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcb328`](#insn-00bcb328) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bcb334`](#insn-00bcb334) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcb2ec`](#insn-00bcb2ec)

~~~json
{
  "source": "00bcb2ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb2f0`](#insn-00bcb2f0)

~~~json
{
  "source": "00bcb2f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb2fc`](#insn-00bcb2fc)

~~~json
{
  "source": "00bcb2fc",
  "target": "00c5c670",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb308`](#insn-00bcb308)

~~~json
{
  "source": "00bcb308",
  "target": "011279e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011279e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcb310`](#insn-00bcb310)

~~~json
{
  "source": "00bcb310",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb318`](#insn-00bcb318)

~~~json
{
  "source": "00bcb318",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb31c`](#insn-00bcb31c)

~~~json
{
  "source": "00bcb31c",
  "target": "00bcb32c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb324`](#insn-00bcb324)

~~~json
{
  "source": "00bcb324",
  "target": "002a1c1b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1c1b",
  "offset": 0,
  "size": 39,
  "datatype": "string",
  "bytes": "217574696c3a3a436865636b416e64436c6561724a6e69457863657074696f6e",
  "capture_start": "002a1c1b",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcb328`](#insn-00bcb328)

~~~json
{
  "source": "00bcb328",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb334`](#insn-00bcb334)

~~~json
{
  "source": "00bcb334",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
