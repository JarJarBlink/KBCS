# 00a9baec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a9b868`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9b/00a9b868.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0063.md#compare-640c814c4f026cc92052e9a8ff851fea)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a9baec",
  "name": "FUN_00a9baec",
  "size": 280,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "837eae85f0400ffc3d5f19ef93d3ef5d6561d8d1353548e1cd399345dc943104",
  "source_text_sha256": "837eae85f0400ffc3d5f19ef93d3ef5d6561d8d1353548e1cd399345dc943104",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a9baec",
        "00a9bbff"
      ],
      [
        "00a9bc50",
        "00a9bc53"
      ]
    ],
    "bytes_sha256": "7ae4bc7081174ea8db9ebe62ccd5c4ccc4a75491517742fa7def5124e544b2e3",
    "instruction_count": 70,
    "instruction_bytes": 280,
    "body_bytes": 280,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0044fc50](../0044f/0044fc50.md)
- [00455668](../00455/00455668.md)
- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [007647c4](../00764/007647c4.md)
- [00765320](../00765/00765320.md)
- [00852654](../00852/00852654.md)
- [008ba4e4](../008ba/008ba4e4.md)
- [00a9bd0c](../00a9b/00a9bd0c.md)
- [00a9bd10](../00a9b/00a9bd10.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1627 bytes

~~~c

void FUN_00a9baec(long param_1,undefined8 *param_2,int *param_3)

{
  long lVar1;
  undefined8 uVar2;
  undefined ***pppuVar3;
  long lVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  byte local_a0 [16];
  void *local_90;
  byte local_88 [16];
  void *local_78;
  undefined **local_70;
  undefined8 uStack_68;
  undefined ***local_50;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  if (*param_3 != 2) goto LAB_00a9bbdc;
  uVar5 = *param_2;
  uVar6 = *(undefined8 *)(param_1 + 8);
  uVar2 = FUN_0044fc50();
  FUN_00852654();
  FUN_007647c4(local_88);
  FUN_00852654();
  FUN_00765320(local_a0);
  local_70 = &PTR_FUN_00c8e008;
  uStack_68 = uVar6;
  local_50 = &local_70;
                    /* try { // try from 00a9bb64 to 00b9bb97 has its CatchHandler @ 00a9cd94 */
  FUN_00455668(uVar2,local_88,local_a0,&local_70);
  if (local_50 == &local_70) {
    lVar4 = 0x20;
    pppuVar3 = &local_70;
LAB_00a9bb88:
    (**(code **)((long)*pppuVar3 + lVar4))();
  }
  else if (local_50 != (undefined ***)0x0) {
    lVar4 = 0x28;
    pppuVar3 = local_50;
    goto LAB_00a9bb88;
  }
                    /* try { // try from 00a9bb98 to 00b9bcc3 has its CatchHandler @ 00a983a4 */
  if ((local_a0[0] & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_88[0] & 1) != 0) {
    _ZdlPv(local_78);
  }
  lVar4 = FUN_00852654();
  *(undefined1 *)(lVar4 + 0x4796b9) = 0;
  uVar2 = FUN_0047b064();
  FUN_0047d144(uVar2,0xb,0);
  FUN_008ba4e4(uVar5);
LAB_00a9bbdc:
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
<a id="insn-00a9baec"></a> `00a9baec` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00a9baf0"></a> `00a9baf0` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a9baf4"></a> `00a9baf4` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00a9baf8"></a> `00a9baf8` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00a9bafc"></a> `00a9bafc` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00a9bb00"></a> `00a9bb00` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00a9bb04"></a> `00a9bb04` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9bb08"></a> `00a9bb08` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9bb0c"></a> `00a9bb0c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00a9bb10"></a> `00a9bb10` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00a9bb14"></a> `00a9bb14` | `41 06 00 54` | b.ne 0x00a9bbdc | `CONDITIONAL_JUMP`
<a id="insn-00a9bb18"></a> `00a9bb18` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-00a9bb1c"></a> `00a9bb1c` | `16 04 40 f9` | ldr x22,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00a9bb20"></a> `00a9bb20` | `4c d0 e6 97` | bl 0x0044fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb24"></a> `00a9bb24` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00a9bb28"></a> `00a9bb28` | `cb da f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb2c"></a> `00a9bb2c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00a9bb30"></a> `00a9bb30` | `25 23 f3 97` | bl 0x007647c4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb34"></a> `00a9bb34` | `c8 da f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb38"></a> `00a9bb38` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00a9bb3c"></a> `00a9bb3c` | `f9 25 f3 97` | bl 0x00765320 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb40"></a> `00a9bb40` | `88 0f 00 f0` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00a9bb44"></a> `00a9bb44` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00a9bb48"></a> `00a9bb48` | `e8 5b 03 a9` | stp x8,x22,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a9bb4c"></a> `00a9bb4c` | `f6 c3 00 91` | add x22,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00a9bb50"></a> `00a9bb50` | `f6 2b 00 f9` | str x22,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9bb54"></a> `00a9bb54` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00a9bb58"></a> `00a9bb58` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-00a9bb5c"></a> `00a9bb5c` | `e3 c3 00 91` | add x3,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00a9bb60"></a> `00a9bb60` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a9bb64"></a> `00a9bb64` | `c1 e6 e6 97` | bl 0x00455668 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bb68"></a> `00a9bb68` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9bb6c"></a> `00a9bb6c` | `1f 00 16 eb` | cmp x0,x22 | `FALL_THROUGH`
<a id="insn-00a9bb70"></a> `00a9bb70` | `80 00 00 54` | b.eq 0x00a9bb80 | `CONDITIONAL_JUMP`
<a id="insn-00a9bb74"></a> `00a9bb74` | `00 01 00 b4` | cbz x0,0x00a9bb94 | `CONDITIONAL_JUMP`
<a id="insn-00a9bb78"></a> `00a9bb78` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00a9bb7c"></a> `00a9bb7c` | `03 00 00 14` | b 0x00a9bb88 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9bb80"></a> `00a9bb80` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00a9bb84"></a> `00a9bb84` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00a9bb88"></a> `00a9bb88` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00a9bb8c"></a> `00a9bb8c` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9bb90"></a> `00a9bb90` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a9bb94"></a> `00a9bb94` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00a9bb98"></a> `00a9bb98` | `68 00 00 36` | tbz w8,#0x0,0x00a9bba4 | `CONDITIONAL_JUMP`
<a id="insn-00a9bb9c"></a> `00a9bb9c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a9bba0"></a> `00a9bba0` | `90 f5 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bba4"></a> `00a9bba4` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00a9bba8"></a> `00a9bba8` | `68 00 00 36` | tbz w8,#0x0,0x00a9bbb4 | `CONDITIONAL_JUMP`
<a id="insn-00a9bbac"></a> `00a9bbac` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00a9bbb0"></a> `00a9bbb0` | `8c f5 06 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bbb4"></a> `00a9bbb4` | `a8 da f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bbb8"></a> `00a9bbb8` | `28 d7 92 52` | mov w8,#0x96b9 | `FALL_THROUGH`
<a id="insn-00a9bbbc"></a> `00a9bbbc` | `e8 08 a0 72` | movk w8,#0x47, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9bbc0"></a> `00a9bbc0` | `1f 68 28 38` | strb wzr,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00a9bbc4"></a> `00a9bbc4` | `28 7d e7 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bbc8"></a> `00a9bbc8` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00a9bbcc"></a> `00a9bbcc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00a9bbd0"></a> `00a9bbd0` | `5d 85 e7 97` | bl 0x0047d144 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bbd4"></a> `00a9bbd4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9bbd8"></a> `00a9bbd8` | `43 7a f8 97` | bl 0x008ba4e4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9bbdc"></a> `00a9bbdc` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9bbe0"></a> `00a9bbe0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9bbe4"></a> `00a9bbe4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9bbe8"></a> `00a9bbe8` | `41 03 00 54` | b.ne 0x00a9bc50 | `CONDITIONAL_JUMP`
<a id="insn-00a9bbec"></a> `00a9bbec` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00a9bbf0"></a> `00a9bbf0` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00a9bbf4"></a> `00a9bbf4` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00a9bbf8"></a> `00a9bbf8` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00a9bbfc"></a> `00a9bbfc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a9bc50"></a> `00a9bc50` | `70 f5 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a9baec`](#insn-00a9baec) 範囲 `[['00a9baec', '00a9bb17']]`
  - `CONDITIONAL_JUMP` [`00a9bb14`](#insn-00a9bb14) → [`00a9bbdc`](#insn-00a9bbdc)
  - `FALL_THROUGH` [`00a9bb14`](#insn-00a9bb14) → [`00a9bb18`](#insn-00a9bb18)
- ブロック [`00a9bb18`](#insn-00a9bb18) 範囲 `[['00a9bb18', '00a9bb63']]`
  - `FALL_THROUGH` [`00a9bb60`](#insn-00a9bb60) → [`00a9bb64`](#insn-00a9bb64)
- ブロック [`00a9bb64`](#insn-00a9bb64) 範囲 `[['00a9bb64', '00a9bb73']]`
  - `CONDITIONAL_JUMP` [`00a9bb70`](#insn-00a9bb70) → [`00a9bb80`](#insn-00a9bb80)
  - `FALL_THROUGH` [`00a9bb70`](#insn-00a9bb70) → [`00a9bb74`](#insn-00a9bb74)
- ブロック [`00a9bb74`](#insn-00a9bb74) 範囲 `[['00a9bb74', '00a9bb77']]`
  - `CONDITIONAL_JUMP` [`00a9bb74`](#insn-00a9bb74) → [`00a9bb94`](#insn-00a9bb94)
  - `FALL_THROUGH` [`00a9bb74`](#insn-00a9bb74) → [`00a9bb78`](#insn-00a9bb78)
- ブロック [`00a9bb78`](#insn-00a9bb78) 範囲 `[['00a9bb78', '00a9bb7f']]`
  - `UNCONDITIONAL_JUMP` [`00a9bb7c`](#insn-00a9bb7c) → [`00a9bb88`](#insn-00a9bb88)
- ブロック [`00a9bb80`](#insn-00a9bb80) 範囲 `[['00a9bb80', '00a9bb87']]`
  - `FALL_THROUGH` [`00a9bb84`](#insn-00a9bb84) → [`00a9bb88`](#insn-00a9bb88)
- ブロック [`00a9bb88`](#insn-00a9bb88) 範囲 `[['00a9bb88', '00a9bb93']]`
  - `FALL_THROUGH` [`00a9bb90`](#insn-00a9bb90) → [`00a9bb94`](#insn-00a9bb94)
- ブロック [`00a9bb94`](#insn-00a9bb94) 範囲 `[['00a9bb94', '00a9bb97']]`
  - `FALL_THROUGH` [`00a9bb94`](#insn-00a9bb94) → [`00a9bb98`](#insn-00a9bb98)
- ブロック [`00a9bb98`](#insn-00a9bb98) 範囲 `[['00a9bb98', '00a9bb9b']]`
  - `CONDITIONAL_JUMP` [`00a9bb98`](#insn-00a9bb98) → [`00a9bba4`](#insn-00a9bba4)
  - `FALL_THROUGH` [`00a9bb98`](#insn-00a9bb98) → [`00a9bb9c`](#insn-00a9bb9c)
- ブロック [`00a9bb9c`](#insn-00a9bb9c) 範囲 `[['00a9bb9c', '00a9bba3']]`
  - `FALL_THROUGH` [`00a9bba0`](#insn-00a9bba0) → [`00a9bba4`](#insn-00a9bba4)
- ブロック [`00a9bba4`](#insn-00a9bba4) 範囲 `[['00a9bba4', '00a9bbab']]`
  - `CONDITIONAL_JUMP` [`00a9bba8`](#insn-00a9bba8) → [`00a9bbb4`](#insn-00a9bbb4)
  - `FALL_THROUGH` [`00a9bba8`](#insn-00a9bba8) → [`00a9bbac`](#insn-00a9bbac)
- ブロック [`00a9bbac`](#insn-00a9bbac) 範囲 `[['00a9bbac', '00a9bbb3']]`
  - `FALL_THROUGH` [`00a9bbb0`](#insn-00a9bbb0) → [`00a9bbb4`](#insn-00a9bbb4)
- ブロック [`00a9bbb4`](#insn-00a9bbb4) 範囲 `[['00a9bbb4', '00a9bbdb']]`
  - `FALL_THROUGH` [`00a9bbd8`](#insn-00a9bbd8) → [`00a9bbdc`](#insn-00a9bbdc)
- ブロック [`00a9bbdc`](#insn-00a9bbdc) 範囲 `[['00a9bbdc', '00a9bbeb']]`
  - `CONDITIONAL_JUMP` [`00a9bbe8`](#insn-00a9bbe8) → [`00a9bc50`](#insn-00a9bc50)
  - `FALL_THROUGH` [`00a9bbe8`](#insn-00a9bbe8) → [`00a9bbec`](#insn-00a9bbec)
- ブロック [`00a9bbec`](#insn-00a9bbec) 範囲 `[['00a9bbec', '00a9bbff']]`
- ブロック [`00a9bc50`](#insn-00a9bc50) 範囲 `[['00a9bc50', '00a9bc53']]`

## 命令位置別の参照

- [`00a9baf0`](#insn-00a9baf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9baf4`](#insn-00a9baf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9baf8`](#insn-00a9baf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb08`](#insn-00a9bb08) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb14`](#insn-00a9bb14) → [`00a9bbdc`](#insn-00a9bbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb20`](#insn-00a9bb20) → [`0044fc50`](../0044f/0044fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044fc50` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb28`](#insn-00a9bb28) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb30`](#insn-00a9bb30) → [`007647c4`](../00764/007647c4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007647c4` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb34`](#insn-00a9bb34) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb3c`](#insn-00a9bb3c) → [`00765320`](../00765/00765320.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00765320` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb48`](#insn-00a9bb48) → `00c8e008`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00a9bb48`](#insn-00a9bb48) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb50`](#insn-00a9bb50) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb64`](#insn-00a9bb64) → [`00455668`](../00455/00455668.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00455668` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb68`](#insn-00a9bb68) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb70`](#insn-00a9bb70) → [`00a9bb80`](#insn-00a9bb80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb74`](#insn-00a9bb74) → [`00a9bb94`](#insn-00a9bb94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb7c`](#insn-00a9bb7c) → [`00a9bb88`](#insn-00a9bb88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb88`](#insn-00a9bb88) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb8c`](#insn-00a9bb8c) → `00c8e028`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a9bb8c`](#insn-00a9bb8c) → `00c8e030`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00a9bb90`](#insn-00a9bb90) → [`00a9bd0c`](00a9bd0c.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00a9bd0c` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb90`](#insn-00a9bb90) → [`00a9bd10`](00a9bd10.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00a9bd10` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb94`](#insn-00a9bb94) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb98`](#insn-00a9bb98) → [`00a9bba4`](#insn-00a9bba4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bb9c`](#insn-00a9bb9c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bba0`](#insn-00a9bba0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9bba4`](#insn-00a9bba4) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bba8`](#insn-00a9bba8) → [`00a9bbb4`](#insn-00a9bbb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbac`](#insn-00a9bbac) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbb0`](#insn-00a9bbb0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbb4`](#insn-00a9bbb4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbc4`](#insn-00a9bbc4) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbd0`](#insn-00a9bbd0) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbd8`](#insn-00a9bbd8) → [`008ba4e4`](../008ba/008ba4e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba4e4` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbe0`](#insn-00a9bbe0) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbe8`](#insn-00a9bbe8) → [`00a9bc50`](#insn-00a9bc50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbec`](#insn-00a9bbec) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbf0`](#insn-00a9bbf0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bbf4`](#insn-00a9bbf4) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9bc50`](#insn-00a9bc50) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a9baf0`](#insn-00a9baf0)

~~~json
{
  "source": "00a9baf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9baf4`](#insn-00a9baf4)

~~~json
{
  "source": "00a9baf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9baf8`](#insn-00a9baf8)

~~~json
{
  "source": "00a9baf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb08`](#insn-00a9bb08)

~~~json
{
  "source": "00a9bb08",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb14`](#insn-00a9bb14)

~~~json
{
  "source": "00a9bb14",
  "target": "00a9bbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb20`](#insn-00a9bb20)

~~~json
{
  "source": "00a9bb20",
  "target": "0044fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb28`](#insn-00a9bb28)

~~~json
{
  "source": "00a9bb28",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb30`](#insn-00a9bb30)

~~~json
{
  "source": "00a9bb30",
  "target": "007647c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb34`](#insn-00a9bb34)

~~~json
{
  "source": "00a9bb34",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb3c`](#insn-00a9bb3c)

~~~json
{
  "source": "00a9bb3c",
  "target": "00765320",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb48`](#insn-00a9bb48)

~~~json
{
  "source": "00a9bb48",
  "target": "00c8e008",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e008",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9bb48`](#insn-00a9bb48)

~~~json
{
  "source": "00a9bb48",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb50`](#insn-00a9bb50)

~~~json
{
  "source": "00a9bb50",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb64`](#insn-00a9bb64)

~~~json
{
  "source": "00a9bb64",
  "target": "00455668",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb68`](#insn-00a9bb68)

~~~json
{
  "source": "00a9bb68",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb70`](#insn-00a9bb70)

~~~json
{
  "source": "00a9bb70",
  "target": "00a9bb80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb74`](#insn-00a9bb74)

~~~json
{
  "source": "00a9bb74",
  "target": "00a9bb94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb7c`](#insn-00a9bb7c)

~~~json
{
  "source": "00a9bb7c",
  "target": "00a9bb88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb88`](#insn-00a9bb88)

~~~json
{
  "source": "00a9bb88",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb8c`](#insn-00a9bb8c)

~~~json
{
  "source": "00a9bb8c",
  "target": "00c8e028",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e028",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9bb8c`](#insn-00a9bb8c)

~~~json
{
  "source": "00a9bb8c",
  "target": "00c8e030",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e030",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9bb90`](#insn-00a9bb90)

~~~json
{
  "source": "00a9bb90",
  "target": "00a9bd0c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb90`](#insn-00a9bb90)

~~~json
{
  "source": "00a9bb90",
  "target": "00a9bd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bb94`](#insn-00a9bb94)

~~~json
{
  "source": "00a9bb94",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb98`](#insn-00a9bb98)

~~~json
{
  "source": "00a9bb98",
  "target": "00a9bba4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bb9c`](#insn-00a9bb9c)

~~~json
{
  "source": "00a9bb9c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bba0`](#insn-00a9bba0)

~~~json
{
  "source": "00a9bba0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bba4`](#insn-00a9bba4)

~~~json
{
  "source": "00a9bba4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bba8`](#insn-00a9bba8)

~~~json
{
  "source": "00a9bba8",
  "target": "00a9bbb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbac`](#insn-00a9bbac)

~~~json
{
  "source": "00a9bbac",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbb0`](#insn-00a9bbb0)

~~~json
{
  "source": "00a9bbb0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bbb4`](#insn-00a9bbb4)

~~~json
{
  "source": "00a9bbb4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bbc4`](#insn-00a9bbc4)

~~~json
{
  "source": "00a9bbc4",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bbd0`](#insn-00a9bbd0)

~~~json
{
  "source": "00a9bbd0",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bbd8`](#insn-00a9bbd8)

~~~json
{
  "source": "00a9bbd8",
  "target": "008ba4e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9bbe0`](#insn-00a9bbe0)

~~~json
{
  "source": "00a9bbe0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbe8`](#insn-00a9bbe8)

~~~json
{
  "source": "00a9bbe8",
  "target": "00a9bc50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbec`](#insn-00a9bbec)

~~~json
{
  "source": "00a9bbec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbf0`](#insn-00a9bbf0)

~~~json
{
  "source": "00a9bbf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bbf4`](#insn-00a9bbf4)

~~~json
{
  "source": "00a9bbf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9bc50`](#insn-00a9bc50)

~~~json
{
  "source": "00a9bc50",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
