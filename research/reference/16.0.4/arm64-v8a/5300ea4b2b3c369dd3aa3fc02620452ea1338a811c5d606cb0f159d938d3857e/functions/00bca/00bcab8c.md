# 00bcab8c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bca908`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca908.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-fc979fa3f40ccd4b5ec2902242d877a4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcab8c",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISL_EERKT_",
  "size": 288,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "38cce3a582ce53c45e052e84d417aaf0dc07a82771681c7fa5d5c044c4a94bad",
  "source_text_sha256": "38cce3a582ce53c45e052e84d417aaf0dc07a82771681c7fa5d5c044c4a94bad",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcab8c",
        "00bcacab"
      ]
    ],
    "bytes_sha256": "5bcdf5ae52bd723603a32afc550190a9f71b8c50cc8abee0f63a98014be09016",
    "instruction_count": 72,
    "instruction_bytes": 288,
    "body_bytes": 288,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ec80](../00c5e/00c5ec80.md)

## 呼び出し先

- [00c59380](../00c59/00c59380.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2188 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISL_EERKT_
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
  plVar5 = (long *)(param_1 + 8);
  if ((*param_3 & 1) == 0) {
    __s1 = param_3 + 1;
    uVar2 = (ulong)(*param_3 >> 1);
  }
  do {
    while( true ) {
      plVar7 = plVar6;
      bVar3 = *(byte *)(plVar7 + 4);
      uVar1 = (ulong)(bVar3 >> 1);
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
      if (iVar4 < 0) goto LAB_00bcac40;
LAB_00bcac58:
      if ((bVar3 & 1) == 0) {
        __s1_00 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1_00,__s1,__n);
      if (iVar4 == 0) goto LAB_00bcabd8;
      if (-1 < iVar4) goto LAB_00bcac74;
LAB_00bcabe0:
      plVar5 = plVar7 + 1;
      plVar6 = (long *)*plVar5;
      if ((long *)*plVar5 == (long *)0x0) {
LAB_00bcac74:
        *param_2 = plVar7;
        return plVar5;
      }
    }
    if (uVar1 <= uVar2) {
      if (__n != 0) {
        __s1_00 = (void *)plVar7[6];
        goto LAB_00bcac58;
      }
LAB_00bcabd8:
      if (uVar2 <= uVar1) goto LAB_00bcac74;
      goto LAB_00bcabe0;
    }
LAB_00bcac40:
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
<a id="insn-00bcab8c"></a> `00bcab8c` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00bcab90"></a> `00bcab90` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab94"></a> `00bcab94` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcab98"></a> `00bcab98` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcab9c"></a> `00bcab9c` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcaba0"></a> `00bcaba0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcaba4"></a> `00bcaba4` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bcaba8"></a> `00bcaba8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcabac"></a> `00bcabac` | `97 8e 40 f8` | ldr x23,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00bcabb0"></a> `00bcabb0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcabb4"></a> `00bcabb4` | `57 06 00 b4` | cbz x23,0x00bcac7c | `CONDITIONAL_JUMP`
<a id="insn-00bcabb8"></a> `00bcabb8` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bcabbc"></a> `00bcabbc` | `49 a8 40 a9` | ldp x9,x10,[x2, #0x8] | `FALL_THROUGH`
<a id="insn-00bcabc0"></a> `00bcabc0` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bcabc4"></a> `00bcabc4` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcabc8"></a> `00bcabc8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcabcc"></a> `00bcabcc` | `78 01 89 9a` | csel x24,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bcabd0"></a> `00bcabd0` | `55 15 82 9a` | csinc x21,x10,x2,ne | `FALL_THROUGH`
<a id="insn-00bcabd4"></a> `00bcabd4` | `07 00 00 14` | b 0x00bcabf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcabd8"></a> `00bcabd8` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00bcabdc"></a> `00bcabdc` | `c2 04 00 54` | b.cs 0x00bcac74 | `CONDITIONAL_JUMP`
<a id="insn-00bcabe0"></a> `00bcabe0` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bcabe4"></a> `00bcabe4` | `88 8e 40 f8` | ldr x8,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00bcabe8"></a> `00bcabe8` | `68 04 00 b4` | cbz x8,0x00bcac74 | `CONDITIONAL_JUMP`
<a id="insn-00bcabec"></a> `00bcabec` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00bcabf0"></a> `00bcabf0` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00bcabf4"></a> `00bcabf4` | `5b 0f 42 38` | ldrb w27,[x26, #0x20]! | `FALL_THROUGH`
<a id="insn-00bcabf8"></a> `00bcabf8` | `48 07 40 f9` | ldr x8,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00bcabfc"></a> `00bcabfc` | `69 ff 41 d3` | lsr x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00bcac00"></a> `00bcac00` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bcac04"></a> `00bcac04` | `39 01 88 9a` | csel x25,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00bcac08"></a> `00bcac08` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00bcac0c"></a> `00bcac0c` | `36 33 98 9a` | csel x22,x25,x24,cc | `FALL_THROUGH`
<a id="insn-00bcac10"></a> `00bcac10` | `56 01 00 b4` | cbz x22,0x00bcac38 | `CONDITIONAL_JUMP`
<a id="insn-00bcac14"></a> `00bcac14` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bcac18"></a> `00bcac18` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bcac1c"></a> `00bcac1c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcac20"></a> `00bcac20` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bcac24"></a> `00bcac24` | `81 17 9a 9a` | csinc x1,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00bcac28"></a> `00bcac28` | `d6 39 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bcac2c"></a> `00bcac2c` | `60 00 00 34` | cbz w0,0x00bcac38 | `CONDITIONAL_JUMP`
<a id="insn-00bcac30"></a> `00bcac30` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bcac40 | `CONDITIONAL_JUMP`
<a id="insn-00bcac34"></a> `00bcac34` | `09 00 00 14` | b 0x00bcac58 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcac38"></a> `00bcac38` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00bcac3c"></a> `00bcac3c` | `a2 00 00 54` | b.cs 0x00bcac50 | `CONDITIONAL_JUMP`
<a id="insn-00bcac40"></a> `00bcac40` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bcac44"></a> `00bcac44` | `08 02 00 b4` | cbz x8,0x00bcac84 | `CONDITIONAL_JUMP`
<a id="insn-00bcac48"></a> `00bcac48` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bcac4c"></a> `00bcac4c` | `e8 ff ff 17` | b 0x00bcabec | `UNCONDITIONAL_JUMP`
<a id="insn-00bcac50"></a> `00bcac50` | `56 fc ff b4` | cbz x22,0x00bcabd8 | `CONDITIONAL_JUMP`
<a id="insn-00bcac54"></a> `00bcac54` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bcac58"></a> `00bcac58` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bcac5c"></a> `00bcac5c` | `80 17 9a 9a` | csinc x0,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00bcac60"></a> `00bcac60` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcac64"></a> `00bcac64` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bcac68"></a> `00bcac68` | `c6 39 02 94` | bl 0x00c59380 | `UNCONDITIONAL_CALL`
<a id="insn-00bcac6c"></a> `00bcac6c` | `60 fb ff 34` | cbz w0,0x00bcabd8 | `CONDITIONAL_JUMP`
<a id="insn-00bcac70"></a> `00bcac70` | `80 fb ff 37` | tbnz w0,#0x1f,0x00bcabe0 | `CONDITIONAL_JUMP`
<a id="insn-00bcac74"></a> `00bcac74` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00bcac78"></a> `00bcac78` | `05 00 00 14` | b 0x00bcac8c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcac7c"></a> `00bcac7c` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00bcac80"></a> `00bcac80` | `03 00 00 14` | b 0x00bcac8c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcac84"></a> `00bcac84` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00bcac88"></a> `00bcac88` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bcac8c"></a> `00bcac8c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcac90"></a> `00bcac90` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcac94"></a> `00bcac94` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcac98"></a> `00bcac98` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcac9c"></a> `00bcac9c` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcaca0"></a> `00bcaca0` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcaca4"></a> `00bcaca4` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00bcaca8"></a> `00bcaca8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcab8c`](#insn-00bcab8c) 範囲 `[['00bcab8c', '00bcabb7']]`
  - `CONDITIONAL_JUMP` [`00bcabb4`](#insn-00bcabb4) → [`00bcac7c`](#insn-00bcac7c)
  - `FALL_THROUGH` [`00bcabb4`](#insn-00bcabb4) → [`00bcabb8`](#insn-00bcabb8)
- ブロック [`00bcabb8`](#insn-00bcabb8) 範囲 `[['00bcabb8', '00bcabd7']]`
  - `UNCONDITIONAL_JUMP` [`00bcabd4`](#insn-00bcabd4) → [`00bcabf0`](#insn-00bcabf0)
- ブロック [`00bcabd8`](#insn-00bcabd8) 範囲 `[['00bcabd8', '00bcabdf']]`
  - `CONDITIONAL_JUMP` [`00bcabdc`](#insn-00bcabdc) → [`00bcac74`](#insn-00bcac74)
  - `FALL_THROUGH` [`00bcabdc`](#insn-00bcabdc) → [`00bcabe0`](#insn-00bcabe0)
- ブロック [`00bcabe0`](#insn-00bcabe0) 範囲 `[['00bcabe0', '00bcabeb']]`
  - `CONDITIONAL_JUMP` [`00bcabe8`](#insn-00bcabe8) → [`00bcac74`](#insn-00bcac74)
  - `FALL_THROUGH` [`00bcabe8`](#insn-00bcabe8) → [`00bcabec`](#insn-00bcabec)
- ブロック [`00bcabec`](#insn-00bcabec) 範囲 `[['00bcabec', '00bcabef']]`
  - `FALL_THROUGH` [`00bcabec`](#insn-00bcabec) → [`00bcabf0`](#insn-00bcabf0)
- ブロック [`00bcabf0`](#insn-00bcabf0) 範囲 `[['00bcabf0', '00bcac13']]`
  - `CONDITIONAL_JUMP` [`00bcac10`](#insn-00bcac10) → [`00bcac38`](#insn-00bcac38)
  - `FALL_THROUGH` [`00bcac10`](#insn-00bcac10) → [`00bcac14`](#insn-00bcac14)
- ブロック [`00bcac14`](#insn-00bcac14) 範囲 `[['00bcac14', '00bcac2f']]`
  - `CONDITIONAL_JUMP` [`00bcac2c`](#insn-00bcac2c) → [`00bcac38`](#insn-00bcac38)
  - `FALL_THROUGH` [`00bcac2c`](#insn-00bcac2c) → [`00bcac30`](#insn-00bcac30)
- ブロック [`00bcac30`](#insn-00bcac30) 範囲 `[['00bcac30', '00bcac33']]`
  - `CONDITIONAL_JUMP` [`00bcac30`](#insn-00bcac30) → [`00bcac40`](#insn-00bcac40)
  - `FALL_THROUGH` [`00bcac30`](#insn-00bcac30) → [`00bcac34`](#insn-00bcac34)
- ブロック [`00bcac34`](#insn-00bcac34) 範囲 `[['00bcac34', '00bcac37']]`
  - `UNCONDITIONAL_JUMP` [`00bcac34`](#insn-00bcac34) → [`00bcac58`](#insn-00bcac58)
- ブロック [`00bcac38`](#insn-00bcac38) 範囲 `[['00bcac38', '00bcac3f']]`
  - `CONDITIONAL_JUMP` [`00bcac3c`](#insn-00bcac3c) → [`00bcac50`](#insn-00bcac50)
  - `FALL_THROUGH` [`00bcac3c`](#insn-00bcac3c) → [`00bcac40`](#insn-00bcac40)
- ブロック [`00bcac40`](#insn-00bcac40) 範囲 `[['00bcac40', '00bcac47']]`
  - `CONDITIONAL_JUMP` [`00bcac44`](#insn-00bcac44) → [`00bcac84`](#insn-00bcac84)
  - `FALL_THROUGH` [`00bcac44`](#insn-00bcac44) → [`00bcac48`](#insn-00bcac48)
- ブロック [`00bcac48`](#insn-00bcac48) 範囲 `[['00bcac48', '00bcac4f']]`
  - `UNCONDITIONAL_JUMP` [`00bcac4c`](#insn-00bcac4c) → [`00bcabec`](#insn-00bcabec)
- ブロック [`00bcac50`](#insn-00bcac50) 範囲 `[['00bcac50', '00bcac53']]`
  - `CONDITIONAL_JUMP` [`00bcac50`](#insn-00bcac50) → [`00bcabd8`](#insn-00bcabd8)
  - `FALL_THROUGH` [`00bcac50`](#insn-00bcac50) → [`00bcac54`](#insn-00bcac54)
- ブロック [`00bcac54`](#insn-00bcac54) 範囲 `[['00bcac54', '00bcac57']]`
  - `FALL_THROUGH` [`00bcac54`](#insn-00bcac54) → [`00bcac58`](#insn-00bcac58)
- ブロック [`00bcac58`](#insn-00bcac58) 範囲 `[['00bcac58', '00bcac6f']]`
  - `CONDITIONAL_JUMP` [`00bcac6c`](#insn-00bcac6c) → [`00bcabd8`](#insn-00bcabd8)
  - `FALL_THROUGH` [`00bcac6c`](#insn-00bcac6c) → [`00bcac70`](#insn-00bcac70)
- ブロック [`00bcac70`](#insn-00bcac70) 範囲 `[['00bcac70', '00bcac73']]`
  - `CONDITIONAL_JUMP` [`00bcac70`](#insn-00bcac70) → [`00bcabe0`](#insn-00bcabe0)
  - `FALL_THROUGH` [`00bcac70`](#insn-00bcac70) → [`00bcac74`](#insn-00bcac74)
- ブロック [`00bcac74`](#insn-00bcac74) 範囲 `[['00bcac74', '00bcac7b']]`
  - `UNCONDITIONAL_JUMP` [`00bcac78`](#insn-00bcac78) → [`00bcac8c`](#insn-00bcac8c)
- ブロック [`00bcac7c`](#insn-00bcac7c) 範囲 `[['00bcac7c', '00bcac83']]`
  - `UNCONDITIONAL_JUMP` [`00bcac80`](#insn-00bcac80) → [`00bcac8c`](#insn-00bcac8c)
- ブロック [`00bcac84`](#insn-00bcac84) 範囲 `[['00bcac84', '00bcac8b']]`
  - `FALL_THROUGH` [`00bcac88`](#insn-00bcac88) → [`00bcac8c`](#insn-00bcac8c)
- ブロック [`00bcac8c`](#insn-00bcac8c) 範囲 `[['00bcac8c', '00bcacab']]`

## 命令位置別の参照

- [`00bcab8c`](#insn-00bcab8c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab90`](#insn-00bcab90) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab94`](#insn-00bcab94) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab98`](#insn-00bcab98) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab9c`](#insn-00bcab9c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaba0`](#insn-00bcaba0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcabb4`](#insn-00bcabb4) → [`00bcac7c`](#insn-00bcac7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcabd4`](#insn-00bcabd4) → [`00bcabf0`](#insn-00bcabf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcabdc`](#insn-00bcabdc) → [`00bcac74`](#insn-00bcac74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcabe8`](#insn-00bcabe8) → [`00bcac74`](#insn-00bcac74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac10`](#insn-00bcac10) → [`00bcac38`](#insn-00bcac38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac28`](#insn-00bcac28) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bcac2c`](#insn-00bcac2c) → [`00bcac38`](#insn-00bcac38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac30`](#insn-00bcac30) → [`00bcac40`](#insn-00bcac40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac34`](#insn-00bcac34) → [`00bcac58`](#insn-00bcac58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac3c`](#insn-00bcac3c) → [`00bcac50`](#insn-00bcac50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac44`](#insn-00bcac44) → [`00bcac84`](#insn-00bcac84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac4c`](#insn-00bcac4c) → [`00bcabec`](#insn-00bcabec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac50`](#insn-00bcac50) → [`00bcabd8`](#insn-00bcabd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac68`](#insn-00bcac68) → [`00c59380`](../00c59/00c59380.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59380` · 推定シンボル `None` · 推定型 `None`
- [`00bcac6c`](#insn-00bcac6c) → [`00bcabd8`](#insn-00bcabd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac70`](#insn-00bcac70) → [`00bcabe0`](#insn-00bcabe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac78`](#insn-00bcac78) → [`00bcac8c`](#insn-00bcac8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac80`](#insn-00bcac80) → [`00bcac8c`](#insn-00bcac8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac90`](#insn-00bcac90) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac94`](#insn-00bcac94) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac98`](#insn-00bcac98) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcac9c`](#insn-00bcac9c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaca0`](#insn-00bcaca0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcab8c`](#insn-00bcab8c)

~~~json
{
  "source": "00bcab8c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab90`](#insn-00bcab90)

~~~json
{
  "source": "00bcab90",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab94`](#insn-00bcab94)

~~~json
{
  "source": "00bcab94",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab98`](#insn-00bcab98)

~~~json
{
  "source": "00bcab98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab9c`](#insn-00bcab9c)

~~~json
{
  "source": "00bcab9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaba0`](#insn-00bcaba0)

~~~json
{
  "source": "00bcaba0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcabb4`](#insn-00bcabb4)

~~~json
{
  "source": "00bcabb4",
  "target": "00bcac7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcabd4`](#insn-00bcabd4)

~~~json
{
  "source": "00bcabd4",
  "target": "00bcabf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcabdc`](#insn-00bcabdc)

~~~json
{
  "source": "00bcabdc",
  "target": "00bcac74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcabe8`](#insn-00bcabe8)

~~~json
{
  "source": "00bcabe8",
  "target": "00bcac74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac10`](#insn-00bcac10)

~~~json
{
  "source": "00bcac10",
  "target": "00bcac38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac28`](#insn-00bcac28)

~~~json
{
  "source": "00bcac28",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcac2c`](#insn-00bcac2c)

~~~json
{
  "source": "00bcac2c",
  "target": "00bcac38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac30`](#insn-00bcac30)

~~~json
{
  "source": "00bcac30",
  "target": "00bcac40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac34`](#insn-00bcac34)

~~~json
{
  "source": "00bcac34",
  "target": "00bcac58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac3c`](#insn-00bcac3c)

~~~json
{
  "source": "00bcac3c",
  "target": "00bcac50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac44`](#insn-00bcac44)

~~~json
{
  "source": "00bcac44",
  "target": "00bcac84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac4c`](#insn-00bcac4c)

~~~json
{
  "source": "00bcac4c",
  "target": "00bcabec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac50`](#insn-00bcac50)

~~~json
{
  "source": "00bcac50",
  "target": "00bcabd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac68`](#insn-00bcac68)

~~~json
{
  "source": "00bcac68",
  "target": "00c59380",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcac6c`](#insn-00bcac6c)

~~~json
{
  "source": "00bcac6c",
  "target": "00bcabd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac70`](#insn-00bcac70)

~~~json
{
  "source": "00bcac70",
  "target": "00bcabe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac78`](#insn-00bcac78)

~~~json
{
  "source": "00bcac78",
  "target": "00bcac8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac80`](#insn-00bcac80)

~~~json
{
  "source": "00bcac80",
  "target": "00bcac8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac90`](#insn-00bcac90)

~~~json
{
  "source": "00bcac90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac94`](#insn-00bcac94)

~~~json
{
  "source": "00bcac94",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac98`](#insn-00bcac98)

~~~json
{
  "source": "00bcac98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcac9c`](#insn-00bcac9c)

~~~json
{
  "source": "00bcac9c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaca0`](#insn-00bcaca0)

~~~json
{
  "source": "00bcaca0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
