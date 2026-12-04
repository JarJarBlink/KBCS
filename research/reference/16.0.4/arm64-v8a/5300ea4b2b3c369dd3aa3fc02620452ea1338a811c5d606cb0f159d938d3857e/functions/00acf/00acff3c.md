# 00acff3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acfcb8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acf/00acfcb8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0065.md#compare-4ea2fac2b430711f6e115db7442f5352)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acff3c",
  "name": "FUN_00acff3c",
  "size": 412,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3e6064ff2a5c23710a64ee4033f129e0485092e6529da2be91ee43e093ccdea2",
  "source_text_sha256": "3e6064ff2a5c23710a64ee4033f129e0485092e6529da2be91ee43e093ccdea2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acff3c",
        "00ad00d3"
      ],
      [
        "00ad0104",
        "00ad0107"
      ]
    ],
    "bytes_sha256": "a26b01f578beaa2c76b8a3ac01ff3b6412268ececd284495b415047e9a0767bb",
    "instruction_count": 103,
    "instruction_bytes": 412,
    "body_bytes": 412,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006627ec](../00662/006627ec.md)
- [00662890](../00662/00662890.md)
- [00662934](../00662/00662934.md)
- [007cdfe8](../007cd/007cdfe8.md)
- [007df9bc](../007df/007df9bc.md)
- [008c55f8](../008c5/008c55f8.md)
- [00a492b0](../00a49/00a492b0.md)
- [00acd8b8](../00acd/00acd8b8.md)
- [00ad0108](../00ad0/00ad0108.md)
- [00ad04a0](../00ad0/00ad04a0.md)
- [00ad1c40](../00ad1/00ad1c40.md)

## 呼び出し先

- [00470bb0](../00470/00470bb0.md)
- [008037b4](../00803/008037b4.md)
- [00aec104](../00aec/00aec104.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59330](../00c59/00c59330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2748 bytes

~~~c

uint FUN_00acff3c(long param_1,int param_2)

{
  void *__src;
  void *pvVar1;
  size_t __n;
  long lVar2;
  long *plVar3;
  bool bVar4;
  int iVar5;
  uint uVar6;
  void *__dest;
  size_t sVar7;
  long *plVar8;
  long *plVar9;
  undefined8 local_80;
  undefined8 local_78;
  undefined8 uStack_70;
  long local_68;
  
  lVar2 = tpidr_el0;
  local_68 = *(long *)(lVar2 + 0x28);
                    /* try { // try from 00acff6c to 00bcff9f has its CatchHandler @ 00ad0cd4 */
  iVar5 = FUN_008037b4(0);
  if ((0x13 < iVar5 + 0x19U) || ((0x87c01U >> (ulong)(iVar5 + 0x19U & 0x1f) & 1) == 0)) {
    plVar8 = *(long **)(param_1 + 0x33c0);
                    /* try { // try from 00acffa0 to 00bcffab has its CatchHandler @ 00ad0998 */
    while (plVar8 != (long *)(param_1 + 0x33c8)) {
      __src = (void *)plVar8[5];
      pvVar1 = (void *)plVar8[6];
      local_78 = 0;
      uStack_70 = 0;
      __n = (long)pvVar1 - (long)__src;
                    /* try { // try from 00acffd0 to 00bcffeb has its CatchHandler @ 00ad0c6c */
      local_80 = 0;
      if (__n != 0) {
        if ((long)__n < 0) {
          if (*(long *)(lVar2 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
            FUN_00470bb0(&local_80);
          }
          goto LAB_00ad0104;
        }
        __dest = (void *)_Znwm(__n);
                    /* try { // try from 00acffec to 00bcfff7 has its CatchHandler @ 00ad0960 */
        memcpy(__dest,__src,__n);
                    /* try { // try from 00acfff8 to 00bd0017 has its CatchHandler @ 00ad090c */
        if (pvVar1 != __src) {
          sVar7 = 0;
          do {
            if (*(int *)((long)__dest + sVar7) == param_2) {
              _ZdlPv(__dest);
              uVar6 = 1;
              goto LAB_00ad008c;
            }
            sVar7 = sVar7 + 4;
          } while (__n != sVar7);
        }
                    /* try { // try from 00ad0018 to 00bd0167 has its CatchHandler @ 00acdee4 */
        _ZdlPv(__dest);
      }
      plVar3 = (long *)plVar8[1];
      plVar9 = plVar8;
      if ((long *)plVar8[1] == (long *)0x0) {
        do {
          plVar8 = (long *)plVar9[2];
          bVar4 = (long *)*plVar8 != plVar9;
          plVar9 = plVar8;
        } while (bVar4);
      }
      else {
        do {
          plVar8 = plVar3;
          plVar3 = (long *)*plVar8;
        } while ((long *)*plVar8 != (long *)0x0);
      }
    }
    if (999999999 < param_2) {
      uVar6 = FUN_00aec104(param_1,param_2);
      uVar6 = ~uVar6 >> 0x1f;
      goto LAB_00ad008c;
    }
  }
  uVar6 = 0;
LAB_00ad008c:
  if (*(long *)(lVar2 + 0x28) == local_68) {
    return uVar6;
  }
LAB_00ad0104:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acff3c"></a> `00acff3c` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00acff40"></a> `00acff40` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acff44"></a> `00acff44` | `fc 6f 04 a9` | stp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acff48"></a> `00acff48` | `fa 67 05 a9` | stp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acff4c"></a> `00acff4c` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acff50"></a> `00acff50` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acff54"></a> `00acff54` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00acff58"></a> `00acff58` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acff5c"></a> `00acff5c` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acff60"></a> `00acff60` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00acff64"></a> `00acff64` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00acff68"></a> `00acff68` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00acff6c"></a> `00acff6c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00acff70"></a> `00acff70` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acff74"></a> `00acff74` | `10 ce f4 97` | bl 0x008037b4 | `UNCONDITIONAL_CALL`
<a id="insn-00acff78"></a> `00acff78` | `08 64 00 11` | add w8,w0,#0x19 | `FALL_THROUGH`
<a id="insn-00acff7c"></a> `00acff7c` | `1f 51 00 71` | cmp w8,#0x14 | `FALL_THROUGH`
<a id="insn-00acff80"></a> `00acff80` | `a2 00 00 54` | b.cs 0x00acff94 | `CONDITIONAL_JUMP`
<a id="insn-00acff84"></a> `00acff84` | `29 80 8f 52` | mov w9,#0x7c01 | `FALL_THROUGH`
<a id="insn-00acff88"></a> `00acff88` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00acff8c"></a> `00acff8c` | `28 25 c8 1a` | lsr w8,w9,w8 | `FALL_THROUGH`
<a id="insn-00acff90"></a> `00acff90` | `c8 07 00 37` | tbnz w8,#0x0,0x00ad0088 | `CONDITIONAL_JUMP`
<a id="insn-00acff94"></a> `00acff94` | `9b e2 59 f9` | ldr x27,[x20, #0x33c0] | `FALL_THROUGH`
<a id="insn-00acff98"></a> `00acff98` | `08 79 86 52` | mov w8,#0x33c8 | `FALL_THROUGH`
<a id="insn-00acff9c"></a> `00acff9c` | `9a 02 08 8b` | add x26,x20,x8 | `FALL_THROUGH`
<a id="insn-00acffa0"></a> `00acffa0` | `7f 03 1a eb` | cmp x27,x26 | `FALL_THROUGH`
<a id="insn-00acffa4"></a> `00acffa4` | `e0 05 00 54` | b.eq 0x00ad0060 | `CONDITIONAL_JUMP`
<a id="insn-00acffa8"></a> `00acffa8` | `f9 23 00 91` | add x25,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acffac"></a> `00acffac` | `04 00 00 14` | b 0x00acffbc | `UNCONDITIONAL_JUMP`
<a id="insn-00acffb0"></a> `00acffb0` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-00acffb4"></a> `00acffb4` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-00acffb8"></a> `00acffb8` | `40 05 00 54` | b.eq 0x00ad0060 | `CONDITIONAL_JUMP`
<a id="insn-00acffbc"></a> `00acffbc` | `77 f3 42 a9` | ldp x23,x28,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00acffc0"></a> `00acffc0` | `68 43 40 79` | ldrh w8,[x27, #0x20] | `FALL_THROUGH`
<a id="insn-00acffc4"></a> `00acffc4` | `3f 7f 01 a9` | stp xzr,xzr,[x25, #0x10] | `FALL_THROUGH`
<a id="insn-00acffc8"></a> `00acffc8` | `e8 13 00 79` | strh w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acffcc"></a> `00acffcc` | `95 03 17 eb` | subs x21,x28,x23 | `FALL_THROUGH`
<a id="insn-00acffd0"></a> `00acffd0` | `3f 83 00 f8` | stur xzr,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00acffd4"></a> `00acffd4` | `60 02 00 54` | b.eq 0x00ad0020 | `CONDITIONAL_JUMP`
<a id="insn-00acffd8"></a> `00acffd8` | `35 07 f8 b7` | tbnz x21,#0x3f,0x00ad00bc | `CONDITIONAL_JUMP`
<a id="insn-00acffdc"></a> `00acffdc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acffe0"></a> `00acffe0` | `78 24 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00acffe4"></a> `00acffe4` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acffe8"></a> `00acffe8` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00acffec"></a> `00acffec` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00acfff0"></a> `00acfff0` | `d0 24 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00acfff4"></a> `00acfff4` | `9f 03 17 eb` | cmp x28,x23 | `FALL_THROUGH`
<a id="insn-00acfff8"></a> `00acfff8` | `00 01 00 54` | b.eq 0x00ad0018 | `CONDITIONAL_JUMP`
<a id="insn-00acfffc"></a> `00acfffc` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00ad0000"></a> `00ad0000` | `c9 6a 68 b8` | ldr w9,[x22, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ad0004"></a> `00ad0004` | `3f 01 13 6b` | cmp w9,w19 | `FALL_THROUGH`
<a id="insn-00ad0008"></a> `00ad0008` | `40 02 00 54` | b.eq 0x00ad0050 | `CONDITIONAL_JUMP`
<a id="insn-00ad000c"></a> `00ad000c` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ad0010"></a> `00ad0010` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00ad0014"></a> `00ad0014` | `61 ff ff 54` | b.ne 0x00ad0000 | `CONDITIONAL_JUMP`
<a id="insn-00ad0018"></a> `00ad0018` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00ad001c"></a> `00ad001c` | `71 24 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ad0020"></a> `00ad0020` | `69 07 40 f9` | ldr x9,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-00ad0024"></a> `00ad0024` | `a9 00 00 b4` | cbz x9,0x00ad0038 | `CONDITIONAL_JUMP`
<a id="insn-00ad0028"></a> `00ad0028` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00ad002c"></a> `00ad002c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00ad0030"></a> `00ad0030` | `c9 ff ff b5` | cbnz x9,0x00ad0028 | `CONDITIONAL_JUMP`
<a id="insn-00ad0034"></a> `00ad0034` | `df ff ff 17` | b 0x00acffb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0038"></a> `00ad0038` | `68 0b 40 f9` | ldr x8,[x27, #0x10] | `FALL_THROUGH`
<a id="insn-00ad003c"></a> `00ad003c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00ad0040"></a> `00ad0040` | `3f 01 1b eb` | cmp x9,x27 | `FALL_THROUGH`
<a id="insn-00ad0044"></a> `00ad0044` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-00ad0048"></a> `00ad0048` | `81 ff ff 54` | b.ne 0x00ad0038 | `CONDITIONAL_JUMP`
<a id="insn-00ad004c"></a> `00ad004c` | `d9 ff ff 17` | b 0x00acffb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0050"></a> `00ad0050` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00ad0054"></a> `00ad0054` | `63 24 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00ad0058"></a> `00ad0058` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ad005c"></a> `00ad005c` | `0c 00 00 14` | b 0x00ad008c | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0060"></a> `00ad0060` | `08 40 99 52` | mov w8,#0xca00 | `FALL_THROUGH`
<a id="insn-00ad0064"></a> `00ad0064` | `48 73 a7 72` | movk w8,#0x3b9a, LSL #16 | `FALL_THROUGH`
<a id="insn-00ad0068"></a> `00ad0068` | `7f 02 08 6b` | cmp w19,w8 | `FALL_THROUGH`
<a id="insn-00ad006c"></a> `00ad006c` | `eb 00 00 54` | b.lt 0x00ad0088 | `CONDITIONAL_JUMP`
<a id="insn-00ad0070"></a> `00ad0070` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ad0074"></a> `00ad0074` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-00ad0078"></a> `00ad0078` | `23 70 00 94` | bl 0x00aec104 | `UNCONDITIONAL_CALL`
<a id="insn-00ad007c"></a> `00ad007c` | `e8 03 20 2a` | mvn w8,w0 | `FALL_THROUGH`
<a id="insn-00ad0080"></a> `00ad0080` | `00 7d 1f 53` | lsr w0,w8,#0x1f | `FALL_THROUGH`
<a id="insn-00ad0084"></a> `00ad0084` | `02 00 00 14` | b 0x00ad008c | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0088"></a> `00ad0088` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ad008c"></a> `00ad008c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00ad0090"></a> `00ad0090` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ad0094"></a> `00ad0094` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ad0098"></a> `00ad0098` | `61 03 00 54` | b.ne 0x00ad0104 | `CONDITIONAL_JUMP`
<a id="insn-00ad009c"></a> `00ad009c` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ad00a0"></a> `00ad00a0` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ad00a4"></a> `00ad00a4` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ad00a8"></a> `00ad00a8` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ad00ac"></a> `00ad00ac` | `fc 6f 44 a9` | ldp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ad00b0"></a> `00ad00b0` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ad00b4"></a> `00ad00b4` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00ad00b8"></a> `00ad00b8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ad00bc"></a> `00ad00bc` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00ad00c0"></a> `00ad00c0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ad00c4"></a> `00ad00c4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ad00c8"></a> `00ad00c8` | `e1 01 00 54` | b.ne 0x00ad0104 | `CONDITIONAL_JUMP`
<a id="insn-00ad00cc"></a> `00ad00cc` | `20 23 00 91` | add x0,x25,#0x8 | `FALL_THROUGH`
<a id="insn-00ad00d0"></a> `00ad00d0` | `b8 82 e6 97` | bl 0x00470bb0 | `CALL_TERMINATOR`
<a id="insn-00ad0104"></a> `00ad0104` | `43 24 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acff3c`](#insn-00acff3c) 範囲 `[['00acff3c', '00acff6b']]`
  - `FALL_THROUGH` [`00acff68`](#insn-00acff68) → [`00acff6c`](#insn-00acff6c)
- ブロック [`00acff6c`](#insn-00acff6c) 範囲 `[['00acff6c', '00acff83']]`
  - `CONDITIONAL_JUMP` [`00acff80`](#insn-00acff80) → [`00acff94`](#insn-00acff94)
  - `FALL_THROUGH` [`00acff80`](#insn-00acff80) → [`00acff84`](#insn-00acff84)
- ブロック [`00acff84`](#insn-00acff84) 範囲 `[['00acff84', '00acff93']]`
  - `CONDITIONAL_JUMP` [`00acff90`](#insn-00acff90) → [`00ad0088`](#insn-00ad0088)
  - `FALL_THROUGH` [`00acff90`](#insn-00acff90) → [`00acff94`](#insn-00acff94)
- ブロック [`00acff94`](#insn-00acff94) 範囲 `[['00acff94', '00acff9f']]`
  - `FALL_THROUGH` [`00acff9c`](#insn-00acff9c) → [`00acffa0`](#insn-00acffa0)
- ブロック [`00acffa0`](#insn-00acffa0) 範囲 `[['00acffa0', '00acffa7']]`
  - `CONDITIONAL_JUMP` [`00acffa4`](#insn-00acffa4) → [`00ad0060`](#insn-00ad0060)
  - `FALL_THROUGH` [`00acffa4`](#insn-00acffa4) → [`00acffa8`](#insn-00acffa8)
- ブロック [`00acffa8`](#insn-00acffa8) 範囲 `[['00acffa8', '00acffaf']]`
  - `UNCONDITIONAL_JUMP` [`00acffac`](#insn-00acffac) → [`00acffbc`](#insn-00acffbc)
- ブロック [`00acffb0`](#insn-00acffb0) 範囲 `[['00acffb0', '00acffbb']]`
  - `CONDITIONAL_JUMP` [`00acffb8`](#insn-00acffb8) → [`00ad0060`](#insn-00ad0060)
  - `FALL_THROUGH` [`00acffb8`](#insn-00acffb8) → [`00acffbc`](#insn-00acffbc)
- ブロック [`00acffbc`](#insn-00acffbc) 範囲 `[['00acffbc', '00acffcf']]`
  - `FALL_THROUGH` [`00acffcc`](#insn-00acffcc) → [`00acffd0`](#insn-00acffd0)
- ブロック [`00acffd0`](#insn-00acffd0) 範囲 `[['00acffd0', '00acffd7']]`
  - `CONDITIONAL_JUMP` [`00acffd4`](#insn-00acffd4) → [`00ad0020`](#insn-00ad0020)
  - `FALL_THROUGH` [`00acffd4`](#insn-00acffd4) → [`00acffd8`](#insn-00acffd8)
- ブロック [`00acffd8`](#insn-00acffd8) 範囲 `[['00acffd8', '00acffdb']]`
  - `CONDITIONAL_JUMP` [`00acffd8`](#insn-00acffd8) → [`00ad00bc`](#insn-00ad00bc)
  - `FALL_THROUGH` [`00acffd8`](#insn-00acffd8) → [`00acffdc`](#insn-00acffdc)
- ブロック [`00acffdc`](#insn-00acffdc) 範囲 `[['00acffdc', '00acffeb']]`
  - `FALL_THROUGH` [`00acffe8`](#insn-00acffe8) → [`00acffec`](#insn-00acffec)
- ブロック [`00acffec`](#insn-00acffec) 範囲 `[['00acffec', '00acfff7']]`
  - `FALL_THROUGH` [`00acfff4`](#insn-00acfff4) → [`00acfff8`](#insn-00acfff8)
- ブロック [`00acfff8`](#insn-00acfff8) 範囲 `[['00acfff8', '00acfffb']]`
  - `CONDITIONAL_JUMP` [`00acfff8`](#insn-00acfff8) → [`00ad0018`](#insn-00ad0018)
  - `FALL_THROUGH` [`00acfff8`](#insn-00acfff8) → [`00acfffc`](#insn-00acfffc)
- ブロック [`00acfffc`](#insn-00acfffc) 範囲 `[['00acfffc', '00acffff']]`
  - `FALL_THROUGH` [`00acfffc`](#insn-00acfffc) → [`00ad0000`](#insn-00ad0000)
- ブロック [`00ad0000`](#insn-00ad0000) 範囲 `[['00ad0000', '00ad000b']]`
  - `CONDITIONAL_JUMP` [`00ad0008`](#insn-00ad0008) → [`00ad0050`](#insn-00ad0050)
  - `FALL_THROUGH` [`00ad0008`](#insn-00ad0008) → [`00ad000c`](#insn-00ad000c)
- ブロック [`00ad000c`](#insn-00ad000c) 範囲 `[['00ad000c', '00ad0017']]`
  - `CONDITIONAL_JUMP` [`00ad0014`](#insn-00ad0014) → [`00ad0000`](#insn-00ad0000)
  - `FALL_THROUGH` [`00ad0014`](#insn-00ad0014) → [`00ad0018`](#insn-00ad0018)
- ブロック [`00ad0018`](#insn-00ad0018) 範囲 `[['00ad0018', '00ad001f']]`
  - `FALL_THROUGH` [`00ad001c`](#insn-00ad001c) → [`00ad0020`](#insn-00ad0020)
- ブロック [`00ad0020`](#insn-00ad0020) 範囲 `[['00ad0020', '00ad0027']]`
  - `CONDITIONAL_JUMP` [`00ad0024`](#insn-00ad0024) → [`00ad0038`](#insn-00ad0038)
  - `FALL_THROUGH` [`00ad0024`](#insn-00ad0024) → [`00ad0028`](#insn-00ad0028)
- ブロック [`00ad0028`](#insn-00ad0028) 範囲 `[['00ad0028', '00ad0033']]`
  - `CONDITIONAL_JUMP` [`00ad0030`](#insn-00ad0030) → [`00ad0028`](#insn-00ad0028)
  - `FALL_THROUGH` [`00ad0030`](#insn-00ad0030) → [`00ad0034`](#insn-00ad0034)
- ブロック [`00ad0034`](#insn-00ad0034) 範囲 `[['00ad0034', '00ad0037']]`
  - `UNCONDITIONAL_JUMP` [`00ad0034`](#insn-00ad0034) → [`00acffb0`](#insn-00acffb0)
- ブロック [`00ad0038`](#insn-00ad0038) 範囲 `[['00ad0038', '00ad004b']]`
  - `CONDITIONAL_JUMP` [`00ad0048`](#insn-00ad0048) → [`00ad0038`](#insn-00ad0038)
  - `FALL_THROUGH` [`00ad0048`](#insn-00ad0048) → [`00ad004c`](#insn-00ad004c)
- ブロック [`00ad004c`](#insn-00ad004c) 範囲 `[['00ad004c', '00ad004f']]`
  - `UNCONDITIONAL_JUMP` [`00ad004c`](#insn-00ad004c) → [`00acffb0`](#insn-00acffb0)
- ブロック [`00ad0050`](#insn-00ad0050) 範囲 `[['00ad0050', '00ad005f']]`
  - `UNCONDITIONAL_JUMP` [`00ad005c`](#insn-00ad005c) → [`00ad008c`](#insn-00ad008c)
- ブロック [`00ad0060`](#insn-00ad0060) 範囲 `[['00ad0060', '00ad006f']]`
  - `CONDITIONAL_JUMP` [`00ad006c`](#insn-00ad006c) → [`00ad0088`](#insn-00ad0088)
  - `FALL_THROUGH` [`00ad006c`](#insn-00ad006c) → [`00ad0070`](#insn-00ad0070)
- ブロック [`00ad0070`](#insn-00ad0070) 範囲 `[['00ad0070', '00ad0087']]`
  - `UNCONDITIONAL_JUMP` [`00ad0084`](#insn-00ad0084) → [`00ad008c`](#insn-00ad008c)
- ブロック [`00ad0088`](#insn-00ad0088) 範囲 `[['00ad0088', '00ad008b']]`
  - `FALL_THROUGH` [`00ad0088`](#insn-00ad0088) → [`00ad008c`](#insn-00ad008c)
- ブロック [`00ad008c`](#insn-00ad008c) 範囲 `[['00ad008c', '00ad009b']]`
  - `CONDITIONAL_JUMP` [`00ad0098`](#insn-00ad0098) → [`00ad0104`](#insn-00ad0104)
  - `FALL_THROUGH` [`00ad0098`](#insn-00ad0098) → [`00ad009c`](#insn-00ad009c)
- ブロック [`00ad009c`](#insn-00ad009c) 範囲 `[['00ad009c', '00ad00bb']]`
- ブロック [`00ad00bc`](#insn-00ad00bc) 範囲 `[['00ad00bc', '00ad00cb']]`
  - `CONDITIONAL_JUMP` [`00ad00c8`](#insn-00ad00c8) → [`00ad0104`](#insn-00ad0104)
  - `FALL_THROUGH` [`00ad00c8`](#insn-00ad00c8) → [`00ad00cc`](#insn-00ad00cc)
- ブロック [`00ad00cc`](#insn-00ad00cc) 範囲 `[['00ad00cc', '00ad00d3']]`
- ブロック [`00ad0104`](#insn-00ad0104) 範囲 `[['00ad0104', '00ad0107']]`

## 命令位置別の参照

- [`00acff40`](#insn-00acff40) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff44`](#insn-00acff44) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff48`](#insn-00acff48) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff4c`](#insn-00acff4c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff50`](#insn-00acff50) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff54`](#insn-00acff54) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff70`](#insn-00acff70) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff74`](#insn-00acff74) → [`008037b4`](../00803/008037b4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008037b4` · 推定シンボル `None` · 推定型 `None`
- [`00acff80`](#insn-00acff80) → [`00acff94`](#insn-00acff94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acff90`](#insn-00acff90) → [`00ad0088`](#insn-00ad0088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffa4`](#insn-00acffa4) → [`00ad0060`](#insn-00ad0060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffac`](#insn-00acffac) → [`00acffbc`](#insn-00acffbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffb8`](#insn-00acffb8) → [`00ad0060`](#insn-00ad0060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffc4`](#insn-00acffc4) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffc8`](#insn-00acffc8) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffd0`](#insn-00acffd0) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffd4`](#insn-00acffd4) → [`00ad0020`](#insn-00ad0020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffd8`](#insn-00acffd8) → [`00ad00bc`](#insn-00ad00bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acffe0`](#insn-00acffe0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00acfff0`](#insn-00acfff0) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00acfff8`](#insn-00acfff8) → [`00ad0018`](#insn-00ad0018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0008`](#insn-00ad0008) → [`00ad0050`](#insn-00ad0050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0014`](#insn-00ad0014) → [`00ad0000`](#insn-00ad0000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad001c`](#insn-00ad001c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ad0024`](#insn-00ad0024) → [`00ad0038`](#insn-00ad0038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0030`](#insn-00ad0030) → [`00ad0028`](#insn-00ad0028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0034`](#insn-00ad0034) → [`00acffb0`](#insn-00acffb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0048`](#insn-00ad0048) → [`00ad0038`](#insn-00ad0038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad004c`](#insn-00ad004c) → [`00acffb0`](#insn-00acffb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0054`](#insn-00ad0054) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00ad005c`](#insn-00ad005c) → [`00ad008c`](#insn-00ad008c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad006c`](#insn-00ad006c) → [`00ad0088`](#insn-00ad0088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0078`](#insn-00ad0078) → [`00aec104`](../00aec/00aec104.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aec104` · 推定シンボル `None` · 推定型 `None`
- [`00ad0084`](#insn-00ad0084) → [`00ad008c`](#insn-00ad008c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0090`](#insn-00ad0090) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0098`](#insn-00ad0098) → [`00ad0104`](#insn-00ad0104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad009c`](#insn-00ad009c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00a0`](#insn-00ad00a0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00a4`](#insn-00ad00a4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00a8`](#insn-00ad00a8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00ac`](#insn-00ad00ac) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00b0`](#insn-00ad00b0) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00c0`](#insn-00ad00c0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00c8`](#insn-00ad00c8) → [`00ad0104`](#insn-00ad0104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad00d0`](#insn-00ad00d0) → [`00470bb0`](../00470/00470bb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00470bb0` · 推定シンボル `None` · 推定型 `None`
- [`00ad0104`](#insn-00ad0104) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acff40`](#insn-00acff40)

~~~json
{
  "source": "00acff40",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff44`](#insn-00acff44)

~~~json
{
  "source": "00acff44",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff48`](#insn-00acff48)

~~~json
{
  "source": "00acff48",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff4c`](#insn-00acff4c)

~~~json
{
  "source": "00acff4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff50`](#insn-00acff50)

~~~json
{
  "source": "00acff50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff54`](#insn-00acff54)

~~~json
{
  "source": "00acff54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff70`](#insn-00acff70)

~~~json
{
  "source": "00acff70",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff74`](#insn-00acff74)

~~~json
{
  "source": "00acff74",
  "target": "008037b4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acff80`](#insn-00acff80)

~~~json
{
  "source": "00acff80",
  "target": "00acff94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acff90`](#insn-00acff90)

~~~json
{
  "source": "00acff90",
  "target": "00ad0088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffa4`](#insn-00acffa4)

~~~json
{
  "source": "00acffa4",
  "target": "00ad0060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffac`](#insn-00acffac)

~~~json
{
  "source": "00acffac",
  "target": "00acffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffb8`](#insn-00acffb8)

~~~json
{
  "source": "00acffb8",
  "target": "00ad0060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffc4`](#insn-00acffc4)

~~~json
{
  "source": "00acffc4",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffc8`](#insn-00acffc8)

~~~json
{
  "source": "00acffc8",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffd0`](#insn-00acffd0)

~~~json
{
  "source": "00acffd0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffd4`](#insn-00acffd4)

~~~json
{
  "source": "00acffd4",
  "target": "00ad0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffd8`](#insn-00acffd8)

~~~json
{
  "source": "00acffd8",
  "target": "00ad00bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acffe0`](#insn-00acffe0)

~~~json
{
  "source": "00acffe0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acfff0`](#insn-00acfff0)

~~~json
{
  "source": "00acfff0",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acfff8`](#insn-00acfff8)

~~~json
{
  "source": "00acfff8",
  "target": "00ad0018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0008`](#insn-00ad0008)

~~~json
{
  "source": "00ad0008",
  "target": "00ad0050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0014`](#insn-00ad0014)

~~~json
{
  "source": "00ad0014",
  "target": "00ad0000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad001c`](#insn-00ad001c)

~~~json
{
  "source": "00ad001c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad0024`](#insn-00ad0024)

~~~json
{
  "source": "00ad0024",
  "target": "00ad0038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0030`](#insn-00ad0030)

~~~json
{
  "source": "00ad0030",
  "target": "00ad0028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0034`](#insn-00ad0034)

~~~json
{
  "source": "00ad0034",
  "target": "00acffb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0048`](#insn-00ad0048)

~~~json
{
  "source": "00ad0048",
  "target": "00ad0038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad004c`](#insn-00ad004c)

~~~json
{
  "source": "00ad004c",
  "target": "00acffb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0054`](#insn-00ad0054)

~~~json
{
  "source": "00ad0054",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad005c`](#insn-00ad005c)

~~~json
{
  "source": "00ad005c",
  "target": "00ad008c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad006c`](#insn-00ad006c)

~~~json
{
  "source": "00ad006c",
  "target": "00ad0088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0078`](#insn-00ad0078)

~~~json
{
  "source": "00ad0078",
  "target": "00aec104",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad0084`](#insn-00ad0084)

~~~json
{
  "source": "00ad0084",
  "target": "00ad008c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0090`](#insn-00ad0090)

~~~json
{
  "source": "00ad0090",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0098`](#insn-00ad0098)

~~~json
{
  "source": "00ad0098",
  "target": "00ad0104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad009c`](#insn-00ad009c)

~~~json
{
  "source": "00ad009c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00a0`](#insn-00ad00a0)

~~~json
{
  "source": "00ad00a0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00a4`](#insn-00ad00a4)

~~~json
{
  "source": "00ad00a4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00a8`](#insn-00ad00a8)

~~~json
{
  "source": "00ad00a8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00ac`](#insn-00ad00ac)

~~~json
{
  "source": "00ad00ac",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00b0`](#insn-00ad00b0)

~~~json
{
  "source": "00ad00b0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00c0`](#insn-00ad00c0)

~~~json
{
  "source": "00ad00c0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00c8`](#insn-00ad00c8)

~~~json
{
  "source": "00ad00c8",
  "target": "00ad0104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad00d0`](#insn-00ad00d0)

~~~json
{
  "source": "00ad00d0",
  "target": "00470bb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad0104`](#insn-00ad0104)

~~~json
{
  "source": "00ad0104",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
