# 008cfddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008cfa74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008cf/008cfa74.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0051.md#compare-c171d688b16e81fb80b6fe6d36915023)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008cfddc",
  "name": "FUN_008cfddc",
  "size": 768,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d6c8a2dcf896f37a4ca0baf924cf29d9204480128e0c09bf4fd96c7686ecb5f9",
  "source_text_sha256": "d6c8a2dcf896f37a4ca0baf924cf29d9204480128e0c09bf4fd96c7686ecb5f9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008cfddc",
        "008d00db"
      ]
    ],
    "bytes_sha256": "adf5cf0a6bdde72e1b796929f7afecd308da1d0d84cd653a17c3c1f27301b541",
    "instruction_count": 192,
    "instruction_bytes": 768,
    "body_bytes": 768,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [008cf92c](../008cf/008cf92c.md)

## 呼び出し先

- [008cf92c](../008cf/008cf92c.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6420 bytes

~~~c

void FUN_008cfddc(long *param_1,long *param_2,ulong param_3,long *param_4)

{
  undefined8 *puVar1;
  long *plVar2;
  long lVar3;
  long *plVar4;
  long lVar5;
  long lVar6;
  long *plVar7;
  long *plVar8;
  long lVar9;
  ulong uVar10;
  undefined8 uVar11;
  
  if (param_3 != 0) {
    if (param_3 == 2) {
      plVar2 = param_2 + -2;
      plVar4 = param_4 + 3;
      if (*(int *)(*plVar2 + 4) < *(int *)(*param_1 + 4)) {
        lVar9 = param_2[-1];
        *param_4 = *plVar2;
        param_4[1] = lVar9;
        *plVar2 = 0;
        param_2[-1] = 0;
        param_2 = param_1 + 1;
        param_4[2] = *param_1;
        plVar2 = param_1;
      }
      else {
        lVar9 = param_1[1];
        *param_4 = *param_1;
        param_4[1] = lVar9;
        *param_1 = 0;
        param_1[1] = 0;
        param_4[2] = param_2[-2];
        param_2 = param_2 + -1;
      }
    }
    else {
      if (param_3 != 1) {
        if (8 < (long)param_3) {
          uVar10 = param_3 >> 1;
          plVar4 = param_1 + uVar10 * 2;
          FUN_008cf92c(param_1,plVar4,uVar10,param_4,uVar10);
          FUN_008cf92c(plVar4,param_2,param_3 - uVar10,param_4 + uVar10 * 2,param_3 - uVar10);
          plVar2 = plVar4;
          do {
            if (plVar2 == param_2) {
              if (param_1 == plVar4) {
                return;
              }
              lVar9 = 0;
              do {
                puVar1 = (undefined8 *)((long)param_1 + lVar9);
                uVar11 = *puVar1;
                ((undefined8 *)((long)param_4 + lVar9))[1] = puVar1[1];
                *(undefined8 *)((long)param_4 + lVar9) = uVar11;
                lVar9 = lVar9 + 0x10;
                *puVar1 = 0;
                puVar1[1] = 0;
              } while ((long *)((long)param_1 + lVar9) != plVar4);
              return;
            }
                    /* try { // try from 008d0040 to 009d0047 has its CatchHandler @ 008dd910 */
                    /* try { // try from 008d0048 to 009d0053 has its CatchHandler @ 008dda08 */
                    /* try { // try from 008d0054 to 009d0093 has its CatchHandler @ 008cdfe8 */
            if (*(int *)(*plVar2 + 4) < *(int *)(*param_1 + 4)) {
              lVar9 = plVar2[1];
              *param_4 = *plVar2;
              param_4[1] = lVar9;
              *plVar2 = 0;
              plVar2[1] = 0;
              plVar2 = plVar2 + 2;
              plVar7 = param_1;
            }
            else {
              lVar9 = param_1[1];
              *param_4 = *param_1;
              param_4[1] = lVar9;
              plVar7 = param_1 + 2;
              *param_1 = 0;
              param_1[1] = 0;
            }
            param_4 = param_4 + 2;
            param_1 = plVar7;
          } while (plVar7 != plVar4);
          if (plVar2 == param_2) {
            return;
          }
          lVar9 = 0;
          do {
                    /* try { // try from 008d00a4 to 009d00bb has its CatchHandler @ 008dda38 */
            puVar1 = (undefined8 *)((long)plVar2 + lVar9);
            uVar11 = *puVar1;
            ((undefined8 *)((long)param_4 + lVar9))[1] = puVar1[1];
            *(undefined8 *)((long)param_4 + lVar9) = uVar11;
            lVar9 = lVar9 + 0x10;
            *puVar1 = 0;
            puVar1[1] = 0;
                    /* try { // try from 008d00bc to 009d1713 has its CatchHandler @ 008cdfe8 */
          } while ((long *)((long)plVar2 + lVar9) != param_2);
          return;
        }
        if (param_1 == param_2) {
          return;
        }
        lVar9 = *param_1;
        param_4[1] = param_1[1];
        *param_4 = lVar9;
        *param_1 = 0;
        param_1[1] = 0;
        if (param_1 + 2 == param_2) {
          return;
        }
        lVar9 = 0;
        plVar4 = param_1 + 2;
        plVar2 = param_4;
        do {
          plVar7 = plVar4;
          lVar3 = *plVar2;
          if (*(int *)(*plVar7 + 4) < *(int *)(lVar3 + 4)) {
            lVar5 = plVar2[1];
            *plVar2 = 0;
            plVar2[1] = 0;
            plVar2[2] = lVar3;
            plVar2[3] = lVar5;
            plVar4 = param_4;
            lVar3 = lVar9;
            if (plVar2 != param_4) {
              do {
                plVar4 = (long *)((long)param_4 + lVar3);
                lVar5 = plVar4[-2];
                    /* try { // try from 008cff20 to 009cff2b has its CatchHandler @ 008ddae0 */
                if (*(int *)(lVar5 + 4) <= *(int *)(*plVar7 + 4)) break;
                lVar6 = plVar4[-1];
                plVar8 = (long *)plVar4[1];
                plVar4[-2] = 0;
                plVar4[-1] = 0;
                *plVar4 = lVar5;
                plVar4[1] = lVar6;
                    /* try { // try from 008cff44 to 009cff5f has its CatchHandler @ 008ddac0 */
                if ((plVar8 != (long *)0x0) &&
                   (lVar5 = FUN_00c55020(0xffffffffffffffff,plVar8 + 1), lVar5 == 0)) {
                  (**(code **)(*plVar8 + 0x10))(plVar8);
                  _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
                }
                lVar3 = lVar3 + -0x10;
                plVar4 = param_4;
              } while (lVar3 != 0);
            }
            lVar5 = plVar7[1];
            lVar3 = *plVar7;
            *plVar7 = 0;
            plVar7[1] = 0;
                    /* try { // try from 008cff78 to 009cff7f has its CatchHandler @ 008dda88 */
            plVar8 = (long *)plVar4[1];
            plVar4[1] = lVar5;
            *plVar4 = lVar3;
                    /* try { // try from 008cff80 to 009d003f has its CatchHandler @ 008cdfe8 */
            if ((plVar8 != (long *)0x0) &&
               (lVar3 = FUN_00c55020(0xffffffffffffffff,plVar8 + 1), lVar3 == 0)) {
              (**(code **)(*plVar8 + 0x10))(plVar8);
              _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar8);
            }
          }
          else {
            lVar3 = param_1[3];
            plVar2[2] = *plVar7;
            plVar2[3] = lVar3;
            *plVar7 = 0;
            plVar7[1] = 0;
          }
          lVar9 = lVar9 + 0x10;
          plVar4 = plVar7 + 2;
          param_1 = plVar7;
          plVar2 = plVar2 + 2;
          if (plVar7 + 2 == param_2) {
            return;
          }
        } while( true );
      }
      param_2 = param_1 + 1;
      plVar4 = param_4 + 1;
      *param_4 = *param_1;
      plVar2 = param_1;
    }
    *plVar4 = *param_2;
    *plVar2 = 0;
    plVar2[1] = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008cfddc"></a> `008cfddc` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-008cfde0"></a> `008cfde0` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008cfde4"></a> `008cfde4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008cfde8"></a> `008cfde8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008cfdec"></a> `008cfdec` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008cfdf0"></a> `008cfdf0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008cfdf4"></a> `008cfdf4` | `82 16 00 b4` | cbz x2,0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008cfdf8"></a> `008cfdf8` | `f3 03 03 aa` | mov x19,x3 | `FALL_THROUGH`
<a id="insn-008cfdfc"></a> `008cfdfc` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-008cfe00"></a> `008cfe00` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008cfe04"></a> `008cfe04` | `5f 08 00 f1` | cmp x2,#0x2 | `FALL_THROUGH`
<a id="insn-008cfe08"></a> `008cfe08` | `20 01 00 54` | b.eq 0x008cfe2c | `CONDITIONAL_JUMP`
<a id="insn-008cfe0c"></a> `008cfe0c` | `5f 04 00 f1` | cmp x2,#0x1 | `FALL_THROUGH`
<a id="insn-008cfe10"></a> `008cfe10` | `e1 02 00 54` | b.ne 0x008cfe6c | `CONDITIONAL_JUMP`
<a id="insn-008cfe14"></a> `008cfe14` | `ea 03 14 aa` | mov x10,x20 | `FALL_THROUGH`
<a id="insn-008cfe18"></a> `008cfe18` | `48 85 40 f8` | ldr x8,[x10], #0x8 | `FALL_THROUGH`
<a id="insn-008cfe1c"></a> `008cfe1c` | `68 86 00 f8` | str x8,[x19], #0x8 | `FALL_THROUGH`
<a id="insn-008cfe20"></a> `008cfe20` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-008cfe24"></a> `008cfe24` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-008cfe28"></a> `008cfe28` | `68 00 00 14` | b 0x008cffc8 | `UNCONDITIONAL_JUMP`
<a id="insn-008cfe2c"></a> `008cfe2c` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-008cfe30"></a> `008cfe30` | `8b 02 40 f9` | ldr x11,[x20] | `FALL_THROUGH`
<a id="insn-008cfe34"></a> `008cfe34` | `0a 0d 5f f8` | ldr x10,[x8, #-0x10]! | `FALL_THROUGH`
<a id="insn-008cfe38"></a> `008cfe38` | `6c 05 40 b9` | ldr w12,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-008cfe3c"></a> `008cfe3c` | `49 05 40 b9` | ldr w9,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-008cfe40"></a> `008cfe40` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-008cfe44"></a> `008cfe44` | `69 62 00 91` | add x9,x19,#0x18 | `FALL_THROUGH`
<a id="insn-008cfe48"></a> `008cfe48` | `4a 0b 00 54` | b.ge 0x008cffb0 | `CONDITIONAL_JUMP`
<a id="insn-008cfe4c"></a> `008cfe4c` | `ab 82 5f f8` | ldur x11,[x21, #-0x8] | `FALL_THROUGH`
<a id="insn-008cfe50"></a> `008cfe50` | `6a 2e 00 a9` | stp x10,x11,[x19] | `FALL_THROUGH`
<a id="insn-008cfe54"></a> `008cfe54` | `ea 03 14 aa` | mov x10,x20 | `FALL_THROUGH`
<a id="insn-008cfe58"></a> `008cfe58` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-008cfe5c"></a> `008cfe5c` | `48 85 40 f8` | ldr x8,[x10], #0x8 | `FALL_THROUGH`
<a id="insn-008cfe60"></a> `008cfe60` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008cfe64"></a> `008cfe64` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-008cfe68"></a> `008cfe68` | `58 00 00 14` | b 0x008cffc8 | `UNCONDITIONAL_JUMP`
<a id="insn-008cfe6c"></a> `008cfe6c` | `5f 20 00 f1` | cmp x2,#0x8 | `FALL_THROUGH`
<a id="insn-008cfe70"></a> `008cfe70` | `4c 0b 00 54` | b.gt 0x008cffd8 | `CONDITIONAL_JUMP`
<a id="insn-008cfe74"></a> `008cfe74` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-008cfe78"></a> `008cfe78` | `60 12 00 54` | b.eq 0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008cfe7c"></a> `008cfe7c` | `80 02 c0 3d` | ldr q0,[x20] | `FALL_THROUGH`
<a id="insn-008cfe80"></a> `008cfe80` | `89 42 00 91` | add x9,x20,#0x10 | `FALL_THROUGH`
<a id="insn-008cfe84"></a> `008cfe84` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-008cfe88"></a> `008cfe88` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-008cfe8c"></a> `008cfe8c` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-008cfe90"></a> `008cfe90` | `a0 11 00 54` | b.eq 0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008cfe94"></a> `008cfe94` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-008cfe98"></a> `008cfe98` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-008cfe9c"></a> `008cfe9c` | `f8 03 13 aa` | mov x24,x19 | `FALL_THROUGH`
<a id="insn-008cfea0"></a> `008cfea0` | `09 00 00 14` | b 0x008cfec4 | `UNCONDITIONAL_JUMP`
<a id="insn-008cfea4"></a> `008cfea4` | `49 0d 40 f9` | ldr x9,[x10, #0x18] | `FALL_THROUGH`
<a id="insn-008cfea8"></a> `008cfea8` | `0b 25 01 a9` | stp x11,x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008cfeac"></a> `008cfeac` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-008cfeb0"></a> `008cfeb0` | `89 42 00 91` | add x9,x20,#0x10 | `FALL_THROUGH`
<a id="insn-008cfeb4"></a> `008cfeb4` | `f7 42 00 91` | add x23,x23,#0x10 | `FALL_THROUGH`
<a id="insn-008cfeb8"></a> `008cfeb8` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-008cfebc"></a> `008cfebc` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-008cfec0"></a> `008cfec0` | `20 10 00 54` | b.eq 0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008cfec4"></a> `008cfec4` | `ea 03 14 aa` | mov x10,x20 | `FALL_THROUGH`
<a id="insn-008cfec8"></a> `008cfec8` | `f4 03 09 aa` | mov x20,x9 | `FALL_THROUGH`
<a id="insn-008cfecc"></a> `008cfecc` | `09 07 41 f8` | ldr x9,[x24], #0x10 | `FALL_THROUGH`
<a id="insn-008cfed0"></a> `008cfed0` | `8b 02 40 f9` | ldr x11,[x20] | `FALL_THROUGH`
<a id="insn-008cfed4"></a> `008cfed4` | `6c 05 40 b9` | ldr w12,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-008cfed8"></a> `008cfed8` | `2d 05 40 b9` | ldr w13,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-008cfedc"></a> `008cfedc` | `9f 01 0d 6b` | cmp w12,w13 | `FALL_THROUGH`
<a id="insn-008cfee0"></a> `008cfee0` | `2a fe ff 54` | b.ge 0x008cfea4 | `CONDITIONAL_JUMP`
<a id="insn-008cfee4"></a> `008cfee4` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-008cfee8"></a> `008cfee8` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-008cfeec"></a> `008cfeec` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-008cfef0"></a> `008cfef0` | `09 29 01 a9` | stp x9,x10,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008cfef4"></a> `008cfef4` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-008cfef8"></a> `008cfef8` | `c0 03 00 54` | b.eq 0x008cff70 | `CONDITIONAL_JUMP`
<a id="insn-008cfefc"></a> `008cfefc` | `f9 03 17 aa` | mov x25,x23 | `FALL_THROUGH`
<a id="insn-008cff00"></a> `008cff00` | `03 00 00 14` | b 0x008cff0c | `UNCONDITIONAL_JUMP`
<a id="insn-008cff04"></a> `008cff04` | `39 43 00 f1` | subs x25,x25,#0x10 | `FALL_THROUGH`
<a id="insn-008cff08"></a> `008cff08` | `20 03 00 54` | b.eq 0x008cff6c | `CONDITIONAL_JUMP`
<a id="insn-008cff0c"></a> `008cff0c` | `69 02 19 8b` | add x9,x19,x25 | `FALL_THROUGH`
<a id="insn-008cff10"></a> `008cff10` | `8b 02 40 f9` | ldr x11,[x20] | `FALL_THROUGH`
<a id="insn-008cff14"></a> `008cff14` | `ea 03 09 aa` | mov x10,x9 | `FALL_THROUGH`
<a id="insn-008cff18"></a> `008cff18` | `48 0d 5f f8` | ldr x8,[x10, #-0x10]! | `FALL_THROUGH`
<a id="insn-008cff1c"></a> `008cff1c` | `6b 05 40 b9` | ldr w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-008cff20"></a> `008cff20` | `0c 05 40 b9` | ldr w12,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-008cff24"></a> `008cff24` | `7f 01 0c 6b` | cmp w11,w12 | `FALL_THROUGH`
<a id="insn-008cff28"></a> `008cff28` | `4a 02 00 54` | b.ge 0x008cff70 | `CONDITIONAL_JUMP`
<a id="insn-008cff2c"></a> `008cff2c` | `2b 81 5f f8` | ldur x11,[x9, #-0x8] | `FALL_THROUGH`
<a id="insn-008cff30"></a> `008cff30` | `36 05 40 f9` | ldr x22,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-008cff34"></a> `008cff34` | `5f 7d 00 a9` | stp xzr,xzr,[x10] | `FALL_THROUGH`
<a id="insn-008cff38"></a> `008cff38` | `28 2d 00 a9` | stp x8,x11,[x9] | `FALL_THROUGH`
<a id="insn-008cff3c"></a> `008cff3c` | `56 fe ff b4` | cbz x22,0x008cff04 | `CONDITIONAL_JUMP`
<a id="insn-008cff40"></a> `008cff40` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-008cff44"></a> `008cff44` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008cff48"></a> `008cff48` | `36 14 0e 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-008cff4c"></a> `008cff4c` | `c0 fd ff b5` | cbnz x0,0x008cff04 | `CONDITIONAL_JUMP`
<a id="insn-008cff50"></a> `008cff50` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-008cff54"></a> `008cff54` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008cff58"></a> `008cff58` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008cff5c"></a> `008cff5c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008cff60"></a> `008cff60` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008cff64"></a> `008cff64` | `93 24 0e 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-008cff68"></a> `008cff68` | `e7 ff ff 17` | b 0x008cff04 | `UNCONDITIONAL_JUMP`
<a id="insn-008cff6c"></a> `008cff6c` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-008cff70"></a> `008cff70` | `80 02 c0 3d` | ldr q0,[x20] | `FALL_THROUGH`
<a id="insn-008cff74"></a> `008cff74` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-008cff78"></a> `008cff78` | `36 05 40 f9` | ldr x22,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-008cff7c"></a> `008cff7c` | `20 01 80 3d` | str q0,[x9] | `FALL_THROUGH`
<a id="insn-008cff80"></a> `008cff80` | `96 f9 ff b4` | cbz x22,0x008cfeb0 | `CONDITIONAL_JUMP`
<a id="insn-008cff84"></a> `008cff84` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-008cff88"></a> `008cff88` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008cff8c"></a> `008cff8c` | `25 14 0e 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-008cff90"></a> `008cff90` | `00 f9 ff b5` | cbnz x0,0x008cfeb0 | `CONDITIONAL_JUMP`
<a id="insn-008cff94"></a> `008cff94` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-008cff98"></a> `008cff98` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008cff9c"></a> `008cff9c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008cffa0"></a> `008cffa0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008cffa4"></a> `008cffa4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008cffa8"></a> `008cffa8` | `82 24 0e 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-008cffac"></a> `008cffac` | `c1 ff ff 17` | b 0x008cfeb0 | `UNCONDITIONAL_JUMP`
<a id="insn-008cffb0"></a> `008cffb0` | `8a 06 40 f9` | ldr x10,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-008cffb4"></a> `008cffb4` | `6b 2a 00 a9` | stp x11,x10,[x19] | `FALL_THROUGH`
<a id="insn-008cffb8"></a> `008cffb8` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-008cffbc"></a> `008cffbc` | `aa 02 5f f8` | ldur x10,[x21, #-0x10] | `FALL_THROUGH`
<a id="insn-008cffc0"></a> `008cffc0` | `6a 0a 00 f9` | str x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008cffc4"></a> `008cffc4` | `aa 22 00 d1` | sub x10,x21,#0x8 | `FALL_THROUGH`
<a id="insn-008cffc8"></a> `008cffc8` | `4a 01 40 f9` | ldr x10,[x10] | `FALL_THROUGH`
<a id="insn-008cffcc"></a> `008cffcc` | `2a 01 00 f9` | str x10,[x9] | `FALL_THROUGH`
<a id="insn-008cffd0"></a> `008cffd0` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-008cffd4"></a> `008cffd4` | `3c 00 00 14` | b 0x008d00c4 | `UNCONDITIONAL_JUMP`
<a id="insn-008cffd8"></a> `008cffd8` | `57 fc 41 d3` | lsr x23,x2,#0x1 | `FALL_THROUGH`
<a id="insn-008cffdc"></a> `008cffdc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008cffe0"></a> `008cffe0` | `f9 03 02 aa` | mov x25,x2 | `FALL_THROUGH`
<a id="insn-008cffe4"></a> `008cffe4` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-008cffe8"></a> `008cffe8` | `f8 ee 7c d3` | lsl x24,x23,#0x4 | `FALL_THROUGH`
<a id="insn-008cffec"></a> `008cffec` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-008cfff0"></a> `008cfff0` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-008cfff4"></a> `008cfff4` | `96 02 18 8b` | add x22,x20,x24 | `FALL_THROUGH`
<a id="insn-008cfff8"></a> `008cfff8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-008cfffc"></a> `008cfffc` | `4c fe ff 97` | bl 0x008cf92c | `UNCONDITIONAL_CALL`
<a id="insn-008d0000"></a> `008d0000` | `22 03 17 cb` | sub x2,x25,x23 | `FALL_THROUGH`
<a id="insn-008d0004"></a> `008d0004` | `63 02 18 8b` | add x3,x19,x24 | `FALL_THROUGH`
<a id="insn-008d0008"></a> `008d0008` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008d000c"></a> `008d000c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-008d0010"></a> `008d0010` | `e4 03 02 aa` | mov x4,x2 | `FALL_THROUGH`
<a id="insn-008d0014"></a> `008d0014` | `46 fe ff 97` | bl 0x008cf92c | `UNCONDITIONAL_CALL`
<a id="insn-008d0018"></a> `008d0018` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-008d001c"></a> `008d001c` | `07 00 00 14` | b 0x008d0038 | `UNCONDITIONAL_JUMP`
<a id="insn-008d0020"></a> `008d0020` | `89 06 40 f9` | ldr x9,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-008d0024"></a> `008d0024` | `6a 26 00 a9` | stp x10,x9,[x19] | `FALL_THROUGH`
<a id="insn-008d0028"></a> `008d0028` | `9f 7e 81 a8` | stp xzr,xzr,[x20], #0x10 | `FALL_THROUGH`
<a id="insn-008d002c"></a> `008d002c` | `9f 02 16 eb` | cmp x20,x22 | `FALL_THROUGH`
<a id="insn-008d0030"></a> `008d0030` | `73 42 00 91` | add x19,x19,#0x10 | `FALL_THROUGH`
<a id="insn-008d0034"></a> `008d0034` | `20 03 00 54` | b.eq 0x008d0098 | `CONDITIONAL_JUMP`
<a id="insn-008d0038"></a> `008d0038` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-008d003c"></a> `008d003c` | `60 01 00 54` | b.eq 0x008d0068 | `CONDITIONAL_JUMP`
<a id="insn-008d0040"></a> `008d0040` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-008d0044"></a> `008d0044` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-008d0048"></a> `008d0048` | `2b 05 40 b9` | ldr w11,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-008d004c"></a> `008d004c` | `4c 05 40 b9` | ldr w12,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-008d0050"></a> `008d0050` | `7f 01 0c 6b` | cmp w11,w12 | `FALL_THROUGH`
<a id="insn-008d0054"></a> `008d0054` | `6a fe ff 54` | b.ge 0x008d0020 | `CONDITIONAL_JUMP`
<a id="insn-008d0058"></a> `008d0058` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-008d005c"></a> `008d005c` | `69 2a 00 a9` | stp x9,x10,[x19] | `FALL_THROUGH`
<a id="insn-008d0060"></a> `008d0060` | `1f 7d 81 a8` | stp xzr,xzr,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-008d0064"></a> `008d0064` | `f2 ff ff 17` | b 0x008d002c | `UNCONDITIONAL_JUMP`
<a id="insn-008d0068"></a> `008d0068` | `9f 02 16 eb` | cmp x20,x22 | `FALL_THROUGH`
<a id="insn-008d006c"></a> `008d006c` | `c0 02 00 54` | b.eq 0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008d0070"></a> `008d0070` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-008d0074"></a> `008d0074` | `89 02 08 8b` | add x9,x20,x8 | `FALL_THROUGH`
<a id="insn-008d0078"></a> `008d0078` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008d007c"></a> `008d007c` | `60 6a a8 3c` | str q0,[x19,x8] | `FALL_THROUGH`
<a id="insn-008d0080"></a> `008d0080` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-008d0084"></a> `008d0084` | `8a 02 08 8b` | add x10,x20,x8 | `FALL_THROUGH`
<a id="insn-008d0088"></a> `008d0088` | `3f 7d 00 a9` | stp xzr,xzr,[x9] | `FALL_THROUGH`
<a id="insn-008d008c"></a> `008d008c` | `5f 01 16 eb` | cmp x10,x22 | `FALL_THROUGH`
<a id="insn-008d0090"></a> `008d0090` | `21 ff ff 54` | b.ne 0x008d0074 | `CONDITIONAL_JUMP`
<a id="insn-008d0094"></a> `008d0094` | `0c 00 00 14` | b 0x008d00c4 | `UNCONDITIONAL_JUMP`
<a id="insn-008d0098"></a> `008d0098` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-008d009c"></a> `008d009c` | `40 01 00 54` | b.eq 0x008d00c4 | `CONDITIONAL_JUMP`
<a id="insn-008d00a0"></a> `008d00a0` | `e9 03 1f aa` | mov x9,xzr | `FALL_THROUGH`
<a id="insn-008d00a4"></a> `008d00a4` | `0a 01 09 8b` | add x10,x8,x9 | `FALL_THROUGH`
<a id="insn-008d00a8"></a> `008d00a8` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-008d00ac"></a> `008d00ac` | `60 6a a9 3c` | str q0,[x19,x9] | `FALL_THROUGH`
<a id="insn-008d00b0"></a> `008d00b0` | `29 41 00 91` | add x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-008d00b4"></a> `008d00b4` | `0b 01 09 8b` | add x11,x8,x9 | `FALL_THROUGH`
<a id="insn-008d00b8"></a> `008d00b8` | `5f 7d 00 a9` | stp xzr,xzr,[x10] | `FALL_THROUGH`
<a id="insn-008d00bc"></a> `008d00bc` | `7f 01 15 eb` | cmp x11,x21 | `FALL_THROUGH`
<a id="insn-008d00c0"></a> `008d00c0` | `21 ff ff 54` | b.ne 0x008d00a4 | `CONDITIONAL_JUMP`
<a id="insn-008d00c4"></a> `008d00c4` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008d00c8"></a> `008d00c8` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008d00cc"></a> `008d00cc` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008d00d0"></a> `008d00d0` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008d00d4"></a> `008d00d4` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-008d00d8"></a> `008d00d8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008cfddc`](#insn-008cfddc) 範囲 `[['008cfddc', '008cfdf7']]`
  - `CONDITIONAL_JUMP` [`008cfdf4`](#insn-008cfdf4) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008cfdf4`](#insn-008cfdf4) → [`008cfdf8`](#insn-008cfdf8)
- ブロック [`008cfdf8`](#insn-008cfdf8) 範囲 `[['008cfdf8', '008cfe0b']]`
  - `CONDITIONAL_JUMP` [`008cfe08`](#insn-008cfe08) → [`008cfe2c`](#insn-008cfe2c)
  - `FALL_THROUGH` [`008cfe08`](#insn-008cfe08) → [`008cfe0c`](#insn-008cfe0c)
- ブロック [`008cfe0c`](#insn-008cfe0c) 範囲 `[['008cfe0c', '008cfe13']]`
  - `CONDITIONAL_JUMP` [`008cfe10`](#insn-008cfe10) → [`008cfe6c`](#insn-008cfe6c)
  - `FALL_THROUGH` [`008cfe10`](#insn-008cfe10) → [`008cfe14`](#insn-008cfe14)
- ブロック [`008cfe14`](#insn-008cfe14) 範囲 `[['008cfe14', '008cfe2b']]`
  - `UNCONDITIONAL_JUMP` [`008cfe28`](#insn-008cfe28) → [`008cffc8`](#insn-008cffc8)
- ブロック [`008cfe2c`](#insn-008cfe2c) 範囲 `[['008cfe2c', '008cfe4b']]`
  - `CONDITIONAL_JUMP` [`008cfe48`](#insn-008cfe48) → [`008cffb0`](#insn-008cffb0)
  - `FALL_THROUGH` [`008cfe48`](#insn-008cfe48) → [`008cfe4c`](#insn-008cfe4c)
- ブロック [`008cfe4c`](#insn-008cfe4c) 範囲 `[['008cfe4c', '008cfe6b']]`
  - `UNCONDITIONAL_JUMP` [`008cfe68`](#insn-008cfe68) → [`008cffc8`](#insn-008cffc8)
- ブロック [`008cfe6c`](#insn-008cfe6c) 範囲 `[['008cfe6c', '008cfe73']]`
  - `CONDITIONAL_JUMP` [`008cfe70`](#insn-008cfe70) → [`008cffd8`](#insn-008cffd8)
  - `FALL_THROUGH` [`008cfe70`](#insn-008cfe70) → [`008cfe74`](#insn-008cfe74)
- ブロック [`008cfe74`](#insn-008cfe74) 範囲 `[['008cfe74', '008cfe7b']]`
  - `CONDITIONAL_JUMP` [`008cfe78`](#insn-008cfe78) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008cfe78`](#insn-008cfe78) → [`008cfe7c`](#insn-008cfe7c)
- ブロック [`008cfe7c`](#insn-008cfe7c) 範囲 `[['008cfe7c', '008cfe93']]`
  - `CONDITIONAL_JUMP` [`008cfe90`](#insn-008cfe90) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008cfe90`](#insn-008cfe90) → [`008cfe94`](#insn-008cfe94)
- ブロック [`008cfe94`](#insn-008cfe94) 範囲 `[['008cfe94', '008cfea3']]`
  - `UNCONDITIONAL_JUMP` [`008cfea0`](#insn-008cfea0) → [`008cfec4`](#insn-008cfec4)
- ブロック [`008cfea4`](#insn-008cfea4) 範囲 `[['008cfea4', '008cfeaf']]`
  - `FALL_THROUGH` [`008cfeac`](#insn-008cfeac) → [`008cfeb0`](#insn-008cfeb0)
- ブロック [`008cfeb0`](#insn-008cfeb0) 範囲 `[['008cfeb0', '008cfec3']]`
  - `CONDITIONAL_JUMP` [`008cfec0`](#insn-008cfec0) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008cfec0`](#insn-008cfec0) → [`008cfec4`](#insn-008cfec4)
- ブロック [`008cfec4`](#insn-008cfec4) 範囲 `[['008cfec4', '008cfee3']]`
  - `CONDITIONAL_JUMP` [`008cfee0`](#insn-008cfee0) → [`008cfea4`](#insn-008cfea4)
  - `FALL_THROUGH` [`008cfee0`](#insn-008cfee0) → [`008cfee4`](#insn-008cfee4)
- ブロック [`008cfee4`](#insn-008cfee4) 範囲 `[['008cfee4', '008cfefb']]`
  - `CONDITIONAL_JUMP` [`008cfef8`](#insn-008cfef8) → [`008cff70`](#insn-008cff70)
  - `FALL_THROUGH` [`008cfef8`](#insn-008cfef8) → [`008cfefc`](#insn-008cfefc)
- ブロック [`008cfefc`](#insn-008cfefc) 範囲 `[['008cfefc', '008cff03']]`
  - `UNCONDITIONAL_JUMP` [`008cff00`](#insn-008cff00) → [`008cff0c`](#insn-008cff0c)
- ブロック [`008cff04`](#insn-008cff04) 範囲 `[['008cff04', '008cff0b']]`
  - `CONDITIONAL_JUMP` [`008cff08`](#insn-008cff08) → [`008cff6c`](#insn-008cff6c)
  - `FALL_THROUGH` [`008cff08`](#insn-008cff08) → [`008cff0c`](#insn-008cff0c)
- ブロック [`008cff0c`](#insn-008cff0c) 範囲 `[['008cff0c', '008cff1f']]`
  - `FALL_THROUGH` [`008cff1c`](#insn-008cff1c) → [`008cff20`](#insn-008cff20)
- ブロック [`008cff20`](#insn-008cff20) 範囲 `[['008cff20', '008cff2b']]`
  - `CONDITIONAL_JUMP` [`008cff28`](#insn-008cff28) → [`008cff70`](#insn-008cff70)
  - `FALL_THROUGH` [`008cff28`](#insn-008cff28) → [`008cff2c`](#insn-008cff2c)
- ブロック [`008cff2c`](#insn-008cff2c) 範囲 `[['008cff2c', '008cff3f']]`
  - `CONDITIONAL_JUMP` [`008cff3c`](#insn-008cff3c) → [`008cff04`](#insn-008cff04)
  - `FALL_THROUGH` [`008cff3c`](#insn-008cff3c) → [`008cff40`](#insn-008cff40)
- ブロック [`008cff40`](#insn-008cff40) 範囲 `[['008cff40', '008cff43']]`
  - `FALL_THROUGH` [`008cff40`](#insn-008cff40) → [`008cff44`](#insn-008cff44)
- ブロック [`008cff44`](#insn-008cff44) 範囲 `[['008cff44', '008cff4f']]`
  - `CONDITIONAL_JUMP` [`008cff4c`](#insn-008cff4c) → [`008cff04`](#insn-008cff04)
  - `FALL_THROUGH` [`008cff4c`](#insn-008cff4c) → [`008cff50`](#insn-008cff50)
- ブロック [`008cff50`](#insn-008cff50) 範囲 `[['008cff50', '008cff6b']]`
  - `UNCONDITIONAL_JUMP` [`008cff68`](#insn-008cff68) → [`008cff04`](#insn-008cff04)
- ブロック [`008cff6c`](#insn-008cff6c) 範囲 `[['008cff6c', '008cff6f']]`
  - `FALL_THROUGH` [`008cff6c`](#insn-008cff6c) → [`008cff70`](#insn-008cff70)
- ブロック [`008cff70`](#insn-008cff70) 範囲 `[['008cff70', '008cff77']]`
  - `FALL_THROUGH` [`008cff74`](#insn-008cff74) → [`008cff78`](#insn-008cff78)
- ブロック [`008cff78`](#insn-008cff78) 範囲 `[['008cff78', '008cff7f']]`
  - `FALL_THROUGH` [`008cff7c`](#insn-008cff7c) → [`008cff80`](#insn-008cff80)
- ブロック [`008cff80`](#insn-008cff80) 範囲 `[['008cff80', '008cff83']]`
  - `CONDITIONAL_JUMP` [`008cff80`](#insn-008cff80) → [`008cfeb0`](#insn-008cfeb0)
  - `FALL_THROUGH` [`008cff80`](#insn-008cff80) → [`008cff84`](#insn-008cff84)
- ブロック [`008cff84`](#insn-008cff84) 範囲 `[['008cff84', '008cff93']]`
  - `CONDITIONAL_JUMP` [`008cff90`](#insn-008cff90) → [`008cfeb0`](#insn-008cfeb0)
  - `FALL_THROUGH` [`008cff90`](#insn-008cff90) → [`008cff94`](#insn-008cff94)
- ブロック [`008cff94`](#insn-008cff94) 範囲 `[['008cff94', '008cffaf']]`
  - `UNCONDITIONAL_JUMP` [`008cffac`](#insn-008cffac) → [`008cfeb0`](#insn-008cfeb0)
- ブロック [`008cffb0`](#insn-008cffb0) 範囲 `[['008cffb0', '008cffc7']]`
  - `FALL_THROUGH` [`008cffc4`](#insn-008cffc4) → [`008cffc8`](#insn-008cffc8)
- ブロック [`008cffc8`](#insn-008cffc8) 範囲 `[['008cffc8', '008cffd7']]`
  - `UNCONDITIONAL_JUMP` [`008cffd4`](#insn-008cffd4) → [`008d00c4`](#insn-008d00c4)
- ブロック [`008cffd8`](#insn-008cffd8) 範囲 `[['008cffd8', '008d001f']]`
  - `UNCONDITIONAL_JUMP` [`008d001c`](#insn-008d001c) → [`008d0038`](#insn-008d0038)
- ブロック [`008d0020`](#insn-008d0020) 範囲 `[['008d0020', '008d002b']]`
  - `FALL_THROUGH` [`008d0028`](#insn-008d0028) → [`008d002c`](#insn-008d002c)
- ブロック [`008d002c`](#insn-008d002c) 範囲 `[['008d002c', '008d0037']]`
  - `CONDITIONAL_JUMP` [`008d0034`](#insn-008d0034) → [`008d0098`](#insn-008d0098)
  - `FALL_THROUGH` [`008d0034`](#insn-008d0034) → [`008d0038`](#insn-008d0038)
- ブロック [`008d0038`](#insn-008d0038) 範囲 `[['008d0038', '008d003f']]`
  - `CONDITIONAL_JUMP` [`008d003c`](#insn-008d003c) → [`008d0068`](#insn-008d0068)
  - `FALL_THROUGH` [`008d003c`](#insn-008d003c) → [`008d0040`](#insn-008d0040)
- ブロック [`008d0040`](#insn-008d0040) 範囲 `[['008d0040', '008d0047']]`
  - `FALL_THROUGH` [`008d0044`](#insn-008d0044) → [`008d0048`](#insn-008d0048)
- ブロック [`008d0048`](#insn-008d0048) 範囲 `[['008d0048', '008d0053']]`
  - `FALL_THROUGH` [`008d0050`](#insn-008d0050) → [`008d0054`](#insn-008d0054)
- ブロック [`008d0054`](#insn-008d0054) 範囲 `[['008d0054', '008d0057']]`
  - `CONDITIONAL_JUMP` [`008d0054`](#insn-008d0054) → [`008d0020`](#insn-008d0020)
  - `FALL_THROUGH` [`008d0054`](#insn-008d0054) → [`008d0058`](#insn-008d0058)
- ブロック [`008d0058`](#insn-008d0058) 範囲 `[['008d0058', '008d0067']]`
  - `UNCONDITIONAL_JUMP` [`008d0064`](#insn-008d0064) → [`008d002c`](#insn-008d002c)
- ブロック [`008d0068`](#insn-008d0068) 範囲 `[['008d0068', '008d006f']]`
  - `CONDITIONAL_JUMP` [`008d006c`](#insn-008d006c) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008d006c`](#insn-008d006c) → [`008d0070`](#insn-008d0070)
- ブロック [`008d0070`](#insn-008d0070) 範囲 `[['008d0070', '008d0073']]`
  - `FALL_THROUGH` [`008d0070`](#insn-008d0070) → [`008d0074`](#insn-008d0074)
- ブロック [`008d0074`](#insn-008d0074) 範囲 `[['008d0074', '008d0093']]`
  - `CONDITIONAL_JUMP` [`008d0090`](#insn-008d0090) → [`008d0074`](#insn-008d0074)
  - `FALL_THROUGH` [`008d0090`](#insn-008d0090) → [`008d0094`](#insn-008d0094)
- ブロック [`008d0094`](#insn-008d0094) 範囲 `[['008d0094', '008d0097']]`
  - `UNCONDITIONAL_JUMP` [`008d0094`](#insn-008d0094) → [`008d00c4`](#insn-008d00c4)
- ブロック [`008d0098`](#insn-008d0098) 範囲 `[['008d0098', '008d009f']]`
  - `CONDITIONAL_JUMP` [`008d009c`](#insn-008d009c) → [`008d00c4`](#insn-008d00c4)
  - `FALL_THROUGH` [`008d009c`](#insn-008d009c) → [`008d00a0`](#insn-008d00a0)
- ブロック [`008d00a0`](#insn-008d00a0) 範囲 `[['008d00a0', '008d00a3']]`
  - `FALL_THROUGH` [`008d00a0`](#insn-008d00a0) → [`008d00a4`](#insn-008d00a4)
- ブロック [`008d00a4`](#insn-008d00a4) 範囲 `[['008d00a4', '008d00bb']]`
  - `FALL_THROUGH` [`008d00b8`](#insn-008d00b8) → [`008d00bc`](#insn-008d00bc)
- ブロック [`008d00bc`](#insn-008d00bc) 範囲 `[['008d00bc', '008d00c3']]`
  - `CONDITIONAL_JUMP` [`008d00c0`](#insn-008d00c0) → [`008d00a4`](#insn-008d00a4)
  - `FALL_THROUGH` [`008d00c0`](#insn-008d00c0) → [`008d00c4`](#insn-008d00c4)
- ブロック [`008d00c4`](#insn-008d00c4) 範囲 `[['008d00c4', '008d00db']]`

## 命令位置別の参照

- [`008cfddc`](#insn-008cfddc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfde0`](#insn-008cfde0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfde4`](#insn-008cfde4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfde8`](#insn-008cfde8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfdec`](#insn-008cfdec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfdf4`](#insn-008cfdf4) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe08`](#insn-008cfe08) → [`008cfe2c`](#insn-008cfe2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe10`](#insn-008cfe10) → [`008cfe6c`](#insn-008cfe6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe28`](#insn-008cfe28) → [`008cffc8`](#insn-008cffc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe48`](#insn-008cfe48) → [`008cffb0`](#insn-008cffb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe68`](#insn-008cfe68) → [`008cffc8`](#insn-008cffc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe70`](#insn-008cfe70) → [`008cffd8`](#insn-008cffd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe78`](#insn-008cfe78) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfe90`](#insn-008cfe90) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfea0`](#insn-008cfea0) → [`008cfec4`](#insn-008cfec4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfec0`](#insn-008cfec0) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfee0`](#insn-008cfee0) → [`008cfea4`](#insn-008cfea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfef8`](#insn-008cfef8) → [`008cff70`](#insn-008cff70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff00`](#insn-008cff00) → [`008cff0c`](#insn-008cff0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff08`](#insn-008cff08) → [`008cff6c`](#insn-008cff6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff28`](#insn-008cff28) → [`008cff70`](#insn-008cff70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff3c`](#insn-008cff3c) → [`008cff04`](#insn-008cff04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff48`](#insn-008cff48) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`008cff4c`](#insn-008cff4c) → [`008cff04`](#insn-008cff04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff64`](#insn-008cff64) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`008cff68`](#insn-008cff68) → [`008cff04`](#insn-008cff04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff80`](#insn-008cff80) → [`008cfeb0`](#insn-008cfeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cff8c`](#insn-008cff8c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`008cff90`](#insn-008cff90) → [`008cfeb0`](#insn-008cfeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cffa8`](#insn-008cffa8) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`008cffac`](#insn-008cffac) → [`008cfeb0`](#insn-008cfeb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cffd4`](#insn-008cffd4) → [`008d00c4`](#insn-008d00c4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008cfffc`](#insn-008cfffc) → [`008cf92c`](008cf92c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008cf92c` · 推定シンボル `None` · 推定型 `None`
- [`008d0014`](#insn-008d0014) → [`008cf92c`](008cf92c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008cf92c` · 推定シンボル `None` · 推定型 `None`
- [`008d001c`](#insn-008d001c) → [`008d0038`](#insn-008d0038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d0034`](#insn-008d0034) → [`008d0098`](#insn-008d0098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d003c`](#insn-008d003c) → [`008d0068`](#insn-008d0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d0054`](#insn-008d0054) → [`008d0020`](#insn-008d0020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d0064`](#insn-008d0064) → [`008d002c`](#insn-008d002c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d006c`](#insn-008d006c) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d0090`](#insn-008d0090) → [`008d0074`](#insn-008d0074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d0094`](#insn-008d0094) → [`008d00c4`](#insn-008d00c4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d009c`](#insn-008d009c) → [`008d00c4`](#insn-008d00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00c0`](#insn-008d00c0) → [`008d00a4`](#insn-008d00a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00c4`](#insn-008d00c4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00c8`](#insn-008d00c8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00cc`](#insn-008d00cc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00d0`](#insn-008d00d0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008d00d4`](#insn-008d00d4) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008cfddc`](#insn-008cfddc)

~~~json
{
  "source": "008cfddc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfde0`](#insn-008cfde0)

~~~json
{
  "source": "008cfde0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfde4`](#insn-008cfde4)

~~~json
{
  "source": "008cfde4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfde8`](#insn-008cfde8)

~~~json
{
  "source": "008cfde8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfdec`](#insn-008cfdec)

~~~json
{
  "source": "008cfdec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfdf4`](#insn-008cfdf4)

~~~json
{
  "source": "008cfdf4",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe08`](#insn-008cfe08)

~~~json
{
  "source": "008cfe08",
  "target": "008cfe2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe10`](#insn-008cfe10)

~~~json
{
  "source": "008cfe10",
  "target": "008cfe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe28`](#insn-008cfe28)

~~~json
{
  "source": "008cfe28",
  "target": "008cffc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe48`](#insn-008cfe48)

~~~json
{
  "source": "008cfe48",
  "target": "008cffb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe68`](#insn-008cfe68)

~~~json
{
  "source": "008cfe68",
  "target": "008cffc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe70`](#insn-008cfe70)

~~~json
{
  "source": "008cfe70",
  "target": "008cffd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe78`](#insn-008cfe78)

~~~json
{
  "source": "008cfe78",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfe90`](#insn-008cfe90)

~~~json
{
  "source": "008cfe90",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfea0`](#insn-008cfea0)

~~~json
{
  "source": "008cfea0",
  "target": "008cfec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfec0`](#insn-008cfec0)

~~~json
{
  "source": "008cfec0",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfee0`](#insn-008cfee0)

~~~json
{
  "source": "008cfee0",
  "target": "008cfea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfef8`](#insn-008cfef8)

~~~json
{
  "source": "008cfef8",
  "target": "008cff70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff00`](#insn-008cff00)

~~~json
{
  "source": "008cff00",
  "target": "008cff0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff08`](#insn-008cff08)

~~~json
{
  "source": "008cff08",
  "target": "008cff6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff28`](#insn-008cff28)

~~~json
{
  "source": "008cff28",
  "target": "008cff70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff3c`](#insn-008cff3c)

~~~json
{
  "source": "008cff3c",
  "target": "008cff04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff48`](#insn-008cff48)

~~~json
{
  "source": "008cff48",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cff4c`](#insn-008cff4c)

~~~json
{
  "source": "008cff4c",
  "target": "008cff04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff64`](#insn-008cff64)

~~~json
{
  "source": "008cff64",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cff68`](#insn-008cff68)

~~~json
{
  "source": "008cff68",
  "target": "008cff04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff80`](#insn-008cff80)

~~~json
{
  "source": "008cff80",
  "target": "008cfeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cff8c`](#insn-008cff8c)

~~~json
{
  "source": "008cff8c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cff90`](#insn-008cff90)

~~~json
{
  "source": "008cff90",
  "target": "008cfeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cffa8`](#insn-008cffa8)

~~~json
{
  "source": "008cffa8",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008cffac`](#insn-008cffac)

~~~json
{
  "source": "008cffac",
  "target": "008cfeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cffd4`](#insn-008cffd4)

~~~json
{
  "source": "008cffd4",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008cfffc`](#insn-008cfffc)

~~~json
{
  "source": "008cfffc",
  "target": "008cf92c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008d0014`](#insn-008d0014)

~~~json
{
  "source": "008d0014",
  "target": "008cf92c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008d001c`](#insn-008d001c)

~~~json
{
  "source": "008d001c",
  "target": "008d0038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d0034`](#insn-008d0034)

~~~json
{
  "source": "008d0034",
  "target": "008d0098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d003c`](#insn-008d003c)

~~~json
{
  "source": "008d003c",
  "target": "008d0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d0054`](#insn-008d0054)

~~~json
{
  "source": "008d0054",
  "target": "008d0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d0064`](#insn-008d0064)

~~~json
{
  "source": "008d0064",
  "target": "008d002c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d006c`](#insn-008d006c)

~~~json
{
  "source": "008d006c",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d0090`](#insn-008d0090)

~~~json
{
  "source": "008d0090",
  "target": "008d0074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d0094`](#insn-008d0094)

~~~json
{
  "source": "008d0094",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d009c`](#insn-008d009c)

~~~json
{
  "source": "008d009c",
  "target": "008d00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00c0`](#insn-008d00c0)

~~~json
{
  "source": "008d00c0",
  "target": "008d00a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00c4`](#insn-008d00c4)

~~~json
{
  "source": "008d00c4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00c8`](#insn-008d00c8)

~~~json
{
  "source": "008d00c8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00cc`](#insn-008d00cc)

~~~json
{
  "source": "008d00cc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00d0`](#insn-008d00d0)

~~~json
{
  "source": "008d00d0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008d00d4`](#insn-008d00d4)

~~~json
{
  "source": "008d00d4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
