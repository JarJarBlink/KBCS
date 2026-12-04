# 00bf4afc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf4878`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4878.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0042.md#compare-64157f063ec39f8090b365f6c8998415)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf4afc",
  "name": "_ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEC2ERKS5_mmRKS4_",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fa1ed85f5030dd532d0ece4157df86e540b1566b1fd5a64eb7425e4ad8aaa490",
  "source_text_sha256": "fa1ed85f5030dd532d0ece4157df86e540b1566b1fd5a64eb7425e4ad8aaa490",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf4afc",
        "00bf4bef"
      ]
    ],
    "bytes_sha256": "df0ade40cc68d5de4327d630e862831ac3241bff635964a7d6c4bff54a967192",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5bc40](../00c5b/00c5bc40.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [006d7ab4](../006d7/006d7ab4.md)
- [00bf3bec](../00bf3/00bf3bec.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c59270](../00c59/00c59270.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1508 bytes

~~~c

void _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEC2ERKS5_mmRKS4_
               (ulong *param_1,byte *param_2,ulong param_3,ulong param_4)

{
  byte *pbVar1;
  ulong uVar2;
  ulong uVar3;
  byte bVar4;
  undefined1 *__dest;
  
  bVar4 = *param_2;
  uVar3 = (ulong)(bVar4 >> 1);
  if ((bVar4 & 1) != 0) {
    uVar3 = *(ulong *)(param_2 + 8);
  }
  if (uVar3 < param_3) {
                    /* WARNING: Subroutine does not return */
    FUN_00bf3bec(param_1);
  }
                    /* catch() { ... } // from try @ 00bf49c8 with catch @ 00bf4b34 */
  pbVar1 = param_2 + 4;
  if ((bVar4 & 1) != 0) {
    pbVar1 = *(byte **)(param_2 + 0x10);
  }
  uVar2 = uVar3 - param_3;
  if (param_4 <= uVar3 - param_3) {
    uVar2 = param_4;
  }
  if (0x3ffffffffffffff7 < uVar2) {
    FUN_006d7ab4(param_1);
LAB_00bf4bec:
                    /* WARNING: Subroutine does not return */
    FUN_00441230();
  }
  if (uVar2 < 5) {
    __dest = (undefined1 *)((long)param_1 + 4);
    *(char *)param_1 = (char)((int)uVar2 << 1);
    if (uVar2 == 0) goto LAB_00bf4bc0;
  }
  else {
    uVar3 = (uVar2 & 0x3ffffffffffffffe) + 2;
    if ((uVar2 | 1) != 5) {
      uVar3 = uVar2 | 1;
    }
    if (0x3ffffffffffffffe < uVar3) goto LAB_00bf4bec;
    __dest = (undefined1 *)_Znwm((uVar3 + 1) * 4);
    param_1[1] = uVar2;
    param_1[2] = (ulong)__dest;
    *param_1 = uVar3 + 1 | 1;
  }
  memmove(__dest,pbVar1 + param_3 * 4,uVar2 << 2);
LAB_00bf4bc0:
  *(undefined4 *)(__dest + uVar2 * 4) = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf4afc"></a> `00bf4afc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf4b00"></a> `00bf4b00` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bf4b04"></a> `00bf4b04` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf4b08"></a> `00bf4b08` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf4b0c"></a> `00bf4b0c` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf4b10"></a> `00bf4b10` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf4b14"></a> `00bf4b14` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf4b18"></a> `00bf4b18` | `29 04 40 f9` | ldr x9,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bf4b1c"></a> `00bf4b1c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf4b20"></a> `00bf4b20` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b24"></a> `00bf4b24` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b28"></a> `00bf4b28` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bf4b2c"></a> `00bf4b2c` | `29 01 02 eb` | subs x9,x9,x2 | `FALL_THROUGH`
<a id="insn-00bf4b30"></a> `00bf4b30` | `63 05 00 54` | b.cc 0x00bf4bdc | `CONDITIONAL_JUMP`
<a id="insn-00bf4b34"></a> `00bf4b34` | `2a 08 40 f9` | ldr x10,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00bf4b38"></a> `00bf4b38` | `2b 10 00 91` | add x11,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00bf4b3c"></a> `00bf4b3c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b40"></a> `00bf4b40` | `e8 eb 7d b2` | orr x8,xzr,#0x3ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bf4b44"></a> `00bf4b44` | `76 01 8a 9a` | csel x22,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bf4b48"></a> `00bf4b48` | `3f 01 03 eb` | cmp x9,x3 | `FALL_THROUGH`
<a id="insn-00bf4b4c"></a> `00bf4b4c` | `35 31 83 9a` | csel x21,x9,x3,cc | `FALL_THROUGH`
<a id="insn-00bf4b50"></a> `00bf4b50` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00bf4b54"></a> `00bf4b54` | `82 04 00 54` | b.cs 0x00bf4be4 | `CONDITIONAL_JUMP`
<a id="insn-00bf4b58"></a> `00bf4b58` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bf4b5c"></a> `00bf4b5c` | `bf 16 00 f1` | cmp x21,#0x5 | `FALL_THROUGH`
<a id="insn-00bf4b60"></a> `00bf4b60` | `a2 00 00 54` | b.cs 0x00bf4b74 | `CONDITIONAL_JUMP`
<a id="insn-00bf4b64"></a> `00bf4b64` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b68"></a> `00bf4b68` | `68 46 00 38` | strb w8,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00bf4b6c"></a> `00bf4b6c` | `35 02 00 b5` | cbnz x21,0x00bf4bb0 | `CONDITIONAL_JUMP`
<a id="insn-00bf4b70"></a> `00bf4b70` | `14 00 00 14` | b 0x00bf4bc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf4b74"></a> `00bf4b74` | `a8 f2 7f 92` | and x8,x21,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00bf4b78"></a> `00bf4b78` | `a9 02 40 b2` | orr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b7c"></a> `00bf4b7c` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf4b80"></a> `00bf4b80` | `3f 15 00 f1` | cmp x9,#0x5 | `FALL_THROUGH`
<a id="insn-00bf4b84"></a> `00bf4b84` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bf4b88"></a> `00bf4b88` | `09 00 f8 92` | mov x9,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bf4b8c"></a> `00bf4b8c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bf4b90"></a> `00bf4b90` | `e2 02 00 54` | b.cs 0x00bf4bec | `CONDITIONAL_JUMP`
<a id="insn-00bf4b94"></a> `00bf4b94` | `17 05 00 91` | add x23,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4b98"></a> `00bf4b98` | `e0 f6 7e d3` | lsl x0,x23,#0x2 | `FALL_THROUGH`
<a id="insn-00bf4b9c"></a> `00bf4b9c` | `89 91 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf4ba0"></a> `00bf4ba0` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bf4ba4"></a> `00bf4ba4` | `75 82 00 a9` | stp x21,x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bf4ba8"></a> `00bf4ba8` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bf4bac"></a> `00bf4bac` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf4bb0"></a> `00bf4bb0` | `c1 0a 14 8b` | add x1,x22,x20, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bf4bb4"></a> `00bf4bb4` | `a2 f6 7e d3` | lsl x2,x21,#0x2 | `FALL_THROUGH`
<a id="insn-00bf4bb8"></a> `00bf4bb8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf4bbc"></a> `00bf4bbc` | `ad 91 01 94` | bl 0x00c59270 | `UNCONDITIONAL_CALL`
<a id="insn-00bf4bc0"></a> `00bf4bc0` | `7f 7a 35 b8` | str wzr,[x19, x21, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00bf4bc4"></a> `00bf4bc4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf4bc8"></a> `00bf4bc8` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf4bcc"></a> `00bf4bcc` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf4bd0"></a> `00bf4bd0` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bf4bd4"></a> `00bf4bd4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf4bd8"></a> `00bf4bd8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf4bdc"></a> `00bf4bdc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf4be0"></a> `00bf4be0` | `03 fc ff 97` | bl 0x00bf3bec | `CALL_TERMINATOR`
<a id="insn-00bf4be4"></a> `00bf4be4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf4be8"></a> `00bf4be8` | `b3 8b eb 97` | bl 0x006d7ab4 | `UNCONDITIONAL_CALL`
<a id="insn-00bf4bec"></a> `00bf4bec` | `91 31 e1 97` | bl 0x00441230 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf4afc`](#insn-00bf4afc) 範囲 `[['00bf4afc', '00bf4b33']]`
  - `CONDITIONAL_JUMP` [`00bf4b30`](#insn-00bf4b30) → [`00bf4bdc`](#insn-00bf4bdc)
  - `FALL_THROUGH` [`00bf4b30`](#insn-00bf4b30) → [`00bf4b34`](#insn-00bf4b34)
- ブロック [`00bf4b34`](#insn-00bf4b34) 範囲 `[['00bf4b34', '00bf4b57']]`
  - `CONDITIONAL_JUMP` [`00bf4b54`](#insn-00bf4b54) → [`00bf4be4`](#insn-00bf4be4)
  - `FALL_THROUGH` [`00bf4b54`](#insn-00bf4b54) → [`00bf4b58`](#insn-00bf4b58)
- ブロック [`00bf4b58`](#insn-00bf4b58) 範囲 `[['00bf4b58', '00bf4b63']]`
  - `CONDITIONAL_JUMP` [`00bf4b60`](#insn-00bf4b60) → [`00bf4b74`](#insn-00bf4b74)
  - `FALL_THROUGH` [`00bf4b60`](#insn-00bf4b60) → [`00bf4b64`](#insn-00bf4b64)
- ブロック [`00bf4b64`](#insn-00bf4b64) 範囲 `[['00bf4b64', '00bf4b6f']]`
  - `CONDITIONAL_JUMP` [`00bf4b6c`](#insn-00bf4b6c) → [`00bf4bb0`](#insn-00bf4bb0)
  - `FALL_THROUGH` [`00bf4b6c`](#insn-00bf4b6c) → [`00bf4b70`](#insn-00bf4b70)
- ブロック [`00bf4b70`](#insn-00bf4b70) 範囲 `[['00bf4b70', '00bf4b73']]`
  - `UNCONDITIONAL_JUMP` [`00bf4b70`](#insn-00bf4b70) → [`00bf4bc0`](#insn-00bf4bc0)
- ブロック [`00bf4b74`](#insn-00bf4b74) 範囲 `[['00bf4b74', '00bf4b93']]`
  - `CONDITIONAL_JUMP` [`00bf4b90`](#insn-00bf4b90) → [`00bf4bec`](#insn-00bf4bec)
  - `FALL_THROUGH` [`00bf4b90`](#insn-00bf4b90) → [`00bf4b94`](#insn-00bf4b94)
- ブロック [`00bf4b94`](#insn-00bf4b94) 範囲 `[['00bf4b94', '00bf4baf']]`
  - `FALL_THROUGH` [`00bf4bac`](#insn-00bf4bac) → [`00bf4bb0`](#insn-00bf4bb0)
- ブロック [`00bf4bb0`](#insn-00bf4bb0) 範囲 `[['00bf4bb0', '00bf4bbf']]`
  - `FALL_THROUGH` [`00bf4bbc`](#insn-00bf4bbc) → [`00bf4bc0`](#insn-00bf4bc0)
- ブロック [`00bf4bc0`](#insn-00bf4bc0) 範囲 `[['00bf4bc0', '00bf4bdb']]`
- ブロック [`00bf4bdc`](#insn-00bf4bdc) 範囲 `[['00bf4bdc', '00bf4be3']]`
- ブロック [`00bf4be4`](#insn-00bf4be4) 範囲 `[['00bf4be4', '00bf4beb']]`
  - `FALL_THROUGH` [`00bf4be8`](#insn-00bf4be8) → [`00bf4bec`](#insn-00bf4bec)
- ブロック [`00bf4bec`](#insn-00bf4bec) 範囲 `[['00bf4bec', '00bf4bef']]`

## 命令位置別の参照

- [`00bf4b00`](#insn-00bf4b00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b04`](#insn-00bf4b04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b08`](#insn-00bf4b08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b0c`](#insn-00bf4b0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b30`](#insn-00bf4b30) → [`00bf4bdc`](#insn-00bf4bdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b54`](#insn-00bf4b54) → [`00bf4be4`](#insn-00bf4be4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b60`](#insn-00bf4b60) → [`00bf4b74`](#insn-00bf4b74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b6c`](#insn-00bf4b6c) → [`00bf4bb0`](#insn-00bf4bb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b70`](#insn-00bf4b70) → [`00bf4bc0`](#insn-00bf4bc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b90`](#insn-00bf4b90) → [`00bf4bec`](#insn-00bf4bec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4b9c`](#insn-00bf4b9c) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bbc`](#insn-00bf4bbc) → [`00c59270`](../00c59/00c59270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59270` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bc4`](#insn-00bf4bc4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bc8`](#insn-00bf4bc8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bcc`](#insn-00bf4bcc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bd0`](#insn-00bf4bd0) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4be0`](#insn-00bf4be0) → [`00bf3bec`](../00bf3/00bf3bec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bf3bec` · 推定シンボル `None` · 推定型 `None`
- [`00bf4be8`](#insn-00bf4be8) → [`006d7ab4`](../006d7/006d7ab4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006d7ab4` · 推定シンボル `None` · 推定型 `None`
- [`00bf4bec`](#insn-00bf4bec) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf4b00`](#insn-00bf4b00)

~~~json
{
  "source": "00bf4b00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b04`](#insn-00bf4b04)

~~~json
{
  "source": "00bf4b04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b08`](#insn-00bf4b08)

~~~json
{
  "source": "00bf4b08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b0c`](#insn-00bf4b0c)

~~~json
{
  "source": "00bf4b0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b30`](#insn-00bf4b30)

~~~json
{
  "source": "00bf4b30",
  "target": "00bf4bdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b54`](#insn-00bf4b54)

~~~json
{
  "source": "00bf4b54",
  "target": "00bf4be4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b60`](#insn-00bf4b60)

~~~json
{
  "source": "00bf4b60",
  "target": "00bf4b74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b6c`](#insn-00bf4b6c)

~~~json
{
  "source": "00bf4b6c",
  "target": "00bf4bb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b70`](#insn-00bf4b70)

~~~json
{
  "source": "00bf4b70",
  "target": "00bf4bc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b90`](#insn-00bf4b90)

~~~json
{
  "source": "00bf4b90",
  "target": "00bf4bec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4b9c`](#insn-00bf4b9c)

~~~json
{
  "source": "00bf4b9c",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf4bbc`](#insn-00bf4bbc)

~~~json
{
  "source": "00bf4bbc",
  "target": "00c59270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf4bc4`](#insn-00bf4bc4)

~~~json
{
  "source": "00bf4bc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4bc8`](#insn-00bf4bc8)

~~~json
{
  "source": "00bf4bc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4bcc`](#insn-00bf4bcc)

~~~json
{
  "source": "00bf4bcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4bd0`](#insn-00bf4bd0)

~~~json
{
  "source": "00bf4bd0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4be0`](#insn-00bf4be0)

~~~json
{
  "source": "00bf4be0",
  "target": "00bf3bec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf4be8`](#insn-00bf4be8)

~~~json
{
  "source": "00bf4be8",
  "target": "006d7ab4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf4bec`](#insn-00bf4bec)

~~~json
{
  "source": "00bf4bec",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
