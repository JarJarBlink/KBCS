# 00c0facc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c0f848`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0f/00c0f848.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-72a4cc8f9988d6a15487a606120272ad)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0facc",
  "name": "_ZNSt6__ndk19__num_getIwE19__stage2_float_loopEwRbRcPcRS4_wwRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSE_RjPw",
  "size": 616,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "866e8d2798fd5364fe6d02434fed6df51e97f55b163dcb1fa718a7248846f8d8",
  "source_text_sha256": "866e8d2798fd5364fe6d02434fed6df51e97f55b163dcb1fa718a7248846f8d8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0facc",
        "00c0fd33"
      ]
    ],
    "bytes_sha256": "2e77a354d30f09069de77b5b0d813ea165597bdd0b62e4eb451a4226de0bc273",
    "instruction_count": 154,
    "instruction_bytes": 616,
    "body_bytes": 616,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f8f0](../00c5f/00c5f8f0.md)

## 呼び出し先

- [00c59780](../00c59/00c59780.md)

## 関連文字列（未確認候補）

~~~text
"0123456789abcdefABCDEFxX+-pPiInN"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4291 bytes

~~~c

undefined8
_ZNSt6__ndk19__num_getIwE19__stage2_float_loopEwRbRcPcRS4_wwRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSE_RjPw
          (wchar_t param_1,char *param_2,byte *param_3,byte *param_4,long *param_5,wchar_t param_6,
          wchar_t param_7,byte *param_8,long param_9,undefined8 *param_10,int *param_11,
          wchar_t *param_12)

{
  wchar_t *pwVar1;
  byte bVar2;
  byte bVar3;
  byte bVar4;
  wchar_t *pwVar5;
  undefined1 *puVar6;
  int *piVar7;
  long lVar8;
  byte *pbVar9;
  uint uVar10;
  ulong uVar11;
  uint uVar12;
  
  if (param_1 == param_6) {
    if (*param_2 != '\0') {
      puVar6 = (undefined1 *)*param_5;
      *param_2 = '\0';
      *param_5 = (long)(puVar6 + 1);
      *puVar6 = 0x2e;
      uVar11 = (ulong)(*param_8 >> 1);
      if ((*param_8 & 1) != 0) {
        uVar11 = *(ulong *)(param_8 + 8);
      }
      if ((uVar11 != 0) && (piVar7 = (int *)*param_10, (long)piVar7 - param_9 < 0xa0)) {
        *piVar7 = *param_11;
        *param_10 = piVar7 + 1;
        return 0;
      }
      return 0;
    }
  }
  else {
    if (param_1 == param_7) {
      uVar11 = (ulong)(*param_8 >> 1);
      if ((*param_8 & 1) != 0) {
        uVar11 = *(ulong *)(param_8 + 8);
      }
      if (uVar11 != 0) {
                    /* catch() { ... } // from try @ 00c0fa0c with catch @ 00c0fb78 */
        if (*param_2 == '\0') {
          return 0xffffffff;
        }
        piVar7 = (int *)*param_10;
        if (0x9f < (long)piVar7 - param_9) {
          return 0;
        }
        *piVar7 = *param_11;
        *param_10 = piVar7 + 1;
        *param_11 = 0;
        return 0;
      }
    }
    pwVar5 = wmemchr(param_12,param_1,0x20);
    pwVar1 = param_12 + 0x20;
    if (pwVar5 != (wchar_t *)0x0) {
      pwVar1 = pwVar5;
    }
    lVar8 = (long)pwVar1 - (long)param_12 >> 2;
    if (lVar8 < 0x20) {
      uVar11 = (long)pwVar1 - (long)param_12 & 0xfffffffffffffffb;
      bVar3 = PTR__ZNSt6__ndk114__num_get_base5__srcE_00c9cef0[lVar8];
      uVar10 = (uint)bVar3;
      if (uVar11 == 0x58) {
        *param_3 = 0x50;
      }
      else {
        if (uVar11 == 0x60) {
          pbVar9 = (byte *)*param_5;
          if (pbVar9 != param_4) {
                    /* try { // try from 00c0fc48 to 00d0fcab has its CatchHandler @ 00c0fc48
                       catch() { ... } // from try @ 00c0fc48 with catch @ 00c0fc48
                       catch() { ... } // from try @ 00c0fcfc with catch @ 00c0fc48 */
            bVar4 = pbVar9[-1];
            bVar2 = *param_3;
            uVar10 = bVar4 ^ 0x20;
            if (0x19 < bVar4 - 0x61) {
              uVar10 = (uint)bVar4;
            }
            uVar12 = bVar2 ^ 0x20;
            if (0x19 < bVar2 - 0x61) {
              uVar12 = (uint)bVar2;
            }
            if (uVar10 != uVar12) {
              return 0xffffffff;
            }
          }
          *param_5 = (long)(pbVar9 + 1);
          *pbVar9 = bVar3;
          return 0;
        }
        bVar2 = *param_3;
        uVar12 = uVar10 ^ 0x20;
        if (0x19 < uVar10 - 0x61) {
          uVar12 = uVar10;
        }
                    /* try { // try from 00c0fcac to 00d0fcbb has its CatchHandler @ 00c0fd40 */
        if (uVar12 == bVar2) {
          bVar4 = bVar2 | 0x20;
          if (0x19 < uVar12 - 0x41) {
            bVar4 = bVar2;
          }
          *param_3 = bVar4;
          if (*param_2 != '\0') {
            *param_2 = '\0';
                    /* try { // try from 00c0fcdc to 00d0fcef has its CatchHandler @ 00c0fd48 */
            uVar11 = (ulong)(*param_8 >> 1);
            if ((*param_8 & 1) != 0) {
              uVar11 = *(ulong *)(param_8 + 8);
            }
                    /* try { // try from 00c0fcf0 to 00d0fcfb has its CatchHandler @ 00c0fd50 */
            if ((uVar11 != 0) && (piVar7 = (int *)*param_10, (long)piVar7 - param_9 < 0xa0)) {
                    /* try { // try from 00c0fcfc to 00d0fd8f has its CatchHandler @ 00c0fc48 */
              *piVar7 = *param_11;
              *param_10 = piVar7 + 1;
            }
          }
        }
      }
      pbVar9 = (byte *)*param_5;
      *param_5 = (long)(pbVar9 + 1);
      *pbVar9 = bVar3;
      if (lVar8 < 0x16) {
        *param_11 = *param_11 + 1;
        return 0;
      }
      return 0;
    }
  }
  return 0xffffffff;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0facc"></a> `00c0facc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0fad0"></a> `00c0fad0` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00c0fad4"></a> `00c0fad4` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0fad8"></a> `00c0fad8` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0fadc"></a> `00c0fadc` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c0fae0"></a> `00c0fae0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c0fae4"></a> `00c0fae4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c0fae8"></a> `00c0fae8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c0faec"></a> `00c0faec` | `b5 d3 46 a9` | ldp x21,x20,[x29, #0x68] | `FALL_THROUGH`
<a id="insn-00c0faf0"></a> `00c0faf0` | `1f 00 05 6b` | cmp w0,w5 | `FALL_THROUGH`
<a id="insn-00c0faf4"></a> `00c0faf4` | `b6 33 40 f9` | ldr x22,[x29, #0x60] | `FALL_THROUGH`
<a id="insn-00c0faf8"></a> `00c0faf8` | `01 03 00 54` | b.ne 0x00c0fb58 | `CONDITIONAL_JUMP`
<a id="insn-00c0fafc"></a> `00c0fafc` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00c0fb00"></a> `00c0fb00` | `68 07 00 34` | cbz w8,0x00c0fbec | `CONDITIONAL_JUMP`
<a id="insn-00c0fb04"></a> `00c0fb04` | `88 00 40 f9` | ldr x8,[x4] | `FALL_THROUGH`
<a id="insn-00c0fb08"></a> `00c0fb08` | `ca 05 80 52` | mov w10,#0x2e | `FALL_THROUGH`
<a id="insn-00c0fb0c"></a> `00c0fb0c` | `3f 00 00 39` | strb wzr,[x1] | `FALL_THROUGH`
<a id="insn-00c0fb10"></a> `00c0fb10` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fb14"></a> `00c0fb14` | `89 00 00 f9` | str x9,[x4] | `FALL_THROUGH`
<a id="insn-00c0fb18"></a> `00c0fb18` | `0a 01 00 39` | strb w10,[x8] | `FALL_THROUGH`
<a id="insn-00c0fb1c"></a> `00c0fb1c` | `e8 00 40 39` | ldrb w8,[x7] | `FALL_THROUGH`
<a id="insn-00c0fb20"></a> `00c0fb20` | `e9 04 40 f9` | ldr x9,[x7, #0x8] | `FALL_THROUGH`
<a id="insn-00c0fb24"></a> `00c0fb24` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fb28"></a> `00c0fb28` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fb2c"></a> `00c0fb2c` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0fb30"></a> `00c0fb30` | `28 06 00 b4` | cbz x8,0x00c0fbf4 | `CONDITIONAL_JUMP`
<a id="insn-00c0fb34"></a> `00c0fb34` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0fb38"></a> `00c0fb38` | `09 01 16 cb` | sub x9,x8,x22 | `FALL_THROUGH`
<a id="insn-00c0fb3c"></a> `00c0fb3c` | `3f 7d 02 f1` | cmp x9,#0x9f | `FALL_THROUGH`
<a id="insn-00c0fb40"></a> `00c0fb40` | `ac 05 00 54` | b.gt 0x00c0fbf4 | `CONDITIONAL_JUMP`
<a id="insn-00c0fb44"></a> `00c0fb44` | `89 02 40 b9` | ldr w9,[x20] | `FALL_THROUGH`
<a id="insn-00c0fb48"></a> `00c0fb48` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c0fb4c"></a> `00c0fb4c` | `09 45 00 b8` | str w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00c0fb50"></a> `00c0fb50` | `a8 02 00 f9` | str x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0fb54"></a> `00c0fb54` | `29 00 00 14` | b 0x00c0fbf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0fb58"></a> `00c0fb58` | `1f 00 06 6b` | cmp w0,w6 | `FALL_THROUGH`
<a id="insn-00c0fb5c"></a> `00c0fb5c` | `61 02 00 54` | b.ne 0x00c0fba8 | `CONDITIONAL_JUMP`
<a id="insn-00c0fb60"></a> `00c0fb60` | `e8 00 40 39` | ldrb w8,[x7] | `FALL_THROUGH`
<a id="insn-00c0fb64"></a> `00c0fb64` | `e9 04 40 f9` | ldr x9,[x7, #0x8] | `FALL_THROUGH`
<a id="insn-00c0fb68"></a> `00c0fb68` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fb6c"></a> `00c0fb6c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fb70"></a> `00c0fb70` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0fb74"></a> `00c0fb74` | `a8 01 00 b4` | cbz x8,0x00c0fba8 | `CONDITIONAL_JUMP`
<a id="insn-00c0fb78"></a> `00c0fb78` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00c0fb7c"></a> `00c0fb7c` | `88 03 00 34` | cbz w8,0x00c0fbec | `CONDITIONAL_JUMP`
<a id="insn-00c0fb80"></a> `00c0fb80` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0fb84"></a> `00c0fb84` | `09 01 16 cb` | sub x9,x8,x22 | `FALL_THROUGH`
<a id="insn-00c0fb88"></a> `00c0fb88` | `3f 7d 02 f1` | cmp x9,#0x9f | `FALL_THROUGH`
<a id="insn-00c0fb8c"></a> `00c0fb8c` | `4c 03 00 54` | b.gt 0x00c0fbf4 | `CONDITIONAL_JUMP`
<a id="insn-00c0fb90"></a> `00c0fb90` | `89 02 40 b9` | ldr w9,[x20] | `FALL_THROUGH`
<a id="insn-00c0fb94"></a> `00c0fb94` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c0fb98"></a> `00c0fb98` | `09 45 00 b8` | str w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00c0fb9c"></a> `00c0fb9c` | `a8 02 00 f9` | str x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0fba0"></a> `00c0fba0` | `9f 02 00 b9` | str wzr,[x20] | `FALL_THROUGH`
<a id="insn-00c0fba4"></a> `00c0fba4` | `15 00 00 14` | b 0x00c0fbf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0fba8"></a> `00c0fba8` | `b3 3f 40 f9` | ldr x19,[x29, #0x78] | `FALL_THROUGH`
<a id="insn-00c0fbac"></a> `00c0fbac` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-00c0fbb0"></a> `00c0fbb0` | `f9 03 02 aa` | mov x25,x2 | `FALL_THROUGH`
<a id="insn-00c0fbb4"></a> `00c0fbb4` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00c0fbb8"></a> `00c0fbb8` | `02 04 80 52` | mov w2,#0x20 | `FALL_THROUGH`
<a id="insn-00c0fbbc"></a> `00c0fbbc` | `fa 03 03 aa` | mov x26,x3 | `FALL_THROUGH`
<a id="insn-00c0fbc0"></a> `00c0fbc0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0fbc4"></a> `00c0fbc4` | `f7 03 07 aa` | mov x23,x7 | `FALL_THROUGH`
<a id="insn-00c0fbc8"></a> `00c0fbc8` | `fb 03 04 aa` | mov x27,x4 | `FALL_THROUGH`
<a id="insn-00c0fbcc"></a> `00c0fbcc` | `7c 02 02 91` | add x28,x19,#0x80 | `FALL_THROUGH`
<a id="insn-00c0fbd0"></a> `00c0fbd0` | `ec 26 01 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00c0fbd4"></a> `00c0fbd4` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00c0fbd8"></a> `00c0fbd8` | `88 03 80 9a` | csel x8,x28,x0,eq | `FALL_THROUGH`
<a id="insn-00c0fbdc"></a> `00c0fbdc` | `08 01 13 cb` | sub x8,x8,x19 | `FALL_THROUGH`
<a id="insn-00c0fbe0"></a> `00c0fbe0` | `0a fd 42 93` | asr x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c0fbe4"></a> `00c0fbe4` | `5f 7d 00 f1` | cmp x10,#0x1f | `FALL_THROUGH`
<a id="insn-00c0fbe8"></a> `00c0fbe8` | `8d 01 00 54` | b.le 0x00c0fc18 | `CONDITIONAL_JUMP`
<a id="insn-00c0fbec"></a> `00c0fbec` | `00 00 80 12` | mov w0,#0xffffffff | `FALL_THROUGH`
<a id="insn-00c0fbf0"></a> `00c0fbf0` | `02 00 00 14` | b 0x00c0fbf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0fbf4"></a> `00c0fbf4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c0fbf8"></a> `00c0fbf8` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c0fbfc"></a> `00c0fbfc` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c0fc00"></a> `00c0fc00` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c0fc04"></a> `00c0fc04` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c0fc08"></a> `00c0fc08` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0fc0c"></a> `00c0fc0c` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00c0fc10"></a> `00c0fc10` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0fc14"></a> `00c0fc14` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c0fc18"></a> `00c0fc18` | `69 04 00 b0` | adrp x9,0xc9c000 | `FALL_THROUGH`
<a id="insn-00c0fc1c"></a> `00c0fc1c` | `0b f9 7d 92` | and x11,x8,#-0x5 | `FALL_THROUGH`
<a id="insn-00c0fc20"></a> `00c0fc20` | `29 79 47 f9` | ldr x9,[x9, #0xef0] | `FALL_THROUGH`
<a id="insn-00c0fc24"></a> `00c0fc24` | `7f 61 01 f1` | cmp x11,#0x58 | `FALL_THROUGH`
<a id="insn-00c0fc28"></a> `00c0fc28` | `28 69 6a 38` | ldrb w8,[x9, x10, LSL ] | `FALL_THROUGH`
<a id="insn-00c0fc2c"></a> `00c0fc2c` | `e9 03 1b aa` | mov x9,x27 | `FALL_THROUGH`
<a id="insn-00c0fc30"></a> `00c0fc30` | `e0 02 00 54` | b.eq 0x00c0fc8c | `CONDITIONAL_JUMP`
<a id="insn-00c0fc34"></a> `00c0fc34` | `7f 81 01 f1` | cmp x11,#0x60 | `FALL_THROUGH`
<a id="insn-00c0fc38"></a> `00c0fc38` | `01 03 00 54` | b.ne 0x00c0fc98 | `CONDITIONAL_JUMP`
<a id="insn-00c0fc3c"></a> `00c0fc3c` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00c0fc40"></a> `00c0fc40` | `5f 01 1a eb` | cmp x10,x26 | `FALL_THROUGH`
<a id="insn-00c0fc44"></a> `00c0fc44` | `a0 01 00 54` | b.eq 0x00c0fc78 | `CONDITIONAL_JUMP`
<a id="insn-00c0fc48"></a> `00c0fc48` | `4b f1 5f 38` | ldurb w11,[x10, #-0x1] | `FALL_THROUGH`
<a id="insn-00c0fc4c"></a> `00c0fc4c` | `2c 03 40 39` | ldrb w12,[x25] | `FALL_THROUGH`
<a id="insn-00c0fc50"></a> `00c0fc50` | `6d 85 01 51` | sub w13,w11,#0x61 | `FALL_THROUGH`
<a id="insn-00c0fc54"></a> `00c0fc54` | `6e 01 1b 52` | eor w14,w11,#0x20 | `FALL_THROUGH`
<a id="insn-00c0fc58"></a> `00c0fc58` | `bf 69 00 71` | cmp w13,#0x1a | `FALL_THROUGH`
<a id="insn-00c0fc5c"></a> `00c0fc5c` | `8d 85 01 51` | sub w13,w12,#0x61 | `FALL_THROUGH`
<a id="insn-00c0fc60"></a> `00c0fc60` | `cb 31 8b 1a` | csel w11,w14,w11,cc | `FALL_THROUGH`
<a id="insn-00c0fc64"></a> `00c0fc64` | `8e 01 1b 52` | eor w14,w12,#0x20 | `FALL_THROUGH`
<a id="insn-00c0fc68"></a> `00c0fc68` | `bf 69 00 71` | cmp w13,#0x1a | `FALL_THROUGH`
<a id="insn-00c0fc6c"></a> `00c0fc6c` | `cc 31 8c 1a` | csel w12,w14,w12,cc | `FALL_THROUGH`
<a id="insn-00c0fc70"></a> `00c0fc70` | `7f 01 0c 6b` | cmp w11,w12 | `FALL_THROUGH`
<a id="insn-00c0fc74"></a> `00c0fc74` | `c1 fb ff 54` | b.ne 0x00c0fbec | `CONDITIONAL_JUMP`
<a id="insn-00c0fc78"></a> `00c0fc78` | `4b 05 00 91` | add x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fc7c"></a> `00c0fc7c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c0fc80"></a> `00c0fc80` | `2b 01 00 f9` | str x11,[x9] | `FALL_THROUGH`
<a id="insn-00c0fc84"></a> `00c0fc84` | `48 01 00 39` | strb w8,[x10] | `FALL_THROUGH`
<a id="insn-00c0fc88"></a> `00c0fc88` | `dc ff ff 17` | b 0x00c0fbf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0fc8c"></a> `00c0fc8c` | `0b 0a 80 52` | mov w11,#0x50 | `FALL_THROUGH`
<a id="insn-00c0fc90"></a> `00c0fc90` | `2b 03 00 39` | strb w11,[x25] | `FALL_THROUGH`
<a id="insn-00c0fc94"></a> `00c0fc94` | `1d 00 00 14` | b 0x00c0fd08 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0fc98"></a> `00c0fc98` | `0b 85 01 51` | sub w11,w8,#0x61 | `FALL_THROUGH`
<a id="insn-00c0fc9c"></a> `00c0fc9c` | `0c 01 1b 52` | eor w12,w8,#0x20 | `FALL_THROUGH`
<a id="insn-00c0fca0"></a> `00c0fca0` | `7f 69 00 71` | cmp w11,#0x1a | `FALL_THROUGH`
<a id="insn-00c0fca4"></a> `00c0fca4` | `2b 03 40 39` | ldrb w11,[x25] | `FALL_THROUGH`
<a id="insn-00c0fca8"></a> `00c0fca8` | `8c 31 88 1a` | csel w12,w12,w8,cc | `FALL_THROUGH`
<a id="insn-00c0fcac"></a> `00c0fcac` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00c0fcb0"></a> `00c0fcb0` | `c1 02 00 54` | b.ne 0x00c0fd08 | `CONDITIONAL_JUMP`
<a id="insn-00c0fcb4"></a> `00c0fcb4` | `8c 05 01 51` | sub w12,w12,#0x41 | `FALL_THROUGH`
<a id="insn-00c0fcb8"></a> `00c0fcb8` | `6d 01 1b 32` | orr w13,w11,#0x20 | `FALL_THROUGH`
<a id="insn-00c0fcbc"></a> `00c0fcbc` | `9f 69 00 71` | cmp w12,#0x1a | `FALL_THROUGH`
<a id="insn-00c0fcc0"></a> `00c0fcc0` | `ab 31 8b 1a` | csel w11,w13,w11,cc | `FALL_THROUGH`
<a id="insn-00c0fcc4"></a> `00c0fcc4` | `2b 03 00 39` | strb w11,[x25] | `FALL_THROUGH`
<a id="insn-00c0fcc8"></a> `00c0fcc8` | `0b 03 40 39` | ldrb w11,[x24] | `FALL_THROUGH`
<a id="insn-00c0fccc"></a> `00c0fccc` | `eb 01 00 34` | cbz w11,0x00c0fd08 | `CONDITIONAL_JUMP`
<a id="insn-00c0fcd0"></a> `00c0fcd0` | `1f 03 00 39` | strb wzr,[x24] | `FALL_THROUGH`
<a id="insn-00c0fcd4"></a> `00c0fcd4` | `eb 02 40 39` | ldrb w11,[x23] | `FALL_THROUGH`
<a id="insn-00c0fcd8"></a> `00c0fcd8` | `ec 06 40 f9` | ldr x12,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c0fcdc"></a> `00c0fcdc` | `6d fd 41 d3` | lsr x13,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fce0"></a> `00c0fce0` | `7f 01 00 72` | tst w11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fce4"></a> `00c0fce4` | `ab 01 8c 9a` | csel x11,x13,x12,eq | `FALL_THROUGH`
<a id="insn-00c0fce8"></a> `00c0fce8` | `0b 01 00 b4` | cbz x11,0x00c0fd08 | `CONDITIONAL_JUMP`
<a id="insn-00c0fcec"></a> `00c0fcec` | `ab 02 40 f9` | ldr x11,[x21] | `FALL_THROUGH`
<a id="insn-00c0fcf0"></a> `00c0fcf0` | `6c 01 16 cb` | sub x12,x11,x22 | `FALL_THROUGH`
<a id="insn-00c0fcf4"></a> `00c0fcf4` | `9f 7d 02 f1` | cmp x12,#0x9f | `FALL_THROUGH`
<a id="insn-00c0fcf8"></a> `00c0fcf8` | `8c 00 00 54` | b.gt 0x00c0fd08 | `CONDITIONAL_JUMP`
<a id="insn-00c0fcfc"></a> `00c0fcfc` | `8c 02 40 b9` | ldr w12,[x20] | `FALL_THROUGH`
<a id="insn-00c0fd00"></a> `00c0fd00` | `6c 45 00 b8` | str w12,[x11], #0x4 | `FALL_THROUGH`
<a id="insn-00c0fd04"></a> `00c0fd04` | `ab 02 00 f9` | str x11,[x21] | `FALL_THROUGH`
<a id="insn-00c0fd08"></a> `00c0fd08` | `2b 01 40 f9` | ldr x11,[x9] | `FALL_THROUGH`
<a id="insn-00c0fd0c"></a> `00c0fd0c` | `5f 55 00 f1` | cmp x10,#0x15 | `FALL_THROUGH`
<a id="insn-00c0fd10"></a> `00c0fd10` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00c0fd14"></a> `00c0fd14` | `6c 05 00 91` | add x12,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fd18"></a> `00c0fd18` | `2c 01 00 f9` | str x12,[x9] | `FALL_THROUGH`
<a id="insn-00c0fd1c"></a> `00c0fd1c` | `68 01 00 39` | strb w8,[x11] | `FALL_THROUGH`
<a id="insn-00c0fd20"></a> `00c0fd20` | `cc f6 ff 54` | b.gt 0x00c0fbf8 | `CONDITIONAL_JUMP`
<a id="insn-00c0fd24"></a> `00c0fd24` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00c0fd28"></a> `00c0fd28` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0fd2c"></a> `00c0fd2c` | `88 02 00 b9` | str w8,[x20] | `FALL_THROUGH`
<a id="insn-00c0fd30"></a> `00c0fd30` | `b2 ff ff 17` | b 0x00c0fbf8 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c0facc`](#insn-00c0facc) 範囲 `[['00c0facc', '00c0fafb']]`
  - `CONDITIONAL_JUMP` [`00c0faf8`](#insn-00c0faf8) → [`00c0fb58`](#insn-00c0fb58)
  - `FALL_THROUGH` [`00c0faf8`](#insn-00c0faf8) → [`00c0fafc`](#insn-00c0fafc)
- ブロック [`00c0fafc`](#insn-00c0fafc) 範囲 `[['00c0fafc', '00c0fb03']]`
  - `CONDITIONAL_JUMP` [`00c0fb00`](#insn-00c0fb00) → [`00c0fbec`](#insn-00c0fbec)
  - `FALL_THROUGH` [`00c0fb00`](#insn-00c0fb00) → [`00c0fb04`](#insn-00c0fb04)
- ブロック [`00c0fb04`](#insn-00c0fb04) 範囲 `[['00c0fb04', '00c0fb33']]`
  - `CONDITIONAL_JUMP` [`00c0fb30`](#insn-00c0fb30) → [`00c0fbf4`](#insn-00c0fbf4)
  - `FALL_THROUGH` [`00c0fb30`](#insn-00c0fb30) → [`00c0fb34`](#insn-00c0fb34)
- ブロック [`00c0fb34`](#insn-00c0fb34) 範囲 `[['00c0fb34', '00c0fb43']]`
  - `CONDITIONAL_JUMP` [`00c0fb40`](#insn-00c0fb40) → [`00c0fbf4`](#insn-00c0fbf4)
  - `FALL_THROUGH` [`00c0fb40`](#insn-00c0fb40) → [`00c0fb44`](#insn-00c0fb44)
- ブロック [`00c0fb44`](#insn-00c0fb44) 範囲 `[['00c0fb44', '00c0fb57']]`
  - `UNCONDITIONAL_JUMP` [`00c0fb54`](#insn-00c0fb54) → [`00c0fbf8`](#insn-00c0fbf8)
- ブロック [`00c0fb58`](#insn-00c0fb58) 範囲 `[['00c0fb58', '00c0fb5f']]`
  - `CONDITIONAL_JUMP` [`00c0fb5c`](#insn-00c0fb5c) → [`00c0fba8`](#insn-00c0fba8)
  - `FALL_THROUGH` [`00c0fb5c`](#insn-00c0fb5c) → [`00c0fb60`](#insn-00c0fb60)
- ブロック [`00c0fb60`](#insn-00c0fb60) 範囲 `[['00c0fb60', '00c0fb77']]`
  - `CONDITIONAL_JUMP` [`00c0fb74`](#insn-00c0fb74) → [`00c0fba8`](#insn-00c0fba8)
  - `FALL_THROUGH` [`00c0fb74`](#insn-00c0fb74) → [`00c0fb78`](#insn-00c0fb78)
- ブロック [`00c0fb78`](#insn-00c0fb78) 範囲 `[['00c0fb78', '00c0fb7f']]`
  - `CONDITIONAL_JUMP` [`00c0fb7c`](#insn-00c0fb7c) → [`00c0fbec`](#insn-00c0fbec)
  - `FALL_THROUGH` [`00c0fb7c`](#insn-00c0fb7c) → [`00c0fb80`](#insn-00c0fb80)
- ブロック [`00c0fb80`](#insn-00c0fb80) 範囲 `[['00c0fb80', '00c0fb8f']]`
  - `CONDITIONAL_JUMP` [`00c0fb8c`](#insn-00c0fb8c) → [`00c0fbf4`](#insn-00c0fbf4)
  - `FALL_THROUGH` [`00c0fb8c`](#insn-00c0fb8c) → [`00c0fb90`](#insn-00c0fb90)
- ブロック [`00c0fb90`](#insn-00c0fb90) 範囲 `[['00c0fb90', '00c0fba7']]`
  - `UNCONDITIONAL_JUMP` [`00c0fba4`](#insn-00c0fba4) → [`00c0fbf8`](#insn-00c0fbf8)
- ブロック [`00c0fba8`](#insn-00c0fba8) 範囲 `[['00c0fba8', '00c0fbeb']]`
  - `CONDITIONAL_JUMP` [`00c0fbe8`](#insn-00c0fbe8) → [`00c0fc18`](#insn-00c0fc18)
  - `FALL_THROUGH` [`00c0fbe8`](#insn-00c0fbe8) → [`00c0fbec`](#insn-00c0fbec)
- ブロック [`00c0fbec`](#insn-00c0fbec) 範囲 `[['00c0fbec', '00c0fbf3']]`
  - `UNCONDITIONAL_JUMP` [`00c0fbf0`](#insn-00c0fbf0) → [`00c0fbf8`](#insn-00c0fbf8)
- ブロック [`00c0fbf4`](#insn-00c0fbf4) 範囲 `[['00c0fbf4', '00c0fbf7']]`
  - `FALL_THROUGH` [`00c0fbf4`](#insn-00c0fbf4) → [`00c0fbf8`](#insn-00c0fbf8)
- ブロック [`00c0fbf8`](#insn-00c0fbf8) 範囲 `[['00c0fbf8', '00c0fc17']]`
- ブロック [`00c0fc18`](#insn-00c0fc18) 範囲 `[['00c0fc18', '00c0fc33']]`
  - `CONDITIONAL_JUMP` [`00c0fc30`](#insn-00c0fc30) → [`00c0fc8c`](#insn-00c0fc8c)
  - `FALL_THROUGH` [`00c0fc30`](#insn-00c0fc30) → [`00c0fc34`](#insn-00c0fc34)
- ブロック [`00c0fc34`](#insn-00c0fc34) 範囲 `[['00c0fc34', '00c0fc3b']]`
  - `CONDITIONAL_JUMP` [`00c0fc38`](#insn-00c0fc38) → [`00c0fc98`](#insn-00c0fc98)
  - `FALL_THROUGH` [`00c0fc38`](#insn-00c0fc38) → [`00c0fc3c`](#insn-00c0fc3c)
- ブロック [`00c0fc3c`](#insn-00c0fc3c) 範囲 `[['00c0fc3c', '00c0fc47']]`
  - `CONDITIONAL_JUMP` [`00c0fc44`](#insn-00c0fc44) → [`00c0fc78`](#insn-00c0fc78)
  - `FALL_THROUGH` [`00c0fc44`](#insn-00c0fc44) → [`00c0fc48`](#insn-00c0fc48)
- ブロック [`00c0fc48`](#insn-00c0fc48) 範囲 `[['00c0fc48', '00c0fc77']]`
  - `CONDITIONAL_JUMP` [`00c0fc74`](#insn-00c0fc74) → [`00c0fbec`](#insn-00c0fbec)
  - `FALL_THROUGH` [`00c0fc74`](#insn-00c0fc74) → [`00c0fc78`](#insn-00c0fc78)
- ブロック [`00c0fc78`](#insn-00c0fc78) 範囲 `[['00c0fc78', '00c0fc8b']]`
  - `UNCONDITIONAL_JUMP` [`00c0fc88`](#insn-00c0fc88) → [`00c0fbf8`](#insn-00c0fbf8)
- ブロック [`00c0fc8c`](#insn-00c0fc8c) 範囲 `[['00c0fc8c', '00c0fc97']]`
  - `UNCONDITIONAL_JUMP` [`00c0fc94`](#insn-00c0fc94) → [`00c0fd08`](#insn-00c0fd08)
- ブロック [`00c0fc98`](#insn-00c0fc98) 範囲 `[['00c0fc98', '00c0fcab']]`
  - `FALL_THROUGH` [`00c0fca8`](#insn-00c0fca8) → [`00c0fcac`](#insn-00c0fcac)
- ブロック [`00c0fcac`](#insn-00c0fcac) 範囲 `[['00c0fcac', '00c0fcb3']]`
  - `CONDITIONAL_JUMP` [`00c0fcb0`](#insn-00c0fcb0) → [`00c0fd08`](#insn-00c0fd08)
  - `FALL_THROUGH` [`00c0fcb0`](#insn-00c0fcb0) → [`00c0fcb4`](#insn-00c0fcb4)
- ブロック [`00c0fcb4`](#insn-00c0fcb4) 範囲 `[['00c0fcb4', '00c0fccf']]`
  - `CONDITIONAL_JUMP` [`00c0fccc`](#insn-00c0fccc) → [`00c0fd08`](#insn-00c0fd08)
  - `FALL_THROUGH` [`00c0fccc`](#insn-00c0fccc) → [`00c0fcd0`](#insn-00c0fcd0)
- ブロック [`00c0fcd0`](#insn-00c0fcd0) 範囲 `[['00c0fcd0', '00c0fcdb']]`
  - `FALL_THROUGH` [`00c0fcd8`](#insn-00c0fcd8) → [`00c0fcdc`](#insn-00c0fcdc)
- ブロック [`00c0fcdc`](#insn-00c0fcdc) 範囲 `[['00c0fcdc', '00c0fceb']]`
  - `CONDITIONAL_JUMP` [`00c0fce8`](#insn-00c0fce8) → [`00c0fd08`](#insn-00c0fd08)
  - `FALL_THROUGH` [`00c0fce8`](#insn-00c0fce8) → [`00c0fcec`](#insn-00c0fcec)
- ブロック [`00c0fcec`](#insn-00c0fcec) 範囲 `[['00c0fcec', '00c0fcef']]`
  - `FALL_THROUGH` [`00c0fcec`](#insn-00c0fcec) → [`00c0fcf0`](#insn-00c0fcf0)
- ブロック [`00c0fcf0`](#insn-00c0fcf0) 範囲 `[['00c0fcf0', '00c0fcfb']]`
  - `CONDITIONAL_JUMP` [`00c0fcf8`](#insn-00c0fcf8) → [`00c0fd08`](#insn-00c0fd08)
  - `FALL_THROUGH` [`00c0fcf8`](#insn-00c0fcf8) → [`00c0fcfc`](#insn-00c0fcfc)
- ブロック [`00c0fcfc`](#insn-00c0fcfc) 範囲 `[['00c0fcfc', '00c0fd07']]`
  - `FALL_THROUGH` [`00c0fd04`](#insn-00c0fd04) → [`00c0fd08`](#insn-00c0fd08)
- ブロック [`00c0fd08`](#insn-00c0fd08) 範囲 `[['00c0fd08', '00c0fd23']]`
  - `CONDITIONAL_JUMP` [`00c0fd20`](#insn-00c0fd20) → [`00c0fbf8`](#insn-00c0fbf8)
  - `FALL_THROUGH` [`00c0fd20`](#insn-00c0fd20) → [`00c0fd24`](#insn-00c0fd24)
- ブロック [`00c0fd24`](#insn-00c0fd24) 範囲 `[['00c0fd24', '00c0fd33']]`
  - `UNCONDITIONAL_JUMP` [`00c0fd30`](#insn-00c0fd30) → [`00c0fbf8`](#insn-00c0fbf8)

## 命令位置別の参照

- [`00c0fad0`](#insn-00c0fad0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fad4`](#insn-00c0fad4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fad8`](#insn-00c0fad8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fadc`](#insn-00c0fadc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fae0`](#insn-00c0fae0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fae4`](#insn-00c0fae4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0faec`](#insn-00c0faec) → `Stack[0x8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0faf4`](#insn-00c0faf4) → `Stack[0x0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0faf8`](#insn-00c0faf8) → [`00c0fb58`](#insn-00c0fb58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb00`](#insn-00c0fb00) → [`00c0fbec`](#insn-00c0fbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb30`](#insn-00c0fb30) → [`00c0fbf4`](#insn-00c0fbf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb40`](#insn-00c0fb40) → [`00c0fbf4`](#insn-00c0fbf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb54`](#insn-00c0fb54) → [`00c0fbf8`](#insn-00c0fbf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb5c`](#insn-00c0fb5c) → [`00c0fba8`](#insn-00c0fba8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb74`](#insn-00c0fb74) → [`00c0fba8`](#insn-00c0fba8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb7c`](#insn-00c0fb7c) → [`00c0fbec`](#insn-00c0fbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fb8c`](#insn-00c0fb8c) → [`00c0fbf4`](#insn-00c0fbf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fba4`](#insn-00c0fba4) → [`00c0fbf8`](#insn-00c0fbf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fba8`](#insn-00c0fba8) → `Stack[0x18]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fbd0`](#insn-00c0fbd0) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00c0fbe8`](#insn-00c0fbe8) → [`00c0fc18`](#insn-00c0fc18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fbf0`](#insn-00c0fbf0) → [`00c0fbf8`](#insn-00c0fbf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fbf8`](#insn-00c0fbf8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fbfc`](#insn-00c0fbfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc00`](#insn-00c0fc00) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc04`](#insn-00c0fc04) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc08`](#insn-00c0fc08) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc0c`](#insn-00c0fc0c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc20`](#insn-00c0fc20) → `00c9cef0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0fc28`](#insn-00c0fc28) → `00310f1e`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk114__num_get_base5__srcE` · 推定型 `string`
- [`00c0fc30`](#insn-00c0fc30) → [`00c0fc8c`](#insn-00c0fc8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc38`](#insn-00c0fc38) → [`00c0fc98`](#insn-00c0fc98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc44`](#insn-00c0fc44) → [`00c0fc78`](#insn-00c0fc78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc74`](#insn-00c0fc74) → [`00c0fbec`](#insn-00c0fbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc88`](#insn-00c0fc88) → [`00c0fbf8`](#insn-00c0fbf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fc94`](#insn-00c0fc94) → [`00c0fd08`](#insn-00c0fd08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fcb0`](#insn-00c0fcb0) → [`00c0fd08`](#insn-00c0fd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fccc`](#insn-00c0fccc) → [`00c0fd08`](#insn-00c0fd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fce8`](#insn-00c0fce8) → [`00c0fd08`](#insn-00c0fd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fcf8`](#insn-00c0fcf8) → [`00c0fd08`](#insn-00c0fd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fd20`](#insn-00c0fd20) → [`00c0fbf8`](#insn-00c0fbf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0fd30`](#insn-00c0fd30) → [`00c0fbf8`](#insn-00c0fbf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0fad0`](#insn-00c0fad0)

~~~json
{
  "source": "00c0fad0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fad4`](#insn-00c0fad4)

~~~json
{
  "source": "00c0fad4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fad8`](#insn-00c0fad8)

~~~json
{
  "source": "00c0fad8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fadc`](#insn-00c0fadc)

~~~json
{
  "source": "00c0fadc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fae0`](#insn-00c0fae0)

~~~json
{
  "source": "00c0fae0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fae4`](#insn-00c0fae4)

~~~json
{
  "source": "00c0fae4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0faec`](#insn-00c0faec)

~~~json
{
  "source": "00c0faec",
  "target": "Stack[0x8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0faf4`](#insn-00c0faf4)

~~~json
{
  "source": "00c0faf4",
  "target": "Stack[0x0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0faf8`](#insn-00c0faf8)

~~~json
{
  "source": "00c0faf8",
  "target": "00c0fb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb00`](#insn-00c0fb00)

~~~json
{
  "source": "00c0fb00",
  "target": "00c0fbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb30`](#insn-00c0fb30)

~~~json
{
  "source": "00c0fb30",
  "target": "00c0fbf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb40`](#insn-00c0fb40)

~~~json
{
  "source": "00c0fb40",
  "target": "00c0fbf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb54`](#insn-00c0fb54)

~~~json
{
  "source": "00c0fb54",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb5c`](#insn-00c0fb5c)

~~~json
{
  "source": "00c0fb5c",
  "target": "00c0fba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb74`](#insn-00c0fb74)

~~~json
{
  "source": "00c0fb74",
  "target": "00c0fba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb7c`](#insn-00c0fb7c)

~~~json
{
  "source": "00c0fb7c",
  "target": "00c0fbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fb8c`](#insn-00c0fb8c)

~~~json
{
  "source": "00c0fb8c",
  "target": "00c0fbf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fba4`](#insn-00c0fba4)

~~~json
{
  "source": "00c0fba4",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fba8`](#insn-00c0fba8)

~~~json
{
  "source": "00c0fba8",
  "target": "Stack[0x18]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fbd0`](#insn-00c0fbd0)

~~~json
{
  "source": "00c0fbd0",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0fbe8`](#insn-00c0fbe8)

~~~json
{
  "source": "00c0fbe8",
  "target": "00c0fc18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fbf0`](#insn-00c0fbf0)

~~~json
{
  "source": "00c0fbf0",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fbf8`](#insn-00c0fbf8)

~~~json
{
  "source": "00c0fbf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fbfc`](#insn-00c0fbfc)

~~~json
{
  "source": "00c0fbfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc00`](#insn-00c0fc00)

~~~json
{
  "source": "00c0fc00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc04`](#insn-00c0fc04)

~~~json
{
  "source": "00c0fc04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc08`](#insn-00c0fc08)

~~~json
{
  "source": "00c0fc08",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc0c`](#insn-00c0fc0c)

~~~json
{
  "source": "00c0fc0c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc20`](#insn-00c0fc20)

~~~json
{
  "source": "00c0fc20",
  "target": "00c9cef0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cef0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0fc28`](#insn-00c0fc28)

~~~json
{
  "source": "00c0fc28",
  "target": "00310f1e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310f1e",
  "offset": 0,
  "size": 33,
  "datatype": "string",
  "bytes": "3031323334353637383961626364656641424344454678582b2d705069496e4e",
  "capture_start": "00310f1e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c0fc30`](#insn-00c0fc30)

~~~json
{
  "source": "00c0fc30",
  "target": "00c0fc8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc38`](#insn-00c0fc38)

~~~json
{
  "source": "00c0fc38",
  "target": "00c0fc98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc44`](#insn-00c0fc44)

~~~json
{
  "source": "00c0fc44",
  "target": "00c0fc78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc74`](#insn-00c0fc74)

~~~json
{
  "source": "00c0fc74",
  "target": "00c0fbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc88`](#insn-00c0fc88)

~~~json
{
  "source": "00c0fc88",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fc94`](#insn-00c0fc94)

~~~json
{
  "source": "00c0fc94",
  "target": "00c0fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fcb0`](#insn-00c0fcb0)

~~~json
{
  "source": "00c0fcb0",
  "target": "00c0fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fccc`](#insn-00c0fccc)

~~~json
{
  "source": "00c0fccc",
  "target": "00c0fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fce8`](#insn-00c0fce8)

~~~json
{
  "source": "00c0fce8",
  "target": "00c0fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fcf8`](#insn-00c0fcf8)

~~~json
{
  "source": "00c0fcf8",
  "target": "00c0fd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fd20`](#insn-00c0fd20)

~~~json
{
  "source": "00c0fd20",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0fd30`](#insn-00c0fd30)

~~~json
{
  "source": "00c0fd30",
  "target": "00c0fbf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
