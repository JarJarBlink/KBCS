# 00affdfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00affb78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aff/00affb78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-06b8914aaf83601ef280b9f11263211b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affdfc",
  "name": "FUN_00affdfc",
  "size": 2020,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e44ba8591cfbcc3e99b189be4e2729d8d7e4b340706baa2d1be9f3411f51f4ee",
  "source_text_sha256": "e44ba8591cfbcc3e99b189be4e2729d8d7e4b340706baa2d1be9f3411f51f4ee",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affdfc",
        "00b005df"
      ]
    ],
    "bytes_sha256": "01b3954c82b2cd6be37f212a9cc12ac575a4cab386bc1d1ba5ff40730c2c8d74",
    "instruction_count": 505,
    "instruction_bytes": 2020,
    "body_bytes": 2020,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0070ee70](../0070e/0070ee70.md)
- [007106ec](../00710/007106ec.md)
- [00711e04](../00711/00711e04.md)
- [007171a4](../00717/007171a4.md)
- [00a5069c](../00a50/00a5069c.md)
- [00a532ac](../00a53/00a532ac.md)
- [00aff720](../00aff/00aff720.md)
- [00b0070c](../00b00/00b0070c.md)
- [00b007b4](../00b00/00b007b4.md)
- [00b00940](../00b00/00b00940.md)
- [00b01128](../00b01/00b01128.md)
- [00b01278](../00b01/00b01278.md)
- [00b01368](../00b01/00b01368.md)
- [00b01690](../00b01/00b01690.md)
- [00b0224c](../00b02/00b0224c.md)
- [00b022f4](../00b02/00b022f4.md)
- [00b02424](../00b02/00b02424.md)
- [00b024cc](../00b02/00b024cc.md)
- [00b02574](../00b02/00b02574.md)
- [00b026d8](../00b02/00b026d8.md)
- [00b02aa8](../00b02/00b02aa8.md)
- [00b02b50](../00b02/00b02b50.md)
- [00b02cc8](../00b02/00b02cc8.md)
- [00b0371c](../00b03/00b0371c.md)
- [00b03998](../00b03/00b03998.md)
- [00b04608](../00b04/00b04608.md)
- [00b046b0](../00b04/00b046b0.md)
- [00b04758](../00b04/00b04758.md)
- [00b04828](../00b04/00b04828.md)
- [00b04964](../00b04/00b04964.md)
- [00b04ac8](../00b04/00b04ac8.md)
- [00b05208](../00b05/00b05208.md)
- [00b065e8](../00b06/00b065e8.md)
- [00b068d8](../00b06/00b068d8.md)
- [00b06980](../00b06/00b06980.md)
- [00b06a28](../00b06/00b06a28.md)
- [00b06b2c](../00b06/00b06b2c.md)
- [00b06bfc](../00b06/00b06bfc.md)
- [00b06ccc](../00b06/00b06ccc.md)
- [00b06eb0](../00b06/00b06eb0.md)
- [00b06f58](../00b06/00b06f58.md)
- [00b07000](../00b07/00b07000.md)
- [00b0708c](../00b07/00b0708c.md)
- [00b07148](../00b07/00b07148.md)
- [00b071f0](../00b07/00b071f0.md)
- [00b07298](../00b07/00b07298.md)
- [00b07340](../00b07/00b07340.md)
- [00b07450](../00b07/00b07450.md)
- [00b074f8](../00b07/00b074f8.md)
- [00b075a0](../00b07/00b075a0.md)
- [00b07648](../00b07/00b07648.md)
- [00b076d4](../00b07/00b076d4.md)
- [00b07af4](../00b07/00b07af4.md)

## 呼び出し先

- [0043bf14](../0043b/0043bf14.md)
- [00852654](../00852/00852654.md)
- [009e2328](../009e2/009e2328.md)
- [009e5210](../009e5/009e5210.md)
- [00b03a40](../00b03/00b03a40.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c593c0](../00c59/00c593c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 16507 bytes

~~~c

void FUN_00affdfc(undefined8 param_1,int param_2,undefined8 param_3,int param_4,int param_5)

{
  int iVar1;
  int iVar2;
  int iVar3;
  int iVar4;
  long lVar5;
  int iVar6;
  ulong uVar7;
  long lVar8;
  long lVar9;
  undefined8 *puVar10;
  undefined8 *puVar11;
  undefined8 *puVar12;
  undefined8 *puVar13;
  long lVar14;
  long *plVar15;
  undefined8 *puVar16;
  void *local_88;
  void *local_80;
  char local_70;
  long local_68;
  
  lVar5 = tpidr_el0;
  local_68 = *(long *)(lVar5 + 0x28);
  uVar7 = FUN_00b03a40();
  if ((uVar7 & 1) != 0) {
    lVar8 = FUN_00852654();
    uVar7 = FUN_009e2328(lVar8 + 0x50,0xffffffff,0xffffffff);
    if ((uVar7 & 1) == 0) {
      lVar8 = 0;
      do {
        lVar9 = FUN_00852654();
        puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
        if (puVar13 == (undefined8 *)0x0) {
          puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
          puVar11 = puVar16;
        }
        else {
          do {
            while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2)
            {
              if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto code_r0x00afff44;
              puVar13 = (undefined8 *)puVar10[1];
              if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
                puVar11 = puVar10 + 1;
                goto LAB_00affee4;
              }
            }
            puVar13 = (undefined8 *)*puVar10;
            puVar11 = puVar10;
          } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
        }
LAB_00affee4:
        puVar10 = (undefined8 *)_Znwm(0x290);
        *(int *)((long)puVar10 + 0x1c) = param_2;
        memset(puVar10 + 4,0,0x26c);
        *puVar10 = 0;
        puVar10[1] = 0;
        puVar10[2] = puVar16;
        *puVar11 = puVar10;
        lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
        puVar13 = puVar10;
        if (lVar14 != 0) {
          *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
          puVar13 = (undefined8 *)*puVar11;
        }
        FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
        *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
             *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
code_r0x00afff44:
        if (*(int *)((long)puVar10 + lVar8 * 0x38 + 0x24) == param_4) {
          lVar9 = FUN_00852654();
          puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
          if (puVar13 != (undefined8 *)0x0) goto LAB_00afffbc;
          puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
          puVar11 = puVar16;
          goto LAB_00afffdc;
        }
        lVar8 = lVar8 + 1;
      } while (lVar8 != 0xb);
    }
    else {
      lVar8 = FUN_00852654();
      FUN_009e5210(&local_88,lVar8 + 0x50,param_2,param_4,0xffffffff,0xffffffff);
      if (local_70 != '\0') {
        iVar6 = *(int *)((long)local_88 + (long)param_5 * 4);
        local_80 = local_88;
        _ZdlPv(local_88);
        goto LAB_00afff64;
      }
    }
  }
  iVar6 = 0;
  goto LAB_00afff64;
  while (puVar13 = (undefined8 *)*puVar10, puVar11 = puVar10,
        (undefined8 *)*puVar10 != (undefined8 *)0x0) {
LAB_00afffbc:
    puVar10 = puVar13;
    puVar16 = puVar10;
    if (*(int *)((long)puVar10 + 0x1c) <= param_2) {
      if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b00038;
      puVar13 = (undefined8 *)puVar10[1];
      if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
        puVar11 = puVar10 + 1;
        break;
      }
      goto LAB_00afffbc;
    }
  }
LAB_00afffdc:
  puVar10 = (undefined8 *)_Znwm(0x290);
  *(int *)((long)puVar10 + 0x1c) = param_2;
  memset(puVar10 + 4,0,0x26c);
  *puVar10 = 0;
  puVar10[1] = 0;
  puVar10[2] = puVar16;
  *puVar11 = puVar10;
  lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
  puVar13 = puVar10;
  if (lVar14 != 0) {
    *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
    puVar13 = (undefined8 *)*puVar11;
  }
  FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
  *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
       *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b00038:
  iVar1 = *(int *)(puVar10 + lVar8 * 7 + 5);
  lVar9 = FUN_00852654();
  if (iVar1 < 2) {
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b000f0;
          puVar13 = (undefined8 *)puVar10[1];
          if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
            puVar11 = puVar10 + 1;
            goto LAB_00b00094;
          }
        }
        puVar13 = (undefined8 *)*puVar10;
        puVar11 = puVar10;
      } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
    }
LAB_00b00094:
    puVar10 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar10 + 0x1c) = param_2;
    memset(puVar10 + 4,0,0x26c);
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b000f0:
    iVar6 = *(int *)((long)puVar10 + (long)param_5 * 4 + lVar8 * 0x38 + 0x2c);
  }
  else {
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfd].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfd].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, param_2 < *(int *)(puVar10 + 4)) {
          puVar13 = (undefined8 *)*puVar10;
          puVar11 = puVar10;
          if ((undefined8 *)*puVar10 == (undefined8 *)0x0) goto LAB_00b00144;
        }
        if (param_2 <= *(int *)(puVar10 + 4)) goto LAB_00b001a0;
        puVar13 = (undefined8 *)puVar10[1];
      } while ((undefined8 *)puVar10[1] != (undefined8 *)0x0);
      puVar11 = puVar10 + 1;
    }
LAB_00b00144:
    puVar10 = (undefined8 *)_Znwm(0x40);
    puVar10[7] = 0;
    puVar10[6] = 0;
    puVar10[5] = puVar10 + 6;
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    plVar15 = *(long **)((long)&__DT_JMPREL[0xfc].r_addend + lVar9);
    *(int *)(puVar10 + 4) = param_2;
    lVar14 = *plVar15;
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfc].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfd].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfd].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfd].r_info + lVar9) + 1;
LAB_00b001a0:
    lVar9 = FUN_00852654();
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar12 = puVar16;
    }
    else {
      do {
        while (puVar11 = puVar13, puVar16 = puVar11, *(int *)((long)puVar11 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar11 + 0x1c)) goto LAB_00b00244;
          puVar13 = (undefined8 *)puVar11[1];
          if ((undefined8 *)puVar11[1] == (undefined8 *)0x0) {
            puVar12 = puVar11 + 1;
            goto LAB_00b001e8;
          }
        }
        puVar13 = (undefined8 *)*puVar11;
        puVar12 = puVar11;
      } while ((undefined8 *)*puVar11 != (undefined8 *)0x0);
    }
LAB_00b001e8:
    puVar11 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar11 + 0x1c) = param_2;
    memset(puVar11 + 4,0,0x26c);
    *puVar11 = 0;
    puVar11[1] = 0;
    puVar11[2] = puVar16;
    *puVar12 = puVar11;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar11;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar12;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b00244:
    iVar1 = *(int *)((long)puVar11 + lVar8 * 0x38 + 0x24);
    puVar16 = (undefined8 *)puVar10[6];
    puVar13 = puVar10 + 6;
    while (puVar11 = puVar13, puVar16 != (undefined8 *)0x0) {
      while (puVar12 = puVar16, puVar13 = puVar12, *(int *)((long)puVar12 + 0x1c) <= iVar1) {
        if (iVar1 <= *(int *)((long)puVar12 + 0x1c)) goto LAB_00b002e0;
        puVar16 = (undefined8 *)puVar12[1];
        if ((undefined8 *)puVar12[1] == (undefined8 *)0x0) {
          puVar11 = puVar12 + 1;
          goto LAB_00b00294;
        }
      }
      puVar16 = (undefined8 *)*puVar12;
    }
LAB_00b00294:
    puVar12 = (undefined8 *)_Znwm(0x28);
    *puVar12 = 0;
    puVar12[1] = 0;
    puVar12[2] = puVar13;
    *puVar11 = puVar12;
    plVar15 = (long *)puVar10[5];
    *(int *)((long)puVar12 + 0x1c) = iVar1;
    *(undefined4 *)(puVar12 + 4) = 0;
    puVar13 = puVar12;
    if (*plVar15 != 0) {
      puVar10[5] = *plVar15;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(puVar10[6],puVar13);
    puVar10[7] = puVar10[7] + 1;
LAB_00b002e0:
    iVar1 = *(int *)(puVar12 + 4);
    lVar9 = FUN_00852654();
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b00388;
          puVar13 = (undefined8 *)puVar10[1];
          if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
            puVar11 = puVar10 + 1;
            goto LAB_00b0032c;
          }
        }
        puVar13 = (undefined8 *)*puVar10;
        puVar11 = puVar10;
      } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
    }
LAB_00b0032c:
    puVar10 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar10 + 0x1c) = param_2;
    memset(puVar10 + 4,0,0x26c);
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b00388:
    iVar2 = *(int *)((long)puVar10 + (long)param_5 * 4 + lVar8 * 0x38 + 0x2c);
    lVar9 = FUN_00852654();
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b00444;
          puVar13 = (undefined8 *)puVar10[1];
          if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
            puVar11 = puVar10 + 1;
            goto LAB_00b003e8;
          }
        }
        puVar13 = (undefined8 *)*puVar10;
        puVar11 = puVar10;
      } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
    }
LAB_00b003e8:
    puVar10 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar10 + 0x1c) = param_2;
    memset(puVar10 + 4,0,0x26c);
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b00444:
    iVar3 = *(int *)((long)puVar10 + (long)param_5 * 4 + lVar8 * 0x38 + 0x3c);
    lVar9 = FUN_00852654();
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b004f8;
          puVar13 = (undefined8 *)puVar10[1];
          if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
            puVar11 = puVar10 + 1;
            goto LAB_00b0049c;
          }
        }
        puVar13 = (undefined8 *)*puVar10;
        puVar11 = puVar10;
      } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
    }
LAB_00b0049c:
    puVar10 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar10 + 0x1c) = param_2;
    memset(puVar10 + 4,0,0x26c);
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b004f8:
    iVar4 = *(int *)((long)puVar10 + (long)param_5 * 4 + lVar8 * 0x38 + 0x2c);
    lVar9 = FUN_00852654();
    puVar13 = *(undefined8 **)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
    if (puVar13 == (undefined8 *)0x0) {
      puVar16 = (undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9);
      puVar11 = puVar16;
    }
    else {
      do {
        while (puVar10 = puVar13, puVar16 = puVar10, *(int *)((long)puVar10 + 0x1c) <= param_2) {
          if (param_2 <= *(int *)((long)puVar10 + 0x1c)) goto LAB_00b005b8;
          puVar13 = (undefined8 *)puVar10[1];
          if ((undefined8 *)puVar10[1] == (undefined8 *)0x0) {
            puVar11 = puVar10 + 1;
            goto LAB_00b0055c;
          }
        }
        puVar13 = (undefined8 *)*puVar10;
        puVar11 = puVar10;
      } while ((undefined8 *)*puVar10 != (undefined8 *)0x0);
    }
LAB_00b0055c:
    puVar10 = (undefined8 *)_Znwm(0x290);
    *(int *)((long)puVar10 + 0x1c) = param_2;
    memset(puVar10 + 4,0,0x26c);
    *puVar10 = 0;
    puVar10[1] = 0;
    puVar10[2] = puVar16;
    *puVar11 = puVar10;
    lVar14 = **(long **)((long)&__DT_JMPREL[0xfb].r_addend + lVar9);
    puVar13 = puVar10;
    if (lVar14 != 0) {
      *(long *)((long)&__DT_JMPREL[0xfb].r_addend + lVar9) = lVar14;
      puVar13 = (undefined8 *)*puVar11;
    }
    FUN_0043bf14(*(undefined8 *)((long)&__DT_JMPREL[0xfc].r_offset + lVar9),puVar13);
    *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) =
         *(long *)((long)&__DT_JMPREL[0xfc].r_info + lVar9) + 1;
LAB_00b005b8:
                    /* try { // try from 00b005c0 to 00c00613 has its CatchHandler @ 00b005c0
                       catch() { ... } // from try @ 00b005c0 with catch @ 00b005c0
                       catch() { ... } // from try @ 00b00634 with catch @ 00b005c0 */
    iVar6 = 0;
    if (*(int *)(puVar10 + lVar8 * 7 + 5) + -1 != 0) {
      iVar6 = ((iVar3 - iVar4) * (iVar1 + -1)) / (*(int *)(puVar10 + lVar8 * 7 + 5) + -1);
    }
    iVar6 = iVar6 + iVar2;
  }
LAB_00afff64:
  if (*(long *)(lVar5 + 0x28) == local_68) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(iVar6);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affdfc"></a> `00affdfc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00affe00"></a> `00affe00` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00affe04"></a> `00affe04` | `fc 6f 04 a9` | stp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00affe08"></a> `00affe08` | `fa 67 05 a9` | stp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00affe0c"></a> `00affe0c` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00affe10"></a> `00affe10` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00affe14"></a> `00affe14` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00affe18"></a> `00affe18` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00affe1c"></a> `00affe1c` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00affe20"></a> `00affe20` | `f4 03 04 2a` | mov w20,w4 | `FALL_THROUGH`
<a id="insn-00affe24"></a> `00affe24` | `f5 03 03 2a` | mov w21,w3 | `FALL_THROUGH`
<a id="insn-00affe28"></a> `00affe28` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00affe2c"></a> `00affe2c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00affe30"></a> `00affe30` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00affe34"></a> `00affe34` | `03 0f 00 94` | bl 0x00b03a40 | `UNCONDITIONAL_CALL`
<a id="insn-00affe38"></a> `00affe38` | `40 09 00 36` | tbz w0,#0x0,0x00afff60 | `CONDITIONAL_JUMP`
<a id="insn-00affe3c"></a> `00affe3c` | `06 4a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00affe40"></a> `00affe40` | `00 40 01 91` | add x0,x0,#0x50 | `FALL_THROUGH`
<a id="insn-00affe44"></a> `00affe44` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00affe48"></a> `00affe48` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00affe4c"></a> `00affe4c` | `37 89 fb 97` | bl 0x009e2328 | `UNCONDITIONAL_CALL`
<a id="insn-00affe50"></a> `00affe50` | `20 02 00 36` | tbz w0,#0x0,0x00affe94 | `CONDITIONAL_JUMP`
<a id="insn-00affe54"></a> `00affe54` | `00 4a f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00affe58"></a> `00affe58` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00affe5c"></a> `00affe5c` | `00 40 01 91` | add x0,x0,#0x50 | `FALL_THROUGH`
<a id="insn-00affe60"></a> `00affe60` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-00affe64"></a> `00affe64` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-00affe68"></a> `00affe68` | `03 00 80 12` | mov w3,#0xffffffff | `FALL_THROUGH`
<a id="insn-00affe6c"></a> `00affe6c` | `04 00 80 12` | mov w4,#0xffffffff | `FALL_THROUGH`
<a id="insn-00affe70"></a> `00affe70` | `e8 94 fb 97` | bl 0x009e5210 | `UNCONDITIONAL_CALL`
<a id="insn-00affe74"></a> `00affe74` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affe78"></a> `00affe78` | `48 07 00 34` | cbz w8,0x00afff60 | `CONDITIONAL_JUMP`
<a id="insn-00affe7c"></a> `00affe7c` | `e0 07 40 f9` | ldr x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00affe80"></a> `00affe80` | `13 d8 74 b8` | ldr w19,[x0, w20, SXTW #0x2] | `FALL_THROUGH`
<a id="insn-00affe84"></a> `00affe84` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affe88"></a> `00affe88` | `d6 64 05 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00affe8c"></a> `00affe8c` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00affe90"></a> `00affe90` | `35 00 00 14` | b 0x00afff64 | `UNCONDITIONAL_JUMP`
<a id="insn-00affe94"></a> `00affe94` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00affe98"></a> `00affe98` | `19 07 80 52` | mov w25,#0x38 | `FALL_THROUGH`
<a id="insn-00affe9c"></a> `00affe9c` | `ee 49 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00affea0"></a> `00affea0` | `1a f4 48 91` | add x26,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00affea4"></a> `00affea4` | `48 1f 41 f9` | ldr x8,[x26, #0x238] | `FALL_THROUGH`
<a id="insn-00affea8"></a> `00affea8` | `e8 00 00 b5` | cbnz x8,0x00affec4 | `CONDITIONAL_JUMP`
<a id="insn-00affeac"></a> `00affeac` | `5b e3 08 91` | add x27,x26,#0x238 | `FALL_THROUGH`
<a id="insn-00affeb0"></a> `00affeb0` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-00affeb4"></a> `00affeb4` | `0c 00 00 14` | b 0x00affee4 | `UNCONDITIONAL_JUMP`
<a id="insn-00affeb8"></a> `00affeb8` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00affebc"></a> `00affebc` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00affec0"></a> `00affec0` | `28 01 00 b4` | cbz x8,0x00affee4 | `CONDITIONAL_JUMP`
<a id="insn-00affec4"></a> `00affec4` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00affec8"></a> `00affec8` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00affecc"></a> `00affecc` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00affed0"></a> `00affed0` | `4c ff ff 54` | b.gt 0x00affeb8 | `CONDITIONAL_JUMP`
<a id="insn-00affed4"></a> `00affed4` | `6a 03 00 54` | b.ge 0x00afff40 | `CONDITIONAL_JUMP`
<a id="insn-00affed8"></a> `00affed8` | `c8 06 40 f9` | ldr x8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00affedc"></a> `00affedc` | `48 ff ff b5` | cbnz x8,0x00affec4 | `CONDITIONAL_JUMP`
<a id="insn-00affee0"></a> `00affee0` | `db 22 00 91` | add x27,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00affee4"></a> `00affee4` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00affee8"></a> `00affee8` | `fc 03 16 aa` | mov x28,x22 | `FALL_THROUGH`
<a id="insn-00affeec"></a> `00affeec` | `b5 64 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00affef0"></a> `00affef0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00affef4"></a> `00affef4` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00affef8"></a> `00affef8` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00affefc"></a> `00affefc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00afff00"></a> `00afff00` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00afff04"></a> `00afff04` | `2f 65 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00afff08"></a> `00afff08` | `df 7e 00 a9` | stp xzr,xzr,[x22] | `FALL_THROUGH`
<a id="insn-00afff0c"></a> `00afff0c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00afff10"></a> `00afff10` | `dc 0a 00 f9` | str x28,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00afff14"></a> `00afff14` | `76 03 00 f9` | str x22,[x27] | `FALL_THROUGH`
<a id="insn-00afff18"></a> `00afff18` | `48 1b 41 f9` | ldr x8,[x26, #0x230] | `FALL_THROUGH`
<a id="insn-00afff1c"></a> `00afff1c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00afff20"></a> `00afff20` | `68 00 00 b4` | cbz x8,0x00afff2c | `CONDITIONAL_JUMP`
<a id="insn-00afff24"></a> `00afff24` | `48 1b 01 f9` | str x8,[x26, #0x230] | `FALL_THROUGH`
<a id="insn-00afff28"></a> `00afff28` | `61 03 40 f9` | ldr x1,[x27] | `FALL_THROUGH`
<a id="insn-00afff2c"></a> `00afff2c` | `40 1f 41 f9` | ldr x0,[x26, #0x238] | `FALL_THROUGH`
<a id="insn-00afff30"></a> `00afff30` | `f9 ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00afff34"></a> `00afff34` | `48 23 41 f9` | ldr x8,[x26, #0x240] | `FALL_THROUGH`
<a id="insn-00afff38"></a> `00afff38` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00afff3c"></a> `00afff3c` | `48 23 01 f9` | str x8,[x26, #0x240] | `FALL_THROUGH`
<a id="insn-00afff40"></a> `00afff40` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00afff44"></a> `00afff44` | `08 5b 19 9b` | madd x8,x24,x25,x22 | `FALL_THROUGH`
<a id="insn-00afff48"></a> `00afff48` | `08 25 40 b9` | ldr w8,[x8, #0x24] | `FALL_THROUGH`
<a id="insn-00afff4c"></a> `00afff4c` | `1f 01 15 6b` | cmp w8,w21 | `FALL_THROUGH`
<a id="insn-00afff50"></a> `00afff50` | `20 02 00 54` | b.eq 0x00afff94 | `CONDITIONAL_JUMP`
<a id="insn-00afff54"></a> `00afff54` | `18 07 00 91` | add x24,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00afff58"></a> `00afff58` | `1f 2f 00 f1` | cmp x24,#0xb | `FALL_THROUGH`
<a id="insn-00afff5c"></a> `00afff5c` | `01 fa ff 54` | b.ne 0x00affe9c | `CONDITIONAL_JUMP`
<a id="insn-00afff60"></a> `00afff60` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afff64"></a> `00afff64` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00afff68"></a> `00afff68` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00afff6c"></a> `00afff6c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00afff70"></a> `00afff70` | `61 33 00 54` | b.ne 0x00b005dc | `CONDITIONAL_JUMP`
<a id="insn-00afff74"></a> `00afff74` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00afff78"></a> `00afff78` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00afff7c"></a> `00afff7c` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00afff80"></a> `00afff80` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00afff84"></a> `00afff84` | `fc 6f 44 a9` | ldp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00afff88"></a> `00afff88` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00afff8c"></a> `00afff8c` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00afff90"></a> `00afff90` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00afff94"></a> `00afff94` | `b0 49 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afff98"></a> `00afff98` | `16 f4 48 91` | add x22,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00afff9c"></a> `00afff9c` | `c8 1e 41 f9` | ldr x8,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00afffa0"></a> `00afffa0` | `e8 00 00 b5` | cbnz x8,0x00afffbc | `CONDITIONAL_JUMP`
<a id="insn-00afffa4"></a> `00afffa4` | `d9 e2 08 91` | add x25,x22,#0x238 | `FALL_THROUGH`
<a id="insn-00afffa8"></a> `00afffa8` | `f5 03 19 aa` | mov x21,x25 | `FALL_THROUGH`
<a id="insn-00afffac"></a> `00afffac` | `0c 00 00 14` | b 0x00afffdc | `UNCONDITIONAL_JUMP`
<a id="insn-00afffb0"></a> `00afffb0` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00afffb4"></a> `00afffb4` | `f9 03 15 aa` | mov x25,x21 | `FALL_THROUGH`
<a id="insn-00afffb8"></a> `00afffb8` | `28 01 00 b4` | cbz x8,0x00afffdc | `CONDITIONAL_JUMP`
<a id="insn-00afffbc"></a> `00afffbc` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00afffc0"></a> `00afffc0` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00afffc4"></a> `00afffc4` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00afffc8"></a> `00afffc8` | `4c ff ff 54` | b.gt 0x00afffb0 | `CONDITIONAL_JUMP`
<a id="insn-00afffcc"></a> `00afffcc` | `6a 03 00 54` | b.ge 0x00b00038 | `CONDITIONAL_JUMP`
<a id="insn-00afffd0"></a> `00afffd0` | `a8 06 40 f9` | ldr x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00afffd4"></a> `00afffd4` | `48 ff ff b5` | cbnz x8,0x00afffbc | `CONDITIONAL_JUMP`
<a id="insn-00afffd8"></a> `00afffd8` | `b9 22 00 91` | add x25,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00afffdc"></a> `00afffdc` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00afffe0"></a> `00afffe0` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00afffe4"></a> `00afffe4` | `77 64 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00afffe8"></a> `00afffe8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00afffec"></a> `00afffec` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00affff0"></a> `00affff0` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00affff4"></a> `00affff4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00affff8"></a> `00affff8` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00affffc"></a> `00affffc` | `f1 64 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00000"></a> `00b00000` | `bf 7e 00 a9` | stp xzr,xzr,[x21] | `FALL_THROUGH`
<a id="insn-00b00004"></a> `00b00004` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b00008"></a> `00b00008` | `ba 0a 00 f9` | str x26,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00b0000c"></a> `00b0000c` | `35 03 00 f9` | str x21,[x25] | `FALL_THROUGH`
<a id="insn-00b00010"></a> `00b00010` | `c8 1a 41 f9` | ldr x8,[x22, #0x230] | `FALL_THROUGH`
<a id="insn-00b00014"></a> `00b00014` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00018"></a> `00b00018` | `68 00 00 b4` | cbz x8,0x00b00024 | `CONDITIONAL_JUMP`
<a id="insn-00b0001c"></a> `00b0001c` | `c8 1a 01 f9` | str x8,[x22, #0x230] | `FALL_THROUGH`
<a id="insn-00b00020"></a> `00b00020` | `21 03 40 f9` | ldr x1,[x25] | `FALL_THROUGH`
<a id="insn-00b00024"></a> `00b00024` | `c0 1e 41 f9` | ldr x0,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00b00028"></a> `00b00028` | `bb ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b0002c"></a> `00b0002c` | `c8 22 41 f9` | ldr x8,[x22, #0x240] | `FALL_THROUGH`
<a id="insn-00b00030"></a> `00b00030` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b00034"></a> `00b00034` | `c8 22 01 f9` | str x8,[x22, #0x240] | `FALL_THROUGH`
<a id="insn-00b00038"></a> `00b00038` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b0003c"></a> `00b0003c` | `08 57 08 9b` | madd x8,x24,x8,x21 | `FALL_THROUGH`
<a id="insn-00b00040"></a> `00b00040` | `15 29 40 b9` | ldr w21,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00b00044"></a> `00b00044` | `84 49 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b00048"></a> `00b00048` | `bf 06 00 71` | cmp w21,#0x1 | `FALL_THROUGH`
<a id="insn-00b0004c"></a> `00b0004c` | `16 f4 48 91` | add x22,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b00050"></a> `00b00050` | `ac 05 00 54` | b.gt 0x00b00104 | `CONDITIONAL_JUMP`
<a id="insn-00b00054"></a> `00b00054` | `c8 1e 41 f9` | ldr x8,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00b00058"></a> `00b00058` | `e8 00 00 b5` | cbnz x8,0x00b00074 | `CONDITIONAL_JUMP`
<a id="insn-00b0005c"></a> `00b0005c` | `d9 e2 08 91` | add x25,x22,#0x238 | `FALL_THROUGH`
<a id="insn-00b00060"></a> `00b00060` | `f5 03 19 aa` | mov x21,x25 | `FALL_THROUGH`
<a id="insn-00b00064"></a> `00b00064` | `0c 00 00 14` | b 0x00b00094 | `UNCONDITIONAL_JUMP`
<a id="insn-00b00068"></a> `00b00068` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b0006c"></a> `00b0006c` | `f9 03 15 aa` | mov x25,x21 | `FALL_THROUGH`
<a id="insn-00b00070"></a> `00b00070` | `28 01 00 b4` | cbz x8,0x00b00094 | `CONDITIONAL_JUMP`
<a id="insn-00b00074"></a> `00b00074` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00b00078"></a> `00b00078` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b0007c"></a> `00b0007c` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b00080"></a> `00b00080` | `4c ff ff 54` | b.gt 0x00b00068 | `CONDITIONAL_JUMP`
<a id="insn-00b00084"></a> `00b00084` | `6a 03 00 54` | b.ge 0x00b000f0 | `CONDITIONAL_JUMP`
<a id="insn-00b00088"></a> `00b00088` | `a8 06 40 f9` | ldr x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00b0008c"></a> `00b0008c` | `48 ff ff b5` | cbnz x8,0x00b00074 | `CONDITIONAL_JUMP`
<a id="insn-00b00090"></a> `00b00090` | `b9 22 00 91` | add x25,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00b00094"></a> `00b00094` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b00098"></a> `00b00098` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00b0009c"></a> `00b0009c` | `49 64 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b000a0"></a> `00b000a0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b000a4"></a> `00b000a4` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b000a8"></a> `00b000a8` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b000ac"></a> `00b000ac` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b000b0"></a> `00b000b0` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b000b4"></a> `00b000b4` | `c3 64 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b000b8"></a> `00b000b8` | `bf 7e 00 a9` | stp xzr,xzr,[x21] | `FALL_THROUGH`
<a id="insn-00b000bc"></a> `00b000bc` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b000c0"></a> `00b000c0` | `ba 0a 00 f9` | str x26,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00b000c4"></a> `00b000c4` | `35 03 00 f9` | str x21,[x25] | `FALL_THROUGH`
<a id="insn-00b000c8"></a> `00b000c8` | `c8 1a 41 f9` | ldr x8,[x22, #0x230] | `FALL_THROUGH`
<a id="insn-00b000cc"></a> `00b000cc` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b000d0"></a> `00b000d0` | `68 00 00 b4` | cbz x8,0x00b000dc | `CONDITIONAL_JUMP`
<a id="insn-00b000d4"></a> `00b000d4` | `c8 1a 01 f9` | str x8,[x22, #0x230] | `FALL_THROUGH`
<a id="insn-00b000d8"></a> `00b000d8` | `21 03 40 f9` | ldr x1,[x25] | `FALL_THROUGH`
<a id="insn-00b000dc"></a> `00b000dc` | `c0 1e 41 f9` | ldr x0,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00b000e0"></a> `00b000e0` | `8d ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b000e4"></a> `00b000e4` | `c8 22 41 f9` | ldr x8,[x22, #0x240] | `FALL_THROUGH`
<a id="insn-00b000e8"></a> `00b000e8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b000ec"></a> `00b000ec` | `c8 22 01 f9` | str x8,[x22, #0x240] | `FALL_THROUGH`
<a id="insn-00b000f0"></a> `00b000f0` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b000f4"></a> `00b000f4` | `08 57 08 9b` | madd x8,x24,x8,x21 | `FALL_THROUGH`
<a id="insn-00b000f8"></a> `00b000f8` | `08 c9 34 8b` | add x8,x8,w20, SXTW  #0x2 | `FALL_THROUGH`
<a id="insn-00b000fc"></a> `00b000fc` | `00 2d 40 b9` | ldr w0,[x8, #0x2c] | `FALL_THROUGH`
<a id="insn-00b00100"></a> `00b00100` | `99 ff ff 17` | b 0x00afff64 | `UNCONDITIONAL_JUMP`
<a id="insn-00b00104"></a> `00b00104` | `c8 2a 41 f9` | ldr x8,[x22, #0x250] | `FALL_THROUGH`
<a id="insn-00b00108"></a> `00b00108` | `e8 00 00 b5` | cbnz x8,0x00b00124 | `CONDITIONAL_JUMP`
<a id="insn-00b0010c"></a> `00b0010c` | `d9 42 09 91` | add x25,x22,#0x250 | `FALL_THROUGH`
<a id="insn-00b00110"></a> `00b00110` | `f5 03 19 aa` | mov x21,x25 | `FALL_THROUGH`
<a id="insn-00b00114"></a> `00b00114` | `0c 00 00 14` | b 0x00b00144 | `UNCONDITIONAL_JUMP`
<a id="insn-00b00118"></a> `00b00118` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b0011c"></a> `00b0011c` | `f9 03 15 aa` | mov x25,x21 | `FALL_THROUGH`
<a id="insn-00b00120"></a> `00b00120` | `28 01 00 b4` | cbz x8,0x00b00144 | `CONDITIONAL_JUMP`
<a id="insn-00b00124"></a> `00b00124` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00b00128"></a> `00b00128` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00b0012c"></a> `00b0012c` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b00130"></a> `00b00130` | `4c ff ff 54` | b.gt 0x00b00118 | `CONDITIONAL_JUMP`
<a id="insn-00b00134"></a> `00b00134` | `6a 03 00 54` | b.ge 0x00b001a0 | `CONDITIONAL_JUMP`
<a id="insn-00b00138"></a> `00b00138` | `a8 06 40 f9` | ldr x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00b0013c"></a> `00b0013c` | `48 ff ff b5` | cbnz x8,0x00b00124 | `CONDITIONAL_JUMP`
<a id="insn-00b00140"></a> `00b00140` | `b9 22 00 91` | add x25,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00b00144"></a> `00b00144` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-00b00148"></a> `00b00148` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00b0014c"></a> `00b0014c` | `1d 64 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00150"></a> `00b00150` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b00154"></a> `00b00154` | `1f 1c 00 f9` | str xzr,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00b00158"></a> `00b00158` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b0015c"></a> `00b0015c` | `1f 0d 03 f8` | str xzr,[x8, #0x30]! | `FALL_THROUGH`
<a id="insn-00b00160"></a> `00b00160` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00b00164"></a> `00b00164` | `08 14 00 f9` | str x8,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00b00168"></a> `00b00168` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00b0016c"></a> `00b0016c` | `1a 08 00 f9` | str x26,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00b00170"></a> `00b00170` | `20 03 00 f9` | str x0,[x25] | `FALL_THROUGH`
<a id="insn-00b00174"></a> `00b00174` | `c8 26 41 f9` | ldr x8,[x22, #0x248] | `FALL_THROUGH`
<a id="insn-00b00178"></a> `00b00178` | `13 20 00 b9` | str w19,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00b0017c"></a> `00b0017c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00180"></a> `00b00180` | `68 00 00 b4` | cbz x8,0x00b0018c | `CONDITIONAL_JUMP`
<a id="insn-00b00184"></a> `00b00184` | `c8 26 01 f9` | str x8,[x22, #0x248] | `FALL_THROUGH`
<a id="insn-00b00188"></a> `00b00188` | `21 03 40 f9` | ldr x1,[x25] | `FALL_THROUGH`
<a id="insn-00b0018c"></a> `00b0018c` | `c0 2a 41 f9` | ldr x0,[x22, #0x250] | `FALL_THROUGH`
<a id="insn-00b00190"></a> `00b00190` | `61 ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b00194"></a> `00b00194` | `c8 2e 41 f9` | ldr x8,[x22, #0x258] | `FALL_THROUGH`
<a id="insn-00b00198"></a> `00b00198` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b0019c"></a> `00b0019c` | `c8 2e 01 f9` | str x8,[x22, #0x258] | `FALL_THROUGH`
<a id="insn-00b001a0"></a> `00b001a0` | `2d 49 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b001a4"></a> `00b001a4` | `19 f4 48 91` | add x25,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b001a8"></a> `00b001a8` | `28 1f 41 f9` | ldr x8,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b001ac"></a> `00b001ac` | `e8 00 00 b5` | cbnz x8,0x00b001c8 | `CONDITIONAL_JUMP`
<a id="insn-00b001b0"></a> `00b001b0` | `3a e3 08 91` | add x26,x25,#0x238 | `FALL_THROUGH`
<a id="insn-00b001b4"></a> `00b001b4` | `f6 03 1a aa` | mov x22,x26 | `FALL_THROUGH`
<a id="insn-00b001b8"></a> `00b001b8` | `0c 00 00 14` | b 0x00b001e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b001bc"></a> `00b001bc` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b001c0"></a> `00b001c0` | `fa 03 16 aa` | mov x26,x22 | `FALL_THROUGH`
<a id="insn-00b001c4"></a> `00b001c4` | `28 01 00 b4` | cbz x8,0x00b001e8 | `CONDITIONAL_JUMP`
<a id="insn-00b001c8"></a> `00b001c8` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b001cc"></a> `00b001cc` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b001d0"></a> `00b001d0` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b001d4"></a> `00b001d4` | `4c ff ff 54` | b.gt 0x00b001bc | `CONDITIONAL_JUMP`
<a id="insn-00b001d8"></a> `00b001d8` | `6a 03 00 54` | b.ge 0x00b00244 | `CONDITIONAL_JUMP`
<a id="insn-00b001dc"></a> `00b001dc` | `c8 06 40 f9` | ldr x8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00b001e0"></a> `00b001e0` | `48 ff ff b5` | cbnz x8,0x00b001c8 | `CONDITIONAL_JUMP`
<a id="insn-00b001e4"></a> `00b001e4` | `da 22 00 91` | add x26,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00b001e8"></a> `00b001e8` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b001ec"></a> `00b001ec` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00b001f0"></a> `00b001f0` | `f4 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b001f4"></a> `00b001f4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b001f8"></a> `00b001f8` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b001fc"></a> `00b001fc` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b00200"></a> `00b00200` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b00204"></a> `00b00204` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b00208"></a> `00b00208` | `6e 64 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b0020c"></a> `00b0020c` | `df 7e 00 a9` | stp xzr,xzr,[x22] | `FALL_THROUGH`
<a id="insn-00b00210"></a> `00b00210` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b00214"></a> `00b00214` | `db 0a 00 f9` | str x27,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00b00218"></a> `00b00218` | `56 03 00 f9` | str x22,[x26] | `FALL_THROUGH`
<a id="insn-00b0021c"></a> `00b0021c` | `28 1b 41 f9` | ldr x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b00220"></a> `00b00220` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00224"></a> `00b00224` | `68 00 00 b4` | cbz x8,0x00b00230 | `CONDITIONAL_JUMP`
<a id="insn-00b00228"></a> `00b00228` | `28 1b 01 f9` | str x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b0022c"></a> `00b0022c` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00b00230"></a> `00b00230` | `20 1f 41 f9` | ldr x0,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b00234"></a> `00b00234` | `38 ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b00238"></a> `00b00238` | `28 23 41 f9` | ldr x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b0023c"></a> `00b0023c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b00240"></a> `00b00240` | `28 23 01 f9` | str x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b00244"></a> `00b00244` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b00248"></a> `00b00248` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00b0024c"></a> `00b0024c` | `09 5b 08 9b` | madd x9,x24,x8,x22 | `FALL_THROUGH`
<a id="insn-00b00250"></a> `00b00250` | `48 0f 43 f8` | ldr x8,[x26, #0x30]! | `FALL_THROUGH`
<a id="insn-00b00254"></a> `00b00254` | `39 25 40 b9` | ldr w25,[x9, #0x24] | `FALL_THROUGH`
<a id="insn-00b00258"></a> `00b00258` | `c8 00 00 b5` | cbnz x8,0x00b00270 | `CONDITIONAL_JUMP`
<a id="insn-00b0025c"></a> `00b0025c` | `f6 03 1a aa` | mov x22,x26 | `FALL_THROUGH`
<a id="insn-00b00260"></a> `00b00260` | `0d 00 00 14` | b 0x00b00294 | `UNCONDITIONAL_JUMP`
<a id="insn-00b00264"></a> `00b00264` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b00268"></a> `00b00268` | `fa 03 16 aa` | mov x26,x22 | `FALL_THROUGH`
<a id="insn-00b0026c"></a> `00b0026c` | `48 01 00 b4` | cbz x8,0x00b00294 | `CONDITIONAL_JUMP`
<a id="insn-00b00270"></a> `00b00270` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b00274"></a> `00b00274` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00278"></a> `00b00278` | `3f 03 08 6b` | cmp w25,w8 | `FALL_THROUGH`
<a id="insn-00b0027c"></a> `00b0027c` | `4b ff ff 54` | b.lt 0x00b00264 | `CONDITIONAL_JUMP`
<a id="insn-00b00280"></a> `00b00280` | `1f 01 19 6b` | cmp w8,w25 | `FALL_THROUGH`
<a id="insn-00b00284"></a> `00b00284` | `ea 02 00 54` | b.ge 0x00b002e0 | `CONDITIONAL_JUMP`
<a id="insn-00b00288"></a> `00b00288` | `c8 06 40 f9` | ldr x8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00b0028c"></a> `00b0028c` | `28 ff ff b5` | cbnz x8,0x00b00270 | `CONDITIONAL_JUMP`
<a id="insn-00b00290"></a> `00b00290` | `da 22 00 91` | add x26,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00b00294"></a> `00b00294` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00b00298"></a> `00b00298` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00b0029c"></a> `00b0029c` | `c9 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b002a0"></a> `00b002a0` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00b002a4"></a> `00b002a4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b002a8"></a> `00b002a8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00b002ac"></a> `00b002ac` | `1b 08 00 f9` | str x27,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00b002b0"></a> `00b002b0` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-00b002b4"></a> `00b002b4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b002b8"></a> `00b002b8` | `19 fc 03 29` | stp w25,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b002bc"></a> `00b002bc` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b002c0"></a> `00b002c0` | `68 00 00 b4` | cbz x8,0x00b002cc | `CONDITIONAL_JUMP`
<a id="insn-00b002c4"></a> `00b002c4` | `a8 16 00 f9` | str x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b002c8"></a> `00b002c8` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00b002cc"></a> `00b002cc` | `a0 1a 40 f9` | ldr x0,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-00b002d0"></a> `00b002d0` | `11 ef e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b002d4"></a> `00b002d4` | `a8 1e 40 f9` | ldr x8,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00b002d8"></a> `00b002d8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b002dc"></a> `00b002dc` | `a8 1e 00 f9` | str x8,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00b002e0"></a> `00b002e0` | `d6 22 40 b9` | ldr w22,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00b002e4"></a> `00b002e4` | `dc 48 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b002e8"></a> `00b002e8` | `19 f4 48 91` | add x25,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b002ec"></a> `00b002ec` | `28 1f 41 f9` | ldr x8,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b002f0"></a> `00b002f0` | `e8 00 00 b5` | cbnz x8,0x00b0030c | `CONDITIONAL_JUMP`
<a id="insn-00b002f4"></a> `00b002f4` | `3a e3 08 91` | add x26,x25,#0x238 | `FALL_THROUGH`
<a id="insn-00b002f8"></a> `00b002f8` | `f5 03 1a aa` | mov x21,x26 | `FALL_THROUGH`
<a id="insn-00b002fc"></a> `00b002fc` | `0c 00 00 14` | b 0x00b0032c | `UNCONDITIONAL_JUMP`
<a id="insn-00b00300"></a> `00b00300` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b00304"></a> `00b00304` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00b00308"></a> `00b00308` | `28 01 00 b4` | cbz x8,0x00b0032c | `CONDITIONAL_JUMP`
<a id="insn-00b0030c"></a> `00b0030c` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00b00310"></a> `00b00310` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00314"></a> `00b00314` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b00318"></a> `00b00318` | `4c ff ff 54` | b.gt 0x00b00300 | `CONDITIONAL_JUMP`
<a id="insn-00b0031c"></a> `00b0031c` | `6a 03 00 54` | b.ge 0x00b00388 | `CONDITIONAL_JUMP`
<a id="insn-00b00320"></a> `00b00320` | `a8 06 40 f9` | ldr x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00b00324"></a> `00b00324` | `48 ff ff b5` | cbnz x8,0x00b0030c | `CONDITIONAL_JUMP`
<a id="insn-00b00328"></a> `00b00328` | `ba 22 00 91` | add x26,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00b0032c"></a> `00b0032c` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b00330"></a> `00b00330` | `fb 03 15 aa` | mov x27,x21 | `FALL_THROUGH`
<a id="insn-00b00334"></a> `00b00334` | `a3 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00338"></a> `00b00338` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b0033c"></a> `00b0033c` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00340"></a> `00b00340` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b00344"></a> `00b00344` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b00348"></a> `00b00348` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b0034c"></a> `00b0034c` | `1d 64 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00350"></a> `00b00350` | `bf 7e 00 a9` | stp xzr,xzr,[x21] | `FALL_THROUGH`
<a id="insn-00b00354"></a> `00b00354` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b00358"></a> `00b00358` | `bb 0a 00 f9` | str x27,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00b0035c"></a> `00b0035c` | `55 03 00 f9` | str x21,[x26] | `FALL_THROUGH`
<a id="insn-00b00360"></a> `00b00360` | `28 1b 41 f9` | ldr x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b00364"></a> `00b00364` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00368"></a> `00b00368` | `68 00 00 b4` | cbz x8,0x00b00374 | `CONDITIONAL_JUMP`
<a id="insn-00b0036c"></a> `00b0036c` | `28 1b 01 f9` | str x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b00370"></a> `00b00370` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00b00374"></a> `00b00374` | `20 1f 41 f9` | ldr x0,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b00378"></a> `00b00378` | `e7 ee e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b0037c"></a> `00b0037c` | `28 23 41 f9` | ldr x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b00380"></a> `00b00380` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b00384"></a> `00b00384` | `28 23 01 f9` | str x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b00388"></a> `00b00388` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b0038c"></a> `00b0038c` | `99 7e 40 93` | sxtw x25,w20 | `FALL_THROUGH`
<a id="insn-00b00390"></a> `00b00390` | `08 57 08 9b` | madd x8,x24,x8,x21 | `FALL_THROUGH`
<a id="insn-00b00394"></a> `00b00394` | `08 c9 34 8b` | add x8,x8,w20, SXTW  #0x2 | `FALL_THROUGH`
<a id="insn-00b00398"></a> `00b00398` | `08 2d 40 b9` | ldr w8,[x8, #0x2c] | `FALL_THROUGH`
<a id="insn-00b0039c"></a> `00b0039c` | `e8 07 00 b9` | str w8,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00b003a0"></a> `00b003a0` | `ad 48 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b003a4"></a> `00b003a4` | `1a f4 48 91` | add x26,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b003a8"></a> `00b003a8` | `48 1f 41 f9` | ldr x8,[x26, #0x238] | `FALL_THROUGH`
<a id="insn-00b003ac"></a> `00b003ac` | `e8 00 00 b5` | cbnz x8,0x00b003c8 | `CONDITIONAL_JUMP`
<a id="insn-00b003b0"></a> `00b003b0` | `5b e3 08 91` | add x27,x26,#0x238 | `FALL_THROUGH`
<a id="insn-00b003b4"></a> `00b003b4` | `f4 03 1b aa` | mov x20,x27 | `FALL_THROUGH`
<a id="insn-00b003b8"></a> `00b003b8` | `0c 00 00 14` | b 0x00b003e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b003bc"></a> `00b003bc` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00b003c0"></a> `00b003c0` | `fb 03 14 aa` | mov x27,x20 | `FALL_THROUGH`
<a id="insn-00b003c4"></a> `00b003c4` | `28 01 00 b4` | cbz x8,0x00b003e8 | `CONDITIONAL_JUMP`
<a id="insn-00b003c8"></a> `00b003c8` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00b003cc"></a> `00b003cc` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b003d0"></a> `00b003d0` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b003d4"></a> `00b003d4` | `4c ff ff 54` | b.gt 0x00b003bc | `CONDITIONAL_JUMP`
<a id="insn-00b003d8"></a> `00b003d8` | `6a 03 00 54` | b.ge 0x00b00444 | `CONDITIONAL_JUMP`
<a id="insn-00b003dc"></a> `00b003dc` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00b003e0"></a> `00b003e0` | `48 ff ff b5` | cbnz x8,0x00b003c8 | `CONDITIONAL_JUMP`
<a id="insn-00b003e4"></a> `00b003e4` | `9b 22 00 91` | add x27,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00b003e8"></a> `00b003e8` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b003ec"></a> `00b003ec` | `fc 03 14 aa` | mov x28,x20 | `FALL_THROUGH`
<a id="insn-00b003f0"></a> `00b003f0` | `74 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b003f4"></a> `00b003f4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b003f8"></a> `00b003f8` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b003fc"></a> `00b003fc` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b00400"></a> `00b00400` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b00404"></a> `00b00404` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b00408"></a> `00b00408` | `ee 63 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b0040c"></a> `00b0040c` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-00b00410"></a> `00b00410` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b00414"></a> `00b00414` | `9c 0a 00 f9` | str x28,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00b00418"></a> `00b00418` | `74 03 00 f9` | str x20,[x27] | `FALL_THROUGH`
<a id="insn-00b0041c"></a> `00b0041c` | `48 1b 41 f9` | ldr x8,[x26, #0x230] | `FALL_THROUGH`
<a id="insn-00b00420"></a> `00b00420` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00424"></a> `00b00424` | `68 00 00 b4` | cbz x8,0x00b00430 | `CONDITIONAL_JUMP`
<a id="insn-00b00428"></a> `00b00428` | `48 1b 01 f9` | str x8,[x26, #0x230] | `FALL_THROUGH`
<a id="insn-00b0042c"></a> `00b0042c` | `61 03 40 f9` | ldr x1,[x27] | `FALL_THROUGH`
<a id="insn-00b00430"></a> `00b00430` | `40 1f 41 f9` | ldr x0,[x26, #0x238] | `FALL_THROUGH`
<a id="insn-00b00434"></a> `00b00434` | `b8 ee e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b00438"></a> `00b00438` | `48 23 41 f9` | ldr x8,[x26, #0x240] | `FALL_THROUGH`
<a id="insn-00b0043c"></a> `00b0043c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b00440"></a> `00b00440` | `48 23 01 f9` | str x8,[x26, #0x240] | `FALL_THROUGH`
<a id="insn-00b00444"></a> `00b00444` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b00448"></a> `00b00448` | `08 53 08 9b` | madd x8,x24,x8,x20 | `FALL_THROUGH`
<a id="insn-00b0044c"></a> `00b0044c` | `08 09 19 8b` | add x8,x8,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00b00450"></a> `00b00450` | `1a 3d 40 b9` | ldr w26,[x8, #0x3c] | `FALL_THROUGH`
<a id="insn-00b00454"></a> `00b00454` | `80 48 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b00458"></a> `00b00458` | `1b f4 48 91` | add x27,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b0045c"></a> `00b0045c` | `68 1f 41 f9` | ldr x8,[x27, #0x238] | `FALL_THROUGH`
<a id="insn-00b00460"></a> `00b00460` | `e8 00 00 b5` | cbnz x8,0x00b0047c | `CONDITIONAL_JUMP`
<a id="insn-00b00464"></a> `00b00464` | `7c e3 08 91` | add x28,x27,#0x238 | `FALL_THROUGH`
<a id="insn-00b00468"></a> `00b00468` | `f4 03 1c aa` | mov x20,x28 | `FALL_THROUGH`
<a id="insn-00b0046c"></a> `00b0046c` | `0c 00 00 14` | b 0x00b0049c | `UNCONDITIONAL_JUMP`
<a id="insn-00b00470"></a> `00b00470` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00b00474"></a> `00b00474` | `fc 03 14 aa` | mov x28,x20 | `FALL_THROUGH`
<a id="insn-00b00478"></a> `00b00478` | `28 01 00 b4` | cbz x8,0x00b0049c | `CONDITIONAL_JUMP`
<a id="insn-00b0047c"></a> `00b0047c` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00b00480"></a> `00b00480` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00484"></a> `00b00484` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b00488"></a> `00b00488` | `4c ff ff 54` | b.gt 0x00b00470 | `CONDITIONAL_JUMP`
<a id="insn-00b0048c"></a> `00b0048c` | `6a 03 00 54` | b.ge 0x00b004f8 | `CONDITIONAL_JUMP`
<a id="insn-00b00490"></a> `00b00490` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00b00494"></a> `00b00494` | `48 ff ff b5` | cbnz x8,0x00b0047c | `CONDITIONAL_JUMP`
<a id="insn-00b00498"></a> `00b00498` | `9c 22 00 91` | add x28,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00b0049c"></a> `00b0049c` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b004a0"></a> `00b004a0` | `f5 03 14 aa` | mov x21,x20 | `FALL_THROUGH`
<a id="insn-00b004a4"></a> `00b004a4` | `47 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b004a8"></a> `00b004a8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b004ac"></a> `00b004ac` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b004b0"></a> `00b004b0` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b004b4"></a> `00b004b4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b004b8"></a> `00b004b8` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b004bc"></a> `00b004bc` | `c1 63 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b004c0"></a> `00b004c0` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-00b004c4"></a> `00b004c4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b004c8"></a> `00b004c8` | `95 0a 00 f9` | str x21,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00b004cc"></a> `00b004cc` | `94 03 00 f9` | str x20,[x28] | `FALL_THROUGH`
<a id="insn-00b004d0"></a> `00b004d0` | `68 1b 41 f9` | ldr x8,[x27, #0x230] | `FALL_THROUGH`
<a id="insn-00b004d4"></a> `00b004d4` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b004d8"></a> `00b004d8` | `68 00 00 b4` | cbz x8,0x00b004e4 | `CONDITIONAL_JUMP`
<a id="insn-00b004dc"></a> `00b004dc` | `68 1b 01 f9` | str x8,[x27, #0x230] | `FALL_THROUGH`
<a id="insn-00b004e0"></a> `00b004e0` | `81 03 40 f9` | ldr x1,[x28] | `FALL_THROUGH`
<a id="insn-00b004e4"></a> `00b004e4` | `60 1f 41 f9` | ldr x0,[x27, #0x238] | `FALL_THROUGH`
<a id="insn-00b004e8"></a> `00b004e8` | `8b ee e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b004ec"></a> `00b004ec` | `68 23 41 f9` | ldr x8,[x27, #0x240] | `FALL_THROUGH`
<a id="insn-00b004f0"></a> `00b004f0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b004f4"></a> `00b004f4` | `68 23 01 f9` | str x8,[x27, #0x240] | `FALL_THROUGH`
<a id="insn-00b004f8"></a> `00b004f8` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b004fc"></a> `00b004fc` | `c9 06 00 51` | sub w9,w22,#0x1 | `FALL_THROUGH`
<a id="insn-00b00500"></a> `00b00500` | `08 53 08 9b` | madd x8,x24,x8,x20 | `FALL_THROUGH`
<a id="insn-00b00504"></a> `00b00504` | `08 09 19 8b` | add x8,x8,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00b00508"></a> `00b00508` | `08 2d 40 b9` | ldr w8,[x8, #0x2c] | `FALL_THROUGH`
<a id="insn-00b0050c"></a> `00b0050c` | `48 03 08 4b` | sub w8,w26,w8 | `FALL_THROUGH`
<a id="insn-00b00510"></a> `00b00510` | `16 7d 09 1b` | mul w22,w8,w9 | `FALL_THROUGH`
<a id="insn-00b00514"></a> `00b00514` | `50 48 f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00b00518"></a> `00b00518` | `19 f4 48 91` | add x25,x0,#0x23d, LSL #12 | `FALL_THROUGH`
<a id="insn-00b0051c"></a> `00b0051c` | `28 1f 41 f9` | ldr x8,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b00520"></a> `00b00520` | `e8 00 00 b5` | cbnz x8,0x00b0053c | `CONDITIONAL_JUMP`
<a id="insn-00b00524"></a> `00b00524` | `3a e3 08 91` | add x26,x25,#0x238 | `FALL_THROUGH`
<a id="insn-00b00528"></a> `00b00528` | `f4 03 1a aa` | mov x20,x26 | `FALL_THROUGH`
<a id="insn-00b0052c"></a> `00b0052c` | `0c 00 00 14` | b 0x00b0055c | `UNCONDITIONAL_JUMP`
<a id="insn-00b00530"></a> `00b00530` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00b00534"></a> `00b00534` | `fa 03 14 aa` | mov x26,x20 | `FALL_THROUGH`
<a id="insn-00b00538"></a> `00b00538` | `28 01 00 b4` | cbz x8,0x00b0055c | `CONDITIONAL_JUMP`
<a id="insn-00b0053c"></a> `00b0053c` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00b00540"></a> `00b00540` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00544"></a> `00b00544` | `1f 01 13 6b` | cmp w8,w19 | `FALL_THROUGH`
<a id="insn-00b00548"></a> `00b00548` | `4c ff ff 54` | b.gt 0x00b00530 | `CONDITIONAL_JUMP`
<a id="insn-00b0054c"></a> `00b0054c` | `6a 03 00 54` | b.ge 0x00b005b8 | `CONDITIONAL_JUMP`
<a id="insn-00b00550"></a> `00b00550` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00b00554"></a> `00b00554` | `48 ff ff b5` | cbnz x8,0x00b0053c | `CONDITIONAL_JUMP`
<a id="insn-00b00558"></a> `00b00558` | `9a 22 00 91` | add x26,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00b0055c"></a> `00b0055c` | `00 52 80 52` | mov w0,#0x290 | `FALL_THROUGH`
<a id="insn-00b00560"></a> `00b00560` | `f5 03 14 aa` | mov x21,x20 | `FALL_THROUGH`
<a id="insn-00b00564"></a> `00b00564` | `17 63 05 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00568"></a> `00b00568` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b0056c"></a> `00b0056c` | `13 1c 00 b9` | str w19,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00b00570"></a> `00b00570` | `00 80 00 91` | add x0,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00b00574"></a> `00b00574` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b00578"></a> `00b00578` | `82 4d 80 52` | mov w2,#0x26c | `FALL_THROUGH`
<a id="insn-00b0057c"></a> `00b0057c` | `91 63 05 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b00580"></a> `00b00580` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-00b00584"></a> `00b00584` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b00588"></a> `00b00588` | `95 0a 00 f9` | str x21,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00b0058c"></a> `00b0058c` | `54 03 00 f9` | str x20,[x26] | `FALL_THROUGH`
<a id="insn-00b00590"></a> `00b00590` | `28 1b 41 f9` | ldr x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b00594"></a> `00b00594` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b00598"></a> `00b00598` | `68 00 00 b4` | cbz x8,0x00b005a4 | `CONDITIONAL_JUMP`
<a id="insn-00b0059c"></a> `00b0059c` | `28 1b 01 f9` | str x8,[x25, #0x230] | `FALL_THROUGH`
<a id="insn-00b005a0"></a> `00b005a0` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00b005a4"></a> `00b005a4` | `20 1f 41 f9` | ldr x0,[x25, #0x238] | `FALL_THROUGH`
<a id="insn-00b005a8"></a> `00b005a8` | `5b ee e4 97` | bl 0x0043bf14 | `UNCONDITIONAL_CALL`
<a id="insn-00b005ac"></a> `00b005ac` | `28 23 41 f9` | ldr x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b005b0"></a> `00b005b0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b005b4"></a> `00b005b4` | `28 23 01 f9` | str x8,[x25, #0x240] | `FALL_THROUGH`
<a id="insn-00b005b8"></a> `00b005b8` | `08 07 80 52` | mov w8,#0x38 | `FALL_THROUGH`
<a id="insn-00b005bc"></a> `00b005bc` | `e9 07 40 b9` | ldr w9,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00b005c0"></a> `00b005c0` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00b005c4"></a> `00b005c4` | `08 53 08 9b` | madd x8,x24,x8,x20 | `FALL_THROUGH`
<a id="insn-00b005c8"></a> `00b005c8` | `08 29 40 b9` | ldr w8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00b005cc"></a> `00b005cc` | `08 05 00 51` | sub w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b005d0"></a> `00b005d0` | `c8 0e c8 1a` | sdiv w8,w22,w8 | `FALL_THROUGH`
<a id="insn-00b005d4"></a> `00b005d4` | `00 01 09 0b` | add w0,w8,w9 | `FALL_THROUGH`
<a id="insn-00b005d8"></a> `00b005d8` | `63 fe ff 17` | b 0x00afff64 | `UNCONDITIONAL_JUMP`
<a id="insn-00b005dc"></a> `00b005dc` | `0d 63 05 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affdfc`](#insn-00affdfc) 範囲 `[['00affdfc', '00affe3b']]`
  - `CONDITIONAL_JUMP` [`00affe38`](#insn-00affe38) → [`00afff60`](#insn-00afff60)
  - `FALL_THROUGH` [`00affe38`](#insn-00affe38) → [`00affe3c`](#insn-00affe3c)
- ブロック [`00affe3c`](#insn-00affe3c) 範囲 `[['00affe3c', '00affe53']]`
  - `CONDITIONAL_JUMP` [`00affe50`](#insn-00affe50) → [`00affe94`](#insn-00affe94)
  - `FALL_THROUGH` [`00affe50`](#insn-00affe50) → [`00affe54`](#insn-00affe54)
- ブロック [`00affe54`](#insn-00affe54) 範囲 `[['00affe54', '00affe7b']]`
  - `CONDITIONAL_JUMP` [`00affe78`](#insn-00affe78) → [`00afff60`](#insn-00afff60)
  - `FALL_THROUGH` [`00affe78`](#insn-00affe78) → [`00affe7c`](#insn-00affe7c)
- ブロック [`00affe7c`](#insn-00affe7c) 範囲 `[['00affe7c', '00affe93']]`
  - `UNCONDITIONAL_JUMP` [`00affe90`](#insn-00affe90) → [`00afff64`](#insn-00afff64)
- ブロック [`00affe94`](#insn-00affe94) 範囲 `[['00affe94', '00affe9b']]`
  - `FALL_THROUGH` [`00affe98`](#insn-00affe98) → [`00affe9c`](#insn-00affe9c)
- ブロック [`00affe9c`](#insn-00affe9c) 範囲 `[['00affe9c', '00affeab']]`
  - `CONDITIONAL_JUMP` [`00affea8`](#insn-00affea8) → [`00affec4`](#insn-00affec4)
  - `FALL_THROUGH` [`00affea8`](#insn-00affea8) → [`00affeac`](#insn-00affeac)
- ブロック [`00affeac`](#insn-00affeac) 範囲 `[['00affeac', '00affeb7']]`
  - `UNCONDITIONAL_JUMP` [`00affeb4`](#insn-00affeb4) → [`00affee4`](#insn-00affee4)
- ブロック [`00affeb8`](#insn-00affeb8) 範囲 `[['00affeb8', '00affec3']]`
  - `CONDITIONAL_JUMP` [`00affec0`](#insn-00affec0) → [`00affee4`](#insn-00affee4)
  - `FALL_THROUGH` [`00affec0`](#insn-00affec0) → [`00affec4`](#insn-00affec4)
- ブロック [`00affec4`](#insn-00affec4) 範囲 `[['00affec4', '00affed3']]`
  - `CONDITIONAL_JUMP` [`00affed0`](#insn-00affed0) → [`00affeb8`](#insn-00affeb8)
  - `FALL_THROUGH` [`00affed0`](#insn-00affed0) → [`00affed4`](#insn-00affed4)
- ブロック [`00affed4`](#insn-00affed4) 範囲 `[['00affed4', '00affed7']]`
  - `CONDITIONAL_JUMP` [`00affed4`](#insn-00affed4) → [`00afff40`](#insn-00afff40)
  - `FALL_THROUGH` [`00affed4`](#insn-00affed4) → [`00affed8`](#insn-00affed8)
- ブロック [`00affed8`](#insn-00affed8) 範囲 `[['00affed8', '00affedf']]`
  - `CONDITIONAL_JUMP` [`00affedc`](#insn-00affedc) → [`00affec4`](#insn-00affec4)
  - `FALL_THROUGH` [`00affedc`](#insn-00affedc) → [`00affee0`](#insn-00affee0)
- ブロック [`00affee0`](#insn-00affee0) 範囲 `[['00affee0', '00affee3']]`
  - `FALL_THROUGH` [`00affee0`](#insn-00affee0) → [`00affee4`](#insn-00affee4)
- ブロック [`00affee4`](#insn-00affee4) 範囲 `[['00affee4', '00afff23']]`
  - `CONDITIONAL_JUMP` [`00afff20`](#insn-00afff20) → [`00afff2c`](#insn-00afff2c)
  - `FALL_THROUGH` [`00afff20`](#insn-00afff20) → [`00afff24`](#insn-00afff24)
- ブロック [`00afff24`](#insn-00afff24) 範囲 `[['00afff24', '00afff2b']]`
  - `FALL_THROUGH` [`00afff28`](#insn-00afff28) → [`00afff2c`](#insn-00afff2c)
- ブロック [`00afff2c`](#insn-00afff2c) 範囲 `[['00afff2c', '00afff3f']]`
  - `FALL_THROUGH` [`00afff3c`](#insn-00afff3c) → [`00afff40`](#insn-00afff40)
- ブロック [`00afff40`](#insn-00afff40) 範囲 `[['00afff40', '00afff53']]`
  - `CONDITIONAL_JUMP` [`00afff50`](#insn-00afff50) → [`00afff94`](#insn-00afff94)
  - `FALL_THROUGH` [`00afff50`](#insn-00afff50) → [`00afff54`](#insn-00afff54)
- ブロック [`00afff54`](#insn-00afff54) 範囲 `[['00afff54', '00afff5f']]`
  - `CONDITIONAL_JUMP` [`00afff5c`](#insn-00afff5c) → [`00affe9c`](#insn-00affe9c)
  - `FALL_THROUGH` [`00afff5c`](#insn-00afff5c) → [`00afff60`](#insn-00afff60)
- ブロック [`00afff60`](#insn-00afff60) 範囲 `[['00afff60', '00afff63']]`
  - `FALL_THROUGH` [`00afff60`](#insn-00afff60) → [`00afff64`](#insn-00afff64)
- ブロック [`00afff64`](#insn-00afff64) 範囲 `[['00afff64', '00afff73']]`
  - `CONDITIONAL_JUMP` [`00afff70`](#insn-00afff70) → [`00b005dc`](#insn-00b005dc)
  - `FALL_THROUGH` [`00afff70`](#insn-00afff70) → [`00afff74`](#insn-00afff74)
- ブロック [`00afff74`](#insn-00afff74) 範囲 `[['00afff74', '00afff93']]`
- ブロック [`00afff94`](#insn-00afff94) 範囲 `[['00afff94', '00afffa3']]`
  - `CONDITIONAL_JUMP` [`00afffa0`](#insn-00afffa0) → [`00afffbc`](#insn-00afffbc)
  - `FALL_THROUGH` [`00afffa0`](#insn-00afffa0) → [`00afffa4`](#insn-00afffa4)
- ブロック [`00afffa4`](#insn-00afffa4) 範囲 `[['00afffa4', '00afffaf']]`
  - `UNCONDITIONAL_JUMP` [`00afffac`](#insn-00afffac) → [`00afffdc`](#insn-00afffdc)
- ブロック [`00afffb0`](#insn-00afffb0) 範囲 `[['00afffb0', '00afffbb']]`
  - `CONDITIONAL_JUMP` [`00afffb8`](#insn-00afffb8) → [`00afffdc`](#insn-00afffdc)
  - `FALL_THROUGH` [`00afffb8`](#insn-00afffb8) → [`00afffbc`](#insn-00afffbc)
- ブロック [`00afffbc`](#insn-00afffbc) 範囲 `[['00afffbc', '00afffcb']]`
  - `CONDITIONAL_JUMP` [`00afffc8`](#insn-00afffc8) → [`00afffb0`](#insn-00afffb0)
  - `FALL_THROUGH` [`00afffc8`](#insn-00afffc8) → [`00afffcc`](#insn-00afffcc)
- ブロック [`00afffcc`](#insn-00afffcc) 範囲 `[['00afffcc', '00afffcf']]`
  - `CONDITIONAL_JUMP` [`00afffcc`](#insn-00afffcc) → [`00b00038`](#insn-00b00038)
  - `FALL_THROUGH` [`00afffcc`](#insn-00afffcc) → [`00afffd0`](#insn-00afffd0)
- ブロック [`00afffd0`](#insn-00afffd0) 範囲 `[['00afffd0', '00afffd7']]`
  - `CONDITIONAL_JUMP` [`00afffd4`](#insn-00afffd4) → [`00afffbc`](#insn-00afffbc)
  - `FALL_THROUGH` [`00afffd4`](#insn-00afffd4) → [`00afffd8`](#insn-00afffd8)
- ブロック [`00afffd8`](#insn-00afffd8) 範囲 `[['00afffd8', '00afffdb']]`
  - `FALL_THROUGH` [`00afffd8`](#insn-00afffd8) → [`00afffdc`](#insn-00afffdc)
- ブロック [`00afffdc`](#insn-00afffdc) 範囲 `[['00afffdc', '00b0001b']]`
  - `CONDITIONAL_JUMP` [`00b00018`](#insn-00b00018) → [`00b00024`](#insn-00b00024)
  - `FALL_THROUGH` [`00b00018`](#insn-00b00018) → [`00b0001c`](#insn-00b0001c)
- ブロック [`00b0001c`](#insn-00b0001c) 範囲 `[['00b0001c', '00b00023']]`
  - `FALL_THROUGH` [`00b00020`](#insn-00b00020) → [`00b00024`](#insn-00b00024)
- ブロック [`00b00024`](#insn-00b00024) 範囲 `[['00b00024', '00b00037']]`
  - `FALL_THROUGH` [`00b00034`](#insn-00b00034) → [`00b00038`](#insn-00b00038)
- ブロック [`00b00038`](#insn-00b00038) 範囲 `[['00b00038', '00b00053']]`
  - `CONDITIONAL_JUMP` [`00b00050`](#insn-00b00050) → [`00b00104`](#insn-00b00104)
  - `FALL_THROUGH` [`00b00050`](#insn-00b00050) → [`00b00054`](#insn-00b00054)
- ブロック [`00b00054`](#insn-00b00054) 範囲 `[['00b00054', '00b0005b']]`
  - `CONDITIONAL_JUMP` [`00b00058`](#insn-00b00058) → [`00b00074`](#insn-00b00074)
  - `FALL_THROUGH` [`00b00058`](#insn-00b00058) → [`00b0005c`](#insn-00b0005c)
- ブロック [`00b0005c`](#insn-00b0005c) 範囲 `[['00b0005c', '00b00067']]`
  - `UNCONDITIONAL_JUMP` [`00b00064`](#insn-00b00064) → [`00b00094`](#insn-00b00094)
- ブロック [`00b00068`](#insn-00b00068) 範囲 `[['00b00068', '00b00073']]`
  - `CONDITIONAL_JUMP` [`00b00070`](#insn-00b00070) → [`00b00094`](#insn-00b00094)
  - `FALL_THROUGH` [`00b00070`](#insn-00b00070) → [`00b00074`](#insn-00b00074)
- ブロック [`00b00074`](#insn-00b00074) 範囲 `[['00b00074', '00b00083']]`
  - `CONDITIONAL_JUMP` [`00b00080`](#insn-00b00080) → [`00b00068`](#insn-00b00068)
  - `FALL_THROUGH` [`00b00080`](#insn-00b00080) → [`00b00084`](#insn-00b00084)
- ブロック [`00b00084`](#insn-00b00084) 範囲 `[['00b00084', '00b00087']]`
  - `CONDITIONAL_JUMP` [`00b00084`](#insn-00b00084) → [`00b000f0`](#insn-00b000f0)
  - `FALL_THROUGH` [`00b00084`](#insn-00b00084) → [`00b00088`](#insn-00b00088)
- ブロック [`00b00088`](#insn-00b00088) 範囲 `[['00b00088', '00b0008f']]`
  - `CONDITIONAL_JUMP` [`00b0008c`](#insn-00b0008c) → [`00b00074`](#insn-00b00074)
  - `FALL_THROUGH` [`00b0008c`](#insn-00b0008c) → [`00b00090`](#insn-00b00090)
- ブロック [`00b00090`](#insn-00b00090) 範囲 `[['00b00090', '00b00093']]`
  - `FALL_THROUGH` [`00b00090`](#insn-00b00090) → [`00b00094`](#insn-00b00094)
- ブロック [`00b00094`](#insn-00b00094) 範囲 `[['00b00094', '00b000d3']]`
  - `CONDITIONAL_JUMP` [`00b000d0`](#insn-00b000d0) → [`00b000dc`](#insn-00b000dc)
  - `FALL_THROUGH` [`00b000d0`](#insn-00b000d0) → [`00b000d4`](#insn-00b000d4)
- ブロック [`00b000d4`](#insn-00b000d4) 範囲 `[['00b000d4', '00b000db']]`
  - `FALL_THROUGH` [`00b000d8`](#insn-00b000d8) → [`00b000dc`](#insn-00b000dc)
- ブロック [`00b000dc`](#insn-00b000dc) 範囲 `[['00b000dc', '00b000ef']]`
  - `FALL_THROUGH` [`00b000ec`](#insn-00b000ec) → [`00b000f0`](#insn-00b000f0)
- ブロック [`00b000f0`](#insn-00b000f0) 範囲 `[['00b000f0', '00b00103']]`
  - `UNCONDITIONAL_JUMP` [`00b00100`](#insn-00b00100) → [`00afff64`](#insn-00afff64)
- ブロック [`00b00104`](#insn-00b00104) 範囲 `[['00b00104', '00b0010b']]`
  - `CONDITIONAL_JUMP` [`00b00108`](#insn-00b00108) → [`00b00124`](#insn-00b00124)
  - `FALL_THROUGH` [`00b00108`](#insn-00b00108) → [`00b0010c`](#insn-00b0010c)
- ブロック [`00b0010c`](#insn-00b0010c) 範囲 `[['00b0010c', '00b00117']]`
  - `UNCONDITIONAL_JUMP` [`00b00114`](#insn-00b00114) → [`00b00144`](#insn-00b00144)
- ブロック [`00b00118`](#insn-00b00118) 範囲 `[['00b00118', '00b00123']]`
  - `CONDITIONAL_JUMP` [`00b00120`](#insn-00b00120) → [`00b00144`](#insn-00b00144)
  - `FALL_THROUGH` [`00b00120`](#insn-00b00120) → [`00b00124`](#insn-00b00124)
- ブロック [`00b00124`](#insn-00b00124) 範囲 `[['00b00124', '00b00133']]`
  - `CONDITIONAL_JUMP` [`00b00130`](#insn-00b00130) → [`00b00118`](#insn-00b00118)
  - `FALL_THROUGH` [`00b00130`](#insn-00b00130) → [`00b00134`](#insn-00b00134)
- ブロック [`00b00134`](#insn-00b00134) 範囲 `[['00b00134', '00b00137']]`
  - `CONDITIONAL_JUMP` [`00b00134`](#insn-00b00134) → [`00b001a0`](#insn-00b001a0)
  - `FALL_THROUGH` [`00b00134`](#insn-00b00134) → [`00b00138`](#insn-00b00138)
- ブロック [`00b00138`](#insn-00b00138) 範囲 `[['00b00138', '00b0013f']]`
  - `CONDITIONAL_JUMP` [`00b0013c`](#insn-00b0013c) → [`00b00124`](#insn-00b00124)
  - `FALL_THROUGH` [`00b0013c`](#insn-00b0013c) → [`00b00140`](#insn-00b00140)
- ブロック [`00b00140`](#insn-00b00140) 範囲 `[['00b00140', '00b00143']]`
  - `FALL_THROUGH` [`00b00140`](#insn-00b00140) → [`00b00144`](#insn-00b00144)
- ブロック [`00b00144`](#insn-00b00144) 範囲 `[['00b00144', '00b00183']]`
  - `CONDITIONAL_JUMP` [`00b00180`](#insn-00b00180) → [`00b0018c`](#insn-00b0018c)
  - `FALL_THROUGH` [`00b00180`](#insn-00b00180) → [`00b00184`](#insn-00b00184)
- ブロック [`00b00184`](#insn-00b00184) 範囲 `[['00b00184', '00b0018b']]`
  - `FALL_THROUGH` [`00b00188`](#insn-00b00188) → [`00b0018c`](#insn-00b0018c)
- ブロック [`00b0018c`](#insn-00b0018c) 範囲 `[['00b0018c', '00b0019f']]`
  - `FALL_THROUGH` [`00b0019c`](#insn-00b0019c) → [`00b001a0`](#insn-00b001a0)
- ブロック [`00b001a0`](#insn-00b001a0) 範囲 `[['00b001a0', '00b001af']]`
  - `CONDITIONAL_JUMP` [`00b001ac`](#insn-00b001ac) → [`00b001c8`](#insn-00b001c8)
  - `FALL_THROUGH` [`00b001ac`](#insn-00b001ac) → [`00b001b0`](#insn-00b001b0)
- ブロック [`00b001b0`](#insn-00b001b0) 範囲 `[['00b001b0', '00b001bb']]`
  - `UNCONDITIONAL_JUMP` [`00b001b8`](#insn-00b001b8) → [`00b001e8`](#insn-00b001e8)
- ブロック [`00b001bc`](#insn-00b001bc) 範囲 `[['00b001bc', '00b001c7']]`
  - `CONDITIONAL_JUMP` [`00b001c4`](#insn-00b001c4) → [`00b001e8`](#insn-00b001e8)
  - `FALL_THROUGH` [`00b001c4`](#insn-00b001c4) → [`00b001c8`](#insn-00b001c8)
- ブロック [`00b001c8`](#insn-00b001c8) 範囲 `[['00b001c8', '00b001d7']]`
  - `CONDITIONAL_JUMP` [`00b001d4`](#insn-00b001d4) → [`00b001bc`](#insn-00b001bc)
  - `FALL_THROUGH` [`00b001d4`](#insn-00b001d4) → [`00b001d8`](#insn-00b001d8)
- ブロック [`00b001d8`](#insn-00b001d8) 範囲 `[['00b001d8', '00b001db']]`
  - `CONDITIONAL_JUMP` [`00b001d8`](#insn-00b001d8) → [`00b00244`](#insn-00b00244)
  - `FALL_THROUGH` [`00b001d8`](#insn-00b001d8) → [`00b001dc`](#insn-00b001dc)
- ブロック [`00b001dc`](#insn-00b001dc) 範囲 `[['00b001dc', '00b001e3']]`
  - `CONDITIONAL_JUMP` [`00b001e0`](#insn-00b001e0) → [`00b001c8`](#insn-00b001c8)
  - `FALL_THROUGH` [`00b001e0`](#insn-00b001e0) → [`00b001e4`](#insn-00b001e4)
- ブロック [`00b001e4`](#insn-00b001e4) 範囲 `[['00b001e4', '00b001e7']]`
  - `FALL_THROUGH` [`00b001e4`](#insn-00b001e4) → [`00b001e8`](#insn-00b001e8)
- ブロック [`00b001e8`](#insn-00b001e8) 範囲 `[['00b001e8', '00b00227']]`
  - `CONDITIONAL_JUMP` [`00b00224`](#insn-00b00224) → [`00b00230`](#insn-00b00230)
  - `FALL_THROUGH` [`00b00224`](#insn-00b00224) → [`00b00228`](#insn-00b00228)
- ブロック [`00b00228`](#insn-00b00228) 範囲 `[['00b00228', '00b0022f']]`
  - `FALL_THROUGH` [`00b0022c`](#insn-00b0022c) → [`00b00230`](#insn-00b00230)
- ブロック [`00b00230`](#insn-00b00230) 範囲 `[['00b00230', '00b00243']]`
  - `FALL_THROUGH` [`00b00240`](#insn-00b00240) → [`00b00244`](#insn-00b00244)
- ブロック [`00b00244`](#insn-00b00244) 範囲 `[['00b00244', '00b0025b']]`
  - `CONDITIONAL_JUMP` [`00b00258`](#insn-00b00258) → [`00b00270`](#insn-00b00270)
  - `FALL_THROUGH` [`00b00258`](#insn-00b00258) → [`00b0025c`](#insn-00b0025c)
- ブロック [`00b0025c`](#insn-00b0025c) 範囲 `[['00b0025c', '00b00263']]`
  - `UNCONDITIONAL_JUMP` [`00b00260`](#insn-00b00260) → [`00b00294`](#insn-00b00294)
- ブロック [`00b00264`](#insn-00b00264) 範囲 `[['00b00264', '00b0026f']]`
  - `CONDITIONAL_JUMP` [`00b0026c`](#insn-00b0026c) → [`00b00294`](#insn-00b00294)
  - `FALL_THROUGH` [`00b0026c`](#insn-00b0026c) → [`00b00270`](#insn-00b00270)
- ブロック [`00b00270`](#insn-00b00270) 範囲 `[['00b00270', '00b0027f']]`
  - `CONDITIONAL_JUMP` [`00b0027c`](#insn-00b0027c) → [`00b00264`](#insn-00b00264)
  - `FALL_THROUGH` [`00b0027c`](#insn-00b0027c) → [`00b00280`](#insn-00b00280)
- ブロック [`00b00280`](#insn-00b00280) 範囲 `[['00b00280', '00b00287']]`
  - `CONDITIONAL_JUMP` [`00b00284`](#insn-00b00284) → [`00b002e0`](#insn-00b002e0)
  - `FALL_THROUGH` [`00b00284`](#insn-00b00284) → [`00b00288`](#insn-00b00288)
- ブロック [`00b00288`](#insn-00b00288) 範囲 `[['00b00288', '00b0028f']]`
  - `CONDITIONAL_JUMP` [`00b0028c`](#insn-00b0028c) → [`00b00270`](#insn-00b00270)
  - `FALL_THROUGH` [`00b0028c`](#insn-00b0028c) → [`00b00290`](#insn-00b00290)
- ブロック [`00b00290`](#insn-00b00290) 範囲 `[['00b00290', '00b00293']]`
  - `FALL_THROUGH` [`00b00290`](#insn-00b00290) → [`00b00294`](#insn-00b00294)
- ブロック [`00b00294`](#insn-00b00294) 範囲 `[['00b00294', '00b002c3']]`
  - `CONDITIONAL_JUMP` [`00b002c0`](#insn-00b002c0) → [`00b002cc`](#insn-00b002cc)
  - `FALL_THROUGH` [`00b002c0`](#insn-00b002c0) → [`00b002c4`](#insn-00b002c4)
- ブロック [`00b002c4`](#insn-00b002c4) 範囲 `[['00b002c4', '00b002cb']]`
  - `FALL_THROUGH` [`00b002c8`](#insn-00b002c8) → [`00b002cc`](#insn-00b002cc)
- ブロック [`00b002cc`](#insn-00b002cc) 範囲 `[['00b002cc', '00b002df']]`
  - `FALL_THROUGH` [`00b002dc`](#insn-00b002dc) → [`00b002e0`](#insn-00b002e0)
- ブロック [`00b002e0`](#insn-00b002e0) 範囲 `[['00b002e0', '00b002f3']]`
  - `CONDITIONAL_JUMP` [`00b002f0`](#insn-00b002f0) → [`00b0030c`](#insn-00b0030c)
  - `FALL_THROUGH` [`00b002f0`](#insn-00b002f0) → [`00b002f4`](#insn-00b002f4)
- ブロック [`00b002f4`](#insn-00b002f4) 範囲 `[['00b002f4', '00b002ff']]`
  - `UNCONDITIONAL_JUMP` [`00b002fc`](#insn-00b002fc) → [`00b0032c`](#insn-00b0032c)
- ブロック [`00b00300`](#insn-00b00300) 範囲 `[['00b00300', '00b0030b']]`
  - `CONDITIONAL_JUMP` [`00b00308`](#insn-00b00308) → [`00b0032c`](#insn-00b0032c)
  - `FALL_THROUGH` [`00b00308`](#insn-00b00308) → [`00b0030c`](#insn-00b0030c)
- ブロック [`00b0030c`](#insn-00b0030c) 範囲 `[['00b0030c', '00b0031b']]`
  - `CONDITIONAL_JUMP` [`00b00318`](#insn-00b00318) → [`00b00300`](#insn-00b00300)
  - `FALL_THROUGH` [`00b00318`](#insn-00b00318) → [`00b0031c`](#insn-00b0031c)
- ブロック [`00b0031c`](#insn-00b0031c) 範囲 `[['00b0031c', '00b0031f']]`
  - `CONDITIONAL_JUMP` [`00b0031c`](#insn-00b0031c) → [`00b00388`](#insn-00b00388)
  - `FALL_THROUGH` [`00b0031c`](#insn-00b0031c) → [`00b00320`](#insn-00b00320)
- ブロック [`00b00320`](#insn-00b00320) 範囲 `[['00b00320', '00b00327']]`
  - `CONDITIONAL_JUMP` [`00b00324`](#insn-00b00324) → [`00b0030c`](#insn-00b0030c)
  - `FALL_THROUGH` [`00b00324`](#insn-00b00324) → [`00b00328`](#insn-00b00328)
- ブロック [`00b00328`](#insn-00b00328) 範囲 `[['00b00328', '00b0032b']]`
  - `FALL_THROUGH` [`00b00328`](#insn-00b00328) → [`00b0032c`](#insn-00b0032c)
- ブロック [`00b0032c`](#insn-00b0032c) 範囲 `[['00b0032c', '00b0036b']]`
  - `CONDITIONAL_JUMP` [`00b00368`](#insn-00b00368) → [`00b00374`](#insn-00b00374)
  - `FALL_THROUGH` [`00b00368`](#insn-00b00368) → [`00b0036c`](#insn-00b0036c)
- ブロック [`00b0036c`](#insn-00b0036c) 範囲 `[['00b0036c', '00b00373']]`
  - `FALL_THROUGH` [`00b00370`](#insn-00b00370) → [`00b00374`](#insn-00b00374)
- ブロック [`00b00374`](#insn-00b00374) 範囲 `[['00b00374', '00b00387']]`
  - `FALL_THROUGH` [`00b00384`](#insn-00b00384) → [`00b00388`](#insn-00b00388)
- ブロック [`00b00388`](#insn-00b00388) 範囲 `[['00b00388', '00b003af']]`
  - `CONDITIONAL_JUMP` [`00b003ac`](#insn-00b003ac) → [`00b003c8`](#insn-00b003c8)
  - `FALL_THROUGH` [`00b003ac`](#insn-00b003ac) → [`00b003b0`](#insn-00b003b0)
- ブロック [`00b003b0`](#insn-00b003b0) 範囲 `[['00b003b0', '00b003bb']]`
  - `UNCONDITIONAL_JUMP` [`00b003b8`](#insn-00b003b8) → [`00b003e8`](#insn-00b003e8)
- ブロック [`00b003bc`](#insn-00b003bc) 範囲 `[['00b003bc', '00b003c7']]`
  - `CONDITIONAL_JUMP` [`00b003c4`](#insn-00b003c4) → [`00b003e8`](#insn-00b003e8)
  - `FALL_THROUGH` [`00b003c4`](#insn-00b003c4) → [`00b003c8`](#insn-00b003c8)
- ブロック [`00b003c8`](#insn-00b003c8) 範囲 `[['00b003c8', '00b003d7']]`
  - `CONDITIONAL_JUMP` [`00b003d4`](#insn-00b003d4) → [`00b003bc`](#insn-00b003bc)
  - `FALL_THROUGH` [`00b003d4`](#insn-00b003d4) → [`00b003d8`](#insn-00b003d8)
- ブロック [`00b003d8`](#insn-00b003d8) 範囲 `[['00b003d8', '00b003db']]`
  - `CONDITIONAL_JUMP` [`00b003d8`](#insn-00b003d8) → [`00b00444`](#insn-00b00444)
  - `FALL_THROUGH` [`00b003d8`](#insn-00b003d8) → [`00b003dc`](#insn-00b003dc)
- ブロック [`00b003dc`](#insn-00b003dc) 範囲 `[['00b003dc', '00b003e3']]`
  - `CONDITIONAL_JUMP` [`00b003e0`](#insn-00b003e0) → [`00b003c8`](#insn-00b003c8)
  - `FALL_THROUGH` [`00b003e0`](#insn-00b003e0) → [`00b003e4`](#insn-00b003e4)
- ブロック [`00b003e4`](#insn-00b003e4) 範囲 `[['00b003e4', '00b003e7']]`
  - `FALL_THROUGH` [`00b003e4`](#insn-00b003e4) → [`00b003e8`](#insn-00b003e8)
- ブロック [`00b003e8`](#insn-00b003e8) 範囲 `[['00b003e8', '00b00427']]`
  - `CONDITIONAL_JUMP` [`00b00424`](#insn-00b00424) → [`00b00430`](#insn-00b00430)
  - `FALL_THROUGH` [`00b00424`](#insn-00b00424) → [`00b00428`](#insn-00b00428)
- ブロック [`00b00428`](#insn-00b00428) 範囲 `[['00b00428', '00b0042f']]`
  - `FALL_THROUGH` [`00b0042c`](#insn-00b0042c) → [`00b00430`](#insn-00b00430)
- ブロック [`00b00430`](#insn-00b00430) 範囲 `[['00b00430', '00b00443']]`
  - `FALL_THROUGH` [`00b00440`](#insn-00b00440) → [`00b00444`](#insn-00b00444)
- ブロック [`00b00444`](#insn-00b00444) 範囲 `[['00b00444', '00b00463']]`
  - `CONDITIONAL_JUMP` [`00b00460`](#insn-00b00460) → [`00b0047c`](#insn-00b0047c)
  - `FALL_THROUGH` [`00b00460`](#insn-00b00460) → [`00b00464`](#insn-00b00464)
- ブロック [`00b00464`](#insn-00b00464) 範囲 `[['00b00464', '00b0046f']]`
  - `UNCONDITIONAL_JUMP` [`00b0046c`](#insn-00b0046c) → [`00b0049c`](#insn-00b0049c)
- ブロック [`00b00470`](#insn-00b00470) 範囲 `[['00b00470', '00b0047b']]`
  - `CONDITIONAL_JUMP` [`00b00478`](#insn-00b00478) → [`00b0049c`](#insn-00b0049c)
  - `FALL_THROUGH` [`00b00478`](#insn-00b00478) → [`00b0047c`](#insn-00b0047c)
- ブロック [`00b0047c`](#insn-00b0047c) 範囲 `[['00b0047c', '00b0048b']]`
  - `CONDITIONAL_JUMP` [`00b00488`](#insn-00b00488) → [`00b00470`](#insn-00b00470)
  - `FALL_THROUGH` [`00b00488`](#insn-00b00488) → [`00b0048c`](#insn-00b0048c)
- ブロック [`00b0048c`](#insn-00b0048c) 範囲 `[['00b0048c', '00b0048f']]`
  - `CONDITIONAL_JUMP` [`00b0048c`](#insn-00b0048c) → [`00b004f8`](#insn-00b004f8)
  - `FALL_THROUGH` [`00b0048c`](#insn-00b0048c) → [`00b00490`](#insn-00b00490)
- ブロック [`00b00490`](#insn-00b00490) 範囲 `[['00b00490', '00b00497']]`
  - `CONDITIONAL_JUMP` [`00b00494`](#insn-00b00494) → [`00b0047c`](#insn-00b0047c)
  - `FALL_THROUGH` [`00b00494`](#insn-00b00494) → [`00b00498`](#insn-00b00498)
- ブロック [`00b00498`](#insn-00b00498) 範囲 `[['00b00498', '00b0049b']]`
  - `FALL_THROUGH` [`00b00498`](#insn-00b00498) → [`00b0049c`](#insn-00b0049c)
- ブロック [`00b0049c`](#insn-00b0049c) 範囲 `[['00b0049c', '00b004db']]`
  - `CONDITIONAL_JUMP` [`00b004d8`](#insn-00b004d8) → [`00b004e4`](#insn-00b004e4)
  - `FALL_THROUGH` [`00b004d8`](#insn-00b004d8) → [`00b004dc`](#insn-00b004dc)
- ブロック [`00b004dc`](#insn-00b004dc) 範囲 `[['00b004dc', '00b004e3']]`
  - `FALL_THROUGH` [`00b004e0`](#insn-00b004e0) → [`00b004e4`](#insn-00b004e4)
- ブロック [`00b004e4`](#insn-00b004e4) 範囲 `[['00b004e4', '00b004f7']]`
  - `FALL_THROUGH` [`00b004f4`](#insn-00b004f4) → [`00b004f8`](#insn-00b004f8)
- ブロック [`00b004f8`](#insn-00b004f8) 範囲 `[['00b004f8', '00b00523']]`
  - `CONDITIONAL_JUMP` [`00b00520`](#insn-00b00520) → [`00b0053c`](#insn-00b0053c)
  - `FALL_THROUGH` [`00b00520`](#insn-00b00520) → [`00b00524`](#insn-00b00524)
- ブロック [`00b00524`](#insn-00b00524) 範囲 `[['00b00524', '00b0052f']]`
  - `UNCONDITIONAL_JUMP` [`00b0052c`](#insn-00b0052c) → [`00b0055c`](#insn-00b0055c)
- ブロック [`00b00530`](#insn-00b00530) 範囲 `[['00b00530', '00b0053b']]`
  - `CONDITIONAL_JUMP` [`00b00538`](#insn-00b00538) → [`00b0055c`](#insn-00b0055c)
  - `FALL_THROUGH` [`00b00538`](#insn-00b00538) → [`00b0053c`](#insn-00b0053c)
- ブロック [`00b0053c`](#insn-00b0053c) 範囲 `[['00b0053c', '00b0054b']]`
  - `CONDITIONAL_JUMP` [`00b00548`](#insn-00b00548) → [`00b00530`](#insn-00b00530)
  - `FALL_THROUGH` [`00b00548`](#insn-00b00548) → [`00b0054c`](#insn-00b0054c)
- ブロック [`00b0054c`](#insn-00b0054c) 範囲 `[['00b0054c', '00b0054f']]`
  - `CONDITIONAL_JUMP` [`00b0054c`](#insn-00b0054c) → [`00b005b8`](#insn-00b005b8)
  - `FALL_THROUGH` [`00b0054c`](#insn-00b0054c) → [`00b00550`](#insn-00b00550)
- ブロック [`00b00550`](#insn-00b00550) 範囲 `[['00b00550', '00b00557']]`
  - `CONDITIONAL_JUMP` [`00b00554`](#insn-00b00554) → [`00b0053c`](#insn-00b0053c)
  - `FALL_THROUGH` [`00b00554`](#insn-00b00554) → [`00b00558`](#insn-00b00558)
- ブロック [`00b00558`](#insn-00b00558) 範囲 `[['00b00558', '00b0055b']]`
  - `FALL_THROUGH` [`00b00558`](#insn-00b00558) → [`00b0055c`](#insn-00b0055c)
- ブロック [`00b0055c`](#insn-00b0055c) 範囲 `[['00b0055c', '00b0059b']]`
  - `CONDITIONAL_JUMP` [`00b00598`](#insn-00b00598) → [`00b005a4`](#insn-00b005a4)
  - `FALL_THROUGH` [`00b00598`](#insn-00b00598) → [`00b0059c`](#insn-00b0059c)
- ブロック [`00b0059c`](#insn-00b0059c) 範囲 `[['00b0059c', '00b005a3']]`
  - `FALL_THROUGH` [`00b005a0`](#insn-00b005a0) → [`00b005a4`](#insn-00b005a4)
- ブロック [`00b005a4`](#insn-00b005a4) 範囲 `[['00b005a4', '00b005b7']]`
  - `FALL_THROUGH` [`00b005b4`](#insn-00b005b4) → [`00b005b8`](#insn-00b005b8)
- ブロック [`00b005b8`](#insn-00b005b8) 範囲 `[['00b005b8', '00b005bf']]`
  - `FALL_THROUGH` [`00b005bc`](#insn-00b005bc) → [`00b005c0`](#insn-00b005c0)
- ブロック [`00b005c0`](#insn-00b005c0) 範囲 `[['00b005c0', '00b005db']]`
  - `UNCONDITIONAL_JUMP` [`00b005d8`](#insn-00b005d8) → [`00afff64`](#insn-00afff64)
- ブロック [`00b005dc`](#insn-00b005dc) 範囲 `[['00b005dc', '00b005df']]`

## 命令位置別の参照

- [`00affe00`](#insn-00affe00) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe04`](#insn-00affe04) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe08`](#insn-00affe08) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe0c`](#insn-00affe0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe10`](#insn-00affe10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe14`](#insn-00affe14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe30`](#insn-00affe30) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe34`](#insn-00affe34) → [`00b03a40`](../00b03/00b03a40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b03a40` · 推定シンボル `None` · 推定型 `None`
- [`00affe38`](#insn-00affe38) → [`00afff60`](#insn-00afff60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe3c`](#insn-00affe3c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00affe4c`](#insn-00affe4c) → [`009e2328`](../009e2/009e2328.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e2328` · 推定シンボル `None` · 推定型 `None`
- [`00affe50`](#insn-00affe50) → [`00affe94`](#insn-00affe94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe54`](#insn-00affe54) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00affe70`](#insn-00affe70) → [`009e5210`](../009e5/009e5210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e5210` · 推定シンボル `None` · 推定型 `None`
- [`00affe74`](#insn-00affe74) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe78`](#insn-00affe78) → [`00afff60`](#insn-00afff60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe7c`](#insn-00affe7c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe84`](#insn-00affe84) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe88`](#insn-00affe88) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00affe90`](#insn-00affe90) → [`00afff64`](#insn-00afff64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affe9c`](#insn-00affe9c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00affea4`](#insn-00affea4) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00affea8`](#insn-00affea8) → [`00affec4`](#insn-00affec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affeb4`](#insn-00affeb4) → [`00affee4`](#insn-00affee4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affec0`](#insn-00affec0) → [`00affee4`](#insn-00affee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affed0`](#insn-00affed0) → [`00affeb8`](#insn-00affeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affed4`](#insn-00affed4) → [`00afff40`](#insn-00afff40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affedc`](#insn-00affedc) → [`00affec4`](#insn-00affec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affeec`](#insn-00affeec) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00afff04`](#insn-00afff04) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00afff14`](#insn-00afff14) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff18`](#insn-00afff18) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff20`](#insn-00afff20) → [`00afff2c`](#insn-00afff2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff24`](#insn-00afff24) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff28`](#insn-00afff28) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff2c`](#insn-00afff2c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff30`](#insn-00afff30) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00afff34`](#insn-00afff34) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff3c`](#insn-00afff3c) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afff50`](#insn-00afff50) → [`00afff94`](#insn-00afff94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff5c`](#insn-00afff5c) → [`00affe9c`](#insn-00affe9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff68`](#insn-00afff68) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff70`](#insn-00afff70) → [`00b005dc`](#insn-00b005dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff74`](#insn-00afff74) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff78`](#insn-00afff78) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff7c`](#insn-00afff7c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff80`](#insn-00afff80) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff84`](#insn-00afff84) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff88`](#insn-00afff88) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff94`](#insn-00afff94) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afff9c`](#insn-00afff9c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00afffa0`](#insn-00afffa0) → [`00afffbc`](#insn-00afffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffac`](#insn-00afffac) → [`00afffdc`](#insn-00afffdc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffb8`](#insn-00afffb8) → [`00afffdc`](#insn-00afffdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffc8`](#insn-00afffc8) → [`00afffb0`](#insn-00afffb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffcc`](#insn-00afffcc) → [`00b00038`](#insn-00b00038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffd4`](#insn-00afffd4) → [`00afffbc`](#insn-00afffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afffe4`](#insn-00afffe4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00affffc`](#insn-00affffc) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b0000c`](#insn-00b0000c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00010`](#insn-00b00010) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00018`](#insn-00b00018) → [`00b00024`](#insn-00b00024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0001c`](#insn-00b0001c) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00020`](#insn-00b00020) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00024`](#insn-00b00024) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00028`](#insn-00b00028) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b0002c`](#insn-00b0002c) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00034`](#insn-00b00034) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00044`](#insn-00b00044) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b00050`](#insn-00b00050) → [`00b00104`](#insn-00b00104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00054`](#insn-00b00054) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00058`](#insn-00b00058) → [`00b00074`](#insn-00b00074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00064`](#insn-00b00064) → [`00b00094`](#insn-00b00094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00070`](#insn-00b00070) → [`00b00094`](#insn-00b00094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00080`](#insn-00b00080) → [`00b00068`](#insn-00b00068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00084`](#insn-00b00084) → [`00b000f0`](#insn-00b000f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0008c`](#insn-00b0008c) → [`00b00074`](#insn-00b00074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0009c`](#insn-00b0009c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b000b4`](#insn-00b000b4) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b000c4`](#insn-00b000c4) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000c8`](#insn-00b000c8) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000d0`](#insn-00b000d0) → [`00b000dc`](#insn-00b000dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b000d4`](#insn-00b000d4) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000d8`](#insn-00b000d8) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000dc`](#insn-00b000dc) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000e0`](#insn-00b000e0) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b000e4`](#insn-00b000e4) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b000ec`](#insn-00b000ec) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00100`](#insn-00b00100) → [`00afff64`](#insn-00afff64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00104`](#insn-00b00104) → `0023d250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00108`](#insn-00b00108) → [`00b00124`](#insn-00b00124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00114`](#insn-00b00114) → [`00b00144`](#insn-00b00144) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00120`](#insn-00b00120) → [`00b00144`](#insn-00b00144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00130`](#insn-00b00130) → [`00b00118`](#insn-00b00118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00134`](#insn-00b00134) → [`00b001a0`](#insn-00b001a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0013c`](#insn-00b0013c) → [`00b00124`](#insn-00b00124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0014c`](#insn-00b0014c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b00170`](#insn-00b00170) → `0023d250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00174`](#insn-00b00174) → `0023d248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00180`](#insn-00b00180) → [`00b0018c`](#insn-00b0018c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00184`](#insn-00b00184) → `0023d248`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00188`](#insn-00b00188) → `0023d250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0018c`](#insn-00b0018c) → `0023d250`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00190`](#insn-00b00190) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b00194`](#insn-00b00194) → `0023d258`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0019c`](#insn-00b0019c) → `0023d258`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b001a0`](#insn-00b001a0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b001a8`](#insn-00b001a8) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b001ac`](#insn-00b001ac) → [`00b001c8`](#insn-00b001c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001b8`](#insn-00b001b8) → [`00b001e8`](#insn-00b001e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001c4`](#insn-00b001c4) → [`00b001e8`](#insn-00b001e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001d4`](#insn-00b001d4) → [`00b001bc`](#insn-00b001bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001d8`](#insn-00b001d8) → [`00b00244`](#insn-00b00244) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001e0`](#insn-00b001e0) → [`00b001c8`](#insn-00b001c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b001f0`](#insn-00b001f0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b00208`](#insn-00b00208) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b00218`](#insn-00b00218) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0021c`](#insn-00b0021c) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00224`](#insn-00b00224) → [`00b00230`](#insn-00b00230) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00228`](#insn-00b00228) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0022c`](#insn-00b0022c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00230`](#insn-00b00230) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00234`](#insn-00b00234) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b00238`](#insn-00b00238) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00240`](#insn-00b00240) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00258`](#insn-00b00258) → [`00b00270`](#insn-00b00270) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00260`](#insn-00b00260) → [`00b00294`](#insn-00b00294) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0026c`](#insn-00b0026c) → [`00b00294`](#insn-00b00294) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0027c`](#insn-00b0027c) → [`00b00264`](#insn-00b00264) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00284`](#insn-00b00284) → [`00b002e0`](#insn-00b002e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0028c`](#insn-00b0028c) → [`00b00270`](#insn-00b00270) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0029c`](#insn-00b0029c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b002c0`](#insn-00b002c0) → [`00b002cc`](#insn-00b002cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b002d0`](#insn-00b002d0) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b002e4`](#insn-00b002e4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b002ec`](#insn-00b002ec) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b002f0`](#insn-00b002f0) → [`00b0030c`](#insn-00b0030c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b002fc`](#insn-00b002fc) → [`00b0032c`](#insn-00b0032c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00308`](#insn-00b00308) → [`00b0032c`](#insn-00b0032c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00318`](#insn-00b00318) → [`00b00300`](#insn-00b00300) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0031c`](#insn-00b0031c) → [`00b00388`](#insn-00b00388) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00324`](#insn-00b00324) → [`00b0030c`](#insn-00b0030c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00334`](#insn-00b00334) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b0034c`](#insn-00b0034c) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b0035c`](#insn-00b0035c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00360`](#insn-00b00360) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00368`](#insn-00b00368) → [`00b00374`](#insn-00b00374) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0036c`](#insn-00b0036c) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00370`](#insn-00b00370) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00374`](#insn-00b00374) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00378`](#insn-00b00378) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b0037c`](#insn-00b0037c) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00384`](#insn-00b00384) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0039c`](#insn-00b0039c) → `Stack[-0x8c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003a0`](#insn-00b003a0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b003a8`](#insn-00b003a8) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b003ac`](#insn-00b003ac) → [`00b003c8`](#insn-00b003c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003b8`](#insn-00b003b8) → [`00b003e8`](#insn-00b003e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003c4`](#insn-00b003c4) → [`00b003e8`](#insn-00b003e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003d4`](#insn-00b003d4) → [`00b003bc`](#insn-00b003bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003d8`](#insn-00b003d8) → [`00b00444`](#insn-00b00444) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003e0`](#insn-00b003e0) → [`00b003c8`](#insn-00b003c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b003f0`](#insn-00b003f0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b00408`](#insn-00b00408) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b00418`](#insn-00b00418) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0041c`](#insn-00b0041c) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00424`](#insn-00b00424) → [`00b00430`](#insn-00b00430) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00428`](#insn-00b00428) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b0042c`](#insn-00b0042c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00430`](#insn-00b00430) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00434`](#insn-00b00434) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b00438`](#insn-00b00438) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00440`](#insn-00b00440) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00454`](#insn-00b00454) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b0045c`](#insn-00b0045c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00460`](#insn-00b00460) → [`00b0047c`](#insn-00b0047c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0046c`](#insn-00b0046c) → [`00b0049c`](#insn-00b0049c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00478`](#insn-00b00478) → [`00b0049c`](#insn-00b0049c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00488`](#insn-00b00488) → [`00b00470`](#insn-00b00470) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0048c`](#insn-00b0048c) → [`00b004f8`](#insn-00b004f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00494`](#insn-00b00494) → [`00b0047c`](#insn-00b0047c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b004a4`](#insn-00b004a4) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b004bc`](#insn-00b004bc) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b004cc`](#insn-00b004cc) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004d0`](#insn-00b004d0) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004d8`](#insn-00b004d8) → [`00b004e4`](#insn-00b004e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b004dc`](#insn-00b004dc) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004e0`](#insn-00b004e0) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004e4`](#insn-00b004e4) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004e8`](#insn-00b004e8) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b004ec`](#insn-00b004ec) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b004f4`](#insn-00b004f4) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00514`](#insn-00b00514) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00b0051c`](#insn-00b0051c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00520`](#insn-00b00520) → [`00b0053c`](#insn-00b0053c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0052c`](#insn-00b0052c) → [`00b0055c`](#insn-00b0055c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00538`](#insn-00b00538) → [`00b0055c`](#insn-00b0055c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00548`](#insn-00b00548) → [`00b00530`](#insn-00b00530) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0054c`](#insn-00b0054c) → [`00b005b8`](#insn-00b005b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00554`](#insn-00b00554) → [`00b0053c`](#insn-00b0053c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b00564`](#insn-00b00564) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b0057c`](#insn-00b0057c) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b0058c`](#insn-00b0058c) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00590`](#insn-00b00590) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b00598`](#insn-00b00598) → [`00b005a4`](#insn-00b005a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0059c`](#insn-00b0059c) → `0023d230`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b005a0`](#insn-00b005a0) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b005a4`](#insn-00b005a4) → `0023d238`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b005a8`](#insn-00b005a8) → [`0043bf14`](../0043b/0043bf14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bf14` · 推定シンボル `None` · 推定型 `None`
- [`00b005ac`](#insn-00b005ac) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b005b4`](#insn-00b005b4) → `0023d240`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Rela[1815]`
- [`00b005bc`](#insn-00b005bc) → `Stack[-0x8c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b005d8`](#insn-00b005d8) → [`00afff64`](#insn-00afff64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b005dc`](#insn-00b005dc) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affe00`](#insn-00affe00)

~~~json
{
  "source": "00affe00",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe04`](#insn-00affe04)

~~~json
{
  "source": "00affe04",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe08`](#insn-00affe08)

~~~json
{
  "source": "00affe08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe0c`](#insn-00affe0c)

~~~json
{
  "source": "00affe0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe10`](#insn-00affe10)

~~~json
{
  "source": "00affe10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe14`](#insn-00affe14)

~~~json
{
  "source": "00affe14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe30`](#insn-00affe30)

~~~json
{
  "source": "00affe30",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe34`](#insn-00affe34)

~~~json
{
  "source": "00affe34",
  "target": "00b03a40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe38`](#insn-00affe38)

~~~json
{
  "source": "00affe38",
  "target": "00afff60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe3c`](#insn-00affe3c)

~~~json
{
  "source": "00affe3c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe4c`](#insn-00affe4c)

~~~json
{
  "source": "00affe4c",
  "target": "009e2328",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe50`](#insn-00affe50)

~~~json
{
  "source": "00affe50",
  "target": "00affe94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe54`](#insn-00affe54)

~~~json
{
  "source": "00affe54",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe70`](#insn-00affe70)

~~~json
{
  "source": "00affe70",
  "target": "009e5210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe74`](#insn-00affe74)

~~~json
{
  "source": "00affe74",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe78`](#insn-00affe78)

~~~json
{
  "source": "00affe78",
  "target": "00afff60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe7c`](#insn-00affe7c)

~~~json
{
  "source": "00affe7c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe84`](#insn-00affe84)

~~~json
{
  "source": "00affe84",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe88`](#insn-00affe88)

~~~json
{
  "source": "00affe88",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affe90`](#insn-00affe90)

~~~json
{
  "source": "00affe90",
  "target": "00afff64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affe9c`](#insn-00affe9c)

~~~json
{
  "source": "00affe9c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affea4`](#insn-00affea4)

~~~json
{
  "source": "00affea4",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00affea8`](#insn-00affea8)

~~~json
{
  "source": "00affea8",
  "target": "00affec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affeb4`](#insn-00affeb4)

~~~json
{
  "source": "00affeb4",
  "target": "00affee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affec0`](#insn-00affec0)

~~~json
{
  "source": "00affec0",
  "target": "00affee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affed0`](#insn-00affed0)

~~~json
{
  "source": "00affed0",
  "target": "00affeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affed4`](#insn-00affed4)

~~~json
{
  "source": "00affed4",
  "target": "00afff40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affedc`](#insn-00affedc)

~~~json
{
  "source": "00affedc",
  "target": "00affec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affeec`](#insn-00affeec)

~~~json
{
  "source": "00affeec",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afff04`](#insn-00afff04)

~~~json
{
  "source": "00afff04",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afff14`](#insn-00afff14)

~~~json
{
  "source": "00afff14",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff18`](#insn-00afff18)

~~~json
{
  "source": "00afff18",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff20`](#insn-00afff20)

~~~json
{
  "source": "00afff20",
  "target": "00afff2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff24`](#insn-00afff24)

~~~json
{
  "source": "00afff24",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff28`](#insn-00afff28)

~~~json
{
  "source": "00afff28",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff2c`](#insn-00afff2c)

~~~json
{
  "source": "00afff2c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff30`](#insn-00afff30)

~~~json
{
  "source": "00afff30",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afff34`](#insn-00afff34)

~~~json
{
  "source": "00afff34",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff3c`](#insn-00afff3c)

~~~json
{
  "source": "00afff3c",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afff50`](#insn-00afff50)

~~~json
{
  "source": "00afff50",
  "target": "00afff94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff5c`](#insn-00afff5c)

~~~json
{
  "source": "00afff5c",
  "target": "00affe9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff68`](#insn-00afff68)

~~~json
{
  "source": "00afff68",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff70`](#insn-00afff70)

~~~json
{
  "source": "00afff70",
  "target": "00b005dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff74`](#insn-00afff74)

~~~json
{
  "source": "00afff74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff78`](#insn-00afff78)

~~~json
{
  "source": "00afff78",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff7c`](#insn-00afff7c)

~~~json
{
  "source": "00afff7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff80`](#insn-00afff80)

~~~json
{
  "source": "00afff80",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff84`](#insn-00afff84)

~~~json
{
  "source": "00afff84",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff88`](#insn-00afff88)

~~~json
{
  "source": "00afff88",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff94`](#insn-00afff94)

~~~json
{
  "source": "00afff94",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afff9c`](#insn-00afff9c)

~~~json
{
  "source": "00afff9c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00afffa0`](#insn-00afffa0)

~~~json
{
  "source": "00afffa0",
  "target": "00afffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffac`](#insn-00afffac)

~~~json
{
  "source": "00afffac",
  "target": "00afffdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffb8`](#insn-00afffb8)

~~~json
{
  "source": "00afffb8",
  "target": "00afffdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffc8`](#insn-00afffc8)

~~~json
{
  "source": "00afffc8",
  "target": "00afffb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffcc`](#insn-00afffcc)

~~~json
{
  "source": "00afffcc",
  "target": "00b00038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffd4`](#insn-00afffd4)

~~~json
{
  "source": "00afffd4",
  "target": "00afffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afffe4`](#insn-00afffe4)

~~~json
{
  "source": "00afffe4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affffc`](#insn-00affffc)

~~~json
{
  "source": "00affffc",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0000c`](#insn-00b0000c)

~~~json
{
  "source": "00b0000c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00010`](#insn-00b00010)

~~~json
{
  "source": "00b00010",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00018`](#insn-00b00018)

~~~json
{
  "source": "00b00018",
  "target": "00b00024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0001c`](#insn-00b0001c)

~~~json
{
  "source": "00b0001c",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00020`](#insn-00b00020)

~~~json
{
  "source": "00b00020",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00024`](#insn-00b00024)

~~~json
{
  "source": "00b00024",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00028`](#insn-00b00028)

~~~json
{
  "source": "00b00028",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0002c`](#insn-00b0002c)

~~~json
{
  "source": "00b0002c",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00034`](#insn-00b00034)

~~~json
{
  "source": "00b00034",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00044`](#insn-00b00044)

~~~json
{
  "source": "00b00044",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00050`](#insn-00b00050)

~~~json
{
  "source": "00b00050",
  "target": "00b00104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00054`](#insn-00b00054)

~~~json
{
  "source": "00b00054",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00058`](#insn-00b00058)

~~~json
{
  "source": "00b00058",
  "target": "00b00074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00064`](#insn-00b00064)

~~~json
{
  "source": "00b00064",
  "target": "00b00094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00070`](#insn-00b00070)

~~~json
{
  "source": "00b00070",
  "target": "00b00094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00080`](#insn-00b00080)

~~~json
{
  "source": "00b00080",
  "target": "00b00068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00084`](#insn-00b00084)

~~~json
{
  "source": "00b00084",
  "target": "00b000f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0008c`](#insn-00b0008c)

~~~json
{
  "source": "00b0008c",
  "target": "00b00074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0009c`](#insn-00b0009c)

~~~json
{
  "source": "00b0009c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b000b4`](#insn-00b000b4)

~~~json
{
  "source": "00b000b4",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b000c4`](#insn-00b000c4)

~~~json
{
  "source": "00b000c4",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000c8`](#insn-00b000c8)

~~~json
{
  "source": "00b000c8",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000d0`](#insn-00b000d0)

~~~json
{
  "source": "00b000d0",
  "target": "00b000dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b000d4`](#insn-00b000d4)

~~~json
{
  "source": "00b000d4",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000d8`](#insn-00b000d8)

~~~json
{
  "source": "00b000d8",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000dc`](#insn-00b000dc)

~~~json
{
  "source": "00b000dc",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000e0`](#insn-00b000e0)

~~~json
{
  "source": "00b000e0",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b000e4`](#insn-00b000e4)

~~~json
{
  "source": "00b000e4",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b000ec`](#insn-00b000ec)

~~~json
{
  "source": "00b000ec",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00100`](#insn-00b00100)

~~~json
{
  "source": "00b00100",
  "target": "00afff64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00104`](#insn-00b00104)

~~~json
{
  "source": "00b00104",
  "target": "0023d250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6072,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00108`](#insn-00b00108)

~~~json
{
  "source": "00b00108",
  "target": "00b00124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00114`](#insn-00b00114)

~~~json
{
  "source": "00b00114",
  "target": "00b00144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00120`](#insn-00b00120)

~~~json
{
  "source": "00b00120",
  "target": "00b00144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00130`](#insn-00b00130)

~~~json
{
  "source": "00b00130",
  "target": "00b00118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00134`](#insn-00b00134)

~~~json
{
  "source": "00b00134",
  "target": "00b001a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0013c`](#insn-00b0013c)

~~~json
{
  "source": "00b0013c",
  "target": "00b00124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0014c`](#insn-00b0014c)

~~~json
{
  "source": "00b0014c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00170`](#insn-00b00170)

~~~json
{
  "source": "00b00170",
  "target": "0023d250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6072,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00174`](#insn-00b00174)

~~~json
{
  "source": "00b00174",
  "target": "0023d248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6064,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00180`](#insn-00b00180)

~~~json
{
  "source": "00b00180",
  "target": "00b0018c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00184`](#insn-00b00184)

~~~json
{
  "source": "00b00184",
  "target": "0023d248",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6064,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00188`](#insn-00b00188)

~~~json
{
  "source": "00b00188",
  "target": "0023d250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6072,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0018c`](#insn-00b0018c)

~~~json
{
  "source": "00b0018c",
  "target": "0023d250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6072,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00190`](#insn-00b00190)

~~~json
{
  "source": "00b00190",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00194`](#insn-00b00194)

~~~json
{
  "source": "00b00194",
  "target": "0023d258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6080,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0019c`](#insn-00b0019c)

~~~json
{
  "source": "00b0019c",
  "target": "0023d258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6080,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b001a0`](#insn-00b001a0)

~~~json
{
  "source": "00b001a0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b001a8`](#insn-00b001a8)

~~~json
{
  "source": "00b001a8",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b001ac`](#insn-00b001ac)

~~~json
{
  "source": "00b001ac",
  "target": "00b001c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001b8`](#insn-00b001b8)

~~~json
{
  "source": "00b001b8",
  "target": "00b001e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001c4`](#insn-00b001c4)

~~~json
{
  "source": "00b001c4",
  "target": "00b001e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001d4`](#insn-00b001d4)

~~~json
{
  "source": "00b001d4",
  "target": "00b001bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001d8`](#insn-00b001d8)

~~~json
{
  "source": "00b001d8",
  "target": "00b00244",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001e0`](#insn-00b001e0)

~~~json
{
  "source": "00b001e0",
  "target": "00b001c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b001f0`](#insn-00b001f0)

~~~json
{
  "source": "00b001f0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00208`](#insn-00b00208)

~~~json
{
  "source": "00b00208",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00218`](#insn-00b00218)

~~~json
{
  "source": "00b00218",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0021c`](#insn-00b0021c)

~~~json
{
  "source": "00b0021c",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00224`](#insn-00b00224)

~~~json
{
  "source": "00b00224",
  "target": "00b00230",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00228`](#insn-00b00228)

~~~json
{
  "source": "00b00228",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0022c`](#insn-00b0022c)

~~~json
{
  "source": "00b0022c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00230`](#insn-00b00230)

~~~json
{
  "source": "00b00230",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00234`](#insn-00b00234)

~~~json
{
  "source": "00b00234",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00238`](#insn-00b00238)

~~~json
{
  "source": "00b00238",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00240`](#insn-00b00240)

~~~json
{
  "source": "00b00240",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00258`](#insn-00b00258)

~~~json
{
  "source": "00b00258",
  "target": "00b00270",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00260`](#insn-00b00260)

~~~json
{
  "source": "00b00260",
  "target": "00b00294",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0026c`](#insn-00b0026c)

~~~json
{
  "source": "00b0026c",
  "target": "00b00294",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0027c`](#insn-00b0027c)

~~~json
{
  "source": "00b0027c",
  "target": "00b00264",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00284`](#insn-00b00284)

~~~json
{
  "source": "00b00284",
  "target": "00b002e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0028c`](#insn-00b0028c)

~~~json
{
  "source": "00b0028c",
  "target": "00b00270",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0029c`](#insn-00b0029c)

~~~json
{
  "source": "00b0029c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b002c0`](#insn-00b002c0)

~~~json
{
  "source": "00b002c0",
  "target": "00b002cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b002d0`](#insn-00b002d0)

~~~json
{
  "source": "00b002d0",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b002e4`](#insn-00b002e4)

~~~json
{
  "source": "00b002e4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b002ec`](#insn-00b002ec)

~~~json
{
  "source": "00b002ec",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b002f0`](#insn-00b002f0)

~~~json
{
  "source": "00b002f0",
  "target": "00b0030c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b002fc`](#insn-00b002fc)

~~~json
{
  "source": "00b002fc",
  "target": "00b0032c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00308`](#insn-00b00308)

~~~json
{
  "source": "00b00308",
  "target": "00b0032c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00318`](#insn-00b00318)

~~~json
{
  "source": "00b00318",
  "target": "00b00300",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0031c`](#insn-00b0031c)

~~~json
{
  "source": "00b0031c",
  "target": "00b00388",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00324`](#insn-00b00324)

~~~json
{
  "source": "00b00324",
  "target": "00b0030c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00334`](#insn-00b00334)

~~~json
{
  "source": "00b00334",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0034c`](#insn-00b0034c)

~~~json
{
  "source": "00b0034c",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0035c`](#insn-00b0035c)

~~~json
{
  "source": "00b0035c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00360`](#insn-00b00360)

~~~json
{
  "source": "00b00360",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00368`](#insn-00b00368)

~~~json
{
  "source": "00b00368",
  "target": "00b00374",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0036c`](#insn-00b0036c)

~~~json
{
  "source": "00b0036c",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00370`](#insn-00b00370)

~~~json
{
  "source": "00b00370",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00374`](#insn-00b00374)

~~~json
{
  "source": "00b00374",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00378`](#insn-00b00378)

~~~json
{
  "source": "00b00378",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0037c`](#insn-00b0037c)

~~~json
{
  "source": "00b0037c",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00384`](#insn-00b00384)

~~~json
{
  "source": "00b00384",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0039c`](#insn-00b0039c)

~~~json
{
  "source": "00b0039c",
  "target": "Stack[-0x8c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003a0`](#insn-00b003a0)

~~~json
{
  "source": "00b003a0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b003a8`](#insn-00b003a8)

~~~json
{
  "source": "00b003a8",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b003ac`](#insn-00b003ac)

~~~json
{
  "source": "00b003ac",
  "target": "00b003c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003b8`](#insn-00b003b8)

~~~json
{
  "source": "00b003b8",
  "target": "00b003e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003c4`](#insn-00b003c4)

~~~json
{
  "source": "00b003c4",
  "target": "00b003e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003d4`](#insn-00b003d4)

~~~json
{
  "source": "00b003d4",
  "target": "00b003bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003d8`](#insn-00b003d8)

~~~json
{
  "source": "00b003d8",
  "target": "00b00444",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003e0`](#insn-00b003e0)

~~~json
{
  "source": "00b003e0",
  "target": "00b003c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b003f0`](#insn-00b003f0)

~~~json
{
  "source": "00b003f0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00408`](#insn-00b00408)

~~~json
{
  "source": "00b00408",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00418`](#insn-00b00418)

~~~json
{
  "source": "00b00418",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0041c`](#insn-00b0041c)

~~~json
{
  "source": "00b0041c",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00424`](#insn-00b00424)

~~~json
{
  "source": "00b00424",
  "target": "00b00430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00428`](#insn-00b00428)

~~~json
{
  "source": "00b00428",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b0042c`](#insn-00b0042c)

~~~json
{
  "source": "00b0042c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00430`](#insn-00b00430)

~~~json
{
  "source": "00b00430",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00434`](#insn-00b00434)

~~~json
{
  "source": "00b00434",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b00438`](#insn-00b00438)

~~~json
{
  "source": "00b00438",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00440`](#insn-00b00440)

~~~json
{
  "source": "00b00440",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00454`](#insn-00b00454)

~~~json
{
  "source": "00b00454",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0045c`](#insn-00b0045c)

~~~json
{
  "source": "00b0045c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00460`](#insn-00b00460)

~~~json
{
  "source": "00b00460",
  "target": "00b0047c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0046c`](#insn-00b0046c)

~~~json
{
  "source": "00b0046c",
  "target": "00b0049c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00478`](#insn-00b00478)

~~~json
{
  "source": "00b00478",
  "target": "00b0049c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00488`](#insn-00b00488)

~~~json
{
  "source": "00b00488",
  "target": "00b00470",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0048c`](#insn-00b0048c)

~~~json
{
  "source": "00b0048c",
  "target": "00b004f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00494`](#insn-00b00494)

~~~json
{
  "source": "00b00494",
  "target": "00b0047c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b004a4`](#insn-00b004a4)

~~~json
{
  "source": "00b004a4",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b004bc`](#insn-00b004bc)

~~~json
{
  "source": "00b004bc",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b004cc`](#insn-00b004cc)

~~~json
{
  "source": "00b004cc",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004d0`](#insn-00b004d0)

~~~json
{
  "source": "00b004d0",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004d8`](#insn-00b004d8)

~~~json
{
  "source": "00b004d8",
  "target": "00b004e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b004dc`](#insn-00b004dc)

~~~json
{
  "source": "00b004dc",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004e0`](#insn-00b004e0)

~~~json
{
  "source": "00b004e0",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004e4`](#insn-00b004e4)

~~~json
{
  "source": "00b004e4",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004e8`](#insn-00b004e8)

~~~json
{
  "source": "00b004e8",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b004ec`](#insn-00b004ec)

~~~json
{
  "source": "00b004ec",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b004f4`](#insn-00b004f4)

~~~json
{
  "source": "00b004f4",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00514`](#insn-00b00514)

~~~json
{
  "source": "00b00514",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0051c`](#insn-00b0051c)

~~~json
{
  "source": "00b0051c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00520`](#insn-00b00520)

~~~json
{
  "source": "00b00520",
  "target": "00b0053c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0052c`](#insn-00b0052c)

~~~json
{
  "source": "00b0052c",
  "target": "00b0055c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00538`](#insn-00b00538)

~~~json
{
  "source": "00b00538",
  "target": "00b0055c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00548`](#insn-00b00548)

~~~json
{
  "source": "00b00548",
  "target": "00b00530",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0054c`](#insn-00b0054c)

~~~json
{
  "source": "00b0054c",
  "target": "00b005b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00554`](#insn-00b00554)

~~~json
{
  "source": "00b00554",
  "target": "00b0053c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b00564`](#insn-00b00564)

~~~json
{
  "source": "00b00564",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0057c`](#insn-00b0057c)

~~~json
{
  "source": "00b0057c",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0058c`](#insn-00b0058c)

~~~json
{
  "source": "00b0058c",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00590`](#insn-00b00590)

~~~json
{
  "source": "00b00590",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b00598`](#insn-00b00598)

~~~json
{
  "source": "00b00598",
  "target": "00b005a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0059c`](#insn-00b0059c)

~~~json
{
  "source": "00b0059c",
  "target": "0023d230",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6040,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b005a0`](#insn-00b005a0)

~~~json
{
  "source": "00b005a0",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b005a4`](#insn-00b005a4)

~~~json
{
  "source": "00b005a4",
  "target": "0023d238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6048,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b005a8`](#insn-00b005a8)

~~~json
{
  "source": "00b005a8",
  "target": "0043bf14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b005ac`](#insn-00b005ac)

~~~json
{
  "source": "00b005ac",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b005b4`](#insn-00b005b4)

~~~json
{
  "source": "00b005b4",
  "target": "0023d240",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0023ba98",
  "offset": 6056,
  "size": 43560,
  "datatype": "Elf64_Rela[1815]",
  "bytes": "00d2b900000000000204000001000000000000000000000008d2b90000000000",
  "capture_start": "0023ba98",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b005bc`](#insn-00b005bc)

~~~json
{
  "source": "00b005bc",
  "target": "Stack[-0x8c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b005d8`](#insn-00b005d8)

~~~json
{
  "source": "00b005d8",
  "target": "00afff64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b005dc`](#insn-00b005dc)

~~~json
{
  "source": "00b005dc",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
