# 00b2afec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b2ad68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2ad68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-31964018cf93a0c5997b3e879f2cb6c5)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b2afec",
  "name": "FUN_00b2afec",
  "size": 404,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "75424d7dcf60922ca56e05fb84086ea8272a5a66d788136e79552519d31adf65",
  "source_text_sha256": "75424d7dcf60922ca56e05fb84086ea8272a5a66d788136e79552519d31adf65",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b2afec",
        "00b2b17f"
      ]
    ],
    "bytes_sha256": "235664ab98c49bd1edce475e3af28712c49613c30cb12e7c68b996a9b0385018",
    "instruction_count": 101,
    "instruction_bytes": 404,
    "body_bytes": 404,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b14610](../00b14/00b14610.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [00b2b180](../00b2b/00b2b180.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59330](../00c59/00c59330.md)
- [00c593c0](../00c59/00c593c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1714 bytes

~~~c

void FUN_00b2afec(undefined8 *param_1,ulong param_2)

{
  ulong uVar1;
  long lVar2;
  ulong uVar3;
  void *__src;
  size_t sVar4;
  void *pvVar5;
  size_t __n;
  
  pvVar5 = (void *)param_1[1];
  if ((ulong)((param_1[2] - (long)pvVar5 >> 6) * -0x5555555555555555) < param_2) {
    __src = (void *)*param_1;
    sVar4 = (long)pvVar5 - (long)__src;
    uVar1 = ((long)sVar4 >> 6) * -0x5555555555555555 + param_2;
    if (0x155555555555555 < uVar1) {
      FUN_00b2b180(param_1);
LAB_00b2b17c:
                    /* WARNING: Subroutine does not return */
      FUN_00441230();
    }
                    /* try { // try from 00b2b050 to 00c2bbbf has its CatchHandler @ 00b27524 */
    lVar2 = param_1[2] - (long)__src >> 6;
    uVar3 = lVar2 * 0x5555555555555556;
    if (uVar3 < uVar1 || uVar3 - uVar1 == 0) {
      uVar3 = uVar1;
    }
    if (0xaaaaaaaaaaaaa9 < (ulong)(lVar2 * -0x5555555555555555)) {
      uVar3 = 0x155555555555555;
    }
    if (uVar3 == 0) {
      lVar2 = 0;
    }
    else {
      if (0x155555555555555 < uVar3) goto LAB_00b2b17c;
      lVar2 = _Znwm(uVar3 * 0xc0);
    }
    pvVar5 = (void *)(lVar2 + ((long)sVar4 >> 6) * 0x40);
    __n = ((param_2 * 0xc0 - 0xc0) / 0xc0) * 0xc0 + 0xc0;
    memset(pvVar5,0,__n);
    memcpy((void *)((long)pvVar5 - sVar4),__src,sVar4);
    *param_1 = (void *)((long)pvVar5 - sVar4);
    param_1[1] = (long)pvVar5 + __n;
    param_1[2] = lVar2 + uVar3 * 0xc0;
    if (__src != (void *)0x0) {
      _ZdlPv(__src);
      return;
    }
  }
  else {
    if (param_2 != 0) {
      sVar4 = ((param_2 * 0xc0 - 0xc0) / 0xc0) * 0xc0 + 0xc0;
      memset(pvVar5,0,sVar4);
      pvVar5 = (void *)((long)pvVar5 + sVar4);
    }
    param_1[1] = pvVar5;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b2afec"></a> `00b2afec` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00b2aff0"></a> `00b2aff0` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2aff4"></a> `00b2aff4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2aff8"></a> `00b2aff8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2affc"></a> `00b2affc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2b000"></a> `00b2b000` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b2b004"></a> `00b2b004` | `15 a0 40 a9` | ldp x21,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00b2b008"></a> `00b2b008` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b2b00c"></a> `00b2b00c` | `09 01 15 cb` | sub x9,x8,x21 | `FALL_THROUGH`
<a id="insn-00b2b010"></a> `00b2b010` | `2a fd 46 93` | asr x10,x9,#0x6 | `FALL_THROUGH`
<a id="insn-00b2b014"></a> `00b2b014` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b2b018"></a> `00b2b018` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00b2b01c"></a> `00b2b01c` | `4a 7d 09 9b` | mul x10,x10,x9 | `FALL_THROUGH`
<a id="insn-00b2b020"></a> `00b2b020` | `5f 01 01 eb` | cmp x10,x1 | `FALL_THROUGH`
<a id="insn-00b2b024"></a> `00b2b024` | `e2 03 00 54` | b.cs 0x00b2b0a0 | `CONDITIONAL_JUMP`
<a id="insn-00b2b028"></a> `00b2b028` | `74 02 40 f9` | ldr x20,[x19] | `FALL_THROUGH`
<a id="insn-00b2b02c"></a> `00b2b02c` | `b5 02 14 cb` | sub x21,x21,x20 | `FALL_THROUGH`
<a id="insn-00b2b030"></a> `00b2b030` | `aa fe 46 93` | asr x10,x21,#0x6 | `FALL_THROUGH`
<a id="insn-00b2b034"></a> `00b2b034` | `56 7d 09 9b` | mul x22,x10,x9 | `FALL_THROUGH`
<a id="insn-00b2b038"></a> `00b2b038` | `e9 f3 00 b2` | orr x9,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-00b2b03c"></a> `00b2b03c` | `a9 2a e0 f2` | movk x9,#0x155, LSL #48 | `FALL_THROUGH`
<a id="insn-00b2b040"></a> `00b2b040` | `ca 02 01 8b` | add x10,x22,x1 | `FALL_THROUGH`
<a id="insn-00b2b044"></a> `00b2b044` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00b2b048"></a> `00b2b048` | `68 09 00 54` | b.hi 0x00b2b174 | `CONDITIONAL_JUMP`
<a id="insn-00b2b04c"></a> `00b2b04c` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00b2b050"></a> `00b2b050` | `f7 f3 01 b2` | orr x23,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b2b054"></a> `00b2b054` | `ec f3 01 b2` | orr x12,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b2b058"></a> `00b2b058` | `08 fd 46 93` | asr x8,x8,#0x6 | `FALL_THROUGH`
<a id="insn-00b2b05c"></a> `00b2b05c` | `77 55 95 f2` | movk x23,#0xaaab | `FALL_THROUGH`
<a id="insn-00b2b060"></a> `00b2b060` | `4c 15 e0 f2` | movk x12,#0xaa, LSL #48 | `FALL_THROUGH`
<a id="insn-00b2b064"></a> `00b2b064` | `08 7d 17 9b` | mul x8,x8,x23 | `FALL_THROUGH`
<a id="insn-00b2b068"></a> `00b2b068` | `0b f9 7f d3` | lsl x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b2b06c"></a> `00b2b06c` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00b2b070"></a> `00b2b070` | `6a 81 8a 9a` | csel x10,x11,x10,hi | `FALL_THROUGH`
<a id="insn-00b2b074"></a> `00b2b074` | `1f 01 0c eb` | cmp x8,x12 | `FALL_THROUGH`
<a id="insn-00b2b078"></a> `00b2b078` | `58 31 89 9a` | csel x24,x10,x9,cc | `FALL_THROUGH`
<a id="insn-00b2b07c"></a> `00b2b07c` | `58 03 00 b4` | cbz x24,0x00b2b0e4 | `CONDITIONAL_JUMP`
<a id="insn-00b2b080"></a> `00b2b080` | `1f 03 09 eb` | cmp x24,x9 | `FALL_THROUGH`
<a id="insn-00b2b084"></a> `00b2b084` | `c8 07 00 54` | b.hi 0x00b2b17c | `CONDITIONAL_JUMP`
<a id="insn-00b2b088"></a> `00b2b088` | `08 07 18 8b` | add x8,x24,x24, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00b2b08c"></a> `00b2b08c` | `f9 03 01 aa` | mov x25,x1 | `FALL_THROUGH`
<a id="insn-00b2b090"></a> `00b2b090` | `00 e5 7a d3` | lsl x0,x8,#0x6 | `FALL_THROUGH`
<a id="insn-00b2b094"></a> `00b2b094` | `4b b8 04 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2b098"></a> `00b2b098` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00b2b09c"></a> `00b2b09c` | `13 00 00 14` | b 0x00b2b0e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b2b0a0"></a> `00b2b0a0` | `e1 01 00 b4` | cbz x1,0x00b2b0dc | `CONDITIONAL_JUMP`
<a id="insn-00b2b0a4"></a> `00b2b0a4` | `08 18 80 52` | mov w8,#0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0a8"></a> `00b2b0a8` | `e9 17 80 92` | mov x9,#-0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0ac"></a> `00b2b0ac` | `ea f3 01 b2` | orr x10,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b2b0b0"></a> `00b2b0b0` | `29 24 08 9b` | madd x9,x1,x8,x9 | `FALL_THROUGH`
<a id="insn-00b2b0b4"></a> `00b2b0b4` | `6a 55 95 f2` | movk x10,#0xaaab | `FALL_THROUGH`
<a id="insn-00b2b0b8"></a> `00b2b0b8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b2b0bc"></a> `00b2b0bc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b2b0c0"></a> `00b2b0c0` | `29 7d ca 9b` | umulh x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00b2b0c4"></a> `00b2b0c4` | `0a 18 80 d2` | mov x10,#0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0c8"></a> `00b2b0c8` | `29 fd 47 d3` | lsr x9,x9,#0x7 | `FALL_THROUGH`
<a id="insn-00b2b0cc"></a> `00b2b0cc` | `34 29 08 9b` | madd x20,x9,x8,x10 | `FALL_THROUGH`
<a id="insn-00b2b0d0"></a> `00b2b0d0` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00b2b0d4"></a> `00b2b0d4` | `bb b8 04 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2b0d8"></a> `00b2b0d8` | `b5 02 14 8b` | add x21,x21,x20 | `FALL_THROUGH`
<a id="insn-00b2b0dc"></a> `00b2b0dc` | `75 06 00 f9` | str x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00b2b0e0"></a> `00b2b0e0` | `1f 00 00 14` | b 0x00b2b15c | `UNCONDITIONAL_JUMP`
<a id="insn-00b2b0e4"></a> `00b2b0e4` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00b2b0e8"></a> `00b2b0e8` | `08 18 80 52` | mov w8,#0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0ec"></a> `00b2b0ec` | `e9 17 80 92` | mov x9,#-0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0f0"></a> `00b2b0f0` | `0a 18 80 d2` | mov x10,#0xc0 | `FALL_THROUGH`
<a id="insn-00b2b0f4"></a> `00b2b0f4` | `29 24 08 9b` | madd x9,x1,x8,x9 | `FALL_THROUGH`
<a id="insn-00b2b0f8"></a> `00b2b0f8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b2b0fc"></a> `00b2b0fc` | `d6 02 08 9b` | madd x22,x22,x8,x0 | `FALL_THROUGH`
<a id="insn-00b2b100"></a> `00b2b100` | `18 03 08 9b` | madd x24,x24,x8,x0 | `FALL_THROUGH`
<a id="insn-00b2b104"></a> `00b2b104` | `29 7d d7 9b` | umulh x9,x9,x23 | `FALL_THROUGH`
<a id="insn-00b2b108"></a> `00b2b108` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00b2b10c"></a> `00b2b10c` | `29 fd 47 d3` | lsr x9,x9,#0x7 | `FALL_THROUGH`
<a id="insn-00b2b110"></a> `00b2b110` | `37 29 08 9b` | madd x23,x9,x8,x10 | `FALL_THROUGH`
<a id="insn-00b2b114"></a> `00b2b114` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00b2b118"></a> `00b2b118` | `aa b8 04 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2b11c"></a> `00b2b11c` | `d7 02 17 8b` | add x23,x22,x23 | `FALL_THROUGH`
<a id="insn-00b2b120"></a> `00b2b120` | `d6 02 15 cb` | sub x22,x22,x21 | `FALL_THROUGH`
<a id="insn-00b2b124"></a> `00b2b124` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b2b128"></a> `00b2b128` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00b2b12c"></a> `00b2b12c` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00b2b130"></a> `00b2b130` | `80 b8 04 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00b2b134"></a> `00b2b134` | `76 5e 00 a9` | stp x22,x23,[x19] | `FALL_THROUGH`
<a id="insn-00b2b138"></a> `00b2b138` | `78 0a 00 f9` | str x24,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00b2b13c"></a> `00b2b13c` | `14 01 00 b4` | cbz x20,0x00b2b15c | `CONDITIONAL_JUMP`
<a id="insn-00b2b140"></a> `00b2b140` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b2b144"></a> `00b2b144` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2b148"></a> `00b2b148` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2b14c"></a> `00b2b14c` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2b150"></a> `00b2b150` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2b154"></a> `00b2b154` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00b2b158"></a> `00b2b158` | `22 b8 04 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00b2b15c"></a> `00b2b15c` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2b160"></a> `00b2b160` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2b164"></a> `00b2b164` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2b168"></a> `00b2b168` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2b16c"></a> `00b2b16c` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00b2b170"></a> `00b2b170` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b2b174"></a> `00b2b174` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b2b178"></a> `00b2b178` | `02 00 00 94` | bl 0x00b2b180 | `UNCONDITIONAL_CALL`
<a id="insn-00b2b17c"></a> `00b2b17c` | `2d 58 e4 97` | bl 0x00441230 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b2afec`](#insn-00b2afec) 範囲 `[['00b2afec', '00b2b027']]`
  - `CONDITIONAL_JUMP` [`00b2b024`](#insn-00b2b024) → [`00b2b0a0`](#insn-00b2b0a0)
  - `FALL_THROUGH` [`00b2b024`](#insn-00b2b024) → [`00b2b028`](#insn-00b2b028)
- ブロック [`00b2b028`](#insn-00b2b028) 範囲 `[['00b2b028', '00b2b04b']]`
  - `CONDITIONAL_JUMP` [`00b2b048`](#insn-00b2b048) → [`00b2b174`](#insn-00b2b174)
  - `FALL_THROUGH` [`00b2b048`](#insn-00b2b048) → [`00b2b04c`](#insn-00b2b04c)
- ブロック [`00b2b04c`](#insn-00b2b04c) 範囲 `[['00b2b04c', '00b2b04f']]`
  - `FALL_THROUGH` [`00b2b04c`](#insn-00b2b04c) → [`00b2b050`](#insn-00b2b050)
- ブロック [`00b2b050`](#insn-00b2b050) 範囲 `[['00b2b050', '00b2b07f']]`
  - `CONDITIONAL_JUMP` [`00b2b07c`](#insn-00b2b07c) → [`00b2b0e4`](#insn-00b2b0e4)
  - `FALL_THROUGH` [`00b2b07c`](#insn-00b2b07c) → [`00b2b080`](#insn-00b2b080)
- ブロック [`00b2b080`](#insn-00b2b080) 範囲 `[['00b2b080', '00b2b087']]`
  - `CONDITIONAL_JUMP` [`00b2b084`](#insn-00b2b084) → [`00b2b17c`](#insn-00b2b17c)
  - `FALL_THROUGH` [`00b2b084`](#insn-00b2b084) → [`00b2b088`](#insn-00b2b088)
- ブロック [`00b2b088`](#insn-00b2b088) 範囲 `[['00b2b088', '00b2b09f']]`
  - `UNCONDITIONAL_JUMP` [`00b2b09c`](#insn-00b2b09c) → [`00b2b0e8`](#insn-00b2b0e8)
- ブロック [`00b2b0a0`](#insn-00b2b0a0) 範囲 `[['00b2b0a0', '00b2b0a3']]`
  - `CONDITIONAL_JUMP` [`00b2b0a0`](#insn-00b2b0a0) → [`00b2b0dc`](#insn-00b2b0dc)
  - `FALL_THROUGH` [`00b2b0a0`](#insn-00b2b0a0) → [`00b2b0a4`](#insn-00b2b0a4)
- ブロック [`00b2b0a4`](#insn-00b2b0a4) 範囲 `[['00b2b0a4', '00b2b0db']]`
  - `FALL_THROUGH` [`00b2b0d8`](#insn-00b2b0d8) → [`00b2b0dc`](#insn-00b2b0dc)
- ブロック [`00b2b0dc`](#insn-00b2b0dc) 範囲 `[['00b2b0dc', '00b2b0e3']]`
  - `UNCONDITIONAL_JUMP` [`00b2b0e0`](#insn-00b2b0e0) → [`00b2b15c`](#insn-00b2b15c)
- ブロック [`00b2b0e4`](#insn-00b2b0e4) 範囲 `[['00b2b0e4', '00b2b0e7']]`
  - `FALL_THROUGH` [`00b2b0e4`](#insn-00b2b0e4) → [`00b2b0e8`](#insn-00b2b0e8)
- ブロック [`00b2b0e8`](#insn-00b2b0e8) 範囲 `[['00b2b0e8', '00b2b13f']]`
  - `CONDITIONAL_JUMP` [`00b2b13c`](#insn-00b2b13c) → [`00b2b15c`](#insn-00b2b15c)
  - `FALL_THROUGH` [`00b2b13c`](#insn-00b2b13c) → [`00b2b140`](#insn-00b2b140)
- ブロック [`00b2b140`](#insn-00b2b140) 範囲 `[['00b2b140', '00b2b15b']]`
- ブロック [`00b2b15c`](#insn-00b2b15c) 範囲 `[['00b2b15c', '00b2b173']]`
- ブロック [`00b2b174`](#insn-00b2b174) 範囲 `[['00b2b174', '00b2b17b']]`
  - `FALL_THROUGH` [`00b2b178`](#insn-00b2b178) → [`00b2b17c`](#insn-00b2b17c)
- ブロック [`00b2b17c`](#insn-00b2b17c) 範囲 `[['00b2b17c', '00b2b17f']]`

## 命令位置別の参照

- [`00b2afec`](#insn-00b2afec) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2aff0`](#insn-00b2aff0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2aff4`](#insn-00b2aff4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2aff8`](#insn-00b2aff8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2affc`](#insn-00b2affc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b024`](#insn-00b2b024) → [`00b2b0a0`](#insn-00b2b0a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b048`](#insn-00b2b048) → [`00b2b174`](#insn-00b2b174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b07c`](#insn-00b2b07c) → [`00b2b0e4`](#insn-00b2b0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b084`](#insn-00b2b084) → [`00b2b17c`](#insn-00b2b17c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b094`](#insn-00b2b094) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2b09c`](#insn-00b2b09c) → [`00b2b0e8`](#insn-00b2b0e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b0a0`](#insn-00b2b0a0) → [`00b2b0dc`](#insn-00b2b0dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b0d4`](#insn-00b2b0d4) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2b0e0`](#insn-00b2b0e0) → [`00b2b15c`](#insn-00b2b15c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b118`](#insn-00b2b118) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2b130`](#insn-00b2b130) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00b2b13c`](#insn-00b2b13c) → [`00b2b15c`](#insn-00b2b15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b144`](#insn-00b2b144) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b148`](#insn-00b2b148) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b14c`](#insn-00b2b14c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b150`](#insn-00b2b150) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b154`](#insn-00b2b154) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b158`](#insn-00b2b158) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b2b15c`](#insn-00b2b15c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b160`](#insn-00b2b160) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b164`](#insn-00b2b164) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b168`](#insn-00b2b168) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b16c`](#insn-00b2b16c) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2b178`](#insn-00b2b178) → [`00b2b180`](../00b2b/00b2b180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b2b180` · 推定シンボル `None` · 推定型 `None`
- [`00b2b17c`](#insn-00b2b17c) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b2afec`](#insn-00b2afec)

~~~json
{
  "source": "00b2afec",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2aff0`](#insn-00b2aff0)

~~~json
{
  "source": "00b2aff0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2aff4`](#insn-00b2aff4)

~~~json
{
  "source": "00b2aff4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2aff8`](#insn-00b2aff8)

~~~json
{
  "source": "00b2aff8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2affc`](#insn-00b2affc)

~~~json
{
  "source": "00b2affc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b024`](#insn-00b2b024)

~~~json
{
  "source": "00b2b024",
  "target": "00b2b0a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b048`](#insn-00b2b048)

~~~json
{
  "source": "00b2b048",
  "target": "00b2b174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b07c`](#insn-00b2b07c)

~~~json
{
  "source": "00b2b07c",
  "target": "00b2b0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b084`](#insn-00b2b084)

~~~json
{
  "source": "00b2b084",
  "target": "00b2b17c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b094`](#insn-00b2b094)

~~~json
{
  "source": "00b2b094",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b09c`](#insn-00b2b09c)

~~~json
{
  "source": "00b2b09c",
  "target": "00b2b0e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b0a0`](#insn-00b2b0a0)

~~~json
{
  "source": "00b2b0a0",
  "target": "00b2b0dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b0d4`](#insn-00b2b0d4)

~~~json
{
  "source": "00b2b0d4",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b0e0`](#insn-00b2b0e0)

~~~json
{
  "source": "00b2b0e0",
  "target": "00b2b15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b118`](#insn-00b2b118)

~~~json
{
  "source": "00b2b118",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b130`](#insn-00b2b130)

~~~json
{
  "source": "00b2b130",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b13c`](#insn-00b2b13c)

~~~json
{
  "source": "00b2b13c",
  "target": "00b2b15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b144`](#insn-00b2b144)

~~~json
{
  "source": "00b2b144",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b148`](#insn-00b2b148)

~~~json
{
  "source": "00b2b148",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b14c`](#insn-00b2b14c)

~~~json
{
  "source": "00b2b14c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b150`](#insn-00b2b150)

~~~json
{
  "source": "00b2b150",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b154`](#insn-00b2b154)

~~~json
{
  "source": "00b2b154",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b158`](#insn-00b2b158)

~~~json
{
  "source": "00b2b158",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b15c`](#insn-00b2b15c)

~~~json
{
  "source": "00b2b15c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b160`](#insn-00b2b160)

~~~json
{
  "source": "00b2b160",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b164`](#insn-00b2b164)

~~~json
{
  "source": "00b2b164",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b168`](#insn-00b2b168)

~~~json
{
  "source": "00b2b168",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b16c`](#insn-00b2b16c)

~~~json
{
  "source": "00b2b16c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2b178`](#insn-00b2b178)

~~~json
{
  "source": "00b2b178",
  "target": "00b2b180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2b17c`](#insn-00b2b17c)

~~~json
{
  "source": "00b2b17c",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
