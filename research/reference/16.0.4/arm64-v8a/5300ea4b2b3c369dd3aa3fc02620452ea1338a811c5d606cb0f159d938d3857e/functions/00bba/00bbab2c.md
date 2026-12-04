# 00bbab2c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bba8a8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba8a8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-81e5326d19c4867892b87460c768248d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbab2c",
  "name": "_ZN8firebase9messaging17RequestPermissionEv",
  "size": 228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7110bd302a0627c6ef3c0e7877dbf5a4b599374f3ce2050a07592585805361b8",
  "source_text_sha256": "7110bd302a0627c6ef3c0e7877dbf5a4b599374f3ce2050a07592585805361b8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbab2c",
        "00bbac0f"
      ]
    ],
    "bytes_sha256": "568613234aed0c2d3e58a5a392ab1a53e5cf72ea74e11aa1833c55ecc718b7ee",
    "instruction_count": 57,
    "instruction_bytes": 228,
    "body_bytes": 228,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c0d0](../00c5c/00c5c0d0.md)
- [00c5c100](../00c5c/00c5c100.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c170](../00c5c/00c5c170.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5e5a0](../00c5e/00c5e5a0.md)
- [00c5e8e0](../00c5e/00c5e8e0.md)

## 関連文字列（未確認候補）

~~~text
"internal::IsInitialized()"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1332 bytes

~~~c

void _ZN8firebase9messaging17RequestPermissionEv(undefined8 param_1)

{
  long lVar1;
  undefined8 uVar2;
  undefined1 auStack_68 [16];
  undefined1 auStack_58 [16];
  undefined1 auStack_48 [16];
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  if (DAT_011276a0 == 0) {
    _ZN8firebase9LogAssertEPKcz("internal::IsInitialized()");
    _ZN8firebase9messaging27RequestPermissionLastResultEv(param_1);
  }
  else {
    uVar2 = _ZN8firebase9messaging10FutureData3GetEv();
    _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E(auStack_48,uVar2,0,0,0);
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_58,auStack_48);
    _ZN8firebase12FutureHandleD2Ev(auStack_48);
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_68,auStack_58);
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIvEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_
              (uVar2,auStack_68,0,0,auStack_48);
    _ZN8firebase12FutureHandleD2Ev(auStack_68);
    _ZN8firebase6FutureIvEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,uVar2,auStack_58);
    _ZN8firebase12FutureHandleD2Ev(auStack_58);
  }
  if (*(long *)(lVar1 + 0x28) == local_38) {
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
<a id="insn-00bbab2c"></a> `00bbab2c` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bbab30"></a> `00bbab30` | `f5 23 00 f9` | str x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbab34"></a> `00bbab34` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbab38"></a> `00bbab38` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbab3c"></a> `00bbab3c` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bbab40"></a> `00bbab40` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbab44"></a> `00bbab44` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00bbab48"></a> `00bbab48` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bbab4c"></a> `00bbab4c` | `a9 83 1d f8` | stur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bbab50"></a> `00bbab50` | `69 2b 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbab54"></a> `00bbab54` | `29 51 43 f9` | ldr x9,[x9, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbab58"></a> `00bbab58` | `e9 03 00 b4` | cbz x9,0x00bbabd4 | `CONDITIONAL_JUMP`
<a id="insn-00bbab5c"></a> `00bbab5c` | `91 8e 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab60"></a> `00bbab60` | `e8 a3 00 91` | add x8,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bbab64"></a> `00bbab64` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bbab68"></a> `00bbab68` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbab6c"></a> `00bbab6c` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bbab70"></a> `00bbab70` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbab74"></a> `00bbab74` | `7f 85 02 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab78"></a> `00bbab78` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbab7c"></a> `00bbab7c` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bbab80"></a> `00bbab80` | `6c 85 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab84"></a> `00bbab84` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bbab88"></a> `00bbab88` | `8e 84 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab8c"></a> `00bbab8c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbab90"></a> `00bbab90` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbab94"></a> `00bbab94` | `67 85 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bbab98"></a> `00bbab98` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbab9c"></a> `00bbab9c` | `e4 a3 00 91` | add x4,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bbaba0"></a> `00bbaba0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbaba4"></a> `00bbaba4` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bbaba8"></a> `00bbaba8` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bbabac"></a> `00bbabac` | `49 85 02 94` | bl 0x00c5c0d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabb0"></a> `00bbabb0` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbabb4"></a> `00bbabb4` | `83 84 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabb8"></a> `00bbabb8` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbabbc"></a> `00bbabbc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbabc0"></a> `00bbabc0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bbabc4"></a> `00bbabc4` | `4f 85 02 94` | bl 0x00c5c100 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabc8"></a> `00bbabc8` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbabcc"></a> `00bbabcc` | `7d 84 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabd0"></a> `00bbabd0` | `06 00 00 14` | b 0x00bbabe8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbabd4"></a> `00bbabd4` | `40 b7 ff 90` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbabd8"></a> `00bbabd8` | `00 20 24 91` | add x0,x0,#0x908 | `FALL_THROUGH`
<a id="insn-00bbabdc"></a> `00bbabdc` | `d5 85 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabe0"></a> `00bbabe0` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bbabe4"></a> `00bbabe4` | `3f 8f 02 94` | bl 0x00c5e8e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbabe8"></a> `00bbabe8` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00bbabec"></a> `00bbabec` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bbabf0"></a> `00bbabf0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbabf4"></a> `00bbabf4` | `c1 00 00 54` | b.ne 0x00bbac0c | `CONDITIONAL_JUMP`
<a id="insn-00bbabf8"></a> `00bbabf8` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbabfc"></a> `00bbabfc` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbac00"></a> `00bbac00` | `f5 23 40 f9` | ldr x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbac04"></a> `00bbac04` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bbac08"></a> `00bbac08` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbac0c"></a> `00bbac0c` | `81 79 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbab2c`](#insn-00bbab2c) 範囲 `[['00bbab2c', '00bbab5b']]`
  - `CONDITIONAL_JUMP` [`00bbab58`](#insn-00bbab58) → [`00bbabd4`](#insn-00bbabd4)
  - `FALL_THROUGH` [`00bbab58`](#insn-00bbab58) → [`00bbab5c`](#insn-00bbab5c)
- ブロック [`00bbab5c`](#insn-00bbab5c) 範囲 `[['00bbab5c', '00bbabd3']]`
  - `UNCONDITIONAL_JUMP` [`00bbabd0`](#insn-00bbabd0) → [`00bbabe8`](#insn-00bbabe8)
- ブロック [`00bbabd4`](#insn-00bbabd4) 範囲 `[['00bbabd4', '00bbabe7']]`
  - `FALL_THROUGH` [`00bbabe4`](#insn-00bbabe4) → [`00bbabe8`](#insn-00bbabe8)
- ブロック [`00bbabe8`](#insn-00bbabe8) 範囲 `[['00bbabe8', '00bbabf7']]`
  - `CONDITIONAL_JUMP` [`00bbabf4`](#insn-00bbabf4) → [`00bbac0c`](#insn-00bbac0c)
  - `FALL_THROUGH` [`00bbabf4`](#insn-00bbabf4) → [`00bbabf8`](#insn-00bbabf8)
- ブロック [`00bbabf8`](#insn-00bbabf8) 範囲 `[['00bbabf8', '00bbac0b']]`
- ブロック [`00bbac0c`](#insn-00bbac0c) 範囲 `[['00bbac0c', '00bbac0f']]`

## 命令位置別の参照

- [`00bbab30`](#insn-00bbab30) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab34`](#insn-00bbab34) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab38`](#insn-00bbab38) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab4c`](#insn-00bbab4c) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab54`](#insn-00bbab54) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbab58`](#insn-00bbab58) → [`00bbabd4`](#insn-00bbabd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbab5c`](#insn-00bbab5c) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbab74`](#insn-00bbab74) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bbab80`](#insn-00bbab80) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbab88`](#insn-00bbab88) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbab94`](#insn-00bbab94) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bbabac`](#insn-00bbabac) → [`00c5c0d0`](../00c5c/00c5c0d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c0d0` · 推定シンボル `None` · 推定型 `None`
- [`00bbabb4`](#insn-00bbabb4) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbabc4`](#insn-00bbabc4) → [`00c5c100`](../00c5c/00c5c100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c100` · 推定シンボル `None` · 推定型 `None`
- [`00bbabcc`](#insn-00bbabcc) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bbabd0`](#insn-00bbabd0) → [`00bbabe8`](#insn-00bbabe8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbabd8`](#insn-00bbabd8) → `002a2908`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbabdc`](#insn-00bbabdc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bbabe4`](#insn-00bbabe4) → [`00c5e8e0`](../00c5e/00c5e8e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e8e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbabec`](#insn-00bbabec) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbabf4`](#insn-00bbabf4) → [`00bbac0c`](#insn-00bbac0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbabf8`](#insn-00bbabf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbabfc`](#insn-00bbabfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbac00`](#insn-00bbac00) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbac0c`](#insn-00bbac0c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbab30`](#insn-00bbab30)

~~~json
{
  "source": "00bbab30",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab34`](#insn-00bbab34)

~~~json
{
  "source": "00bbab34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab38`](#insn-00bbab38)

~~~json
{
  "source": "00bbab38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab4c`](#insn-00bbab4c)

~~~json
{
  "source": "00bbab4c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab54`](#insn-00bbab54)

~~~json
{
  "source": "00bbab54",
  "target": "011276a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbab58`](#insn-00bbab58)

~~~json
{
  "source": "00bbab58",
  "target": "00bbabd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbab5c`](#insn-00bbab5c)

~~~json
{
  "source": "00bbab5c",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab74`](#insn-00bbab74)

~~~json
{
  "source": "00bbab74",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab80`](#insn-00bbab80)

~~~json
{
  "source": "00bbab80",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab88`](#insn-00bbab88)

~~~json
{
  "source": "00bbab88",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbab94`](#insn-00bbab94)

~~~json
{
  "source": "00bbab94",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabac`](#insn-00bbabac)

~~~json
{
  "source": "00bbabac",
  "target": "00c5c0d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabb4`](#insn-00bbabb4)

~~~json
{
  "source": "00bbabb4",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabc4`](#insn-00bbabc4)

~~~json
{
  "source": "00bbabc4",
  "target": "00c5c100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabcc`](#insn-00bbabcc)

~~~json
{
  "source": "00bbabcc",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabd0`](#insn-00bbabd0)

~~~json
{
  "source": "00bbabd0",
  "target": "00bbabe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbabd8`](#insn-00bbabd8)

~~~json
{
  "source": "00bbabd8",
  "target": "002a2908",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2908",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "696e7465726e616c3a3a4973496e697469616c697a6564282900",
  "capture_start": "002a2908",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbabdc`](#insn-00bbabdc)

~~~json
{
  "source": "00bbabdc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabe4`](#insn-00bbabe4)

~~~json
{
  "source": "00bbabe4",
  "target": "00c5e8e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbabec`](#insn-00bbabec)

~~~json
{
  "source": "00bbabec",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbabf4`](#insn-00bbabf4)

~~~json
{
  "source": "00bbabf4",
  "target": "00bbac0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbabf8`](#insn-00bbabf8)

~~~json
{
  "source": "00bbabf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbabfc`](#insn-00bbabfc)

~~~json
{
  "source": "00bbabfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbac00`](#insn-00bbac00)

~~~json
{
  "source": "00bbac00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbac0c`](#insn-00bbac0c)

~~~json
{
  "source": "00bbac0c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
