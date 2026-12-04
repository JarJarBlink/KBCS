# 00abf6ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abf428`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abf/00abf428.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-efe9ca53dcf5baae93721e1c93a88499)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abf6ac",
  "name": "FUN_00abf6ac",
  "size": 616,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "92fcf6f34ef31ae1ccc79fc88c75ed496d687c06ba071a67eb948ae484a03920",
  "source_text_sha256": "92fcf6f34ef31ae1ccc79fc88c75ed496d687c06ba071a67eb948ae484a03920",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abf6ac",
        "00abf913"
      ]
    ],
    "bytes_sha256": "672460f67569307d4264ea41e0694e89db30cdbbb80d9dabfa3a7fc30df9d6fa",
    "instruction_count": 154,
    "instruction_bytes": 616,
    "body_bytes": 616,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00603004](../00603/00603004.md)
- [00605654](../00605/00605654.md)
- [00606ee4](../00606/00606ee4.md)
- [0061492c](../00614/0061492c.md)
- [0064f0b8](../0064f/0064f0b8.md)
- [006ea99c](../006ea/006ea99c.md)
- [0075ef94](../0075e/0075ef94.md)
- [007cdfe8](../007cd/007cdfe8.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [00441230](../00441/00441230.md)
- [00470bb0](../00470/00470bb0.md)
- [00852654](../00852/00852654.md)
- [00aa510c](../00aa5/00aa510c.md)
- [00abdbc0](../00abd/00abdbc0.md)
- [00abf914](../00abf/00abf914.md)
- [00ac22cc](../00ac2/00ac22cc.md)
- [00b3f724](../00b3f/00b3f724.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59330](../00c59/00c59330.md)
- [00c59780](../00c59/00c59780.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5024 bytes

~~~c

void FUN_00abf6ac(long *param_1,undefined4 param_2)

{
  wchar_t *pwVar1;
  wchar_t *pwVar2;
  bool bVar3;
  long lVar4;
  ulong uVar5;
  wchar_t *pwVar6;
  ulong uVar7;
  long *plVar8;
  void *__dest;
  long *plVar9;
  long lVar10;
  long *plVar11;
  ulong uVar12;
  ulong uVar13;
  wchar_t __c;
  ulong uVar14;
  void *__src;
  long *plVar15;
  
  lVar4 = FUN_00852654();
  uVar5 = FUN_00b3f724(lVar4 + 0x2350,0x4c);
  if ((uVar5 & 1) != 0) {
    lVar4 = *param_1;
    lVar10 = param_1[1];
    if (lVar10 != lVar4) {
      uVar5 = 0;
      while (lVar10 != lVar4) {
        uVar14 = 0;
        bVar3 = false;
        do {
          pwVar2 = (wchar_t *)param_1[7];
          __c = (wchar_t)uVar14;
          pwVar6 = wmemchr((wchar_t *)param_1[6],__c,(long)pwVar2 - param_1[6] >> 2);
          if (pwVar6 != (wchar_t *)0x0) {
            pwVar2 = pwVar6;
          }
          if (pwVar2 == (wchar_t *)param_1[7]) {
            if ((ulong)(param_1[1] - *param_1 >> 3) <= uVar14) {
              FUN_00ac22cc(param_1);
LAB_00abf908:
                    /* WARNING: Subroutine does not return */
              FUN_00470bb0(param_1 + 0x12);
            }
                    /* try { // try from 00abf76c to 00bbf997 has its CatchHandler @ 00abf76c
                       catch() { ... } // from try @ 00abf76c with catch @ 00abf76c
                       catch() { ... } // from try @ 00abf9a0 with catch @ 00abf76c
                       catch() { ... } // from try @ 00abfaa8 with catch @ 00abf76c */
            uVar7 = FUN_00abdbc0(*(undefined8 *)(*param_1 + uVar14 * 8),param_1,param_2);
            if ((uVar7 & 1) != 0) {
              FUN_00abf914(param_1,uVar14 & 0xffffffff,1);
              plVar11 = (long *)param_1[10];
              plVar9 = param_1 + 10;
              while (plVar15 = plVar9, plVar11 != (long *)0x0) {
                while (plVar8 = plVar11, plVar9 = plVar8,
                      (long)*(int *)((long)plVar8 + 0x1c) <= (long)uVar14) {
                  if ((long)uVar14 <= (long)*(int *)((long)plVar8 + 0x1c)) goto LAB_00abf81c;
                  plVar11 = (long *)plVar8[1];
                  if ((long *)plVar8[1] == (long *)0x0) {
                    plVar15 = plVar8 + 1;
                    goto LAB_00abf7d0;
                  }
                }
                plVar11 = (long *)*plVar8;
              }
LAB_00abf7d0:
              plVar8 = (long *)_Znwm(0x28);
              *plVar8 = 0;
              plVar8[1] = 0;
              plVar8[2] = (long)plVar9;
              *plVar15 = (long)plVar8;
              plVar11 = (long *)param_1[9];
              *(wchar_t *)((long)plVar8 + 0x1c) = __c;
              *(undefined4 *)(plVar8 + 4) = 0;
              plVar9 = plVar8;
              if (*plVar11 != 0) {
                param_1[9] = *plVar11;
                plVar9 = (long *)*plVar15;
              }
              FUN_0043bf14(param_1[10],plVar9);
              param_1[0xb] = param_1[0xb] + 1;
LAB_00abf81c:
              *(undefined4 *)(plVar8 + 4) = 1;
              FUN_00aa510c(0x47,uVar14 & 0xffffffff,0,0,0);
              pwVar2 = (wchar_t *)param_1[0x13];
              if (pwVar2 < (wchar_t *)param_1[0x14]) {
                pwVar6 = pwVar2 + 1;
                *pwVar2 = __c;
              }
              else {
                __src = (void *)param_1[0x12];
                lVar4 = (long)pwVar2 - (long)__src >> 2;
                uVar7 = lVar4 + 1;
                if (uVar7 >> 0x3e != 0) goto LAB_00abf908;
                uVar12 = param_1[0x14] - (long)__src;
                uVar13 = (long)uVar12 >> 1;
                if (uVar13 <= uVar7) {
                  uVar13 = uVar7;
                }
                if (0x7ffffffffffffffb < uVar12) {
                  uVar13 = 0x3fffffffffffffff;
                }
                if (uVar13 == 0) {
                  __dest = (void *)0x0;
                }
                else {
                  if (uVar13 >> 0x3e != 0) {
                    /* WARNING: Subroutine does not return */
                    FUN_00441230();
                  }
                  __dest = (void *)_Znwm(uVar13 << 2);
                }
                pwVar1 = (wchar_t *)((long)__dest + lVar4 * 4);
                pwVar6 = pwVar1 + 1;
                *pwVar1 = __c;
                memcpy(__dest,__src,(long)pwVar2 - (long)__src);
                param_1[0x12] = (long)__dest;
                param_1[0x13] = (long)pwVar6;
                param_1[0x14] = (long)((long)__dest + uVar13 * 4);
                if (__src != (void *)0x0) {
                  _ZdlPv(__src);
                }
              }
              bVar3 = true;
              param_1[0x13] = (long)pwVar6;
            }
          }
          lVar4 = *param_1;
          lVar10 = param_1[1];
          uVar14 = uVar14 + 1;
          uVar7 = lVar10 - lVar4 >> 3;
        } while (uVar14 < uVar7);
        if (!bVar3) {
          return;
        }
        uVar5 = uVar5 + 1;
        if (uVar7 <= uVar5) {
          return;
        }
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abf6ac"></a> `00abf6ac` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00abf6b0"></a> `00abf6b0` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf6b4"></a> `00abf6b4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abf6b8"></a> `00abf6b8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf6bc"></a> `00abf6bc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf6c0"></a> `00abf6c0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf6c4"></a> `00abf6c4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abf6c8"></a> `00abf6c8` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00abf6cc"></a> `00abf6cc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abf6d0"></a> `00abf6d0` | `e1 4b f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00abf6d4"></a> `00abf6d4` | `08 6a 84 52` | mov w8,#0x2350 | `FALL_THROUGH`
<a id="insn-00abf6d8"></a> `00abf6d8` | `81 09 80 52` | mov w1,#0x4c | `FALL_THROUGH`
<a id="insn-00abf6dc"></a> `00abf6dc` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00abf6e0"></a> `00abf6e0` | `11 00 02 94` | bl 0x00b3f724 | `UNCONDITIONAL_CALL`
<a id="insn-00abf6e4"></a> `00abf6e4` | `00 10 00 36` | tbz w0,#0x0,0x00abf8e4 | `CONDITIONAL_JUMP`
<a id="insn-00abf6e8"></a> `00abf6e8` | `69 22 40 a9` | ldp x9,x8,[x19] | `FALL_THROUGH`
<a id="insn-00abf6ec"></a> `00abf6ec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf6f0"></a> `00abf6f0` | `a0 0f 00 54` | b.eq 0x00abf8e4 | `CONDITIONAL_JUMP`
<a id="insn-00abf6f4"></a> `00abf6f4` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00abf6f8"></a> `00abf6f8` | `7a 42 01 91` | add x26,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00abf6fc"></a> `00abf6fc` | `3b 00 80 52` | mov w27,#0x1 | `FALL_THROUGH`
<a id="insn-00abf700"></a> `00abf700` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf704"></a> `00abf704` | `00 0f 00 54` | b.eq 0x00abf8e4 | `CONDITIONAL_JUMP`
<a id="insn-00abf708"></a> `00abf708` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00abf70c"></a> `00abf70c` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-00abf710"></a> `00abf710` | `09 00 00 14` | b 0x00abf734 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf714"></a> `00abf714` | `95 47 00 b8` | str w21,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abf718"></a> `00abf718` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-00abf71c"></a> `00abf71c` | `7c 4e 00 f9` | str x28,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00abf720"></a> `00abf720` | `69 22 40 a9` | ldp x9,x8,[x19] | `FALL_THROUGH`
<a id="insn-00abf724"></a> `00abf724` | `b5 06 00 91` | add x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00abf728"></a> `00abf728` | `0a 01 09 cb` | sub x10,x8,x9 | `FALL_THROUGH`
<a id="insn-00abf72c"></a> `00abf72c` | `bf 0e 8a eb` | cmp x21,x10, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abf730"></a> `00abf730` | `22 0d 00 54` | b.cs 0x00abf8d4 | `CONDITIONAL_JUMP`
<a id="insn-00abf734"></a> `00abf734` | `60 5e 43 a9` | ldp x0,x23,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00abf738"></a> `00abf738` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00abf73c"></a> `00abf73c` | `e8 02 00 cb` | sub x8,x23,x0 | `FALL_THROUGH`
<a id="insn-00abf740"></a> `00abf740` | `02 fd 42 93` | asr x2,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abf744"></a> `00abf744` | `0f 68 06 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00abf748"></a> `00abf748` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00abf74c"></a> `00abf74c` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00abf750"></a> `00abf750` | `e9 02 80 9a` | csel x9,x23,x0,eq | `FALL_THROUGH`
<a id="insn-00abf754"></a> `00abf754` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abf758"></a> `00abf758` | `41 fe ff 54` | b.ne 0x00abf720 | `CONDITIONAL_JUMP`
<a id="insn-00abf75c"></a> `00abf75c` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-00abf760"></a> `00abf760` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abf764"></a> `00abf764` | `bf 0e 89 eb` | cmp x21,x9, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abf768"></a> `00abf768` | `c2 0c 00 54` | b.cs 0x00abf900 | `CONDITIONAL_JUMP`
<a id="insn-00abf76c"></a> `00abf76c` | `00 79 75 f8` | ldr x0,[x8, x21, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00abf770"></a> `00abf770` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00abf774"></a> `00abf774` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00abf778"></a> `00abf778` | `12 f9 ff 97` | bl 0x00abdbc0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf77c"></a> `00abf77c` | `20 fd 07 36` | tbz w0,#0x0,0x00abf720 | `CONDITIONAL_JUMP`
<a id="insn-00abf780"></a> `00abf780` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf784"></a> `00abf784` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00abf788"></a> `00abf788` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00abf78c"></a> `00abf78c` | `62 00 00 94` | bl 0x00abf914 | `UNCONDITIONAL_CALL`
<a id="insn-00abf790"></a> `00abf790` | `68 2a 40 f9` | ldr x8,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00abf794"></a> `00abf794` | `f7 03 1a aa` | mov x23,x26 | `FALL_THROUGH`
<a id="insn-00abf798"></a> `00abf798` | `f6 03 1a aa` | mov x22,x26 | `FALL_THROUGH`
<a id="insn-00abf79c"></a> `00abf79c` | `a8 00 00 b5` | cbnz x8,0x00abf7b0 | `CONDITIONAL_JUMP`
<a id="insn-00abf7a0"></a> `00abf7a0` | `0c 00 00 14` | b 0x00abf7d0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf7a4"></a> `00abf7a4` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00abf7a8"></a> `00abf7a8` | `f7 03 16 aa` | mov x23,x22 | `FALL_THROUGH`
<a id="insn-00abf7ac"></a> `00abf7ac` | `28 01 00 b4` | cbz x8,0x00abf7d0 | `CONDITIONAL_JUMP`
<a id="insn-00abf7b0"></a> `00abf7b0` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00abf7b4"></a> `00abf7b4` | `08 1d 80 b9` | ldrsw x8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00abf7b8"></a> `00abf7b8` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00abf7bc"></a> `00abf7bc` | `4b ff ff 54` | b.lt 0x00abf7a4 | `CONDITIONAL_JUMP`
<a id="insn-00abf7c0"></a> `00abf7c0` | `ed 02 00 54` | b.le 0x00abf81c | `CONDITIONAL_JUMP`
<a id="insn-00abf7c4"></a> `00abf7c4` | `c8 06 40 f9` | ldr x8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00abf7c8"></a> `00abf7c8` | `48 ff ff b5` | cbnz x8,0x00abf7b0 | `CONDITIONAL_JUMP`
<a id="insn-00abf7cc"></a> `00abf7cc` | `d7 22 00 91` | add x23,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00abf7d0"></a> `00abf7d0` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00abf7d4"></a> `00abf7d4` | `f8 03 16 aa` | mov x24,x22 | `FALL_THROUGH`
<a id="insn-00abf7d8"></a> `00abf7d8` | `7a 66 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf7dc"></a> `00abf7dc` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00abf7e0"></a> `00abf7e0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00abf7e4"></a> `00abf7e4` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00abf7e8"></a> `00abf7e8` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abf7ec"></a> `00abf7ec` | `e0 02 00 f9` | str x0,[x23] | `FALL_THROUGH`
<a id="insn-00abf7f0"></a> `00abf7f0` | `68 26 40 f9` | ldr x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00abf7f4"></a> `00abf7f4` | `15 fc 03 29` | stp w21,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00abf7f8"></a> `00abf7f8` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00abf7fc"></a> `00abf7fc` | `68 00 00 b4` | cbz x8,0x00abf808 | `CONDITIONAL_JUMP`
<a id="insn-00abf800"></a> `00abf800` | `68 26 00 f9` | str x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00abf804"></a> `00abf804` | `e1 02 40 f9` | ldr x1,[x23] | `FALL_THROUGH`
<a id="insn-00abf808"></a> `00abf808` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00abf80c"></a> `00abf80c` | `c2 f1 e5 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00abf810"></a> `00abf810` | `68 2e 40 f9` | ldr x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00abf814"></a> `00abf814` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abf818"></a> `00abf818` | `68 2e 00 f9` | str x8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00abf81c"></a> `00abf81c` | `e0 08 80 52` | mov w0,#0x47 | `FALL_THROUGH`
<a id="insn-00abf820"></a> `00abf820` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00abf824"></a> `00abf824` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abf828"></a> `00abf828` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abf82c"></a> `00abf82c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00abf830"></a> `00abf830` | `db 22 00 b9` | str w27,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00abf834"></a> `00abf834` | `36 96 ff 97` | bl 0x00aa510c | `UNCONDITIONAL_CALL`
<a id="insn-00abf838"></a> `00abf838` | `7c a2 49 a9` | ldp x28,x8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00abf83c"></a> `00abf83c` | `9f 03 08 eb` | cmp x28,x8 | `FALL_THROUGH`
<a id="insn-00abf840"></a> `00abf840` | `a3 f6 ff 54` | b.cc 0x00abf714 | `CONDITIONAL_JUMP`
<a id="insn-00abf844"></a> `00abf844` | `76 02 49 f8` | ldur x22,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00abf848"></a> `00abf848` | `97 03 16 cb` | sub x23,x28,x22 | `FALL_THROUGH`
<a id="insn-00abf84c"></a> `00abf84c` | `fc fe 42 93` | asr x28,x23,#0x2 | `FALL_THROUGH`
<a id="insn-00abf850"></a> `00abf850` | `89 07 00 91` | add x9,x28,#0x1 | `FALL_THROUGH`
<a id="insn-00abf854"></a> `00abf854` | `2a fd 7e d3` | lsr x10,x9,#0x3e | `FALL_THROUGH`
<a id="insn-00abf858"></a> `00abf858` | `8a 05 00 b5` | cbnz x10,0x00abf908 | `CONDITIONAL_JUMP`
<a id="insn-00abf85c"></a> `00abf85c` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00abf860"></a> `00abf860` | `0a fd 41 93` | asr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abf864"></a> `00abf864` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00abf868"></a> `00abf868` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00abf86c"></a> `00abf86c` | `ea f3 7e b2` | orr x10,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-00abf870"></a> `00abf870` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00abf874"></a> `00abf874` | `08 00 f8 92` | mov x8,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00abf878"></a> `00abf878` | `3b 31 88 9a` | csel x27,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abf87c"></a> `00abf87c` | `fb 00 00 b4` | cbz x27,0x00abf898 | `CONDITIONAL_JUMP`
<a id="insn-00abf880"></a> `00abf880` | `68 ff 7e d3` | lsr x8,x27,#0x3e | `FALL_THROUGH`
<a id="insn-00abf884"></a> `00abf884` | `68 04 00 b5` | cbnz x8,0x00abf910 | `CONDITIONAL_JUMP`
<a id="insn-00abf888"></a> `00abf888` | `60 f7 7e d3` | lsl x0,x27,#0x2 | `FALL_THROUGH`
<a id="insn-00abf88c"></a> `00abf88c` | `4d 66 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf890"></a> `00abf890` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00abf894"></a> `00abf894` | `02 00 00 14` | b 0x00abf89c | `UNCONDITIONAL_JUMP`
<a id="insn-00abf898"></a> `00abf898` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00abf89c"></a> `00abf89c` | `1c 0b 1c 8b` | add x28,x24,x28, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abf8a0"></a> `00abf8a0` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abf8a4"></a> `00abf8a4` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00abf8a8"></a> `00abf8a8` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00abf8ac"></a> `00abf8ac` | `1b 0b 1b 8b` | add x27,x24,x27, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abf8b0"></a> `00abf8b0` | `95 47 00 b8` | str w21,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abf8b4"></a> `00abf8b4` | `9f 66 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00abf8b8"></a> `00abf8b8` | `78 72 09 a9` | stp x24,x28,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00abf8bc"></a> `00abf8bc` | `7b 52 00 f9` | str x27,[x19, #0xa0] | `FALL_THROUGH`
<a id="insn-00abf8c0"></a> `00abf8c0` | `76 00 00 b4` | cbz x22,0x00abf8cc | `CONDITIONAL_JUMP`
<a id="insn-00abf8c4"></a> `00abf8c4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abf8c8"></a> `00abf8c8` | `46 66 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf8cc"></a> `00abf8cc` | `3b 00 80 52` | mov w27,#0x1 | `FALL_THROUGH`
<a id="insn-00abf8d0"></a> `00abf8d0` | `92 ff ff 17` | b 0x00abf718 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf8d4"></a> `00abf8d4` | `96 00 00 36` | tbz w22,#0x0,0x00abf8e4 | `CONDITIONAL_JUMP`
<a id="insn-00abf8d8"></a> `00abf8d8` | `39 07 00 91` | add x25,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00abf8dc"></a> `00abf8dc` | `3f 0f 8a eb` | cmp x25,x10, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00abf8e0"></a> `00abf8e0` | `03 f1 ff 54` | b.cc 0x00abf700 | `CONDITIONAL_JUMP`
<a id="insn-00abf8e4"></a> `00abf8e4` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf8e8"></a> `00abf8e8` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf8ec"></a> `00abf8ec` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf8f0"></a> `00abf8f0` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abf8f4"></a> `00abf8f4` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf8f8"></a> `00abf8f8` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00abf8fc"></a> `00abf8fc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abf900"></a> `00abf900` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abf904"></a> `00abf904` | `72 0a 00 94` | bl 0x00ac22cc | `UNCONDITIONAL_CALL`
<a id="insn-00abf908"></a> `00abf908` | `60 42 02 91` | add x0,x19,#0x90 | `FALL_THROUGH`
<a id="insn-00abf90c"></a> `00abf90c` | `a9 c4 e6 97` | bl 0x00470bb0 | `CALL_TERMINATOR`
<a id="insn-00abf910"></a> `00abf910` | `48 06 e6 97` | bl 0x00441230 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abf6ac`](#insn-00abf6ac) 範囲 `[['00abf6ac', '00abf6e7']]`
  - `CONDITIONAL_JUMP` [`00abf6e4`](#insn-00abf6e4) → [`00abf8e4`](#insn-00abf8e4)
  - `FALL_THROUGH` [`00abf6e4`](#insn-00abf6e4) → [`00abf6e8`](#insn-00abf6e8)
- ブロック [`00abf6e8`](#insn-00abf6e8) 範囲 `[['00abf6e8', '00abf6f3']]`
  - `CONDITIONAL_JUMP` [`00abf6f0`](#insn-00abf6f0) → [`00abf8e4`](#insn-00abf8e4)
  - `FALL_THROUGH` [`00abf6f0`](#insn-00abf6f0) → [`00abf6f4`](#insn-00abf6f4)
- ブロック [`00abf6f4`](#insn-00abf6f4) 範囲 `[['00abf6f4', '00abf6ff']]`
  - `FALL_THROUGH` [`00abf6fc`](#insn-00abf6fc) → [`00abf700`](#insn-00abf700)
- ブロック [`00abf700`](#insn-00abf700) 範囲 `[['00abf700', '00abf707']]`
  - `CONDITIONAL_JUMP` [`00abf704`](#insn-00abf704) → [`00abf8e4`](#insn-00abf8e4)
  - `FALL_THROUGH` [`00abf704`](#insn-00abf704) → [`00abf708`](#insn-00abf708)
- ブロック [`00abf708`](#insn-00abf708) 範囲 `[['00abf708', '00abf713']]`
  - `UNCONDITIONAL_JUMP` [`00abf710`](#insn-00abf710) → [`00abf734`](#insn-00abf734)
- ブロック [`00abf714`](#insn-00abf714) 範囲 `[['00abf714', '00abf717']]`
  - `FALL_THROUGH` [`00abf714`](#insn-00abf714) → [`00abf718`](#insn-00abf718)
- ブロック [`00abf718`](#insn-00abf718) 範囲 `[['00abf718', '00abf71f']]`
  - `FALL_THROUGH` [`00abf71c`](#insn-00abf71c) → [`00abf720`](#insn-00abf720)
- ブロック [`00abf720`](#insn-00abf720) 範囲 `[['00abf720', '00abf733']]`
  - `CONDITIONAL_JUMP` [`00abf730`](#insn-00abf730) → [`00abf8d4`](#insn-00abf8d4)
  - `FALL_THROUGH` [`00abf730`](#insn-00abf730) → [`00abf734`](#insn-00abf734)
- ブロック [`00abf734`](#insn-00abf734) 範囲 `[['00abf734', '00abf75b']]`
  - `CONDITIONAL_JUMP` [`00abf758`](#insn-00abf758) → [`00abf720`](#insn-00abf720)
  - `FALL_THROUGH` [`00abf758`](#insn-00abf758) → [`00abf75c`](#insn-00abf75c)
- ブロック [`00abf75c`](#insn-00abf75c) 範囲 `[['00abf75c', '00abf76b']]`
  - `CONDITIONAL_JUMP` [`00abf768`](#insn-00abf768) → [`00abf900`](#insn-00abf900)
  - `FALL_THROUGH` [`00abf768`](#insn-00abf768) → [`00abf76c`](#insn-00abf76c)
- ブロック [`00abf76c`](#insn-00abf76c) 範囲 `[['00abf76c', '00abf77f']]`
  - `CONDITIONAL_JUMP` [`00abf77c`](#insn-00abf77c) → [`00abf720`](#insn-00abf720)
  - `FALL_THROUGH` [`00abf77c`](#insn-00abf77c) → [`00abf780`](#insn-00abf780)
- ブロック [`00abf780`](#insn-00abf780) 範囲 `[['00abf780', '00abf79f']]`
  - `CONDITIONAL_JUMP` [`00abf79c`](#insn-00abf79c) → [`00abf7b0`](#insn-00abf7b0)
  - `FALL_THROUGH` [`00abf79c`](#insn-00abf79c) → [`00abf7a0`](#insn-00abf7a0)
- ブロック [`00abf7a0`](#insn-00abf7a0) 範囲 `[['00abf7a0', '00abf7a3']]`
  - `UNCONDITIONAL_JUMP` [`00abf7a0`](#insn-00abf7a0) → [`00abf7d0`](#insn-00abf7d0)
- ブロック [`00abf7a4`](#insn-00abf7a4) 範囲 `[['00abf7a4', '00abf7af']]`
  - `CONDITIONAL_JUMP` [`00abf7ac`](#insn-00abf7ac) → [`00abf7d0`](#insn-00abf7d0)
  - `FALL_THROUGH` [`00abf7ac`](#insn-00abf7ac) → [`00abf7b0`](#insn-00abf7b0)
- ブロック [`00abf7b0`](#insn-00abf7b0) 範囲 `[['00abf7b0', '00abf7bf']]`
  - `CONDITIONAL_JUMP` [`00abf7bc`](#insn-00abf7bc) → [`00abf7a4`](#insn-00abf7a4)
  - `FALL_THROUGH` [`00abf7bc`](#insn-00abf7bc) → [`00abf7c0`](#insn-00abf7c0)
- ブロック [`00abf7c0`](#insn-00abf7c0) 範囲 `[['00abf7c0', '00abf7c3']]`
  - `CONDITIONAL_JUMP` [`00abf7c0`](#insn-00abf7c0) → [`00abf81c`](#insn-00abf81c)
  - `FALL_THROUGH` [`00abf7c0`](#insn-00abf7c0) → [`00abf7c4`](#insn-00abf7c4)
- ブロック [`00abf7c4`](#insn-00abf7c4) 範囲 `[['00abf7c4', '00abf7cb']]`
  - `CONDITIONAL_JUMP` [`00abf7c8`](#insn-00abf7c8) → [`00abf7b0`](#insn-00abf7b0)
  - `FALL_THROUGH` [`00abf7c8`](#insn-00abf7c8) → [`00abf7cc`](#insn-00abf7cc)
- ブロック [`00abf7cc`](#insn-00abf7cc) 範囲 `[['00abf7cc', '00abf7cf']]`
  - `FALL_THROUGH` [`00abf7cc`](#insn-00abf7cc) → [`00abf7d0`](#insn-00abf7d0)
- ブロック [`00abf7d0`](#insn-00abf7d0) 範囲 `[['00abf7d0', '00abf7ff']]`
  - `CONDITIONAL_JUMP` [`00abf7fc`](#insn-00abf7fc) → [`00abf808`](#insn-00abf808)
  - `FALL_THROUGH` [`00abf7fc`](#insn-00abf7fc) → [`00abf800`](#insn-00abf800)
- ブロック [`00abf800`](#insn-00abf800) 範囲 `[['00abf800', '00abf807']]`
  - `FALL_THROUGH` [`00abf804`](#insn-00abf804) → [`00abf808`](#insn-00abf808)
- ブロック [`00abf808`](#insn-00abf808) 範囲 `[['00abf808', '00abf81b']]`
  - `FALL_THROUGH` [`00abf818`](#insn-00abf818) → [`00abf81c`](#insn-00abf81c)
- ブロック [`00abf81c`](#insn-00abf81c) 範囲 `[['00abf81c', '00abf843']]`
  - `CONDITIONAL_JUMP` [`00abf840`](#insn-00abf840) → [`00abf714`](#insn-00abf714)
  - `FALL_THROUGH` [`00abf840`](#insn-00abf840) → [`00abf844`](#insn-00abf844)
- ブロック [`00abf844`](#insn-00abf844) 範囲 `[['00abf844', '00abf85b']]`
  - `CONDITIONAL_JUMP` [`00abf858`](#insn-00abf858) → [`00abf908`](#insn-00abf908)
  - `FALL_THROUGH` [`00abf858`](#insn-00abf858) → [`00abf85c`](#insn-00abf85c)
- ブロック [`00abf85c`](#insn-00abf85c) 範囲 `[['00abf85c', '00abf87f']]`
  - `CONDITIONAL_JUMP` [`00abf87c`](#insn-00abf87c) → [`00abf898`](#insn-00abf898)
  - `FALL_THROUGH` [`00abf87c`](#insn-00abf87c) → [`00abf880`](#insn-00abf880)
- ブロック [`00abf880`](#insn-00abf880) 範囲 `[['00abf880', '00abf887']]`
  - `CONDITIONAL_JUMP` [`00abf884`](#insn-00abf884) → [`00abf910`](#insn-00abf910)
  - `FALL_THROUGH` [`00abf884`](#insn-00abf884) → [`00abf888`](#insn-00abf888)
- ブロック [`00abf888`](#insn-00abf888) 範囲 `[['00abf888', '00abf897']]`
  - `UNCONDITIONAL_JUMP` [`00abf894`](#insn-00abf894) → [`00abf89c`](#insn-00abf89c)
- ブロック [`00abf898`](#insn-00abf898) 範囲 `[['00abf898', '00abf89b']]`
  - `FALL_THROUGH` [`00abf898`](#insn-00abf898) → [`00abf89c`](#insn-00abf89c)
- ブロック [`00abf89c`](#insn-00abf89c) 範囲 `[['00abf89c', '00abf8c3']]`
  - `CONDITIONAL_JUMP` [`00abf8c0`](#insn-00abf8c0) → [`00abf8cc`](#insn-00abf8cc)
  - `FALL_THROUGH` [`00abf8c0`](#insn-00abf8c0) → [`00abf8c4`](#insn-00abf8c4)
- ブロック [`00abf8c4`](#insn-00abf8c4) 範囲 `[['00abf8c4', '00abf8cb']]`
  - `FALL_THROUGH` [`00abf8c8`](#insn-00abf8c8) → [`00abf8cc`](#insn-00abf8cc)
- ブロック [`00abf8cc`](#insn-00abf8cc) 範囲 `[['00abf8cc', '00abf8d3']]`
  - `UNCONDITIONAL_JUMP` [`00abf8d0`](#insn-00abf8d0) → [`00abf718`](#insn-00abf718)
- ブロック [`00abf8d4`](#insn-00abf8d4) 範囲 `[['00abf8d4', '00abf8d7']]`
  - `CONDITIONAL_JUMP` [`00abf8d4`](#insn-00abf8d4) → [`00abf8e4`](#insn-00abf8e4)
  - `FALL_THROUGH` [`00abf8d4`](#insn-00abf8d4) → [`00abf8d8`](#insn-00abf8d8)
- ブロック [`00abf8d8`](#insn-00abf8d8) 範囲 `[['00abf8d8', '00abf8e3']]`
  - `CONDITIONAL_JUMP` [`00abf8e0`](#insn-00abf8e0) → [`00abf700`](#insn-00abf700)
  - `FALL_THROUGH` [`00abf8e0`](#insn-00abf8e0) → [`00abf8e4`](#insn-00abf8e4)
- ブロック [`00abf8e4`](#insn-00abf8e4) 範囲 `[['00abf8e4', '00abf8ff']]`
- ブロック [`00abf900`](#insn-00abf900) 範囲 `[['00abf900', '00abf907']]`
  - `FALL_THROUGH` [`00abf904`](#insn-00abf904) → [`00abf908`](#insn-00abf908)
- ブロック [`00abf908`](#insn-00abf908) 範囲 `[['00abf908', '00abf90f']]`
- ブロック [`00abf910`](#insn-00abf910) 範囲 `[['00abf910', '00abf913']]`

## 命令位置別の参照

- [`00abf6ac`](#insn-00abf6ac) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6b0`](#insn-00abf6b0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6b4`](#insn-00abf6b4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6b8`](#insn-00abf6b8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6bc`](#insn-00abf6bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6c0`](#insn-00abf6c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6d0`](#insn-00abf6d0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00abf6e0`](#insn-00abf6e0) → [`00b3f724`](../00b3f/00b3f724.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3f724` · 推定シンボル `None` · 推定型 `None`
- [`00abf6e4`](#insn-00abf6e4) → [`00abf8e4`](#insn-00abf8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf6f0`](#insn-00abf6f0) → [`00abf8e4`](#insn-00abf8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf704`](#insn-00abf704) → [`00abf8e4`](#insn-00abf8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf710`](#insn-00abf710) → [`00abf734`](#insn-00abf734) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf730`](#insn-00abf730) → [`00abf8d4`](#insn-00abf8d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf744`](#insn-00abf744) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00abf758`](#insn-00abf758) → [`00abf720`](#insn-00abf720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf768`](#insn-00abf768) → [`00abf900`](#insn-00abf900) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf778`](#insn-00abf778) → [`00abdbc0`](../00abd/00abdbc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abdbc0` · 推定シンボル `None` · 推定型 `None`
- [`00abf77c`](#insn-00abf77c) → [`00abf720`](#insn-00abf720) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf78c`](#insn-00abf78c) → [`00abf914`](00abf914.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abf914` · 推定シンボル `None` · 推定型 `None`
- [`00abf79c`](#insn-00abf79c) → [`00abf7b0`](#insn-00abf7b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7a0`](#insn-00abf7a0) → [`00abf7d0`](#insn-00abf7d0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7ac`](#insn-00abf7ac) → [`00abf7d0`](#insn-00abf7d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7bc`](#insn-00abf7bc) → [`00abf7a4`](#insn-00abf7a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7c0`](#insn-00abf7c0) → [`00abf81c`](#insn-00abf81c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7c8`](#insn-00abf7c8) → [`00abf7b0`](#insn-00abf7b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf7d8`](#insn-00abf7d8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abf7fc`](#insn-00abf7fc) → [`00abf808`](#insn-00abf808) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf80c`](#insn-00abf80c) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00abf834`](#insn-00abf834) → [`00aa510c`](../00aa5/00aa510c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aa510c` · 推定シンボル `None` · 推定型 `None`
- [`00abf840`](#insn-00abf840) → [`00abf714`](#insn-00abf714) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf858`](#insn-00abf858) → [`00abf908`](#insn-00abf908) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf87c`](#insn-00abf87c) → [`00abf898`](#insn-00abf898) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf884`](#insn-00abf884) → [`00abf910`](#insn-00abf910) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf88c`](#insn-00abf88c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abf894`](#insn-00abf894) → [`00abf89c`](#insn-00abf89c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8b4`](#insn-00abf8b4) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00abf8c0`](#insn-00abf8c0) → [`00abf8cc`](#insn-00abf8cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8c8`](#insn-00abf8c8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abf8d0`](#insn-00abf8d0) → [`00abf718`](#insn-00abf718) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8d4`](#insn-00abf8d4) → [`00abf8e4`](#insn-00abf8e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8e0`](#insn-00abf8e0) → [`00abf700`](#insn-00abf700) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8e4`](#insn-00abf8e4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8e8`](#insn-00abf8e8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8ec`](#insn-00abf8ec) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8f0`](#insn-00abf8f0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8f4`](#insn-00abf8f4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf8f8`](#insn-00abf8f8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf904`](#insn-00abf904) → [`00ac22cc`](../00ac2/00ac22cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac22cc` · 推定シンボル `None` · 推定型 `None`
- [`00abf90c`](#insn-00abf90c) → [`00470bb0`](../00470/00470bb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00470bb0` · 推定シンボル `None` · 推定型 `None`
- [`00abf910`](#insn-00abf910) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abf6ac`](#insn-00abf6ac)

~~~json
{
  "source": "00abf6ac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6b0`](#insn-00abf6b0)

~~~json
{
  "source": "00abf6b0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6b4`](#insn-00abf6b4)

~~~json
{
  "source": "00abf6b4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6b8`](#insn-00abf6b8)

~~~json
{
  "source": "00abf6b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6bc`](#insn-00abf6bc)

~~~json
{
  "source": "00abf6bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6c0`](#insn-00abf6c0)

~~~json
{
  "source": "00abf6c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6d0`](#insn-00abf6d0)

~~~json
{
  "source": "00abf6d0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf6e0`](#insn-00abf6e0)

~~~json
{
  "source": "00abf6e0",
  "target": "00b3f724",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf6e4`](#insn-00abf6e4)

~~~json
{
  "source": "00abf6e4",
  "target": "00abf8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf6f0`](#insn-00abf6f0)

~~~json
{
  "source": "00abf6f0",
  "target": "00abf8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf704`](#insn-00abf704)

~~~json
{
  "source": "00abf704",
  "target": "00abf8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf710`](#insn-00abf710)

~~~json
{
  "source": "00abf710",
  "target": "00abf734",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf730`](#insn-00abf730)

~~~json
{
  "source": "00abf730",
  "target": "00abf8d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf744`](#insn-00abf744)

~~~json
{
  "source": "00abf744",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf758`](#insn-00abf758)

~~~json
{
  "source": "00abf758",
  "target": "00abf720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf768`](#insn-00abf768)

~~~json
{
  "source": "00abf768",
  "target": "00abf900",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf778`](#insn-00abf778)

~~~json
{
  "source": "00abf778",
  "target": "00abdbc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf77c`](#insn-00abf77c)

~~~json
{
  "source": "00abf77c",
  "target": "00abf720",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf78c`](#insn-00abf78c)

~~~json
{
  "source": "00abf78c",
  "target": "00abf914",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf79c`](#insn-00abf79c)

~~~json
{
  "source": "00abf79c",
  "target": "00abf7b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7a0`](#insn-00abf7a0)

~~~json
{
  "source": "00abf7a0",
  "target": "00abf7d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7ac`](#insn-00abf7ac)

~~~json
{
  "source": "00abf7ac",
  "target": "00abf7d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7bc`](#insn-00abf7bc)

~~~json
{
  "source": "00abf7bc",
  "target": "00abf7a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7c0`](#insn-00abf7c0)

~~~json
{
  "source": "00abf7c0",
  "target": "00abf81c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7c8`](#insn-00abf7c8)

~~~json
{
  "source": "00abf7c8",
  "target": "00abf7b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf7d8`](#insn-00abf7d8)

~~~json
{
  "source": "00abf7d8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf7fc`](#insn-00abf7fc)

~~~json
{
  "source": "00abf7fc",
  "target": "00abf808",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf80c`](#insn-00abf80c)

~~~json
{
  "source": "00abf80c",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf834`](#insn-00abf834)

~~~json
{
  "source": "00abf834",
  "target": "00aa510c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf840`](#insn-00abf840)

~~~json
{
  "source": "00abf840",
  "target": "00abf714",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf858`](#insn-00abf858)

~~~json
{
  "source": "00abf858",
  "target": "00abf908",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf87c`](#insn-00abf87c)

~~~json
{
  "source": "00abf87c",
  "target": "00abf898",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf884`](#insn-00abf884)

~~~json
{
  "source": "00abf884",
  "target": "00abf910",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf88c`](#insn-00abf88c)

~~~json
{
  "source": "00abf88c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf894`](#insn-00abf894)

~~~json
{
  "source": "00abf894",
  "target": "00abf89c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8b4`](#insn-00abf8b4)

~~~json
{
  "source": "00abf8b4",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf8c0`](#insn-00abf8c0)

~~~json
{
  "source": "00abf8c0",
  "target": "00abf8cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8c8`](#insn-00abf8c8)

~~~json
{
  "source": "00abf8c8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf8d0`](#insn-00abf8d0)

~~~json
{
  "source": "00abf8d0",
  "target": "00abf718",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8d4`](#insn-00abf8d4)

~~~json
{
  "source": "00abf8d4",
  "target": "00abf8e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8e0`](#insn-00abf8e0)

~~~json
{
  "source": "00abf8e0",
  "target": "00abf700",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8e4`](#insn-00abf8e4)

~~~json
{
  "source": "00abf8e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8e8`](#insn-00abf8e8)

~~~json
{
  "source": "00abf8e8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8ec`](#insn-00abf8ec)

~~~json
{
  "source": "00abf8ec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8f0`](#insn-00abf8f0)

~~~json
{
  "source": "00abf8f0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8f4`](#insn-00abf8f4)

~~~json
{
  "source": "00abf8f4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf8f8`](#insn-00abf8f8)

~~~json
{
  "source": "00abf8f8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf904`](#insn-00abf904)

~~~json
{
  "source": "00abf904",
  "target": "00ac22cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf90c`](#insn-00abf90c)

~~~json
{
  "source": "00abf90c",
  "target": "00470bb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf910`](#insn-00abf910)

~~~json
{
  "source": "00abf910",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
