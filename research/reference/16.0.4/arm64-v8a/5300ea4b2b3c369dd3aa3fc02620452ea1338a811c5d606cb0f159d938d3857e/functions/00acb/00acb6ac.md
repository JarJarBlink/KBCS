# 00acb6ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acb428`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acb/00acb428.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-03fce4d2c13444696efa0907f545f1b1)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acb6ac",
  "name": "FUN_00acb6ac",
  "size": 360,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "65bc9c8311c26ee9515f12a7dc24f3b9efb204226d79aa53d7635a023057b863",
  "source_text_sha256": "65bc9c8311c26ee9515f12a7dc24f3b9efb204226d79aa53d7635a023057b863",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acb6ac",
        "00acb813"
      ]
    ],
    "bytes_sha256": "25589ca78c43039691445b440bb32fbfc8294fa604dc94eb231558e3cd6b1550",
    "instruction_count": 90,
    "instruction_bytes": 360,
    "body_bytes": 360,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078a220](../0078a/0078a220.md)
- [00830cc8](../00830/00830cc8.md)
- [008cc9ac](../008cc/008cc9ac.md)
- [009003a8](../00900/009003a8.md)
- [00a3f8d4](../00a3f/00a3f8d4.md)
- [00ac1d84](../00ac1/00ac1d84.md)

## 呼び出し先

- [00467bd0](../00467/00467bd0.md)
- [004692f8](../00469/004692f8.md)
- [00469f74](../00469/00469f74.md)
- [0046b27c](../0046b/0046b27c.md)
- [0046cd34](../0046c/0046cd34.md)
- [0048a2bc](../0048a/0048a2bc.md)
- [00852654](../00852/00852654.md)
- [008b8108](../008b8/008b8108.md)
- [008b8d34](../008b8/008b8d34.md)
- [00b3d1a8](../00b3d/00b3d1a8.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1174 bytes

~~~c

void FUN_00acb6ac(long param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  int iVar2;
  undefined4 uVar3;
  undefined8 uVar4;
  long lVar5;
  undefined8 uVar6;
  undefined1 auStack_6c [20];
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  uVar4 = FUN_00467bd0();
  FUN_00852654();
  iVar2 = FUN_0046cd34();
  lVar5 = FUN_0048a2bc(param_3,0xb);
  iVar2 = iVar2 - *(int *)(lVar5 + 8);
  FUN_004692f8(uVar4,param_3,iVar2,0,0xb);
  FUN_004692f8(uVar4,param_3,iVar2 + -100,0x11,10);
  if ((*(int *)(param_1 + 0xc) == -1) || (*(char *)(param_1 + 0x14) != '\0')) {
    FUN_00469f74(uVar4,param_2,iVar2 + -0x25,8,0x3e,0x24,0x17);
  }
  else {
    lVar5 = FUN_00852654();
    uVar6 = FUN_008b8d34(lVar5 + 0x2f38,*(undefined4 *)(param_1 + 0xc));
    FUN_008b8108(uVar6,0,0);
  }
  FUN_00852654();
  iVar2 = FUN_0046cd34();
  lVar5 = FUN_00852654();
  uVar3 = FUN_00b3d1a8(lVar5 + 0xc570);
  FUN_0046b27c(auStack_6c,(float)(iVar2 + -6),0x40c00000,0xbf800000,uVar4,param_3,0,uVar3,0,0,2,0);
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
<a id="insn-00acb6ac"></a> `00acb6ac` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acb6b0"></a> `00acb6b0` | `e8 13 00 fd` | str d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acb6b4"></a> `00acb6b4` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb6b8"></a> `00acb6b8` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb6bc"></a> `00acb6bc` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acb6c0"></a> `00acb6c0` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acb6c4"></a> `00acb6c4` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acb6c8"></a> `00acb6c8` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acb6cc"></a> `00acb6cc` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00acb6d0"></a> `00acb6d0` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00acb6d4"></a> `00acb6d4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00acb6d8"></a> `00acb6d8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00acb6dc"></a> `00acb6dc` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00acb6e0"></a> `00acb6e0` | `3c 71 e6 97` | bl 0x00467bd0 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6e4"></a> `00acb6e4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00acb6e8"></a> `00acb6e8` | `db 1b f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6ec"></a> `00acb6ec` | `92 85 e6 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6f0"></a> `00acb6f0` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00acb6f4"></a> `00acb6f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb6f8"></a> `00acb6f8` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00acb6fc"></a> `00acb6fc` | `f0 fa e6 97` | bl 0x0048a2bc | `UNCONDITIONAL_CALL`
<a id="insn-00acb700"></a> `00acb700` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00acb704"></a> `00acb704` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb708"></a> `00acb708` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acb70c"></a> `00acb70c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acb710"></a> `00acb710` | `64 01 80 52` | mov w4,#0xb | `FALL_THROUGH`
<a id="insn-00acb714"></a> `00acb714` | `f7 02 08 4b` | sub w23,w23,w8 | `FALL_THROUGH`
<a id="insn-00acb718"></a> `00acb718` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00acb71c"></a> `00acb71c` | `f7 76 e6 97` | bl 0x004692f8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb720"></a> `00acb720` | `e2 92 01 51` | sub w2,w23,#0x64 | `FALL_THROUGH`
<a id="insn-00acb724"></a> `00acb724` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb728"></a> `00acb728` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acb72c"></a> `00acb72c` | `23 02 80 52` | mov w3,#0x11 | `FALL_THROUGH`
<a id="insn-00acb730"></a> `00acb730` | `44 01 80 52` | mov w4,#0xa | `FALL_THROUGH`
<a id="insn-00acb734"></a> `00acb734` | `f1 76 e6 97` | bl 0x004692f8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb738"></a> `00acb738` | `a8 0e 40 b9` | ldr w8,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-00acb73c"></a> `00acb73c` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acb740"></a> `00acb740` | `80 01 00 54` | b.eq 0x00acb770 | `CONDITIONAL_JUMP`
<a id="insn-00acb744"></a> `00acb744` | `a8 52 40 39` | ldrb w8,[x21, #0x14] | `FALL_THROUGH`
<a id="insn-00acb748"></a> `00acb748` | `48 01 00 35` | cbnz w8,0x00acb770 | `CONDITIONAL_JUMP`
<a id="insn-00acb74c"></a> `00acb74c` | `c2 1b f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acb750"></a> `00acb750` | `a1 0e 40 b9` | ldr w1,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-00acb754"></a> `00acb754` | `08 e7 85 52` | mov w8,#0x2f38 | `FALL_THROUGH`
<a id="insn-00acb758"></a> `00acb758` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acb75c"></a> `00acb75c` | `76 b5 f7 97` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-00acb760"></a> `00acb760` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb764"></a> `00acb764` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acb768"></a> `00acb768` | `68 b2 f7 97` | bl 0x008b8108 | `UNCONDITIONAL_CALL`
<a id="insn-00acb76c"></a> `00acb76c` | `09 00 00 14` | b 0x00acb790 | `UNCONDITIONAL_JUMP`
<a id="insn-00acb770"></a> `00acb770` | `e2 96 00 51` | sub w2,w23,#0x25 | `FALL_THROUGH`
<a id="insn-00acb774"></a> `00acb774` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb778"></a> `00acb778` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acb77c"></a> `00acb77c` | `03 01 80 52` | mov w3,#0x8 | `FALL_THROUGH`
<a id="insn-00acb780"></a> `00acb780` | `c4 07 80 52` | mov w4,#0x3e | `FALL_THROUGH`
<a id="insn-00acb784"></a> `00acb784` | `85 04 80 52` | mov w5,#0x24 | `FALL_THROUGH`
<a id="insn-00acb788"></a> `00acb788` | `e6 02 80 52` | mov w6,#0x17 | `FALL_THROUGH`
<a id="insn-00acb78c"></a> `00acb78c` | `fa 79 e6 97` | bl 0x00469f74 | `UNCONDITIONAL_CALL`
<a id="insn-00acb790"></a> `00acb790` | `b1 1b f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acb794"></a> `00acb794` | `68 85 e6 97` | bl 0x0046cd34 | `UNCONDITIONAL_CALL`
<a id="insn-00acb798"></a> `00acb798` | `08 18 00 51` | sub w8,w0,#0x6 | `FALL_THROUGH`
<a id="insn-00acb79c"></a> `00acb79c` | `08 01 22 1e` | scvtf s8,w8 | `FALL_THROUGH`
<a id="insn-00acb7a0"></a> `00acb7a0` | `ad 1b f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acb7a4"></a> `00acb7a4` | `08 ae 98 52` | mov w8,#0xc570 | `FALL_THROUGH`
<a id="insn-00acb7a8"></a> `00acb7a8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acb7ac"></a> `00acb7ac` | `7f c6 01 94` | bl 0x00b3d1a8 | `UNCONDITIONAL_CALL`
<a id="insn-00acb7b0"></a> `00acb7b0` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-00acb7b4"></a> `00acb7b4` | `01 10 23 1e` | fmov s1,0x40c00000 | `FALL_THROUGH`
<a id="insn-00acb7b8"></a> `00acb7b8` | `e3 03 00 2a` | mov w3,w0 | `FALL_THROUGH`
<a id="insn-00acb7bc"></a> `00acb7bc` | `02 10 3e 1e` | fmov s2,0xbf800000 | `FALL_THROUGH`
<a id="insn-00acb7c0"></a> `00acb7c0` | `e8 13 00 91` | add x8,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00acb7c4"></a> `00acb7c4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb7c8"></a> `00acb7c8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acb7cc"></a> `00acb7cc` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acb7d0"></a> `00acb7d0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00acb7d4"></a> `00acb7d4` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00acb7d8"></a> `00acb7d8` | `46 00 80 52` | mov w6,#0x2 | `FALL_THROUGH`
<a id="insn-00acb7dc"></a> `00acb7dc` | `e7 03 1f 2a` | mov w7,wzr | `FALL_THROUGH`
<a id="insn-00acb7e0"></a> `00acb7e0` | `a7 7e e6 97` | bl 0x0046b27c | `UNCONDITIONAL_CALL`
<a id="insn-00acb7e4"></a> `00acb7e4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00acb7e8"></a> `00acb7e8` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00acb7ec"></a> `00acb7ec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acb7f0"></a> `00acb7f0` | `01 01 00 54` | b.ne 0x00acb810 | `CONDITIONAL_JUMP`
<a id="insn-00acb7f4"></a> `00acb7f4` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acb7f8"></a> `00acb7f8` | `e8 13 40 fd` | ldr d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acb7fc"></a> `00acb7fc` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acb800"></a> `00acb800` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb804"></a> `00acb804` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb808"></a> `00acb808` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acb80c"></a> `00acb80c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acb810"></a> `00acb810` | `80 36 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acb6ac`](#insn-00acb6ac) 範囲 `[['00acb6ac', '00acb743']]`
  - `CONDITIONAL_JUMP` [`00acb740`](#insn-00acb740) → [`00acb770`](#insn-00acb770)
  - `FALL_THROUGH` [`00acb740`](#insn-00acb740) → [`00acb744`](#insn-00acb744)
- ブロック [`00acb744`](#insn-00acb744) 範囲 `[['00acb744', '00acb74b']]`
  - `CONDITIONAL_JUMP` [`00acb748`](#insn-00acb748) → [`00acb770`](#insn-00acb770)
  - `FALL_THROUGH` [`00acb748`](#insn-00acb748) → [`00acb74c`](#insn-00acb74c)
- ブロック [`00acb74c`](#insn-00acb74c) 範囲 `[['00acb74c', '00acb76f']]`
  - `UNCONDITIONAL_JUMP` [`00acb76c`](#insn-00acb76c) → [`00acb790`](#insn-00acb790)
- ブロック [`00acb770`](#insn-00acb770) 範囲 `[['00acb770', '00acb78f']]`
  - `FALL_THROUGH` [`00acb78c`](#insn-00acb78c) → [`00acb790`](#insn-00acb790)
- ブロック [`00acb790`](#insn-00acb790) 範囲 `[['00acb790', '00acb7f3']]`
  - `CONDITIONAL_JUMP` [`00acb7f0`](#insn-00acb7f0) → [`00acb810`](#insn-00acb810)
  - `FALL_THROUGH` [`00acb7f0`](#insn-00acb7f0) → [`00acb7f4`](#insn-00acb7f4)
- ブロック [`00acb7f4`](#insn-00acb7f4) 範囲 `[['00acb7f4', '00acb80f']]`
- ブロック [`00acb810`](#insn-00acb810) 範囲 `[['00acb810', '00acb813']]`

## 命令位置別の参照

- [`00acb6b0`](#insn-00acb6b0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6b4`](#insn-00acb6b4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6b8`](#insn-00acb6b8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6bc`](#insn-00acb6bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6c0`](#insn-00acb6c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6dc`](#insn-00acb6dc) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6e0`](#insn-00acb6e0) → [`00467bd0`](../00467/00467bd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00467bd0` · 推定シンボル `None` · 推定型 `None`
- [`00acb6e8`](#insn-00acb6e8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acb6ec`](#insn-00acb6ec) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00acb6fc`](#insn-00acb6fc) → [`0048a2bc`](../0048a/0048a2bc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a2bc` · 推定シンボル `None` · 推定型 `None`
- [`00acb71c`](#insn-00acb71c) → [`004692f8`](../00469/004692f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004692f8` · 推定シンボル `None` · 推定型 `None`
- [`00acb734`](#insn-00acb734) → [`004692f8`](../00469/004692f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004692f8` · 推定シンボル `None` · 推定型 `None`
- [`00acb740`](#insn-00acb740) → [`00acb770`](#insn-00acb770) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb748`](#insn-00acb748) → [`00acb770`](#insn-00acb770) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb74c`](#insn-00acb74c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acb75c`](#insn-00acb75c) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`00acb768`](#insn-00acb768) → [`008b8108`](../008b8/008b8108.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8108` · 推定シンボル `None` · 推定型 `None`
- [`00acb76c`](#insn-00acb76c) → [`00acb790`](#insn-00acb790) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb78c`](#insn-00acb78c) → [`00469f74`](../00469/00469f74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469f74` · 推定シンボル `None` · 推定型 `None`
- [`00acb790`](#insn-00acb790) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acb794`](#insn-00acb794) → [`0046cd34`](../0046c/0046cd34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046cd34` · 推定シンボル `None` · 推定型 `None`
- [`00acb7a0`](#insn-00acb7a0) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acb7ac`](#insn-00acb7ac) → [`00b3d1a8`](../00b3d/00b3d1a8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3d1a8` · 推定シンボル `None` · 推定型 `None`
- [`00acb7e0`](#insn-00acb7e0) → [`0046b27c`](../0046b/0046b27c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046b27c` · 推定シンボル `None` · 推定型 `None`
- [`00acb7e8`](#insn-00acb7e8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb7f0`](#insn-00acb7f0) → [`00acb810`](#insn-00acb810) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb7f4`](#insn-00acb7f4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb7f8`](#insn-00acb7f8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb7fc`](#insn-00acb7fc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb800`](#insn-00acb800) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb804`](#insn-00acb804) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb810`](#insn-00acb810) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acb6b0`](#insn-00acb6b0)

~~~json
{
  "source": "00acb6b0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6b4`](#insn-00acb6b4)

~~~json
{
  "source": "00acb6b4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6b8`](#insn-00acb6b8)

~~~json
{
  "source": "00acb6b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6bc`](#insn-00acb6bc)

~~~json
{
  "source": "00acb6bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6c0`](#insn-00acb6c0)

~~~json
{
  "source": "00acb6c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6dc`](#insn-00acb6dc)

~~~json
{
  "source": "00acb6dc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6e0`](#insn-00acb6e0)

~~~json
{
  "source": "00acb6e0",
  "target": "00467bd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6e8`](#insn-00acb6e8)

~~~json
{
  "source": "00acb6e8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6ec`](#insn-00acb6ec)

~~~json
{
  "source": "00acb6ec",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6fc`](#insn-00acb6fc)

~~~json
{
  "source": "00acb6fc",
  "target": "0048a2bc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb71c`](#insn-00acb71c)

~~~json
{
  "source": "00acb71c",
  "target": "004692f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb734`](#insn-00acb734)

~~~json
{
  "source": "00acb734",
  "target": "004692f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb740`](#insn-00acb740)

~~~json
{
  "source": "00acb740",
  "target": "00acb770",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb748`](#insn-00acb748)

~~~json
{
  "source": "00acb748",
  "target": "00acb770",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb74c`](#insn-00acb74c)

~~~json
{
  "source": "00acb74c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb75c`](#insn-00acb75c)

~~~json
{
  "source": "00acb75c",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb768`](#insn-00acb768)

~~~json
{
  "source": "00acb768",
  "target": "008b8108",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb76c`](#insn-00acb76c)

~~~json
{
  "source": "00acb76c",
  "target": "00acb790",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb78c`](#insn-00acb78c)

~~~json
{
  "source": "00acb78c",
  "target": "00469f74",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb790`](#insn-00acb790)

~~~json
{
  "source": "00acb790",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb794`](#insn-00acb794)

~~~json
{
  "source": "00acb794",
  "target": "0046cd34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7a0`](#insn-00acb7a0)

~~~json
{
  "source": "00acb7a0",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7ac`](#insn-00acb7ac)

~~~json
{
  "source": "00acb7ac",
  "target": "00b3d1a8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7e0`](#insn-00acb7e0)

~~~json
{
  "source": "00acb7e0",
  "target": "0046b27c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7e8`](#insn-00acb7e8)

~~~json
{
  "source": "00acb7e8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb7f0`](#insn-00acb7f0)

~~~json
{
  "source": "00acb7f0",
  "target": "00acb810",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb7f4`](#insn-00acb7f4)

~~~json
{
  "source": "00acb7f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb7f8`](#insn-00acb7f8)

~~~json
{
  "source": "00acb7f8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb7fc`](#insn-00acb7fc)

~~~json
{
  "source": "00acb7fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb800`](#insn-00acb800)

~~~json
{
  "source": "00acb800",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb804`](#insn-00acb804)

~~~json
{
  "source": "00acb804",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb810`](#insn-00acb810)

~~~json
{
  "source": "00acb810",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
