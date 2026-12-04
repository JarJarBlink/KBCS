# 00bfdcd4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfda50`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfda50.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-1cd5d7329027f0526c563a79eb0e4e7e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdcd4",
  "name": "FUN_00bfdcd4",
  "size": 260,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d72720ff35a2a3f7092201c7ae6361805d81a3de96976364abf95bc05fb39fd6",
  "source_text_sha256": "d72720ff35a2a3f7092201c7ae6361805d81a3de96976364abf95bc05fb39fd6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdcd4",
        "00bfddd7"
      ]
    ],
    "bytes_sha256": "73820a228880d6bd33f5218b8979abde045052af2fa69fb83e1b6209e4f8ab3b",
    "instruction_count": 65,
    "instruction_bytes": 260,
    "body_bytes": 260,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bfdccc](../00bfd/00bfdccc.md)

## 呼び出し先

- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1296 bytes

~~~c

long * FUN_00bfdcd4(long *param_1,undefined4 *param_2)

{
  long lVar1;
  long *plVar2;
  undefined4 uVar3;
  undefined1 auStack_38 [8];
  long local_30;
  char local_28 [4];
  uint local_24;
  
  local_24 = 0;
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_28,param_1,0);
  if (local_28[0] == '\0') {
    return param_1;
  }
  _ZNKSt6__ndk18ios_base6getlocEv(auStack_38,(long)param_1 + *(long *)(*param_1 + -0x18));
  plVar2 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                             (auStack_38,
                              PTR__ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE_00c9ce40
                             );
  lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
  (**(code **)(*plVar2 + 0x20))(plVar2,*(undefined8 *)(lVar1 + 0x28),0,lVar1,&local_24,&local_30);
  _ZNSt6__ndk16localeD1Ev(auStack_38);
  if (local_30 < -0x80000000) {
    uVar3 = 0x80000000;
  }
  else {
    if (local_30 < 0x80000000) {
      *param_2 = (int)local_30;
      goto LAB_00bfdda4;
    }
    uVar3 = 0x7fffffff;
  }
  local_24 = local_24 | 4;
  *param_2 = uVar3;
LAB_00bfdda4:
  lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
  _ZNSt6__ndk18ios_base5clearEj(lVar1,*(uint *)(lVar1 + 0x20) | local_24);
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdcd4"></a> `00bfdcd4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdcd8"></a> `00bfdcd8` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfdcdc"></a> `00bfdcdc` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdce0"></a> `00bfdce0` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfdce4"></a> `00bfdce4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfdce8"></a> `00bfdce8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfdcec"></a> `00bfdcec` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfdcf0"></a> `00bfdcf0` | `a0 23 00 d1` | sub x0,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdcf4"></a> `00bfdcf4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfdcf8"></a> `00bfdcf8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfdcfc"></a> `00bfdcfc` | `bf c3 1f b8` | stur wzr,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdd00"></a> `00bfdd00` | `00 75 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd04"></a> `00bfdd04` | `a8 83 5f 38` | ldurb w8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bfdd08"></a> `00bfdd08` | `c8 05 00 34` | cbz w8,0x00bfddc0 | `CONDITIONAL_JUMP`
<a id="insn-00bfdd0c"></a> `00bfdd0c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdd10"></a> `00bfdd10` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdd14"></a> `00bfdd14` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdd18"></a> `00bfdd18` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfdd1c"></a> `00bfdd1c` | `21 6e 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd20"></a> `00bfdd20` | `e1 04 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfdd24"></a> `00bfdd24` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdd28"></a> `00bfdd28` | `21 20 47 f9` | ldr x1,[x1, #0xe40] | `FALL_THROUGH`
<a id="insn-00bfdd2c"></a> `00bfdd2c` | `21 6e 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd30"></a> `00bfdd30` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdd34"></a> `00bfdd34` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bfdd38"></a> `00bfdd38` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdd3c"></a> `00bfdd3c` | `63 02 08 8b` | add x3,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfdd40"></a> `00bfdd40` | `28 11 40 f9` | ldr x8,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdd44"></a> `00bfdd44` | `61 14 40 f9` | ldr x1,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-00bfdd48"></a> `00bfdd48` | `a4 13 00 d1` | sub x4,x29,#0x4 | `FALL_THROUGH`
<a id="insn-00bfdd4c"></a> `00bfdd4c` | `e5 43 00 91` | add x5,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfdd50"></a> `00bfdd50` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bfdd54"></a> `00bfdd54` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfdd58"></a> `00bfdd58` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdd5c"></a> `00bfdd5c` | `19 6e 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd60"></a> `00bfdd60` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdd64"></a> `00bfdd64` | `09 00 b0 92` | mov x9,#-0x80000001 | `FALL_THROUGH`
<a id="insn-00bfdd68"></a> `00bfdd68` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfdd6c"></a> `00bfdd6c` | `8c 00 00 54` | b.gt 0x00bfdd7c | `CONDITIONAL_JUMP`
<a id="insn-00bfdd70"></a> `00bfdd70` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdd74"></a> `00bfdd74` | `09 00 b0 52` | mov w9,#0x80000000 | `FALL_THROUGH`
<a id="insn-00bfdd78"></a> `00bfdd78` | `06 00 00 14` | b 0x00bfdd90 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfdd7c"></a> `00bfdd7c` | `09 00 b0 52` | mov w9,#0x80000000 | `FALL_THROUGH`
<a id="insn-00bfdd80"></a> `00bfdd80` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfdd84"></a> `00bfdd84` | `eb 00 00 54` | b.lt 0x00bfdda0 | `CONDITIONAL_JUMP`
<a id="insn-00bfdd88"></a> `00bfdd88` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdd8c"></a> `00bfdd8c` | `09 00 b0 12` | mov w9,#0x7fffffff | `FALL_THROUGH`
<a id="insn-00bfdd90"></a> `00bfdd90` | `08 01 1e 32` | orr w8,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfdd94"></a> `00bfdd94` | `a8 c3 1f b8` | stur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdd98"></a> `00bfdd98` | `89 02 00 b9` | str w9,[x20] | `FALL_THROUGH`
<a id="insn-00bfdd9c"></a> `00bfdd9c` | `02 00 00 14` | b 0x00bfdda4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfdda0"></a> `00bfdda0` | `88 02 00 b9` | str w8,[x20] | `FALL_THROUGH`
<a id="insn-00bfdda4"></a> `00bfdda4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdda8"></a> `00bfdda8` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfddac"></a> `00bfddac` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfddb0"></a> `00bfddb0` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfddb4"></a> `00bfddb4` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfddb8"></a> `00bfddb8` | `21 01 08 2a` | orr w1,w9,w8 | `FALL_THROUGH`
<a id="insn-00bfddbc"></a> `00bfddbc` | `05 6e 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfddc0"></a> `00bfddc0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfddc4"></a> `00bfddc4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfddc8"></a> `00bfddc8` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfddcc"></a> `00bfddcc` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfddd0"></a> `00bfddd0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfddd4"></a> `00bfddd4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdcd4`](#insn-00bfdcd4) 範囲 `[['00bfdcd4', '00bfdd0b']]`
  - `CONDITIONAL_JUMP` [`00bfdd08`](#insn-00bfdd08) → [`00bfddc0`](#insn-00bfddc0)
  - `FALL_THROUGH` [`00bfdd08`](#insn-00bfdd08) → [`00bfdd0c`](#insn-00bfdd0c)
- ブロック [`00bfdd0c`](#insn-00bfdd0c) 範囲 `[['00bfdd0c', '00bfdd6f']]`
  - `CONDITIONAL_JUMP` [`00bfdd6c`](#insn-00bfdd6c) → [`00bfdd7c`](#insn-00bfdd7c)
  - `FALL_THROUGH` [`00bfdd6c`](#insn-00bfdd6c) → [`00bfdd70`](#insn-00bfdd70)
- ブロック [`00bfdd70`](#insn-00bfdd70) 範囲 `[['00bfdd70', '00bfdd7b']]`
  - `UNCONDITIONAL_JUMP` [`00bfdd78`](#insn-00bfdd78) → [`00bfdd90`](#insn-00bfdd90)
- ブロック [`00bfdd7c`](#insn-00bfdd7c) 範囲 `[['00bfdd7c', '00bfdd87']]`
  - `CONDITIONAL_JUMP` [`00bfdd84`](#insn-00bfdd84) → [`00bfdda0`](#insn-00bfdda0)
  - `FALL_THROUGH` [`00bfdd84`](#insn-00bfdd84) → [`00bfdd88`](#insn-00bfdd88)
- ブロック [`00bfdd88`](#insn-00bfdd88) 範囲 `[['00bfdd88', '00bfdd8f']]`
  - `FALL_THROUGH` [`00bfdd8c`](#insn-00bfdd8c) → [`00bfdd90`](#insn-00bfdd90)
- ブロック [`00bfdd90`](#insn-00bfdd90) 範囲 `[['00bfdd90', '00bfdd9f']]`
  - `UNCONDITIONAL_JUMP` [`00bfdd9c`](#insn-00bfdd9c) → [`00bfdda4`](#insn-00bfdda4)
- ブロック [`00bfdda0`](#insn-00bfdda0) 範囲 `[['00bfdda0', '00bfdda3']]`
  - `FALL_THROUGH` [`00bfdda0`](#insn-00bfdda0) → [`00bfdda4`](#insn-00bfdda4)
- ブロック [`00bfdda4`](#insn-00bfdda4) 範囲 `[['00bfdda4', '00bfddbf']]`
  - `FALL_THROUGH` [`00bfddbc`](#insn-00bfddbc) → [`00bfddc0`](#insn-00bfddc0)
- ブロック [`00bfddc0`](#insn-00bfddc0) 範囲 `[['00bfddc0', '00bfddd7']]`

## 命令位置別の参照

- [`00bfdcdc`](#insn-00bfdcdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdce0`](#insn-00bfdce0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdcfc`](#insn-00bfdcfc) → `Stack[-0x24]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd00`](#insn-00bfdd00) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd04`](#insn-00bfdd04) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd08`](#insn-00bfdd08) → [`00bfddc0`](#insn-00bfddc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd1c`](#insn-00bfdd1c) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd28`](#insn-00bfdd28) → `00c9ce40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdd28`](#insn-00bfdd28) → `01128eb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bfdd2c`](#insn-00bfdd2c) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd5c`](#insn-00bfdd5c) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd60`](#insn-00bfdd60) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd6c`](#insn-00bfdd6c) → [`00bfdd7c`](#insn-00bfdd7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd70`](#insn-00bfdd70) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd78`](#insn-00bfdd78) → [`00bfdd90`](#insn-00bfdd90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd84`](#insn-00bfdd84) → [`00bfdda0`](#insn-00bfdda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd88`](#insn-00bfdd88) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd94`](#insn-00bfdd94) → `Stack[-0x24]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd9c`](#insn-00bfdd9c) → [`00bfdda4`](#insn-00bfdda4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfddb0`](#insn-00bfddb0) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfddbc`](#insn-00bfddbc) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfddc4`](#insn-00bfddc4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfddc8`](#insn-00bfddc8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdcdc`](#insn-00bfdcdc)

~~~json
{
  "source": "00bfdcdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdce0`](#insn-00bfdce0)

~~~json
{
  "source": "00bfdce0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdcfc`](#insn-00bfdcfc)

~~~json
{
  "source": "00bfdcfc",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd00`](#insn-00bfdd00)

~~~json
{
  "source": "00bfdd00",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd04`](#insn-00bfdd04)

~~~json
{
  "source": "00bfdd04",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd08`](#insn-00bfdd08)

~~~json
{
  "source": "00bfdd08",
  "target": "00bfddc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd1c`](#insn-00bfdd1c)

~~~json
{
  "source": "00bfdd1c",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd28`](#insn-00bfdd28)

~~~json
{
  "source": "00bfdd28",
  "target": "00c9ce40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce40",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdd28`](#insn-00bfdd28)

~~~json
{
  "source": "00bfdd28",
  "target": "01128eb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128eb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfdd2c`](#insn-00bfdd2c)

~~~json
{
  "source": "00bfdd2c",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd5c`](#insn-00bfdd5c)

~~~json
{
  "source": "00bfdd5c",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd60`](#insn-00bfdd60)

~~~json
{
  "source": "00bfdd60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd6c`](#insn-00bfdd6c)

~~~json
{
  "source": "00bfdd6c",
  "target": "00bfdd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd70`](#insn-00bfdd70)

~~~json
{
  "source": "00bfdd70",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd78`](#insn-00bfdd78)

~~~json
{
  "source": "00bfdd78",
  "target": "00bfdd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd84`](#insn-00bfdd84)

~~~json
{
  "source": "00bfdd84",
  "target": "00bfdda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd88`](#insn-00bfdd88)

~~~json
{
  "source": "00bfdd88",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd94`](#insn-00bfdd94)

~~~json
{
  "source": "00bfdd94",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdd9c`](#insn-00bfdd9c)

~~~json
{
  "source": "00bfdd9c",
  "target": "00bfdda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfddb0`](#insn-00bfddb0)

~~~json
{
  "source": "00bfddb0",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfddbc`](#insn-00bfddbc)

~~~json
{
  "source": "00bfddbc",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfddc4`](#insn-00bfddc4)

~~~json
{
  "source": "00bfddc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfddc8`](#insn-00bfddc8)

~~~json
{
  "source": "00bfddc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
