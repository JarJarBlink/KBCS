# 00bfd4dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfd258`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd258.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-2588e70d96bb7339b2ffdd8cece14c37)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd4dc",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b",
  "size": 452,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a233bd6b70bdbe07caa1b4df5df06b1dad90951cbd294c1149acf7b855d07a13",
  "source_text_sha256": "a233bd6b70bdbe07caa1b4df5df06b1dad90951cbd294c1149acf7b855d07a13",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd4dc",
        "00bfd69f"
      ]
    ],
    "bytes_sha256": "b0981d1866f4d94cfa6ecf0dc0dc8c8915ed3b4e6030a5c323a224270d76ba52",
    "instruction_count": 113,
    "instruction_bytes": 452,
    "body_bytes": 452,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00c5b100](../00c5b/00c5b100.md)

## 呼び出し先

- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c595d0](../00c59/00c595d0.md)
- [00c5a220](../00c5a/00c5a220.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2402 bytes

~~~c

void _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b
               (undefined1 *param_1,long *param_2,ulong param_3)

{
  byte bVar1;
  int iVar2;
  long lVar3;
  long lVar4;
  ulong uVar5;
  long *plVar6;
  undefined1 auStack_38 [8];
  
  lVar4 = *param_2;
  *param_1 = 0;
  lVar3 = (long)param_2 + *(long *)(lVar4 + -0x18);
  if (*(uint *)(lVar3 + 0x20) != 0) {
    _ZNSt6__ndk18ios_base5clearEj(lVar3,*(uint *)(lVar3 + 0x20) | 4);
    return;
  }
  if (*(long *)(lVar3 + 0x88) != 0) {
    param_3 = param_3 & 0xffffffff;
    _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5flushEv();
    lVar4 = *param_2;
  }
  if (((param_3 & 1) != 0) ||
     ((*(byte *)((long)param_2 + *(long *)(lVar4 + -0x18) + 9) >> 4 & 1) == 0)) {
LAB_00bfd650:
    *param_1 = *(int *)((long)param_2 + *(long *)(lVar4 + -0x18) + 0x20) == 0;
    return;
  }
  _ZNKSt6__ndk18ios_base6getlocEv(auStack_38);
  lVar3 = _ZNKSt6__ndk16locale9use_facetERNS0_2idE
                    (auStack_38,PTR__ZNSt6__ndk15ctypeIcE2idE_00c9bf60);
  _ZNSt6__ndk16localeD1Ev(auStack_38);
  plVar6 = *(long **)((long)param_2 + *(long *)(*param_2 + -0x18) + 0x28);
joined_r0x00bfd590:
  if (plVar6 != (long *)0x0) {
    do {
      if ((plVar6[3] == plVar6[4]) && (iVar2 = (**(code **)(*plVar6 + 0x48))(plVar6), iVar2 == -1))
      break;
      if ((byte *)plVar6[3] == (byte *)plVar6[4]) {
        uVar5 = (**(code **)(*plVar6 + 0x48))(plVar6);
        uVar5 = uVar5 & 0xff;
        if ((uint)uVar5 >> 7 == 0) goto LAB_00bfd600;
LAB_00bfd640:
        if (plVar6[3] != plVar6[4]) goto LAB_00bfd64c;
        iVar2 = (**(code **)(*plVar6 + 0x48))(plVar6);
        lVar4 = *param_2;
        if (iVar2 != -1) goto LAB_00bfd650;
        goto LAB_00bfd628;
      }
      bVar1 = *(byte *)plVar6[3];
      uVar5 = (ulong)bVar1;
      if ((char)bVar1 < '\0') goto LAB_00bfd640;
LAB_00bfd600:
      if ((*(ulong *)(*(long *)(lVar3 + 0x10) + uVar5 * 8) & 1) == 0) goto LAB_00bfd640;
      if (plVar6[3] != plVar6[4]) goto code_r0x00bfd618;
      (**(code **)(*plVar6 + 0x50))(plVar6);
      if (plVar6 == (long *)0x0) break;
    } while( true );
  }
  lVar4 = *param_2;
LAB_00bfd628:
  lVar3 = (long)param_2 + *(long *)(lVar4 + -0x18);
  _ZNSt6__ndk18ios_base5clearEj(lVar3,*(uint *)(lVar3 + 0x20) | 6);
LAB_00bfd64c:
  lVar4 = *param_2;
  goto LAB_00bfd650;
code_r0x00bfd618:
  plVar6[3] = plVar6[3] + 1;
  goto joined_r0x00bfd590;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd4dc"></a> `00bfd4dc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfd4e0"></a> `00bfd4e0` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfd4e4"></a> `00bfd4e4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd4e8"></a> `00bfd4e8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd4ec"></a> `00bfd4ec` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfd4f0"></a> `00bfd4f0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfd4f4"></a> `00bfd4f4` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00bfd4f8"></a> `00bfd4f8` | `1f 00 00 39` | strb wzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfd4fc"></a> `00bfd4fc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfd500"></a> `00bfd500` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd504"></a> `00bfd504` | `20 00 09 8b` | add x0,x1,x9 | `FALL_THROUGH`
<a id="insn-00bfd508"></a> `00bfd508` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd50c"></a> `00bfd50c` | `09 01 00 34` | cbz w9,0x00bfd52c | `CONDITIONAL_JUMP`
<a id="insn-00bfd510"></a> `00bfd510` | `21 01 1e 32` | orr w1,w9,#0x4 | `FALL_THROUGH`
<a id="insn-00bfd514"></a> `00bfd514` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfd518"></a> `00bfd518` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd51c"></a> `00bfd51c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd520"></a> `00bfd520` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfd524"></a> `00bfd524` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfd528"></a> `00bfd528` | `2a 70 01 14` | b 0x00c595d0 | `CALL_TERMINATOR`
<a id="insn-00bfd52c"></a> `00bfd52c` | `00 44 40 f9` | ldr x0,[x0, #0x88] | `FALL_THROUGH`
<a id="insn-00bfd530"></a> `00bfd530` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfd534"></a> `00bfd534` | `a0 00 00 b4` | cbz x0,0x00bfd548 | `CONDITIONAL_JUMP`
<a id="insn-00bfd538"></a> `00bfd538` | `f5 03 02 2a` | mov w21,w2 | `FALL_THROUGH`
<a id="insn-00bfd53c"></a> `00bfd53c` | `39 73 01 94` | bl 0x00c5a220 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd540"></a> `00bfd540` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfd544"></a> `00bfd544` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-00bfd548"></a> `00bfd548` | `42 08 00 37` | tbnz w2,#0x0,0x00bfd650 | `CONDITIONAL_JUMP`
<a id="insn-00bfd54c"></a> `00bfd54c` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd550"></a> `00bfd550` | `80 02 09 8b` | add x0,x20,x9 | `FALL_THROUGH`
<a id="insn-00bfd554"></a> `00bfd554` | `09 24 40 39` | ldrb w9,[x0, #0x9] | `FALL_THROUGH`
<a id="insn-00bfd558"></a> `00bfd558` | `c9 07 20 36` | tbz w9,#0x4,0x00bfd650 | `CONDITIONAL_JUMP`
<a id="insn-00bfd55c"></a> `00bfd55c` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfd560"></a> `00bfd560` | `10 70 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd564"></a> `00bfd564` | `e1 04 00 d0` | adrp x1,0xc9b000 | `FALL_THROUGH`
<a id="insn-00bfd568"></a> `00bfd568` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfd56c"></a> `00bfd56c` | `21 b0 47 f9` | ldr x1,[x1, #0xf60] | `FALL_THROUGH`
<a id="insn-00bfd570"></a> `00bfd570` | `10 70 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd574"></a> `00bfd574` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfd578"></a> `00bfd578` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfd57c"></a> `00bfd57c` | `11 70 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd580"></a> `00bfd580` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfd584"></a> `00bfd584` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd588"></a> `00bfd588` | `88 02 08 8b` | add x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfd58c"></a> `00bfd58c` | `16 15 40 f9` | ldr x22,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bfd590"></a> `00bfd590` | `f6 00 00 b5` | cbnz x22,0x00bfd5ac | `CONDITIONAL_JUMP`
<a id="insn-00bfd594"></a> `00bfd594` | `24 00 00 14` | b 0x00bfd624 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfd598"></a> `00bfd598` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bfd59c"></a> `00bfd59c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfd5a0"></a> `00bfd5a0` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00bfd5a4"></a> `00bfd5a4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfd5a8"></a> `00bfd5a8` | `f6 03 00 b4` | cbz x22,0x00bfd624 | `CONDITIONAL_JUMP`
<a id="insn-00bfd5ac"></a> `00bfd5ac` | `c8 a6 41 a9` | ldp x8,x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd5b0"></a> `00bfd5b0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfd5b4"></a> `00bfd5b4` | `e1 00 00 54` | b.ne 0x00bfd5d0 | `CONDITIONAL_JUMP`
<a id="insn-00bfd5b8"></a> `00bfd5b8` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bfd5bc"></a> `00bfd5bc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfd5c0"></a> `00bfd5c0` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00bfd5c4"></a> `00bfd5c4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfd5c8"></a> `00bfd5c8` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfd5cc"></a> `00bfd5cc` | `c0 02 00 54` | b.eq 0x00bfd624 | `CONDITIONAL_JUMP`
<a id="insn-00bfd5d0"></a> `00bfd5d0` | `c8 a6 41 a9` | ldp x8,x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd5d4"></a> `00bfd5d4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfd5d8"></a> `00bfd5d8` | `80 00 00 54` | b.eq 0x00bfd5e8 | `CONDITIONAL_JUMP`
<a id="insn-00bfd5dc"></a> `00bfd5dc` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bfd5e0"></a> `00bfd5e0` | `08 01 38 36` | tbz w8,#0x7,0x00bfd600 | `CONDITIONAL_JUMP`
<a id="insn-00bfd5e4"></a> `00bfd5e4` | `17 00 00 14` | b 0x00bfd640 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfd5e8"></a> `00bfd5e8` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bfd5ec"></a> `00bfd5ec` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfd5f0"></a> `00bfd5f0` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00bfd5f4"></a> `00bfd5f4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfd5f8"></a> `00bfd5f8` | `08 1c 40 92` | and x8,x0,#0xff | `FALL_THROUGH`
<a id="insn-00bfd5fc"></a> `00bfd5fc` | `28 02 38 37` | tbnz w8,#0x7,0x00bfd640 | `CONDITIONAL_JUMP`
<a id="insn-00bfd600"></a> `00bfd600` | `a9 0a 40 f9` | ldr x9,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd604"></a> `00bfd604` | `28 79 68 f8` | ldr x8,[x9, x8, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00bfd608"></a> `00bfd608` | `c8 01 00 36` | tbz w8,#0x0,0x00bfd640 | `CONDITIONAL_JUMP`
<a id="insn-00bfd60c"></a> `00bfd60c` | `c8 a6 41 a9` | ldp x8,x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd610"></a> `00bfd610` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfd614"></a> `00bfd614` | `20 fc ff 54` | b.eq 0x00bfd598 | `CONDITIONAL_JUMP`
<a id="insn-00bfd618"></a> `00bfd618` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfd61c"></a> `00bfd61c` | `c8 0e 00 f9` | str x8,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd620"></a> `00bfd620` | `76 fc ff b5` | cbnz x22,0x00bfd5ac | `CONDITIONAL_JUMP`
<a id="insn-00bfd624"></a> `00bfd624` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfd628"></a> `00bfd628` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd62c"></a> `00bfd62c` | `80 02 08 8b` | add x0,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfd630"></a> `00bfd630` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd634"></a> `00bfd634` | `01 05 1f 32` | orr w1,w8,#0x6 | `FALL_THROUGH`
<a id="insn-00bfd638"></a> `00bfd638` | `e6 6f 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd63c"></a> `00bfd63c` | `04 00 00 14` | b 0x00bfd64c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfd640"></a> `00bfd640` | `c8 a6 41 a9` | ldp x8,x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd644"></a> `00bfd644` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfd648"></a> `00bfd648` | `c0 01 00 54` | b.eq 0x00bfd680 | `CONDITIONAL_JUMP`
<a id="insn-00bfd64c"></a> `00bfd64c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfd650"></a> `00bfd650` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd654"></a> `00bfd654` | `88 02 08 8b` | add x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfd658"></a> `00bfd658` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd65c"></a> `00bfd65c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00bfd660"></a> `00bfd660` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00bfd664"></a> `00bfd664` | `68 02 00 39` | strb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bfd668"></a> `00bfd668` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfd66c"></a> `00bfd66c` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd670"></a> `00bfd670` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd674"></a> `00bfd674` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfd678"></a> `00bfd678` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfd67c"></a> `00bfd67c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd680"></a> `00bfd680` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bfd684"></a> `00bfd684` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfd688"></a> `00bfd688` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00bfd68c"></a> `00bfd68c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfd690"></a> `00bfd690` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfd694"></a> `00bfd694` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfd698"></a> `00bfd698` | `c1 fd ff 54` | b.ne 0x00bfd650 | `CONDITIONAL_JUMP`
<a id="insn-00bfd69c"></a> `00bfd69c` | `e3 ff ff 17` | b 0x00bfd628 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfd4dc`](#insn-00bfd4dc) 範囲 `[['00bfd4dc', '00bfd50f']]`
  - `CONDITIONAL_JUMP` [`00bfd50c`](#insn-00bfd50c) → [`00bfd52c`](#insn-00bfd52c)
  - `FALL_THROUGH` [`00bfd50c`](#insn-00bfd50c) → [`00bfd510`](#insn-00bfd510)
- ブロック [`00bfd510`](#insn-00bfd510) 範囲 `[['00bfd510', '00bfd52b']]`
- ブロック [`00bfd52c`](#insn-00bfd52c) 範囲 `[['00bfd52c', '00bfd537']]`
  - `CONDITIONAL_JUMP` [`00bfd534`](#insn-00bfd534) → [`00bfd548`](#insn-00bfd548)
  - `FALL_THROUGH` [`00bfd534`](#insn-00bfd534) → [`00bfd538`](#insn-00bfd538)
- ブロック [`00bfd538`](#insn-00bfd538) 範囲 `[['00bfd538', '00bfd547']]`
  - `FALL_THROUGH` [`00bfd544`](#insn-00bfd544) → [`00bfd548`](#insn-00bfd548)
- ブロック [`00bfd548`](#insn-00bfd548) 範囲 `[['00bfd548', '00bfd54b']]`
  - `CONDITIONAL_JUMP` [`00bfd548`](#insn-00bfd548) → [`00bfd650`](#insn-00bfd650)
  - `FALL_THROUGH` [`00bfd548`](#insn-00bfd548) → [`00bfd54c`](#insn-00bfd54c)
- ブロック [`00bfd54c`](#insn-00bfd54c) 範囲 `[['00bfd54c', '00bfd55b']]`
  - `CONDITIONAL_JUMP` [`00bfd558`](#insn-00bfd558) → [`00bfd650`](#insn-00bfd650)
  - `FALL_THROUGH` [`00bfd558`](#insn-00bfd558) → [`00bfd55c`](#insn-00bfd55c)
- ブロック [`00bfd55c`](#insn-00bfd55c) 範囲 `[['00bfd55c', '00bfd593']]`
  - `CONDITIONAL_JUMP` [`00bfd590`](#insn-00bfd590) → [`00bfd5ac`](#insn-00bfd5ac)
  - `FALL_THROUGH` [`00bfd590`](#insn-00bfd590) → [`00bfd594`](#insn-00bfd594)
- ブロック [`00bfd594`](#insn-00bfd594) 範囲 `[['00bfd594', '00bfd597']]`
  - `UNCONDITIONAL_JUMP` [`00bfd594`](#insn-00bfd594) → [`00bfd624`](#insn-00bfd624)
- ブロック [`00bfd598`](#insn-00bfd598) 範囲 `[['00bfd598', '00bfd5ab']]`
  - `CONDITIONAL_JUMP` [`00bfd5a8`](#insn-00bfd5a8) → [`00bfd624`](#insn-00bfd624)
  - `FALL_THROUGH` [`00bfd5a8`](#insn-00bfd5a8) → [`00bfd5ac`](#insn-00bfd5ac)
- ブロック [`00bfd5ac`](#insn-00bfd5ac) 範囲 `[['00bfd5ac', '00bfd5b7']]`
  - `CONDITIONAL_JUMP` [`00bfd5b4`](#insn-00bfd5b4) → [`00bfd5d0`](#insn-00bfd5d0)
  - `FALL_THROUGH` [`00bfd5b4`](#insn-00bfd5b4) → [`00bfd5b8`](#insn-00bfd5b8)
- ブロック [`00bfd5b8`](#insn-00bfd5b8) 範囲 `[['00bfd5b8', '00bfd5cf']]`
  - `CONDITIONAL_JUMP` [`00bfd5cc`](#insn-00bfd5cc) → [`00bfd624`](#insn-00bfd624)
  - `FALL_THROUGH` [`00bfd5cc`](#insn-00bfd5cc) → [`00bfd5d0`](#insn-00bfd5d0)
- ブロック [`00bfd5d0`](#insn-00bfd5d0) 範囲 `[['00bfd5d0', '00bfd5db']]`
  - `CONDITIONAL_JUMP` [`00bfd5d8`](#insn-00bfd5d8) → [`00bfd5e8`](#insn-00bfd5e8)
  - `FALL_THROUGH` [`00bfd5d8`](#insn-00bfd5d8) → [`00bfd5dc`](#insn-00bfd5dc)
- ブロック [`00bfd5dc`](#insn-00bfd5dc) 範囲 `[['00bfd5dc', '00bfd5e3']]`
  - `CONDITIONAL_JUMP` [`00bfd5e0`](#insn-00bfd5e0) → [`00bfd600`](#insn-00bfd600)
  - `FALL_THROUGH` [`00bfd5e0`](#insn-00bfd5e0) → [`00bfd5e4`](#insn-00bfd5e4)
- ブロック [`00bfd5e4`](#insn-00bfd5e4) 範囲 `[['00bfd5e4', '00bfd5e7']]`
  - `UNCONDITIONAL_JUMP` [`00bfd5e4`](#insn-00bfd5e4) → [`00bfd640`](#insn-00bfd640)
- ブロック [`00bfd5e8`](#insn-00bfd5e8) 範囲 `[['00bfd5e8', '00bfd5ff']]`
  - `CONDITIONAL_JUMP` [`00bfd5fc`](#insn-00bfd5fc) → [`00bfd640`](#insn-00bfd640)
  - `FALL_THROUGH` [`00bfd5fc`](#insn-00bfd5fc) → [`00bfd600`](#insn-00bfd600)
- ブロック [`00bfd600`](#insn-00bfd600) 範囲 `[['00bfd600', '00bfd60b']]`
  - `CONDITIONAL_JUMP` [`00bfd608`](#insn-00bfd608) → [`00bfd640`](#insn-00bfd640)
  - `FALL_THROUGH` [`00bfd608`](#insn-00bfd608) → [`00bfd60c`](#insn-00bfd60c)
- ブロック [`00bfd60c`](#insn-00bfd60c) 範囲 `[['00bfd60c', '00bfd617']]`
  - `CONDITIONAL_JUMP` [`00bfd614`](#insn-00bfd614) → [`00bfd598`](#insn-00bfd598)
  - `FALL_THROUGH` [`00bfd614`](#insn-00bfd614) → [`00bfd618`](#insn-00bfd618)
- ブロック [`00bfd618`](#insn-00bfd618) 範囲 `[['00bfd618', '00bfd623']]`
  - `CONDITIONAL_JUMP` [`00bfd620`](#insn-00bfd620) → [`00bfd5ac`](#insn-00bfd5ac)
  - `FALL_THROUGH` [`00bfd620`](#insn-00bfd620) → [`00bfd624`](#insn-00bfd624)
- ブロック [`00bfd624`](#insn-00bfd624) 範囲 `[['00bfd624', '00bfd627']]`
  - `FALL_THROUGH` [`00bfd624`](#insn-00bfd624) → [`00bfd628`](#insn-00bfd628)
- ブロック [`00bfd628`](#insn-00bfd628) 範囲 `[['00bfd628', '00bfd63f']]`
  - `UNCONDITIONAL_JUMP` [`00bfd63c`](#insn-00bfd63c) → [`00bfd64c`](#insn-00bfd64c)
- ブロック [`00bfd640`](#insn-00bfd640) 範囲 `[['00bfd640', '00bfd64b']]`
  - `CONDITIONAL_JUMP` [`00bfd648`](#insn-00bfd648) → [`00bfd680`](#insn-00bfd680)
  - `FALL_THROUGH` [`00bfd648`](#insn-00bfd648) → [`00bfd64c`](#insn-00bfd64c)
- ブロック [`00bfd64c`](#insn-00bfd64c) 範囲 `[['00bfd64c', '00bfd64f']]`
  - `FALL_THROUGH` [`00bfd64c`](#insn-00bfd64c) → [`00bfd650`](#insn-00bfd650)
- ブロック [`00bfd650`](#insn-00bfd650) 範囲 `[['00bfd650', '00bfd67f']]`
- ブロック [`00bfd680`](#insn-00bfd680) 範囲 `[['00bfd680', '00bfd69b']]`
  - `CONDITIONAL_JUMP` [`00bfd698`](#insn-00bfd698) → [`00bfd650`](#insn-00bfd650)
  - `FALL_THROUGH` [`00bfd698`](#insn-00bfd698) → [`00bfd69c`](#insn-00bfd69c)
- ブロック [`00bfd69c`](#insn-00bfd69c) 範囲 `[['00bfd69c', '00bfd69f']]`
  - `UNCONDITIONAL_JUMP` [`00bfd69c`](#insn-00bfd69c) → [`00bfd628`](#insn-00bfd628)

## 命令位置別の参照

- [`00bfd4e4`](#insn-00bfd4e4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd4e8`](#insn-00bfd4e8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd4ec`](#insn-00bfd4ec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd50c`](#insn-00bfd50c) → [`00bfd52c`](#insn-00bfd52c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd514`](#insn-00bfd514) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd518`](#insn-00bfd518) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd51c`](#insn-00bfd51c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd528`](#insn-00bfd528) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd534`](#insn-00bfd534) → [`00bfd548`](#insn-00bfd548) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd53c`](#insn-00bfd53c) → [`00c5a220`](../00c5a/00c5a220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a220` · 推定シンボル `None` · 推定型 `None`
- [`00bfd548`](#insn-00bfd548) → [`00bfd650`](#insn-00bfd650) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd558`](#insn-00bfd558) → [`00bfd650`](#insn-00bfd650) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd560`](#insn-00bfd560) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd56c`](#insn-00bfd56c) → `00c9bf60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd56c`](#insn-00bfd56c) → `01129158`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIcE2idE` · 推定型 `undefined8`
- [`00bfd570`](#insn-00bfd570) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd57c`](#insn-00bfd57c) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd590`](#insn-00bfd590) → [`00bfd5ac`](#insn-00bfd5ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd594`](#insn-00bfd594) → [`00bfd624`](#insn-00bfd624) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5a8`](#insn-00bfd5a8) → [`00bfd624`](#insn-00bfd624) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5b4`](#insn-00bfd5b4) → [`00bfd5d0`](#insn-00bfd5d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5cc`](#insn-00bfd5cc) → [`00bfd624`](#insn-00bfd624) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5d8`](#insn-00bfd5d8) → [`00bfd5e8`](#insn-00bfd5e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5e0`](#insn-00bfd5e0) → [`00bfd600`](#insn-00bfd600) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5e4`](#insn-00bfd5e4) → [`00bfd640`](#insn-00bfd640) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd5fc`](#insn-00bfd5fc) → [`00bfd640`](#insn-00bfd640) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd608`](#insn-00bfd608) → [`00bfd640`](#insn-00bfd640) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd614`](#insn-00bfd614) → [`00bfd598`](#insn-00bfd598) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd620`](#insn-00bfd620) → [`00bfd5ac`](#insn-00bfd5ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd638`](#insn-00bfd638) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd63c`](#insn-00bfd63c) → [`00bfd64c`](#insn-00bfd64c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd648`](#insn-00bfd648) → [`00bfd680`](#insn-00bfd680) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd668`](#insn-00bfd668) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd66c`](#insn-00bfd66c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd670`](#insn-00bfd670) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd698`](#insn-00bfd698) → [`00bfd650`](#insn-00bfd650) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd69c`](#insn-00bfd69c) → [`00bfd628`](#insn-00bfd628) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd4e4`](#insn-00bfd4e4)

~~~json
{
  "source": "00bfd4e4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd4e8`](#insn-00bfd4e8)

~~~json
{
  "source": "00bfd4e8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd4ec`](#insn-00bfd4ec)

~~~json
{
  "source": "00bfd4ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd50c`](#insn-00bfd50c)

~~~json
{
  "source": "00bfd50c",
  "target": "00bfd52c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd514`](#insn-00bfd514)

~~~json
{
  "source": "00bfd514",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd518`](#insn-00bfd518)

~~~json
{
  "source": "00bfd518",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd51c`](#insn-00bfd51c)

~~~json
{
  "source": "00bfd51c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd528`](#insn-00bfd528)

~~~json
{
  "source": "00bfd528",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd534`](#insn-00bfd534)

~~~json
{
  "source": "00bfd534",
  "target": "00bfd548",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd53c`](#insn-00bfd53c)

~~~json
{
  "source": "00bfd53c",
  "target": "00c5a220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd548`](#insn-00bfd548)

~~~json
{
  "source": "00bfd548",
  "target": "00bfd650",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd558`](#insn-00bfd558)

~~~json
{
  "source": "00bfd558",
  "target": "00bfd650",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd560`](#insn-00bfd560)

~~~json
{
  "source": "00bfd560",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd56c`](#insn-00bfd56c)

~~~json
{
  "source": "00bfd56c",
  "target": "00c9bf60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bf60",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd56c`](#insn-00bfd56c)

~~~json
{
  "source": "00bfd56c",
  "target": "01129158",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129158",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfd570`](#insn-00bfd570)

~~~json
{
  "source": "00bfd570",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd57c`](#insn-00bfd57c)

~~~json
{
  "source": "00bfd57c",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd590`](#insn-00bfd590)

~~~json
{
  "source": "00bfd590",
  "target": "00bfd5ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd594`](#insn-00bfd594)

~~~json
{
  "source": "00bfd594",
  "target": "00bfd624",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5a8`](#insn-00bfd5a8)

~~~json
{
  "source": "00bfd5a8",
  "target": "00bfd624",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5b4`](#insn-00bfd5b4)

~~~json
{
  "source": "00bfd5b4",
  "target": "00bfd5d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5cc`](#insn-00bfd5cc)

~~~json
{
  "source": "00bfd5cc",
  "target": "00bfd624",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5d8`](#insn-00bfd5d8)

~~~json
{
  "source": "00bfd5d8",
  "target": "00bfd5e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5e0`](#insn-00bfd5e0)

~~~json
{
  "source": "00bfd5e0",
  "target": "00bfd600",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5e4`](#insn-00bfd5e4)

~~~json
{
  "source": "00bfd5e4",
  "target": "00bfd640",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd5fc`](#insn-00bfd5fc)

~~~json
{
  "source": "00bfd5fc",
  "target": "00bfd640",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd608`](#insn-00bfd608)

~~~json
{
  "source": "00bfd608",
  "target": "00bfd640",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd614`](#insn-00bfd614)

~~~json
{
  "source": "00bfd614",
  "target": "00bfd598",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd620`](#insn-00bfd620)

~~~json
{
  "source": "00bfd620",
  "target": "00bfd5ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd638`](#insn-00bfd638)

~~~json
{
  "source": "00bfd638",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd63c`](#insn-00bfd63c)

~~~json
{
  "source": "00bfd63c",
  "target": "00bfd64c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd648`](#insn-00bfd648)

~~~json
{
  "source": "00bfd648",
  "target": "00bfd680",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd668`](#insn-00bfd668)

~~~json
{
  "source": "00bfd668",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd66c`](#insn-00bfd66c)

~~~json
{
  "source": "00bfd66c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd670`](#insn-00bfd670)

~~~json
{
  "source": "00bfd670",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd698`](#insn-00bfd698)

~~~json
{
  "source": "00bfd698",
  "target": "00bfd650",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd69c`](#insn-00bfd69c)

~~~json
{
  "source": "00bfd69c",
  "target": "00bfd628",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
