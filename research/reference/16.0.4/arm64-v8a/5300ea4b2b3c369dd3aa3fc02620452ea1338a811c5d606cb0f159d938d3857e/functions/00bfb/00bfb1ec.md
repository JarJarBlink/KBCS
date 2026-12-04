# 00bfb1ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfaf68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-5787133e737f8c9d6b0d417db71c9770)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfb1ec",
  "name": "_ZNSt6__ndk17promiseIvE13set_exceptionESt13exception_ptr",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7542b49a327e8038f86383542f99f5042b51b7e6ba7d9b93a55abe097a678d30",
  "source_text_sha256": "7542b49a327e8038f86383542f99f5042b51b7e6ba7d9b93a55abe097a678d30",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfb1ec",
        "00bfb237"
      ]
    ],
    "bytes_sha256": "784fa45f847612d7b02ba8f0fd57b1a0233abff7dd7a0a8c5b65798fc562b370",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0045aa44](../0045a/0045aa44.md)
- [00c59620](../00c59/00c59620.md)
- [00c59690](../00c59/00c59690.md)
- [00c597e0](../00c59/00c597e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 438 bytes

~~~c

void _ZNSt6__ndk17promiseIvE13set_exceptionESt13exception_ptr(long *param_1)

{
  long lVar1;
  undefined1 auStack_8 [8];
  
  lVar1 = *param_1;
  if (lVar1 != 0) {
    _ZNSt13exception_ptrC1ERKS_(auStack_8);
    _ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr(lVar1,auStack_8);
    _ZNSt13exception_ptrD1Ev(auStack_8);
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045aa44(3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfb1ec"></a> `00bfb1ec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfb1f0"></a> `00bfb1f0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfb1f4"></a> `00bfb1f4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfb1f8"></a> `00bfb1f8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfb1fc"></a> `00bfb1fc` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bfb200"></a> `00bfb200` | `93 01 00 b4` | cbz x19,0x00bfb230 | `CONDITIONAL_JUMP`
<a id="insn-00bfb204"></a> `00bfb204` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfb208"></a> `00bfb208` | `76 79 01 94` | bl 0x00c597e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb20c"></a> `00bfb20c` | `a1 63 00 91` | add x1,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfb210"></a> `00bfb210` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb214"></a> `00bfb214` | `1f 79 01 94` | bl 0x00c59690 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb218"></a> `00bfb218` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfb21c"></a> `00bfb21c` | `01 79 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb220"></a> `00bfb220` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfb224"></a> `00bfb224` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfb228"></a> `00bfb228` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfb22c"></a> `00bfb22c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfb230"></a> `00bfb230` | `60 00 80 52` | mov w0,#0x3 | `FALL_THROUGH`
<a id="insn-00bfb234"></a> `00bfb234` | `04 7e e1 97` | bl 0x0045aa44 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfb1ec`](#insn-00bfb1ec) 範囲 `[['00bfb1ec', '00bfb203']]`
  - `CONDITIONAL_JUMP` [`00bfb200`](#insn-00bfb200) → [`00bfb230`](#insn-00bfb230)
  - `FALL_THROUGH` [`00bfb200`](#insn-00bfb200) → [`00bfb204`](#insn-00bfb204)
- ブロック [`00bfb204`](#insn-00bfb204) 範囲 `[['00bfb204', '00bfb22f']]`
- ブロック [`00bfb230`](#insn-00bfb230) 範囲 `[['00bfb230', '00bfb237']]`

## 命令位置別の参照

- [`00bfb1f0`](#insn-00bfb1f0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb1f4`](#insn-00bfb1f4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb200`](#insn-00bfb200) → [`00bfb230`](#insn-00bfb230) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb208`](#insn-00bfb208) → [`00c597e0`](../00c59/00c597e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfb214`](#insn-00bfb214) → [`00c59690`](../00c59/00c59690.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59690` · 推定シンボル `None` · 推定型 `None`
- [`00bfb21c`](#insn-00bfb21c) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bfb220`](#insn-00bfb220) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb224`](#insn-00bfb224) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb234`](#insn-00bfb234) → [`0045aa44`](../0045a/0045aa44.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045aa44` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfb1f0`](#insn-00bfb1f0)

~~~json
{
  "source": "00bfb1f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb1f4`](#insn-00bfb1f4)

~~~json
{
  "source": "00bfb1f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb200`](#insn-00bfb200)

~~~json
{
  "source": "00bfb200",
  "target": "00bfb230",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb208`](#insn-00bfb208)

~~~json
{
  "source": "00bfb208",
  "target": "00c597e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb214`](#insn-00bfb214)

~~~json
{
  "source": "00bfb214",
  "target": "00c59690",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb21c`](#insn-00bfb21c)

~~~json
{
  "source": "00bfb21c",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb220`](#insn-00bfb220)

~~~json
{
  "source": "00bfb220",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb224`](#insn-00bfb224)

~~~json
{
  "source": "00bfb224",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb234`](#insn-00bfb234)

~~~json
{
  "source": "00bfb234",
  "target": "0045aa44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
