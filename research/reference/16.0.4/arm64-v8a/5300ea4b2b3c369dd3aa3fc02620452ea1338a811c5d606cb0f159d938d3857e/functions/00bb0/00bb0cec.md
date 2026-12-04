# 00bb0cec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb0a68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0a68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-09d4dc9abc4a53092ed0575d952b9488)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb0cec",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5313f604fb558046d553456f736ec1111e2943971c65f92558fd499d30b178d2",
  "source_text_sha256": "5313f604fb558046d553456f736ec1111e2943971c65f92558fd499d30b178d2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb0cec",
        "00bb0dff"
      ]
    ],
    "bytes_sha256": "3827db47a7f56893ff50e800e5fa57839168a6a49af092e79483effaddf8b6b3",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e1a0](../00c5e/00c5e1a0.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2741 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
                 (long param_1,byte *param_2)

{
  ulong uVar1;
  size_t sVar2;
  ulong uVar3;
  byte *__s2;
  byte bVar4;
  uint uVar5;
  int iVar6;
  void *pvVar7;
  long *plVar8;
  long *plVar9;
  long *plVar10;
  
                    /* catch() { ... } // from try @ 00bafe68 with catch @ 00bb0cf0 */
  plVar8 = (long *)(param_1 + 8);
  plVar10 = (long *)*plVar8;
  if (plVar10 != (long *)0x0) {
    uVar3 = *(ulong *)(param_2 + 8);
    __s2 = *(byte **)(param_2 + 0x10);
                    /* try { // try from 00bb0d1c to 00cb0dc7 has its CatchHandler @ 00bb0d1c
                       catch() { ... } // from try @ 00bb0d1c with catch @ 00bb0d1c
                       catch() { ... } // from try @ 00bb1140 with catch @ 00bb0d1c
                       catch() { ... } // from try @ 00bb12f4 with catch @ 00bb0d1c */
    plVar9 = plVar8;
    if ((*param_2 & 1) == 0) {
      __s2 = param_2 + 1;
      uVar3 = (ulong)(*param_2 >> 1);
    }
    do {
      bVar4 = *(byte *)(plVar10 + 4);
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00bb0d2c:
        uVar5 = (uint)(uVar3 < uVar1);
        if (uVar1 < uVar3) {
          uVar5 = 0xffffffff;
        }
      }
      else {
        pvVar7 = (void *)plVar10[6];
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar10 + 0x21);
        }
        uVar5 = memcmp(pvVar7,__s2,sVar2);
        if (uVar5 == 0) goto LAB_00bb0d2c;
      }
      if ((int)uVar5 >= 0) {
        plVar9 = plVar10;
      }
      plVar10 = (long *)plVar10[(int)uVar5 < 0];
    } while (plVar10 != (long *)0x0);
    if (plVar9 != plVar8) {
      bVar4 = *(byte *)(plVar9 + 4);
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar9[5];
      }
      sVar2 = uVar1;
      if (uVar3 <= uVar1) {
        sVar2 = uVar3;
      }
      if (sVar2 != 0) {
        pvVar7 = (void *)plVar9[6];
                    /* try { // try from 00bb0dc8 to 00cb0ddb has its CatchHandler @ 00bb12f8 */
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar9 + 0x21);
        }
        iVar6 = memcmp(__s2,pvVar7,sVar2);
        if (iVar6 != 0) {
          if (iVar6 < 0) {
            return plVar8;
          }
          return plVar9;
        }
      }
      if (uVar1 <= uVar3) {
        return plVar9;
      }
    }
  }
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb0cec"></a> `00bb0cec` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bb0cf0"></a> `00bb0cf0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0cf4"></a> `00bb0cf4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0cf8"></a> `00bb0cf8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0cfc"></a> `00bb0cfc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bb0d00"></a> `00bb0d00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bb0d04"></a> `00bb0d04` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00bb0d08"></a> `00bb0d08` | `f7 06 00 b4` | cbz x23,0x00bb0de4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d0c"></a> `00bb0d0c` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bb0d10"></a> `00bb0d10` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d14"></a> `00bb0d14` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bb0d18"></a> `00bb0d18` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d1c"></a> `00bb0d1c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d20"></a> `00bb0d20` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bb0d24"></a> `00bb0d24` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00bb0d28"></a> `00bb0d28` | `0a 00 00 14` | b 0x00bb0d50 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0d2c"></a> `00bb0d2c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bb0d30"></a> `00bb0d30` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bb0d34"></a> `00bb0d34` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00bb0d38"></a> `00bb0d38` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00bb0d3c"></a> `00bb0d3c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bb0d40"></a> `00bb0d40` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00bb0d44"></a> `00bb0d44` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00bb0d48"></a> `00bb0d48` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bb0d4c"></a> `00bb0d4c` | `37 02 00 b4` | cbz x23,0x00bb0d90 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d50"></a> `00bb0d50` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00bb0d54"></a> `00bb0d54` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bb0d58"></a> `00bb0d58` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d5c"></a> `00bb0d5c` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d60"></a> `00bb0d60` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d64"></a> `00bb0d64` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0d68"></a> `00bb0d68` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bb0d6c"></a> `00bb0d6c` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00bb0d70"></a> `00bb0d70` | `e2 fd ff b4` | cbz x2,0x00bb0d2c | `CONDITIONAL_JUMP`
<a id="insn-00bb0d74"></a> `00bb0d74` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0d78"></a> `00bb0d78` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d7c"></a> `00bb0d7c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bb0d80"></a> `00bb0d80` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bb0d84"></a> `00bb0d84` | `7f a1 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0d88"></a> `00bb0d88` | `a0 fd ff 35` | cbnz w0,0x00bb0d3c | `CONDITIONAL_JUMP`
<a id="insn-00bb0d8c"></a> `00bb0d8c` | `e8 ff ff 17` | b 0x00bb0d2c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0d90"></a> `00bb0d90` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bb0d94"></a> `00bb0d94` | `80 02 00 54` | b.eq 0x00bb0de4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d98"></a> `00bb0d98` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00bb0d9c"></a> `00bb0d9c` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bb0da0"></a> `00bb0da0` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0da4"></a> `00bb0da4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0da8"></a> `00bb0da8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0dac"></a> `00bb0dac` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0db0"></a> `00bb0db0` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00bb0db4"></a> `00bb0db4` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00bb0db8"></a> `00bb0db8` | `22 01 00 b4` | cbz x2,0x00bb0ddc | `CONDITIONAL_JUMP`
<a id="insn-00bb0dbc"></a> `00bb0dbc` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0dc0"></a> `00bb0dc0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0dc4"></a> `00bb0dc4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb0dc8"></a> `00bb0dc8` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bb0dcc"></a> `00bb0dcc` | `6d a1 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0dd0"></a> `00bb0dd0` | `60 00 00 34` | cbz w0,0x00bb0ddc | `CONDITIONAL_JUMP`
<a id="insn-00bb0dd4"></a> `00bb0dd4` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bb0de4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0dd8"></a> `00bb0dd8` | `04 00 00 14` | b 0x00bb0de8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0ddc"></a> `00bb0ddc` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00bb0de0"></a> `00bb0de0` | `42 00 00 54` | b.cs 0x00bb0de8 | `CONDITIONAL_JUMP`
<a id="insn-00bb0de4"></a> `00bb0de4` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bb0de8"></a> `00bb0de8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb0dec"></a> `00bb0dec` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0df0"></a> `00bb0df0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0df4"></a> `00bb0df4` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0df8"></a> `00bb0df8` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bb0dfc"></a> `00bb0dfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb0cec`](#insn-00bb0cec) 範囲 `[['00bb0cec', '00bb0cef']]`
  - `FALL_THROUGH` [`00bb0cec`](#insn-00bb0cec) → [`00bb0cf0`](#insn-00bb0cf0)
- ブロック [`00bb0cf0`](#insn-00bb0cf0) 範囲 `[['00bb0cf0', '00bb0d0b']]`
  - `CONDITIONAL_JUMP` [`00bb0d08`](#insn-00bb0d08) → [`00bb0de4`](#insn-00bb0de4)
  - `FALL_THROUGH` [`00bb0d08`](#insn-00bb0d08) → [`00bb0d0c`](#insn-00bb0d0c)
- ブロック [`00bb0d0c`](#insn-00bb0d0c) 範囲 `[['00bb0d0c', '00bb0d1b']]`
  - `FALL_THROUGH` [`00bb0d18`](#insn-00bb0d18) → [`00bb0d1c`](#insn-00bb0d1c)
- ブロック [`00bb0d1c`](#insn-00bb0d1c) 範囲 `[['00bb0d1c', '00bb0d2b']]`
  - `UNCONDITIONAL_JUMP` [`00bb0d28`](#insn-00bb0d28) → [`00bb0d50`](#insn-00bb0d50)
- ブロック [`00bb0d2c`](#insn-00bb0d2c) 範囲 `[['00bb0d2c', '00bb0d3b']]`
  - `FALL_THROUGH` [`00bb0d38`](#insn-00bb0d38) → [`00bb0d3c`](#insn-00bb0d3c)
- ブロック [`00bb0d3c`](#insn-00bb0d3c) 範囲 `[['00bb0d3c', '00bb0d4f']]`
  - `CONDITIONAL_JUMP` [`00bb0d4c`](#insn-00bb0d4c) → [`00bb0d90`](#insn-00bb0d90)
  - `FALL_THROUGH` [`00bb0d4c`](#insn-00bb0d4c) → [`00bb0d50`](#insn-00bb0d50)
- ブロック [`00bb0d50`](#insn-00bb0d50) 範囲 `[['00bb0d50', '00bb0d73']]`
  - `CONDITIONAL_JUMP` [`00bb0d70`](#insn-00bb0d70) → [`00bb0d2c`](#insn-00bb0d2c)
  - `FALL_THROUGH` [`00bb0d70`](#insn-00bb0d70) → [`00bb0d74`](#insn-00bb0d74)
- ブロック [`00bb0d74`](#insn-00bb0d74) 範囲 `[['00bb0d74', '00bb0d8b']]`
  - `CONDITIONAL_JUMP` [`00bb0d88`](#insn-00bb0d88) → [`00bb0d3c`](#insn-00bb0d3c)
  - `FALL_THROUGH` [`00bb0d88`](#insn-00bb0d88) → [`00bb0d8c`](#insn-00bb0d8c)
- ブロック [`00bb0d8c`](#insn-00bb0d8c) 範囲 `[['00bb0d8c', '00bb0d8f']]`
  - `UNCONDITIONAL_JUMP` [`00bb0d8c`](#insn-00bb0d8c) → [`00bb0d2c`](#insn-00bb0d2c)
- ブロック [`00bb0d90`](#insn-00bb0d90) 範囲 `[['00bb0d90', '00bb0d97']]`
  - `CONDITIONAL_JUMP` [`00bb0d94`](#insn-00bb0d94) → [`00bb0de4`](#insn-00bb0de4)
  - `FALL_THROUGH` [`00bb0d94`](#insn-00bb0d94) → [`00bb0d98`](#insn-00bb0d98)
- ブロック [`00bb0d98`](#insn-00bb0d98) 範囲 `[['00bb0d98', '00bb0dbb']]`
  - `CONDITIONAL_JUMP` [`00bb0db8`](#insn-00bb0db8) → [`00bb0ddc`](#insn-00bb0ddc)
  - `FALL_THROUGH` [`00bb0db8`](#insn-00bb0db8) → [`00bb0dbc`](#insn-00bb0dbc)
- ブロック [`00bb0dbc`](#insn-00bb0dbc) 範囲 `[['00bb0dbc', '00bb0dc7']]`
  - `FALL_THROUGH` [`00bb0dc4`](#insn-00bb0dc4) → [`00bb0dc8`](#insn-00bb0dc8)
- ブロック [`00bb0dc8`](#insn-00bb0dc8) 範囲 `[['00bb0dc8', '00bb0dd3']]`
  - `CONDITIONAL_JUMP` [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0ddc`](#insn-00bb0ddc)
  - `FALL_THROUGH` [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0dd4`](#insn-00bb0dd4)
- ブロック [`00bb0dd4`](#insn-00bb0dd4) 範囲 `[['00bb0dd4', '00bb0dd7']]`
  - `CONDITIONAL_JUMP` [`00bb0dd4`](#insn-00bb0dd4) → [`00bb0de4`](#insn-00bb0de4)
  - `FALL_THROUGH` [`00bb0dd4`](#insn-00bb0dd4) → [`00bb0dd8`](#insn-00bb0dd8)
- ブロック [`00bb0dd8`](#insn-00bb0dd8) 範囲 `[['00bb0dd8', '00bb0ddb']]`
  - `UNCONDITIONAL_JUMP` [`00bb0dd8`](#insn-00bb0dd8) → [`00bb0de8`](#insn-00bb0de8)
- ブロック [`00bb0ddc`](#insn-00bb0ddc) 範囲 `[['00bb0ddc', '00bb0de3']]`
  - `CONDITIONAL_JUMP` [`00bb0de0`](#insn-00bb0de0) → [`00bb0de8`](#insn-00bb0de8)
  - `FALL_THROUGH` [`00bb0de0`](#insn-00bb0de0) → [`00bb0de4`](#insn-00bb0de4)
- ブロック [`00bb0de4`](#insn-00bb0de4) 範囲 `[['00bb0de4', '00bb0de7']]`
  - `FALL_THROUGH` [`00bb0de4`](#insn-00bb0de4) → [`00bb0de8`](#insn-00bb0de8)
- ブロック [`00bb0de8`](#insn-00bb0de8) 範囲 `[['00bb0de8', '00bb0dff']]`

## 命令位置別の参照

- [`00bb0cec`](#insn-00bb0cec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0cf0`](#insn-00bb0cf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0cf4`](#insn-00bb0cf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0cf8`](#insn-00bb0cf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d08`](#insn-00bb0d08) → [`00bb0de4`](#insn-00bb0de4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d28`](#insn-00bb0d28) → [`00bb0d50`](#insn-00bb0d50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d4c`](#insn-00bb0d4c) → [`00bb0d90`](#insn-00bb0d90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d70`](#insn-00bb0d70) → [`00bb0d2c`](#insn-00bb0d2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d84`](#insn-00bb0d84) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d88`](#insn-00bb0d88) → [`00bb0d3c`](#insn-00bb0d3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d8c`](#insn-00bb0d8c) → [`00bb0d2c`](#insn-00bb0d2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d94`](#insn-00bb0d94) → [`00bb0de4`](#insn-00bb0de4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0db8`](#insn-00bb0db8) → [`00bb0ddc`](#insn-00bb0ddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dcc`](#insn-00bb0dcc) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0ddc`](#insn-00bb0ddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd4`](#insn-00bb0dd4) → [`00bb0de4`](#insn-00bb0de4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd8`](#insn-00bb0dd8) → [`00bb0de8`](#insn-00bb0de8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0de0`](#insn-00bb0de0) → [`00bb0de8`](#insn-00bb0de8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dec`](#insn-00bb0dec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0df0`](#insn-00bb0df0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0df4`](#insn-00bb0df4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb0cec`](#insn-00bb0cec)

~~~json
{
  "source": "00bb0cec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0cf0`](#insn-00bb0cf0)

~~~json
{
  "source": "00bb0cf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0cf4`](#insn-00bb0cf4)

~~~json
{
  "source": "00bb0cf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0cf8`](#insn-00bb0cf8)

~~~json
{
  "source": "00bb0cf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d08`](#insn-00bb0d08)

~~~json
{
  "source": "00bb0d08",
  "target": "00bb0de4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d28`](#insn-00bb0d28)

~~~json
{
  "source": "00bb0d28",
  "target": "00bb0d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d4c`](#insn-00bb0d4c)

~~~json
{
  "source": "00bb0d4c",
  "target": "00bb0d90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d70`](#insn-00bb0d70)

~~~json
{
  "source": "00bb0d70",
  "target": "00bb0d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d84`](#insn-00bb0d84)

~~~json
{
  "source": "00bb0d84",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0d88`](#insn-00bb0d88)

~~~json
{
  "source": "00bb0d88",
  "target": "00bb0d3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d8c`](#insn-00bb0d8c)

~~~json
{
  "source": "00bb0d8c",
  "target": "00bb0d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d94`](#insn-00bb0d94)

~~~json
{
  "source": "00bb0d94",
  "target": "00bb0de4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0db8`](#insn-00bb0db8)

~~~json
{
  "source": "00bb0db8",
  "target": "00bb0ddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dcc`](#insn-00bb0dcc)

~~~json
{
  "source": "00bb0dcc",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0dd0`](#insn-00bb0dd0)

~~~json
{
  "source": "00bb0dd0",
  "target": "00bb0ddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dd4`](#insn-00bb0dd4)

~~~json
{
  "source": "00bb0dd4",
  "target": "00bb0de4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dd8`](#insn-00bb0dd8)

~~~json
{
  "source": "00bb0dd8",
  "target": "00bb0de8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0de0`](#insn-00bb0de0)

~~~json
{
  "source": "00bb0de0",
  "target": "00bb0de8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dec`](#insn-00bb0dec)

~~~json
{
  "source": "00bb0dec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0df0`](#insn-00bb0df0)

~~~json
{
  "source": "00bb0df0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0df4`](#insn-00bb0df4)

~~~json
{
  "source": "00bb0df4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
