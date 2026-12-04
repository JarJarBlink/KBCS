# 00bfac3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfa9b8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa9b8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-edb831733304528741d707b142709e86)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfac3c",
  "name": "_ZNSt6__ndk117__assoc_sub_state4copyEv",
  "size": 232,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ee0cbd8b764e7207c5e118e287abdb653f38b48867d5e290625ba53433a5300c",
  "source_text_sha256": "ee0cbd8b764e7207c5e118e287abdb653f38b48867d5e290625ba53433a5300c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfac3c",
        "00bfad23"
      ]
    ],
    "bytes_sha256": "a936d7d079fc1d463bed008a524be3e25301596e78158115389d8a30295e5a3e",
    "instruction_count": 58,
    "instruction_bytes": 232,
    "body_bytes": 232,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5f590](../00c5f/00c5f590.md)

## 呼び出し先

- [00c5527c](../00c55/00c5527c.md)
- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)
- [00c59620](../00c59/00c59620.md)
- [00c597b0](../00c59/00c597b0.md)
- [00c597e0](../00c59/00c597e0.md)
- [00c597f0](../00c59/00c597f0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1301 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state4copyEv(long *param_1)

{
  long *plVar1;
  uint uVar2;
  undefined8 uVar3;
  long lVar4;
  undefined1 auStack_40 [8];
  undefined8 local_38;
  long *local_30;
  char local_28;
  
  plVar1 = param_1 + 3;
  local_28 = '\x01';
  local_30 = plVar1;
  _ZNSt6__ndk15mutex4lockEv(plVar1);
  uVar2 = *(uint *)(param_1 + 0xe);
  if ((uVar2 >> 2 & 1) == 0) {
    if ((uVar2 >> 3 & 1) == 0) {
      do {
        _ZNSt6__ndk118condition_variable4waitERNS_11unique_lockINS_5mutexEEE(param_1 + 8,&local_30);
      } while ((*(byte *)(param_1 + 0xe) >> 2 & 1) == 0);
    }
    else {
      *(uint *)(param_1 + 0xe) = uVar2 & 0xfffffff3;
      _ZNSt6__ndk15mutex6unlockEv(plVar1);
      local_28 = '\0';
      (**(code **)(*param_1 + 0x18))(param_1);
    }
  }
  lVar4 = param_1[2];
  local_38 = 0;
  _ZNSt13exception_ptrD1Ev(&local_38);
  if (lVar4 != 0) {
    _ZNSt13exception_ptrC1ERKS_(auStack_40,param_1 + 2);
    uVar3 = _ZSt17rethrow_exceptionSt13exception_ptr(auStack_40);
    _ZNSt13exception_ptrD1Ev(auStack_40);
    if (local_28 != '\0') {
      _ZNSt6__ndk15mutex6unlockEv(local_30);
    }
                    /* WARNING: Subroutine does not return */
    FUN_00c5527c(uVar3);
  }
  if (local_28 != '\0') {
    _ZNSt6__ndk15mutex6unlockEv(local_30);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfac3c"></a> `00bfac3c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfac40"></a> `00bfac40` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfac44"></a> `00bfac44` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfac48"></a> `00bfac48` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfac4c"></a> `00bfac4c` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfac50"></a> `00bfac50` | `14 60 00 91` | add x20,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfac54"></a> `00bfac54` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfac58"></a> `00bfac58` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfac5c"></a> `00bfac5c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfac60"></a> `00bfac60` | `f4 0b 00 f9` | str x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfac64"></a> `00bfac64` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfac68"></a> `00bfac68` | `ea 79 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac6c"></a> `00bfac6c` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac70"></a> `00bfac70` | `28 02 10 37` | tbnz w8,#0x2,0x00bfacb4 | `CONDITIONAL_JUMP`
<a id="insn-00bfac74"></a> `00bfac74` | `e8 00 18 37` | tbnz w8,#0x3,0x00bfac90 | `CONDITIONAL_JUMP`
<a id="insn-00bfac78"></a> `00bfac78` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfac7c"></a> `00bfac7c` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfac80"></a> `00bfac80` | `cc 7a 01 94` | bl 0x00c597b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac84"></a> `00bfac84` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac88"></a> `00bfac88` | `88 ff 17 36` | tbz w8,#0x2,0x00bfac78 | `CONDITIONAL_JUMP`
<a id="insn-00bfac8c"></a> `00bfac8c` | `0a 00 00 14` | b 0x00bfacb4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfac90"></a> `00bfac90` | `08 75 1c 12` | and w8,w8,#0xfffffff3 | `FALL_THROUGH`
<a id="insn-00bfac94"></a> `00bfac94` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfac98"></a> `00bfac98` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac9c"></a> `00bfac9c` | `e1 79 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaca0"></a> `00bfaca0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfaca4"></a> `00bfaca4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaca8"></a> `00bfaca8` | `ff 63 00 39` | strb wzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfacac"></a> `00bfacac` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bfacb0"></a> `00bfacb0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfacb4"></a> `00bfacb4` | `74 0e 41 f8` | ldr x20,[x19, #0x10]! | `FALL_THROUGH`
<a id="insn-00bfacb8"></a> `00bfacb8` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfacbc"></a> `00bfacbc` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfacc0"></a> `00bfacc0` | `58 7a 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfacc4"></a> `00bfacc4` | `54 01 00 b5` | cbnz x20,0x00bfacec | `CONDITIONAL_JUMP`
<a id="insn-00bfacc8"></a> `00bfacc8` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfaccc"></a> `00bfaccc` | `68 00 00 34` | cbz w8,0x00bfacd8 | `CONDITIONAL_JUMP`
<a id="insn-00bfacd0"></a> `00bfacd0` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfacd4"></a> `00bfacd4` | `d3 79 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfacd8"></a> `00bfacd8` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfacdc"></a> `00bfacdc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bface0"></a> `00bface0` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bface4"></a> `00bface4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bface8"></a> `00bface8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfacec"></a> `00bfacec` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfacf0"></a> `00bfacf0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfacf4"></a> `00bfacf4` | `bb 7a 01 94` | bl 0x00c597e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfacf8"></a> `00bfacf8` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfacfc"></a> `00bfacfc` | `bd 7a 01 94` | bl 0x00c597f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfad00"></a> `00bfad00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfad04"></a> `00bfad04` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfad08"></a> `00bfad08` | `46 7a 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfad0c"></a> `00bfad0c` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfad10"></a> `00bfad10` | `68 00 00 34` | cbz w8,0x00bfad1c | `CONDITIONAL_JUMP`
<a id="insn-00bfad14"></a> `00bfad14` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfad18"></a> `00bfad18` | `c2 79 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfad1c"></a> `00bfad1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfad20"></a> `00bfad20` | `57 69 01 94` | bl 0x00c5527c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfac3c`](#insn-00bfac3c) 範囲 `[['00bfac3c', '00bfac73']]`
  - `CONDITIONAL_JUMP` [`00bfac70`](#insn-00bfac70) → [`00bfacb4`](#insn-00bfacb4)
  - `FALL_THROUGH` [`00bfac70`](#insn-00bfac70) → [`00bfac74`](#insn-00bfac74)
- ブロック [`00bfac74`](#insn-00bfac74) 範囲 `[['00bfac74', '00bfac77']]`
  - `CONDITIONAL_JUMP` [`00bfac74`](#insn-00bfac74) → [`00bfac90`](#insn-00bfac90)
  - `FALL_THROUGH` [`00bfac74`](#insn-00bfac74) → [`00bfac78`](#insn-00bfac78)
- ブロック [`00bfac78`](#insn-00bfac78) 範囲 `[['00bfac78', '00bfac8b']]`
  - `CONDITIONAL_JUMP` [`00bfac88`](#insn-00bfac88) → [`00bfac78`](#insn-00bfac78)
  - `FALL_THROUGH` [`00bfac88`](#insn-00bfac88) → [`00bfac8c`](#insn-00bfac8c)
- ブロック [`00bfac8c`](#insn-00bfac8c) 範囲 `[['00bfac8c', '00bfac8f']]`
  - `UNCONDITIONAL_JUMP` [`00bfac8c`](#insn-00bfac8c) → [`00bfacb4`](#insn-00bfacb4)
- ブロック [`00bfac90`](#insn-00bfac90) 範囲 `[['00bfac90', '00bfacb3']]`
  - `FALL_THROUGH` [`00bfacb0`](#insn-00bfacb0) → [`00bfacb4`](#insn-00bfacb4)
- ブロック [`00bfacb4`](#insn-00bfacb4) 範囲 `[['00bfacb4', '00bfacc7']]`
  - `CONDITIONAL_JUMP` [`00bfacc4`](#insn-00bfacc4) → [`00bfacec`](#insn-00bfacec)
  - `FALL_THROUGH` [`00bfacc4`](#insn-00bfacc4) → [`00bfacc8`](#insn-00bfacc8)
- ブロック [`00bfacc8`](#insn-00bfacc8) 範囲 `[['00bfacc8', '00bfaccf']]`
  - `CONDITIONAL_JUMP` [`00bfaccc`](#insn-00bfaccc) → [`00bfacd8`](#insn-00bfacd8)
  - `FALL_THROUGH` [`00bfaccc`](#insn-00bfaccc) → [`00bfacd0`](#insn-00bfacd0)
- ブロック [`00bfacd0`](#insn-00bfacd0) 範囲 `[['00bfacd0', '00bfacd7']]`
  - `FALL_THROUGH` [`00bfacd4`](#insn-00bfacd4) → [`00bfacd8`](#insn-00bfacd8)
- ブロック [`00bfacd8`](#insn-00bfacd8) 範囲 `[['00bfacd8', '00bfaceb']]`
- ブロック [`00bfacec`](#insn-00bfacec) 範囲 `[['00bfacec', '00bfad13']]`
  - `CONDITIONAL_JUMP` [`00bfad10`](#insn-00bfad10) → [`00bfad1c`](#insn-00bfad1c)
  - `FALL_THROUGH` [`00bfad10`](#insn-00bfad10) → [`00bfad14`](#insn-00bfad14)
- ブロック [`00bfad14`](#insn-00bfad14) 範囲 `[['00bfad14', '00bfad1b']]`
  - `FALL_THROUGH` [`00bfad18`](#insn-00bfad18) → [`00bfad1c`](#insn-00bfad1c)
- ブロック [`00bfad1c`](#insn-00bfad1c) 範囲 `[['00bfad1c', '00bfad23']]`

## 命令位置別の参照

- [`00bfac44`](#insn-00bfac44) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac48`](#insn-00bfac48) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac60`](#insn-00bfac60) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac64`](#insn-00bfac64) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac68`](#insn-00bfac68) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfac70`](#insn-00bfac70) → [`00bfacb4`](#insn-00bfacb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac74`](#insn-00bfac74) → [`00bfac90`](#insn-00bfac90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac80`](#insn-00bfac80) → [`00c597b0`](../00c59/00c597b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfac88`](#insn-00bfac88) → [`00bfac78`](#insn-00bfac78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac8c`](#insn-00bfac8c) → [`00bfacb4`](#insn-00bfacb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac9c`](#insn-00bfac9c) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfaca8`](#insn-00bfaca8) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacbc`](#insn-00bfacbc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacc0`](#insn-00bfacc0) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bfacc4`](#insn-00bfacc4) → [`00bfacec`](#insn-00bfacec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacc8`](#insn-00bfacc8) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaccc`](#insn-00bfaccc) → [`00bfacd8`](#insn-00bfacd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacd0`](#insn-00bfacd0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacd4`](#insn-00bfacd4) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfacd8`](#insn-00bfacd8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacdc`](#insn-00bfacdc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacf4`](#insn-00bfacf4) → [`00c597e0`](../00c59/00c597e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfacfc`](#insn-00bfacfc) → [`00c597f0`](../00c59/00c597f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597f0` · 推定シンボル `None` · 推定型 `None`
- [`00bfad08`](#insn-00bfad08) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bfad0c`](#insn-00bfad0c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad10`](#insn-00bfad10) → [`00bfad1c`](#insn-00bfad1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad14`](#insn-00bfad14) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad18`](#insn-00bfad18) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfad20`](#insn-00bfad20) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfac44`](#insn-00bfac44)

~~~json
{
  "source": "00bfac44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac48`](#insn-00bfac48)

~~~json
{
  "source": "00bfac48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac60`](#insn-00bfac60)

~~~json
{
  "source": "00bfac60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac64`](#insn-00bfac64)

~~~json
{
  "source": "00bfac64",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac68`](#insn-00bfac68)

~~~json
{
  "source": "00bfac68",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac70`](#insn-00bfac70)

~~~json
{
  "source": "00bfac70",
  "target": "00bfacb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac74`](#insn-00bfac74)

~~~json
{
  "source": "00bfac74",
  "target": "00bfac90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac80`](#insn-00bfac80)

~~~json
{
  "source": "00bfac80",
  "target": "00c597b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac88`](#insn-00bfac88)

~~~json
{
  "source": "00bfac88",
  "target": "00bfac78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac8c`](#insn-00bfac8c)

~~~json
{
  "source": "00bfac8c",
  "target": "00bfacb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac9c`](#insn-00bfac9c)

~~~json
{
  "source": "00bfac9c",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaca8`](#insn-00bfaca8)

~~~json
{
  "source": "00bfaca8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacbc`](#insn-00bfacbc)

~~~json
{
  "source": "00bfacbc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacc0`](#insn-00bfacc0)

~~~json
{
  "source": "00bfacc0",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfacc4`](#insn-00bfacc4)

~~~json
{
  "source": "00bfacc4",
  "target": "00bfacec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacc8`](#insn-00bfacc8)

~~~json
{
  "source": "00bfacc8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaccc`](#insn-00bfaccc)

~~~json
{
  "source": "00bfaccc",
  "target": "00bfacd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacd0`](#insn-00bfacd0)

~~~json
{
  "source": "00bfacd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacd4`](#insn-00bfacd4)

~~~json
{
  "source": "00bfacd4",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfacd8`](#insn-00bfacd8)

~~~json
{
  "source": "00bfacd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacdc`](#insn-00bfacdc)

~~~json
{
  "source": "00bfacdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacf4`](#insn-00bfacf4)

~~~json
{
  "source": "00bfacf4",
  "target": "00c597e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfacfc`](#insn-00bfacfc)

~~~json
{
  "source": "00bfacfc",
  "target": "00c597f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfad08`](#insn-00bfad08)

~~~json
{
  "source": "00bfad08",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfad0c`](#insn-00bfad0c)

~~~json
{
  "source": "00bfad0c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad10`](#insn-00bfad10)

~~~json
{
  "source": "00bfad10",
  "target": "00bfad1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad14`](#insn-00bfad14)

~~~json
{
  "source": "00bfad14",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad18`](#insn-00bfad18)

~~~json
{
  "source": "00bfad18",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfad20`](#insn-00bfad20)

~~~json
{
  "source": "00bfad20",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
