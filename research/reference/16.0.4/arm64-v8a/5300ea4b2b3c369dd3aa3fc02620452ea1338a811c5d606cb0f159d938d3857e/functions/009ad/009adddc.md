# 009adddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009ada74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada74.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0006.md#compare-c92e7aa99ff959a13c3a2a076c72c599)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009adddc",
  "name": "FUN_009adddc",
  "size": 384,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "43206b871fcf6acc24811f8e4de5a3be4edb6d8678f06c1488d8854fac62d75f",
  "source_text_sha256": "43206b871fcf6acc24811f8e4de5a3be4edb6d8678f06c1488d8854fac62d75f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009adddc",
        "009adf57"
      ],
      [
        "009adf94",
        "009adf97"
      ]
    ],
    "bytes_sha256": "b5e2659a421f2eadd1242d3be0387d6361c68199a4baea315bb62217cd68a34c",
    "instruction_count": 96,
    "instruction_bytes": 384,
    "body_bytes": 384,
    "indirect": 2,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00a27524](../00a27/00a27524.md)

## 呼び出し先

- [00480488](../00480/00480488.md)
- [009b1f44](../009b1/009b1f44.md)
- [009b1f50](../009b1/009b1f50.md)
- [009b4e68](../009b4/009b4e68.md)
- [009b6f20](../009b6/009b6f20.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1893 bytes

~~~c

void FUN_009adddc(long *param_1,undefined8 param_2,undefined4 param_3)

{
  long lVar1;
  char cVar2;
  long lVar3;
  long *plVar4;
  long *plVar5;
  long lVar6;
  int iVar7;
  long lVar8;
  long *local_68;
  long *local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  lVar6 = *param_1;
  for (lVar8 = param_1[1]; lVar8 != lVar6; lVar8 = lVar8 + -0x10) {
    plVar5 = *(long **)(lVar8 + -8);
    if ((plVar5 != (long *)0x0) && (lVar3 = FUN_00c55020(0xffffffffffffffff,plVar5 + 1), lVar3 == 0)
       ) {
      (**(code **)(*plVar5 + 0x10))(plVar5);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar5);
    }
  }
  param_1[1] = lVar6;
  cVar2 = FUN_00480488(param_2);
  iVar7 = (int)cVar2;
  if (0 < iVar7) {
    do {
      plVar4 = (long *)_Znwm(0x20);
      plVar5 = plVar4 + 3;
      plVar4[1] = 0;
      plVar4[2] = 0;
      *plVar4 = (long)&PTR_FUN_00c89de0;
      FUN_009b4e68(plVar5);
      local_68 = plVar5;
      local_60 = plVar4;
      FUN_009b6f20(plVar5,param_2,param_3);
      plVar5 = (long *)param_1[1];
      if (plVar5 < (long *)param_1[2]) {
        *plVar5 = (long)local_68;
        plVar5[1] = (long)local_60;
        if (local_60 != (long *)0x0) {
          FUN_00c54ff0(1,local_60 + 1);
        }
        plVar5 = plVar5 + 2;
      }
      else {
        plVar5 = (long *)FUN_009b1f50(param_1,&local_68);
      }
      plVar4 = local_60;
      param_1[1] = (long)plVar5;
      if ((local_60 != (long *)0x0) &&
         (lVar6 = FUN_00c55020(0xffffffffffffffff,local_60 + 1), lVar6 == 0)) {
        (**(code **)(*plVar4 + 0x10))(plVar4);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
      }
      iVar7 = iVar7 + -1;
    } while (iVar7 != 0);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009adddc"></a> `009adddc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-009adde0"></a> `009adde0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009adde4"></a> `009adde4` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009adde8"></a> `009adde8` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009addec"></a> `009addec` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009addf0"></a> `009addf0` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009addf4"></a> `009addf4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-009addf8"></a> `009addf8` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009addfc"></a> `009addfc` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-009ade00"></a> `009ade00` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-009ade04"></a> `009ade04` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-009ade08"></a> `009ade08` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-009ade0c"></a> `009ade0c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009ade10"></a> `009ade10` | `17 64 40 a9` | ldp x23,x25,[x0] | `FALL_THROUGH`
<a id="insn-009ade14"></a> `009ade14` | `3f 03 17 eb` | cmp x25,x23 | `FALL_THROUGH`
<a id="insn-009ade18"></a> `009ade18` | `a1 01 00 54` | b.ne 0x009ade4c | `CONDITIONAL_JUMP`
<a id="insn-009ade1c"></a> `009ade1c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009ade20"></a> `009ade20` | `97 06 00 f9` | str x23,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009ade24"></a> `009ade24` | `99 49 eb 97` | bl 0x00480488 | `UNCONDITIONAL_CALL`
<a id="insn-009ade28"></a> `009ade28` | `19 1c 00 13` | sxtb w25,w0 | `FALL_THROUGH`
<a id="insn-009ade2c"></a> `009ade2c` | `3f 07 00 71` | cmp w25,#0x1 | `FALL_THROUGH`
<a id="insn-009ade30"></a> `009ade30` | `eb 07 00 54` | b.lt 0x009adf2c | `CONDITIONAL_JUMP`
<a id="insn-009ade34"></a> `009ade34` | `fa 16 00 90` | adrp x26,0xc89000 | `FALL_THROUGH`
<a id="insn-009ade38"></a> `009ade38` | `5a 83 37 91` | add x26,x26,#0xde0 | `FALL_THROUGH`
<a id="insn-009ade3c"></a> `009ade3c` | `13 00 00 14` | b 0x009ade88 | `UNCONDITIONAL_JUMP`
<a id="insn-009ade40"></a> `009ade40` | `39 43 00 d1` | sub x25,x25,#0x10 | `FALL_THROUGH`
<a id="insn-009ade44"></a> `009ade44` | `3f 03 17 eb` | cmp x25,x23 | `FALL_THROUGH`
<a id="insn-009ade48"></a> `009ade48` | `a0 fe ff 54` | b.eq 0x009ade1c | `CONDITIONAL_JUMP`
<a id="insn-009ade4c"></a> `009ade4c` | `36 83 5f f8` | ldur x22,[x25, #-0x8] | `FALL_THROUGH`
<a id="insn-009ade50"></a> `009ade50` | `96 ff ff b4` | cbz x22,0x009ade40 | `CONDITIONAL_JUMP`
<a id="insn-009ade54"></a> `009ade54` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-009ade58"></a> `009ade58` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009ade5c"></a> `009ade5c` | `71 9c 0a 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009ade60"></a> `009ade60` | `00 ff ff b5` | cbnz x0,0x009ade40 | `CONDITIONAL_JUMP`
<a id="insn-009ade64"></a> `009ade64` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-009ade68"></a> `009ade68` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009ade6c"></a> `009ade6c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009ade70"></a> `009ade70` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009ade74"></a> `009ade74` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009ade78"></a> `009ade78` | `ce ac 0a 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009ade7c"></a> `009ade7c` | `f1 ff ff 17` | b 0x009ade40 | `UNCONDITIONAL_JUMP`
<a id="insn-009ade80"></a> `009ade80` | `39 07 00 71` | subs w25,w25,#0x1 | `FALL_THROUGH`
<a id="insn-009ade84"></a> `009ade84` | `40 05 00 54` | b.eq 0x009adf2c | `CONDITIONAL_JUMP`
<a id="insn-009ade88"></a> `009ade88` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-009ade8c"></a> `009ade8c` | `cd ac 0a 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-009ade90"></a> `009ade90` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-009ade94"></a> `009ade94` | `17 60 00 91` | add x23,x0,#0x18 | `FALL_THROUGH`
<a id="insn-009ade98"></a> `009ade98` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-009ade9c"></a> `009ade9c` | `1a 00 00 f9` | str x26,[x0] | `FALL_THROUGH`
<a id="insn-009adea0"></a> `009adea0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-009adea4"></a> `009adea4` | `f1 1b 00 94` | bl 0x009b4e68 | `UNCONDITIONAL_CALL`
<a id="insn-009adea8"></a> `009adea8` | `f7 db 00 a9` | stp x23,x22,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009adeac"></a> `009adeac` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-009adeb0"></a> `009adeb0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-009adeb4"></a> `009adeb4` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-009adeb8"></a> `009adeb8` | `1a 24 00 94` | bl 0x009b6f20 | `UNCONDITIONAL_CALL`
<a id="insn-009adebc"></a> `009adebc` | `96 a2 40 a9` | ldp x22,x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009adec0"></a> `009adec0` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-009adec4"></a> `009adec4` | `22 01 00 54` | b.cs 0x009adee8 | `CONDITIONAL_JUMP`
<a id="insn-009adec8"></a> `009adec8` | `e9 a3 40 a9` | ldp x9,x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009adecc"></a> `009adecc` | `c9 22 00 a9` | stp x9,x8,[x22] | `FALL_THROUGH`
<a id="insn-009aded0"></a> `009aded0` | `88 00 00 b4` | cbz x8,0x009adee0 | `CONDITIONAL_JUMP`
<a id="insn-009aded4"></a> `009aded4` | `01 21 00 91` | add x1,x8,#0x8 | `FALL_THROUGH`
<a id="insn-009aded8"></a> `009aded8` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-009adedc"></a> `009adedc` | `45 9c 0a 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-009adee0"></a> `009adee0` | `c0 42 00 91` | add x0,x22,#0x10 | `FALL_THROUGH`
<a id="insn-009adee4"></a> `009adee4` | `04 00 00 14` | b 0x009adef4 | `UNCONDITIONAL_JUMP`
<a id="insn-009adee8"></a> `009adee8` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-009adeec"></a> `009adeec` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009adef0"></a> `009adef0` | `18 10 00 94` | bl 0x009b1f50 | `UNCONDITIONAL_CALL`
<a id="insn-009adef4"></a> `009adef4` | `f6 0b 40 f9` | ldr x22,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009adef8"></a> `009adef8` | `80 06 00 f9` | str x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009adefc"></a> `009adefc` | `36 fc ff b4` | cbz x22,0x009ade80 | `CONDITIONAL_JUMP`
<a id="insn-009adf00"></a> `009adf00` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-009adf04"></a> `009adf04` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009adf08"></a> `009adf08` | `46 9c 0a 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009adf0c"></a> `009adf0c` | `a0 fb ff b5` | cbnz x0,0x009ade80 | `CONDITIONAL_JUMP`
<a id="insn-009adf10"></a> `009adf10` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-009adf14"></a> `009adf14` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009adf18"></a> `009adf18` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009adf1c"></a> `009adf1c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009adf20"></a> `009adf20` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-009adf24"></a> `009adf24` | `a3 ac 0a 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009adf28"></a> `009adf28` | `d6 ff ff 17` | b 0x009ade80 | `UNCONDITIONAL_JUMP`
<a id="insn-009adf2c"></a> `009adf2c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-009adf30"></a> `009adf30` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009adf34"></a> `009adf34` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009adf38"></a> `009adf38` | `e1 02 00 54` | b.ne 0x009adf94 | `CONDITIONAL_JUMP`
<a id="insn-009adf3c"></a> `009adf3c` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009adf40"></a> `009adf40` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009adf44"></a> `009adf44` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009adf48"></a> `009adf48` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009adf4c"></a> `009adf4c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009adf50"></a> `009adf50` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-009adf54"></a> `009adf54` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009adf94"></a> `009adf94` | `9f ac 0a 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009adddc`](#insn-009adddc) 範囲 `[['009adddc', '009ade1b']]`
  - `CONDITIONAL_JUMP` [`009ade18`](#insn-009ade18) → [`009ade4c`](#insn-009ade4c)
  - `FALL_THROUGH` [`009ade18`](#insn-009ade18) → [`009ade1c`](#insn-009ade1c)
- ブロック [`009ade1c`](#insn-009ade1c) 範囲 `[['009ade1c', '009ade33']]`
  - `CONDITIONAL_JUMP` [`009ade30`](#insn-009ade30) → [`009adf2c`](#insn-009adf2c)
  - `FALL_THROUGH` [`009ade30`](#insn-009ade30) → [`009ade34`](#insn-009ade34)
- ブロック [`009ade34`](#insn-009ade34) 範囲 `[['009ade34', '009ade3f']]`
  - `UNCONDITIONAL_JUMP` [`009ade3c`](#insn-009ade3c) → [`009ade88`](#insn-009ade88)
- ブロック [`009ade40`](#insn-009ade40) 範囲 `[['009ade40', '009ade4b']]`
  - `CONDITIONAL_JUMP` [`009ade48`](#insn-009ade48) → [`009ade1c`](#insn-009ade1c)
  - `FALL_THROUGH` [`009ade48`](#insn-009ade48) → [`009ade4c`](#insn-009ade4c)
- ブロック [`009ade4c`](#insn-009ade4c) 範囲 `[['009ade4c', '009ade53']]`
  - `CONDITIONAL_JUMP` [`009ade50`](#insn-009ade50) → [`009ade40`](#insn-009ade40)
  - `FALL_THROUGH` [`009ade50`](#insn-009ade50) → [`009ade54`](#insn-009ade54)
- ブロック [`009ade54`](#insn-009ade54) 範囲 `[['009ade54', '009ade63']]`
  - `CONDITIONAL_JUMP` [`009ade60`](#insn-009ade60) → [`009ade40`](#insn-009ade40)
  - `FALL_THROUGH` [`009ade60`](#insn-009ade60) → [`009ade64`](#insn-009ade64)
- ブロック [`009ade64`](#insn-009ade64) 範囲 `[['009ade64', '009ade7f']]`
  - `UNCONDITIONAL_JUMP` [`009ade7c`](#insn-009ade7c) → [`009ade40`](#insn-009ade40)
- ブロック [`009ade80`](#insn-009ade80) 範囲 `[['009ade80', '009ade87']]`
  - `CONDITIONAL_JUMP` [`009ade84`](#insn-009ade84) → [`009adf2c`](#insn-009adf2c)
  - `FALL_THROUGH` [`009ade84`](#insn-009ade84) → [`009ade88`](#insn-009ade88)
- ブロック [`009ade88`](#insn-009ade88) 範囲 `[['009ade88', '009adec7']]`
  - `CONDITIONAL_JUMP` [`009adec4`](#insn-009adec4) → [`009adee8`](#insn-009adee8)
  - `FALL_THROUGH` [`009adec4`](#insn-009adec4) → [`009adec8`](#insn-009adec8)
- ブロック [`009adec8`](#insn-009adec8) 範囲 `[['009adec8', '009aded3']]`
  - `CONDITIONAL_JUMP` [`009aded0`](#insn-009aded0) → [`009adee0`](#insn-009adee0)
  - `FALL_THROUGH` [`009aded0`](#insn-009aded0) → [`009aded4`](#insn-009aded4)
- ブロック [`009aded4`](#insn-009aded4) 範囲 `[['009aded4', '009adedf']]`
  - `FALL_THROUGH` [`009adedc`](#insn-009adedc) → [`009adee0`](#insn-009adee0)
- ブロック [`009adee0`](#insn-009adee0) 範囲 `[['009adee0', '009adee7']]`
  - `UNCONDITIONAL_JUMP` [`009adee4`](#insn-009adee4) → [`009adef4`](#insn-009adef4)
- ブロック [`009adee8`](#insn-009adee8) 範囲 `[['009adee8', '009adef3']]`
  - `FALL_THROUGH` [`009adef0`](#insn-009adef0) → [`009adef4`](#insn-009adef4)
- ブロック [`009adef4`](#insn-009adef4) 範囲 `[['009adef4', '009adeff']]`
  - `CONDITIONAL_JUMP` [`009adefc`](#insn-009adefc) → [`009ade80`](#insn-009ade80)
  - `FALL_THROUGH` [`009adefc`](#insn-009adefc) → [`009adf00`](#insn-009adf00)
- ブロック [`009adf00`](#insn-009adf00) 範囲 `[['009adf00', '009adf0f']]`
  - `CONDITIONAL_JUMP` [`009adf0c`](#insn-009adf0c) → [`009ade80`](#insn-009ade80)
  - `FALL_THROUGH` [`009adf0c`](#insn-009adf0c) → [`009adf10`](#insn-009adf10)
- ブロック [`009adf10`](#insn-009adf10) 範囲 `[['009adf10', '009adf2b']]`
  - `UNCONDITIONAL_JUMP` [`009adf28`](#insn-009adf28) → [`009ade80`](#insn-009ade80)
- ブロック [`009adf2c`](#insn-009adf2c) 範囲 `[['009adf2c', '009adf3b']]`
  - `CONDITIONAL_JUMP` [`009adf38`](#insn-009adf38) → [`009adf94`](#insn-009adf94)
  - `FALL_THROUGH` [`009adf38`](#insn-009adf38) → [`009adf3c`](#insn-009adf3c)
- ブロック [`009adf3c`](#insn-009adf3c) 範囲 `[['009adf3c', '009adf57']]`
- ブロック [`009adf94`](#insn-009adf94) 範囲 `[['009adf94', '009adf97']]`

## 命令位置別の参照

- [`009adde0`](#insn-009adde0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adde4`](#insn-009adde4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adde8`](#insn-009adde8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009addec`](#insn-009addec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009addf0`](#insn-009addf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade0c`](#insn-009ade0c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade18`](#insn-009ade18) → [`009ade4c`](#insn-009ade4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade24`](#insn-009ade24) → [`00480488`](../00480/00480488.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00480488` · 推定シンボル `None` · 推定型 `None`
- [`009ade30`](#insn-009ade30) → [`009adf2c`](#insn-009adf2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade3c`](#insn-009ade3c) → [`009ade88`](#insn-009ade88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade48`](#insn-009ade48) → [`009ade1c`](#insn-009ade1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade50`](#insn-009ade50) → [`009ade40`](#insn-009ade40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade5c`](#insn-009ade5c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009ade60`](#insn-009ade60) → [`009ade40`](#insn-009ade40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade78`](#insn-009ade78) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009ade7c`](#insn-009ade7c) → [`009ade40`](#insn-009ade40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade84`](#insn-009ade84) → [`009adf2c`](#insn-009adf2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009ade8c`](#insn-009ade8c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`009ade9c`](#insn-009ade9c) → `00c89de0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009adea4`](#insn-009adea4) → [`009b4e68`](../009b4/009b4e68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b4e68` · 推定シンボル `None` · 推定型 `None`
- [`009adea8`](#insn-009adea8) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adeb8`](#insn-009adeb8) → [`009b6f20`](../009b6/009b6f20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b6f20` · 推定シンボル `None` · 推定型 `None`
- [`009adec4`](#insn-009adec4) → [`009adee8`](#insn-009adee8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adec8`](#insn-009adec8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009aded0`](#insn-009aded0) → [`009adee0`](#insn-009adee0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adedc`](#insn-009adedc) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`009adee4`](#insn-009adee4) → [`009adef4`](#insn-009adef4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adef0`](#insn-009adef0) → [`009b1f50`](../009b1/009b1f50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b1f50` · 推定シンボル `None` · 推定型 `None`
- [`009adef4`](#insn-009adef4) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adefc`](#insn-009adefc) → [`009ade80`](#insn-009ade80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf08`](#insn-009adf08) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009adf0c`](#insn-009adf0c) → [`009ade80`](#insn-009ade80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf18`](#insn-009adf18) → `00c89df0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009adf1c`](#insn-009adf1c) → [`009b1f44`](../009b1/009b1f44.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `009b1f44` · 推定シンボル `None` · 推定型 `None`
- [`009adf24`](#insn-009adf24) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009adf28`](#insn-009adf28) → [`009ade80`](#insn-009ade80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf30`](#insn-009adf30) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf38`](#insn-009adf38) → [`009adf94`](#insn-009adf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf3c`](#insn-009adf3c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf40`](#insn-009adf40) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf44`](#insn-009adf44) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf48`](#insn-009adf48) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf4c`](#insn-009adf4c) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009adf94`](#insn-009adf94) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009adde0`](#insn-009adde0)

~~~json
{
  "source": "009adde0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adde4`](#insn-009adde4)

~~~json
{
  "source": "009adde4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adde8`](#insn-009adde8)

~~~json
{
  "source": "009adde8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009addec`](#insn-009addec)

~~~json
{
  "source": "009addec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009addf0`](#insn-009addf0)

~~~json
{
  "source": "009addf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade0c`](#insn-009ade0c)

~~~json
{
  "source": "009ade0c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade18`](#insn-009ade18)

~~~json
{
  "source": "009ade18",
  "target": "009ade4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade24`](#insn-009ade24)

~~~json
{
  "source": "009ade24",
  "target": "00480488",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ade30`](#insn-009ade30)

~~~json
{
  "source": "009ade30",
  "target": "009adf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade3c`](#insn-009ade3c)

~~~json
{
  "source": "009ade3c",
  "target": "009ade88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade48`](#insn-009ade48)

~~~json
{
  "source": "009ade48",
  "target": "009ade1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade50`](#insn-009ade50)

~~~json
{
  "source": "009ade50",
  "target": "009ade40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade5c`](#insn-009ade5c)

~~~json
{
  "source": "009ade5c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ade60`](#insn-009ade60)

~~~json
{
  "source": "009ade60",
  "target": "009ade40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade78`](#insn-009ade78)

~~~json
{
  "source": "009ade78",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ade7c`](#insn-009ade7c)

~~~json
{
  "source": "009ade7c",
  "target": "009ade40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade84`](#insn-009ade84)

~~~json
{
  "source": "009ade84",
  "target": "009adf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009ade8c`](#insn-009ade8c)

~~~json
{
  "source": "009ade8c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009ade9c`](#insn-009ade9c)

~~~json
{
  "source": "009ade9c",
  "target": "00c89de0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c89de0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009adea4`](#insn-009adea4)

~~~json
{
  "source": "009adea4",
  "target": "009b4e68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adea8`](#insn-009adea8)

~~~json
{
  "source": "009adea8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adeb8`](#insn-009adeb8)

~~~json
{
  "source": "009adeb8",
  "target": "009b6f20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adec4`](#insn-009adec4)

~~~json
{
  "source": "009adec4",
  "target": "009adee8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adec8`](#insn-009adec8)

~~~json
{
  "source": "009adec8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009aded0`](#insn-009aded0)

~~~json
{
  "source": "009aded0",
  "target": "009adee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adedc`](#insn-009adedc)

~~~json
{
  "source": "009adedc",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adee4`](#insn-009adee4)

~~~json
{
  "source": "009adee4",
  "target": "009adef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adef0`](#insn-009adef0)

~~~json
{
  "source": "009adef0",
  "target": "009b1f50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adef4`](#insn-009adef4)

~~~json
{
  "source": "009adef4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adefc`](#insn-009adefc)

~~~json
{
  "source": "009adefc",
  "target": "009ade80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf08`](#insn-009adf08)

~~~json
{
  "source": "009adf08",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adf0c`](#insn-009adf0c)

~~~json
{
  "source": "009adf0c",
  "target": "009ade80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf18`](#insn-009adf18)

~~~json
{
  "source": "009adf18",
  "target": "00c89df0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c89df0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009adf1c`](#insn-009adf1c)

~~~json
{
  "source": "009adf1c",
  "target": "009b1f44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adf24`](#insn-009adf24)

~~~json
{
  "source": "009adf24",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009adf28`](#insn-009adf28)

~~~json
{
  "source": "009adf28",
  "target": "009ade80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf30`](#insn-009adf30)

~~~json
{
  "source": "009adf30",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf38`](#insn-009adf38)

~~~json
{
  "source": "009adf38",
  "target": "009adf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf3c`](#insn-009adf3c)

~~~json
{
  "source": "009adf3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf40`](#insn-009adf40)

~~~json
{
  "source": "009adf40",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf44`](#insn-009adf44)

~~~json
{
  "source": "009adf44",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf48`](#insn-009adf48)

~~~json
{
  "source": "009adf48",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf4c`](#insn-009adf4c)

~~~json
{
  "source": "009adf4c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009adf94`](#insn-009adf94)

~~~json
{
  "source": "009adf94",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
