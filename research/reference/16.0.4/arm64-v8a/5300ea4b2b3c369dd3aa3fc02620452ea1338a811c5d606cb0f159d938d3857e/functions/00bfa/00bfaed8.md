# 00bfaed8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfac54`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfac54.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-aafa305759c8d9db51a16e05b4e8211c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaed8",
  "name": "_ZNSt6__ndk16futureIvED1Ev",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6694fa74b1e658a8702bce5ee0365a63b7dc6b00d4cea256226914a7b5bf7a53",
  "source_text_sha256": "6694fa74b1e658a8702bce5ee0365a63b7dc6b00d4cea256226914a7b5bf7a53",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaed8",
        "00bfaf2b"
      ]
    ],
    "bytes_sha256": "380be8a1cdf5cf1b92476151190406da9706903e4ceb17cfdbf3d6b58bf95d82",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c59810](../00c59/00c59810.md)

## 呼び出し先

- [00c55020](../00c55/00c55020.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 457 bytes

~~~c

void _ZNSt6__ndk16futureIvED1Ev(undefined8 *param_1)

{
  long lVar1;
  long *plVar2;
  
  plVar2 = (long *)*param_1;
  if ((plVar2 != (long *)0x0) && (lVar1 = FUN_00c55020(0xffffffffffffffff,plVar2 + 1), lVar1 == 0))
  {
                    /* WARNING: Could not recover jumptable at 0x00bfaf28. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    (**(code **)(*plVar2 + 0x10))(plVar2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfaed8"></a> `00bfaed8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaedc"></a> `00bfaedc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfaee0"></a> `00bfaee0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaee4"></a> `00bfaee4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfaee8"></a> `00bfaee8` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bfaeec"></a> `00bfaeec` | `b3 00 00 b4` | cbz x19,0x00bfaf00 | `CONDITIONAL_JUMP`
<a id="insn-00bfaef0"></a> `00bfaef0` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00bfaef4"></a> `00bfaef4` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00bfaef8"></a> `00bfaef8` | `4a 68 01 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaefc"></a> `00bfaefc` | `a0 00 00 b4` | cbz x0,0x00bfaf10 | `CONDITIONAL_JUMP`
<a id="insn-00bfaf00"></a> `00bfaf00` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf04"></a> `00bfaf04` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfaf08"></a> `00bfaf08` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaf0c"></a> `00bfaf0c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfaf10"></a> `00bfaf10` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfaf14"></a> `00bfaf14` | `10 09 40 f9` | ldr x16,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf18"></a> `00bfaf18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaf1c"></a> `00bfaf1c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf20"></a> `00bfaf20` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfaf24"></a> `00bfaf24` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaf28"></a> `00bfaf28` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfaed8`](#insn-00bfaed8) 範囲 `[['00bfaed8', '00bfaeef']]`
  - `CONDITIONAL_JUMP` [`00bfaeec`](#insn-00bfaeec) → [`00bfaf00`](#insn-00bfaf00)
  - `FALL_THROUGH` [`00bfaeec`](#insn-00bfaeec) → [`00bfaef0`](#insn-00bfaef0)
- ブロック [`00bfaef0`](#insn-00bfaef0) 範囲 `[['00bfaef0', '00bfaeff']]`
  - `CONDITIONAL_JUMP` [`00bfaefc`](#insn-00bfaefc) → [`00bfaf10`](#insn-00bfaf10)
  - `FALL_THROUGH` [`00bfaefc`](#insn-00bfaefc) → [`00bfaf00`](#insn-00bfaf00)
- ブロック [`00bfaf00`](#insn-00bfaf00) 範囲 `[['00bfaf00', '00bfaf0f']]`
- ブロック [`00bfaf10`](#insn-00bfaf10) 範囲 `[['00bfaf10', '00bfaf2b']]`

## 命令位置別の参照

- [`00bfaedc`](#insn-00bfaedc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaee0`](#insn-00bfaee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeec`](#insn-00bfaeec) → [`00bfaf00`](#insn-00bfaf00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaef8`](#insn-00bfaef8) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00bfaefc`](#insn-00bfaefc) → [`00bfaf10`](#insn-00bfaf10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf00`](#insn-00bfaf00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf04`](#insn-00bfaf04) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf1c`](#insn-00bfaf1c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf20`](#insn-00bfaf20) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaedc`](#insn-00bfaedc)

~~~json
{
  "source": "00bfaedc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaee0`](#insn-00bfaee0)

~~~json
{
  "source": "00bfaee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaeec`](#insn-00bfaeec)

~~~json
{
  "source": "00bfaeec",
  "target": "00bfaf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaef8`](#insn-00bfaef8)

~~~json
{
  "source": "00bfaef8",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaefc`](#insn-00bfaefc)

~~~json
{
  "source": "00bfaefc",
  "target": "00bfaf10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf00`](#insn-00bfaf00)

~~~json
{
  "source": "00bfaf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf04`](#insn-00bfaf04)

~~~json
{
  "source": "00bfaf04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf1c`](#insn-00bfaf1c)

~~~json
{
  "source": "00bfaf1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf20`](#insn-00bfaf20)

~~~json
{
  "source": "00bfaf20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
