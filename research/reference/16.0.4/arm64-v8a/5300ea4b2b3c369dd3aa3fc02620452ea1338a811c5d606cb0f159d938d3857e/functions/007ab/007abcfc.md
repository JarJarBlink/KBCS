# 007abcfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007abbbc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ab/007abbbc.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0038.md#compare-9486436d054288823d2265af5cb5e725)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007abcfc",
  "name": "FUN_007abcfc",
  "size": 900,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8be4769106bf79f88d156ee127ab24624dded29ac46a9b6d961ed9904b6c5cbd",
  "source_text_sha256": "8be4769106bf79f88d156ee127ab24624dded29ac46a9b6d961ed9904b6c5cbd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007abcfc",
        "007ac07b"
      ],
      [
        "007ac1a8",
        "007ac1ab"
      ]
    ],
    "bytes_sha256": "681e3bd2d37613a4da3852ac1d7b649dba1437bce33af0fa4c8b2161148997e5",
    "instruction_count": 225,
    "instruction_bytes": 900,
    "body_bytes": 900,
    "indirect": 14,
    "unresolved": 12
  }
}
~~~

## 呼び出し元

- [007ab9ac](../007ab/007ab9ac.md)

## 呼び出し先

- [00598ea4](../00598/00598ea4.md)
- [00599064](../00599/00599064.md)
- [0059bc78](../0059b/0059bc78.md)
- [00796264](../00796/00796264.md)
- [0079629c](../00796/0079629c.md)
- [007afcec](../007af/007afcec.md)
- [007b0038](../007b0/007b0038.md)
- [007b03bc](../007b0/007b03bc.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

## 関連文字列（未確認候補）

~~~text
"8{"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5591 bytes

~~~c

void FUN_007abcfc(undefined8 param_1,long *param_2,long *param_3)

{
  long lVar1;
  undefined8 *puVar2;
  long *plVar3;
  undefined8 **ppuVar4;
  undefined8 uVar5;
  long lVar6;
  undefined8 local_f8;
  long *local_f0;
  undefined8 local_e8;
  long *local_e0;
  undefined1 uStack_d1;
  long local_d0 [4];
  long *local_b0;
  long local_a0 [4];
  long *local_80;
  undefined8 *local_70 [4];
  undefined8 **local_50;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  puVar2 = (undefined8 *)_Znwm(0x38);
  puVar2[6] = 0;
  puVar2[1] = 0;
  *puVar2 = 0;
  puVar2[3] = 0;
  puVar2[2] = 0;
  puVar2[5] = 0;
  puVar2[4] = 0;
  FUN_0059bc78();
  *puVar2 = &PTR_FUN_00c6ffc8;
                    /* try { // try from 007abd58 to 008abd6b has its CatchHandler @ 007ac8b4 */
  local_70[0] = puVar2;
  FUN_007afcec(&local_e8,&uStack_d1,local_70);
  puVar2 = local_70[0];
                    /* try { // try from 007abd6c to 008abd77 has its CatchHandler @ 007ac8b0 */
  local_70[0] = (undefined8 *)0x0;
  if (puVar2 != (undefined8 *)0x0) {
                    /* try { // try from 007abd7c to 008abd87 has its CatchHandler @ 007ac8ac */
    *puVar2 = &PTR_FUN_00c6ed50;
    if ((*(byte *)(puVar2 + 4) & 1) != 0) {
      _ZdlPv((void *)puVar2[6]);
    }
    if ((*(byte *)(puVar2 + 1) & 1) != 0) {
      _ZdlPv((void *)puVar2[3]);
    }
    _ZdlPv(puVar2);
  }
  uVar5 = local_e8;
  plVar3 = (long *)param_2[4];
  local_80 = (long *)0x0;
  if (plVar3 != (long *)0x0) {
    if (plVar3 == param_2) {
                    /* try { // try from 007abdd4 to 008abde7 has its CatchHandler @ 007ac8d0 */
      local_80 = local_a0;
                    /* try { // try from 007abde8 to 008abdf3 has its CatchHandler @ 007ac8cc */
      (**(code **)(*param_2 + 0x18))(param_2,local_a0);
    }
    else {
      local_80 = (long *)(**(code **)(*plVar3 + 0x10))();
    }
  }
  local_50 = (undefined8 **)0x0;
                    /* try { // try from 007abdf4 to 008abdff has its CatchHandler @ 007ac8bc */
  ppuVar4 = (undefined8 **)_Znwm(0x40);
  *ppuVar4 = &PTR_FUN_00c7bbc8;
  puVar2 = (undefined8 *)0x0;
  if (local_80 == (long *)0x0) {
LAB_007abe30:
    ppuVar4[6] = puVar2;
  }
  else {
    if (local_80 != local_a0) {
      puVar2 = (undefined8 *)(**(code **)(*local_80 + 0x10))();
      goto LAB_007abe30;
    }
    ppuVar4[6] = ppuVar4 + 2;
    (**(code **)(local_a0[0] + 0x18))(local_a0);
  }
                    /* try { // try from 007abe54 to 008abe67 has its CatchHandler @ 007ac8d0 */
  local_50 = ppuVar4;
  FUN_00598ea4(uVar5,local_70);
                    /* try { // try from 007abe68 to 008abe73 has its CatchHandler @ 007ac8cc */
  if (local_50 == local_70) {
    lVar6 = 0x20;
    ppuVar4 = local_70;
LAB_007abe80:
    (**(code **)((long)*ppuVar4 + lVar6))();
  }
  else if (local_50 != (undefined8 **)0x0) {
    lVar6 = 0x28;
    ppuVar4 = local_50;
                    /* try { // try from 007abe74 to 008abe7f has its CatchHandler @ 007ac8bc */
    goto LAB_007abe80;
  }
  if (local_80 == local_a0) {
    lVar6 = 0x20;
                    /* try { // try from 007abeac to 008abf3b has its CatchHandler @ 007ac8d8 */
    plVar3 = local_a0;
LAB_007abeb0:
    (**(code **)(*plVar3 + lVar6))();
  }
  else if (local_80 != (long *)0x0) {
    lVar6 = 0x28;
    plVar3 = local_80;
    goto LAB_007abeb0;
  }
  uVar5 = local_e8;
  plVar3 = (long *)param_3[4];
  local_b0 = (long *)0x0;
  if (plVar3 != (long *)0x0) {
    if (plVar3 == param_3) {
      local_b0 = local_d0;
      (**(code **)(*param_3 + 0x18))(param_3,local_d0);
    }
    else {
      local_b0 = (long *)(**(code **)(*plVar3 + 0x10))();
    }
  }
  local_50 = (undefined8 **)0x0;
  ppuVar4 = (undefined8 **)_Znwm(0x40);
  *ppuVar4 = &PTR_FUN_00c7bc48;
  puVar2 = (undefined8 *)0x0;
  if (local_b0 == (long *)0x0) {
LAB_007abf40:
    ppuVar4[6] = puVar2;
  }
  else {
    if (local_b0 != local_d0) {
      puVar2 = (undefined8 *)(**(code **)(*local_b0 + 0x10))();
      goto LAB_007abf40;
    }
    ppuVar4[6] = ppuVar4 + 2;
    (**(code **)(local_d0[0] + 0x18))(local_d0);
  }
  local_50 = ppuVar4;
  FUN_00599064(uVar5,local_70);
  if (local_50 == local_70) {
    lVar6 = 0x20;
    ppuVar4 = local_70;
LAB_007abf90:
    (**(code **)((long)*ppuVar4 + lVar6))();
  }
  else if (local_50 != (undefined8 **)0x0) {
    lVar6 = 0x28;
    ppuVar4 = local_50;
    goto LAB_007abf90;
  }
  if (local_b0 == local_d0) {
    lVar6 = 0x20;
    plVar3 = local_d0;
  }
  else {
    if (local_b0 == (long *)0x0) goto LAB_007abfcc;
    lVar6 = 0x28;
    plVar3 = local_b0;
  }
  (**(code **)(*plVar3 + lVar6))();
LAB_007abfcc:
  uVar5 = FUN_00796264();
  local_f8 = local_e8;
  local_f0 = local_e0;
  if (local_e0 != (long *)0x0) {
    FUN_00c54ff0(1,local_e0 + 1);
  }
                    /* try { // try from 007abff0 to 008abffb has its CatchHandler @ 007ac8b8 */
  FUN_0079629c(uVar5,&local_f8);
  plVar3 = local_f0;
                    /* try { // try from 007ac008 to 008ac133 has its CatchHandler @ 007acc48 */
  if ((local_f0 != (long *)0x0) &&
     (lVar6 = FUN_00c55020(0xffffffffffffffff,local_f0 + 1), lVar6 == 0)) {
    (**(code **)(*plVar3 + 0x10))(plVar3);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
  }
  if ((local_e0 != (long *)0x0) &&
     (lVar6 = FUN_00c55020(0xffffffffffffffff,local_e0 + 1), lVar6 == 0)) {
    (**(code **)(*local_e0 + 0x10))(local_e0);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(local_e0);
  }
  if (*(long *)(lVar1 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007abcfc"></a> `007abcfc` | `ff 03 04 d1` | sub sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-007abd00"></a> `007abd00` | `fd 7b 0d a9` | stp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-007abd04"></a> `007abd04` | `f6 57 0e a9` | stp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-007abd08"></a> `007abd08` | `f4 4f 0f a9` | stp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-007abd0c"></a> `007abd0c` | `fd 43 03 91` | add x29,sp,#0xd0 | `FALL_THROUGH`
<a id="insn-007abd10"></a> `007abd10` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007abd14"></a> `007abd14` | `00 07 80 52` | mov w0,#0x38 | `FALL_THROUGH`
<a id="insn-007abd18"></a> `007abd18` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-007abd1c"></a> `007abd1c` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007abd20"></a> `007abd20` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-007abd24"></a> `007abd24` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007abd28"></a> `007abd28` | `26 b5 12 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007abd2c"></a> `007abd2c` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-007abd30"></a> `007abd30` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-007abd34"></a> `007abd34` | `1f 18 00 f9` | str xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-007abd38"></a> `007abd38` | `00 00 00 ad` | stp q0,q0,[x0] | `FALL_THROUGH`
<a id="insn-007abd3c"></a> `007abd3c` | `00 08 80 3d` | str q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-007abd40"></a> `007abd40` | `ce bf f7 97` | bl 0x0059bc78 | `UNCONDITIONAL_CALL`
<a id="insn-007abd44"></a> `007abd44` | `28 26 00 90` | adrp x8,0xc6f000 | `FALL_THROUGH`
<a id="insn-007abd48"></a> `007abd48` | `08 e1 3e 91` | add x8,x8,#0xfb8 | `FALL_THROUGH`
<a id="insn-007abd4c"></a> `007abd4c` | `b4 03 1c f8` | stur x20,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-007abd50"></a> `007abd50` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-007abd54"></a> `007abd54` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-007abd58"></a> `007abd58` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-007abd5c"></a> `007abd5c` | `e0 bf 00 91` | add x0,sp,#0x2f | `FALL_THROUGH`
<a id="insn-007abd60"></a> `007abd60` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abd64"></a> `007abd64` | `e2 0f 00 94` | bl 0x007afcec | `UNCONDITIONAL_CALL`
<a id="insn-007abd68"></a> `007abd68` | `b4 03 5c f8` | ldur x20,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-007abd6c"></a> `007abd6c` | `bf 03 1c f8` | stur xzr,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-007abd70"></a> `007abd70` | `f4 01 00 b4` | cbz x20,0x007abdac | `CONDITIONAL_JUMP`
<a id="insn-007abd74"></a> `007abd74` | `08 26 00 f0` | adrp x8,0xc6e000 | `FALL_THROUGH`
<a id="insn-007abd78"></a> `007abd78` | `08 01 35 91` | add x8,x8,#0xd40 | `FALL_THROUGH`
<a id="insn-007abd7c"></a> `007abd7c` | `89 82 40 39` | ldrb w9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-007abd80"></a> `007abd80` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-007abd84"></a> `007abd84` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-007abd88"></a> `007abd88` | `69 00 00 36` | tbz w9,#0x0,0x007abd94 | `CONDITIONAL_JUMP`
<a id="insn-007abd8c"></a> `007abd8c` | `80 1a 40 f9` | ldr x0,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-007abd90"></a> `007abd90` | `14 b5 12 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-007abd94"></a> `007abd94` | `88 22 40 39` | ldrb w8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-007abd98"></a> `007abd98` | `68 00 00 36` | tbz w8,#0x0,0x007abda4 | `CONDITIONAL_JUMP`
<a id="insn-007abd9c"></a> `007abd9c` | `80 0e 40 f9` | ldr x0,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-007abda0"></a> `007abda0` | `10 b5 12 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-007abda4"></a> `007abda4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007abda8"></a> `007abda8` | `0e b5 12 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-007abdac"></a> `007abdac` | `a0 12 40 f9` | ldr x0,[x21, #0x20] | `FALL_THROUGH`
<a id="insn-007abdb0"></a> `007abdb0` | `f4 0f 40 f9` | ldr x20,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-007abdb4"></a> `007abdb4` | `c0 00 00 b4` | cbz x0,0x007abdcc | `CONDITIONAL_JUMP`
<a id="insn-007abdb8"></a> `007abdb8` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-007abdbc"></a> `007abdbc` | `c0 00 00 54` | b.eq 0x007abdd4 | `CONDITIONAL_JUMP`
<a id="insn-007abdc0"></a> `007abdc0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007abdc4"></a> `007abdc4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007abdc8"></a> `007abdc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abdcc"></a> `007abdcc` | `e0 43 00 f9` | str x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007abdd0"></a> `007abdd0` | `08 00 00 14` | b 0x007abdf0 | `UNCONDITIONAL_JUMP`
<a id="insn-007abdd4"></a> `007abdd4` | `e8 83 01 91` | add x8,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abdd8"></a> `007abdd8` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-007abddc"></a> `007abddc` | `e8 43 00 f9` | str x8,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007abde0"></a> `007abde0` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-007abde4"></a> `007abde4` | `e1 83 01 91` | add x1,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abde8"></a> `007abde8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-007abdec"></a> `007abdec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abdf0"></a> `007abdf0` | `bf 03 1e f8` | stur xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abdf4"></a> `007abdf4` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-007abdf8"></a> `007abdf8` | `f2 b4 12 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007abdfc"></a> `007abdfc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-007abe00"></a> `007abe00` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007abe04"></a> `007abe04` | `88 26 00 90` | adrp x8,0xc7b000 | `FALL_THROUGH`
<a id="insn-007abe08"></a> `007abe08` | `08 21 2f 91` | add x8,x8,#0xbc8 | `FALL_THROUGH`
<a id="insn-007abe0c"></a> `007abe0c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-007abe10"></a> `007abe10` | `28 04 01 f8` | str x8,[x1], #0x10 | `FALL_THROUGH`
<a id="insn-007abe14"></a> `007abe14` | `e0 00 00 b4` | cbz x0,0x007abe30 | `CONDITIONAL_JUMP`
<a id="insn-007abe18"></a> `007abe18` | `e8 83 01 91` | add x8,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abe1c"></a> `007abe1c` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-007abe20"></a> `007abe20` | `c0 00 00 54` | b.eq 0x007abe38 | `CONDITIONAL_JUMP`
<a id="insn-007abe24"></a> `007abe24` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007abe28"></a> `007abe28` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007abe2c"></a> `007abe2c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abe30"></a> `007abe30` | `a0 1a 00 f9` | str x0,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-007abe34"></a> `007abe34` | `06 00 00 14` | b 0x007abe4c | `UNCONDITIONAL_JUMP`
<a id="insn-007abe38"></a> `007abe38` | `e8 33 40 f9` | ldr x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007abe3c"></a> `007abe3c` | `a1 1a 00 f9` | str x1,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-007abe40"></a> `007abe40` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-007abe44"></a> `007abe44` | `e0 83 01 91` | add x0,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abe48"></a> `007abe48` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abe4c"></a> `007abe4c` | `b5 03 1e f8` | stur x21,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abe50"></a> `007abe50` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abe54"></a> `007abe54` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007abe58"></a> `007abe58` | `b4 03 01 d1` | sub x20,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abe5c"></a> `007abe5c` | `12 b4 f7 97` | bl 0x00598ea4 | `UNCONDITIONAL_CALL`
<a id="insn-007abe60"></a> `007abe60` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abe64"></a> `007abe64` | `1f 00 14 eb` | cmp x0,x20 | `FALL_THROUGH`
<a id="insn-007abe68"></a> `007abe68` | `80 00 00 54` | b.eq 0x007abe78 | `CONDITIONAL_JUMP`
<a id="insn-007abe6c"></a> `007abe6c` | `00 01 00 b4` | cbz x0,0x007abe8c | `CONDITIONAL_JUMP`
<a id="insn-007abe70"></a> `007abe70` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-007abe74"></a> `007abe74` | `03 00 00 14` | b 0x007abe80 | `UNCONDITIONAL_JUMP`
<a id="insn-007abe78"></a> `007abe78` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-007abe7c"></a> `007abe7c` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abe80"></a> `007abe80` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007abe84"></a> `007abe84` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007abe88"></a> `007abe88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abe8c"></a> `007abe8c` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007abe90"></a> `007abe90` | `e8 83 01 91` | add x8,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abe94"></a> `007abe94` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-007abe98"></a> `007abe98` | `80 00 00 54` | b.eq 0x007abea8 | `CONDITIONAL_JUMP`
<a id="insn-007abe9c"></a> `007abe9c` | `00 01 00 b4` | cbz x0,0x007abebc | `CONDITIONAL_JUMP`
<a id="insn-007abea0"></a> `007abea0` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-007abea4"></a> `007abea4` | `03 00 00 14` | b 0x007abeb0 | `UNCONDITIONAL_JUMP`
<a id="insn-007abea8"></a> `007abea8` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-007abeac"></a> `007abeac` | `e0 83 01 91` | add x0,sp,#0x60 | `FALL_THROUGH`
<a id="insn-007abeb0"></a> `007abeb0` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007abeb4"></a> `007abeb4` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007abeb8"></a> `007abeb8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abebc"></a> `007abebc` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-007abec0"></a> `007abec0` | `f4 0f 40 f9` | ldr x20,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-007abec4"></a> `007abec4` | `c0 00 00 b4` | cbz x0,0x007abedc | `CONDITIONAL_JUMP`
<a id="insn-007abec8"></a> `007abec8` | `1f 00 13 eb` | cmp x0,x19 | `FALL_THROUGH`
<a id="insn-007abecc"></a> `007abecc` | `c0 00 00 54` | b.eq 0x007abee4 | `CONDITIONAL_JUMP`
<a id="insn-007abed0"></a> `007abed0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007abed4"></a> `007abed4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007abed8"></a> `007abed8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abedc"></a> `007abedc` | `e0 2b 00 f9` | str x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007abee0"></a> `007abee0` | `08 00 00 14` | b 0x007abf00 | `UNCONDITIONAL_JUMP`
<a id="insn-007abee4"></a> `007abee4` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abee8"></a> `007abee8` | `69 02 40 f9` | ldr x9,[x19] | `FALL_THROUGH`
<a id="insn-007abeec"></a> `007abeec` | `e8 2b 00 f9` | str x8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007abef0"></a> `007abef0` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-007abef4"></a> `007abef4` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abef8"></a> `007abef8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007abefc"></a> `007abefc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abf00"></a> `007abf00` | `bf 03 1e f8` | stur xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abf04"></a> `007abf04` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-007abf08"></a> `007abf08` | `ae b4 12 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-007abf0c"></a> `007abf0c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-007abf10"></a> `007abf10` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007abf14"></a> `007abf14` | `88 26 00 90` | adrp x8,0xc7b000 | `FALL_THROUGH`
<a id="insn-007abf18"></a> `007abf18` | `08 21 31 91` | add x8,x8,#0xc48 | `FALL_THROUGH`
<a id="insn-007abf1c"></a> `007abf1c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-007abf20"></a> `007abf20` | `28 04 01 f8` | str x8,[x1], #0x10 | `FALL_THROUGH`
<a id="insn-007abf24"></a> `007abf24` | `e0 00 00 b4` | cbz x0,0x007abf40 | `CONDITIONAL_JUMP`
<a id="insn-007abf28"></a> `007abf28` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abf2c"></a> `007abf2c` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-007abf30"></a> `007abf30` | `c0 00 00 54` | b.eq 0x007abf48 | `CONDITIONAL_JUMP`
<a id="insn-007abf34"></a> `007abf34` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007abf38"></a> `007abf38` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007abf3c"></a> `007abf3c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abf40"></a> `007abf40` | `a0 1a 00 f9` | str x0,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-007abf44"></a> `007abf44` | `06 00 00 14` | b 0x007abf5c | `UNCONDITIONAL_JUMP`
<a id="insn-007abf48"></a> `007abf48` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007abf4c"></a> `007abf4c` | `a1 1a 00 f9` | str x1,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-007abf50"></a> `007abf50` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-007abf54"></a> `007abf54` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abf58"></a> `007abf58` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abf5c"></a> `007abf5c` | `b5 03 1e f8` | stur x21,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abf60"></a> `007abf60` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abf64"></a> `007abf64` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007abf68"></a> `007abf68` | `b3 03 01 d1` | sub x19,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abf6c"></a> `007abf6c` | `3e b4 f7 97` | bl 0x00599064 | `UNCONDITIONAL_CALL`
<a id="insn-007abf70"></a> `007abf70` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-007abf74"></a> `007abf74` | `1f 00 13 eb` | cmp x0,x19 | `FALL_THROUGH`
<a id="insn-007abf78"></a> `007abf78` | `80 00 00 54` | b.eq 0x007abf88 | `CONDITIONAL_JUMP`
<a id="insn-007abf7c"></a> `007abf7c` | `00 01 00 b4` | cbz x0,0x007abf9c | `CONDITIONAL_JUMP`
<a id="insn-007abf80"></a> `007abf80` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-007abf84"></a> `007abf84` | `03 00 00 14` | b 0x007abf90 | `UNCONDITIONAL_JUMP`
<a id="insn-007abf88"></a> `007abf88` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-007abf8c"></a> `007abf8c` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-007abf90"></a> `007abf90` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007abf94"></a> `007abf94` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007abf98"></a> `007abf98` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abf9c"></a> `007abf9c` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007abfa0"></a> `007abfa0` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abfa4"></a> `007abfa4` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-007abfa8"></a> `007abfa8` | `80 00 00 54` | b.eq 0x007abfb8 | `CONDITIONAL_JUMP`
<a id="insn-007abfac"></a> `007abfac` | `00 01 00 b4` | cbz x0,0x007abfcc | `CONDITIONAL_JUMP`
<a id="insn-007abfb0"></a> `007abfb0` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-007abfb4"></a> `007abfb4` | `03 00 00 14` | b 0x007abfc0 | `UNCONDITIONAL_JUMP`
<a id="insn-007abfb8"></a> `007abfb8` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-007abfbc"></a> `007abfbc` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007abfc0"></a> `007abfc0` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007abfc4"></a> `007abfc4` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007abfc8"></a> `007abfc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007abfcc"></a> `007abfcc` | `a6 a8 ff 97` | bl 0x00796264 | `UNCONDITIONAL_CALL`
<a id="insn-007abfd0"></a> `007abfd0` | `e9 a3 41 a9` | ldp x9,x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-007abfd4"></a> `007abfd4` | `e9 a3 00 a9` | stp x9,x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007abfd8"></a> `007abfd8` | `c8 00 00 b4` | cbz x8,0x007abff0 | `CONDITIONAL_JUMP`
<a id="insn-007abfdc"></a> `007abfdc` | `01 21 00 91` | add x1,x8,#0x8 | `FALL_THROUGH`
<a id="insn-007abfe0"></a> `007abfe0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007abfe4"></a> `007abfe4` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-007abfe8"></a> `007abfe8` | `02 a4 12 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-007abfec"></a> `007abfec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007abff0"></a> `007abff0` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-007abff4"></a> `007abff4` | `aa a8 ff 97` | bl 0x0079629c | `UNCONDITIONAL_CALL`
<a id="insn-007abff8"></a> `007abff8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007abffc"></a> `007abffc` | `73 01 00 b4` | cbz x19,0x007ac028 | `CONDITIONAL_JUMP`
<a id="insn-007ac000"></a> `007ac000` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-007ac004"></a> `007ac004` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ac008"></a> `007ac008` | `06 a4 12 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-007ac00c"></a> `007ac00c` | `e0 00 00 b5` | cbnz x0,0x007ac028 | `CONDITIONAL_JUMP`
<a id="insn-007ac010"></a> `007ac010` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-007ac014"></a> `007ac014` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ac018"></a> `007ac018` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ac01c"></a> `007ac01c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ac020"></a> `007ac020` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ac024"></a> `007ac024` | `63 b4 12 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-007ac028"></a> `007ac028` | `f3 13 40 f9` | ldr x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ac02c"></a> `007ac02c` | `73 01 00 b4` | cbz x19,0x007ac058 | `CONDITIONAL_JUMP`
<a id="insn-007ac030"></a> `007ac030` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-007ac034"></a> `007ac034` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ac038"></a> `007ac038` | `fa a3 12 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-007ac03c"></a> `007ac03c` | `e0 00 00 b5` | cbnz x0,0x007ac058 | `CONDITIONAL_JUMP`
<a id="insn-007ac040"></a> `007ac040` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-007ac044"></a> `007ac044` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ac048"></a> `007ac048` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ac04c"></a> `007ac04c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ac050"></a> `007ac050` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ac054"></a> `007ac054` | `57 b4 12 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-007ac058"></a> `007ac058` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-007ac05c"></a> `007ac05c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007ac060"></a> `007ac060` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007ac064"></a> `007ac064` | `21 0a 00 54` | b.ne 0x007ac1a8 | `CONDITIONAL_JUMP`
<a id="insn-007ac068"></a> `007ac068` | `f4 4f 4f a9` | ldp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-007ac06c"></a> `007ac06c` | `f6 57 4e a9` | ldp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-007ac070"></a> `007ac070` | `fd 7b 4d a9` | ldp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-007ac074"></a> `007ac074` | `ff 03 04 91` | add sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-007ac078"></a> `007ac078` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007ac1a8"></a> `007ac1a8` | `1a b4 12 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007abcfc`](#insn-007abcfc) 範囲 `[['007abcfc', '007abd57']]`
  - `FALL_THROUGH` [`007abd54`](#insn-007abd54) → [`007abd58`](#insn-007abd58)
- ブロック [`007abd58`](#insn-007abd58) 範囲 `[['007abd58', '007abd6b']]`
  - `FALL_THROUGH` [`007abd68`](#insn-007abd68) → [`007abd6c`](#insn-007abd6c)
- ブロック [`007abd6c`](#insn-007abd6c) 範囲 `[['007abd6c', '007abd73']]`
  - `CONDITIONAL_JUMP` [`007abd70`](#insn-007abd70) → [`007abdac`](#insn-007abdac)
  - `FALL_THROUGH` [`007abd70`](#insn-007abd70) → [`007abd74`](#insn-007abd74)
- ブロック [`007abd74`](#insn-007abd74) 範囲 `[['007abd74', '007abd7b']]`
  - `FALL_THROUGH` [`007abd78`](#insn-007abd78) → [`007abd7c`](#insn-007abd7c)
- ブロック [`007abd7c`](#insn-007abd7c) 範囲 `[['007abd7c', '007abd8b']]`
  - `CONDITIONAL_JUMP` [`007abd88`](#insn-007abd88) → [`007abd94`](#insn-007abd94)
  - `FALL_THROUGH` [`007abd88`](#insn-007abd88) → [`007abd8c`](#insn-007abd8c)
- ブロック [`007abd8c`](#insn-007abd8c) 範囲 `[['007abd8c', '007abd93']]`
  - `FALL_THROUGH` [`007abd90`](#insn-007abd90) → [`007abd94`](#insn-007abd94)
- ブロック [`007abd94`](#insn-007abd94) 範囲 `[['007abd94', '007abd9b']]`
  - `CONDITIONAL_JUMP` [`007abd98`](#insn-007abd98) → [`007abda4`](#insn-007abda4)
  - `FALL_THROUGH` [`007abd98`](#insn-007abd98) → [`007abd9c`](#insn-007abd9c)
- ブロック [`007abd9c`](#insn-007abd9c) 範囲 `[['007abd9c', '007abda3']]`
  - `FALL_THROUGH` [`007abda0`](#insn-007abda0) → [`007abda4`](#insn-007abda4)
- ブロック [`007abda4`](#insn-007abda4) 範囲 `[['007abda4', '007abdab']]`
  - `FALL_THROUGH` [`007abda8`](#insn-007abda8) → [`007abdac`](#insn-007abdac)
- ブロック [`007abdac`](#insn-007abdac) 範囲 `[['007abdac', '007abdb7']]`
  - `CONDITIONAL_JUMP` [`007abdb4`](#insn-007abdb4) → [`007abdcc`](#insn-007abdcc)
  - `FALL_THROUGH` [`007abdb4`](#insn-007abdb4) → [`007abdb8`](#insn-007abdb8)
- ブロック [`007abdb8`](#insn-007abdb8) 範囲 `[['007abdb8', '007abdbf']]`
  - `CONDITIONAL_JUMP` [`007abdbc`](#insn-007abdbc) → [`007abdd4`](#insn-007abdd4)
  - `FALL_THROUGH` [`007abdbc`](#insn-007abdbc) → [`007abdc0`](#insn-007abdc0)
- ブロック [`007abdc0`](#insn-007abdc0) 範囲 `[['007abdc0', '007abdcb']]`
  - `FALL_THROUGH` [`007abdc8`](#insn-007abdc8) → [`007abdcc`](#insn-007abdcc)
- ブロック [`007abdcc`](#insn-007abdcc) 範囲 `[['007abdcc', '007abdd3']]`
  - `UNCONDITIONAL_JUMP` [`007abdd0`](#insn-007abdd0) → [`007abdf0`](#insn-007abdf0)
- ブロック [`007abdd4`](#insn-007abdd4) 範囲 `[['007abdd4', '007abde7']]`
  - `FALL_THROUGH` [`007abde4`](#insn-007abde4) → [`007abde8`](#insn-007abde8)
- ブロック [`007abde8`](#insn-007abde8) 範囲 `[['007abde8', '007abdef']]`
  - `FALL_THROUGH` [`007abdec`](#insn-007abdec) → [`007abdf0`](#insn-007abdf0)
- ブロック [`007abdf0`](#insn-007abdf0) 範囲 `[['007abdf0', '007abdf3']]`
  - `FALL_THROUGH` [`007abdf0`](#insn-007abdf0) → [`007abdf4`](#insn-007abdf4)
- ブロック [`007abdf4`](#insn-007abdf4) 範囲 `[['007abdf4', '007abe17']]`
  - `CONDITIONAL_JUMP` [`007abe14`](#insn-007abe14) → [`007abe30`](#insn-007abe30)
  - `FALL_THROUGH` [`007abe14`](#insn-007abe14) → [`007abe18`](#insn-007abe18)
- ブロック [`007abe18`](#insn-007abe18) 範囲 `[['007abe18', '007abe23']]`
  - `CONDITIONAL_JUMP` [`007abe20`](#insn-007abe20) → [`007abe38`](#insn-007abe38)
  - `FALL_THROUGH` [`007abe20`](#insn-007abe20) → [`007abe24`](#insn-007abe24)
- ブロック [`007abe24`](#insn-007abe24) 範囲 `[['007abe24', '007abe2f']]`
  - `FALL_THROUGH` [`007abe2c`](#insn-007abe2c) → [`007abe30`](#insn-007abe30)
- ブロック [`007abe30`](#insn-007abe30) 範囲 `[['007abe30', '007abe37']]`
  - `UNCONDITIONAL_JUMP` [`007abe34`](#insn-007abe34) → [`007abe4c`](#insn-007abe4c)
- ブロック [`007abe38`](#insn-007abe38) 範囲 `[['007abe38', '007abe4b']]`
  - `FALL_THROUGH` [`007abe48`](#insn-007abe48) → [`007abe4c`](#insn-007abe4c)
- ブロック [`007abe4c`](#insn-007abe4c) 範囲 `[['007abe4c', '007abe53']]`
  - `FALL_THROUGH` [`007abe50`](#insn-007abe50) → [`007abe54`](#insn-007abe54)
- ブロック [`007abe54`](#insn-007abe54) 範囲 `[['007abe54', '007abe67']]`
  - `FALL_THROUGH` [`007abe64`](#insn-007abe64) → [`007abe68`](#insn-007abe68)
- ブロック [`007abe68`](#insn-007abe68) 範囲 `[['007abe68', '007abe6b']]`
  - `CONDITIONAL_JUMP` [`007abe68`](#insn-007abe68) → [`007abe78`](#insn-007abe78)
  - `FALL_THROUGH` [`007abe68`](#insn-007abe68) → [`007abe6c`](#insn-007abe6c)
- ブロック [`007abe6c`](#insn-007abe6c) 範囲 `[['007abe6c', '007abe6f']]`
  - `CONDITIONAL_JUMP` [`007abe6c`](#insn-007abe6c) → [`007abe8c`](#insn-007abe8c)
  - `FALL_THROUGH` [`007abe6c`](#insn-007abe6c) → [`007abe70`](#insn-007abe70)
- ブロック [`007abe70`](#insn-007abe70) 範囲 `[['007abe70', '007abe73']]`
  - `FALL_THROUGH` [`007abe70`](#insn-007abe70) → [`007abe74`](#insn-007abe74)
- ブロック [`007abe74`](#insn-007abe74) 範囲 `[['007abe74', '007abe77']]`
  - `UNCONDITIONAL_JUMP` [`007abe74`](#insn-007abe74) → [`007abe80`](#insn-007abe80)
- ブロック [`007abe78`](#insn-007abe78) 範囲 `[['007abe78', '007abe7f']]`
  - `FALL_THROUGH` [`007abe7c`](#insn-007abe7c) → [`007abe80`](#insn-007abe80)
- ブロック [`007abe80`](#insn-007abe80) 範囲 `[['007abe80', '007abe8b']]`
  - `FALL_THROUGH` [`007abe88`](#insn-007abe88) → [`007abe8c`](#insn-007abe8c)
- ブロック [`007abe8c`](#insn-007abe8c) 範囲 `[['007abe8c', '007abe9b']]`
  - `CONDITIONAL_JUMP` [`007abe98`](#insn-007abe98) → [`007abea8`](#insn-007abea8)
  - `FALL_THROUGH` [`007abe98`](#insn-007abe98) → [`007abe9c`](#insn-007abe9c)
- ブロック [`007abe9c`](#insn-007abe9c) 範囲 `[['007abe9c', '007abe9f']]`
  - `CONDITIONAL_JUMP` [`007abe9c`](#insn-007abe9c) → [`007abebc`](#insn-007abebc)
  - `FALL_THROUGH` [`007abe9c`](#insn-007abe9c) → [`007abea0`](#insn-007abea0)
- ブロック [`007abea0`](#insn-007abea0) 範囲 `[['007abea0', '007abea7']]`
  - `UNCONDITIONAL_JUMP` [`007abea4`](#insn-007abea4) → [`007abeb0`](#insn-007abeb0)
- ブロック [`007abea8`](#insn-007abea8) 範囲 `[['007abea8', '007abeab']]`
  - `FALL_THROUGH` [`007abea8`](#insn-007abea8) → [`007abeac`](#insn-007abeac)
- ブロック [`007abeac`](#insn-007abeac) 範囲 `[['007abeac', '007abeaf']]`
  - `FALL_THROUGH` [`007abeac`](#insn-007abeac) → [`007abeb0`](#insn-007abeb0)
- ブロック [`007abeb0`](#insn-007abeb0) 範囲 `[['007abeb0', '007abebb']]`
  - `FALL_THROUGH` [`007abeb8`](#insn-007abeb8) → [`007abebc`](#insn-007abebc)
- ブロック [`007abebc`](#insn-007abebc) 範囲 `[['007abebc', '007abec7']]`
  - `CONDITIONAL_JUMP` [`007abec4`](#insn-007abec4) → [`007abedc`](#insn-007abedc)
  - `FALL_THROUGH` [`007abec4`](#insn-007abec4) → [`007abec8`](#insn-007abec8)
- ブロック [`007abec8`](#insn-007abec8) 範囲 `[['007abec8', '007abecf']]`
  - `CONDITIONAL_JUMP` [`007abecc`](#insn-007abecc) → [`007abee4`](#insn-007abee4)
  - `FALL_THROUGH` [`007abecc`](#insn-007abecc) → [`007abed0`](#insn-007abed0)
- ブロック [`007abed0`](#insn-007abed0) 範囲 `[['007abed0', '007abedb']]`
  - `FALL_THROUGH` [`007abed8`](#insn-007abed8) → [`007abedc`](#insn-007abedc)
- ブロック [`007abedc`](#insn-007abedc) 範囲 `[['007abedc', '007abee3']]`
  - `UNCONDITIONAL_JUMP` [`007abee0`](#insn-007abee0) → [`007abf00`](#insn-007abf00)
- ブロック [`007abee4`](#insn-007abee4) 範囲 `[['007abee4', '007abeff']]`
  - `FALL_THROUGH` [`007abefc`](#insn-007abefc) → [`007abf00`](#insn-007abf00)
- ブロック [`007abf00`](#insn-007abf00) 範囲 `[['007abf00', '007abf27']]`
  - `CONDITIONAL_JUMP` [`007abf24`](#insn-007abf24) → [`007abf40`](#insn-007abf40)
  - `FALL_THROUGH` [`007abf24`](#insn-007abf24) → [`007abf28`](#insn-007abf28)
- ブロック [`007abf28`](#insn-007abf28) 範囲 `[['007abf28', '007abf33']]`
  - `CONDITIONAL_JUMP` [`007abf30`](#insn-007abf30) → [`007abf48`](#insn-007abf48)
  - `FALL_THROUGH` [`007abf30`](#insn-007abf30) → [`007abf34`](#insn-007abf34)
- ブロック [`007abf34`](#insn-007abf34) 範囲 `[['007abf34', '007abf3f']]`
  - `FALL_THROUGH` [`007abf3c`](#insn-007abf3c) → [`007abf40`](#insn-007abf40)
- ブロック [`007abf40`](#insn-007abf40) 範囲 `[['007abf40', '007abf47']]`
  - `UNCONDITIONAL_JUMP` [`007abf44`](#insn-007abf44) → [`007abf5c`](#insn-007abf5c)
- ブロック [`007abf48`](#insn-007abf48) 範囲 `[['007abf48', '007abf5b']]`
  - `FALL_THROUGH` [`007abf58`](#insn-007abf58) → [`007abf5c`](#insn-007abf5c)
- ブロック [`007abf5c`](#insn-007abf5c) 範囲 `[['007abf5c', '007abf7b']]`
  - `CONDITIONAL_JUMP` [`007abf78`](#insn-007abf78) → [`007abf88`](#insn-007abf88)
  - `FALL_THROUGH` [`007abf78`](#insn-007abf78) → [`007abf7c`](#insn-007abf7c)
- ブロック [`007abf7c`](#insn-007abf7c) 範囲 `[['007abf7c', '007abf7f']]`
  - `CONDITIONAL_JUMP` [`007abf7c`](#insn-007abf7c) → [`007abf9c`](#insn-007abf9c)
  - `FALL_THROUGH` [`007abf7c`](#insn-007abf7c) → [`007abf80`](#insn-007abf80)
- ブロック [`007abf80`](#insn-007abf80) 範囲 `[['007abf80', '007abf87']]`
  - `UNCONDITIONAL_JUMP` [`007abf84`](#insn-007abf84) → [`007abf90`](#insn-007abf90)
- ブロック [`007abf88`](#insn-007abf88) 範囲 `[['007abf88', '007abf8f']]`
  - `FALL_THROUGH` [`007abf8c`](#insn-007abf8c) → [`007abf90`](#insn-007abf90)
- ブロック [`007abf90`](#insn-007abf90) 範囲 `[['007abf90', '007abf9b']]`
  - `FALL_THROUGH` [`007abf98`](#insn-007abf98) → [`007abf9c`](#insn-007abf9c)
- ブロック [`007abf9c`](#insn-007abf9c) 範囲 `[['007abf9c', '007abfab']]`
  - `CONDITIONAL_JUMP` [`007abfa8`](#insn-007abfa8) → [`007abfb8`](#insn-007abfb8)
  - `FALL_THROUGH` [`007abfa8`](#insn-007abfa8) → [`007abfac`](#insn-007abfac)
- ブロック [`007abfac`](#insn-007abfac) 範囲 `[['007abfac', '007abfaf']]`
  - `CONDITIONAL_JUMP` [`007abfac`](#insn-007abfac) → [`007abfcc`](#insn-007abfcc)
  - `FALL_THROUGH` [`007abfac`](#insn-007abfac) → [`007abfb0`](#insn-007abfb0)
- ブロック [`007abfb0`](#insn-007abfb0) 範囲 `[['007abfb0', '007abfb7']]`
  - `UNCONDITIONAL_JUMP` [`007abfb4`](#insn-007abfb4) → [`007abfc0`](#insn-007abfc0)
- ブロック [`007abfb8`](#insn-007abfb8) 範囲 `[['007abfb8', '007abfbf']]`
  - `FALL_THROUGH` [`007abfbc`](#insn-007abfbc) → [`007abfc0`](#insn-007abfc0)
- ブロック [`007abfc0`](#insn-007abfc0) 範囲 `[['007abfc0', '007abfcb']]`
  - `FALL_THROUGH` [`007abfc8`](#insn-007abfc8) → [`007abfcc`](#insn-007abfcc)
- ブロック [`007abfcc`](#insn-007abfcc) 範囲 `[['007abfcc', '007abfdb']]`
  - `CONDITIONAL_JUMP` [`007abfd8`](#insn-007abfd8) → [`007abff0`](#insn-007abff0)
  - `FALL_THROUGH` [`007abfd8`](#insn-007abfd8) → [`007abfdc`](#insn-007abfdc)
- ブロック [`007abfdc`](#insn-007abfdc) 範囲 `[['007abfdc', '007abfef']]`
  - `FALL_THROUGH` [`007abfec`](#insn-007abfec) → [`007abff0`](#insn-007abff0)
- ブロック [`007abff0`](#insn-007abff0) 範囲 `[['007abff0', '007abfff']]`
  - `CONDITIONAL_JUMP` [`007abffc`](#insn-007abffc) → [`007ac028`](#insn-007ac028)
  - `FALL_THROUGH` [`007abffc`](#insn-007abffc) → [`007ac000`](#insn-007ac000)
- ブロック [`007ac000`](#insn-007ac000) 範囲 `[['007ac000', '007ac007']]`
  - `FALL_THROUGH` [`007ac004`](#insn-007ac004) → [`007ac008`](#insn-007ac008)
- ブロック [`007ac008`](#insn-007ac008) 範囲 `[['007ac008', '007ac00f']]`
  - `CONDITIONAL_JUMP` [`007ac00c`](#insn-007ac00c) → [`007ac028`](#insn-007ac028)
  - `FALL_THROUGH` [`007ac00c`](#insn-007ac00c) → [`007ac010`](#insn-007ac010)
- ブロック [`007ac010`](#insn-007ac010) 範囲 `[['007ac010', '007ac027']]`
  - `FALL_THROUGH` [`007ac024`](#insn-007ac024) → [`007ac028`](#insn-007ac028)
- ブロック [`007ac028`](#insn-007ac028) 範囲 `[['007ac028', '007ac02f']]`
  - `CONDITIONAL_JUMP` [`007ac02c`](#insn-007ac02c) → [`007ac058`](#insn-007ac058)
  - `FALL_THROUGH` [`007ac02c`](#insn-007ac02c) → [`007ac030`](#insn-007ac030)
- ブロック [`007ac030`](#insn-007ac030) 範囲 `[['007ac030', '007ac03f']]`
  - `CONDITIONAL_JUMP` [`007ac03c`](#insn-007ac03c) → [`007ac058`](#insn-007ac058)
  - `FALL_THROUGH` [`007ac03c`](#insn-007ac03c) → [`007ac040`](#insn-007ac040)
- ブロック [`007ac040`](#insn-007ac040) 範囲 `[['007ac040', '007ac057']]`
  - `FALL_THROUGH` [`007ac054`](#insn-007ac054) → [`007ac058`](#insn-007ac058)
- ブロック [`007ac058`](#insn-007ac058) 範囲 `[['007ac058', '007ac067']]`
  - `CONDITIONAL_JUMP` [`007ac064`](#insn-007ac064) → [`007ac1a8`](#insn-007ac1a8)
  - `FALL_THROUGH` [`007ac064`](#insn-007ac064) → [`007ac068`](#insn-007ac068)
- ブロック [`007ac068`](#insn-007ac068) 範囲 `[['007ac068', '007ac07b']]`
- ブロック [`007ac1a8`](#insn-007ac1a8) 範囲 `[['007ac1a8', '007ac1ab']]`

## 命令位置別の参照

- [`007abd00`](#insn-007abd00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd04`](#insn-007abd04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd08`](#insn-007abd08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd24`](#insn-007abd24) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd28`](#insn-007abd28) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007abd40`](#insn-007abd40) → [`0059bc78`](../0059b/0059bc78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0059bc78` · 推定シンボル `None` · 推定型 `None`
- [`007abd4c`](#insn-007abd4c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd54`](#insn-007abd54) → `00c6ffc8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abd64`](#insn-007abd64) → [`007afcec`](../007af/007afcec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007afcec` · 推定シンボル `None` · 推定型 `None`
- [`007abd68`](#insn-007abd68) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd6c`](#insn-007abd6c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd70`](#insn-007abd70) → [`007abdac`](#insn-007abdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd84`](#insn-007abd84) → `00c6ed50`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abd88`](#insn-007abd88) → [`007abd94`](#insn-007abd94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abd90`](#insn-007abd90) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`007abd98`](#insn-007abd98) → [`007abda4`](#insn-007abda4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abda0`](#insn-007abda0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`007abda8`](#insn-007abda8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`007abdb0`](#insn-007abdb0) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdb4`](#insn-007abdb4) → [`007abdcc`](#insn-007abdcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdbc`](#insn-007abdbc) → [`007abdd4`](#insn-007abdd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdcc`](#insn-007abdcc) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdd0`](#insn-007abdd0) → [`007abdf0`](#insn-007abdf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abddc`](#insn-007abddc) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdf0`](#insn-007abdf0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abdf8`](#insn-007abdf8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007abe00`](#insn-007abe00) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe10`](#insn-007abe10) → `00c7bbc8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abe14`](#insn-007abe14) → [`007abe30`](#insn-007abe30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe20`](#insn-007abe20) → [`007abe38`](#insn-007abe38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe34`](#insn-007abe34) → [`007abe4c`](#insn-007abe4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe38`](#insn-007abe38) → `Stack[-0xa0]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe4c`](#insn-007abe4c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe5c`](#insn-007abe5c) → [`00598ea4`](../00598/00598ea4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00598ea4` · 推定シンボル `None` · 推定型 `None`
- [`007abe60`](#insn-007abe60) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe68`](#insn-007abe68) → [`007abe78`](#insn-007abe78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe6c`](#insn-007abe6c) → [`007abe8c`](#insn-007abe8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe74`](#insn-007abe74) → [`007abe80`](#insn-007abe80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe80`](#insn-007abe80) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe84`](#insn-007abe84) → `00c7bbf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abe88`](#insn-007abe88) → [`007b0038`](../007b0/007b0038.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `007b0038` · 推定シンボル `None` · 推定型 `None`
- [`007abe8c`](#insn-007abe8c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe98`](#insn-007abe98) → [`007abea8`](#insn-007abea8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abe9c`](#insn-007abe9c) → [`007abebc`](#insn-007abebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abea4`](#insn-007abea4) → [`007abeb0`](#insn-007abeb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abeb0`](#insn-007abeb0) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abec0`](#insn-007abec0) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abec4`](#insn-007abec4) → [`007abedc`](#insn-007abedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abecc`](#insn-007abecc) → [`007abee4`](#insn-007abee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abedc`](#insn-007abedc) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abee0`](#insn-007abee0) → [`007abf00`](#insn-007abf00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abeec`](#insn-007abeec) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf00`](#insn-007abf00) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf08`](#insn-007abf08) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`007abf10`](#insn-007abf10) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf20`](#insn-007abf20) → `00c7bc48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abf24`](#insn-007abf24) → [`007abf40`](#insn-007abf40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf30`](#insn-007abf30) → [`007abf48`](#insn-007abf48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf44`](#insn-007abf44) → [`007abf5c`](#insn-007abf5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf48`](#insn-007abf48) → `Stack[-0xd0]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf5c`](#insn-007abf5c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf6c`](#insn-007abf6c) → [`00599064`](../00599/00599064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00599064` · 推定シンボル `None` · 推定型 `None`
- [`007abf70`](#insn-007abf70) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf78`](#insn-007abf78) → [`007abf88`](#insn-007abf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf7c`](#insn-007abf7c) → [`007abf9c`](#insn-007abf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf84`](#insn-007abf84) → [`007abf90`](#insn-007abf90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf90`](#insn-007abf90) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abf94`](#insn-007abf94) → `00c7bc70`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007abf98`](#insn-007abf98) → [`007b03bc`](../007b0/007b03bc.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `007b03bc` · 推定シンボル `None` · 推定型 `None`
- [`007abf9c`](#insn-007abf9c) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfa8`](#insn-007abfa8) → [`007abfb8`](#insn-007abfb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfac`](#insn-007abfac) → [`007abfcc`](#insn-007abfcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfb4`](#insn-007abfb4) → [`007abfc0`](#insn-007abfc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfc0`](#insn-007abfc0) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfcc`](#insn-007abfcc) → [`00796264`](../00796/00796264.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00796264` · 推定シンボル `None` · 推定型 `None`
- [`007abfd0`](#insn-007abfd0) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfd4`](#insn-007abfd4) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfd8`](#insn-007abfd8) → [`007abff0`](#insn-007abff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abfe8`](#insn-007abfe8) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`007abff4`](#insn-007abff4) → [`0079629c`](../00796/0079629c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0079629c` · 推定シンボル `None` · 推定型 `None`
- [`007abff8`](#insn-007abff8) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007abffc`](#insn-007abffc) → [`007ac028`](#insn-007ac028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac008`](#insn-007ac008) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`007ac00c`](#insn-007ac00c) → [`007ac028`](#insn-007ac028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac024`](#insn-007ac024) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`007ac028`](#insn-007ac028) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac02c`](#insn-007ac02c) → [`007ac058`](#insn-007ac058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac038`](#insn-007ac038) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`007ac03c`](#insn-007ac03c) → [`007ac058`](#insn-007ac058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac054`](#insn-007ac054) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`007ac05c`](#insn-007ac05c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac064`](#insn-007ac064) → [`007ac1a8`](#insn-007ac1a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac068`](#insn-007ac068) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac06c`](#insn-007ac06c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac070`](#insn-007ac070) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ac1a8`](#insn-007ac1a8) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007abd00`](#insn-007abd00)

~~~json
{
  "source": "007abd00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd04`](#insn-007abd04)

~~~json
{
  "source": "007abd04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd08`](#insn-007abd08)

~~~json
{
  "source": "007abd08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd24`](#insn-007abd24)

~~~json
{
  "source": "007abd24",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd28`](#insn-007abd28)

~~~json
{
  "source": "007abd28",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abd40`](#insn-007abd40)

~~~json
{
  "source": "007abd40",
  "target": "0059bc78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abd4c`](#insn-007abd4c)

~~~json
{
  "source": "007abd4c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd54`](#insn-007abd54)

~~~json
{
  "source": "007abd54",
  "target": "00c6ffc8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6ffc8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abd64`](#insn-007abd64)

~~~json
{
  "source": "007abd64",
  "target": "007afcec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abd68`](#insn-007abd68)

~~~json
{
  "source": "007abd68",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd6c`](#insn-007abd6c)

~~~json
{
  "source": "007abd6c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd70`](#insn-007abd70)

~~~json
{
  "source": "007abd70",
  "target": "007abdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd84`](#insn-007abd84)

~~~json
{
  "source": "007abd84",
  "target": "00c6ed50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6ed50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abd88`](#insn-007abd88)

~~~json
{
  "source": "007abd88",
  "target": "007abd94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abd90`](#insn-007abd90)

~~~json
{
  "source": "007abd90",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abd98`](#insn-007abd98)

~~~json
{
  "source": "007abd98",
  "target": "007abda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abda0`](#insn-007abda0)

~~~json
{
  "source": "007abda0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abda8`](#insn-007abda8)

~~~json
{
  "source": "007abda8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abdb0`](#insn-007abdb0)

~~~json
{
  "source": "007abdb0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdb4`](#insn-007abdb4)

~~~json
{
  "source": "007abdb4",
  "target": "007abdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdbc`](#insn-007abdbc)

~~~json
{
  "source": "007abdbc",
  "target": "007abdd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdcc`](#insn-007abdcc)

~~~json
{
  "source": "007abdcc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdd0`](#insn-007abdd0)

~~~json
{
  "source": "007abdd0",
  "target": "007abdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abddc`](#insn-007abddc)

~~~json
{
  "source": "007abddc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdf0`](#insn-007abdf0)

~~~json
{
  "source": "007abdf0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abdf8`](#insn-007abdf8)

~~~json
{
  "source": "007abdf8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abe00`](#insn-007abe00)

~~~json
{
  "source": "007abe00",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe10`](#insn-007abe10)

~~~json
{
  "source": "007abe10",
  "target": "00c7bbc8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7bbc8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abe14`](#insn-007abe14)

~~~json
{
  "source": "007abe14",
  "target": "007abe30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe20`](#insn-007abe20)

~~~json
{
  "source": "007abe20",
  "target": "007abe38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe34`](#insn-007abe34)

~~~json
{
  "source": "007abe34",
  "target": "007abe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe38`](#insn-007abe38)

~~~json
{
  "source": "007abe38",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe4c`](#insn-007abe4c)

~~~json
{
  "source": "007abe4c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe5c`](#insn-007abe5c)

~~~json
{
  "source": "007abe5c",
  "target": "00598ea4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abe60`](#insn-007abe60)

~~~json
{
  "source": "007abe60",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe68`](#insn-007abe68)

~~~json
{
  "source": "007abe68",
  "target": "007abe78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe6c`](#insn-007abe6c)

~~~json
{
  "source": "007abe6c",
  "target": "007abe8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe74`](#insn-007abe74)

~~~json
{
  "source": "007abe74",
  "target": "007abe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe80`](#insn-007abe80)

~~~json
{
  "source": "007abe80",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe84`](#insn-007abe84)

~~~json
{
  "source": "007abe84",
  "target": "00c7bbf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7bbf0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abe88`](#insn-007abe88)

~~~json
{
  "source": "007abe88",
  "target": "007b0038",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abe8c`](#insn-007abe8c)

~~~json
{
  "source": "007abe8c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe98`](#insn-007abe98)

~~~json
{
  "source": "007abe98",
  "target": "007abea8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abe9c`](#insn-007abe9c)

~~~json
{
  "source": "007abe9c",
  "target": "007abebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abea4`](#insn-007abea4)

~~~json
{
  "source": "007abea4",
  "target": "007abeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abeb0`](#insn-007abeb0)

~~~json
{
  "source": "007abeb0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abec0`](#insn-007abec0)

~~~json
{
  "source": "007abec0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abec4`](#insn-007abec4)

~~~json
{
  "source": "007abec4",
  "target": "007abedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abecc`](#insn-007abecc)

~~~json
{
  "source": "007abecc",
  "target": "007abee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abedc`](#insn-007abedc)

~~~json
{
  "source": "007abedc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abee0`](#insn-007abee0)

~~~json
{
  "source": "007abee0",
  "target": "007abf00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abeec`](#insn-007abeec)

~~~json
{
  "source": "007abeec",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf00`](#insn-007abf00)

~~~json
{
  "source": "007abf00",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf08`](#insn-007abf08)

~~~json
{
  "source": "007abf08",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abf10`](#insn-007abf10)

~~~json
{
  "source": "007abf10",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf20`](#insn-007abf20)

~~~json
{
  "source": "007abf20",
  "target": "00c7bc48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7bc48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abf24`](#insn-007abf24)

~~~json
{
  "source": "007abf24",
  "target": "007abf40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf30`](#insn-007abf30)

~~~json
{
  "source": "007abf30",
  "target": "007abf48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf44`](#insn-007abf44)

~~~json
{
  "source": "007abf44",
  "target": "007abf5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf48`](#insn-007abf48)

~~~json
{
  "source": "007abf48",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf5c`](#insn-007abf5c)

~~~json
{
  "source": "007abf5c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf6c`](#insn-007abf6c)

~~~json
{
  "source": "007abf6c",
  "target": "00599064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abf70`](#insn-007abf70)

~~~json
{
  "source": "007abf70",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf78`](#insn-007abf78)

~~~json
{
  "source": "007abf78",
  "target": "007abf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf7c`](#insn-007abf7c)

~~~json
{
  "source": "007abf7c",
  "target": "007abf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf84`](#insn-007abf84)

~~~json
{
  "source": "007abf84",
  "target": "007abf90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf90`](#insn-007abf90)

~~~json
{
  "source": "007abf90",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abf94`](#insn-007abf94)

~~~json
{
  "source": "007abf94",
  "target": "00c7bc70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7bc70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007abf98`](#insn-007abf98)

~~~json
{
  "source": "007abf98",
  "target": "007b03bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abf9c`](#insn-007abf9c)

~~~json
{
  "source": "007abf9c",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfa8`](#insn-007abfa8)

~~~json
{
  "source": "007abfa8",
  "target": "007abfb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfac`](#insn-007abfac)

~~~json
{
  "source": "007abfac",
  "target": "007abfcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfb4`](#insn-007abfb4)

~~~json
{
  "source": "007abfb4",
  "target": "007abfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfc0`](#insn-007abfc0)

~~~json
{
  "source": "007abfc0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfcc`](#insn-007abfcc)

~~~json
{
  "source": "007abfcc",
  "target": "00796264",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abfd0`](#insn-007abfd0)

~~~json
{
  "source": "007abfd0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfd4`](#insn-007abfd4)

~~~json
{
  "source": "007abfd4",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfd8`](#insn-007abfd8)

~~~json
{
  "source": "007abfd8",
  "target": "007abff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abfe8`](#insn-007abfe8)

~~~json
{
  "source": "007abfe8",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abff4`](#insn-007abff4)

~~~json
{
  "source": "007abff4",
  "target": "0079629c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007abff8`](#insn-007abff8)

~~~json
{
  "source": "007abff8",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007abffc`](#insn-007abffc)

~~~json
{
  "source": "007abffc",
  "target": "007ac028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac008`](#insn-007ac008)

~~~json
{
  "source": "007ac008",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ac00c`](#insn-007ac00c)

~~~json
{
  "source": "007ac00c",
  "target": "007ac028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac024`](#insn-007ac024)

~~~json
{
  "source": "007ac024",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ac028`](#insn-007ac028)

~~~json
{
  "source": "007ac028",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac02c`](#insn-007ac02c)

~~~json
{
  "source": "007ac02c",
  "target": "007ac058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac038`](#insn-007ac038)

~~~json
{
  "source": "007ac038",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ac03c`](#insn-007ac03c)

~~~json
{
  "source": "007ac03c",
  "target": "007ac058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac054`](#insn-007ac054)

~~~json
{
  "source": "007ac054",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ac05c`](#insn-007ac05c)

~~~json
{
  "source": "007ac05c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac064`](#insn-007ac064)

~~~json
{
  "source": "007ac064",
  "target": "007ac1a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac068`](#insn-007ac068)

~~~json
{
  "source": "007ac068",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac06c`](#insn-007ac06c)

~~~json
{
  "source": "007ac06c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac070`](#insn-007ac070)

~~~json
{
  "source": "007ac070",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ac1a8`](#insn-007ac1a8)

~~~json
{
  "source": "007ac1a8",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
