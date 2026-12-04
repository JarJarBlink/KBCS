# 00baa3ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00baa128`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa128.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-87effed99e01b2d777f922a0e3c61b2a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baa3ac",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_",
  "size": 288,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dcc014b58870ad75f6d14448dfde3a10fa487aca6d0f949e009050c2fdc4f013",
  "source_text_sha256": "dcc014b58870ad75f6d14448dfde3a10fa487aca6d0f949e009050c2fdc4f013",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baa3ac",
        "00baa4cb"
      ]
    ],
    "bytes_sha256": "227e49a3a5cb72baedfa32245f22ad69114a829c9155e7f2c4272b074a50ff6d",
    "instruction_count": 72,
    "instruction_bytes": 288,
    "body_bytes": 288,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e270](../00c5e/00c5e270.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3218 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_
                 (long param_1,undefined8 *param_2,byte *param_3)

{
  ulong uVar1;
  size_t __n;
  void *__s2;
  ulong uVar2;
  byte *__s1;
  byte bVar3;
  int iVar4;
  long *plVar5;
  long *plVar6;
  long *plVar7;
  void *__s1_00;
  
  plVar5 = (long *)(param_1 + 8);
  plVar6 = (long *)*plVar5;
  if (plVar6 == (long *)0x0) {
    *param_2 = plVar5;
    return plVar5;
  }
  uVar2 = *(ulong *)(param_3 + 8);
  __s1 = *(byte **)(param_3 + 0x10);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa350 with catch @ 00baa3e0
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa344 with catch @ 00baa3e4
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa324 with catch @ 00baa3e8
                        */
  plVar5 = (long *)(param_1 + 8);
  if ((*param_3 & 1) == 0) {
    __s1 = param_3 + 1;
    uVar2 = (ulong)(*param_3 >> 1);
  }
  do {
    while( true ) {
      plVar7 = plVar6;
      bVar3 = *(byte *)(plVar7 + 4);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa2dc with catch @ 00baa418
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa38c with catch @ 00baa420
                        */
      uVar1 = (ulong)(bVar3 >> 1);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa35c with catch @ 00baa424
                        */
      if ((bVar3 & 1) != 0) {
        uVar1 = plVar7[5];
      }
      __n = uVar1;
      if (uVar2 <= uVar1) {
        __n = uVar2;
      }
      if (__n == 0) break;
      __s1_00 = (void *)plVar7[6];
      __s2 = __s1_00;
      if ((bVar3 & 1) == 0) {
        __s2 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1,__s2,__n);
      if (iVar4 == 0) break;
      if (iVar4 < 0) goto LAB_00baa460;
LAB_00baa478:
      if ((bVar3 & 1) == 0) {
        __s1_00 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1_00,__s1,__n);
      if (iVar4 == 0) goto LAB_00baa3f8;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa654 with catch @ 00baa490
                        */
      if (-1 < iVar4) goto LAB_00baa494;
LAB_00baa400:
      plVar5 = plVar7 + 1;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00baa300 with catch @ 00baa400
                        */
      plVar6 = (long *)*plVar5;
      if ((long *)*plVar5 == (long *)0x0) {
LAB_00baa494:
        *param_2 = plVar7;
        return plVar5;
      }
    }
    if (uVar1 <= uVar2) {
      if (__n != 0) {
        __s1_00 = (void *)plVar7[6];
        goto LAB_00baa478;
      }
LAB_00baa3f8:
      if (uVar2 <= uVar1) goto LAB_00baa494;
      goto LAB_00baa400;
    }
LAB_00baa460:
    plVar5 = plVar7;
    plVar6 = (long *)*plVar7;
    if ((long *)*plVar7 == (long *)0x0) {
      *param_2 = plVar7;
      return plVar7;
    }
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baa3ac"></a> `00baa3ac` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00baa3b0"></a> `00baa3b0` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baa3b4"></a> `00baa3b4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baa3b8"></a> `00baa3b8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baa3bc"></a> `00baa3bc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baa3c0"></a> `00baa3c0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baa3c4"></a> `00baa3c4` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00baa3c8"></a> `00baa3c8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00baa3cc"></a> `00baa3cc` | `97 8e 40 f8` | ldr x23,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00baa3d0"></a> `00baa3d0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00baa3d4"></a> `00baa3d4` | `57 06 00 b4` | cbz x23,0x00baa49c | `CONDITIONAL_JUMP`
<a id="insn-00baa3d8"></a> `00baa3d8` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00baa3dc"></a> `00baa3dc` | `49 a8 40 a9` | ldp x9,x10,[x2, #0x8] | `FALL_THROUGH`
<a id="insn-00baa3e0"></a> `00baa3e0` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00baa3e4"></a> `00baa3e4` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baa3e8"></a> `00baa3e8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baa3ec"></a> `00baa3ec` | `78 01 89 9a` | csel x24,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00baa3f0"></a> `00baa3f0` | `55 15 82 9a` | csinc x21,x10,x2,ne | `FALL_THROUGH`
<a id="insn-00baa3f4"></a> `00baa3f4` | `07 00 00 14` | b 0x00baa410 | `UNCONDITIONAL_JUMP`
<a id="insn-00baa3f8"></a> `00baa3f8` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00baa3fc"></a> `00baa3fc` | `c2 04 00 54` | b.cs 0x00baa494 | `CONDITIONAL_JUMP`
<a id="insn-00baa400"></a> `00baa400` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00baa404"></a> `00baa404` | `88 8e 40 f8` | ldr x8,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00baa408"></a> `00baa408` | `68 04 00 b4` | cbz x8,0x00baa494 | `CONDITIONAL_JUMP`
<a id="insn-00baa40c"></a> `00baa40c` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00baa410"></a> `00baa410` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00baa414"></a> `00baa414` | `5b 0f 42 38` | ldrb w27,[x26, #0x20]! | `FALL_THROUGH`
<a id="insn-00baa418"></a> `00baa418` | `48 07 40 f9` | ldr x8,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00baa41c"></a> `00baa41c` | `69 ff 41 d3` | lsr x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00baa420"></a> `00baa420` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00baa424"></a> `00baa424` | `39 01 88 9a` | csel x25,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00baa428"></a> `00baa428` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00baa42c"></a> `00baa42c` | `36 33 98 9a` | csel x22,x25,x24,cc | `FALL_THROUGH`
<a id="insn-00baa430"></a> `00baa430` | `56 01 00 b4` | cbz x22,0x00baa458 | `CONDITIONAL_JUMP`
<a id="insn-00baa434"></a> `00baa434` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00baa438"></a> `00baa438` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00baa43c"></a> `00baa43c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00baa440"></a> `00baa440` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00baa444"></a> `00baa444` | `81 17 9a 9a` | csinc x1,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00baa448"></a> `00baa448` | `ce bb 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00baa44c"></a> `00baa44c` | `60 00 00 34` | cbz w0,0x00baa458 | `CONDITIONAL_JUMP`
<a id="insn-00baa450"></a> `00baa450` | `80 00 f8 37` | tbnz w0,#0x1f,0x00baa460 | `CONDITIONAL_JUMP`
<a id="insn-00baa454"></a> `00baa454` | `09 00 00 14` | b 0x00baa478 | `UNCONDITIONAL_JUMP`
<a id="insn-00baa458"></a> `00baa458` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00baa45c"></a> `00baa45c` | `a2 00 00 54` | b.cs 0x00baa470 | `CONDITIONAL_JUMP`
<a id="insn-00baa460"></a> `00baa460` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00baa464"></a> `00baa464` | `08 02 00 b4` | cbz x8,0x00baa4a4 | `CONDITIONAL_JUMP`
<a id="insn-00baa468"></a> `00baa468` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00baa46c"></a> `00baa46c` | `e8 ff ff 17` | b 0x00baa40c | `UNCONDITIONAL_JUMP`
<a id="insn-00baa470"></a> `00baa470` | `56 fc ff b4` | cbz x22,0x00baa3f8 | `CONDITIONAL_JUMP`
<a id="insn-00baa474"></a> `00baa474` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00baa478"></a> `00baa478` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00baa47c"></a> `00baa47c` | `80 17 9a 9a` | csinc x0,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00baa480"></a> `00baa480` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baa484"></a> `00baa484` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00baa488"></a> `00baa488` | `be bb 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00baa48c"></a> `00baa48c` | `60 fb ff 34` | cbz w0,0x00baa3f8 | `CONDITIONAL_JUMP`
<a id="insn-00baa490"></a> `00baa490` | `80 fb ff 37` | tbnz w0,#0x1f,0x00baa400 | `CONDITIONAL_JUMP`
<a id="insn-00baa494"></a> `00baa494` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00baa498"></a> `00baa498` | `05 00 00 14` | b 0x00baa4ac | `UNCONDITIONAL_JUMP`
<a id="insn-00baa49c"></a> `00baa49c` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00baa4a0"></a> `00baa4a0` | `03 00 00 14` | b 0x00baa4ac | `UNCONDITIONAL_JUMP`
<a id="insn-00baa4a4"></a> `00baa4a4` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00baa4a8"></a> `00baa4a8` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00baa4ac"></a> `00baa4ac` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baa4b0"></a> `00baa4b0` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baa4b4"></a> `00baa4b4` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baa4b8"></a> `00baa4b8` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baa4bc"></a> `00baa4bc` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baa4c0"></a> `00baa4c0` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baa4c4"></a> `00baa4c4` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00baa4c8"></a> `00baa4c8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baa3ac`](#insn-00baa3ac) 範囲 `[['00baa3ac', '00baa3d7']]`
  - `CONDITIONAL_JUMP` [`00baa3d4`](#insn-00baa3d4) → [`00baa49c`](#insn-00baa49c)
  - `FALL_THROUGH` [`00baa3d4`](#insn-00baa3d4) → [`00baa3d8`](#insn-00baa3d8)
- ブロック [`00baa3d8`](#insn-00baa3d8) 範囲 `[['00baa3d8', '00baa3df']]`
  - `FALL_THROUGH` [`00baa3dc`](#insn-00baa3dc) → [`00baa3e0`](#insn-00baa3e0)
- ブロック [`00baa3e0`](#insn-00baa3e0) 範囲 `[['00baa3e0', '00baa3e3']]`
  - `FALL_THROUGH` [`00baa3e0`](#insn-00baa3e0) → [`00baa3e4`](#insn-00baa3e4)
- ブロック [`00baa3e4`](#insn-00baa3e4) 範囲 `[['00baa3e4', '00baa3e7']]`
  - `FALL_THROUGH` [`00baa3e4`](#insn-00baa3e4) → [`00baa3e8`](#insn-00baa3e8)
- ブロック [`00baa3e8`](#insn-00baa3e8) 範囲 `[['00baa3e8', '00baa3f7']]`
  - `UNCONDITIONAL_JUMP` [`00baa3f4`](#insn-00baa3f4) → [`00baa410`](#insn-00baa410)
- ブロック [`00baa3f8`](#insn-00baa3f8) 範囲 `[['00baa3f8', '00baa3ff']]`
  - `CONDITIONAL_JUMP` [`00baa3fc`](#insn-00baa3fc) → [`00baa494`](#insn-00baa494)
  - `FALL_THROUGH` [`00baa3fc`](#insn-00baa3fc) → [`00baa400`](#insn-00baa400)
- ブロック [`00baa400`](#insn-00baa400) 範囲 `[['00baa400', '00baa40b']]`
  - `CONDITIONAL_JUMP` [`00baa408`](#insn-00baa408) → [`00baa494`](#insn-00baa494)
  - `FALL_THROUGH` [`00baa408`](#insn-00baa408) → [`00baa40c`](#insn-00baa40c)
- ブロック [`00baa40c`](#insn-00baa40c) 範囲 `[['00baa40c', '00baa40f']]`
  - `FALL_THROUGH` [`00baa40c`](#insn-00baa40c) → [`00baa410`](#insn-00baa410)
- ブロック [`00baa410`](#insn-00baa410) 範囲 `[['00baa410', '00baa417']]`
  - `FALL_THROUGH` [`00baa414`](#insn-00baa414) → [`00baa418`](#insn-00baa418)
- ブロック [`00baa418`](#insn-00baa418) 範囲 `[['00baa418', '00baa41f']]`
  - `FALL_THROUGH` [`00baa41c`](#insn-00baa41c) → [`00baa420`](#insn-00baa420)
- ブロック [`00baa420`](#insn-00baa420) 範囲 `[['00baa420', '00baa423']]`
  - `FALL_THROUGH` [`00baa420`](#insn-00baa420) → [`00baa424`](#insn-00baa424)
- ブロック [`00baa424`](#insn-00baa424) 範囲 `[['00baa424', '00baa433']]`
  - `CONDITIONAL_JUMP` [`00baa430`](#insn-00baa430) → [`00baa458`](#insn-00baa458)
  - `FALL_THROUGH` [`00baa430`](#insn-00baa430) → [`00baa434`](#insn-00baa434)
- ブロック [`00baa434`](#insn-00baa434) 範囲 `[['00baa434', '00baa44f']]`
  - `CONDITIONAL_JUMP` [`00baa44c`](#insn-00baa44c) → [`00baa458`](#insn-00baa458)
  - `FALL_THROUGH` [`00baa44c`](#insn-00baa44c) → [`00baa450`](#insn-00baa450)
- ブロック [`00baa450`](#insn-00baa450) 範囲 `[['00baa450', '00baa453']]`
  - `CONDITIONAL_JUMP` [`00baa450`](#insn-00baa450) → [`00baa460`](#insn-00baa460)
  - `FALL_THROUGH` [`00baa450`](#insn-00baa450) → [`00baa454`](#insn-00baa454)
- ブロック [`00baa454`](#insn-00baa454) 範囲 `[['00baa454', '00baa457']]`
  - `UNCONDITIONAL_JUMP` [`00baa454`](#insn-00baa454) → [`00baa478`](#insn-00baa478)
- ブロック [`00baa458`](#insn-00baa458) 範囲 `[['00baa458', '00baa45f']]`
  - `CONDITIONAL_JUMP` [`00baa45c`](#insn-00baa45c) → [`00baa470`](#insn-00baa470)
  - `FALL_THROUGH` [`00baa45c`](#insn-00baa45c) → [`00baa460`](#insn-00baa460)
- ブロック [`00baa460`](#insn-00baa460) 範囲 `[['00baa460', '00baa467']]`
  - `CONDITIONAL_JUMP` [`00baa464`](#insn-00baa464) → [`00baa4a4`](#insn-00baa4a4)
  - `FALL_THROUGH` [`00baa464`](#insn-00baa464) → [`00baa468`](#insn-00baa468)
- ブロック [`00baa468`](#insn-00baa468) 範囲 `[['00baa468', '00baa46f']]`
  - `UNCONDITIONAL_JUMP` [`00baa46c`](#insn-00baa46c) → [`00baa40c`](#insn-00baa40c)
- ブロック [`00baa470`](#insn-00baa470) 範囲 `[['00baa470', '00baa473']]`
  - `CONDITIONAL_JUMP` [`00baa470`](#insn-00baa470) → [`00baa3f8`](#insn-00baa3f8)
  - `FALL_THROUGH` [`00baa470`](#insn-00baa470) → [`00baa474`](#insn-00baa474)
- ブロック [`00baa474`](#insn-00baa474) 範囲 `[['00baa474', '00baa477']]`
  - `FALL_THROUGH` [`00baa474`](#insn-00baa474) → [`00baa478`](#insn-00baa478)
- ブロック [`00baa478`](#insn-00baa478) 範囲 `[['00baa478', '00baa48f']]`
  - `CONDITIONAL_JUMP` [`00baa48c`](#insn-00baa48c) → [`00baa3f8`](#insn-00baa3f8)
  - `FALL_THROUGH` [`00baa48c`](#insn-00baa48c) → [`00baa490`](#insn-00baa490)
- ブロック [`00baa490`](#insn-00baa490) 範囲 `[['00baa490', '00baa493']]`
  - `CONDITIONAL_JUMP` [`00baa490`](#insn-00baa490) → [`00baa400`](#insn-00baa400)
  - `FALL_THROUGH` [`00baa490`](#insn-00baa490) → [`00baa494`](#insn-00baa494)
- ブロック [`00baa494`](#insn-00baa494) 範囲 `[['00baa494', '00baa49b']]`
  - `UNCONDITIONAL_JUMP` [`00baa498`](#insn-00baa498) → [`00baa4ac`](#insn-00baa4ac)
- ブロック [`00baa49c`](#insn-00baa49c) 範囲 `[['00baa49c', '00baa4a3']]`
  - `UNCONDITIONAL_JUMP` [`00baa4a0`](#insn-00baa4a0) → [`00baa4ac`](#insn-00baa4ac)
- ブロック [`00baa4a4`](#insn-00baa4a4) 範囲 `[['00baa4a4', '00baa4ab']]`
  - `FALL_THROUGH` [`00baa4a8`](#insn-00baa4a8) → [`00baa4ac`](#insn-00baa4ac)
- ブロック [`00baa4ac`](#insn-00baa4ac) 範囲 `[['00baa4ac', '00baa4cb']]`

## 命令位置別の参照

- [`00baa3ac`](#insn-00baa3ac) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3b0`](#insn-00baa3b0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3b4`](#insn-00baa3b4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3b8`](#insn-00baa3b8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3bc`](#insn-00baa3bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3c0`](#insn-00baa3c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3d4`](#insn-00baa3d4) → [`00baa49c`](#insn-00baa49c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3f4`](#insn-00baa3f4) → [`00baa410`](#insn-00baa410) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa3fc`](#insn-00baa3fc) → [`00baa494`](#insn-00baa494) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa408`](#insn-00baa408) → [`00baa494`](#insn-00baa494) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa430`](#insn-00baa430) → [`00baa458`](#insn-00baa458) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa448`](#insn-00baa448) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00baa44c`](#insn-00baa44c) → [`00baa458`](#insn-00baa458) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa450`](#insn-00baa450) → [`00baa460`](#insn-00baa460) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa454`](#insn-00baa454) → [`00baa478`](#insn-00baa478) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa45c`](#insn-00baa45c) → [`00baa470`](#insn-00baa470) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa464`](#insn-00baa464) → [`00baa4a4`](#insn-00baa4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa46c`](#insn-00baa46c) → [`00baa40c`](#insn-00baa40c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa470`](#insn-00baa470) → [`00baa3f8`](#insn-00baa3f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa488`](#insn-00baa488) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00baa48c`](#insn-00baa48c) → [`00baa3f8`](#insn-00baa3f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa490`](#insn-00baa490) → [`00baa400`](#insn-00baa400) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa498`](#insn-00baa498) → [`00baa4ac`](#insn-00baa4ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4a0`](#insn-00baa4a0) → [`00baa4ac`](#insn-00baa4ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4b0`](#insn-00baa4b0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4b4`](#insn-00baa4b4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4b8`](#insn-00baa4b8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4bc`](#insn-00baa4bc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baa4c0`](#insn-00baa4c0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baa3ac`](#insn-00baa3ac)

~~~json
{
  "source": "00baa3ac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3b0`](#insn-00baa3b0)

~~~json
{
  "source": "00baa3b0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3b4`](#insn-00baa3b4)

~~~json
{
  "source": "00baa3b4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3b8`](#insn-00baa3b8)

~~~json
{
  "source": "00baa3b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3bc`](#insn-00baa3bc)

~~~json
{
  "source": "00baa3bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3c0`](#insn-00baa3c0)

~~~json
{
  "source": "00baa3c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3d4`](#insn-00baa3d4)

~~~json
{
  "source": "00baa3d4",
  "target": "00baa49c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3f4`](#insn-00baa3f4)

~~~json
{
  "source": "00baa3f4",
  "target": "00baa410",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa3fc`](#insn-00baa3fc)

~~~json
{
  "source": "00baa3fc",
  "target": "00baa494",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa408`](#insn-00baa408)

~~~json
{
  "source": "00baa408",
  "target": "00baa494",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa430`](#insn-00baa430)

~~~json
{
  "source": "00baa430",
  "target": "00baa458",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa448`](#insn-00baa448)

~~~json
{
  "source": "00baa448",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa44c`](#insn-00baa44c)

~~~json
{
  "source": "00baa44c",
  "target": "00baa458",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa450`](#insn-00baa450)

~~~json
{
  "source": "00baa450",
  "target": "00baa460",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa454`](#insn-00baa454)

~~~json
{
  "source": "00baa454",
  "target": "00baa478",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa45c`](#insn-00baa45c)

~~~json
{
  "source": "00baa45c",
  "target": "00baa470",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa464`](#insn-00baa464)

~~~json
{
  "source": "00baa464",
  "target": "00baa4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa46c`](#insn-00baa46c)

~~~json
{
  "source": "00baa46c",
  "target": "00baa40c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa470`](#insn-00baa470)

~~~json
{
  "source": "00baa470",
  "target": "00baa3f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa488`](#insn-00baa488)

~~~json
{
  "source": "00baa488",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baa48c`](#insn-00baa48c)

~~~json
{
  "source": "00baa48c",
  "target": "00baa3f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa490`](#insn-00baa490)

~~~json
{
  "source": "00baa490",
  "target": "00baa400",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa498`](#insn-00baa498)

~~~json
{
  "source": "00baa498",
  "target": "00baa4ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4a0`](#insn-00baa4a0)

~~~json
{
  "source": "00baa4a0",
  "target": "00baa4ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4b0`](#insn-00baa4b0)

~~~json
{
  "source": "00baa4b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4b4`](#insn-00baa4b4)

~~~json
{
  "source": "00baa4b4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4b8`](#insn-00baa4b8)

~~~json
{
  "source": "00baa4b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4bc`](#insn-00baa4bc)

~~~json
{
  "source": "00baa4bc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baa4c0`](#insn-00baa4c0)

~~~json
{
  "source": "00baa4c0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
