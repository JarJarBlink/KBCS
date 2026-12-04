# 00bcacd8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcaa54`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa54.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-851bfb612bf1c0b3b277568b72ff2eae)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcacd8",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_13remote_config10ConfigInfoEZNS0_26CompleteWithResultInternalIS3_EEvRKNS_12FutureHandleEiPKcRKT_EUlPS3_E_EEvS7_iS9_RKT0_",
  "size": 300,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "498cacb5d74001ef14cad885cc2bccbc56eb95a2ccb46b6d0b948e122b5f8abf",
  "source_text_sha256": "498cacb5d74001ef14cad885cc2bccbc56eb95a2ccb46b6d0b948e122b5f8abf",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcacd8",
        "00bcae03"
      ]
    ],
    "bytes_sha256": "e8deb75fc5b4e0a8f74907870e743cb925b24827a0c80bc41251f7f5ca19d4b2",
    "instruction_count": 75,
    "instruction_bytes": 300,
    "body_bytes": 300,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5ec00](../00c5e/00c5ec00.md)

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

## 疑似コード / UTF-8 2296 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_13remote_config10ConfigInfoEZNS0_26CompleteWithResultInternalIS3_EEvRKNS_12FutureHandleEiPKcRKT_EUlPS3_E_EEvS7_iS9_RKT0_
               (long *param_1,undefined8 *param_2,undefined4 param_3,undefined8 param_4,
               undefined8 *param_5)

{
  int iVar1;
  long lVar2;
  undefined8 *puVar3;
  ulong uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  
  _ZN8firebase5Mutex7AcquireEv(param_1 + 1);
  lVar2 = _ZN8firebase26ReferenceCountedFutureImpl17BackingFromHandleEm(param_1,*param_2);
  if (lVar2 == 0) {
                    /* try { // try from 00bcadd4 to 00ccaec7 has its CatchHandler @ 00bcadd4
                       catch() { ... } // from try @ 00bcadd4 with catch @ 00bcadd4
                       catch() { ... } // from try @ 00bcaf1c with catch @ 00bcadd4
                       catch() { ... } // from try @ 00bcb000 with catch @ 00bcadd4
                       catch() { ... } // from try @ 00bcb0d8 with catch @ 00bcadd4 */
    _ZN8firebase5Mutex7ReleaseEv(param_1 + 1);
    return;
  }
  iVar1 = (**(code **)(*param_1 + 0x20))(param_1,param_2);
  if (iVar1 != 1) {
    _ZN8firebase9LogAssertEPKcz("GetFutureStatus(handle) == kFutureStatusPending");
  }
  _ZN8firebase26ReferenceCountedFutureImpl15SetBackingErrorEPNS_17FutureBackingDataEiPKc
            (param_1,lVar2,param_3,param_4);
  puVar3 = (undefined8 *)
           _ZN8firebase26ReferenceCountedFutureImpl11BackingDataEPNS_17FutureBackingDataE
                     (param_1,lVar2);
  uVar6 = *param_5;
  uVar5 = param_5[2];
  puVar3[1] = param_5[1];
  *puVar3 = uVar6;
  puVar3[2] = uVar5;
  _ZN8firebase26ReferenceCountedFutureImpl14CompleteHandleERKNS_12FutureHandleE(param_1,param_2);
  _ZN8firebase26ReferenceCountedFutureImpl13CompleteProxyEPNS_17FutureBackingDataE(param_1,lVar2);
  _ZN8firebase26ReferenceCountedFutureImpl27ReleaseMutexAndRunCallbacksERKNS_12FutureHandleE
            (param_1,param_2);
  uVar4 = _ZNK8firebase26ReferenceCountedFutureImpl11is_orphanedEv(param_1);
  if ((uVar4 & 1) != 0) {
                    /* WARNING: Could not recover jumptable at 0x00bcadcc. Too many branches */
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
<a id="insn-00bcacd8"></a> `00bcacd8` | `f9 0f 1b f8` | str x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bcacdc"></a> `00bcacdc` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcace0"></a> `00bcace0` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcace4"></a> `00bcace4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcace8"></a> `00bcace8` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcacec"></a> `00bcacec` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bcacf0"></a> `00bcacf0` | `19 20 00 91` | add x25,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bcacf4"></a> `00bcacf4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcacf8"></a> `00bcacf8` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcacfc"></a> `00bcacfc` | `f5 03 04 aa` | mov x21,x4 | `FALL_THROUGH`
<a id="insn-00bcad00"></a> `00bcad00` | `f7 03 03 aa` | mov x23,x3 | `FALL_THROUGH`
<a id="insn-00bcad04"></a> `00bcad04` | `f8 03 02 2a` | mov w24,w2 | `FALL_THROUGH`
<a id="insn-00bcad08"></a> `00bcad08` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bcad0c"></a> `00bcad0c` | `09 44 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad10"></a> `00bcad10` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00bcad14"></a> `00bcad14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad18"></a> `00bcad18` | `26 45 02 94` | bl 0x00c5c1b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad1c"></a> `00bcad1c` | `a0 05 00 b4` | cbz x0,0x00bcadd0 | `CONDITIONAL_JUMP`
<a id="insn-00bcad20"></a> `00bcad20` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcad24"></a> `00bcad24` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcad28"></a> `00bcad28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad2c"></a> `00bcad2c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcad30"></a> `00bcad30` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bcad34"></a> `00bcad34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcad38"></a> `00bcad38` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bcad3c"></a> `00bcad3c` | `80 00 00 54` | b.eq 0x00bcad4c | `CONDITIONAL_JUMP`
<a id="insn-00bcad40"></a> `00bcad40` | `e0 b6 ff b0` | adrp x0,0x2a7000 | `FALL_THROUGH`
<a id="insn-00bcad44"></a> `00bcad44` | `00 20 03 91` | add x0,x0,#0xc8 | `FALL_THROUGH`
<a id="insn-00bcad48"></a> `00bcad48` | `7a 45 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad4c"></a> `00bcad4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad50"></a> `00bcad50` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcad54"></a> `00bcad54` | `e2 03 18 2a` | mov w2,w24 | `FALL_THROUGH`
<a id="insn-00bcad58"></a> `00bcad58` | `e3 03 17 aa` | mov x3,x23 | `FALL_THROUGH`
<a id="insn-00bcad5c"></a> `00bcad5c` | `11 45 02 94` | bl 0x00c5c1a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad60"></a> `00bcad60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad64"></a> `00bcad64` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcad68"></a> `00bcad68` | `fe 44 02 94` | bl 0x00c5c160 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad6c"></a> `00bcad6c` | `a0 02 c0 3d` | ldr q0,[x21] | `FALL_THROUGH`
<a id="insn-00bcad70"></a> `00bcad70` | `a8 0a 40 f9` | ldr x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bcad74"></a> `00bcad74` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcad78"></a> `00bcad78` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-00bcad7c"></a> `00bcad7c` | `08 08 00 f9` | str x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bcad80"></a> `00bcad80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad84"></a> `00bcad84` | `03 45 02 94` | bl 0x00c5c190 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad88"></a> `00bcad88` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad8c"></a> `00bcad8c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcad90"></a> `00bcad90` | `fc 44 02 94` | bl 0x00c5c180 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad94"></a> `00bcad94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcad98"></a> `00bcad98` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcad9c"></a> `00bcad9c` | `09 45 02 94` | bl 0x00c5c1c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcada0"></a> `00bcada0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcada4"></a> `00bcada4` | `7f 45 02 94` | bl 0x00c5c3a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcada8"></a> `00bcada8` | `20 02 00 36` | tbz w0,#0x0,0x00bcadec | `CONDITIONAL_JUMP`
<a id="insn-00bcadac"></a> `00bcadac` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcadb0"></a> `00bcadb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcadb4"></a> `00bcadb4` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcadb8"></a> `00bcadb8` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcadbc"></a> `00bcadbc` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bcadc0"></a> `00bcadc0` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcadc4"></a> `00bcadc4` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcadc8"></a> `00bcadc8` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bcadcc"></a> `00bcadcc` | `20 00 1f d6` | br x1 | `COMPUTED_JUMP`
<a id="insn-00bcadd0"></a> `00bcadd0` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcadd4"></a> `00bcadd4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcadd8"></a> `00bcadd8` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcaddc"></a> `00bcaddc` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcade0"></a> `00bcade0` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcade4"></a> `00bcade4` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bcade8"></a> `00bcade8` | `d6 43 02 14` | b 0x00c5bd40 | `CALL_TERMINATOR`
<a id="insn-00bcadec"></a> `00bcadec` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcadf0"></a> `00bcadf0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcadf4"></a> `00bcadf4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcadf8"></a> `00bcadf8` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcadfc"></a> `00bcadfc` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bcae00"></a> `00bcae00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcacd8`](#insn-00bcacd8) 範囲 `[['00bcacd8', '00bcad1f']]`
  - `CONDITIONAL_JUMP` [`00bcad1c`](#insn-00bcad1c) → [`00bcadd0`](#insn-00bcadd0)
  - `FALL_THROUGH` [`00bcad1c`](#insn-00bcad1c) → [`00bcad20`](#insn-00bcad20)
- ブロック [`00bcad20`](#insn-00bcad20) 範囲 `[['00bcad20', '00bcad3f']]`
  - `CONDITIONAL_JUMP` [`00bcad3c`](#insn-00bcad3c) → [`00bcad4c`](#insn-00bcad4c)
  - `FALL_THROUGH` [`00bcad3c`](#insn-00bcad3c) → [`00bcad40`](#insn-00bcad40)
- ブロック [`00bcad40`](#insn-00bcad40) 範囲 `[['00bcad40', '00bcad4b']]`
  - `FALL_THROUGH` [`00bcad48`](#insn-00bcad48) → [`00bcad4c`](#insn-00bcad4c)
- ブロック [`00bcad4c`](#insn-00bcad4c) 範囲 `[['00bcad4c', '00bcadab']]`
  - `CONDITIONAL_JUMP` [`00bcada8`](#insn-00bcada8) → [`00bcadec`](#insn-00bcadec)
  - `FALL_THROUGH` [`00bcada8`](#insn-00bcada8) → [`00bcadac`](#insn-00bcadac)
- ブロック [`00bcadac`](#insn-00bcadac) 範囲 `[['00bcadac', '00bcadcf']]`
- ブロック [`00bcadd0`](#insn-00bcadd0) 範囲 `[['00bcadd0', '00bcadd3']]`
  - `FALL_THROUGH` [`00bcadd0`](#insn-00bcadd0) → [`00bcadd4`](#insn-00bcadd4)
- ブロック [`00bcadd4`](#insn-00bcadd4) 範囲 `[['00bcadd4', '00bcadeb']]`
- ブロック [`00bcadec`](#insn-00bcadec) 範囲 `[['00bcadec', '00bcae03']]`

## 命令位置別の参照

- [`00bcacd8`](#insn-00bcacd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacdc`](#insn-00bcacdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcace0`](#insn-00bcace0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcace4`](#insn-00bcace4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcace8`](#insn-00bcace8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad0c`](#insn-00bcad0c) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bcad18`](#insn-00bcad18) → [`00c5c1b0`](../00c5c/00c5c1b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad1c`](#insn-00bcad1c) → [`00bcadd0`](#insn-00bcadd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad3c`](#insn-00bcad3c) → [`00bcad4c`](#insn-00bcad4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad44`](#insn-00bcad44) → `002a70c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcad48`](#insn-00bcad48) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bcad5c`](#insn-00bcad5c) → [`00c5c1a0`](../00c5c/00c5c1a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1a0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad68`](#insn-00bcad68) → [`00c5c160`](../00c5c/00c5c160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c160` · 推定シンボル `None` · 推定型 `None`
- [`00bcad84`](#insn-00bcad84) → [`00c5c190`](../00c5c/00c5c190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c190` · 推定シンボル `None` · 推定型 `None`
- [`00bcad90`](#insn-00bcad90) → [`00c5c180`](../00c5c/00c5c180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c180` · 推定シンボル `None` · 推定型 `None`
- [`00bcad9c`](#insn-00bcad9c) → [`00c5c1c0`](../00c5c/00c5c1c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c1c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcada4`](#insn-00bcada4) → [`00c5c3a0`](../00c5c/00c5c3a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3a0` · 推定シンボル `None` · 推定型 `None`
- [`00bcada8`](#insn-00bcada8) → [`00bcadec`](#insn-00bcadec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadb4`](#insn-00bcadb4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadb8`](#insn-00bcadb8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadc0`](#insn-00bcadc0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadc4`](#insn-00bcadc4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadd0`](#insn-00bcadd0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadd4`](#insn-00bcadd4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadd8`](#insn-00bcadd8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcaddc`](#insn-00bcaddc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcade8`](#insn-00bcade8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bcadec`](#insn-00bcadec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadf0`](#insn-00bcadf0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadf4`](#insn-00bcadf4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadf8`](#insn-00bcadf8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcacd8`](#insn-00bcacd8)

~~~json
{
  "source": "00bcacd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacdc`](#insn-00bcacdc)

~~~json
{
  "source": "00bcacdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcace0`](#insn-00bcace0)

~~~json
{
  "source": "00bcace0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcace4`](#insn-00bcace4)

~~~json
{
  "source": "00bcace4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcace8`](#insn-00bcace8)

~~~json
{
  "source": "00bcace8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad0c`](#insn-00bcad0c)

~~~json
{
  "source": "00bcad0c",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad18`](#insn-00bcad18)

~~~json
{
  "source": "00bcad18",
  "target": "00c5c1b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad1c`](#insn-00bcad1c)

~~~json
{
  "source": "00bcad1c",
  "target": "00bcadd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad3c`](#insn-00bcad3c)

~~~json
{
  "source": "00bcad3c",
  "target": "00bcad4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad44`](#insn-00bcad44)

~~~json
{
  "source": "00bcad44",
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
- 参照命令 [`00bcad48`](#insn-00bcad48)

~~~json
{
  "source": "00bcad48",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad5c`](#insn-00bcad5c)

~~~json
{
  "source": "00bcad5c",
  "target": "00c5c1a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad68`](#insn-00bcad68)

~~~json
{
  "source": "00bcad68",
  "target": "00c5c160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad84`](#insn-00bcad84)

~~~json
{
  "source": "00bcad84",
  "target": "00c5c190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad90`](#insn-00bcad90)

~~~json
{
  "source": "00bcad90",
  "target": "00c5c180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad9c`](#insn-00bcad9c)

~~~json
{
  "source": "00bcad9c",
  "target": "00c5c1c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcada4`](#insn-00bcada4)

~~~json
{
  "source": "00bcada4",
  "target": "00c5c3a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcada8`](#insn-00bcada8)

~~~json
{
  "source": "00bcada8",
  "target": "00bcadec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadb4`](#insn-00bcadb4)

~~~json
{
  "source": "00bcadb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadb8`](#insn-00bcadb8)

~~~json
{
  "source": "00bcadb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadc0`](#insn-00bcadc0)

~~~json
{
  "source": "00bcadc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadc4`](#insn-00bcadc4)

~~~json
{
  "source": "00bcadc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadd0`](#insn-00bcadd0)

~~~json
{
  "source": "00bcadd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadd4`](#insn-00bcadd4)

~~~json
{
  "source": "00bcadd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadd8`](#insn-00bcadd8)

~~~json
{
  "source": "00bcadd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcaddc`](#insn-00bcaddc)

~~~json
{
  "source": "00bcaddc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcade8`](#insn-00bcade8)

~~~json
{
  "source": "00bcade8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcadec`](#insn-00bcadec)

~~~json
{
  "source": "00bcadec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadf0`](#insn-00bcadf0)

~~~json
{
  "source": "00bcadf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadf4`](#insn-00bcadf4)

~~~json
{
  "source": "00bcadf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadf8`](#insn-00bcadf8)

~~~json
{
  "source": "00bcadf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
