# 00acbdbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acbb38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acb/00acbb38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0007.md#compare-892875777a77f499e8875715690aca39)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acbdbc",
  "name": "FUN_00acbdbc",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f1f6692365b89c02692d68b8b4a79244620f8fe4b949eaa6eb20960fcd5e94e2",
  "source_text_sha256": "f1f6692365b89c02692d68b8b4a79244620f8fe4b949eaa6eb20960fcd5e94e2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acbdbc",
        "00acbebb"
      ]
    ],
    "bytes_sha256": "f619fbf49b6d1951e99fbce37262324cea1bfa4a8886c087ba86af5c318a16b5",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [007890ec](../00789/007890ec.md)
- [0082ff7c](../0082f/0082ff7c.md)
- [008cbf28](../008cb/008cbf28.md)
- [008d2fa8](../008d2/008d2fa8.md)
- [008ffd4c](../008ff/008ffd4c.md)
- [00a3f208](../00a3f/00a3f208.md)
- [00a74818](../00a74/00a74818.md)
- [00ac173c](../00ac1/00ac173c.md)

## 呼び出し先

- [0057c218](../0057c/0057c218.md)
- [00852654](../00852/00852654.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1127 bytes

~~~c

void FUN_00acbdbc(long param_1,long *param_2)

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
  *(undefined1 *)((long)&fde_table_entry_00332a20.data_loc + lVar2) = 1;
  lVar2 = FUN_00852654();
  plVar3 = (long *)param_2[4];
  *(undefined4 *)((long)&fde_table_entry_00334170.data_loc + lVar2) = 0x129;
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
  FUN_0057c218(local_70,param_1 + 0x110);
  if (local_50 == local_70) {
    lVar2 = 0x20;
  }
  else {
    if (local_50 == (long *)0x0) goto LAB_00acbe94;
    lVar2 = 0x28;
    plVar4 = local_50;
  }
  (**(code **)(*plVar4 + lVar2))();
LAB_00acbe94:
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
<a id="insn-00acbdbc"></a> `00acbdbc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acbdc0"></a> `00acbdc0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acbdc4"></a> `00acbdc4` | `f5 2b 00 f9` | str x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbdc8"></a> `00acbdc8` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acbdcc"></a> `00acbdcc` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acbdd0"></a> `00acbdd0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acbdd4"></a> `00acbdd4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00acbdd8"></a> `00acbdd8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acbddc"></a> `00acbddc` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbde0"></a> `00acbde0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbde4"></a> `00acbde4` | `1c 1a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acbde8"></a> `00acbde8` | `88 44 85 52` | mov w8,#0x2a24 | `FALL_THROUGH`
<a id="insn-00acbdec"></a> `00acbdec` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00acbdf0"></a> `00acbdf0` | `68 06 a0 72` | movk w8,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00acbdf4"></a> `00acbdf4` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00acbdf8"></a> `00acbdf8` | `17 1a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acbdfc"></a> `00acbdfc` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00acbe00"></a> `00acbe00` | `80 12 40 f9` | ldr x0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00acbe04"></a> `00acbe04` | `89 2e 88 52` | mov w9,#0x4174 | `FALL_THROUGH`
<a id="insn-00acbe08"></a> `00acbe08` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00acbe0c"></a> `00acbe0c` | `2a 25 80 52` | mov w10,#0x129 | `FALL_THROUGH`
<a id="insn-00acbe10"></a> `00acbe10` | `0a 69 29 b8` | str w10,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acbe14"></a> `00acbe14` | `00 01 00 b4` | cbz x0,0x00acbe34 | `CONDITIONAL_JUMP`
<a id="insn-00acbe18"></a> `00acbe18` | `1f 00 14 eb` | cmp x0,x20 | `FALL_THROUGH`
<a id="insn-00acbe1c"></a> `00acbe1c` | `00 01 00 54` | b.eq 0x00acbe3c | `CONDITIONAL_JUMP`
<a id="insn-00acbe20"></a> `00acbe20` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acbe24"></a> `00acbe24` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acbe28"></a> `00acbe28` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbe2c"></a> `00acbe2c` | `e0 13 00 f9` | str x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbe30"></a> `00acbe30` | `0a 00 00 14` | b 0x00acbe58 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbe34"></a> `00acbe34` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbe38"></a> `00acbe38` | `08 00 00 14` | b 0x00acbe58 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbe3c"></a> `00acbe3c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acbe40"></a> `00acbe40` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00acbe44"></a> `00acbe44` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00acbe48"></a> `00acbe48` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbe4c"></a> `00acbe4c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acbe50"></a> `00acbe50` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00acbe54"></a> `00acbe54` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbe58"></a> `00acbe58` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acbe5c"></a> `00acbe5c` | `61 42 04 91` | add x1,x19,#0x110 | `FALL_THROUGH`
<a id="insn-00acbe60"></a> `00acbe60` | `f3 03 00 91` | mov x19,sp | `FALL_THROUGH`
<a id="insn-00acbe64"></a> `00acbe64` | `ed c0 ea 97` | bl 0x0057c218 | `UNCONDITIONAL_CALL`
<a id="insn-00acbe68"></a> `00acbe68` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbe6c"></a> `00acbe6c` | `1f 00 13 eb` | cmp x0,x19 | `FALL_THROUGH`
<a id="insn-00acbe70"></a> `00acbe70` | `80 00 00 54` | b.eq 0x00acbe80 | `CONDITIONAL_JUMP`
<a id="insn-00acbe74"></a> `00acbe74` | `00 01 00 b4` | cbz x0,0x00acbe94 | `CONDITIONAL_JUMP`
<a id="insn-00acbe78"></a> `00acbe78` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acbe7c"></a> `00acbe7c` | `03 00 00 14` | b 0x00acbe88 | `UNCONDITIONAL_JUMP`
<a id="insn-00acbe80"></a> `00acbe80` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acbe84"></a> `00acbe84` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acbe88"></a> `00acbe88` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acbe8c"></a> `00acbe8c` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acbe90"></a> `00acbe90` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acbe94"></a> `00acbe94` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbe98"></a> `00acbe98` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbe9c"></a> `00acbe9c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acbea0"></a> `00acbea0` | `c1 00 00 54` | b.ne 0x00acbeb8 | `CONDITIONAL_JUMP`
<a id="insn-00acbea4"></a> `00acbea4` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acbea8"></a> `00acbea8` | `f5 2b 40 f9` | ldr x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbeac"></a> `00acbeac` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acbeb0"></a> `00acbeb0` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acbeb4"></a> `00acbeb4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acbeb8"></a> `00acbeb8` | `d6 34 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acbdbc`](#insn-00acbdbc) 範囲 `[['00acbdbc', '00acbe17']]`
  - `CONDITIONAL_JUMP` [`00acbe14`](#insn-00acbe14) → [`00acbe34`](#insn-00acbe34)
  - `FALL_THROUGH` [`00acbe14`](#insn-00acbe14) → [`00acbe18`](#insn-00acbe18)
- ブロック [`00acbe18`](#insn-00acbe18) 範囲 `[['00acbe18', '00acbe1f']]`
  - `CONDITIONAL_JUMP` [`00acbe1c`](#insn-00acbe1c) → [`00acbe3c`](#insn-00acbe3c)
  - `FALL_THROUGH` [`00acbe1c`](#insn-00acbe1c) → [`00acbe20`](#insn-00acbe20)
- ブロック [`00acbe20`](#insn-00acbe20) 範囲 `[['00acbe20', '00acbe33']]`
  - `UNCONDITIONAL_JUMP` [`00acbe30`](#insn-00acbe30) → [`00acbe58`](#insn-00acbe58)
- ブロック [`00acbe34`](#insn-00acbe34) 範囲 `[['00acbe34', '00acbe3b']]`
  - `UNCONDITIONAL_JUMP` [`00acbe38`](#insn-00acbe38) → [`00acbe58`](#insn-00acbe58)
- ブロック [`00acbe3c`](#insn-00acbe3c) 範囲 `[['00acbe3c', '00acbe57']]`
  - `FALL_THROUGH` [`00acbe54`](#insn-00acbe54) → [`00acbe58`](#insn-00acbe58)
- ブロック [`00acbe58`](#insn-00acbe58) 範囲 `[['00acbe58', '00acbe73']]`
  - `CONDITIONAL_JUMP` [`00acbe70`](#insn-00acbe70) → [`00acbe80`](#insn-00acbe80)
  - `FALL_THROUGH` [`00acbe70`](#insn-00acbe70) → [`00acbe74`](#insn-00acbe74)
- ブロック [`00acbe74`](#insn-00acbe74) 範囲 `[['00acbe74', '00acbe77']]`
  - `CONDITIONAL_JUMP` [`00acbe74`](#insn-00acbe74) → [`00acbe94`](#insn-00acbe94)
  - `FALL_THROUGH` [`00acbe74`](#insn-00acbe74) → [`00acbe78`](#insn-00acbe78)
- ブロック [`00acbe78`](#insn-00acbe78) 範囲 `[['00acbe78', '00acbe7f']]`
  - `UNCONDITIONAL_JUMP` [`00acbe7c`](#insn-00acbe7c) → [`00acbe88`](#insn-00acbe88)
- ブロック [`00acbe80`](#insn-00acbe80) 範囲 `[['00acbe80', '00acbe87']]`
  - `FALL_THROUGH` [`00acbe84`](#insn-00acbe84) → [`00acbe88`](#insn-00acbe88)
- ブロック [`00acbe88`](#insn-00acbe88) 範囲 `[['00acbe88', '00acbe93']]`
  - `FALL_THROUGH` [`00acbe90`](#insn-00acbe90) → [`00acbe94`](#insn-00acbe94)
- ブロック [`00acbe94`](#insn-00acbe94) 範囲 `[['00acbe94', '00acbea3']]`
  - `CONDITIONAL_JUMP` [`00acbea0`](#insn-00acbea0) → [`00acbeb8`](#insn-00acbeb8)
  - `FALL_THROUGH` [`00acbea0`](#insn-00acbea0) → [`00acbea4`](#insn-00acbea4)
- ブロック [`00acbea4`](#insn-00acbea4) 範囲 `[['00acbea4', '00acbeb7']]`
- ブロック [`00acbeb8`](#insn-00acbeb8) 範囲 `[['00acbeb8', '00acbebb']]`

## 命令位置別の参照

- [`00acbdc0`](#insn-00acbdc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdc4`](#insn-00acbdc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdc8`](#insn-00acbdc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbde0`](#insn-00acbde0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbde4`](#insn-00acbde4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acbdf4`](#insn-00acbdf4) → `00332a24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00acbdf8`](#insn-00acbdf8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acbe10`](#insn-00acbe10) → `00334174`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00acbe14`](#insn-00acbe14) → [`00acbe34`](#insn-00acbe34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe1c`](#insn-00acbe1c) → [`00acbe3c`](#insn-00acbe3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe2c`](#insn-00acbe2c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe30`](#insn-00acbe30) → [`00acbe58`](#insn-00acbe58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe34`](#insn-00acbe34) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe38`](#insn-00acbe38) → [`00acbe58`](#insn-00acbe58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe48`](#insn-00acbe48) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe64`](#insn-00acbe64) → [`0057c218`](../0057c/0057c218.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057c218` · 推定シンボル `None` · 推定型 `None`
- [`00acbe68`](#insn-00acbe68) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe70`](#insn-00acbe70) → [`00acbe80`](#insn-00acbe80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe74`](#insn-00acbe74) → [`00acbe94`](#insn-00acbe94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe7c`](#insn-00acbe7c) → [`00acbe88`](#insn-00acbe88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe88`](#insn-00acbe88) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe98`](#insn-00acbe98) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbea0`](#insn-00acbea0) → [`00acbeb8`](#insn-00acbeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbea4`](#insn-00acbea4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbea8`](#insn-00acbea8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbeac`](#insn-00acbeac) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbeb8`](#insn-00acbeb8) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acbdc0`](#insn-00acbdc0)

~~~json
{
  "source": "00acbdc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdc4`](#insn-00acbdc4)

~~~json
{
  "source": "00acbdc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdc8`](#insn-00acbdc8)

~~~json
{
  "source": "00acbdc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbde0`](#insn-00acbde0)

~~~json
{
  "source": "00acbde0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbde4`](#insn-00acbde4)

~~~json
{
  "source": "00acbde4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbdf4`](#insn-00acbdf4)

~~~json
{
  "source": "00acbdf4",
  "target": "00332a24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a20",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "200a690028470900",
  "capture_start": "00332a20",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acbdf8`](#insn-00acbdf8)

~~~json
{
  "source": "00acbdf8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbe10`](#insn-00acbe10)

~~~json
{
  "source": "00acbe10",
  "target": "00334174",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00334170",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "500e6d0018950900",
  "capture_start": "00334170",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acbe14`](#insn-00acbe14)

~~~json
{
  "source": "00acbe14",
  "target": "00acbe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe1c`](#insn-00acbe1c)

~~~json
{
  "source": "00acbe1c",
  "target": "00acbe3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe2c`](#insn-00acbe2c)

~~~json
{
  "source": "00acbe2c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe30`](#insn-00acbe30)

~~~json
{
  "source": "00acbe30",
  "target": "00acbe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe34`](#insn-00acbe34)

~~~json
{
  "source": "00acbe34",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe38`](#insn-00acbe38)

~~~json
{
  "source": "00acbe38",
  "target": "00acbe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe48`](#insn-00acbe48)

~~~json
{
  "source": "00acbe48",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe64`](#insn-00acbe64)

~~~json
{
  "source": "00acbe64",
  "target": "0057c218",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbe68`](#insn-00acbe68)

~~~json
{
  "source": "00acbe68",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe70`](#insn-00acbe70)

~~~json
{
  "source": "00acbe70",
  "target": "00acbe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe74`](#insn-00acbe74)

~~~json
{
  "source": "00acbe74",
  "target": "00acbe94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe7c`](#insn-00acbe7c)

~~~json
{
  "source": "00acbe7c",
  "target": "00acbe88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe88`](#insn-00acbe88)

~~~json
{
  "source": "00acbe88",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe98`](#insn-00acbe98)

~~~json
{
  "source": "00acbe98",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbea0`](#insn-00acbea0)

~~~json
{
  "source": "00acbea0",
  "target": "00acbeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbea4`](#insn-00acbea4)

~~~json
{
  "source": "00acbea4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbea8`](#insn-00acbea8)

~~~json
{
  "source": "00acbea8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbeac`](#insn-00acbeac)

~~~json
{
  "source": "00acbeac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbeb8`](#insn-00acbeb8)

~~~json
{
  "source": "00acbeb8",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
