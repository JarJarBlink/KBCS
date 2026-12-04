# 00af0dec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00af0b68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00af0/00af0b68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0066.md#compare-c2e4120d4de4620562b4532f2cb5fc1b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af0dec",
  "name": "FUN_00af0dec",
  "size": 784,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e333fbd000d59750b896f8d879c1ac7fd98306b803b1cd6b36670b0d1dd02d54",
  "source_text_sha256": "e333fbd000d59750b896f8d879c1ac7fd98306b803b1cd6b36670b0d1dd02d54",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af0dec",
        "00af10fb"
      ]
    ],
    "bytes_sha256": "222150f3d7e6674d0d5ea710e07bffdc9bb84ae83f2e39afa4433fad64d09fa9",
    "instruction_count": 196,
    "instruction_bytes": 784,
    "body_bytes": 784,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00467ed0](../00467/00467ed0.md)
- [00469f74](../00469/00469f74.md)
- [0048a2bc](../0048a/0048a2bc.md)
- [008b8108](../008b8/008b8108.md)
- [008b8d34](../008b8/008b8d34.md)
- [008ba5fc](../008ba/008ba5fc.md)
- [008ba658](../008ba/008ba658.md)
- [008bab00](../008ba/008bab00.md)
- [008bab78](../008ba/008bab78.md)
- [00c59940](../00c59/00c59940.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4733 bytes

~~~c

void FUN_00af0dec(long param_1,undefined8 *param_2,undefined8 *param_3)

{
  int iVar1;
  int iVar2;
  int iVar3;
  int iVar4;
  int iVar5;
  int iVar6;
  long lVar7;
  ulong uVar8;
  long lVar9;
  int extraout_var;
  int extraout_var_00;
  int extraout_w1;
  int extraout_w1_00;
  int extraout_var_01;
  int extraout_var_02;
  undefined8 uVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  long lVar13;
  
  uVar11 = *param_2;
  uVar10 = *param_3;
  lVar13 = *(long *)(param_1 + 8);
  iVar4 = FUN_008ba5fc(uVar11);
                    /* try { // try from 00af0e30 to 00bf0e37 has its CatchHandler @ 00af1114 */
  if ((iVar4 != 1) && (iVar4 = FUN_008ba5fc(uVar11), iVar4 != 2)) {
                    /* try { // try from 00af10ec to 00bf10ef has its CatchHandler @ 00af1108 */
    return;
  }
                    /* try { // try from 00af0e38 to 00bf0eaf has its CatchHandler @ 00af0c48 */
  if (DAT_00ca5cb8 == 0) {
    lVar7 = 0;
  }
  else {
    lVar7 = __dynamic_cast(DAT_00ca5cb8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c67188,
                           &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c8ec80,0);
  }
  uVar8 = FUN_008bab00(uVar11,0);
  if ((uVar8 & 1) == 0) {
    FUN_00467ed0(uVar10,0x7f,0x7f,0x7f,0xff);
  }
  iVar5 = FUN_008bab78(uVar11,0);
  uVar12 = *(undefined8 *)(lVar7 + 0x118);
  iVar6 = FUN_008ba658(uVar11,0);
                    /* try { // try from 00af0eb0 to 00bf0eb7 has its CatchHandler @ 00af1110 */
                    /* try { // try from 00af0eb8 to 00bf0f2f has its CatchHandler @ 00af0c48 */
  FUN_008ba658(uVar11,0);
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x80);
  iVar4 = extraout_w1 - *(int *)(lVar9 + 8);
  if (extraout_w1 < *(int *)(lVar9 + 8)) {
    iVar4 = iVar4 + 1;
  }
  iVar1 = iVar5;
  if (iVar5 < 0) {
    iVar1 = iVar5 + 1;
  }
  FUN_008ba658(uVar11,0);
  FUN_008ba658(uVar11,0);
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x80);
  iVar3 = extraout_var_01 - *(int *)(lVar9 + 0xc);
  if (extraout_var_01 < *(int *)(lVar9 + 0xc)) {
    iVar3 = iVar3 + 1;
  }
                    /* try { // try from 00af0f30 to 00bf0f37 has its CatchHandler @ 00af110c */
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x80);
                    /* try { // try from 00af0f38 to 00bf0fab has its CatchHandler @ 00af0c48 */
  iVar2 = *(int *)(lVar9 + 8);
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x80);
  FUN_00469f74(uVar10,uVar12,(iVar6 - (iVar1 >> 1)) + (iVar4 >> 1),
               (extraout_var - (iVar1 >> 1)) + (iVar3 >> 1),iVar2 + iVar5,
               *(int *)(lVar9 + 0xc) + iVar5,0x80);
  FUN_00467ed0(uVar10,0xff,0xff,0xff,0xff);
  uVar8 = FUN_008bab00(uVar11,1);
  if ((uVar8 & 1) == 0) {
                    /* try { // try from 00af0fac to 00bf0fb3 has its CatchHandler @ 00af1108 */
    FUN_00467ed0(uVar10,0x7f,0x7f,0x7f,0xff);
  }
                    /* try { // try from 00af0fb4 to 00bf101f has its CatchHandler @ 00af0c48 */
  iVar5 = FUN_008bab78(uVar11,1);
  uVar12 = *(undefined8 *)(lVar7 + 0x118);
  iVar6 = FUN_008ba658(uVar11,1);
  FUN_008ba658(uVar11,1);
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x7f);
  iVar4 = extraout_w1_00 - *(int *)(lVar9 + 8);
  if (extraout_w1_00 < *(int *)(lVar9 + 8)) {
    iVar4 = iVar4 + 1;
  }
  iVar1 = iVar5;
  if (iVar5 < 0) {
    iVar1 = iVar5 + 1;
  }
  FUN_008ba658(uVar11,1);
                    /* try { // try from 00af1020 to 00bf1027 has its CatchHandler @ 00af1104 */
  FUN_008ba658(uVar11,1);
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x7f);
  iVar3 = extraout_var_02 - *(int *)(lVar9 + 0xc);
  if (extraout_var_02 < *(int *)(lVar9 + 0xc)) {
    iVar3 = iVar3 + 1;
  }
  lVar9 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x7f);
  iVar2 = *(int *)(lVar9 + 8);
  lVar7 = FUN_0048a2bc(*(undefined8 *)(lVar7 + 0x118),0x7f);
                    /* try { // try from 00af1074 to 00bf1077 has its CatchHandler @ 00af1120 */
                    /* try { // try from 00af1088 to 00bf108b has its CatchHandler @ 00af111c */
  FUN_00469f74(uVar10,uVar12,(iVar6 - (iVar1 >> 1)) + (iVar4 >> 1),
               (extraout_var_00 - (iVar1 >> 1)) + (iVar3 >> 1),iVar2 + iVar5,
               *(int *)(lVar7 + 0xc) + iVar5,0x7f);
                    /* try { // try from 00af109c to 00bf109f has its CatchHandler @ 00af1118 */
  FUN_00467ed0(uVar10,0xff,0xff,0xff,0xff);
                    /* try { // try from 00af10b0 to 00bf10b3 has its CatchHandler @ 00af1114 */
  uVar10 = FUN_008b8d34(lVar13 + 0x2f38,0x326);
                    /* try { // try from 00af10c4 to 00bf10c7 has its CatchHandler @ 00af1110 */
                    /* try { // try from 00af10d8 to 00bf10db has its CatchHandler @ 00af110c */
  FUN_008b8108(uVar10,0,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af0dec"></a> `00af0dec` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00af0df0"></a> `00af0df0` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af0df4"></a> `00af0df4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af0df8"></a> `00af0df8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af0dfc"></a> `00af0dfc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00af0e00"></a> `00af0e00` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af0e04"></a> `00af0e04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af0e08"></a> `00af0e08` | `34 00 40 f9` | ldr x20,[x1] | `FALL_THROUGH`
<a id="insn-00af0e0c"></a> `00af0e0c` | `53 00 40 f9` | ldr x19,[x2] | `FALL_THROUGH`
<a id="insn-00af0e10"></a> `00af0e10` | `1a 04 40 f9` | ldr x26,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af0e14"></a> `00af0e14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0e18"></a> `00af0e18` | `f9 25 f7 97` | bl 0x008ba5fc | `UNCONDITIONAL_CALL`
<a id="insn-00af0e1c"></a> `00af0e1c` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00af0e20"></a> `00af0e20` | `a0 00 00 54` | b.eq 0x00af0e34 | `CONDITIONAL_JUMP`
<a id="insn-00af0e24"></a> `00af0e24` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0e28"></a> `00af0e28` | `f5 25 f7 97` | bl 0x008ba5fc | `UNCONDITIONAL_CALL`
<a id="insn-00af0e2c"></a> `00af0e2c` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00af0e30"></a> `00af0e30` | `81 15 00 54` | b.ne 0x00af10e0 | `CONDITIONAL_JUMP`
<a id="insn-00af0e34"></a> `00af0e34` | `a8 0d 00 b0` | adrp x8,0xca5000 | `FALL_THROUGH`
<a id="insn-00af0e38"></a> `00af0e38` | `00 5d 46 f9` | ldr x0,[x8, #0xcb8] | `FALL_THROUGH`
<a id="insn-00af0e3c"></a> `00af0e3c` | `20 01 00 b4` | cbz x0,0x00af0e60 | `CONDITIONAL_JUMP`
<a id="insn-00af0e40"></a> `00af0e40` | `a1 0b 00 f0` | adrp x1,0xc67000 | `FALL_THROUGH`
<a id="insn-00af0e44"></a> `00af0e44` | `21 20 06 91` | add x1,x1,#0x188 | `FALL_THROUGH`
<a id="insn-00af0e48"></a> `00af0e48` | `e2 0c 00 d0` | adrp x2,0xc8e000 | `FALL_THROUGH`
<a id="insn-00af0e4c"></a> `00af0e4c` | `42 00 32 91` | add x2,x2,#0xc80 | `FALL_THROUGH`
<a id="insn-00af0e50"></a> `00af0e50` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00af0e54"></a> `00af0e54` | `bb a2 05 94` | bl 0x00c59940 | `UNCONDITIONAL_CALL`
<a id="insn-00af0e58"></a> `00af0e58` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00af0e5c"></a> `00af0e5c` | `02 00 00 14` | b 0x00af0e64 | `UNCONDITIONAL_JUMP`
<a id="insn-00af0e60"></a> `00af0e60` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00af0e64"></a> `00af0e64` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0e68"></a> `00af0e68` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0e6c"></a> `00af0e6c` | `25 27 f7 97` | bl 0x008bab00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0e70"></a> `00af0e70` | `e0 00 00 37` | tbnz w0,#0x0,0x00af0e8c | `CONDITIONAL_JUMP`
<a id="insn-00af0e74"></a> `00af0e74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af0e78"></a> `00af0e78` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af0e7c"></a> `00af0e7c` | `e2 0f 80 52` | mov w2,#0x7f | `FALL_THROUGH`
<a id="insn-00af0e80"></a> `00af0e80` | `e3 0f 80 52` | mov w3,#0x7f | `FALL_THROUGH`
<a id="insn-00af0e84"></a> `00af0e84` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00af0e88"></a> `00af0e88` | `12 dc e5 97` | bl 0x00467ed0 | `UNCONDITIONAL_CALL`
<a id="insn-00af0e8c"></a> `00af0e8c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0e90"></a> `00af0e90` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0e94"></a> `00af0e94` | `39 27 f7 97` | bl 0x008bab78 | `UNCONDITIONAL_CALL`
<a id="insn-00af0e98"></a> `00af0e98` | `b6 8e 40 f9` | ldr x22,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0e9c"></a> `00af0e9c` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00af0ea0"></a> `00af0ea0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0ea4"></a> `00af0ea4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0ea8"></a> `00af0ea8` | `ec 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0eac"></a> `00af0eac` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00af0eb0"></a> `00af0eb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0eb4"></a> `00af0eb4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0eb8"></a> `00af0eb8` | `e8 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0ebc"></a> `00af0ebc` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0ec0"></a> `00af0ec0` | `f9 03 01 aa` | mov x25,x1 | `FALL_THROUGH`
<a id="insn-00af0ec4"></a> `00af0ec4` | `01 10 80 52` | mov w1,#0x80 | `FALL_THROUGH`
<a id="insn-00af0ec8"></a> `00af0ec8` | `fd 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af0ecc"></a> `00af0ecc` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af0ed0"></a> `00af0ed0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0ed4"></a> `00af0ed4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0ed8"></a> `00af0ed8` | `28 03 08 6b` | subs w8,w25,w8 | `FALL_THROUGH`
<a id="insn-00af0edc"></a> `00af0edc` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-00af0ee0"></a> `00af0ee0` | `ff 02 00 71` | cmp w23,#0x0 | `FALL_THROUGH`
<a id="insn-00af0ee4"></a> `00af0ee4` | `e9 a6 97 1a` | cinc w9,w23,lt | `FALL_THROUGH`
<a id="insn-00af0ee8"></a> `00af0ee8` | `39 7d 01 13` | asr w25,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00af0eec"></a> `00af0eec` | `09 03 19 4b` | sub w9,w24,w25 | `FALL_THROUGH`
<a id="insn-00af0ef0"></a> `00af0ef0` | `38 05 88 0b` | add w24,w9,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00af0ef4"></a> `00af0ef4` | `d9 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0ef8"></a> `00af0ef8` | `1b fc 60 d3` | lsr x27,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00af0efc"></a> `00af0efc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0f00"></a> `00af0f00` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af0f04"></a> `00af0f04` | `d5 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0f08"></a> `00af0f08` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0f0c"></a> `00af0f0c` | `3c fc 60 d3` | lsr x28,x1,#0x20 | `FALL_THROUGH`
<a id="insn-00af0f10"></a> `00af0f10` | `01 10 80 52` | mov w1,#0x80 | `FALL_THROUGH`
<a id="insn-00af0f14"></a> `00af0f14` | `ea 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af0f18"></a> `00af0f18` | `09 0c 40 b9` | ldr w9,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-00af0f1c"></a> `00af0f1c` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0f20"></a> `00af0f20` | `68 03 19 4b` | sub w8,w27,w25 | `FALL_THROUGH`
<a id="insn-00af0f24"></a> `00af0f24` | `01 10 80 52` | mov w1,#0x80 | `FALL_THROUGH`
<a id="insn-00af0f28"></a> `00af0f28` | `89 03 09 6b` | subs w9,w28,w9 | `FALL_THROUGH`
<a id="insn-00af0f2c"></a> `00af0f2c` | `29 a5 89 1a` | cinc w9,w9,lt | `FALL_THROUGH`
<a id="insn-00af0f30"></a> `00af0f30` | `19 05 89 0b` | add w25,w8,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00af0f34"></a> `00af0f34` | `e2 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af0f38"></a> `00af0f38` | `a8 8e 40 f9` | ldr x8,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0f3c"></a> `00af0f3c` | `1b 08 40 b9` | ldr w27,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af0f40"></a> `00af0f40` | `01 10 80 52` | mov w1,#0x80 | `FALL_THROUGH`
<a id="insn-00af0f44"></a> `00af0f44` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00af0f48"></a> `00af0f48` | `dd 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af0f4c"></a> `00af0f4c` | `08 0c 40 b9` | ldr w8,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-00af0f50"></a> `00af0f50` | `64 03 17 0b` | add w4,w27,w23 | `FALL_THROUGH`
<a id="insn-00af0f54"></a> `00af0f54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af0f58"></a> `00af0f58` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00af0f5c"></a> `00af0f5c` | `e2 03 18 2a` | mov w2,w24 | `FALL_THROUGH`
<a id="insn-00af0f60"></a> `00af0f60` | `e3 03 19 2a` | mov w3,w25 | `FALL_THROUGH`
<a id="insn-00af0f64"></a> `00af0f64` | `05 01 17 0b` | add w5,w8,w23 | `FALL_THROUGH`
<a id="insn-00af0f68"></a> `00af0f68` | `06 10 80 52` | mov w6,#0x80 | `FALL_THROUGH`
<a id="insn-00af0f6c"></a> `00af0f6c` | `02 e4 e5 97` | bl 0x00469f74 | `UNCONDITIONAL_CALL`
<a id="insn-00af0f70"></a> `00af0f70` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af0f74"></a> `00af0f74` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00af0f78"></a> `00af0f78` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00af0f7c"></a> `00af0f7c` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00af0f80"></a> `00af0f80` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00af0f84"></a> `00af0f84` | `d3 db e5 97` | bl 0x00467ed0 | `UNCONDITIONAL_CALL`
<a id="insn-00af0f88"></a> `00af0f88` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0f8c"></a> `00af0f8c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af0f90"></a> `00af0f90` | `dc 26 f7 97` | bl 0x008bab00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0f94"></a> `00af0f94` | `e0 00 00 37` | tbnz w0,#0x0,0x00af0fb0 | `CONDITIONAL_JUMP`
<a id="insn-00af0f98"></a> `00af0f98` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af0f9c"></a> `00af0f9c` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af0fa0"></a> `00af0fa0` | `e2 0f 80 52` | mov w2,#0x7f | `FALL_THROUGH`
<a id="insn-00af0fa4"></a> `00af0fa4` | `e3 0f 80 52` | mov w3,#0x7f | `FALL_THROUGH`
<a id="insn-00af0fa8"></a> `00af0fa8` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00af0fac"></a> `00af0fac` | `c9 db e5 97` | bl 0x00467ed0 | `UNCONDITIONAL_CALL`
<a id="insn-00af0fb0"></a> `00af0fb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0fb4"></a> `00af0fb4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af0fb8"></a> `00af0fb8` | `f0 26 f7 97` | bl 0x008bab78 | `UNCONDITIONAL_CALL`
<a id="insn-00af0fbc"></a> `00af0fbc` | `b6 8e 40 f9` | ldr x22,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0fc0"></a> `00af0fc0` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00af0fc4"></a> `00af0fc4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0fc8"></a> `00af0fc8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af0fcc"></a> `00af0fcc` | `a3 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0fd0"></a> `00af0fd0` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00af0fd4"></a> `00af0fd4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0fd8"></a> `00af0fd8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af0fdc"></a> `00af0fdc` | `9f 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af0fe0"></a> `00af0fe0` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af0fe4"></a> `00af0fe4` | `f9 03 01 aa` | mov x25,x1 | `FALL_THROUGH`
<a id="insn-00af0fe8"></a> `00af0fe8` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af0fec"></a> `00af0fec` | `b4 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af0ff0"></a> `00af0ff0` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af0ff4"></a> `00af0ff4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af0ff8"></a> `00af0ff8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af0ffc"></a> `00af0ffc` | `28 03 08 6b` | subs w8,w25,w8 | `FALL_THROUGH`
<a id="insn-00af1000"></a> `00af1000` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-00af1004"></a> `00af1004` | `ff 02 00 71` | cmp w23,#0x0 | `FALL_THROUGH`
<a id="insn-00af1008"></a> `00af1008` | `e9 a6 97 1a` | cinc w9,w23,lt | `FALL_THROUGH`
<a id="insn-00af100c"></a> `00af100c` | `39 7d 01 13` | asr w25,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00af1010"></a> `00af1010` | `09 03 19 4b` | sub w9,w24,w25 | `FALL_THROUGH`
<a id="insn-00af1014"></a> `00af1014` | `38 05 88 0b` | add w24,w9,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00af1018"></a> `00af1018` | `90 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af101c"></a> `00af101c` | `1b fc 60 d3` | lsr x27,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00af1020"></a> `00af1020` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00af1024"></a> `00af1024` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af1028"></a> `00af1028` | `8c 25 f7 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-00af102c"></a> `00af102c` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af1030"></a> `00af1030` | `34 fc 60 d3` | lsr x20,x1,#0x20 | `FALL_THROUGH`
<a id="insn-00af1034"></a> `00af1034` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af1038"></a> `00af1038` | `a1 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af103c"></a> `00af103c` | `09 0c 40 b9` | ldr w9,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-00af1040"></a> `00af1040` | `a0 8e 40 f9` | ldr x0,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af1044"></a> `00af1044` | `68 03 19 4b` | sub w8,w27,w25 | `FALL_THROUGH`
<a id="insn-00af1048"></a> `00af1048` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af104c"></a> `00af104c` | `89 02 09 6b` | subs w9,w20,w9 | `FALL_THROUGH`
<a id="insn-00af1050"></a> `00af1050` | `29 a5 89 1a` | cinc w9,w9,lt | `FALL_THROUGH`
<a id="insn-00af1054"></a> `00af1054` | `14 05 89 0b` | add w20,w8,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00af1058"></a> `00af1058` | `99 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af105c"></a> `00af105c` | `a8 8e 40 f9` | ldr x8,[x21, #0x118] | `FALL_THROUGH`
<a id="insn-00af1060"></a> `00af1060` | `15 08 40 b9` | ldr w21,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00af1064"></a> `00af1064` | `e1 0f 80 52` | mov w1,#0x7f | `FALL_THROUGH`
<a id="insn-00af1068"></a> `00af1068` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00af106c"></a> `00af106c` | `94 64 e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00af1070"></a> `00af1070` | `08 0c 40 b9` | ldr w8,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-00af1074"></a> `00af1074` | `a4 02 17 0b` | add w4,w21,w23 | `FALL_THROUGH`
<a id="insn-00af1078"></a> `00af1078` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af107c"></a> `00af107c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00af1080"></a> `00af1080` | `e2 03 18 2a` | mov w2,w24 | `FALL_THROUGH`
<a id="insn-00af1084"></a> `00af1084` | `e3 03 14 2a` | mov w3,w20 | `FALL_THROUGH`
<a id="insn-00af1088"></a> `00af1088` | `05 01 17 0b` | add w5,w8,w23 | `FALL_THROUGH`
<a id="insn-00af108c"></a> `00af108c` | `e6 0f 80 52` | mov w6,#0x7f | `FALL_THROUGH`
<a id="insn-00af1090"></a> `00af1090` | `b9 e3 e5 97` | bl 0x00469f74 | `UNCONDITIONAL_CALL`
<a id="insn-00af1094"></a> `00af1094` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af1098"></a> `00af1098` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00af109c"></a> `00af109c` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00af10a0"></a> `00af10a0` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00af10a4"></a> `00af10a4` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00af10a8"></a> `00af10a8` | `8a db e5 97` | bl 0x00467ed0 | `UNCONDITIONAL_CALL`
<a id="insn-00af10ac"></a> `00af10ac` | `08 e7 85 52` | mov w8,#0x2f38 | `FALL_THROUGH`
<a id="insn-00af10b0"></a> `00af10b0` | `c1 64 80 52` | mov w1,#0x326 | `FALL_THROUGH`
<a id="insn-00af10b4"></a> `00af10b4` | `40 03 08 8b` | add x0,x26,x8 | `FALL_THROUGH`
<a id="insn-00af10b8"></a> `00af10b8` | `1f 1f f7 97` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-00af10bc"></a> `00af10bc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af10c0"></a> `00af10c0` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00af10c4"></a> `00af10c4` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af10c8"></a> `00af10c8` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00af10cc"></a> `00af10cc` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af10d0"></a> `00af10d0` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af10d4"></a> `00af10d4` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af10d8"></a> `00af10d8` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00af10dc"></a> `00af10dc` | `0b 1c f7 17` | b 0x008b8108 | `CALL_TERMINATOR`
<a id="insn-00af10e0"></a> `00af10e0` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af10e4"></a> `00af10e4` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00af10e8"></a> `00af10e8` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af10ec"></a> `00af10ec` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af10f0"></a> `00af10f0` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af10f4"></a> `00af10f4` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00af10f8"></a> `00af10f8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af0dec`](#insn-00af0dec) 範囲 `[['00af0dec', '00af0e23']]`
  - `CONDITIONAL_JUMP` [`00af0e20`](#insn-00af0e20) → [`00af0e34`](#insn-00af0e34)
  - `FALL_THROUGH` [`00af0e20`](#insn-00af0e20) → [`00af0e24`](#insn-00af0e24)
- ブロック [`00af0e24`](#insn-00af0e24) 範囲 `[['00af0e24', '00af0e2f']]`
  - `FALL_THROUGH` [`00af0e2c`](#insn-00af0e2c) → [`00af0e30`](#insn-00af0e30)
- ブロック [`00af0e30`](#insn-00af0e30) 範囲 `[['00af0e30', '00af0e33']]`
  - `CONDITIONAL_JUMP` [`00af0e30`](#insn-00af0e30) → [`00af10e0`](#insn-00af10e0)
  - `FALL_THROUGH` [`00af0e30`](#insn-00af0e30) → [`00af0e34`](#insn-00af0e34)
- ブロック [`00af0e34`](#insn-00af0e34) 範囲 `[['00af0e34', '00af0e37']]`
  - `FALL_THROUGH` [`00af0e34`](#insn-00af0e34) → [`00af0e38`](#insn-00af0e38)
- ブロック [`00af0e38`](#insn-00af0e38) 範囲 `[['00af0e38', '00af0e3f']]`
  - `CONDITIONAL_JUMP` [`00af0e3c`](#insn-00af0e3c) → [`00af0e60`](#insn-00af0e60)
  - `FALL_THROUGH` [`00af0e3c`](#insn-00af0e3c) → [`00af0e40`](#insn-00af0e40)
- ブロック [`00af0e40`](#insn-00af0e40) 範囲 `[['00af0e40', '00af0e5f']]`
  - `UNCONDITIONAL_JUMP` [`00af0e5c`](#insn-00af0e5c) → [`00af0e64`](#insn-00af0e64)
- ブロック [`00af0e60`](#insn-00af0e60) 範囲 `[['00af0e60', '00af0e63']]`
  - `FALL_THROUGH` [`00af0e60`](#insn-00af0e60) → [`00af0e64`](#insn-00af0e64)
- ブロック [`00af0e64`](#insn-00af0e64) 範囲 `[['00af0e64', '00af0e73']]`
  - `CONDITIONAL_JUMP` [`00af0e70`](#insn-00af0e70) → [`00af0e8c`](#insn-00af0e8c)
  - `FALL_THROUGH` [`00af0e70`](#insn-00af0e70) → [`00af0e74`](#insn-00af0e74)
- ブロック [`00af0e74`](#insn-00af0e74) 範囲 `[['00af0e74', '00af0e8b']]`
  - `FALL_THROUGH` [`00af0e88`](#insn-00af0e88) → [`00af0e8c`](#insn-00af0e8c)
- ブロック [`00af0e8c`](#insn-00af0e8c) 範囲 `[['00af0e8c', '00af0eaf']]`
  - `FALL_THROUGH` [`00af0eac`](#insn-00af0eac) → [`00af0eb0`](#insn-00af0eb0)
- ブロック [`00af0eb0`](#insn-00af0eb0) 範囲 `[['00af0eb0', '00af0eb7']]`
  - `FALL_THROUGH` [`00af0eb4`](#insn-00af0eb4) → [`00af0eb8`](#insn-00af0eb8)
- ブロック [`00af0eb8`](#insn-00af0eb8) 範囲 `[['00af0eb8', '00af0f2f']]`
  - `FALL_THROUGH` [`00af0f2c`](#insn-00af0f2c) → [`00af0f30`](#insn-00af0f30)
- ブロック [`00af0f30`](#insn-00af0f30) 範囲 `[['00af0f30', '00af0f37']]`
  - `FALL_THROUGH` [`00af0f34`](#insn-00af0f34) → [`00af0f38`](#insn-00af0f38)
- ブロック [`00af0f38`](#insn-00af0f38) 範囲 `[['00af0f38', '00af0f97']]`
  - `CONDITIONAL_JUMP` [`00af0f94`](#insn-00af0f94) → [`00af0fb0`](#insn-00af0fb0)
  - `FALL_THROUGH` [`00af0f94`](#insn-00af0f94) → [`00af0f98`](#insn-00af0f98)
- ブロック [`00af0f98`](#insn-00af0f98) 範囲 `[['00af0f98', '00af0fab']]`
  - `FALL_THROUGH` [`00af0fa8`](#insn-00af0fa8) → [`00af0fac`](#insn-00af0fac)
- ブロック [`00af0fac`](#insn-00af0fac) 範囲 `[['00af0fac', '00af0faf']]`
  - `FALL_THROUGH` [`00af0fac`](#insn-00af0fac) → [`00af0fb0`](#insn-00af0fb0)
- ブロック [`00af0fb0`](#insn-00af0fb0) 範囲 `[['00af0fb0', '00af0fb3']]`
  - `FALL_THROUGH` [`00af0fb0`](#insn-00af0fb0) → [`00af0fb4`](#insn-00af0fb4)
- ブロック [`00af0fb4`](#insn-00af0fb4) 範囲 `[['00af0fb4', '00af101f']]`
  - `FALL_THROUGH` [`00af101c`](#insn-00af101c) → [`00af1020`](#insn-00af1020)
- ブロック [`00af1020`](#insn-00af1020) 範囲 `[['00af1020', '00af1073']]`
  - `FALL_THROUGH` [`00af1070`](#insn-00af1070) → [`00af1074`](#insn-00af1074)
- ブロック [`00af1074`](#insn-00af1074) 範囲 `[['00af1074', '00af1087']]`
  - `FALL_THROUGH` [`00af1084`](#insn-00af1084) → [`00af1088`](#insn-00af1088)
- ブロック [`00af1088`](#insn-00af1088) 範囲 `[['00af1088', '00af109b']]`
  - `FALL_THROUGH` [`00af1098`](#insn-00af1098) → [`00af109c`](#insn-00af109c)
- ブロック [`00af109c`](#insn-00af109c) 範囲 `[['00af109c', '00af10af']]`
  - `FALL_THROUGH` [`00af10ac`](#insn-00af10ac) → [`00af10b0`](#insn-00af10b0)
- ブロック [`00af10b0`](#insn-00af10b0) 範囲 `[['00af10b0', '00af10c3']]`
  - `FALL_THROUGH` [`00af10c0`](#insn-00af10c0) → [`00af10c4`](#insn-00af10c4)
- ブロック [`00af10c4`](#insn-00af10c4) 範囲 `[['00af10c4', '00af10d7']]`
  - `FALL_THROUGH` [`00af10d4`](#insn-00af10d4) → [`00af10d8`](#insn-00af10d8)
- ブロック [`00af10d8`](#insn-00af10d8) 範囲 `[['00af10d8', '00af10df']]`
- ブロック [`00af10e0`](#insn-00af10e0) 範囲 `[['00af10e0', '00af10eb']]`
  - `FALL_THROUGH` [`00af10e8`](#insn-00af10e8) → [`00af10ec`](#insn-00af10ec)
- ブロック [`00af10ec`](#insn-00af10ec) 範囲 `[['00af10ec', '00af10fb']]`

## 命令位置別の参照

- [`00af0dec`](#insn-00af0dec) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0df0`](#insn-00af0df0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0df4`](#insn-00af0df4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0df8`](#insn-00af0df8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0dfc`](#insn-00af0dfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e00`](#insn-00af0e00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e18`](#insn-00af0e18) → [`008ba5fc`](../008ba/008ba5fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba5fc` · 推定シンボル `None` · 推定型 `None`
- [`00af0e20`](#insn-00af0e20) → [`00af0e34`](#insn-00af0e34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e28`](#insn-00af0e28) → [`008ba5fc`](../008ba/008ba5fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba5fc` · 推定シンボル `None` · 推定型 `None`
- [`00af0e30`](#insn-00af0e30) → [`00af10e0`](#insn-00af10e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e38`](#insn-00af0e38) → `00ca5cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af0e3c`](#insn-00af0e3c) → [`00af0e60`](#insn-00af0e60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e44`](#insn-00af0e44) → `00c67188`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00af0e4c`](#insn-00af0e4c) → `00c8ec80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`00af0e54`](#insn-00af0e54) → [`00c59940`](../00c59/00c59940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59940` · 推定シンボル `None` · 推定型 `None`
- [`00af0e5c`](#insn-00af0e5c) → [`00af0e64`](#insn-00af0e64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e6c`](#insn-00af0e6c) → [`008bab00`](../008ba/008bab00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bab00` · 推定シンボル `None` · 推定型 `None`
- [`00af0e70`](#insn-00af0e70) → [`00af0e8c`](#insn-00af0e8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0e88`](#insn-00af0e88) → [`00467ed0`](../00467/00467ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467ed0` · 推定シンボル `None` · 推定型 `None`
- [`00af0e94`](#insn-00af0e94) → [`008bab78`](../008ba/008bab78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bab78` · 推定シンボル `None` · 推定型 `None`
- [`00af0ea8`](#insn-00af0ea8) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0eb8`](#insn-00af0eb8) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0ec8`](#insn-00af0ec8) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af0ef4`](#insn-00af0ef4) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0f04`](#insn-00af0f04) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0f14`](#insn-00af0f14) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af0f34`](#insn-00af0f34) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af0f48`](#insn-00af0f48) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af0f6c`](#insn-00af0f6c) → [`00469f74`](../00469/00469f74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469f74` · 推定シンボル `None` · 推定型 `None`
- [`00af0f84`](#insn-00af0f84) → [`00467ed0`](../00467/00467ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467ed0` · 推定シンボル `None` · 推定型 `None`
- [`00af0f90`](#insn-00af0f90) → [`008bab00`](../008ba/008bab00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bab00` · 推定シンボル `None` · 推定型 `None`
- [`00af0f94`](#insn-00af0f94) → [`00af0fb0`](#insn-00af0fb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0fac`](#insn-00af0fac) → [`00467ed0`](../00467/00467ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467ed0` · 推定シンボル `None` · 推定型 `None`
- [`00af0fb8`](#insn-00af0fb8) → [`008bab78`](../008ba/008bab78.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bab78` · 推定シンボル `None` · 推定型 `None`
- [`00af0fcc`](#insn-00af0fcc) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0fdc`](#insn-00af0fdc) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af0fec`](#insn-00af0fec) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af1018`](#insn-00af1018) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af1028`](#insn-00af1028) → [`008ba658`](../008ba/008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`00af1038`](#insn-00af1038) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af1058`](#insn-00af1058) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af106c`](#insn-00af106c) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00af1090`](#insn-00af1090) → [`00469f74`](../00469/00469f74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469f74` · 推定シンボル `None` · 推定型 `None`
- [`00af10a8`](#insn-00af10a8) → [`00467ed0`](../00467/00467ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467ed0` · 推定シンボル `None` · 推定型 `None`
- [`00af10b8`](#insn-00af10b8) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`00af10c4`](#insn-00af10c4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10c8`](#insn-00af10c8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10cc`](#insn-00af10cc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10d0`](#insn-00af10d0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10d4`](#insn-00af10d4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10d8`](#insn-00af10d8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10dc`](#insn-00af10dc) → [`008b8108`](../008b8/008b8108.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8108` · 推定シンボル `None` · 推定型 `None`
- [`00af10e0`](#insn-00af10e0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10e4`](#insn-00af10e4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10e8`](#insn-00af10e8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10ec`](#insn-00af10ec) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10f0`](#insn-00af10f0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af10f4`](#insn-00af10f4) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af0dec`](#insn-00af0dec)

~~~json
{
  "source": "00af0dec",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0df0`](#insn-00af0df0)

~~~json
{
  "source": "00af0df0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0df4`](#insn-00af0df4)

~~~json
{
  "source": "00af0df4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0df8`](#insn-00af0df8)

~~~json
{
  "source": "00af0df8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0dfc`](#insn-00af0dfc)

~~~json
{
  "source": "00af0dfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e00`](#insn-00af0e00)

~~~json
{
  "source": "00af0e00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e18`](#insn-00af0e18)

~~~json
{
  "source": "00af0e18",
  "target": "008ba5fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0e20`](#insn-00af0e20)

~~~json
{
  "source": "00af0e20",
  "target": "00af0e34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e28`](#insn-00af0e28)

~~~json
{
  "source": "00af0e28",
  "target": "008ba5fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0e30`](#insn-00af0e30)

~~~json
{
  "source": "00af0e30",
  "target": "00af10e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e38`](#insn-00af0e38)

~~~json
{
  "source": "00af0e38",
  "target": "00ca5cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca5cb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af0e3c`](#insn-00af0e3c)

~~~json
{
  "source": "00af0e3c",
  "target": "00af0e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e44`](#insn-00af0e44)

~~~json
{
  "source": "00af0e44",
  "target": "00c67188",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67188",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0e4c`](#insn-00af0e4c)

~~~json
{
  "source": "00af0e4c",
  "target": "00c8ec80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8ec80",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0e54`](#insn-00af0e54)

~~~json
{
  "source": "00af0e54",
  "target": "00c59940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0e5c`](#insn-00af0e5c)

~~~json
{
  "source": "00af0e5c",
  "target": "00af0e64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e6c`](#insn-00af0e6c)

~~~json
{
  "source": "00af0e6c",
  "target": "008bab00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0e70`](#insn-00af0e70)

~~~json
{
  "source": "00af0e70",
  "target": "00af0e8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0e88`](#insn-00af0e88)

~~~json
{
  "source": "00af0e88",
  "target": "00467ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0e94`](#insn-00af0e94)

~~~json
{
  "source": "00af0e94",
  "target": "008bab78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0ea8`](#insn-00af0ea8)

~~~json
{
  "source": "00af0ea8",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0eb8`](#insn-00af0eb8)

~~~json
{
  "source": "00af0eb8",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0ec8`](#insn-00af0ec8)

~~~json
{
  "source": "00af0ec8",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0ef4`](#insn-00af0ef4)

~~~json
{
  "source": "00af0ef4",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f04`](#insn-00af0f04)

~~~json
{
  "source": "00af0f04",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f14`](#insn-00af0f14)

~~~json
{
  "source": "00af0f14",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f34`](#insn-00af0f34)

~~~json
{
  "source": "00af0f34",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f48`](#insn-00af0f48)

~~~json
{
  "source": "00af0f48",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f6c`](#insn-00af0f6c)

~~~json
{
  "source": "00af0f6c",
  "target": "00469f74",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f84`](#insn-00af0f84)

~~~json
{
  "source": "00af0f84",
  "target": "00467ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f90`](#insn-00af0f90)

~~~json
{
  "source": "00af0f90",
  "target": "008bab00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0f94`](#insn-00af0f94)

~~~json
{
  "source": "00af0f94",
  "target": "00af0fb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0fac`](#insn-00af0fac)

~~~json
{
  "source": "00af0fac",
  "target": "00467ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0fb8`](#insn-00af0fb8)

~~~json
{
  "source": "00af0fb8",
  "target": "008bab78",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0fcc`](#insn-00af0fcc)

~~~json
{
  "source": "00af0fcc",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0fdc`](#insn-00af0fdc)

~~~json
{
  "source": "00af0fdc",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0fec`](#insn-00af0fec)

~~~json
{
  "source": "00af0fec",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af1018`](#insn-00af1018)

~~~json
{
  "source": "00af1018",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af1028`](#insn-00af1028)

~~~json
{
  "source": "00af1028",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af1038`](#insn-00af1038)

~~~json
{
  "source": "00af1038",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af1058`](#insn-00af1058)

~~~json
{
  "source": "00af1058",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af106c`](#insn-00af106c)

~~~json
{
  "source": "00af106c",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af1090`](#insn-00af1090)

~~~json
{
  "source": "00af1090",
  "target": "00469f74",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af10a8`](#insn-00af10a8)

~~~json
{
  "source": "00af10a8",
  "target": "00467ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af10b8`](#insn-00af10b8)

~~~json
{
  "source": "00af10b8",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af10c4`](#insn-00af10c4)

~~~json
{
  "source": "00af10c4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10c8`](#insn-00af10c8)

~~~json
{
  "source": "00af10c8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10cc`](#insn-00af10cc)

~~~json
{
  "source": "00af10cc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10d0`](#insn-00af10d0)

~~~json
{
  "source": "00af10d0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10d4`](#insn-00af10d4)

~~~json
{
  "source": "00af10d4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10d8`](#insn-00af10d8)

~~~json
{
  "source": "00af10d8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10dc`](#insn-00af10dc)

~~~json
{
  "source": "00af10dc",
  "target": "008b8108",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af10e0`](#insn-00af10e0)

~~~json
{
  "source": "00af10e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10e4`](#insn-00af10e4)

~~~json
{
  "source": "00af10e4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10e8`](#insn-00af10e8)

~~~json
{
  "source": "00af10e8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10ec`](#insn-00af10ec)

~~~json
{
  "source": "00af10ec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10f0`](#insn-00af10f0)

~~~json
{
  "source": "00af10f0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af10f4`](#insn-00af10f4)

~~~json
{
  "source": "00af10f4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
