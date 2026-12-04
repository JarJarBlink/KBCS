# 007fefec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007feeac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fe/007feeac.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0041.md#compare-2fdda9970bad9911f3acdac2a2948841)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fefec",
  "name": "FUN_007fefec",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3db2c6b31946b690a849b4d2b97910c40aca3747257f888f8be55a2a532c89e9",
  "source_text_sha256": "3db2c6b31946b690a849b4d2b97910c40aca3747257f888f8be55a2a532c89e9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fefec",
        "007ff02b"
      ]
    ],
    "bytes_sha256": "aae8c9f5f4e89dd9426306d7f3fe80f4a7d2b9e52e4fc8e641b5bdf58cbc4a86",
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

- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [008ba4e4](../008ba/008ba4e4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 363 bytes

~~~c

void FUN_007fefec(undefined8 param_1,undefined8 *param_2,int *param_3)

{
  undefined8 uVar1;
  undefined8 uVar2;
  
  if (*param_3 == 2) {
    uVar2 = *param_2;
    uVar1 = FUN_0047b064();
                    /* catch() { ... } // from try @ 007fef0c with catch @ 007ff00c */
    FUN_0047d144(uVar1,0xb,0);
    FUN_008ba4e4(uVar2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fefec"></a> `007fefec` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-007feff0"></a> `007feff0` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-007feff4"></a> `007feff4` | `a1 01 00 54` | b.ne 0x007ff028 | `CONDITIONAL_JUMP`
<a id="insn-007feff8"></a> `007feff8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-007feffc"></a> `007feffc` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007ff000"></a> `007ff000` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007ff004"></a> `007ff004` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-007ff008"></a> `007ff008` | `17 f0 f1 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-007ff00c"></a> `007ff00c` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-007ff010"></a> `007ff010` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-007ff014"></a> `007ff014` | `4c f8 f1 97` | bl 0x0047d144 | `UNCONDITIONAL_CALL`
<a id="insn-007ff018"></a> `007ff018` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ff01c"></a> `007ff01c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007ff020"></a> `007ff020` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007ff024"></a> `007ff024` | `30 ed 02 14` | b 0x008ba4e4 | `CALL_TERMINATOR`
<a id="insn-007ff028"></a> `007ff028` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fefec`](#insn-007fefec) 範囲 `[['007fefec', '007feff7']]`
  - `CONDITIONAL_JUMP` [`007feff4`](#insn-007feff4) → [`007ff028`](#insn-007ff028)
  - `FALL_THROUGH` [`007feff4`](#insn-007feff4) → [`007feff8`](#insn-007feff8)
- ブロック [`007feff8`](#insn-007feff8) 範囲 `[['007feff8', '007ff00b']]`
  - `FALL_THROUGH` [`007ff008`](#insn-007ff008) → [`007ff00c`](#insn-007ff00c)
- ブロック [`007ff00c`](#insn-007ff00c) 範囲 `[['007ff00c', '007ff027']]`
- ブロック [`007ff028`](#insn-007ff028) 範囲 `[['007ff028', '007ff02b']]`

## 命令位置別の参照

- [`007feff4`](#insn-007feff4) → [`007ff028`](#insn-007ff028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007feff8`](#insn-007feff8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007feffc`](#insn-007feffc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ff008`](#insn-007ff008) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`007ff014`](#insn-007ff014) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`007ff01c`](#insn-007ff01c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ff020`](#insn-007ff020) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ff024`](#insn-007ff024) → [`008ba4e4`](../008ba/008ba4e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba4e4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007feff4`](#insn-007feff4)

~~~json
{
  "source": "007feff4",
  "target": "007ff028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007feff8`](#insn-007feff8)

~~~json
{
  "source": "007feff8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007feffc`](#insn-007feffc)

~~~json
{
  "source": "007feffc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ff008`](#insn-007ff008)

~~~json
{
  "source": "007ff008",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ff014`](#insn-007ff014)

~~~json
{
  "source": "007ff014",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ff01c`](#insn-007ff01c)

~~~json
{
  "source": "007ff01c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ff020`](#insn-007ff020)

~~~json
{
  "source": "007ff020",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ff024`](#insn-007ff024)

~~~json
{
  "source": "007ff024",
  "target": "008ba4e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
