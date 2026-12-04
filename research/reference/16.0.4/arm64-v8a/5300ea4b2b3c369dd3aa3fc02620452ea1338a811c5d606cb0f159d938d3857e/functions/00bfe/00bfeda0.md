# 00bfeda0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfeb1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfeb1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-dd1152ed8ac44c6a61bfefe992d5a596)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfeda0",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EEc",
  "size": 348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dab3b6c8c8d8e03839ab4b874fb5f72fc3f88f778507a6b5275622dd04dfd703",
  "source_text_sha256": "dab3b6c8c8d8e03839ab4b874fb5f72fc3f88f778507a6b5275622dd04dfd703",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfeda0",
        "00bfeefb"
      ]
    ],
    "bytes_sha256": "48d7ae0902829eadcd821178860342a61c78c431ea71634b116b79797a43fcfb",
    "instruction_count": 87,
    "instruction_bytes": 348,
    "body_bytes": 348,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [00c5f6b0](../00c5f/00c5f6b0.md)

## 呼び出し先

- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1699 bytes

~~~c

long * _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EEc
                 (long *param_1,long *param_2,uint param_3)

{
  long lVar1;
  uint uVar2;
  undefined1 *puVar3;
  uint uVar4;
  int iVar5;
  long *plVar6;
  char local_24 [4];
  
  param_1[1] = 0;
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_24,param_1,1);
  if (local_24[0] != '\0') {
    while( true ) {
      plVar6 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
      if ((byte *)plVar6[3] == (byte *)plVar6[4]) {
        uVar4 = (**(code **)(*plVar6 + 0x48))();
        if (uVar4 == 0xffffffff) {
          uVar4 = 2;
          goto LAB_00bfeebc;
        }
      }
      else {
        uVar4 = (uint)*(byte *)plVar6[3];
      }
      if ((uVar4 & 0xff) == (param_3 & 0xff)) break;
      puVar3 = (undefined1 *)param_2[6];
      if (puVar3 == (undefined1 *)param_2[7]) {
        iVar5 = (**(code **)(*param_2 + 0x68))(param_2,uVar4 & 0xff);
        if (iVar5 == -1) break;
      }
      else {
        param_2[6] = (long)(puVar3 + 1);
        *puVar3 = (char)uVar4;
      }
      if (param_1[1] != 0x7fffffffffffffff) {
        param_1[1] = param_1[1] + 1;
      }
      plVar6 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
      if (plVar6[3] == plVar6[4]) {
        (**(code **)(*plVar6 + 0x50))();
      }
      else {
        plVar6[3] = plVar6[3] + 1;
      }
    }
    uVar4 = 0;
LAB_00bfeebc:
    lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
    uVar2 = uVar4 | 4;
    if (param_1[1] != 0) {
      uVar2 = uVar4;
    }
    _ZNSt6__ndk18ios_base5clearEj(lVar1,*(uint *)(lVar1 + 0x20) | uVar2);
  }
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfeda0"></a> `00bfeda0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfeda4"></a> `00bfeda4` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bfeda8"></a> `00bfeda8` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfedac"></a> `00bfedac` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfedb0"></a> `00bfedb0` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfedb4"></a> `00bfedb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfedb8"></a> `00bfedb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfedbc"></a> `00bfedbc` | `f5 03 02 2a` | mov w21,w2 | `FALL_THROUGH`
<a id="insn-00bfedc0"></a> `00bfedc0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfedc4"></a> `00bfedc4` | `1f 04 00 f9` | str xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfedc8"></a> `00bfedc8` | `a0 73 00 91` | add x0,x29,#0x1c | `FALL_THROUGH`
<a id="insn-00bfedcc"></a> `00bfedcc` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfedd0"></a> `00bfedd0` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bfedd4"></a> `00bfedd4` | `cb 70 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfedd8"></a> `00bfedd8` | `a8 73 40 39` | ldrb w8,[x29, #0x1c] | `FALL_THROUGH`
<a id="insn-00bfeddc"></a> `00bfeddc` | `28 08 00 34` | cbz w8,0x00bfeee0 | `CONDITIONAL_JUMP`
<a id="insn-00bfede0"></a> `00bfede0` | `b5 1e 00 12` | and w21,w21,#0xff | `FALL_THROUGH`
<a id="insn-00bfede4"></a> `00bfede4` | `76 a2 00 91` | add x22,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00bfede8"></a> `00bfede8` | `17 00 f0 92` | mov x23,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bfedec"></a> `00bfedec` | `09 00 00 14` | b 0x00bfee10 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfedf0"></a> `00bfedf0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfedf4"></a> `00bfedf4` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfedf8"></a> `00bfedf8` | `c0 6a 68 f8` | ldr x0,[x22, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bfedfc"></a> `00bfedfc` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfee00"></a> `00bfee00` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfee04"></a> `00bfee04` | `e0 04 00 54` | b.eq 0x00bfeea0 | `CONDITIONAL_JUMP`
<a id="insn-00bfee08"></a> `00bfee08` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee0c"></a> `00bfee0c` | `08 0c 00 f9` | str x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfee10"></a> `00bfee10` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfee14"></a> `00bfee14` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfee18"></a> `00bfee18` | `c0 6a 68 f8` | ldr x0,[x22, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bfee1c"></a> `00bfee1c` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfee20"></a> `00bfee20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfee24"></a> `00bfee24` | `60 00 00 54` | b.eq 0x00bfee30 | `CONDITIONAL_JUMP`
<a id="insn-00bfee28"></a> `00bfee28` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00bfee2c"></a> `00bfee2c` | `06 00 00 14` | b 0x00bfee44 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfee30"></a> `00bfee30` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfee34"></a> `00bfee34` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00bfee38"></a> `00bfee38` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfee3c"></a> `00bfee3c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee40"></a> `00bfee40` | `c0 03 00 54` | b.eq 0x00bfeeb8 | `CONDITIONAL_JUMP`
<a id="insn-00bfee44"></a> `00bfee44` | `08 1c 00 12` | and w8,w0,#0xff | `FALL_THROUGH`
<a id="insn-00bfee48"></a> `00bfee48` | `1f 01 15 6b` | cmp w8,w21 | `FALL_THROUGH`
<a id="insn-00bfee4c"></a> `00bfee4c` | `20 03 00 54` | b.eq 0x00bfeeb0 | `CONDITIONAL_JUMP`
<a id="insn-00bfee50"></a> `00bfee50` | `89 2a 43 a9` | ldp x9,x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bfee54"></a> `00bfee54` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bfee58"></a> `00bfee58` | `a0 00 00 54` | b.eq 0x00bfee6c | `CONDITIONAL_JUMP`
<a id="insn-00bfee5c"></a> `00bfee5c` | `2a 05 00 91` | add x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee60"></a> `00bfee60` | `8a 1a 00 f9` | str x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bfee64"></a> `00bfee64` | `28 01 00 39` | strb w8,[x9] | `FALL_THROUGH`
<a id="insn-00bfee68"></a> `00bfee68` | `08 00 00 14` | b 0x00bfee88 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfee6c"></a> `00bfee6c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfee70"></a> `00bfee70` | `08 35 40 f9` | ldr x8,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-00bfee74"></a> `00bfee74` | `01 1c 00 12` | and w1,w0,#0xff | `FALL_THROUGH`
<a id="insn-00bfee78"></a> `00bfee78` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfee7c"></a> `00bfee7c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfee80"></a> `00bfee80` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee84"></a> `00bfee84` | `60 01 00 54` | b.eq 0x00bfeeb0 | `CONDITIONAL_JUMP`
<a id="insn-00bfee88"></a> `00bfee88` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfee8c"></a> `00bfee8c` | `1f 01 17 eb` | cmp x8,x23 | `FALL_THROUGH`
<a id="insn-00bfee90"></a> `00bfee90` | `00 fb ff 54` | b.eq 0x00bfedf0 | `CONDITIONAL_JUMP`
<a id="insn-00bfee94"></a> `00bfee94` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfee98"></a> `00bfee98` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfee9c"></a> `00bfee9c` | `d5 ff ff 17` | b 0x00bfedf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfeea0"></a> `00bfeea0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfeea4"></a> `00bfeea4` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00bfeea8"></a> `00bfeea8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfeeac"></a> `00bfeeac` | `d9 ff ff 17` | b 0x00bfee10 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfeeb0"></a> `00bfeeb0` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bfeeb4"></a> `00bfeeb4` | `02 00 00 14` | b 0x00bfeebc | `UNCONDITIONAL_JUMP`
<a id="insn-00bfeeb8"></a> `00bfeeb8` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00bfeebc"></a> `00bfeebc` | `69 2a 40 a9` | ldp x9,x10,[x19] | `FALL_THROUGH`
<a id="insn-00bfeec0"></a> `00bfeec0` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfeec4"></a> `00bfeec4` | `5f 01 00 f1` | cmp x10,#0x0 | `FALL_THROUGH`
<a id="insn-00bfeec8"></a> `00bfeec8` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfeecc"></a> `00bfeecc` | `09 01 1e 32` | orr w9,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfeed0"></a> `00bfeed0` | `0a 20 40 b9` | ldr w10,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfeed4"></a> `00bfeed4` | `28 01 88 1a` | csel w8,w9,w8,eq | `FALL_THROUGH`
<a id="insn-00bfeed8"></a> `00bfeed8` | `41 01 08 2a` | orr w1,w10,w8 | `FALL_THROUGH`
<a id="insn-00bfeedc"></a> `00bfeedc` | `bd 69 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfeee0"></a> `00bfeee0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfeee4"></a> `00bfeee4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfeee8"></a> `00bfeee8` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfeeec"></a> `00bfeeec` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfeef0"></a> `00bfeef0` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bfeef4"></a> `00bfeef4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfeef8"></a> `00bfeef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfeda0`](#insn-00bfeda0) 範囲 `[['00bfeda0', '00bfeddf']]`
  - `CONDITIONAL_JUMP` [`00bfeddc`](#insn-00bfeddc) → [`00bfeee0`](#insn-00bfeee0)
  - `FALL_THROUGH` [`00bfeddc`](#insn-00bfeddc) → [`00bfede0`](#insn-00bfede0)
- ブロック [`00bfede0`](#insn-00bfede0) 範囲 `[['00bfede0', '00bfedef']]`
  - `UNCONDITIONAL_JUMP` [`00bfedec`](#insn-00bfedec) → [`00bfee10`](#insn-00bfee10)
- ブロック [`00bfedf0`](#insn-00bfedf0) 範囲 `[['00bfedf0', '00bfee07']]`
  - `CONDITIONAL_JUMP` [`00bfee04`](#insn-00bfee04) → [`00bfeea0`](#insn-00bfeea0)
  - `FALL_THROUGH` [`00bfee04`](#insn-00bfee04) → [`00bfee08`](#insn-00bfee08)
- ブロック [`00bfee08`](#insn-00bfee08) 範囲 `[['00bfee08', '00bfee0f']]`
  - `FALL_THROUGH` [`00bfee0c`](#insn-00bfee0c) → [`00bfee10`](#insn-00bfee10)
- ブロック [`00bfee10`](#insn-00bfee10) 範囲 `[['00bfee10', '00bfee27']]`
  - `CONDITIONAL_JUMP` [`00bfee24`](#insn-00bfee24) → [`00bfee30`](#insn-00bfee30)
  - `FALL_THROUGH` [`00bfee24`](#insn-00bfee24) → [`00bfee28`](#insn-00bfee28)
- ブロック [`00bfee28`](#insn-00bfee28) 範囲 `[['00bfee28', '00bfee2f']]`
  - `UNCONDITIONAL_JUMP` [`00bfee2c`](#insn-00bfee2c) → [`00bfee44`](#insn-00bfee44)
- ブロック [`00bfee30`](#insn-00bfee30) 範囲 `[['00bfee30', '00bfee43']]`
  - `CONDITIONAL_JUMP` [`00bfee40`](#insn-00bfee40) → [`00bfeeb8`](#insn-00bfeeb8)
  - `FALL_THROUGH` [`00bfee40`](#insn-00bfee40) → [`00bfee44`](#insn-00bfee44)
- ブロック [`00bfee44`](#insn-00bfee44) 範囲 `[['00bfee44', '00bfee4f']]`
  - `CONDITIONAL_JUMP` [`00bfee4c`](#insn-00bfee4c) → [`00bfeeb0`](#insn-00bfeeb0)
  - `FALL_THROUGH` [`00bfee4c`](#insn-00bfee4c) → [`00bfee50`](#insn-00bfee50)
- ブロック [`00bfee50`](#insn-00bfee50) 範囲 `[['00bfee50', '00bfee5b']]`
  - `CONDITIONAL_JUMP` [`00bfee58`](#insn-00bfee58) → [`00bfee6c`](#insn-00bfee6c)
  - `FALL_THROUGH` [`00bfee58`](#insn-00bfee58) → [`00bfee5c`](#insn-00bfee5c)
- ブロック [`00bfee5c`](#insn-00bfee5c) 範囲 `[['00bfee5c', '00bfee6b']]`
  - `UNCONDITIONAL_JUMP` [`00bfee68`](#insn-00bfee68) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee6c`](#insn-00bfee6c) 範囲 `[['00bfee6c', '00bfee87']]`
  - `CONDITIONAL_JUMP` [`00bfee84`](#insn-00bfee84) → [`00bfeeb0`](#insn-00bfeeb0)
  - `FALL_THROUGH` [`00bfee84`](#insn-00bfee84) → [`00bfee88`](#insn-00bfee88)
- ブロック [`00bfee88`](#insn-00bfee88) 範囲 `[['00bfee88', '00bfee93']]`
  - `CONDITIONAL_JUMP` [`00bfee90`](#insn-00bfee90) → [`00bfedf0`](#insn-00bfedf0)
  - `FALL_THROUGH` [`00bfee90`](#insn-00bfee90) → [`00bfee94`](#insn-00bfee94)
- ブロック [`00bfee94`](#insn-00bfee94) 範囲 `[['00bfee94', '00bfee9f']]`
  - `UNCONDITIONAL_JUMP` [`00bfee9c`](#insn-00bfee9c) → [`00bfedf0`](#insn-00bfedf0)
- ブロック [`00bfeea0`](#insn-00bfeea0) 範囲 `[['00bfeea0', '00bfeeaf']]`
  - `UNCONDITIONAL_JUMP` [`00bfeeac`](#insn-00bfeeac) → [`00bfee10`](#insn-00bfee10)
- ブロック [`00bfeeb0`](#insn-00bfeeb0) 範囲 `[['00bfeeb0', '00bfeeb7']]`
  - `UNCONDITIONAL_JUMP` [`00bfeeb4`](#insn-00bfeeb4) → [`00bfeebc`](#insn-00bfeebc)
- ブロック [`00bfeeb8`](#insn-00bfeeb8) 範囲 `[['00bfeeb8', '00bfeebb']]`
  - `FALL_THROUGH` [`00bfeeb8`](#insn-00bfeeb8) → [`00bfeebc`](#insn-00bfeebc)
- ブロック [`00bfeebc`](#insn-00bfeebc) 範囲 `[['00bfeebc', '00bfeedf']]`
  - `FALL_THROUGH` [`00bfeedc`](#insn-00bfeedc) → [`00bfeee0`](#insn-00bfeee0)
- ブロック [`00bfeee0`](#insn-00bfeee0) 範囲 `[['00bfeee0', '00bfeefb']]`

## 命令位置別の参照

- [`00bfeda4`](#insn-00bfeda4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeda8`](#insn-00bfeda8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfedac`](#insn-00bfedac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfedb0`](#insn-00bfedb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfedd4`](#insn-00bfedd4) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bfedd8`](#insn-00bfedd8) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeddc`](#insn-00bfeddc) → [`00bfeee0`](#insn-00bfeee0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfedec`](#insn-00bfedec) → [`00bfee10`](#insn-00bfee10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee04`](#insn-00bfee04) → [`00bfeea0`](#insn-00bfeea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee24`](#insn-00bfee24) → [`00bfee30`](#insn-00bfee30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee2c`](#insn-00bfee2c) → [`00bfee44`](#insn-00bfee44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee40`](#insn-00bfee40) → [`00bfeeb8`](#insn-00bfeeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee4c`](#insn-00bfee4c) → [`00bfeeb0`](#insn-00bfeeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee58`](#insn-00bfee58) → [`00bfee6c`](#insn-00bfee6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee68`](#insn-00bfee68) → [`00bfee88`](#insn-00bfee88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee84`](#insn-00bfee84) → [`00bfeeb0`](#insn-00bfeeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee90`](#insn-00bfee90) → [`00bfedf0`](#insn-00bfedf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfee9c`](#insn-00bfee9c) → [`00bfedf0`](#insn-00bfedf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeeac`](#insn-00bfeeac) → [`00bfee10`](#insn-00bfee10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeeb4`](#insn-00bfeeb4) → [`00bfeebc`](#insn-00bfeebc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeedc`](#insn-00bfeedc) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfeee4`](#insn-00bfeee4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeee8`](#insn-00bfeee8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeeec`](#insn-00bfeeec) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeef0`](#insn-00bfeef0) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfeda4`](#insn-00bfeda4)

~~~json
{
  "source": "00bfeda4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeda8`](#insn-00bfeda8)

~~~json
{
  "source": "00bfeda8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfedac`](#insn-00bfedac)

~~~json
{
  "source": "00bfedac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfedb0`](#insn-00bfedb0)

~~~json
{
  "source": "00bfedb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfedd4`](#insn-00bfedd4)

~~~json
{
  "source": "00bfedd4",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfedd8`](#insn-00bfedd8)

~~~json
{
  "source": "00bfedd8",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeddc`](#insn-00bfeddc)

~~~json
{
  "source": "00bfeddc",
  "target": "00bfeee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfedec`](#insn-00bfedec)

~~~json
{
  "source": "00bfedec",
  "target": "00bfee10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee04`](#insn-00bfee04)

~~~json
{
  "source": "00bfee04",
  "target": "00bfeea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee24`](#insn-00bfee24)

~~~json
{
  "source": "00bfee24",
  "target": "00bfee30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee2c`](#insn-00bfee2c)

~~~json
{
  "source": "00bfee2c",
  "target": "00bfee44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee40`](#insn-00bfee40)

~~~json
{
  "source": "00bfee40",
  "target": "00bfeeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee4c`](#insn-00bfee4c)

~~~json
{
  "source": "00bfee4c",
  "target": "00bfeeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee58`](#insn-00bfee58)

~~~json
{
  "source": "00bfee58",
  "target": "00bfee6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee68`](#insn-00bfee68)

~~~json
{
  "source": "00bfee68",
  "target": "00bfee88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee84`](#insn-00bfee84)

~~~json
{
  "source": "00bfee84",
  "target": "00bfeeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee90`](#insn-00bfee90)

~~~json
{
  "source": "00bfee90",
  "target": "00bfedf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfee9c`](#insn-00bfee9c)

~~~json
{
  "source": "00bfee9c",
  "target": "00bfedf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeeac`](#insn-00bfeeac)

~~~json
{
  "source": "00bfeeac",
  "target": "00bfee10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeeb4`](#insn-00bfeeb4)

~~~json
{
  "source": "00bfeeb4",
  "target": "00bfeebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeedc`](#insn-00bfeedc)

~~~json
{
  "source": "00bfeedc",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfeee4`](#insn-00bfeee4)

~~~json
{
  "source": "00bfeee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeee8`](#insn-00bfeee8)

~~~json
{
  "source": "00bfeee8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeeec`](#insn-00bfeeec)

~~~json
{
  "source": "00bfeeec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeef0`](#insn-00bfeef0)

~~~json
{
  "source": "00bfeef0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
