# 00baaf3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00baacb8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baacb8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-7c649a2fa3e726da5dee0e249ebc83bc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baaf3c",
  "name": "_ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9ea15e7b3cd221292f7ee7446f8edef195556233c4099ecba8b423b040b7c493",
  "source_text_sha256": "9ea15e7b3cd221292f7ee7446f8edef195556233c4099ecba8b423b040b7c493",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baaf3c",
        "00bab04f"
      ]
    ],
    "bytes_sha256": "1637969c291606b649863fd104cf24da55126069535fc4a801bde3fe986a518b",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ddd0](../00c5d/00c5ddd0.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2406 bytes

~~~c

long * _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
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
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00baaf7c:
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
        if (uVar5 == 0) goto LAB_00baaf7c;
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
                    /* try { // try from 00bab018 to 00cab023 has its CatchHandler @ 00bad300 */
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
                    /* try { // try from 00bab03c to 00cab047 has its CatchHandler @ 00bad2f0 */
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baaf3c"></a> `00baaf3c` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00baaf40"></a> `00baaf40` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baaf44"></a> `00baaf44` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baaf48"></a> `00baaf48` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baaf4c"></a> `00baaf4c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00baaf50"></a> `00baaf50` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baaf54"></a> `00baaf54` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00baaf58"></a> `00baaf58` | `f7 06 00 b4` | cbz x23,0x00bab034 | `CONDITIONAL_JUMP`
<a id="insn-00baaf5c"></a> `00baaf5c` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00baaf60"></a> `00baaf60` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00baaf64"></a> `00baaf64` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00baaf68"></a> `00baaf68` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baaf6c"></a> `00baaf6c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baaf70"></a> `00baaf70` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00baaf74"></a> `00baaf74` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00baaf78"></a> `00baaf78` | `0a 00 00 14` | b 0x00baafa0 | `UNCONDITIONAL_JUMP`
<a id="insn-00baaf7c"></a> `00baaf7c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00baaf80"></a> `00baaf80` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00baaf84"></a> `00baaf84` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00baaf88"></a> `00baaf88` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00baaf8c"></a> `00baaf8c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00baaf90"></a> `00baaf90` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00baaf94"></a> `00baaf94` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00baaf98"></a> `00baaf98` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00baaf9c"></a> `00baaf9c` | `37 02 00 b4` | cbz x23,0x00baafe0 | `CONDITIONAL_JUMP`
<a id="insn-00baafa0"></a> `00baafa0` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00baafa4"></a> `00baafa4` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00baafa8"></a> `00baafa8` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00baafac"></a> `00baafac` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00baafb0"></a> `00baafb0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00baafb4"></a> `00baafb4` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00baafb8"></a> `00baafb8` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00baafbc"></a> `00baafbc` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00baafc0"></a> `00baafc0` | `e2 fd ff b4` | cbz x2,0x00baaf7c | `CONDITIONAL_JUMP`
<a id="insn-00baafc4"></a> `00baafc4` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00baafc8"></a> `00baafc8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00baafcc"></a> `00baafcc` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baafd0"></a> `00baafd0` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00baafd4"></a> `00baafd4` | `eb b8 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00baafd8"></a> `00baafd8` | `a0 fd ff 35` | cbnz w0,0x00baaf8c | `CONDITIONAL_JUMP`
<a id="insn-00baafdc"></a> `00baafdc` | `e8 ff ff 17` | b 0x00baaf7c | `UNCONDITIONAL_JUMP`
<a id="insn-00baafe0"></a> `00baafe0` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00baafe4"></a> `00baafe4` | `80 02 00 54` | b.eq 0x00bab034 | `CONDITIONAL_JUMP`
<a id="insn-00baafe8"></a> `00baafe8` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00baafec"></a> `00baafec` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00baaff0"></a> `00baaff0` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00baaff4"></a> `00baaff4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaff8"></a> `00baaff8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaffc"></a> `00baaffc` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bab000"></a> `00bab000` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00bab004"></a> `00bab004` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00bab008"></a> `00bab008` | `22 01 00 b4` | cbz x2,0x00bab02c | `CONDITIONAL_JUMP`
<a id="insn-00bab00c"></a> `00bab00c` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bab010"></a> `00bab010` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bab014"></a> `00bab014` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bab018"></a> `00bab018` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bab01c"></a> `00bab01c` | `d9 b8 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bab020"></a> `00bab020` | `60 00 00 34` | cbz w0,0x00bab02c | `CONDITIONAL_JUMP`
<a id="insn-00bab024"></a> `00bab024` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bab034 | `CONDITIONAL_JUMP`
<a id="insn-00bab028"></a> `00bab028` | `04 00 00 14` | b 0x00bab038 | `UNCONDITIONAL_JUMP`
<a id="insn-00bab02c"></a> `00bab02c` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00bab030"></a> `00bab030` | `42 00 00 54` | b.cs 0x00bab038 | `CONDITIONAL_JUMP`
<a id="insn-00bab034"></a> `00bab034` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bab038"></a> `00bab038` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bab03c"></a> `00bab03c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bab040"></a> `00bab040` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bab044"></a> `00bab044` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bab048"></a> `00bab048` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bab04c"></a> `00bab04c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baaf3c`](#insn-00baaf3c) 範囲 `[['00baaf3c', '00baaf5b']]`
  - `CONDITIONAL_JUMP` [`00baaf58`](#insn-00baaf58) → [`00bab034`](#insn-00bab034)
  - `FALL_THROUGH` [`00baaf58`](#insn-00baaf58) → [`00baaf5c`](#insn-00baaf5c)
- ブロック [`00baaf5c`](#insn-00baaf5c) 範囲 `[['00baaf5c', '00baaf7b']]`
  - `UNCONDITIONAL_JUMP` [`00baaf78`](#insn-00baaf78) → [`00baafa0`](#insn-00baafa0)
- ブロック [`00baaf7c`](#insn-00baaf7c) 範囲 `[['00baaf7c', '00baaf8b']]`
  - `FALL_THROUGH` [`00baaf88`](#insn-00baaf88) → [`00baaf8c`](#insn-00baaf8c)
- ブロック [`00baaf8c`](#insn-00baaf8c) 範囲 `[['00baaf8c', '00baaf9f']]`
  - `CONDITIONAL_JUMP` [`00baaf9c`](#insn-00baaf9c) → [`00baafe0`](#insn-00baafe0)
  - `FALL_THROUGH` [`00baaf9c`](#insn-00baaf9c) → [`00baafa0`](#insn-00baafa0)
- ブロック [`00baafa0`](#insn-00baafa0) 範囲 `[['00baafa0', '00baafc3']]`
  - `CONDITIONAL_JUMP` [`00baafc0`](#insn-00baafc0) → [`00baaf7c`](#insn-00baaf7c)
  - `FALL_THROUGH` [`00baafc0`](#insn-00baafc0) → [`00baafc4`](#insn-00baafc4)
- ブロック [`00baafc4`](#insn-00baafc4) 範囲 `[['00baafc4', '00baafdb']]`
  - `CONDITIONAL_JUMP` [`00baafd8`](#insn-00baafd8) → [`00baaf8c`](#insn-00baaf8c)
  - `FALL_THROUGH` [`00baafd8`](#insn-00baafd8) → [`00baafdc`](#insn-00baafdc)
- ブロック [`00baafdc`](#insn-00baafdc) 範囲 `[['00baafdc', '00baafdf']]`
  - `UNCONDITIONAL_JUMP` [`00baafdc`](#insn-00baafdc) → [`00baaf7c`](#insn-00baaf7c)
- ブロック [`00baafe0`](#insn-00baafe0) 範囲 `[['00baafe0', '00baafe7']]`
  - `CONDITIONAL_JUMP` [`00baafe4`](#insn-00baafe4) → [`00bab034`](#insn-00bab034)
  - `FALL_THROUGH` [`00baafe4`](#insn-00baafe4) → [`00baafe8`](#insn-00baafe8)
- ブロック [`00baafe8`](#insn-00baafe8) 範囲 `[['00baafe8', '00bab00b']]`
  - `CONDITIONAL_JUMP` [`00bab008`](#insn-00bab008) → [`00bab02c`](#insn-00bab02c)
  - `FALL_THROUGH` [`00bab008`](#insn-00bab008) → [`00bab00c`](#insn-00bab00c)
- ブロック [`00bab00c`](#insn-00bab00c) 範囲 `[['00bab00c', '00bab017']]`
  - `FALL_THROUGH` [`00bab014`](#insn-00bab014) → [`00bab018`](#insn-00bab018)
- ブロック [`00bab018`](#insn-00bab018) 範囲 `[['00bab018', '00bab023']]`
  - `CONDITIONAL_JUMP` [`00bab020`](#insn-00bab020) → [`00bab02c`](#insn-00bab02c)
  - `FALL_THROUGH` [`00bab020`](#insn-00bab020) → [`00bab024`](#insn-00bab024)
- ブロック [`00bab024`](#insn-00bab024) 範囲 `[['00bab024', '00bab027']]`
  - `CONDITIONAL_JUMP` [`00bab024`](#insn-00bab024) → [`00bab034`](#insn-00bab034)
  - `FALL_THROUGH` [`00bab024`](#insn-00bab024) → [`00bab028`](#insn-00bab028)
- ブロック [`00bab028`](#insn-00bab028) 範囲 `[['00bab028', '00bab02b']]`
  - `UNCONDITIONAL_JUMP` [`00bab028`](#insn-00bab028) → [`00bab038`](#insn-00bab038)
- ブロック [`00bab02c`](#insn-00bab02c) 範囲 `[['00bab02c', '00bab033']]`
  - `CONDITIONAL_JUMP` [`00bab030`](#insn-00bab030) → [`00bab038`](#insn-00bab038)
  - `FALL_THROUGH` [`00bab030`](#insn-00bab030) → [`00bab034`](#insn-00bab034)
- ブロック [`00bab034`](#insn-00bab034) 範囲 `[['00bab034', '00bab037']]`
  - `FALL_THROUGH` [`00bab034`](#insn-00bab034) → [`00bab038`](#insn-00bab038)
- ブロック [`00bab038`](#insn-00bab038) 範囲 `[['00bab038', '00bab03b']]`
  - `FALL_THROUGH` [`00bab038`](#insn-00bab038) → [`00bab03c`](#insn-00bab03c)
- ブロック [`00bab03c`](#insn-00bab03c) 範囲 `[['00bab03c', '00bab04f']]`

## 命令位置別の参照

- [`00baaf3c`](#insn-00baaf3c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf40`](#insn-00baaf40) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf44`](#insn-00baaf44) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf48`](#insn-00baaf48) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf58`](#insn-00baaf58) → [`00bab034`](#insn-00bab034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf78`](#insn-00baaf78) → [`00baafa0`](#insn-00baafa0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf9c`](#insn-00baaf9c) → [`00baafe0`](#insn-00baafe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafc0`](#insn-00baafc0) → [`00baaf7c`](#insn-00baaf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafd4`](#insn-00baafd4) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00baafd8`](#insn-00baafd8) → [`00baaf8c`](#insn-00baaf8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafdc`](#insn-00baafdc) → [`00baaf7c`](#insn-00baaf7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafe4`](#insn-00baafe4) → [`00bab034`](#insn-00bab034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab008`](#insn-00bab008) → [`00bab02c`](#insn-00bab02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab01c`](#insn-00bab01c) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bab020`](#insn-00bab020) → [`00bab02c`](#insn-00bab02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab024`](#insn-00bab024) → [`00bab034`](#insn-00bab034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab028`](#insn-00bab028) → [`00bab038`](#insn-00bab038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab030`](#insn-00bab030) → [`00bab038`](#insn-00bab038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab03c`](#insn-00bab03c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab040`](#insn-00bab040) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab044`](#insn-00bab044) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baaf3c`](#insn-00baaf3c)

~~~json
{
  "source": "00baaf3c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf40`](#insn-00baaf40)

~~~json
{
  "source": "00baaf40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf44`](#insn-00baaf44)

~~~json
{
  "source": "00baaf44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf48`](#insn-00baaf48)

~~~json
{
  "source": "00baaf48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf58`](#insn-00baaf58)

~~~json
{
  "source": "00baaf58",
  "target": "00bab034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf78`](#insn-00baaf78)

~~~json
{
  "source": "00baaf78",
  "target": "00baafa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf9c`](#insn-00baaf9c)

~~~json
{
  "source": "00baaf9c",
  "target": "00baafe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafc0`](#insn-00baafc0)

~~~json
{
  "source": "00baafc0",
  "target": "00baaf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafd4`](#insn-00baafd4)

~~~json
{
  "source": "00baafd4",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baafd8`](#insn-00baafd8)

~~~json
{
  "source": "00baafd8",
  "target": "00baaf8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafdc`](#insn-00baafdc)

~~~json
{
  "source": "00baafdc",
  "target": "00baaf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafe4`](#insn-00baafe4)

~~~json
{
  "source": "00baafe4",
  "target": "00bab034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab008`](#insn-00bab008)

~~~json
{
  "source": "00bab008",
  "target": "00bab02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab01c`](#insn-00bab01c)

~~~json
{
  "source": "00bab01c",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bab020`](#insn-00bab020)

~~~json
{
  "source": "00bab020",
  "target": "00bab02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab024`](#insn-00bab024)

~~~json
{
  "source": "00bab024",
  "target": "00bab034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab028`](#insn-00bab028)

~~~json
{
  "source": "00bab028",
  "target": "00bab038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab030`](#insn-00bab030)

~~~json
{
  "source": "00bab030",
  "target": "00bab038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab03c`](#insn-00bab03c)

~~~json
{
  "source": "00bab03c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab040`](#insn-00bab040)

~~~json
{
  "source": "00bab040",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab044`](#insn-00bab044)

~~~json
{
  "source": "00bab044",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
