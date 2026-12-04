# 00aeea8c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aee808`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aee/00aee808.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-b431a32059a43e3bd2135ae1b6ae252f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeea8c",
  "name": "FUN_00aeea8c",
  "size": 348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ee7b594b5f80a68c6d428fb5aefe3769d513e9aa71fd250aff5d53f9c94cd0b9",
  "source_text_sha256": "ee7b594b5f80a68c6d428fb5aefe3769d513e9aa71fd250aff5d53f9c94cd0b9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeea8c",
        "00aeebe7"
      ]
    ],
    "bytes_sha256": "8ac994ae081a564deea3fd0f38bafb35be0d4ba982df695cb7d302f36ee6036f",
    "instruction_count": 87,
    "instruction_bytes": 348,
    "body_bytes": 348,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [009e2328](../009e2/009e2328.md)
- [009e4454](../009e4/009e4454.md)
- [00ae1b44](../00ae1/00ae1b44.md)
- [00b0a970](../00b0a/00b0a970.md)
- [00b0bb08](../00b0b/00b0bb08.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2407 bytes

~~~c

void FUN_00aeea8c(long param_1,undefined8 param_2,int *param_3)

{
  long lVar1;
  int iVar2;
  undefined8 uVar3;
  ulong uVar4;
  undefined8 uVar5;
  uint uVar6;
  long lVar7;
  
  iVar2 = *param_3;
  if (iVar2 != 4) {
    if (iVar2 == 3) {
      uVar3 = FUN_0047b064();
      uVar5 = 0xb;
    }
    else {
      if (iVar2 != 0) {
        return;
      }
      uVar3 = FUN_0047b064();
      uVar5 = 10;
    }
                    /* try { // try from 00aeeac8 to 00beead7 has its CatchHandler @ 00aeee74 */
    FUN_0047d144(uVar3,uVar5,0);
    return;
  }
  lVar7 = *(long *)(param_1 + 8);
  uVar4 = FUN_00ae1b44(lVar7);
  if ((uVar4 & 1) == 0) {
    *(undefined4 *)((long)&fde_table_entry_00335f30.data_loc + lVar7) = 0;
    *(undefined1 *)((long)&fde_table_entry_00335f18.initial_loc + lVar7 + 2) = 1;
  }
  else {
                    /* try { // try from 00aeeaf8 to 00beeb07 has its CatchHandler @ 00aeee58 */
    *(undefined1 *)(lVar7 + 0x138c) = 1;
    *(undefined1 *)((long)&fde_table_entry_00332a30.initial_loc + lVar7 + 1) = 1;
    uVar6 = *(uint *)((long)&fde_table_entry_00333a28.initial_loc + lVar7);
    if (((int)uVar6 < 0) ||
       (*(int *)((long)&fde_table_entry_00335f78.initial_loc + lVar7) < (int)uVar6)) {
                    /* try { // try from 00aeeb1c to 00beeb2b has its CatchHandler @ 00aeee54 */
      uVar6 = 0xffffffff;
    }
    else {
      lVar1 = lVar7 + (ulong)uVar6 * 4;
                    /* try { // try from 00aeeb60 to 00beeb67 has its CatchHandler @ 00aeee20 */
      uVar6 = (uint)(*(byte *)(lVar7 + 0x8385a) ^ *(byte *)(lVar1 + 0x82a7a)) << 0x10 |
              (uint)(*(byte *)(lVar7 + 0x8385b) ^ *(byte *)(lVar1 + 0x82a7b)) << 0x18 |
              (uint)(*(byte *)(lVar7 + 0x83859) ^ *(byte *)(lVar1 + 0x82a79)) << 8 |
              (uint)(*(byte *)(lVar7 + 0x83858) ^ *(byte *)(lVar1 + 0x82a78));
    }
    *(uint *)(lVar7 + 0x1390) = uVar6;
    uVar4 = FUN_00b0a970(lVar7 + 0x3d8);
    if ((uVar4 & 1) != 0) {
                    /* try { // try from 00aeebac to 00beebb7 has its CatchHandler @ 00aeee30 */
      FUN_00b0bb08(lVar7 + 0x3d8,0xffffffff,0,0);
      return;
    }
    uVar4 = FUN_009e2328(lVar7 + 0x50,0xffffffff,0xffffffff);
    if ((uVar4 & 1) != 0) {
                    /* try { // try from 00aeebd0 to 00beebd7 has its CatchHandler @ 00aeedd8 */
      FUN_009e4454(lVar7 + 0x50,0xffffffff,0xffffffff);
      return;
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aeea8c"></a> `00aeea8c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aeea90"></a> `00aeea90` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeea94"></a> `00aeea94` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aeea98"></a> `00aeea98` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00aeea9c"></a> `00aeea9c` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00aeeaa0"></a> `00aeeaa0` | `a0 01 00 54` | b.eq 0x00aeead4 | `CONDITIONAL_JUMP`
<a id="insn-00aeeaa4"></a> `00aeeaa4` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00aeeaa8"></a> `00aeeaa8` | `a0 00 00 54` | b.eq 0x00aeeabc | `CONDITIONAL_JUMP`
<a id="insn-00aeeaac"></a> `00aeeaac` | `28 04 00 35` | cbnz w8,0x00aeeb30 | `CONDITIONAL_JUMP`
<a id="insn-00aeeab0"></a> `00aeeab0` | `6d 31 e6 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00aeeab4"></a> `00aeeab4` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00aeeab8"></a> `00aeeab8` | `03 00 00 14` | b 0x00aeeac4 | `UNCONDITIONAL_JUMP`
<a id="insn-00aeeabc"></a> `00aeeabc` | `6a 31 e6 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00aeeac0"></a> `00aeeac0` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00aeeac4"></a> `00aeeac4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00aeeac8"></a> `00aeeac8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeeacc"></a> `00aeeacc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aeead0"></a> `00aeead0` | `9d 39 e6 17` | b 0x0047d144 | `CALL_TERMINATOR`
<a id="insn-00aeead4"></a> `00aeead4` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00aeead8"></a> `00aeead8` | `68 d6 4c 91` | add x8,x19,#0x335, LSL #12 | `FALL_THROUGH`
<a id="insn-00aeeadc"></a> `00aeeadc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00aeeae0"></a> `00aeeae0` | `14 69 3c 91` | add x20,x8,#0xf1a | `FALL_THROUGH`
<a id="insn-00aeeae4"></a> `00aeeae4` | `18 cc ff 97` | bl 0x00ae1b44 | `UNCONDITIONAL_CALL`
<a id="insn-00aeeae8"></a> `00aeeae8` | `e0 01 00 36` | tbz w0,#0x0,0x00aeeb24 | `CONDITIONAL_JUMP`
<a id="insn-00aeeaec"></a> `00aeeaec` | `68 ca 4c 91` | add x8,x19,#0x332, LSL #12 | `FALL_THROUGH`
<a id="insn-00aeeaf0"></a> `00aeeaf0` | `2a 00 80 52` | mov w10,#0x1 | `FALL_THROUGH`
<a id="insn-00aeeaf4"></a> `00aeeaf4` | `8b 71 82 52` | mov w11,#0x138c | `FALL_THROUGH`
<a id="insn-00aeeaf8"></a> `00aeeaf8` | `09 c5 28 91` | add x9,x8,#0xa31 | `FALL_THROUGH`
<a id="insn-00aeeafc"></a> `00aeeafc` | `6a 6a 2b 38` | strb w10,[x19, x11, LSL ] | `FALL_THROUGH`
<a id="insn-00aeeb00"></a> `00aeeb00` | `28 dd 3f 91` | add x8,x9,#0xff7 | `FALL_THROUGH`
<a id="insn-00aeeb04"></a> `00aeeb04` | `2a 01 00 39` | strb w10,[x9] | `FALL_THROUGH`
<a id="insn-00aeeb08"></a> `00aeeb08` | `08 01 40 b9` | ldr w8,[x8] | `FALL_THROUGH`
<a id="insn-00aeeb0c"></a> `00aeeb0c` | `88 00 f8 37` | tbnz w8,#0x1f,0x00aeeb1c | `CONDITIONAL_JUMP`
<a id="insn-00aeeb10"></a> `00aeeb10` | `89 e2 45 b8` | ldur w9,[x20, #0x5e] | `FALL_THROUGH`
<a id="insn-00aeeb14"></a> `00aeeb14` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00aeeb18"></a> `00aeeb18` | `2d 01 00 54` | b.le 0x00aeeb3c | `CONDITIONAL_JUMP`
<a id="insn-00aeeb1c"></a> `00aeeb1c` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeeb20"></a> `00aeeb20` | `1c 00 00 14` | b 0x00aeeb90 | `UNCONDITIONAL_JUMP`
<a id="insn-00aeeb24"></a> `00aeeb24` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00aeeb28"></a> `00aeeb28` | `9f a2 01 b8` | stur wzr,[x20, #0x1a] | `FALL_THROUGH`
<a id="insn-00aeeb2c"></a> `00aeeb2c` | `88 02 00 39` | strb w8,[x20] | `FALL_THROUGH`
<a id="insn-00aeeb30"></a> `00aeeb30` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeeb34"></a> `00aeeb34` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aeeb38"></a> `00aeeb38` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aeeb3c"></a> `00aeeb3c` | `68 0a 08 8b` | add x8,x19,x8, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00aeeb40"></a> `00aeeb40` | `69 0e 42 91` | add x9,x19,#0x83, LSL #12 | `FALL_THROUGH`
<a id="insn-00aeeb44"></a> `00aeeb44` | `29 61 21 91` | add x9,x9,#0x858 | `FALL_THROUGH`
<a id="insn-00aeeb48"></a> `00aeeb48` | `08 09 42 91` | add x8,x8,#0x82, LSL #12 | `FALL_THROUGH`
<a id="insn-00aeeb4c"></a> `00aeeb4c` | `2b 09 40 39` | ldrb w11,[x9, #0x2] | `FALL_THROUGH`
<a id="insn-00aeeb50"></a> `00aeeb50` | `2c 0d 40 39` | ldrb w12,[x9, #0x3] | `FALL_THROUGH`
<a id="insn-00aeeb54"></a> `00aeeb54` | `08 e1 29 91` | add x8,x8,#0xa78 | `FALL_THROUGH`
<a id="insn-00aeeb58"></a> `00aeeb58` | `0a 09 40 39` | ldrb w10,[x8, #0x2] | `FALL_THROUGH`
<a id="insn-00aeeb5c"></a> `00aeeb5c` | `0d 05 40 39` | ldrb w13,[x8, #0x1] | `FALL_THROUGH`
<a id="insn-00aeeb60"></a> `00aeeb60` | `6a 01 0a 4a` | eor w10,w11,w10 | `FALL_THROUGH`
<a id="insn-00aeeb64"></a> `00aeeb64` | `0b 0d 40 39` | ldrb w11,[x8, #0x3] | `FALL_THROUGH`
<a id="insn-00aeeb68"></a> `00aeeb68` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00aeeb6c"></a> `00aeeb6c` | `4a 3d 10 53` | lsl w10,w10,#0x10 | `FALL_THROUGH`
<a id="insn-00aeeb70"></a> `00aeeb70` | `8b 01 0b 4a` | eor w11,w12,w11 | `FALL_THROUGH`
<a id="insn-00aeeb74"></a> `00aeeb74` | `2c 05 40 39` | ldrb w12,[x9, #0x1] | `FALL_THROUGH`
<a id="insn-00aeeb78"></a> `00aeeb78` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00aeeb7c"></a> `00aeeb7c` | `4a 61 0b 2a` | orr w10,w10,w11, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00aeeb80"></a> `00aeeb80` | `8b 01 0d 4a` | eor w11,w12,w13 | `FALL_THROUGH`
<a id="insn-00aeeb84"></a> `00aeeb84` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-00aeeb88"></a> `00aeeb88` | `4a 21 0b 2a` | orr w10,w10,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00aeeb8c"></a> `00aeeb8c` | `48 01 08 2a` | orr w8,w10,w8 | `FALL_THROUGH`
<a id="insn-00aeeb90"></a> `00aeeb90` | `60 62 0f 91` | add x0,x19,#0x3d8 | `FALL_THROUGH`
<a id="insn-00aeeb94"></a> `00aeeb94` | `68 92 13 b9` | str w8,[x19, #0x1390] | `FALL_THROUGH`
<a id="insn-00aeeb98"></a> `00aeeb98` | `76 6f 00 94` | bl 0x00b0a970 | `UNCONDITIONAL_CALL`
<a id="insn-00aeeb9c"></a> `00aeeb9c` | `00 01 00 36` | tbz w0,#0x0,0x00aeebbc | `CONDITIONAL_JUMP`
<a id="insn-00aeeba0"></a> `00aeeba0` | `60 62 0f 91` | add x0,x19,#0x3d8 | `FALL_THROUGH`
<a id="insn-00aeeba4"></a> `00aeeba4` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeeba8"></a> `00aeeba8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aeebac"></a> `00aeebac` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00aeebb0"></a> `00aeebb0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeebb4"></a> `00aeebb4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aeebb8"></a> `00aeebb8` | `d4 73 00 14` | b 0x00b0bb08 | `CALL_TERMINATOR`
<a id="insn-00aeebbc"></a> `00aeebbc` | `60 42 01 91` | add x0,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00aeebc0"></a> `00aeebc0` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeebc4"></a> `00aeebc4` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeebc8"></a> `00aeebc8` | `d8 cd fb 97` | bl 0x009e2328 | `UNCONDITIONAL_CALL`
<a id="insn-00aeebcc"></a> `00aeebcc` | `20 fb 07 36` | tbz w0,#0x0,0x00aeeb30 | `CONDITIONAL_JUMP`
<a id="insn-00aeebd0"></a> `00aeebd0` | `60 42 01 91` | add x0,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00aeebd4"></a> `00aeebd4` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeebd8"></a> `00aeebd8` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00aeebdc"></a> `00aeebdc` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeebe0"></a> `00aeebe0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aeebe4"></a> `00aeebe4` | `1c d6 fb 17` | b 0x009e4454 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeea8c`](#insn-00aeea8c) 範囲 `[['00aeea8c', '00aeeaa3']]`
  - `CONDITIONAL_JUMP` [`00aeeaa0`](#insn-00aeeaa0) → [`00aeead4`](#insn-00aeead4)
  - `FALL_THROUGH` [`00aeeaa0`](#insn-00aeeaa0) → [`00aeeaa4`](#insn-00aeeaa4)
- ブロック [`00aeeaa4`](#insn-00aeeaa4) 範囲 `[['00aeeaa4', '00aeeaab']]`
  - `CONDITIONAL_JUMP` [`00aeeaa8`](#insn-00aeeaa8) → [`00aeeabc`](#insn-00aeeabc)
  - `FALL_THROUGH` [`00aeeaa8`](#insn-00aeeaa8) → [`00aeeaac`](#insn-00aeeaac)
- ブロック [`00aeeaac`](#insn-00aeeaac) 範囲 `[['00aeeaac', '00aeeaaf']]`
  - `CONDITIONAL_JUMP` [`00aeeaac`](#insn-00aeeaac) → [`00aeeb30`](#insn-00aeeb30)
  - `FALL_THROUGH` [`00aeeaac`](#insn-00aeeaac) → [`00aeeab0`](#insn-00aeeab0)
- ブロック [`00aeeab0`](#insn-00aeeab0) 範囲 `[['00aeeab0', '00aeeabb']]`
  - `UNCONDITIONAL_JUMP` [`00aeeab8`](#insn-00aeeab8) → [`00aeeac4`](#insn-00aeeac4)
- ブロック [`00aeeabc`](#insn-00aeeabc) 範囲 `[['00aeeabc', '00aeeac3']]`
  - `FALL_THROUGH` [`00aeeac0`](#insn-00aeeac0) → [`00aeeac4`](#insn-00aeeac4)
- ブロック [`00aeeac4`](#insn-00aeeac4) 範囲 `[['00aeeac4', '00aeeac7']]`
  - `FALL_THROUGH` [`00aeeac4`](#insn-00aeeac4) → [`00aeeac8`](#insn-00aeeac8)
- ブロック [`00aeeac8`](#insn-00aeeac8) 範囲 `[['00aeeac8', '00aeead3']]`
- ブロック [`00aeead4`](#insn-00aeead4) 範囲 `[['00aeead4', '00aeeaeb']]`
  - `CONDITIONAL_JUMP` [`00aeeae8`](#insn-00aeeae8) → [`00aeeb24`](#insn-00aeeb24)
  - `FALL_THROUGH` [`00aeeae8`](#insn-00aeeae8) → [`00aeeaec`](#insn-00aeeaec)
- ブロック [`00aeeaec`](#insn-00aeeaec) 範囲 `[['00aeeaec', '00aeeaf7']]`
  - `FALL_THROUGH` [`00aeeaf4`](#insn-00aeeaf4) → [`00aeeaf8`](#insn-00aeeaf8)
- ブロック [`00aeeaf8`](#insn-00aeeaf8) 範囲 `[['00aeeaf8', '00aeeb0f']]`
  - `CONDITIONAL_JUMP` [`00aeeb0c`](#insn-00aeeb0c) → [`00aeeb1c`](#insn-00aeeb1c)
  - `FALL_THROUGH` [`00aeeb0c`](#insn-00aeeb0c) → [`00aeeb10`](#insn-00aeeb10)
- ブロック [`00aeeb10`](#insn-00aeeb10) 範囲 `[['00aeeb10', '00aeeb1b']]`
  - `CONDITIONAL_JUMP` [`00aeeb18`](#insn-00aeeb18) → [`00aeeb3c`](#insn-00aeeb3c)
  - `FALL_THROUGH` [`00aeeb18`](#insn-00aeeb18) → [`00aeeb1c`](#insn-00aeeb1c)
- ブロック [`00aeeb1c`](#insn-00aeeb1c) 範囲 `[['00aeeb1c', '00aeeb23']]`
  - `UNCONDITIONAL_JUMP` [`00aeeb20`](#insn-00aeeb20) → [`00aeeb90`](#insn-00aeeb90)
- ブロック [`00aeeb24`](#insn-00aeeb24) 範囲 `[['00aeeb24', '00aeeb2f']]`
  - `FALL_THROUGH` [`00aeeb2c`](#insn-00aeeb2c) → [`00aeeb30`](#insn-00aeeb30)
- ブロック [`00aeeb30`](#insn-00aeeb30) 範囲 `[['00aeeb30', '00aeeb3b']]`
- ブロック [`00aeeb3c`](#insn-00aeeb3c) 範囲 `[['00aeeb3c', '00aeeb5f']]`
  - `FALL_THROUGH` [`00aeeb5c`](#insn-00aeeb5c) → [`00aeeb60`](#insn-00aeeb60)
- ブロック [`00aeeb60`](#insn-00aeeb60) 範囲 `[['00aeeb60', '00aeeb8f']]`
  - `FALL_THROUGH` [`00aeeb8c`](#insn-00aeeb8c) → [`00aeeb90`](#insn-00aeeb90)
- ブロック [`00aeeb90`](#insn-00aeeb90) 範囲 `[['00aeeb90', '00aeeb9f']]`
  - `CONDITIONAL_JUMP` [`00aeeb9c`](#insn-00aeeb9c) → [`00aeebbc`](#insn-00aeebbc)
  - `FALL_THROUGH` [`00aeeb9c`](#insn-00aeeb9c) → [`00aeeba0`](#insn-00aeeba0)
- ブロック [`00aeeba0`](#insn-00aeeba0) 範囲 `[['00aeeba0', '00aeebab']]`
  - `FALL_THROUGH` [`00aeeba8`](#insn-00aeeba8) → [`00aeebac`](#insn-00aeebac)
- ブロック [`00aeebac`](#insn-00aeebac) 範囲 `[['00aeebac', '00aeebbb']]`
- ブロック [`00aeebbc`](#insn-00aeebbc) 範囲 `[['00aeebbc', '00aeebcf']]`
  - `CONDITIONAL_JUMP` [`00aeebcc`](#insn-00aeebcc) → [`00aeeb30`](#insn-00aeeb30)
  - `FALL_THROUGH` [`00aeebcc`](#insn-00aeebcc) → [`00aeebd0`](#insn-00aeebd0)
- ブロック [`00aeebd0`](#insn-00aeebd0) 範囲 `[['00aeebd0', '00aeebe7']]`

## 命令位置別の参照

- [`00aeea8c`](#insn-00aeea8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeea90`](#insn-00aeea90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeaa0`](#insn-00aeeaa0) → [`00aeead4`](#insn-00aeead4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeaa8`](#insn-00aeeaa8) → [`00aeeabc`](#insn-00aeeabc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeaac`](#insn-00aeeaac) → [`00aeeb30`](#insn-00aeeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeab0`](#insn-00aeeab0) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00aeeab8`](#insn-00aeeab8) → [`00aeeac4`](#insn-00aeeac4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeabc`](#insn-00aeeabc) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00aeeac8`](#insn-00aeeac8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeacc`](#insn-00aeeacc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeead0`](#insn-00aeead0) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`00aeeae4`](#insn-00aeeae4) → [`00ae1b44`](../00ae1/00ae1b44.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ae1b44` · 推定シンボル `None` · 推定型 `None`
- [`00aeeae8`](#insn-00aeeae8) → [`00aeeb24`](#insn-00aeeb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb04`](#insn-00aeeb04) → `00332a31`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aeeb08`](#insn-00aeeb08) → `00333a28`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aeeb0c`](#insn-00aeeb0c) → [`00aeeb1c`](#insn-00aeeb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb10`](#insn-00aeeb10) → `00335f78`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aeeb18`](#insn-00aeeb18) → [`00aeeb3c`](#insn-00aeeb3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb20`](#insn-00aeeb20) → [`00aeeb90`](#insn-00aeeb90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb28`](#insn-00aeeb28) → `00335f34`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aeeb2c`](#insn-00aeeb2c) → `00335f1a`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00aeeb30`](#insn-00aeeb30) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb34`](#insn-00aeeb34) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb98`](#insn-00aeeb98) → [`00b0a970`](../00b0a/00b0a970.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b0a970` · 推定シンボル `None` · 推定型 `None`
- [`00aeeb9c`](#insn-00aeeb9c) → [`00aeebbc`](#insn-00aeebbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebb0`](#insn-00aeebb0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebb4`](#insn-00aeebb4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebb8`](#insn-00aeebb8) → [`00b0bb08`](../00b0b/00b0bb08.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b0bb08` · 推定シンボル `None` · 推定型 `None`
- [`00aeebc8`](#insn-00aeebc8) → [`009e2328`](../009e2/009e2328.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e2328` · 推定シンボル `None` · 推定型 `None`
- [`00aeebcc`](#insn-00aeebcc) → [`00aeeb30`](#insn-00aeeb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebdc`](#insn-00aeebdc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebe0`](#insn-00aeebe0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebe4`](#insn-00aeebe4) → [`009e4454`](../009e4/009e4454.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e4454` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeea8c`](#insn-00aeea8c)

~~~json
{
  "source": "00aeea8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeea90`](#insn-00aeea90)

~~~json
{
  "source": "00aeea90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeaa0`](#insn-00aeeaa0)

~~~json
{
  "source": "00aeeaa0",
  "target": "00aeead4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeaa8`](#insn-00aeeaa8)

~~~json
{
  "source": "00aeeaa8",
  "target": "00aeeabc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeaac`](#insn-00aeeaac)

~~~json
{
  "source": "00aeeaac",
  "target": "00aeeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeab0`](#insn-00aeeab0)

~~~json
{
  "source": "00aeeab0",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeab8`](#insn-00aeeab8)

~~~json
{
  "source": "00aeeab8",
  "target": "00aeeac4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeabc`](#insn-00aeeabc)

~~~json
{
  "source": "00aeeabc",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeac8`](#insn-00aeeac8)

~~~json
{
  "source": "00aeeac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeacc`](#insn-00aeeacc)

~~~json
{
  "source": "00aeeacc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeead0`](#insn-00aeead0)

~~~json
{
  "source": "00aeead0",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeae4`](#insn-00aeeae4)

~~~json
{
  "source": "00aeeae4",
  "target": "00ae1b44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeae8`](#insn-00aeeae8)

~~~json
{
  "source": "00aeeae8",
  "target": "00aeeb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb04`](#insn-00aeeb04)

~~~json
{
  "source": "00aeeb04",
  "target": "00332a31",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00332a30",
  "offset": 1,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "480a690050470900",
  "capture_start": "00332a30",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aeeb08`](#insn-00aeeb08)

~~~json
{
  "source": "00aeeb08",
  "target": "00333a28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00333a28",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "e8c76a003c790900",
  "capture_start": "00333a28",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aeeb0c`](#insn-00aeeb0c)

~~~json
{
  "source": "00aeeb0c",
  "target": "00aeeb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb10`](#insn-00aeeb10)

~~~json
{
  "source": "00aeeb10",
  "target": "00335f78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335f78",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "ac77750068fe0900",
  "capture_start": "00335f78",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aeeb18`](#insn-00aeeb18)

~~~json
{
  "source": "00aeeb18",
  "target": "00aeeb3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb20`](#insn-00aeeb20)

~~~json
{
  "source": "00aeeb20",
  "target": "00aeeb90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb28`](#insn-00aeeb28)

~~~json
{
  "source": "00aeeb28",
  "target": "00335f34",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335f30",
  "offset": 4,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "d4687500d0fd0900",
  "capture_start": "00335f30",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aeeb2c`](#insn-00aeeb2c)

~~~json
{
  "source": "00aeeb2c",
  "target": "00335f1a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00335f18",
  "offset": 2,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "7466750034fd0900",
  "capture_start": "00335f18",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aeeb30`](#insn-00aeeb30)

~~~json
{
  "source": "00aeeb30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb34`](#insn-00aeeb34)

~~~json
{
  "source": "00aeeb34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeb98`](#insn-00aeeb98)

~~~json
{
  "source": "00aeeb98",
  "target": "00b0a970",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeb9c`](#insn-00aeeb9c)

~~~json
{
  "source": "00aeeb9c",
  "target": "00aeebbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebb0`](#insn-00aeebb0)

~~~json
{
  "source": "00aeebb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebb4`](#insn-00aeebb4)

~~~json
{
  "source": "00aeebb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebb8`](#insn-00aeebb8)

~~~json
{
  "source": "00aeebb8",
  "target": "00b0bb08",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeebc8`](#insn-00aeebc8)

~~~json
{
  "source": "00aeebc8",
  "target": "009e2328",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeebcc`](#insn-00aeebcc)

~~~json
{
  "source": "00aeebcc",
  "target": "00aeeb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebdc`](#insn-00aeebdc)

~~~json
{
  "source": "00aeebdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebe0`](#insn-00aeebe0)

~~~json
{
  "source": "00aeebe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebe4`](#insn-00aeebe4)

~~~json
{
  "source": "00aeebe4",
  "target": "009e4454",
  "target_space": "ram",
  "resolution": "function"
}
~~~
