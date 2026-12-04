# 00b9dacc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b9d848`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d848.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0009.md#compare-d532ccb71d9d282e0b56d378c7f17da2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9dacc",
  "name": "_ZN11flatbuffers21FlatBufferBuilderImplILb0EE26CreateVectorOfSortedTablesIN10reflection8KeyValueENSt6__ndk19allocatorINS_6OffsetIS4_EEEEEENS7_INS_6VectorINS7_IT_EEjEEEEPNS5_6vectorISC_T0_EE",
  "size": 472,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "903e9198131bdb9a9efb8f9eb73d3cfc87071a4e10ab10d27da886a6ca0fbae5",
  "source_text_sha256": "903e9198131bdb9a9efb8f9eb73d3cfc87071a4e10ab10d27da886a6ca0fbae5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9dacc",
        "00b9dca3"
      ]
    ],
    "bytes_sha256": "1ef17a945d262601e6f7f2f6811d8459ebc5432d359297b76a92dd385b49ea18",
    "instruction_count": 118,
    "instruction_bytes": 472,
    "body_bytes": 472,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d650](../00c5d/00c5d650.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bb80](../00c5b/00c5bb80.md)
- [00c5d4d0](../00c5d/00c5d4d0.md)
- [00c5d580](../00c5d/00c5d580.md)
- [00c5d5b0](../00c5d/00c5d5b0.md)
- [00c5de70](../00c5d/00c5de70.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3498 bytes

~~~c

undefined4
_ZN11flatbuffers21FlatBufferBuilderImplILb0EE26CreateVectorOfSortedTablesIN10reflection8KeyValueENSt6__ndk19allocatorINS_6OffsetIS4_EEEEEENS7_INS_6VectorINS7_IT_EEjEEEEPNS5_6vectorISC_T0_EE
          (long param_1,long *param_2)

{
  uint uVar1;
  undefined *puVar2;
  undefined *puVar3;
  int iVar4;
  long lVar5;
  undefined *puVar6;
  undefined4 uVar7;
  void *__ptr;
  int iVar8;
  ulong uVar9;
  long lVar10;
  ulong uVar11;
  ulong uVar12;
  ulong uVar13;
  long local_70;
  long local_68;
  
  puVar6 = PTR__ZSt7nothrow_00c9c850;
  lVar5 = tpidr_el0;
  local_68 = *(long *)(lVar5 + 0x28);
  puVar3 = (undefined *)*param_2;
  uVar13 = param_2[1] - (long)puVar3;
  puVar2 = 
  PTR__ZZN11flatbuffers4dataINS_6OffsetIN10reflection8KeyValueEEENSt6__ndk19allocatorIS4_EEEEPT_RNS5_6vectorIS8_T0_EEE1t_00c9cbb8
  ;
  if (puVar3 != (undefined *)param_2[1]) {
    puVar2 = puVar3;
  }
  uVar11 = (long)uVar13 >> 2;
  local_70 = param_1;
  if (0x200 < (long)uVar13) {
    uVar12 = uVar11;
    if (0x1ffffffffffffffe < (long)uVar11) {
      uVar12 = 0x1fffffffffffffff;
    }
    do {
      __ptr = (void *)_ZnwmRKSt9nothrow_t(uVar12 << 2,puVar6);
      if (__ptr != (void *)0x0) {
        _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                  (puVar2,puVar2 + uVar13,&local_70,uVar11,__ptr,uVar12);
        _ZdlPv(__ptr);
        goto LAB_00b9db9c;
      }
      uVar12 = uVar12 >> 1;
    } while (uVar12 != 0);
  }
  _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
            (puVar2,puVar2 + uVar13,&local_70,uVar11,0,0);
LAB_00b9db9c:
  _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11StartVectorINS_6OffsetEjEEvmmm(param_1,uVar11,4,4);
  uVar12 = uVar13;
  while (uVar12 != 0) {
    uVar11 = uVar11 - 1;
    iVar4 = *(int *)(puVar2 + uVar11 * 4);
    if (*(ulong *)(param_1 + 0x68) < 4) {
      *(undefined8 *)(param_1 + 0x68) = 4;
    }
    iVar8 = *(int *)(param_1 + 0x30);
    uVar1 = -iVar8 & 3;
    uVar12 = (ulong)uVar1;
    if (uVar1 != 0) {
      lVar10 = *(long *)(param_1 + 0x40);
      if ((uint)((int)lVar10 - *(int *)(param_1 + 0x48)) < uVar12) {
        _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,uVar12);
        lVar10 = *(long *)(param_1 + 0x40);
        iVar8 = *(int *)(param_1 + 0x30);
      }
      *(undefined1 **)(param_1 + 0x40) = (undefined1 *)(lVar10 - uVar12);
      *(uint *)(param_1 + 0x30) = iVar8 + uVar1;
      *(undefined1 *)(lVar10 - uVar12) = 0;
      if (uVar1 != 1) {
        uVar9 = 1;
        do {
          *(undefined1 *)(*(long *)(param_1 + 0x40) + uVar9) = 0;
          uVar9 = uVar9 + 1;
        } while (uVar12 != uVar9);
      }
    }
    _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_
              (param_1,(*(int *)(param_1 + 0x30) - iVar4) + 4);
    uVar12 = uVar11;
  }
  *(undefined1 *)(param_1 + 0x60) = 0;
  uVar7 = _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_(param_1,uVar13 >> 2);
  if (*(long *)(lVar5 + 0x28) == local_68) {
    return uVar7;
  }
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 00b9dca0 to 00c9e1f7 has its CatchHandler @ 00ba00a0 */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b9dacc"></a> `00b9dacc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b9dad0"></a> `00b9dad0` | `fb 0b 00 f9` | str x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9dad4"></a> `00b9dad4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9dad8"></a> `00b9dad8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dadc"></a> `00b9dadc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dae0"></a> `00b9dae0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b9dae4"></a> `00b9dae4` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b9dae8"></a> `00b9dae8` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00b9daec"></a> `00b9daec` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b9daf0"></a> `00b9daf0` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00b9daf4"></a> `00b9daf4` | `ea 07 00 f0` | adrp x10,0xc9c000 | `FALL_THROUGH`
<a id="insn-00b9daf8"></a> `00b9daf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b9dafc"></a> `00b9dafc` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b9db00"></a> `00b9db00` | `28 24 40 a9` | ldp x8,x9,[x1] | `FALL_THROUGH`
<a id="insn-00b9db04"></a> `00b9db04` | `4a dd 45 f9` | ldr x10,[x10, #0xbb8] | `FALL_THROUGH`
<a id="insn-00b9db08"></a> `00b9db08` | `e0 03 00 f9` | str x0,[sp] | `FALL_THROUGH`
<a id="insn-00b9db0c"></a> `00b9db0c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b9db10"></a> `00b9db10` | `3b 01 08 cb` | sub x27,x9,x8 | `FALL_THROUGH`
<a id="insn-00b9db14"></a> `00b9db14` | `54 01 88 9a` | csel x20,x10,x8,eq | `FALL_THROUGH`
<a id="insn-00b9db18"></a> `00b9db18` | `75 ff 42 93` | asr x21,x27,#0x2 | `FALL_THROUGH`
<a id="insn-00b9db1c"></a> `00b9db1c` | `7f 07 08 f1` | cmp x27,#0x201 | `FALL_THROUGH`
<a id="insn-00b9db20"></a> `00b9db20` | `96 02 1b 8b` | add x22,x20,x27 | `FALL_THROUGH`
<a id="insn-00b9db24"></a> `00b9db24` | `8b 01 00 54` | b.lt 0x00b9db54 | `CONDITIONAL_JUMP`
<a id="insn-00b9db28"></a> `00b9db28` | `f8 07 00 f0` | adrp x24,0xc9c000 | `FALL_THROUGH`
<a id="insn-00b9db2c"></a> `00b9db2c` | `18 2b 44 f9` | ldr x24,[x24, #0x850] | `FALL_THROUGH`
<a id="insn-00b9db30"></a> `00b9db30` | `08 00 fc 92` | mov x8,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00b9db34"></a> `00b9db34` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00b9db38"></a> `00b9db38` | `b7 b2 88 9a` | csel x23,x21,x8,lt | `FALL_THROUGH`
<a id="insn-00b9db3c"></a> `00b9db3c` | `e0 f6 7e d3` | lsl x0,x23,#0x2 | `FALL_THROUGH`
<a id="insn-00b9db40"></a> `00b9db40` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00b9db44"></a> `00b9db44` | `0f f8 02 94` | bl 0x00c5bb80 | `UNCONDITIONAL_CALL`
<a id="insn-00b9db48"></a> `00b9db48` | `60 01 00 b5` | cbnz x0,0x00b9db74 | `CONDITIONAL_JUMP`
<a id="insn-00b9db4c"></a> `00b9db4c` | `f7 fe 41 d3` | lsr x23,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00b9db50"></a> `00b9db50` | `77 ff ff b5` | cbnz x23,0x00b9db3c | `CONDITIONAL_JUMP`
<a id="insn-00b9db54"></a> `00b9db54` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-00b9db58"></a> `00b9db58` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9db5c"></a> `00b9db5c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b9db60"></a> `00b9db60` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00b9db64"></a> `00b9db64` | `e4 03 1f aa` | mov x4,xzr | `FALL_THROUGH`
<a id="insn-00b9db68"></a> `00b9db68` | `e5 03 1f aa` | mov x5,xzr | `FALL_THROUGH`
<a id="insn-00b9db6c"></a> `00b9db6c` | `c1 00 03 94` | bl 0x00c5de70 | `UNCONDITIONAL_CALL`
<a id="insn-00b9db70"></a> `00b9db70` | `0b 00 00 14` | b 0x00b9db9c | `UNCONDITIONAL_JUMP`
<a id="insn-00b9db74"></a> `00b9db74` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00b9db78"></a> `00b9db78` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-00b9db7c"></a> `00b9db7c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9db80"></a> `00b9db80` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b9db84"></a> `00b9db84` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00b9db88"></a> `00b9db88` | `e4 03 19 aa` | mov x4,x25 | `FALL_THROUGH`
<a id="insn-00b9db8c"></a> `00b9db8c` | `e5 03 17 aa` | mov x5,x23 | `FALL_THROUGH`
<a id="insn-00b9db90"></a> `00b9db90` | `b8 00 03 94` | bl 0x00c5de70 | `UNCONDITIONAL_CALL`
<a id="insn-00b9db94"></a> `00b9db94` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00b9db98"></a> `00b9db98` | `92 ed 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9db9c"></a> `00b9db9c` | `82 00 80 52` | mov w2,#0x4 | `FALL_THROUGH`
<a id="insn-00b9dba0"></a> `00b9dba0` | `83 00 80 52` | mov w3,#0x4 | `FALL_THROUGH`
<a id="insn-00b9dba4"></a> `00b9dba4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b9dba8"></a> `00b9dba8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b9dbac"></a> `00b9dbac` | `81 fe 02 94` | bl 0x00c5d5b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9dbb0"></a> `00b9dbb0` | `7b 05 00 b4` | cbz x27,0x00b9dc5c | `CONDITIONAL_JUMP`
<a id="insn-00b9dbb4"></a> `00b9dbb4` | `97 00 80 52` | mov w23,#0x4 | `FALL_THROUGH`
<a id="insn-00b9dbb8"></a> `00b9dbb8` | `07 00 00 14` | b 0x00b9dbd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b9dbbc"></a> `00b9dbbc` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dbc0"></a> `00b9dbc0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b9dbc4"></a> `00b9dbc4` | `08 01 18 4b` | sub w8,w8,w24 | `FALL_THROUGH`
<a id="insn-00b9dbc8"></a> `00b9dbc8` | `01 11 00 11` | add w1,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b9dbcc"></a> `00b9dbcc` | `6d fe 02 94` | bl 0x00c5d580 | `UNCONDITIONAL_CALL`
<a id="insn-00b9dbd0"></a> `00b9dbd0` | `75 04 00 b4` | cbz x21,0x00b9dc5c | `CONDITIONAL_JUMP`
<a id="insn-00b9dbd4"></a> `00b9dbd4` | `68 36 40 f9` | ldr x8,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00b9dbd8"></a> `00b9dbd8` | `b5 06 00 d1` | sub x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00b9dbdc"></a> `00b9dbdc` | `98 7a 75 b8` | ldr w24,[x20, x21, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00b9dbe0"></a> `00b9dbe0` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b9dbe4"></a> `00b9dbe4` | `48 00 00 54` | b.hi 0x00b9dbec | `CONDITIONAL_JUMP`
<a id="insn-00b9dbe8"></a> `00b9dbe8` | `77 36 00 f9` | str x23,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00b9dbec"></a> `00b9dbec` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dbf0"></a> `00b9dbf0` | `e9 03 08 4b` | neg w9,w8 | `FALL_THROUGH`
<a id="insn-00b9dbf4"></a> `00b9dbf4` | `36 05 00 72` | ands w22,w9,#0x3 | `FALL_THROUGH`
<a id="insn-00b9dbf8"></a> `00b9dbf8` | `20 fe ff 54` | b.eq 0x00b9dbbc | `CONDITIONAL_JUMP`
<a id="insn-00b9dbfc"></a> `00b9dbfc` | `69 22 40 f9` | ldr x9,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dc00"></a> `00b9dc00` | `6a 4a 40 b9` | ldr w10,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00b9dc04"></a> `00b9dc04` | `2a 01 0a 4b` | sub w10,w9,w10 | `FALL_THROUGH`
<a id="insn-00b9dc08"></a> `00b9dc08` | `5f 01 16 eb` | cmp x10,x22 | `FALL_THROUGH`
<a id="insn-00b9dc0c"></a> `00b9dc0c` | `c2 00 00 54` | b.cs 0x00b9dc24 | `CONDITIONAL_JUMP`
<a id="insn-00b9dc10"></a> `00b9dc10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b9dc14"></a> `00b9dc14` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b9dc18"></a> `00b9dc18` | `2e fe 02 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9dc1c"></a> `00b9dc1c` | `69 22 40 f9` | ldr x9,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dc20"></a> `00b9dc20` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dc24"></a> `00b9dc24` | `29 01 16 cb` | sub x9,x9,x22 | `FALL_THROUGH`
<a id="insn-00b9dc28"></a> `00b9dc28` | `08 01 16 0b` | add w8,w8,w22 | `FALL_THROUGH`
<a id="insn-00b9dc2c"></a> `00b9dc2c` | `df 06 00 71` | cmp w22,#0x1 | `FALL_THROUGH`
<a id="insn-00b9dc30"></a> `00b9dc30` | `69 22 00 f9` | str x9,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dc34"></a> `00b9dc34` | `68 32 00 b9` | str w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dc38"></a> `00b9dc38` | `3f 01 00 39` | strb wzr,[x9] | `FALL_THROUGH`
<a id="insn-00b9dc3c"></a> `00b9dc3c` | `00 fc ff 54` | b.eq 0x00b9dbbc | `CONDITIONAL_JUMP`
<a id="insn-00b9dc40"></a> `00b9dc40` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9dc44"></a> `00b9dc44` | `69 22 40 f9` | ldr x9,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dc48"></a> `00b9dc48` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00b9dc4c"></a> `00b9dc4c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9dc50"></a> `00b9dc50` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00b9dc54"></a> `00b9dc54` | `81 ff ff 54` | b.ne 0x00b9dc44 | `CONDITIONAL_JUMP`
<a id="insn-00b9dc58"></a> `00b9dc58` | `d9 ff ff 17` | b 0x00b9dbbc | `UNCONDITIONAL_JUMP`
<a id="insn-00b9dc5c"></a> `00b9dc5c` | `61 ff 42 d3` | lsr x1,x27,#0x2 | `FALL_THROUGH`
<a id="insn-00b9dc60"></a> `00b9dc60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b9dc64"></a> `00b9dc64` | `7f 82 01 39` | strb wzr,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00b9dc68"></a> `00b9dc68` | `46 fe 02 94` | bl 0x00c5d580 | `UNCONDITIONAL_CALL`
<a id="insn-00b9dc6c"></a> `00b9dc6c` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00b9dc70"></a> `00b9dc70` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b9dc74"></a> `00b9dc74` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b9dc78"></a> `00b9dc78` | `41 01 00 54` | b.ne 0x00b9dca0 | `CONDITIONAL_JUMP`
<a id="insn-00b9dc7c"></a> `00b9dc7c` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b9dc80"></a> `00b9dc80` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b9dc84"></a> `00b9dc84` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b9dc88"></a> `00b9dc88` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dc8c"></a> `00b9dc8c` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9dc90"></a> `00b9dc90` | `fb 0b 40 f9` | ldr x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9dc94"></a> `00b9dc94` | `e0 03 00 2a` | mov w0,w0 | `FALL_THROUGH`
<a id="insn-00b9dc98"></a> `00b9dc98` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b9dc9c"></a> `00b9dc9c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b9dca0"></a> `00b9dca0` | `5c ed 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9dacc`](#insn-00b9dacc) 範囲 `[['00b9dacc', '00b9db27']]`
  - `CONDITIONAL_JUMP` [`00b9db24`](#insn-00b9db24) → [`00b9db54`](#insn-00b9db54)
  - `FALL_THROUGH` [`00b9db24`](#insn-00b9db24) → [`00b9db28`](#insn-00b9db28)
- ブロック [`00b9db28`](#insn-00b9db28) 範囲 `[['00b9db28', '00b9db3b']]`
  - `FALL_THROUGH` [`00b9db38`](#insn-00b9db38) → [`00b9db3c`](#insn-00b9db3c)
- ブロック [`00b9db3c`](#insn-00b9db3c) 範囲 `[['00b9db3c', '00b9db4b']]`
  - `CONDITIONAL_JUMP` [`00b9db48`](#insn-00b9db48) → [`00b9db74`](#insn-00b9db74)
  - `FALL_THROUGH` [`00b9db48`](#insn-00b9db48) → [`00b9db4c`](#insn-00b9db4c)
- ブロック [`00b9db4c`](#insn-00b9db4c) 範囲 `[['00b9db4c', '00b9db53']]`
  - `CONDITIONAL_JUMP` [`00b9db50`](#insn-00b9db50) → [`00b9db3c`](#insn-00b9db3c)
  - `FALL_THROUGH` [`00b9db50`](#insn-00b9db50) → [`00b9db54`](#insn-00b9db54)
- ブロック [`00b9db54`](#insn-00b9db54) 範囲 `[['00b9db54', '00b9db73']]`
  - `UNCONDITIONAL_JUMP` [`00b9db70`](#insn-00b9db70) → [`00b9db9c`](#insn-00b9db9c)
- ブロック [`00b9db74`](#insn-00b9db74) 範囲 `[['00b9db74', '00b9db9b']]`
  - `FALL_THROUGH` [`00b9db98`](#insn-00b9db98) → [`00b9db9c`](#insn-00b9db9c)
- ブロック [`00b9db9c`](#insn-00b9db9c) 範囲 `[['00b9db9c', '00b9dbb3']]`
  - `CONDITIONAL_JUMP` [`00b9dbb0`](#insn-00b9dbb0) → [`00b9dc5c`](#insn-00b9dc5c)
  - `FALL_THROUGH` [`00b9dbb0`](#insn-00b9dbb0) → [`00b9dbb4`](#insn-00b9dbb4)
- ブロック [`00b9dbb4`](#insn-00b9dbb4) 範囲 `[['00b9dbb4', '00b9dbbb']]`
  - `UNCONDITIONAL_JUMP` [`00b9dbb8`](#insn-00b9dbb8) → [`00b9dbd4`](#insn-00b9dbd4)
- ブロック [`00b9dbbc`](#insn-00b9dbbc) 範囲 `[['00b9dbbc', '00b9dbd3']]`
  - `CONDITIONAL_JUMP` [`00b9dbd0`](#insn-00b9dbd0) → [`00b9dc5c`](#insn-00b9dc5c)
  - `FALL_THROUGH` [`00b9dbd0`](#insn-00b9dbd0) → [`00b9dbd4`](#insn-00b9dbd4)
- ブロック [`00b9dbd4`](#insn-00b9dbd4) 範囲 `[['00b9dbd4', '00b9dbe7']]`
  - `CONDITIONAL_JUMP` [`00b9dbe4`](#insn-00b9dbe4) → [`00b9dbec`](#insn-00b9dbec)
  - `FALL_THROUGH` [`00b9dbe4`](#insn-00b9dbe4) → [`00b9dbe8`](#insn-00b9dbe8)
- ブロック [`00b9dbe8`](#insn-00b9dbe8) 範囲 `[['00b9dbe8', '00b9dbeb']]`
  - `FALL_THROUGH` [`00b9dbe8`](#insn-00b9dbe8) → [`00b9dbec`](#insn-00b9dbec)
- ブロック [`00b9dbec`](#insn-00b9dbec) 範囲 `[['00b9dbec', '00b9dbfb']]`
  - `CONDITIONAL_JUMP` [`00b9dbf8`](#insn-00b9dbf8) → [`00b9dbbc`](#insn-00b9dbbc)
  - `FALL_THROUGH` [`00b9dbf8`](#insn-00b9dbf8) → [`00b9dbfc`](#insn-00b9dbfc)
- ブロック [`00b9dbfc`](#insn-00b9dbfc) 範囲 `[['00b9dbfc', '00b9dc0f']]`
  - `CONDITIONAL_JUMP` [`00b9dc0c`](#insn-00b9dc0c) → [`00b9dc24`](#insn-00b9dc24)
  - `FALL_THROUGH` [`00b9dc0c`](#insn-00b9dc0c) → [`00b9dc10`](#insn-00b9dc10)
- ブロック [`00b9dc10`](#insn-00b9dc10) 範囲 `[['00b9dc10', '00b9dc23']]`
  - `FALL_THROUGH` [`00b9dc20`](#insn-00b9dc20) → [`00b9dc24`](#insn-00b9dc24)
- ブロック [`00b9dc24`](#insn-00b9dc24) 範囲 `[['00b9dc24', '00b9dc3f']]`
  - `CONDITIONAL_JUMP` [`00b9dc3c`](#insn-00b9dc3c) → [`00b9dbbc`](#insn-00b9dbbc)
  - `FALL_THROUGH` [`00b9dc3c`](#insn-00b9dc3c) → [`00b9dc40`](#insn-00b9dc40)
- ブロック [`00b9dc40`](#insn-00b9dc40) 範囲 `[['00b9dc40', '00b9dc43']]`
  - `FALL_THROUGH` [`00b9dc40`](#insn-00b9dc40) → [`00b9dc44`](#insn-00b9dc44)
- ブロック [`00b9dc44`](#insn-00b9dc44) 範囲 `[['00b9dc44', '00b9dc57']]`
  - `CONDITIONAL_JUMP` [`00b9dc54`](#insn-00b9dc54) → [`00b9dc44`](#insn-00b9dc44)
  - `FALL_THROUGH` [`00b9dc54`](#insn-00b9dc54) → [`00b9dc58`](#insn-00b9dc58)
- ブロック [`00b9dc58`](#insn-00b9dc58) 範囲 `[['00b9dc58', '00b9dc5b']]`
  - `UNCONDITIONAL_JUMP` [`00b9dc58`](#insn-00b9dc58) → [`00b9dbbc`](#insn-00b9dbbc)
- ブロック [`00b9dc5c`](#insn-00b9dc5c) 範囲 `[['00b9dc5c', '00b9dc7b']]`
  - `CONDITIONAL_JUMP` [`00b9dc78`](#insn-00b9dc78) → [`00b9dca0`](#insn-00b9dca0)
  - `FALL_THROUGH` [`00b9dc78`](#insn-00b9dc78) → [`00b9dc7c`](#insn-00b9dc7c)
- ブロック [`00b9dc7c`](#insn-00b9dc7c) 範囲 `[['00b9dc7c', '00b9dc9f']]`
- ブロック [`00b9dca0`](#insn-00b9dca0) 範囲 `[['00b9dca0', '00b9dca3']]`

## 命令位置別の参照

- [`00b9dad0`](#insn-00b9dad0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dad4`](#insn-00b9dad4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dad8`](#insn-00b9dad8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dadc`](#insn-00b9dadc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dae0`](#insn-00b9dae0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dae4`](#insn-00b9dae4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dafc`](#insn-00b9dafc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db04`](#insn-00b9db04) → `00c9cbb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b9db08`](#insn-00b9db08) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db24`](#insn-00b9db24) → [`00b9db54`](#insn-00b9db54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db2c`](#insn-00b9db2c) → `00c9c850`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b9db40`](#insn-00b9db40) → `00310521`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZSt7nothrow` · 推定型 `undefined1`
- [`00b9db44`](#insn-00b9db44) → [`00c5bb80`](../00c5b/00c5bb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb80` · 推定シンボル `None` · 推定型 `None`
- [`00b9db48`](#insn-00b9db48) → [`00b9db74`](#insn-00b9db74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db50`](#insn-00b9db50) → [`00b9db3c`](#insn-00b9db3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db6c`](#insn-00b9db6c) → [`00c5de70`](../00c5d/00c5de70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5de70` · 推定シンボル `None` · 推定型 `None`
- [`00b9db70`](#insn-00b9db70) → [`00b9db9c`](#insn-00b9db9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9db90`](#insn-00b9db90) → [`00c5de70`](../00c5d/00c5de70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5de70` · 推定シンボル `None` · 推定型 `None`
- [`00b9db98`](#insn-00b9db98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbac`](#insn-00b9dbac) → [`00c5d5b0`](../00c5d/00c5d5b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d5b0` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbb0`](#insn-00b9dbb0) → [`00b9dc5c`](#insn-00b9dc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbb8`](#insn-00b9dbb8) → [`00b9dbd4`](#insn-00b9dbd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbcc`](#insn-00b9dbcc) → [`00c5d580`](../00c5d/00c5d580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d580` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbd0`](#insn-00b9dbd0) → [`00b9dc5c`](#insn-00b9dc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbe4`](#insn-00b9dbe4) → [`00b9dbec`](#insn-00b9dbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dbf8`](#insn-00b9dbf8) → [`00b9dbbc`](#insn-00b9dbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc0c`](#insn-00b9dc0c) → [`00b9dc24`](#insn-00b9dc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc18`](#insn-00b9dc18) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc3c`](#insn-00b9dc3c) → [`00b9dbbc`](#insn-00b9dbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc54`](#insn-00b9dc54) → [`00b9dc44`](#insn-00b9dc44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc58`](#insn-00b9dc58) → [`00b9dbbc`](#insn-00b9dbbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc68`](#insn-00b9dc68) → [`00c5d580`](../00c5d/00c5d580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d580` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc70`](#insn-00b9dc70) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc78`](#insn-00b9dc78) → [`00b9dca0`](#insn-00b9dca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc7c`](#insn-00b9dc7c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc80`](#insn-00b9dc80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc84`](#insn-00b9dc84) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc88`](#insn-00b9dc88) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc8c`](#insn-00b9dc8c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dc90`](#insn-00b9dc90) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9dca0`](#insn-00b9dca0) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9dad0`](#insn-00b9dad0)

~~~json
{
  "source": "00b9dad0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dad4`](#insn-00b9dad4)

~~~json
{
  "source": "00b9dad4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dad8`](#insn-00b9dad8)

~~~json
{
  "source": "00b9dad8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dadc`](#insn-00b9dadc)

~~~json
{
  "source": "00b9dadc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dae0`](#insn-00b9dae0)

~~~json
{
  "source": "00b9dae0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dae4`](#insn-00b9dae4)

~~~json
{
  "source": "00b9dae4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dafc`](#insn-00b9dafc)

~~~json
{
  "source": "00b9dafc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db04`](#insn-00b9db04)

~~~json
{
  "source": "00b9db04",
  "target": "00c9cbb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cbb8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b9db08`](#insn-00b9db08)

~~~json
{
  "source": "00b9db08",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db24`](#insn-00b9db24)

~~~json
{
  "source": "00b9db24",
  "target": "00b9db54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db2c`](#insn-00b9db2c)

~~~json
{
  "source": "00b9db2c",
  "target": "00c9c850",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c850",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b9db40`](#insn-00b9db40)

~~~json
{
  "source": "00b9db40",
  "target": "00310521",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310521",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "00310521",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b9db44`](#insn-00b9db44)

~~~json
{
  "source": "00b9db44",
  "target": "00c5bb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9db48`](#insn-00b9db48)

~~~json
{
  "source": "00b9db48",
  "target": "00b9db74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db50`](#insn-00b9db50)

~~~json
{
  "source": "00b9db50",
  "target": "00b9db3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db6c`](#insn-00b9db6c)

~~~json
{
  "source": "00b9db6c",
  "target": "00c5de70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9db70`](#insn-00b9db70)

~~~json
{
  "source": "00b9db70",
  "target": "00b9db9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9db90`](#insn-00b9db90)

~~~json
{
  "source": "00b9db90",
  "target": "00c5de70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9db98`](#insn-00b9db98)

~~~json
{
  "source": "00b9db98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9dbac`](#insn-00b9dbac)

~~~json
{
  "source": "00b9dbac",
  "target": "00c5d5b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9dbb0`](#insn-00b9dbb0)

~~~json
{
  "source": "00b9dbb0",
  "target": "00b9dc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dbb8`](#insn-00b9dbb8)

~~~json
{
  "source": "00b9dbb8",
  "target": "00b9dbd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dbcc`](#insn-00b9dbcc)

~~~json
{
  "source": "00b9dbcc",
  "target": "00c5d580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9dbd0`](#insn-00b9dbd0)

~~~json
{
  "source": "00b9dbd0",
  "target": "00b9dc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dbe4`](#insn-00b9dbe4)

~~~json
{
  "source": "00b9dbe4",
  "target": "00b9dbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dbf8`](#insn-00b9dbf8)

~~~json
{
  "source": "00b9dbf8",
  "target": "00b9dbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc0c`](#insn-00b9dc0c)

~~~json
{
  "source": "00b9dc0c",
  "target": "00b9dc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc18`](#insn-00b9dc18)

~~~json
{
  "source": "00b9dc18",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9dc3c`](#insn-00b9dc3c)

~~~json
{
  "source": "00b9dc3c",
  "target": "00b9dbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc54`](#insn-00b9dc54)

~~~json
{
  "source": "00b9dc54",
  "target": "00b9dc44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc58`](#insn-00b9dc58)

~~~json
{
  "source": "00b9dc58",
  "target": "00b9dbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc68`](#insn-00b9dc68)

~~~json
{
  "source": "00b9dc68",
  "target": "00c5d580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9dc70`](#insn-00b9dc70)

~~~json
{
  "source": "00b9dc70",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc78`](#insn-00b9dc78)

~~~json
{
  "source": "00b9dc78",
  "target": "00b9dca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc7c`](#insn-00b9dc7c)

~~~json
{
  "source": "00b9dc7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc80`](#insn-00b9dc80)

~~~json
{
  "source": "00b9dc80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc84`](#insn-00b9dc84)

~~~json
{
  "source": "00b9dc84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc88`](#insn-00b9dc88)

~~~json
{
  "source": "00b9dc88",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc8c`](#insn-00b9dc8c)

~~~json
{
  "source": "00b9dc8c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dc90`](#insn-00b9dc90)

~~~json
{
  "source": "00b9dc90",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9dca0`](#insn-00b9dca0)

~~~json
{
  "source": "00b9dca0",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
