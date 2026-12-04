# 00acadd4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acab50`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aca/00acab50.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-f42ad69d4cd526d6022c74b897a71ab0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acadd4",
  "name": "FUN_00acadd4",
  "size": 996,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bd45d224d9f21a4489964c5aae84c952b54fdb18c7d6d65f93950a00b74aafee",
  "source_text_sha256": "bd45d224d9f21a4489964c5aae84c952b54fdb18c7d6d65f93950a00b74aafee",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acadd4",
        "00acb1b3"
      ],
      [
        "00acb244",
        "00acb247"
      ]
    ],
    "bytes_sha256": "9e72ee4446305450c62e85727053ad71cc08a6cd3c431846d7f558b99110e9c8",
    "instruction_count": 249,
    "instruction_bytes": 996,
    "body_bytes": 996,
    "indirect": 10,
    "unresolved": 9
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
- [00ac173c](../00ac1/00ac173c.md)

## 呼び出し先

- [0057c218](../0057c/0057c218.md)
- [005d8fc8](../005d8/005d8fc8.md)
- [00852654](../00852/00852654.md)
- [008b8284](../008b8/008b8284.md)
- [008b829c](../008b8/008b829c.md)
- [008b8358](../008b8/008b8358.md)
- [00a47b34](../00a47/00a47b34.md)
- [00a47c78](../00a47/00a47c78.md)
- [00a47c88](../00a47/00a47c88.md)
- [00a47cac](../00a47/00a47cac.md)
- [00ac9a04](../00ac9/00ac9a04.md)
- [00acc6c8](../00acc/00acc6c8.md)
- [00acc6cc](../00acc/00acc6cc.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6851 bytes

~~~c

void FUN_00acadd4(long param_1,undefined8 param_2,undefined4 param_3,long *param_4)

{
  long lVar1;
  undefined *puVar2;
  undefined *puVar3;
  long *plVar4;
  long **pplVar5;
  undefined8 uVar6;
  undefined ***pppuVar7;
  long lVar8;
  long *plVar9;
  long *local_d0;
  long *local_c8;
  undefined **local_c0 [4];
  undefined ***local_a0;
  long *local_90 [4];
  long **local_70;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  *(undefined4 *)(param_1 + 4) = param_3;
  plVar4 = (long *)param_4[4];
  if (plVar4 == (long *)0x0) {
    local_70 = (long **)0x0;
                    /* try { // try from 00acae30 to 00bcae37 has its CatchHandler @ 00acaec8 */
  }
  else if (plVar4 == param_4) {
    local_70 = local_90;
                    /* try { // try from 00acae48 to 00bcae4f has its CatchHandler @ 00acaeb0 */
    (**(code **)(*param_4 + 0x18))(param_4,local_90);
  }
  else {
    local_70 = (long **)(**(code **)(*plVar4 + 0x10))();
  }
                    /* catch() { ... } // from try @ 00acaa98 with catch @ 00acae50
                       try { // try from 00acae50 to 00bcaf1f has its CatchHandler @ 00aca734 */
                    /* catch() { ... } // from try @ 00acaa5c with catch @ 00acae58 */
                    /* catch() { ... } // from try @ 00acaa4c with catch @ 00acae5c */
  FUN_0057c218(local_90,param_1 + 0xb0);
                    /* catch() { ... } // from try @ 00acad38 with catch @ 00acae64 */
                    /* catch() { ... } // from try @ 00aca948 with catch @ 00acae68
                       catch() { ... } // from try @ 00acad28 with catch @ 00acae68 */
  if (local_70 == local_90) {
                    /* catch() { ... } // from try @ 00aca904 with catch @ 00acae78 */
    lVar8 = 0x20;
                    /* catch() { ... } // from try @ 00aca8f4 with catch @ 00acae7c */
    pplVar5 = local_90;
LAB_00acae80:
                    /* catch() { ... } // from try @ 00acaa34 with catch @ 00acae84 */
                    /* catch() { ... } // from try @ 00acad1c with catch @ 00acae88 */
    (**(code **)((long)*pplVar5 + lVar8))();
  }
  else if (local_70 != (long **)0x0) {
                    /* catch() { ... } // from try @ 00acaacc with catch @ 00acae70 */
    lVar8 = 0x28;
    pplVar5 = local_70;
    goto LAB_00acae80;
  }
                    /* catch() { ... } // from try @ 00acaba0 with catch @ 00acae8c */
                    /* catch() { ... } // from try @ 00acaae4 with catch @ 00acae90 */
                    /* catch() { ... } // from try @ 00acad78 with catch @ 00acae94 */
                    /* catch() { ... } // from try @ 00acace0 with catch @ 00acae9c */
  FUN_00ac9a04(param_1,4,0x21d,0x5f,0x5f);
                    /* catch() { ... } // from try @ 00acad90 with catch @ 00acaea4 */
                    /* catch() { ... } // from try @ 00acab20 with catch @ 00acaea8 */
                    /* catch() { ... } // from try @ 00aca898 with catch @ 00acaeac */
                    /* catch() { ... } // from try @ 00acac68 with catch @ 00acaeb0
                       catch() { ... } // from try @ 00acae48 with catch @ 00acaeb0 */
                    /* catch() { ... } // from try @ 00acac94 with catch @ 00acaeb8 */
  FUN_00a47cac(local_90,param_2,0x33,0x24c,9);
                    /* catch() { ... } // from try @ 00acabc4 with catch @ 00acaec8
                       catch() { ... } // from try @ 00acae30 with catch @ 00acaec8 */
  (**(code **)(*local_90[0] + 0x10))(local_90[0],1);
                    /* catch() { ... } // from try @ 00acac0c with catch @ 00acaed0 */
  FUN_00a47c78(0x3f800000,0x3f800000);
  plVar4 = local_90[0];
  FUN_00a47cac(&local_d0,param_2,0xffffffff,0,3);
  local_c8 = local_d0;
  local_d0 = (long *)0x0;
  plVar4 = (long *)FUN_00a47b34(plVar4,&local_c8);
  (**(code **)(*plVar4 + 0x10))(plVar4,1);
  plVar4 = local_c8;
  puVar2 = PTR_DAT_00c9c698;
  local_c8 = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    *plVar4 = (long)(PTR_DAT_00c9c698 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  plVar4 = local_d0;
  puVar3 = PTR_DAT_00c9c6a0;
  local_d0 = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    plVar9 = (long *)plVar4[0x16];
    *plVar4 = (long)(PTR_DAT_00c9c6a0 + 0x10);
    if ((plVar9 != (long *)0x0) && (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar8 == 0)
       ) {
      (**(code **)(*plVar9 + 0x10))(plVar9);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
    }
    *plVar4 = (long)(puVar2 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  plVar4 = local_90[0];
  FUN_00a47cac(&local_d0,param_2,0,0,0xc);
  local_c8 = local_d0;
  local_d0 = (long *)0x0;
  plVar4 = (long *)FUN_00a47b34(plVar4,&local_c8);
  (**(code **)(*plVar4 + 0x10))(plVar4,1);
  uVar6 = FUN_00a47c78(0x40000000,0x40000000);
  FUN_00a47c88(uVar6,0);
  plVar4 = local_c8;
  local_c8 = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    *plVar4 = (long)(puVar2 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  plVar4 = local_d0;
  local_d0 = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    plVar9 = (long *)plVar4[0x16];
    *plVar4 = (long)(puVar3 + 0x10);
    if ((plVar9 != (long *)0x0) && (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar8 == 0)
       ) {
      (**(code **)(*plVar9 + 0x10))(plVar9);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
    }
    *plVar4 = (long)(puVar2 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  lVar8 = FUN_00852654();
  local_c8 = local_90[0];
  local_a0 = local_c0;
  local_90[0] = (long *)0x0;
  local_c0[0] = &PTR_FUN_00c8eaf0;
  uVar6 = FUN_008b8358(lVar8 + 0x2f38,*(undefined4 *)(param_1 + 4),4,0x21d,0x5f,0x5f,&local_c8,
                       local_c0);
  uVar6 = FUN_008b8284(uVar6,0);
  FUN_008b829c(uVar6,1);
  if (local_a0 == local_c0) {
    lVar8 = 0x20;
    pppuVar7 = local_c0;
  }
  else {
    if (local_a0 == (undefined ***)0x0) goto LAB_00acb108;
    lVar8 = 0x28;
    pppuVar7 = local_a0;
  }
  (**(code **)((long)*pppuVar7 + lVar8))();
LAB_00acb108:
  plVar4 = local_c8;
  local_c8 = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    *plVar4 = (long)(puVar2 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  plVar4 = local_90[0];
  local_90[0] = (long *)0x0;
  if (plVar4 != (long *)0x0) {
    plVar9 = (long *)plVar4[0x16];
    *plVar4 = (long)(puVar3 + 0x10);
    if ((plVar9 != (long *)0x0) && (lVar8 = FUN_00c55020(0xffffffffffffffff,plVar9 + 1), lVar8 == 0)
       ) {
      (**(code **)(*plVar9 + 0x10))(plVar9);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar9);
    }
    *plVar4 = (long)(puVar2 + 0x10);
    FUN_005d8fc8(plVar4 + 10);
    _ZdlPv(plVar4);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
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
<a id="insn-00acadd4"></a> `00acadd4` | `ff 43 03 d1` | sub sp,sp,#0xd0 | `FALL_THROUGH`
<a id="insn-00acadd8"></a> `00acadd8` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00acaddc"></a> `00acaddc` | `f9 4b 00 f9` | str x25,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acade0"></a> `00acade0` | `f8 5f 0a a9` | stp x24,x23,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00acade4"></a> `00acade4` | `f6 57 0b a9` | stp x22,x21,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00acade8"></a> `00acade8` | `f4 4f 0c a9` | stp x20,x19,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00acadec"></a> `00acadec` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00acadf0"></a> `00acadf0` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acadf4"></a> `00acadf4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acadf8"></a> `00acadf8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00acadfc"></a> `00acadfc` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00acae00"></a> `00acae00` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acae04"></a> `00acae04` | `02 04 00 b9` | str w2,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00acae08"></a> `00acae08` | `60 10 40 f9` | ldr x0,[x3, #0x20] | `FALL_THROUGH`
<a id="insn-00acae0c"></a> `00acae0c` | `00 01 00 b4` | cbz x0,0x00acae2c | `CONDITIONAL_JUMP`
<a id="insn-00acae10"></a> `00acae10` | `1f 00 03 eb` | cmp x0,x3 | `FALL_THROUGH`
<a id="insn-00acae14"></a> `00acae14` | `00 01 00 54` | b.eq 0x00acae34 | `CONDITIONAL_JUMP`
<a id="insn-00acae18"></a> `00acae18` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acae1c"></a> `00acae1c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acae20"></a> `00acae20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acae24"></a> `00acae24` | `e0 33 00 f9` | str x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acae28"></a> `00acae28` | `0a 00 00 14` | b 0x00acae50 | `UNCONDITIONAL_JUMP`
<a id="insn-00acae2c"></a> `00acae2c` | `ff 33 00 f9` | str xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acae30"></a> `00acae30` | `08 00 00 14` | b 0x00acae50 | `UNCONDITIONAL_JUMP`
<a id="insn-00acae34"></a> `00acae34` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acae38"></a> `00acae38` | `69 00 40 f9` | ldr x9,[x3] | `FALL_THROUGH`
<a id="insn-00acae3c"></a> `00acae3c` | `e1 03 01 91` | add x1,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acae40"></a> `00acae40` | `e8 33 00 f9` | str x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acae44"></a> `00acae44` | `e0 03 03 aa` | mov x0,x3 | `FALL_THROUGH`
<a id="insn-00acae48"></a> `00acae48` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00acae4c"></a> `00acae4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acae50"></a> `00acae50` | `e0 03 01 91` | add x0,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acae54"></a> `00acae54` | `61 c2 02 91` | add x1,x19,#0xb0 | `FALL_THROUGH`
<a id="insn-00acae58"></a> `00acae58` | `f5 03 01 91` | add x21,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acae5c"></a> `00acae5c` | `ef c4 ea 97` | bl 0x0057c218 | `UNCONDITIONAL_CALL`
<a id="insn-00acae60"></a> `00acae60` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acae64"></a> `00acae64` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00acae68"></a> `00acae68` | `80 00 00 54` | b.eq 0x00acae78 | `CONDITIONAL_JUMP`
<a id="insn-00acae6c"></a> `00acae6c` | `00 01 00 b4` | cbz x0,0x00acae8c | `CONDITIONAL_JUMP`
<a id="insn-00acae70"></a> `00acae70` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acae74"></a> `00acae74` | `03 00 00 14` | b 0x00acae80 | `UNCONDITIONAL_JUMP`
<a id="insn-00acae78"></a> `00acae78` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acae7c"></a> `00acae7c` | `e0 03 01 91` | add x0,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acae80"></a> `00acae80` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acae84"></a> `00acae84` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acae88"></a> `00acae88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acae8c"></a> `00acae8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acae90"></a> `00acae90` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00acae94"></a> `00acae94` | `a2 43 80 52` | mov w2,#0x21d | `FALL_THROUGH`
<a id="insn-00acae98"></a> `00acae98` | `e3 0b 80 52` | mov w3,#0x5f | `FALL_THROUGH`
<a id="insn-00acae9c"></a> `00acae9c` | `e4 0b 80 52` | mov w4,#0x5f | `FALL_THROUGH`
<a id="insn-00acaea0"></a> `00acaea0` | `d9 fa ff 97` | bl 0x00ac9a04 | `UNCONDITIONAL_CALL`
<a id="insn-00acaea4"></a> `00acaea4` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acaea8"></a> `00acaea8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acaeac"></a> `00acaeac` | `61 06 80 52` | mov w1,#0x33 | `FALL_THROUGH`
<a id="insn-00acaeb0"></a> `00acaeb0` | `82 49 80 52` | mov w2,#0x24c | `FALL_THROUGH`
<a id="insn-00acaeb4"></a> `00acaeb4` | `23 01 80 52` | mov w3,#0x9 | `FALL_THROUGH`
<a id="insn-00acaeb8"></a> `00acaeb8` | `7d f3 fd 97` | bl 0x00a47cac | `UNCONDITIONAL_CALL`
<a id="insn-00acaebc"></a> `00acaebc` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acaec0"></a> `00acaec0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acaec4"></a> `00acaec4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acaec8"></a> `00acaec8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acaecc"></a> `00acaecc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acaed0"></a> `00acaed0` | `00 10 2e 1e` | fmov s0,0x3f800000 | `FALL_THROUGH`
<a id="insn-00acaed4"></a> `00acaed4` | `01 10 2e 1e` | fmov s1,0x3f800000 | `FALL_THROUGH`
<a id="insn-00acaed8"></a> `00acaed8` | `68 f3 fd 97` | bl 0x00a47c78 | `UNCONDITIONAL_CALL`
<a id="insn-00acaedc"></a> `00acaedc` | `f5 23 40 f9` | ldr x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acaee0"></a> `00acaee0` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acaee4"></a> `00acaee4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acaee8"></a> `00acaee8` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00acaeec"></a> `00acaeec` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acaef0"></a> `00acaef0` | `63 00 80 52` | mov w3,#0x3 | `FALL_THROUGH`
<a id="insn-00acaef4"></a> `00acaef4` | `6e f3 fd 97` | bl 0x00a47cac | `UNCONDITIONAL_CALL`
<a id="insn-00acaef8"></a> `00acaef8` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00acaefc"></a> `00acaefc` | `ff 23 00 a9` | stp xzr,x8,[sp] | `FALL_THROUGH`
<a id="insn-00acaf00"></a> `00acaf00` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acaf04"></a> `00acaf04` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acaf08"></a> `00acaf08` | `0b f3 fd 97` | bl 0x00a47b34 | `UNCONDITIONAL_CALL`
<a id="insn-00acaf0c"></a> `00acaf0c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acaf10"></a> `00acaf10` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acaf14"></a> `00acaf14` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acaf18"></a> `00acaf18` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acaf1c"></a> `00acaf1c` | `98 0e 00 d0` | adrp x24,0xc9c000 | `FALL_THROUGH`
<a id="insn-00acaf20"></a> `00acaf20` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acaf24"></a> `00acaf24` | `18 4f 43 f9` | ldr x24,[x24, #0x698] | `FALL_THROUGH`
<a id="insn-00acaf28"></a> `00acaf28` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acaf2c"></a> `00acaf2c` | `f5 00 00 b4` | cbz x21,0x00acaf48 | `CONDITIONAL_JUMP`
<a id="insn-00acaf30"></a> `00acaf30` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acaf34"></a> `00acaf34` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acaf38"></a> `00acaf38` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acaf3c"></a> `00acaf3c` | `23 38 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acaf40"></a> `00acaf40` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acaf44"></a> `00acaf44` | `a7 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acaf48"></a> `00acaf48` | `99 0e 00 d0` | adrp x25,0xc9c000 | `FALL_THROUGH`
<a id="insn-00acaf4c"></a> `00acaf4c` | `f5 03 40 f9` | ldr x21,[sp] | `FALL_THROUGH`
<a id="insn-00acaf50"></a> `00acaf50` | `39 53 43 f9` | ldr x25,[x25, #0x6a0] | `FALL_THROUGH`
<a id="insn-00acaf54"></a> `00acaf54` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00acaf58"></a> `00acaf58` | `b5 02 00 b4` | cbz x21,0x00acafac | `CONDITIONAL_JUMP`
<a id="insn-00acaf5c"></a> `00acaf5c` | `b6 5a 40 f9` | ldr x22,[x21, #0xb0] | `FALL_THROUGH`
<a id="insn-00acaf60"></a> `00acaf60` | `28 43 00 91` | add x8,x25,#0x10 | `FALL_THROUGH`
<a id="insn-00acaf64"></a> `00acaf64` | `a8 02 00 f9` | str x8,[x21] | `FALL_THROUGH`
<a id="insn-00acaf68"></a> `00acaf68` | `76 01 00 b4` | cbz x22,0x00acaf94 | `CONDITIONAL_JUMP`
<a id="insn-00acaf6c"></a> `00acaf6c` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00acaf70"></a> `00acaf70` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00acaf74"></a> `00acaf74` | `2b 28 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00acaf78"></a> `00acaf78` | `e0 00 00 b5` | cbnz x0,0x00acaf94 | `CONDITIONAL_JUMP`
<a id="insn-00acaf7c"></a> `00acaf7c` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00acaf80"></a> `00acaf80` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00acaf84"></a> `00acaf84` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acaf88"></a> `00acaf88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acaf8c"></a> `00acaf8c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00acaf90"></a> `00acaf90` | `88 38 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00acaf94"></a> `00acaf94` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acaf98"></a> `00acaf98` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acaf9c"></a> `00acaf9c` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acafa0"></a> `00acafa0` | `0a 38 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acafa4"></a> `00acafa4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acafa8"></a> `00acafa8` | `8e 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acafac"></a> `00acafac` | `f5 23 40 f9` | ldr x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acafb0"></a> `00acafb0` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acafb4"></a> `00acafb4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acafb8"></a> `00acafb8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acafbc"></a> `00acafbc` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acafc0"></a> `00acafc0` | `83 01 80 52` | mov w3,#0xc | `FALL_THROUGH`
<a id="insn-00acafc4"></a> `00acafc4` | `3a f3 fd 97` | bl 0x00a47cac | `UNCONDITIONAL_CALL`
<a id="insn-00acafc8"></a> `00acafc8` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00acafcc"></a> `00acafcc` | `ff 23 00 a9` | stp xzr,x8,[sp] | `FALL_THROUGH`
<a id="insn-00acafd0"></a> `00acafd0` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acafd4"></a> `00acafd4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acafd8"></a> `00acafd8` | `d7 f2 fd 97` | bl 0x00a47b34 | `UNCONDITIONAL_CALL`
<a id="insn-00acafdc"></a> `00acafdc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acafe0"></a> `00acafe0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acafe4"></a> `00acafe4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acafe8"></a> `00acafe8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acafec"></a> `00acafec` | `00 10 20 1e` | fmov s0,0x40000000 | `FALL_THROUGH`
<a id="insn-00acaff0"></a> `00acaff0` | `01 10 20 1e` | fmov s1,0x40000000 | `FALL_THROUGH`
<a id="insn-00acaff4"></a> `00acaff4` | `21 f3 fd 97` | bl 0x00a47c78 | `UNCONDITIONAL_CALL`
<a id="insn-00acaff8"></a> `00acaff8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acaffc"></a> `00acaffc` | `23 f3 fd 97` | bl 0x00a47c88 | `UNCONDITIONAL_CALL`
<a id="insn-00acb000"></a> `00acb000` | `f4 07 40 f9` | ldr x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acb004"></a> `00acb004` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acb008"></a> `00acb008` | `f4 00 00 b4` | cbz x20,0x00acb024 | `CONDITIONAL_JUMP`
<a id="insn-00acb00c"></a> `00acb00c` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acb010"></a> `00acb010` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb014"></a> `00acb014` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acb018"></a> `00acb018` | `ec 37 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb01c"></a> `00acb01c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb020"></a> `00acb020` | `70 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb024"></a> `00acb024` | `f4 03 40 f9` | ldr x20,[sp] | `FALL_THROUGH`
<a id="insn-00acb028"></a> `00acb028` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00acb02c"></a> `00acb02c` | `b4 02 00 b4` | cbz x20,0x00acb080 | `CONDITIONAL_JUMP`
<a id="insn-00acb030"></a> `00acb030` | `95 5a 40 f9` | ldr x21,[x20, #0xb0] | `FALL_THROUGH`
<a id="insn-00acb034"></a> `00acb034` | `28 43 00 91` | add x8,x25,#0x10 | `FALL_THROUGH`
<a id="insn-00acb038"></a> `00acb038` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00acb03c"></a> `00acb03c` | `75 01 00 b4` | cbz x21,0x00acb068 | `CONDITIONAL_JUMP`
<a id="insn-00acb040"></a> `00acb040` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00acb044"></a> `00acb044` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00acb048"></a> `00acb048` | `f6 27 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00acb04c"></a> `00acb04c` | `e0 00 00 b5` | cbnz x0,0x00acb068 | `CONDITIONAL_JUMP`
<a id="insn-00acb050"></a> `00acb050` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00acb054"></a> `00acb054` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb058"></a> `00acb058` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acb05c"></a> `00acb05c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acb060"></a> `00acb060` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb064"></a> `00acb064` | `53 38 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb068"></a> `00acb068` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acb06c"></a> `00acb06c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb070"></a> `00acb070` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acb074"></a> `00acb074` | `d5 37 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb078"></a> `00acb078` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb07c"></a> `00acb07c` | `59 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb080"></a> `00acb080` | `75 1d f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acb084"></a> `00acb084` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb088"></a> `00acb088` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acb08c"></a> `00acb08c` | `09 0e 00 f0` | adrp x9,0xc8e000 | `FALL_THROUGH`
<a id="insn-00acb090"></a> `00acb090` | `29 c1 2b 91` | add x9,x9,#0xaf0 | `FALL_THROUGH`
<a id="insn-00acb094"></a> `00acb094` | `f3 43 00 91` | add x19,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acb098"></a> `00acb098` | `ff 23 00 f9` | str xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb09c"></a> `00acb09c` | `e8 a7 00 a9` | stp x8,x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acb0a0"></a> `00acb0a0` | `08 e7 85 52` | mov w8,#0x2f38 | `FALL_THROUGH`
<a id="insn-00acb0a4"></a> `00acb0a4` | `f3 1b 00 f9` | str x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb0a8"></a> `00acb0a8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acb0ac"></a> `00acb0ac` | `e6 23 00 91` | add x6,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acb0b0"></a> `00acb0b0` | `e7 43 00 91` | add x7,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acb0b4"></a> `00acb0b4` | `82 00 80 52` | mov w2,#0x4 | `FALL_THROUGH`
<a id="insn-00acb0b8"></a> `00acb0b8` | `a3 43 80 52` | mov w3,#0x21d | `FALL_THROUGH`
<a id="insn-00acb0bc"></a> `00acb0bc` | `e4 0b 80 52` | mov w4,#0x5f | `FALL_THROUGH`
<a id="insn-00acb0c0"></a> `00acb0c0` | `e5 0b 80 52` | mov w5,#0x5f | `FALL_THROUGH`
<a id="insn-00acb0c4"></a> `00acb0c4` | `a5 b4 f7 97` | bl 0x008b8358 | `UNCONDITIONAL_CALL`
<a id="insn-00acb0c8"></a> `00acb0c8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb0cc"></a> `00acb0cc` | `6e b4 f7 97` | bl 0x008b8284 | `UNCONDITIONAL_CALL`
<a id="insn-00acb0d0"></a> `00acb0d0` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acb0d4"></a> `00acb0d4` | `72 b4 f7 97` | bl 0x008b829c | `UNCONDITIONAL_CALL`
<a id="insn-00acb0d8"></a> `00acb0d8` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb0dc"></a> `00acb0dc` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acb0e0"></a> `00acb0e0` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00acb0e4"></a> `00acb0e4` | `80 00 00 54` | b.eq 0x00acb0f4 | `CONDITIONAL_JUMP`
<a id="insn-00acb0e8"></a> `00acb0e8` | `00 01 00 b4` | cbz x0,0x00acb108 | `CONDITIONAL_JUMP`
<a id="insn-00acb0ec"></a> `00acb0ec` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acb0f0"></a> `00acb0f0` | `03 00 00 14` | b 0x00acb0fc | `UNCONDITIONAL_JUMP`
<a id="insn-00acb0f4"></a> `00acb0f4` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acb0f8"></a> `00acb0f8` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acb0fc"></a> `00acb0fc` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acb100"></a> `00acb100` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acb104"></a> `00acb104` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acb108"></a> `00acb108` | `f3 07 40 f9` | ldr x19,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acb10c"></a> `00acb10c` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acb110"></a> `00acb110` | `f3 00 00 b4` | cbz x19,0x00acb12c | `CONDITIONAL_JUMP`
<a id="insn-00acb114"></a> `00acb114` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acb118"></a> `00acb118` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb11c"></a> `00acb11c` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acb120"></a> `00acb120` | `aa 37 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb124"></a> `00acb124` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb128"></a> `00acb128` | `2e 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb12c"></a> `00acb12c` | `f3 23 40 f9` | ldr x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb130"></a> `00acb130` | `ff 23 00 f9` | str xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb134"></a> `00acb134` | `b3 02 00 b4` | cbz x19,0x00acb188 | `CONDITIONAL_JUMP`
<a id="insn-00acb138"></a> `00acb138` | `74 5a 40 f9` | ldr x20,[x19, #0xb0] | `FALL_THROUGH`
<a id="insn-00acb13c"></a> `00acb13c` | `28 43 00 91` | add x8,x25,#0x10 | `FALL_THROUGH`
<a id="insn-00acb140"></a> `00acb140` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00acb144"></a> `00acb144` | `74 01 00 b4` | cbz x20,0x00acb170 | `CONDITIONAL_JUMP`
<a id="insn-00acb148"></a> `00acb148` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00acb14c"></a> `00acb14c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00acb150"></a> `00acb150` | `b4 27 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00acb154"></a> `00acb154` | `e0 00 00 b5` | cbnz x0,0x00acb170 | `CONDITIONAL_JUMP`
<a id="insn-00acb158"></a> `00acb158` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00acb15c"></a> `00acb15c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb160"></a> `00acb160` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acb164"></a> `00acb164` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acb168"></a> `00acb168` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb16c"></a> `00acb16c` | `11 38 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb170"></a> `00acb170` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00acb174"></a> `00acb174` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb178"></a> `00acb178` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-00acb17c"></a> `00acb17c` | `93 37 ec 97` | bl 0x005d8fc8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb180"></a> `00acb180` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb184"></a> `00acb184` | `17 38 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb188"></a> `00acb188` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00acb18c"></a> `00acb18c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acb190"></a> `00acb190` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acb194"></a> `00acb194` | `81 05 00 54` | b.ne 0x00acb244 | `CONDITIONAL_JUMP`
<a id="insn-00acb198"></a> `00acb198` | `f4 4f 4c a9` | ldp x20,x19,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00acb19c"></a> `00acb19c` | `f9 4b 40 f9` | ldr x25,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acb1a0"></a> `00acb1a0` | `f6 57 4b a9` | ldp x22,x21,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00acb1a4"></a> `00acb1a4` | `f8 5f 4a a9` | ldp x24,x23,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00acb1a8"></a> `00acb1a8` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00acb1ac"></a> `00acb1ac` | `ff 43 03 91` | add sp,sp,#0xd0 | `FALL_THROUGH`
<a id="insn-00acb1b0"></a> `00acb1b0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acb244"></a> `00acb244` | `f3 37 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acadd4`](#insn-00acadd4) 範囲 `[['00acadd4', '00acae0f']]`
  - `CONDITIONAL_JUMP` [`00acae0c`](#insn-00acae0c) → [`00acae2c`](#insn-00acae2c)
  - `FALL_THROUGH` [`00acae0c`](#insn-00acae0c) → [`00acae10`](#insn-00acae10)
- ブロック [`00acae10`](#insn-00acae10) 範囲 `[['00acae10', '00acae17']]`
  - `CONDITIONAL_JUMP` [`00acae14`](#insn-00acae14) → [`00acae34`](#insn-00acae34)
  - `FALL_THROUGH` [`00acae14`](#insn-00acae14) → [`00acae18`](#insn-00acae18)
- ブロック [`00acae18`](#insn-00acae18) 範囲 `[['00acae18', '00acae2b']]`
  - `UNCONDITIONAL_JUMP` [`00acae28`](#insn-00acae28) → [`00acae50`](#insn-00acae50)
- ブロック [`00acae2c`](#insn-00acae2c) 範囲 `[['00acae2c', '00acae2f']]`
  - `FALL_THROUGH` [`00acae2c`](#insn-00acae2c) → [`00acae30`](#insn-00acae30)
- ブロック [`00acae30`](#insn-00acae30) 範囲 `[['00acae30', '00acae33']]`
  - `UNCONDITIONAL_JUMP` [`00acae30`](#insn-00acae30) → [`00acae50`](#insn-00acae50)
- ブロック [`00acae34`](#insn-00acae34) 範囲 `[['00acae34', '00acae47']]`
  - `FALL_THROUGH` [`00acae44`](#insn-00acae44) → [`00acae48`](#insn-00acae48)
- ブロック [`00acae48`](#insn-00acae48) 範囲 `[['00acae48', '00acae4f']]`
  - `FALL_THROUGH` [`00acae4c`](#insn-00acae4c) → [`00acae50`](#insn-00acae50)
- ブロック [`00acae50`](#insn-00acae50) 範囲 `[['00acae50', '00acae57']]`
  - `FALL_THROUGH` [`00acae54`](#insn-00acae54) → [`00acae58`](#insn-00acae58)
- ブロック [`00acae58`](#insn-00acae58) 範囲 `[['00acae58', '00acae5b']]`
  - `FALL_THROUGH` [`00acae58`](#insn-00acae58) → [`00acae5c`](#insn-00acae5c)
- ブロック [`00acae5c`](#insn-00acae5c) 範囲 `[['00acae5c', '00acae63']]`
  - `FALL_THROUGH` [`00acae60`](#insn-00acae60) → [`00acae64`](#insn-00acae64)
- ブロック [`00acae64`](#insn-00acae64) 範囲 `[['00acae64', '00acae67']]`
  - `FALL_THROUGH` [`00acae64`](#insn-00acae64) → [`00acae68`](#insn-00acae68)
- ブロック [`00acae68`](#insn-00acae68) 範囲 `[['00acae68', '00acae6b']]`
  - `CONDITIONAL_JUMP` [`00acae68`](#insn-00acae68) → [`00acae78`](#insn-00acae78)
  - `FALL_THROUGH` [`00acae68`](#insn-00acae68) → [`00acae6c`](#insn-00acae6c)
- ブロック [`00acae6c`](#insn-00acae6c) 範囲 `[['00acae6c', '00acae6f']]`
  - `CONDITIONAL_JUMP` [`00acae6c`](#insn-00acae6c) → [`00acae8c`](#insn-00acae8c)
  - `FALL_THROUGH` [`00acae6c`](#insn-00acae6c) → [`00acae70`](#insn-00acae70)
- ブロック [`00acae70`](#insn-00acae70) 範囲 `[['00acae70', '00acae77']]`
  - `UNCONDITIONAL_JUMP` [`00acae74`](#insn-00acae74) → [`00acae80`](#insn-00acae80)
- ブロック [`00acae78`](#insn-00acae78) 範囲 `[['00acae78', '00acae7b']]`
  - `FALL_THROUGH` [`00acae78`](#insn-00acae78) → [`00acae7c`](#insn-00acae7c)
- ブロック [`00acae7c`](#insn-00acae7c) 範囲 `[['00acae7c', '00acae7f']]`
  - `FALL_THROUGH` [`00acae7c`](#insn-00acae7c) → [`00acae80`](#insn-00acae80)
- ブロック [`00acae80`](#insn-00acae80) 範囲 `[['00acae80', '00acae83']]`
  - `FALL_THROUGH` [`00acae80`](#insn-00acae80) → [`00acae84`](#insn-00acae84)
- ブロック [`00acae84`](#insn-00acae84) 範囲 `[['00acae84', '00acae87']]`
  - `FALL_THROUGH` [`00acae84`](#insn-00acae84) → [`00acae88`](#insn-00acae88)
- ブロック [`00acae88`](#insn-00acae88) 範囲 `[['00acae88', '00acae8b']]`
  - `FALL_THROUGH` [`00acae88`](#insn-00acae88) → [`00acae8c`](#insn-00acae8c)
- ブロック [`00acae8c`](#insn-00acae8c) 範囲 `[['00acae8c', '00acae8f']]`
  - `FALL_THROUGH` [`00acae8c`](#insn-00acae8c) → [`00acae90`](#insn-00acae90)
- ブロック [`00acae90`](#insn-00acae90) 範囲 `[['00acae90', '00acae93']]`
  - `FALL_THROUGH` [`00acae90`](#insn-00acae90) → [`00acae94`](#insn-00acae94)
- ブロック [`00acae94`](#insn-00acae94) 範囲 `[['00acae94', '00acae9b']]`
  - `FALL_THROUGH` [`00acae98`](#insn-00acae98) → [`00acae9c`](#insn-00acae9c)
- ブロック [`00acae9c`](#insn-00acae9c) 範囲 `[['00acae9c', '00acaea3']]`
  - `FALL_THROUGH` [`00acaea0`](#insn-00acaea0) → [`00acaea4`](#insn-00acaea4)
- ブロック [`00acaea4`](#insn-00acaea4) 範囲 `[['00acaea4', '00acaea7']]`
  - `FALL_THROUGH` [`00acaea4`](#insn-00acaea4) → [`00acaea8`](#insn-00acaea8)
- ブロック [`00acaea8`](#insn-00acaea8) 範囲 `[['00acaea8', '00acaeab']]`
  - `FALL_THROUGH` [`00acaea8`](#insn-00acaea8) → [`00acaeac`](#insn-00acaeac)
- ブロック [`00acaeac`](#insn-00acaeac) 範囲 `[['00acaeac', '00acaeaf']]`
  - `FALL_THROUGH` [`00acaeac`](#insn-00acaeac) → [`00acaeb0`](#insn-00acaeb0)
- ブロック [`00acaeb0`](#insn-00acaeb0) 範囲 `[['00acaeb0', '00acaeb7']]`
  - `FALL_THROUGH` [`00acaeb4`](#insn-00acaeb4) → [`00acaeb8`](#insn-00acaeb8)
- ブロック [`00acaeb8`](#insn-00acaeb8) 範囲 `[['00acaeb8', '00acaec7']]`
  - `FALL_THROUGH` [`00acaec4`](#insn-00acaec4) → [`00acaec8`](#insn-00acaec8)
- ブロック [`00acaec8`](#insn-00acaec8) 範囲 `[['00acaec8', '00acaecf']]`
  - `FALL_THROUGH` [`00acaecc`](#insn-00acaecc) → [`00acaed0`](#insn-00acaed0)
- ブロック [`00acaed0`](#insn-00acaed0) 範囲 `[['00acaed0', '00acaf2f']]`
  - `CONDITIONAL_JUMP` [`00acaf2c`](#insn-00acaf2c) → [`00acaf48`](#insn-00acaf48)
  - `FALL_THROUGH` [`00acaf2c`](#insn-00acaf2c) → [`00acaf30`](#insn-00acaf30)
- ブロック [`00acaf30`](#insn-00acaf30) 範囲 `[['00acaf30', '00acaf47']]`
  - `FALL_THROUGH` [`00acaf44`](#insn-00acaf44) → [`00acaf48`](#insn-00acaf48)
- ブロック [`00acaf48`](#insn-00acaf48) 範囲 `[['00acaf48', '00acaf5b']]`
  - `CONDITIONAL_JUMP` [`00acaf58`](#insn-00acaf58) → [`00acafac`](#insn-00acafac)
  - `FALL_THROUGH` [`00acaf58`](#insn-00acaf58) → [`00acaf5c`](#insn-00acaf5c)
- ブロック [`00acaf5c`](#insn-00acaf5c) 範囲 `[['00acaf5c', '00acaf6b']]`
  - `CONDITIONAL_JUMP` [`00acaf68`](#insn-00acaf68) → [`00acaf94`](#insn-00acaf94)
  - `FALL_THROUGH` [`00acaf68`](#insn-00acaf68) → [`00acaf6c`](#insn-00acaf6c)
- ブロック [`00acaf6c`](#insn-00acaf6c) 範囲 `[['00acaf6c', '00acaf7b']]`
  - `CONDITIONAL_JUMP` [`00acaf78`](#insn-00acaf78) → [`00acaf94`](#insn-00acaf94)
  - `FALL_THROUGH` [`00acaf78`](#insn-00acaf78) → [`00acaf7c`](#insn-00acaf7c)
- ブロック [`00acaf7c`](#insn-00acaf7c) 範囲 `[['00acaf7c', '00acaf93']]`
  - `FALL_THROUGH` [`00acaf90`](#insn-00acaf90) → [`00acaf94`](#insn-00acaf94)
- ブロック [`00acaf94`](#insn-00acaf94) 範囲 `[['00acaf94', '00acafab']]`
  - `FALL_THROUGH` [`00acafa8`](#insn-00acafa8) → [`00acafac`](#insn-00acafac)
- ブロック [`00acafac`](#insn-00acafac) 範囲 `[['00acafac', '00acb00b']]`
  - `CONDITIONAL_JUMP` [`00acb008`](#insn-00acb008) → [`00acb024`](#insn-00acb024)
  - `FALL_THROUGH` [`00acb008`](#insn-00acb008) → [`00acb00c`](#insn-00acb00c)
- ブロック [`00acb00c`](#insn-00acb00c) 範囲 `[['00acb00c', '00acb023']]`
  - `FALL_THROUGH` [`00acb020`](#insn-00acb020) → [`00acb024`](#insn-00acb024)
- ブロック [`00acb024`](#insn-00acb024) 範囲 `[['00acb024', '00acb02f']]`
  - `CONDITIONAL_JUMP` [`00acb02c`](#insn-00acb02c) → [`00acb080`](#insn-00acb080)
  - `FALL_THROUGH` [`00acb02c`](#insn-00acb02c) → [`00acb030`](#insn-00acb030)
- ブロック [`00acb030`](#insn-00acb030) 範囲 `[['00acb030', '00acb03f']]`
  - `CONDITIONAL_JUMP` [`00acb03c`](#insn-00acb03c) → [`00acb068`](#insn-00acb068)
  - `FALL_THROUGH` [`00acb03c`](#insn-00acb03c) → [`00acb040`](#insn-00acb040)
- ブロック [`00acb040`](#insn-00acb040) 範囲 `[['00acb040', '00acb04f']]`
  - `CONDITIONAL_JUMP` [`00acb04c`](#insn-00acb04c) → [`00acb068`](#insn-00acb068)
  - `FALL_THROUGH` [`00acb04c`](#insn-00acb04c) → [`00acb050`](#insn-00acb050)
- ブロック [`00acb050`](#insn-00acb050) 範囲 `[['00acb050', '00acb067']]`
  - `FALL_THROUGH` [`00acb064`](#insn-00acb064) → [`00acb068`](#insn-00acb068)
- ブロック [`00acb068`](#insn-00acb068) 範囲 `[['00acb068', '00acb07f']]`
  - `FALL_THROUGH` [`00acb07c`](#insn-00acb07c) → [`00acb080`](#insn-00acb080)
- ブロック [`00acb080`](#insn-00acb080) 範囲 `[['00acb080', '00acb0e7']]`
  - `CONDITIONAL_JUMP` [`00acb0e4`](#insn-00acb0e4) → [`00acb0f4`](#insn-00acb0f4)
  - `FALL_THROUGH` [`00acb0e4`](#insn-00acb0e4) → [`00acb0e8`](#insn-00acb0e8)
- ブロック [`00acb0e8`](#insn-00acb0e8) 範囲 `[['00acb0e8', '00acb0eb']]`
  - `CONDITIONAL_JUMP` [`00acb0e8`](#insn-00acb0e8) → [`00acb108`](#insn-00acb108)
  - `FALL_THROUGH` [`00acb0e8`](#insn-00acb0e8) → [`00acb0ec`](#insn-00acb0ec)
- ブロック [`00acb0ec`](#insn-00acb0ec) 範囲 `[['00acb0ec', '00acb0f3']]`
  - `UNCONDITIONAL_JUMP` [`00acb0f0`](#insn-00acb0f0) → [`00acb0fc`](#insn-00acb0fc)
- ブロック [`00acb0f4`](#insn-00acb0f4) 範囲 `[['00acb0f4', '00acb0fb']]`
  - `FALL_THROUGH` [`00acb0f8`](#insn-00acb0f8) → [`00acb0fc`](#insn-00acb0fc)
- ブロック [`00acb0fc`](#insn-00acb0fc) 範囲 `[['00acb0fc', '00acb107']]`
  - `FALL_THROUGH` [`00acb104`](#insn-00acb104) → [`00acb108`](#insn-00acb108)
- ブロック [`00acb108`](#insn-00acb108) 範囲 `[['00acb108', '00acb113']]`
  - `CONDITIONAL_JUMP` [`00acb110`](#insn-00acb110) → [`00acb12c`](#insn-00acb12c)
  - `FALL_THROUGH` [`00acb110`](#insn-00acb110) → [`00acb114`](#insn-00acb114)
- ブロック [`00acb114`](#insn-00acb114) 範囲 `[['00acb114', '00acb12b']]`
  - `FALL_THROUGH` [`00acb128`](#insn-00acb128) → [`00acb12c`](#insn-00acb12c)
- ブロック [`00acb12c`](#insn-00acb12c) 範囲 `[['00acb12c', '00acb137']]`
  - `CONDITIONAL_JUMP` [`00acb134`](#insn-00acb134) → [`00acb188`](#insn-00acb188)
  - `FALL_THROUGH` [`00acb134`](#insn-00acb134) → [`00acb138`](#insn-00acb138)
- ブロック [`00acb138`](#insn-00acb138) 範囲 `[['00acb138', '00acb147']]`
  - `CONDITIONAL_JUMP` [`00acb144`](#insn-00acb144) → [`00acb170`](#insn-00acb170)
  - `FALL_THROUGH` [`00acb144`](#insn-00acb144) → [`00acb148`](#insn-00acb148)
- ブロック [`00acb148`](#insn-00acb148) 範囲 `[['00acb148', '00acb157']]`
  - `CONDITIONAL_JUMP` [`00acb154`](#insn-00acb154) → [`00acb170`](#insn-00acb170)
  - `FALL_THROUGH` [`00acb154`](#insn-00acb154) → [`00acb158`](#insn-00acb158)
- ブロック [`00acb158`](#insn-00acb158) 範囲 `[['00acb158', '00acb16f']]`
  - `FALL_THROUGH` [`00acb16c`](#insn-00acb16c) → [`00acb170`](#insn-00acb170)
- ブロック [`00acb170`](#insn-00acb170) 範囲 `[['00acb170', '00acb187']]`
  - `FALL_THROUGH` [`00acb184`](#insn-00acb184) → [`00acb188`](#insn-00acb188)
- ブロック [`00acb188`](#insn-00acb188) 範囲 `[['00acb188', '00acb197']]`
  - `CONDITIONAL_JUMP` [`00acb194`](#insn-00acb194) → [`00acb244`](#insn-00acb244)
  - `FALL_THROUGH` [`00acb194`](#insn-00acb194) → [`00acb198`](#insn-00acb198)
- ブロック [`00acb198`](#insn-00acb198) 範囲 `[['00acb198', '00acb1b3']]`
- ブロック [`00acb244`](#insn-00acb244) 範囲 `[['00acb244', '00acb247']]`

## 命令位置別の参照

- [`00acadd8`](#insn-00acadd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaddc`](#insn-00acaddc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acade0`](#insn-00acade0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acade4`](#insn-00acade4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acade8`](#insn-00acade8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae00`](#insn-00acae00) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae0c`](#insn-00acae0c) → [`00acae2c`](#insn-00acae2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae14`](#insn-00acae14) → [`00acae34`](#insn-00acae34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae24`](#insn-00acae24) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae28`](#insn-00acae28) → [`00acae50`](#insn-00acae50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae2c`](#insn-00acae2c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae30`](#insn-00acae30) → [`00acae50`](#insn-00acae50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae40`](#insn-00acae40) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae5c`](#insn-00acae5c) → [`0057c218`](../0057c/0057c218.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057c218` · 推定シンボル `None` · 推定型 `None`
- [`00acae60`](#insn-00acae60) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae68`](#insn-00acae68) → [`00acae78`](#insn-00acae78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae6c`](#insn-00acae6c) → [`00acae8c`](#insn-00acae8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae74`](#insn-00acae74) → [`00acae80`](#insn-00acae80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acae80`](#insn-00acae80) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaea0`](#insn-00acaea0) → [`00ac9a04`](../00ac9/00ac9a04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac9a04` · 推定シンボル `None` · 推定型 `None`
- [`00acaeb8`](#insn-00acaeb8) → [`00a47cac`](../00a47/00a47cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47cac` · 推定シンボル `None` · 推定型 `None`
- [`00acaebc`](#insn-00acaebc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaed8`](#insn-00acaed8) → [`00a47c78`](../00a47/00a47c78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47c78` · 推定シンボル `None` · 推定型 `None`
- [`00acaedc`](#insn-00acaedc) → `Stack[-0x90]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaef4`](#insn-00acaef4) → [`00a47cac`](../00a47/00a47cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47cac` · 推定シンボル `None` · 推定型 `None`
- [`00acaef8`](#insn-00acaef8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaefc`](#insn-00acaefc) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf08`](#insn-00acaf08) → [`00a47b34`](../00a47/00a47b34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47b34` · 推定シンボル `None` · 推定型 `None`
- [`00acaf20`](#insn-00acaf20) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf24`](#insn-00acaf24) → `00c9c698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acaf28`](#insn-00acaf28) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf2c`](#insn-00acaf2c) → [`00acaf48`](#insn-00acaf48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf38`](#insn-00acaf38) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acaf3c`](#insn-00acaf3c) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acaf44`](#insn-00acaf44) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acaf4c`](#insn-00acaf4c) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf50`](#insn-00acaf50) → `00c9c6a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acaf54`](#insn-00acaf54) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf58`](#insn-00acaf58) → [`00acafac`](#insn-00acafac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf64`](#insn-00acaf64) → `00c8cae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acaf68`](#insn-00acaf68) → [`00acaf94`](#insn-00acaf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf74`](#insn-00acaf74) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00acaf78`](#insn-00acaf78) → [`00acaf94`](#insn-00acaf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acaf90`](#insn-00acaf90) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00acaf9c`](#insn-00acaf9c) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acafa0`](#insn-00acafa0) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acafa8`](#insn-00acafa8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acafac`](#insn-00acafac) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acafc4`](#insn-00acafc4) → [`00a47cac`](../00a47/00a47cac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47cac` · 推定シンボル `None` · 推定型 `None`
- [`00acafc8`](#insn-00acafc8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acafcc`](#insn-00acafcc) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acafd8`](#insn-00acafd8) → [`00a47b34`](../00a47/00a47b34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47b34` · 推定シンボル `None` · 推定型 `None`
- [`00acaff4`](#insn-00acaff4) → [`00a47c78`](../00a47/00a47c78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47c78` · 推定シンボル `None` · 推定型 `None`
- [`00acaffc`](#insn-00acaffc) → [`00a47c88`](../00a47/00a47c88.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a47c88` · 推定シンボル `None` · 推定型 `None`
- [`00acb000`](#insn-00acb000) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb004`](#insn-00acb004) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb008`](#insn-00acb008) → [`00acb024`](#insn-00acb024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb014`](#insn-00acb014) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb018`](#insn-00acb018) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acb020`](#insn-00acb020) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acb024`](#insn-00acb024) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb028`](#insn-00acb028) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb02c`](#insn-00acb02c) → [`00acb080`](#insn-00acb080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb038`](#insn-00acb038) → `00c8cae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb03c`](#insn-00acb03c) → [`00acb068`](#insn-00acb068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb048`](#insn-00acb048) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00acb04c`](#insn-00acb04c) → [`00acb068`](#insn-00acb068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb064`](#insn-00acb064) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00acb070`](#insn-00acb070) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb074`](#insn-00acb074) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acb07c`](#insn-00acb07c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acb080`](#insn-00acb080) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acb084`](#insn-00acb084) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb098`](#insn-00acb098) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb09c`](#insn-00acb09c) → `00c8eaf0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb09c`](#insn-00acb09c) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0a4`](#insn-00acb0a4) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0c4`](#insn-00acb0c4) → [`008b8358`](../008b8/008b8358.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8358` · 推定シンボル `None` · 推定型 `None`
- [`00acb0cc`](#insn-00acb0cc) → [`008b8284`](../008b8/008b8284.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8284` · 推定シンボル `None` · 推定型 `None`
- [`00acb0d4`](#insn-00acb0d4) → [`008b829c`](../008b8/008b829c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b829c` · 推定シンボル `None` · 推定型 `None`
- [`00acb0d8`](#insn-00acb0d8) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0e4`](#insn-00acb0e4) → [`00acb0f4`](#insn-00acb0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0e8`](#insn-00acb0e8) → [`00acb108`](#insn-00acb108) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0f0`](#insn-00acb0f0) → [`00acb0fc`](#insn-00acb0fc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb0fc`](#insn-00acb0fc) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb100`](#insn-00acb100) → `00c8eb10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acb100`](#insn-00acb100) → `00c8eb18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb104`](#insn-00acb104) → [`00acc6c8`](../00acc/00acc6c8.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acc6c8` · 推定シンボル `None` · 推定型 `None`
- [`00acb104`](#insn-00acb104) → [`00acc6cc`](../00acc/00acc6cc.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acc6cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb108`](#insn-00acb108) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb10c`](#insn-00acb10c) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb110`](#insn-00acb110) → [`00acb12c`](#insn-00acb12c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb11c`](#insn-00acb11c) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb120`](#insn-00acb120) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acb128`](#insn-00acb128) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acb12c`](#insn-00acb12c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb130`](#insn-00acb130) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb134`](#insn-00acb134) → [`00acb188`](#insn-00acb188) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb140`](#insn-00acb140) → `00c8cae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb144`](#insn-00acb144) → [`00acb170`](#insn-00acb170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb150`](#insn-00acb150) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00acb154`](#insn-00acb154) → [`00acb170`](#insn-00acb170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb16c`](#insn-00acb16c) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00acb178`](#insn-00acb178) → `00c8ca88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acb17c`](#insn-00acb17c) → [`005d8fc8`](../005d8/005d8fc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005d8fc8` · 推定シンボル `None` · 推定型 `None`
- [`00acb184`](#insn-00acb184) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00acb18c`](#insn-00acb18c) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb194`](#insn-00acb194) → [`00acb244`](#insn-00acb244) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb198`](#insn-00acb198) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb19c`](#insn-00acb19c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb1a0`](#insn-00acb1a0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb1a4`](#insn-00acb1a4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb1a8`](#insn-00acb1a8) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb244`](#insn-00acb244) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acadd8`](#insn-00acadd8)

~~~json
{
  "source": "00acadd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaddc`](#insn-00acaddc)

~~~json
{
  "source": "00acaddc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acade0`](#insn-00acade0)

~~~json
{
  "source": "00acade0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acade4`](#insn-00acade4)

~~~json
{
  "source": "00acade4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acade8`](#insn-00acade8)

~~~json
{
  "source": "00acade8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae00`](#insn-00acae00)

~~~json
{
  "source": "00acae00",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae0c`](#insn-00acae0c)

~~~json
{
  "source": "00acae0c",
  "target": "00acae2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae14`](#insn-00acae14)

~~~json
{
  "source": "00acae14",
  "target": "00acae34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae24`](#insn-00acae24)

~~~json
{
  "source": "00acae24",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae28`](#insn-00acae28)

~~~json
{
  "source": "00acae28",
  "target": "00acae50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae2c`](#insn-00acae2c)

~~~json
{
  "source": "00acae2c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae30`](#insn-00acae30)

~~~json
{
  "source": "00acae30",
  "target": "00acae50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae40`](#insn-00acae40)

~~~json
{
  "source": "00acae40",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae5c`](#insn-00acae5c)

~~~json
{
  "source": "00acae5c",
  "target": "0057c218",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acae60`](#insn-00acae60)

~~~json
{
  "source": "00acae60",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae68`](#insn-00acae68)

~~~json
{
  "source": "00acae68",
  "target": "00acae78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae6c`](#insn-00acae6c)

~~~json
{
  "source": "00acae6c",
  "target": "00acae8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae74`](#insn-00acae74)

~~~json
{
  "source": "00acae74",
  "target": "00acae80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acae80`](#insn-00acae80)

~~~json
{
  "source": "00acae80",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaea0`](#insn-00acaea0)

~~~json
{
  "source": "00acaea0",
  "target": "00ac9a04",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaeb8`](#insn-00acaeb8)

~~~json
{
  "source": "00acaeb8",
  "target": "00a47cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaebc`](#insn-00acaebc)

~~~json
{
  "source": "00acaebc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaed8`](#insn-00acaed8)

~~~json
{
  "source": "00acaed8",
  "target": "00a47c78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaedc`](#insn-00acaedc)

~~~json
{
  "source": "00acaedc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaef4`](#insn-00acaef4)

~~~json
{
  "source": "00acaef4",
  "target": "00a47cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaef8`](#insn-00acaef8)

~~~json
{
  "source": "00acaef8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaefc`](#insn-00acaefc)

~~~json
{
  "source": "00acaefc",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf08`](#insn-00acaf08)

~~~json
{
  "source": "00acaf08",
  "target": "00a47b34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaf20`](#insn-00acaf20)

~~~json
{
  "source": "00acaf20",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf24`](#insn-00acaf24)

~~~json
{
  "source": "00acaf24",
  "target": "00c9c698",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c698",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acaf28`](#insn-00acaf28)

~~~json
{
  "source": "00acaf28",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf2c`](#insn-00acaf2c)

~~~json
{
  "source": "00acaf2c",
  "target": "00acaf48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf38`](#insn-00acaf38)

~~~json
{
  "source": "00acaf38",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acaf3c`](#insn-00acaf3c)

~~~json
{
  "source": "00acaf3c",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaf44`](#insn-00acaf44)

~~~json
{
  "source": "00acaf44",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaf4c`](#insn-00acaf4c)

~~~json
{
  "source": "00acaf4c",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf50`](#insn-00acaf50)

~~~json
{
  "source": "00acaf50",
  "target": "00c9c6a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c6a0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acaf54`](#insn-00acaf54)

~~~json
{
  "source": "00acaf54",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf58`](#insn-00acaf58)

~~~json
{
  "source": "00acaf58",
  "target": "00acafac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf64`](#insn-00acaf64)

~~~json
{
  "source": "00acaf64",
  "target": "00c8cae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8cae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acaf68`](#insn-00acaf68)

~~~json
{
  "source": "00acaf68",
  "target": "00acaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf74`](#insn-00acaf74)

~~~json
{
  "source": "00acaf74",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaf78`](#insn-00acaf78)

~~~json
{
  "source": "00acaf78",
  "target": "00acaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acaf90`](#insn-00acaf90)

~~~json
{
  "source": "00acaf90",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaf9c`](#insn-00acaf9c)

~~~json
{
  "source": "00acaf9c",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acafa0`](#insn-00acafa0)

~~~json
{
  "source": "00acafa0",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acafa8`](#insn-00acafa8)

~~~json
{
  "source": "00acafa8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acafac`](#insn-00acafac)

~~~json
{
  "source": "00acafac",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acafc4`](#insn-00acafc4)

~~~json
{
  "source": "00acafc4",
  "target": "00a47cac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acafc8`](#insn-00acafc8)

~~~json
{
  "source": "00acafc8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acafcc`](#insn-00acafcc)

~~~json
{
  "source": "00acafcc",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acafd8`](#insn-00acafd8)

~~~json
{
  "source": "00acafd8",
  "target": "00a47b34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaff4`](#insn-00acaff4)

~~~json
{
  "source": "00acaff4",
  "target": "00a47c78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acaffc`](#insn-00acaffc)

~~~json
{
  "source": "00acaffc",
  "target": "00a47c88",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb000`](#insn-00acb000)

~~~json
{
  "source": "00acb000",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb004`](#insn-00acb004)

~~~json
{
  "source": "00acb004",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb008`](#insn-00acb008)

~~~json
{
  "source": "00acb008",
  "target": "00acb024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb014`](#insn-00acb014)

~~~json
{
  "source": "00acb014",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb018`](#insn-00acb018)

~~~json
{
  "source": "00acb018",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb020`](#insn-00acb020)

~~~json
{
  "source": "00acb020",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb024`](#insn-00acb024)

~~~json
{
  "source": "00acb024",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb028`](#insn-00acb028)

~~~json
{
  "source": "00acb028",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb02c`](#insn-00acb02c)

~~~json
{
  "source": "00acb02c",
  "target": "00acb080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb038`](#insn-00acb038)

~~~json
{
  "source": "00acb038",
  "target": "00c8cae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8cae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb03c`](#insn-00acb03c)

~~~json
{
  "source": "00acb03c",
  "target": "00acb068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb048`](#insn-00acb048)

~~~json
{
  "source": "00acb048",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb04c`](#insn-00acb04c)

~~~json
{
  "source": "00acb04c",
  "target": "00acb068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb064`](#insn-00acb064)

~~~json
{
  "source": "00acb064",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb070`](#insn-00acb070)

~~~json
{
  "source": "00acb070",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb074`](#insn-00acb074)

~~~json
{
  "source": "00acb074",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb07c`](#insn-00acb07c)

~~~json
{
  "source": "00acb07c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb080`](#insn-00acb080)

~~~json
{
  "source": "00acb080",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb084`](#insn-00acb084)

~~~json
{
  "source": "00acb084",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb098`](#insn-00acb098)

~~~json
{
  "source": "00acb098",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb09c`](#insn-00acb09c)

~~~json
{
  "source": "00acb09c",
  "target": "00c8eaf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8eaf0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb09c`](#insn-00acb09c)

~~~json
{
  "source": "00acb09c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0a4`](#insn-00acb0a4)

~~~json
{
  "source": "00acb0a4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0c4`](#insn-00acb0c4)

~~~json
{
  "source": "00acb0c4",
  "target": "008b8358",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb0cc`](#insn-00acb0cc)

~~~json
{
  "source": "00acb0cc",
  "target": "008b8284",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb0d4`](#insn-00acb0d4)

~~~json
{
  "source": "00acb0d4",
  "target": "008b829c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb0d8`](#insn-00acb0d8)

~~~json
{
  "source": "00acb0d8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0e4`](#insn-00acb0e4)

~~~json
{
  "source": "00acb0e4",
  "target": "00acb0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0e8`](#insn-00acb0e8)

~~~json
{
  "source": "00acb0e8",
  "target": "00acb108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0f0`](#insn-00acb0f0)

~~~json
{
  "source": "00acb0f0",
  "target": "00acb0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb0fc`](#insn-00acb0fc)

~~~json
{
  "source": "00acb0fc",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb100`](#insn-00acb100)

~~~json
{
  "source": "00acb100",
  "target": "00c8eb10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8eb10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb100`](#insn-00acb100)

~~~json
{
  "source": "00acb100",
  "target": "00c8eb18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8eb18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb104`](#insn-00acb104)

~~~json
{
  "source": "00acb104",
  "target": "00acc6c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb104`](#insn-00acb104)

~~~json
{
  "source": "00acb104",
  "target": "00acc6cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb108`](#insn-00acb108)

~~~json
{
  "source": "00acb108",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb10c`](#insn-00acb10c)

~~~json
{
  "source": "00acb10c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb110`](#insn-00acb110)

~~~json
{
  "source": "00acb110",
  "target": "00acb12c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb11c`](#insn-00acb11c)

~~~json
{
  "source": "00acb11c",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb120`](#insn-00acb120)

~~~json
{
  "source": "00acb120",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb128`](#insn-00acb128)

~~~json
{
  "source": "00acb128",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb12c`](#insn-00acb12c)

~~~json
{
  "source": "00acb12c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb130`](#insn-00acb130)

~~~json
{
  "source": "00acb130",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb134`](#insn-00acb134)

~~~json
{
  "source": "00acb134",
  "target": "00acb188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb140`](#insn-00acb140)

~~~json
{
  "source": "00acb140",
  "target": "00c8cae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8cae0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb144`](#insn-00acb144)

~~~json
{
  "source": "00acb144",
  "target": "00acb170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb150`](#insn-00acb150)

~~~json
{
  "source": "00acb150",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb154`](#insn-00acb154)

~~~json
{
  "source": "00acb154",
  "target": "00acb170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb16c`](#insn-00acb16c)

~~~json
{
  "source": "00acb16c",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb178`](#insn-00acb178)

~~~json
{
  "source": "00acb178",
  "target": "00c8ca88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ca88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb17c`](#insn-00acb17c)

~~~json
{
  "source": "00acb17c",
  "target": "005d8fc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb184`](#insn-00acb184)

~~~json
{
  "source": "00acb184",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb18c`](#insn-00acb18c)

~~~json
{
  "source": "00acb18c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb194`](#insn-00acb194)

~~~json
{
  "source": "00acb194",
  "target": "00acb244",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb198`](#insn-00acb198)

~~~json
{
  "source": "00acb198",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb19c`](#insn-00acb19c)

~~~json
{
  "source": "00acb19c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb1a0`](#insn-00acb1a0)

~~~json
{
  "source": "00acb1a0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb1a4`](#insn-00acb1a4)

~~~json
{
  "source": "00acb1a4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb1a8`](#insn-00acb1a8)

~~~json
{
  "source": "00acb1a8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb244`](#insn-00acb244)

~~~json
{
  "source": "00acb244",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
