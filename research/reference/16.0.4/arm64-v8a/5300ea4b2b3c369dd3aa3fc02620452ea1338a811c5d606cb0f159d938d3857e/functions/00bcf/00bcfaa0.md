# 00bcfaa0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcf81c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf81c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-b5d8cd00f629e05acb6ba6d7c001b3f8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcfaa0",
  "name": "_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_4UserEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE",
  "size": 208,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "137cdeae9b8d6f9e696dc52d464b866a302a5c1d81e9ff6cc70c716812f9801c",
  "source_text_sha256": "137cdeae9b8d6f9e696dc52d464b866a302a5c1d81e9ff6cc70c716812f9801c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcfaa0",
        "00bcfb6f"
      ]
    ],
    "bytes_sha256": "3a330a7768732b4860960cd348b8d8a4cbb02c23bc333c424ab79fcd6e405f0b",
    "instruction_count": 52,
    "instruction_bytes": 208,
    "body_bytes": 208,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f020](../00c5f/00c5f020.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5ef10](../00c5e/00c5ef10.md)
- [00c5f040](../00c5f/00c5f040.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1417 bytes

~~~c

undefined8
_ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_4UserEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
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
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth4UserEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS7_iS9_RKT0_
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
<a id="insn-00bcfaa0"></a> `00bcfaa0` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcfaa4"></a> `00bcfaa4` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcfaa8"></a> `00bcfaa8` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcfaac"></a> `00bcfaac` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcfab0"></a> `00bcfab0` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcfab4"></a> `00bcfab4` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcfab8"></a> `00bcfab8` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfabc"></a> `00bcfabc` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bcfac0"></a> `00bcfac0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcfac4"></a> `00bcfac4` | `a8 83 1d f8` | stur x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bcfac8"></a> `00bcfac8` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcfacc"></a> `00bcfacc` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfad0"></a> `00bcfad0` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcfad4"></a> `00bcfad4` | `5b 3d 02 94` | bl 0x00c5f040 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfad8"></a> `00bcfad8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bcfadc"></a> `00bcfadc` | `00 04 00 34` | cbz w0,0x00bcfb5c | `CONDITIONAL_JUMP`
<a id="insn-00bcfae0"></a> `00bcfae0` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfae4"></a> `00bcfae4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcfae8"></a> `00bcfae8` | `92 31 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfaec"></a> `00bcfaec` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfaf0"></a> `00bcfaf0` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfaf4"></a> `00bcfaf4` | `ea 63 00 91` | add x10,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcfaf8"></a> `00bcfaf8` | `4a 01 40 b2` | orr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bcfafc"></a> `00bcfafc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcfb00"></a> `00bcfb00` | `43 01 89 9a` | csel x3,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bcfb04"></a> `00bcfb04` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfb08"></a> `00bcfb08` | `e4 c3 00 91` | add x4,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcfb0c"></a> `00bcfb0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcfb10"></a> `00bcfb10` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00bcfb14"></a> `00bcfb14` | `ff 3c 02 94` | bl 0x00c5ef10 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfb18"></a> `00bcfb18` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfb1c"></a> `00bcfb1c` | `a9 30 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfb20"></a> `00bcfb20` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-00bcfb24"></a> `00bcfb24` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfb28"></a> `00bcfb28` | `68 00 00 36` | tbz w8,#0x0,0x00bcfb34 | `CONDITIONAL_JUMP`
<a id="insn-00bcfb2c"></a> `00bcfb2c` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfb30"></a> `00bcfb30` | `ac 25 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfb34"></a> `00bcfb34` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfb38"></a> `00bcfb38` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bcfb3c"></a> `00bcfb3c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcfb40"></a> `00bcfb40` | `61 01 00 54` | b.ne 0x00bcfb6c | `CONDITIONAL_JUMP`
<a id="insn-00bcfb44"></a> `00bcfb44` | `e0 03 13 2a` | mov w0,w19 | `FALL_THROUGH`
<a id="insn-00bcfb48"></a> `00bcfb48` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcfb4c"></a> `00bcfb4c` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcfb50"></a> `00bcfb50` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcfb54"></a> `00bcfb54` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcfb58"></a> `00bcfb58` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcfb5c"></a> `00bcfb5c` | `f3 03 1f 2a` | mov w19,wzr | `FALL_THROUGH`
<a id="insn-00bcfb60"></a> `00bcfb60` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfb64"></a> `00bcfb64` | `48 fe 07 37` | tbnz w8,#0x0,0x00bcfb2c | `CONDITIONAL_JUMP`
<a id="insn-00bcfb68"></a> `00bcfb68` | `f3 ff ff 17` | b 0x00bcfb34 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcfb6c"></a> `00bcfb6c` | `a9 25 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcfaa0`](#insn-00bcfaa0) 範囲 `[['00bcfaa0', '00bcfadf']]`
  - `CONDITIONAL_JUMP` [`00bcfadc`](#insn-00bcfadc) → [`00bcfb5c`](#insn-00bcfb5c)
  - `FALL_THROUGH` [`00bcfadc`](#insn-00bcfadc) → [`00bcfae0`](#insn-00bcfae0)
- ブロック [`00bcfae0`](#insn-00bcfae0) 範囲 `[['00bcfae0', '00bcfb2b']]`
  - `CONDITIONAL_JUMP` [`00bcfb28`](#insn-00bcfb28) → [`00bcfb34`](#insn-00bcfb34)
  - `FALL_THROUGH` [`00bcfb28`](#insn-00bcfb28) → [`00bcfb2c`](#insn-00bcfb2c)
- ブロック [`00bcfb2c`](#insn-00bcfb2c) 範囲 `[['00bcfb2c', '00bcfb33']]`
  - `FALL_THROUGH` [`00bcfb30`](#insn-00bcfb30) → [`00bcfb34`](#insn-00bcfb34)
- ブロック [`00bcfb34`](#insn-00bcfb34) 範囲 `[['00bcfb34', '00bcfb43']]`
  - `CONDITIONAL_JUMP` [`00bcfb40`](#insn-00bcfb40) → [`00bcfb6c`](#insn-00bcfb6c)
  - `FALL_THROUGH` [`00bcfb40`](#insn-00bcfb40) → [`00bcfb44`](#insn-00bcfb44)
- ブロック [`00bcfb44`](#insn-00bcfb44) 範囲 `[['00bcfb44', '00bcfb5b']]`
- ブロック [`00bcfb5c`](#insn-00bcfb5c) 範囲 `[['00bcfb5c', '00bcfb67']]`
  - `CONDITIONAL_JUMP` [`00bcfb64`](#insn-00bcfb64) → [`00bcfb2c`](#insn-00bcfb2c)
  - `FALL_THROUGH` [`00bcfb64`](#insn-00bcfb64) → [`00bcfb68`](#insn-00bcfb68)
- ブロック [`00bcfb68`](#insn-00bcfb68) 範囲 `[['00bcfb68', '00bcfb6b']]`
  - `UNCONDITIONAL_JUMP` [`00bcfb68`](#insn-00bcfb68) → [`00bcfb34`](#insn-00bcfb34)
- ブロック [`00bcfb6c`](#insn-00bcfb6c) 範囲 `[['00bcfb6c', '00bcfb6f']]`

## 命令位置別の参照

- [`00bcfaa4`](#insn-00bcfaa4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfaa8`](#insn-00bcfaa8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfaac`](#insn-00bcfaac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfac4`](#insn-00bcfac4) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfac8`](#insn-00bcfac8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfacc`](#insn-00bcfacc) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfad4`](#insn-00bcfad4) → [`00c5f040`](../00c5f/00c5f040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f040` · 推定シンボル `None` · 推定型 `None`
- [`00bcfadc`](#insn-00bcfadc) → [`00bcfb5c`](#insn-00bcfb5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfae8`](#insn-00bcfae8) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcfaec`](#insn-00bcfaec) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfaf0`](#insn-00bcfaf0) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb14`](#insn-00bcfb14) → [`00c5ef10`](../00c5e/00c5ef10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef10` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb1c`](#insn-00bcfb1c) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb24`](#insn-00bcfb24) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb28`](#insn-00bcfb28) → [`00bcfb34`](#insn-00bcfb34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb2c`](#insn-00bcfb2c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb30`](#insn-00bcfb30) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb38`](#insn-00bcfb38) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb40`](#insn-00bcfb40) → [`00bcfb6c`](#insn-00bcfb6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb48`](#insn-00bcfb48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb4c`](#insn-00bcfb4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb50`](#insn-00bcfb50) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb60`](#insn-00bcfb60) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb64`](#insn-00bcfb64) → [`00bcfb2c`](#insn-00bcfb2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb68`](#insn-00bcfb68) → [`00bcfb34`](#insn-00bcfb34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfb6c`](#insn-00bcfb6c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcfaa4`](#insn-00bcfaa4)

~~~json
{
  "source": "00bcfaa4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfaa8`](#insn-00bcfaa8)

~~~json
{
  "source": "00bcfaa8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfaac`](#insn-00bcfaac)

~~~json
{
  "source": "00bcfaac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfac4`](#insn-00bcfac4)

~~~json
{
  "source": "00bcfac4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfac8`](#insn-00bcfac8)

~~~json
{
  "source": "00bcfac8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfacc`](#insn-00bcfacc)

~~~json
{
  "source": "00bcfacc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfad4`](#insn-00bcfad4)

~~~json
{
  "source": "00bcfad4",
  "target": "00c5f040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfadc`](#insn-00bcfadc)

~~~json
{
  "source": "00bcfadc",
  "target": "00bcfb5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfae8`](#insn-00bcfae8)

~~~json
{
  "source": "00bcfae8",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfaec`](#insn-00bcfaec)

~~~json
{
  "source": "00bcfaec",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfaf0`](#insn-00bcfaf0)

~~~json
{
  "source": "00bcfaf0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb14`](#insn-00bcfb14)

~~~json
{
  "source": "00bcfb14",
  "target": "00c5ef10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfb1c`](#insn-00bcfb1c)

~~~json
{
  "source": "00bcfb1c",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfb24`](#insn-00bcfb24)

~~~json
{
  "source": "00bcfb24",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb28`](#insn-00bcfb28)

~~~json
{
  "source": "00bcfb28",
  "target": "00bcfb34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb2c`](#insn-00bcfb2c)

~~~json
{
  "source": "00bcfb2c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb30`](#insn-00bcfb30)

~~~json
{
  "source": "00bcfb30",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfb38`](#insn-00bcfb38)

~~~json
{
  "source": "00bcfb38",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb40`](#insn-00bcfb40)

~~~json
{
  "source": "00bcfb40",
  "target": "00bcfb6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb48`](#insn-00bcfb48)

~~~json
{
  "source": "00bcfb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb4c`](#insn-00bcfb4c)

~~~json
{
  "source": "00bcfb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb50`](#insn-00bcfb50)

~~~json
{
  "source": "00bcfb50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb60`](#insn-00bcfb60)

~~~json
{
  "source": "00bcfb60",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb64`](#insn-00bcfb64)

~~~json
{
  "source": "00bcfb64",
  "target": "00bcfb2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb68`](#insn-00bcfb68)

~~~json
{
  "source": "00bcfb68",
  "target": "00bcfb34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfb6c`](#insn-00bcfb6c)

~~~json
{
  "source": "00bcfb6c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
