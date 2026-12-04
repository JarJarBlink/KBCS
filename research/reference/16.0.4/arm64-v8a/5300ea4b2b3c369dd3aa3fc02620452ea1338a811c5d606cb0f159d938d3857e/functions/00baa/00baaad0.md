# 00baaad0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00baa84c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa84c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0039.md#compare-504e3dea4efed4cfaa73b702d6317c94)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baaad0",
  "name": "_ZN11flatbuffers21FlatBufferBuilderImplILb0EE16CreateStringImplEPKcm",
  "size": 320,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "482e6944f781c7807a63f5aa03387e9656b3c491515ae772a234e61975e86a9f",
  "source_text_sha256": "482e6944f781c7807a63f5aa03387e9656b3c491515ae772a234e61975e86a9f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baaad0",
        "00baac0f"
      ]
    ],
    "bytes_sha256": "bd9498e2e96051083265c5be78819021cc3440e37c83deb919de94b407a24560",
    "instruction_count": 80,
    "instruction_bytes": 320,
    "body_bytes": 320,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d5d0](../00c5d/00c5d5d0.md)

## 呼び出し先

- [00c59330](../00c59/00c59330.md)
- [00c5d4d0](../00c5d/00c5d4d0.md)
- [00c5d580](../00c5d/00c5d580.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2401 bytes

~~~c

void _ZN11flatbuffers21FlatBufferBuilderImplILb0EE16CreateStringImplEPKcm
               (long param_1,void *param_2,ulong param_3)

{
  ulong uVar1;
  uint uVar2;
  int iVar3;
  ulong uVar4;
  long lVar5;
  
  if (param_3 != 0xffffffffffffffff) {
    if (*(ulong *)(param_1 + 0x68) < 4) {
      *(undefined8 *)(param_1 + 0x68) = 4;
    }
    iVar3 = *(int *)(param_1 + 0x30);
    uVar2 = -((int)param_3 + 1 + iVar3);
                    /* try { // try from 00baab14 to 00caab1b has its CatchHandler @ 00bad45c */
    uVar1 = (ulong)uVar2 & 3;
    if ((uVar2 & 3) != 0) {
      lVar5 = *(long *)(param_1 + 0x40);
      if ((uint)((int)lVar5 - *(int *)(param_1 + 0x48)) < uVar1) {
        _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,uVar1);
                    /* try { // try from 00baab3c to 00caab43 has its CatchHandler @ 00bad44c */
        lVar5 = *(long *)(param_1 + 0x40);
        iVar3 = *(int *)(param_1 + 0x30);
      }
                    /* try { // try from 00baab44 to 00caab53 has its CatchHandler @ 00bad49c */
      *(undefined1 **)(param_1 + 0x40) = (undefined1 *)(lVar5 - uVar1);
      *(int *)(param_1 + 0x30) = iVar3 + (int)uVar1;
      *(undefined1 *)(lVar5 - uVar1) = 0;
      if (uVar1 != 1) {
        uVar4 = 1;
        do {
          *(undefined1 *)(*(long *)(param_1 + 0x40) + uVar4) = 0;
          uVar4 = uVar4 + 1;
        } while (uVar1 != uVar4);
      }
    }
  }
  lVar5 = *(long *)(param_1 + 0x40);
  if ((int)lVar5 == *(int *)(param_1 + 0x48)) {
    _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,1);
    lVar5 = *(long *)(param_1 + 0x40);
  }
  *(long *)(param_1 + 0x40) = lVar5 + -1;
  *(int *)(param_1 + 0x30) = *(int *)(param_1 + 0x30) + 1;
  *(undefined1 *)(lVar5 + -1) = 0;
  if (param_3 != 0) {
                    /* try { // try from 00baabb4 to 00caabbf has its CatchHandler @ 00bad480 */
    lVar5 = *(long *)(param_1 + 0x40);
    if ((uint)((int)lVar5 - *(int *)(param_1 + 0x48)) < param_3) {
      _ZN11flatbuffers15vector_downwardIjE10reallocateEm(param_1,param_3);
      lVar5 = *(long *)(param_1 + 0x40);
    }
    *(void **)(param_1 + 0x40) = (void *)(lVar5 - param_3);
    *(int *)(param_1 + 0x30) = *(int *)(param_1 + 0x30) + (int)param_3;
    memcpy((void *)(lVar5 - param_3),param_2,param_3);
  }
  _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_(param_1,param_3 & 0xffffffff)
  ;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baaad0"></a> `00baaad0` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00baaad4"></a> `00baaad4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baaad8"></a> `00baaad8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baaadc"></a> `00baaadc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00baaae0"></a> `00baaae0` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00baaae4"></a> `00baaae4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00baaae8"></a> `00baaae8` | `49 04 00 b1` | adds x9,x2,#0x1 | `FALL_THROUGH`
<a id="insn-00baaaec"></a> `00baaaec` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00baaaf0"></a> `00baaaf0` | `42 04 00 54` | b.cs 0x00baab78 | `CONDITIONAL_JUMP`
<a id="insn-00baaaf4"></a> `00baaaf4` | `88 36 40 f9` | ldr x8,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00baaaf8"></a> `00baaaf8` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00baaafc"></a> `00baaafc` | `68 00 00 54` | b.hi 0x00baab08 | `CONDITIONAL_JUMP`
<a id="insn-00baab00"></a> `00baab00` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00baab04"></a> `00baab04` | `88 36 00 f9` | str x8,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00baab08"></a> `00baab08` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baab0c"></a> `00baab0c` | `29 01 08 0b` | add w9,w9,w8 | `FALL_THROUGH`
<a id="insn-00baab10"></a> `00baab10` | `e9 03 09 4b` | neg w9,w9 | `FALL_THROUGH`
<a id="insn-00baab14"></a> `00baab14` | `36 05 40 f2` | ands x22,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00baab18"></a> `00baab18` | `00 03 00 54` | b.eq 0x00baab78 | `CONDITIONAL_JUMP`
<a id="insn-00baab1c"></a> `00baab1c` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab20"></a> `00baab20` | `8a 4a 40 b9` | ldr w10,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00baab24"></a> `00baab24` | `2a 01 0a 4b` | sub w10,w9,w10 | `FALL_THROUGH`
<a id="insn-00baab28"></a> `00baab28` | `5f 01 16 eb` | cmp x10,x22 | `FALL_THROUGH`
<a id="insn-00baab2c"></a> `00baab2c` | `c2 00 00 54` | b.cs 0x00baab44 | `CONDITIONAL_JUMP`
<a id="insn-00baab30"></a> `00baab30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baab34"></a> `00baab34` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00baab38"></a> `00baab38` | `66 ca 02 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00baab3c"></a> `00baab3c` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab40"></a> `00baab40` | `88 32 40 b9` | ldr w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baab44"></a> `00baab44` | `29 01 16 cb` | sub x9,x9,x22 | `FALL_THROUGH`
<a id="insn-00baab48"></a> `00baab48` | `08 01 16 0b` | add w8,w8,w22 | `FALL_THROUGH`
<a id="insn-00baab4c"></a> `00baab4c` | `df 06 00 f1` | cmp x22,#0x1 | `FALL_THROUGH`
<a id="insn-00baab50"></a> `00baab50` | `89 22 00 f9` | str x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab54"></a> `00baab54` | `88 32 00 b9` | str w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baab58"></a> `00baab58` | `3f 01 00 39` | strb wzr,[x9] | `FALL_THROUGH`
<a id="insn-00baab5c"></a> `00baab5c` | `e0 00 00 54` | b.eq 0x00baab78 | `CONDITIONAL_JUMP`
<a id="insn-00baab60"></a> `00baab60` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baab64"></a> `00baab64` | `89 22 40 f9` | ldr x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab68"></a> `00baab68` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00baab6c"></a> `00baab6c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baab70"></a> `00baab70` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00baab74"></a> `00baab74` | `81 ff ff 54` | b.ne 0x00baab64 | `CONDITIONAL_JUMP`
<a id="insn-00baab78"></a> `00baab78` | `88 22 40 f9` | ldr x8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab7c"></a> `00baab7c` | `89 4a 40 b9` | ldr w9,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00baab80"></a> `00baab80` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00baab84"></a> `00baab84` | `a1 00 00 54` | b.ne 0x00baab98 | `CONDITIONAL_JUMP`
<a id="insn-00baab88"></a> `00baab88` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00baab8c"></a> `00baab8c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baab90"></a> `00baab90` | `50 ca 02 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00baab94"></a> `00baab94` | `88 22 40 f9` | ldr x8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baab98"></a> `00baab98` | `89 32 40 b9` | ldr w9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baab9c"></a> `00baab9c` | `0a 05 00 d1` | sub x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baaba0"></a> `00baaba0` | `8a 22 00 f9` | str x10,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baaba4"></a> `00baaba4` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaba8"></a> `00baaba8` | `89 32 00 b9` | str w9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baabac"></a> `00baabac` | `1f f1 1f 38` | sturb wzr,[x8, #-0x1] | `FALL_THROUGH`
<a id="insn-00baabb0"></a> `00baabb0` | `53 02 00 b4` | cbz x19,0x00baabf8 | `CONDITIONAL_JUMP`
<a id="insn-00baabb4"></a> `00baabb4` | `88 22 40 f9` | ldr x8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baabb8"></a> `00baabb8` | `89 4a 40 b9` | ldr w9,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00baabbc"></a> `00baabbc` | `09 01 09 4b` | sub w9,w8,w9 | `FALL_THROUGH`
<a id="insn-00baabc0"></a> `00baabc0` | `3f 01 13 eb` | cmp x9,x19 | `FALL_THROUGH`
<a id="insn-00baabc4"></a> `00baabc4` | `a2 00 00 54` | b.cs 0x00baabd8 | `CONDITIONAL_JUMP`
<a id="insn-00baabc8"></a> `00baabc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baabcc"></a> `00baabcc` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00baabd0"></a> `00baabd0` | `40 ca 02 94` | bl 0x00c5d4d0 | `UNCONDITIONAL_CALL`
<a id="insn-00baabd4"></a> `00baabd4` | `88 22 40 f9` | ldr x8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baabd8"></a> `00baabd8` | `89 32 40 b9` | ldr w9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baabdc"></a> `00baabdc` | `00 01 13 cb` | sub x0,x8,x19 | `FALL_THROUGH`
<a id="insn-00baabe0"></a> `00baabe0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baabe4"></a> `00baabe4` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00baabe8"></a> `00baabe8` | `28 01 13 0b` | add w8,w9,w19 | `FALL_THROUGH`
<a id="insn-00baabec"></a> `00baabec` | `80 22 00 f9` | str x0,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00baabf0"></a> `00baabf0` | `88 32 00 b9` | str w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00baabf4"></a> `00baabf4` | `cf b9 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00baabf8"></a> `00baabf8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baabfc"></a> `00baabfc` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-00baac00"></a> `00baac00` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baac04"></a> `00baac04` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baac08"></a> `00baac08` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00baac0c"></a> `00baac0c` | `5d ca 02 14` | b 0x00c5d580 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baaad0`](#insn-00baaad0) 範囲 `[['00baaad0', '00baaaf3']]`
  - `CONDITIONAL_JUMP` [`00baaaf0`](#insn-00baaaf0) → [`00baab78`](#insn-00baab78)
  - `FALL_THROUGH` [`00baaaf0`](#insn-00baaaf0) → [`00baaaf4`](#insn-00baaaf4)
- ブロック [`00baaaf4`](#insn-00baaaf4) 範囲 `[['00baaaf4', '00baaaff']]`
  - `CONDITIONAL_JUMP` [`00baaafc`](#insn-00baaafc) → [`00baab08`](#insn-00baab08)
  - `FALL_THROUGH` [`00baaafc`](#insn-00baaafc) → [`00baab00`](#insn-00baab00)
- ブロック [`00baab00`](#insn-00baab00) 範囲 `[['00baab00', '00baab07']]`
  - `FALL_THROUGH` [`00baab04`](#insn-00baab04) → [`00baab08`](#insn-00baab08)
- ブロック [`00baab08`](#insn-00baab08) 範囲 `[['00baab08', '00baab13']]`
  - `FALL_THROUGH` [`00baab10`](#insn-00baab10) → [`00baab14`](#insn-00baab14)
- ブロック [`00baab14`](#insn-00baab14) 範囲 `[['00baab14', '00baab1b']]`
  - `CONDITIONAL_JUMP` [`00baab18`](#insn-00baab18) → [`00baab78`](#insn-00baab78)
  - `FALL_THROUGH` [`00baab18`](#insn-00baab18) → [`00baab1c`](#insn-00baab1c)
- ブロック [`00baab1c`](#insn-00baab1c) 範囲 `[['00baab1c', '00baab2f']]`
  - `CONDITIONAL_JUMP` [`00baab2c`](#insn-00baab2c) → [`00baab44`](#insn-00baab44)
  - `FALL_THROUGH` [`00baab2c`](#insn-00baab2c) → [`00baab30`](#insn-00baab30)
- ブロック [`00baab30`](#insn-00baab30) 範囲 `[['00baab30', '00baab3b']]`
  - `FALL_THROUGH` [`00baab38`](#insn-00baab38) → [`00baab3c`](#insn-00baab3c)
- ブロック [`00baab3c`](#insn-00baab3c) 範囲 `[['00baab3c', '00baab43']]`
  - `FALL_THROUGH` [`00baab40`](#insn-00baab40) → [`00baab44`](#insn-00baab44)
- ブロック [`00baab44`](#insn-00baab44) 範囲 `[['00baab44', '00baab5f']]`
  - `CONDITIONAL_JUMP` [`00baab5c`](#insn-00baab5c) → [`00baab78`](#insn-00baab78)
  - `FALL_THROUGH` [`00baab5c`](#insn-00baab5c) → [`00baab60`](#insn-00baab60)
- ブロック [`00baab60`](#insn-00baab60) 範囲 `[['00baab60', '00baab63']]`
  - `FALL_THROUGH` [`00baab60`](#insn-00baab60) → [`00baab64`](#insn-00baab64)
- ブロック [`00baab64`](#insn-00baab64) 範囲 `[['00baab64', '00baab77']]`
  - `CONDITIONAL_JUMP` [`00baab74`](#insn-00baab74) → [`00baab64`](#insn-00baab64)
  - `FALL_THROUGH` [`00baab74`](#insn-00baab74) → [`00baab78`](#insn-00baab78)
- ブロック [`00baab78`](#insn-00baab78) 範囲 `[['00baab78', '00baab87']]`
  - `CONDITIONAL_JUMP` [`00baab84`](#insn-00baab84) → [`00baab98`](#insn-00baab98)
  - `FALL_THROUGH` [`00baab84`](#insn-00baab84) → [`00baab88`](#insn-00baab88)
- ブロック [`00baab88`](#insn-00baab88) 範囲 `[['00baab88', '00baab97']]`
  - `FALL_THROUGH` [`00baab94`](#insn-00baab94) → [`00baab98`](#insn-00baab98)
- ブロック [`00baab98`](#insn-00baab98) 範囲 `[['00baab98', '00baabb3']]`
  - `CONDITIONAL_JUMP` [`00baabb0`](#insn-00baabb0) → [`00baabf8`](#insn-00baabf8)
  - `FALL_THROUGH` [`00baabb0`](#insn-00baabb0) → [`00baabb4`](#insn-00baabb4)
- ブロック [`00baabb4`](#insn-00baabb4) 範囲 `[['00baabb4', '00baabc7']]`
  - `CONDITIONAL_JUMP` [`00baabc4`](#insn-00baabc4) → [`00baabd8`](#insn-00baabd8)
  - `FALL_THROUGH` [`00baabc4`](#insn-00baabc4) → [`00baabc8`](#insn-00baabc8)
- ブロック [`00baabc8`](#insn-00baabc8) 範囲 `[['00baabc8', '00baabd7']]`
  - `FALL_THROUGH` [`00baabd4`](#insn-00baabd4) → [`00baabd8`](#insn-00baabd8)
- ブロック [`00baabd8`](#insn-00baabd8) 範囲 `[['00baabd8', '00baabf7']]`
  - `FALL_THROUGH` [`00baabf4`](#insn-00baabf4) → [`00baabf8`](#insn-00baabf8)
- ブロック [`00baabf8`](#insn-00baabf8) 範囲 `[['00baabf8', '00baac0f']]`

## 命令位置別の参照

- [`00baaad0`](#insn-00baaad0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaad4`](#insn-00baaad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaad8`](#insn-00baaad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaaf0`](#insn-00baaaf0) → [`00baab78`](#insn-00baab78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaafc`](#insn-00baaafc) → [`00baab08`](#insn-00baab08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab18`](#insn-00baab18) → [`00baab78`](#insn-00baab78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab2c`](#insn-00baab2c) → [`00baab44`](#insn-00baab44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab38`](#insn-00baab38) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00baab5c`](#insn-00baab5c) → [`00baab78`](#insn-00baab78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab74`](#insn-00baab74) → [`00baab64`](#insn-00baab64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab84`](#insn-00baab84) → [`00baab98`](#insn-00baab98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab90`](#insn-00baab90) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00baabb0`](#insn-00baabb0) → [`00baabf8`](#insn-00baabf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabc4`](#insn-00baabc4) → [`00baabd8`](#insn-00baabd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabd0`](#insn-00baabd0) → [`00c5d4d0`](../00c5d/00c5d4d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d4d0` · 推定シンボル `None` · 推定型 `None`
- [`00baabf4`](#insn-00baabf4) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00baac00`](#insn-00baac00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac04`](#insn-00baac04) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac0c`](#insn-00baac0c) → [`00c5d580`](../00c5d/00c5d580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d580` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baaad0`](#insn-00baaad0)

~~~json
{
  "source": "00baaad0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaad4`](#insn-00baaad4)

~~~json
{
  "source": "00baaad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaad8`](#insn-00baaad8)

~~~json
{
  "source": "00baaad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaaf0`](#insn-00baaaf0)

~~~json
{
  "source": "00baaaf0",
  "target": "00baab78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaafc`](#insn-00baaafc)

~~~json
{
  "source": "00baaafc",
  "target": "00baab08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab18`](#insn-00baab18)

~~~json
{
  "source": "00baab18",
  "target": "00baab78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab2c`](#insn-00baab2c)

~~~json
{
  "source": "00baab2c",
  "target": "00baab44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab38`](#insn-00baab38)

~~~json
{
  "source": "00baab38",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baab5c`](#insn-00baab5c)

~~~json
{
  "source": "00baab5c",
  "target": "00baab78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab74`](#insn-00baab74)

~~~json
{
  "source": "00baab74",
  "target": "00baab64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab84`](#insn-00baab84)

~~~json
{
  "source": "00baab84",
  "target": "00baab98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab90`](#insn-00baab90)

~~~json
{
  "source": "00baab90",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baabb0`](#insn-00baabb0)

~~~json
{
  "source": "00baabb0",
  "target": "00baabf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabc4`](#insn-00baabc4)

~~~json
{
  "source": "00baabc4",
  "target": "00baabd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabd0`](#insn-00baabd0)

~~~json
{
  "source": "00baabd0",
  "target": "00c5d4d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baabf4`](#insn-00baabf4)

~~~json
{
  "source": "00baabf4",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baac00`](#insn-00baac00)

~~~json
{
  "source": "00baac00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac04`](#insn-00baac04)

~~~json
{
  "source": "00baac04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac0c`](#insn-00baac0c)

~~~json
{
  "source": "00baac0c",
  "target": "00c5d580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
