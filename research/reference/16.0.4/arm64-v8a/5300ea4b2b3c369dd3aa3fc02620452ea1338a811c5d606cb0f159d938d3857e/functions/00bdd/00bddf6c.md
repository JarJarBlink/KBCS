# 00bddf6c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bddce8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddce8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-3515851a7373912085c8ae90539f8907)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bddf6c",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth10AuthResultEZNS2_35FederatedAuthProviderFutureCallbackIS3_EEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPvEUlSD_E_EEvRKNS_12FutureHandleEiSC_RKT0_",
  "size": 312,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a91abc7ba9688adb71db574f27162a4093e2c6450a1fadd0d8f66842586c5369",
  "source_text_sha256": "a91abc7ba9688adb71db574f27162a4093e2c6450a1fadd0d8f66842586c5369",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bddf6c",
        "00bde0a3"
      ]
    ],
    "bytes_sha256": "c5f927999f8e9f448120303c015c022218cbf9a93e063b6a444a4726bb4f5b1a",
    "instruction_count": 78,
    "instruction_bytes": 312,
    "body_bytes": 312,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [00c5f0f0](../00c5f/00c5f0f0.md)

## 呼び出し先

- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5c160](../00c5c/00c5c160.md)
- [00c5c180](../00c5c/00c5c180.md)
- [00c5c190](../00c5c/00c5c190.md)
- [00c5c1a0](../00c5c/00c5c1a0.md)
- [00c5c1b0](../00c5c/00c5c1b0.md)
- [00c5c1c0](../00c5c/00c5c1c0.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3a0](../00c5c/00c5c3a0.md)

## 関連文字列（未確認候補）

~~~text
"GetFutureStatus(handle) == kFutureStatusPending"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2368 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth10AuthResultEZNS2_35FederatedAuthProviderFutureCallbackIS3_EEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPvEUlSD_E_EEvRKNS_12FutureHandleEiSC_RKT0_
               (long *param_1,undefined8 *param_2,undefined4 param_3,undefined8 param_4,
               undefined8 *param_5)

{
  int iVar1;
  long lVar2;
  undefined8 uVar3;
  ulong uVar4;
  code *pcVar5;
  
                    /* try { // try from 00bddf7c to 00cddf87 has its CatchHandler @ 00bdfec0 */
                    /* try { // try from 00bddf88 to 00cddf97 has its CatchHandler @ 00bdfeb8 */
                    /* try { // try from 00bddf98 to 00cddfa3 has its CatchHandler @ 00bdfeb4 */
  _ZN8firebase5Mutex7AcquireEv(param_1 + 1);
                    /* try { // try from 00bddfa4 to 00cddfbb has its CatchHandler @ 00bdfeb0 */
  lVar2 = _ZN8firebase26ReferenceCountedFutureImpl17BackingFromHandleEm(param_1,*param_2);
  if (lVar2 == 0) {
    _ZN8firebase5Mutex7ReleaseEv(param_1 + 1);
    return;
  }
                    /* try { // try from 00bddfbc to 00cde9d7 has its CatchHandler @ 00bd8234 */
  iVar1 = (**(code **)(*param_1 + 0x20))(param_1,param_2);
  if (iVar1 != 1) {
    _ZN8firebase9LogAssertEPKcz("GetFutureStatus(handle) == kFutureStatusPending");
  }
  _ZN8firebase26ReferenceCountedFutureImpl15SetBackingErrorEPNS_17FutureBackingDataEiPKc
            (param_1,lVar2,param_3,param_4);
  uVar3 = _ZN8firebase26ReferenceCountedFutureImpl11BackingDataEPNS_17FutureBackingDataE
                    (param_1,lVar2);
  pcVar5 = *(code **)(param_5[2] + 0x18);
  if (pcVar5 != (code *)0x0) {
    (*pcVar5)(*param_5,param_5[2],*(undefined1 *)(param_5 + 1),uVar3);
  }
  _ZN8firebase26ReferenceCountedFutureImpl14CompleteHandleERKNS_12FutureHandleE(param_1,param_2);
  _ZN8firebase26ReferenceCountedFutureImpl13CompleteProxyEPNS_17FutureBackingDataE(param_1,lVar2);
  _ZN8firebase26ReferenceCountedFutureImpl27ReleaseMutexAndRunCallbacksERKNS_12FutureHandleE
            (param_1,param_2);
  uVar4 = _ZNK8firebase26ReferenceCountedFutureImpl11is_orphanedEv(param_1);
  if ((uVar4 & 1) != 0) {
                    /* WARNING: Could not recover jumptable at 0x00bde06c. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    (**(code **)(*param_1 + 8))(param_1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bddf6c"></a> `00bddf6c` | `f9 0f 1b f8` | str x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bddf70"></a> `00bddf70` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bddf74"></a> `00bddf74` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bddf78"></a> `00bddf78` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bddf7c"></a> `00bddf7c` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bddf80"></a> `00bddf80` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bddf84"></a> `00bddf84` | `19 20 00 91` | add x25,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bddf88"></a> `00bddf88` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bddf8c"></a> `00bddf8c` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bddf90"></a> `00bddf90` | `f5 03 04 aa` | mov x21,x4 | `FALL_THROUGH`
<a id="insn-00bddf94"></a> `00bddf94` | `f7 03 03 aa` | mov x23,x3 | `FALL_THROUGH`
<a id="insn-00bddf98"></a> `00bddf98` | `f8 03 02 2a` | mov w24,w2 | `FALL_THROUGH`
<a id="insn-00bddf9c"></a> `00bddf9c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bddfa0"></a> `00bddfa0` | `64 f7 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bddfa4"></a> `00bddfa4` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00bddfa8"></a> `00bddfa8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bddfac"></a> `00bddfac` | `81 f8 01 94` | bl 0x00c5c1b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bddfb0"></a> `00bddfb0` | `00 06 00 b4` | cbz x0,0x00bde070 | `CONDITIONAL_JUMP`
<a id="insn-00bddfb4"></a> `00bddfb4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bddfb8"></a> `00bddfb8` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bddfbc"></a> `00bddfbc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bddfc0"></a> `00bddfc0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bddfc4"></a> `00bddfc4` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bddfc8"></a> `00bddfc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bddfcc"></a> `00bddfcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bddfd0"></a> `00bddfd0` | `80 00 00 54` | b.eq 0x00bddfe0 | `CONDITIONAL_JUMP`
<a id="insn-00bddfd4"></a> `00bddfd4` | `40 b6 ff d0` | adrp x0,0x2a7000 | `FALL_THROUGH`
<a id="insn-00bddfd8"></a> `00bddfd8` | `00 20 03 91` | add x0,x0,#0xc8 | `FALL_THROUGH`
<a id="insn-00bddfdc"></a> `00bddfdc` | `d5 f8 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bddfe0"></a> `00bddfe0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bddfe4"></a> `00bddfe4` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bddfe8"></a> `00bddfe8` | `e2 03 18 2a` | mov w2,w24 | `FALL_THROUGH`
<a id="insn-00bddfec"></a> `00bddfec` | `e3 03 17 aa` | mov x3,x23 | `FALL_THROUGH`
<a id="insn-00bddff0"></a> `00bddff0` | `6c f8 01 94` | bl 0x00c5c1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bddff4"></a> `00bddff4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bddff8"></a> `00bddff8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bddffc"></a> `00bddffc` | `59 f8 01 94` | bl 0x00c5c160 | `UNCONDITIONAL_CALL`
<a id="insn-00bde000"></a> `00bde000` | `a1 0a 40 f9` | ldr x1,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bde004"></a> `00bde004` | `28 0c 40 f9` | ldr x8,[x1, #0x18] | `FALL_THROUGH`
<a id="insn-00bde008"></a> `00bde008` | `a8 00 00 b4` | cbz x8,0x00bde01c | `CONDITIONAL_JUMP`
<a id="insn-00bde00c"></a> `00bde00c` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00bde010"></a> `00bde010` | `a0 02 40 f9` | ldr x0,[x21] | `FALL_THROUGH`
<a id="insn-00bde014"></a> `00bde014` | `a2 22 40 39` | ldrb w2,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bde018"></a> `00bde018` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bde01c"></a> `00bde01c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde020"></a> `00bde020` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bde024"></a> `00bde024` | `5b f8 01 94` | bl 0x00c5c190 | `UNCONDITIONAL_CALL`
<a id="insn-00bde028"></a> `00bde028` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde02c"></a> `00bde02c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bde030"></a> `00bde030` | `54 f8 01 94` | bl 0x00c5c180 | `UNCONDITIONAL_CALL`
<a id="insn-00bde034"></a> `00bde034` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde038"></a> `00bde038` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bde03c"></a> `00bde03c` | `61 f8 01 94` | bl 0x00c5c1c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bde040"></a> `00bde040` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde044"></a> `00bde044` | `d7 f8 01 94` | bl 0x00c5c3a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bde048"></a> `00bde048` | `20 02 00 36` | tbz w0,#0x0,0x00bde08c | `CONDITIONAL_JUMP`
<a id="insn-00bde04c"></a> `00bde04c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bde050"></a> `00bde050` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bde054"></a> `00bde054` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bde058"></a> `00bde058` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bde05c"></a> `00bde05c` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bde060"></a> `00bde060` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde064"></a> `00bde064` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde068"></a> `00bde068` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bde06c"></a> `00bde06c` | `20 00 1f d6` | br x1 | `COMPUTED_JUMP`
<a id="insn-00bde070"></a> `00bde070` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bde074"></a> `00bde074` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bde078"></a> `00bde078` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde07c"></a> `00bde07c` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde080"></a> `00bde080` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bde084"></a> `00bde084` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bde088"></a> `00bde088` | `2e f7 01 14` | b 0x00c5bd40 | `CALL_TERMINATOR`
<a id="insn-00bde08c"></a> `00bde08c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bde090"></a> `00bde090` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bde094"></a> `00bde094` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde098"></a> `00bde098` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde09c"></a> `00bde09c` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bde0a0"></a> `00bde0a0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bddf6c`](#insn-00bddf6c) 範囲 `[['00bddf6c', '00bddf7b']]`
  - `FALL_THROUGH` [`00bddf78`](#insn-00bddf78) → [`00bddf7c`](#insn-00bddf7c)
- ブロック [`00bddf7c`](#insn-00bddf7c) 範囲 `[['00bddf7c', '00bddf87']]`
  - `FALL_THROUGH` [`00bddf84`](#insn-00bddf84) → [`00bddf88`](#insn-00bddf88)
- ブロック [`00bddf88`](#insn-00bddf88) 範囲 `[['00bddf88', '00bddf97']]`
  - `FALL_THROUGH` [`00bddf94`](#insn-00bddf94) → [`00bddf98`](#insn-00bddf98)
- ブロック [`00bddf98`](#insn-00bddf98) 範囲 `[['00bddf98', '00bddfa3']]`
  - `FALL_THROUGH` [`00bddfa0`](#insn-00bddfa0) → [`00bddfa4`](#insn-00bddfa4)
- ブロック [`00bddfa4`](#insn-00bddfa4) 範囲 `[['00bddfa4', '00bddfb3']]`
  - `CONDITIONAL_JUMP` [`00bddfb0`](#insn-00bddfb0) → [`00bde070`](#insn-00bde070)
  - `FALL_THROUGH` [`00bddfb0`](#insn-00bddfb0) → [`00bddfb4`](#insn-00bddfb4)
- ブロック [`00bddfb4`](#insn-00bddfb4) 範囲 `[['00bddfb4', '00bddfbb']]`
  - `FALL_THROUGH` [`00bddfb8`](#insn-00bddfb8) → [`00bddfbc`](#insn-00bddfbc)
- ブロック [`00bddfbc`](#insn-00bddfbc) 範囲 `[['00bddfbc', '00bddfd3']]`
  - `CONDITIONAL_JUMP` [`00bddfd0`](#insn-00bddfd0) → [`00bddfe0`](#insn-00bddfe0)
  - `FALL_THROUGH` [`00bddfd0`](#insn-00bddfd0) → [`00bddfd4`](#insn-00bddfd4)
- ブロック [`00bddfd4`](#insn-00bddfd4) 範囲 `[['00bddfd4', '00bddfdf']]`
  - `FALL_THROUGH` [`00bddfdc`](#insn-00bddfdc) → [`00bddfe0`](#insn-00bddfe0)
- ブロック [`00bddfe0`](#insn-00bddfe0) 範囲 `[['00bddfe0', '00bde00b']]`
  - `CONDITIONAL_JUMP` [`00bde008`](#insn-00bde008) → [`00bde01c`](#insn-00bde01c)
  - `FALL_THROUGH` [`00bde008`](#insn-00bde008) → [`00bde00c`](#insn-00bde00c)
- ブロック [`00bde00c`](#insn-00bde00c) 範囲 `[['00bde00c', '00bde01b']]`
  - `FALL_THROUGH` [`00bde018`](#insn-00bde018) → [`00bde01c`](#insn-00bde01c)
- ブロック [`00bde01c`](#insn-00bde01c) 範囲 `[['00bde01c', '00bde04b']]`
  - `CONDITIONAL_JUMP` [`00bde048`](#insn-00bde048) → [`00bde08c`](#insn-00bde08c)
  - `FALL_THROUGH` [`00bde048`](#insn-00bde048) → [`00bde04c`](#insn-00bde04c)
- ブロック [`00bde04c`](#insn-00bde04c) 範囲 `[['00bde04c', '00bde06f']]`
- ブロック [`00bde070`](#insn-00bde070) 範囲 `[['00bde070', '00bde08b']]`
- ブロック [`00bde08c`](#insn-00bde08c) 範囲 `[['00bde08c', '00bde0a3']]`

## 命令位置別の参照

- [`00bddf6c`](#insn-00bddf6c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddf70`](#insn-00bddf70) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddf74`](#insn-00bddf74) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddf78`](#insn-00bddf78) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddf7c`](#insn-00bddf7c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddfa0`](#insn-00bddfa0) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bddfac`](#insn-00bddfac) → [`00c5c1b0`](../00c5c/00c5c1b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1b0` · 推定シンボル `None` · 推定型 `None`
- [`00bddfb0`](#insn-00bddfb0) → [`00bde070`](#insn-00bde070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddfd0`](#insn-00bddfd0) → [`00bddfe0`](#insn-00bddfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddfd8`](#insn-00bddfd8) → `002a70c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bddfdc`](#insn-00bddfdc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bddff0`](#insn-00bddff0) → [`00c5c1a0`](../00c5c/00c5c1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1a0` · 推定シンボル `None` · 推定型 `None`
- [`00bddffc`](#insn-00bddffc) → [`00c5c160`](../00c5c/00c5c160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c160` · 推定シンボル `None` · 推定型 `None`
- [`00bde008`](#insn-00bde008) → [`00bde01c`](#insn-00bde01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde024`](#insn-00bde024) → [`00c5c190`](../00c5c/00c5c190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c190` · 推定シンボル `None` · 推定型 `None`
- [`00bde030`](#insn-00bde030) → [`00c5c180`](../00c5c/00c5c180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c180` · 推定シンボル `None` · 推定型 `None`
- [`00bde03c`](#insn-00bde03c) → [`00c5c1c0`](../00c5c/00c5c1c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1c0` · 推定シンボル `None` · 推定型 `None`
- [`00bde044`](#insn-00bde044) → [`00c5c3a0`](../00c5c/00c5c3a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3a0` · 推定シンボル `None` · 推定型 `None`
- [`00bde048`](#insn-00bde048) → [`00bde08c`](#insn-00bde08c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde054`](#insn-00bde054) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde058`](#insn-00bde058) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde060`](#insn-00bde060) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde064`](#insn-00bde064) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde070`](#insn-00bde070) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde074`](#insn-00bde074) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde078`](#insn-00bde078) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde07c`](#insn-00bde07c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde088`](#insn-00bde088) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bde08c`](#insn-00bde08c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde090`](#insn-00bde090) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde094`](#insn-00bde094) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde098`](#insn-00bde098) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bddf6c`](#insn-00bddf6c)

~~~json
{
  "source": "00bddf6c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddf70`](#insn-00bddf70)

~~~json
{
  "source": "00bddf70",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddf74`](#insn-00bddf74)

~~~json
{
  "source": "00bddf74",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddf78`](#insn-00bddf78)

~~~json
{
  "source": "00bddf78",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddf7c`](#insn-00bddf7c)

~~~json
{
  "source": "00bddf7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddfa0`](#insn-00bddfa0)

~~~json
{
  "source": "00bddfa0",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bddfac`](#insn-00bddfac)

~~~json
{
  "source": "00bddfac",
  "target": "00c5c1b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bddfb0`](#insn-00bddfb0)

~~~json
{
  "source": "00bddfb0",
  "target": "00bde070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddfd0`](#insn-00bddfd0)

~~~json
{
  "source": "00bddfd0",
  "target": "00bddfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddfd8`](#insn-00bddfd8)

~~~json
{
  "source": "00bddfd8",
  "target": "002a70c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a70c8",
  "offset": 0,
  "size": 48,
  "datatype": "string",
  "bytes": "4765744675747572655374617475732868616e646c6529203d3d206b46757475",
  "capture_start": "002a70c8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bddfdc`](#insn-00bddfdc)

~~~json
{
  "source": "00bddfdc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bddff0`](#insn-00bddff0)

~~~json
{
  "source": "00bddff0",
  "target": "00c5c1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bddffc`](#insn-00bddffc)

~~~json
{
  "source": "00bddffc",
  "target": "00c5c160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde008`](#insn-00bde008)

~~~json
{
  "source": "00bde008",
  "target": "00bde01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde024`](#insn-00bde024)

~~~json
{
  "source": "00bde024",
  "target": "00c5c190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde030`](#insn-00bde030)

~~~json
{
  "source": "00bde030",
  "target": "00c5c180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde03c`](#insn-00bde03c)

~~~json
{
  "source": "00bde03c",
  "target": "00c5c1c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde044`](#insn-00bde044)

~~~json
{
  "source": "00bde044",
  "target": "00c5c3a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde048`](#insn-00bde048)

~~~json
{
  "source": "00bde048",
  "target": "00bde08c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde054`](#insn-00bde054)

~~~json
{
  "source": "00bde054",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde058`](#insn-00bde058)

~~~json
{
  "source": "00bde058",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde060`](#insn-00bde060)

~~~json
{
  "source": "00bde060",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde064`](#insn-00bde064)

~~~json
{
  "source": "00bde064",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde070`](#insn-00bde070)

~~~json
{
  "source": "00bde070",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde074`](#insn-00bde074)

~~~json
{
  "source": "00bde074",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde078`](#insn-00bde078)

~~~json
{
  "source": "00bde078",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde07c`](#insn-00bde07c)

~~~json
{
  "source": "00bde07c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde088`](#insn-00bde088)

~~~json
{
  "source": "00bde088",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde08c`](#insn-00bde08c)

~~~json
{
  "source": "00bde08c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde090`](#insn-00bde090)

~~~json
{
  "source": "00bde090",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde094`](#insn-00bde094)

~~~json
{
  "source": "00bde094",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde098`](#insn-00bde098)

~~~json
{
  "source": "00bde098",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
