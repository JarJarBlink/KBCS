# 00bcbaa4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb820`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-d137de43ea3d3b65a42b8e802f2254a3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcbaa4",
  "name": "_ZN8firebase4auth4AuthC1EPNS_3AppEPv",
  "size": 272,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "55d9ff2cb1896be61f735b5e5c3c6c08a2f693c4bbe81bbaeab9539314be4cc4",
  "source_text_sha256": "55d9ff2cb1896be61f735b5e5c3c6c08a2f693c4bbe81bbaeab9539314be4cc4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcbaa4",
        "00bcbbb3"
      ]
    ],
    "bytes_sha256": "f73b150bc22923e4b0c11bc3e63a534285950fb9106b7a0d4362f32f2cba916a",
    "instruction_count": 68,
    "instruction_bytes": 272,
    "body_bytes": 272,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5edc0](../00c5e/00c5edc0.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bf20](../00c5b/00c5bf20.md)
- [00c5bf30](../00c5b/00c5bf30.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5d090](../00c5d/00c5d090.md)
- [00c5ed70](../00c5e/00c5ed70.md)
- [00c5edd0](../00c5e/00c5edd0.md)

## 関連文字列（未確認候補）

~~~text
"Auth"
"app != nullptr && auth_impl != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1573 bytes

~~~c

void _ZN8firebase4auth4AuthC1EPNS_3AppEPv(long *param_1,long param_2,long param_3)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  long lVar4;
  undefined8 local_60;
  undefined8 uStack_58;
  undefined8 local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  plVar2 = (long *)_Znwm(0x310);
  _ZN8firebase4auth8AuthDataC2Ev();
  *param_1 = (long)plVar2;
  if ((param_2 == 0) || (param_3 == 0)) {
    _ZN8firebase9LogAssertEPKcz("app != nullptr && auth_impl != nullptr");
    plVar2 = (long *)*param_1;
  }
  *plVar2 = param_2;
  plVar2[1] = (long)param_1;
  plVar2[0x3f] = param_3;
  plVar2[0x40] = 0;
  _ZN8firebase4auth4Auth16InitPlatformAuthEPNS0_8AuthDataE(param_1,plVar2);
  _ZN8firebase19CreateApiIdentifierEPKcPv(&local_60,&DAT_002bc0f6,param_1);
  lVar4 = *param_1;
  if ((*(byte *)(lVar4 + 0x140) & 1) == 0) {
    *(undefined2 *)(lVar4 + 0x140) = 0;
  }
  else {
    **(undefined1 **)(lVar4 + 0x150) = 0;
    *(undefined8 *)(lVar4 + 0x148) = 0;
    if ((*(byte *)(lVar4 + 0x140) & 1) != 0) {
      _ZdlPv(*(void **)(lVar4 + 0x150));
      *(undefined8 *)(lVar4 + 0x140) = 0;
    }
  }
  *(undefined8 *)(lVar4 + 0x150) = local_50;
  *(undefined8 *)(lVar4 + 0x148) = uStack_58;
  *(undefined8 *)(lVar4 + 0x140) = local_60;
  uVar3 = _ZN8firebase15CleanupNotifier11FindByOwnerEPv(param_2);
  _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E(uVar3,param_1,FUN_00bcd0c0);
  if (*(long *)(lVar1 + 0x28) == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcbaa4"></a> `00bcbaa4` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcbaa8"></a> `00bcbaa8` | `f7 13 00 f9` | str x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbaac"></a> `00bcbaac` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcbab0"></a> `00bcbab0` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcbab4"></a> `00bcbab4` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcbab8"></a> `00bcbab8` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bcbabc"></a> `00bcbabc` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcbac0"></a> `00bcbac0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcbac4"></a> `00bcbac4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcbac8"></a> `00bcbac8` | `00 62 80 52` | mov w0,#0x310 | `FALL_THROUGH`
<a id="insn-00bcbacc"></a> `00bcbacc` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bcbad0"></a> `00bcbad0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bcbad4"></a> `00bcbad4` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcbad8"></a> `00bcbad8` | `ba 35 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbadc"></a> `00bcbadc` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcbae0"></a> `00bcbae0` | `bc 4c 02 94` | bl 0x00c5edd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbae4"></a> `00bcbae4` | `76 02 00 f9` | str x22,[x19] | `FALL_THROUGH`
<a id="insn-00bcbae8"></a> `00bcbae8` | `54 00 00 b4` | cbz x20,0x00bcbaf0 | `CONDITIONAL_JUMP`
<a id="insn-00bcbaec"></a> `00bcbaec` | `b5 00 00 b5` | cbnz x21,0x00bcbb00 | `CONDITIONAL_JUMP`
<a id="insn-00bcbaf0"></a> `00bcbaf0` | `20 b7 ff 90` | adrp x0,0x2af000 | `FALL_THROUGH`
<a id="insn-00bcbaf4"></a> `00bcbaf4` | `00 08 14 91` | add x0,x0,#0x502 | `FALL_THROUGH`
<a id="insn-00bcbaf8"></a> `00bcbaf8` | `0e 42 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbafc"></a> `00bcbafc` | `76 02 40 f9` | ldr x22,[x19] | `FALL_THROUGH`
<a id="insn-00bcbb00"></a> `00bcbb00` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcbb04"></a> `00bcbb04` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcbb08"></a> `00bcbb08` | `d4 4e 00 a9` | stp x20,x19,[x22] | `FALL_THROUGH`
<a id="insn-00bcbb0c"></a> `00bcbb0c` | `d5 fe 1f a9` | stp x21,xzr,[x22, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcbb10"></a> `00bcbb10` | `98 4c 02 94` | bl 0x00c5ed70 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbb14"></a> `00bcbb14` | `80 b7 ff b0` | adrp x0,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bcbb18"></a> `00bcbb18` | `00 d8 03 91` | add x0,x0,#0xf6 | `FALL_THROUGH`
<a id="insn-00bcbb1c"></a> `00bcbb1c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bcbb20"></a> `00bcbb20` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcbb24"></a> `00bcbb24` | `5b 45 02 94` | bl 0x00c5d090 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbb28"></a> `00bcbb28` | `76 02 40 f9` | ldr x22,[x19] | `FALL_THROUGH`
<a id="insn-00bcbb2c"></a> `00bcbb2c` | `c8 02 45 39` | ldrb w8,[x22, #0x140] | `FALL_THROUGH`
<a id="insn-00bcbb30"></a> `00bcbb30` | `d5 02 05 91` | add x21,x22,#0x140 | `FALL_THROUGH`
<a id="insn-00bcbb34"></a> `00bcbb34` | `68 00 00 37` | tbnz w8,#0x0,0x00bcbb40 | `CONDITIONAL_JUMP`
<a id="insn-00bcbb38"></a> `00bcbb38` | `bf 02 00 79` | strh wzr,[x21] | `FALL_THROUGH`
<a id="insn-00bcbb3c"></a> `00bcbb3c` | `09 00 00 14` | b 0x00bcbb60 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcbb40"></a> `00bcbb40` | `c8 aa 40 f9` | ldr x8,[x22, #0x150] | `FALL_THROUGH`
<a id="insn-00bcbb44"></a> `00bcbb44` | `1f 01 00 39` | strb wzr,[x8] | `FALL_THROUGH`
<a id="insn-00bcbb48"></a> `00bcbb48` | `c8 02 45 39` | ldrb w8,[x22, #0x140] | `FALL_THROUGH`
<a id="insn-00bcbb4c"></a> `00bcbb4c` | `df a6 00 f9` | str xzr,[x22, #0x148] | `FALL_THROUGH`
<a id="insn-00bcbb50"></a> `00bcbb50` | `88 00 00 36` | tbz w8,#0x0,0x00bcbb60 | `CONDITIONAL_JUMP`
<a id="insn-00bcbb54"></a> `00bcbb54` | `c0 aa 40 f9` | ldr x0,[x22, #0x150] | `FALL_THROUGH`
<a id="insn-00bcbb58"></a> `00bcbb58` | `a2 35 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbb5c"></a> `00bcbb5c` | `df a2 00 f9` | str xzr,[x22, #0x140] | `FALL_THROUGH`
<a id="insn-00bcbb60"></a> `00bcbb60` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbb64"></a> `00bcbb64` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00bcbb68"></a> `00bcbb68` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcbb6c"></a> `00bcbb6c` | `a8 0a 00 f9` | str x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbb70"></a> `00bcbb70` | `a0 02 80 3d` | str q0,[x21] | `FALL_THROUGH`
<a id="insn-00bcbb74"></a> `00bcbb74` | `eb 40 02 94` | bl 0x00c5bf20 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbb78"></a> `00bcbb78` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bcbb7c"></a> `00bcbb7c` | `22 aa 00 10` | adr x2,0xbcd0c0 | `FALL_THROUGH`
<a id="insn-00bcbb80"></a> `00bcbb80` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcbb84"></a> `00bcbb84` | `eb 40 02 94` | bl 0x00c5bf30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbb88"></a> `00bcbb88` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcbb8c"></a> `00bcbb8c` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcbb90"></a> `00bcbb90` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcbb94"></a> `00bcbb94` | `e1 00 00 54` | b.ne 0x00bcbbb0 | `CONDITIONAL_JUMP`
<a id="insn-00bcbb98"></a> `00bcbb98` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcbb9c"></a> `00bcbb9c` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcbba0"></a> `00bcbba0` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcbba4"></a> `00bcbba4` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbba8"></a> `00bcbba8` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcbbac"></a> `00bcbbac` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcbbb0"></a> `00bcbbb0` | `98 35 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcbaa4`](#insn-00bcbaa4) 範囲 `[['00bcbaa4', '00bcbaeb']]`
  - `CONDITIONAL_JUMP` [`00bcbae8`](#insn-00bcbae8) → [`00bcbaf0`](#insn-00bcbaf0)
  - `FALL_THROUGH` [`00bcbae8`](#insn-00bcbae8) → [`00bcbaec`](#insn-00bcbaec)
- ブロック [`00bcbaec`](#insn-00bcbaec) 範囲 `[['00bcbaec', '00bcbaef']]`
  - `CONDITIONAL_JUMP` [`00bcbaec`](#insn-00bcbaec) → [`00bcbb00`](#insn-00bcbb00)
  - `FALL_THROUGH` [`00bcbaec`](#insn-00bcbaec) → [`00bcbaf0`](#insn-00bcbaf0)
- ブロック [`00bcbaf0`](#insn-00bcbaf0) 範囲 `[['00bcbaf0', '00bcbaff']]`
  - `FALL_THROUGH` [`00bcbafc`](#insn-00bcbafc) → [`00bcbb00`](#insn-00bcbb00)
- ブロック [`00bcbb00`](#insn-00bcbb00) 範囲 `[['00bcbb00', '00bcbb37']]`
  - `CONDITIONAL_JUMP` [`00bcbb34`](#insn-00bcbb34) → [`00bcbb40`](#insn-00bcbb40)
  - `FALL_THROUGH` [`00bcbb34`](#insn-00bcbb34) → [`00bcbb38`](#insn-00bcbb38)
- ブロック [`00bcbb38`](#insn-00bcbb38) 範囲 `[['00bcbb38', '00bcbb3f']]`
  - `UNCONDITIONAL_JUMP` [`00bcbb3c`](#insn-00bcbb3c) → [`00bcbb60`](#insn-00bcbb60)
- ブロック [`00bcbb40`](#insn-00bcbb40) 範囲 `[['00bcbb40', '00bcbb53']]`
  - `CONDITIONAL_JUMP` [`00bcbb50`](#insn-00bcbb50) → [`00bcbb60`](#insn-00bcbb60)
  - `FALL_THROUGH` [`00bcbb50`](#insn-00bcbb50) → [`00bcbb54`](#insn-00bcbb54)
- ブロック [`00bcbb54`](#insn-00bcbb54) 範囲 `[['00bcbb54', '00bcbb5f']]`
  - `FALL_THROUGH` [`00bcbb5c`](#insn-00bcbb5c) → [`00bcbb60`](#insn-00bcbb60)
- ブロック [`00bcbb60`](#insn-00bcbb60) 範囲 `[['00bcbb60', '00bcbb97']]`
  - `CONDITIONAL_JUMP` [`00bcbb94`](#insn-00bcbb94) → [`00bcbbb0`](#insn-00bcbbb0)
  - `FALL_THROUGH` [`00bcbb94`](#insn-00bcbb94) → [`00bcbb98`](#insn-00bcbb98)
- ブロック [`00bcbb98`](#insn-00bcbb98) 範囲 `[['00bcbb98', '00bcbbaf']]`
- ブロック [`00bcbbb0`](#insn-00bcbbb0) 範囲 `[['00bcbbb0', '00bcbbb3']]`

## 命令位置別の参照

- [`00bcbaa8`](#insn-00bcbaa8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbaac`](#insn-00bcbaac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbab0`](#insn-00bcbab0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbab4`](#insn-00bcbab4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbad4`](#insn-00bcbad4) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbad8`](#insn-00bcbad8) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbae0`](#insn-00bcbae0) → [`00c5edd0`](../00c5e/00c5edd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5edd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbae8`](#insn-00bcbae8) → [`00bcbaf0`](#insn-00bcbaf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbaec`](#insn-00bcbaec) → [`00bcbb00`](#insn-00bcbb00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbaf4`](#insn-00bcbaf4) → `002af502`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcbaf8`](#insn-00bcbaf8) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb10`](#insn-00bcbb10) → [`00c5ed70`](../00c5e/00c5ed70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ed70` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb18`](#insn-00bcbb18) → `002bc0f6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb24`](#insn-00bcbb24) → [`00c5d090`](../00c5d/00c5d090.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d090` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb34`](#insn-00bcbb34) → [`00bcbb40`](#insn-00bcbb40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb3c`](#insn-00bcbb3c) → [`00bcbb60`](#insn-00bcbb60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb50`](#insn-00bcbb50) → [`00bcbb60`](#insn-00bcbb60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb58`](#insn-00bcbb58) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb60`](#insn-00bcbb60) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb64`](#insn-00bcbb64) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb74`](#insn-00bcbb74) → [`00c5bf20`](../00c5b/00c5bf20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf20` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb7c`](#insn-00bcbb7c) → [`00bcd0c0`](../00bcd/00bcd0c0.md) · `PARAM` · `ANALYSIS` · 関数 `00bcd0c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb84`](#insn-00bcbb84) → [`00c5bf30`](../00c5b/00c5bf30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf30` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb8c`](#insn-00bcbb8c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb94`](#insn-00bcbb94) → [`00bcbbb0`](#insn-00bcbbb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb98`](#insn-00bcbb98) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbb9c`](#insn-00bcbb9c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbba0`](#insn-00bcbba0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbba4`](#insn-00bcbba4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbb0`](#insn-00bcbbb0) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcbaa8`](#insn-00bcbaa8)

~~~json
{
  "source": "00bcbaa8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbaac`](#insn-00bcbaac)

~~~json
{
  "source": "00bcbaac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbab0`](#insn-00bcbab0)

~~~json
{
  "source": "00bcbab0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbab4`](#insn-00bcbab4)

~~~json
{
  "source": "00bcbab4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbad4`](#insn-00bcbad4)

~~~json
{
  "source": "00bcbad4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbad8`](#insn-00bcbad8)

~~~json
{
  "source": "00bcbad8",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbae0`](#insn-00bcbae0)

~~~json
{
  "source": "00bcbae0",
  "target": "00c5edd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbae8`](#insn-00bcbae8)

~~~json
{
  "source": "00bcbae8",
  "target": "00bcbaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbaec`](#insn-00bcbaec)

~~~json
{
  "source": "00bcbaec",
  "target": "00bcbb00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbaf4`](#insn-00bcbaf4)

~~~json
{
  "source": "00bcbaf4",
  "target": "002af502",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af502",
  "offset": 0,
  "size": 39,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747220262620617574685f696d706c20213d206e",
  "capture_start": "002af502",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcbaf8`](#insn-00bcbaf8)

~~~json
{
  "source": "00bcbaf8",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb10`](#insn-00bcbb10)

~~~json
{
  "source": "00bcbb10",
  "target": "00c5ed70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb18`](#insn-00bcbb18)

~~~json
{
  "source": "00bcbb18",
  "target": "002bc0f6",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb24`](#insn-00bcbb24)

~~~json
{
  "source": "00bcbb24",
  "target": "00c5d090",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb34`](#insn-00bcbb34)

~~~json
{
  "source": "00bcbb34",
  "target": "00bcbb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb3c`](#insn-00bcbb3c)

~~~json
{
  "source": "00bcbb3c",
  "target": "00bcbb60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb50`](#insn-00bcbb50)

~~~json
{
  "source": "00bcbb50",
  "target": "00bcbb60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb58`](#insn-00bcbb58)

~~~json
{
  "source": "00bcbb58",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb60`](#insn-00bcbb60)

~~~json
{
  "source": "00bcbb60",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb64`](#insn-00bcbb64)

~~~json
{
  "source": "00bcbb64",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb74`](#insn-00bcbb74)

~~~json
{
  "source": "00bcbb74",
  "target": "00c5bf20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb7c`](#insn-00bcbb7c)

~~~json
{
  "source": "00bcbb7c",
  "target": "00bcd0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb84`](#insn-00bcbb84)

~~~json
{
  "source": "00bcbb84",
  "target": "00c5bf30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbb8c`](#insn-00bcbb8c)

~~~json
{
  "source": "00bcbb8c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb94`](#insn-00bcbb94)

~~~json
{
  "source": "00bcbb94",
  "target": "00bcbbb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb98`](#insn-00bcbb98)

~~~json
{
  "source": "00bcbb98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbb9c`](#insn-00bcbb9c)

~~~json
{
  "source": "00bcbb9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbba0`](#insn-00bcbba0)

~~~json
{
  "source": "00bcbba0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbba4`](#insn-00bcbba4)

~~~json
{
  "source": "00bcbba4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbbb0`](#insn-00bcbbb0)

~~~json
{
  "source": "00bcbbb0",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
