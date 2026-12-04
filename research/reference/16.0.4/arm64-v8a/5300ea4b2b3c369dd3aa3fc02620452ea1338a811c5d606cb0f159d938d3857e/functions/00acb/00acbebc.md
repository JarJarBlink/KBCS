# 00acbebc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acbc38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acb/00acbc38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0007.md#compare-15889212ccba7cc4d0cc15ca515e3ed7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acbebc",
  "name": "FUN_00acbebc",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "47b9c8dc96fa1acac872675e024ec7721a8d985e1dcace814881bcab59e3893b",
  "source_text_sha256": "47b9c8dc96fa1acac872675e024ec7721a8d985e1dcace814881bcab59e3893b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acbebc",
        "00acbfaf"
      ]
    ],
    "bytes_sha256": "70e063873296ccecd87d4b16d786cca79be1d945aa00f6c70202f03811c7730e",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [0078c198](../0078c/0078c198.md)
- [0078c404](../0078c/0078c404.md)
- [0078e378](../0078e/0078e378.md)
- [0078eae4](../0078e/0078eae4.md)
- [0078ed5c](../0078e/0078ed5c.md)
- [0078ef70](../0078e/0078ef70.md)
- [00839cfc](../00839/00839cfc.md)
- [008d0c84](../008d0/008d0c84.md)
- [008d1a78](../008d1/008d1a78.md)
- [008d976c](../008d9/008d976c.md)
- [008da89c](../008da/008da89c.md)
- [008fe868](../008fe/008fe868.md)
- [00902944](../00902/00902944.md)
- [009d1688](../009d1/009d1688.md)
- [00a3e1c8](../00a3e/00a3e1c8.md)
- [00a42140](../00a42/00a42140.md)
- [00a74818](../00a74/00a74818.md)
- [00ac4638](../00ac4/00ac4638.md)

## 呼び出し先

- [0057c218](../0057c/0057c218.md)
- [00852654](../00852/00852654.md)
- [00aca87c](../00aca/00aca87c.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1052 bytes

~~~c

void FUN_00acbebc(long param_1,long *param_2)

{
  long lVar1;
  long lVar2;
  long *plVar3;
  long *plVar4;
  long local_70 [4];
  long *local_50;
  long local_38;
  
  plVar4 = local_70;
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  lVar2 = FUN_00852654();
  plVar3 = (long *)param_2[4];
  *(undefined1 *)((long)&fde_table_entry_00332a20.data_loc + lVar2 + 1) = 1;
  if (plVar3 == (long *)0x0) {
    local_50 = (long *)0x0;
  }
  else if (plVar3 == param_2) {
    local_50 = local_70;
    (**(code **)(*param_2 + 0x18))(param_2,local_70);
  }
  else {
    local_50 = (long *)(**(code **)(*plVar3 + 0x10))();
  }
  FUN_0057c218(local_70,param_1 + 0xe0);
  if (local_50 == local_70) {
    lVar2 = 0x20;
  }
  else {
    if (local_50 == (long *)0x0) goto LAB_00acbf80;
    lVar2 = 0x28;
    plVar4 = local_50;
  }
  (**(code **)(*plVar4 + lVar2))();
LAB_00acbf80:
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
<a id="insn-00acbebc"></a> `00acbebc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acbec0"></a> `00acbec0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acbec4"></a> `00acbec4` | `f5 2b 00 f9` | str x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbec8"></a> `00acbec8` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acbecc"></a> `00acbecc` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acbed0"></a> `00acbed0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acbed4"></a> `00acbed4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00acbed8"></a> `00acbed8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acbedc"></a> `00acbedc` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbee0"></a> `00acbee0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbee4"></a> `00acbee4` | `dc 19 f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acbee8"></a> `00acbee8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00acbeec"></a> `00acbeec` | `80 12 40 f9` | ldr x0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00acbef0"></a> `00acbef0` | `a9 44 85 52` | mov w9,#0x2a25 | `FALL_THROUGH`
<a id="insn-00acbef4"></a> `00acbef4` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00acbef8"></a> `00acbef8` | `2a 00 80 52` | mov w10,#0x1 | `FALL_THROUGH`
<a id="insn-00acbefc"></a> `00acbefc` | `0a 69 29 38` | strb w10,[x8, x9, LSL ] | `FALL_THROUGH`
<a id="insn-00acbf00"></a> `00acbf00` | `00 01 00 b4` | cbz x0,0x00acbf20 | `CONDITIONAL_JUMP`
<a id="insn-00acbf04"></a> `00acbf04` | `1f 00 14 eb` | cmp x0,x20 | `FALL_THROUGH`
<a id="insn-00acbf08"></a> `00acbf08` | `00 01 00 54` | b.eq 0x00acbf28 | `CONDITIONAL_JUMP`
<a id="insn-00acbf0c"></a> `00acbf0c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acbf10"></a> `00acbf10` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acbf14"></a> `00acbf14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbf18"></a> `00acbf18` | `e0 13 00 f9` | str x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbf1c"></a> `00acbf1c` | `0a 00 00 14` | b 0x00acbf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbf20"></a> `00acbf20` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbf24"></a> `00acbf24` | `08 00 00 14` | b 0x00acbf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbf28"></a> `00acbf28` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acbf2c"></a> `00acbf2c` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00acbf30"></a> `00acbf30` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00acbf34"></a> `00acbf34` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbf38"></a> `00acbf38` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acbf3c"></a> `00acbf3c` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00acbf40"></a> `00acbf40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbf44"></a> `00acbf44` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acbf48"></a> `00acbf48` | `61 82 03 91` | add x1,x19,#0xe0 | `FALL_THROUGH`
<a id="insn-00acbf4c"></a> `00acbf4c` | `f4 03 00 91` | mov x20,sp | `FALL_THROUGH`
<a id="insn-00acbf50"></a> `00acbf50` | `b2 c0 ea 97` | bl 0x0057c218 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf54"></a> `00acbf54` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbf58"></a> `00acbf58` | `1f 00 14 eb` | cmp x0,x20 | `FALL_THROUGH`
<a id="insn-00acbf5c"></a> `00acbf5c` | `80 00 00 54` | b.eq 0x00acbf6c | `CONDITIONAL_JUMP`
<a id="insn-00acbf60"></a> `00acbf60` | `00 01 00 b4` | cbz x0,0x00acbf80 | `CONDITIONAL_JUMP`
<a id="insn-00acbf64"></a> `00acbf64` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acbf68"></a> `00acbf68` | `03 00 00 14` | b 0x00acbf74 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbf6c"></a> `00acbf6c` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acbf70"></a> `00acbf70` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acbf74"></a> `00acbf74` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acbf78"></a> `00acbf78` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acbf7c"></a> `00acbf7c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbf80"></a> `00acbf80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf84"></a> `00acbf84` | `3e fa ff 97` | bl 0x00aca87c | `UNCONDITIONAL_CALL`
<a id="insn-00acbf88"></a> `00acbf88` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbf8c"></a> `00acbf8c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbf90"></a> `00acbf90` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acbf94"></a> `00acbf94` | `c1 00 00 54` | b.ne 0x00acbfac | `CONDITIONAL_JUMP`
<a id="insn-00acbf98"></a> `00acbf98` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acbf9c"></a> `00acbf9c` | `f5 2b 40 f9` | ldr x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbfa0"></a> `00acbfa0` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acbfa4"></a> `00acbfa4` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acbfa8"></a> `00acbfa8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acbfac"></a> `00acbfac` | `99 34 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acbebc`](#insn-00acbebc) 範囲 `[['00acbebc', '00acbf03']]`
  - `CONDITIONAL_JUMP` [`00acbf00`](#insn-00acbf00) → [`00acbf20`](#insn-00acbf20)
  - `FALL_THROUGH` [`00acbf00`](#insn-00acbf00) → [`00acbf04`](#insn-00acbf04)
- ブロック [`00acbf04`](#insn-00acbf04) 範囲 `[['00acbf04', '00acbf0b']]`
  - `CONDITIONAL_JUMP` [`00acbf08`](#insn-00acbf08) → [`00acbf28`](#insn-00acbf28)
  - `FALL_THROUGH` [`00acbf08`](#insn-00acbf08) → [`00acbf0c`](#insn-00acbf0c)
- ブロック [`00acbf0c`](#insn-00acbf0c) 範囲 `[['00acbf0c', '00acbf1f']]`
  - `UNCONDITIONAL_JUMP` [`00acbf1c`](#insn-00acbf1c) → [`00acbf44`](#insn-00acbf44)
- ブロック [`00acbf20`](#insn-00acbf20) 範囲 `[['00acbf20', '00acbf27']]`
  - `UNCONDITIONAL_JUMP` [`00acbf24`](#insn-00acbf24) → [`00acbf44`](#insn-00acbf44)
- ブロック [`00acbf28`](#insn-00acbf28) 範囲 `[['00acbf28', '00acbf43']]`
  - `FALL_THROUGH` [`00acbf40`](#insn-00acbf40) → [`00acbf44`](#insn-00acbf44)
- ブロック [`00acbf44`](#insn-00acbf44) 範囲 `[['00acbf44', '00acbf5f']]`
  - `CONDITIONAL_JUMP` [`00acbf5c`](#insn-00acbf5c) → [`00acbf6c`](#insn-00acbf6c)
  - `FALL_THROUGH` [`00acbf5c`](#insn-00acbf5c) → [`00acbf60`](#insn-00acbf60)
- ブロック [`00acbf60`](#insn-00acbf60) 範囲 `[['00acbf60', '00acbf63']]`
  - `CONDITIONAL_JUMP` [`00acbf60`](#insn-00acbf60) → [`00acbf80`](#insn-00acbf80)
  - `FALL_THROUGH` [`00acbf60`](#insn-00acbf60) → [`00acbf64`](#insn-00acbf64)
- ブロック [`00acbf64`](#insn-00acbf64) 範囲 `[['00acbf64', '00acbf6b']]`
  - `UNCONDITIONAL_JUMP` [`00acbf68`](#insn-00acbf68) → [`00acbf74`](#insn-00acbf74)
- ブロック [`00acbf6c`](#insn-00acbf6c) 範囲 `[['00acbf6c', '00acbf73']]`
  - `FALL_THROUGH` [`00acbf70`](#insn-00acbf70) → [`00acbf74`](#insn-00acbf74)
- ブロック [`00acbf74`](#insn-00acbf74) 範囲 `[['00acbf74', '00acbf7f']]`
  - `FALL_THROUGH` [`00acbf7c`](#insn-00acbf7c) → [`00acbf80`](#insn-00acbf80)
- ブロック [`00acbf80`](#insn-00acbf80) 範囲 `[['00acbf80', '00acbf97']]`
  - `CONDITIONAL_JUMP` [`00acbf94`](#insn-00acbf94) → [`00acbfac`](#insn-00acbfac)
  - `FALL_THROUGH` [`00acbf94`](#insn-00acbf94) → [`00acbf98`](#insn-00acbf98)
- ブロック [`00acbf98`](#insn-00acbf98) 範囲 `[['00acbf98', '00acbfab']]`
- ブロック [`00acbfac`](#insn-00acbfac) 範囲 `[['00acbfac', '00acbfaf']]`

## 命令位置別の参照

- [`00acbec0`](#insn-00acbec0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbec4`](#insn-00acbec4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbec8`](#insn-00acbec8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbee0`](#insn-00acbee0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbee4`](#insn-00acbee4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acbefc`](#insn-00acbefc) → `00332a25`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00acbf00`](#insn-00acbf00) → [`00acbf20`](#insn-00acbf20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf08`](#insn-00acbf08) → [`00acbf28`](#insn-00acbf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf18`](#insn-00acbf18) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf1c`](#insn-00acbf1c) → [`00acbf44`](#insn-00acbf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf20`](#insn-00acbf20) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf24`](#insn-00acbf24) → [`00acbf44`](#insn-00acbf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf34`](#insn-00acbf34) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf50`](#insn-00acbf50) → [`0057c218`](../0057c/0057c218.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057c218` · 推定シンボル `None` · 推定型 `None`
- [`00acbf54`](#insn-00acbf54) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf5c`](#insn-00acbf5c) → [`00acbf6c`](#insn-00acbf6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf60`](#insn-00acbf60) → [`00acbf80`](#insn-00acbf80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf68`](#insn-00acbf68) → [`00acbf74`](#insn-00acbf74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf74`](#insn-00acbf74) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf84`](#insn-00acbf84) → [`00aca87c`](../00aca/00aca87c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aca87c` · 推定シンボル `None` · 推定型 `None`
- [`00acbf8c`](#insn-00acbf8c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf94`](#insn-00acbf94) → [`00acbfac`](#insn-00acbfac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf98`](#insn-00acbf98) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf9c`](#insn-00acbf9c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfa0`](#insn-00acbfa0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfac`](#insn-00acbfac) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acbec0`](#insn-00acbec0)

~~~json
{
  "source": "00acbec0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbec4`](#insn-00acbec4)

~~~json
{
  "source": "00acbec4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbec8`](#insn-00acbec8)

~~~json
{
  "source": "00acbec8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbee0`](#insn-00acbee0)

~~~json
{
  "source": "00acbee0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbee4`](#insn-00acbee4)

~~~json
{
  "source": "00acbee4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbefc`](#insn-00acbefc)

~~~json
{
  "source": "00acbefc",
  "target": "00332a25",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a20",
  "offset": 5,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "200a690028470900",
  "capture_start": "00332a20",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acbf00`](#insn-00acbf00)

~~~json
{
  "source": "00acbf00",
  "target": "00acbf20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf08`](#insn-00acbf08)

~~~json
{
  "source": "00acbf08",
  "target": "00acbf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf18`](#insn-00acbf18)

~~~json
{
  "source": "00acbf18",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf1c`](#insn-00acbf1c)

~~~json
{
  "source": "00acbf1c",
  "target": "00acbf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf20`](#insn-00acbf20)

~~~json
{
  "source": "00acbf20",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf24`](#insn-00acbf24)

~~~json
{
  "source": "00acbf24",
  "target": "00acbf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf34`](#insn-00acbf34)

~~~json
{
  "source": "00acbf34",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf50`](#insn-00acbf50)

~~~json
{
  "source": "00acbf50",
  "target": "0057c218",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf54`](#insn-00acbf54)

~~~json
{
  "source": "00acbf54",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf5c`](#insn-00acbf5c)

~~~json
{
  "source": "00acbf5c",
  "target": "00acbf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf60`](#insn-00acbf60)

~~~json
{
  "source": "00acbf60",
  "target": "00acbf80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf68`](#insn-00acbf68)

~~~json
{
  "source": "00acbf68",
  "target": "00acbf74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf74`](#insn-00acbf74)

~~~json
{
  "source": "00acbf74",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf84`](#insn-00acbf84)

~~~json
{
  "source": "00acbf84",
  "target": "00aca87c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf8c`](#insn-00acbf8c)

~~~json
{
  "source": "00acbf8c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf94`](#insn-00acbf94)

~~~json
{
  "source": "00acbf94",
  "target": "00acbfac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf98`](#insn-00acbf98)

~~~json
{
  "source": "00acbf98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf9c`](#insn-00acbf9c)

~~~json
{
  "source": "00acbf9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfa0`](#insn-00acbfa0)

~~~json
{
  "source": "00acbfa0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfac`](#insn-00acbfac)

~~~json
{
  "source": "00acbfac",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
