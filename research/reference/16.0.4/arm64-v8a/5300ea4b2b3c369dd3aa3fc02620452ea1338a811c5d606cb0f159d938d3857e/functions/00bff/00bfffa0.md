# 00bfffa0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bffd1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffd1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-8e2518223a8b866fe087dc216188e263)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfffa0",
  "name": "_ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEx",
  "size": 300,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d15fb795008f34d90647b2d9d491b43e1bb9609b8da0abf559ba37a871cd9e73",
  "source_text_sha256": "d15fb795008f34d90647b2d9d491b43e1bb9609b8da0abf559ba37a871cd9e73",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfffa0",
        "00c000cb"
      ]
    ],
    "bytes_sha256": "d83be9ce4789b4e0e575ed22239a2d6d2e0ce2c4a43e58d854321fe1fb1eeddf",
    "instruction_count": 75,
    "instruction_bytes": 300,
    "body_bytes": 300,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59590](../00c59/00c59590.md)
- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c595d0](../00c59/00c595d0.md)
- [00c595e0](../00c59/00c595e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1629 bytes

~~~c

long * _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEx(long *param_1,undefined8 param_2)

{
  uint uVar1;
  long *plVar2;
  long *plVar3;
  long lVar4;
  undefined8 uVar5;
  char local_58 [16];
  undefined1 auStack_48 [8];
  
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryC1ERS3_(local_58,param_1);
  if (local_58[0] != '\0') {
    _ZNKSt6__ndk18ios_base6getlocEv(auStack_48,(long)param_1 + *(long *)(*param_1 + -0x18));
    plVar2 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                               (auStack_48,
                                PTR__ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE_00c9cb68
                               );
    _ZNSt6__ndk16localeD1Ev(auStack_48);
    lVar4 = (long)param_1 + *(long *)(*param_1 + -0x18);
    uVar1 = *(uint *)(lVar4 + 0x90);
    uVar5 = *(undefined8 *)(lVar4 + 0x28);
    if (uVar1 == 0xffffffff) {
      _ZNKSt6__ndk18ios_base6getlocEv(auStack_48,lVar4);
      plVar3 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                                 (auStack_48,PTR__ZNSt6__ndk15ctypeIcE2idE_00c9bf60);
      uVar1 = (**(code **)(*plVar3 + 0x38))(plVar3,0x20);
      _ZNSt6__ndk16localeD1Ev(auStack_48);
      uVar1 = uVar1 & 0xff;
      *(uint *)(lVar4 + 0x90) = uVar1;
    }
    lVar4 = (**(code **)(*plVar2 + 0x28))(plVar2,uVar5,lVar4,uVar1,param_2);
    if (lVar4 == 0) {
      lVar4 = (long)param_1 + *(long *)(*param_1 + -0x18);
      _ZNSt6__ndk18ios_base5clearEj(lVar4,*(uint *)(lVar4 + 0x20) | 5);
    }
  }
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryD2Ev(local_58);
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfffa0"></a> `00bfffa0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfffa4"></a> `00bfffa4` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfffa8"></a> `00bfffa8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfffac"></a> `00bfffac` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfffb0"></a> `00bfffb0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfffb4"></a> `00bfffb4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfffb8"></a> `00bfffb8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfffbc"></a> `00bfffbc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfffc0"></a> `00bfffc0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfffc4"></a> `00bfffc4` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfffc8"></a> `00bfffc8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfffcc"></a> `00bfffcc` | `71 65 01 94` | bl 0x00c59590 | `UNCONDITIONAL_CALL`
<a id="insn-00bfffd0"></a> `00bfffd0` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfffd4"></a> `00bfffd4` | `88 06 00 34` | cbz w8,0x00c000a4 | `CONDITIONAL_JUMP`
<a id="insn-00bfffd8"></a> `00bfffd8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfffdc"></a> `00bfffdc` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfffe0"></a> `00bfffe0` | `a8 23 00 d1` | sub x8,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00bfffe4"></a> `00bfffe4` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfffe8"></a> `00bfffe8` | `6e 65 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfffec"></a> `00bfffec` | `e1 04 00 b0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bffff0"></a> `00bffff0` | `a0 23 00 d1` | sub x0,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00bffff4"></a> `00bffff4` | `21 b4 45 f9` | ldr x1,[x1, #0xb68] | `FALL_THROUGH`
<a id="insn-00bffff8"></a> `00bffff8` | `6e 65 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffffc"></a> `00bffffc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00c00000"></a> `00c00000` | `a0 23 00 d1` | sub x0,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00c00004"></a> `00c00004` | `6f 65 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00c00008"></a> `00c00008` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0000c"></a> `00c0000c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00c00010"></a> `00c00010` | `62 02 08 8b` | add x2,x19,x8 | `FALL_THROUGH`
<a id="insn-00c00014"></a> `00c00014` | `43 90 40 b9` | ldr w3,[x2, #0x90] | `FALL_THROUGH`
<a id="insn-00c00018"></a> `00c00018` | `56 14 40 f9` | ldr x22,[x2, #0x28] | `FALL_THROUGH`
<a id="insn-00c0001c"></a> `00c0001c` | `7f 04 00 31` | cmn w3,#0x1 | `FALL_THROUGH`
<a id="insn-00c00020"></a> `00c00020` | `61 02 00 54` | b.ne 0x00c0006c | `CONDITIONAL_JUMP`
<a id="insn-00c00024"></a> `00c00024` | `a8 23 00 d1` | sub x8,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00c00028"></a> `00c00028` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00c0002c"></a> `00c0002c` | `f8 03 02 aa` | mov x24,x2 | `FALL_THROUGH`
<a id="insn-00c00030"></a> `00c00030` | `5c 65 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c00034"></a> `00c00034` | `c1 04 00 f0` | adrp x1,0xc9b000 | `FALL_THROUGH`
<a id="insn-00c00038"></a> `00c00038` | `a0 23 00 d1` | sub x0,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00c0003c"></a> `00c0003c` | `21 b0 47 f9` | ldr x1,[x1, #0xf60] | `FALL_THROUGH`
<a id="insn-00c00040"></a> `00c00040` | `5c 65 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00c00044"></a> `00c00044` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c00048"></a> `00c00048` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00c0004c"></a> `00c0004c` | `01 04 80 52` | mov w1,#0x20 | `FALL_THROUGH`
<a id="insn-00c00050"></a> `00c00050` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c00054"></a> `00c00054` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00c00058"></a> `00c00058` | `a0 23 00 d1` | sub x0,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00c0005c"></a> `00c0005c` | `59 65 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00c00060"></a> `00c00060` | `e3 1e 00 12` | and w3,w23,#0xff | `FALL_THROUGH`
<a id="insn-00c00064"></a> `00c00064` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00c00068"></a> `00c00068` | `03 93 00 b9` | str w3,[x24, #0x90] | `FALL_THROUGH`
<a id="insn-00c0006c"></a> `00c0006c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c00070"></a> `00c00070` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00c00074"></a> `00c00074` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c00078"></a> `00c00078` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00c0007c"></a> `00c0007c` | `e4 03 14 aa` | mov x4,x20 | `FALL_THROUGH`
<a id="insn-00c00080"></a> `00c00080` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c00084"></a> `00c00084` | `00 01 00 b5` | cbnz x0,0x00c000a4 | `CONDITIONAL_JUMP`
<a id="insn-00c00088"></a> `00c00088` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0008c"></a> `00c0008c` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00c00090"></a> `00c00090` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00c00094"></a> `00c00094` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00c00098"></a> `00c00098` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00c0009c"></a> `00c0009c` | `01 01 09 2a` | orr w1,w8,w9 | `FALL_THROUGH`
<a id="insn-00c000a0"></a> `00c000a0` | `4c 65 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c000a4"></a> `00c000a4` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00c000a8"></a> `00c000a8` | `4e 65 01 94` | bl 0x00c595e0 | `UNCONDITIONAL_CALL`
<a id="insn-00c000ac"></a> `00c000ac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c000b0"></a> `00c000b0` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c000b4"></a> `00c000b4` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c000b8"></a> `00c000b8` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c000bc"></a> `00c000bc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c000c0"></a> `00c000c0` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00c000c4"></a> `00c000c4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c000c8"></a> `00c000c8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfffa0`](#insn-00bfffa0) 範囲 `[['00bfffa0', '00bfffd7']]`
  - `CONDITIONAL_JUMP` [`00bfffd4`](#insn-00bfffd4) → [`00c000a4`](#insn-00c000a4)
  - `FALL_THROUGH` [`00bfffd4`](#insn-00bfffd4) → [`00bfffd8`](#insn-00bfffd8)
- ブロック [`00bfffd8`](#insn-00bfffd8) 範囲 `[['00bfffd8', '00c00023']]`
  - `CONDITIONAL_JUMP` [`00c00020`](#insn-00c00020) → [`00c0006c`](#insn-00c0006c)
  - `FALL_THROUGH` [`00c00020`](#insn-00c00020) → [`00c00024`](#insn-00c00024)
- ブロック [`00c00024`](#insn-00c00024) 範囲 `[['00c00024', '00c0006b']]`
  - `FALL_THROUGH` [`00c00068`](#insn-00c00068) → [`00c0006c`](#insn-00c0006c)
- ブロック [`00c0006c`](#insn-00c0006c) 範囲 `[['00c0006c', '00c00087']]`
  - `CONDITIONAL_JUMP` [`00c00084`](#insn-00c00084) → [`00c000a4`](#insn-00c000a4)
  - `FALL_THROUGH` [`00c00084`](#insn-00c00084) → [`00c00088`](#insn-00c00088)
- ブロック [`00c00088`](#insn-00c00088) 範囲 `[['00c00088', '00c000a3']]`
  - `FALL_THROUGH` [`00c000a0`](#insn-00c000a0) → [`00c000a4`](#insn-00c000a4)
- ブロック [`00c000a4`](#insn-00c000a4) 範囲 `[['00c000a4', '00c000cb']]`

## 命令位置別の参照

- [`00bfffa8`](#insn-00bfffa8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffac`](#insn-00bfffac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffb0`](#insn-00bfffb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffb4`](#insn-00bfffb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffcc`](#insn-00bfffcc) → [`00c59590`](../00c59/00c59590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59590` · 推定シンボル `None` · 推定型 `None`
- [`00bfffd0`](#insn-00bfffd0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffd4`](#insn-00bfffd4) → [`00c000a4`](#insn-00c000a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfffe8`](#insn-00bfffe8) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bffff4`](#insn-00bffff4) → `00c9cb68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffff4`](#insn-00bffff4) → `01128ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bffff8`](#insn-00bffff8) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00c00004`](#insn-00c00004) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00c00020`](#insn-00c00020) → [`00c0006c`](#insn-00c0006c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c00030`](#insn-00c00030) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00c0003c`](#insn-00c0003c) → `00c9bf60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0003c`](#insn-00c0003c) → `01129158`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIcE2idE` · 推定型 `undefined8`
- [`00c00040`](#insn-00c00040) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00c0005c`](#insn-00c0005c) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00c00084`](#insn-00c00084) → [`00c000a4`](#insn-00c000a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c000a0`](#insn-00c000a0) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00c000a8`](#insn-00c000a8) → [`00c595e0`](../00c59/00c595e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595e0` · 推定シンボル `None` · 推定型 `None`
- [`00c000b0`](#insn-00c000b0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c000b4`](#insn-00c000b4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c000b8`](#insn-00c000b8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c000bc`](#insn-00c000bc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfffa8`](#insn-00bfffa8)

~~~json
{
  "source": "00bfffa8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffac`](#insn-00bfffac)

~~~json
{
  "source": "00bfffac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffb0`](#insn-00bfffb0)

~~~json
{
  "source": "00bfffb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffb4`](#insn-00bfffb4)

~~~json
{
  "source": "00bfffb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffcc`](#insn-00bfffcc)

~~~json
{
  "source": "00bfffcc",
  "target": "00c59590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfffd0`](#insn-00bfffd0)

~~~json
{
  "source": "00bfffd0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffd4`](#insn-00bfffd4)

~~~json
{
  "source": "00bfffd4",
  "target": "00c000a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfffe8`](#insn-00bfffe8)

~~~json
{
  "source": "00bfffe8",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffff4`](#insn-00bffff4)

~~~json
{
  "source": "00bffff4",
  "target": "00c9cb68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cb68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffff4`](#insn-00bffff4)

~~~json
{
  "source": "00bffff4",
  "target": "01128ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffff8`](#insn-00bffff8)

~~~json
{
  "source": "00bffff8",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c00004`](#insn-00c00004)

~~~json
{
  "source": "00c00004",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c00020`](#insn-00c00020)

~~~json
{
  "source": "00c00020",
  "target": "00c0006c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c00030`](#insn-00c00030)

~~~json
{
  "source": "00c00030",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0003c`](#insn-00c0003c)

~~~json
{
  "source": "00c0003c",
  "target": "00c9bf60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bf60",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0003c`](#insn-00c0003c)

~~~json
{
  "source": "00c0003c",
  "target": "01129158",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129158",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c00040`](#insn-00c00040)

~~~json
{
  "source": "00c00040",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0005c`](#insn-00c0005c)

~~~json
{
  "source": "00c0005c",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c00084`](#insn-00c00084)

~~~json
{
  "source": "00c00084",
  "target": "00c000a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c000a0`](#insn-00c000a0)

~~~json
{
  "source": "00c000a0",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c000a8`](#insn-00c000a8)

~~~json
{
  "source": "00c000a8",
  "target": "00c595e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c000b0`](#insn-00c000b0)

~~~json
{
  "source": "00c000b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c000b4`](#insn-00c000b4)

~~~json
{
  "source": "00c000b4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c000b8`](#insn-00c000b8)

~~~json
{
  "source": "00c000b8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c000bc`](#insn-00c000bc)

~~~json
{
  "source": "00c000bc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
