# 00bbd5bc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbd338`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-06e70003629a04fab5277a2e838dcedc)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbd5bc",
  "name": "FUN_00bbd5bc",
  "size": 228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4248d7bce25741dd12736822b42b62f15e9866d5464542293aa986a19cceee0b",
  "source_text_sha256": "4248d7bce25741dd12736822b42b62f15e9866d5464542293aa986a19cceee0b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbd5bc",
        "00bbd69f"
      ]
    ],
    "bytes_sha256": "0c98af8a523a72c0edd14ef0462bb21672d726291b8913547e1eab5b89b1eedb",
    "instruction_count": 57,
    "instruction_bytes": 228,
    "body_bytes": 228,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59210](../00c59/00c59210.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5bf10](../00c5b/00c5bf10.md)
- [00c5c0d0](../00c5c/00c5c0d0.md)
- [00c5c110](../00c5c/00c5c110.md)
- [00c5e5a0](../00c5e/00c5e5a0.md)

## 関連文字列（未確認候補）

~~~text
"Failed to complete Future as it was likely already deleted."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1469 bytes

~~~c

void FUN_00bbd5bc(long *param_1,long param_2,int param_3,undefined8 param_4,undefined8 param_5)

{
  long lVar1;
  long lVar2;
  undefined8 uVar3;
  undefined1 auStack_60 [16];
  undefined1 auStack_50 [8];
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
                    /* try { // try from 00bbd5ec to 00cbd60f has its CatchHandler @ 00bbda68 */
  _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(auStack_60,param_5,0);
  _ZN8firebase5Mutex7AcquireEv(&DAT_011275c0);
  lVar2 = _ZN8firebase9messaging10FutureData3GetEv();
  if ((lVar2 == 0) || (lVar2 = _ZN8firebase9messaging10FutureData3GetEv(), lVar2 == 0)) {
    _ZN8firebase10LogWarningEPKcz("Failed to complete Future as it was likely already deleted.");
  }
  else {
    uVar3 = _ZN8firebase9messaging10FutureData3GetEv();
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIvEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_
              (uVar3,auStack_60,(ulong)(param_3 != 0) << 2,param_4,auStack_50);
  }
  if (param_2 != 0) {
                    /* try { // try from 00bbd654 to 00cbd65f has its CatchHandler @ 00bbda30 */
    (**(code **)(*param_1 + 0xb8))(param_1,param_2);
  }
  _ZN8firebase5Mutex7ReleaseEv(&DAT_011275c0);
  _ZN8firebase12FutureHandleD2Ev(auStack_60);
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
<a id="insn-00bbd5bc"></a> `00bbd5bc` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bbd5c0"></a> `00bbd5c0` | `f7 13 00 f9` | str x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd5c4"></a> `00bbd5c4` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd5c8"></a> `00bbd5c8` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd5cc"></a> `00bbd5cc` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbd5d0"></a> `00bbd5d0` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bbd5d4"></a> `00bbd5d4` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbd5d8"></a> `00bbd5d8` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd5dc"></a> `00bbd5dc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bbd5e0"></a> `00bbd5e0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbd5e4"></a> `00bbd5e4` | `5f 00 00 71` | cmp w2,#0x0 | `FALL_THROUGH`
<a id="insn-00bbd5e8"></a> `00bbd5e8` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bbd5ec"></a> `00bbd5ec` | `e1 03 04 aa` | mov x1,x4 | `FALL_THROUGH`
<a id="insn-00bbd5f0"></a> `00bbd5f0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbd5f4"></a> `00bbd5f4` | `f5 03 03 aa` | mov x21,x3 | `FALL_THROUGH`
<a id="insn-00bbd5f8"></a> `00bbd5f8` | `f7 07 9f 1a` | cset w23,ne | `FALL_THROUGH`
<a id="insn-00bbd5fc"></a> `00bbd5fc` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd600"></a> `00bbd600` | `44 7a 02 94` | bl 0x00c5bf10 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd604"></a> `00bbd604` | `40 2b 00 d0` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd608"></a> `00bbd608` | `00 00 17 91` | add x0,x0,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bbd60c"></a> `00bbd60c` | `c9 79 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd610"></a> `00bbd610` | `e4 83 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd614"></a> `00bbd614` | `40 01 00 b4` | cbz x0,0x00bbd63c | `CONDITIONAL_JUMP`
<a id="insn-00bbd618"></a> `00bbd618` | `e2 83 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd61c"></a> `00bbd61c` | `00 01 00 b4` | cbz x0,0x00bbd63c | `CONDITIONAL_JUMP`
<a id="insn-00bbd620"></a> `00bbd620` | `e0 83 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd624"></a> `00bbd624` | `e2 76 1e 53` | lsl w2,w23,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd628"></a> `00bbd628` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bbd62c"></a> `00bbd62c` | `e4 43 00 91` | add x4,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd630"></a> `00bbd630` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00bbd634"></a> `00bbd634` | `a7 7a 02 94` | bl 0x00c5c0d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd638"></a> `00bbd638` | `04 00 00 14` | b 0x00bbd648 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd63c"></a> `00bbd63c` | `60 b7 ff f0` | adrp x0,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bbd640"></a> `00bbd640` | `00 ec 05 91` | add x0,x0,#0x17b | `FALL_THROUGH`
<a id="insn-00bbd644"></a> `00bbd644` | `b3 7a 02 94` | bl 0x00c5c110 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd648"></a> `00bbd648` | `d3 00 00 b4` | cbz x19,0x00bbd660 | `CONDITIONAL_JUMP`
<a id="insn-00bbd64c"></a> `00bbd64c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bbd650"></a> `00bbd650` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bbd654"></a> `00bbd654` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbd658"></a> `00bbd658` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bbd65c"></a> `00bbd65c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbd660"></a> `00bbd660` | `40 2b 00 d0` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbd664"></a> `00bbd664` | `00 00 17 91` | add x0,x0,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bbd668"></a> `00bbd668` | `b6 79 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd66c"></a> `00bbd66c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bbd670"></a> `00bbd670` | `d4 79 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd674"></a> `00bbd674` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd678"></a> `00bbd678` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd67c"></a> `00bbd67c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbd680"></a> `00bbd680` | `e1 00 00 54` | b.ne 0x00bbd69c | `CONDITIONAL_JUMP`
<a id="insn-00bbd684"></a> `00bbd684` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbd688"></a> `00bbd688` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd68c"></a> `00bbd68c` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd690"></a> `00bbd690` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd694"></a> `00bbd694` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bbd698"></a> `00bbd698` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd69c"></a> `00bbd69c` | `dd 6e 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbd5bc`](#insn-00bbd5bc) 範囲 `[['00bbd5bc', '00bbd5eb']]`
  - `FALL_THROUGH` [`00bbd5e8`](#insn-00bbd5e8) → [`00bbd5ec`](#insn-00bbd5ec)
- ブロック [`00bbd5ec`](#insn-00bbd5ec) 範囲 `[['00bbd5ec', '00bbd617']]`
  - `CONDITIONAL_JUMP` [`00bbd614`](#insn-00bbd614) → [`00bbd63c`](#insn-00bbd63c)
  - `FALL_THROUGH` [`00bbd614`](#insn-00bbd614) → [`00bbd618`](#insn-00bbd618)
- ブロック [`00bbd618`](#insn-00bbd618) 範囲 `[['00bbd618', '00bbd61f']]`
  - `CONDITIONAL_JUMP` [`00bbd61c`](#insn-00bbd61c) → [`00bbd63c`](#insn-00bbd63c)
  - `FALL_THROUGH` [`00bbd61c`](#insn-00bbd61c) → [`00bbd620`](#insn-00bbd620)
- ブロック [`00bbd620`](#insn-00bbd620) 範囲 `[['00bbd620', '00bbd63b']]`
  - `UNCONDITIONAL_JUMP` [`00bbd638`](#insn-00bbd638) → [`00bbd648`](#insn-00bbd648)
- ブロック [`00bbd63c`](#insn-00bbd63c) 範囲 `[['00bbd63c', '00bbd647']]`
  - `FALL_THROUGH` [`00bbd644`](#insn-00bbd644) → [`00bbd648`](#insn-00bbd648)
- ブロック [`00bbd648`](#insn-00bbd648) 範囲 `[['00bbd648', '00bbd64b']]`
  - `CONDITIONAL_JUMP` [`00bbd648`](#insn-00bbd648) → [`00bbd660`](#insn-00bbd660)
  - `FALL_THROUGH` [`00bbd648`](#insn-00bbd648) → [`00bbd64c`](#insn-00bbd64c)
- ブロック [`00bbd64c`](#insn-00bbd64c) 範囲 `[['00bbd64c', '00bbd653']]`
  - `FALL_THROUGH` [`00bbd650`](#insn-00bbd650) → [`00bbd654`](#insn-00bbd654)
- ブロック [`00bbd654`](#insn-00bbd654) 範囲 `[['00bbd654', '00bbd65f']]`
  - `FALL_THROUGH` [`00bbd65c`](#insn-00bbd65c) → [`00bbd660`](#insn-00bbd660)
- ブロック [`00bbd660`](#insn-00bbd660) 範囲 `[['00bbd660', '00bbd683']]`
  - `CONDITIONAL_JUMP` [`00bbd680`](#insn-00bbd680) → [`00bbd69c`](#insn-00bbd69c)
  - `FALL_THROUGH` [`00bbd680`](#insn-00bbd680) → [`00bbd684`](#insn-00bbd684)
- ブロック [`00bbd684`](#insn-00bbd684) 範囲 `[['00bbd684', '00bbd69b']]`
- ブロック [`00bbd69c`](#insn-00bbd69c) 範囲 `[['00bbd69c', '00bbd69f']]`

## 命令位置別の参照

- [`00bbd5c0`](#insn-00bbd5c0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5c4`](#insn-00bbd5c4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5c8`](#insn-00bbd5c8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5cc`](#insn-00bbd5cc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5fc`](#insn-00bbd5fc) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd600`](#insn-00bbd600) → [`00c5bf10`](../00c5b/00c5bf10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf10` · 推定シンボル `None` · 推定型 `None`
- [`00bbd608`](#insn-00bbd608) → `011275c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd60c`](#insn-00bbd60c) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbd610`](#insn-00bbd610) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd614`](#insn-00bbd614) → [`00bbd63c`](#insn-00bbd63c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd618`](#insn-00bbd618) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd61c`](#insn-00bbd61c) → [`00bbd63c`](#insn-00bbd63c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd620`](#insn-00bbd620) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd634`](#insn-00bbd634) → [`00c5c0d0`](../00c5c/00c5c0d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0d0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd638`](#insn-00bbd638) → [`00bbd648`](#insn-00bbd648) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd640`](#insn-00bbd640) → `002ac17b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd644`](#insn-00bbd644) → [`00c5c110`](../00c5c/00c5c110.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c110` · 推定シンボル `None` · 推定型 `None`
- [`00bbd648`](#insn-00bbd648) → [`00bbd660`](#insn-00bbd660) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd664`](#insn-00bbd664) → `011275c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd668`](#insn-00bbd668) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbd670`](#insn-00bbd670) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd678`](#insn-00bbd678) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd680`](#insn-00bbd680) → [`00bbd69c`](#insn-00bbd69c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd684`](#insn-00bbd684) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd688`](#insn-00bbd688) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd68c`](#insn-00bbd68c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd690`](#insn-00bbd690) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd69c`](#insn-00bbd69c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbd5c0`](#insn-00bbd5c0)

~~~json
{
  "source": "00bbd5c0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5c4`](#insn-00bbd5c4)

~~~json
{
  "source": "00bbd5c4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5c8`](#insn-00bbd5c8)

~~~json
{
  "source": "00bbd5c8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5cc`](#insn-00bbd5cc)

~~~json
{
  "source": "00bbd5cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5fc`](#insn-00bbd5fc)

~~~json
{
  "source": "00bbd5fc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd600`](#insn-00bbd600)

~~~json
{
  "source": "00bbd600",
  "target": "00c5bf10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd608`](#insn-00bbd608)

~~~json
{
  "source": "00bbd608",
  "target": "011275c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd60c`](#insn-00bbd60c)

~~~json
{
  "source": "00bbd60c",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd610`](#insn-00bbd610)

~~~json
{
  "source": "00bbd610",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd614`](#insn-00bbd614)

~~~json
{
  "source": "00bbd614",
  "target": "00bbd63c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd618`](#insn-00bbd618)

~~~json
{
  "source": "00bbd618",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd61c`](#insn-00bbd61c)

~~~json
{
  "source": "00bbd61c",
  "target": "00bbd63c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd620`](#insn-00bbd620)

~~~json
{
  "source": "00bbd620",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd634`](#insn-00bbd634)

~~~json
{
  "source": "00bbd634",
  "target": "00c5c0d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd638`](#insn-00bbd638)

~~~json
{
  "source": "00bbd638",
  "target": "00bbd648",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd640`](#insn-00bbd640)

~~~json
{
  "source": "00bbd640",
  "target": "002ac17b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac17b",
  "offset": 0,
  "size": 60,
  "datatype": "string",
  "bytes": "4661696c656420746f20636f6d706c6574652046757475726520617320697420",
  "capture_start": "002ac17b",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbd644`](#insn-00bbd644)

~~~json
{
  "source": "00bbd644",
  "target": "00c5c110",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd648`](#insn-00bbd648)

~~~json
{
  "source": "00bbd648",
  "target": "00bbd660",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd664`](#insn-00bbd664)

~~~json
{
  "source": "00bbd664",
  "target": "011275c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd668`](#insn-00bbd668)

~~~json
{
  "source": "00bbd668",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd670`](#insn-00bbd670)

~~~json
{
  "source": "00bbd670",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd678`](#insn-00bbd678)

~~~json
{
  "source": "00bbd678",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd680`](#insn-00bbd680)

~~~json
{
  "source": "00bbd680",
  "target": "00bbd69c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd684`](#insn-00bbd684)

~~~json
{
  "source": "00bbd684",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd688`](#insn-00bbd688)

~~~json
{
  "source": "00bbd688",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd68c`](#insn-00bbd68c)

~~~json
{
  "source": "00bbd68c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd690`](#insn-00bbd690)

~~~json
{
  "source": "00bbd690",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd69c`](#insn-00bbd69c)

~~~json
{
  "source": "00bbd69c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
