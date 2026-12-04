# 009ffbbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009ff854`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0031.md#compare-dda3b9ca067376904f5d7be54379ec3b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009ffbbc",
  "name": "FUN_009ffbbc",
  "size": 712,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f2f3d44da0ea31287b75382eea02ca58a93ea0fc7cdea779a8e46984f78b6417",
  "source_text_sha256": "f2f3d44da0ea31287b75382eea02ca58a93ea0fc7cdea779a8e46984f78b6417",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009ffbbc",
        "009ffe83"
      ]
    ],
    "bytes_sha256": "59617cf1d3fd130d738e835e519356f7689ebf80503250741df1eed432e1ebb7",
    "instruction_count": 178,
    "instruction_bytes": 712,
    "body_bytes": 712,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [009fab84](../009fa/009fab84.md)
- [009ffbbc](../009ff/009ffbbc.md)
- [009ffe84](../009ff/009ffe84.md)

## 呼び出し先

- [009ffbbc](../009ff/009ffbbc.md)
- [009ffe84](../009ff/009ffe84.md)
- [00a000fc](../00a00/00a000fc.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5000 bytes

~~~c

void FUN_009ffbbc(undefined8 *param_1,undefined8 *param_2,ulong param_3,undefined8 *param_4,
                 long param_5)

{
  undefined4 uVar1;
  long lVar2;
  long lVar3;
  long lVar4;
  undefined8 *puVar5;
  undefined8 *puVar6;
  undefined4 uVar7;
  undefined8 uVar8;
  int iVar9;
  long lVar10;
  ulong uVar11;
  undefined8 *puVar12;
  long lVar13;
  undefined8 *puVar14;
  
  lVar2 = tpidr_el0;
  lVar3 = *(long *)(lVar2 + 0x28);
  if (1 < param_3) {
    if (param_3 == 2) {
      if (*(int *)(param_2 + -1) < *(int *)((long)param_1 + 4)) {
        uVar8 = *param_1;
        uVar7 = *(undefined4 *)((long)param_2 + -4);
        *param_1 = *(undefined8 *)((long)param_2 + -0xc);
        uVar1 = *(undefined4 *)(param_1 + 1);
        *(undefined4 *)(param_1 + 1) = uVar7;
        *(undefined8 *)((long)param_2 + -0xc) = uVar8;
        *(undefined4 *)((long)param_2 + -4) = uVar1;
      }
    }
    else if ((long)param_3 < 0x81) {
      if ((param_1 != param_2) && ((undefined8 *)((long)param_1 + 0xc) != param_2)) {
        lVar4 = 0;
        puVar6 = (undefined8 *)((long)param_1 + 0xc);
        puVar5 = param_1;
        do {
          puVar12 = puVar6;
          uVar8 = *puVar12;
          iVar9 = (int)((ulong)uVar8 >> 0x20);
          if (iVar9 < *(int *)((long)puVar5 + 4)) {
            uVar7 = *(undefined4 *)((long)puVar5 + 0x14);
            lVar13 = lVar4;
            do {
              lVar10 = lVar13;
              puVar6 = (undefined8 *)((long)param_1 + lVar10);
              *(undefined8 *)((long)puVar6 + 0xc) = *puVar6;
              *(undefined4 *)((long)puVar6 + 0x14) = *(undefined4 *)(puVar6 + 1);
              puVar5 = param_1;
              if (lVar10 == 0) goto LAB_009ffc88;
              lVar13 = lVar10 + -0xc;
            } while (iVar9 < *(int *)(puVar6 + -1));
            puVar5 = (undefined8 *)((long)param_1 + lVar10);
LAB_009ffc88:
            *puVar5 = uVar8;
            *(undefined4 *)(puVar5 + 1) = uVar7;
          }
          lVar4 = lVar4 + 0xc;
          puVar6 = (undefined8 *)((long)puVar12 + 0xc);
          puVar5 = puVar12;
        } while ((undefined8 *)((long)puVar12 + 0xc) != param_2);
      }
    }
    else {
      uVar11 = param_3 >> 1;
      lVar4 = (long)param_1 + uVar11 * 0xc;
      lVar13 = param_3 - uVar11;
      if (param_5 < (long)param_3) {
        FUN_009ffbbc(param_1,lVar4,uVar11);
        FUN_009ffbbc(lVar4,param_2,lVar13,param_4,param_5);
                    /* try { // try from 009ffd4c to 00affecb has its CatchHandler @ 009ffd4c
                       catch() { ... } // from try @ 009ffd4c with catch @ 009ffd4c
                       catch() { ... } // from try @ 009ffed4 with catch @ 009ffd4c
                       catch() { ... } // from try @ 009fff58 with catch @ 009ffd4c
                       catch() { ... } // from try @ 009fffc4 with catch @ 009ffd4c */
        if (*(long *)(lVar2 + 0x28) == lVar3) {
          FUN_00a000fc(param_1,lVar4,param_2,uVar11,lVar13,param_4,param_5);
          return;
        }
        goto LAB_009ffe80;
      }
      FUN_009ffe84(param_1,lVar4,uVar11);
      puVar12 = (undefined8 *)((long)param_4 + uVar11 * 0xc);
      FUN_009ffe84(lVar4,param_2,lVar13,puVar12);
      puVar5 = (undefined8 *)((long)param_4 + param_3 * 0xc);
      puVar6 = puVar12;
      do {
        if (puVar6 == puVar5) {
          if (param_4 != puVar12) {
            lVar4 = 0;
            do {
              puVar6 = (undefined8 *)((long)param_4 + lVar4);
              puVar5 = (undefined8 *)((long)param_1 + lVar4);
              lVar4 = lVar4 + 0xc;
              uVar8 = *puVar6;
              *(undefined4 *)(puVar5 + 1) = *(undefined4 *)(puVar6 + 1);
              *puVar5 = uVar8;
            } while ((undefined8 *)((long)param_4 + lVar4) != puVar12);
          }
          goto LAB_009ffbf0;
        }
        if (*(int *)((long)puVar6 + 4) < *(int *)((long)param_4 + 4)) {
          uVar7 = *(undefined4 *)(puVar6 + 1);
          uVar8 = *puVar6;
          puVar6 = (undefined8 *)((long)puVar6 + 0xc);
          puVar14 = param_4;
        }
        else {
          uVar7 = *(undefined4 *)(param_4 + 1);
          puVar14 = (undefined8 *)((long)param_4 + 0xc);
          uVar8 = *param_4;
        }
        *(undefined4 *)(param_1 + 1) = uVar7;
        *param_1 = uVar8;
        param_1 = (undefined8 *)((long)param_1 + 0xc);
        param_4 = puVar14;
      } while (puVar14 != puVar12);
      if (puVar6 != puVar5) {
        lVar4 = 0;
        do {
          puVar12 = (undefined8 *)((long)puVar6 + lVar4);
          puVar14 = (undefined8 *)((long)param_1 + lVar4);
          lVar4 = lVar4 + 0xc;
          uVar8 = *puVar12;
          *(undefined4 *)(puVar14 + 1) = *(undefined4 *)(puVar12 + 1);
          *puVar14 = uVar8;
        } while ((undefined8 *)((long)puVar6 + lVar4) != puVar5);
      }
    }
  }
LAB_009ffbf0:
  if (*(long *)(lVar2 + 0x28) == lVar3) {
    return;
  }
LAB_009ffe80:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009ffbbc"></a> `009ffbbc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-009ffbc0"></a> `009ffbc0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ffbc4"></a> `009ffbc4` | `fb 1b 00 f9` | str x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ffbc8"></a> `009ffbc8` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ffbcc"></a> `009ffbcc` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ffbd0"></a> `009ffbd0` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009ffbd4"></a> `009ffbd4` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009ffbd8"></a> `009ffbd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-009ffbdc"></a> `009ffbdc` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009ffbe0"></a> `009ffbe0` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-009ffbe4"></a> `009ffbe4` | `5f 08 00 f1` | cmp x2,#0x2 | `FALL_THROUGH`
<a id="insn-009ffbe8"></a> `009ffbe8` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009ffbec"></a> `009ffbec` | `a2 01 00 54` | b.cs 0x009ffc20 | `CONDITIONAL_JUMP`
<a id="insn-009ffbf0"></a> `009ffbf0` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-009ffbf4"></a> `009ffbf4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009ffbf8"></a> `009ffbf8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ffbfc"></a> `009ffbfc` | `21 14 00 54` | b.ne 0x009ffe80 | `CONDITIONAL_JUMP`
<a id="insn-009ffc00"></a> `009ffc00` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009ffc04"></a> `009ffc04` | `fb 1b 40 f9` | ldr x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ffc08"></a> `009ffc08` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009ffc0c"></a> `009ffc0c` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ffc10"></a> `009ffc10` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ffc14"></a> `009ffc14` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ffc18"></a> `009ffc18` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-009ffc1c"></a> `009ffc1c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009ffc20"></a> `009ffc20` | `e1 01 00 54` | b.ne 0x009ffc5c | `CONDITIONAL_JUMP`
<a id="insn-009ffc24"></a> `009ffc24` | `28 80 5f b8` | ldur w8,[x1, #-0x8] | `FALL_THROUGH`
<a id="insn-009ffc28"></a> `009ffc28` | `09 04 40 b9` | ldr w9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-009ffc2c"></a> `009ffc2c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-009ffc30"></a> `009ffc30` | `0a fe ff 54` | b.ge 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffc34"></a> `009ffc34` | `28 30 00 d1` | sub x8,x1,#0xc | `FALL_THROUGH`
<a id="insn-009ffc38"></a> `009ffc38` | `0b 00 40 f9` | ldr x11,[x0] | `FALL_THROUGH`
<a id="insn-009ffc3c"></a> `009ffc3c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009ffc40"></a> `009ffc40` | `0a 09 40 b9` | ldr w10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-009ffc44"></a> `009ffc44` | `09 00 00 f9` | str x9,[x0] | `FALL_THROUGH`
<a id="insn-009ffc48"></a> `009ffc48` | `09 08 40 b9` | ldr w9,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-009ffc4c"></a> `009ffc4c` | `0a 08 00 b9` | str w10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-009ffc50"></a> `009ffc50` | `0b 01 00 f9` | str x11,[x8] | `FALL_THROUGH`
<a id="insn-009ffc54"></a> `009ffc54` | `09 09 00 b9` | str w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-009ffc58"></a> `009ffc58` | `e6 ff ff 17` | b 0x009ffbf0 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffc5c"></a> `009ffc5c` | `5f 00 02 f1` | cmp x2,#0x80 | `FALL_THROUGH`
<a id="insn-009ffc60"></a> `009ffc60` | `cc 04 00 54` | b.gt 0x009ffcf8 | `CONDITIONAL_JUMP`
<a id="insn-009ffc64"></a> `009ffc64` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-009ffc68"></a> `009ffc68` | `40 fc ff 54` | b.eq 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffc6c"></a> `009ffc6c` | `0a 30 00 91` | add x10,x0,#0xc | `FALL_THROUGH`
<a id="insn-009ffc70"></a> `009ffc70` | `5f 01 01 eb` | cmp x10,x1 | `FALL_THROUGH`
<a id="insn-009ffc74"></a> `009ffc74` | `e0 fb ff 54` | b.eq 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffc78"></a> `009ffc78` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-009ffc7c"></a> `009ffc7c` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-009ffc80"></a> `009ffc80` | `09 00 00 14` | b 0x009ffca4 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffc84"></a> `009ffc84` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-009ffc88"></a> `009ffc88` | `8a 01 00 f9` | str x10,[x12] | `FALL_THROUGH`
<a id="insn-009ffc8c"></a> `009ffc8c` | `8b 09 00 b9` | str w11,[x12, #0x8] | `FALL_THROUGH`
<a id="insn-009ffc90"></a> `009ffc90` | `2a 31 00 91` | add x10,x9,#0xc | `FALL_THROUGH`
<a id="insn-009ffc94"></a> `009ffc94` | `08 31 00 91` | add x8,x8,#0xc | `FALL_THROUGH`
<a id="insn-009ffc98"></a> `009ffc98` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-009ffc9c"></a> `009ffc9c` | `5f 01 01 eb` | cmp x10,x1 | `FALL_THROUGH`
<a id="insn-009ffca0"></a> `009ffca0` | `80 fa ff 54` | b.eq 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffca4"></a> `009ffca4` | `e9 03 0a aa` | mov x9,x10 | `FALL_THROUGH`
<a id="insn-009ffca8"></a> `009ffca8` | `4a 01 40 f9` | ldr x10,[x10] | `FALL_THROUGH`
<a id="insn-009ffcac"></a> `009ffcac` | `6d 05 40 b9` | ldr w13,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-009ffcb0"></a> `009ffcb0` | `4c fd 60 d3` | lsr x12,x10,#0x20 | `FALL_THROUGH`
<a id="insn-009ffcb4"></a> `009ffcb4` | `9f 01 0d 6b` | cmp w12,w13 | `FALL_THROUGH`
<a id="insn-009ffcb8"></a> `009ffcb8` | `ca fe ff 54` | b.ge 0x009ffc90 | `CONDITIONAL_JUMP`
<a id="insn-009ffcbc"></a> `009ffcbc` | `6b 15 40 b9` | ldr w11,[x11, #0x14] | `FALL_THROUGH`
<a id="insn-009ffcc0"></a> `009ffcc0` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-009ffcc4"></a> `009ffcc4` | `0e 00 0d 8b` | add x14,x0,x13 | `FALL_THROUGH`
<a id="insn-009ffcc8"></a> `009ffcc8` | `cf 01 40 f9` | ldr x15,[x14] | `FALL_THROUGH`
<a id="insn-009ffccc"></a> `009ffccc` | `d0 09 40 b9` | ldr w16,[x14, #0x8] | `FALL_THROUGH`
<a id="insn-009ffcd0"></a> `009ffcd0` | `cf c1 00 f8` | stur x15,[x14, #0xc] | `FALL_THROUGH`
<a id="insn-009ffcd4"></a> `009ffcd4` | `d0 15 00 b9` | str w16,[x14, #0x14] | `FALL_THROUGH`
<a id="insn-009ffcd8"></a> `009ffcd8` | `6d fd ff b4` | cbz x13,0x009ffc84 | `CONDITIONAL_JUMP`
<a id="insn-009ffcdc"></a> `009ffcdc` | `ce 81 5f b8` | ldur w14,[x14, #-0x8] | `FALL_THROUGH`
<a id="insn-009ffce0"></a> `009ffce0` | `ad 31 00 d1` | sub x13,x13,#0xc | `FALL_THROUGH`
<a id="insn-009ffce4"></a> `009ffce4` | `9f 01 0e 6b` | cmp w12,w14 | `FALL_THROUGH`
<a id="insn-009ffce8"></a> `009ffce8` | `eb fe ff 54` | b.lt 0x009ffcc4 | `CONDITIONAL_JUMP`
<a id="insn-009ffcec"></a> `009ffcec` | `0c 00 0d 8b` | add x12,x0,x13 | `FALL_THROUGH`
<a id="insn-009ffcf0"></a> `009ffcf0` | `8c 31 00 91` | add x12,x12,#0xc | `FALL_THROUGH`
<a id="insn-009ffcf4"></a> `009ffcf4` | `e5 ff ff 17` | b 0x009ffc88 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffcf8"></a> `009ffcf8` | `53 fc 41 d3` | lsr x19,x2,#0x1 | `FALL_THROUGH`
<a id="insn-009ffcfc"></a> `009ffcfc` | `88 01 80 52` | mov w8,#0xc | `FALL_THROUGH`
<a id="insn-009ffd00"></a> `009ffd00` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-009ffd04"></a> `009ffd04` | `5f 00 04 eb` | cmp x2,x4 | `FALL_THROUGH`
<a id="insn-009ffd08"></a> `009ffd08` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-009ffd0c"></a> `009ffd0c` | `75 02 08 9b` | madd x21,x19,x8,x0 | `FALL_THROUGH`
<a id="insn-009ffd10"></a> `009ffd10` | `56 00 13 cb` | sub x22,x2,x19 | `FALL_THROUGH`
<a id="insn-009ffd14"></a> `009ffd14` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-009ffd18"></a> `009ffd18` | `0d 04 00 54` | b.le 0x009ffd98 | `CONDITIONAL_JUMP`
<a id="insn-009ffd1c"></a> `009ffd1c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-009ffd20"></a> `009ffd20` | `f9 03 03 aa` | mov x25,x3 | `FALL_THROUGH`
<a id="insn-009ffd24"></a> `009ffd24` | `fa 03 04 aa` | mov x26,x4 | `FALL_THROUGH`
<a id="insn-009ffd28"></a> `009ffd28` | `a5 ff ff 97` | bl 0x009ffbbc | `UNCONDITIONAL_CALL`
<a id="insn-009ffd2c"></a> `009ffd2c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009ffd30"></a> `009ffd30` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-009ffd34"></a> `009ffd34` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-009ffd38"></a> `009ffd38` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-009ffd3c"></a> `009ffd3c` | `e4 03 1a aa` | mov x4,x26 | `FALL_THROUGH`
<a id="insn-009ffd40"></a> `009ffd40` | `f8 03 19 aa` | mov x24,x25 | `FALL_THROUGH`
<a id="insn-009ffd44"></a> `009ffd44` | `f9 03 1a aa` | mov x25,x26 | `FALL_THROUGH`
<a id="insn-009ffd48"></a> `009ffd48` | `9d ff ff 97` | bl 0x009ffbbc | `UNCONDITIONAL_CALL`
<a id="insn-009ffd4c"></a> `009ffd4c` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-009ffd50"></a> `009ffd50` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009ffd54"></a> `009ffd54` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009ffd58"></a> `009ffd58` | `41 09 00 54` | b.ne 0x009ffe80 | `CONDITIONAL_JUMP`
<a id="insn-009ffd5c"></a> `009ffd5c` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-009ffd60"></a> `009ffd60` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-009ffd64"></a> `009ffd64` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-009ffd68"></a> `009ffd68` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-009ffd6c"></a> `009ffd6c` | `e4 03 16 aa` | mov x4,x22 | `FALL_THROUGH`
<a id="insn-009ffd70"></a> `009ffd70` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-009ffd74"></a> `009ffd74` | `e6 03 19 aa` | mov x6,x25 | `FALL_THROUGH`
<a id="insn-009ffd78"></a> `009ffd78` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009ffd7c"></a> `009ffd7c` | `fb 1b 40 f9` | ldr x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009ffd80"></a> `009ffd80` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009ffd84"></a> `009ffd84` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009ffd88"></a> `009ffd88` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009ffd8c"></a> `009ffd8c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009ffd90"></a> `009ffd90` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-009ffd94"></a> `009ffd94` | `da 00 00 14` | b 0x00a000fc | `CALL_TERMINATOR`
<a id="insn-009ffd98"></a> `009ffd98` | `f9 03 02 aa` | mov x25,x2 | `FALL_THROUGH`
<a id="insn-009ffd9c"></a> `009ffd9c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-009ffda0"></a> `009ffda0` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-009ffda4"></a> `009ffda4` | `38 00 00 94` | bl 0x009ffe84 | `UNCONDITIONAL_CALL`
<a id="insn-009ffda8"></a> `009ffda8` | `9a 01 80 52` | mov w26,#0xc | `FALL_THROUGH`
<a id="insn-009ffdac"></a> `009ffdac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009ffdb0"></a> `009ffdb0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-009ffdb4"></a> `009ffdb4` | `73 62 1a 9b` | madd x19,x19,x26,x24 | `FALL_THROUGH`
<a id="insn-009ffdb8"></a> `009ffdb8` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-009ffdbc"></a> `009ffdbc` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-009ffdc0"></a> `009ffdc0` | `31 00 00 94` | bl 0x009ffe84 | `UNCONDITIONAL_CALL`
<a id="insn-009ffdc4"></a> `009ffdc4` | `28 63 1a 9b` | madd x8,x25,x26,x24 | `FALL_THROUGH`
<a id="insn-009ffdc8"></a> `009ffdc8` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-009ffdcc"></a> `009ffdcc` | `08 00 00 14` | b 0x009ffdec | `UNCONDITIONAL_JUMP`
<a id="insn-009ffdd0"></a> `009ffdd0` | `0a 0b 40 b9` | ldr w10,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-009ffdd4"></a> `009ffdd4` | `0b c7 40 f8` | ldr x11,[x24], #0xc | `FALL_THROUGH`
<a id="insn-009ffdd8"></a> `009ffdd8` | `ea 0a 00 b9` | str w10,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-009ffddc"></a> `009ffddc` | `eb 02 00 f9` | str x11,[x23] | `FALL_THROUGH`
<a id="insn-009ffde0"></a> `009ffde0` | `1f 03 13 eb` | cmp x24,x19 | `FALL_THROUGH`
<a id="insn-009ffde4"></a> `009ffde4` | `f7 32 00 91` | add x23,x23,#0xc | `FALL_THROUGH`
<a id="insn-009ffde8"></a> `009ffde8` | `00 03 00 54` | b.eq 0x009ffe48 | `CONDITIONAL_JUMP`
<a id="insn-009ffdec"></a> `009ffdec` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-009ffdf0"></a> `009ffdf0` | `00 01 00 54` | b.eq 0x009ffe10 | `CONDITIONAL_JUMP`
<a id="insn-009ffdf4"></a> `009ffdf4` | `2a 05 40 b9` | ldr w10,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-009ffdf8"></a> `009ffdf8` | `0b 07 40 b9` | ldr w11,[x24, #0x4] | `FALL_THROUGH`
<a id="insn-009ffdfc"></a> `009ffdfc` | `5f 01 0b 6b` | cmp w10,w11 | `FALL_THROUGH`
<a id="insn-009ffe00"></a> `009ffe00` | `8a fe ff 54` | b.ge 0x009ffdd0 | `CONDITIONAL_JUMP`
<a id="insn-009ffe04"></a> `009ffe04` | `2a 09 40 b9` | ldr w10,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-009ffe08"></a> `009ffe08` | `2b c5 40 f8` | ldr x11,[x9], #0xc | `FALL_THROUGH`
<a id="insn-009ffe0c"></a> `009ffe0c` | `f3 ff ff 17` | b 0x009ffdd8 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffe10"></a> `009ffe10` | `1f 03 13 eb` | cmp x24,x19 | `FALL_THROUGH`
<a id="insn-009ffe14"></a> `009ffe14` | `e0 ee ff 54` | b.eq 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffe18"></a> `009ffe18` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-009ffe1c"></a> `009ffe1c` | `09 03 08 8b` | add x9,x24,x8 | `FALL_THROUGH`
<a id="insn-009ffe20"></a> `009ffe20` | `ea 02 08 8b` | add x10,x23,x8 | `FALL_THROUGH`
<a id="insn-009ffe24"></a> `009ffe24` | `08 31 00 91` | add x8,x8,#0xc | `FALL_THROUGH`
<a id="insn-009ffe28"></a> `009ffe28` | `2b 09 40 b9` | ldr w11,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-009ffe2c"></a> `009ffe2c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-009ffe30"></a> `009ffe30` | `0c 03 08 8b` | add x12,x24,x8 | `FALL_THROUGH`
<a id="insn-009ffe34"></a> `009ffe34` | `9f 01 13 eb` | cmp x12,x19 | `FALL_THROUGH`
<a id="insn-009ffe38"></a> `009ffe38` | `4b 09 00 b9` | str w11,[x10, #0x8] | `FALL_THROUGH`
<a id="insn-009ffe3c"></a> `009ffe3c` | `49 01 00 f9` | str x9,[x10] | `FALL_THROUGH`
<a id="insn-009ffe40"></a> `009ffe40` | `e1 fe ff 54` | b.ne 0x009ffe1c | `CONDITIONAL_JUMP`
<a id="insn-009ffe44"></a> `009ffe44` | `6b ff ff 17` | b 0x009ffbf0 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffe48"></a> `009ffe48` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-009ffe4c"></a> `009ffe4c` | `20 ed ff 54` | b.eq 0x009ffbf0 | `CONDITIONAL_JUMP`
<a id="insn-009ffe50"></a> `009ffe50` | `ea 03 1f aa` | mov x10,xzr | `FALL_THROUGH`
<a id="insn-009ffe54"></a> `009ffe54` | `2b 01 0a 8b` | add x11,x9,x10 | `FALL_THROUGH`
<a id="insn-009ffe58"></a> `009ffe58` | `ec 02 0a 8b` | add x12,x23,x10 | `FALL_THROUGH`
<a id="insn-009ffe5c"></a> `009ffe5c` | `4a 31 00 91` | add x10,x10,#0xc | `FALL_THROUGH`
<a id="insn-009ffe60"></a> `009ffe60` | `6d 09 40 b9` | ldr w13,[x11, #0x8] | `FALL_THROUGH`
<a id="insn-009ffe64"></a> `009ffe64` | `6b 01 40 f9` | ldr x11,[x11] | `FALL_THROUGH`
<a id="insn-009ffe68"></a> `009ffe68` | `2e 01 0a 8b` | add x14,x9,x10 | `FALL_THROUGH`
<a id="insn-009ffe6c"></a> `009ffe6c` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-009ffe70"></a> `009ffe70` | `8d 09 00 b9` | str w13,[x12, #0x8] | `FALL_THROUGH`
<a id="insn-009ffe74"></a> `009ffe74` | `8b 01 00 f9` | str x11,[x12] | `FALL_THROUGH`
<a id="insn-009ffe78"></a> `009ffe78` | `e1 fe ff 54` | b.ne 0x009ffe54 | `CONDITIONAL_JUMP`
<a id="insn-009ffe7c"></a> `009ffe7c` | `5d ff ff 17` | b 0x009ffbf0 | `UNCONDITIONAL_JUMP`
<a id="insn-009ffe80"></a> `009ffe80` | `e4 64 09 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009ffbbc`](#insn-009ffbbc) 範囲 `[['009ffbbc', '009ffbef']]`
  - `CONDITIONAL_JUMP` [`009ffbec`](#insn-009ffbec) → [`009ffc20`](#insn-009ffc20)
  - `FALL_THROUGH` [`009ffbec`](#insn-009ffbec) → [`009ffbf0`](#insn-009ffbf0)
- ブロック [`009ffbf0`](#insn-009ffbf0) 範囲 `[['009ffbf0', '009ffbff']]`
  - `CONDITIONAL_JUMP` [`009ffbfc`](#insn-009ffbfc) → [`009ffe80`](#insn-009ffe80)
  - `FALL_THROUGH` [`009ffbfc`](#insn-009ffbfc) → [`009ffc00`](#insn-009ffc00)
- ブロック [`009ffc00`](#insn-009ffc00) 範囲 `[['009ffc00', '009ffc1f']]`
- ブロック [`009ffc20`](#insn-009ffc20) 範囲 `[['009ffc20', '009ffc23']]`
  - `CONDITIONAL_JUMP` [`009ffc20`](#insn-009ffc20) → [`009ffc5c`](#insn-009ffc5c)
  - `FALL_THROUGH` [`009ffc20`](#insn-009ffc20) → [`009ffc24`](#insn-009ffc24)
- ブロック [`009ffc24`](#insn-009ffc24) 範囲 `[['009ffc24', '009ffc33']]`
  - `CONDITIONAL_JUMP` [`009ffc30`](#insn-009ffc30) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffc30`](#insn-009ffc30) → [`009ffc34`](#insn-009ffc34)
- ブロック [`009ffc34`](#insn-009ffc34) 範囲 `[['009ffc34', '009ffc5b']]`
  - `UNCONDITIONAL_JUMP` [`009ffc58`](#insn-009ffc58) → [`009ffbf0`](#insn-009ffbf0)
- ブロック [`009ffc5c`](#insn-009ffc5c) 範囲 `[['009ffc5c', '009ffc63']]`
  - `CONDITIONAL_JUMP` [`009ffc60`](#insn-009ffc60) → [`009ffcf8`](#insn-009ffcf8)
  - `FALL_THROUGH` [`009ffc60`](#insn-009ffc60) → [`009ffc64`](#insn-009ffc64)
- ブロック [`009ffc64`](#insn-009ffc64) 範囲 `[['009ffc64', '009ffc6b']]`
  - `CONDITIONAL_JUMP` [`009ffc68`](#insn-009ffc68) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffc68`](#insn-009ffc68) → [`009ffc6c`](#insn-009ffc6c)
- ブロック [`009ffc6c`](#insn-009ffc6c) 範囲 `[['009ffc6c', '009ffc77']]`
  - `CONDITIONAL_JUMP` [`009ffc74`](#insn-009ffc74) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffc74`](#insn-009ffc74) → [`009ffc78`](#insn-009ffc78)
- ブロック [`009ffc78`](#insn-009ffc78) 範囲 `[['009ffc78', '009ffc83']]`
  - `UNCONDITIONAL_JUMP` [`009ffc80`](#insn-009ffc80) → [`009ffca4`](#insn-009ffca4)
- ブロック [`009ffc84`](#insn-009ffc84) 範囲 `[['009ffc84', '009ffc87']]`
  - `FALL_THROUGH` [`009ffc84`](#insn-009ffc84) → [`009ffc88`](#insn-009ffc88)
- ブロック [`009ffc88`](#insn-009ffc88) 範囲 `[['009ffc88', '009ffc8f']]`
  - `FALL_THROUGH` [`009ffc8c`](#insn-009ffc8c) → [`009ffc90`](#insn-009ffc90)
- ブロック [`009ffc90`](#insn-009ffc90) 範囲 `[['009ffc90', '009ffca3']]`
  - `CONDITIONAL_JUMP` [`009ffca0`](#insn-009ffca0) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffca0`](#insn-009ffca0) → [`009ffca4`](#insn-009ffca4)
- ブロック [`009ffca4`](#insn-009ffca4) 範囲 `[['009ffca4', '009ffcbb']]`
  - `CONDITIONAL_JUMP` [`009ffcb8`](#insn-009ffcb8) → [`009ffc90`](#insn-009ffc90)
  - `FALL_THROUGH` [`009ffcb8`](#insn-009ffcb8) → [`009ffcbc`](#insn-009ffcbc)
- ブロック [`009ffcbc`](#insn-009ffcbc) 範囲 `[['009ffcbc', '009ffcc3']]`
  - `FALL_THROUGH` [`009ffcc0`](#insn-009ffcc0) → [`009ffcc4`](#insn-009ffcc4)
- ブロック [`009ffcc4`](#insn-009ffcc4) 範囲 `[['009ffcc4', '009ffcdb']]`
  - `CONDITIONAL_JUMP` [`009ffcd8`](#insn-009ffcd8) → [`009ffc84`](#insn-009ffc84)
  - `FALL_THROUGH` [`009ffcd8`](#insn-009ffcd8) → [`009ffcdc`](#insn-009ffcdc)
- ブロック [`009ffcdc`](#insn-009ffcdc) 範囲 `[['009ffcdc', '009ffceb']]`
  - `CONDITIONAL_JUMP` [`009ffce8`](#insn-009ffce8) → [`009ffcc4`](#insn-009ffcc4)
  - `FALL_THROUGH` [`009ffce8`](#insn-009ffce8) → [`009ffcec`](#insn-009ffcec)
- ブロック [`009ffcec`](#insn-009ffcec) 範囲 `[['009ffcec', '009ffcf7']]`
  - `UNCONDITIONAL_JUMP` [`009ffcf4`](#insn-009ffcf4) → [`009ffc88`](#insn-009ffc88)
- ブロック [`009ffcf8`](#insn-009ffcf8) 範囲 `[['009ffcf8', '009ffd1b']]`
  - `CONDITIONAL_JUMP` [`009ffd18`](#insn-009ffd18) → [`009ffd98`](#insn-009ffd98)
  - `FALL_THROUGH` [`009ffd18`](#insn-009ffd18) → [`009ffd1c`](#insn-009ffd1c)
- ブロック [`009ffd1c`](#insn-009ffd1c) 範囲 `[['009ffd1c', '009ffd4b']]`
  - `FALL_THROUGH` [`009ffd48`](#insn-009ffd48) → [`009ffd4c`](#insn-009ffd4c)
- ブロック [`009ffd4c`](#insn-009ffd4c) 範囲 `[['009ffd4c', '009ffd5b']]`
  - `CONDITIONAL_JUMP` [`009ffd58`](#insn-009ffd58) → [`009ffe80`](#insn-009ffe80)
  - `FALL_THROUGH` [`009ffd58`](#insn-009ffd58) → [`009ffd5c`](#insn-009ffd5c)
- ブロック [`009ffd5c`](#insn-009ffd5c) 範囲 `[['009ffd5c', '009ffd97']]`
- ブロック [`009ffd98`](#insn-009ffd98) 範囲 `[['009ffd98', '009ffdcf']]`
  - `UNCONDITIONAL_JUMP` [`009ffdcc`](#insn-009ffdcc) → [`009ffdec`](#insn-009ffdec)
- ブロック [`009ffdd0`](#insn-009ffdd0) 範囲 `[['009ffdd0', '009ffdd7']]`
  - `FALL_THROUGH` [`009ffdd4`](#insn-009ffdd4) → [`009ffdd8`](#insn-009ffdd8)
- ブロック [`009ffdd8`](#insn-009ffdd8) 範囲 `[['009ffdd8', '009ffdeb']]`
  - `CONDITIONAL_JUMP` [`009ffde8`](#insn-009ffde8) → [`009ffe48`](#insn-009ffe48)
  - `FALL_THROUGH` [`009ffde8`](#insn-009ffde8) → [`009ffdec`](#insn-009ffdec)
- ブロック [`009ffdec`](#insn-009ffdec) 範囲 `[['009ffdec', '009ffdf3']]`
  - `CONDITIONAL_JUMP` [`009ffdf0`](#insn-009ffdf0) → [`009ffe10`](#insn-009ffe10)
  - `FALL_THROUGH` [`009ffdf0`](#insn-009ffdf0) → [`009ffdf4`](#insn-009ffdf4)
- ブロック [`009ffdf4`](#insn-009ffdf4) 範囲 `[['009ffdf4', '009ffe03']]`
  - `CONDITIONAL_JUMP` [`009ffe00`](#insn-009ffe00) → [`009ffdd0`](#insn-009ffdd0)
  - `FALL_THROUGH` [`009ffe00`](#insn-009ffe00) → [`009ffe04`](#insn-009ffe04)
- ブロック [`009ffe04`](#insn-009ffe04) 範囲 `[['009ffe04', '009ffe0f']]`
  - `UNCONDITIONAL_JUMP` [`009ffe0c`](#insn-009ffe0c) → [`009ffdd8`](#insn-009ffdd8)
- ブロック [`009ffe10`](#insn-009ffe10) 範囲 `[['009ffe10', '009ffe17']]`
  - `CONDITIONAL_JUMP` [`009ffe14`](#insn-009ffe14) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffe14`](#insn-009ffe14) → [`009ffe18`](#insn-009ffe18)
- ブロック [`009ffe18`](#insn-009ffe18) 範囲 `[['009ffe18', '009ffe1b']]`
  - `FALL_THROUGH` [`009ffe18`](#insn-009ffe18) → [`009ffe1c`](#insn-009ffe1c)
- ブロック [`009ffe1c`](#insn-009ffe1c) 範囲 `[['009ffe1c', '009ffe43']]`
  - `CONDITIONAL_JUMP` [`009ffe40`](#insn-009ffe40) → [`009ffe1c`](#insn-009ffe1c)
  - `FALL_THROUGH` [`009ffe40`](#insn-009ffe40) → [`009ffe44`](#insn-009ffe44)
- ブロック [`009ffe44`](#insn-009ffe44) 範囲 `[['009ffe44', '009ffe47']]`
  - `UNCONDITIONAL_JUMP` [`009ffe44`](#insn-009ffe44) → [`009ffbf0`](#insn-009ffbf0)
- ブロック [`009ffe48`](#insn-009ffe48) 範囲 `[['009ffe48', '009ffe4f']]`
  - `CONDITIONAL_JUMP` [`009ffe4c`](#insn-009ffe4c) → [`009ffbf0`](#insn-009ffbf0)
  - `FALL_THROUGH` [`009ffe4c`](#insn-009ffe4c) → [`009ffe50`](#insn-009ffe50)
- ブロック [`009ffe50`](#insn-009ffe50) 範囲 `[['009ffe50', '009ffe53']]`
  - `FALL_THROUGH` [`009ffe50`](#insn-009ffe50) → [`009ffe54`](#insn-009ffe54)
- ブロック [`009ffe54`](#insn-009ffe54) 範囲 `[['009ffe54', '009ffe7b']]`
  - `CONDITIONAL_JUMP` [`009ffe78`](#insn-009ffe78) → [`009ffe54`](#insn-009ffe54)
  - `FALL_THROUGH` [`009ffe78`](#insn-009ffe78) → [`009ffe7c`](#insn-009ffe7c)
- ブロック [`009ffe7c`](#insn-009ffe7c) 範囲 `[['009ffe7c', '009ffe7f']]`
  - `UNCONDITIONAL_JUMP` [`009ffe7c`](#insn-009ffe7c) → [`009ffbf0`](#insn-009ffbf0)
- ブロック [`009ffe80`](#insn-009ffe80) 範囲 `[['009ffe80', '009ffe83']]`

## 命令位置別の参照

- [`009ffbc0`](#insn-009ffbc0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbc4`](#insn-009ffbc4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbc8`](#insn-009ffbc8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbcc`](#insn-009ffbcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbd0`](#insn-009ffbd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbd4`](#insn-009ffbd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbe8`](#insn-009ffbe8) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbec`](#insn-009ffbec) → [`009ffc20`](#insn-009ffc20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbf4`](#insn-009ffbf4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffbfc`](#insn-009ffbfc) → [`009ffe80`](#insn-009ffe80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc00`](#insn-009ffc00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc04`](#insn-009ffc04) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc08`](#insn-009ffc08) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc0c`](#insn-009ffc0c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc10`](#insn-009ffc10) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc14`](#insn-009ffc14) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc20`](#insn-009ffc20) → [`009ffc5c`](#insn-009ffc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc30`](#insn-009ffc30) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc58`](#insn-009ffc58) → [`009ffbf0`](#insn-009ffbf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc60`](#insn-009ffc60) → [`009ffcf8`](#insn-009ffcf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc68`](#insn-009ffc68) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc74`](#insn-009ffc74) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffc80`](#insn-009ffc80) → [`009ffca4`](#insn-009ffca4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffca0`](#insn-009ffca0) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffcb8`](#insn-009ffcb8) → [`009ffc90`](#insn-009ffc90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffcd8`](#insn-009ffcd8) → [`009ffc84`](#insn-009ffc84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffce8`](#insn-009ffce8) → [`009ffcc4`](#insn-009ffcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffcf4`](#insn-009ffcf4) → [`009ffc88`](#insn-009ffc88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd18`](#insn-009ffd18) → [`009ffd98`](#insn-009ffd98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd28`](#insn-009ffd28) → [`009ffbbc`](#insn-009ffbbc) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ffbbc` · 推定シンボル `None` · 推定型 `None`
- [`009ffd48`](#insn-009ffd48) → [`009ffbbc`](#insn-009ffbbc) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ffbbc` · 推定シンボル `None` · 推定型 `None`
- [`009ffd50`](#insn-009ffd50) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd58`](#insn-009ffd58) → [`009ffe80`](#insn-009ffe80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd78`](#insn-009ffd78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd7c`](#insn-009ffd7c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd80`](#insn-009ffd80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd84`](#insn-009ffd84) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd88`](#insn-009ffd88) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd8c`](#insn-009ffd8c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffd94`](#insn-009ffd94) → [`00a000fc`](../00a00/00a000fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a000fc` · 推定シンボル `None` · 推定型 `None`
- [`009ffda4`](#insn-009ffda4) → [`009ffe84`](009ffe84.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ffe84` · 推定シンボル `None` · 推定型 `None`
- [`009ffdc0`](#insn-009ffdc0) → [`009ffe84`](009ffe84.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ffe84` · 推定シンボル `None` · 推定型 `None`
- [`009ffdcc`](#insn-009ffdcc) → [`009ffdec`](#insn-009ffdec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffde8`](#insn-009ffde8) → [`009ffe48`](#insn-009ffe48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffdf0`](#insn-009ffdf0) → [`009ffe10`](#insn-009ffe10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe00`](#insn-009ffe00) → [`009ffdd0`](#insn-009ffdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe0c`](#insn-009ffe0c) → [`009ffdd8`](#insn-009ffdd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe14`](#insn-009ffe14) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe40`](#insn-009ffe40) → [`009ffe1c`](#insn-009ffe1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe44`](#insn-009ffe44) → [`009ffbf0`](#insn-009ffbf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe4c`](#insn-009ffe4c) → [`009ffbf0`](#insn-009ffbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe78`](#insn-009ffe78) → [`009ffe54`](#insn-009ffe54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe7c`](#insn-009ffe7c) → [`009ffbf0`](#insn-009ffbf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ffe80`](#insn-009ffe80) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009ffbc0`](#insn-009ffbc0)

~~~json
{
  "source": "009ffbc0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbc4`](#insn-009ffbc4)

~~~json
{
  "source": "009ffbc4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbc8`](#insn-009ffbc8)

~~~json
{
  "source": "009ffbc8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbcc`](#insn-009ffbcc)

~~~json
{
  "source": "009ffbcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbd0`](#insn-009ffbd0)

~~~json
{
  "source": "009ffbd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbd4`](#insn-009ffbd4)

~~~json
{
  "source": "009ffbd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbe8`](#insn-009ffbe8)

~~~json
{
  "source": "009ffbe8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbec`](#insn-009ffbec)

~~~json
{
  "source": "009ffbec",
  "target": "009ffc20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbf4`](#insn-009ffbf4)

~~~json
{
  "source": "009ffbf4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffbfc`](#insn-009ffbfc)

~~~json
{
  "source": "009ffbfc",
  "target": "009ffe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc00`](#insn-009ffc00)

~~~json
{
  "source": "009ffc00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc04`](#insn-009ffc04)

~~~json
{
  "source": "009ffc04",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc08`](#insn-009ffc08)

~~~json
{
  "source": "009ffc08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc0c`](#insn-009ffc0c)

~~~json
{
  "source": "009ffc0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc10`](#insn-009ffc10)

~~~json
{
  "source": "009ffc10",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc14`](#insn-009ffc14)

~~~json
{
  "source": "009ffc14",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc20`](#insn-009ffc20)

~~~json
{
  "source": "009ffc20",
  "target": "009ffc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc30`](#insn-009ffc30)

~~~json
{
  "source": "009ffc30",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc58`](#insn-009ffc58)

~~~json
{
  "source": "009ffc58",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc60`](#insn-009ffc60)

~~~json
{
  "source": "009ffc60",
  "target": "009ffcf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc68`](#insn-009ffc68)

~~~json
{
  "source": "009ffc68",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc74`](#insn-009ffc74)

~~~json
{
  "source": "009ffc74",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffc80`](#insn-009ffc80)

~~~json
{
  "source": "009ffc80",
  "target": "009ffca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffca0`](#insn-009ffca0)

~~~json
{
  "source": "009ffca0",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffcb8`](#insn-009ffcb8)

~~~json
{
  "source": "009ffcb8",
  "target": "009ffc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffcd8`](#insn-009ffcd8)

~~~json
{
  "source": "009ffcd8",
  "target": "009ffc84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffce8`](#insn-009ffce8)

~~~json
{
  "source": "009ffce8",
  "target": "009ffcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffcf4`](#insn-009ffcf4)

~~~json
{
  "source": "009ffcf4",
  "target": "009ffc88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd18`](#insn-009ffd18)

~~~json
{
  "source": "009ffd18",
  "target": "009ffd98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd28`](#insn-009ffd28)

~~~json
{
  "source": "009ffd28",
  "target": "009ffbbc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ffd48`](#insn-009ffd48)

~~~json
{
  "source": "009ffd48",
  "target": "009ffbbc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ffd50`](#insn-009ffd50)

~~~json
{
  "source": "009ffd50",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd58`](#insn-009ffd58)

~~~json
{
  "source": "009ffd58",
  "target": "009ffe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd78`](#insn-009ffd78)

~~~json
{
  "source": "009ffd78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd7c`](#insn-009ffd7c)

~~~json
{
  "source": "009ffd7c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd80`](#insn-009ffd80)

~~~json
{
  "source": "009ffd80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd84`](#insn-009ffd84)

~~~json
{
  "source": "009ffd84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd88`](#insn-009ffd88)

~~~json
{
  "source": "009ffd88",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd8c`](#insn-009ffd8c)

~~~json
{
  "source": "009ffd8c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffd94`](#insn-009ffd94)

~~~json
{
  "source": "009ffd94",
  "target": "00a000fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ffda4`](#insn-009ffda4)

~~~json
{
  "source": "009ffda4",
  "target": "009ffe84",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ffdc0`](#insn-009ffdc0)

~~~json
{
  "source": "009ffdc0",
  "target": "009ffe84",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ffdcc`](#insn-009ffdcc)

~~~json
{
  "source": "009ffdcc",
  "target": "009ffdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffde8`](#insn-009ffde8)

~~~json
{
  "source": "009ffde8",
  "target": "009ffe48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffdf0`](#insn-009ffdf0)

~~~json
{
  "source": "009ffdf0",
  "target": "009ffe10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe00`](#insn-009ffe00)

~~~json
{
  "source": "009ffe00",
  "target": "009ffdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe0c`](#insn-009ffe0c)

~~~json
{
  "source": "009ffe0c",
  "target": "009ffdd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe14`](#insn-009ffe14)

~~~json
{
  "source": "009ffe14",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe40`](#insn-009ffe40)

~~~json
{
  "source": "009ffe40",
  "target": "009ffe1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe44`](#insn-009ffe44)

~~~json
{
  "source": "009ffe44",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe4c`](#insn-009ffe4c)

~~~json
{
  "source": "009ffe4c",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe78`](#insn-009ffe78)

~~~json
{
  "source": "009ffe78",
  "target": "009ffe54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe7c`](#insn-009ffe7c)

~~~json
{
  "source": "009ffe7c",
  "target": "009ffbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ffe80`](#insn-009ffe80)

~~~json
{
  "source": "009ffe80",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
