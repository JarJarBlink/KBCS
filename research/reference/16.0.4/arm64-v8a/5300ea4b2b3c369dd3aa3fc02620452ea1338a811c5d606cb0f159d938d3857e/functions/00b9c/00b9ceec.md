# 00b9ceec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b9cc68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cc68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-b15f271a12061bee9ab4b23a4643077e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9ceec",
  "name": "_ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection10SchemaFileEEEjEEEEvtNS4_IT_EE",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "660955322a9a2102cf9deefff9351b1b7acf573975e3c58223afbd81536fd322",
  "source_text_sha256": "660955322a9a2102cf9deefff9351b1b7acf573975e3c58223afbd81536fd322",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9ceec",
        "00b9d01b"
      ]
    ],
    "bytes_sha256": "8b9917e52d36633edb45dcc7df845ddfbffa1512ceb8927675d471da213573c6",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d6b0](../00c5d/00c5d6b0.md)

## 呼び出し先

- [00c5d4d0](../00c5d/00c5d4d0.md)
- [00c5d580](../00c5d/00c5d580.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2451 bytes

~~~c

void _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection10SchemaFileEEEjEEEEvtNS4_IT_EE
               (long param_1,ushort param_2,int param_3)

{
  uint uVar1;
  int iVar2;
  ulong uVar3;
  ulong *puVar4;
  long lVar5;
  ulong uVar6;
  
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
                    /* catch() { ... } // from try @ 00b9ccdc with catch @ 00b9cf58
                       catch() { ... } // from try @ 00b9cdc0 with catch @ 00b9cf58 */
      *(undefined1 **)(param_1 + 0x40) = (undefined1 *)(lVar5 - uVar6);
                    /* catch() { ... } // from try @ 00b9ccbc with catch @ 00b9cf68
                       catch() { ... } // from try @ 00b9cd9c with catch @ 00b9cf68 */
      *(uint *)(param_1 + 0x30) = iVar2 + uVar1;
      *(undefined1 *)(lVar5 - uVar6) = 0;
      if (uVar1 != 1) {
        uVar3 = 1;
        do {
                    /* catch() { ... } // from try @ 00b9cc6c with catch @ 00b9cf78 */
          *(undefined1 *)(*(long *)(param_1 + 0x40) + uVar3) = 0;
          uVar3 = uVar3 + 1;
        } while (uVar6 != uVar3);
      }
    }
    iVar2 = (*(int *)(param_1 + 0x30) - param_3) + 4;
    if ((iVar2 != 0) || (*(char *)(param_1 + 0x70) != '\0')) {
      uVar6 = _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_(param_1,iVar2);
      puVar4 = *(ulong **)(param_1 + 0x48);
                    /* catch() { ... } // from try @ 00b9d198 with catch @ 00b9cfbc */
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
<a id="insn-00b9ceec"></a> `00b9ceec` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b9cef0"></a> `00b9cef0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9cef4"></a> `00b9cef4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9cef8"></a> `00b9cef8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b9cefc"></a> `00b9cefc` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00b9cf00"></a> `00b9cf00` | `75 08 00 34` | cbz w21,0x00b9d00c | `CONDITIONAL_JUMP`
<a id="insn-00b9cf04"></a> `00b9cf04` | `08 34 40 f9` | ldr x8,[x0, #0x68] | `FALL_THROUGH`
<a id="insn-00b9cf08"></a> `00b9cf08` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00b9cf0c"></a> `00b9cf0c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b9cf10"></a> `00b9cf10` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b9cf14"></a> `00b9cf14` | `68 00 00 54` | b.hi 0x00b9cf20 | `CONDITIONAL_JUMP`
<a id="insn-00b9cf18"></a> `00b9cf18` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b9cf1c"></a> `00b9cf1c` | `88 36 00 f9` | str x8,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00b9cf20"></a> `00b9cf20` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9cf24"></a> `00b9cf24` | `e9 03 08 4b` | neg w9,w8 | `FALL_THROUGH`
<a id="insn-00b9cf28"></a> `00b9cf28` | `36 05 00 72` | ands w22,w9,#0x3 | `FALL_THROUGH`
<a id="insn-00b9cf2c"></a> `00b9cf2c` | `00 03 00 54` | b.eq 0x00b9cf8c | `CONDITIONAL_JUMP`
<a id="insn-00b9cf30"></a> `00b9cf30` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9cf34"></a> `00b9cf34` | `8a 4a 40 b9` | ldr w10,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9cf38"></a> `00b9cf38` | `2a 01 0a 4b` | sub w10,w9,w10 | `FALL_THROUGH`
<a id="insn-00b9cf3c"></a> `00b9cf3c` | `5f 01 16 eb` | cmp x10,x22 | `FALL_THROUGH`
<a id="insn-00b9cf40"></a> `00b9cf40` | `c2 00 00 54` | b.cs 0x00b9cf58 | `CONDITIONAL_JUMP`
<a id="insn-00b9cf44"></a> `00b9cf44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9cf48"></a> `00b9cf48` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00b9cf4c"></a> `00b9cf4c` | `61 01 03 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9cf50"></a> `00b9cf50` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9cf54"></a> `00b9cf54` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9cf58"></a> `00b9cf58` | `29 01 16 cb` | sub x9,x9,x22 | `FALL_THROUGH`
<a id="insn-00b9cf5c"></a> `00b9cf5c` | `08 01 16 0b` | add w8,w8,w22 | `FALL_THROUGH`
<a id="insn-00b9cf60"></a> `00b9cf60` | `df 06 00 71` | cmp w22,#0x1 | `FALL_THROUGH`
<a id="insn-00b9cf64"></a> `00b9cf64` | `89 22 00 f9` | str x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9cf68"></a> `00b9cf68` | `88 32 00 b9` | str w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9cf6c"></a> `00b9cf6c` | `3f 01 00 39` | strb wzr,[x9] | `FALL_THROUGH`
<a id="insn-00b9cf70"></a> `00b9cf70` | `e0 00 00 54` | b.eq 0x00b9cf8c | `CONDITIONAL_JUMP`
<a id="insn-00b9cf74"></a> `00b9cf74` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9cf78"></a> `00b9cf78` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9cf7c"></a> `00b9cf7c` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00b9cf80"></a> `00b9cf80` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b9cf84"></a> `00b9cf84` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00b9cf88"></a> `00b9cf88` | `81 ff ff 54` | b.ne 0x00b9cf78 | `CONDITIONAL_JUMP`
<a id="insn-00b9cf8c"></a> `00b9cf8c` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b9cf90"></a> `00b9cf90` | `08 01 15 4b` | sub w8,w8,w21 | `FALL_THROUGH`
<a id="insn-00b9cf94"></a> `00b9cf94` | `01 11 00 31` | adds w1,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b9cf98"></a> `00b9cf98` | `61 00 00 54` | b.ne 0x00b9cfa4 | `CONDITIONAL_JUMP`
<a id="insn-00b9cf9c"></a> `00b9cf9c` | `88 c2 41 39` | ldrb w8,[x20, #0x70] | `FALL_THROUGH`
<a id="insn-00b9cfa0"></a> `00b9cfa0` | `68 03 00 34` | cbz w8,0x00b9d00c | `CONDITIONAL_JUMP`
<a id="insn-00b9cfa4"></a> `00b9cfa4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9cfa8"></a> `00b9cfa8` | `76 01 03 94` | bl 0x00c5d580 | `UNCONDITIONAL_CALL`
<a id="insn-00b9cfac"></a> `00b9cfac` | `89 42 40 b9` | ldr w9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b9cfb0"></a> `00b9cfb0` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9cfb4"></a> `00b9cfb4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00b9cfb8"></a> `00b9cfb8` | `29 01 08 4b` | sub w9,w9,w8 | `FALL_THROUGH`
<a id="insn-00b9cfbc"></a> `00b9cfbc` | `3f 71 7d f2` | tst x9,#0xfffffff8 | `FALL_THROUGH`
<a id="insn-00b9cfc0"></a> `00b9cfc0` | `a1 00 00 54` | b.ne 0x00b9cfd4 | `CONDITIONAL_JUMP`
<a id="insn-00b9cfc4"></a> `00b9cfc4` | `01 01 80 52` | mov w1,#0x8 | `FALL_THROUGH`
<a id="insn-00b9cfc8"></a> `00b9cfc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b9cfcc"></a> `00b9cfcc` | `41 01 03 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00b9cfd0"></a> `00b9cfd0` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9cfd4"></a> `00b9cfd4` | `69 3e 00 12` | and w9,w19,#0xffff | `FALL_THROUGH`
<a id="insn-00b9cfd8"></a> `00b9cfd8` | `ea 03 15 2a` | mov w10,w21 | `FALL_THROUGH`
<a id="insn-00b9cfdc"></a> `00b9cfdc` | `2a 3d 60 b3` | bfm x10,x9,#0x20,#0xf | `FALL_THROUGH`
<a id="insn-00b9cfe0"></a> `00b9cfe0` | `0a 01 00 f9` | str x10,[x8] | `FALL_THROUGH`
<a id="insn-00b9cfe4"></a> `00b9cfe4` | `88 26 40 f9` | ldr x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9cfe8"></a> `00b9cfe8` | `8a 52 40 b9` | ldr w10,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00b9cfec"></a> `00b9cfec` | `8b aa 40 79` | ldrh w11,[x20, #0x54] | `FALL_THROUGH`
<a id="insn-00b9cff0"></a> `00b9cff0` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00b9cff4"></a> `00b9cff4` | `4a 05 00 11` | add w10,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00b9cff8"></a> `00b9cff8` | `7f 01 09 6b` | cmp w11,w9 | `FALL_THROUGH`
<a id="insn-00b9cffc"></a> `00b9cffc` | `88 26 00 f9` | str x8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00b9d000"></a> `00b9d000` | `8a 52 00 b9` | str w10,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00b9d004"></a> `00b9d004` | `42 00 00 54` | b.cs 0x00b9d00c | `CONDITIONAL_JUMP`
<a id="insn-00b9d008"></a> `00b9d008` | `93 aa 00 79` | strh w19,[x20, #0x54] | `FALL_THROUGH`
<a id="insn-00b9d00c"></a> `00b9d00c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b9d010"></a> `00b9d010` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b9d014"></a> `00b9d014` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b9d018"></a> `00b9d018` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9ceec`](#insn-00b9ceec) 範囲 `[['00b9ceec', '00b9cf03']]`
  - `CONDITIONAL_JUMP` [`00b9cf00`](#insn-00b9cf00) → [`00b9d00c`](#insn-00b9d00c)
  - `FALL_THROUGH` [`00b9cf00`](#insn-00b9cf00) → [`00b9cf04`](#insn-00b9cf04)
- ブロック [`00b9cf04`](#insn-00b9cf04) 範囲 `[['00b9cf04', '00b9cf17']]`
  - `CONDITIONAL_JUMP` [`00b9cf14`](#insn-00b9cf14) → [`00b9cf20`](#insn-00b9cf20)
  - `FALL_THROUGH` [`00b9cf14`](#insn-00b9cf14) → [`00b9cf18`](#insn-00b9cf18)
- ブロック [`00b9cf18`](#insn-00b9cf18) 範囲 `[['00b9cf18', '00b9cf1f']]`
  - `FALL_THROUGH` [`00b9cf1c`](#insn-00b9cf1c) → [`00b9cf20`](#insn-00b9cf20)
- ブロック [`00b9cf20`](#insn-00b9cf20) 範囲 `[['00b9cf20', '00b9cf2f']]`
  - `CONDITIONAL_JUMP` [`00b9cf2c`](#insn-00b9cf2c) → [`00b9cf8c`](#insn-00b9cf8c)
  - `FALL_THROUGH` [`00b9cf2c`](#insn-00b9cf2c) → [`00b9cf30`](#insn-00b9cf30)
- ブロック [`00b9cf30`](#insn-00b9cf30) 範囲 `[['00b9cf30', '00b9cf43']]`
  - `CONDITIONAL_JUMP` [`00b9cf40`](#insn-00b9cf40) → [`00b9cf58`](#insn-00b9cf58)
  - `FALL_THROUGH` [`00b9cf40`](#insn-00b9cf40) → [`00b9cf44`](#insn-00b9cf44)
- ブロック [`00b9cf44`](#insn-00b9cf44) 範囲 `[['00b9cf44', '00b9cf57']]`
  - `FALL_THROUGH` [`00b9cf54`](#insn-00b9cf54) → [`00b9cf58`](#insn-00b9cf58)
- ブロック [`00b9cf58`](#insn-00b9cf58) 範囲 `[['00b9cf58', '00b9cf67']]`
  - `FALL_THROUGH` [`00b9cf64`](#insn-00b9cf64) → [`00b9cf68`](#insn-00b9cf68)
- ブロック [`00b9cf68`](#insn-00b9cf68) 範囲 `[['00b9cf68', '00b9cf73']]`
  - `CONDITIONAL_JUMP` [`00b9cf70`](#insn-00b9cf70) → [`00b9cf8c`](#insn-00b9cf8c)
  - `FALL_THROUGH` [`00b9cf70`](#insn-00b9cf70) → [`00b9cf74`](#insn-00b9cf74)
- ブロック [`00b9cf74`](#insn-00b9cf74) 範囲 `[['00b9cf74', '00b9cf77']]`
  - `FALL_THROUGH` [`00b9cf74`](#insn-00b9cf74) → [`00b9cf78`](#insn-00b9cf78)
- ブロック [`00b9cf78`](#insn-00b9cf78) 範囲 `[['00b9cf78', '00b9cf8b']]`
  - `CONDITIONAL_JUMP` [`00b9cf88`](#insn-00b9cf88) → [`00b9cf78`](#insn-00b9cf78)
  - `FALL_THROUGH` [`00b9cf88`](#insn-00b9cf88) → [`00b9cf8c`](#insn-00b9cf8c)
- ブロック [`00b9cf8c`](#insn-00b9cf8c) 範囲 `[['00b9cf8c', '00b9cf9b']]`
  - `CONDITIONAL_JUMP` [`00b9cf98`](#insn-00b9cf98) → [`00b9cfa4`](#insn-00b9cfa4)
  - `FALL_THROUGH` [`00b9cf98`](#insn-00b9cf98) → [`00b9cf9c`](#insn-00b9cf9c)
- ブロック [`00b9cf9c`](#insn-00b9cf9c) 範囲 `[['00b9cf9c', '00b9cfa3']]`
  - `CONDITIONAL_JUMP` [`00b9cfa0`](#insn-00b9cfa0) → [`00b9d00c`](#insn-00b9d00c)
  - `FALL_THROUGH` [`00b9cfa0`](#insn-00b9cfa0) → [`00b9cfa4`](#insn-00b9cfa4)
- ブロック [`00b9cfa4`](#insn-00b9cfa4) 範囲 `[['00b9cfa4', '00b9cfbb']]`
  - `FALL_THROUGH` [`00b9cfb8`](#insn-00b9cfb8) → [`00b9cfbc`](#insn-00b9cfbc)
- ブロック [`00b9cfbc`](#insn-00b9cfbc) 範囲 `[['00b9cfbc', '00b9cfc3']]`
  - `CONDITIONAL_JUMP` [`00b9cfc0`](#insn-00b9cfc0) → [`00b9cfd4`](#insn-00b9cfd4)
  - `FALL_THROUGH` [`00b9cfc0`](#insn-00b9cfc0) → [`00b9cfc4`](#insn-00b9cfc4)
- ブロック [`00b9cfc4`](#insn-00b9cfc4) 範囲 `[['00b9cfc4', '00b9cfd3']]`
  - `FALL_THROUGH` [`00b9cfd0`](#insn-00b9cfd0) → [`00b9cfd4`](#insn-00b9cfd4)
- ブロック [`00b9cfd4`](#insn-00b9cfd4) 範囲 `[['00b9cfd4', '00b9d007']]`
  - `CONDITIONAL_JUMP` [`00b9d004`](#insn-00b9d004) → [`00b9d00c`](#insn-00b9d00c)
  - `FALL_THROUGH` [`00b9d004`](#insn-00b9d004) → [`00b9d008`](#insn-00b9d008)
- ブロック [`00b9d008`](#insn-00b9d008) 範囲 `[['00b9d008', '00b9d00b']]`
  - `FALL_THROUGH` [`00b9d008`](#insn-00b9d008) → [`00b9d00c`](#insn-00b9d00c)
- ブロック [`00b9d00c`](#insn-00b9d00c) 範囲 `[['00b9d00c', '00b9d01b']]`

## 命令位置別の参照

- [`00b9ceec`](#insn-00b9ceec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cef0`](#insn-00b9cef0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cef4`](#insn-00b9cef4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf00`](#insn-00b9cf00) → [`00b9d00c`](#insn-00b9d00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf14`](#insn-00b9cf14) → [`00b9cf20`](#insn-00b9cf20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf2c`](#insn-00b9cf2c) → [`00b9cf8c`](#insn-00b9cf8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf40`](#insn-00b9cf40) → [`00b9cf58`](#insn-00b9cf58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf4c`](#insn-00b9cf4c) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf70`](#insn-00b9cf70) → [`00b9cf8c`](#insn-00b9cf8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf88`](#insn-00b9cf88) → [`00b9cf78`](#insn-00b9cf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cf98`](#insn-00b9cf98) → [`00b9cfa4`](#insn-00b9cfa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cfa0`](#insn-00b9cfa0) → [`00b9d00c`](#insn-00b9d00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cfa8`](#insn-00b9cfa8) → [`00c5d580`](../00c5d/00c5d580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d580` · 推定シンボル `None` · 推定型 `None`
- [`00b9cfc0`](#insn-00b9cfc0) → [`00b9cfd4`](#insn-00b9cfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9cfcc`](#insn-00b9cfcc) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00b9d004`](#insn-00b9d004) → [`00b9d00c`](#insn-00b9d00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9d00c`](#insn-00b9d00c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9d010`](#insn-00b9d010) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9ceec`](#insn-00b9ceec)

~~~json
{
  "source": "00b9ceec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cef0`](#insn-00b9cef0)

~~~json
{
  "source": "00b9cef0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cef4`](#insn-00b9cef4)

~~~json
{
  "source": "00b9cef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf00`](#insn-00b9cf00)

~~~json
{
  "source": "00b9cf00",
  "target": "00b9d00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf14`](#insn-00b9cf14)

~~~json
{
  "source": "00b9cf14",
  "target": "00b9cf20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf2c`](#insn-00b9cf2c)

~~~json
{
  "source": "00b9cf2c",
  "target": "00b9cf8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf40`](#insn-00b9cf40)

~~~json
{
  "source": "00b9cf40",
  "target": "00b9cf58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf4c`](#insn-00b9cf4c)

~~~json
{
  "source": "00b9cf4c",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9cf70`](#insn-00b9cf70)

~~~json
{
  "source": "00b9cf70",
  "target": "00b9cf8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf88`](#insn-00b9cf88)

~~~json
{
  "source": "00b9cf88",
  "target": "00b9cf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cf98`](#insn-00b9cf98)

~~~json
{
  "source": "00b9cf98",
  "target": "00b9cfa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cfa0`](#insn-00b9cfa0)

~~~json
{
  "source": "00b9cfa0",
  "target": "00b9d00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cfa8`](#insn-00b9cfa8)

~~~json
{
  "source": "00b9cfa8",
  "target": "00c5d580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9cfc0`](#insn-00b9cfc0)

~~~json
{
  "source": "00b9cfc0",
  "target": "00b9cfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9cfcc`](#insn-00b9cfcc)

~~~json
{
  "source": "00b9cfcc",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b9d004`](#insn-00b9d004)

~~~json
{
  "source": "00b9d004",
  "target": "00b9d00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9d00c`](#insn-00b9d00c)

~~~json
{
  "source": "00b9d00c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9d010`](#insn-00b9d010)

~~~json
{
  "source": "00b9d010",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
