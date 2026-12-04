# 00acbfb0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acbd2c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acb/00acbd2c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-d2a1f9815ccc728996a854cbae1b02b8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acbfb0",
  "name": "FUN_00acbfb0",
  "size": 228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "69238f75f0fac497c7583c89373609d37487312441a8a58ff4d013280ae0f1fe",
  "source_text_sha256": "69238f75f0fac497c7583c89373609d37487312441a8a58ff4d013280ae0f1fe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acbfb0",
        "00acc093"
      ]
    ],
    "bytes_sha256": "46a8597aad0b073f9dd1612be0ea10ad25189011993812a71335ba8d16c58db9",
    "instruction_count": 57,
    "instruction_bytes": 228,
    "body_bytes": 228,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [006af7b4](../006af/006af7b4.md)
- [00831ff8](../00831/00831ff8.md)

## 呼び出し先

- [0057c218](../0057c/0057c218.md)
- [00aca87c](../00aca/00aca87c.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1026 bytes

~~~c

void FUN_00acbfb0(long param_1,long *param_2)

{
  long lVar1;
  long *plVar2;
  long *plVar3;
  long lVar4;
  long local_70 [4];
  long *local_50;
  long local_38;
  
  local_50 = local_70;
  plVar3 = local_70;
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  plVar2 = (long *)param_2[4];
  *(undefined1 *)(param_1 + 0xa0) = 1;
  *(undefined4 *)(param_1 + 0xa4) = 0;
  if (plVar2 == (long *)0x0) {
    local_50 = (long *)0x0;
  }
  else if (plVar2 == param_2) {
    (**(code **)(*param_2 + 0x18))(param_2,local_70);
  }
  else {
    local_50 = (long *)(**(code **)(*plVar2 + 0x10))();
  }
  FUN_0057c218(local_70,param_1 + 0x140);
  if (local_50 == local_70) {
    lVar4 = 0x20;
  }
  else {
    if (local_50 == (long *)0x0) goto LAB_00acc064;
    lVar4 = 0x28;
    plVar3 = local_50;
  }
  (**(code **)(*plVar3 + lVar4))();
LAB_00acc064:
  FUN_00aca87c(param_1);
  if (*(long *)(lVar1 + 0x28) == local_38) {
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
<a id="insn-00acbfb0"></a> `00acbfb0` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acbfb4"></a> `00acbfb4` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acbfb8"></a> `00acbfb8` | `f5 2b 00 f9` | str x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbfbc"></a> `00acbfbc` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acbfc0"></a> `00acbfc0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acbfc4"></a> `00acbfc4` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acbfc8"></a> `00acbfc8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acbfcc"></a> `00acbfcc` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00acbfd0"></a> `00acbfd0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbfd4"></a> `00acbfd4` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acbfd8"></a> `00acbfd8` | `20 10 40 f9` | ldr x0,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00acbfdc"></a> `00acbfdc` | `68 82 02 39` | strb w8,[x19, #0xa0] | `FALL_THROUGH`
<a id="insn-00acbfe0"></a> `00acbfe0` | `7f a6 00 b9` | str wzr,[x19, #0xa4] | `FALL_THROUGH`
<a id="insn-00acbfe4"></a> `00acbfe4` | `00 01 00 b4` | cbz x0,0x00acc004 | `CONDITIONAL_JUMP`
<a id="insn-00acbfe8"></a> `00acbfe8` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00acbfec"></a> `00acbfec` | `00 01 00 54` | b.eq 0x00acc00c | `CONDITIONAL_JUMP`
<a id="insn-00acbff0"></a> `00acbff0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acbff4"></a> `00acbff4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acbff8"></a> `00acbff8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbffc"></a> `00acbffc` | `e0 13 00 f9` | str x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acc000"></a> `00acc000` | `0a 00 00 14` | b 0x00acc028 | `UNCONDITIONAL_JUMP`
<a id="insn-00acc004"></a> `00acc004` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acc008"></a> `00acc008` | `08 00 00 14` | b 0x00acc028 | `UNCONDITIONAL_JUMP`
<a id="insn-00acc00c"></a> `00acc00c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acc010"></a> `00acc010` | `29 00 40 f9` | ldr x9,[x1] | `FALL_THROUGH`
<a id="insn-00acc014"></a> `00acc014` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00acc018"></a> `00acc018` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acc01c"></a> `00acc01c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00acc020"></a> `00acc020` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00acc024"></a> `00acc024` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acc028"></a> `00acc028` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acc02c"></a> `00acc02c` | `61 02 05 91` | add x1,x19,#0x140 | `FALL_THROUGH`
<a id="insn-00acc030"></a> `00acc030` | `f5 03 00 91` | mov x21,sp | `FALL_THROUGH`
<a id="insn-00acc034"></a> `00acc034` | `79 c0 ea 97` | bl 0x0057c218 | `UNCONDITIONAL_CALL`
<a id="insn-00acc038"></a> `00acc038` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acc03c"></a> `00acc03c` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00acc040"></a> `00acc040` | `80 00 00 54` | b.eq 0x00acc050 | `CONDITIONAL_JUMP`
<a id="insn-00acc044"></a> `00acc044` | `00 01 00 b4` | cbz x0,0x00acc064 | `CONDITIONAL_JUMP`
<a id="insn-00acc048"></a> `00acc048` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acc04c"></a> `00acc04c` | `03 00 00 14` | b 0x00acc058 | `UNCONDITIONAL_JUMP`
<a id="insn-00acc050"></a> `00acc050` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acc054"></a> `00acc054` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acc058"></a> `00acc058` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acc05c"></a> `00acc05c` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acc060"></a> `00acc060` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acc064"></a> `00acc064` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acc068"></a> `00acc068` | `05 fa ff 97` | bl 0x00aca87c | `UNCONDITIONAL_CALL`
<a id="insn-00acc06c"></a> `00acc06c` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00acc070"></a> `00acc070` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acc074"></a> `00acc074` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acc078"></a> `00acc078` | `c1 00 00 54` | b.ne 0x00acc090 | `CONDITIONAL_JUMP`
<a id="insn-00acc07c"></a> `00acc07c` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acc080"></a> `00acc080` | `f5 2b 40 f9` | ldr x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acc084"></a> `00acc084` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acc088"></a> `00acc088` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acc08c"></a> `00acc08c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acc090"></a> `00acc090` | `60 34 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acbfb0`](#insn-00acbfb0) 範囲 `[['00acbfb0', '00acbfe7']]`
  - `CONDITIONAL_JUMP` [`00acbfe4`](#insn-00acbfe4) → [`00acc004`](#insn-00acc004)
  - `FALL_THROUGH` [`00acbfe4`](#insn-00acbfe4) → [`00acbfe8`](#insn-00acbfe8)
- ブロック [`00acbfe8`](#insn-00acbfe8) 範囲 `[['00acbfe8', '00acbfef']]`
  - `CONDITIONAL_JUMP` [`00acbfec`](#insn-00acbfec) → [`00acc00c`](#insn-00acc00c)
  - `FALL_THROUGH` [`00acbfec`](#insn-00acbfec) → [`00acbff0`](#insn-00acbff0)
- ブロック [`00acbff0`](#insn-00acbff0) 範囲 `[['00acbff0', '00acc003']]`
  - `UNCONDITIONAL_JUMP` [`00acc000`](#insn-00acc000) → [`00acc028`](#insn-00acc028)
- ブロック [`00acc004`](#insn-00acc004) 範囲 `[['00acc004', '00acc00b']]`
  - `UNCONDITIONAL_JUMP` [`00acc008`](#insn-00acc008) → [`00acc028`](#insn-00acc028)
- ブロック [`00acc00c`](#insn-00acc00c) 範囲 `[['00acc00c', '00acc027']]`
  - `FALL_THROUGH` [`00acc024`](#insn-00acc024) → [`00acc028`](#insn-00acc028)
- ブロック [`00acc028`](#insn-00acc028) 範囲 `[['00acc028', '00acc043']]`
  - `CONDITIONAL_JUMP` [`00acc040`](#insn-00acc040) → [`00acc050`](#insn-00acc050)
  - `FALL_THROUGH` [`00acc040`](#insn-00acc040) → [`00acc044`](#insn-00acc044)
- ブロック [`00acc044`](#insn-00acc044) 範囲 `[['00acc044', '00acc047']]`
  - `CONDITIONAL_JUMP` [`00acc044`](#insn-00acc044) → [`00acc064`](#insn-00acc064)
  - `FALL_THROUGH` [`00acc044`](#insn-00acc044) → [`00acc048`](#insn-00acc048)
- ブロック [`00acc048`](#insn-00acc048) 範囲 `[['00acc048', '00acc04f']]`
  - `UNCONDITIONAL_JUMP` [`00acc04c`](#insn-00acc04c) → [`00acc058`](#insn-00acc058)
- ブロック [`00acc050`](#insn-00acc050) 範囲 `[['00acc050', '00acc057']]`
  - `FALL_THROUGH` [`00acc054`](#insn-00acc054) → [`00acc058`](#insn-00acc058)
- ブロック [`00acc058`](#insn-00acc058) 範囲 `[['00acc058', '00acc063']]`
  - `FALL_THROUGH` [`00acc060`](#insn-00acc060) → [`00acc064`](#insn-00acc064)
- ブロック [`00acc064`](#insn-00acc064) 範囲 `[['00acc064', '00acc07b']]`
  - `CONDITIONAL_JUMP` [`00acc078`](#insn-00acc078) → [`00acc090`](#insn-00acc090)
  - `FALL_THROUGH` [`00acc078`](#insn-00acc078) → [`00acc07c`](#insn-00acc07c)
- ブロック [`00acc07c`](#insn-00acc07c) 範囲 `[['00acc07c', '00acc08f']]`
- ブロック [`00acc090`](#insn-00acc090) 範囲 `[['00acc090', '00acc093']]`

## 命令位置別の参照

- [`00acbfb4`](#insn-00acbfb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfb8`](#insn-00acbfb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfbc`](#insn-00acbfbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfd0`](#insn-00acbfd0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfe4`](#insn-00acbfe4) → [`00acc004`](#insn-00acc004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfec`](#insn-00acbfec) → [`00acc00c`](#insn-00acc00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbffc`](#insn-00acbffc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc000`](#insn-00acc000) → [`00acc028`](#insn-00acc028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc004`](#insn-00acc004) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc008`](#insn-00acc008) → [`00acc028`](#insn-00acc028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc018`](#insn-00acc018) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc034`](#insn-00acc034) → [`0057c218`](../0057c/0057c218.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057c218` · 推定シンボル `None` · 推定型 `None`
- [`00acc038`](#insn-00acc038) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc040`](#insn-00acc040) → [`00acc050`](#insn-00acc050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc044`](#insn-00acc044) → [`00acc064`](#insn-00acc064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc04c`](#insn-00acc04c) → [`00acc058`](#insn-00acc058) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc058`](#insn-00acc058) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc068`](#insn-00acc068) → [`00aca87c`](../00aca/00aca87c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aca87c` · 推定シンボル `None` · 推定型 `None`
- [`00acc070`](#insn-00acc070) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc078`](#insn-00acc078) → [`00acc090`](#insn-00acc090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc07c`](#insn-00acc07c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc080`](#insn-00acc080) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc084`](#insn-00acc084) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc090`](#insn-00acc090) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acbfb4`](#insn-00acbfb4)

~~~json
{
  "source": "00acbfb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfb8`](#insn-00acbfb8)

~~~json
{
  "source": "00acbfb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfbc`](#insn-00acbfbc)

~~~json
{
  "source": "00acbfbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfd0`](#insn-00acbfd0)

~~~json
{
  "source": "00acbfd0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfe4`](#insn-00acbfe4)

~~~json
{
  "source": "00acbfe4",
  "target": "00acc004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfec`](#insn-00acbfec)

~~~json
{
  "source": "00acbfec",
  "target": "00acc00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbffc`](#insn-00acbffc)

~~~json
{
  "source": "00acbffc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc000`](#insn-00acc000)

~~~json
{
  "source": "00acc000",
  "target": "00acc028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc004`](#insn-00acc004)

~~~json
{
  "source": "00acc004",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc008`](#insn-00acc008)

~~~json
{
  "source": "00acc008",
  "target": "00acc028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc018`](#insn-00acc018)

~~~json
{
  "source": "00acc018",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc034`](#insn-00acc034)

~~~json
{
  "source": "00acc034",
  "target": "0057c218",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc038`](#insn-00acc038)

~~~json
{
  "source": "00acc038",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc040`](#insn-00acc040)

~~~json
{
  "source": "00acc040",
  "target": "00acc050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc044`](#insn-00acc044)

~~~json
{
  "source": "00acc044",
  "target": "00acc064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc04c`](#insn-00acc04c)

~~~json
{
  "source": "00acc04c",
  "target": "00acc058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc058`](#insn-00acc058)

~~~json
{
  "source": "00acc058",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc068`](#insn-00acc068)

~~~json
{
  "source": "00acc068",
  "target": "00aca87c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc070`](#insn-00acc070)

~~~json
{
  "source": "00acc070",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc078`](#insn-00acc078)

~~~json
{
  "source": "00acc078",
  "target": "00acc090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc07c`](#insn-00acc07c)

~~~json
{
  "source": "00acc07c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc080`](#insn-00acc080)

~~~json
{
  "source": "00acc080",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc084`](#insn-00acc084)

~~~json
{
  "source": "00acc084",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc090`](#insn-00acc090)

~~~json
{
  "source": "00acc090",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
