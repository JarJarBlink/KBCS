# 00bfaab0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfa82c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa82c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-a417a2198701ee96079e2f8063e5f531)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaab0",
  "name": "_ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "78179ced23a5ffb72d0760293200a1081c8d1ad97a944e6050eb74aa6ca8ff0f",
  "source_text_sha256": "78179ced23a5ffb72d0760293200a1081c8d1ad97a944e6050eb74aa6ca8ff0f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaab0",
        "00bfab3f"
      ]
    ],
    "bytes_sha256": "ab45012937b358ad31aadd2606740e13acb5cd2be029d6e5fd075eaa54d406dd",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c59690](../00c59/00c59690.md)

## 呼び出し先

- [0045aa44](../0045a/0045aa44.md)
- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)
- [00c59620](../00c59/00c59620.md)
- [00c596b0](../00c59/00c596b0.md)
- [00c5f260](../00c5f/00c5f260.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 737 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr
               (long param_1,undefined8 param_2)

{
  long lVar1;
  undefined8 local_38;
  
  _ZNSt6__ndk15mutex4lockEv(param_1 + 0x18);
  if ((*(byte *)(param_1 + 0x70) & 1) == 0) {
    local_38 = 0;
    lVar1 = *(long *)(param_1 + 0x10);
    _ZNSt13exception_ptrD1Ev(&local_38);
    if (lVar1 == 0) {
      _ZNSt13exception_ptraSERKS_((long *)(param_1 + 0x10),param_2);
      *(uint *)(param_1 + 0x70) = *(uint *)(param_1 + 0x70) | 4;
      _ZNSt6__ndk118condition_variable10notify_allEv(param_1 + 0x40);
      _ZNSt6__ndk15mutex6unlockEv(param_1 + 0x18);
      return;
    }
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045aa44(2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfaab0"></a> `00bfaab0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaab4"></a> `00bfaab4` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfaab8"></a> `00bfaab8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaabc"></a> `00bfaabc` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfaac0"></a> `00bfaac0` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfaac4"></a> `00bfaac4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfaac8"></a> `00bfaac8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfaacc"></a> `00bfaacc` | `00 60 00 91` | add x0,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfaad0"></a> `00bfaad0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfaad4"></a> `00bfaad4` | `4f 7a 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaad8"></a> `00bfaad8` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfaadc"></a> `00bfaadc` | `e8 02 00 37` | tbnz w8,#0x0,0x00bfab38 | `CONDITIONAL_JUMP`
<a id="insn-00bfaae0"></a> `00bfaae0` | `f5 03 13 aa` | mov x21,x19 | `FALL_THROUGH`
<a id="insn-00bfaae4"></a> `00bfaae4` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfaae8"></a> `00bfaae8` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfaaec"></a> `00bfaaec` | `b6 0e 41 f8` | ldr x22,[x21, #0x10]! | `FALL_THROUGH`
<a id="insn-00bfaaf0"></a> `00bfaaf0` | `cc 7a 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaaf4"></a> `00bfaaf4` | `36 02 00 b5` | cbnz x22,0x00bfab38 | `CONDITIONAL_JUMP`
<a id="insn-00bfaaf8"></a> `00bfaaf8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bfaafc"></a> `00bfaafc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bfab00"></a> `00bfab00` | `d8 91 01 94` | bl 0x00c5f260 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab04"></a> `00bfab04` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfab08"></a> `00bfab08` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfab0c"></a> `00bfab0c` | `08 01 1e 32` | orr w8,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfab10"></a> `00bfab10` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfab14"></a> `00bfab14` | `e7 7a 01 94` | bl 0x00c596b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab18"></a> `00bfab18` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfab1c"></a> `00bfab1c` | `41 7a 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab20"></a> `00bfab20` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfab24"></a> `00bfab24` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfab28"></a> `00bfab28` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfab2c"></a> `00bfab2c` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfab30"></a> `00bfab30` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfab34"></a> `00bfab34` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfab38"></a> `00bfab38` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00bfab3c"></a> `00bfab3c` | `c2 7f e1 97` | bl 0x0045aa44 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfaab0`](#insn-00bfaab0) 範囲 `[['00bfaab0', '00bfaadf']]`
  - `CONDITIONAL_JUMP` [`00bfaadc`](#insn-00bfaadc) → [`00bfab38`](#insn-00bfab38)
  - `FALL_THROUGH` [`00bfaadc`](#insn-00bfaadc) → [`00bfaae0`](#insn-00bfaae0)
- ブロック [`00bfaae0`](#insn-00bfaae0) 範囲 `[['00bfaae0', '00bfaaf7']]`
  - `CONDITIONAL_JUMP` [`00bfaaf4`](#insn-00bfaaf4) → [`00bfab38`](#insn-00bfab38)
  - `FALL_THROUGH` [`00bfaaf4`](#insn-00bfaaf4) → [`00bfaaf8`](#insn-00bfaaf8)
- ブロック [`00bfaaf8`](#insn-00bfaaf8) 範囲 `[['00bfaaf8', '00bfab37']]`
- ブロック [`00bfab38`](#insn-00bfab38) 範囲 `[['00bfab38', '00bfab3f']]`

## 命令位置別の参照

- [`00bfaab8`](#insn-00bfaab8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaabc`](#insn-00bfaabc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaac0`](#insn-00bfaac0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaad4`](#insn-00bfaad4) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfaadc`](#insn-00bfaadc) → [`00bfab38`](#insn-00bfab38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaae8`](#insn-00bfaae8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaaf0`](#insn-00bfaaf0) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bfaaf4`](#insn-00bfaaf4) → [`00bfab38`](#insn-00bfab38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab00`](#insn-00bfab00) → [`00c5f260`](../00c5f/00c5f260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f260` · 推定シンボル `None` · 推定型 `None`
- [`00bfab14`](#insn-00bfab14) → [`00c596b0`](../00c59/00c596b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c596b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfab1c`](#insn-00bfab1c) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfab20`](#insn-00bfab20) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab24`](#insn-00bfab24) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab28`](#insn-00bfab28) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab3c`](#insn-00bfab3c) → [`0045aa44`](../0045a/0045aa44.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045aa44` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaab8`](#insn-00bfaab8)

~~~json
{
  "source": "00bfaab8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaabc`](#insn-00bfaabc)

~~~json
{
  "source": "00bfaabc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaac0`](#insn-00bfaac0)

~~~json
{
  "source": "00bfaac0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaad4`](#insn-00bfaad4)

~~~json
{
  "source": "00bfaad4",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaadc`](#insn-00bfaadc)

~~~json
{
  "source": "00bfaadc",
  "target": "00bfab38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaae8`](#insn-00bfaae8)

~~~json
{
  "source": "00bfaae8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaaf0`](#insn-00bfaaf0)

~~~json
{
  "source": "00bfaaf0",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaaf4`](#insn-00bfaaf4)

~~~json
{
  "source": "00bfaaf4",
  "target": "00bfab38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab00`](#insn-00bfab00)

~~~json
{
  "source": "00bfab00",
  "target": "00c5f260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab14`](#insn-00bfab14)

~~~json
{
  "source": "00bfab14",
  "target": "00c596b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab1c`](#insn-00bfab1c)

~~~json
{
  "source": "00bfab1c",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab20`](#insn-00bfab20)

~~~json
{
  "source": "00bfab20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab24`](#insn-00bfab24)

~~~json
{
  "source": "00bfab24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab28`](#insn-00bfab28)

~~~json
{
  "source": "00bfab28",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab3c`](#insn-00bfab3c)

~~~json
{
  "source": "00bfab3c",
  "target": "0045aa44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
