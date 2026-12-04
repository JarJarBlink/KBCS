# 008babcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008ba864`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba864.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0051.md#compare-db3d62c4e81169429188d57380813332)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008babcc",
  "name": "FUN_008babcc",
  "size": 1228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6557889aafbb227113ea500cae2d95c58f4897dec7c62c0dc325cd2678011913",
  "source_text_sha256": "6557889aafbb227113ea500cae2d95c58f4897dec7c62c0dc325cd2678011913",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008babcc",
        "008bb097"
      ]
    ],
    "bytes_sha256": "a08a18e441e89e2225d1f890155335998743d44f9364053d8cf246ba6b1442c9",
    "instruction_count": 307,
    "instruction_bytes": 1228,
    "body_bytes": 1228,
    "indirect": 6,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

- [008bc8a8](../008bc/008bc8a8.md)

## 呼び出し先

- [0045a0e4](../0045a/0045a0e4.md)
- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [00852654](../00852/00852654.md)
- [0085c43c](../0085c/0085c43c.md)
- [0085c448](../0085c/0085c448.md)
- [008ba658](../008ba/008ba658.md)
- [009de1a8](../009de/009de1a8.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7876 bytes

~~~c

void FUN_008babcc(uint *param_1,ulong param_2)

{
  long lVar1;
  long *plVar2;
  void *__ptr;
  long lVar3;
  long lVar4;
  undefined8 uVar5;
  ulong uVar6;
  undefined1 uVar7;
  uint uVar8;
  ulong uVar9;
  long lVar10;
  void *pvVar11;
  void *pvVar12;
  undefined1 auVar13 [16];
  uint local_68;
  uint local_64;
  uint *local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  uVar8 = param_1[0x18];
  if (uVar8 == 2) {
    uVar8 = param_1[0x1b];
    param_1[0x1b] = uVar8 + 1;
    FUN_00852654();
    if (uVar8 + 1 < 5) goto LAB_008badb8;
    local_68 = param_1[0x2a];
    plVar2 = *(long **)(param_1 + 0x14);
    param_1[0x18] = 3;
    param_1[0x1b] = 0;
    local_64 = 6;
    if (plVar2 != (long *)0x0) {
      local_60 = param_1;
      (**(code **)(*plVar2 + 0x30))(plVar2,&local_60,&local_64,&local_68);
      local_68 = param_1[0x2a];
      plVar2 = *(long **)(param_1 + 0x14);
      local_64 = 5;
      if (plVar2 != (long *)0x0) {
        local_60 = param_1;
        (**(code **)(*plVar2 + 0x30))(plVar2,&local_60,&local_64,&local_68);
        lVar4 = *(long *)(param_1 + 6);
        for (lVar10 = *(long *)(param_1 + 8); lVar10 != lVar4; lVar10 = lVar10 + -0x28) {
          pvVar11 = *(void **)(lVar10 + -0x18);
          if (pvVar11 != (void *)0x0) {
            pvVar12 = *(void **)(lVar10 + -0x10);
            __ptr = pvVar11;
            if (pvVar12 != pvVar11) {
              do {
                plVar2 = *(long **)((long)pvVar12 + -8);
                if ((plVar2 != (long *)0x0) &&
                   (lVar3 = FUN_00c55020(0xffffffffffffffff,plVar2 + 1), lVar3 == 0)) {
                  (**(code **)(*plVar2 + 0x10))(plVar2);
                  _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar2);
                }
                pvVar12 = (void *)((long)pvVar12 + -0x28);
              } while (pvVar12 != pvVar11);
              __ptr = *(void **)(lVar10 + -0x18);
            }
            *(void **)(lVar10 + -0x10) = pvVar11;
            _ZdlPv(__ptr);
          }
        }
        *(long *)(param_1 + 8) = lVar4;
        goto LAB_008badb8;
      }
    }
LAB_008bb080:
    local_60 = param_1;
    if (*(long *)(lVar1 + 0x28) == local_58) {
                    /* WARNING: Subroutine does not return */
      FUN_0045a0e4();
    }
  }
  else {
    if (uVar8 == 1) {
      uVar8 = param_1[0x1b];
      param_1[0x1a] = param_1[0x1a] + 1;
      if ((int)uVar8 < 1) {
        if (((param_2 & 1) != 0) && (*param_1 < 4)) {
          lVar4 = FUN_00852654();
          if (*(char *)(lVar4 + 0x3575) == '\0') {
            *(undefined1 *)((long)param_1 + 0x8a) = 0;
            *(undefined2 *)(param_1 + 0x22) = 0;
LAB_008baef4:
            *(undefined1 *)((long)param_1 + 0x9d) = 0;
          }
          else {
            for (uVar9 = 0; *param_1 - 1 < 3 && uVar9 <= *param_1 - 1; uVar9 = uVar9 + 1) {
              auVar13 = FUN_008ba658(param_1,uVar9 & 0xffffffff);
              uVar5 = FUN_00852654();
              uVar6 = FUN_009de1a8(uVar5,auVar13._0_8_ & 0xffffffff,auVar13._0_8_ >> 0x20,
                                   auVar13._8_8_ & 0xffffffff,auVar13._8_8_ >> 0x20);
              if ((uVar6 & 1) == 0) {
                uVar7 = 0;
LAB_008bae64:
                *(undefined1 *)((long)param_1 + uVar9 + 0x88) = uVar7;
              }
              else if (((*(byte *)((long)param_1 + uVar9 + 0x88) & 1) == 0) &&
                      (*(char *)((long)param_1 + uVar9 + 0x97) != '\0')) {
                uVar5 = FUN_0047b064();
                FUN_0047d144(uVar5,10,0);
                uVar7 = 1;
                goto LAB_008bae64;
              }
            }
            if (((byte)param_1[3] >> 3 & 1) != 0) {
              auVar13 = FUN_008ba658(param_1,0xfffffffe);
              uVar5 = FUN_00852654();
              uVar9 = FUN_009de1a8(uVar5,auVar13._0_8_ & 0xffffffff,auVar13._0_8_ >> 0x20,
                                   auVar13._8_8_ & 0xffffffff,auVar13._8_8_ >> 0x20);
              if ((uVar9 & 1) == 0) goto LAB_008baef4;
              if ((*(byte *)((long)param_1 + 0x9d) & 1) == 0) {
                uVar5 = FUN_0047b064();
                FUN_0047d144(uVar5,10,0);
                *(undefined1 *)((long)param_1 + 0x9d) = 1;
              }
            }
          }
          FUN_00852654();
          uVar9 = FUN_0085c43c();
          if ((uVar9 & 1) == 0) {
            if (param_1[0x2b] != 0xfffffffd) {
              FUN_00852654();
              uVar9 = FUN_0085c448();
              if ((uVar9 & 1) != 0) goto LAB_008baf04;
            }
          }
          else {
LAB_008baf04:
            if (param_1[0x2b] == 0xfffffffd) {
LAB_008baf44:
              param_1[0x2a] = 0xffffffff;
              for (uVar8 = 0; *param_1 - 1 < 3 && uVar8 < *param_1; uVar8 = uVar8 + 1) {
                auVar13 = FUN_008ba658(param_1,uVar8);
                uVar5 = FUN_00852654();
                uVar9 = FUN_009de1a8(uVar5,auVar13._0_8_ & 0xffffffff,auVar13._0_8_ >> 0x20,
                                     auVar13._8_8_ & 0xffffffff,auVar13._8_8_ >> 0x20);
                if ((uVar9 & 1) != 0) {
                  param_1[0x2a] = uVar8;
                  param_1[0x1b] = param_1[0x1b] + 1;
                  break;
                }
              }
              if (((byte)param_1[3] >> 3 & 1) != 0) {
                auVar13 = FUN_008ba658(param_1,0xfffffffe);
                uVar5 = FUN_00852654();
                uVar9 = FUN_009de1a8(uVar5,auVar13._0_8_ & 0xffffffff,auVar13._0_8_ >> 0x20,
                                     auVar13._8_8_ & 0xffffffff,auVar13._8_8_ >> 0x20);
                if ((uVar9 & 1) != 0) {
                  param_1[0x2a] = 0xfffffffe;
                  goto LAB_008bafec;
                }
              }
            }
            else {
              FUN_00852654();
              uVar9 = FUN_0085c448();
              if ((uVar9 & 1) == 0) goto LAB_008baf44;
              param_1[0x2a] = param_1[0x2b];
LAB_008bafec:
              param_1[0x1b] = param_1[0x1b] + 1;
            }
            local_68 = param_1[0x2a];
            if ((int)local_68 < 0) {
              local_64 = 2;
            }
            else if (*(char *)((long)param_1 + (ulong)local_68 + 0x8e) == '\0') {
              local_64 = 3;
            }
            else {
              local_64 = 2;
              if (*(char *)((long)param_1 + (ulong)local_68 + 0x8b) == '\0') {
                local_64 = 3;
              }
            }
            plVar2 = *(long **)(param_1 + 0x14);
            if (plVar2 == (long *)0x0) goto LAB_008bb080;
            local_60 = param_1;
            (**(code **)(*plVar2 + 0x30))(plVar2,&local_60,&local_64,&local_68);
          }
          if ((param_1[0x18] == 1) && (plVar2 = *(long **)(param_1 + 0x34), plVar2 != (long *)0x0))
          {
            local_60 = param_1;
            (**(code **)(*plVar2 + 0x30))(plVar2,&local_60);
          }
        }
      }
      else {
        param_1[0x1b] = uVar8 + 1;
        FUN_00852654();
        if (3 < uVar8) {
          local_68 = param_1[0x2a];
          plVar2 = *(long **)(param_1 + 0x14);
          param_1[0x1b] = 0;
          local_64 = 6;
          goto LAB_008bad90;
        }
      }
    }
    else if (uVar8 == 0) {
      uVar8 = param_1[0x19];
      if (3 < uVar8) {
        plVar2 = *(long **)(param_1 + 0x14);
        param_1[0x18] = 1;
      }
      else {
        plVar2 = *(long **)(param_1 + 0x14);
        param_1[0x19] = uVar8 + 1;
      }
      local_64 = (uint)(3 < uVar8);
      local_68 = 0xffffffff;
LAB_008bad90:
      if (plVar2 == (long *)0x0) goto LAB_008bb080;
      local_60 = param_1;
      (**(code **)(*plVar2 + 0x30))(plVar2,&local_60,&local_64,&local_68);
    }
LAB_008badb8:
    if (*(long *)(lVar1 + 0x28) == local_58) {
      return;
    }
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008babcc"></a> `008babcc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-008babd0"></a> `008babd0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008babd4"></a> `008babd4` | `f9 1b 00 f9` | str x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008babd8"></a> `008babd8` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008babdc"></a> `008babdc` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008babe0"></a> `008babe0` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008babe4"></a> `008babe4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-008babe8"></a> `008babe8` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008babec"></a> `008babec` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008babf0"></a> `008babf0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-008babf4"></a> `008babf4` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008babf8"></a> `008babf8` | `08 60 40 b9` | ldr w8,[x0, #0x60] | `FALL_THROUGH`
<a id="insn-008babfc"></a> `008babfc` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-008bac00"></a> `008bac00` | `c0 03 00 54` | b.eq 0x008bac78 | `CONDITIONAL_JUMP`
<a id="insn-008bac04"></a> `008bac04` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bac08"></a> `008bac08` | `60 01 00 54` | b.eq 0x008bac34 | `CONDITIONAL_JUMP`
<a id="insn-008bac0c"></a> `008bac0c` | `68 0d 00 35` | cbnz w8,0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bac10"></a> `008bac10` | `68 66 40 b9` | ldr w8,[x19, #0x64] | `FALL_THROUGH`
<a id="insn-008bac14"></a> `008bac14` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-008bac18"></a> `008bac18` | `08 0b 00 54` | b.hi 0x008bad78 | `CONDITIONAL_JUMP`
<a id="insn-008bac1c"></a> `008bac1c` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bac20"></a> `008bac20` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bac24"></a> `008bac24` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bac28"></a> `008bac28` | `68 66 00 b9` | str w8,[x19, #0x64] | `FALL_THROUGH`
<a id="insn-008bac2c"></a> `008bac2c` | `ff 0f 00 b9` | str wzr,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-008bac30"></a> `008bac30` | `57 00 00 14` | b 0x008bad8c | `UNCONDITIONAL_JUMP`
<a id="insn-008bac34"></a> `008bac34` | `68 52 4d 29` | ldp w8,w20,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-008bac38"></a> `008bac38` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bac3c"></a> `008bac3c` | `9f 06 00 71` | cmp w20,#0x1 | `FALL_THROUGH`
<a id="insn-008bac40"></a> `008bac40` | `68 6a 00 b9` | str w8,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-008bac44"></a> `008bac44` | `0b 0d 00 54` | b.lt 0x008bade4 | `CONDITIONAL_JUMP`
<a id="insn-008bac48"></a> `008bac48` | `88 06 00 11` | add w8,w20,#0x1 | `FALL_THROUGH`
<a id="insn-008bac4c"></a> `008bac4c` | `68 6e 00 b9` | str w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bac50"></a> `008bac50` | `81 5e fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008bac54"></a> `008bac54` | `9f 12 00 71` | cmp w20,#0x4 | `FALL_THROUGH`
<a id="insn-008bac58"></a> `008bac58` | `03 0b 00 54` | b.cc 0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bac5c"></a> `008bac5c` | `68 aa 40 b9` | ldr w8,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008bac60"></a> `008bac60` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-008bac64"></a> `008bac64` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bac68"></a> `008bac68` | `7f 6e 00 b9` | str wzr,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bac6c"></a> `008bac6c` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bac70"></a> `008bac70` | `e9 0f 00 b9` | str w9,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-008bac74"></a> `008bac74` | `47 00 00 14` | b 0x008bad90 | `UNCONDITIONAL_JUMP`
<a id="insn-008bac78"></a> `008bac78` | `68 6e 40 b9` | ldr w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bac7c"></a> `008bac7c` | `14 05 00 11` | add w20,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bac80"></a> `008bac80` | `74 6e 00 b9` | str w20,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bac84"></a> `008bac84` | `74 5e fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008bac88"></a> `008bac88` | `9f 16 00 71` | cmp w20,#0x5 | `FALL_THROUGH`
<a id="insn-008bac8c"></a> `008bac8c` | `63 09 00 54` | b.cc 0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bac90"></a> `008bac90` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-008bac94"></a> `008bac94` | `69 aa 40 b9` | ldr w9,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008bac98"></a> `008bac98` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bac9c"></a> `008bac9c` | `68 62 00 b9` | str w8,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-008baca0"></a> `008baca0` | `c8 00 80 52` | mov w8,#0x6 | `FALL_THROUGH`
<a id="insn-008baca4"></a> `008baca4` | `7f 6e 00 b9` | str wzr,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008baca8"></a> `008baca8` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bacac"></a> `008bacac` | `e9 23 01 29` | stp w9,w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008bacb0"></a> `008bacb0` | `80 1e 00 b4` | cbz x0,0x008bb080 | `CONDITIONAL_JUMP`
<a id="insn-008bacb4"></a> `008bacb4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-008bacb8"></a> `008bacb8` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008bacbc"></a> `008bacbc` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-008bacc0"></a> `008bacc0` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008bacc4"></a> `008bacc4` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-008bacc8"></a> `008bacc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008baccc"></a> `008baccc` | `68 aa 40 b9` | ldr w8,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008bacd0"></a> `008bacd0` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bacd4"></a> `008bacd4` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-008bacd8"></a> `008bacd8` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bacdc"></a> `008bacdc` | `e8 27 01 29` | stp w8,w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008bace0"></a> `008bace0` | `00 1d 00 b4` | cbz x0,0x008bb080 | `CONDITIONAL_JUMP`
<a id="insn-008bace4"></a> `008bace4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-008bace8"></a> `008bace8` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008bacec"></a> `008bacec` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-008bacf0"></a> `008bacf0` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008bacf4"></a> `008bacf4` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-008bacf8"></a> `008bacf8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bacfc"></a> `008bacfc` | `75 da 41 a9` | ldp x21,x22,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-008bad00"></a> `008bad00` | `05 00 00 14` | b 0x008bad14 | `UNCONDITIONAL_JUMP`
<a id="insn-008bad04"></a> `008bad04` | `c0 82 5e f8` | ldur x0,[x22, #-0x18] | `FALL_THROUGH`
<a id="insn-008bad08"></a> `008bad08` | `d8 02 1f f8` | stur x24,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-008bad0c"></a> `008bad0c` | `35 79 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008bad10"></a> `008bad10` | `d6 a2 00 d1` | sub x22,x22,#0x28 | `FALL_THROUGH`
<a id="insn-008bad14"></a> `008bad14` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-008bad18"></a> `008bad18` | `e0 04 00 54` | b.eq 0x008badb4 | `CONDITIONAL_JUMP`
<a id="insn-008bad1c"></a> `008bad1c` | `d8 82 5e f8` | ldur x24,[x22, #-0x18] | `FALL_THROUGH`
<a id="insn-008bad20"></a> `008bad20` | `98 ff ff b4` | cbz x24,0x008bad10 | `CONDITIONAL_JUMP`
<a id="insn-008bad24"></a> `008bad24` | `d9 02 5f f8` | ldur x25,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-008bad28"></a> `008bad28` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008bad2c"></a> `008bad2c` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-008bad30"></a> `008bad30` | `a1 00 00 54` | b.ne 0x008bad44 | `CONDITIONAL_JUMP`
<a id="insn-008bad34"></a> `008bad34` | `f5 ff ff 17` | b 0x008bad08 | `UNCONDITIONAL_JUMP`
<a id="insn-008bad38"></a> `008bad38` | `39 a3 00 d1` | sub x25,x25,#0x28 | `FALL_THROUGH`
<a id="insn-008bad3c"></a> `008bad3c` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-008bad40"></a> `008bad40` | `20 fe ff 54` | b.eq 0x008bad04 | `CONDITIONAL_JUMP`
<a id="insn-008bad44"></a> `008bad44` | `34 83 5f f8` | ldur x20,[x25, #-0x8] | `FALL_THROUGH`
<a id="insn-008bad48"></a> `008bad48` | `94 ff ff b4` | cbz x20,0x008bad38 | `CONDITIONAL_JUMP`
<a id="insn-008bad4c"></a> `008bad4c` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-008bad50"></a> `008bad50` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008bad54"></a> `008bad54` | `b3 68 0e 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-008bad58"></a> `008bad58` | `00 ff ff b5` | cbnz x0,0x008bad38 | `CONDITIONAL_JUMP`
<a id="insn-008bad5c"></a> `008bad5c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-008bad60"></a> `008bad60` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008bad64"></a> `008bad64` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008bad68"></a> `008bad68` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bad6c"></a> `008bad6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008bad70"></a> `008bad70` | `10 79 0e 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-008bad74"></a> `008bad74` | `f1 ff ff 17` | b 0x008bad38 | `UNCONDITIONAL_JUMP`
<a id="insn-008bad78"></a> `008bad78` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bad7c"></a> `008bad7c` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bad80"></a> `008bad80` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bad84"></a> `008bad84` | `68 62 00 b9` | str w8,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-008bad88"></a> `008bad88` | `e8 0f 00 b9` | str w8,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-008bad8c"></a> `008bad8c` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-008bad90"></a> `008bad90` | `e8 0b 00 b9` | str w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008bad94"></a> `008bad94` | `60 17 00 b4` | cbz x0,0x008bb080 | `CONDITIONAL_JUMP`
<a id="insn-008bad98"></a> `008bad98` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-008bad9c"></a> `008bad9c` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008bada0"></a> `008bada0` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-008bada4"></a> `008bada4` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008bada8"></a> `008bada8` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-008badac"></a> `008badac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008badb0"></a> `008badb0` | `02 00 00 14` | b 0x008badb8 | `UNCONDITIONAL_JUMP`
<a id="insn-008badb4"></a> `008badb4` | `75 12 00 f9` | str x21,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-008badb8"></a> `008badb8` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-008badbc"></a> `008badbc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008badc0"></a> `008badc0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008badc4"></a> `008badc4` | `81 16 00 54` | b.ne 0x008bb094 | `CONDITIONAL_JUMP`
<a id="insn-008badc8"></a> `008badc8` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008badcc"></a> `008badcc` | `f9 1b 40 f9` | ldr x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008badd0"></a> `008badd0` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008badd4"></a> `008badd4` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008badd8"></a> `008badd8` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008baddc"></a> `008baddc` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-008bade0"></a> `008bade0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008bade4"></a> `008bade4` | `a1 fe 07 36` | tbz w1,#0x0,0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bade8"></a> `008bade8` | `68 02 40 b9` | ldr w8,[x19] | `FALL_THROUGH`
<a id="insn-008badec"></a> `008badec` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-008badf0"></a> `008badf0` | `48 fe ff 54` | b.hi 0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008badf4"></a> `008badf4` | `18 5e fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008badf8"></a> `008badf8` | `a8 ae 86 52` | mov w8,#0x3575 | `FALL_THROUGH`
<a id="insn-008badfc"></a> `008badfc` | `08 68 68 38` | ldrb w8,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-008bae00"></a> `008bae00` | `68 07 00 34` | cbz w8,0x008baeec | `CONDITIONAL_JUMP`
<a id="insn-008bae04"></a> `008bae04` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-008bae08"></a> `008bae08` | `04 00 00 14` | b 0x008bae18 | `UNCONDITIONAL_JUMP`
<a id="insn-008bae0c"></a> `008bae0c` | `a8 22 42 39` | ldrb w8,[x21, #0x88] | `FALL_THROUGH`
<a id="insn-008bae10"></a> `008bae10` | `e8 02 00 36` | tbz w8,#0x0,0x008bae6c | `CONDITIONAL_JUMP`
<a id="insn-008bae14"></a> `008bae14` | `94 06 00 91` | add x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-008bae18"></a> `008bae18` | `68 02 40 b9` | ldr w8,[x19] | `FALL_THROUGH`
<a id="insn-008bae1c"></a> `008bae1c` | `08 05 00 51` | sub w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bae20"></a> `008bae20` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-008bae24"></a> `008bae24` | `82 92 48 fa` | ccmp x20,x8,#0x2,ls | `FALL_THROUGH`
<a id="insn-008bae28"></a> `008bae28` | `48 03 00 54` | b.hi 0x008bae90 | `CONDITIONAL_JUMP`
<a id="insn-008bae2c"></a> `008bae2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008bae30"></a> `008bae30` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-008bae34"></a> `008bae34` | `09 fe ff 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-008bae38"></a> `008bae38` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008bae3c"></a> `008bae3c` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-008bae40"></a> `008bae40` | `05 5e fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008bae44"></a> `008bae44` | `a2 fe 60 d3` | lsr x2,x21,#0x20 | `FALL_THROUGH`
<a id="insn-008bae48"></a> `008bae48` | `c4 fe 60 d3` | lsr x4,x22,#0x20 | `FALL_THROUGH`
<a id="insn-008bae4c"></a> `008bae4c` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-008bae50"></a> `008bae50` | `e3 03 16 2a` | mov w3,w22 | `FALL_THROUGH`
<a id="insn-008bae54"></a> `008bae54` | `d5 8c 04 94` | bl 0x009de1a8 | `UNCONDITIONAL_CALL`
<a id="insn-008bae58"></a> `008bae58` | `75 02 14 8b` | add x21,x19,x20 | `FALL_THROUGH`
<a id="insn-008bae5c"></a> `008bae5c` | `80 fd 07 37` | tbnz w0,#0x0,0x008bae0c | `CONDITIONAL_JUMP`
<a id="insn-008bae60"></a> `008bae60` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-008bae64"></a> `008bae64` | `a8 22 02 39` | strb w8,[x21, #0x88] | `FALL_THROUGH`
<a id="insn-008bae68"></a> `008bae68` | `eb ff ff 17` | b 0x008bae14 | `UNCONDITIONAL_JUMP`
<a id="insn-008bae6c"></a> `008bae6c` | `68 02 14 8b` | add x8,x19,x20 | `FALL_THROUGH`
<a id="insn-008bae70"></a> `008bae70` | `08 5d 42 39` | ldrb w8,[x8, #0x97] | `FALL_THROUGH`
<a id="insn-008bae74"></a> `008bae74` | `08 fd ff 34` | cbz w8,0x008bae14 | `CONDITIONAL_JUMP`
<a id="insn-008bae78"></a> `008bae78` | `7b 00 ef 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-008bae7c"></a> `008bae7c` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-008bae80"></a> `008bae80` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-008bae84"></a> `008bae84` | `b0 08 ef 97` | bl 0x0047d144 | `UNCONDITIONAL_CALL`
<a id="insn-008bae88"></a> `008bae88` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bae8c"></a> `008bae8c` | `f6 ff ff 17` | b 0x008bae64 | `UNCONDITIONAL_JUMP`
<a id="insn-008bae90"></a> `008bae90` | `68 32 40 39` | ldrb w8,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-008bae94"></a> `008bae94` | `28 03 18 36` | tbz w8,#0x3,0x008baef8 | `CONDITIONAL_JUMP`
<a id="insn-008bae98"></a> `008bae98` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008bae9c"></a> `008bae9c` | `21 00 80 12` | mov w1,#0xfffffffe | `FALL_THROUGH`
<a id="insn-008baea0"></a> `008baea0` | `ee fd ff 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-008baea4"></a> `008baea4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008baea8"></a> `008baea8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-008baeac"></a> `008baeac` | `ea 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008baeb0"></a> `008baeb0` | `82 fe 60 d3` | lsr x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-008baeb4"></a> `008baeb4` | `a4 fe 60 d3` | lsr x4,x21,#0x20 | `FALL_THROUGH`
<a id="insn-008baeb8"></a> `008baeb8` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-008baebc"></a> `008baebc` | `e3 03 15 2a` | mov w3,w21 | `FALL_THROUGH`
<a id="insn-008baec0"></a> `008baec0` | `ba 8c 04 94` | bl 0x009de1a8 | `UNCONDITIONAL_CALL`
<a id="insn-008baec4"></a> `008baec4` | `80 01 00 36` | tbz w0,#0x0,0x008baef4 | `CONDITIONAL_JUMP`
<a id="insn-008baec8"></a> `008baec8` | `68 76 42 39` | ldrb w8,[x19, #0x9d] | `FALL_THROUGH`
<a id="insn-008baecc"></a> `008baecc` | `68 01 00 37` | tbnz w8,#0x0,0x008baef8 | `CONDITIONAL_JUMP`
<a id="insn-008baed0"></a> `008baed0` | `65 00 ef 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-008baed4"></a> `008baed4` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-008baed8"></a> `008baed8` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-008baedc"></a> `008baedc` | `9a 08 ef 97` | bl 0x0047d144 | `UNCONDITIONAL_CALL`
<a id="insn-008baee0"></a> `008baee0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-008baee4"></a> `008baee4` | `68 76 02 39` | strb w8,[x19, #0x9d] | `FALL_THROUGH`
<a id="insn-008baee8"></a> `008baee8` | `04 00 00 14` | b 0x008baef8 | `UNCONDITIONAL_JUMP`
<a id="insn-008baeec"></a> `008baeec` | `7f a2 08 38` | sturb wzr,[x19, #0x8a] | `FALL_THROUGH`
<a id="insn-008baef0"></a> `008baef0` | `7f 82 08 78` | sturh wzr,[x19, #0x88] | `FALL_THROUGH`
<a id="insn-008baef4"></a> `008baef4` | `7f 76 02 39` | strb wzr,[x19, #0x9d] | `FALL_THROUGH`
<a id="insn-008baef8"></a> `008baef8` | `d7 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008baefc"></a> `008baefc` | `50 85 fe 97` | bl 0x0085c43c | `UNCONDITIONAL_CALL`
<a id="insn-008baf00"></a> `008baf00` | `40 01 00 36` | tbz w0,#0x0,0x008baf28 | `CONDITIONAL_JUMP`
<a id="insn-008baf04"></a> `008baf04` | `68 ae 40 b9` | ldr w8,[x19, #0xac] | `FALL_THROUGH`
<a id="insn-008baf08"></a> `008baf08` | `1f 0d 00 31` | cmn w8,#0x3 | `FALL_THROUGH`
<a id="insn-008baf0c"></a> `008baf0c` | `c0 01 00 54` | b.eq 0x008baf44 | `CONDITIONAL_JUMP`
<a id="insn-008baf10"></a> `008baf10` | `d1 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008baf14"></a> `008baf14` | `4d 85 fe 97` | bl 0x0085c448 | `UNCONDITIONAL_CALL`
<a id="insn-008baf18"></a> `008baf18` | `60 01 00 36` | tbz w0,#0x0,0x008baf44 | `CONDITIONAL_JUMP`
<a id="insn-008baf1c"></a> `008baf1c` | `68 ae 40 b9` | ldr w8,[x19, #0xac] | `FALL_THROUGH`
<a id="insn-008baf20"></a> `008baf20` | `68 aa 00 b9` | str w8,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008baf24"></a> `008baf24` | `32 00 00 14` | b 0x008bafec | `UNCONDITIONAL_JUMP`
<a id="insn-008baf28"></a> `008baf28` | `68 ae 40 b9` | ldr w8,[x19, #0xac] | `FALL_THROUGH`
<a id="insn-008baf2c"></a> `008baf2c` | `1f 0d 00 31` | cmn w8,#0x3 | `FALL_THROUGH`
<a id="insn-008baf30"></a> `008baf30` | `20 09 00 54` | b.eq 0x008bb054 | `CONDITIONAL_JUMP`
<a id="insn-008baf34"></a> `008baf34` | `c8 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008baf38"></a> `008baf38` | `44 85 fe 97` | bl 0x0085c448 | `UNCONDITIONAL_CALL`
<a id="insn-008baf3c"></a> `008baf3c` | `40 fe 07 37` | tbnz w0,#0x0,0x008baf04 | `CONDITIONAL_JUMP`
<a id="insn-008baf40"></a> `008baf40` | `45 00 00 14` | b 0x008bb054 | `UNCONDITIONAL_JUMP`
<a id="insn-008baf44"></a> `008baf44` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-008baf48"></a> `008baf48` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-008baf4c"></a> `008baf4c` | `68 aa 00 b9` | str w8,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008baf50"></a> `008baf50` | `68 02 40 b9` | ldr w8,[x19] | `FALL_THROUGH`
<a id="insn-008baf54"></a> `008baf54` | `09 05 00 51` | sub w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008baf58"></a> `008baf58` | `3f 09 00 71` | cmp w9,#0x2 | `FALL_THROUGH`
<a id="insn-008baf5c"></a> `008baf5c` | `00 91 54 7a` | ccmp w8,w20,#0x0,ls | `FALL_THROUGH`
<a id="insn-008baf60"></a> `008baf60` | `69 02 00 54` | b.ls 0x008bafac | `CONDITIONAL_JUMP`
<a id="insn-008baf64"></a> `008baf64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008baf68"></a> `008baf68` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-008baf6c"></a> `008baf6c` | `bb fd ff 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-008baf70"></a> `008baf70` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008baf74"></a> `008baf74` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-008baf78"></a> `008baf78` | `b7 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008baf7c"></a> `008baf7c` | `a2 fe 60 d3` | lsr x2,x21,#0x20 | `FALL_THROUGH`
<a id="insn-008baf80"></a> `008baf80` | `c4 fe 60 d3` | lsr x4,x22,#0x20 | `FALL_THROUGH`
<a id="insn-008baf84"></a> `008baf84` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-008baf88"></a> `008baf88` | `e3 03 16 2a` | mov w3,w22 | `FALL_THROUGH`
<a id="insn-008baf8c"></a> `008baf8c` | `87 8c 04 94` | bl 0x009de1a8 | `UNCONDITIONAL_CALL`
<a id="insn-008baf90"></a> `008baf90` | `60 00 00 37` | tbnz w0,#0x0,0x008baf9c | `CONDITIONAL_JUMP`
<a id="insn-008baf94"></a> `008baf94` | `94 06 00 11` | add w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-008baf98"></a> `008baf98` | `ee ff ff 17` | b 0x008baf50 | `UNCONDITIONAL_JUMP`
<a id="insn-008baf9c"></a> `008baf9c` | `68 6e 40 b9` | ldr w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bafa0"></a> `008bafa0` | `74 aa 00 b9` | str w20,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008bafa4"></a> `008bafa4` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bafa8"></a> `008bafa8` | `68 6e 00 b9` | str w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008bafac"></a> `008bafac` | `68 32 40 39` | ldrb w8,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-008bafb0"></a> `008bafb0` | `48 02 18 36` | tbz w8,#0x3,0x008baff8 | `CONDITIONAL_JUMP`
<a id="insn-008bafb4"></a> `008bafb4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008bafb8"></a> `008bafb8` | `21 00 80 12` | mov w1,#0xfffffffe | `FALL_THROUGH`
<a id="insn-008bafbc"></a> `008bafbc` | `36 00 80 12` | mov w22,#0xfffffffe | `FALL_THROUGH`
<a id="insn-008bafc0"></a> `008bafc0` | `a6 fd ff 97` | bl 0x008ba658 | `UNCONDITIONAL_CALL`
<a id="insn-008bafc4"></a> `008bafc4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008bafc8"></a> `008bafc8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-008bafcc"></a> `008bafcc` | `a2 5d fe 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-008bafd0"></a> `008bafd0` | `82 fe 60 d3` | lsr x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-008bafd4"></a> `008bafd4` | `a4 fe 60 d3` | lsr x4,x21,#0x20 | `FALL_THROUGH`
<a id="insn-008bafd8"></a> `008bafd8` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-008bafdc"></a> `008bafdc` | `e3 03 15 2a` | mov w3,w21 | `FALL_THROUGH`
<a id="insn-008bafe0"></a> `008bafe0` | `72 8c 04 94` | bl 0x009de1a8 | `UNCONDITIONAL_CALL`
<a id="insn-008bafe4"></a> `008bafe4` | `a0 00 00 36` | tbz w0,#0x0,0x008baff8 | `CONDITIONAL_JUMP`
<a id="insn-008bafe8"></a> `008bafe8` | `76 aa 00 b9` | str w22,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008bafec"></a> `008bafec` | `68 6e 40 b9` | ldr w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008baff0"></a> `008baff0` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-008baff4"></a> `008baff4` | `68 6e 00 b9` | str w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-008baff8"></a> `008baff8` | `68 aa 40 b9` | ldr w8,[x19, #0xa8] | `FALL_THROUGH`
<a id="insn-008baffc"></a> `008baffc` | `28 01 f8 37` | tbnz w8,#0x1f,0x008bb020 | `CONDITIONAL_JUMP`
<a id="insn-008bb000"></a> `008bb000` | `69 02 08 8b` | add x9,x19,x8 | `FALL_THROUGH`
<a id="insn-008bb004"></a> `008bb004` | `2a 39 42 39` | ldrb w10,[x9, #0x8e] | `FALL_THROUGH`
<a id="insn-008bb008"></a> `008bb008` | `0a 01 00 34` | cbz w10,0x008bb028 | `CONDITIONAL_JUMP`
<a id="insn-008bb00c"></a> `008bb00c` | `29 2d 42 39` | ldrb w9,[x9, #0x8b] | `FALL_THROUGH`
<a id="insn-008bb010"></a> `008bb010` | `3f 01 00 71` | cmp w9,#0x0 | `FALL_THROUGH`
<a id="insn-008bb014"></a> `008bb014` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-008bb018"></a> `008bb018` | `29 15 89 1a` | cinc w9,w9,eq | `FALL_THROUGH`
<a id="insn-008bb01c"></a> `008bb01c` | `04 00 00 14` | b 0x008bb02c | `UNCONDITIONAL_JUMP`
<a id="insn-008bb020"></a> `008bb020` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-008bb024"></a> `008bb024` | `02 00 00 14` | b 0x008bb02c | `UNCONDITIONAL_JUMP`
<a id="insn-008bb028"></a> `008bb028` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-008bb02c"></a> `008bb02c` | `60 2a 40 f9` | ldr x0,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-008bb030"></a> `008bb030` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bb034"></a> `008bb034` | `e8 27 01 29` | stp w8,w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008bb038"></a> `008bb038` | `40 02 00 b4` | cbz x0,0x008bb080 | `CONDITIONAL_JUMP`
<a id="insn-008bb03c"></a> `008bb03c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-008bb040"></a> `008bb040` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008bb044"></a> `008bb044` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-008bb048"></a> `008bb048` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008bb04c"></a> `008bb04c` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-008bb050"></a> `008bb050` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bb054"></a> `008bb054` | `68 62 40 b9` | ldr w8,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-008bb058"></a> `008bb058` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-008bb05c"></a> `008bb05c` | `e1 ea ff 54` | b.ne 0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bb060"></a> `008bb060` | `60 6a 40 f9` | ldr x0,[x19, #0xd0] | `FALL_THROUGH`
<a id="insn-008bb064"></a> `008bb064` | `a0 ea ff b4` | cbz x0,0x008badb8 | `CONDITIONAL_JUMP`
<a id="insn-008bb068"></a> `008bb068` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bb06c"></a> `008bb06c` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008bb070"></a> `008bb070` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-008bb074"></a> `008bb074` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-008bb078"></a> `008bb078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bb07c"></a> `008bb07c` | `4f ff ff 17` | b 0x008badb8 | `UNCONDITIONAL_JUMP`
<a id="insn-008bb080"></a> `008bb080` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-008bb084"></a> `008bb084` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008bb088"></a> `008bb088` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008bb08c"></a> `008bb08c` | `41 00 00 54` | b.ne 0x008bb094 | `CONDITIONAL_JUMP`
<a id="insn-008bb090"></a> `008bb090` | `15 7c ee 97` | bl 0x0045a0e4 | `CALL_TERMINATOR`
<a id="insn-008bb094"></a> `008bb094` | `5f 78 0e 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008babcc`](#insn-008babcc) 範囲 `[['008babcc', '008bac03']]`
  - `CONDITIONAL_JUMP` [`008bac00`](#insn-008bac00) → [`008bac78`](#insn-008bac78)
  - `FALL_THROUGH` [`008bac00`](#insn-008bac00) → [`008bac04`](#insn-008bac04)
- ブロック [`008bac04`](#insn-008bac04) 範囲 `[['008bac04', '008bac0b']]`
  - `CONDITIONAL_JUMP` [`008bac08`](#insn-008bac08) → [`008bac34`](#insn-008bac34)
  - `FALL_THROUGH` [`008bac08`](#insn-008bac08) → [`008bac0c`](#insn-008bac0c)
- ブロック [`008bac0c`](#insn-008bac0c) 範囲 `[['008bac0c', '008bac0f']]`
  - `CONDITIONAL_JUMP` [`008bac0c`](#insn-008bac0c) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bac0c`](#insn-008bac0c) → [`008bac10`](#insn-008bac10)
- ブロック [`008bac10`](#insn-008bac10) 範囲 `[['008bac10', '008bac1b']]`
  - `CONDITIONAL_JUMP` [`008bac18`](#insn-008bac18) → [`008bad78`](#insn-008bad78)
  - `FALL_THROUGH` [`008bac18`](#insn-008bac18) → [`008bac1c`](#insn-008bac1c)
- ブロック [`008bac1c`](#insn-008bac1c) 範囲 `[['008bac1c', '008bac33']]`
  - `UNCONDITIONAL_JUMP` [`008bac30`](#insn-008bac30) → [`008bad8c`](#insn-008bad8c)
- ブロック [`008bac34`](#insn-008bac34) 範囲 `[['008bac34', '008bac47']]`
  - `CONDITIONAL_JUMP` [`008bac44`](#insn-008bac44) → [`008bade4`](#insn-008bade4)
  - `FALL_THROUGH` [`008bac44`](#insn-008bac44) → [`008bac48`](#insn-008bac48)
- ブロック [`008bac48`](#insn-008bac48) 範囲 `[['008bac48', '008bac5b']]`
  - `CONDITIONAL_JUMP` [`008bac58`](#insn-008bac58) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bac58`](#insn-008bac58) → [`008bac5c`](#insn-008bac5c)
- ブロック [`008bac5c`](#insn-008bac5c) 範囲 `[['008bac5c', '008bac77']]`
  - `UNCONDITIONAL_JUMP` [`008bac74`](#insn-008bac74) → [`008bad90`](#insn-008bad90)
- ブロック [`008bac78`](#insn-008bac78) 範囲 `[['008bac78', '008bac8f']]`
  - `CONDITIONAL_JUMP` [`008bac8c`](#insn-008bac8c) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bac8c`](#insn-008bac8c) → [`008bac90`](#insn-008bac90)
- ブロック [`008bac90`](#insn-008bac90) 範囲 `[['008bac90', '008bacb3']]`
  - `CONDITIONAL_JUMP` [`008bacb0`](#insn-008bacb0) → [`008bb080`](#insn-008bb080)
  - `FALL_THROUGH` [`008bacb0`](#insn-008bacb0) → [`008bacb4`](#insn-008bacb4)
- ブロック [`008bacb4`](#insn-008bacb4) 範囲 `[['008bacb4', '008bace3']]`
  - `CONDITIONAL_JUMP` [`008bace0`](#insn-008bace0) → [`008bb080`](#insn-008bb080)
  - `FALL_THROUGH` [`008bace0`](#insn-008bace0) → [`008bace4`](#insn-008bace4)
- ブロック [`008bace4`](#insn-008bace4) 範囲 `[['008bace4', '008bad03']]`
  - `UNCONDITIONAL_JUMP` [`008bad00`](#insn-008bad00) → [`008bad14`](#insn-008bad14)
- ブロック [`008bad04`](#insn-008bad04) 範囲 `[['008bad04', '008bad07']]`
  - `FALL_THROUGH` [`008bad04`](#insn-008bad04) → [`008bad08`](#insn-008bad08)
- ブロック [`008bad08`](#insn-008bad08) 範囲 `[['008bad08', '008bad0f']]`
  - `FALL_THROUGH` [`008bad0c`](#insn-008bad0c) → [`008bad10`](#insn-008bad10)
- ブロック [`008bad10`](#insn-008bad10) 範囲 `[['008bad10', '008bad13']]`
  - `FALL_THROUGH` [`008bad10`](#insn-008bad10) → [`008bad14`](#insn-008bad14)
- ブロック [`008bad14`](#insn-008bad14) 範囲 `[['008bad14', '008bad1b']]`
  - `CONDITIONAL_JUMP` [`008bad18`](#insn-008bad18) → [`008badb4`](#insn-008badb4)
  - `FALL_THROUGH` [`008bad18`](#insn-008bad18) → [`008bad1c`](#insn-008bad1c)
- ブロック [`008bad1c`](#insn-008bad1c) 範囲 `[['008bad1c', '008bad23']]`
  - `CONDITIONAL_JUMP` [`008bad20`](#insn-008bad20) → [`008bad10`](#insn-008bad10)
  - `FALL_THROUGH` [`008bad20`](#insn-008bad20) → [`008bad24`](#insn-008bad24)
- ブロック [`008bad24`](#insn-008bad24) 範囲 `[['008bad24', '008bad33']]`
  - `CONDITIONAL_JUMP` [`008bad30`](#insn-008bad30) → [`008bad44`](#insn-008bad44)
  - `FALL_THROUGH` [`008bad30`](#insn-008bad30) → [`008bad34`](#insn-008bad34)
- ブロック [`008bad34`](#insn-008bad34) 範囲 `[['008bad34', '008bad37']]`
  - `UNCONDITIONAL_JUMP` [`008bad34`](#insn-008bad34) → [`008bad08`](#insn-008bad08)
- ブロック [`008bad38`](#insn-008bad38) 範囲 `[['008bad38', '008bad43']]`
  - `CONDITIONAL_JUMP` [`008bad40`](#insn-008bad40) → [`008bad04`](#insn-008bad04)
  - `FALL_THROUGH` [`008bad40`](#insn-008bad40) → [`008bad44`](#insn-008bad44)
- ブロック [`008bad44`](#insn-008bad44) 範囲 `[['008bad44', '008bad4b']]`
  - `CONDITIONAL_JUMP` [`008bad48`](#insn-008bad48) → [`008bad38`](#insn-008bad38)
  - `FALL_THROUGH` [`008bad48`](#insn-008bad48) → [`008bad4c`](#insn-008bad4c)
- ブロック [`008bad4c`](#insn-008bad4c) 範囲 `[['008bad4c', '008bad5b']]`
  - `CONDITIONAL_JUMP` [`008bad58`](#insn-008bad58) → [`008bad38`](#insn-008bad38)
  - `FALL_THROUGH` [`008bad58`](#insn-008bad58) → [`008bad5c`](#insn-008bad5c)
- ブロック [`008bad5c`](#insn-008bad5c) 範囲 `[['008bad5c', '008bad77']]`
  - `UNCONDITIONAL_JUMP` [`008bad74`](#insn-008bad74) → [`008bad38`](#insn-008bad38)
- ブロック [`008bad78`](#insn-008bad78) 範囲 `[['008bad78', '008bad8b']]`
  - `FALL_THROUGH` [`008bad88`](#insn-008bad88) → [`008bad8c`](#insn-008bad8c)
- ブロック [`008bad8c`](#insn-008bad8c) 範囲 `[['008bad8c', '008bad8f']]`
  - `FALL_THROUGH` [`008bad8c`](#insn-008bad8c) → [`008bad90`](#insn-008bad90)
- ブロック [`008bad90`](#insn-008bad90) 範囲 `[['008bad90', '008bad97']]`
  - `CONDITIONAL_JUMP` [`008bad94`](#insn-008bad94) → [`008bb080`](#insn-008bb080)
  - `FALL_THROUGH` [`008bad94`](#insn-008bad94) → [`008bad98`](#insn-008bad98)
- ブロック [`008bad98`](#insn-008bad98) 範囲 `[['008bad98', '008badb3']]`
  - `UNCONDITIONAL_JUMP` [`008badb0`](#insn-008badb0) → [`008badb8`](#insn-008badb8)
- ブロック [`008badb4`](#insn-008badb4) 範囲 `[['008badb4', '008badb7']]`
  - `FALL_THROUGH` [`008badb4`](#insn-008badb4) → [`008badb8`](#insn-008badb8)
- ブロック [`008badb8`](#insn-008badb8) 範囲 `[['008badb8', '008badc7']]`
  - `CONDITIONAL_JUMP` [`008badc4`](#insn-008badc4) → [`008bb094`](#insn-008bb094)
  - `FALL_THROUGH` [`008badc4`](#insn-008badc4) → [`008badc8`](#insn-008badc8)
- ブロック [`008badc8`](#insn-008badc8) 範囲 `[['008badc8', '008bade3']]`
- ブロック [`008bade4`](#insn-008bade4) 範囲 `[['008bade4', '008bade7']]`
  - `CONDITIONAL_JUMP` [`008bade4`](#insn-008bade4) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bade4`](#insn-008bade4) → [`008bade8`](#insn-008bade8)
- ブロック [`008bade8`](#insn-008bade8) 範囲 `[['008bade8', '008badf3']]`
  - `CONDITIONAL_JUMP` [`008badf0`](#insn-008badf0) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008badf0`](#insn-008badf0) → [`008badf4`](#insn-008badf4)
- ブロック [`008badf4`](#insn-008badf4) 範囲 `[['008badf4', '008bae03']]`
  - `CONDITIONAL_JUMP` [`008bae00`](#insn-008bae00) → [`008baeec`](#insn-008baeec)
  - `FALL_THROUGH` [`008bae00`](#insn-008bae00) → [`008bae04`](#insn-008bae04)
- ブロック [`008bae04`](#insn-008bae04) 範囲 `[['008bae04', '008bae0b']]`
  - `UNCONDITIONAL_JUMP` [`008bae08`](#insn-008bae08) → [`008bae18`](#insn-008bae18)
- ブロック [`008bae0c`](#insn-008bae0c) 範囲 `[['008bae0c', '008bae13']]`
  - `CONDITIONAL_JUMP` [`008bae10`](#insn-008bae10) → [`008bae6c`](#insn-008bae6c)
  - `FALL_THROUGH` [`008bae10`](#insn-008bae10) → [`008bae14`](#insn-008bae14)
- ブロック [`008bae14`](#insn-008bae14) 範囲 `[['008bae14', '008bae17']]`
  - `FALL_THROUGH` [`008bae14`](#insn-008bae14) → [`008bae18`](#insn-008bae18)
- ブロック [`008bae18`](#insn-008bae18) 範囲 `[['008bae18', '008bae2b']]`
  - `CONDITIONAL_JUMP` [`008bae28`](#insn-008bae28) → [`008bae90`](#insn-008bae90)
  - `FALL_THROUGH` [`008bae28`](#insn-008bae28) → [`008bae2c`](#insn-008bae2c)
- ブロック [`008bae2c`](#insn-008bae2c) 範囲 `[['008bae2c', '008bae5f']]`
  - `CONDITIONAL_JUMP` [`008bae5c`](#insn-008bae5c) → [`008bae0c`](#insn-008bae0c)
  - `FALL_THROUGH` [`008bae5c`](#insn-008bae5c) → [`008bae60`](#insn-008bae60)
- ブロック [`008bae60`](#insn-008bae60) 範囲 `[['008bae60', '008bae63']]`
  - `FALL_THROUGH` [`008bae60`](#insn-008bae60) → [`008bae64`](#insn-008bae64)
- ブロック [`008bae64`](#insn-008bae64) 範囲 `[['008bae64', '008bae6b']]`
  - `UNCONDITIONAL_JUMP` [`008bae68`](#insn-008bae68) → [`008bae14`](#insn-008bae14)
- ブロック [`008bae6c`](#insn-008bae6c) 範囲 `[['008bae6c', '008bae77']]`
  - `CONDITIONAL_JUMP` [`008bae74`](#insn-008bae74) → [`008bae14`](#insn-008bae14)
  - `FALL_THROUGH` [`008bae74`](#insn-008bae74) → [`008bae78`](#insn-008bae78)
- ブロック [`008bae78`](#insn-008bae78) 範囲 `[['008bae78', '008bae8f']]`
  - `UNCONDITIONAL_JUMP` [`008bae8c`](#insn-008bae8c) → [`008bae64`](#insn-008bae64)
- ブロック [`008bae90`](#insn-008bae90) 範囲 `[['008bae90', '008bae97']]`
  - `CONDITIONAL_JUMP` [`008bae94`](#insn-008bae94) → [`008baef8`](#insn-008baef8)
  - `FALL_THROUGH` [`008bae94`](#insn-008bae94) → [`008bae98`](#insn-008bae98)
- ブロック [`008bae98`](#insn-008bae98) 範囲 `[['008bae98', '008baec7']]`
  - `CONDITIONAL_JUMP` [`008baec4`](#insn-008baec4) → [`008baef4`](#insn-008baef4)
  - `FALL_THROUGH` [`008baec4`](#insn-008baec4) → [`008baec8`](#insn-008baec8)
- ブロック [`008baec8`](#insn-008baec8) 範囲 `[['008baec8', '008baecf']]`
  - `CONDITIONAL_JUMP` [`008baecc`](#insn-008baecc) → [`008baef8`](#insn-008baef8)
  - `FALL_THROUGH` [`008baecc`](#insn-008baecc) → [`008baed0`](#insn-008baed0)
- ブロック [`008baed0`](#insn-008baed0) 範囲 `[['008baed0', '008baeeb']]`
  - `UNCONDITIONAL_JUMP` [`008baee8`](#insn-008baee8) → [`008baef8`](#insn-008baef8)
- ブロック [`008baeec`](#insn-008baeec) 範囲 `[['008baeec', '008baef3']]`
  - `FALL_THROUGH` [`008baef0`](#insn-008baef0) → [`008baef4`](#insn-008baef4)
- ブロック [`008baef4`](#insn-008baef4) 範囲 `[['008baef4', '008baef7']]`
  - `FALL_THROUGH` [`008baef4`](#insn-008baef4) → [`008baef8`](#insn-008baef8)
- ブロック [`008baef8`](#insn-008baef8) 範囲 `[['008baef8', '008baf03']]`
  - `CONDITIONAL_JUMP` [`008baf00`](#insn-008baf00) → [`008baf28`](#insn-008baf28)
  - `FALL_THROUGH` [`008baf00`](#insn-008baf00) → [`008baf04`](#insn-008baf04)
- ブロック [`008baf04`](#insn-008baf04) 範囲 `[['008baf04', '008baf0f']]`
  - `CONDITIONAL_JUMP` [`008baf0c`](#insn-008baf0c) → [`008baf44`](#insn-008baf44)
  - `FALL_THROUGH` [`008baf0c`](#insn-008baf0c) → [`008baf10`](#insn-008baf10)
- ブロック [`008baf10`](#insn-008baf10) 範囲 `[['008baf10', '008baf1b']]`
  - `CONDITIONAL_JUMP` [`008baf18`](#insn-008baf18) → [`008baf44`](#insn-008baf44)
  - `FALL_THROUGH` [`008baf18`](#insn-008baf18) → [`008baf1c`](#insn-008baf1c)
- ブロック [`008baf1c`](#insn-008baf1c) 範囲 `[['008baf1c', '008baf27']]`
  - `UNCONDITIONAL_JUMP` [`008baf24`](#insn-008baf24) → [`008bafec`](#insn-008bafec)
- ブロック [`008baf28`](#insn-008baf28) 範囲 `[['008baf28', '008baf33']]`
  - `CONDITIONAL_JUMP` [`008baf30`](#insn-008baf30) → [`008bb054`](#insn-008bb054)
  - `FALL_THROUGH` [`008baf30`](#insn-008baf30) → [`008baf34`](#insn-008baf34)
- ブロック [`008baf34`](#insn-008baf34) 範囲 `[['008baf34', '008baf3f']]`
  - `CONDITIONAL_JUMP` [`008baf3c`](#insn-008baf3c) → [`008baf04`](#insn-008baf04)
  - `FALL_THROUGH` [`008baf3c`](#insn-008baf3c) → [`008baf40`](#insn-008baf40)
- ブロック [`008baf40`](#insn-008baf40) 範囲 `[['008baf40', '008baf43']]`
  - `UNCONDITIONAL_JUMP` [`008baf40`](#insn-008baf40) → [`008bb054`](#insn-008bb054)
- ブロック [`008baf44`](#insn-008baf44) 範囲 `[['008baf44', '008baf4f']]`
  - `FALL_THROUGH` [`008baf4c`](#insn-008baf4c) → [`008baf50`](#insn-008baf50)
- ブロック [`008baf50`](#insn-008baf50) 範囲 `[['008baf50', '008baf63']]`
  - `CONDITIONAL_JUMP` [`008baf60`](#insn-008baf60) → [`008bafac`](#insn-008bafac)
  - `FALL_THROUGH` [`008baf60`](#insn-008baf60) → [`008baf64`](#insn-008baf64)
- ブロック [`008baf64`](#insn-008baf64) 範囲 `[['008baf64', '008baf93']]`
  - `CONDITIONAL_JUMP` [`008baf90`](#insn-008baf90) → [`008baf9c`](#insn-008baf9c)
  - `FALL_THROUGH` [`008baf90`](#insn-008baf90) → [`008baf94`](#insn-008baf94)
- ブロック [`008baf94`](#insn-008baf94) 範囲 `[['008baf94', '008baf9b']]`
  - `UNCONDITIONAL_JUMP` [`008baf98`](#insn-008baf98) → [`008baf50`](#insn-008baf50)
- ブロック [`008baf9c`](#insn-008baf9c) 範囲 `[['008baf9c', '008bafab']]`
  - `FALL_THROUGH` [`008bafa8`](#insn-008bafa8) → [`008bafac`](#insn-008bafac)
- ブロック [`008bafac`](#insn-008bafac) 範囲 `[['008bafac', '008bafb3']]`
  - `CONDITIONAL_JUMP` [`008bafb0`](#insn-008bafb0) → [`008baff8`](#insn-008baff8)
  - `FALL_THROUGH` [`008bafb0`](#insn-008bafb0) → [`008bafb4`](#insn-008bafb4)
- ブロック [`008bafb4`](#insn-008bafb4) 範囲 `[['008bafb4', '008bafe7']]`
  - `CONDITIONAL_JUMP` [`008bafe4`](#insn-008bafe4) → [`008baff8`](#insn-008baff8)
  - `FALL_THROUGH` [`008bafe4`](#insn-008bafe4) → [`008bafe8`](#insn-008bafe8)
- ブロック [`008bafe8`](#insn-008bafe8) 範囲 `[['008bafe8', '008bafeb']]`
  - `FALL_THROUGH` [`008bafe8`](#insn-008bafe8) → [`008bafec`](#insn-008bafec)
- ブロック [`008bafec`](#insn-008bafec) 範囲 `[['008bafec', '008baff7']]`
  - `FALL_THROUGH` [`008baff4`](#insn-008baff4) → [`008baff8`](#insn-008baff8)
- ブロック [`008baff8`](#insn-008baff8) 範囲 `[['008baff8', '008bafff']]`
  - `CONDITIONAL_JUMP` [`008baffc`](#insn-008baffc) → [`008bb020`](#insn-008bb020)
  - `FALL_THROUGH` [`008baffc`](#insn-008baffc) → [`008bb000`](#insn-008bb000)
- ブロック [`008bb000`](#insn-008bb000) 範囲 `[['008bb000', '008bb00b']]`
  - `CONDITIONAL_JUMP` [`008bb008`](#insn-008bb008) → [`008bb028`](#insn-008bb028)
  - `FALL_THROUGH` [`008bb008`](#insn-008bb008) → [`008bb00c`](#insn-008bb00c)
- ブロック [`008bb00c`](#insn-008bb00c) 範囲 `[['008bb00c', '008bb01f']]`
  - `UNCONDITIONAL_JUMP` [`008bb01c`](#insn-008bb01c) → [`008bb02c`](#insn-008bb02c)
- ブロック [`008bb020`](#insn-008bb020) 範囲 `[['008bb020', '008bb027']]`
  - `UNCONDITIONAL_JUMP` [`008bb024`](#insn-008bb024) → [`008bb02c`](#insn-008bb02c)
- ブロック [`008bb028`](#insn-008bb028) 範囲 `[['008bb028', '008bb02b']]`
  - `FALL_THROUGH` [`008bb028`](#insn-008bb028) → [`008bb02c`](#insn-008bb02c)
- ブロック [`008bb02c`](#insn-008bb02c) 範囲 `[['008bb02c', '008bb03b']]`
  - `CONDITIONAL_JUMP` [`008bb038`](#insn-008bb038) → [`008bb080`](#insn-008bb080)
  - `FALL_THROUGH` [`008bb038`](#insn-008bb038) → [`008bb03c`](#insn-008bb03c)
- ブロック [`008bb03c`](#insn-008bb03c) 範囲 `[['008bb03c', '008bb053']]`
  - `FALL_THROUGH` [`008bb050`](#insn-008bb050) → [`008bb054`](#insn-008bb054)
- ブロック [`008bb054`](#insn-008bb054) 範囲 `[['008bb054', '008bb05f']]`
  - `CONDITIONAL_JUMP` [`008bb05c`](#insn-008bb05c) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bb05c`](#insn-008bb05c) → [`008bb060`](#insn-008bb060)
- ブロック [`008bb060`](#insn-008bb060) 範囲 `[['008bb060', '008bb067']]`
  - `CONDITIONAL_JUMP` [`008bb064`](#insn-008bb064) → [`008badb8`](#insn-008badb8)
  - `FALL_THROUGH` [`008bb064`](#insn-008bb064) → [`008bb068`](#insn-008bb068)
- ブロック [`008bb068`](#insn-008bb068) 範囲 `[['008bb068', '008bb07f']]`
  - `UNCONDITIONAL_JUMP` [`008bb07c`](#insn-008bb07c) → [`008badb8`](#insn-008badb8)
- ブロック [`008bb080`](#insn-008bb080) 範囲 `[['008bb080', '008bb08f']]`
  - `CONDITIONAL_JUMP` [`008bb08c`](#insn-008bb08c) → [`008bb094`](#insn-008bb094)
  - `FALL_THROUGH` [`008bb08c`](#insn-008bb08c) → [`008bb090`](#insn-008bb090)
- ブロック [`008bb090`](#insn-008bb090) 範囲 `[['008bb090', '008bb093']]`
- ブロック [`008bb094`](#insn-008bb094) 範囲 `[['008bb094', '008bb097']]`

## 命令位置別の参照

- [`008babd0`](#insn-008babd0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008babd4`](#insn-008babd4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008babd8`](#insn-008babd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008babdc`](#insn-008babdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008babe0`](#insn-008babe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008babf4`](#insn-008babf4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac00`](#insn-008bac00) → [`008bac78`](#insn-008bac78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac08`](#insn-008bac08) → [`008bac34`](#insn-008bac34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac0c`](#insn-008bac0c) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac18`](#insn-008bac18) → [`008bad78`](#insn-008bad78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac24`](#insn-008bac24) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac2c`](#insn-008bac2c) → `Stack[-0x64]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac30`](#insn-008bac30) → [`008bad8c`](#insn-008bad8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac44`](#insn-008bac44) → [`008bade4`](#insn-008bade4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac50`](#insn-008bac50) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008bac58`](#insn-008bac58) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac6c`](#insn-008bac6c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac70`](#insn-008bac70) → `Stack[-0x64]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac74`](#insn-008bac74) → [`008bad90`](#insn-008bad90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bac84`](#insn-008bac84) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008bac8c`](#insn-008bac8c) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baca8`](#insn-008baca8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bacac`](#insn-008bacac) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bacb0`](#insn-008bacb0) → [`008bb080`](#insn-008bb080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bacd8`](#insn-008bacd8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bacdc`](#insn-008bacdc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bace0`](#insn-008bace0) → [`008bb080`](#insn-008bb080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad00`](#insn-008bad00) → [`008bad14`](#insn-008bad14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad0c`](#insn-008bad0c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008bad18`](#insn-008bad18) → [`008badb4`](#insn-008badb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad20`](#insn-008bad20) → [`008bad10`](#insn-008bad10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad30`](#insn-008bad30) → [`008bad44`](#insn-008bad44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad34`](#insn-008bad34) → [`008bad08`](#insn-008bad08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad40`](#insn-008bad40) → [`008bad04`](#insn-008bad04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad48`](#insn-008bad48) → [`008bad38`](#insn-008bad38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad54`](#insn-008bad54) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`008bad58`](#insn-008bad58) → [`008bad38`](#insn-008bad38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad70`](#insn-008bad70) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`008bad74`](#insn-008bad74) → [`008bad38`](#insn-008bad38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad80`](#insn-008bad80) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad88`](#insn-008bad88) → `Stack[-0x64]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad90`](#insn-008bad90) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bad94`](#insn-008bad94) → [`008bb080`](#insn-008bb080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badb0`](#insn-008badb0) → [`008badb8`](#insn-008badb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badbc`](#insn-008badbc) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badc4`](#insn-008badc4) → [`008bb094`](#insn-008bb094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badc8`](#insn-008badc8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badcc`](#insn-008badcc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badd0`](#insn-008badd0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badd4`](#insn-008badd4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badd8`](#insn-008badd8) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bade4`](#insn-008bade4) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badf0`](#insn-008badf0) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008badf4`](#insn-008badf4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008bae00`](#insn-008bae00) → [`008baeec`](#insn-008baeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae08`](#insn-008bae08) → [`008bae18`](#insn-008bae18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae10`](#insn-008bae10) → [`008bae6c`](#insn-008bae6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae28`](#insn-008bae28) → [`008bae90`](#insn-008bae90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae34`](#insn-008bae34) → [`008ba658`](008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`008bae40`](#insn-008bae40) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008bae54`](#insn-008bae54) → [`009de1a8`](../009de/009de1a8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009de1a8` · 推定シンボル `None` · 推定型 `None`
- [`008bae5c`](#insn-008bae5c) → [`008bae0c`](#insn-008bae0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae68`](#insn-008bae68) → [`008bae14`](#insn-008bae14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae74`](#insn-008bae74) → [`008bae14`](#insn-008bae14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae78`](#insn-008bae78) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`008bae84`](#insn-008bae84) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`008bae8c`](#insn-008bae8c) → [`008bae64`](#insn-008bae64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bae94`](#insn-008bae94) → [`008baef8`](#insn-008baef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baea0`](#insn-008baea0) → [`008ba658`](008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`008baeac`](#insn-008baeac) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008baec0`](#insn-008baec0) → [`009de1a8`](../009de/009de1a8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009de1a8` · 推定シンボル `None` · 推定型 `None`
- [`008baec4`](#insn-008baec4) → [`008baef4`](#insn-008baef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baecc`](#insn-008baecc) → [`008baef8`](#insn-008baef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baed0`](#insn-008baed0) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`008baedc`](#insn-008baedc) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`008baee8`](#insn-008baee8) → [`008baef8`](#insn-008baef8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baef8`](#insn-008baef8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008baefc`](#insn-008baefc) → [`0085c43c`](../0085c/0085c43c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0085c43c` · 推定シンボル `None` · 推定型 `None`
- [`008baf00`](#insn-008baf00) → [`008baf28`](#insn-008baf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf0c`](#insn-008baf0c) → [`008baf44`](#insn-008baf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf10`](#insn-008baf10) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008baf14`](#insn-008baf14) → [`0085c448`](../0085c/0085c448.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0085c448` · 推定シンボル `None` · 推定型 `None`
- [`008baf18`](#insn-008baf18) → [`008baf44`](#insn-008baf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf24`](#insn-008baf24) → [`008bafec`](#insn-008bafec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf30`](#insn-008baf30) → [`008bb054`](#insn-008bb054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf34`](#insn-008baf34) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008baf38`](#insn-008baf38) → [`0085c448`](../0085c/0085c448.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0085c448` · 推定シンボル `None` · 推定型 `None`
- [`008baf3c`](#insn-008baf3c) → [`008baf04`](#insn-008baf04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf40`](#insn-008baf40) → [`008bb054`](#insn-008bb054) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf60`](#insn-008baf60) → [`008bafac`](#insn-008bafac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf6c`](#insn-008baf6c) → [`008ba658`](008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`008baf78`](#insn-008baf78) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008baf8c`](#insn-008baf8c) → [`009de1a8`](../009de/009de1a8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009de1a8` · 推定シンボル `None` · 推定型 `None`
- [`008baf90`](#insn-008baf90) → [`008baf9c`](#insn-008baf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baf98`](#insn-008baf98) → [`008baf50`](#insn-008baf50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bafb0`](#insn-008bafb0) → [`008baff8`](#insn-008baff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bafc0`](#insn-008bafc0) → [`008ba658`](008ba658.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba658` · 推定シンボル `None` · 推定型 `None`
- [`008bafcc`](#insn-008bafcc) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`008bafe0`](#insn-008bafe0) → [`009de1a8`](../009de/009de1a8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009de1a8` · 推定シンボル `None` · 推定型 `None`
- [`008bafe4`](#insn-008bafe4) → [`008baff8`](#insn-008baff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008baffc`](#insn-008baffc) → [`008bb020`](#insn-008bb020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb008`](#insn-008bb008) → [`008bb028`](#insn-008bb028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb01c`](#insn-008bb01c) → [`008bb02c`](#insn-008bb02c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb024`](#insn-008bb024) → [`008bb02c`](#insn-008bb02c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb030`](#insn-008bb030) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb034`](#insn-008bb034) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb038`](#insn-008bb038) → [`008bb080`](#insn-008bb080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb05c`](#insn-008bb05c) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb064`](#insn-008bb064) → [`008badb8`](#insn-008badb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb068`](#insn-008bb068) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb07c`](#insn-008bb07c) → [`008badb8`](#insn-008badb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb084`](#insn-008bb084) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb08c`](#insn-008bb08c) → [`008bb094`](#insn-008bb094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bb090`](#insn-008bb090) → [`0045a0e4`](../0045a/0045a0e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045a0e4` · 推定シンボル `None` · 推定型 `None`
- [`008bb094`](#insn-008bb094) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008babd0`](#insn-008babd0)

~~~json
{
  "source": "008babd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008babd4`](#insn-008babd4)

~~~json
{
  "source": "008babd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008babd8`](#insn-008babd8)

~~~json
{
  "source": "008babd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008babdc`](#insn-008babdc)

~~~json
{
  "source": "008babdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008babe0`](#insn-008babe0)

~~~json
{
  "source": "008babe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008babf4`](#insn-008babf4)

~~~json
{
  "source": "008babf4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac00`](#insn-008bac00)

~~~json
{
  "source": "008bac00",
  "target": "008bac78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac08`](#insn-008bac08)

~~~json
{
  "source": "008bac08",
  "target": "008bac34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac0c`](#insn-008bac0c)

~~~json
{
  "source": "008bac0c",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac18`](#insn-008bac18)

~~~json
{
  "source": "008bac18",
  "target": "008bad78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac24`](#insn-008bac24)

~~~json
{
  "source": "008bac24",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac2c`](#insn-008bac2c)

~~~json
{
  "source": "008bac2c",
  "target": "Stack[-0x64]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac30`](#insn-008bac30)

~~~json
{
  "source": "008bac30",
  "target": "008bad8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac44`](#insn-008bac44)

~~~json
{
  "source": "008bac44",
  "target": "008bade4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac50`](#insn-008bac50)

~~~json
{
  "source": "008bac50",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bac58`](#insn-008bac58)

~~~json
{
  "source": "008bac58",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac6c`](#insn-008bac6c)

~~~json
{
  "source": "008bac6c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac70`](#insn-008bac70)

~~~json
{
  "source": "008bac70",
  "target": "Stack[-0x64]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac74`](#insn-008bac74)

~~~json
{
  "source": "008bac74",
  "target": "008bad90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bac84`](#insn-008bac84)

~~~json
{
  "source": "008bac84",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bac8c`](#insn-008bac8c)

~~~json
{
  "source": "008bac8c",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baca8`](#insn-008baca8)

~~~json
{
  "source": "008baca8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bacac`](#insn-008bacac)

~~~json
{
  "source": "008bacac",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bacb0`](#insn-008bacb0)

~~~json
{
  "source": "008bacb0",
  "target": "008bb080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bacd8`](#insn-008bacd8)

~~~json
{
  "source": "008bacd8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bacdc`](#insn-008bacdc)

~~~json
{
  "source": "008bacdc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bace0`](#insn-008bace0)

~~~json
{
  "source": "008bace0",
  "target": "008bb080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad00`](#insn-008bad00)

~~~json
{
  "source": "008bad00",
  "target": "008bad14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad0c`](#insn-008bad0c)

~~~json
{
  "source": "008bad0c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bad18`](#insn-008bad18)

~~~json
{
  "source": "008bad18",
  "target": "008badb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad20`](#insn-008bad20)

~~~json
{
  "source": "008bad20",
  "target": "008bad10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad30`](#insn-008bad30)

~~~json
{
  "source": "008bad30",
  "target": "008bad44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad34`](#insn-008bad34)

~~~json
{
  "source": "008bad34",
  "target": "008bad08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad40`](#insn-008bad40)

~~~json
{
  "source": "008bad40",
  "target": "008bad04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad48`](#insn-008bad48)

~~~json
{
  "source": "008bad48",
  "target": "008bad38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad54`](#insn-008bad54)

~~~json
{
  "source": "008bad54",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bad58`](#insn-008bad58)

~~~json
{
  "source": "008bad58",
  "target": "008bad38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad70`](#insn-008bad70)

~~~json
{
  "source": "008bad70",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bad74`](#insn-008bad74)

~~~json
{
  "source": "008bad74",
  "target": "008bad38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad80`](#insn-008bad80)

~~~json
{
  "source": "008bad80",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad88`](#insn-008bad88)

~~~json
{
  "source": "008bad88",
  "target": "Stack[-0x64]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad90`](#insn-008bad90)

~~~json
{
  "source": "008bad90",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bad94`](#insn-008bad94)

~~~json
{
  "source": "008bad94",
  "target": "008bb080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badb0`](#insn-008badb0)

~~~json
{
  "source": "008badb0",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badbc`](#insn-008badbc)

~~~json
{
  "source": "008badbc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badc4`](#insn-008badc4)

~~~json
{
  "source": "008badc4",
  "target": "008bb094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badc8`](#insn-008badc8)

~~~json
{
  "source": "008badc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badcc`](#insn-008badcc)

~~~json
{
  "source": "008badcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badd0`](#insn-008badd0)

~~~json
{
  "source": "008badd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badd4`](#insn-008badd4)

~~~json
{
  "source": "008badd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badd8`](#insn-008badd8)

~~~json
{
  "source": "008badd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bade4`](#insn-008bade4)

~~~json
{
  "source": "008bade4",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badf0`](#insn-008badf0)

~~~json
{
  "source": "008badf0",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008badf4`](#insn-008badf4)

~~~json
{
  "source": "008badf4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae00`](#insn-008bae00)

~~~json
{
  "source": "008bae00",
  "target": "008baeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae08`](#insn-008bae08)

~~~json
{
  "source": "008bae08",
  "target": "008bae18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae10`](#insn-008bae10)

~~~json
{
  "source": "008bae10",
  "target": "008bae6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae28`](#insn-008bae28)

~~~json
{
  "source": "008bae28",
  "target": "008bae90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae34`](#insn-008bae34)

~~~json
{
  "source": "008bae34",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae40`](#insn-008bae40)

~~~json
{
  "source": "008bae40",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae54`](#insn-008bae54)

~~~json
{
  "source": "008bae54",
  "target": "009de1a8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae5c`](#insn-008bae5c)

~~~json
{
  "source": "008bae5c",
  "target": "008bae0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae68`](#insn-008bae68)

~~~json
{
  "source": "008bae68",
  "target": "008bae14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae74`](#insn-008bae74)

~~~json
{
  "source": "008bae74",
  "target": "008bae14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae78`](#insn-008bae78)

~~~json
{
  "source": "008bae78",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae84`](#insn-008bae84)

~~~json
{
  "source": "008bae84",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bae8c`](#insn-008bae8c)

~~~json
{
  "source": "008bae8c",
  "target": "008bae64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bae94`](#insn-008bae94)

~~~json
{
  "source": "008bae94",
  "target": "008baef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baea0`](#insn-008baea0)

~~~json
{
  "source": "008baea0",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baeac`](#insn-008baeac)

~~~json
{
  "source": "008baeac",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baec0`](#insn-008baec0)

~~~json
{
  "source": "008baec0",
  "target": "009de1a8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baec4`](#insn-008baec4)

~~~json
{
  "source": "008baec4",
  "target": "008baef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baecc`](#insn-008baecc)

~~~json
{
  "source": "008baecc",
  "target": "008baef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baed0`](#insn-008baed0)

~~~json
{
  "source": "008baed0",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baedc`](#insn-008baedc)

~~~json
{
  "source": "008baedc",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baee8`](#insn-008baee8)

~~~json
{
  "source": "008baee8",
  "target": "008baef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baef8`](#insn-008baef8)

~~~json
{
  "source": "008baef8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baefc`](#insn-008baefc)

~~~json
{
  "source": "008baefc",
  "target": "0085c43c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf00`](#insn-008baf00)

~~~json
{
  "source": "008baf00",
  "target": "008baf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf0c`](#insn-008baf0c)

~~~json
{
  "source": "008baf0c",
  "target": "008baf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf10`](#insn-008baf10)

~~~json
{
  "source": "008baf10",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf14`](#insn-008baf14)

~~~json
{
  "source": "008baf14",
  "target": "0085c448",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf18`](#insn-008baf18)

~~~json
{
  "source": "008baf18",
  "target": "008baf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf24`](#insn-008baf24)

~~~json
{
  "source": "008baf24",
  "target": "008bafec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf30`](#insn-008baf30)

~~~json
{
  "source": "008baf30",
  "target": "008bb054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf34`](#insn-008baf34)

~~~json
{
  "source": "008baf34",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf38`](#insn-008baf38)

~~~json
{
  "source": "008baf38",
  "target": "0085c448",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf3c`](#insn-008baf3c)

~~~json
{
  "source": "008baf3c",
  "target": "008baf04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf40`](#insn-008baf40)

~~~json
{
  "source": "008baf40",
  "target": "008bb054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf60`](#insn-008baf60)

~~~json
{
  "source": "008baf60",
  "target": "008bafac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf6c`](#insn-008baf6c)

~~~json
{
  "source": "008baf6c",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf78`](#insn-008baf78)

~~~json
{
  "source": "008baf78",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf8c`](#insn-008baf8c)

~~~json
{
  "source": "008baf8c",
  "target": "009de1a8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008baf90`](#insn-008baf90)

~~~json
{
  "source": "008baf90",
  "target": "008baf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baf98`](#insn-008baf98)

~~~json
{
  "source": "008baf98",
  "target": "008baf50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bafb0`](#insn-008bafb0)

~~~json
{
  "source": "008bafb0",
  "target": "008baff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bafc0`](#insn-008bafc0)

~~~json
{
  "source": "008bafc0",
  "target": "008ba658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bafcc`](#insn-008bafcc)

~~~json
{
  "source": "008bafcc",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bafe0`](#insn-008bafe0)

~~~json
{
  "source": "008bafe0",
  "target": "009de1a8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bafe4`](#insn-008bafe4)

~~~json
{
  "source": "008bafe4",
  "target": "008baff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008baffc`](#insn-008baffc)

~~~json
{
  "source": "008baffc",
  "target": "008bb020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb008`](#insn-008bb008)

~~~json
{
  "source": "008bb008",
  "target": "008bb028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb01c`](#insn-008bb01c)

~~~json
{
  "source": "008bb01c",
  "target": "008bb02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb024`](#insn-008bb024)

~~~json
{
  "source": "008bb024",
  "target": "008bb02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb030`](#insn-008bb030)

~~~json
{
  "source": "008bb030",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb034`](#insn-008bb034)

~~~json
{
  "source": "008bb034",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb038`](#insn-008bb038)

~~~json
{
  "source": "008bb038",
  "target": "008bb080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb05c`](#insn-008bb05c)

~~~json
{
  "source": "008bb05c",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb064`](#insn-008bb064)

~~~json
{
  "source": "008bb064",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb068`](#insn-008bb068)

~~~json
{
  "source": "008bb068",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb07c`](#insn-008bb07c)

~~~json
{
  "source": "008bb07c",
  "target": "008badb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb084`](#insn-008bb084)

~~~json
{
  "source": "008bb084",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb08c`](#insn-008bb08c)

~~~json
{
  "source": "008bb08c",
  "target": "008bb094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bb090`](#insn-008bb090)

~~~json
{
  "source": "008bb090",
  "target": "0045a0e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bb094`](#insn-008bb094)

~~~json
{
  "source": "008bb094",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
