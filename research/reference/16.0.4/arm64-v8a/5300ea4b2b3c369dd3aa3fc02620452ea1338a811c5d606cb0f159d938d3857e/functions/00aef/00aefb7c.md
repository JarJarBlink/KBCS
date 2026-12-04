# 00aefb7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00aef8f8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aef/00aef8f8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0066.md#compare-a0248f70de87df69bcbb2174f908edb5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aefb7c",
  "name": "FUN_00aefb7c",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "81ff5980f424deebe0b8b870087ed8e97f2e14313fbe4083cc23ef43f9218b75",
  "source_text_sha256": "81ff5980f424deebe0b8b870087ed8e97f2e14313fbe4083cc23ef43f9218b75",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aefb7c",
        "00aefca7"
      ],
      [
        "00aefce4",
        "00aefce7"
      ]
    ],
    "bytes_sha256": "6494e09581430829310096a7ab28fddf4034437719bc080aca170b6bfb5fb4e6",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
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
- [0048d068](../0048d/0048d068.md)
- [00492490](../00492/00492490.md)
- [008ba4e4](../008ba/008ba4e4.md)
- [008bc87c](../008bc/008bc87c.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

## 関連文字列（未確認候補）

~~~text
"slotname.html"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4271 bytes

~~~c

void FUN_00aefb7c(long param_1,undefined8 param_2,int *param_3)

{
  int iVar1;
  long lVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  long lVar5;
  byte local_58 [16];
  void *local_48;
  byte local_40;
  char local_3f [5];
  char acStack_3a [3];
  char acStack_37 [5];
  undefined1 local_32;
  void *local_30;
  long local_28;
  
  lVar2 = tpidr_el0;
  local_28 = *(long *)(lVar2 + 0x28);
  iVar1 = *param_3;
  if (iVar1 == 4) {
    lVar5 = *(long *)(param_1 + 8);
    *(undefined4 *)(lVar5 + 0x3478) = 0x28;
    uVar3 = FUN_0048d068();
                    /* try { // try from 00aefc08 to 00befc0b has its CatchHandler @ 00aefc14 */
                    /* catch() { ... } // from try @ 00aefa50 with catch @ 00aefc0c
                       try { // try from 00aefc0c to 00befcd7 has its CatchHandler @ 00aef69c */
                    /* catch() { ... } // from try @ 00aef9e4 with catch @ 00aefc10 */
                    /* catch() { ... } // from try @ 00aefa9c with catch @ 00aefc14
                       catch() { ... } // from try @ 00aefc08 with catch @ 00aefc14 */
                    /* catch() { ... } // from try @ 00aef7d8 with catch @ 00aefc18 */
    local_40 = 0x1a;
                    /* catch() { ... } // from try @ 00aefa30 with catch @ 00aefc1c
                       catch() { ... } // from try @ 00aefbf0 with catch @ 00aefc1c */
    local_32 = 0;
    local_3f[0] = s_slotname_html_002b6b3e[0];
    local_3f[1] = s_slotname_html_002b6b3e[1];
    local_3f[2] = s_slotname_html_002b6b3e[2];
    local_3f[3] = s_slotname_html_002b6b3e[3];
    local_3f[4] = s_slotname_html_002b6b3e[4];
    acStack_3a[0] = s_slotname_html_002b6b3e[5];
    acStack_3a[1] = s_slotname_html_002b6b3e[6];
    acStack_3a[2] = s_slotname_html_002b6b3e[7];
    acStack_37[0] = s_slotname_html_002b6b3e[8];
    acStack_37[1] = s_slotname_html_002b6b3e[9];
    acStack_37[2] = s_slotname_html_002b6b3e[10];
    acStack_37[3] = s_slotname_html_002b6b3e[0xb];
    acStack_37[4] = s_slotname_html_002b6b3e[0xc];
    local_58[0] = 0x10;
                    /* catch() { ... } // from try @ 00aef7ac with catch @ 00aefc34 */
                    /* catch() { ... } // from try @ 00aef760 with catch @ 00aefc38 */
    local_58[9] = 0;
    local_58[1] = 0x62;
    local_58[2] = 0x61;
    local_58[3] = 99;
    local_58[4] = 0x6b;
    local_58[5] = 0x2e;
    local_58[6] = 0x70;
    local_58[7] = 0x6e;
    local_58[8] = 0x67;
                    /* catch() { ... } // from try @ 00aef754 with catch @ 00aefc48 */
    FUN_00492490(uVar3,&local_40,local_58);
                    /* catch() { ... } // from try @ 00aef974 with catch @ 00aefc58 */
    if ((local_58[0] & 1) != 0) {
                    /* catch() { ... } // from try @ 00aef748 with catch @ 00aefc60 */
      _ZdlPv(local_48);
    }
                    /* catch() { ... } // from try @ 00aef9c0 with catch @ 00aefc68
                       catch() { ... } // from try @ 00aefbd8 with catch @ 00aefc68 */
                    /* catch() { ... } // from try @ 00aef71c with catch @ 00aefc6c */
    if ((local_40 & 1) != 0) {
      _ZdlPv(local_30);
    }
    FUN_008bc87c(lVar5 + 0x2f08);
                    /* catch() { ... } // from try @ 00aef6e8 with catch @ 00aefc84 */
    FUN_008ba4e4();
  }
  else {
    if (iVar1 == 3) {
      uVar3 = FUN_0047b064();
                    /* try { // try from 00aefbd8 to 00befbdb has its CatchHandler @ 00aefc68 */
      if (*(long *)(lVar2 + 0x28) == local_28) {
        uVar4 = 0xb;
        goto LAB_00aefbe4;
      }
      goto LAB_00aefce4;
    }
    if (iVar1 == 0) {
      uVar3 = FUN_0047b064();
      if (*(long *)(lVar2 + 0x28) != local_28) goto LAB_00aefce4;
      uVar4 = 10;
LAB_00aefbe4:
                    /* try { // try from 00aefbf0 to 00befbf3 has its CatchHandler @ 00aefc1c */
      FUN_0047d144(uVar3,uVar4,0);
      return;
    }
  }
                    /* catch() { ... } // from try @ 00aef8c0 with catch @ 00aefc8c */
  if (*(long *)(lVar2 + 0x28) == local_28) {
                    /* catch() { ... } // from try @ 00aef930 with catch @ 00aefca0 */
                    /* catch() { ... } // from try @ 00aef848 with catch @ 00aefca4 */
    return;
  }
LAB_00aefce4:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aefb7c"></a> `00aefb7c` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00aefb80"></a> `00aefb80` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aefb84"></a> `00aefb84` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aefb88"></a> `00aefb88` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00aefb8c"></a> `00aefb8c` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aefb90"></a> `00aefb90` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aefb94"></a> `00aefb94` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aefb98"></a> `00aefb98` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00aefb9c"></a> `00aefb9c` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00aefba0"></a> `00aefba0` | `c0 02 00 54` | b.eq 0x00aefbf8 | `CONDITIONAL_JUMP`
<a id="insn-00aefba4"></a> `00aefba4` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00aefba8"></a> `00aefba8` | `20 01 00 54` | b.eq 0x00aefbcc | `CONDITIONAL_JUMP`
<a id="insn-00aefbac"></a> `00aefbac` | `e8 06 00 35` | cbnz w8,0x00aefc88 | `CONDITIONAL_JUMP`
<a id="insn-00aefbb0"></a> `00aefbb0` | `2d 2d e6 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00aefbb4"></a> `00aefbb4` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aefbb8"></a> `00aefbb8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aefbbc"></a> `00aefbbc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aefbc0"></a> `00aefbc0` | `21 09 00 54` | b.ne 0x00aefce4 | `CONDITIONAL_JUMP`
<a id="insn-00aefbc4"></a> `00aefbc4` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00aefbc8"></a> `00aefbc8` | `07 00 00 14` | b 0x00aefbe4 | `UNCONDITIONAL_JUMP`
<a id="insn-00aefbcc"></a> `00aefbcc` | `26 2d e6 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00aefbd0"></a> `00aefbd0` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aefbd4"></a> `00aefbd4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aefbd8"></a> `00aefbd8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aefbdc"></a> `00aefbdc` | `41 08 00 54` | b.ne 0x00aefce4 | `CONDITIONAL_JUMP`
<a id="insn-00aefbe0"></a> `00aefbe0` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00aefbe4"></a> `00aefbe4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00aefbe8"></a> `00aefbe8` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aefbec"></a> `00aefbec` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aefbf0"></a> `00aefbf0` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00aefbf4"></a> `00aefbf4` | `54 35 e6 17` | b 0x0047d144 | `CALL_TERMINATOR`
<a id="insn-00aefbf8"></a> `00aefbf8` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00aefbfc"></a> `00aefbfc` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00aefc00"></a> `00aefc00` | `68 7a 34 b9` | str w8,[x19, #0x3478] | `FALL_THROUGH`
<a id="insn-00aefc04"></a> `00aefc04` | `19 75 e6 97` | bl 0x0048d068 | `UNCONDITIONAL_CALL`
<a id="insn-00aefc08"></a> `00aefc08` | `48 03 80 52` | mov w8,#0x1a | `FALL_THROUGH`
<a id="insn-00aefc0c"></a> `00aefc0c` | `29 be ff f0` | adrp x9,0x2b6000 | `FALL_THROUGH`
<a id="insn-00aefc10"></a> `00aefc10` | `29 f9 2c 91` | add x9,x9,#0xb3e | `FALL_THROUGH`
<a id="insn-00aefc14"></a> `00aefc14` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00aefc18"></a> `00aefc18` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aefc1c"></a> `00aefc1c` | `28 51 40 f8` | ldur x8,[x9, #0x5] | `FALL_THROUGH`
<a id="insn-00aefc20"></a> `00aefc20` | `ff bb 00 39` | strb wzr,[sp, #0x2e] | `FALL_THROUGH`
<a id="insn-00aefc24"></a> `00aefc24` | `ea 13 02 f8` | stur x10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00aefc28"></a> `00aefc28` | `e8 63 02 f8` | stur x8,[sp, #0x26] | `FALL_THROUGH`
<a id="insn-00aefc2c"></a> `00aefc2c` | `08 02 80 52` | mov w8,#0x10 | `FALL_THROUGH`
<a id="insn-00aefc30"></a> `00aefc30` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aefc34"></a> `00aefc34` | `48 2c 8c d2` | mov x8,#0x6162 | `FALL_THROUGH`
<a id="insn-00aefc38"></a> `00aefc38` | `68 6c ad f2` | movk x8,#0x6b63, LSL #16 | `FALL_THROUGH`
<a id="insn-00aefc3c"></a> `00aefc3c` | `ff 47 00 39` | strb wzr,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00aefc40"></a> `00aefc40` | `c8 05 ce f2` | movk x8,#0x702e, LSL #32 | `FALL_THROUGH`
<a id="insn-00aefc44"></a> `00aefc44` | `c8 ed ec f2` | movk x8,#0x676e, LSL #48 | `FALL_THROUGH`
<a id="insn-00aefc48"></a> `00aefc48` | `e8 93 00 f8` | stur x8,[sp, #0x9] | `FALL_THROUGH`
<a id="insn-00aefc4c"></a> `00aefc4c` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00aefc50"></a> `00aefc50` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00aefc54"></a> `00aefc54` | `0f 8a e6 97` | bl 0x00492490 | `UNCONDITIONAL_CALL`
<a id="insn-00aefc58"></a> `00aefc58` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aefc5c"></a> `00aefc5c` | `68 00 00 36` | tbz w8,#0x0,0x00aefc68 | `CONDITIONAL_JUMP`
<a id="insn-00aefc60"></a> `00aefc60` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00aefc64"></a> `00aefc64` | `5f a5 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aefc68"></a> `00aefc68` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aefc6c"></a> `00aefc6c` | `68 00 00 36` | tbz w8,#0x0,0x00aefc78 | `CONDITIONAL_JUMP`
<a id="insn-00aefc70"></a> `00aefc70` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aefc74"></a> `00aefc74` | `5b a5 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00aefc78"></a> `00aefc78` | `08 e1 85 52` | mov w8,#0x2f08 | `FALL_THROUGH`
<a id="insn-00aefc7c"></a> `00aefc7c` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00aefc80"></a> `00aefc80` | `ff 32 f7 97` | bl 0x008bc87c | `UNCONDITIONAL_CALL`
<a id="insn-00aefc84"></a> `00aefc84` | `18 2a f7 97` | bl 0x008ba4e4 | `UNCONDITIONAL_CALL`
<a id="insn-00aefc88"></a> `00aefc88` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aefc8c"></a> `00aefc8c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aefc90"></a> `00aefc90` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aefc94"></a> `00aefc94` | `81 02 00 54` | b.ne 0x00aefce4 | `CONDITIONAL_JUMP`
<a id="insn-00aefc98"></a> `00aefc98` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aefc9c"></a> `00aefc9c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aefca0"></a> `00aefca0` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00aefca4"></a> `00aefca4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aefce4"></a> `00aefce4` | `4b a5 05 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aefb7c`](#insn-00aefb7c) 範囲 `[['00aefb7c', '00aefba3']]`
  - `CONDITIONAL_JUMP` [`00aefba0`](#insn-00aefba0) → [`00aefbf8`](#insn-00aefbf8)
  - `FALL_THROUGH` [`00aefba0`](#insn-00aefba0) → [`00aefba4`](#insn-00aefba4)
- ブロック [`00aefba4`](#insn-00aefba4) 範囲 `[['00aefba4', '00aefbab']]`
  - `CONDITIONAL_JUMP` [`00aefba8`](#insn-00aefba8) → [`00aefbcc`](#insn-00aefbcc)
  - `FALL_THROUGH` [`00aefba8`](#insn-00aefba8) → [`00aefbac`](#insn-00aefbac)
- ブロック [`00aefbac`](#insn-00aefbac) 範囲 `[['00aefbac', '00aefbaf']]`
  - `CONDITIONAL_JUMP` [`00aefbac`](#insn-00aefbac) → [`00aefc88`](#insn-00aefc88)
  - `FALL_THROUGH` [`00aefbac`](#insn-00aefbac) → [`00aefbb0`](#insn-00aefbb0)
- ブロック [`00aefbb0`](#insn-00aefbb0) 範囲 `[['00aefbb0', '00aefbc3']]`
  - `CONDITIONAL_JUMP` [`00aefbc0`](#insn-00aefbc0) → [`00aefce4`](#insn-00aefce4)
  - `FALL_THROUGH` [`00aefbc0`](#insn-00aefbc0) → [`00aefbc4`](#insn-00aefbc4)
- ブロック [`00aefbc4`](#insn-00aefbc4) 範囲 `[['00aefbc4', '00aefbcb']]`
  - `UNCONDITIONAL_JUMP` [`00aefbc8`](#insn-00aefbc8) → [`00aefbe4`](#insn-00aefbe4)
- ブロック [`00aefbcc`](#insn-00aefbcc) 範囲 `[['00aefbcc', '00aefbd7']]`
  - `FALL_THROUGH` [`00aefbd4`](#insn-00aefbd4) → [`00aefbd8`](#insn-00aefbd8)
- ブロック [`00aefbd8`](#insn-00aefbd8) 範囲 `[['00aefbd8', '00aefbdf']]`
  - `CONDITIONAL_JUMP` [`00aefbdc`](#insn-00aefbdc) → [`00aefce4`](#insn-00aefce4)
  - `FALL_THROUGH` [`00aefbdc`](#insn-00aefbdc) → [`00aefbe0`](#insn-00aefbe0)
- ブロック [`00aefbe0`](#insn-00aefbe0) 範囲 `[['00aefbe0', '00aefbe3']]`
  - `FALL_THROUGH` [`00aefbe0`](#insn-00aefbe0) → [`00aefbe4`](#insn-00aefbe4)
- ブロック [`00aefbe4`](#insn-00aefbe4) 範囲 `[['00aefbe4', '00aefbef']]`
  - `FALL_THROUGH` [`00aefbec`](#insn-00aefbec) → [`00aefbf0`](#insn-00aefbf0)
- ブロック [`00aefbf0`](#insn-00aefbf0) 範囲 `[['00aefbf0', '00aefbf7']]`
- ブロック [`00aefbf8`](#insn-00aefbf8) 範囲 `[['00aefbf8', '00aefc07']]`
  - `FALL_THROUGH` [`00aefc04`](#insn-00aefc04) → [`00aefc08`](#insn-00aefc08)
- ブロック [`00aefc08`](#insn-00aefc08) 範囲 `[['00aefc08', '00aefc0b']]`
  - `FALL_THROUGH` [`00aefc08`](#insn-00aefc08) → [`00aefc0c`](#insn-00aefc0c)
- ブロック [`00aefc0c`](#insn-00aefc0c) 範囲 `[['00aefc0c', '00aefc0f']]`
  - `FALL_THROUGH` [`00aefc0c`](#insn-00aefc0c) → [`00aefc10`](#insn-00aefc10)
- ブロック [`00aefc10`](#insn-00aefc10) 範囲 `[['00aefc10', '00aefc13']]`
  - `FALL_THROUGH` [`00aefc10`](#insn-00aefc10) → [`00aefc14`](#insn-00aefc14)
- ブロック [`00aefc14`](#insn-00aefc14) 範囲 `[['00aefc14', '00aefc17']]`
  - `FALL_THROUGH` [`00aefc14`](#insn-00aefc14) → [`00aefc18`](#insn-00aefc18)
- ブロック [`00aefc18`](#insn-00aefc18) 範囲 `[['00aefc18', '00aefc1b']]`
  - `FALL_THROUGH` [`00aefc18`](#insn-00aefc18) → [`00aefc1c`](#insn-00aefc1c)
- ブロック [`00aefc1c`](#insn-00aefc1c) 範囲 `[['00aefc1c', '00aefc33']]`
  - `FALL_THROUGH` [`00aefc30`](#insn-00aefc30) → [`00aefc34`](#insn-00aefc34)
- ブロック [`00aefc34`](#insn-00aefc34) 範囲 `[['00aefc34', '00aefc37']]`
  - `FALL_THROUGH` [`00aefc34`](#insn-00aefc34) → [`00aefc38`](#insn-00aefc38)
- ブロック [`00aefc38`](#insn-00aefc38) 範囲 `[['00aefc38', '00aefc47']]`
  - `FALL_THROUGH` [`00aefc44`](#insn-00aefc44) → [`00aefc48`](#insn-00aefc48)
- ブロック [`00aefc48`](#insn-00aefc48) 範囲 `[['00aefc48', '00aefc57']]`
  - `FALL_THROUGH` [`00aefc54`](#insn-00aefc54) → [`00aefc58`](#insn-00aefc58)
- ブロック [`00aefc58`](#insn-00aefc58) 範囲 `[['00aefc58', '00aefc5f']]`
  - `CONDITIONAL_JUMP` [`00aefc5c`](#insn-00aefc5c) → [`00aefc68`](#insn-00aefc68)
  - `FALL_THROUGH` [`00aefc5c`](#insn-00aefc5c) → [`00aefc60`](#insn-00aefc60)
- ブロック [`00aefc60`](#insn-00aefc60) 範囲 `[['00aefc60', '00aefc67']]`
  - `FALL_THROUGH` [`00aefc64`](#insn-00aefc64) → [`00aefc68`](#insn-00aefc68)
- ブロック [`00aefc68`](#insn-00aefc68) 範囲 `[['00aefc68', '00aefc6b']]`
  - `FALL_THROUGH` [`00aefc68`](#insn-00aefc68) → [`00aefc6c`](#insn-00aefc6c)
- ブロック [`00aefc6c`](#insn-00aefc6c) 範囲 `[['00aefc6c', '00aefc6f']]`
  - `CONDITIONAL_JUMP` [`00aefc6c`](#insn-00aefc6c) → [`00aefc78`](#insn-00aefc78)
  - `FALL_THROUGH` [`00aefc6c`](#insn-00aefc6c) → [`00aefc70`](#insn-00aefc70)
- ブロック [`00aefc70`](#insn-00aefc70) 範囲 `[['00aefc70', '00aefc77']]`
  - `FALL_THROUGH` [`00aefc74`](#insn-00aefc74) → [`00aefc78`](#insn-00aefc78)
- ブロック [`00aefc78`](#insn-00aefc78) 範囲 `[['00aefc78', '00aefc83']]`
  - `FALL_THROUGH` [`00aefc80`](#insn-00aefc80) → [`00aefc84`](#insn-00aefc84)
- ブロック [`00aefc84`](#insn-00aefc84) 範囲 `[['00aefc84', '00aefc87']]`
  - `FALL_THROUGH` [`00aefc84`](#insn-00aefc84) → [`00aefc88`](#insn-00aefc88)
- ブロック [`00aefc88`](#insn-00aefc88) 範囲 `[['00aefc88', '00aefc8b']]`
  - `FALL_THROUGH` [`00aefc88`](#insn-00aefc88) → [`00aefc8c`](#insn-00aefc8c)
- ブロック [`00aefc8c`](#insn-00aefc8c) 範囲 `[['00aefc8c', '00aefc97']]`
  - `CONDITIONAL_JUMP` [`00aefc94`](#insn-00aefc94) → [`00aefce4`](#insn-00aefce4)
  - `FALL_THROUGH` [`00aefc94`](#insn-00aefc94) → [`00aefc98`](#insn-00aefc98)
- ブロック [`00aefc98`](#insn-00aefc98) 範囲 `[['00aefc98', '00aefc9f']]`
  - `FALL_THROUGH` [`00aefc9c`](#insn-00aefc9c) → [`00aefca0`](#insn-00aefca0)
- ブロック [`00aefca0`](#insn-00aefca0) 範囲 `[['00aefca0', '00aefca3']]`
  - `FALL_THROUGH` [`00aefca0`](#insn-00aefca0) → [`00aefca4`](#insn-00aefca4)
- ブロック [`00aefca4`](#insn-00aefca4) 範囲 `[['00aefca4', '00aefca7']]`
- ブロック [`00aefce4`](#insn-00aefce4) 範囲 `[['00aefce4', '00aefce7']]`

## 命令位置別の参照

- [`00aefb80`](#insn-00aefb80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefb84`](#insn-00aefb84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefb94`](#insn-00aefb94) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefba0`](#insn-00aefba0) → [`00aefbf8`](#insn-00aefbf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefba8`](#insn-00aefba8) → [`00aefbcc`](#insn-00aefbcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbac`](#insn-00aefbac) → [`00aefc88`](#insn-00aefc88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbb0`](#insn-00aefbb0) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00aefbb8`](#insn-00aefbb8) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbc0`](#insn-00aefbc0) → [`00aefce4`](#insn-00aefce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbc8`](#insn-00aefbc8) → [`00aefbe4`](#insn-00aefbe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbcc`](#insn-00aefbcc) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00aefbd4`](#insn-00aefbd4) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbdc`](#insn-00aefbdc) → [`00aefce4`](#insn-00aefce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbe8`](#insn-00aefbe8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbec`](#insn-00aefbec) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefbf4`](#insn-00aefbf4) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`00aefc04`](#insn-00aefc04) → [`0048d068`](../0048d/0048d068.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048d068` · 推定シンボル `None` · 推定型 `None`
- [`00aefc14`](#insn-00aefc14) → `002b6b3e`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aefc18`](#insn-00aefc18) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc1c`](#insn-00aefc1c) → `002b6b43`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aefc20`](#insn-00aefc20) → `Stack[-0x32]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc24`](#insn-00aefc24) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc28`](#insn-00aefc28) → `Stack[-0x3a]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc30`](#insn-00aefc30) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc3c`](#insn-00aefc3c) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc48`](#insn-00aefc48) → `Stack[-0x57]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc54`](#insn-00aefc54) → [`00492490`](../00492/00492490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00492490` · 推定シンボル `None` · 推定型 `None`
- [`00aefc58`](#insn-00aefc58) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc5c`](#insn-00aefc5c) → [`00aefc68`](#insn-00aefc68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc60`](#insn-00aefc60) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc64`](#insn-00aefc64) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aefc68`](#insn-00aefc68) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc6c`](#insn-00aefc6c) → [`00aefc78`](#insn-00aefc78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc70`](#insn-00aefc70) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc74`](#insn-00aefc74) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00aefc80`](#insn-00aefc80) → [`008bc87c`](../008bc/008bc87c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bc87c` · 推定シンボル `None` · 推定型 `None`
- [`00aefc84`](#insn-00aefc84) → [`008ba4e4`](../008ba/008ba4e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba4e4` · 推定シンボル `None` · 推定型 `None`
- [`00aefc8c`](#insn-00aefc8c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc94`](#insn-00aefc94) → [`00aefce4`](#insn-00aefce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc98`](#insn-00aefc98) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefc9c`](#insn-00aefc9c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefce4`](#insn-00aefce4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aefb80`](#insn-00aefb80)

~~~json
{
  "source": "00aefb80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefb84`](#insn-00aefb84)

~~~json
{
  "source": "00aefb84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefb94`](#insn-00aefb94)

~~~json
{
  "source": "00aefb94",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefba0`](#insn-00aefba0)

~~~json
{
  "source": "00aefba0",
  "target": "00aefbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefba8`](#insn-00aefba8)

~~~json
{
  "source": "00aefba8",
  "target": "00aefbcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbac`](#insn-00aefbac)

~~~json
{
  "source": "00aefbac",
  "target": "00aefc88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbb0`](#insn-00aefbb0)

~~~json
{
  "source": "00aefbb0",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefbb8`](#insn-00aefbb8)

~~~json
{
  "source": "00aefbb8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbc0`](#insn-00aefbc0)

~~~json
{
  "source": "00aefbc0",
  "target": "00aefce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbc8`](#insn-00aefbc8)

~~~json
{
  "source": "00aefbc8",
  "target": "00aefbe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbcc`](#insn-00aefbcc)

~~~json
{
  "source": "00aefbcc",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefbd4`](#insn-00aefbd4)

~~~json
{
  "source": "00aefbd4",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbdc`](#insn-00aefbdc)

~~~json
{
  "source": "00aefbdc",
  "target": "00aefce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbe8`](#insn-00aefbe8)

~~~json
{
  "source": "00aefbe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbec`](#insn-00aefbec)

~~~json
{
  "source": "00aefbec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefbf4`](#insn-00aefbf4)

~~~json
{
  "source": "00aefbf4",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc04`](#insn-00aefc04)

~~~json
{
  "source": "00aefc04",
  "target": "0048d068",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc14`](#insn-00aefc14)

~~~json
{
  "source": "00aefc14",
  "target": "002b6b3e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6b3e",
  "offset": 0,
  "size": 14,
  "datatype": "string",
  "bytes": "736c6f746e616d652e68746d6c00",
  "capture_start": "002b6b3e",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aefc18`](#insn-00aefc18)

~~~json
{
  "source": "00aefc18",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc1c`](#insn-00aefc1c)

~~~json
{
  "source": "00aefc1c",
  "target": "002b6b43",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6b3e",
  "offset": 5,
  "size": 14,
  "datatype": "string",
  "bytes": "736c6f746e616d652e68746d6c00",
  "capture_start": "002b6b3e",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aefc20`](#insn-00aefc20)

~~~json
{
  "source": "00aefc20",
  "target": "Stack[-0x32]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc24`](#insn-00aefc24)

~~~json
{
  "source": "00aefc24",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc28`](#insn-00aefc28)

~~~json
{
  "source": "00aefc28",
  "target": "Stack[-0x3a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc30`](#insn-00aefc30)

~~~json
{
  "source": "00aefc30",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc3c`](#insn-00aefc3c)

~~~json
{
  "source": "00aefc3c",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc48`](#insn-00aefc48)

~~~json
{
  "source": "00aefc48",
  "target": "Stack[-0x57]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc54`](#insn-00aefc54)

~~~json
{
  "source": "00aefc54",
  "target": "00492490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc58`](#insn-00aefc58)

~~~json
{
  "source": "00aefc58",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc5c`](#insn-00aefc5c)

~~~json
{
  "source": "00aefc5c",
  "target": "00aefc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc60`](#insn-00aefc60)

~~~json
{
  "source": "00aefc60",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc64`](#insn-00aefc64)

~~~json
{
  "source": "00aefc64",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc68`](#insn-00aefc68)

~~~json
{
  "source": "00aefc68",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc6c`](#insn-00aefc6c)

~~~json
{
  "source": "00aefc6c",
  "target": "00aefc78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc70`](#insn-00aefc70)

~~~json
{
  "source": "00aefc70",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc74`](#insn-00aefc74)

~~~json
{
  "source": "00aefc74",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc80`](#insn-00aefc80)

~~~json
{
  "source": "00aefc80",
  "target": "008bc87c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc84`](#insn-00aefc84)

~~~json
{
  "source": "00aefc84",
  "target": "008ba4e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aefc8c`](#insn-00aefc8c)

~~~json
{
  "source": "00aefc8c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc94`](#insn-00aefc94)

~~~json
{
  "source": "00aefc94",
  "target": "00aefce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc98`](#insn-00aefc98)

~~~json
{
  "source": "00aefc98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefc9c`](#insn-00aefc9c)

~~~json
{
  "source": "00aefc9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefce4`](#insn-00aefce4)

~~~json
{
  "source": "00aefce4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
