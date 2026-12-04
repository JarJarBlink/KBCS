# 00ad0dec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ad0b68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad0/00ad0b68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-5250c30ab1193bddbf8b8154c24a2917)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ad0dec",
  "name": "FUN_00ad0dec",
  "size": 220,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9c2b4b10dd85f37333579847ce7bfe13beb72e78b997371468b227ee79cc27b2",
  "source_text_sha256": "9c2b4b10dd85f37333579847ce7bfe13beb72e78b997371468b227ee79cc27b2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ad0dec",
        "00ad0ec7"
      ]
    ],
    "bytes_sha256": "0442c75e3704764f5df38878b6a7ec08348afb2e1280bee5c243f76ca59dc1aa",
    "instruction_count": 55,
    "instruction_bytes": 220,
    "body_bytes": 220,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00ae25a0](../00ae2/00ae25a0.md)

## 呼び出し先

- [00c54ff0](../00c54/00c54ff0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2450 bytes

~~~c

void FUN_00ad0dec(long *param_1,long param_2,int param_3)

{
  long lVar1;
  ulong uVar2;
  ulong uVar3;
  ulong uVar4;
  ulong uVar5;
  ulong uVar6;
  long *plVar7;
  ulong uVar8;
  undefined2 uVar9;
  undefined8 uVar10;
  
  uVar3 = *(ulong *)(param_2 + 800);
  if (uVar3 != 0) {
    uVar5 = (ulong)param_3;
    uVar10 = CONCAT17(POPCOUNT((char)(uVar3 >> 0x38)),
                      CONCAT16(POPCOUNT((char)(uVar3 >> 0x30)),
                               CONCAT15(POPCOUNT((char)(uVar3 >> 0x28)),
                                        CONCAT14(POPCOUNT((char)(uVar3 >> 0x20)),
                                                 CONCAT13(POPCOUNT((char)(uVar3 >> 0x18)),
                                                          CONCAT12(POPCOUNT((char)(uVar3 >> 0x10)),
                                                                   CONCAT11(POPCOUNT((char)(uVar3 >>
                                                                                           8)),
                                                                            POPCOUNT((char)uVar3))))
                                                ))));
    uVar9 = NEON_uaddlv(uVar10,1);
    uVar4 = CONCAT62((int6)((ulong)uVar10 >> 0x10),uVar9) & 0xffffffff;
    if (uVar4 < 2) {
      uVar6 = uVar3 - 1 & uVar5;
    }
    else {
      uVar6 = uVar5;
      if (uVar3 <= uVar5) {
        uVar6 = 0;
        if (uVar3 != 0) {
          uVar6 = uVar5 / uVar3;
        }
        uVar6 = uVar5 - uVar6 * uVar3;
      }
    }
    plVar7 = *(long **)(*(long *)(param_2 + 0x318) + uVar6 * 8);
    if ((plVar7 != (long *)0x0) && (plVar7 = (long *)*plVar7, plVar7 != (long *)0x0)) {
      do {
        uVar8 = plVar7[1];
        if (uVar8 == uVar5) {
          if ((int)plVar7[2] == param_3) {
            lVar1 = plVar7[4];
            *param_1 = plVar7[3];
            param_1[1] = lVar1;
            if (lVar1 != 0) {
              FUN_00c54ff0(1,lVar1 + 8);
            }
            return;
          }
        }
        else {
          if (uVar4 < 2) {
            uVar8 = uVar8 & uVar3 - 1;
          }
          else if (uVar3 <= uVar8) {
            uVar2 = 0;
            if (uVar3 != 0) {
              uVar2 = uVar8 / uVar3;
            }
            uVar8 = uVar8 - uVar2 * uVar3;
          }
          if (uVar8 != uVar6) break;
        }
        plVar7 = (long *)*plVar7;
      } while (plVar7 != (long *)0x0);
    }
  }
  *param_1 = 0;
  param_1[1] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ad0dec"></a> `00ad0dec` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00ad0df0"></a> `00ad0df0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ad0df4"></a> `00ad0df4` | `09 90 41 f9` | ldr x9,[x0, #0x320] | `FALL_THROUGH`
<a id="insn-00ad0df8"></a> `00ad0df8` | `29 05 00 b4` | cbz x9,0x00ad0e9c | `CONDITIONAL_JUMP`
<a id="insn-00ad0dfc"></a> `00ad0dfc` | `20 01 67 9e` | fmov d0,x9 | `FALL_THROUGH`
<a id="insn-00ad0e00"></a> `00ad0e00` | `2b 7c 40 93` | sxtw x11,w1 | `FALL_THROUGH`
<a id="insn-00ad0e04"></a> `00ad0e04` | `00 58 20 0e` | cnt v0.8B,v0.8B | `FALL_THROUGH`
<a id="insn-00ad0e08"></a> `00ad0e08` | `00 38 30 2e` | uaddlv h0,v0.8B | `FALL_THROUGH`
<a id="insn-00ad0e0c"></a> `00ad0e0c` | `0a 00 26 1e` | fmov w10,s0 | `FALL_THROUGH`
<a id="insn-00ad0e10"></a> `00ad0e10` | `5f 05 00 f1` | cmp x10,#0x1 | `FALL_THROUGH`
<a id="insn-00ad0e14"></a> `00ad0e14` | `88 00 00 54` | b.hi 0x00ad0e24 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e18"></a> `00ad0e18` | `2c 05 00 d1` | sub x12,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00ad0e1c"></a> `00ad0e1c` | `8c 01 0b 8a` | and x12,x12,x11 | `FALL_THROUGH`
<a id="insn-00ad0e20"></a> `00ad0e20` | `06 00 00 14` | b 0x00ad0e38 | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0e24"></a> `00ad0e24` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-00ad0e28"></a> `00ad0e28` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00ad0e2c"></a> `00ad0e2c` | `68 00 00 54` | b.hi 0x00ad0e38 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e30"></a> `00ad0e30` | `6c 09 c9 9a` | udiv x12,x11,x9 | `FALL_THROUGH`
<a id="insn-00ad0e34"></a> `00ad0e34` | `8c ad 09 9b` | msub x12,x12,x9,x11 | `FALL_THROUGH`
<a id="insn-00ad0e38"></a> `00ad0e38` | `0d 8c 41 f9` | ldr x13,[x0, #0x318] | `FALL_THROUGH`
<a id="insn-00ad0e3c"></a> `00ad0e3c` | `ad 79 6c f8` | ldr x13,[x13, x12, LSL #0x3] | `FALL_THROUGH`
<a id="insn-00ad0e40"></a> `00ad0e40` | `ed 02 00 b4` | cbz x13,0x00ad0e9c | `CONDITIONAL_JUMP`
<a id="insn-00ad0e44"></a> `00ad0e44` | `ad 01 40 f9` | ldr x13,[x13] | `FALL_THROUGH`
<a id="insn-00ad0e48"></a> `00ad0e48` | `ad 02 00 b4` | cbz x13,0x00ad0e9c | `CONDITIONAL_JUMP`
<a id="insn-00ad0e4c"></a> `00ad0e4c` | `2e 05 00 d1` | sub x14,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00ad0e50"></a> `00ad0e50` | `06 00 00 14` | b 0x00ad0e68 | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0e54"></a> `00ad0e54` | `af 11 40 b9` | ldr w15,[x13, #0x10] | `FALL_THROUGH`
<a id="insn-00ad0e58"></a> `00ad0e58` | `ff 01 01 6b` | cmp w15,w1 | `FALL_THROUGH`
<a id="insn-00ad0e5c"></a> `00ad0e5c` | `60 02 00 54` | b.eq 0x00ad0ea8 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e60"></a> `00ad0e60` | `ad 01 40 f9` | ldr x13,[x13] | `FALL_THROUGH`
<a id="insn-00ad0e64"></a> `00ad0e64` | `cd 01 00 b4` | cbz x13,0x00ad0e9c | `CONDITIONAL_JUMP`
<a id="insn-00ad0e68"></a> `00ad0e68` | `af 05 40 f9` | ldr x15,[x13, #0x8] | `FALL_THROUGH`
<a id="insn-00ad0e6c"></a> `00ad0e6c` | `ff 01 0b eb` | cmp x15,x11 | `FALL_THROUGH`
<a id="insn-00ad0e70"></a> `00ad0e70` | `20 ff ff 54` | b.eq 0x00ad0e54 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e74"></a> `00ad0e74` | `5f 05 00 f1` | cmp x10,#0x1 | `FALL_THROUGH`
<a id="insn-00ad0e78"></a> `00ad0e78` | `68 00 00 54` | b.hi 0x00ad0e84 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e7c"></a> `00ad0e7c` | `ef 01 0e 8a` | and x15,x15,x14 | `FALL_THROUGH`
<a id="insn-00ad0e80"></a> `00ad0e80` | `05 00 00 14` | b 0x00ad0e94 | `UNCONDITIONAL_JUMP`
<a id="insn-00ad0e84"></a> `00ad0e84` | `ff 01 09 eb` | cmp x15,x9 | `FALL_THROUGH`
<a id="insn-00ad0e88"></a> `00ad0e88` | `63 00 00 54` | b.cc 0x00ad0e94 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e8c"></a> `00ad0e8c` | `f0 09 c9 9a` | udiv x16,x15,x9 | `FALL_THROUGH`
<a id="insn-00ad0e90"></a> `00ad0e90` | `0f be 09 9b` | msub x15,x16,x9,x15 | `FALL_THROUGH`
<a id="insn-00ad0e94"></a> `00ad0e94` | `ff 01 0c eb` | cmp x15,x12 | `FALL_THROUGH`
<a id="insn-00ad0e98"></a> `00ad0e98` | `40 fe ff 54` | b.eq 0x00ad0e60 | `CONDITIONAL_JUMP`
<a id="insn-00ad0e9c"></a> `00ad0e9c` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-00ad0ea0"></a> `00ad0ea0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00ad0ea4"></a> `00ad0ea4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ad0ea8"></a> `00ad0ea8` | `aa a5 41 a9` | ldp x10,x9,[x13, #0x18] | `FALL_THROUGH`
<a id="insn-00ad0eac"></a> `00ad0eac` | `0a 25 00 a9` | stp x10,x9,[x8] | `FALL_THROUGH`
<a id="insn-00ad0eb0"></a> `00ad0eb0` | `89 00 00 b4` | cbz x9,0x00ad0ec0 | `CONDITIONAL_JUMP`
<a id="insn-00ad0eb4"></a> `00ad0eb4` | `21 21 00 91` | add x1,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00ad0eb8"></a> `00ad0eb8` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ad0ebc"></a> `00ad0ebc` | `4d 10 06 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-00ad0ec0"></a> `00ad0ec0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00ad0ec4"></a> `00ad0ec4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ad0dec`](#insn-00ad0dec) 範囲 `[['00ad0dec', '00ad0dfb']]`
  - `CONDITIONAL_JUMP` [`00ad0df8`](#insn-00ad0df8) → [`00ad0e9c`](#insn-00ad0e9c)
  - `FALL_THROUGH` [`00ad0df8`](#insn-00ad0df8) → [`00ad0dfc`](#insn-00ad0dfc)
- ブロック [`00ad0dfc`](#insn-00ad0dfc) 範囲 `[['00ad0dfc', '00ad0e17']]`
  - `CONDITIONAL_JUMP` [`00ad0e14`](#insn-00ad0e14) → [`00ad0e24`](#insn-00ad0e24)
  - `FALL_THROUGH` [`00ad0e14`](#insn-00ad0e14) → [`00ad0e18`](#insn-00ad0e18)
- ブロック [`00ad0e18`](#insn-00ad0e18) 範囲 `[['00ad0e18', '00ad0e23']]`
  - `UNCONDITIONAL_JUMP` [`00ad0e20`](#insn-00ad0e20) → [`00ad0e38`](#insn-00ad0e38)
- ブロック [`00ad0e24`](#insn-00ad0e24) 範囲 `[['00ad0e24', '00ad0e2f']]`
  - `CONDITIONAL_JUMP` [`00ad0e2c`](#insn-00ad0e2c) → [`00ad0e38`](#insn-00ad0e38)
  - `FALL_THROUGH` [`00ad0e2c`](#insn-00ad0e2c) → [`00ad0e30`](#insn-00ad0e30)
- ブロック [`00ad0e30`](#insn-00ad0e30) 範囲 `[['00ad0e30', '00ad0e37']]`
  - `FALL_THROUGH` [`00ad0e34`](#insn-00ad0e34) → [`00ad0e38`](#insn-00ad0e38)
- ブロック [`00ad0e38`](#insn-00ad0e38) 範囲 `[['00ad0e38', '00ad0e43']]`
  - `CONDITIONAL_JUMP` [`00ad0e40`](#insn-00ad0e40) → [`00ad0e9c`](#insn-00ad0e9c)
  - `FALL_THROUGH` [`00ad0e40`](#insn-00ad0e40) → [`00ad0e44`](#insn-00ad0e44)
- ブロック [`00ad0e44`](#insn-00ad0e44) 範囲 `[['00ad0e44', '00ad0e4b']]`
  - `CONDITIONAL_JUMP` [`00ad0e48`](#insn-00ad0e48) → [`00ad0e9c`](#insn-00ad0e9c)
  - `FALL_THROUGH` [`00ad0e48`](#insn-00ad0e48) → [`00ad0e4c`](#insn-00ad0e4c)
- ブロック [`00ad0e4c`](#insn-00ad0e4c) 範囲 `[['00ad0e4c', '00ad0e53']]`
  - `UNCONDITIONAL_JUMP` [`00ad0e50`](#insn-00ad0e50) → [`00ad0e68`](#insn-00ad0e68)
- ブロック [`00ad0e54`](#insn-00ad0e54) 範囲 `[['00ad0e54', '00ad0e5f']]`
  - `CONDITIONAL_JUMP` [`00ad0e5c`](#insn-00ad0e5c) → [`00ad0ea8`](#insn-00ad0ea8)
  - `FALL_THROUGH` [`00ad0e5c`](#insn-00ad0e5c) → [`00ad0e60`](#insn-00ad0e60)
- ブロック [`00ad0e60`](#insn-00ad0e60) 範囲 `[['00ad0e60', '00ad0e67']]`
  - `CONDITIONAL_JUMP` [`00ad0e64`](#insn-00ad0e64) → [`00ad0e9c`](#insn-00ad0e9c)
  - `FALL_THROUGH` [`00ad0e64`](#insn-00ad0e64) → [`00ad0e68`](#insn-00ad0e68)
- ブロック [`00ad0e68`](#insn-00ad0e68) 範囲 `[['00ad0e68', '00ad0e73']]`
  - `CONDITIONAL_JUMP` [`00ad0e70`](#insn-00ad0e70) → [`00ad0e54`](#insn-00ad0e54)
  - `FALL_THROUGH` [`00ad0e70`](#insn-00ad0e70) → [`00ad0e74`](#insn-00ad0e74)
- ブロック [`00ad0e74`](#insn-00ad0e74) 範囲 `[['00ad0e74', '00ad0e7b']]`
  - `CONDITIONAL_JUMP` [`00ad0e78`](#insn-00ad0e78) → [`00ad0e84`](#insn-00ad0e84)
  - `FALL_THROUGH` [`00ad0e78`](#insn-00ad0e78) → [`00ad0e7c`](#insn-00ad0e7c)
- ブロック [`00ad0e7c`](#insn-00ad0e7c) 範囲 `[['00ad0e7c', '00ad0e83']]`
  - `UNCONDITIONAL_JUMP` [`00ad0e80`](#insn-00ad0e80) → [`00ad0e94`](#insn-00ad0e94)
- ブロック [`00ad0e84`](#insn-00ad0e84) 範囲 `[['00ad0e84', '00ad0e8b']]`
  - `CONDITIONAL_JUMP` [`00ad0e88`](#insn-00ad0e88) → [`00ad0e94`](#insn-00ad0e94)
  - `FALL_THROUGH` [`00ad0e88`](#insn-00ad0e88) → [`00ad0e8c`](#insn-00ad0e8c)
- ブロック [`00ad0e8c`](#insn-00ad0e8c) 範囲 `[['00ad0e8c', '00ad0e93']]`
  - `FALL_THROUGH` [`00ad0e90`](#insn-00ad0e90) → [`00ad0e94`](#insn-00ad0e94)
- ブロック [`00ad0e94`](#insn-00ad0e94) 範囲 `[['00ad0e94', '00ad0e9b']]`
  - `CONDITIONAL_JUMP` [`00ad0e98`](#insn-00ad0e98) → [`00ad0e60`](#insn-00ad0e60)
  - `FALL_THROUGH` [`00ad0e98`](#insn-00ad0e98) → [`00ad0e9c`](#insn-00ad0e9c)
- ブロック [`00ad0e9c`](#insn-00ad0e9c) 範囲 `[['00ad0e9c', '00ad0ea7']]`
- ブロック [`00ad0ea8`](#insn-00ad0ea8) 範囲 `[['00ad0ea8', '00ad0eb3']]`
  - `CONDITIONAL_JUMP` [`00ad0eb0`](#insn-00ad0eb0) → [`00ad0ec0`](#insn-00ad0ec0)
  - `FALL_THROUGH` [`00ad0eb0`](#insn-00ad0eb0) → [`00ad0eb4`](#insn-00ad0eb4)
- ブロック [`00ad0eb4`](#insn-00ad0eb4) 範囲 `[['00ad0eb4', '00ad0ebf']]`
  - `FALL_THROUGH` [`00ad0ebc`](#insn-00ad0ebc) → [`00ad0ec0`](#insn-00ad0ec0)
- ブロック [`00ad0ec0`](#insn-00ad0ec0) 範囲 `[['00ad0ec0', '00ad0ec7']]`

## 命令位置別の参照

- [`00ad0dec`](#insn-00ad0dec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0df8`](#insn-00ad0df8) → [`00ad0e9c`](#insn-00ad0e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e14`](#insn-00ad0e14) → [`00ad0e24`](#insn-00ad0e24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e20`](#insn-00ad0e20) → [`00ad0e38`](#insn-00ad0e38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e2c`](#insn-00ad0e2c) → [`00ad0e38`](#insn-00ad0e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e40`](#insn-00ad0e40) → [`00ad0e9c`](#insn-00ad0e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e48`](#insn-00ad0e48) → [`00ad0e9c`](#insn-00ad0e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e50`](#insn-00ad0e50) → [`00ad0e68`](#insn-00ad0e68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e5c`](#insn-00ad0e5c) → [`00ad0ea8`](#insn-00ad0ea8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e64`](#insn-00ad0e64) → [`00ad0e9c`](#insn-00ad0e9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e70`](#insn-00ad0e70) → [`00ad0e54`](#insn-00ad0e54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e78`](#insn-00ad0e78) → [`00ad0e84`](#insn-00ad0e84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e80`](#insn-00ad0e80) → [`00ad0e94`](#insn-00ad0e94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e88`](#insn-00ad0e88) → [`00ad0e94`](#insn-00ad0e94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0e98`](#insn-00ad0e98) → [`00ad0e60`](#insn-00ad0e60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0ea0`](#insn-00ad0ea0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0eb0`](#insn-00ad0eb0) → [`00ad0ec0`](#insn-00ad0ec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad0ebc`](#insn-00ad0ebc) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`00ad0ec0`](#insn-00ad0ec0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ad0dec`](#insn-00ad0dec)

~~~json
{
  "source": "00ad0dec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0df8`](#insn-00ad0df8)

~~~json
{
  "source": "00ad0df8",
  "target": "00ad0e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e14`](#insn-00ad0e14)

~~~json
{
  "source": "00ad0e14",
  "target": "00ad0e24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e20`](#insn-00ad0e20)

~~~json
{
  "source": "00ad0e20",
  "target": "00ad0e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e2c`](#insn-00ad0e2c)

~~~json
{
  "source": "00ad0e2c",
  "target": "00ad0e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e40`](#insn-00ad0e40)

~~~json
{
  "source": "00ad0e40",
  "target": "00ad0e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e48`](#insn-00ad0e48)

~~~json
{
  "source": "00ad0e48",
  "target": "00ad0e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e50`](#insn-00ad0e50)

~~~json
{
  "source": "00ad0e50",
  "target": "00ad0e68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e5c`](#insn-00ad0e5c)

~~~json
{
  "source": "00ad0e5c",
  "target": "00ad0ea8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e64`](#insn-00ad0e64)

~~~json
{
  "source": "00ad0e64",
  "target": "00ad0e9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e70`](#insn-00ad0e70)

~~~json
{
  "source": "00ad0e70",
  "target": "00ad0e54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e78`](#insn-00ad0e78)

~~~json
{
  "source": "00ad0e78",
  "target": "00ad0e84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e80`](#insn-00ad0e80)

~~~json
{
  "source": "00ad0e80",
  "target": "00ad0e94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e88`](#insn-00ad0e88)

~~~json
{
  "source": "00ad0e88",
  "target": "00ad0e94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0e98`](#insn-00ad0e98)

~~~json
{
  "source": "00ad0e98",
  "target": "00ad0e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0ea0`](#insn-00ad0ea0)

~~~json
{
  "source": "00ad0ea0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0eb0`](#insn-00ad0eb0)

~~~json
{
  "source": "00ad0eb0",
  "target": "00ad0ec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad0ebc`](#insn-00ad0ebc)

~~~json
{
  "source": "00ad0ebc",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad0ec0`](#insn-00ad0ec0)

~~~json
{
  "source": "00ad0ec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
