# 00bfefb4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfed30`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfed30.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-0834ddf016b24ba5649b6fac977d676a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfefb4",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7getlineEPclc",
  "size": 468,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6e0dc0e27960ec23364162c0639c4191404bb6de69dd0264826f54d3dc04958d",
  "source_text_sha256": "6e0dc0e27960ec23364162c0639c4191404bb6de69dd0264826f54d3dc04958d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfefb4",
        "00bff187"
      ]
    ],
    "bytes_sha256": "7230f29e73007a70e7cd722e17af51f9a1290f37be8f4081e77f585ab6827766",
    "instruction_count": 117,
    "instruction_bytes": 468,
    "body_bytes": 468,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [00c5f6c0](../00c5f/00c5f6c0.md)

## 呼び出し先

- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2043 bytes

~~~c

long * _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7getlineEPclc
                 (long *param_1,undefined1 *param_2,long param_3,uint param_4)

{
  uint uVar1;
  long *plVar2;
  uint uVar3;
  long lVar4;
  undefined1 *puVar5;
  byte local_54 [4];
  
  param_1[1] = 0;
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_54,param_1,1);
  uVar3 = (uint)local_54[0];
  if (local_54[0] != 0) {
    while( true ) {
      plVar2 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
      if ((byte *)plVar2[3] == (byte *)plVar2[4]) {
        uVar3 = (**(code **)(*plVar2 + 0x48))();
        if (uVar3 == 0xffffffff) {
          uVar3 = 2;
          goto joined_r0x00bff120;
        }
      }
      else {
        uVar3 = (uint)*(byte *)plVar2[3];
      }
      if ((uVar3 & 0xff) == (param_4 & 0xff)) {
        plVar2 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
        if (plVar2[3] == plVar2[4]) {
          (**(code **)(*plVar2 + 0x50))();
        }
        else {
          plVar2[3] = plVar2[3] + 1;
        }
        if (param_1[1] == 0x7fffffffffffffff) {
          uVar3 = 0;
        }
        else {
          uVar3 = 0;
          param_1[1] = param_1[1] + 1;
        }
        goto joined_r0x00bff120;
      }
      if (param_3 + -1 <= param_1[1]) break;
      lVar4 = *param_1;
      puVar5 = param_2 + 1;
      *param_2 = (char)uVar3;
      plVar2 = *(long **)((long)param_1 + *(long *)(lVar4 + -0x18) + 0x28);
      if (plVar2[3] == plVar2[4]) {
        (**(code **)(*plVar2 + 0x50))();
      }
      else {
        plVar2[3] = plVar2[3] + 1;
      }
      param_2 = puVar5;
      if (param_1[1] != 0x7fffffffffffffff) {
        param_1[1] = param_1[1] + 1;
      }
    }
    uVar3 = 4;
  }
joined_r0x00bff120:
  if (0 < param_3) {
    *param_2 = 0;
  }
  lVar4 = (long)param_1 + *(long *)(*param_1 + -0x18);
  uVar1 = uVar3 | 4;
  if (param_1[1] != 0) {
    uVar1 = uVar3;
  }
  _ZNSt6__ndk18ios_base5clearEj(lVar4,*(uint *)(lVar4 + 0x20) | uVar1);
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfefb4"></a> `00bfefb4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfefb8"></a> `00bfefb8` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfefbc"></a> `00bfefbc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfefc0"></a> `00bfefc0` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfefc4"></a> `00bfefc4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfefc8"></a> `00bfefc8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfefcc"></a> `00bfefcc` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfefd0"></a> `00bfefd0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfefd4"></a> `00bfefd4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfefd8"></a> `00bfefd8` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bfefdc"></a> `00bfefdc` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bfefe0"></a> `00bfefe0` | `1f 04 00 f9` | str xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfefe4"></a> `00bfefe4` | `a0 13 00 d1` | sub x0,x29,#0x4 | `FALL_THROUGH`
<a id="insn-00bfefe8"></a> `00bfefe8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfefec"></a> `00bfefec` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bfeff0"></a> `00bfeff0` | `f6 03 03 2a` | mov w22,w3 | `FALL_THROUGH`
<a id="insn-00bfeff4"></a> `00bfeff4` | `43 70 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfeff8"></a> `00bfeff8` | `a8 c3 5f 38` | ldurb w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfeffc"></a> `00bfeffc` | `c8 09 00 34` | cbz w8,0x00bff134 | `CONDITIONAL_JUMP`
<a id="insn-00bff000"></a> `00bff000` | `d6 1e 00 12` | and w22,w22,#0xff | `FALL_THROUGH`
<a id="insn-00bff004"></a> `00bff004` | `77 a2 00 91` | add x23,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00bff008"></a> `00bff008` | `98 06 00 d1` | sub x24,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff00c"></a> `00bff00c` | `19 00 f0 92` | mov x25,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bff010"></a> `00bff010` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff014"></a> `00bff014` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff018"></a> `00bff018` | `e0 6a 68 f8` | ldr x0,[x23, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bff01c"></a> `00bff01c` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff020"></a> `00bff020` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bff024"></a> `00bff024` | `60 00 00 54` | b.eq 0x00bff030 | `CONDITIONAL_JUMP`
<a id="insn-00bff028"></a> `00bff028` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00bff02c"></a> `00bff02c` | `06 00 00 14` | b 0x00bff044 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff030"></a> `00bff030` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff034"></a> `00bff034` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00bff038"></a> `00bff038` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bff03c"></a> `00bff03c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bff040"></a> `00bff040` | `60 05 00 54` | b.eq 0x00bff0ec | `CONDITIONAL_JUMP`
<a id="insn-00bff044"></a> `00bff044` | `08 1c 00 12` | and w8,w0,#0xff | `FALL_THROUGH`
<a id="insn-00bff048"></a> `00bff048` | `1f 01 16 6b` | cmp w8,w22 | `FALL_THROUGH`
<a id="insn-00bff04c"></a> `00bff04c` | `40 03 00 54` | b.eq 0x00bff0b4 | `CONDITIONAL_JUMP`
<a id="insn-00bff050"></a> `00bff050` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff054"></a> `00bff054` | `3f 01 18 eb` | cmp x9,x24 | `FALL_THROUGH`
<a id="insn-00bff058"></a> `00bff058` | `2a 04 00 54` | b.ge 0x00bff0dc | `CONDITIONAL_JUMP`
<a id="insn-00bff05c"></a> `00bff05c` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00bff060"></a> `00bff060` | `69 02 40 f9` | ldr x9,[x19] | `FALL_THROUGH`
<a id="insn-00bff064"></a> `00bff064` | `48 17 00 38` | strb w8,[x26], #0x1 | `FALL_THROUGH`
<a id="insn-00bff068"></a> `00bff068` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff06c"></a> `00bff06c` | `e0 6a 68 f8` | ldr x0,[x23, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bff070"></a> `00bff070` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff074"></a> `00bff074` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bff078"></a> `00bff078` | `80 00 00 54` | b.eq 0x00bff088 | `CONDITIONAL_JUMP`
<a id="insn-00bff07c"></a> `00bff07c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bff080"></a> `00bff080` | `08 0c 00 f9` | str x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff084"></a> `00bff084` | `04 00 00 14` | b 0x00bff094 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff088"></a> `00bff088` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff08c"></a> `00bff08c` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00bff090"></a> `00bff090` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bff094"></a> `00bff094` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff098"></a> `00bff098` | `f5 03 1a aa` | mov x21,x26 | `FALL_THROUGH`
<a id="insn-00bff09c"></a> `00bff09c` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bff0a0"></a> `00bff0a0` | `80 fb ff 54` | b.eq 0x00bff010 | `CONDITIONAL_JUMP`
<a id="insn-00bff0a4"></a> `00bff0a4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bff0a8"></a> `00bff0a8` | `f5 03 1a aa` | mov x21,x26 | `FALL_THROUGH`
<a id="insn-00bff0ac"></a> `00bff0ac` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff0b0"></a> `00bff0b0` | `d8 ff ff 17` | b 0x00bff010 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff0b4"></a> `00bff0b4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff0b8"></a> `00bff0b8` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff0bc"></a> `00bff0bc` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bff0c0"></a> `00bff0c0` | `00 15 40 f9` | ldr x0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bff0c4"></a> `00bff0c4` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff0c8"></a> `00bff0c8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bff0cc"></a> `00bff0cc` | `80 01 00 54` | b.eq 0x00bff0fc | `CONDITIONAL_JUMP`
<a id="insn-00bff0d0"></a> `00bff0d0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bff0d4"></a> `00bff0d4` | `08 0c 00 f9` | str x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff0d8"></a> `00bff0d8` | `0c 00 00 14` | b 0x00bff108 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff0dc"></a> `00bff0dc` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bff0e0"></a> `00bff0e0` | `9f 06 00 f1` | cmp x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff0e4"></a> `00bff0e4` | `ca 02 00 54` | b.ge 0x00bff13c | `CONDITIONAL_JUMP`
<a id="insn-00bff0e8"></a> `00bff0e8` | `16 00 00 14` | b 0x00bff140 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff0ec"></a> `00bff0ec` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00bff0f0"></a> `00bff0f0` | `9f 06 00 f1` | cmp x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff0f4"></a> `00bff0f4` | `4a 02 00 54` | b.ge 0x00bff13c | `CONDITIONAL_JUMP`
<a id="insn-00bff0f8"></a> `00bff0f8` | `12 00 00 14` | b 0x00bff140 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff0fc"></a> `00bff0fc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff100"></a> `00bff100` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00bff104"></a> `00bff104` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bff108"></a> `00bff108` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff10c"></a> `00bff10c` | `08 00 f0 92` | mov x8,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bff110"></a> `00bff110` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bff114"></a> `00bff114` | `a1 00 00 54` | b.ne 0x00bff128 | `CONDITIONAL_JUMP`
<a id="insn-00bff118"></a> `00bff118` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bff11c"></a> `00bff11c` | `9f 06 00 f1` | cmp x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff120"></a> `00bff120` | `ea 00 00 54` | b.ge 0x00bff13c | `CONDITIONAL_JUMP`
<a id="insn-00bff124"></a> `00bff124` | `07 00 00 14` | b 0x00bff140 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff128"></a> `00bff128` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bff12c"></a> `00bff12c` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bff130"></a> `00bff130` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff134"></a> `00bff134` | `9f 06 00 f1` | cmp x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff138"></a> `00bff138` | `4b 00 00 54` | b.lt 0x00bff140 | `CONDITIONAL_JUMP`
<a id="insn-00bff13c"></a> `00bff13c` | `bf 02 00 39` | strb wzr,[x21] | `FALL_THROUGH`
<a id="insn-00bff140"></a> `00bff140` | `69 2a 40 a9` | ldp x9,x10,[x19] | `FALL_THROUGH`
<a id="insn-00bff144"></a> `00bff144` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff148"></a> `00bff148` | `5f 01 00 f1` | cmp x10,#0x0 | `FALL_THROUGH`
<a id="insn-00bff14c"></a> `00bff14c` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bff150"></a> `00bff150` | `09 01 1e 32` | orr w9,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bff154"></a> `00bff154` | `0a 20 40 b9` | ldr w10,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bff158"></a> `00bff158` | `28 01 88 1a` | csel w8,w9,w8,eq | `FALL_THROUGH`
<a id="insn-00bff15c"></a> `00bff15c` | `41 01 08 2a` | orr w1,w10,w8 | `FALL_THROUGH`
<a id="insn-00bff160"></a> `00bff160` | `1c 69 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff164"></a> `00bff164` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bff168"></a> `00bff168` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bff16c"></a> `00bff16c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bff170"></a> `00bff170` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bff174"></a> `00bff174` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff178"></a> `00bff178` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff17c"></a> `00bff17c` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bff180"></a> `00bff180` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff184"></a> `00bff184` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfefb4`](#insn-00bfefb4) 範囲 `[['00bfefb4', '00bfefff']]`
  - `CONDITIONAL_JUMP` [`00bfeffc`](#insn-00bfeffc) → [`00bff134`](#insn-00bff134)
  - `FALL_THROUGH` [`00bfeffc`](#insn-00bfeffc) → [`00bff000`](#insn-00bff000)
- ブロック [`00bff000`](#insn-00bff000) 範囲 `[['00bff000', '00bff00f']]`
  - `FALL_THROUGH` [`00bff00c`](#insn-00bff00c) → [`00bff010`](#insn-00bff010)
- ブロック [`00bff010`](#insn-00bff010) 範囲 `[['00bff010', '00bff027']]`
  - `CONDITIONAL_JUMP` [`00bff024`](#insn-00bff024) → [`00bff030`](#insn-00bff030)
  - `FALL_THROUGH` [`00bff024`](#insn-00bff024) → [`00bff028`](#insn-00bff028)
- ブロック [`00bff028`](#insn-00bff028) 範囲 `[['00bff028', '00bff02f']]`
  - `UNCONDITIONAL_JUMP` [`00bff02c`](#insn-00bff02c) → [`00bff044`](#insn-00bff044)
- ブロック [`00bff030`](#insn-00bff030) 範囲 `[['00bff030', '00bff043']]`
  - `CONDITIONAL_JUMP` [`00bff040`](#insn-00bff040) → [`00bff0ec`](#insn-00bff0ec)
  - `FALL_THROUGH` [`00bff040`](#insn-00bff040) → [`00bff044`](#insn-00bff044)
- ブロック [`00bff044`](#insn-00bff044) 範囲 `[['00bff044', '00bff04f']]`
  - `CONDITIONAL_JUMP` [`00bff04c`](#insn-00bff04c) → [`00bff0b4`](#insn-00bff0b4)
  - `FALL_THROUGH` [`00bff04c`](#insn-00bff04c) → [`00bff050`](#insn-00bff050)
- ブロック [`00bff050`](#insn-00bff050) 範囲 `[['00bff050', '00bff05b']]`
  - `CONDITIONAL_JUMP` [`00bff058`](#insn-00bff058) → [`00bff0dc`](#insn-00bff0dc)
  - `FALL_THROUGH` [`00bff058`](#insn-00bff058) → [`00bff05c`](#insn-00bff05c)
- ブロック [`00bff05c`](#insn-00bff05c) 範囲 `[['00bff05c', '00bff07b']]`
  - `CONDITIONAL_JUMP` [`00bff078`](#insn-00bff078) → [`00bff088`](#insn-00bff088)
  - `FALL_THROUGH` [`00bff078`](#insn-00bff078) → [`00bff07c`](#insn-00bff07c)
- ブロック [`00bff07c`](#insn-00bff07c) 範囲 `[['00bff07c', '00bff087']]`
  - `UNCONDITIONAL_JUMP` [`00bff084`](#insn-00bff084) → [`00bff094`](#insn-00bff094)
- ブロック [`00bff088`](#insn-00bff088) 範囲 `[['00bff088', '00bff093']]`
  - `FALL_THROUGH` [`00bff090`](#insn-00bff090) → [`00bff094`](#insn-00bff094)
- ブロック [`00bff094`](#insn-00bff094) 範囲 `[['00bff094', '00bff0a3']]`
  - `CONDITIONAL_JUMP` [`00bff0a0`](#insn-00bff0a0) → [`00bff010`](#insn-00bff010)
  - `FALL_THROUGH` [`00bff0a0`](#insn-00bff0a0) → [`00bff0a4`](#insn-00bff0a4)
- ブロック [`00bff0a4`](#insn-00bff0a4) 範囲 `[['00bff0a4', '00bff0b3']]`
  - `UNCONDITIONAL_JUMP` [`00bff0b0`](#insn-00bff0b0) → [`00bff010`](#insn-00bff010)
- ブロック [`00bff0b4`](#insn-00bff0b4) 範囲 `[['00bff0b4', '00bff0cf']]`
  - `CONDITIONAL_JUMP` [`00bff0cc`](#insn-00bff0cc) → [`00bff0fc`](#insn-00bff0fc)
  - `FALL_THROUGH` [`00bff0cc`](#insn-00bff0cc) → [`00bff0d0`](#insn-00bff0d0)
- ブロック [`00bff0d0`](#insn-00bff0d0) 範囲 `[['00bff0d0', '00bff0db']]`
  - `UNCONDITIONAL_JUMP` [`00bff0d8`](#insn-00bff0d8) → [`00bff108`](#insn-00bff108)
- ブロック [`00bff0dc`](#insn-00bff0dc) 範囲 `[['00bff0dc', '00bff0e7']]`
  - `CONDITIONAL_JUMP` [`00bff0e4`](#insn-00bff0e4) → [`00bff13c`](#insn-00bff13c)
  - `FALL_THROUGH` [`00bff0e4`](#insn-00bff0e4) → [`00bff0e8`](#insn-00bff0e8)
- ブロック [`00bff0e8`](#insn-00bff0e8) 範囲 `[['00bff0e8', '00bff0eb']]`
  - `UNCONDITIONAL_JUMP` [`00bff0e8`](#insn-00bff0e8) → [`00bff140`](#insn-00bff140)
- ブロック [`00bff0ec`](#insn-00bff0ec) 範囲 `[['00bff0ec', '00bff0f7']]`
  - `CONDITIONAL_JUMP` [`00bff0f4`](#insn-00bff0f4) → [`00bff13c`](#insn-00bff13c)
  - `FALL_THROUGH` [`00bff0f4`](#insn-00bff0f4) → [`00bff0f8`](#insn-00bff0f8)
- ブロック [`00bff0f8`](#insn-00bff0f8) 範囲 `[['00bff0f8', '00bff0fb']]`
  - `UNCONDITIONAL_JUMP` [`00bff0f8`](#insn-00bff0f8) → [`00bff140`](#insn-00bff140)
- ブロック [`00bff0fc`](#insn-00bff0fc) 範囲 `[['00bff0fc', '00bff107']]`
  - `FALL_THROUGH` [`00bff104`](#insn-00bff104) → [`00bff108`](#insn-00bff108)
- ブロック [`00bff108`](#insn-00bff108) 範囲 `[['00bff108', '00bff117']]`
  - `CONDITIONAL_JUMP` [`00bff114`](#insn-00bff114) → [`00bff128`](#insn-00bff128)
  - `FALL_THROUGH` [`00bff114`](#insn-00bff114) → [`00bff118`](#insn-00bff118)
- ブロック [`00bff118`](#insn-00bff118) 範囲 `[['00bff118', '00bff123']]`
  - `CONDITIONAL_JUMP` [`00bff120`](#insn-00bff120) → [`00bff13c`](#insn-00bff13c)
  - `FALL_THROUGH` [`00bff120`](#insn-00bff120) → [`00bff124`](#insn-00bff124)
- ブロック [`00bff124`](#insn-00bff124) 範囲 `[['00bff124', '00bff127']]`
  - `UNCONDITIONAL_JUMP` [`00bff124`](#insn-00bff124) → [`00bff140`](#insn-00bff140)
- ブロック [`00bff128`](#insn-00bff128) 範囲 `[['00bff128', '00bff133']]`
  - `FALL_THROUGH` [`00bff130`](#insn-00bff130) → [`00bff134`](#insn-00bff134)
- ブロック [`00bff134`](#insn-00bff134) 範囲 `[['00bff134', '00bff13b']]`
  - `CONDITIONAL_JUMP` [`00bff138`](#insn-00bff138) → [`00bff140`](#insn-00bff140)
  - `FALL_THROUGH` [`00bff138`](#insn-00bff138) → [`00bff13c`](#insn-00bff13c)
- ブロック [`00bff13c`](#insn-00bff13c) 範囲 `[['00bff13c', '00bff13f']]`
  - `FALL_THROUGH` [`00bff13c`](#insn-00bff13c) → [`00bff140`](#insn-00bff140)
- ブロック [`00bff140`](#insn-00bff140) 範囲 `[['00bff140', '00bff187']]`

## 命令位置別の参照

- [`00bfefbc`](#insn-00bfefbc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefc0`](#insn-00bfefc0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefc4`](#insn-00bfefc4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefc8`](#insn-00bfefc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfefcc`](#insn-00bfefcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeff4`](#insn-00bfeff4) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bfeff8`](#insn-00bfeff8) → `Stack[-0x54]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeffc`](#insn-00bfeffc) → [`00bff134`](#insn-00bff134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff024`](#insn-00bff024) → [`00bff030`](#insn-00bff030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff02c`](#insn-00bff02c) → [`00bff044`](#insn-00bff044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff040`](#insn-00bff040) → [`00bff0ec`](#insn-00bff0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff04c`](#insn-00bff04c) → [`00bff0b4`](#insn-00bff0b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff058`](#insn-00bff058) → [`00bff0dc`](#insn-00bff0dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff078`](#insn-00bff078) → [`00bff088`](#insn-00bff088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff084`](#insn-00bff084) → [`00bff094`](#insn-00bff094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0a0`](#insn-00bff0a0) → [`00bff010`](#insn-00bff010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0b0`](#insn-00bff0b0) → [`00bff010`](#insn-00bff010) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0cc`](#insn-00bff0cc) → [`00bff0fc`](#insn-00bff0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0d8`](#insn-00bff0d8) → [`00bff108`](#insn-00bff108) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0e4`](#insn-00bff0e4) → [`00bff13c`](#insn-00bff13c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0e8`](#insn-00bff0e8) → [`00bff140`](#insn-00bff140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0f4`](#insn-00bff0f4) → [`00bff13c`](#insn-00bff13c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff0f8`](#insn-00bff0f8) → [`00bff140`](#insn-00bff140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff114`](#insn-00bff114) → [`00bff128`](#insn-00bff128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff120`](#insn-00bff120) → [`00bff13c`](#insn-00bff13c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff124`](#insn-00bff124) → [`00bff140`](#insn-00bff140) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff138`](#insn-00bff138) → [`00bff140`](#insn-00bff140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff160`](#insn-00bff160) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bff168`](#insn-00bff168) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff16c`](#insn-00bff16c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff170`](#insn-00bff170) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff174`](#insn-00bff174) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff178`](#insn-00bff178) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfefbc`](#insn-00bfefbc)

~~~json
{
  "source": "00bfefbc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefc0`](#insn-00bfefc0)

~~~json
{
  "source": "00bfefc0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefc4`](#insn-00bfefc4)

~~~json
{
  "source": "00bfefc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefc8`](#insn-00bfefc8)

~~~json
{
  "source": "00bfefc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfefcc`](#insn-00bfefcc)

~~~json
{
  "source": "00bfefcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeff4`](#insn-00bfeff4)

~~~json
{
  "source": "00bfeff4",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfeff8`](#insn-00bfeff8)

~~~json
{
  "source": "00bfeff8",
  "target": "Stack[-0x54]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeffc`](#insn-00bfeffc)

~~~json
{
  "source": "00bfeffc",
  "target": "00bff134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff024`](#insn-00bff024)

~~~json
{
  "source": "00bff024",
  "target": "00bff030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff02c`](#insn-00bff02c)

~~~json
{
  "source": "00bff02c",
  "target": "00bff044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff040`](#insn-00bff040)

~~~json
{
  "source": "00bff040",
  "target": "00bff0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff04c`](#insn-00bff04c)

~~~json
{
  "source": "00bff04c",
  "target": "00bff0b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff058`](#insn-00bff058)

~~~json
{
  "source": "00bff058",
  "target": "00bff0dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff078`](#insn-00bff078)

~~~json
{
  "source": "00bff078",
  "target": "00bff088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff084`](#insn-00bff084)

~~~json
{
  "source": "00bff084",
  "target": "00bff094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0a0`](#insn-00bff0a0)

~~~json
{
  "source": "00bff0a0",
  "target": "00bff010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0b0`](#insn-00bff0b0)

~~~json
{
  "source": "00bff0b0",
  "target": "00bff010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0cc`](#insn-00bff0cc)

~~~json
{
  "source": "00bff0cc",
  "target": "00bff0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0d8`](#insn-00bff0d8)

~~~json
{
  "source": "00bff0d8",
  "target": "00bff108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0e4`](#insn-00bff0e4)

~~~json
{
  "source": "00bff0e4",
  "target": "00bff13c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0e8`](#insn-00bff0e8)

~~~json
{
  "source": "00bff0e8",
  "target": "00bff140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0f4`](#insn-00bff0f4)

~~~json
{
  "source": "00bff0f4",
  "target": "00bff13c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff0f8`](#insn-00bff0f8)

~~~json
{
  "source": "00bff0f8",
  "target": "00bff140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff114`](#insn-00bff114)

~~~json
{
  "source": "00bff114",
  "target": "00bff128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff120`](#insn-00bff120)

~~~json
{
  "source": "00bff120",
  "target": "00bff13c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff124`](#insn-00bff124)

~~~json
{
  "source": "00bff124",
  "target": "00bff140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff138`](#insn-00bff138)

~~~json
{
  "source": "00bff138",
  "target": "00bff140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff160`](#insn-00bff160)

~~~json
{
  "source": "00bff160",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff168`](#insn-00bff168)

~~~json
{
  "source": "00bff168",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff16c`](#insn-00bff16c)

~~~json
{
  "source": "00bff16c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff170`](#insn-00bff170)

~~~json
{
  "source": "00bff170",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff174`](#insn-00bff174)

~~~json
{
  "source": "00bff174",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff178`](#insn-00bff178)

~~~json
{
  "source": "00bff178",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
