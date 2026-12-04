# 00ab3ccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ab3a48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab3/00ab3a48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-b7ee7b1cdd385749e85cfb59f315fe6b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ab3ccc",
  "name": "FUN_00ab3ccc",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "896da81fb8825b23d6907f116b04b5bf55b55d8c97e709222e1c4d6a14e2dcea",
  "source_text_sha256": "896da81fb8825b23d6907f116b04b5bf55b55d8c97e709222e1c4d6a14e2dcea",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ab3ccc",
        "00ab3dbf"
      ]
    ],
    "bytes_sha256": "78e5483689cee7909341118afde5fc545ff06f05bc149200475c5a77e52fca49",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0066daa0](../0066d/0066daa0.md)
- [0067ebf8](../0067e/0067ebf8.md)
- [006b3c24](../006b3/006b3c24.md)
- [006bc0b0](../006bc/006bc0b0.md)
- [0073cd4c](../0073c/0073cd4c.md)
- [00753c88](../00753/00753c88.md)
- [0075ef94](../0075e/0075ef94.md)
- [007beb40](../007be/007beb40.md)
- [00854464](../00854/00854464.md)
- [008df01c](../008df/008df01c.md)
- [008f7acc](../008f7/008f7acc.md)
- [00912f4c](../00912/00912f4c.md)
- [00925c30](../00925/00925c30.md)
- [00986780](../00986/00986780.md)
- [00a6efbc](../00a6e/00a6efbc.md)
- [00a71070](../00a71/00a71070.md)
- [00a74818](../00a74/00a74818.md)
- [00ad1c40](../00ad1/00ad1c40.md)

## 呼び出し先

- [00854dcc](../00854/00854dcc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2226 bytes

~~~c

void FUN_00ab3ccc(long param_1)

{
  int iVar1;
  
  iVar1 = FUN_00854dcc();
  if (iVar1 != 300) {
    if (*(int *)((long)&fde_table_entry_00338250.initial_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338250.initial_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338250.data_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338250.data_loc + param_1) = 2;
    }
                    /* try { // try from 00ab3d18 to 00bb3d63 has its CatchHandler @ 00ab3d18
                       catch() { ... } // from try @ 00ab3d18 with catch @ 00ab3d18
                       catch() { ... } // from try @ 00ab3dc0 with catch @ 00ab3d18 */
    if (*(int *)((long)&fde_table_entry_00338258.initial_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338258.initial_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338258.data_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338258.data_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338260.initial_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338260.initial_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338260.data_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338260.data_loc + param_1) = 2;
    }
                    /* try { // try from 00ab3d64 to 00bb3d83 has its CatchHandler @ 00ab3e0c */
    if (*(int *)((long)&fde_table_entry_00338268.initial_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338268.initial_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338268.data_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338268.data_loc + param_1) = 2;
    }
    if (*(int *)((long)&fde_table_entry_00338270.initial_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338270.initial_loc + param_1) = 2;
    }
                    /* try { // try from 00ab3da0 to 00bb3dbf has its CatchHandler @ 00ab3dd4 */
    if (*(int *)((long)&fde_table_entry_00338270.data_loc + param_1) == 1) {
      *(undefined4 *)((long)&fde_table_entry_00338270.data_loc + param_1) = 2;
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ab3ccc"></a> `00ab3ccc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00ab3cd0"></a> `00ab3cd0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab3cd4"></a> `00ab3cd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ab3cd8"></a> `00ab3cd8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ab3cdc"></a> `00ab3cdc` | `3c 84 f6 97` | bl 0x00854dcc | `UNCONDITIONAL_CALL`
<a id="insn-00ab3ce0"></a> `00ab3ce0` | `1f b0 04 71` | cmp w0,#0x12c | `FALL_THROUGH`
<a id="insn-00ab3ce4"></a> `00ab3ce4` | `80 06 00 54` | b.eq 0x00ab3db4 | `CONDITIONAL_JUMP`
<a id="insn-00ab3ce8"></a> `00ab3ce8` | `68 e2 4c 91` | add x8,x19,#0x338, LSL #12 | `FALL_THROUGH`
<a id="insn-00ab3cec"></a> `00ab3cec` | `09 51 42 b9` | ldr w9,[x8, #0x250] | `FALL_THROUGH`
<a id="insn-00ab3cf0"></a> `00ab3cf0` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3cf4"></a> `00ab3cf4` | `61 00 00 54` | b.ne 0x00ab3d00 | `CONDITIONAL_JUMP`
<a id="insn-00ab3cf8"></a> `00ab3cf8` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3cfc"></a> `00ab3cfc` | `09 51 02 b9` | str w9,[x8, #0x250] | `FALL_THROUGH`
<a id="insn-00ab3d00"></a> `00ab3d00` | `09 55 42 b9` | ldr w9,[x8, #0x254] | `FALL_THROUGH`
<a id="insn-00ab3d04"></a> `00ab3d04` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d08"></a> `00ab3d08` | `61 00 00 54` | b.ne 0x00ab3d14 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d0c"></a> `00ab3d0c` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d10"></a> `00ab3d10` | `09 55 02 b9` | str w9,[x8, #0x254] | `FALL_THROUGH`
<a id="insn-00ab3d14"></a> `00ab3d14` | `09 59 42 b9` | ldr w9,[x8, #0x258] | `FALL_THROUGH`
<a id="insn-00ab3d18"></a> `00ab3d18` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d1c"></a> `00ab3d1c` | `61 00 00 54` | b.ne 0x00ab3d28 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d20"></a> `00ab3d20` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d24"></a> `00ab3d24` | `09 59 02 b9` | str w9,[x8, #0x258] | `FALL_THROUGH`
<a id="insn-00ab3d28"></a> `00ab3d28` | `09 5d 42 b9` | ldr w9,[x8, #0x25c] | `FALL_THROUGH`
<a id="insn-00ab3d2c"></a> `00ab3d2c` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d30"></a> `00ab3d30` | `61 00 00 54` | b.ne 0x00ab3d3c | `CONDITIONAL_JUMP`
<a id="insn-00ab3d34"></a> `00ab3d34` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d38"></a> `00ab3d38` | `09 5d 02 b9` | str w9,[x8, #0x25c] | `FALL_THROUGH`
<a id="insn-00ab3d3c"></a> `00ab3d3c` | `09 61 42 b9` | ldr w9,[x8, #0x260] | `FALL_THROUGH`
<a id="insn-00ab3d40"></a> `00ab3d40` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d44"></a> `00ab3d44` | `61 00 00 54` | b.ne 0x00ab3d50 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d48"></a> `00ab3d48` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d4c"></a> `00ab3d4c` | `09 61 02 b9` | str w9,[x8, #0x260] | `FALL_THROUGH`
<a id="insn-00ab3d50"></a> `00ab3d50` | `09 65 42 b9` | ldr w9,[x8, #0x264] | `FALL_THROUGH`
<a id="insn-00ab3d54"></a> `00ab3d54` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d58"></a> `00ab3d58` | `61 00 00 54` | b.ne 0x00ab3d64 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d5c"></a> `00ab3d5c` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d60"></a> `00ab3d60` | `09 65 02 b9` | str w9,[x8, #0x264] | `FALL_THROUGH`
<a id="insn-00ab3d64"></a> `00ab3d64` | `09 69 42 b9` | ldr w9,[x8, #0x268] | `FALL_THROUGH`
<a id="insn-00ab3d68"></a> `00ab3d68` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d6c"></a> `00ab3d6c` | `61 00 00 54` | b.ne 0x00ab3d78 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d70"></a> `00ab3d70` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d74"></a> `00ab3d74` | `09 69 02 b9` | str w9,[x8, #0x268] | `FALL_THROUGH`
<a id="insn-00ab3d78"></a> `00ab3d78` | `09 6d 42 b9` | ldr w9,[x8, #0x26c] | `FALL_THROUGH`
<a id="insn-00ab3d7c"></a> `00ab3d7c` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d80"></a> `00ab3d80` | `61 00 00 54` | b.ne 0x00ab3d8c | `CONDITIONAL_JUMP`
<a id="insn-00ab3d84"></a> `00ab3d84` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d88"></a> `00ab3d88` | `09 6d 02 b9` | str w9,[x8, #0x26c] | `FALL_THROUGH`
<a id="insn-00ab3d8c"></a> `00ab3d8c` | `09 71 42 b9` | ldr w9,[x8, #0x270] | `FALL_THROUGH`
<a id="insn-00ab3d90"></a> `00ab3d90` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3d94"></a> `00ab3d94` | `61 00 00 54` | b.ne 0x00ab3da0 | `CONDITIONAL_JUMP`
<a id="insn-00ab3d98"></a> `00ab3d98` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3d9c"></a> `00ab3d9c` | `09 71 02 b9` | str w9,[x8, #0x270] | `FALL_THROUGH`
<a id="insn-00ab3da0"></a> `00ab3da0` | `09 75 42 b9` | ldr w9,[x8, #0x274] | `FALL_THROUGH`
<a id="insn-00ab3da4"></a> `00ab3da4` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00ab3da8"></a> `00ab3da8` | `61 00 00 54` | b.ne 0x00ab3db4 | `CONDITIONAL_JUMP`
<a id="insn-00ab3dac"></a> `00ab3dac` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00ab3db0"></a> `00ab3db0` | `09 75 02 b9` | str w9,[x8, #0x274] | `FALL_THROUGH`
<a id="insn-00ab3db4"></a> `00ab3db4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab3db8"></a> `00ab3db8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00ab3dbc"></a> `00ab3dbc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ab3ccc`](#insn-00ab3ccc) 範囲 `[['00ab3ccc', '00ab3ce7']]`
  - `CONDITIONAL_JUMP` [`00ab3ce4`](#insn-00ab3ce4) → [`00ab3db4`](#insn-00ab3db4)
  - `FALL_THROUGH` [`00ab3ce4`](#insn-00ab3ce4) → [`00ab3ce8`](#insn-00ab3ce8)
- ブロック [`00ab3ce8`](#insn-00ab3ce8) 範囲 `[['00ab3ce8', '00ab3cf7']]`
  - `CONDITIONAL_JUMP` [`00ab3cf4`](#insn-00ab3cf4) → [`00ab3d00`](#insn-00ab3d00)
  - `FALL_THROUGH` [`00ab3cf4`](#insn-00ab3cf4) → [`00ab3cf8`](#insn-00ab3cf8)
- ブロック [`00ab3cf8`](#insn-00ab3cf8) 範囲 `[['00ab3cf8', '00ab3cff']]`
  - `FALL_THROUGH` [`00ab3cfc`](#insn-00ab3cfc) → [`00ab3d00`](#insn-00ab3d00)
- ブロック [`00ab3d00`](#insn-00ab3d00) 範囲 `[['00ab3d00', '00ab3d0b']]`
  - `CONDITIONAL_JUMP` [`00ab3d08`](#insn-00ab3d08) → [`00ab3d14`](#insn-00ab3d14)
  - `FALL_THROUGH` [`00ab3d08`](#insn-00ab3d08) → [`00ab3d0c`](#insn-00ab3d0c)
- ブロック [`00ab3d0c`](#insn-00ab3d0c) 範囲 `[['00ab3d0c', '00ab3d13']]`
  - `FALL_THROUGH` [`00ab3d10`](#insn-00ab3d10) → [`00ab3d14`](#insn-00ab3d14)
- ブロック [`00ab3d14`](#insn-00ab3d14) 範囲 `[['00ab3d14', '00ab3d17']]`
  - `FALL_THROUGH` [`00ab3d14`](#insn-00ab3d14) → [`00ab3d18`](#insn-00ab3d18)
- ブロック [`00ab3d18`](#insn-00ab3d18) 範囲 `[['00ab3d18', '00ab3d1f']]`
  - `CONDITIONAL_JUMP` [`00ab3d1c`](#insn-00ab3d1c) → [`00ab3d28`](#insn-00ab3d28)
  - `FALL_THROUGH` [`00ab3d1c`](#insn-00ab3d1c) → [`00ab3d20`](#insn-00ab3d20)
- ブロック [`00ab3d20`](#insn-00ab3d20) 範囲 `[['00ab3d20', '00ab3d27']]`
  - `FALL_THROUGH` [`00ab3d24`](#insn-00ab3d24) → [`00ab3d28`](#insn-00ab3d28)
- ブロック [`00ab3d28`](#insn-00ab3d28) 範囲 `[['00ab3d28', '00ab3d33']]`
  - `CONDITIONAL_JUMP` [`00ab3d30`](#insn-00ab3d30) → [`00ab3d3c`](#insn-00ab3d3c)
  - `FALL_THROUGH` [`00ab3d30`](#insn-00ab3d30) → [`00ab3d34`](#insn-00ab3d34)
- ブロック [`00ab3d34`](#insn-00ab3d34) 範囲 `[['00ab3d34', '00ab3d3b']]`
  - `FALL_THROUGH` [`00ab3d38`](#insn-00ab3d38) → [`00ab3d3c`](#insn-00ab3d3c)
- ブロック [`00ab3d3c`](#insn-00ab3d3c) 範囲 `[['00ab3d3c', '00ab3d47']]`
  - `CONDITIONAL_JUMP` [`00ab3d44`](#insn-00ab3d44) → [`00ab3d50`](#insn-00ab3d50)
  - `FALL_THROUGH` [`00ab3d44`](#insn-00ab3d44) → [`00ab3d48`](#insn-00ab3d48)
- ブロック [`00ab3d48`](#insn-00ab3d48) 範囲 `[['00ab3d48', '00ab3d4f']]`
  - `FALL_THROUGH` [`00ab3d4c`](#insn-00ab3d4c) → [`00ab3d50`](#insn-00ab3d50)
- ブロック [`00ab3d50`](#insn-00ab3d50) 範囲 `[['00ab3d50', '00ab3d5b']]`
  - `CONDITIONAL_JUMP` [`00ab3d58`](#insn-00ab3d58) → [`00ab3d64`](#insn-00ab3d64)
  - `FALL_THROUGH` [`00ab3d58`](#insn-00ab3d58) → [`00ab3d5c`](#insn-00ab3d5c)
- ブロック [`00ab3d5c`](#insn-00ab3d5c) 範囲 `[['00ab3d5c', '00ab3d63']]`
  - `FALL_THROUGH` [`00ab3d60`](#insn-00ab3d60) → [`00ab3d64`](#insn-00ab3d64)
- ブロック [`00ab3d64`](#insn-00ab3d64) 範囲 `[['00ab3d64', '00ab3d6f']]`
  - `CONDITIONAL_JUMP` [`00ab3d6c`](#insn-00ab3d6c) → [`00ab3d78`](#insn-00ab3d78)
  - `FALL_THROUGH` [`00ab3d6c`](#insn-00ab3d6c) → [`00ab3d70`](#insn-00ab3d70)
- ブロック [`00ab3d70`](#insn-00ab3d70) 範囲 `[['00ab3d70', '00ab3d77']]`
  - `FALL_THROUGH` [`00ab3d74`](#insn-00ab3d74) → [`00ab3d78`](#insn-00ab3d78)
- ブロック [`00ab3d78`](#insn-00ab3d78) 範囲 `[['00ab3d78', '00ab3d83']]`
  - `CONDITIONAL_JUMP` [`00ab3d80`](#insn-00ab3d80) → [`00ab3d8c`](#insn-00ab3d8c)
  - `FALL_THROUGH` [`00ab3d80`](#insn-00ab3d80) → [`00ab3d84`](#insn-00ab3d84)
- ブロック [`00ab3d84`](#insn-00ab3d84) 範囲 `[['00ab3d84', '00ab3d8b']]`
  - `FALL_THROUGH` [`00ab3d88`](#insn-00ab3d88) → [`00ab3d8c`](#insn-00ab3d8c)
- ブロック [`00ab3d8c`](#insn-00ab3d8c) 範囲 `[['00ab3d8c', '00ab3d97']]`
  - `CONDITIONAL_JUMP` [`00ab3d94`](#insn-00ab3d94) → [`00ab3da0`](#insn-00ab3da0)
  - `FALL_THROUGH` [`00ab3d94`](#insn-00ab3d94) → [`00ab3d98`](#insn-00ab3d98)
- ブロック [`00ab3d98`](#insn-00ab3d98) 範囲 `[['00ab3d98', '00ab3d9f']]`
  - `FALL_THROUGH` [`00ab3d9c`](#insn-00ab3d9c) → [`00ab3da0`](#insn-00ab3da0)
- ブロック [`00ab3da0`](#insn-00ab3da0) 範囲 `[['00ab3da0', '00ab3dab']]`
  - `CONDITIONAL_JUMP` [`00ab3da8`](#insn-00ab3da8) → [`00ab3db4`](#insn-00ab3db4)
  - `FALL_THROUGH` [`00ab3da8`](#insn-00ab3da8) → [`00ab3dac`](#insn-00ab3dac)
- ブロック [`00ab3dac`](#insn-00ab3dac) 範囲 `[['00ab3dac', '00ab3db3']]`
  - `FALL_THROUGH` [`00ab3db0`](#insn-00ab3db0) → [`00ab3db4`](#insn-00ab3db4)
- ブロック [`00ab3db4`](#insn-00ab3db4) 範囲 `[['00ab3db4', '00ab3dbf']]`

## 命令位置別の参照

- [`00ab3ccc`](#insn-00ab3ccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3cd0`](#insn-00ab3cd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3cdc`](#insn-00ab3cdc) → [`00854dcc`](../00854/00854dcc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854dcc` · 推定シンボル `None` · 推定型 `None`
- [`00ab3ce4`](#insn-00ab3ce4) → [`00ab3db4`](#insn-00ab3db4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3cec`](#insn-00ab3cec) → `00338250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3cf4`](#insn-00ab3cf4) → [`00ab3d00`](#insn-00ab3d00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3cfc`](#insn-00ab3cfc) → `00338250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d00`](#insn-00ab3d00) → `00338254`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d08`](#insn-00ab3d08) → [`00ab3d14`](#insn-00ab3d14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d10`](#insn-00ab3d10) → `00338254`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d14`](#insn-00ab3d14) → `00338258`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d1c`](#insn-00ab3d1c) → [`00ab3d28`](#insn-00ab3d28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d24`](#insn-00ab3d24) → `00338258`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d28`](#insn-00ab3d28) → `0033825c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d30`](#insn-00ab3d30) → [`00ab3d3c`](#insn-00ab3d3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d38`](#insn-00ab3d38) → `0033825c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d3c`](#insn-00ab3d3c) → `00338260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d44`](#insn-00ab3d44) → [`00ab3d50`](#insn-00ab3d50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d4c`](#insn-00ab3d4c) → `00338260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d50`](#insn-00ab3d50) → `00338264`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d58`](#insn-00ab3d58) → [`00ab3d64`](#insn-00ab3d64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d60`](#insn-00ab3d60) → `00338264`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d64`](#insn-00ab3d64) → `00338268`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d6c`](#insn-00ab3d6c) → [`00ab3d78`](#insn-00ab3d78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d74`](#insn-00ab3d74) → `00338268`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d78`](#insn-00ab3d78) → `0033826c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d80`](#insn-00ab3d80) → [`00ab3d8c`](#insn-00ab3d8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d88`](#insn-00ab3d88) → `0033826c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d8c`](#insn-00ab3d8c) → `00338270`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3d94`](#insn-00ab3d94) → [`00ab3da0`](#insn-00ab3da0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3d9c`](#insn-00ab3d9c) → `00338270`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3da0`](#insn-00ab3da0) → `00338274`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3da8`](#insn-00ab3da8) → [`00ab3db4`](#insn-00ab3db4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3db0`](#insn-00ab3db0) → `00338274`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00ab3db4`](#insn-00ab3db4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab3db8`](#insn-00ab3db8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ab3ccc`](#insn-00ab3ccc)

~~~json
{
  "source": "00ab3ccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3cd0`](#insn-00ab3cd0)

~~~json
{
  "source": "00ab3cd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3cdc`](#insn-00ab3cdc)

~~~json
{
  "source": "00ab3cdc",
  "target": "00854dcc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab3ce4`](#insn-00ab3ce4)

~~~json
{
  "source": "00ab3ce4",
  "target": "00ab3db4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3cec`](#insn-00ab3cec)

~~~json
{
  "source": "00ab3cec",
  "target": "00338250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338250",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "c0d87d0060740a00",
  "capture_start": "00338250",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3cf4`](#insn-00ab3cf4)

~~~json
{
  "source": "00ab3cf4",
  "target": "00ab3d00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3cfc`](#insn-00ab3cfc)

~~~json
{
  "source": "00ab3cfc",
  "target": "00338250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338250",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "c0d87d0060740a00",
  "capture_start": "00338250",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d00`](#insn-00ab3d00)

~~~json
{
  "source": "00ab3d00",
  "target": "00338254",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338250",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "c0d87d0060740a00",
  "capture_start": "00338250",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d08`](#insn-00ab3d08)

~~~json
{
  "source": "00ab3d08",
  "target": "00ab3d14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d10`](#insn-00ab3d10)

~~~json
{
  "source": "00ab3d10",
  "target": "00338254",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338250",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "c0d87d0060740a00",
  "capture_start": "00338250",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d14`](#insn-00ab3d14)

~~~json
{
  "source": "00ab3d14",
  "target": "00338258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338258",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dcd87d0074740a00",
  "capture_start": "00338258",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d1c`](#insn-00ab3d1c)

~~~json
{
  "source": "00ab3d1c",
  "target": "00ab3d28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d24`](#insn-00ab3d24)

~~~json
{
  "source": "00ab3d24",
  "target": "00338258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338258",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dcd87d0074740a00",
  "capture_start": "00338258",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d28`](#insn-00ab3d28)

~~~json
{
  "source": "00ab3d28",
  "target": "0033825c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338258",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dcd87d0074740a00",
  "capture_start": "00338258",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d30`](#insn-00ab3d30)

~~~json
{
  "source": "00ab3d30",
  "target": "00ab3d3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d38`](#insn-00ab3d38)

~~~json
{
  "source": "00ab3d38",
  "target": "0033825c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338258",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "dcd87d0074740a00",
  "capture_start": "00338258",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d3c`](#insn-00ab3d3c)

~~~json
{
  "source": "00ab3d3c",
  "target": "00338260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338260",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e8d87d0088740a00",
  "capture_start": "00338260",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d44`](#insn-00ab3d44)

~~~json
{
  "source": "00ab3d44",
  "target": "00ab3d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d4c`](#insn-00ab3d4c)

~~~json
{
  "source": "00ab3d4c",
  "target": "00338260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338260",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e8d87d0088740a00",
  "capture_start": "00338260",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d50`](#insn-00ab3d50)

~~~json
{
  "source": "00ab3d50",
  "target": "00338264",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338260",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e8d87d0088740a00",
  "capture_start": "00338260",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d58`](#insn-00ab3d58)

~~~json
{
  "source": "00ab3d58",
  "target": "00ab3d64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d60`](#insn-00ab3d60)

~~~json
{
  "source": "00ab3d60",
  "target": "00338264",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338260",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e8d87d0088740a00",
  "capture_start": "00338260",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d64`](#insn-00ab3d64)

~~~json
{
  "source": "00ab3d64",
  "target": "00338268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338268",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "ecd87d009c740a00",
  "capture_start": "00338268",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d6c`](#insn-00ab3d6c)

~~~json
{
  "source": "00ab3d6c",
  "target": "00ab3d78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d74`](#insn-00ab3d74)

~~~json
{
  "source": "00ab3d74",
  "target": "00338268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338268",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "ecd87d009c740a00",
  "capture_start": "00338268",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d78`](#insn-00ab3d78)

~~~json
{
  "source": "00ab3d78",
  "target": "0033826c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338268",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "ecd87d009c740a00",
  "capture_start": "00338268",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d80`](#insn-00ab3d80)

~~~json
{
  "source": "00ab3d80",
  "target": "00ab3d8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d88`](#insn-00ab3d88)

~~~json
{
  "source": "00ab3d88",
  "target": "0033826c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338268",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "ecd87d009c740a00",
  "capture_start": "00338268",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d8c`](#insn-00ab3d8c)

~~~json
{
  "source": "00ab3d8c",
  "target": "00338270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338270",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "10d97d00c4740a00",
  "capture_start": "00338270",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3d94`](#insn-00ab3d94)

~~~json
{
  "source": "00ab3d94",
  "target": "00ab3da0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3d9c`](#insn-00ab3d9c)

~~~json
{
  "source": "00ab3d9c",
  "target": "00338270",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338270",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "10d97d00c4740a00",
  "capture_start": "00338270",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3da0`](#insn-00ab3da0)

~~~json
{
  "source": "00ab3da0",
  "target": "00338274",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338270",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "10d97d00c4740a00",
  "capture_start": "00338270",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3da8`](#insn-00ab3da8)

~~~json
{
  "source": "00ab3da8",
  "target": "00ab3db4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3db0`](#insn-00ab3db0)

~~~json
{
  "source": "00ab3db0",
  "target": "00338274",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00338270",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "10d97d00c4740a00",
  "capture_start": "00338270",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab3db4`](#insn-00ab3db4)

~~~json
{
  "source": "00ab3db4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab3db8`](#insn-00ab3db8)

~~~json
{
  "source": "00ab3db8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
