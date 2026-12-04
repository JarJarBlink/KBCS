# 00b9eeec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b9ec68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ec68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-dc8a0b7fc9c380236428cdc5020cfb7f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9eeec",
  "name": "_ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_",
  "size": 312,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "332b398ef5ad8203d6a991698b1bc78958f6f38a7d8e5a1203d43b0058f28d9c",
  "source_text_sha256": "332b398ef5ad8203d6a991698b1bc78958f6f38a7d8e5a1203d43b0058f28d9c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9eeec",
        "00b9f023"
      ]
    ],
    "bytes_sha256": "a6d12a978b2bf3f5f55d72f45a5ac7e075038eb473823c48c37fede2f98260f4",
    "instruction_count": 78,
    "instruction_bytes": 312,
    "body_bytes": 312,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e000](../00c5e/00c5e000.md)

## 呼び出し先

- [00c59270](../00c59/00c59270.md)
- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1627 bytes

~~~c

void _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_
               (uint *param_1,uint *param_2,uint *param_3,uint *param_4,uint *param_5,long *param_6)

{
  long lVar1;
  uint *puVar2;
  uint *puVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  bool bVar9;
  int iVar10;
  int *piVar11;
  int *piVar12;
  
  while( true ) {
    if (param_1 == param_2) {
      return;
    }
    if (param_3 == param_4) break;
    uVar5 = *param_3;
    uVar6 = *param_1;
    lVar1 = *(long *)(*param_6 + 0x38) + *(long *)(*param_6 + 0x28);
    piVar12 = (int *)(lVar1 - (ulong)uVar5);
    piVar11 = (int *)(lVar1 - (ulong)uVar6);
    puVar2 = (uint *)((long)piVar12 + (ulong)*(ushort *)((long)piVar12 + (4 - (long)*piVar12)));
    puVar3 = (uint *)((long)piVar11 + (ulong)*(ushort *)((long)piVar11 + (4 - (long)*piVar11)));
    puVar2 = (uint *)((long)puVar2 + (ulong)*puVar2);
    puVar3 = (uint *)((long)puVar3 + (ulong)*puVar3);
    uVar7 = *puVar2;
    uVar8 = *puVar3;
    uVar4 = uVar8;
    if (uVar7 <= uVar8) {
      uVar4 = uVar7;
    }
    iVar10 = memcmp(puVar2 + 1,puVar3 + 1,(ulong)uVar4);
    bVar9 = uVar7 < uVar8;
    if (iVar10 != 0) {
      bVar9 = iVar10 < 0;
    }
    if (bVar9) {
      *param_5 = uVar5;
      param_3 = param_3 + 1;
    }
    else {
      param_1 = param_1 + 1;
      *param_5 = uVar6;
    }
    param_5 = param_5 + 1;
  }
  if ((long)param_2 - (long)param_1 == 0) {
    return;
  }
  memmove(param_5,param_1,(long)param_2 - (long)param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b9eeec"></a> `00b9eeec` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00b9eef0"></a> `00b9eef0` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9eef4"></a> `00b9eef4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9eef8"></a> `00b9eef8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9eefc"></a> `00b9eefc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ef00"></a> `00b9ef00` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b9ef04"></a> `00b9ef04` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00b9ef08"></a> `00b9ef08` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00b9ef0c"></a> `00b9ef0c` | `e0 07 00 54` | b.eq 0x00b9f008 | `CONDITIONAL_JUMP`
<a id="insn-00b9ef10"></a> `00b9ef10` | `f5 03 05 aa` | mov x21,x5 | `FALL_THROUGH`
<a id="insn-00b9ef14"></a> `00b9ef14` | `f3 03 04 aa` | mov x19,x4 | `FALL_THROUGH`
<a id="insn-00b9ef18"></a> `00b9ef18` | `f6 03 03 aa` | mov x22,x3 | `FALL_THROUGH`
<a id="insn-00b9ef1c"></a> `00b9ef1c` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00b9ef20"></a> `00b9ef20` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b9ef24"></a> `00b9ef24` | `f8 03 02 aa` | mov x24,x2 | `FALL_THROUGH`
<a id="insn-00b9ef28"></a> `00b9ef28` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00b9ef2c"></a> `00b9ef2c` | `21 01 00 54` | b.ne 0x00b9ef50 | `CONDITIONAL_JUMP`
<a id="insn-00b9ef30"></a> `00b9ef30` | `2b 00 00 14` | b 0x00b9efdc | `UNCONDITIONAL_JUMP`
<a id="insn-00b9ef34"></a> `00b9ef34` | `94 12 00 91` | add x20,x20,#0x4 | `FALL_THROUGH`
<a id="insn-00b9ef38"></a> `00b9ef38` | `7a 02 00 b9` | str w26,[x19] | `FALL_THROUGH`
<a id="insn-00b9ef3c"></a> `00b9ef3c` | `9f 02 17 eb` | cmp x20,x23 | `FALL_THROUGH`
<a id="insn-00b9ef40"></a> `00b9ef40` | `73 12 00 91` | add x19,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00b9ef44"></a> `00b9ef44` | `20 06 00 54` | b.eq 0x00b9f008 | `CONDITIONAL_JUMP`
<a id="insn-00b9ef48"></a> `00b9ef48` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00b9ef4c"></a> `00b9ef4c` | `80 04 00 54` | b.eq 0x00b9efdc | `CONDITIONAL_JUMP`
<a id="insn-00b9ef50"></a> `00b9ef50` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b9ef54"></a> `00b9ef54` | `19 03 40 b9` | ldr w25,[x24] | `FALL_THROUGH`
<a id="insn-00b9ef58"></a> `00b9ef58` | `9a 02 40 b9` | ldr w26,[x20] | `FALL_THROUGH`
<a id="insn-00b9ef5c"></a> `00b9ef5c` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00b9ef60"></a> `00b9ef60` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00b9ef64"></a> `00b9ef64` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00b9ef68"></a> `00b9ef68` | `09 01 19 cb` | sub x9,x8,x25 | `FALL_THROUGH`
<a id="insn-00b9ef6c"></a> `00b9ef6c` | `08 01 1a cb` | sub x8,x8,x26 | `FALL_THROUGH`
<a id="insn-00b9ef70"></a> `00b9ef70` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00b9ef74"></a> `00b9ef74` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00b9ef78"></a> `00b9ef78` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00b9ef7c"></a> `00b9ef7c` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00b9ef80"></a> `00b9ef80` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00b9ef84"></a> `00b9ef84` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00b9ef88"></a> `00b9ef88` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00b9ef8c"></a> `00b9ef8c` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00b9ef90"></a> `00b9ef90` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00b9ef94"></a> `00b9ef94` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00b9ef98"></a> `00b9ef98` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00b9ef9c"></a> `00b9ef9c` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00b9efa0"></a> `00b9efa0` | `1b 44 40 b8` | ldr w27,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00b9efa4"></a> `00b9efa4` | `3c 44 40 b8` | ldr w28,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00b9efa8"></a> `00b9efa8` | `9f 03 1b 6b` | cmp w28,w27 | `FALL_THROUGH`
<a id="insn-00b9efac"></a> `00b9efac` | `82 33 9b 1a` | csel w2,w28,w27,cc | `FALL_THROUGH`
<a id="insn-00b9efb0"></a> `00b9efb0` | `f4 e8 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00b9efb4"></a> `00b9efb4` | `7f 03 1c 6b` | cmp w27,w28 | `FALL_THROUGH`
<a id="insn-00b9efb8"></a> `00b9efb8` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00b9efbc"></a> `00b9efbc` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00b9efc0"></a> `00b9efc0` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00b9efc4"></a> `00b9efc4` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00b9efc8"></a> `00b9efc8` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9efcc"></a> `00b9efcc` | `41 fb ff 54` | b.ne 0x00b9ef34 | `CONDITIONAL_JUMP`
<a id="insn-00b9efd0"></a> `00b9efd0` | `79 02 00 b9` | str w25,[x19] | `FALL_THROUGH`
<a id="insn-00b9efd4"></a> `00b9efd4` | `18 13 00 91` | add x24,x24,#0x4 | `FALL_THROUGH`
<a id="insn-00b9efd8"></a> `00b9efd8` | `d9 ff ff 17` | b 0x00b9ef3c | `UNCONDITIONAL_JUMP`
<a id="insn-00b9efdc"></a> `00b9efdc` | `e2 02 14 eb` | subs x2,x23,x20 | `FALL_THROUGH`
<a id="insn-00b9efe0"></a> `00b9efe0` | `40 01 00 54` | b.eq 0x00b9f008 | `CONDITIONAL_JUMP`
<a id="insn-00b9efe4"></a> `00b9efe4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b9efe8"></a> `00b9efe8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b9efec"></a> `00b9efec` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b9eff0"></a> `00b9eff0` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b9eff4"></a> `00b9eff4` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9eff8"></a> `00b9eff8` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9effc"></a> `00b9effc` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9f000"></a> `00b9f000` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00b9f004"></a> `00b9f004` | `9b e8 02 14` | b 0x00c59270 | `CALL_TERMINATOR`
<a id="insn-00b9f008"></a> `00b9f008` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b9f00c"></a> `00b9f00c` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b9f010"></a> `00b9f010` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9f014"></a> `00b9f014` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9f018"></a> `00b9f018` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9f01c"></a> `00b9f01c` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00b9f020"></a> `00b9f020` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9eeec`](#insn-00b9eeec) 範囲 `[['00b9eeec', '00b9ef0f']]`
  - `CONDITIONAL_JUMP` [`00b9ef0c`](#insn-00b9ef0c) → [`00b9f008`](#insn-00b9f008)
  - `FALL_THROUGH` [`00b9ef0c`](#insn-00b9ef0c) → [`00b9ef10`](#insn-00b9ef10)
- ブロック [`00b9ef10`](#insn-00b9ef10) 範囲 `[['00b9ef10', '00b9ef2f']]`
  - `CONDITIONAL_JUMP` [`00b9ef2c`](#insn-00b9ef2c) → [`00b9ef50`](#insn-00b9ef50)
  - `FALL_THROUGH` [`00b9ef2c`](#insn-00b9ef2c) → [`00b9ef30`](#insn-00b9ef30)
- ブロック [`00b9ef30`](#insn-00b9ef30) 範囲 `[['00b9ef30', '00b9ef33']]`
  - `UNCONDITIONAL_JUMP` [`00b9ef30`](#insn-00b9ef30) → [`00b9efdc`](#insn-00b9efdc)
- ブロック [`00b9ef34`](#insn-00b9ef34) 範囲 `[['00b9ef34', '00b9ef3b']]`
  - `FALL_THROUGH` [`00b9ef38`](#insn-00b9ef38) → [`00b9ef3c`](#insn-00b9ef3c)
- ブロック [`00b9ef3c`](#insn-00b9ef3c) 範囲 `[['00b9ef3c', '00b9ef47']]`
  - `CONDITIONAL_JUMP` [`00b9ef44`](#insn-00b9ef44) → [`00b9f008`](#insn-00b9f008)
  - `FALL_THROUGH` [`00b9ef44`](#insn-00b9ef44) → [`00b9ef48`](#insn-00b9ef48)
- ブロック [`00b9ef48`](#insn-00b9ef48) 範囲 `[['00b9ef48', '00b9ef4f']]`
  - `CONDITIONAL_JUMP` [`00b9ef4c`](#insn-00b9ef4c) → [`00b9efdc`](#insn-00b9efdc)
  - `FALL_THROUGH` [`00b9ef4c`](#insn-00b9ef4c) → [`00b9ef50`](#insn-00b9ef50)
- ブロック [`00b9ef50`](#insn-00b9ef50) 範囲 `[['00b9ef50', '00b9efcf']]`
  - `CONDITIONAL_JUMP` [`00b9efcc`](#insn-00b9efcc) → [`00b9ef34`](#insn-00b9ef34)
  - `FALL_THROUGH` [`00b9efcc`](#insn-00b9efcc) → [`00b9efd0`](#insn-00b9efd0)
- ブロック [`00b9efd0`](#insn-00b9efd0) 範囲 `[['00b9efd0', '00b9efdb']]`
  - `UNCONDITIONAL_JUMP` [`00b9efd8`](#insn-00b9efd8) → [`00b9ef3c`](#insn-00b9ef3c)
- ブロック [`00b9efdc`](#insn-00b9efdc) 範囲 `[['00b9efdc', '00b9efe3']]`
  - `CONDITIONAL_JUMP` [`00b9efe0`](#insn-00b9efe0) → [`00b9f008`](#insn-00b9f008)
  - `FALL_THROUGH` [`00b9efe0`](#insn-00b9efe0) → [`00b9efe4`](#insn-00b9efe4)
- ブロック [`00b9efe4`](#insn-00b9efe4) 範囲 `[['00b9efe4', '00b9f007']]`
- ブロック [`00b9f008`](#insn-00b9f008) 範囲 `[['00b9f008', '00b9f023']]`

## 命令位置別の参照

- [`00b9eeec`](#insn-00b9eeec) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eef0`](#insn-00b9eef0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eef4`](#insn-00b9eef4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eef8`](#insn-00b9eef8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eefc`](#insn-00b9eefc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef00`](#insn-00b9ef00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef0c`](#insn-00b9ef0c) → [`00b9f008`](#insn-00b9f008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef2c`](#insn-00b9ef2c) → [`00b9ef50`](#insn-00b9ef50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef30`](#insn-00b9ef30) → [`00b9efdc`](#insn-00b9efdc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef44`](#insn-00b9ef44) → [`00b9f008`](#insn-00b9f008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ef4c`](#insn-00b9ef4c) → [`00b9efdc`](#insn-00b9efdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9efb0`](#insn-00b9efb0) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00b9efcc`](#insn-00b9efcc) → [`00b9ef34`](#insn-00b9ef34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9efd8`](#insn-00b9efd8) → [`00b9ef3c`](#insn-00b9ef3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9efe0`](#insn-00b9efe0) → [`00b9f008`](#insn-00b9f008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9efec`](#insn-00b9efec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eff0`](#insn-00b9eff0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eff4`](#insn-00b9eff4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9eff8`](#insn-00b9eff8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9effc`](#insn-00b9effc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9f004`](#insn-00b9f004) → [`00c59270`](../00c59/00c59270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59270` · 推定シンボル `None` · 推定型 `None`
- [`00b9f008`](#insn-00b9f008) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9f00c`](#insn-00b9f00c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9f010`](#insn-00b9f010) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9f014`](#insn-00b9f014) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9f018`](#insn-00b9f018) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9eeec`](#insn-00b9eeec)

~~~json
{
  "source": "00b9eeec",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eef0`](#insn-00b9eef0)

~~~json
{
  "source": "00b9eef0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eef4`](#insn-00b9eef4)

~~~json
{
  "source": "00b9eef4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eef8`](#insn-00b9eef8)

~~~json
{
  "source": "00b9eef8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eefc`](#insn-00b9eefc)

~~~json
{
  "source": "00b9eefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef00`](#insn-00b9ef00)

~~~json
{
  "source": "00b9ef00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef0c`](#insn-00b9ef0c)

~~~json
{
  "source": "00b9ef0c",
  "target": "00b9f008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef2c`](#insn-00b9ef2c)

~~~json
{
  "source": "00b9ef2c",
  "target": "00b9ef50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef30`](#insn-00b9ef30)

~~~json
{
  "source": "00b9ef30",
  "target": "00b9efdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef44`](#insn-00b9ef44)

~~~json
{
  "source": "00b9ef44",
  "target": "00b9f008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ef4c`](#insn-00b9ef4c)

~~~json
{
  "source": "00b9ef4c",
  "target": "00b9efdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9efb0`](#insn-00b9efb0)

~~~json
{
  "source": "00b9efb0",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9efcc`](#insn-00b9efcc)

~~~json
{
  "source": "00b9efcc",
  "target": "00b9ef34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9efd8`](#insn-00b9efd8)

~~~json
{
  "source": "00b9efd8",
  "target": "00b9ef3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9efe0`](#insn-00b9efe0)

~~~json
{
  "source": "00b9efe0",
  "target": "00b9f008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9efec`](#insn-00b9efec)

~~~json
{
  "source": "00b9efec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eff0`](#insn-00b9eff0)

~~~json
{
  "source": "00b9eff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eff4`](#insn-00b9eff4)

~~~json
{
  "source": "00b9eff4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9eff8`](#insn-00b9eff8)

~~~json
{
  "source": "00b9eff8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9effc`](#insn-00b9effc)

~~~json
{
  "source": "00b9effc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9f004`](#insn-00b9f004)

~~~json
{
  "source": "00b9f004",
  "target": "00c59270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9f008`](#insn-00b9f008)

~~~json
{
  "source": "00b9f008",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9f00c`](#insn-00b9f00c)

~~~json
{
  "source": "00b9f00c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9f010`](#insn-00b9f010)

~~~json
{
  "source": "00b9f010",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9f014`](#insn-00b9f014)

~~~json
{
  "source": "00b9f014",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9f018`](#insn-00b9f018)

~~~json
{
  "source": "00b9f018",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
