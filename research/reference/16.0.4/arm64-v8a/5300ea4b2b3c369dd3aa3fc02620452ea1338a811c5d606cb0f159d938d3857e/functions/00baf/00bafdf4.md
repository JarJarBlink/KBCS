# 00bafdf4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bafb70`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb70.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-93bf68a934dce74cc12d5c75f0752e0d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bafdf4",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "af92a7498cfb9ddcf0f714692e639c2e29ec71fbdbd7b45e6b58d214555d2edc",
  "source_text_sha256": "af92a7498cfb9ddcf0f714692e639c2e29ec71fbdbd7b45e6b58d214555d2edc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bafdf4",
        "00baff07"
      ]
    ],
    "bytes_sha256": "83a9ca86183f246d396bd386bcbc41f8424c6eb32284bb2162bf3359354e77e0",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e1c0](../00c5e/00c5e1c0.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2298 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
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
  
  plVar8 = (long *)(param_1 + 8);
  plVar10 = (long *)*plVar8;
  if (plVar10 != (long *)0x0) {
    uVar3 = *(ulong *)(param_2 + 8);
    __s2 = *(byte **)(param_2 + 0x10);
    plVar9 = plVar8;
    if ((*param_2 & 1) == 0) {
      __s2 = param_2 + 1;
      uVar3 = (ulong)(*param_2 >> 1);
    }
    do {
      bVar4 = *(byte *)(plVar10 + 4);
                    /* try { // try from 00bafe68 to 00cb0a43 has its CatchHandler @ 00bb0cf0 */
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00bafe34:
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
        if (uVar5 == 0) goto LAB_00bafe34;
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
<a id="insn-00bafdf4"></a> `00bafdf4` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bafdf8"></a> `00bafdf8` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafdfc"></a> `00bafdfc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bafe00"></a> `00bafe00` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bafe04"></a> `00bafe04` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bafe08"></a> `00bafe08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bafe0c"></a> `00bafe0c` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00bafe10"></a> `00bafe10` | `f7 06 00 b4` | cbz x23,0x00bafeec | `CONDITIONAL_JUMP`
<a id="insn-00bafe14"></a> `00bafe14` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bafe18"></a> `00bafe18` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bafe1c"></a> `00bafe1c` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bafe20"></a> `00bafe20` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe24"></a> `00bafe24` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe28"></a> `00bafe28` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bafe2c"></a> `00bafe2c` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00bafe30"></a> `00bafe30` | `0a 00 00 14` | b 0x00bafe58 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe34"></a> `00bafe34` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bafe38"></a> `00bafe38` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bafe3c"></a> `00bafe3c` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00bafe40"></a> `00bafe40` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00bafe44"></a> `00bafe44` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bafe48"></a> `00bafe48` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00bafe4c"></a> `00bafe4c` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00bafe50"></a> `00bafe50` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bafe54"></a> `00bafe54` | `37 02 00 b4` | cbz x23,0x00bafe98 | `CONDITIONAL_JUMP`
<a id="insn-00bafe58"></a> `00bafe58` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00bafe5c"></a> `00bafe5c` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bafe60"></a> `00bafe60` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bafe64"></a> `00bafe64` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe68"></a> `00bafe68` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe6c"></a> `00bafe6c` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bafe70"></a> `00bafe70` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bafe74"></a> `00bafe74` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00bafe78"></a> `00bafe78` | `e2 fd ff b4` | cbz x2,0x00bafe34 | `CONDITIONAL_JUMP`
<a id="insn-00bafe7c"></a> `00bafe7c` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bafe80"></a> `00bafe80` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe84"></a> `00bafe84` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bafe88"></a> `00bafe88` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bafe8c"></a> `00bafe8c` | `3d a5 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bafe90"></a> `00bafe90` | `a0 fd ff 35` | cbnz w0,0x00bafe44 | `CONDITIONAL_JUMP`
<a id="insn-00bafe94"></a> `00bafe94` | `e8 ff ff 17` | b 0x00bafe34 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe98"></a> `00bafe98` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bafe9c"></a> `00bafe9c` | `80 02 00 54` | b.eq 0x00bafeec | `CONDITIONAL_JUMP`
<a id="insn-00bafea0"></a> `00bafea0` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00bafea4"></a> `00bafea4` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bafea8"></a> `00bafea8` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bafeac"></a> `00bafeac` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafeb0"></a> `00bafeb0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafeb4"></a> `00bafeb4` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bafeb8"></a> `00bafeb8` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00bafebc"></a> `00bafebc` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00bafec0"></a> `00bafec0` | `22 01 00 b4` | cbz x2,0x00bafee4 | `CONDITIONAL_JUMP`
<a id="insn-00bafec4"></a> `00bafec4` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bafec8"></a> `00bafec8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafecc"></a> `00bafecc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bafed0"></a> `00bafed0` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bafed4"></a> `00bafed4` | `2b a5 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bafed8"></a> `00bafed8` | `60 00 00 34` | cbz w0,0x00bafee4 | `CONDITIONAL_JUMP`
<a id="insn-00bafedc"></a> `00bafedc` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bafeec | `CONDITIONAL_JUMP`
<a id="insn-00bafee0"></a> `00bafee0` | `04 00 00 14` | b 0x00bafef0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafee4"></a> `00bafee4` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00bafee8"></a> `00bafee8` | `42 00 00 54` | b.cs 0x00bafef0 | `CONDITIONAL_JUMP`
<a id="insn-00bafeec"></a> `00bafeec` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bafef0"></a> `00bafef0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bafef4"></a> `00bafef4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bafef8"></a> `00bafef8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bafefc"></a> `00bafefc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baff00"></a> `00baff00` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00baff04"></a> `00baff04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bafdf4`](#insn-00bafdf4) 範囲 `[['00bafdf4', '00bafe13']]`
  - `CONDITIONAL_JUMP` [`00bafe10`](#insn-00bafe10) → [`00bafeec`](#insn-00bafeec)
  - `FALL_THROUGH` [`00bafe10`](#insn-00bafe10) → [`00bafe14`](#insn-00bafe14)
- ブロック [`00bafe14`](#insn-00bafe14) 範囲 `[['00bafe14', '00bafe33']]`
  - `UNCONDITIONAL_JUMP` [`00bafe30`](#insn-00bafe30) → [`00bafe58`](#insn-00bafe58)
- ブロック [`00bafe34`](#insn-00bafe34) 範囲 `[['00bafe34', '00bafe43']]`
  - `FALL_THROUGH` [`00bafe40`](#insn-00bafe40) → [`00bafe44`](#insn-00bafe44)
- ブロック [`00bafe44`](#insn-00bafe44) 範囲 `[['00bafe44', '00bafe57']]`
  - `CONDITIONAL_JUMP` [`00bafe54`](#insn-00bafe54) → [`00bafe98`](#insn-00bafe98)
  - `FALL_THROUGH` [`00bafe54`](#insn-00bafe54) → [`00bafe58`](#insn-00bafe58)
- ブロック [`00bafe58`](#insn-00bafe58) 範囲 `[['00bafe58', '00bafe67']]`
  - `FALL_THROUGH` [`00bafe64`](#insn-00bafe64) → [`00bafe68`](#insn-00bafe68)
- ブロック [`00bafe68`](#insn-00bafe68) 範囲 `[['00bafe68', '00bafe7b']]`
  - `CONDITIONAL_JUMP` [`00bafe78`](#insn-00bafe78) → [`00bafe34`](#insn-00bafe34)
  - `FALL_THROUGH` [`00bafe78`](#insn-00bafe78) → [`00bafe7c`](#insn-00bafe7c)
- ブロック [`00bafe7c`](#insn-00bafe7c) 範囲 `[['00bafe7c', '00bafe93']]`
  - `CONDITIONAL_JUMP` [`00bafe90`](#insn-00bafe90) → [`00bafe44`](#insn-00bafe44)
  - `FALL_THROUGH` [`00bafe90`](#insn-00bafe90) → [`00bafe94`](#insn-00bafe94)
- ブロック [`00bafe94`](#insn-00bafe94) 範囲 `[['00bafe94', '00bafe97']]`
  - `UNCONDITIONAL_JUMP` [`00bafe94`](#insn-00bafe94) → [`00bafe34`](#insn-00bafe34)
- ブロック [`00bafe98`](#insn-00bafe98) 範囲 `[['00bafe98', '00bafe9f']]`
  - `CONDITIONAL_JUMP` [`00bafe9c`](#insn-00bafe9c) → [`00bafeec`](#insn-00bafeec)
  - `FALL_THROUGH` [`00bafe9c`](#insn-00bafe9c) → [`00bafea0`](#insn-00bafea0)
- ブロック [`00bafea0`](#insn-00bafea0) 範囲 `[['00bafea0', '00bafec3']]`
  - `CONDITIONAL_JUMP` [`00bafec0`](#insn-00bafec0) → [`00bafee4`](#insn-00bafee4)
  - `FALL_THROUGH` [`00bafec0`](#insn-00bafec0) → [`00bafec4`](#insn-00bafec4)
- ブロック [`00bafec4`](#insn-00bafec4) 範囲 `[['00bafec4', '00bafedb']]`
  - `CONDITIONAL_JUMP` [`00bafed8`](#insn-00bafed8) → [`00bafee4`](#insn-00bafee4)
  - `FALL_THROUGH` [`00bafed8`](#insn-00bafed8) → [`00bafedc`](#insn-00bafedc)
- ブロック [`00bafedc`](#insn-00bafedc) 範囲 `[['00bafedc', '00bafedf']]`
  - `CONDITIONAL_JUMP` [`00bafedc`](#insn-00bafedc) → [`00bafeec`](#insn-00bafeec)
  - `FALL_THROUGH` [`00bafedc`](#insn-00bafedc) → [`00bafee0`](#insn-00bafee0)
- ブロック [`00bafee0`](#insn-00bafee0) 範囲 `[['00bafee0', '00bafee3']]`
  - `UNCONDITIONAL_JUMP` [`00bafee0`](#insn-00bafee0) → [`00bafef0`](#insn-00bafef0)
- ブロック [`00bafee4`](#insn-00bafee4) 範囲 `[['00bafee4', '00bafeeb']]`
  - `CONDITIONAL_JUMP` [`00bafee8`](#insn-00bafee8) → [`00bafef0`](#insn-00bafef0)
  - `FALL_THROUGH` [`00bafee8`](#insn-00bafee8) → [`00bafeec`](#insn-00bafeec)
- ブロック [`00bafeec`](#insn-00bafeec) 範囲 `[['00bafeec', '00bafeef']]`
  - `FALL_THROUGH` [`00bafeec`](#insn-00bafeec) → [`00bafef0`](#insn-00bafef0)
- ブロック [`00bafef0`](#insn-00bafef0) 範囲 `[['00bafef0', '00baff07']]`

## 命令位置別の参照

- [`00bafdf4`](#insn-00bafdf4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdf8`](#insn-00bafdf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdfc`](#insn-00bafdfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe00`](#insn-00bafe00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe10`](#insn-00bafe10) → [`00bafeec`](#insn-00bafeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe30`](#insn-00bafe30) → [`00bafe58`](#insn-00bafe58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe54`](#insn-00bafe54) → [`00bafe98`](#insn-00bafe98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe78`](#insn-00bafe78) → [`00bafe34`](#insn-00bafe34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe8c`](#insn-00bafe8c) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bafe90`](#insn-00bafe90) → [`00bafe44`](#insn-00bafe44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe94`](#insn-00bafe94) → [`00bafe34`](#insn-00bafe34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe9c`](#insn-00bafe9c) → [`00bafeec`](#insn-00bafeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafec0`](#insn-00bafec0) → [`00bafee4`](#insn-00bafee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafed4`](#insn-00bafed4) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bafed8`](#insn-00bafed8) → [`00bafee4`](#insn-00bafee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafedc`](#insn-00bafedc) → [`00bafeec`](#insn-00bafeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafee0`](#insn-00bafee0) → [`00bafef0`](#insn-00bafef0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafee8`](#insn-00bafee8) → [`00bafef0`](#insn-00bafef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafef4`](#insn-00bafef4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafef8`](#insn-00bafef8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafefc`](#insn-00bafefc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bafdf4`](#insn-00bafdf4)

~~~json
{
  "source": "00bafdf4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdf8`](#insn-00bafdf8)

~~~json
{
  "source": "00bafdf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdfc`](#insn-00bafdfc)

~~~json
{
  "source": "00bafdfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe00`](#insn-00bafe00)

~~~json
{
  "source": "00bafe00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe10`](#insn-00bafe10)

~~~json
{
  "source": "00bafe10",
  "target": "00bafeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe30`](#insn-00bafe30)

~~~json
{
  "source": "00bafe30",
  "target": "00bafe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe54`](#insn-00bafe54)

~~~json
{
  "source": "00bafe54",
  "target": "00bafe98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe78`](#insn-00bafe78)

~~~json
{
  "source": "00bafe78",
  "target": "00bafe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe8c`](#insn-00bafe8c)

~~~json
{
  "source": "00bafe8c",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafe90`](#insn-00bafe90)

~~~json
{
  "source": "00bafe90",
  "target": "00bafe44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe94`](#insn-00bafe94)

~~~json
{
  "source": "00bafe94",
  "target": "00bafe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe9c`](#insn-00bafe9c)

~~~json
{
  "source": "00bafe9c",
  "target": "00bafeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafec0`](#insn-00bafec0)

~~~json
{
  "source": "00bafec0",
  "target": "00bafee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafed4`](#insn-00bafed4)

~~~json
{
  "source": "00bafed4",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafed8`](#insn-00bafed8)

~~~json
{
  "source": "00bafed8",
  "target": "00bafee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafedc`](#insn-00bafedc)

~~~json
{
  "source": "00bafedc",
  "target": "00bafeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafee0`](#insn-00bafee0)

~~~json
{
  "source": "00bafee0",
  "target": "00bafef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafee8`](#insn-00bafee8)

~~~json
{
  "source": "00bafee8",
  "target": "00bafef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafef4`](#insn-00bafef4)

~~~json
{
  "source": "00bafef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafef8`](#insn-00bafef8)

~~~json
{
  "source": "00bafef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafefc`](#insn-00bafefc)

~~~json
{
  "source": "00bafefc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
