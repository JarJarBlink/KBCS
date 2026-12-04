# 00b5dccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5da48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5da48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0037.md#compare-6f7603d35d02e54e099c903e148a7a54)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5dccc",
  "name": "_ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3206df303ccc69b464913d5f983db83cb80010bf43eda6741e15ec1837f8e24d",
  "source_text_sha256": "3206df303ccc69b464913d5f983db83cb80010bf43eda6741e15ec1837f8e24d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5dccc",
        "00b5ddfb"
      ]
    ],
    "bytes_sha256": "5f802d17801efc1c4e4cb5d8b951ddb25f0edf5f1f357645f43e2c3c8a3f0fd6",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5bf30](../00c5b/00c5bf30.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5c910](../00c5c/00c5c910.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2847 bytes

~~~c

void _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E
               (long param_1,ulong param_2,long param_3)

{
  long *plVar1;
  undefined8 *puVar2;
  long *plVar3;
  long lVar4;
  long *plVar5;
  long *plVar6;
  long *plVar7;
  
                    /* catch() { ... } // from try @ 00b553ac with catch @ 00b5dcdc */
                    /* catch() { ... } // from try @ 00b55244 with catch @ 00b5dce0 */
                    /* catch() { ... } // from try @ 00b553a8 with catch @ 00b5dce4 */
                    /* catch() { ... } // from try @ 00b551f4 with catch @ 00b5dce8 */
                    /* catch() { ... } // from try @ 00b56820 with catch @ 00b5dcec */
  _ZN8firebase5Mutex7AcquireEv();
                    /* catch() { ... } // from try @ 00b56a40 with catch @ 00b5dcf0 */
  plVar7 = (long *)(param_1 + 0x30);
  plVar3 = (long *)*plVar7;
  plVar5 = plVar7;
  plVar6 = plVar3;
  if (plVar3 == (long *)0x0) {
    lVar4 = *plVar7;
  }
  else {
    do {
                    /* catch() { ... } // from try @ 00b56a30 with catch @ 00b5dd04 */
                    /* catch() { ... } // from try @ 00b569bc with catch @ 00b5dd08 */
      if ((ulong)plVar6[4] >= param_2) {
        plVar5 = plVar6;
      }
      plVar1 = plVar6 + ((ulong)plVar6[4] < param_2);
      plVar6 = (long *)*plVar1;
    } while ((long *)*plVar1 != (long *)0x0);
    if ((plVar5 != plVar7) && ((ulong)plVar5[4] <= param_2)) {
      plVar5[5] = param_3;
      goto LAB_00b5dde4;
    }
    plVar5 = (long *)(param_1 + 0x30);
    do {
      while (plVar7 = plVar3, param_2 < (ulong)plVar7[4]) {
        plVar3 = (long *)*plVar7;
        plVar5 = plVar7;
        if ((long *)*plVar7 == (long *)0x0) {
          lVar4 = *plVar7;
          goto joined_r0x00b5dd6c;
        }
      }
                    /* catch() { ... } // from try @ 00b55f6c with catch @ 00b5dd54 */
      if (param_2 <= (ulong)plVar7[4]) break;
      plVar5 = plVar7 + 1;
      plVar3 = (long *)*plVar5;
    } while ((long *)*plVar5 != (long *)0x0);
    lVar4 = *plVar5;
  }
joined_r0x00b5dd6c:
  if (lVar4 == 0) {
    puVar2 = (undefined8 *)_Znwm(0x30);
    puVar2[4] = param_2;
    puVar2[5] = param_3;
                    /* catch() { ... } // from try @ 00b55f5c with catch @ 00b5dda8 */
    *puVar2 = 0;
    puVar2[1] = 0;
    puVar2[2] = plVar7;
    *plVar5 = (long)puVar2;
    if (**(long **)(param_1 + 0x28) != 0) {
      *(long *)(param_1 + 0x28) = **(long **)(param_1 + 0x28);
      puVar2 = (undefined8 *)*plVar5;
                    /* catch() { ... } // from try @ 00b55f50 with catch @ 00b5ddc8 */
    }
    _ZNSt6__ndk127__tree_balance_after_insertIPNS_16__tree_node_baseIPvEEEEvT_S5_
              (*(undefined8 *)(param_1 + 0x30),puVar2);
    *(long *)(param_1 + 0x38) = *(long *)(param_1 + 0x38) + 1;
  }
LAB_00b5dde4:
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5dccc"></a> `00b5dccc` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00b5dcd0"></a> `00b5dcd0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5dcd4"></a> `00b5dcd4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5dcd8"></a> `00b5dcd8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5dcdc"></a> `00b5dcdc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00b5dce0"></a> `00b5dce0` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00b5dce4"></a> `00b5dce4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00b5dce8"></a> `00b5dce8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b5dcec"></a> `00b5dcec` | `11 f8 03 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00b5dcf0"></a> `00b5dcf0` | `f7 03 13 aa` | mov x23,x19 | `FALL_THROUGH`
<a id="insn-00b5dcf4"></a> `00b5dcf4` | `e8 0e 43 f8` | ldr x8,[x23, #0x30]! | `FALL_THROUGH`
<a id="insn-00b5dcf8"></a> `00b5dcf8` | `e8 03 00 b4` | cbz x8,0x00b5dd74 | `CONDITIONAL_JUMP`
<a id="insn-00b5dcfc"></a> `00b5dcfc` | `e9 03 17 aa` | mov x9,x23 | `FALL_THROUGH`
<a id="insn-00b5dd00"></a> `00b5dd00` | `ea 03 08 aa` | mov x10,x8 | `FALL_THROUGH`
<a id="insn-00b5dd04"></a> `00b5dd04` | `4b 11 40 f9` | ldr x11,[x10, #0x20] | `FALL_THROUGH`
<a id="insn-00b5dd08"></a> `00b5dd08` | `7f 01 15 eb` | cmp x11,x21 | `FALL_THROUGH`
<a id="insn-00b5dd0c"></a> `00b5dd0c` | `eb 27 9f 1a` | cset w11,cc | `FALL_THROUGH`
<a id="insn-00b5dd10"></a> `00b5dd10` | `29 31 8a 9a` | csel x9,x9,x10,cc | `FALL_THROUGH`
<a id="insn-00b5dd14"></a> `00b5dd14` | `4a 59 6b f8` | ldr x10,[x10, w11, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b5dd18"></a> `00b5dd18` | `6a ff ff b5` | cbnz x10,0x00b5dd04 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd1c"></a> `00b5dd1c` | `3f 01 17 eb` | cmp x9,x23 | `FALL_THROUGH`
<a id="insn-00b5dd20"></a> `00b5dd20` | `80 00 00 54` | b.eq 0x00b5dd30 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd24"></a> `00b5dd24` | `2a 11 40 f9` | ldr x10,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00b5dd28"></a> `00b5dd28` | `5f 01 15 eb` | cmp x10,x21 | `FALL_THROUGH`
<a id="insn-00b5dd2c"></a> `00b5dd2c` | `c9 02 00 54` | b.ls 0x00b5dd84 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd30"></a> `00b5dd30` | `76 c2 00 91` | add x22,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00b5dd34"></a> `00b5dd34` | `05 00 00 14` | b 0x00b5dd48 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5dd38"></a> `00b5dd38` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00b5dd3c"></a> `00b5dd3c` | `89 02 00 b4` | cbz x9,0x00b5dd8c | `CONDITIONAL_JUMP`
<a id="insn-00b5dd40"></a> `00b5dd40` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b5dd44"></a> `00b5dd44` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00b5dd48"></a> `00b5dd48` | `09 11 40 f9` | ldr x9,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00b5dd4c"></a> `00b5dd4c` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00b5dd50"></a> `00b5dd50` | `48 ff ff 54` | b.hi 0x00b5dd38 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd54"></a> `00b5dd54` | `82 00 00 54` | b.cs 0x00b5dd64 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd58"></a> `00b5dd58` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b5dd5c"></a> `00b5dd5c` | `c9 8e 40 f8` | ldr x9,[x22, #0x8]! | `FALL_THROUGH`
<a id="insn-00b5dd60"></a> `00b5dd60` | `29 ff ff b5` | cbnz x9,0x00b5dd44 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd64"></a> `00b5dd64` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00b5dd68"></a> `00b5dd68` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b5dd6c"></a> `00b5dd6c` | `c8 03 00 b5` | cbnz x8,0x00b5dde4 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd70"></a> `00b5dd70` | `0b 00 00 14` | b 0x00b5dd9c | `UNCONDITIONAL_JUMP`
<a id="insn-00b5dd74"></a> `00b5dd74` | `f6 03 17 aa` | mov x22,x23 | `FALL_THROUGH`
<a id="insn-00b5dd78"></a> `00b5dd78` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b5dd7c"></a> `00b5dd7c` | `48 03 00 b5` | cbnz x8,0x00b5dde4 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd80"></a> `00b5dd80` | `07 00 00 14` | b 0x00b5dd9c | `UNCONDITIONAL_JUMP`
<a id="insn-00b5dd84"></a> `00b5dd84` | `34 15 00 f9` | str x20,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00b5dd88"></a> `00b5dd88` | `17 00 00 14` | b 0x00b5dde4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5dd8c"></a> `00b5dd8c` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00b5dd90"></a> `00b5dd90` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b5dd94"></a> `00b5dd94` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00b5dd98"></a> `00b5dd98` | `68 02 00 b5` | cbnz x8,0x00b5dde4 | `CONDITIONAL_JUMP`
<a id="insn-00b5dd9c"></a> `00b5dd9c` | `00 06 80 52` | mov w0,#0x30 | `FALL_THROUGH`
<a id="insn-00b5dda0"></a> `00b5dda0` | `08 ed 03 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5dda4"></a> `00b5dda4` | `15 50 02 a9` | stp x21,x20,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00b5dda8"></a> `00b5dda8` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00b5ddac"></a> `00b5ddac` | `17 08 00 f9` | str x23,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ddb0"></a> `00b5ddb0` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00b5ddb4"></a> `00b5ddb4` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00b5ddb8"></a> `00b5ddb8` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b5ddbc"></a> `00b5ddbc` | `88 00 00 b4` | cbz x8,0x00b5ddcc | `CONDITIONAL_JUMP`
<a id="insn-00b5ddc0"></a> `00b5ddc0` | `68 16 00 f9` | str x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00b5ddc4"></a> `00b5ddc4` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00b5ddc8"></a> `00b5ddc8` | `02 00 00 14` | b 0x00b5ddd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5ddcc"></a> `00b5ddcc` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00b5ddd0"></a> `00b5ddd0` | `60 1a 40 f9` | ldr x0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00b5ddd4"></a> `00b5ddd4` | `cf fa 03 94` | bl 0x00c5c910 | `UNCONDITIONAL_CALL`
<a id="insn-00b5ddd8"></a> `00b5ddd8` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00b5dddc"></a> `00b5dddc` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b5dde0"></a> `00b5dde0` | `68 1e 00 f9` | str x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00b5dde4"></a> `00b5dde4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5dde8"></a> `00b5dde8` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5ddec"></a> `00b5ddec` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5ddf0"></a> `00b5ddf0` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ddf4"></a> `00b5ddf4` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00b5ddf8"></a> `00b5ddf8` | `d2 f7 03 14` | b 0x00c5bd40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5dccc`](#insn-00b5dccc) 範囲 `[['00b5dccc', '00b5dcdb']]`
  - `FALL_THROUGH` [`00b5dcd8`](#insn-00b5dcd8) → [`00b5dcdc`](#insn-00b5dcdc)
- ブロック [`00b5dcdc`](#insn-00b5dcdc) 範囲 `[['00b5dcdc', '00b5dcdf']]`
  - `FALL_THROUGH` [`00b5dcdc`](#insn-00b5dcdc) → [`00b5dce0`](#insn-00b5dce0)
- ブロック [`00b5dce0`](#insn-00b5dce0) 範囲 `[['00b5dce0', '00b5dce3']]`
  - `FALL_THROUGH` [`00b5dce0`](#insn-00b5dce0) → [`00b5dce4`](#insn-00b5dce4)
- ブロック [`00b5dce4`](#insn-00b5dce4) 範囲 `[['00b5dce4', '00b5dce7']]`
  - `FALL_THROUGH` [`00b5dce4`](#insn-00b5dce4) → [`00b5dce8`](#insn-00b5dce8)
- ブロック [`00b5dce8`](#insn-00b5dce8) 範囲 `[['00b5dce8', '00b5dceb']]`
  - `FALL_THROUGH` [`00b5dce8`](#insn-00b5dce8) → [`00b5dcec`](#insn-00b5dcec)
- ブロック [`00b5dcec`](#insn-00b5dcec) 範囲 `[['00b5dcec', '00b5dcef']]`
  - `FALL_THROUGH` [`00b5dcec`](#insn-00b5dcec) → [`00b5dcf0`](#insn-00b5dcf0)
- ブロック [`00b5dcf0`](#insn-00b5dcf0) 範囲 `[['00b5dcf0', '00b5dcfb']]`
  - `CONDITIONAL_JUMP` [`00b5dcf8`](#insn-00b5dcf8) → [`00b5dd74`](#insn-00b5dd74)
  - `FALL_THROUGH` [`00b5dcf8`](#insn-00b5dcf8) → [`00b5dcfc`](#insn-00b5dcfc)
- ブロック [`00b5dcfc`](#insn-00b5dcfc) 範囲 `[['00b5dcfc', '00b5dd03']]`
  - `FALL_THROUGH` [`00b5dd00`](#insn-00b5dd00) → [`00b5dd04`](#insn-00b5dd04)
- ブロック [`00b5dd04`](#insn-00b5dd04) 範囲 `[['00b5dd04', '00b5dd07']]`
  - `FALL_THROUGH` [`00b5dd04`](#insn-00b5dd04) → [`00b5dd08`](#insn-00b5dd08)
- ブロック [`00b5dd08`](#insn-00b5dd08) 範囲 `[['00b5dd08', '00b5dd1b']]`
  - `CONDITIONAL_JUMP` [`00b5dd18`](#insn-00b5dd18) → [`00b5dd04`](#insn-00b5dd04)
  - `FALL_THROUGH` [`00b5dd18`](#insn-00b5dd18) → [`00b5dd1c`](#insn-00b5dd1c)
- ブロック [`00b5dd1c`](#insn-00b5dd1c) 範囲 `[['00b5dd1c', '00b5dd23']]`
  - `CONDITIONAL_JUMP` [`00b5dd20`](#insn-00b5dd20) → [`00b5dd30`](#insn-00b5dd30)
  - `FALL_THROUGH` [`00b5dd20`](#insn-00b5dd20) → [`00b5dd24`](#insn-00b5dd24)
- ブロック [`00b5dd24`](#insn-00b5dd24) 範囲 `[['00b5dd24', '00b5dd2f']]`
  - `CONDITIONAL_JUMP` [`00b5dd2c`](#insn-00b5dd2c) → [`00b5dd84`](#insn-00b5dd84)
  - `FALL_THROUGH` [`00b5dd2c`](#insn-00b5dd2c) → [`00b5dd30`](#insn-00b5dd30)
- ブロック [`00b5dd30`](#insn-00b5dd30) 範囲 `[['00b5dd30', '00b5dd37']]`
  - `UNCONDITIONAL_JUMP` [`00b5dd34`](#insn-00b5dd34) → [`00b5dd48`](#insn-00b5dd48)
- ブロック [`00b5dd38`](#insn-00b5dd38) 範囲 `[['00b5dd38', '00b5dd3f']]`
  - `CONDITIONAL_JUMP` [`00b5dd3c`](#insn-00b5dd3c) → [`00b5dd8c`](#insn-00b5dd8c)
  - `FALL_THROUGH` [`00b5dd3c`](#insn-00b5dd3c) → [`00b5dd40`](#insn-00b5dd40)
- ブロック [`00b5dd40`](#insn-00b5dd40) 範囲 `[['00b5dd40', '00b5dd43']]`
  - `FALL_THROUGH` [`00b5dd40`](#insn-00b5dd40) → [`00b5dd44`](#insn-00b5dd44)
- ブロック [`00b5dd44`](#insn-00b5dd44) 範囲 `[['00b5dd44', '00b5dd47']]`
  - `FALL_THROUGH` [`00b5dd44`](#insn-00b5dd44) → [`00b5dd48`](#insn-00b5dd48)
- ブロック [`00b5dd48`](#insn-00b5dd48) 範囲 `[['00b5dd48', '00b5dd53']]`
  - `CONDITIONAL_JUMP` [`00b5dd50`](#insn-00b5dd50) → [`00b5dd38`](#insn-00b5dd38)
  - `FALL_THROUGH` [`00b5dd50`](#insn-00b5dd50) → [`00b5dd54`](#insn-00b5dd54)
- ブロック [`00b5dd54`](#insn-00b5dd54) 範囲 `[['00b5dd54', '00b5dd57']]`
  - `CONDITIONAL_JUMP` [`00b5dd54`](#insn-00b5dd54) → [`00b5dd64`](#insn-00b5dd64)
  - `FALL_THROUGH` [`00b5dd54`](#insn-00b5dd54) → [`00b5dd58`](#insn-00b5dd58)
- ブロック [`00b5dd58`](#insn-00b5dd58) 範囲 `[['00b5dd58', '00b5dd63']]`
  - `CONDITIONAL_JUMP` [`00b5dd60`](#insn-00b5dd60) → [`00b5dd44`](#insn-00b5dd44)
  - `FALL_THROUGH` [`00b5dd60`](#insn-00b5dd60) → [`00b5dd64`](#insn-00b5dd64)
- ブロック [`00b5dd64`](#insn-00b5dd64) 範囲 `[['00b5dd64', '00b5dd6f']]`
  - `CONDITIONAL_JUMP` [`00b5dd6c`](#insn-00b5dd6c) → [`00b5dde4`](#insn-00b5dde4)
  - `FALL_THROUGH` [`00b5dd6c`](#insn-00b5dd6c) → [`00b5dd70`](#insn-00b5dd70)
- ブロック [`00b5dd70`](#insn-00b5dd70) 範囲 `[['00b5dd70', '00b5dd73']]`
  - `UNCONDITIONAL_JUMP` [`00b5dd70`](#insn-00b5dd70) → [`00b5dd9c`](#insn-00b5dd9c)
- ブロック [`00b5dd74`](#insn-00b5dd74) 範囲 `[['00b5dd74', '00b5dd7f']]`
  - `CONDITIONAL_JUMP` [`00b5dd7c`](#insn-00b5dd7c) → [`00b5dde4`](#insn-00b5dde4)
  - `FALL_THROUGH` [`00b5dd7c`](#insn-00b5dd7c) → [`00b5dd80`](#insn-00b5dd80)
- ブロック [`00b5dd80`](#insn-00b5dd80) 範囲 `[['00b5dd80', '00b5dd83']]`
  - `UNCONDITIONAL_JUMP` [`00b5dd80`](#insn-00b5dd80) → [`00b5dd9c`](#insn-00b5dd9c)
- ブロック [`00b5dd84`](#insn-00b5dd84) 範囲 `[['00b5dd84', '00b5dd8b']]`
  - `UNCONDITIONAL_JUMP` [`00b5dd88`](#insn-00b5dd88) → [`00b5dde4`](#insn-00b5dde4)
- ブロック [`00b5dd8c`](#insn-00b5dd8c) 範囲 `[['00b5dd8c', '00b5dd9b']]`
  - `CONDITIONAL_JUMP` [`00b5dd98`](#insn-00b5dd98) → [`00b5dde4`](#insn-00b5dde4)
  - `FALL_THROUGH` [`00b5dd98`](#insn-00b5dd98) → [`00b5dd9c`](#insn-00b5dd9c)
- ブロック [`00b5dd9c`](#insn-00b5dd9c) 範囲 `[['00b5dd9c', '00b5dda7']]`
  - `FALL_THROUGH` [`00b5dda4`](#insn-00b5dda4) → [`00b5dda8`](#insn-00b5dda8)
- ブロック [`00b5dda8`](#insn-00b5dda8) 範囲 `[['00b5dda8', '00b5ddbf']]`
  - `CONDITIONAL_JUMP` [`00b5ddbc`](#insn-00b5ddbc) → [`00b5ddcc`](#insn-00b5ddcc)
  - `FALL_THROUGH` [`00b5ddbc`](#insn-00b5ddbc) → [`00b5ddc0`](#insn-00b5ddc0)
- ブロック [`00b5ddc0`](#insn-00b5ddc0) 範囲 `[['00b5ddc0', '00b5ddc7']]`
  - `FALL_THROUGH` [`00b5ddc4`](#insn-00b5ddc4) → [`00b5ddc8`](#insn-00b5ddc8)
- ブロック [`00b5ddc8`](#insn-00b5ddc8) 範囲 `[['00b5ddc8', '00b5ddcb']]`
  - `UNCONDITIONAL_JUMP` [`00b5ddc8`](#insn-00b5ddc8) → [`00b5ddd0`](#insn-00b5ddd0)
- ブロック [`00b5ddcc`](#insn-00b5ddcc) 範囲 `[['00b5ddcc', '00b5ddcf']]`
  - `FALL_THROUGH` [`00b5ddcc`](#insn-00b5ddcc) → [`00b5ddd0`](#insn-00b5ddd0)
- ブロック [`00b5ddd0`](#insn-00b5ddd0) 範囲 `[['00b5ddd0', '00b5dde3']]`
  - `FALL_THROUGH` [`00b5dde0`](#insn-00b5dde0) → [`00b5dde4`](#insn-00b5dde4)
- ブロック [`00b5dde4`](#insn-00b5dde4) 範囲 `[['00b5dde4', '00b5ddfb']]`

## 命令位置別の参照

- [`00b5dccc`](#insn-00b5dccc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dcd0`](#insn-00b5dcd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dcd4`](#insn-00b5dcd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dcd8`](#insn-00b5dcd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dcec`](#insn-00b5dcec) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00b5dcf8`](#insn-00b5dcf8) → [`00b5dd74`](#insn-00b5dd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd18`](#insn-00b5dd18) → [`00b5dd04`](#insn-00b5dd04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd20`](#insn-00b5dd20) → [`00b5dd30`](#insn-00b5dd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd2c`](#insn-00b5dd2c) → [`00b5dd84`](#insn-00b5dd84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd34`](#insn-00b5dd34) → [`00b5dd48`](#insn-00b5dd48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd3c`](#insn-00b5dd3c) → [`00b5dd8c`](#insn-00b5dd8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd50`](#insn-00b5dd50) → [`00b5dd38`](#insn-00b5dd38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd54`](#insn-00b5dd54) → [`00b5dd64`](#insn-00b5dd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd60`](#insn-00b5dd60) → [`00b5dd44`](#insn-00b5dd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd6c`](#insn-00b5dd6c) → [`00b5dde4`](#insn-00b5dde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd70`](#insn-00b5dd70) → [`00b5dd9c`](#insn-00b5dd9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd7c`](#insn-00b5dd7c) → [`00b5dde4`](#insn-00b5dde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd80`](#insn-00b5dd80) → [`00b5dd9c`](#insn-00b5dd9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd88`](#insn-00b5dd88) → [`00b5dde4`](#insn-00b5dde4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dd98`](#insn-00b5dd98) → [`00b5dde4`](#insn-00b5dde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dda0`](#insn-00b5dda0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddbc`](#insn-00b5ddbc) → [`00b5ddcc`](#insn-00b5ddcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddc8`](#insn-00b5ddc8) → [`00b5ddd0`](#insn-00b5ddd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddd4`](#insn-00b5ddd4) → [`00c5c910`](../00c5c/00c5c910.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c910` · 推定シンボル `None` · 推定型 `None`
- [`00b5dde8`](#insn-00b5dde8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddec`](#insn-00b5ddec) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddf0`](#insn-00b5ddf0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ddf8`](#insn-00b5ddf8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5dccc`](#insn-00b5dccc)

~~~json
{
  "source": "00b5dccc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dcd0`](#insn-00b5dcd0)

~~~json
{
  "source": "00b5dcd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dcd4`](#insn-00b5dcd4)

~~~json
{
  "source": "00b5dcd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dcd8`](#insn-00b5dcd8)

~~~json
{
  "source": "00b5dcd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dcec`](#insn-00b5dcec)

~~~json
{
  "source": "00b5dcec",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5dcf8`](#insn-00b5dcf8)

~~~json
{
  "source": "00b5dcf8",
  "target": "00b5dd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd18`](#insn-00b5dd18)

~~~json
{
  "source": "00b5dd18",
  "target": "00b5dd04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd20`](#insn-00b5dd20)

~~~json
{
  "source": "00b5dd20",
  "target": "00b5dd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd2c`](#insn-00b5dd2c)

~~~json
{
  "source": "00b5dd2c",
  "target": "00b5dd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd34`](#insn-00b5dd34)

~~~json
{
  "source": "00b5dd34",
  "target": "00b5dd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd3c`](#insn-00b5dd3c)

~~~json
{
  "source": "00b5dd3c",
  "target": "00b5dd8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd50`](#insn-00b5dd50)

~~~json
{
  "source": "00b5dd50",
  "target": "00b5dd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd54`](#insn-00b5dd54)

~~~json
{
  "source": "00b5dd54",
  "target": "00b5dd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd60`](#insn-00b5dd60)

~~~json
{
  "source": "00b5dd60",
  "target": "00b5dd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd6c`](#insn-00b5dd6c)

~~~json
{
  "source": "00b5dd6c",
  "target": "00b5dde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd70`](#insn-00b5dd70)

~~~json
{
  "source": "00b5dd70",
  "target": "00b5dd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd7c`](#insn-00b5dd7c)

~~~json
{
  "source": "00b5dd7c",
  "target": "00b5dde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd80`](#insn-00b5dd80)

~~~json
{
  "source": "00b5dd80",
  "target": "00b5dd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd88`](#insn-00b5dd88)

~~~json
{
  "source": "00b5dd88",
  "target": "00b5dde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dd98`](#insn-00b5dd98)

~~~json
{
  "source": "00b5dd98",
  "target": "00b5dde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dda0`](#insn-00b5dda0)

~~~json
{
  "source": "00b5dda0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5ddbc`](#insn-00b5ddbc)

~~~json
{
  "source": "00b5ddbc",
  "target": "00b5ddcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ddc8`](#insn-00b5ddc8)

~~~json
{
  "source": "00b5ddc8",
  "target": "00b5ddd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ddd4`](#insn-00b5ddd4)

~~~json
{
  "source": "00b5ddd4",
  "target": "00c5c910",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5dde8`](#insn-00b5dde8)

~~~json
{
  "source": "00b5dde8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ddec`](#insn-00b5ddec)

~~~json
{
  "source": "00b5ddec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ddf0`](#insn-00b5ddf0)

~~~json
{
  "source": "00b5ddf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ddf8`](#insn-00b5ddf8)

~~~json
{
  "source": "00b5ddf8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
