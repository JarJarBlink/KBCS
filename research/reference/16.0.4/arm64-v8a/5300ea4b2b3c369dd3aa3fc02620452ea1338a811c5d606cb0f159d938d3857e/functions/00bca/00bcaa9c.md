# 00bcaa9c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bca818`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca818.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-ffa3ac655c5415ebc5a36c44d9272721)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcaa9c",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S9_EEEEENSI_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_",
  "size": 240,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "94581e1540f46c327655d596cbe3be4c0747107365605dfb857689accc910858",
  "source_text_sha256": "94581e1540f46c327655d596cbe3be4c0747107365605dfb857689accc910858",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcaa9c",
        "00bcab8b"
      ]
    ],
    "bytes_sha256": "6d57c2c3a7c7fef992a5249bda6c603349be6ffa6af36b0755472255d02908c2",
    "instruction_count": 60,
    "instruction_bytes": 240,
    "body_bytes": 240,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ec90](../00c5e/00c5ec90.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bb70](../00c5b/00c5bb70.md)
- [00c5c910](../00c5c/00c5c910.md)
- [00c5ec80](../00c5e/00c5ec80.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1965 bytes

~~~c

undefined8 *
_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S9_EEEEENSI_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
          (long *param_1,undefined8 param_2,undefined8 *param_3)

{
  long lVar1;
  undefined8 *puVar2;
  undefined8 uVar3;
  undefined8 *puVar4;
  undefined8 *puVar5;
  undefined8 uVar6;
  undefined8 local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  puVar2 = (undefined8 *)
           _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISL_EERKT_
                     (param_1,&local_50,param_2);
  puVar5 = (undefined8 *)*puVar2;
  if (puVar5 == (undefined8 *)0x0) {
    puVar5 = (undefined8 *)_Znwm(0x50);
    uVar6 = *param_3;
    uVar3 = param_3[2];
    puVar5[5] = param_3[1];
    puVar5[4] = uVar6;
    puVar5[6] = uVar3;
    *param_3 = 0;
    param_3[1] = 0;
    param_3[2] = 0;
    *(undefined4 *)(puVar5 + 7) = 0;
    _ZN8firebase7VariantaSEOS0_(puVar5 + 7,param_3 + 3);
    *puVar5 = 0;
    puVar5[1] = 0;
    puVar5[2] = local_50;
    *puVar2 = puVar5;
    puVar4 = puVar5;
    if (*(long *)*param_1 != 0) {
      *param_1 = *(long *)*param_1;
      puVar4 = (undefined8 *)*puVar2;
    }
    puVar2 = (undefined8 *)
             _ZNSt6__ndk127__tree_balance_after_insertIPNS_16__tree_node_baseIPvEEEEvT_S5_
                       (param_1[1],puVar4);
    uVar3 = 1;
    param_1[2] = param_1[2] + 1;
  }
  else {
    uVar3 = 0;
  }
  if (*(long *)(lVar1 + 0x28) != local_48) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail(puVar2,uVar3);
  }
  return puVar5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcaa9c"></a> `00bcaa9c` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bcaaa0"></a> `00bcaaa0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcaaa4"></a> `00bcaaa4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcaaa8"></a> `00bcaaa8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcaaac"></a> `00bcaaac` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcaab0"></a> `00bcaab0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bcaab4"></a> `00bcaab4` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcaab8"></a> `00bcaab8` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcaabc"></a> `00bcaabc` | `f6 03 02 aa` | mov x22,x2 | `FALL_THROUGH`
<a id="insn-00bcaac0"></a> `00bcaac0` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bcaac4"></a> `00bcaac4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bcaac8"></a> `00bcaac8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcaacc"></a> `00bcaacc` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcaad0"></a> `00bcaad0` | `6c 50 02 94` | bl 0x00c5ec80 | `UNCONDITIONAL_CALL`
<a id="insn-00bcaad4"></a> `00bcaad4` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bcaad8"></a> `00bcaad8` | `73 00 00 b4` | cbz x19,0x00bcaae4 | `CONDITIONAL_JUMP`
<a id="insn-00bcaadc"></a> `00bcaadc` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bcaae0"></a> `00bcaae0` | `1f 00 00 14` | b 0x00bcab5c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcaae4"></a> `00bcaae4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcaae8"></a> `00bcaae8` | `00 0a 80 52` | mov w0,#0x50 | `FALL_THROUGH`
<a id="insn-00bcaaec"></a> `00bcaaec` | `b5 39 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcaaf0"></a> `00bcaaf0` | `c0 02 c0 3d` | ldr q0,[x22] | `FALL_THROUGH`
<a id="insn-00bcaaf4"></a> `00bcaaf4` | `c8 0a 40 f9` | ldr x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00bcaaf8"></a> `00bcaaf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcaafc"></a> `00bcaafc` | `c1 62 00 91` | add x1,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00bcab00"></a> `00bcab00` | `00 08 80 3d` | str q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bcab04"></a> `00bcab04` | `08 18 00 f9` | str x8,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00bcab08"></a> `00bcab08` | `df 7e 00 a9` | stp xzr,xzr,[x22] | `FALL_THROUGH`
<a id="insn-00bcab0c"></a> `00bcab0c` | `df 0a 00 f9` | str xzr,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab10"></a> `00bcab10` | `1f 8c 03 b8` | str wzr,[x0, #0x38]! | `FALL_THROUGH`
<a id="insn-00bcab14"></a> `00bcab14` | `17 44 02 94` | bl 0x00c5bb70 | `UNCONDITIONAL_CALL`
<a id="insn-00bcab18"></a> `00bcab18` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bcab1c"></a> `00bcab1c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bcab20"></a> `00bcab20` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab24"></a> `00bcab24` | `b3 02 00 f9` | str x19,[x21] | `FALL_THROUGH`
<a id="insn-00bcab28"></a> `00bcab28` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcab2c"></a> `00bcab2c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bcab30"></a> `00bcab30` | `88 00 00 b4` | cbz x8,0x00bcab40 | `CONDITIONAL_JUMP`
<a id="insn-00bcab34"></a> `00bcab34` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcab38"></a> `00bcab38` | `a1 02 40 f9` | ldr x1,[x21] | `FALL_THROUGH`
<a id="insn-00bcab3c"></a> `00bcab3c` | `02 00 00 14` | b 0x00bcab44 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcab40"></a> `00bcab40` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcab44"></a> `00bcab44` | `80 06 40 f9` | ldr x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bcab48"></a> `00bcab48` | `72 47 02 94` | bl 0x00c5c910 | `UNCONDITIONAL_CALL`
<a id="insn-00bcab4c"></a> `00bcab4c` | `88 0a 40 f9` | ldr x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab50"></a> `00bcab50` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcab54"></a> `00bcab54` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcab58"></a> `00bcab58` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab5c"></a> `00bcab5c` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcab60"></a> `00bcab60` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcab64"></a> `00bcab64` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcab68"></a> `00bcab68` | `01 01 00 54` | b.ne 0x00bcab88 | `CONDITIONAL_JUMP`
<a id="insn-00bcab6c"></a> `00bcab6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcab70"></a> `00bcab70` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcab74"></a> `00bcab74` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcab78"></a> `00bcab78` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcab7c"></a> `00bcab7c` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcab80"></a> `00bcab80` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bcab84"></a> `00bcab84` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcab88"></a> `00bcab88` | `a2 39 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcaa9c`](#insn-00bcaa9c) 範囲 `[['00bcaa9c', '00bcaadb']]`
  - `CONDITIONAL_JUMP` [`00bcaad8`](#insn-00bcaad8) → [`00bcaae4`](#insn-00bcaae4)
  - `FALL_THROUGH` [`00bcaad8`](#insn-00bcaad8) → [`00bcaadc`](#insn-00bcaadc)
- ブロック [`00bcaadc`](#insn-00bcaadc) 範囲 `[['00bcaadc', '00bcaae3']]`
  - `UNCONDITIONAL_JUMP` [`00bcaae0`](#insn-00bcaae0) → [`00bcab5c`](#insn-00bcab5c)
- ブロック [`00bcaae4`](#insn-00bcaae4) 範囲 `[['00bcaae4', '00bcab33']]`
  - `CONDITIONAL_JUMP` [`00bcab30`](#insn-00bcab30) → [`00bcab40`](#insn-00bcab40)
  - `FALL_THROUGH` [`00bcab30`](#insn-00bcab30) → [`00bcab34`](#insn-00bcab34)
- ブロック [`00bcab34`](#insn-00bcab34) 範囲 `[['00bcab34', '00bcab3f']]`
  - `UNCONDITIONAL_JUMP` [`00bcab3c`](#insn-00bcab3c) → [`00bcab44`](#insn-00bcab44)
- ブロック [`00bcab40`](#insn-00bcab40) 範囲 `[['00bcab40', '00bcab43']]`
  - `FALL_THROUGH` [`00bcab40`](#insn-00bcab40) → [`00bcab44`](#insn-00bcab44)
- ブロック [`00bcab44`](#insn-00bcab44) 範囲 `[['00bcab44', '00bcab5b']]`
  - `FALL_THROUGH` [`00bcab58`](#insn-00bcab58) → [`00bcab5c`](#insn-00bcab5c)
- ブロック [`00bcab5c`](#insn-00bcab5c) 範囲 `[['00bcab5c', '00bcab6b']]`
  - `CONDITIONAL_JUMP` [`00bcab68`](#insn-00bcab68) → [`00bcab88`](#insn-00bcab88)
  - `FALL_THROUGH` [`00bcab68`](#insn-00bcab68) → [`00bcab6c`](#insn-00bcab6c)
- ブロック [`00bcab6c`](#insn-00bcab6c) 範囲 `[['00bcab6c', '00bcab87']]`
- ブロック [`00bcab88`](#insn-00bcab88) 範囲 `[['00bcab88', '00bcab8b']]`

## 命令位置別の参照

- [`00bcaaa0`](#insn-00bcaaa0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaaa4`](#insn-00bcaaa4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaaa8`](#insn-00bcaaa8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaaac`](#insn-00bcaaac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaacc`](#insn-00bcaacc) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaad0`](#insn-00bcaad0) → [`00c5ec80`](../00c5e/00c5ec80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ec80` · 推定シンボル `None` · 推定型 `None`
- [`00bcaad8`](#insn-00bcaad8) → [`00bcaae4`](#insn-00bcaae4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaae0`](#insn-00bcaae0) → [`00bcab5c`](#insn-00bcab5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaaec`](#insn-00bcaaec) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcab14`](#insn-00bcab14) → [`00c5bb70`](../00c5b/00c5bb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb70` · 推定シンボル `None` · 推定型 `None`
- [`00bcab18`](#insn-00bcab18) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab30`](#insn-00bcab30) → [`00bcab40`](#insn-00bcab40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab3c`](#insn-00bcab3c) → [`00bcab44`](#insn-00bcab44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab48`](#insn-00bcab48) → [`00c5c910`](../00c5c/00c5c910.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c910` · 推定シンボル `None` · 推定型 `None`
- [`00bcab60`](#insn-00bcab60) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab68`](#insn-00bcab68) → [`00bcab88`](#insn-00bcab88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab70`](#insn-00bcab70) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab74`](#insn-00bcab74) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab78`](#insn-00bcab78) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab7c`](#insn-00bcab7c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcab88`](#insn-00bcab88) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcaaa0`](#insn-00bcaaa0)

~~~json
{
  "source": "00bcaaa0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaaa4`](#insn-00bcaaa4)

~~~json
{
  "source": "00bcaaa4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaaa8`](#insn-00bcaaa8)

~~~json
{
  "source": "00bcaaa8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaaac`](#insn-00bcaaac)

~~~json
{
  "source": "00bcaaac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaacc`](#insn-00bcaacc)

~~~json
{
  "source": "00bcaacc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaad0`](#insn-00bcaad0)

~~~json
{
  "source": "00bcaad0",
  "target": "00c5ec80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcaad8`](#insn-00bcaad8)

~~~json
{
  "source": "00bcaad8",
  "target": "00bcaae4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaae0`](#insn-00bcaae0)

~~~json
{
  "source": "00bcaae0",
  "target": "00bcab5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaaec`](#insn-00bcaaec)

~~~json
{
  "source": "00bcaaec",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcab14`](#insn-00bcab14)

~~~json
{
  "source": "00bcab14",
  "target": "00c5bb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcab18`](#insn-00bcab18)

~~~json
{
  "source": "00bcab18",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab30`](#insn-00bcab30)

~~~json
{
  "source": "00bcab30",
  "target": "00bcab40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab3c`](#insn-00bcab3c)

~~~json
{
  "source": "00bcab3c",
  "target": "00bcab44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab48`](#insn-00bcab48)

~~~json
{
  "source": "00bcab48",
  "target": "00c5c910",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcab60`](#insn-00bcab60)

~~~json
{
  "source": "00bcab60",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab68`](#insn-00bcab68)

~~~json
{
  "source": "00bcab68",
  "target": "00bcab88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab70`](#insn-00bcab70)

~~~json
{
  "source": "00bcab70",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab74`](#insn-00bcab74)

~~~json
{
  "source": "00bcab74",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab78`](#insn-00bcab78)

~~~json
{
  "source": "00bcab78",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab7c`](#insn-00bcab7c)

~~~json
{
  "source": "00bcab7c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcab88`](#insn-00bcab88)

~~~json
{
  "source": "00bcab88",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
