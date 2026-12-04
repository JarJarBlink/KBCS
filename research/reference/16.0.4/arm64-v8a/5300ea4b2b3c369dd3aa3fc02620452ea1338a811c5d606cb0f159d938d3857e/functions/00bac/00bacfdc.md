# 00bacfdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bacd58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bacd58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0009.md#compare-fb688fb8b2213656f09ae56fb038bd2e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bacfdc",
  "name": "_ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEt",
  "size": 436,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d545a2c83f8b2e5cb29f6e2617ffc0f2d7ab978e5498944d5539a5913f683919",
  "source_text_sha256": "d545a2c83f8b2e5cb29f6e2617ffc0f2d7ab978e5498944d5539a5913f683919",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bacfdc",
        "00bad18f"
      ]
    ],
    "bytes_sha256": "758d29ffcb0493fc62a0c9f7dcca1a6bf2e5a16592076f51746a73d75b8fa4ec",
    "instruction_count": 109,
    "instruction_bytes": 436,
    "body_bytes": 436,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [00c5de90](../00c5d/00c5de90.md)

## 呼び出し先

- [00c59210](../00c59/00c59210.md)
- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c595d0](../00c59/00c595d0.md)
- [00c5a220](../00c5a/00c5a220.md)
- [00c5e420](../00c5e/00c5e420.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5172 bytes

~~~c

long * _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEt(long *param_1,undefined2 param_2)

{
  long lVar1;
  uint uVar2;
  int iVar3;
  long *plVar4;
  long *plVar5;
  ulong uVar6;
  long lVar7;
  undefined8 uVar8;
  undefined1 auStack_60 [8];
  long local_58;
  
                    /* catch() { ... } // from try @ 00babf2c with catch @ 00bacfdc */
                    /* catch() { ... } // from try @ 00bab570 with catch @ 00bacfec */
                    /* catch() { ... } // from try @ 00bab550 with catch @ 00bacff0 */
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 00bab258 with catch @ 00bad000 */
                    /* catch() { ... } // from try @ 00bab238 with catch @ 00bad004 */
  lVar7 = *(long *)(*param_1 + -0x18);
                    /* catch() { ... } // from try @ 00bac214 with catch @ 00bad014 */
  if (*(int *)((long)param_1 + lVar7 + 0x20) == 0) {
    if (*(long *)((long)param_1 + lVar7 + 0x88) != 0) {
      _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5flushEv();
      lVar7 = *(long *)(*param_1 + -0x18);
    }
                    /* catch() { ... } // from try @ 00bac200 with catch @ 00bad034 */
                    /* catch() { ... } // from try @ 00babf0c with catch @ 00bad038 */
    _ZNKSt6__ndk18ios_base6getlocEv(auStack_60,(long)param_1 + lVar7);
    plVar4 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                               (auStack_60,
                                PTR__ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE_00c9cb68
                               );
                    /* catch() { ... } // from try @ 00babef8 with catch @ 00bad058 */
    _ZNSt6__ndk16localeD1Ev(auStack_60);
                    /* catch() { ... } // from try @ 00bab530 with catch @ 00bad05c */
    lVar7 = (long)param_1 + *(long *)(*param_1 + -0x18);
    uVar2 = *(uint *)(lVar7 + 0x90);
    uVar8 = *(undefined8 *)(lVar7 + 0x28);
    if (uVar2 == 0xffffffff) {
                    /* catch() { ... } // from try @ 00bab51c with catch @ 00bad07c */
                    /* catch() { ... } // from try @ 00bab218 with catch @ 00bad080 */
      _ZNKSt6__ndk18ios_base6getlocEv(auStack_60,lVar7);
      plVar5 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                                 (auStack_60,PTR__ZNSt6__ndk15ctypeIcE2idE_00c9bf60);
                    /* catch() { ... } // from try @ 00bab204 with catch @ 00bad0a0 */
      uVar2 = (**(code **)(*plVar5 + 0x38))(plVar5,0x20);
                    /* catch() { ... } // from try @ 00bac1dc with catch @ 00bad0a4 */
                    /* catch() { ... } // from try @ 00babed4 with catch @ 00bad0a8 */
                    /* catch() { ... } // from try @ 00babe34 with catch @ 00bad0ac */
      _ZNSt6__ndk16localeD1Ev(auStack_60);
                    /* catch() { ... } // from try @ 00babdac with catch @ 00bad0b0 */
      uVar2 = uVar2 & 0xff;
      *(uint *)(lVar7 + 0x90) = uVar2;
    }
                    /* catch() { ... } // from try @ 00bab4f8 with catch @ 00bad0b8 */
                    /* catch() { ... } // from try @ 00bab1e0 with catch @ 00bad0bc */
                    /* catch() { ... } // from try @ 00bacb74 with catch @ 00bad0c0 */
                    /* catch() { ... } // from try @ 00bac7d0 with catch @ 00bad0c4 */
    lVar7 = (**(code **)(*plVar4 + 0x30))(plVar4,uVar8,lVar7,uVar2,param_2);
    if (lVar7 == 0) {
      lVar7 = (long)param_1 + *(long *)(*param_1 + -0x18);
      _ZNSt6__ndk18ios_base5clearEj(lVar7,*(uint *)(lVar7 + 0x20) | 5);
    }
  }
  lVar7 = *(long *)(*param_1 + -0x18);
                    /* catch() { ... } // from try @ 00bac8c8 with catch @ 00bad12c */
                    /* catch() { ... } // from try @ 00bac530 with catch @ 00bad130 */
  if ((((*(long *)((long)param_1 + lVar7 + 0x28) != 0) &&
       (*(int *)((long)param_1 + lVar7 + 0x20) == 0)) &&
      ((*(byte *)((long)param_1 + lVar7 + 9) >> 5 & 1) != 0)) &&
     ((uVar6 = _ZSt18uncaught_exceptionv(), (uVar6 & 1) == 0 &&
      (iVar3 = (**(code **)(**(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28) + 0x30))
                         (), iVar3 == -1)))) {
                    /* catch() { ... } // from try @ 00bac438 with catch @ 00bad144 */
                    /* catch() { ... } // from try @ 00bac12c with catch @ 00bad148 */
                    /* catch() { ... } // from try @ 00bab74c with catch @ 00bad14c */
    lVar7 = (long)param_1 + *(long *)(*param_1 + -0x18);
                    /* catch() { ... } // from try @ 00bab434 with catch @ 00bad150 */
    _ZNSt6__ndk18ios_base5clearEj(lVar7,*(uint *)(lVar7 + 0x20) | 1);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
                    /* catch() { ... } // from try @ 00bab9b8 with catch @ 00bad16c */
                    /* catch() { ... } // from try @ 00bab998 with catch @ 00bad170 */
                    /* catch() { ... } // from try @ 00bab964 with catch @ 00bad180 */
                    /* catch() { ... } // from try @ 00bab940 with catch @ 00bad184 */
    return param_1;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bacfdc"></a> `00bacfdc` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bacfe0"></a> `00bacfe0` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bacfe4"></a> `00bacfe4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bacfe8"></a> `00bacfe8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bacfec"></a> `00bacfec` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bacff0"></a> `00bacff0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bacff4"></a> `00bacff4` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bacff8"></a> `00bacff8` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bacffc"></a> `00bacffc` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bad000"></a> `00bad000` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bad004"></a> `00bad004` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bad008"></a> `00bad008` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bad00c"></a> `00bad00c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad010"></a> `00bad010` | `09 00 08 8b` | add x9,x0,x8 | `FALL_THROUGH`
<a id="insn-00bad014"></a> `00bad014` | `2a 21 40 b9` | ldr w10,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00bad018"></a> `00bad018` | `ea 06 00 35` | cbnz w10,0x00bad0f4 | `CONDITIONAL_JUMP`
<a id="insn-00bad01c"></a> `00bad01c` | `20 45 40 f9` | ldr x0,[x9, #0x88] | `FALL_THROUGH`
<a id="insn-00bad020"></a> `00bad020` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00bad024"></a> `00bad024` | `80 00 00 b4` | cbz x0,0x00bad034 | `CONDITIONAL_JUMP`
<a id="insn-00bad028"></a> `00bad028` | `7e b4 02 94` | bl 0x00c5a220 | `UNCONDITIONAL_CALL`
<a id="insn-00bad02c"></a> `00bad02c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad030"></a> `00bad030` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad034"></a> `00bad034` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad038"></a> `00bad038` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bad03c"></a> `00bad03c` | `59 b1 02 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad040"></a> `00bad040` | `61 07 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bad044"></a> `00bad044` | `21 b4 45 f9` | ldr x1,[x1, #0xb68] | `FALL_THROUGH`
<a id="insn-00bad048"></a> `00bad048` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bad04c"></a> `00bad04c` | `59 b1 02 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad050"></a> `00bad050` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bad054"></a> `00bad054` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bad058"></a> `00bad058` | `5a b1 02 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad05c"></a> `00bad05c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad060"></a> `00bad060` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad064"></a> `00bad064` | `76 02 08 8b` | add x22,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad068"></a> `00bad068` | `c3 92 40 b9` | ldr w3,[x22, #0x90] | `FALL_THROUGH`
<a id="insn-00bad06c"></a> `00bad06c` | `d7 16 40 f9` | ldr x23,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bad070"></a> `00bad070` | `7f 04 00 31` | cmn w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bad074"></a> `00bad074` | `21 02 00 54` | b.ne 0x00bad0b8 | `CONDITIONAL_JUMP`
<a id="insn-00bad078"></a> `00bad078` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bad07c"></a> `00bad07c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bad080"></a> `00bad080` | `48 b1 02 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad084"></a> `00bad084` | `61 07 00 d0` | adrp x1,0xc9b000 | `FALL_THROUGH`
<a id="insn-00bad088"></a> `00bad088` | `21 b0 47 f9` | ldr x1,[x1, #0xf60] | `FALL_THROUGH`
<a id="insn-00bad08c"></a> `00bad08c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bad090"></a> `00bad090` | `48 b1 02 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad094"></a> `00bad094` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bad098"></a> `00bad098` | `01 04 80 52` | mov w1,#0x20 | `FALL_THROUGH`
<a id="insn-00bad09c"></a> `00bad09c` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bad0a0"></a> `00bad0a0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bad0a4"></a> `00bad0a4` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-00bad0a8"></a> `00bad0a8` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bad0ac"></a> `00bad0ac` | `45 b1 02 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad0b0"></a> `00bad0b0` | `03 1f 00 12` | and w3,w24,#0xff | `FALL_THROUGH`
<a id="insn-00bad0b4"></a> `00bad0b4` | `c3 92 00 b9` | str w3,[x22, #0x90] | `FALL_THROUGH`
<a id="insn-00bad0b8"></a> `00bad0b8` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bad0bc"></a> `00bad0bc` | `84 3e 40 92` | and x4,x20,#0xffff | `FALL_THROUGH`
<a id="insn-00bad0c0"></a> `00bad0c0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bad0c4"></a> `00bad0c4` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bad0c8"></a> `00bad0c8` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bad0cc"></a> `00bad0cc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bad0d0"></a> `00bad0d0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bad0d4"></a> `00bad0d4` | `00 01 00 b5` | cbnz x0,0x00bad0f4 | `CONDITIONAL_JUMP`
<a id="insn-00bad0d8"></a> `00bad0d8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad0dc"></a> `00bad0dc` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00bad0e0"></a> `00bad0e0` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad0e4"></a> `00bad0e4` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad0e8"></a> `00bad0e8` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bad0ec"></a> `00bad0ec` | `01 01 09 2a` | orr w1,w8,w9 | `FALL_THROUGH`
<a id="insn-00bad0f0"></a> `00bad0f0` | `38 b1 02 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad0f4"></a> `00bad0f4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad0f8"></a> `00bad0f8` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad0fc"></a> `00bad0fc` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad100"></a> `00bad100` | `09 15 40 f9` | ldr x9,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bad104"></a> `00bad104` | `c9 02 00 b4` | cbz x9,0x00bad15c | `CONDITIONAL_JUMP`
<a id="insn-00bad108"></a> `00bad108` | `09 21 40 b9` | ldr w9,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bad10c"></a> `00bad10c` | `89 02 00 35` | cbnz w9,0x00bad15c | `CONDITIONAL_JUMP`
<a id="insn-00bad110"></a> `00bad110` | `08 25 40 39` | ldrb w8,[x8, #0x9] | `FALL_THROUGH`
<a id="insn-00bad114"></a> `00bad114` | `48 02 28 36` | tbz w8,#0x5,0x00bad15c | `CONDITIONAL_JUMP`
<a id="insn-00bad118"></a> `00bad118` | `c2 c4 02 94` | bl 0x00c5e420 | `UNCONDITIONAL_CALL`
<a id="insn-00bad11c"></a> `00bad11c` | `00 02 00 37` | tbnz w0,#0x0,0x00bad15c | `CONDITIONAL_JUMP`
<a id="insn-00bad120"></a> `00bad120` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad124"></a> `00bad124` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad128"></a> `00bad128` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad12c"></a> `00bad12c` | `00 15 40 f9` | ldr x0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bad130"></a> `00bad130` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bad134"></a> `00bad134` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bad138"></a> `00bad138` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bad13c"></a> `00bad13c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bad140"></a> `00bad140` | `e1 00 00 54` | b.ne 0x00bad15c | `CONDITIONAL_JUMP`
<a id="insn-00bad144"></a> `00bad144` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bad148"></a> `00bad148` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bad14c"></a> `00bad14c` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bad150"></a> `00bad150` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bad154"></a> `00bad154` | `01 01 00 32` | orr w1,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bad158"></a> `00bad158` | `1e b1 02 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad15c"></a> `00bad15c` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bad160"></a> `00bad160` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bad164"></a> `00bad164` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bad168"></a> `00bad168` | `21 01 00 54` | b.ne 0x00bad18c | `CONDITIONAL_JUMP`
<a id="insn-00bad16c"></a> `00bad16c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bad170"></a> `00bad170` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bad174"></a> `00bad174` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bad178"></a> `00bad178` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bad17c"></a> `00bad17c` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bad180"></a> `00bad180` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bad184"></a> `00bad184` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bad188"></a> `00bad188` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bad18c"></a> `00bad18c` | `21 b0 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bacfdc`](#insn-00bacfdc) 範囲 `[['00bacfdc', '00bacfeb']]`
  - `FALL_THROUGH` [`00bacfe8`](#insn-00bacfe8) → [`00bacfec`](#insn-00bacfec)
- ブロック [`00bacfec`](#insn-00bacfec) 範囲 `[['00bacfec', '00bacfef']]`
  - `FALL_THROUGH` [`00bacfec`](#insn-00bacfec) → [`00bacff0`](#insn-00bacff0)
- ブロック [`00bacff0`](#insn-00bacff0) 範囲 `[['00bacff0', '00bacfff']]`
  - `FALL_THROUGH` [`00bacffc`](#insn-00bacffc) → [`00bad000`](#insn-00bad000)
- ブロック [`00bad000`](#insn-00bad000) 範囲 `[['00bad000', '00bad003']]`
  - `FALL_THROUGH` [`00bad000`](#insn-00bad000) → [`00bad004`](#insn-00bad004)
- ブロック [`00bad004`](#insn-00bad004) 範囲 `[['00bad004', '00bad013']]`
  - `FALL_THROUGH` [`00bad010`](#insn-00bad010) → [`00bad014`](#insn-00bad014)
- ブロック [`00bad014`](#insn-00bad014) 範囲 `[['00bad014', '00bad01b']]`
  - `CONDITIONAL_JUMP` [`00bad018`](#insn-00bad018) → [`00bad0f4`](#insn-00bad0f4)
  - `FALL_THROUGH` [`00bad018`](#insn-00bad018) → [`00bad01c`](#insn-00bad01c)
- ブロック [`00bad01c`](#insn-00bad01c) 範囲 `[['00bad01c', '00bad027']]`
  - `CONDITIONAL_JUMP` [`00bad024`](#insn-00bad024) → [`00bad034`](#insn-00bad034)
  - `FALL_THROUGH` [`00bad024`](#insn-00bad024) → [`00bad028`](#insn-00bad028)
- ブロック [`00bad028`](#insn-00bad028) 範囲 `[['00bad028', '00bad033']]`
  - `FALL_THROUGH` [`00bad030`](#insn-00bad030) → [`00bad034`](#insn-00bad034)
- ブロック [`00bad034`](#insn-00bad034) 範囲 `[['00bad034', '00bad037']]`
  - `FALL_THROUGH` [`00bad034`](#insn-00bad034) → [`00bad038`](#insn-00bad038)
- ブロック [`00bad038`](#insn-00bad038) 範囲 `[['00bad038', '00bad057']]`
  - `FALL_THROUGH` [`00bad054`](#insn-00bad054) → [`00bad058`](#insn-00bad058)
- ブロック [`00bad058`](#insn-00bad058) 範囲 `[['00bad058', '00bad05b']]`
  - `FALL_THROUGH` [`00bad058`](#insn-00bad058) → [`00bad05c`](#insn-00bad05c)
- ブロック [`00bad05c`](#insn-00bad05c) 範囲 `[['00bad05c', '00bad077']]`
  - `CONDITIONAL_JUMP` [`00bad074`](#insn-00bad074) → [`00bad0b8`](#insn-00bad0b8)
  - `FALL_THROUGH` [`00bad074`](#insn-00bad074) → [`00bad078`](#insn-00bad078)
- ブロック [`00bad078`](#insn-00bad078) 範囲 `[['00bad078', '00bad07b']]`
  - `FALL_THROUGH` [`00bad078`](#insn-00bad078) → [`00bad07c`](#insn-00bad07c)
- ブロック [`00bad07c`](#insn-00bad07c) 範囲 `[['00bad07c', '00bad07f']]`
  - `FALL_THROUGH` [`00bad07c`](#insn-00bad07c) → [`00bad080`](#insn-00bad080)
- ブロック [`00bad080`](#insn-00bad080) 範囲 `[['00bad080', '00bad09f']]`
  - `FALL_THROUGH` [`00bad09c`](#insn-00bad09c) → [`00bad0a0`](#insn-00bad0a0)
- ブロック [`00bad0a0`](#insn-00bad0a0) 範囲 `[['00bad0a0', '00bad0a3']]`
  - `FALL_THROUGH` [`00bad0a0`](#insn-00bad0a0) → [`00bad0a4`](#insn-00bad0a4)
- ブロック [`00bad0a4`](#insn-00bad0a4) 範囲 `[['00bad0a4', '00bad0a7']]`
  - `FALL_THROUGH` [`00bad0a4`](#insn-00bad0a4) → [`00bad0a8`](#insn-00bad0a8)
- ブロック [`00bad0a8`](#insn-00bad0a8) 範囲 `[['00bad0a8', '00bad0ab']]`
  - `FALL_THROUGH` [`00bad0a8`](#insn-00bad0a8) → [`00bad0ac`](#insn-00bad0ac)
- ブロック [`00bad0ac`](#insn-00bad0ac) 範囲 `[['00bad0ac', '00bad0af']]`
  - `FALL_THROUGH` [`00bad0ac`](#insn-00bad0ac) → [`00bad0b0`](#insn-00bad0b0)
- ブロック [`00bad0b0`](#insn-00bad0b0) 範囲 `[['00bad0b0', '00bad0b7']]`
  - `FALL_THROUGH` [`00bad0b4`](#insn-00bad0b4) → [`00bad0b8`](#insn-00bad0b8)
- ブロック [`00bad0b8`](#insn-00bad0b8) 範囲 `[['00bad0b8', '00bad0bb']]`
  - `FALL_THROUGH` [`00bad0b8`](#insn-00bad0b8) → [`00bad0bc`](#insn-00bad0bc)
- ブロック [`00bad0bc`](#insn-00bad0bc) 範囲 `[['00bad0bc', '00bad0bf']]`
  - `FALL_THROUGH` [`00bad0bc`](#insn-00bad0bc) → [`00bad0c0`](#insn-00bad0c0)
- ブロック [`00bad0c0`](#insn-00bad0c0) 範囲 `[['00bad0c0', '00bad0c3']]`
  - `FALL_THROUGH` [`00bad0c0`](#insn-00bad0c0) → [`00bad0c4`](#insn-00bad0c4)
- ブロック [`00bad0c4`](#insn-00bad0c4) 範囲 `[['00bad0c4', '00bad0d7']]`
  - `CONDITIONAL_JUMP` [`00bad0d4`](#insn-00bad0d4) → [`00bad0f4`](#insn-00bad0f4)
  - `FALL_THROUGH` [`00bad0d4`](#insn-00bad0d4) → [`00bad0d8`](#insn-00bad0d8)
- ブロック [`00bad0d8`](#insn-00bad0d8) 範囲 `[['00bad0d8', '00bad0f3']]`
  - `FALL_THROUGH` [`00bad0f0`](#insn-00bad0f0) → [`00bad0f4`](#insn-00bad0f4)
- ブロック [`00bad0f4`](#insn-00bad0f4) 範囲 `[['00bad0f4', '00bad107']]`
  - `CONDITIONAL_JUMP` [`00bad104`](#insn-00bad104) → [`00bad15c`](#insn-00bad15c)
  - `FALL_THROUGH` [`00bad104`](#insn-00bad104) → [`00bad108`](#insn-00bad108)
- ブロック [`00bad108`](#insn-00bad108) 範囲 `[['00bad108', '00bad10f']]`
  - `CONDITIONAL_JUMP` [`00bad10c`](#insn-00bad10c) → [`00bad15c`](#insn-00bad15c)
  - `FALL_THROUGH` [`00bad10c`](#insn-00bad10c) → [`00bad110`](#insn-00bad110)
- ブロック [`00bad110`](#insn-00bad110) 範囲 `[['00bad110', '00bad117']]`
  - `CONDITIONAL_JUMP` [`00bad114`](#insn-00bad114) → [`00bad15c`](#insn-00bad15c)
  - `FALL_THROUGH` [`00bad114`](#insn-00bad114) → [`00bad118`](#insn-00bad118)
- ブロック [`00bad118`](#insn-00bad118) 範囲 `[['00bad118', '00bad11f']]`
  - `CONDITIONAL_JUMP` [`00bad11c`](#insn-00bad11c) → [`00bad15c`](#insn-00bad15c)
  - `FALL_THROUGH` [`00bad11c`](#insn-00bad11c) → [`00bad120`](#insn-00bad120)
- ブロック [`00bad120`](#insn-00bad120) 範囲 `[['00bad120', '00bad12b']]`
  - `FALL_THROUGH` [`00bad128`](#insn-00bad128) → [`00bad12c`](#insn-00bad12c)
- ブロック [`00bad12c`](#insn-00bad12c) 範囲 `[['00bad12c', '00bad12f']]`
  - `FALL_THROUGH` [`00bad12c`](#insn-00bad12c) → [`00bad130`](#insn-00bad130)
- ブロック [`00bad130`](#insn-00bad130) 範囲 `[['00bad130', '00bad143']]`
  - `CONDITIONAL_JUMP` [`00bad140`](#insn-00bad140) → [`00bad15c`](#insn-00bad15c)
  - `FALL_THROUGH` [`00bad140`](#insn-00bad140) → [`00bad144`](#insn-00bad144)
- ブロック [`00bad144`](#insn-00bad144) 範囲 `[['00bad144', '00bad147']]`
  - `FALL_THROUGH` [`00bad144`](#insn-00bad144) → [`00bad148`](#insn-00bad148)
- ブロック [`00bad148`](#insn-00bad148) 範囲 `[['00bad148', '00bad14b']]`
  - `FALL_THROUGH` [`00bad148`](#insn-00bad148) → [`00bad14c`](#insn-00bad14c)
- ブロック [`00bad14c`](#insn-00bad14c) 範囲 `[['00bad14c', '00bad14f']]`
  - `FALL_THROUGH` [`00bad14c`](#insn-00bad14c) → [`00bad150`](#insn-00bad150)
- ブロック [`00bad150`](#insn-00bad150) 範囲 `[['00bad150', '00bad15b']]`
  - `FALL_THROUGH` [`00bad158`](#insn-00bad158) → [`00bad15c`](#insn-00bad15c)
- ブロック [`00bad15c`](#insn-00bad15c) 範囲 `[['00bad15c', '00bad16b']]`
  - `CONDITIONAL_JUMP` [`00bad168`](#insn-00bad168) → [`00bad18c`](#insn-00bad18c)
  - `FALL_THROUGH` [`00bad168`](#insn-00bad168) → [`00bad16c`](#insn-00bad16c)
- ブロック [`00bad16c`](#insn-00bad16c) 範囲 `[['00bad16c', '00bad16f']]`
  - `FALL_THROUGH` [`00bad16c`](#insn-00bad16c) → [`00bad170`](#insn-00bad170)
- ブロック [`00bad170`](#insn-00bad170) 範囲 `[['00bad170', '00bad17f']]`
  - `FALL_THROUGH` [`00bad17c`](#insn-00bad17c) → [`00bad180`](#insn-00bad180)
- ブロック [`00bad180`](#insn-00bad180) 範囲 `[['00bad180', '00bad183']]`
  - `FALL_THROUGH` [`00bad180`](#insn-00bad180) → [`00bad184`](#insn-00bad184)
- ブロック [`00bad184`](#insn-00bad184) 範囲 `[['00bad184', '00bad18b']]`
- ブロック [`00bad18c`](#insn-00bad18c) 範囲 `[['00bad18c', '00bad18f']]`

## 命令位置別の参照

- [`00bacfe0`](#insn-00bacfe0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacfe4`](#insn-00bacfe4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacfe8`](#insn-00bacfe8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacfec`](#insn-00bacfec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bacff0`](#insn-00bacff0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad004`](#insn-00bad004) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad018`](#insn-00bad018) → [`00bad0f4`](#insn-00bad0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad024`](#insn-00bad024) → [`00bad034`](#insn-00bad034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad028`](#insn-00bad028) → [`00c5a220`](../00c5a/00c5a220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a220` · 推定シンボル `None` · 推定型 `None`
- [`00bad03c`](#insn-00bad03c) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bad044`](#insn-00bad044) → `00c9cb68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bad044`](#insn-00bad044) → `01128ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bad04c`](#insn-00bad04c) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bad058`](#insn-00bad058) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bad074`](#insn-00bad074) → [`00bad0b8`](#insn-00bad0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad080`](#insn-00bad080) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bad088`](#insn-00bad088) → `00c9bf60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bad088`](#insn-00bad088) → `01129158`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIcE2idE` · 推定型 `undefined8`
- [`00bad090`](#insn-00bad090) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bad0ac`](#insn-00bad0ac) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bad0d4`](#insn-00bad0d4) → [`00bad0f4`](#insn-00bad0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad0f0`](#insn-00bad0f0) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bad104`](#insn-00bad104) → [`00bad15c`](#insn-00bad15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad10c`](#insn-00bad10c) → [`00bad15c`](#insn-00bad15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad114`](#insn-00bad114) → [`00bad15c`](#insn-00bad15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad118`](#insn-00bad118) → [`00c5e420`](../00c5e/00c5e420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e420` · 推定シンボル `None` · 推定型 `None`
- [`00bad11c`](#insn-00bad11c) → [`00bad15c`](#insn-00bad15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad140`](#insn-00bad140) → [`00bad15c`](#insn-00bad15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad158`](#insn-00bad158) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bad160`](#insn-00bad160) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad168`](#insn-00bad168) → [`00bad18c`](#insn-00bad18c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad170`](#insn-00bad170) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad174`](#insn-00bad174) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad178`](#insn-00bad178) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad17c`](#insn-00bad17c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad180`](#insn-00bad180) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad18c`](#insn-00bad18c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bacfe0`](#insn-00bacfe0)

~~~json
{
  "source": "00bacfe0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacfe4`](#insn-00bacfe4)

~~~json
{
  "source": "00bacfe4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacfe8`](#insn-00bacfe8)

~~~json
{
  "source": "00bacfe8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacfec`](#insn-00bacfec)

~~~json
{
  "source": "00bacfec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bacff0`](#insn-00bacff0)

~~~json
{
  "source": "00bacff0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad004`](#insn-00bad004)

~~~json
{
  "source": "00bad004",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad018`](#insn-00bad018)

~~~json
{
  "source": "00bad018",
  "target": "00bad0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad024`](#insn-00bad024)

~~~json
{
  "source": "00bad024",
  "target": "00bad034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad028`](#insn-00bad028)

~~~json
{
  "source": "00bad028",
  "target": "00c5a220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad03c`](#insn-00bad03c)

~~~json
{
  "source": "00bad03c",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad044`](#insn-00bad044)

~~~json
{
  "source": "00bad044",
  "target": "00c9cb68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cb68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bad044`](#insn-00bad044)

~~~json
{
  "source": "00bad044",
  "target": "01128ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bad04c`](#insn-00bad04c)

~~~json
{
  "source": "00bad04c",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad058`](#insn-00bad058)

~~~json
{
  "source": "00bad058",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad074`](#insn-00bad074)

~~~json
{
  "source": "00bad074",
  "target": "00bad0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad080`](#insn-00bad080)

~~~json
{
  "source": "00bad080",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad088`](#insn-00bad088)

~~~json
{
  "source": "00bad088",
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
- 参照命令 [`00bad088`](#insn-00bad088)

~~~json
{
  "source": "00bad088",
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
- 参照命令 [`00bad090`](#insn-00bad090)

~~~json
{
  "source": "00bad090",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad0ac`](#insn-00bad0ac)

~~~json
{
  "source": "00bad0ac",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad0d4`](#insn-00bad0d4)

~~~json
{
  "source": "00bad0d4",
  "target": "00bad0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad0f0`](#insn-00bad0f0)

~~~json
{
  "source": "00bad0f0",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad104`](#insn-00bad104)

~~~json
{
  "source": "00bad104",
  "target": "00bad15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad10c`](#insn-00bad10c)

~~~json
{
  "source": "00bad10c",
  "target": "00bad15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad114`](#insn-00bad114)

~~~json
{
  "source": "00bad114",
  "target": "00bad15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad118`](#insn-00bad118)

~~~json
{
  "source": "00bad118",
  "target": "00c5e420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad11c`](#insn-00bad11c)

~~~json
{
  "source": "00bad11c",
  "target": "00bad15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad140`](#insn-00bad140)

~~~json
{
  "source": "00bad140",
  "target": "00bad15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad158`](#insn-00bad158)

~~~json
{
  "source": "00bad158",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad160`](#insn-00bad160)

~~~json
{
  "source": "00bad160",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad168`](#insn-00bad168)

~~~json
{
  "source": "00bad168",
  "target": "00bad18c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad170`](#insn-00bad170)

~~~json
{
  "source": "00bad170",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad174`](#insn-00bad174)

~~~json
{
  "source": "00bad174",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad178`](#insn-00bad178)

~~~json
{
  "source": "00bad178",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad17c`](#insn-00bad17c)

~~~json
{
  "source": "00bad17c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad180`](#insn-00bad180)

~~~json
{
  "source": "00bad180",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad18c`](#insn-00bad18c)

~~~json
{
  "source": "00bad18c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
