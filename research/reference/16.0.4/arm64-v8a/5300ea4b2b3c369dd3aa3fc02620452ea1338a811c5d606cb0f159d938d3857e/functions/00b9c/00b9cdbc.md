# 00b9cdbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b9cb38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cb38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-02ccfafbfec92e8866978f1462ae09d0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9cdbc",
  "name": "_ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6StringEEEvtNS_6OffsetIT_EE",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "04fbf93d34039f905c2716420a5d283b04b85ced6a52089f15e77afeb2eb150d",
  "source_text_sha256": "04fbf93d34039f905c2716420a5d283b04b85ced6a52089f15e77afeb2eb150d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9cdbc",
        "00b9ceeb"
      ]
    ],
    "bytes_sha256": "e9b398e52fc797161a52fbaedf04c2a5ac2ab811eee758f0c50a9e2cf794a05e",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d6a0](../00c5d/00c5d6a0.md)

## 呼び出し先

- [00c5d4d0](../00c5d/00c5d4d0.md)
- [00c5d580](../00c5d/00c5d580.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2093 bytes

~~~c

void _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6StringEEEvtNS_6OffsetIT_EE
               (long param_1,ushort param_2,int param_3)

{
  uint uVar1;
  int iVar2;
  ulong uVar3;
  ulong *puVar4;
  long lVar5;
  ulong uVar6;
  
                    /* try { // try from 00b9cdc0 to 00c9cdc3 has its CatchHandler @ 00b9cf58 */
                    /* try { // try from 00b9cdc4 to 00c9cfbb has its CatchHandler @ 00b9cae4 */
  if (param_3 != 0) {
    if (*(ulong *)(param_1 + 0x68) < 4) {
      *(undefined8 *)(param_1 + 0x68) = 4;
    }
    iVar2 = *(int *)(param_1 + 0x30);
    uVar1 = -iVar2 & 3;
    uVar6 = (ulong)uVar1;
    if (uVar1 != 0) {
      lVar5 = *(long *)(param_1 + 0x40);
      if ((uint)((int)lVar5 - *(int *)(param_1 + 0x48)) < uVar6) {
        _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,uVar6);
        lVar5 = *(long *)(param_1 + 0x40);
        iVar2 = *(int *)(param_1 + 0x30);
      }
      *(undefined1 **)(param_1 + 0x40) = (undefined1 *)(lVar5 - uVar6);
      *(uint *)(param_1 + 0x30) = iVar2 + uVar1;
      *(undefined1 *)(lVar5 - uVar6) = 0;
      if (uVar1 != 1) {
        uVar3 = 1;
        do {
          *(undefined1 *)(*(long *)(param_1 + 0x40) + uVar3) = 0;
          uVar3 = uVar3 + 1;
        } while (uVar6 != uVar3);
      }
    }
    iVar2 = (*(int *)(param_1 + 0x30) - param_3) + 4;
    if ((iVar2 != 0) || (*(char *)(param_1 + 0x70) != '\0')) {
      uVar6 = _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_(param_1,iVar2);
      puVar4 = *(ulong **)(param_1 + 0x48);
      if ((*(int *)(param_1 + 0x40) - (int)puVar4 & 0xfffffff8U) == 0) {
        _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,8);
        puVar4 = *(ulong **)(param_1 + 0x48);
      }
      *puVar4 = uVar6 & 0xffffffff | (ulong)(uint)param_2 << 0x20;
      *(long *)(param_1 + 0x48) = *(long *)(param_1 + 0x48) + 8;
      *(int *)(param_1 + 0x50) = *(int *)(param_1 + 0x50) + 1;
      if ((uint)*(ushort *)(param_1 + 0x54) < (uint)param_2) {
        *(ushort *)(param_1 + 0x54) = param_2;
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b9cdbc"></a> `00b9cdbc` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b9cdc0"></a> `00b9cdc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9cdc4"></a> `00b9cdc4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9cdc8"></a> `00b9cdc8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b9cdcc"></a> `00b9cdcc` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00b9cdd0"></a> `00b9cdd0` | `75 08 00 34` | cbz w21,0x00b9cedc | `CONDITIONAL_JUMP`
<a id="insn-00b9cdd4"></a> `00b9cdd4` | `08 34 40 f9` | ldr x8,[x0, #0x68] | `FALL_THROUGH`
<a id="insn-00b9cdd8"></a> `00b9cdd8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00b9cddc"></a> `00b9cddc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b9cde0"></a> `00b9cde0` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b9cde4"></a> `00b9cde4` | `68 00 00 54` | b.hi 0x00b9cdf0 | `CONDITIONAL_JUMP`
<a id="insn-00b9cde8"></a> `00b9cde8` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b9cdec"></a> `00b9cdec` | `88 36 00 f9` | str x8,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00b9cdf0"></a> `00b9cdf0` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9cdf4"></a> `00b9cdf4` | `e9 03 08 4b` | neg w9,w8 | `FALL_THROUGH`
<a id="insn-00b9cdf8"></a> `00b9cdf8` | `36 05 00 72` | ands w22,w9,#0x3 | `FALL_THROUGH`
<a id="insn-00b9cdfc"></a> `00b9cdfc` | `00 03 00 54` | b.eq 0x00b9ce5c | `CONDITIONAL_JUMP`
<a id="insn-00b9ce00"></a> `00b9ce00` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ce04"></a> `00b9ce04` | `8a 4a 40 b9` | ldr w10,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9ce08"></a> `00b9ce08` | `2a 01 0a 4b` | sub w10,w9,w10 | `FALL_THROUGH`
<a id="insn-00b9ce0c"></a> `00b9ce0c` | `5f 01 16 eb` | cmp x10,x22 | `FALL_THROUGH`
<a id="insn-00b9ce10"></a> `00b9ce10` | `c2 00 00 54` | b.cs 0x00b9ce28 | `CONDITIONAL_JUMP`
<a id="insn-00b9ce14"></a> `00b9ce14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9ce18"></a> `00b9ce18` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b9ce1c"></a> `00b9ce1c` | `ad 01 03 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9ce20"></a> `00b9ce20` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ce24"></a> `00b9ce24` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9ce28"></a> `00b9ce28` | `29 01 16 cb` | sub x9,x9,x22 | `FALL_THROUGH`
<a id="insn-00b9ce2c"></a> `00b9ce2c` | `08 01 16 0b` | add w8,w8,w22 | `FALL_THROUGH`
<a id="insn-00b9ce30"></a> `00b9ce30` | `df 06 00 71` | cmp w22,#0x1 | `FALL_THROUGH`
<a id="insn-00b9ce34"></a> `00b9ce34` | `89 22 00 f9` | str x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ce38"></a> `00b9ce38` | `88 32 00 b9` | str w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9ce3c"></a> `00b9ce3c` | `3f 01 00 39` | strb wzr,[x9] | `FALL_THROUGH`
<a id="insn-00b9ce40"></a> `00b9ce40` | `e0 00 00 54` | b.eq 0x00b9ce5c | `CONDITIONAL_JUMP`
<a id="insn-00b9ce44"></a> `00b9ce44` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9ce48"></a> `00b9ce48` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ce4c"></a> `00b9ce4c` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00b9ce50"></a> `00b9ce50` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9ce54"></a> `00b9ce54` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00b9ce58"></a> `00b9ce58` | `81 ff ff 54` | b.ne 0x00b9ce48 | `CONDITIONAL_JUMP`
<a id="insn-00b9ce5c"></a> `00b9ce5c` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9ce60"></a> `00b9ce60` | `08 01 15 4b` | sub w8,w8,w21 | `FALL_THROUGH`
<a id="insn-00b9ce64"></a> `00b9ce64` | `01 11 00 31` | adds w1,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b9ce68"></a> `00b9ce68` | `61 00 00 54` | b.ne 0x00b9ce74 | `CONDITIONAL_JUMP`
<a id="insn-00b9ce6c"></a> `00b9ce6c` | `88 c2 41 39` | ldrb w8,[x20, #0x70] | `FALL_THROUGH`
<a id="insn-00b9ce70"></a> `00b9ce70` | `68 03 00 34` | cbz w8,0x00b9cedc | `CONDITIONAL_JUMP`
<a id="insn-00b9ce74"></a> `00b9ce74` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9ce78"></a> `00b9ce78` | `c2 01 03 94` | bl 0x00c5d580 | `UNCONDITIONAL_CALL`
<a id="insn-00b9ce7c"></a> `00b9ce7c` | `89 42 40 b9` | ldr w9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9ce80"></a> `00b9ce80` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9ce84"></a> `00b9ce84` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00b9ce88"></a> `00b9ce88` | `29 01 08 4b` | sub w9,w9,w8 | `FALL_THROUGH`
<a id="insn-00b9ce8c"></a> `00b9ce8c` | `3f 71 7d f2` | tst x9,#0xfffffff8 | `FALL_THROUGH`
<a id="insn-00b9ce90"></a> `00b9ce90` | `a1 00 00 54` | b.ne 0x00b9cea4 | `CONDITIONAL_JUMP`
<a id="insn-00b9ce94"></a> `00b9ce94` | `01 01 80 52` | mov w1,#0x8 | `FALL_THROUGH`
<a id="insn-00b9ce98"></a> `00b9ce98` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9ce9c"></a> `00b9ce9c` | `8d 01 03 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9cea0"></a> `00b9cea0` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9cea4"></a> `00b9cea4` | `69 3e 00 12` | and w9,w19,#0xffff | `FALL_THROUGH`
<a id="insn-00b9cea8"></a> `00b9cea8` | `ea 03 15 2a` | mov w10,w21 | `FALL_THROUGH`
<a id="insn-00b9ceac"></a> `00b9ceac` | `2a 3d 60 b3` | bfm x10,x9,#0x20,#0xf | `FALL_THROUGH`
<a id="insn-00b9ceb0"></a> `00b9ceb0` | `0a 01 00 f9` | str x10,[x8] | `FALL_THROUGH`
<a id="insn-00b9ceb4"></a> `00b9ceb4` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9ceb8"></a> `00b9ceb8` | `8a 52 40 b9` | ldr w10,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00b9cebc"></a> `00b9cebc` | `8b aa 40 79` | ldrh w11,[x20, #0x54] | `FALL_THROUGH`
<a id="insn-00b9cec0"></a> `00b9cec0` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00b9cec4"></a> `00b9cec4` | `4a 05 00 11` | add w10,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00b9cec8"></a> `00b9cec8` | `7f 01 09 6b` | cmp w11,w9 | `FALL_THROUGH`
<a id="insn-00b9cecc"></a> `00b9cecc` | `88 26 00 f9` | str x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9ced0"></a> `00b9ced0` | `8a 52 00 b9` | str w10,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00b9ced4"></a> `00b9ced4` | `42 00 00 54` | b.cs 0x00b9cedc | `CONDITIONAL_JUMP`
<a id="insn-00b9ced8"></a> `00b9ced8` | `93 aa 00 79` | strh w19,[x20, #0x54] | `FALL_THROUGH`
<a id="insn-00b9cedc"></a> `00b9cedc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9cee0"></a> `00b9cee0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9cee4"></a> `00b9cee4` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b9cee8"></a> `00b9cee8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9cdbc`](#insn-00b9cdbc) 範囲 `[['00b9cdbc', '00b9cdbf']]`
  - `FALL_THROUGH` [`00b9cdbc`](#insn-00b9cdbc) → [`00b9cdc0`](#insn-00b9cdc0)
- ブロック [`00b9cdc0`](#insn-00b9cdc0) 範囲 `[['00b9cdc0', '00b9cdc3']]`
  - `FALL_THROUGH` [`00b9cdc0`](#insn-00b9cdc0) → [`00b9cdc4`](#insn-00b9cdc4)
- ブロック [`00b9cdc4`](#insn-00b9cdc4) 範囲 `[['00b9cdc4', '00b9cdd3']]`
  - `CONDITIONAL_JUMP` [`00b9cdd0`](#insn-00b9cdd0) → [`00b9cedc`](#insn-00b9cedc)
  - `FALL_THROUGH` [`00b9cdd0`](#insn-00b9cdd0) → [`00b9cdd4`](#insn-00b9cdd4)
- ブロック [`00b9cdd4`](#insn-00b9cdd4) 範囲 `[['00b9cdd4', '00b9cde7']]`
  - `CONDITIONAL_JUMP` [`00b9cde4`](#insn-00b9cde4) → [`00b9cdf0`](#insn-00b9cdf0)
  - `FALL_THROUGH` [`00b9cde4`](#insn-00b9cde4) → [`00b9cde8`](#insn-00b9cde8)
- ブロック [`00b9cde8`](#insn-00b9cde8) 範囲 `[['00b9cde8', '00b9cdef']]`
  - `FALL_THROUGH` [`00b9cdec`](#insn-00b9cdec) → [`00b9cdf0`](#insn-00b9cdf0)
- ブロック [`00b9cdf0`](#insn-00b9cdf0) 範囲 `[['00b9cdf0', '00b9cdff']]`
  - `CONDITIONAL_JUMP` [`00b9cdfc`](#insn-00b9cdfc) → [`00b9ce5c`](#insn-00b9ce5c)
  - `FALL_THROUGH` [`00b9cdfc`](#insn-00b9cdfc) → [`00b9ce00`](#insn-00b9ce00)
- ブロック [`00b9ce00`](#insn-00b9ce00) 範囲 `[['00b9ce00', '00b9ce13']]`
  - `CONDITIONAL_JUMP` [`00b9ce10`](#insn-00b9ce10) → [`00b9ce28`](#insn-00b9ce28)
  - `FALL_THROUGH` [`00b9ce10`](#insn-00b9ce10) → [`00b9ce14`](#insn-00b9ce14)
- ブロック [`00b9ce14`](#insn-00b9ce14) 範囲 `[['00b9ce14', '00b9ce27']]`
  - `FALL_THROUGH` [`00b9ce24`](#insn-00b9ce24) → [`00b9ce28`](#insn-00b9ce28)
- ブロック [`00b9ce28`](#insn-00b9ce28) 範囲 `[['00b9ce28', '00b9ce43']]`
  - `CONDITIONAL_JUMP` [`00b9ce40`](#insn-00b9ce40) → [`00b9ce5c`](#insn-00b9ce5c)
  - `FALL_THROUGH` [`00b9ce40`](#insn-00b9ce40) → [`00b9ce44`](#insn-00b9ce44)
- ブロック [`00b9ce44`](#insn-00b9ce44) 範囲 `[['00b9ce44', '00b9ce47']]`
  - `FALL_THROUGH` [`00b9ce44`](#insn-00b9ce44) → [`00b9ce48`](#insn-00b9ce48)
- ブロック [`00b9ce48`](#insn-00b9ce48) 範囲 `[['00b9ce48', '00b9ce5b']]`
  - `CONDITIONAL_JUMP` [`00b9ce58`](#insn-00b9ce58) → [`00b9ce48`](#insn-00b9ce48)
  - `FALL_THROUGH` [`00b9ce58`](#insn-00b9ce58) → [`00b9ce5c`](#insn-00b9ce5c)
- ブロック [`00b9ce5c`](#insn-00b9ce5c) 範囲 `[['00b9ce5c', '00b9ce6b']]`
  - `CONDITIONAL_JUMP` [`00b9ce68`](#insn-00b9ce68) → [`00b9ce74`](#insn-00b9ce74)
  - `FALL_THROUGH` [`00b9ce68`](#insn-00b9ce68) → [`00b9ce6c`](#insn-00b9ce6c)
- ブロック [`00b9ce6c`](#insn-00b9ce6c) 範囲 `[['00b9ce6c', '00b9ce73']]`
  - `CONDITIONAL_JUMP` [`00b9ce70`](#insn-00b9ce70) → [`00b9cedc`](#insn-00b9cedc)
  - `FALL_THROUGH` [`00b9ce70`](#insn-00b9ce70) → [`00b9ce74`](#insn-00b9ce74)
- ブロック [`00b9ce74`](#insn-00b9ce74) 範囲 `[['00b9ce74', '00b9ce93']]`
  - `CONDITIONAL_JUMP` [`00b9ce90`](#insn-00b9ce90) → [`00b9cea4`](#insn-00b9cea4)
  - `FALL_THROUGH` [`00b9ce90`](#insn-00b9ce90) → [`00b9ce94`](#insn-00b9ce94)
- ブロック [`00b9ce94`](#insn-00b9ce94) 範囲 `[['00b9ce94', '00b9cea3']]`
  - `FALL_THROUGH` [`00b9cea0`](#insn-00b9cea0) → [`00b9cea4`](#insn-00b9cea4)
- ブロック [`00b9cea4`](#insn-00b9cea4) 範囲 `[['00b9cea4', '00b9ced7']]`
  - `CONDITIONAL_JUMP` [`00b9ced4`](#insn-00b9ced4) → [`00b9cedc`](#insn-00b9cedc)
  - `FALL_THROUGH` [`00b9ced4`](#insn-00b9ced4) → [`00b9ced8`](#insn-00b9ced8)
- ブロック [`00b9ced8`](#insn-00b9ced8) 範囲 `[['00b9ced8', '00b9cedb']]`
  - `FALL_THROUGH` [`00b9ced8`](#insn-00b9ced8) → [`00b9cedc`](#insn-00b9cedc)
- ブロック [`00b9cedc`](#insn-00b9cedc) 範囲 `[['00b9cedc', '00b9ceeb']]`

## 命令位置別の参照

- [`00b9cdbc`](#insn-00b9cdbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cdc0`](#insn-00b9cdc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cdc4`](#insn-00b9cdc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cdd0`](#insn-00b9cdd0) → [`00b9cedc`](#insn-00b9cedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cde4`](#insn-00b9cde4) → [`00b9cdf0`](#insn-00b9cdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cdfc`](#insn-00b9cdfc) → [`00b9ce5c`](#insn-00b9ce5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce10`](#insn-00b9ce10) → [`00b9ce28`](#insn-00b9ce28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce1c`](#insn-00b9ce1c) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce40`](#insn-00b9ce40) → [`00b9ce5c`](#insn-00b9ce5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce58`](#insn-00b9ce58) → [`00b9ce48`](#insn-00b9ce48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce68`](#insn-00b9ce68) → [`00b9ce74`](#insn-00b9ce74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce70`](#insn-00b9ce70) → [`00b9cedc`](#insn-00b9cedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce78`](#insn-00b9ce78) → [`00c5d580`](../00c5d/00c5d580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d580` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce90`](#insn-00b9ce90) → [`00b9cea4`](#insn-00b9cea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ce9c`](#insn-00b9ce9c) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00b9ced4`](#insn-00b9ced4) → [`00b9cedc`](#insn-00b9cedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cedc`](#insn-00b9cedc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cee0`](#insn-00b9cee0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9cdbc`](#insn-00b9cdbc)

~~~json
{
  "source": "00b9cdbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cdc0`](#insn-00b9cdc0)

~~~json
{
  "source": "00b9cdc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cdc4`](#insn-00b9cdc4)

~~~json
{
  "source": "00b9cdc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cdd0`](#insn-00b9cdd0)

~~~json
{
  "source": "00b9cdd0",
  "target": "00b9cedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cde4`](#insn-00b9cde4)

~~~json
{
  "source": "00b9cde4",
  "target": "00b9cdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cdfc`](#insn-00b9cdfc)

~~~json
{
  "source": "00b9cdfc",
  "target": "00b9ce5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce10`](#insn-00b9ce10)

~~~json
{
  "source": "00b9ce10",
  "target": "00b9ce28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce1c`](#insn-00b9ce1c)

~~~json
{
  "source": "00b9ce1c",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9ce40`](#insn-00b9ce40)

~~~json
{
  "source": "00b9ce40",
  "target": "00b9ce5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce58`](#insn-00b9ce58)

~~~json
{
  "source": "00b9ce58",
  "target": "00b9ce48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce68`](#insn-00b9ce68)

~~~json
{
  "source": "00b9ce68",
  "target": "00b9ce74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce70`](#insn-00b9ce70)

~~~json
{
  "source": "00b9ce70",
  "target": "00b9cedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce78`](#insn-00b9ce78)

~~~json
{
  "source": "00b9ce78",
  "target": "00c5d580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9ce90`](#insn-00b9ce90)

~~~json
{
  "source": "00b9ce90",
  "target": "00b9cea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ce9c`](#insn-00b9ce9c)

~~~json
{
  "source": "00b9ce9c",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9ced4`](#insn-00b9ced4)

~~~json
{
  "source": "00b9ced4",
  "target": "00b9cedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cedc`](#insn-00b9cedc)

~~~json
{
  "source": "00b9cedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cee0`](#insn-00b9cee0)

~~~json
{
  "source": "00b9cee0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
