# 00c4dbbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c4d938`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d938.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0047.md#compare-5b1b495a4b3d47c96dfa828f93a96745)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c4dbbc",
  "name": "FUN_00c4dbbc",
  "size": 340,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "221f7e6aaf5c040275331cacdd0c3bcf4ab2231f577d09e3713e534ae0a16d3b",
  "source_text_sha256": "221f7e6aaf5c040275331cacdd0c3bcf4ab2231f577d09e3713e534ae0a16d3b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c4dbbc",
        "00c4dd0f"
      ]
    ],
    "bytes_sha256": "d74ee730c1b571293e24adac4264bf77785973ca9babfcc4b9346ad9c753e779",
    "instruction_count": 85,
    "instruction_bytes": 340,
    "body_bytes": 340,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59330](../00c59/00c59330.md)
- [00c5b3d0](../00c5b/00c5b3d0.md)
- [00c5c470](../00c5c/00c5c470.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2028 bytes

~~~c

void FUN_00c4dbbc(long param_1,undefined8 *param_2)

{
  ulong uVar1;
  void *pvVar2;
  long lVar3;
  size_t __size;
  size_t sVar4;
  void *__src;
  
  (**(code **)(**(long **)(param_1 + 0x10) + 0x20))();
  lVar3 = param_2[1];
  pvVar2 = (void *)*param_2;
  if ((ulong)param_2[2] < lVar3 + 5U) {
    sVar4 = param_2[2] * 2;
    uVar1 = lVar3 + 0x3e5;
    if (sVar4 < uVar1 || sVar4 - uVar1 == 0) {
      sVar4 = uVar1;
    }
    param_2[2] = sVar4;
    pvVar2 = realloc(pvVar2,sVar4);
    *param_2 = pvVar2;
    if (pvVar2 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
      abort();
    }
    lVar3 = param_2[1];
  }
  *(undefined1 *)((undefined4 *)((long)pvVar2 + lVar3) + 1) = 0x3a;
  *(undefined4 *)((long)pvVar2 + lVar3) = 0x6962615b;
  lVar3 = param_2[1] + 5;
  param_2[1] = lVar3;
  sVar4 = *(size_t *)(param_1 + 0x20);
  if (sVar4 != 0) {
    __src = *(void **)(param_1 + 0x18);
    pvVar2 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar3 + sVar4) {
      __size = param_2[2] * 2;
      uVar1 = lVar3 + sVar4 + 0x3e0;
      if (__size < uVar1 || __size - uVar1 == 0) {
        __size = uVar1;
      }
      param_2[2] = __size;
      pvVar2 = realloc(pvVar2,__size);
      *param_2 = pvVar2;
      if (pvVar2 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar3 = param_2[1];
    }
    memcpy((void *)((long)pvVar2 + lVar3),__src,sVar4);
    lVar3 = param_2[1] + sVar4;
    param_2[1] = lVar3;
  }
  pvVar2 = (void *)*param_2;
  if ((ulong)param_2[2] < lVar3 + 1U) {
    sVar4 = param_2[2] * 2;
    uVar1 = lVar3 + 0x3e1;
    if (sVar4 < uVar1 || sVar4 - uVar1 == 0) {
      sVar4 = uVar1;
    }
    param_2[2] = sVar4;
    pvVar2 = realloc(pvVar2,sVar4);
    *param_2 = pvVar2;
    if (pvVar2 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
      abort();
    }
    lVar3 = param_2[1];
  }
  *(undefined1 *)((long)pvVar2 + lVar3) = 0x5d;
  param_2[1] = param_2[1] + 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c4dbbc"></a> `00c4dbbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c4dbc0"></a> `00c4dbc0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00c4dbc4"></a> `00c4dbc4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dbc8"></a> `00c4dbc8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c4dbcc"></a> `00c4dbcc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c4dbd0"></a> `00c4dbd0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00c4dbd4"></a> `00c4dbd4` | `00 08 40 f9` | ldr x0,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dbd8"></a> `00c4dbd8` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c4dbdc"></a> `00c4dbdc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c4dbe0"></a> `00c4dbe0` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00c4dbe4"></a> `00c4dbe4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c4dbe8"></a> `00c4dbe8` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dbec"></a> `00c4dbec` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dbf0"></a> `00c4dbf0` | `0a 15 00 91` | add x10,x8,#0x5 | `FALL_THROUGH`
<a id="insn-00c4dbf4"></a> `00c4dbf4` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4dbf8"></a> `00c4dbf8` | `49 01 00 54` | b.ls 0x00c4dc20 | `CONDITIONAL_JUMP`
<a id="insn-00c4dbfc"></a> `00c4dbfc` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4dc00"></a> `00c4dc00` | `08 95 0f 91` | add x8,x8,#0x3e5 | `FALL_THROUGH`
<a id="insn-00c4dc04"></a> `00c4dc04` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4dc08"></a> `00c4dc08` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4dc0c"></a> `00c4dc0c` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dc10"></a> `00c4dc10` | `f0 35 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4dc14"></a> `00c4dc14` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dc18"></a> `00c4dc18` | `60 07 00 b4` | cbz x0,0x00c4dd04 | `CONDITIONAL_JUMP`
<a id="insn-00c4dc1c"></a> `00c4dc1c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dc20"></a> `00c4dc20` | `6a 2b 8c 52` | mov w10,#0x615b | `FALL_THROUGH`
<a id="insn-00c4dc24"></a> `00c4dc24` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4dc28"></a> `00c4dc28` | `49 07 80 52` | mov w9,#0x3a | `FALL_THROUGH`
<a id="insn-00c4dc2c"></a> `00c4dc2c` | `4a 2c ad 72` | movk w10,#0x6962, LSL #16 | `FALL_THROUGH`
<a id="insn-00c4dc30"></a> `00c4dc30` | `09 11 00 39` | strb w9,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00c4dc34"></a> `00c4dc34` | `0a 01 00 b9` | str w10,[x8] | `FALL_THROUGH`
<a id="insn-00c4dc38"></a> `00c4dc38` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dc3c"></a> `00c4dc3c` | `08 15 00 91` | add x8,x8,#0x5 | `FALL_THROUGH`
<a id="insn-00c4dc40"></a> `00c4dc40` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dc44"></a> `00c4dc44` | `95 12 40 f9` | ldr x21,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00c4dc48"></a> `00c4dc48` | `f5 02 00 b4` | cbz x21,0x00c4dca4 | `CONDITIONAL_JUMP`
<a id="insn-00c4dc4c"></a> `00c4dc4c` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dc50"></a> `00c4dc50` | `09 01 15 8b` | add x9,x8,x21 | `FALL_THROUGH`
<a id="insn-00c4dc54"></a> `00c4dc54` | `94 0e 40 f9` | ldr x20,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00c4dc58"></a> `00c4dc58` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dc5c"></a> `00c4dc5c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00c4dc60"></a> `00c4dc60` | `49 01 00 54` | b.ls 0x00c4dc88 | `CONDITIONAL_JUMP`
<a id="insn-00c4dc64"></a> `00c4dc64` | `48 f9 7f d3` | lsl x8,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00c4dc68"></a> `00c4dc68` | `29 81 0f 91` | add x9,x9,#0x3e0 | `FALL_THROUGH`
<a id="insn-00c4dc6c"></a> `00c4dc6c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c4dc70"></a> `00c4dc70` | `01 81 89 9a` | csel x1,x8,x9,hi | `FALL_THROUGH`
<a id="insn-00c4dc74"></a> `00c4dc74` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dc78"></a> `00c4dc78` | `d6 35 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4dc7c"></a> `00c4dc7c` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dc80"></a> `00c4dc80` | `60 04 00 b4` | cbz x0,0x00c4dd0c | `CONDITIONAL_JUMP`
<a id="insn-00c4dc84"></a> `00c4dc84` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dc88"></a> `00c4dc88` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4dc8c"></a> `00c4dc8c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00c4dc90"></a> `00c4dc90` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00c4dc94"></a> `00c4dc94` | `a7 2d 00 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00c4dc98"></a> `00c4dc98` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dc9c"></a> `00c4dc9c` | `08 01 15 8b` | add x8,x8,x21 | `FALL_THROUGH`
<a id="insn-00c4dca0"></a> `00c4dca0` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dca4"></a> `00c4dca4` | `69 0a 40 f9` | ldr x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dca8"></a> `00c4dca8` | `0a 05 00 91` | add x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4dcac"></a> `00c4dcac` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dcb0"></a> `00c4dcb0` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4dcb4"></a> `00c4dcb4` | `49 01 00 54` | b.ls 0x00c4dcdc | `CONDITIONAL_JUMP`
<a id="insn-00c4dcb8"></a> `00c4dcb8` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4dcbc"></a> `00c4dcbc` | `08 85 0f 91` | add x8,x8,#0x3e1 | `FALL_THROUGH`
<a id="insn-00c4dcc0"></a> `00c4dcc0` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4dcc4"></a> `00c4dcc4` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4dcc8"></a> `00c4dcc8` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dccc"></a> `00c4dccc` | `c1 35 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4dcd0"></a> `00c4dcd0` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4dcd4"></a> `00c4dcd4` | `a0 01 00 b4` | cbz x0,0x00c4dd08 | `CONDITIONAL_JUMP`
<a id="insn-00c4dcd8"></a> `00c4dcd8` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dcdc"></a> `00c4dcdc` | `a9 0b 80 52` | mov w9,#0x5d | `FALL_THROUGH`
<a id="insn-00c4dce0"></a> `00c4dce0` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c4dce4"></a> `00c4dce4` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dce8"></a> `00c4dce8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4dcec"></a> `00c4dcec` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4dcf0"></a> `00c4dcf0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c4dcf4"></a> `00c4dcf4` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c4dcf8"></a> `00c4dcf8` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c4dcfc"></a> `00c4dcfc` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c4dd00"></a> `00c4dd00` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c4dd04"></a> `00c4dd04` | `db 39 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4dd08"></a> `00c4dd08` | `da 39 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4dd0c"></a> `00c4dd0c` | `d9 39 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c4dbbc`](#insn-00c4dbbc) 範囲 `[['00c4dbbc', '00c4dbfb']]`
  - `CONDITIONAL_JUMP` [`00c4dbf8`](#insn-00c4dbf8) → [`00c4dc20`](#insn-00c4dc20)
  - `FALL_THROUGH` [`00c4dbf8`](#insn-00c4dbf8) → [`00c4dbfc`](#insn-00c4dbfc)
- ブロック [`00c4dbfc`](#insn-00c4dbfc) 範囲 `[['00c4dbfc', '00c4dc1b']]`
  - `CONDITIONAL_JUMP` [`00c4dc18`](#insn-00c4dc18) → [`00c4dd04`](#insn-00c4dd04)
  - `FALL_THROUGH` [`00c4dc18`](#insn-00c4dc18) → [`00c4dc1c`](#insn-00c4dc1c)
- ブロック [`00c4dc1c`](#insn-00c4dc1c) 範囲 `[['00c4dc1c', '00c4dc1f']]`
  - `FALL_THROUGH` [`00c4dc1c`](#insn-00c4dc1c) → [`00c4dc20`](#insn-00c4dc20)
- ブロック [`00c4dc20`](#insn-00c4dc20) 範囲 `[['00c4dc20', '00c4dc4b']]`
  - `CONDITIONAL_JUMP` [`00c4dc48`](#insn-00c4dc48) → [`00c4dca4`](#insn-00c4dca4)
  - `FALL_THROUGH` [`00c4dc48`](#insn-00c4dc48) → [`00c4dc4c`](#insn-00c4dc4c)
- ブロック [`00c4dc4c`](#insn-00c4dc4c) 範囲 `[['00c4dc4c', '00c4dc63']]`
  - `CONDITIONAL_JUMP` [`00c4dc60`](#insn-00c4dc60) → [`00c4dc88`](#insn-00c4dc88)
  - `FALL_THROUGH` [`00c4dc60`](#insn-00c4dc60) → [`00c4dc64`](#insn-00c4dc64)
- ブロック [`00c4dc64`](#insn-00c4dc64) 範囲 `[['00c4dc64', '00c4dc83']]`
  - `CONDITIONAL_JUMP` [`00c4dc80`](#insn-00c4dc80) → [`00c4dd0c`](#insn-00c4dd0c)
  - `FALL_THROUGH` [`00c4dc80`](#insn-00c4dc80) → [`00c4dc84`](#insn-00c4dc84)
- ブロック [`00c4dc84`](#insn-00c4dc84) 範囲 `[['00c4dc84', '00c4dc87']]`
  - `FALL_THROUGH` [`00c4dc84`](#insn-00c4dc84) → [`00c4dc88`](#insn-00c4dc88)
- ブロック [`00c4dc88`](#insn-00c4dc88) 範囲 `[['00c4dc88', '00c4dca3']]`
  - `FALL_THROUGH` [`00c4dca0`](#insn-00c4dca0) → [`00c4dca4`](#insn-00c4dca4)
- ブロック [`00c4dca4`](#insn-00c4dca4) 範囲 `[['00c4dca4', '00c4dcb7']]`
  - `CONDITIONAL_JUMP` [`00c4dcb4`](#insn-00c4dcb4) → [`00c4dcdc`](#insn-00c4dcdc)
  - `FALL_THROUGH` [`00c4dcb4`](#insn-00c4dcb4) → [`00c4dcb8`](#insn-00c4dcb8)
- ブロック [`00c4dcb8`](#insn-00c4dcb8) 範囲 `[['00c4dcb8', '00c4dcd7']]`
  - `CONDITIONAL_JUMP` [`00c4dcd4`](#insn-00c4dcd4) → [`00c4dd08`](#insn-00c4dd08)
  - `FALL_THROUGH` [`00c4dcd4`](#insn-00c4dcd4) → [`00c4dcd8`](#insn-00c4dcd8)
- ブロック [`00c4dcd8`](#insn-00c4dcd8) 範囲 `[['00c4dcd8', '00c4dcdb']]`
  - `FALL_THROUGH` [`00c4dcd8`](#insn-00c4dcd8) → [`00c4dcdc`](#insn-00c4dcdc)
- ブロック [`00c4dcdc`](#insn-00c4dcdc) 範囲 `[['00c4dcdc', '00c4dd03']]`
- ブロック [`00c4dd04`](#insn-00c4dd04) 範囲 `[['00c4dd04', '00c4dd07']]`
- ブロック [`00c4dd08`](#insn-00c4dd08) 範囲 `[['00c4dd08', '00c4dd0b']]`
- ブロック [`00c4dd0c`](#insn-00c4dd0c) 範囲 `[['00c4dd0c', '00c4dd0f']]`

## 命令位置別の参照

- [`00c4dbc0`](#insn-00c4dbc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dbc4`](#insn-00c4dbc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dbc8`](#insn-00c4dbc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dbf8`](#insn-00c4dbf8) → [`00c4dc20`](#insn-00c4dc20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc10`](#insn-00c4dc10) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc18`](#insn-00c4dc18) → [`00c4dd04`](#insn-00c4dd04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc48`](#insn-00c4dc48) → [`00c4dca4`](#insn-00c4dca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc60`](#insn-00c4dc60) → [`00c4dc88`](#insn-00c4dc88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc78`](#insn-00c4dc78) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc80`](#insn-00c4dc80) → [`00c4dd0c`](#insn-00c4dd0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dc94`](#insn-00c4dc94) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00c4dcb4`](#insn-00c4dcb4) → [`00c4dcdc`](#insn-00c4dcdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dccc`](#insn-00c4dccc) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4dcd4`](#insn-00c4dcd4) → [`00c4dd08`](#insn-00c4dd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dcf0`](#insn-00c4dcf0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dcf4`](#insn-00c4dcf4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dcf8`](#insn-00c4dcf8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4dd04`](#insn-00c4dd04) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4dd08`](#insn-00c4dd08) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4dd0c`](#insn-00c4dd0c) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c4dbc0`](#insn-00c4dbc0)

~~~json
{
  "source": "00c4dbc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dbc4`](#insn-00c4dbc4)

~~~json
{
  "source": "00c4dbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dbc8`](#insn-00c4dbc8)

~~~json
{
  "source": "00c4dbc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dbf8`](#insn-00c4dbf8)

~~~json
{
  "source": "00c4dbf8",
  "target": "00c4dc20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dc10`](#insn-00c4dc10)

~~~json
{
  "source": "00c4dc10",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dc18`](#insn-00c4dc18)

~~~json
{
  "source": "00c4dc18",
  "target": "00c4dd04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dc48`](#insn-00c4dc48)

~~~json
{
  "source": "00c4dc48",
  "target": "00c4dca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dc60`](#insn-00c4dc60)

~~~json
{
  "source": "00c4dc60",
  "target": "00c4dc88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dc78`](#insn-00c4dc78)

~~~json
{
  "source": "00c4dc78",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dc80`](#insn-00c4dc80)

~~~json
{
  "source": "00c4dc80",
  "target": "00c4dd0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dc94`](#insn-00c4dc94)

~~~json
{
  "source": "00c4dc94",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dcb4`](#insn-00c4dcb4)

~~~json
{
  "source": "00c4dcb4",
  "target": "00c4dcdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dccc`](#insn-00c4dccc)

~~~json
{
  "source": "00c4dccc",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dcd4`](#insn-00c4dcd4)

~~~json
{
  "source": "00c4dcd4",
  "target": "00c4dd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dcf0`](#insn-00c4dcf0)

~~~json
{
  "source": "00c4dcf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dcf4`](#insn-00c4dcf4)

~~~json
{
  "source": "00c4dcf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dcf8`](#insn-00c4dcf8)

~~~json
{
  "source": "00c4dcf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4dd04`](#insn-00c4dd04)

~~~json
{
  "source": "00c4dd04",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dd08`](#insn-00c4dd08)

~~~json
{
  "source": "00c4dd08",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4dd0c`](#insn-00c4dd0c)

~~~json
{
  "source": "00c4dd0c",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
