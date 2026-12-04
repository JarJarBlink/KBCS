# 00b3bfec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b3bd68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3b/00b3bd68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0070.md#compare-962fd7a60c8b3786c313e25e910035c3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b3bfec",
  "name": "Java_jp_co_ponos_battlecats_TapjoyImplementation_onTapjoyPlacementContentReady",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "037faff5beb02ec56e70baa83a2297536f3fa83e2998955e4d0b54ca00f5cc3e",
  "source_text_sha256": "037faff5beb02ec56e70baa83a2297536f3fa83e2998955e4d0b54ca00f5cc3e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b3bfec",
        "00b3c07b"
      ],
      [
        "00b3c0a8",
        "00b3c0ab"
      ]
    ],
    "bytes_sha256": "308873954d6b84c76459c762bb47b040d9d830f9e701a8c49310a767a92501b4",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00589cc4](../00589/00589cc4.md)
- [00b3cb34](../00b3c/00b3cb34.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 987 bytes

~~~c

void Java_jp_co_ponos_battlecats_TapjoyImplementation_onTapjoyPlacementContentReady
               (undefined8 param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  undefined8 *puVar2;
  long *plVar3;
  byte local_40 [16];
  void *local_30;
  long local_28;
  
  lVar1 = tpidr_el0;
  local_28 = *(long *)(lVar1 + 0x28);
  FUN_00589cc4(local_40,param_1,param_3);
  puVar2 = (undefined8 *)FUN_00b3cb34(&DAT_01126538,local_40);
                    /* try { // try from 00b3c034 to 00c3c037 has its CatchHandler @ 00b3c430 */
  if ((puVar2 != &DAT_01126540) && (plVar3 = (long *)puVar2[0x18], plVar3 != (long *)0x0)) {
    (**(code **)(*plVar3 + 0x30))(plVar3,local_40);
  }
  if ((local_40[0] & 1) != 0) {
    _ZdlPv(local_30);
  }
  if (*(long *)(lVar1 + 0x28) == local_28) {
                    /* try { // try from 00b3c078 to 00c3c07b has its CatchHandler @ 00b3c42c */
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b3bfec"></a> `00b3bfec` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00b3bff0"></a> `00b3bff0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3bff4"></a> `00b3bff4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3bff8"></a> `00b3bff8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b3bffc"></a> `00b3bffc` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b3c000"></a> `00b3c000` | `e1 03 02 aa` | mov x1,x2 | `FALL_THROUGH`
<a id="insn-00b3c004"></a> `00b3c004` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00b3c008"></a> `00b3c008` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3c00c"></a> `00b3c00c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00b3c010"></a> `00b3c010` | `2d 37 e9 97` | bl 0x00589cc4 | `UNCONDITIONAL_CALL`
<a id="insn-00b3c014"></a> `00b3c014` | `40 2f 00 d0` | adrp x0,0x1126000 | `FALL_THROUGH`
<a id="insn-00b3c018"></a> `00b3c018` | `00 e0 14 91` | add x0,x0,#0x538 | `FALL_THROUGH`
<a id="insn-00b3c01c"></a> `00b3c01c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00b3c020"></a> `00b3c020` | `c5 02 00 94` | bl 0x00b3cb34 | `UNCONDITIONAL_CALL`
<a id="insn-00b3c024"></a> `00b3c024` | `48 2f 00 d0` | adrp x8,0x1126000 | `FALL_THROUGH`
<a id="insn-00b3c028"></a> `00b3c028` | `08 01 15 91` | add x8,x8,#0x540 | `FALL_THROUGH`
<a id="insn-00b3c02c"></a> `00b3c02c` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00b3c030"></a> `00b3c030` | `e0 00 00 54` | b.eq 0x00b3c04c | `CONDITIONAL_JUMP`
<a id="insn-00b3c034"></a> `00b3c034` | `00 60 40 f9` | ldr x0,[x0, #0xc0] | `FALL_THROUGH`
<a id="insn-00b3c038"></a> `00b3c038` | `a0 00 00 b4` | cbz x0,0x00b3c04c | `CONDITIONAL_JUMP`
<a id="insn-00b3c03c"></a> `00b3c03c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b3c040"></a> `00b3c040` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00b3c044"></a> `00b3c044` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00b3c048"></a> `00b3c048` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3c04c"></a> `00b3c04c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b3c050"></a> `00b3c050` | `68 00 00 36` | tbz w8,#0x0,0x00b3c05c | `CONDITIONAL_JUMP`
<a id="insn-00b3c054"></a> `00b3c054` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3c058"></a> `00b3c058` | `62 74 04 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3c05c"></a> `00b3c05c` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00b3c060"></a> `00b3c060` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3c064"></a> `00b3c064` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b3c068"></a> `00b3c068` | `01 02 00 54` | b.ne 0x00b3c0a8 | `CONDITIONAL_JUMP`
<a id="insn-00b3c06c"></a> `00b3c06c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3c070"></a> `00b3c070` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3c074"></a> `00b3c074` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00b3c078"></a> `00b3c078` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b3c0a8"></a> `00b3c0a8` | `5a 74 04 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b3bfec`](#insn-00b3bfec) 範囲 `[['00b3bfec', '00b3c033']]`
  - `CONDITIONAL_JUMP` [`00b3c030`](#insn-00b3c030) → [`00b3c04c`](#insn-00b3c04c)
  - `FALL_THROUGH` [`00b3c030`](#insn-00b3c030) → [`00b3c034`](#insn-00b3c034)
- ブロック [`00b3c034`](#insn-00b3c034) 範囲 `[['00b3c034', '00b3c03b']]`
  - `CONDITIONAL_JUMP` [`00b3c038`](#insn-00b3c038) → [`00b3c04c`](#insn-00b3c04c)
  - `FALL_THROUGH` [`00b3c038`](#insn-00b3c038) → [`00b3c03c`](#insn-00b3c03c)
- ブロック [`00b3c03c`](#insn-00b3c03c) 範囲 `[['00b3c03c', '00b3c04b']]`
  - `FALL_THROUGH` [`00b3c048`](#insn-00b3c048) → [`00b3c04c`](#insn-00b3c04c)
- ブロック [`00b3c04c`](#insn-00b3c04c) 範囲 `[['00b3c04c', '00b3c053']]`
  - `CONDITIONAL_JUMP` [`00b3c050`](#insn-00b3c050) → [`00b3c05c`](#insn-00b3c05c)
  - `FALL_THROUGH` [`00b3c050`](#insn-00b3c050) → [`00b3c054`](#insn-00b3c054)
- ブロック [`00b3c054`](#insn-00b3c054) 範囲 `[['00b3c054', '00b3c05b']]`
  - `FALL_THROUGH` [`00b3c058`](#insn-00b3c058) → [`00b3c05c`](#insn-00b3c05c)
- ブロック [`00b3c05c`](#insn-00b3c05c) 範囲 `[['00b3c05c', '00b3c06b']]`
  - `CONDITIONAL_JUMP` [`00b3c068`](#insn-00b3c068) → [`00b3c0a8`](#insn-00b3c0a8)
  - `FALL_THROUGH` [`00b3c068`](#insn-00b3c068) → [`00b3c06c`](#insn-00b3c06c)
- ブロック [`00b3c06c`](#insn-00b3c06c) 範囲 `[['00b3c06c', '00b3c077']]`
  - `FALL_THROUGH` [`00b3c074`](#insn-00b3c074) → [`00b3c078`](#insn-00b3c078)
- ブロック [`00b3c078`](#insn-00b3c078) 範囲 `[['00b3c078', '00b3c07b']]`
- ブロック [`00b3c0a8`](#insn-00b3c0a8) 範囲 `[['00b3c0a8', '00b3c0ab']]`

## 命令位置別の参照

- [`00b3bff0`](#insn-00b3bff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3bff4`](#insn-00b3bff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c008`](#insn-00b3c008) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c010`](#insn-00b3c010) → [`00589cc4`](../00589/00589cc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589cc4` · 推定シンボル `None` · 推定型 `None`
- [`00b3c018`](#insn-00b3c018) → `01126538`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b3c020`](#insn-00b3c020) → [`00b3cb34`](../00b3c/00b3cb34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3cb34` · 推定シンボル `None` · 推定型 `None`
- [`00b3c030`](#insn-00b3c030) → [`00b3c04c`](#insn-00b3c04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c038`](#insn-00b3c038) → [`00b3c04c`](#insn-00b3c04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c04c`](#insn-00b3c04c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c050`](#insn-00b3c050) → [`00b3c05c`](#insn-00b3c05c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c054`](#insn-00b3c054) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c058`](#insn-00b3c058) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b3c060`](#insn-00b3c060) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c068`](#insn-00b3c068) → [`00b3c0a8`](#insn-00b3c0a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c06c`](#insn-00b3c06c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c070`](#insn-00b3c070) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3c0a8`](#insn-00b3c0a8) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b3bff0`](#insn-00b3bff0)

~~~json
{
  "source": "00b3bff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3bff4`](#insn-00b3bff4)

~~~json
{
  "source": "00b3bff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c008`](#insn-00b3c008)

~~~json
{
  "source": "00b3c008",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c010`](#insn-00b3c010)

~~~json
{
  "source": "00b3c010",
  "target": "00589cc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3c018`](#insn-00b3c018)

~~~json
{
  "source": "00b3c018",
  "target": "01126538",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126538",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b3c020`](#insn-00b3c020)

~~~json
{
  "source": "00b3c020",
  "target": "00b3cb34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3c030`](#insn-00b3c030)

~~~json
{
  "source": "00b3c030",
  "target": "00b3c04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c038`](#insn-00b3c038)

~~~json
{
  "source": "00b3c038",
  "target": "00b3c04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c04c`](#insn-00b3c04c)

~~~json
{
  "source": "00b3c04c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c050`](#insn-00b3c050)

~~~json
{
  "source": "00b3c050",
  "target": "00b3c05c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c054`](#insn-00b3c054)

~~~json
{
  "source": "00b3c054",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c058`](#insn-00b3c058)

~~~json
{
  "source": "00b3c058",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3c060`](#insn-00b3c060)

~~~json
{
  "source": "00b3c060",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c068`](#insn-00b3c068)

~~~json
{
  "source": "00b3c068",
  "target": "00b3c0a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c06c`](#insn-00b3c06c)

~~~json
{
  "source": "00b3c06c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c070`](#insn-00b3c070)

~~~json
{
  "source": "00b3c070",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3c0a8`](#insn-00b3c0a8)

~~~json
{
  "source": "00b3c0a8",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
