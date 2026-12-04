# 009aefec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `009aec84`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009aec84.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0029.md#compare-c6d4df103e0d8796d1edf845a21c2984)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009aefec",
  "name": "FUN_009aefec",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f2b5a72111a5e3f89910de8ae14b548452dba6cc851210c5ccd00d6492a1dd17",
  "source_text_sha256": "f2b5a72111a5e3f89910de8ae14b548452dba6cc851210c5ccd00d6492a1dd17",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009aefec",
        "009af0fb"
      ],
      [
        "009af120",
        "009af123"
      ]
    ],
    "bytes_sha256": "6d4ca9d62c9b7d5b3212147526ccb8ea3f7d1e2119521de4c21e8e605d1125a7",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [0061344c](../00613/0061344c.md)
- [00614064](../00614/00614064.md)
- [007e01e4](../007e0/007e01e4.md)

## 呼び出し先

- [009ac088](../009ac/009ac088.md)
- [009b6ffc](../009b6/009b6ffc.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1484 bytes

~~~c

undefined8 FUN_009aefec(long *param_1,int param_2)

{
  long *plVar1;
  undefined8 *puVar2;
  long *plVar3;
  long lVar4;
  int iVar5;
  long lVar6;
  undefined8 uVar7;
  long lVar8;
  long lVar9;
  undefined8 *puVar10;
  
  lVar4 = tpidr_el0;
  lVar8 = *(long *)(lVar4 + 0x28);
  puVar10 = (undefined8 *)*param_1;
  puVar2 = (undefined8 *)param_1[1];
  if (puVar10 != puVar2) {
    lVar9 = 0;
    do {
      plVar1 = (long *)*puVar10;
      plVar3 = (long *)puVar10[1];
      if (plVar3 != (long *)0x0) {
        FUN_00c54ff0(1,plVar3 + 1);
      }
      iVar5 = FUN_009b6ffc(plVar1);
      if (iVar5 == param_2) {
        lVar9 = *plVar1;
      }
      if ((plVar3 != (long *)0x0) &&
         (lVar6 = FUN_00c55020(0xffffffffffffffff,plVar3 + 1), lVar6 == 0)) {
        (**(code **)(*plVar3 + 0x10))(plVar3);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
      }
    } while ((iVar5 != param_2) && (puVar10 = puVar10 + 2, puVar10 != puVar2));
    if (lVar9 != 0) {
                    /* catch() { ... } // from try @ 009af140 with catch @ 009af0a4 */
      if (*(long *)(lVar4 + 0x28) == lVar8) {
        uVar7 = FUN_009ac088(lVar9);
        return uVar7;
      }
      goto LAB_009af120;
    }
  }
  if (*(long *)(lVar4 + 0x28) == lVar8) {
                    /* try { // try from 009af0f4 to 00aaf10b has its CatchHandler @ 009af1ac */
    return 0;
  }
LAB_009af120:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009aefec"></a> `009aefec` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-009aeff0"></a> `009aeff0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009aeff4"></a> `009aeff4` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009aeff8"></a> `009aeff8` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009aeffc"></a> `009aeffc` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009af000"></a> `009af000` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009af004"></a> `009af004` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-009af008"></a> `009af008` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009af00c"></a> `009af00c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-009af010"></a> `009af010` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009af014"></a> `009af014` | `19 68 40 a9` | ldp x25,x26,[x0] | `FALL_THROUGH`
<a id="insn-009af018"></a> `009af018` | `3f 03 1a eb` | cmp x25,x26 | `FALL_THROUGH`
<a id="insn-009af01c"></a> `009af01c` | `80 05 00 54` | b.eq 0x009af0cc | `CONDITIONAL_JUMP`
<a id="insn-009af020"></a> `009af020` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-009af024"></a> `009af024` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-009af028"></a> `009af028` | `37 57 40 a9` | ldp x23,x21,[x25] | `FALL_THROUGH`
<a id="insn-009af02c"></a> `009af02c` | `f7 d7 00 a9` | stp x23,x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-009af030"></a> `009af030` | `95 00 00 b4` | cbz x21,0x009af040 | `CONDITIONAL_JUMP`
<a id="insn-009af034"></a> `009af034` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009af038"></a> `009af038` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-009af03c"></a> `009af03c` | `ed 97 0a 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-009af040"></a> `009af040` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-009af044"></a> `009af044` | `ee 1f 00 94` | bl 0x009b6ffc | `UNCONDITIONAL_CALL`
<a id="insn-009af048"></a> `009af048` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-009af04c"></a> `009af04c` | `1f 00 13 6b` | cmp w0,w19 | `FALL_THROUGH`
<a id="insn-009af050"></a> `009af050` | `41 00 00 54` | b.ne 0x009af058 | `CONDITIONAL_JUMP`
<a id="insn-009af054"></a> `009af054` | `f4 02 40 f9` | ldr x20,[x23] | `FALL_THROUGH`
<a id="insn-009af058"></a> `009af058` | `75 01 00 b4` | cbz x21,0x009af084 | `CONDITIONAL_JUMP`
<a id="insn-009af05c"></a> `009af05c` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009af060"></a> `009af060` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009af064"></a> `009af064` | `ef 97 0a 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-009af068"></a> `009af068` | `e0 00 00 b5` | cbnz x0,0x009af084 | `CONDITIONAL_JUMP`
<a id="insn-009af06c"></a> `009af06c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-009af070"></a> `009af070` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009af074"></a> `009af074` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009af078"></a> `009af078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009af07c"></a> `009af07c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009af080"></a> `009af080` | `4c a8 0a 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-009af084"></a> `009af084` | `df 02 13 6b` | cmp w22,w19 | `FALL_THROUGH`
<a id="insn-009af088"></a> `009af088` | `80 00 00 54` | b.eq 0x009af098 | `CONDITIONAL_JUMP`
<a id="insn-009af08c"></a> `009af08c` | `39 43 00 91` | add x25,x25,#0x10 | `FALL_THROUGH`
<a id="insn-009af090"></a> `009af090` | `3f 03 1a eb` | cmp x25,x26 | `FALL_THROUGH`
<a id="insn-009af094"></a> `009af094` | `a1 fc ff 54` | b.ne 0x009af028 | `CONDITIONAL_JUMP`
<a id="insn-009af098"></a> `009af098` | `b4 01 00 b4` | cbz x20,0x009af0cc | `CONDITIONAL_JUMP`
<a id="insn-009af09c"></a> `009af09c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-009af0a0"></a> `009af0a0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009af0a4"></a> `009af0a4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009af0a8"></a> `009af0a8` | `c1 03 00 54` | b.ne 0x009af120 | `CONDITIONAL_JUMP`
<a id="insn-009af0ac"></a> `009af0ac` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009af0b0"></a> `009af0b0` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009af0b4"></a> `009af0b4` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009af0b8"></a> `009af0b8` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009af0bc"></a> `009af0bc` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009af0c0"></a> `009af0c0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009af0c4"></a> `009af0c4` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-009af0c8"></a> `009af0c8` | `f0 f3 ff 17` | b 0x009ac088 | `CALL_TERMINATOR`
<a id="insn-009af0cc"></a> `009af0cc` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-009af0d0"></a> `009af0d0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009af0d4"></a> `009af0d4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009af0d8"></a> `009af0d8` | `41 02 00 54` | b.ne 0x009af120 | `CONDITIONAL_JUMP`
<a id="insn-009af0dc"></a> `009af0dc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009af0e0"></a> `009af0e0` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009af0e4"></a> `009af0e4` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009af0e8"></a> `009af0e8` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-009af0ec"></a> `009af0ec` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-009af0f0"></a> `009af0f0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-009af0f4"></a> `009af0f4` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-009af0f8"></a> `009af0f8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009af120"></a> `009af120` | `3c a8 0a 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009aefec`](#insn-009aefec) 範囲 `[['009aefec', '009af01f']]`
  - `CONDITIONAL_JUMP` [`009af01c`](#insn-009af01c) → [`009af0cc`](#insn-009af0cc)
  - `FALL_THROUGH` [`009af01c`](#insn-009af01c) → [`009af020`](#insn-009af020)
- ブロック [`009af020`](#insn-009af020) 範囲 `[['009af020', '009af027']]`
  - `FALL_THROUGH` [`009af024`](#insn-009af024) → [`009af028`](#insn-009af028)
- ブロック [`009af028`](#insn-009af028) 範囲 `[['009af028', '009af033']]`
  - `CONDITIONAL_JUMP` [`009af030`](#insn-009af030) → [`009af040`](#insn-009af040)
  - `FALL_THROUGH` [`009af030`](#insn-009af030) → [`009af034`](#insn-009af034)
- ブロック [`009af034`](#insn-009af034) 範囲 `[['009af034', '009af03f']]`
  - `FALL_THROUGH` [`009af03c`](#insn-009af03c) → [`009af040`](#insn-009af040)
- ブロック [`009af040`](#insn-009af040) 範囲 `[['009af040', '009af053']]`
  - `CONDITIONAL_JUMP` [`009af050`](#insn-009af050) → [`009af058`](#insn-009af058)
  - `FALL_THROUGH` [`009af050`](#insn-009af050) → [`009af054`](#insn-009af054)
- ブロック [`009af054`](#insn-009af054) 範囲 `[['009af054', '009af057']]`
  - `FALL_THROUGH` [`009af054`](#insn-009af054) → [`009af058`](#insn-009af058)
- ブロック [`009af058`](#insn-009af058) 範囲 `[['009af058', '009af05b']]`
  - `CONDITIONAL_JUMP` [`009af058`](#insn-009af058) → [`009af084`](#insn-009af084)
  - `FALL_THROUGH` [`009af058`](#insn-009af058) → [`009af05c`](#insn-009af05c)
- ブロック [`009af05c`](#insn-009af05c) 範囲 `[['009af05c', '009af06b']]`
  - `CONDITIONAL_JUMP` [`009af068`](#insn-009af068) → [`009af084`](#insn-009af084)
  - `FALL_THROUGH` [`009af068`](#insn-009af068) → [`009af06c`](#insn-009af06c)
- ブロック [`009af06c`](#insn-009af06c) 範囲 `[['009af06c', '009af083']]`
  - `FALL_THROUGH` [`009af080`](#insn-009af080) → [`009af084`](#insn-009af084)
- ブロック [`009af084`](#insn-009af084) 範囲 `[['009af084', '009af08b']]`
  - `CONDITIONAL_JUMP` [`009af088`](#insn-009af088) → [`009af098`](#insn-009af098)
  - `FALL_THROUGH` [`009af088`](#insn-009af088) → [`009af08c`](#insn-009af08c)
- ブロック [`009af08c`](#insn-009af08c) 範囲 `[['009af08c', '009af097']]`
  - `CONDITIONAL_JUMP` [`009af094`](#insn-009af094) → [`009af028`](#insn-009af028)
  - `FALL_THROUGH` [`009af094`](#insn-009af094) → [`009af098`](#insn-009af098)
- ブロック [`009af098`](#insn-009af098) 範囲 `[['009af098', '009af09b']]`
  - `CONDITIONAL_JUMP` [`009af098`](#insn-009af098) → [`009af0cc`](#insn-009af0cc)
  - `FALL_THROUGH` [`009af098`](#insn-009af098) → [`009af09c`](#insn-009af09c)
- ブロック [`009af09c`](#insn-009af09c) 範囲 `[['009af09c', '009af0a3']]`
  - `FALL_THROUGH` [`009af0a0`](#insn-009af0a0) → [`009af0a4`](#insn-009af0a4)
- ブロック [`009af0a4`](#insn-009af0a4) 範囲 `[['009af0a4', '009af0ab']]`
  - `CONDITIONAL_JUMP` [`009af0a8`](#insn-009af0a8) → [`009af120`](#insn-009af120)
  - `FALL_THROUGH` [`009af0a8`](#insn-009af0a8) → [`009af0ac`](#insn-009af0ac)
- ブロック [`009af0ac`](#insn-009af0ac) 範囲 `[['009af0ac', '009af0cb']]`
- ブロック [`009af0cc`](#insn-009af0cc) 範囲 `[['009af0cc', '009af0db']]`
  - `CONDITIONAL_JUMP` [`009af0d8`](#insn-009af0d8) → [`009af120`](#insn-009af120)
  - `FALL_THROUGH` [`009af0d8`](#insn-009af0d8) → [`009af0dc`](#insn-009af0dc)
- ブロック [`009af0dc`](#insn-009af0dc) 範囲 `[['009af0dc', '009af0f3']]`
  - `FALL_THROUGH` [`009af0f0`](#insn-009af0f0) → [`009af0f4`](#insn-009af0f4)
- ブロック [`009af0f4`](#insn-009af0f4) 範囲 `[['009af0f4', '009af0fb']]`
- ブロック [`009af120`](#insn-009af120) 範囲 `[['009af120', '009af123']]`

## 命令位置別の参照

- [`009aeff0`](#insn-009aeff0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009aeff4`](#insn-009aeff4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009aeff8`](#insn-009aeff8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009aeffc`](#insn-009aeffc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af000`](#insn-009af000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af010`](#insn-009af010) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af01c`](#insn-009af01c) → [`009af0cc`](#insn-009af0cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af02c`](#insn-009af02c) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af030`](#insn-009af030) → [`009af040`](#insn-009af040) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af03c`](#insn-009af03c) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`009af044`](#insn-009af044) → [`009b6ffc`](../009b6/009b6ffc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b6ffc` · 推定シンボル `None` · 推定型 `None`
- [`009af050`](#insn-009af050) → [`009af058`](#insn-009af058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af058`](#insn-009af058) → [`009af084`](#insn-009af084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af064`](#insn-009af064) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`009af068`](#insn-009af068) → [`009af084`](#insn-009af084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af080`](#insn-009af080) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`009af088`](#insn-009af088) → [`009af098`](#insn-009af098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af094`](#insn-009af094) → [`009af028`](#insn-009af028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af098`](#insn-009af098) → [`009af0cc`](#insn-009af0cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0a0`](#insn-009af0a0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0a8`](#insn-009af0a8) → [`009af120`](#insn-009af120) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0b0`](#insn-009af0b0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0b4`](#insn-009af0b4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0b8`](#insn-009af0b8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0bc`](#insn-009af0bc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0c0`](#insn-009af0c0) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0c8`](#insn-009af0c8) → [`009ac088`](../009ac/009ac088.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ac088` · 推定シンボル `None` · 推定型 `None`
- [`009af0d0`](#insn-009af0d0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0d8`](#insn-009af0d8) → [`009af120`](#insn-009af120) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0e0`](#insn-009af0e0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0e4`](#insn-009af0e4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0e8`](#insn-009af0e8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0ec`](#insn-009af0ec) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af0f0`](#insn-009af0f0) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009af120`](#insn-009af120) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009aeff0`](#insn-009aeff0)

~~~json
{
  "source": "009aeff0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009aeff4`](#insn-009aeff4)

~~~json
{
  "source": "009aeff4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009aeff8`](#insn-009aeff8)

~~~json
{
  "source": "009aeff8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009aeffc`](#insn-009aeffc)

~~~json
{
  "source": "009aeffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af000`](#insn-009af000)

~~~json
{
  "source": "009af000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af010`](#insn-009af010)

~~~json
{
  "source": "009af010",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af01c`](#insn-009af01c)

~~~json
{
  "source": "009af01c",
  "target": "009af0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af02c`](#insn-009af02c)

~~~json
{
  "source": "009af02c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af030`](#insn-009af030)

~~~json
{
  "source": "009af030",
  "target": "009af040",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af03c`](#insn-009af03c)

~~~json
{
  "source": "009af03c",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009af044`](#insn-009af044)

~~~json
{
  "source": "009af044",
  "target": "009b6ffc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009af050`](#insn-009af050)

~~~json
{
  "source": "009af050",
  "target": "009af058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af058`](#insn-009af058)

~~~json
{
  "source": "009af058",
  "target": "009af084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af064`](#insn-009af064)

~~~json
{
  "source": "009af064",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009af068`](#insn-009af068)

~~~json
{
  "source": "009af068",
  "target": "009af084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af080`](#insn-009af080)

~~~json
{
  "source": "009af080",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009af088`](#insn-009af088)

~~~json
{
  "source": "009af088",
  "target": "009af098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af094`](#insn-009af094)

~~~json
{
  "source": "009af094",
  "target": "009af028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af098`](#insn-009af098)

~~~json
{
  "source": "009af098",
  "target": "009af0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0a0`](#insn-009af0a0)

~~~json
{
  "source": "009af0a0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0a8`](#insn-009af0a8)

~~~json
{
  "source": "009af0a8",
  "target": "009af120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0b0`](#insn-009af0b0)

~~~json
{
  "source": "009af0b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0b4`](#insn-009af0b4)

~~~json
{
  "source": "009af0b4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0b8`](#insn-009af0b8)

~~~json
{
  "source": "009af0b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0bc`](#insn-009af0bc)

~~~json
{
  "source": "009af0bc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0c0`](#insn-009af0c0)

~~~json
{
  "source": "009af0c0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0c8`](#insn-009af0c8)

~~~json
{
  "source": "009af0c8",
  "target": "009ac088",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009af0d0`](#insn-009af0d0)

~~~json
{
  "source": "009af0d0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0d8`](#insn-009af0d8)

~~~json
{
  "source": "009af0d8",
  "target": "009af120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0e0`](#insn-009af0e0)

~~~json
{
  "source": "009af0e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0e4`](#insn-009af0e4)

~~~json
{
  "source": "009af0e4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0e8`](#insn-009af0e8)

~~~json
{
  "source": "009af0e8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0ec`](#insn-009af0ec)

~~~json
{
  "source": "009af0ec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af0f0`](#insn-009af0f0)

~~~json
{
  "source": "009af0f0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009af120`](#insn-009af120)

~~~json
{
  "source": "009af120",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
