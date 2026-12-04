# 00bdfd8c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdfb08`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfb08.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-19364ae7d5541118e574623d2f273a42)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdfd8c",
  "name": "_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE",
  "size": 208,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8106d2783c059de8de8aab32f0ae40cea4716be585cdf6b24e52ebef59bf94fc",
  "source_text_sha256": "8106d2783c059de8de8aab32f0ae40cea4716be585cdf6b24e52ebef59bf94fc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdfd8c",
        "00bdfe5b"
      ]
    ],
    "bytes_sha256": "eb1e72429cc921ce180cc9f4b5ff1746b7b6e7e88bcd3814fe9a8eebf20ae80a",
    "instruction_count": 52,
    "instruction_bytes": 208,
    "body_bytes": 208,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f1e0](../00c5f/00c5f1e0.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5f040](../00c5f/00c5f040.md)
- [00c5f1c0](../00c5f/00c5f1c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1527 bytes

~~~c

undefined8
_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
          (undefined8 param_1,undefined8 param_2,undefined8 param_3)

{
  void *pvVar1;
  long lVar2;
  int iVar3;
  undefined8 uVar4;
  undefined1 auStack_68 [16];
  ulong local_58;
  undefined8 local_50;
  void *local_48;
  undefined1 auStack_40 [8];
  long local_38;
  
  lVar2 = tpidr_el0;
  local_38 = *(long *)(lVar2 + 0x28);
  local_50 = 0;
  local_48 = (void *)0x0;
  local_58 = 0;
  iVar3 = _ZN8firebase4auth30CheckAndClearJniAuthExceptionsEP7_JNIEnvPNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
                    (param_1,&local_58);
  if (iVar3 == 0) {
    uVar4 = 0;
  }
  else {
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_68,param_3);
    pvVar1 = (void *)((ulong)&local_58 | 1);
    if ((local_58 & 1) != 0) {
      pvVar1 = local_48;
    }
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvSC_iSE_RKT0_
              (param_2,auStack_68,iVar3,pvVar1,auStack_40);
    _ZN8firebase12FutureHandleD2Ev(auStack_68);
    uVar4 = 1;
  }
  if ((local_58 & 1) != 0) {
    _ZdlPv(local_48);
  }
  if (*(long *)(lVar2 + 0x28) == local_38) {
    return uVar4;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdfd8c"></a> `00bdfd8c` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bdfd90"></a> `00bdfd90` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdfd94"></a> `00bdfd94` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdfd98"></a> `00bdfd98` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdfd9c"></a> `00bdfd9c` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bdfda0"></a> `00bdfda0` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdfda4"></a> `00bdfda4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfda8"></a> `00bdfda8` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bdfdac"></a> `00bdfdac` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bdfdb0"></a> `00bdfdb0` | `a8 83 1d f8` | stur x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bdfdb4"></a> `00bdfdb4` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdfdb8"></a> `00bdfdb8` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdfdbc"></a> `00bdfdbc` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfdc0"></a> `00bdfdc0` | `a0 fc 01 94` | bl 0x00c5f040 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfdc4"></a> `00bdfdc4` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdfdc8"></a> `00bdfdc8` | `00 04 00 34` | cbz w0,0x00bdfe48 | `CONDITIONAL_JUMP`
<a id="insn-00bdfdcc"></a> `00bdfdcc` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfdd0"></a> `00bdfdd0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdfdd4"></a> `00bdfdd4` | `d7 f0 01 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfdd8"></a> `00bdfdd8` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdfddc"></a> `00bdfddc` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfde0"></a> `00bdfde0` | `ea 63 00 91` | add x10,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bdfde4"></a> `00bdfde4` | `4a 01 40 b2` | orr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bdfde8"></a> `00bdfde8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdfdec"></a> `00bdfdec` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bdfdf0"></a> `00bdfdf0` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfdf4"></a> `00bdfdf4` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bdfdf8"></a> `00bdfdf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdfdfc"></a> `00bdfdfc` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00bdfe00"></a> `00bdfe00` | `f0 fc 01 94` | bl 0x00c5f1c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfe04"></a> `00bdfe04` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bdfe08"></a> `00bdfe08` | `ee ef 01 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfe0c"></a> `00bdfe0c` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-00bdfe10"></a> `00bdfe10` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdfe14"></a> `00bdfe14` | `68 00 00 36` | tbz w8,#0x0,0x00bdfe20 | `CONDITIONAL_JUMP`
<a id="insn-00bdfe18"></a> `00bdfe18` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfe1c"></a> `00bdfe1c` | `f1 e4 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfe20"></a> `00bdfe20` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfe24"></a> `00bdfe24` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bdfe28"></a> `00bdfe28` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bdfe2c"></a> `00bdfe2c` | `61 01 00 54` | b.ne 0x00bdfe58 | `CONDITIONAL_JUMP`
<a id="insn-00bdfe30"></a> `00bdfe30` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bdfe34"></a> `00bdfe34` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdfe38"></a> `00bdfe38` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdfe3c"></a> `00bdfe3c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdfe40"></a> `00bdfe40` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bdfe44"></a> `00bdfe44` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdfe48"></a> `00bdfe48` | `f3 03 1f 2a` | mov w19,wzr | `FALL_THROUGH`
<a id="insn-00bdfe4c"></a> `00bdfe4c` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdfe50"></a> `00bdfe50` | `48 fe 07 37` | tbnz w8,#0x0,0x00bdfe18 | `CONDITIONAL_JUMP`
<a id="insn-00bdfe54"></a> `00bdfe54` | `f3 ff ff 17` | b 0x00bdfe20 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdfe58"></a> `00bdfe58` | `ee e4 01 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdfd8c`](#insn-00bdfd8c) 範囲 `[['00bdfd8c', '00bdfdcb']]`
  - `CONDITIONAL_JUMP` [`00bdfdc8`](#insn-00bdfdc8) → [`00bdfe48`](#insn-00bdfe48)
  - `FALL_THROUGH` [`00bdfdc8`](#insn-00bdfdc8) → [`00bdfdcc`](#insn-00bdfdcc)
- ブロック [`00bdfdcc`](#insn-00bdfdcc) 範囲 `[['00bdfdcc', '00bdfe17']]`
  - `CONDITIONAL_JUMP` [`00bdfe14`](#insn-00bdfe14) → [`00bdfe20`](#insn-00bdfe20)
  - `FALL_THROUGH` [`00bdfe14`](#insn-00bdfe14) → [`00bdfe18`](#insn-00bdfe18)
- ブロック [`00bdfe18`](#insn-00bdfe18) 範囲 `[['00bdfe18', '00bdfe1f']]`
  - `FALL_THROUGH` [`00bdfe1c`](#insn-00bdfe1c) → [`00bdfe20`](#insn-00bdfe20)
- ブロック [`00bdfe20`](#insn-00bdfe20) 範囲 `[['00bdfe20', '00bdfe2f']]`
  - `CONDITIONAL_JUMP` [`00bdfe2c`](#insn-00bdfe2c) → [`00bdfe58`](#insn-00bdfe58)
  - `FALL_THROUGH` [`00bdfe2c`](#insn-00bdfe2c) → [`00bdfe30`](#insn-00bdfe30)
- ブロック [`00bdfe30`](#insn-00bdfe30) 範囲 `[['00bdfe30', '00bdfe47']]`
- ブロック [`00bdfe48`](#insn-00bdfe48) 範囲 `[['00bdfe48', '00bdfe53']]`
  - `CONDITIONAL_JUMP` [`00bdfe50`](#insn-00bdfe50) → [`00bdfe18`](#insn-00bdfe18)
  - `FALL_THROUGH` [`00bdfe50`](#insn-00bdfe50) → [`00bdfe54`](#insn-00bdfe54)
- ブロック [`00bdfe54`](#insn-00bdfe54) 範囲 `[['00bdfe54', '00bdfe57']]`
  - `UNCONDITIONAL_JUMP` [`00bdfe54`](#insn-00bdfe54) → [`00bdfe20`](#insn-00bdfe20)
- ブロック [`00bdfe58`](#insn-00bdfe58) 範囲 `[['00bdfe58', '00bdfe5b']]`

## 命令位置別の参照

- [`00bdfd90`](#insn-00bdfd90) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd94`](#insn-00bdfd94) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfd98`](#insn-00bdfd98) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdb0`](#insn-00bdfdb0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdb4`](#insn-00bdfdb4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdb8`](#insn-00bdfdb8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdc0`](#insn-00bdfdc0) → [`00c5f040`](../00c5f/00c5f040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f040` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdc8`](#insn-00bdfdc8) → [`00bdfe48`](#insn-00bdfe48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdd4`](#insn-00bdfdd4) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bdfdd8`](#insn-00bdfdd8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfddc`](#insn-00bdfddc) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe00`](#insn-00bdfe00) → [`00c5f1c0`](../00c5f/00c5f1c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f1c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe08`](#insn-00bdfe08) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe10`](#insn-00bdfe10) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe14`](#insn-00bdfe14) → [`00bdfe20`](#insn-00bdfe20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe18`](#insn-00bdfe18) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe1c`](#insn-00bdfe1c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe24`](#insn-00bdfe24) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe2c`](#insn-00bdfe2c) → [`00bdfe58`](#insn-00bdfe58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe34`](#insn-00bdfe34) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe38`](#insn-00bdfe38) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe3c`](#insn-00bdfe3c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe4c`](#insn-00bdfe4c) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe50`](#insn-00bdfe50) → [`00bdfe18`](#insn-00bdfe18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe54`](#insn-00bdfe54) → [`00bdfe20`](#insn-00bdfe20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfe58`](#insn-00bdfe58) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdfd90`](#insn-00bdfd90)

~~~json
{
  "source": "00bdfd90",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd94`](#insn-00bdfd94)

~~~json
{
  "source": "00bdfd94",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfd98`](#insn-00bdfd98)

~~~json
{
  "source": "00bdfd98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfdb0`](#insn-00bdfdb0)

~~~json
{
  "source": "00bdfdb0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfdb4`](#insn-00bdfdb4)

~~~json
{
  "source": "00bdfdb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfdb8`](#insn-00bdfdb8)

~~~json
{
  "source": "00bdfdb8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfdc0`](#insn-00bdfdc0)

~~~json
{
  "source": "00bdfdc0",
  "target": "00c5f040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfdc8`](#insn-00bdfdc8)

~~~json
{
  "source": "00bdfdc8",
  "target": "00bdfe48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfdd4`](#insn-00bdfdd4)

~~~json
{
  "source": "00bdfdd4",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfdd8`](#insn-00bdfdd8)

~~~json
{
  "source": "00bdfdd8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfddc`](#insn-00bdfddc)

~~~json
{
  "source": "00bdfddc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe00`](#insn-00bdfe00)

~~~json
{
  "source": "00bdfe00",
  "target": "00c5f1c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfe08`](#insn-00bdfe08)

~~~json
{
  "source": "00bdfe08",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfe10`](#insn-00bdfe10)

~~~json
{
  "source": "00bdfe10",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe14`](#insn-00bdfe14)

~~~json
{
  "source": "00bdfe14",
  "target": "00bdfe20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe18`](#insn-00bdfe18)

~~~json
{
  "source": "00bdfe18",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe1c`](#insn-00bdfe1c)

~~~json
{
  "source": "00bdfe1c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdfe24`](#insn-00bdfe24)

~~~json
{
  "source": "00bdfe24",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe2c`](#insn-00bdfe2c)

~~~json
{
  "source": "00bdfe2c",
  "target": "00bdfe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe34`](#insn-00bdfe34)

~~~json
{
  "source": "00bdfe34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe38`](#insn-00bdfe38)

~~~json
{
  "source": "00bdfe38",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe3c`](#insn-00bdfe3c)

~~~json
{
  "source": "00bdfe3c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe4c`](#insn-00bdfe4c)

~~~json
{
  "source": "00bdfe4c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe50`](#insn-00bdfe50)

~~~json
{
  "source": "00bdfe50",
  "target": "00bdfe18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe54`](#insn-00bdfe54)

~~~json
{
  "source": "00bdfe54",
  "target": "00bdfe20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfe58`](#insn-00bdfe58)

~~~json
{
  "source": "00bdfe58",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
