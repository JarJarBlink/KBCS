# 00abdbc0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abd93c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abd/00abd93c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-799fec4d2dc41c3c9c7f5a0f974b2cb2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abdbc0",
  "name": "FUN_00abdbc0",
  "size": 1348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f5573c7aea41b45620836542f75e770cab31e51646d5e6a134ac76830c5e789d",
  "source_text_sha256": "f5573c7aea41b45620836542f75e770cab31e51646d5e6a134ac76830c5e789d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abdbc0",
        "00abe0ff"
      ],
      [
        "00abe198",
        "00abe19b"
      ]
    ],
    "bytes_sha256": "f2b4c996645844acf06e0dce32de473cb4f5c4e5e36ebce38cde190fea645708",
    "instruction_count": 337,
    "instruction_bytes": 1348,
    "body_bytes": 1348,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00abf6ac](../00abf/00abf6ac.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [0046ddb8](../0046d/0046ddb8.md)
- [00470bb0](../00470/00470bb0.md)
- [0049f760](../0049f/0049f760.md)
- [006160d0](../00616/006160d0.md)
- [00728f80](../00728/00728f80.md)
- [0080c4c4](../0080c/0080c4c4.md)
- [00abe19c](../00abe/00abe19c.md)
- [00abe2f8](../00abe/00abe2f8.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59330](../00c59/00c59330.md)
- [00c59780](../00c59/00c59780.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 14278 bytes

~~~c

byte FUN_00abdbc0(int *param_1,long param_2,int param_3)

{
  undefined4 *puVar1;
  wchar_t *pwVar2;
  undefined4 *puVar3;
  ulong uVar4;
  byte bVar5;
  int iVar6;
  int *__ptr;
  int *piVar7;
  wchar_t *pwVar8;
  ulong uVar9;
  void *__dest;
  ulong uVar10;
  undefined8 *puVar11;
  undefined8 *__ptr_00;
  int *piVar12;
  ulong uVar13;
  undefined8 *extraout_x8;
  undefined8 *puVar14;
  ulong uVar15;
  ulong uVar16;
  undefined8 *puVar17;
  wchar_t *pwVar18;
  void *pvVar19;
  int *piVar20;
  ulong uVar21;
  undefined4 *puVar22;
  long lVar23;
  void *local_a0;
  void *pvStack_98;
  undefined8 local_90;
  undefined8 *local_80;
  undefined8 *local_78;
  undefined8 *local_70;
  long local_68;
  
                    /* catch() { ... } // from try @ 00abc7dc with catch @ 00abdbd0 */
  uVar4 = tpidr_el0;
                    /* catch() { ... } // from try @ 00abcd58 with catch @ 00abdbe4 */
  local_68 = *(long *)(uVar4 + 0x28);
                    /* catch() { ... } // from try @ 00abcc68 with catch @ 00abdbf8 */
  __ptr = (int *)_Znwm(4);
  iVar6 = *param_1;
  bVar5 = 0;
                    /* catch() { ... } // from try @ 00abcb78 with catch @ 00abdc0c */
  *__ptr = 0;
  piVar7 = __ptr;
  if (iVar6 < 2) {
    if (iVar6 == 0) {
      piVar7 = (int *)_Znwm(8);
LAB_00abdc70:
      iVar6 = 3;
                    /* catch() { ... } // from try @ 00abcb64 with catch @ 00abdc78 */
      goto LAB_00abdcd0;
    }
                    /* catch() { ... } // from try @ 00abc8c8 with catch @ 00abdc20 */
    if (iVar6 == 1) {
      iVar6 = param_1[0x1d];
      piVar20 = __ptr + 1;
      if (iVar6 < 2) {
                    /* catch() { ... } // from try @ 00abc7cc with catch @ 00abdc34 */
        if (iVar6 == 0) {
          piVar7 = (int *)_Znwm(8);
          goto LAB_00abdc70;
        }
        if (iVar6 == 1) {
          piVar7 = (int *)_Znwm(8);
                    /* catch() { ... } // from try @ 00abcd44 with catch @ 00abdc48 */
LAB_00abdca8:
                    /* catch() { ... } // from try @ 00abc7b8 with catch @ 00abdca8 */
          iVar6 = 1;
          goto LAB_00abdcd0;
        }
      }
      else {
                    /* catch() { ... } // from try @ 00abc8b4 with catch @ 00abdc90 */
        if (iVar6 == 2) {
                    /* catch() { ... } // from try @ 00abcd38 with catch @ 00abdcc0 */
                    /* catch() { ... } // from try @ 00abcc48 with catch @ 00abdcc4 */
          piVar7 = (int *)_Znwm(8);
                    /* catch() { ... } // from try @ 00abcb58 with catch @ 00abdcc8 */
                    /* catch() { ... } // from try @ 00abc8a8 with catch @ 00abdccc */
          iVar6 = 2;
          goto LAB_00abdcd0;
        }
        if (iVar6 == 4) {
          piVar7 = (int *)_Znwm(8);
          goto LAB_00abdca8;
        }
      }
      goto LAB_00abdcec;
    }
  }
  else {
    if (iVar6 != 2) {
      if (iVar6 != 3) goto LAB_00abddb0;
                    /* catch() { ... } // from try @ 00abcc54 with catch @ 00abdc60 */
      piVar7 = (int *)_Znwm(8);
      goto LAB_00abdc70;
    }
    piVar7 = (int *)_Znwm(8);
    iVar6 = 4;
LAB_00abdcd0:
                    /* catch() { ... } // from try @ 00abc7ac with catch @ 00abdcd0 */
                    /* catch() { ... } // from try @ 00abcd24 with catch @ 00abdcd4 */
                    /* catch() { ... } // from try @ 00abcc34 with catch @ 00abdcd8 */
    piVar20 = piVar7 + 2;
                    /* catch() { ... } // from try @ 00abcb44 with catch @ 00abdcdc */
    *piVar7 = *__ptr;
    piVar7[1] = iVar6;
                    /* catch() { ... } // from try @ 00abc894 with catch @ 00abdce0 */
    _ZdlPv(__ptr);
                    /* catch() { ... } // from try @ 00abc798 with catch @ 00abdce4 */
    __ptr = piVar7;
LAB_00abdcec:
    do {
                    /* catch() { ... } // from try @ 00abcc2c with catch @ 00abdcec */
                    /* catch() { ... } // from try @ 00abcb3c with catch @ 00abdcf0 */
      piVar12 = __ptr;
                    /* catch() { ... } // from try @ 00abc88c with catch @ 00abdcf4 */
      if (*__ptr == param_3) break;
                    /* catch() { ... } // from try @ 00abc790 with catch @ 00abdcf8 */
      __ptr = __ptr + 1;
                    /* catch() { ... } // from try @ 00abc3bc with catch @ 00abdcfc */
      piVar12 = piVar20;
    } while (__ptr != piVar20);
    if (piVar12 == piVar20) {
LAB_00abddac:
      bVar5 = 0;
    }
    else {
      iVar6 = *param_1;
      if (iVar6 < 2) {
        if (iVar6 == 0) {
          local_80 = (undefined8 *)0x0;
          local_78 = (undefined8 *)0x0;
          lVar23 = *(long *)(param_1 + 0x14);
          local_70 = (undefined8 *)0x0;
          if (*(long *)(param_1 + 0x16) == lVar23) {
LAB_00abdf70:
            bVar5 = 1;
          }
          else {
            uVar21 = 0;
            uVar10 = uVar4;
            do {
              if (-1 < *(int *)(lVar23 + uVar21 * 4)) {
                local_a0 = (void *)0x0;
                pvStack_98 = (void *)0x0;
                local_90 = 0;
                if (local_78 < local_70) {
                  *local_78 = 0;
                  local_78[1] = 0;
                  local_78[2] = 0;
                  local_78[1] = 0;
                  *local_78 = 0;
                  local_78[2] = 0;
                    /* catch() { ... } // from try @ 00abc19c with catch @ 00abde64 */
                  local_78 = local_78 + 3;
                }
                else {
                  local_78 = (undefined8 *)FUN_006160d0(&local_80,&local_a0);
                  if (local_a0 != (void *)0x0) {
                    pvStack_98 = local_a0;
                    _ZdlPv(local_a0);
                  }
                }
              }
              puVar11 = local_78;
              if (local_78 == local_80) {
                if (*(long *)(uVar4 + 0x28) != local_68) goto LAB_00abe198;
                FUN_0080c4c4(&local_80);
                goto LAB_00abe0b4;
              }
              if ((ulong)(*(long *)(param_1 + 0x16) - *(long *)(param_1 + 0x14) >> 2) <= uVar21) {
                    /* catch() { ... } // from try @ 00abd204 with catch @ 00abe084 */
                    /* catch() { ... } // from try @ 00abd144 with catch @ 00abe088 */
                if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
                  FUN_0049f760(param_1 + 0x14);
                }
                goto LAB_00abe198;
              }
                    /* catch() { ... } // from try @ 00abc6a0 with catch @ 00abdeb4 */
              uVar9 = FUN_0046ddb8(*(undefined4 *)(*(long *)(param_1 + 0x14) + uVar21 * 4));
              puVar3 = (undefined4 *)puVar11[-2];
              if (puVar3 < (undefined4 *)puVar11[-1]) {
                puVar22 = puVar3 + 1;
                *puVar3 = (int)uVar9;
              }
              else {
                puVar14 = puVar11 + -3;
                pvVar19 = (void *)*puVar14;
                lVar23 = (long)puVar3 - (long)pvVar19 >> 2;
                    /* catch() { ... } // from try @ 00abc52c with catch @ 00abded8 */
                uVar16 = lVar23 + 1;
                if (uVar16 >> 0x3e != 0) goto LAB_00abe0cc;
                uVar13 = (long)puVar11[-1] - (long)pvVar19;
                uVar15 = (long)uVar13 >> 1;
                if (uVar15 <= uVar16) {
                  uVar15 = uVar16;
                }
                    /* catch() { ... } // from try @ 00abc18c with catch @ 00abdefc */
                if (0x7ffffffffffffffb < uVar13) {
                  uVar15 = 0x3fffffffffffffff;
                }
                if (uVar15 == 0) {
                  __dest = (void *)0x0;
                }
                else {
                  if (uVar15 >> 0x3e != 0) {
                    if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
                      FUN_00441230();
                    }
                    goto LAB_00abe198;
                  }
                  uVar9 = uVar9 & 0xffffffff;
                  __dest = (void *)_Znwm(uVar15 << 2);
                  uVar10 = uVar9;
                    /* catch() { ... } // from try @ 00abc694 with catch @ 00abdf20 */
                }
                puVar1 = (undefined4 *)((long)__dest + lVar23 * 4);
                puVar22 = puVar1 + 1;
                *puVar1 = (int)uVar9;
                memcpy(__dest,pvVar19,(long)puVar3 - (long)pvVar19);
                puVar11[-3] = __dest;
                puVar11[-2] = puVar22;
                puVar11[-1] = (void *)((long)__dest + uVar15 * 4);
                if (pvVar19 != (void *)0x0) {
                  _ZdlPv(pvVar19);
                }
              }
                    /* catch() { ... } // from try @ 00abc53c with catch @ 00abde14 */
              puVar11[-2] = puVar22;
              uVar21 = uVar21 + 1;
              lVar23 = *(long *)(param_1 + 0x14);
            } while (uVar21 < (ulong)(*(long *)(param_1 + 0x16) - lVar23 >> 2));
            puVar11 = local_80;
            if (local_78 != local_80) {
              uVar21 = 0;
              do {
                uVar9 = ((long)local_78 - (long)local_80 >> 3) * -0x5555555555555555;
                    /* catch() { ... } // from try @ 00abc180 with catch @ 00abdfa8 */
                uVar10 = uVar4;
                if (uVar9 < uVar21 || uVar9 - uVar21 == 0) goto LAB_00abe0b4;
                lVar23 = local_80[uVar21 * 3];
                if ((local_80 + uVar21 * 3)[1] == lVar23) {
LAB_00abe018:
                  bVar5 = 0;
                    /* catch() { ... } // from try @ 00abc134 with catch @ 00abe01c */
                  __ptr_00 = local_78;
                  puVar11 = local_78;
                  puVar14 = local_80;
                  if (local_78 == local_80) goto LAB_00abe070;
                  goto LAB_00abe054;
                }
                uVar9 = 0;
                while( true ) {
                  uVar10 = FUN_00abe19c(param_1,*(undefined4 *)(lVar23 + uVar9 * 4));
                  uVar16 = ((long)local_78 - (long)local_80 >> 3) * -0x5555555555555555;
                  if ((uVar10 & 1) != 0) break;
                  uVar10 = uVar4;
                  if (uVar16 < uVar21 || uVar16 - uVar21 == 0) goto LAB_00abe0b4;
                    /* catch() { ... } // from try @ 00abc648 with catch @ 00abdfec */
                  uVar9 = uVar9 + 1;
                  lVar23 = local_80[uVar21 * 3];
                  if ((ulong)((local_80 + uVar21 * 3)[1] - lVar23 >> 2) <= uVar9) goto LAB_00abe018;
                }
                uVar21 = uVar21 + 1;
                puVar11 = local_78;
              } while (uVar21 <= uVar16 && uVar16 - uVar21 != 0);
            }
            bVar5 = 1;
            if (local_80 != (undefined8 *)0x0) {
                    /* catch() { ... } // from try @ 00abc63c with catch @ 00abe038 */
              __ptr_00 = puVar11;
              puVar14 = local_80;
                    /* catch() { ... } // from try @ 00abc4c8 with catch @ 00abe03c */
              if (puVar11 != local_80) {
LAB_00abe054:
                do {
                  puVar17 = puVar11 + -3;
                    /* catch() { ... } // from try @ 00abc618 with catch @ 00abe054 */
                  pvVar19 = (void *)*puVar17;
                    /* catch() { ... } // from try @ 00abc4a4 with catch @ 00abe058 */
                  if (pvVar19 != (void *)0x0) {
                    /* catch() { ... } // from try @ 00abc104 with catch @ 00abe05c */
                    puVar11[-2] = pvVar19;
                    /* catch() { ... } // from try @ 00abd2c8 with catch @ 00abe060 */
                    /* catch() { ... } // from try @ 00abd2b0 with catch @ 00abe064 */
                    _ZdlPv(pvVar19);
                    /* catch() { ... } // from try @ 00abd214 with catch @ 00abe068 */
                  }
                  __ptr_00 = local_80;
                  puVar11 = puVar17;
                } while (puVar17 != puVar14);
              }
LAB_00abe070:
              local_78 = puVar14;
              _ZdlPv(__ptr_00);
            }
          }
        }
        else {
          if (iVar6 != 1) goto LAB_00abddac;
          iVar6 = FUN_00abe2f8(param_2,param_1[0x1d]);
          bVar5 = param_1[0x1e] <= iVar6;
        }
      }
      else {
                    /* catch() { ... } // from try @ 00abc3ac with catch @ 00abdd48 */
        if (iVar6 == 2) {
                    /* catch() { ... } // from try @ 00abc520 with catch @ 00abdf64 */
          bVar5 = FUN_00728f80(param_1[0x1f]);
        }
        else {
          if (iVar6 != 3) goto LAB_00abddac;
          lVar23 = *(long *)(param_1 + 8);
          if (*(long *)(param_1 + 10) == lVar23) goto LAB_00abdf70;
          pwVar18 = *(wchar_t **)(param_2 + 0x38);
          uVar21 = 0;
          do {
                    /* catch() { ... } // from try @ 00abc3a0 with catch @ 00abdd68 */
            pwVar8 = wmemchr(*(wchar_t **)(param_2 + 0x30),*(wchar_t *)(lVar23 + uVar21 * 4),
                             (long)pwVar18 - (long)*(wchar_t **)(param_2 + 0x30) >> 2);
            pwVar2 = pwVar18;
            if (pwVar8 != (wchar_t *)0x0) {
              pwVar2 = pwVar8;
            }
            pwVar18 = *(wchar_t **)(param_2 + 0x38);
            bVar5 = pwVar2 != pwVar18;
            if (pwVar2 == pwVar18) break;
            lVar23 = *(long *)(param_1 + 8);
            uVar21 = uVar21 + 1;
          } while (uVar21 < (ulong)(*(long *)(param_1 + 10) - lVar23 >> 2));
        }
      }
    }
  }
LAB_00abddb0:
  _ZdlPv(piVar7);
                    /* catch() { ... } // from try @ 00abc348 with catch @ 00abddbc */
                    /* catch() { ... } // from try @ 00abc31c with catch @ 00abddc0 */
                    /* catch() { ... } // from try @ 00abc6b0 with catch @ 00abddc4 */
  if (*(long *)(uVar4 + 0x28) == local_68) {
    return bVar5 & 1;
  }
LAB_00abe198:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
LAB_00abe0b4:
  if (*(long *)(uVar10 + 0x28) == local_68) {
    FUN_0080c4c4(&local_80);
    puVar14 = extraout_x8;
LAB_00abe0cc:
    if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
      FUN_00470bb0(puVar14);
    }
  }
  goto LAB_00abe198;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abdbc0"></a> `00abdbc0` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00abdbc4"></a> `00abdbc4` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abdbc8"></a> `00abdbc8` | `fc 6f 06 a9` | stp x28,x27,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abdbcc"></a> `00abdbcc` | `fa 67 07 a9` | stp x26,x25,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abdbd0"></a> `00abdbd0` | `f8 5f 08 a9` | stp x24,x23,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abdbd4"></a> `00abdbd4` | `f6 57 09 a9` | stp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abdbd8"></a> `00abdbd8` | `f4 4f 0a a9` | stp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00abdbdc"></a> `00abdbdc` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00abdbe0"></a> `00abdbe0` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abdbe4"></a> `00abdbe4` | `f6 03 02 2a` | mov w22,w2 | `FALL_THROUGH`
<a id="insn-00abdbe8"></a> `00abdbe8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00abdbec"></a> `00abdbec` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00abdbf0"></a> `00abdbf0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00abdbf4"></a> `00abdbf4` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdbf8"></a> `00abdbf8` | `80 00 80 52` | mov w0,#0x4 | `FALL_THROUGH`
<a id="insn-00abdbfc"></a> `00abdbfc` | `71 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc00"></a> `00abdc00` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00abdc04"></a> `00abdc04` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abdc08"></a> `00abdc08` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00abdc0c"></a> `00abdc0c` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00abdc10"></a> `00abdc10` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc14"></a> `00abdc14` | `cc 01 00 54` | b.gt 0x00abdc4c | `CONDITIONAL_JUMP`
<a id="insn-00abdc18"></a> `00abdc18` | `88 02 00 34` | cbz w8,0x00abdc68 | `CONDITIONAL_JUMP`
<a id="insn-00abdc1c"></a> `00abdc1c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc20"></a> `00abdc20` | `81 0c 00 54` | b.ne 0x00abddb0 | `CONDITIONAL_JUMP`
<a id="insn-00abdc24"></a> `00abdc24` | `88 76 40 b9` | ldr w8,[x20, #0x74] | `FALL_THROUGH`
<a id="insn-00abdc28"></a> `00abdc28` | `78 12 00 91` | add x24,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc2c"></a> `00abdc2c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc30"></a> `00abdc30` | `0c 03 00 54` | b.gt 0x00abdc90 | `CONDITIONAL_JUMP`
<a id="insn-00abdc34"></a> `00abdc34` | `08 04 00 34` | cbz w8,0x00abdcb4 | `CONDITIONAL_JUMP`
<a id="insn-00abdc38"></a> `00abdc38` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc3c"></a> `00abdc3c` | `61 05 00 54` | b.ne 0x00abdce8 | `CONDITIONAL_JUMP`
<a id="insn-00abdc40"></a> `00abdc40` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdc44"></a> `00abdc44` | `5f 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc48"></a> `00abdc48` | `18 00 00 14` | b 0x00abdca8 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdc4c"></a> `00abdc4c` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00abdc50"></a> `00abdc50` | `60 01 00 54` | b.eq 0x00abdc7c | `CONDITIONAL_JUMP`
<a id="insn-00abdc54"></a> `00abdc54` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00abdc58"></a> `00abdc58` | `c1 0a 00 54` | b.ne 0x00abddb0 | `CONDITIONAL_JUMP`
<a id="insn-00abdc5c"></a> `00abdc5c` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdc60"></a> `00abdc60` | `58 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc64"></a> `00abdc64` | `03 00 00 14` | b 0x00abdc70 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdc68"></a> `00abdc68` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdc6c"></a> `00abdc6c` | `55 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc70"></a> `00abdc70` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abdc74"></a> `00abdc74` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00abdc78"></a> `00abdc78` | `16 00 00 14` | b 0x00abdcd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdc7c"></a> `00abdc7c` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdc80"></a> `00abdc80` | `50 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc84"></a> `00abdc84` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abdc88"></a> `00abdc88` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc8c"></a> `00abdc8c` | `11 00 00 14` | b 0x00abdcd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdc90"></a> `00abdc90` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00abdc94"></a> `00abdc94` | `60 01 00 54` | b.eq 0x00abdcc0 | `CONDITIONAL_JUMP`
<a id="insn-00abdc98"></a> `00abdc98` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc9c"></a> `00abdc9c` | `61 02 00 54` | b.ne 0x00abdce8 | `CONDITIONAL_JUMP`
<a id="insn-00abdca0"></a> `00abdca0` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdca4"></a> `00abdca4` | `47 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdca8"></a> `00abdca8` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abdcac"></a> `00abdcac` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdcb0"></a> `00abdcb0` | `08 00 00 14` | b 0x00abdcd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdcb4"></a> `00abdcb4` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdcb8"></a> `00abdcb8` | `42 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdcbc"></a> `00abdcbc` | `ed ff ff 17` | b 0x00abdc70 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdcc0"></a> `00abdcc0` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00abdcc4"></a> `00abdcc4` | `3f 6d 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdcc8"></a> `00abdcc8` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abdccc"></a> `00abdccc` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00abdcd0"></a> `00abdcd0` | `69 02 40 b9` | ldr w9,[x19] | `FALL_THROUGH`
<a id="insn-00abdcd4"></a> `00abdcd4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abdcd8"></a> `00abdcd8` | `f8 22 00 91` | add x24,x23,#0x8 | `FALL_THROUGH`
<a id="insn-00abdcdc"></a> `00abdcdc` | `e9 22 00 29` | stp w9,w8,[x23] | `FALL_THROUGH`
<a id="insn-00abdce0"></a> `00abdce0` | `40 6d 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdce4"></a> `00abdce4` | `f3 03 17 aa` | mov x19,x23 | `FALL_THROUGH`
<a id="insn-00abdce8"></a> `00abdce8` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00abdcec"></a> `00abdcec` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00abdcf0"></a> `00abdcf0` | `3f 01 16 6b` | cmp w9,w22 | `FALL_THROUGH`
<a id="insn-00abdcf4"></a> `00abdcf4` | `a0 00 00 54` | b.eq 0x00abdd08 | `CONDITIONAL_JUMP`
<a id="insn-00abdcf8"></a> `00abdcf8` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdcfc"></a> `00abdcfc` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-00abdd00"></a> `00abdd00` | `61 ff ff 54` | b.ne 0x00abdcec | `CONDITIONAL_JUMP`
<a id="insn-00abdd04"></a> `00abdd04` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00abdd08"></a> `00abdd08` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-00abdd0c"></a> `00abdd0c` | `00 05 00 54` | b.eq 0x00abddac | `CONDITIONAL_JUMP`
<a id="insn-00abdd10"></a> `00abdd10` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00abdd14"></a> `00abdd14` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdd18"></a> `00abdd18` | `6c 01 00 54` | b.gt 0x00abdd44 | `CONDITIONAL_JUMP`
<a id="insn-00abdd1c"></a> `00abdd1c` | `88 06 00 34` | cbz w8,0x00abddec | `CONDITIONAL_JUMP`
<a id="insn-00abdd20"></a> `00abdd20` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdd24"></a> `00abdd24` | `41 04 00 54` | b.ne 0x00abddac | `CONDITIONAL_JUMP`
<a id="insn-00abdd28"></a> `00abdd28` | `81 76 40 b9` | ldr w1,[x20, #0x74] | `FALL_THROUGH`
<a id="insn-00abdd2c"></a> `00abdd2c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abdd30"></a> `00abdd30` | `72 01 00 94` | bl 0x00abe2f8 | `UNCONDITIONAL_CALL`
<a id="insn-00abdd34"></a> `00abdd34` | `88 7a 40 b9` | ldr w8,[x20, #0x78] | `FALL_THROUGH`
<a id="insn-00abdd38"></a> `00abdd38` | `1f 00 08 6b` | cmp w0,w8 | `FALL_THROUGH`
<a id="insn-00abdd3c"></a> `00abdd3c` | `f7 b7 9f 1a` | cset w23,ge | `FALL_THROUGH`
<a id="insn-00abdd40"></a> `00abdd40` | `1c 00 00 14` | b 0x00abddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdd44"></a> `00abdd44` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00abdd48"></a> `00abdd48` | `c0 10 00 54` | b.eq 0x00abdf60 | `CONDITIONAL_JUMP`
<a id="insn-00abdd4c"></a> `00abdd4c` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00abdd50"></a> `00abdd50` | `e1 02 00 54` | b.ne 0x00abddac | `CONDITIONAL_JUMP`
<a id="insn-00abdd54"></a> `00abdd54` | `88 26 42 a9` | ldp x8,x9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00abdd58"></a> `00abdd58` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abdd5c"></a> `00abdd5c` | `a0 10 00 54` | b.eq 0x00abdf70 | `CONDITIONAL_JUMP`
<a id="insn-00abdd60"></a> `00abdd60` | `b6 1e 40 f9` | ldr x22,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00abdd64"></a> `00abdd64` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00abdd68"></a> `00abdd68` | `a0 1a 40 f9` | ldr x0,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-00abdd6c"></a> `00abdd6c` | `01 79 78 b8` | ldr w1,[x8, x24, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abdd70"></a> `00abdd70` | `c9 02 00 cb` | sub x9,x22,x0 | `FALL_THROUGH`
<a id="insn-00abdd74"></a> `00abdd74` | `22 fd 42 93` | asr x2,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00abdd78"></a> `00abdd78` | `82 6e 06 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00abdd7c"></a> `00abdd7c` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00abdd80"></a> `00abdd80` | `c8 02 80 9a` | csel x8,x22,x0,eq | `FALL_THROUGH`
<a id="insn-00abdd84"></a> `00abdd84` | `b6 1e 40 f9` | ldr x22,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00abdd88"></a> `00abdd88` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00abdd8c"></a> `00abdd8c` | `f7 07 9f 1a` | cset w23,ne | `FALL_THROUGH`
<a id="insn-00abdd90"></a> `00abdd90` | `00 01 00 54` | b.eq 0x00abddb0 | `CONDITIONAL_JUMP`
<a id="insn-00abdd94"></a> `00abdd94` | `88 26 42 a9` | ldp x8,x9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00abdd98"></a> `00abdd98` | `18 07 00 91` | add x24,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00abdd9c"></a> `00abdd9c` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abdda0"></a> `00abdda0` | `1f 0b 89 eb` | cmp x24,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00abdda4"></a> `00abdda4` | `23 fe ff 54` | b.cc 0x00abdd68 | `CONDITIONAL_JUMP`
<a id="insn-00abdda8"></a> `00abdda8` | `02 00 00 14` | b 0x00abddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abddac"></a> `00abddac` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00abddb0"></a> `00abddb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abddb4"></a> `00abddb4` | `0b 6d 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abddb8"></a> `00abddb8` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00abddbc"></a> `00abddbc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abddc0"></a> `00abddc0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abddc4"></a> `00abddc4` | `a1 1e 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abddc8"></a> `00abddc8` | `e0 02 00 12` | and w0,w23,#0x1 | `FALL_THROUGH`
<a id="insn-00abddcc"></a> `00abddcc` | `f4 4f 4a a9` | ldp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00abddd0"></a> `00abddd0` | `f6 57 49 a9` | ldp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abddd4"></a> `00abddd4` | `f8 5f 48 a9` | ldp x24,x23,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abddd8"></a> `00abddd8` | `fa 67 47 a9` | ldp x26,x25,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abdddc"></a> `00abdddc` | `fc 6f 46 a9` | ldp x28,x27,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abdde0"></a> `00abdde0` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abdde4"></a> `00abdde4` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00abdde8"></a> `00abdde8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abddec"></a> `00abddec` | `ea 03 14 aa` | mov x10,x20 | `FALL_THROUGH`
<a id="insn-00abddf0"></a> `00abddf0` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00abddf4"></a> `00abddf4` | `48 25 c5 a9` | ldp x8,x9,[x10, #0x50]! | `FALL_THROUGH`
<a id="insn-00abddf8"></a> `00abddf8` | `bf 03 1f f8` | stur xzr,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abddfc"></a> `00abddfc` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abde00"></a> `00abde00` | `80 0b 00 54` | b.eq 0x00abdf70 | `CONDITIONAL_JUMP`
<a id="insn-00abde04"></a> `00abde04` | `fb 03 1f aa` | mov x27,xzr | `FALL_THROUGH`
<a id="insn-00abde08"></a> `00abde08` | `ea 6b 00 a9` | stp x10,x26,[sp] | `FALL_THROUGH`
<a id="insn-00abde0c"></a> `00abde0c` | `08 00 00 14` | b 0x00abde2c | `UNCONDITIONAL_JUMP`
<a id="insn-00abde10"></a> `00abde10` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abde14"></a> `00abde14` | `dc 02 1f f8` | stur x28,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-00abde18"></a> `00abde18` | `7b 07 00 91` | add x27,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00abde1c"></a> `00abde1c` | `88 26 45 a9` | ldp x8,x9,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00abde20"></a> `00abde20` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abde24"></a> `00abde24` | `7f 0b 89 eb` | cmp x27,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00abde28"></a> `00abde28` | `82 0a 00 54` | b.cs 0x00abdf78 | `CONDITIONAL_JUMP`
<a id="insn-00abde2c"></a> `00abde2c` | `08 79 7b b8` | ldr w8,[x8, x27, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abde30"></a> `00abde30` | `b6 83 5e f8` | ldur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00abde34"></a> `00abde34` | `28 03 f8 37` | tbnz w8,#0x1f,0x00abde98 | `CONDITIONAL_JUMP`
<a id="insn-00abde38"></a> `00abde38` | `a8 03 5f f8` | ldur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abde3c"></a> `00abde3c` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abde40"></a> `00abde40` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abde44"></a> `00abde44` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00abde48"></a> `00abde48` | `42 01 00 54` | b.cs 0x00abde70 | `CONDITIONAL_JUMP`
<a id="insn-00abde4c"></a> `00abde4c` | `df 7e 00 a9` | stp xzr,xzr,[x22] | `FALL_THROUGH`
<a id="insn-00abde50"></a> `00abde50` | `df 0a 00 f9` | str xzr,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00abde54"></a> `00abde54` | `e0 07 c0 3d` | ldr q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abde58"></a> `00abde58` | `c0 02 80 3d` | str q0,[x22] | `FALL_THROUGH`
<a id="insn-00abde5c"></a> `00abde5c` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abde60"></a> `00abde60` | `c8 0a 00 f9` | str x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00abde64"></a> `00abde64` | `d6 62 00 91` | add x22,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00abde68"></a> `00abde68` | `b6 83 1e f8` | stur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00abde6c"></a> `00abde6c` | `0b 00 00 14` | b 0x00abde98 | `UNCONDITIONAL_JUMP`
<a id="insn-00abde70"></a> `00abde70` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00abde74"></a> `00abde74` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00abde78"></a> `00abde78` | `96 60 ed 97` | bl 0x006160d0 | `UNCONDITIONAL_CALL`
<a id="insn-00abde7c"></a> `00abde7c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00abde80"></a> `00abde80` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abde84"></a> `00abde84` | `b6 83 1e f8` | stur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00abde88"></a> `00abde88` | `80 00 00 b4` | cbz x0,0x00abde98 | `CONDITIONAL_JUMP`
<a id="insn-00abde8c"></a> `00abde8c` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abde90"></a> `00abde90` | `d4 6c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abde94"></a> `00abde94` | `b6 83 5e f8` | ldur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00abde98"></a> `00abde98` | `a8 03 5e f8` | ldur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00abde9c"></a> `00abde9c` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00abdea0"></a> `00abdea0` | `c0 0f 00 54` | b.eq 0x00abe098 | `CONDITIONAL_JUMP`
<a id="insn-00abdea4"></a> `00abdea4` | `88 26 45 a9` | ldp x8,x9,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00abdea8"></a> `00abdea8` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abdeac"></a> `00abdeac` | `7f 0b 89 eb` | cmp x27,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00abdeb0"></a> `00abdeb0` | `62 0e 00 54` | b.cs 0x00abe07c | `CONDITIONAL_JUMP`
<a id="insn-00abdeb4"></a> `00abdeb4` | `00 79 7b b8` | ldr w0,[x8, x27, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abdeb8"></a> `00abdeb8` | `c0 bf e6 97` | bl 0x0046ddb8 | `UNCONDITIONAL_CALL`
<a id="insn-00abdebc"></a> `00abdebc` | `dc 26 7f a9` | ldp x28,x9,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-00abdec0"></a> `00abdec0` | `9f 03 09 eb` | cmp x28,x9 | `FALL_THROUGH`
<a id="insn-00abdec4"></a> `00abdec4` | `63 fa ff 54` | b.cc 0x00abde10 | `CONDITIONAL_JUMP`
<a id="insn-00abdec8"></a> `00abdec8` | `c8 62 00 d1` | sub x8,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00abdecc"></a> `00abdecc` | `17 01 40 f9` | ldr x23,[x8] | `FALL_THROUGH`
<a id="insn-00abded0"></a> `00abded0` | `98 03 17 cb` | sub x24,x28,x23 | `FALL_THROUGH`
<a id="insn-00abded4"></a> `00abded4` | `1c ff 42 93` | asr x28,x24,#0x2 | `FALL_THROUGH`
<a id="insn-00abded8"></a> `00abded8` | `8a 07 00 91` | add x10,x28,#0x1 | `FALL_THROUGH`
<a id="insn-00abdedc"></a> `00abdedc` | `4b fd 7e d3` | lsr x11,x10,#0x3e | `FALL_THROUGH`
<a id="insn-00abdee0"></a> `00abdee0` | `6b 0f 00 b5` | cbnz x11,0x00abe0cc | `CONDITIONAL_JUMP`
<a id="insn-00abdee4"></a> `00abdee4` | `28 01 17 cb` | sub x8,x9,x23 | `FALL_THROUGH`
<a id="insn-00abdee8"></a> `00abdee8` | `09 fd 41 93` | asr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdeec"></a> `00abdeec` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00abdef0"></a> `00abdef0` | `29 81 8a 9a` | csel x9,x9,x10,hi | `FALL_THROUGH`
<a id="insn-00abdef4"></a> `00abdef4` | `ea f3 7e b2` | orr x10,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-00abdef8"></a> `00abdef8` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00abdefc"></a> `00abdefc` | `08 00 f8 92` | mov x8,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00abdf00"></a> `00abdf00` | `35 31 88 9a` | csel x21,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abdf04"></a> `00abdf04` | `35 01 00 b4` | cbz x21,0x00abdf28 | `CONDITIONAL_JUMP`
<a id="insn-00abdf08"></a> `00abdf08` | `a8 fe 7e d3` | lsr x8,x21,#0x3e | `FALL_THROUGH`
<a id="insn-00abdf0c"></a> `00abdf0c` | `e8 0e 00 b5` | cbnz x8,0x00abe0e8 | `CONDITIONAL_JUMP`
<a id="insn-00abdf10"></a> `00abdf10` | `fa 03 00 2a` | mov w26,w0 | `FALL_THROUGH`
<a id="insn-00abdf14"></a> `00abdf14` | `a0 f6 7e d3` | lsl x0,x21,#0x2 | `FALL_THROUGH`
<a id="insn-00abdf18"></a> `00abdf18` | `aa 6c 06 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf1c"></a> `00abdf1c` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00abdf20"></a> `00abdf20` | `e0 03 1a 2a` | mov w0,w26 | `FALL_THROUGH`
<a id="insn-00abdf24"></a> `00abdf24` | `02 00 00 14` | b 0x00abdf2c | `UNCONDITIONAL_JUMP`
<a id="insn-00abdf28"></a> `00abdf28` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00abdf2c"></a> `00abdf2c` | `3c 0b 1c 8b` | add x28,x25,x28, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abdf30"></a> `00abdf30` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00abdf34"></a> `00abdf34` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00abdf38"></a> `00abdf38` | `35 0b 15 8b` | add x21,x25,x21, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abdf3c"></a> `00abdf3c` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abdf40"></a> `00abdf40` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00abdf44"></a> `00abdf44` | `fb 6c 06 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf48"></a> `00abdf48` | `d9 f2 3e a9` | stp x25,x28,[x22, #-0x18] | `FALL_THROUGH`
<a id="insn-00abdf4c"></a> `00abdf4c` | `d5 82 1f f8` | stur x21,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdf50"></a> `00abdf50` | `37 f6 ff b4` | cbz x23,0x00abde14 | `CONDITIONAL_JUMP`
<a id="insn-00abdf54"></a> `00abdf54` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00abdf58"></a> `00abdf58` | `a2 6c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf5c"></a> `00abdf5c` | `ae ff ff 17` | b 0x00abde14 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdf60"></a> `00abdf60` | `80 7e 40 b9` | ldr w0,[x20, #0x7c] | `FALL_THROUGH`
<a id="insn-00abdf64"></a> `00abdf64` | `07 ac f1 97` | bl 0x00728f80 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf68"></a> `00abdf68` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00abdf6c"></a> `00abdf6c` | `91 ff ff 17` | b 0x00abddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdf70"></a> `00abdf70` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00abdf74"></a> `00abdf74` | `8f ff ff 17` | b 0x00abddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdf78"></a> `00abdf78` | `b5 03 7e a9` | ldp x21,x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00abdf7c"></a> `00abdf7c` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00abdf80"></a> `00abdf80` | `40 05 00 54` | b.eq 0x00abe028 | `CONDITIONAL_JUMP`
<a id="insn-00abdf84"></a> `00abdf84` | `f7 f3 01 b2` | orr x23,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdf88"></a> `00abdf88` | `fa 07 40 f9` | ldr x26,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abdf8c"></a> `00abdf8c` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00abdf90"></a> `00abdf90` | `77 55 95 f2` | movk x23,#0xaaab | `FALL_THROUGH`
<a id="insn-00abdf94"></a> `00abdf94` | `18 03 80 52` | mov w24,#0x18 | `FALL_THROUGH`
<a id="insn-00abdf98"></a> `00abdf98` | `08 00 15 cb` | sub x8,x0,x21 | `FALL_THROUGH`
<a id="insn-00abdf9c"></a> `00abdf9c` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00abdfa0"></a> `00abdfa0` | `08 7d 17 9b` | mul x8,x8,x23 | `FALL_THROUGH`
<a id="insn-00abdfa4"></a> `00abdfa4` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00abdfa8"></a> `00abdfa8` | `69 08 00 54` | b.ls 0x00abe0b4 | `CONDITIONAL_JUMP`
<a id="insn-00abdfac"></a> `00abdfac` | `c8 56 18 9b` | madd x8,x22,x24,x21 | `FALL_THROUGH`
<a id="insn-00abdfb0"></a> `00abdfb0` | `08 25 40 a9` | ldp x8,x9,[x8] | `FALL_THROUGH`
<a id="insn-00abdfb4"></a> `00abdfb4` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abdfb8"></a> `00abdfb8` | `00 03 00 54` | b.eq 0x00abe018 | `CONDITIONAL_JUMP`
<a id="insn-00abdfbc"></a> `00abdfbc` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00abdfc0"></a> `00abdfc0` | `01 79 79 b8` | ldr w1,[x8, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abdfc4"></a> `00abdfc4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abdfc8"></a> `00abdfc8` | `75 00 00 94` | bl 0x00abe19c | `UNCONDITIONAL_CALL`
<a id="insn-00abdfcc"></a> `00abdfcc` | `e8 03 00 2a` | mov w8,w0 | `FALL_THROUGH`
<a id="insn-00abdfd0"></a> `00abdfd0` | `b5 03 7e a9` | ldp x21,x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00abdfd4"></a> `00abdfd4` | `09 00 15 cb` | sub x9,x0,x21 | `FALL_THROUGH`
<a id="insn-00abdfd8"></a> `00abdfd8` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00abdfdc"></a> `00abdfdc` | `29 7d 17 9b` | mul x9,x9,x23 | `FALL_THROUGH`
<a id="insn-00abdfe0"></a> `00abdfe0` | `48 01 00 37` | tbnz w8,#0x0,0x00abe008 | `CONDITIONAL_JUMP`
<a id="insn-00abdfe4"></a> `00abdfe4` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00abdfe8"></a> `00abdfe8` | `69 06 00 54` | b.ls 0x00abe0b4 | `CONDITIONAL_JUMP`
<a id="insn-00abdfec"></a> `00abdfec` | `c8 56 18 9b` | madd x8,x22,x24,x21 | `FALL_THROUGH`
<a id="insn-00abdff0"></a> `00abdff0` | `39 07 00 91` | add x25,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00abdff4"></a> `00abdff4` | `08 25 40 a9` | ldp x8,x9,[x8] | `FALL_THROUGH`
<a id="insn-00abdff8"></a> `00abdff8` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abdffc"></a> `00abdffc` | `3f 0b 89 eb` | cmp x25,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00abe000"></a> `00abe000` | `03 fe ff 54` | b.cc 0x00abdfc0 | `CONDITIONAL_JUMP`
<a id="insn-00abe004"></a> `00abe004` | `05 00 00 14` | b 0x00abe018 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe008"></a> `00abe008` | `d6 06 00 91` | add x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00abe00c"></a> `00abe00c` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00abe010"></a> `00abe010` | `48 fc ff 54` | b.hi 0x00abdf98 | `CONDITIONAL_JUMP`
<a id="insn-00abe014"></a> `00abe014` | `07 00 00 14` | b 0x00abe030 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe018"></a> `00abe018` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00abe01c"></a> `00abe01c` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00abe020"></a> `00abe020` | `01 01 00 54` | b.ne 0x00abe040 | `CONDITIONAL_JUMP`
<a id="insn-00abe024"></a> `00abe024` | `13 00 00 14` | b 0x00abe070 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe028"></a> `00abe028` | `fa 07 40 f9` | ldr x26,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abe02c"></a> `00abe02c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abe030"></a> `00abe030` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00abe034"></a> `00abe034` | `f5 eb ff b4` | cbz x21,0x00abddb0 | `CONDITIONAL_JUMP`
<a id="insn-00abe038"></a> `00abe038` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00abe03c"></a> `00abe03c` | `a0 01 00 54` | b.eq 0x00abe070 | `CONDITIONAL_JUMP`
<a id="insn-00abe040"></a> `00abe040` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00abe044"></a> `00abe044` | `04 00 00 14` | b 0x00abe054 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe048"></a> `00abe048` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00abe04c"></a> `00abe04c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abe050"></a> `00abe050` | `e0 00 00 54` | b.eq 0x00abe06c | `CONDITIONAL_JUMP`
<a id="insn-00abe054"></a> `00abe054` | `88 8e 5e f8` | ldr x8,[x20, #-0x18]! | `FALL_THROUGH`
<a id="insn-00abe058"></a> `00abe058` | `88 ff ff b4` | cbz x8,0x00abe048 | `CONDITIONAL_JUMP`
<a id="insn-00abe05c"></a> `00abe05c` | `08 00 1f f8` | stur x8,[x0, #-0x10] | `FALL_THROUGH`
<a id="insn-00abe060"></a> `00abe060` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00abe064"></a> `00abe064` | `5f 6c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abe068"></a> `00abe068` | `f8 ff ff 17` | b 0x00abe048 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe06c"></a> `00abe06c` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00abe070"></a> `00abe070` | `b5 83 1e f8` | stur x21,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00abe074"></a> `00abe074` | `5b 6c 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00abe078"></a> `00abe078` | `4e ff ff 17` | b 0x00abddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe07c"></a> `00abe07c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abe080"></a> `00abe080` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abe084"></a> `00abe084` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abe088"></a> `00abe088` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abe08c"></a> `00abe08c` | `61 08 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abe090"></a> `00abe090` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00abe094"></a> `00abe094` | `b3 85 e7 97` | bl 0x0049f760 | `CALL_TERMINATOR`
<a id="insn-00abe098"></a> `00abe098` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abe09c"></a> `00abe09c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abe0a0"></a> `00abe0a0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abe0a4"></a> `00abe0a4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abe0a8"></a> `00abe0a8` | `81 07 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abe0ac"></a> `00abe0ac` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00abe0b0"></a> `00abe0b0` | `05 39 f5 97` | bl 0x0080c4c4 | `UNCONDITIONAL_CALL`
<a id="insn-00abe0b4"></a> `00abe0b4` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00abe0b8"></a> `00abe0b8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abe0bc"></a> `00abe0bc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abe0c0"></a> `00abe0c0` | `c1 06 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abe0c4"></a> `00abe0c4` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00abe0c8"></a> `00abe0c8` | `ff 38 f5 97` | bl 0x0080c4c4 | `UNCONDITIONAL_CALL`
<a id="insn-00abe0cc"></a> `00abe0cc` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abe0d0"></a> `00abe0d0` | `29 15 40 f9` | ldr x9,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abe0d4"></a> `00abe0d4` | `aa 83 5f f8` | ldur x10,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abe0d8"></a> `00abe0d8` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00abe0dc"></a> `00abe0dc` | `e1 05 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abe0e0"></a> `00abe0e0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00abe0e4"></a> `00abe0e4` | `b3 ca e6 97` | bl 0x00470bb0 | `CALL_TERMINATOR`
<a id="insn-00abe0e8"></a> `00abe0e8` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abe0ec"></a> `00abe0ec` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abe0f0"></a> `00abe0f0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abe0f4"></a> `00abe0f4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abe0f8"></a> `00abe0f8` | `01 05 00 54` | b.ne 0x00abe198 | `CONDITIONAL_JUMP`
<a id="insn-00abe0fc"></a> `00abe0fc` | `4d 0c e6 97` | bl 0x00441230 | `CALL_TERMINATOR`
<a id="insn-00abe198"></a> `00abe198` | `1e 6c 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abdbc0`](#insn-00abdbc0) 範囲 `[['00abdbc0', '00abdbcf']]`
  - `FALL_THROUGH` [`00abdbcc`](#insn-00abdbcc) → [`00abdbd0`](#insn-00abdbd0)
- ブロック [`00abdbd0`](#insn-00abdbd0) 範囲 `[['00abdbd0', '00abdbe3']]`
  - `FALL_THROUGH` [`00abdbe0`](#insn-00abdbe0) → [`00abdbe4`](#insn-00abdbe4)
- ブロック [`00abdbe4`](#insn-00abdbe4) 範囲 `[['00abdbe4', '00abdbf7']]`
  - `FALL_THROUGH` [`00abdbf4`](#insn-00abdbf4) → [`00abdbf8`](#insn-00abdbf8)
- ブロック [`00abdbf8`](#insn-00abdbf8) 範囲 `[['00abdbf8', '00abdc0b']]`
  - `FALL_THROUGH` [`00abdc08`](#insn-00abdc08) → [`00abdc0c`](#insn-00abdc0c)
- ブロック [`00abdc0c`](#insn-00abdc0c) 範囲 `[['00abdc0c', '00abdc17']]`
  - `CONDITIONAL_JUMP` [`00abdc14`](#insn-00abdc14) → [`00abdc4c`](#insn-00abdc4c)
  - `FALL_THROUGH` [`00abdc14`](#insn-00abdc14) → [`00abdc18`](#insn-00abdc18)
- ブロック [`00abdc18`](#insn-00abdc18) 範囲 `[['00abdc18', '00abdc1b']]`
  - `CONDITIONAL_JUMP` [`00abdc18`](#insn-00abdc18) → [`00abdc68`](#insn-00abdc68)
  - `FALL_THROUGH` [`00abdc18`](#insn-00abdc18) → [`00abdc1c`](#insn-00abdc1c)
- ブロック [`00abdc1c`](#insn-00abdc1c) 範囲 `[['00abdc1c', '00abdc1f']]`
  - `FALL_THROUGH` [`00abdc1c`](#insn-00abdc1c) → [`00abdc20`](#insn-00abdc20)
- ブロック [`00abdc20`](#insn-00abdc20) 範囲 `[['00abdc20', '00abdc23']]`
  - `CONDITIONAL_JUMP` [`00abdc20`](#insn-00abdc20) → [`00abddb0`](#insn-00abddb0)
  - `FALL_THROUGH` [`00abdc20`](#insn-00abdc20) → [`00abdc24`](#insn-00abdc24)
- ブロック [`00abdc24`](#insn-00abdc24) 範囲 `[['00abdc24', '00abdc33']]`
  - `CONDITIONAL_JUMP` [`00abdc30`](#insn-00abdc30) → [`00abdc90`](#insn-00abdc90)
  - `FALL_THROUGH` [`00abdc30`](#insn-00abdc30) → [`00abdc34`](#insn-00abdc34)
- ブロック [`00abdc34`](#insn-00abdc34) 範囲 `[['00abdc34', '00abdc37']]`
  - `CONDITIONAL_JUMP` [`00abdc34`](#insn-00abdc34) → [`00abdcb4`](#insn-00abdcb4)
  - `FALL_THROUGH` [`00abdc34`](#insn-00abdc34) → [`00abdc38`](#insn-00abdc38)
- ブロック [`00abdc38`](#insn-00abdc38) 範囲 `[['00abdc38', '00abdc3f']]`
  - `CONDITIONAL_JUMP` [`00abdc3c`](#insn-00abdc3c) → [`00abdce8`](#insn-00abdce8)
  - `FALL_THROUGH` [`00abdc3c`](#insn-00abdc3c) → [`00abdc40`](#insn-00abdc40)
- ブロック [`00abdc40`](#insn-00abdc40) 範囲 `[['00abdc40', '00abdc47']]`
  - `FALL_THROUGH` [`00abdc44`](#insn-00abdc44) → [`00abdc48`](#insn-00abdc48)
- ブロック [`00abdc48`](#insn-00abdc48) 範囲 `[['00abdc48', '00abdc4b']]`
  - `UNCONDITIONAL_JUMP` [`00abdc48`](#insn-00abdc48) → [`00abdca8`](#insn-00abdca8)
- ブロック [`00abdc4c`](#insn-00abdc4c) 範囲 `[['00abdc4c', '00abdc53']]`
  - `CONDITIONAL_JUMP` [`00abdc50`](#insn-00abdc50) → [`00abdc7c`](#insn-00abdc7c)
  - `FALL_THROUGH` [`00abdc50`](#insn-00abdc50) → [`00abdc54`](#insn-00abdc54)
- ブロック [`00abdc54`](#insn-00abdc54) 範囲 `[['00abdc54', '00abdc5b']]`
  - `CONDITIONAL_JUMP` [`00abdc58`](#insn-00abdc58) → [`00abddb0`](#insn-00abddb0)
  - `FALL_THROUGH` [`00abdc58`](#insn-00abdc58) → [`00abdc5c`](#insn-00abdc5c)
- ブロック [`00abdc5c`](#insn-00abdc5c) 範囲 `[['00abdc5c', '00abdc5f']]`
  - `FALL_THROUGH` [`00abdc5c`](#insn-00abdc5c) → [`00abdc60`](#insn-00abdc60)
- ブロック [`00abdc60`](#insn-00abdc60) 範囲 `[['00abdc60', '00abdc67']]`
  - `UNCONDITIONAL_JUMP` [`00abdc64`](#insn-00abdc64) → [`00abdc70`](#insn-00abdc70)
- ブロック [`00abdc68`](#insn-00abdc68) 範囲 `[['00abdc68', '00abdc6f']]`
  - `FALL_THROUGH` [`00abdc6c`](#insn-00abdc6c) → [`00abdc70`](#insn-00abdc70)
- ブロック [`00abdc70`](#insn-00abdc70) 範囲 `[['00abdc70', '00abdc77']]`
  - `FALL_THROUGH` [`00abdc74`](#insn-00abdc74) → [`00abdc78`](#insn-00abdc78)
- ブロック [`00abdc78`](#insn-00abdc78) 範囲 `[['00abdc78', '00abdc7b']]`
  - `UNCONDITIONAL_JUMP` [`00abdc78`](#insn-00abdc78) → [`00abdcd0`](#insn-00abdcd0)
- ブロック [`00abdc7c`](#insn-00abdc7c) 範囲 `[['00abdc7c', '00abdc8f']]`
  - `UNCONDITIONAL_JUMP` [`00abdc8c`](#insn-00abdc8c) → [`00abdcd0`](#insn-00abdcd0)
- ブロック [`00abdc90`](#insn-00abdc90) 範囲 `[['00abdc90', '00abdc97']]`
  - `CONDITIONAL_JUMP` [`00abdc94`](#insn-00abdc94) → [`00abdcc0`](#insn-00abdcc0)
  - `FALL_THROUGH` [`00abdc94`](#insn-00abdc94) → [`00abdc98`](#insn-00abdc98)
- ブロック [`00abdc98`](#insn-00abdc98) 範囲 `[['00abdc98', '00abdc9f']]`
  - `CONDITIONAL_JUMP` [`00abdc9c`](#insn-00abdc9c) → [`00abdce8`](#insn-00abdce8)
  - `FALL_THROUGH` [`00abdc9c`](#insn-00abdc9c) → [`00abdca0`](#insn-00abdca0)
- ブロック [`00abdca0`](#insn-00abdca0) 範囲 `[['00abdca0', '00abdca7']]`
  - `FALL_THROUGH` [`00abdca4`](#insn-00abdca4) → [`00abdca8`](#insn-00abdca8)
- ブロック [`00abdca8`](#insn-00abdca8) 範囲 `[['00abdca8', '00abdcb3']]`
  - `UNCONDITIONAL_JUMP` [`00abdcb0`](#insn-00abdcb0) → [`00abdcd0`](#insn-00abdcd0)
- ブロック [`00abdcb4`](#insn-00abdcb4) 範囲 `[['00abdcb4', '00abdcbf']]`
  - `UNCONDITIONAL_JUMP` [`00abdcbc`](#insn-00abdcbc) → [`00abdc70`](#insn-00abdc70)
- ブロック [`00abdcc0`](#insn-00abdcc0) 範囲 `[['00abdcc0', '00abdcc3']]`
  - `FALL_THROUGH` [`00abdcc0`](#insn-00abdcc0) → [`00abdcc4`](#insn-00abdcc4)
- ブロック [`00abdcc4`](#insn-00abdcc4) 範囲 `[['00abdcc4', '00abdcc7']]`
  - `FALL_THROUGH` [`00abdcc4`](#insn-00abdcc4) → [`00abdcc8`](#insn-00abdcc8)
- ブロック [`00abdcc8`](#insn-00abdcc8) 範囲 `[['00abdcc8', '00abdccb']]`
  - `FALL_THROUGH` [`00abdcc8`](#insn-00abdcc8) → [`00abdccc`](#insn-00abdccc)
- ブロック [`00abdccc`](#insn-00abdccc) 範囲 `[['00abdccc', '00abdccf']]`
  - `FALL_THROUGH` [`00abdccc`](#insn-00abdccc) → [`00abdcd0`](#insn-00abdcd0)
- ブロック [`00abdcd0`](#insn-00abdcd0) 範囲 `[['00abdcd0', '00abdcd3']]`
  - `FALL_THROUGH` [`00abdcd0`](#insn-00abdcd0) → [`00abdcd4`](#insn-00abdcd4)
- ブロック [`00abdcd4`](#insn-00abdcd4) 範囲 `[['00abdcd4', '00abdcd7']]`
  - `FALL_THROUGH` [`00abdcd4`](#insn-00abdcd4) → [`00abdcd8`](#insn-00abdcd8)
- ブロック [`00abdcd8`](#insn-00abdcd8) 範囲 `[['00abdcd8', '00abdcdb']]`
  - `FALL_THROUGH` [`00abdcd8`](#insn-00abdcd8) → [`00abdcdc`](#insn-00abdcdc)
- ブロック [`00abdcdc`](#insn-00abdcdc) 範囲 `[['00abdcdc', '00abdcdf']]`
  - `FALL_THROUGH` [`00abdcdc`](#insn-00abdcdc) → [`00abdce0`](#insn-00abdce0)
- ブロック [`00abdce0`](#insn-00abdce0) 範囲 `[['00abdce0', '00abdce3']]`
  - `FALL_THROUGH` [`00abdce0`](#insn-00abdce0) → [`00abdce4`](#insn-00abdce4)
- ブロック [`00abdce4`](#insn-00abdce4) 範囲 `[['00abdce4', '00abdce7']]`
  - `FALL_THROUGH` [`00abdce4`](#insn-00abdce4) → [`00abdce8`](#insn-00abdce8)
- ブロック [`00abdce8`](#insn-00abdce8) 範囲 `[['00abdce8', '00abdceb']]`
  - `FALL_THROUGH` [`00abdce8`](#insn-00abdce8) → [`00abdcec`](#insn-00abdcec)
- ブロック [`00abdcec`](#insn-00abdcec) 範囲 `[['00abdcec', '00abdcef']]`
  - `FALL_THROUGH` [`00abdcec`](#insn-00abdcec) → [`00abdcf0`](#insn-00abdcf0)
- ブロック [`00abdcf0`](#insn-00abdcf0) 範囲 `[['00abdcf0', '00abdcf3']]`
  - `FALL_THROUGH` [`00abdcf0`](#insn-00abdcf0) → [`00abdcf4`](#insn-00abdcf4)
- ブロック [`00abdcf4`](#insn-00abdcf4) 範囲 `[['00abdcf4', '00abdcf7']]`
  - `CONDITIONAL_JUMP` [`00abdcf4`](#insn-00abdcf4) → [`00abdd08`](#insn-00abdd08)
  - `FALL_THROUGH` [`00abdcf4`](#insn-00abdcf4) → [`00abdcf8`](#insn-00abdcf8)
- ブロック [`00abdcf8`](#insn-00abdcf8) 範囲 `[['00abdcf8', '00abdcfb']]`
  - `FALL_THROUGH` [`00abdcf8`](#insn-00abdcf8) → [`00abdcfc`](#insn-00abdcfc)
- ブロック [`00abdcfc`](#insn-00abdcfc) 範囲 `[['00abdcfc', '00abdd03']]`
  - `CONDITIONAL_JUMP` [`00abdd00`](#insn-00abdd00) → [`00abdcec`](#insn-00abdcec)
  - `FALL_THROUGH` [`00abdd00`](#insn-00abdd00) → [`00abdd04`](#insn-00abdd04)
- ブロック [`00abdd04`](#insn-00abdd04) 範囲 `[['00abdd04', '00abdd07']]`
  - `FALL_THROUGH` [`00abdd04`](#insn-00abdd04) → [`00abdd08`](#insn-00abdd08)
- ブロック [`00abdd08`](#insn-00abdd08) 範囲 `[['00abdd08', '00abdd0f']]`
  - `CONDITIONAL_JUMP` [`00abdd0c`](#insn-00abdd0c) → [`00abddac`](#insn-00abddac)
  - `FALL_THROUGH` [`00abdd0c`](#insn-00abdd0c) → [`00abdd10`](#insn-00abdd10)
- ブロック [`00abdd10`](#insn-00abdd10) 範囲 `[['00abdd10', '00abdd1b']]`
  - `CONDITIONAL_JUMP` [`00abdd18`](#insn-00abdd18) → [`00abdd44`](#insn-00abdd44)
  - `FALL_THROUGH` [`00abdd18`](#insn-00abdd18) → [`00abdd1c`](#insn-00abdd1c)
- ブロック [`00abdd1c`](#insn-00abdd1c) 範囲 `[['00abdd1c', '00abdd1f']]`
  - `CONDITIONAL_JUMP` [`00abdd1c`](#insn-00abdd1c) → [`00abddec`](#insn-00abddec)
  - `FALL_THROUGH` [`00abdd1c`](#insn-00abdd1c) → [`00abdd20`](#insn-00abdd20)
- ブロック [`00abdd20`](#insn-00abdd20) 範囲 `[['00abdd20', '00abdd27']]`
  - `CONDITIONAL_JUMP` [`00abdd24`](#insn-00abdd24) → [`00abddac`](#insn-00abddac)
  - `FALL_THROUGH` [`00abdd24`](#insn-00abdd24) → [`00abdd28`](#insn-00abdd28)
- ブロック [`00abdd28`](#insn-00abdd28) 範囲 `[['00abdd28', '00abdd43']]`
  - `UNCONDITIONAL_JUMP` [`00abdd40`](#insn-00abdd40) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abdd44`](#insn-00abdd44) 範囲 `[['00abdd44', '00abdd47']]`
  - `FALL_THROUGH` [`00abdd44`](#insn-00abdd44) → [`00abdd48`](#insn-00abdd48)
- ブロック [`00abdd48`](#insn-00abdd48) 範囲 `[['00abdd48', '00abdd4b']]`
  - `CONDITIONAL_JUMP` [`00abdd48`](#insn-00abdd48) → [`00abdf60`](#insn-00abdf60)
  - `FALL_THROUGH` [`00abdd48`](#insn-00abdd48) → [`00abdd4c`](#insn-00abdd4c)
- ブロック [`00abdd4c`](#insn-00abdd4c) 範囲 `[['00abdd4c', '00abdd53']]`
  - `CONDITIONAL_JUMP` [`00abdd50`](#insn-00abdd50) → [`00abddac`](#insn-00abddac)
  - `FALL_THROUGH` [`00abdd50`](#insn-00abdd50) → [`00abdd54`](#insn-00abdd54)
- ブロック [`00abdd54`](#insn-00abdd54) 範囲 `[['00abdd54', '00abdd5f']]`
  - `CONDITIONAL_JUMP` [`00abdd5c`](#insn-00abdd5c) → [`00abdf70`](#insn-00abdf70)
  - `FALL_THROUGH` [`00abdd5c`](#insn-00abdd5c) → [`00abdd60`](#insn-00abdd60)
- ブロック [`00abdd60`](#insn-00abdd60) 範囲 `[['00abdd60', '00abdd67']]`
  - `FALL_THROUGH` [`00abdd64`](#insn-00abdd64) → [`00abdd68`](#insn-00abdd68)
- ブロック [`00abdd68`](#insn-00abdd68) 範囲 `[['00abdd68', '00abdd93']]`
  - `CONDITIONAL_JUMP` [`00abdd90`](#insn-00abdd90) → [`00abddb0`](#insn-00abddb0)
  - `FALL_THROUGH` [`00abdd90`](#insn-00abdd90) → [`00abdd94`](#insn-00abdd94)
- ブロック [`00abdd94`](#insn-00abdd94) 範囲 `[['00abdd94', '00abdda7']]`
  - `CONDITIONAL_JUMP` [`00abdda4`](#insn-00abdda4) → [`00abdd68`](#insn-00abdd68)
  - `FALL_THROUGH` [`00abdda4`](#insn-00abdda4) → [`00abdda8`](#insn-00abdda8)
- ブロック [`00abdda8`](#insn-00abdda8) 範囲 `[['00abdda8', '00abddab']]`
  - `UNCONDITIONAL_JUMP` [`00abdda8`](#insn-00abdda8) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abddac`](#insn-00abddac) 範囲 `[['00abddac', '00abddaf']]`
  - `FALL_THROUGH` [`00abddac`](#insn-00abddac) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abddb0`](#insn-00abddb0) 範囲 `[['00abddb0', '00abddbb']]`
  - `FALL_THROUGH` [`00abddb8`](#insn-00abddb8) → [`00abddbc`](#insn-00abddbc)
- ブロック [`00abddbc`](#insn-00abddbc) 範囲 `[['00abddbc', '00abddbf']]`
  - `FALL_THROUGH` [`00abddbc`](#insn-00abddbc) → [`00abddc0`](#insn-00abddc0)
- ブロック [`00abddc0`](#insn-00abddc0) 範囲 `[['00abddc0', '00abddc3']]`
  - `FALL_THROUGH` [`00abddc0`](#insn-00abddc0) → [`00abddc4`](#insn-00abddc4)
- ブロック [`00abddc4`](#insn-00abddc4) 範囲 `[['00abddc4', '00abddc7']]`
  - `CONDITIONAL_JUMP` [`00abddc4`](#insn-00abddc4) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abddc4`](#insn-00abddc4) → [`00abddc8`](#insn-00abddc8)
- ブロック [`00abddc8`](#insn-00abddc8) 範囲 `[['00abddc8', '00abddeb']]`
- ブロック [`00abddec`](#insn-00abddec) 範囲 `[['00abddec', '00abde03']]`
  - `CONDITIONAL_JUMP` [`00abde00`](#insn-00abde00) → [`00abdf70`](#insn-00abdf70)
  - `FALL_THROUGH` [`00abde00`](#insn-00abde00) → [`00abde04`](#insn-00abde04)
- ブロック [`00abde04`](#insn-00abde04) 範囲 `[['00abde04', '00abde0f']]`
  - `UNCONDITIONAL_JUMP` [`00abde0c`](#insn-00abde0c) → [`00abde2c`](#insn-00abde2c)
- ブロック [`00abde10`](#insn-00abde10) 範囲 `[['00abde10', '00abde13']]`
  - `FALL_THROUGH` [`00abde10`](#insn-00abde10) → [`00abde14`](#insn-00abde14)
- ブロック [`00abde14`](#insn-00abde14) 範囲 `[['00abde14', '00abde2b']]`
  - `CONDITIONAL_JUMP` [`00abde28`](#insn-00abde28) → [`00abdf78`](#insn-00abdf78)
  - `FALL_THROUGH` [`00abde28`](#insn-00abde28) → [`00abde2c`](#insn-00abde2c)
- ブロック [`00abde2c`](#insn-00abde2c) 範囲 `[['00abde2c', '00abde37']]`
  - `CONDITIONAL_JUMP` [`00abde34`](#insn-00abde34) → [`00abde98`](#insn-00abde98)
  - `FALL_THROUGH` [`00abde34`](#insn-00abde34) → [`00abde38`](#insn-00abde38)
- ブロック [`00abde38`](#insn-00abde38) 範囲 `[['00abde38', '00abde4b']]`
  - `CONDITIONAL_JUMP` [`00abde48`](#insn-00abde48) → [`00abde70`](#insn-00abde70)
  - `FALL_THROUGH` [`00abde48`](#insn-00abde48) → [`00abde4c`](#insn-00abde4c)
- ブロック [`00abde4c`](#insn-00abde4c) 範囲 `[['00abde4c', '00abde63']]`
  - `FALL_THROUGH` [`00abde60`](#insn-00abde60) → [`00abde64`](#insn-00abde64)
- ブロック [`00abde64`](#insn-00abde64) 範囲 `[['00abde64', '00abde6f']]`
  - `UNCONDITIONAL_JUMP` [`00abde6c`](#insn-00abde6c) → [`00abde98`](#insn-00abde98)
- ブロック [`00abde70`](#insn-00abde70) 範囲 `[['00abde70', '00abde8b']]`
  - `CONDITIONAL_JUMP` [`00abde88`](#insn-00abde88) → [`00abde98`](#insn-00abde98)
  - `FALL_THROUGH` [`00abde88`](#insn-00abde88) → [`00abde8c`](#insn-00abde8c)
- ブロック [`00abde8c`](#insn-00abde8c) 範囲 `[['00abde8c', '00abde97']]`
  - `FALL_THROUGH` [`00abde94`](#insn-00abde94) → [`00abde98`](#insn-00abde98)
- ブロック [`00abde98`](#insn-00abde98) 範囲 `[['00abde98', '00abdea3']]`
  - `CONDITIONAL_JUMP` [`00abdea0`](#insn-00abdea0) → [`00abe098`](#insn-00abe098)
  - `FALL_THROUGH` [`00abdea0`](#insn-00abdea0) → [`00abdea4`](#insn-00abdea4)
- ブロック [`00abdea4`](#insn-00abdea4) 範囲 `[['00abdea4', '00abdeb3']]`
  - `CONDITIONAL_JUMP` [`00abdeb0`](#insn-00abdeb0) → [`00abe07c`](#insn-00abe07c)
  - `FALL_THROUGH` [`00abdeb0`](#insn-00abdeb0) → [`00abdeb4`](#insn-00abdeb4)
- ブロック [`00abdeb4`](#insn-00abdeb4) 範囲 `[['00abdeb4', '00abdec7']]`
  - `CONDITIONAL_JUMP` [`00abdec4`](#insn-00abdec4) → [`00abde10`](#insn-00abde10)
  - `FALL_THROUGH` [`00abdec4`](#insn-00abdec4) → [`00abdec8`](#insn-00abdec8)
- ブロック [`00abdec8`](#insn-00abdec8) 範囲 `[['00abdec8', '00abded7']]`
  - `FALL_THROUGH` [`00abded4`](#insn-00abded4) → [`00abded8`](#insn-00abded8)
- ブロック [`00abded8`](#insn-00abded8) 範囲 `[['00abded8', '00abdee3']]`
  - `CONDITIONAL_JUMP` [`00abdee0`](#insn-00abdee0) → [`00abe0cc`](#insn-00abe0cc)
  - `FALL_THROUGH` [`00abdee0`](#insn-00abdee0) → [`00abdee4`](#insn-00abdee4)
- ブロック [`00abdee4`](#insn-00abdee4) 範囲 `[['00abdee4', '00abdefb']]`
  - `FALL_THROUGH` [`00abdef8`](#insn-00abdef8) → [`00abdefc`](#insn-00abdefc)
- ブロック [`00abdefc`](#insn-00abdefc) 範囲 `[['00abdefc', '00abdf07']]`
  - `CONDITIONAL_JUMP` [`00abdf04`](#insn-00abdf04) → [`00abdf28`](#insn-00abdf28)
  - `FALL_THROUGH` [`00abdf04`](#insn-00abdf04) → [`00abdf08`](#insn-00abdf08)
- ブロック [`00abdf08`](#insn-00abdf08) 範囲 `[['00abdf08', '00abdf0f']]`
  - `CONDITIONAL_JUMP` [`00abdf0c`](#insn-00abdf0c) → [`00abe0e8`](#insn-00abe0e8)
  - `FALL_THROUGH` [`00abdf0c`](#insn-00abdf0c) → [`00abdf10`](#insn-00abdf10)
- ブロック [`00abdf10`](#insn-00abdf10) 範囲 `[['00abdf10', '00abdf1f']]`
  - `FALL_THROUGH` [`00abdf1c`](#insn-00abdf1c) → [`00abdf20`](#insn-00abdf20)
- ブロック [`00abdf20`](#insn-00abdf20) 範囲 `[['00abdf20', '00abdf27']]`
  - `UNCONDITIONAL_JUMP` [`00abdf24`](#insn-00abdf24) → [`00abdf2c`](#insn-00abdf2c)
- ブロック [`00abdf28`](#insn-00abdf28) 範囲 `[['00abdf28', '00abdf2b']]`
  - `FALL_THROUGH` [`00abdf28`](#insn-00abdf28) → [`00abdf2c`](#insn-00abdf2c)
- ブロック [`00abdf2c`](#insn-00abdf2c) 範囲 `[['00abdf2c', '00abdf53']]`
  - `CONDITIONAL_JUMP` [`00abdf50`](#insn-00abdf50) → [`00abde14`](#insn-00abde14)
  - `FALL_THROUGH` [`00abdf50`](#insn-00abdf50) → [`00abdf54`](#insn-00abdf54)
- ブロック [`00abdf54`](#insn-00abdf54) 範囲 `[['00abdf54', '00abdf5f']]`
  - `UNCONDITIONAL_JUMP` [`00abdf5c`](#insn-00abdf5c) → [`00abde14`](#insn-00abde14)
- ブロック [`00abdf60`](#insn-00abdf60) 範囲 `[['00abdf60', '00abdf63']]`
  - `FALL_THROUGH` [`00abdf60`](#insn-00abdf60) → [`00abdf64`](#insn-00abdf64)
- ブロック [`00abdf64`](#insn-00abdf64) 範囲 `[['00abdf64', '00abdf6f']]`
  - `UNCONDITIONAL_JUMP` [`00abdf6c`](#insn-00abdf6c) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abdf70`](#insn-00abdf70) 範囲 `[['00abdf70', '00abdf77']]`
  - `UNCONDITIONAL_JUMP` [`00abdf74`](#insn-00abdf74) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abdf78`](#insn-00abdf78) 範囲 `[['00abdf78', '00abdf83']]`
  - `CONDITIONAL_JUMP` [`00abdf80`](#insn-00abdf80) → [`00abe028`](#insn-00abe028)
  - `FALL_THROUGH` [`00abdf80`](#insn-00abdf80) → [`00abdf84`](#insn-00abdf84)
- ブロック [`00abdf84`](#insn-00abdf84) 範囲 `[['00abdf84', '00abdf97']]`
  - `FALL_THROUGH` [`00abdf94`](#insn-00abdf94) → [`00abdf98`](#insn-00abdf98)
- ブロック [`00abdf98`](#insn-00abdf98) 範囲 `[['00abdf98', '00abdfa7']]`
  - `FALL_THROUGH` [`00abdfa4`](#insn-00abdfa4) → [`00abdfa8`](#insn-00abdfa8)
- ブロック [`00abdfa8`](#insn-00abdfa8) 範囲 `[['00abdfa8', '00abdfab']]`
  - `CONDITIONAL_JUMP` [`00abdfa8`](#insn-00abdfa8) → [`00abe0b4`](#insn-00abe0b4)
  - `FALL_THROUGH` [`00abdfa8`](#insn-00abdfa8) → [`00abdfac`](#insn-00abdfac)
- ブロック [`00abdfac`](#insn-00abdfac) 範囲 `[['00abdfac', '00abdfbb']]`
  - `CONDITIONAL_JUMP` [`00abdfb8`](#insn-00abdfb8) → [`00abe018`](#insn-00abe018)
  - `FALL_THROUGH` [`00abdfb8`](#insn-00abdfb8) → [`00abdfbc`](#insn-00abdfbc)
- ブロック [`00abdfbc`](#insn-00abdfbc) 範囲 `[['00abdfbc', '00abdfbf']]`
  - `FALL_THROUGH` [`00abdfbc`](#insn-00abdfbc) → [`00abdfc0`](#insn-00abdfc0)
- ブロック [`00abdfc0`](#insn-00abdfc0) 範囲 `[['00abdfc0', '00abdfe3']]`
  - `CONDITIONAL_JUMP` [`00abdfe0`](#insn-00abdfe0) → [`00abe008`](#insn-00abe008)
  - `FALL_THROUGH` [`00abdfe0`](#insn-00abdfe0) → [`00abdfe4`](#insn-00abdfe4)
- ブロック [`00abdfe4`](#insn-00abdfe4) 範囲 `[['00abdfe4', '00abdfeb']]`
  - `CONDITIONAL_JUMP` [`00abdfe8`](#insn-00abdfe8) → [`00abe0b4`](#insn-00abe0b4)
  - `FALL_THROUGH` [`00abdfe8`](#insn-00abdfe8) → [`00abdfec`](#insn-00abdfec)
- ブロック [`00abdfec`](#insn-00abdfec) 範囲 `[['00abdfec', '00abe003']]`
  - `CONDITIONAL_JUMP` [`00abe000`](#insn-00abe000) → [`00abdfc0`](#insn-00abdfc0)
  - `FALL_THROUGH` [`00abe000`](#insn-00abe000) → [`00abe004`](#insn-00abe004)
- ブロック [`00abe004`](#insn-00abe004) 範囲 `[['00abe004', '00abe007']]`
  - `UNCONDITIONAL_JUMP` [`00abe004`](#insn-00abe004) → [`00abe018`](#insn-00abe018)
- ブロック [`00abe008`](#insn-00abe008) 範囲 `[['00abe008', '00abe013']]`
  - `CONDITIONAL_JUMP` [`00abe010`](#insn-00abe010) → [`00abdf98`](#insn-00abdf98)
  - `FALL_THROUGH` [`00abe010`](#insn-00abe010) → [`00abe014`](#insn-00abe014)
- ブロック [`00abe014`](#insn-00abe014) 範囲 `[['00abe014', '00abe017']]`
  - `UNCONDITIONAL_JUMP` [`00abe014`](#insn-00abe014) → [`00abe030`](#insn-00abe030)
- ブロック [`00abe018`](#insn-00abe018) 範囲 `[['00abe018', '00abe01b']]`
  - `FALL_THROUGH` [`00abe018`](#insn-00abe018) → [`00abe01c`](#insn-00abe01c)
- ブロック [`00abe01c`](#insn-00abe01c) 範囲 `[['00abe01c', '00abe023']]`
  - `CONDITIONAL_JUMP` [`00abe020`](#insn-00abe020) → [`00abe040`](#insn-00abe040)
  - `FALL_THROUGH` [`00abe020`](#insn-00abe020) → [`00abe024`](#insn-00abe024)
- ブロック [`00abe024`](#insn-00abe024) 範囲 `[['00abe024', '00abe027']]`
  - `UNCONDITIONAL_JUMP` [`00abe024`](#insn-00abe024) → [`00abe070`](#insn-00abe070)
- ブロック [`00abe028`](#insn-00abe028) 範囲 `[['00abe028', '00abe02f']]`
  - `FALL_THROUGH` [`00abe02c`](#insn-00abe02c) → [`00abe030`](#insn-00abe030)
- ブロック [`00abe030`](#insn-00abe030) 範囲 `[['00abe030', '00abe037']]`
  - `CONDITIONAL_JUMP` [`00abe034`](#insn-00abe034) → [`00abddb0`](#insn-00abddb0)
  - `FALL_THROUGH` [`00abe034`](#insn-00abe034) → [`00abe038`](#insn-00abe038)
- ブロック [`00abe038`](#insn-00abe038) 範囲 `[['00abe038', '00abe03b']]`
  - `FALL_THROUGH` [`00abe038`](#insn-00abe038) → [`00abe03c`](#insn-00abe03c)
- ブロック [`00abe03c`](#insn-00abe03c) 範囲 `[['00abe03c', '00abe03f']]`
  - `CONDITIONAL_JUMP` [`00abe03c`](#insn-00abe03c) → [`00abe070`](#insn-00abe070)
  - `FALL_THROUGH` [`00abe03c`](#insn-00abe03c) → [`00abe040`](#insn-00abe040)
- ブロック [`00abe040`](#insn-00abe040) 範囲 `[['00abe040', '00abe047']]`
  - `UNCONDITIONAL_JUMP` [`00abe044`](#insn-00abe044) → [`00abe054`](#insn-00abe054)
- ブロック [`00abe048`](#insn-00abe048) 範囲 `[['00abe048', '00abe053']]`
  - `CONDITIONAL_JUMP` [`00abe050`](#insn-00abe050) → [`00abe06c`](#insn-00abe06c)
  - `FALL_THROUGH` [`00abe050`](#insn-00abe050) → [`00abe054`](#insn-00abe054)
- ブロック [`00abe054`](#insn-00abe054) 範囲 `[['00abe054', '00abe057']]`
  - `FALL_THROUGH` [`00abe054`](#insn-00abe054) → [`00abe058`](#insn-00abe058)
- ブロック [`00abe058`](#insn-00abe058) 範囲 `[['00abe058', '00abe05b']]`
  - `CONDITIONAL_JUMP` [`00abe058`](#insn-00abe058) → [`00abe048`](#insn-00abe048)
  - `FALL_THROUGH` [`00abe058`](#insn-00abe058) → [`00abe05c`](#insn-00abe05c)
- ブロック [`00abe05c`](#insn-00abe05c) 範囲 `[['00abe05c', '00abe05f']]`
  - `FALL_THROUGH` [`00abe05c`](#insn-00abe05c) → [`00abe060`](#insn-00abe060)
- ブロック [`00abe060`](#insn-00abe060) 範囲 `[['00abe060', '00abe063']]`
  - `FALL_THROUGH` [`00abe060`](#insn-00abe060) → [`00abe064`](#insn-00abe064)
- ブロック [`00abe064`](#insn-00abe064) 範囲 `[['00abe064', '00abe067']]`
  - `FALL_THROUGH` [`00abe064`](#insn-00abe064) → [`00abe068`](#insn-00abe068)
- ブロック [`00abe068`](#insn-00abe068) 範囲 `[['00abe068', '00abe06b']]`
  - `UNCONDITIONAL_JUMP` [`00abe068`](#insn-00abe068) → [`00abe048`](#insn-00abe048)
- ブロック [`00abe06c`](#insn-00abe06c) 範囲 `[['00abe06c', '00abe06f']]`
  - `FALL_THROUGH` [`00abe06c`](#insn-00abe06c) → [`00abe070`](#insn-00abe070)
- ブロック [`00abe070`](#insn-00abe070) 範囲 `[['00abe070', '00abe07b']]`
  - `UNCONDITIONAL_JUMP` [`00abe078`](#insn-00abe078) → [`00abddb0`](#insn-00abddb0)
- ブロック [`00abe07c`](#insn-00abe07c) 範囲 `[['00abe07c', '00abe083']]`
  - `FALL_THROUGH` [`00abe080`](#insn-00abe080) → [`00abe084`](#insn-00abe084)
- ブロック [`00abe084`](#insn-00abe084) 範囲 `[['00abe084', '00abe087']]`
  - `FALL_THROUGH` [`00abe084`](#insn-00abe084) → [`00abe088`](#insn-00abe088)
- ブロック [`00abe088`](#insn-00abe088) 範囲 `[['00abe088', '00abe08f']]`
  - `CONDITIONAL_JUMP` [`00abe08c`](#insn-00abe08c) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abe08c`](#insn-00abe08c) → [`00abe090`](#insn-00abe090)
- ブロック [`00abe090`](#insn-00abe090) 範囲 `[['00abe090', '00abe097']]`
- ブロック [`00abe098`](#insn-00abe098) 範囲 `[['00abe098', '00abe0ab']]`
  - `CONDITIONAL_JUMP` [`00abe0a8`](#insn-00abe0a8) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abe0a8`](#insn-00abe0a8) → [`00abe0ac`](#insn-00abe0ac)
- ブロック [`00abe0ac`](#insn-00abe0ac) 範囲 `[['00abe0ac', '00abe0b3']]`
  - `FALL_THROUGH` [`00abe0b0`](#insn-00abe0b0) → [`00abe0b4`](#insn-00abe0b4)
- ブロック [`00abe0b4`](#insn-00abe0b4) 範囲 `[['00abe0b4', '00abe0c3']]`
  - `CONDITIONAL_JUMP` [`00abe0c0`](#insn-00abe0c0) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abe0c0`](#insn-00abe0c0) → [`00abe0c4`](#insn-00abe0c4)
- ブロック [`00abe0c4`](#insn-00abe0c4) 範囲 `[['00abe0c4', '00abe0cb']]`
  - `FALL_THROUGH` [`00abe0c8`](#insn-00abe0c8) → [`00abe0cc`](#insn-00abe0cc)
- ブロック [`00abe0cc`](#insn-00abe0cc) 範囲 `[['00abe0cc', '00abe0df']]`
  - `CONDITIONAL_JUMP` [`00abe0dc`](#insn-00abe0dc) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abe0dc`](#insn-00abe0dc) → [`00abe0e0`](#insn-00abe0e0)
- ブロック [`00abe0e0`](#insn-00abe0e0) 範囲 `[['00abe0e0', '00abe0e7']]`
- ブロック [`00abe0e8`](#insn-00abe0e8) 範囲 `[['00abe0e8', '00abe0fb']]`
  - `CONDITIONAL_JUMP` [`00abe0f8`](#insn-00abe0f8) → [`00abe198`](#insn-00abe198)
  - `FALL_THROUGH` [`00abe0f8`](#insn-00abe0f8) → [`00abe0fc`](#insn-00abe0fc)
- ブロック [`00abe0fc`](#insn-00abe0fc) 範囲 `[['00abe0fc', '00abe0ff']]`
- ブロック [`00abe198`](#insn-00abe198) 範囲 `[['00abe198', '00abe19b']]`

## 命令位置別の参照

- [`00abdbc4`](#insn-00abdbc4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbc8`](#insn-00abdbc8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbcc`](#insn-00abdbcc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbd0`](#insn-00abdbd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbd4`](#insn-00abdbd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbd8`](#insn-00abdbd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbf4`](#insn-00abdbf4) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbfc`](#insn-00abdbfc) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc14`](#insn-00abdc14) → [`00abdc4c`](#insn-00abdc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc18`](#insn-00abdc18) → [`00abdc68`](#insn-00abdc68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc20`](#insn-00abdc20) → [`00abddb0`](#insn-00abddb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc30`](#insn-00abdc30) → [`00abdc90`](#insn-00abdc90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc34`](#insn-00abdc34) → [`00abdcb4`](#insn-00abdcb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc3c`](#insn-00abdc3c) → [`00abdce8`](#insn-00abdce8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc44`](#insn-00abdc44) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc48`](#insn-00abdc48) → [`00abdca8`](#insn-00abdca8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc50`](#insn-00abdc50) → [`00abdc7c`](#insn-00abdc7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc58`](#insn-00abdc58) → [`00abddb0`](#insn-00abddb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc60`](#insn-00abdc60) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc64`](#insn-00abdc64) → [`00abdc70`](#insn-00abdc70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc6c`](#insn-00abdc6c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc78`](#insn-00abdc78) → [`00abdcd0`](#insn-00abdcd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc80`](#insn-00abdc80) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc8c`](#insn-00abdc8c) → [`00abdcd0`](#insn-00abdcd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc94`](#insn-00abdc94) → [`00abdcc0`](#insn-00abdcc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc9c`](#insn-00abdc9c) → [`00abdce8`](#insn-00abdce8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdca4`](#insn-00abdca4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdcb0`](#insn-00abdcb0) → [`00abdcd0`](#insn-00abdcd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdcb8`](#insn-00abdcb8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdcbc`](#insn-00abdcbc) → [`00abdc70`](#insn-00abdc70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdcc4`](#insn-00abdcc4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdce0`](#insn-00abdce0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abdcf4`](#insn-00abdcf4) → [`00abdd08`](#insn-00abdd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd00`](#insn-00abdd00) → [`00abdcec`](#insn-00abdcec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd0c`](#insn-00abdd0c) → [`00abddac`](#insn-00abddac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd18`](#insn-00abdd18) → [`00abdd44`](#insn-00abdd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd1c`](#insn-00abdd1c) → [`00abddec`](#insn-00abddec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd24`](#insn-00abdd24) → [`00abddac`](#insn-00abddac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd30`](#insn-00abdd30) → [`00abe2f8`](../00abe/00abe2f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abe2f8` · 推定シンボル `None` · 推定型 `None`
- [`00abdd40`](#insn-00abdd40) → [`00abddb0`](#insn-00abddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd48`](#insn-00abdd48) → [`00abdf60`](#insn-00abdf60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd50`](#insn-00abdd50) → [`00abddac`](#insn-00abddac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd5c`](#insn-00abdd5c) → [`00abdf70`](#insn-00abdf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd78`](#insn-00abdd78) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00abdd90`](#insn-00abdd90) → [`00abddb0`](#insn-00abddb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdda4`](#insn-00abdda4) → [`00abdd68`](#insn-00abdd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdda8`](#insn-00abdda8) → [`00abddb0`](#insn-00abddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddb4`](#insn-00abddb4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abddbc`](#insn-00abddbc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddc4`](#insn-00abddc4) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddcc`](#insn-00abddcc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddd0`](#insn-00abddd0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddd4`](#insn-00abddd4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddd8`](#insn-00abddd8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdddc`](#insn-00abdddc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdde0`](#insn-00abdde0) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddf0`](#insn-00abddf0) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddf8`](#insn-00abddf8) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde00`](#insn-00abde00) → [`00abdf70`](#insn-00abdf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde08`](#insn-00abde08) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde0c`](#insn-00abde0c) → [`00abde2c`](#insn-00abde2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde28`](#insn-00abde28) → [`00abdf78`](#insn-00abdf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde30`](#insn-00abde30) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde34`](#insn-00abde34) → [`00abde98`](#insn-00abde98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde38`](#insn-00abde38) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde3c`](#insn-00abde3c) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde40`](#insn-00abde40) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde48`](#insn-00abde48) → [`00abde70`](#insn-00abde70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde54`](#insn-00abde54) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde5c`](#insn-00abde5c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde68`](#insn-00abde68) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde6c`](#insn-00abde6c) → [`00abde98`](#insn-00abde98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde78`](#insn-00abde78) → [`006160d0`](../00616/006160d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006160d0` · 推定シンボル `None` · 推定型 `None`
- [`00abde80`](#insn-00abde80) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde84`](#insn-00abde84) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde88`](#insn-00abde88) → [`00abde98`](#insn-00abde98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde8c`](#insn-00abde8c) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde90`](#insn-00abde90) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abde94`](#insn-00abde94) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde98`](#insn-00abde98) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdea0`](#insn-00abdea0) → [`00abe098`](#insn-00abe098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdeb0`](#insn-00abdeb0) → [`00abe07c`](#insn-00abe07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdeb8`](#insn-00abdeb8) → [`0046ddb8`](../0046d/0046ddb8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ddb8` · 推定シンボル `None` · 推定型 `None`
- [`00abdec4`](#insn-00abdec4) → [`00abde10`](#insn-00abde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdee0`](#insn-00abdee0) → [`00abe0cc`](#insn-00abe0cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf04`](#insn-00abdf04) → [`00abdf28`](#insn-00abdf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf0c`](#insn-00abdf0c) → [`00abe0e8`](#insn-00abe0e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf18`](#insn-00abdf18) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00abdf24`](#insn-00abdf24) → [`00abdf2c`](#insn-00abdf2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf44`](#insn-00abdf44) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00abdf50`](#insn-00abdf50) → [`00abde14`](#insn-00abde14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf58`](#insn-00abdf58) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abdf5c`](#insn-00abdf5c) → [`00abde14`](#insn-00abde14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf64`](#insn-00abdf64) → [`00728f80`](../00728/00728f80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00728f80` · 推定シンボル `None` · 推定型 `None`
- [`00abdf6c`](#insn-00abdf6c) → [`00abddb0`](#insn-00abddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf74`](#insn-00abdf74) → [`00abddb0`](#insn-00abddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf78`](#insn-00abdf78) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf80`](#insn-00abdf80) → [`00abe028`](#insn-00abe028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf88`](#insn-00abdf88) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfa8`](#insn-00abdfa8) → [`00abe0b4`](#insn-00abe0b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfb8`](#insn-00abdfb8) → [`00abe018`](#insn-00abe018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfc8`](#insn-00abdfc8) → [`00abe19c`](../00abe/00abe19c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abe19c` · 推定シンボル `None` · 推定型 `None`
- [`00abdfd0`](#insn-00abdfd0) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfe0`](#insn-00abdfe0) → [`00abe008`](#insn-00abe008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfe8`](#insn-00abdfe8) → [`00abe0b4`](#insn-00abe0b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe000`](#insn-00abe000) → [`00abdfc0`](#insn-00abdfc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe004`](#insn-00abe004) → [`00abe018`](#insn-00abe018) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe010`](#insn-00abe010) → [`00abdf98`](#insn-00abdf98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe014`](#insn-00abe014) → [`00abe030`](#insn-00abe030) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe020`](#insn-00abe020) → [`00abe040`](#insn-00abe040) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe024`](#insn-00abe024) → [`00abe070`](#insn-00abe070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe028`](#insn-00abe028) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe034`](#insn-00abe034) → [`00abddb0`](#insn-00abddb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe03c`](#insn-00abe03c) → [`00abe070`](#insn-00abe070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe044`](#insn-00abe044) → [`00abe054`](#insn-00abe054) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe050`](#insn-00abe050) → [`00abe06c`](#insn-00abe06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe058`](#insn-00abe058) → [`00abe048`](#insn-00abe048) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe064`](#insn-00abe064) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abe068`](#insn-00abe068) → [`00abe048`](#insn-00abe048) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe06c`](#insn-00abe06c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe070`](#insn-00abe070) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe074`](#insn-00abe074) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00abe078`](#insn-00abe078) → [`00abddb0`](#insn-00abddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe07c`](#insn-00abe07c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe084`](#insn-00abe084) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe08c`](#insn-00abe08c) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe090`](#insn-00abe090) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe094`](#insn-00abe094) → [`0049f760`](../0049f/0049f760.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0049f760` · 推定シンボル `None` · 推定型 `None`
- [`00abe098`](#insn-00abe098) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0a0`](#insn-00abe0a0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0a8`](#insn-00abe0a8) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0b0`](#insn-00abe0b0) → [`0080c4c4`](../0080c/0080c4c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0080c4c4` · 推定シンボル `None` · 推定型 `None`
- [`00abe0b8`](#insn-00abe0b8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0c0`](#insn-00abe0c0) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0c8`](#insn-00abe0c8) → [`0080c4c4`](../0080c/0080c4c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0080c4c4` · 推定シンボル `None` · 推定型 `None`
- [`00abe0cc`](#insn-00abe0cc) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0d4`](#insn-00abe0d4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0dc`](#insn-00abe0dc) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0e4`](#insn-00abe0e4) → [`00470bb0`](../00470/00470bb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00470bb0` · 推定シンボル `None` · 推定型 `None`
- [`00abe0e8`](#insn-00abe0e8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0f0`](#insn-00abe0f0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0f8`](#insn-00abe0f8) → [`00abe198`](#insn-00abe198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe0fc`](#insn-00abe0fc) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`
- [`00abe198`](#insn-00abe198) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abdbc4`](#insn-00abdbc4)

~~~json
{
  "source": "00abdbc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbc8`](#insn-00abdbc8)

~~~json
{
  "source": "00abdbc8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbcc`](#insn-00abdbcc)

~~~json
{
  "source": "00abdbcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbd0`](#insn-00abdbd0)

~~~json
{
  "source": "00abdbd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbd4`](#insn-00abdbd4)

~~~json
{
  "source": "00abdbd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbd8`](#insn-00abdbd8)

~~~json
{
  "source": "00abdbd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbf4`](#insn-00abdbf4)

~~~json
{
  "source": "00abdbf4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbfc`](#insn-00abdbfc)

~~~json
{
  "source": "00abdbfc",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc14`](#insn-00abdc14)

~~~json
{
  "source": "00abdc14",
  "target": "00abdc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc18`](#insn-00abdc18)

~~~json
{
  "source": "00abdc18",
  "target": "00abdc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc20`](#insn-00abdc20)

~~~json
{
  "source": "00abdc20",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc30`](#insn-00abdc30)

~~~json
{
  "source": "00abdc30",
  "target": "00abdc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc34`](#insn-00abdc34)

~~~json
{
  "source": "00abdc34",
  "target": "00abdcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc3c`](#insn-00abdc3c)

~~~json
{
  "source": "00abdc3c",
  "target": "00abdce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc44`](#insn-00abdc44)

~~~json
{
  "source": "00abdc44",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc48`](#insn-00abdc48)

~~~json
{
  "source": "00abdc48",
  "target": "00abdca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc50`](#insn-00abdc50)

~~~json
{
  "source": "00abdc50",
  "target": "00abdc7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc58`](#insn-00abdc58)

~~~json
{
  "source": "00abdc58",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc60`](#insn-00abdc60)

~~~json
{
  "source": "00abdc60",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc64`](#insn-00abdc64)

~~~json
{
  "source": "00abdc64",
  "target": "00abdc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc6c`](#insn-00abdc6c)

~~~json
{
  "source": "00abdc6c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc78`](#insn-00abdc78)

~~~json
{
  "source": "00abdc78",
  "target": "00abdcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc80`](#insn-00abdc80)

~~~json
{
  "source": "00abdc80",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc8c`](#insn-00abdc8c)

~~~json
{
  "source": "00abdc8c",
  "target": "00abdcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc94`](#insn-00abdc94)

~~~json
{
  "source": "00abdc94",
  "target": "00abdcc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc9c`](#insn-00abdc9c)

~~~json
{
  "source": "00abdc9c",
  "target": "00abdce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdca4`](#insn-00abdca4)

~~~json
{
  "source": "00abdca4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdcb0`](#insn-00abdcb0)

~~~json
{
  "source": "00abdcb0",
  "target": "00abdcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdcb8`](#insn-00abdcb8)

~~~json
{
  "source": "00abdcb8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdcbc`](#insn-00abdcbc)

~~~json
{
  "source": "00abdcbc",
  "target": "00abdc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdcc4`](#insn-00abdcc4)

~~~json
{
  "source": "00abdcc4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdce0`](#insn-00abdce0)

~~~json
{
  "source": "00abdce0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdcf4`](#insn-00abdcf4)

~~~json
{
  "source": "00abdcf4",
  "target": "00abdd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd00`](#insn-00abdd00)

~~~json
{
  "source": "00abdd00",
  "target": "00abdcec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd0c`](#insn-00abdd0c)

~~~json
{
  "source": "00abdd0c",
  "target": "00abddac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd18`](#insn-00abdd18)

~~~json
{
  "source": "00abdd18",
  "target": "00abdd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd1c`](#insn-00abdd1c)

~~~json
{
  "source": "00abdd1c",
  "target": "00abddec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd24`](#insn-00abdd24)

~~~json
{
  "source": "00abdd24",
  "target": "00abddac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd30`](#insn-00abdd30)

~~~json
{
  "source": "00abdd30",
  "target": "00abe2f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdd40`](#insn-00abdd40)

~~~json
{
  "source": "00abdd40",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd48`](#insn-00abdd48)

~~~json
{
  "source": "00abdd48",
  "target": "00abdf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd50`](#insn-00abdd50)

~~~json
{
  "source": "00abdd50",
  "target": "00abddac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd5c`](#insn-00abdd5c)

~~~json
{
  "source": "00abdd5c",
  "target": "00abdf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd78`](#insn-00abdd78)

~~~json
{
  "source": "00abdd78",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdd90`](#insn-00abdd90)

~~~json
{
  "source": "00abdd90",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdda4`](#insn-00abdda4)

~~~json
{
  "source": "00abdda4",
  "target": "00abdd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdda8`](#insn-00abdda8)

~~~json
{
  "source": "00abdda8",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddb4`](#insn-00abddb4)

~~~json
{
  "source": "00abddb4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abddbc`](#insn-00abddbc)

~~~json
{
  "source": "00abddbc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddc4`](#insn-00abddc4)

~~~json
{
  "source": "00abddc4",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddcc`](#insn-00abddcc)

~~~json
{
  "source": "00abddcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddd0`](#insn-00abddd0)

~~~json
{
  "source": "00abddd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddd4`](#insn-00abddd4)

~~~json
{
  "source": "00abddd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddd8`](#insn-00abddd8)

~~~json
{
  "source": "00abddd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdddc`](#insn-00abdddc)

~~~json
{
  "source": "00abdddc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdde0`](#insn-00abdde0)

~~~json
{
  "source": "00abdde0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddf0`](#insn-00abddf0)

~~~json
{
  "source": "00abddf0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddf8`](#insn-00abddf8)

~~~json
{
  "source": "00abddf8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde00`](#insn-00abde00)

~~~json
{
  "source": "00abde00",
  "target": "00abdf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde08`](#insn-00abde08)

~~~json
{
  "source": "00abde08",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde0c`](#insn-00abde0c)

~~~json
{
  "source": "00abde0c",
  "target": "00abde2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde28`](#insn-00abde28)

~~~json
{
  "source": "00abde28",
  "target": "00abdf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde30`](#insn-00abde30)

~~~json
{
  "source": "00abde30",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde34`](#insn-00abde34)

~~~json
{
  "source": "00abde34",
  "target": "00abde98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde38`](#insn-00abde38)

~~~json
{
  "source": "00abde38",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde3c`](#insn-00abde3c)

~~~json
{
  "source": "00abde3c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde40`](#insn-00abde40)

~~~json
{
  "source": "00abde40",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde48`](#insn-00abde48)

~~~json
{
  "source": "00abde48",
  "target": "00abde70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde54`](#insn-00abde54)

~~~json
{
  "source": "00abde54",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde5c`](#insn-00abde5c)

~~~json
{
  "source": "00abde5c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde68`](#insn-00abde68)

~~~json
{
  "source": "00abde68",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde6c`](#insn-00abde6c)

~~~json
{
  "source": "00abde6c",
  "target": "00abde98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde78`](#insn-00abde78)

~~~json
{
  "source": "00abde78",
  "target": "006160d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abde80`](#insn-00abde80)

~~~json
{
  "source": "00abde80",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde84`](#insn-00abde84)

~~~json
{
  "source": "00abde84",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde88`](#insn-00abde88)

~~~json
{
  "source": "00abde88",
  "target": "00abde98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde8c`](#insn-00abde8c)

~~~json
{
  "source": "00abde8c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde90`](#insn-00abde90)

~~~json
{
  "source": "00abde90",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abde94`](#insn-00abde94)

~~~json
{
  "source": "00abde94",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde98`](#insn-00abde98)

~~~json
{
  "source": "00abde98",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdea0`](#insn-00abdea0)

~~~json
{
  "source": "00abdea0",
  "target": "00abe098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdeb0`](#insn-00abdeb0)

~~~json
{
  "source": "00abdeb0",
  "target": "00abe07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdeb8`](#insn-00abdeb8)

~~~json
{
  "source": "00abdeb8",
  "target": "0046ddb8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdec4`](#insn-00abdec4)

~~~json
{
  "source": "00abdec4",
  "target": "00abde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdee0`](#insn-00abdee0)

~~~json
{
  "source": "00abdee0",
  "target": "00abe0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf04`](#insn-00abdf04)

~~~json
{
  "source": "00abdf04",
  "target": "00abdf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf0c`](#insn-00abdf0c)

~~~json
{
  "source": "00abdf0c",
  "target": "00abe0e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf18`](#insn-00abdf18)

~~~json
{
  "source": "00abdf18",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf24`](#insn-00abdf24)

~~~json
{
  "source": "00abdf24",
  "target": "00abdf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf44`](#insn-00abdf44)

~~~json
{
  "source": "00abdf44",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf50`](#insn-00abdf50)

~~~json
{
  "source": "00abdf50",
  "target": "00abde14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf58`](#insn-00abdf58)

~~~json
{
  "source": "00abdf58",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf5c`](#insn-00abdf5c)

~~~json
{
  "source": "00abdf5c",
  "target": "00abde14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf64`](#insn-00abdf64)

~~~json
{
  "source": "00abdf64",
  "target": "00728f80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf6c`](#insn-00abdf6c)

~~~json
{
  "source": "00abdf6c",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf74`](#insn-00abdf74)

~~~json
{
  "source": "00abdf74",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf78`](#insn-00abdf78)

~~~json
{
  "source": "00abdf78",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf80`](#insn-00abdf80)

~~~json
{
  "source": "00abdf80",
  "target": "00abe028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf88`](#insn-00abdf88)

~~~json
{
  "source": "00abdf88",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfa8`](#insn-00abdfa8)

~~~json
{
  "source": "00abdfa8",
  "target": "00abe0b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfb8`](#insn-00abdfb8)

~~~json
{
  "source": "00abdfb8",
  "target": "00abe018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfc8`](#insn-00abdfc8)

~~~json
{
  "source": "00abdfc8",
  "target": "00abe19c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdfd0`](#insn-00abdfd0)

~~~json
{
  "source": "00abdfd0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfe0`](#insn-00abdfe0)

~~~json
{
  "source": "00abdfe0",
  "target": "00abe008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfe8`](#insn-00abdfe8)

~~~json
{
  "source": "00abdfe8",
  "target": "00abe0b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe000`](#insn-00abe000)

~~~json
{
  "source": "00abe000",
  "target": "00abdfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe004`](#insn-00abe004)

~~~json
{
  "source": "00abe004",
  "target": "00abe018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe010`](#insn-00abe010)

~~~json
{
  "source": "00abe010",
  "target": "00abdf98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe014`](#insn-00abe014)

~~~json
{
  "source": "00abe014",
  "target": "00abe030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe020`](#insn-00abe020)

~~~json
{
  "source": "00abe020",
  "target": "00abe040",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe024`](#insn-00abe024)

~~~json
{
  "source": "00abe024",
  "target": "00abe070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe028`](#insn-00abe028)

~~~json
{
  "source": "00abe028",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe034`](#insn-00abe034)

~~~json
{
  "source": "00abe034",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe03c`](#insn-00abe03c)

~~~json
{
  "source": "00abe03c",
  "target": "00abe070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe044`](#insn-00abe044)

~~~json
{
  "source": "00abe044",
  "target": "00abe054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe050`](#insn-00abe050)

~~~json
{
  "source": "00abe050",
  "target": "00abe06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe058`](#insn-00abe058)

~~~json
{
  "source": "00abe058",
  "target": "00abe048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe064`](#insn-00abe064)

~~~json
{
  "source": "00abe064",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe068`](#insn-00abe068)

~~~json
{
  "source": "00abe068",
  "target": "00abe048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe06c`](#insn-00abe06c)

~~~json
{
  "source": "00abe06c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe070`](#insn-00abe070)

~~~json
{
  "source": "00abe070",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe074`](#insn-00abe074)

~~~json
{
  "source": "00abe074",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe078`](#insn-00abe078)

~~~json
{
  "source": "00abe078",
  "target": "00abddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe07c`](#insn-00abe07c)

~~~json
{
  "source": "00abe07c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe084`](#insn-00abe084)

~~~json
{
  "source": "00abe084",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe08c`](#insn-00abe08c)

~~~json
{
  "source": "00abe08c",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe090`](#insn-00abe090)

~~~json
{
  "source": "00abe090",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe094`](#insn-00abe094)

~~~json
{
  "source": "00abe094",
  "target": "0049f760",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe098`](#insn-00abe098)

~~~json
{
  "source": "00abe098",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0a0`](#insn-00abe0a0)

~~~json
{
  "source": "00abe0a0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0a8`](#insn-00abe0a8)

~~~json
{
  "source": "00abe0a8",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0b0`](#insn-00abe0b0)

~~~json
{
  "source": "00abe0b0",
  "target": "0080c4c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe0b8`](#insn-00abe0b8)

~~~json
{
  "source": "00abe0b8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0c0`](#insn-00abe0c0)

~~~json
{
  "source": "00abe0c0",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0c8`](#insn-00abe0c8)

~~~json
{
  "source": "00abe0c8",
  "target": "0080c4c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe0cc`](#insn-00abe0cc)

~~~json
{
  "source": "00abe0cc",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0d4`](#insn-00abe0d4)

~~~json
{
  "source": "00abe0d4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0dc`](#insn-00abe0dc)

~~~json
{
  "source": "00abe0dc",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0e4`](#insn-00abe0e4)

~~~json
{
  "source": "00abe0e4",
  "target": "00470bb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe0e8`](#insn-00abe0e8)

~~~json
{
  "source": "00abe0e8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0f0`](#insn-00abe0f0)

~~~json
{
  "source": "00abe0f0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0f8`](#insn-00abe0f8)

~~~json
{
  "source": "00abe0f8",
  "target": "00abe198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe0fc`](#insn-00abe0fc)

~~~json
{
  "source": "00abe0fc",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe198`](#insn-00abe198)

~~~json
{
  "source": "00abe198",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
