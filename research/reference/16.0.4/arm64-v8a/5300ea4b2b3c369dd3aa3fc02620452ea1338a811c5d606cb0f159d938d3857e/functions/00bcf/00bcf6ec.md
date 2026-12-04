# 00bcf6ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcf468`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf468.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-7de63251d861eb59e73af500b4a2dea6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcf6ec",
  "name": "_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE",
  "size": 208,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f1972233d01960d991acfb76780df89442ca7d16d04704d64aa4b32dab9248d",
  "source_text_sha256": "9f1972233d01960d991acfb76780df89442ca7d16d04704d64aa4b32dab9248d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcf6ec",
        "00bcf7bb"
      ]
    ],
    "bytes_sha256": "a73ff78ff1a862b78b772a0f08dc3a758f9dfdf200e5205df90ce5c5ed2ee584",
    "instruction_count": 52,
    "instruction_bytes": 208,
    "body_bytes": 208,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f000](../00c5f/00c5f000.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5eef0](../00c5e/00c5eef0.md)
- [00c5f040](../00c5f/00c5f040.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1431 bytes

~~~c

undefined8
_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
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
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10AuthResultEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS7_iS9_RKT0_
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
<a id="insn-00bcf6ec"></a> `00bcf6ec` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcf6f0"></a> `00bcf6f0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf6f4"></a> `00bcf6f4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf6f8"></a> `00bcf6f8` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcf6fc"></a> `00bcf6fc` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcf700"></a> `00bcf700` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcf704"></a> `00bcf704` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf708"></a> `00bcf708` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bcf70c"></a> `00bcf70c` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcf710"></a> `00bcf710` | `a8 83 1d f8` | stur x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bcf714"></a> `00bcf714` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcf718"></a> `00bcf718` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcf71c"></a> `00bcf71c` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf720"></a> `00bcf720` | `48 3e 02 94` | bl 0x00c5f040 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf724"></a> `00bcf724` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bcf728"></a> `00bcf728` | `00 04 00 34` | cbz w0,0x00bcf7a8 | `CONDITIONAL_JUMP`
<a id="insn-00bcf72c"></a> `00bcf72c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf730"></a> `00bcf730` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcf734"></a> `00bcf734` | `7f 32 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf738"></a> `00bcf738` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcf73c"></a> `00bcf73c` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf740"></a> `00bcf740` | `ea 63 00 91` | add x10,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcf744"></a> `00bcf744` | `4a 01 40 b2` | orr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bcf748"></a> `00bcf748` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcf74c"></a> `00bcf74c` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bcf750"></a> `00bcf750` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf754"></a> `00bcf754` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcf758"></a> `00bcf758` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcf75c"></a> `00bcf75c` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00bcf760"></a> `00bcf760` | `e4 3d 02 94` | bl 0x00c5eef0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf764"></a> `00bcf764` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcf768"></a> `00bcf768` | `96 31 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf76c"></a> `00bcf76c` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-00bcf770"></a> `00bcf770` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcf774"></a> `00bcf774` | `68 00 00 36` | tbz w8,#0x0,0x00bcf780 | `CONDITIONAL_JUMP`
<a id="insn-00bcf778"></a> `00bcf778` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf77c"></a> `00bcf77c` | `99 26 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcf780"></a> `00bcf780` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bcf784"></a> `00bcf784` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bcf788"></a> `00bcf788` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcf78c"></a> `00bcf78c` | `61 01 00 54` | b.ne 0x00bcf7b8 | `CONDITIONAL_JUMP`
<a id="insn-00bcf790"></a> `00bcf790` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bcf794"></a> `00bcf794` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcf798"></a> `00bcf798` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf79c"></a> `00bcf79c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf7a0"></a> `00bcf7a0` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcf7a4"></a> `00bcf7a4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcf7a8"></a> `00bcf7a8` | `f3 03 1f 2a` | mov w19,wzr | `FALL_THROUGH`
<a id="insn-00bcf7ac"></a> `00bcf7ac` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcf7b0"></a> `00bcf7b0` | `48 fe 07 37` | tbnz w8,#0x0,0x00bcf778 | `CONDITIONAL_JUMP`
<a id="insn-00bcf7b4"></a> `00bcf7b4` | `f3 ff ff 17` | b 0x00bcf780 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcf7b8"></a> `00bcf7b8` | `96 26 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcf6ec`](#insn-00bcf6ec) 範囲 `[['00bcf6ec', '00bcf72b']]`
  - `CONDITIONAL_JUMP` [`00bcf728`](#insn-00bcf728) → [`00bcf7a8`](#insn-00bcf7a8)
  - `FALL_THROUGH` [`00bcf728`](#insn-00bcf728) → [`00bcf72c`](#insn-00bcf72c)
- ブロック [`00bcf72c`](#insn-00bcf72c) 範囲 `[['00bcf72c', '00bcf777']]`
  - `CONDITIONAL_JUMP` [`00bcf774`](#insn-00bcf774) → [`00bcf780`](#insn-00bcf780)
  - `FALL_THROUGH` [`00bcf774`](#insn-00bcf774) → [`00bcf778`](#insn-00bcf778)
- ブロック [`00bcf778`](#insn-00bcf778) 範囲 `[['00bcf778', '00bcf77f']]`
  - `FALL_THROUGH` [`00bcf77c`](#insn-00bcf77c) → [`00bcf780`](#insn-00bcf780)
- ブロック [`00bcf780`](#insn-00bcf780) 範囲 `[['00bcf780', '00bcf78f']]`
  - `CONDITIONAL_JUMP` [`00bcf78c`](#insn-00bcf78c) → [`00bcf7b8`](#insn-00bcf7b8)
  - `FALL_THROUGH` [`00bcf78c`](#insn-00bcf78c) → [`00bcf790`](#insn-00bcf790)
- ブロック [`00bcf790`](#insn-00bcf790) 範囲 `[['00bcf790', '00bcf7a7']]`
- ブロック [`00bcf7a8`](#insn-00bcf7a8) 範囲 `[['00bcf7a8', '00bcf7b3']]`
  - `CONDITIONAL_JUMP` [`00bcf7b0`](#insn-00bcf7b0) → [`00bcf778`](#insn-00bcf778)
  - `FALL_THROUGH` [`00bcf7b0`](#insn-00bcf7b0) → [`00bcf7b4`](#insn-00bcf7b4)
- ブロック [`00bcf7b4`](#insn-00bcf7b4) 範囲 `[['00bcf7b4', '00bcf7b7']]`
  - `UNCONDITIONAL_JUMP` [`00bcf7b4`](#insn-00bcf7b4) → [`00bcf780`](#insn-00bcf780)
- ブロック [`00bcf7b8`](#insn-00bcf7b8) 範囲 `[['00bcf7b8', '00bcf7bb']]`

## 命令位置別の参照

- [`00bcf6f0`](#insn-00bcf6f0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf6f4`](#insn-00bcf6f4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf6f8`](#insn-00bcf6f8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf710`](#insn-00bcf710) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf714`](#insn-00bcf714) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf718`](#insn-00bcf718) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf720`](#insn-00bcf720) → [`00c5f040`](../00c5f/00c5f040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f040` · 推定シンボル `None` · 推定型 `None`
- [`00bcf728`](#insn-00bcf728) → [`00bcf7a8`](#insn-00bcf7a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf734`](#insn-00bcf734) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcf738`](#insn-00bcf738) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf73c`](#insn-00bcf73c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf760`](#insn-00bcf760) → [`00c5eef0`](../00c5e/00c5eef0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eef0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf768`](#insn-00bcf768) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf770`](#insn-00bcf770) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf774`](#insn-00bcf774) → [`00bcf780`](#insn-00bcf780) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf778`](#insn-00bcf778) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf77c`](#insn-00bcf77c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcf784`](#insn-00bcf784) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf78c`](#insn-00bcf78c) → [`00bcf7b8`](#insn-00bcf7b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf794`](#insn-00bcf794) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf798`](#insn-00bcf798) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf79c`](#insn-00bcf79c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf7ac`](#insn-00bcf7ac) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf7b0`](#insn-00bcf7b0) → [`00bcf778`](#insn-00bcf778) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf7b4`](#insn-00bcf7b4) → [`00bcf780`](#insn-00bcf780) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf7b8`](#insn-00bcf7b8) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcf6f0`](#insn-00bcf6f0)

~~~json
{
  "source": "00bcf6f0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf6f4`](#insn-00bcf6f4)

~~~json
{
  "source": "00bcf6f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf6f8`](#insn-00bcf6f8)

~~~json
{
  "source": "00bcf6f8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf710`](#insn-00bcf710)

~~~json
{
  "source": "00bcf710",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf714`](#insn-00bcf714)

~~~json
{
  "source": "00bcf714",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf718`](#insn-00bcf718)

~~~json
{
  "source": "00bcf718",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf720`](#insn-00bcf720)

~~~json
{
  "source": "00bcf720",
  "target": "00c5f040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf728`](#insn-00bcf728)

~~~json
{
  "source": "00bcf728",
  "target": "00bcf7a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf734`](#insn-00bcf734)

~~~json
{
  "source": "00bcf734",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf738`](#insn-00bcf738)

~~~json
{
  "source": "00bcf738",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf73c`](#insn-00bcf73c)

~~~json
{
  "source": "00bcf73c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf760`](#insn-00bcf760)

~~~json
{
  "source": "00bcf760",
  "target": "00c5eef0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf768`](#insn-00bcf768)

~~~json
{
  "source": "00bcf768",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf770`](#insn-00bcf770)

~~~json
{
  "source": "00bcf770",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf774`](#insn-00bcf774)

~~~json
{
  "source": "00bcf774",
  "target": "00bcf780",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf778`](#insn-00bcf778)

~~~json
{
  "source": "00bcf778",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf77c`](#insn-00bcf77c)

~~~json
{
  "source": "00bcf77c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcf784`](#insn-00bcf784)

~~~json
{
  "source": "00bcf784",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf78c`](#insn-00bcf78c)

~~~json
{
  "source": "00bcf78c",
  "target": "00bcf7b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf794`](#insn-00bcf794)

~~~json
{
  "source": "00bcf794",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf798`](#insn-00bcf798)

~~~json
{
  "source": "00bcf798",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf79c`](#insn-00bcf79c)

~~~json
{
  "source": "00bcf79c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf7ac`](#insn-00bcf7ac)

~~~json
{
  "source": "00bcf7ac",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf7b0`](#insn-00bcf7b0)

~~~json
{
  "source": "00bcf7b0",
  "target": "00bcf778",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf7b4`](#insn-00bcf7b4)

~~~json
{
  "source": "00bcf7b4",
  "target": "00bcf780",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf7b8`](#insn-00bcf7b8)

~~~json
{
  "source": "00bcf7b8",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
