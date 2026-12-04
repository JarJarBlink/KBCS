# 00bfbcdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfba58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-76429298f82f91c06c88a4ea8afbc673)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbcdc",
  "name": "FUN_00bfbcdc",
  "size": 252,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fa09ca15c35fbfb88628d5a9d6978e5be0cee7b886f2c050b02f87ef65b46646",
  "source_text_sha256": "fa09ca15c35fbfb88628d5a9d6978e5be0cee7b886f2c050b02f87ef65b46646",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbcdc",
        "00bfbdd7"
      ]
    ],
    "bytes_sha256": "f44875bcf1f0887f3d7fe8c9eb7ebbd86cf0d12202b5e72613231ca71c2ff97c",
    "instruction_count": 63,
    "instruction_bytes": 252,
    "body_bytes": 252,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfbf48](../00bfb/00bfbf48.md)

## 呼び出し先

- [00bfbf60](../00bfb/00bfbf60.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59330](../00c59/00c59330.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3312 bytes

~~~c

void FUN_00bfbcdc(long param_1,undefined8 param_2,undefined8 param_3)

{
  ulong uVar1;
  long *plVar2;
  long lVar3;
  long *plVar4;
  long lVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  size_t sVar8;
  ulong uVar9;
  ulong uVar10;
  void *pvVar11;
  long lVar12;
  long lVar13;
  long *plVar14;
  undefined1 auVar15 [16];
  
  puVar6 = *(undefined8 **)(param_1 + 0x20);
  if (puVar6 < *(undefined8 **)(param_1 + 0x28)) {
    *puVar6 = param_2;
    puVar6[1] = param_3;
    puVar6 = puVar6 + 2;
  }
  else {
    pvVar11 = *(void **)(param_1 + 0x18);
    sVar8 = (long)puVar6 - (long)pvVar11;
    lVar12 = (long)sVar8 >> 4;
    uVar1 = lVar12 + 1;
    if (uVar1 >> 0x3c != 0) {
      auVar15 = FUN_00bfbf60(param_1 + 0x18);
      lVar12 = auVar15._8_8_;
      plVar4 = auVar15._0_8_;
      plVar2 = (long *)plVar4[1];
      if (plVar2 < (long *)plVar4[2]) {
        plVar14 = plVar2 + 1;
        *plVar2 = lVar12;
      }
      else {
        pvVar11 = (void *)*plVar4;
        sVar8 = (long)plVar2 - (long)pvVar11;
        lVar13 = (long)sVar8 >> 3;
        uVar1 = lVar13 + 1;
        if (uVar1 >> 0x3d != 0) {
          puVar6 = (undefined8 *)FUN_00bfbf78(plVar4);
          puVar7 = (undefined8 *)_Znwm(0x30);
          *puVar6 = puVar7;
          puVar7[1] = 0;
          *puVar7 = 0;
          puVar7[3] = 0;
          puVar7[2] = 0;
          puVar7[5] = 0;
          puVar7[4] = 0;
          return;
        }
        uVar9 = plVar4[2] - (long)pvVar11;
        uVar10 = (long)uVar9 >> 2;
        if (uVar10 <= uVar1) {
          uVar10 = uVar1;
        }
        if (0x7ffffffffffffff7 < uVar9) {
          uVar10 = 0x1fffffffffffffff;
        }
        if (uVar10 == 0) {
          lVar5 = 0;
          lVar3 = lVar13;
        }
        else {
          lVar5 = _Znwm(uVar10 << 3);
          pvVar11 = (void *)*plVar4;
          sVar8 = plVar4[1] - (long)pvVar11;
          lVar3 = (long)sVar8 >> 3;
        }
        plVar2 = (long *)(lVar5 + lVar13 * 8);
        plVar14 = plVar2 + 1;
        *plVar2 = lVar12;
        memcpy(plVar2 + -lVar3,pvVar11,sVar8);
        *plVar4 = (long)(plVar2 + -lVar3);
        plVar4[1] = (long)plVar14;
        plVar4[2] = lVar5 + uVar10 * 8;
        if (pvVar11 != (void *)0x0) {
          _ZdlPv(pvVar11);
        }
      }
      plVar4[1] = (long)plVar14;
      FUN_00c54ff0(1,lVar12 + 8);
      return;
    }
    uVar9 = (long)*(undefined8 **)(param_1 + 0x28) - (long)pvVar11;
    uVar10 = (long)uVar9 >> 3;
    if (uVar10 <= uVar1) {
      uVar10 = uVar1;
    }
    if (0x7fffffffffffffef < uVar9) {
      uVar10 = 0xfffffffffffffff;
    }
    if (uVar10 == 0) {
      lVar3 = 0;
      lVar13 = lVar12;
    }
    else {
      lVar3 = _Znwm(uVar10 << 4);
      pvVar11 = *(void **)(param_1 + 0x18);
      sVar8 = *(long *)(param_1 + 0x20) - (long)pvVar11;
      lVar13 = (long)sVar8 >> 4;
    }
    puVar7 = (undefined8 *)(lVar3 + lVar12 * 0x10);
    *puVar7 = param_2;
    puVar7[1] = param_3;
    puVar6 = puVar7 + 2;
    memcpy(puVar7 + lVar13 * -2,pvVar11,sVar8);
    *(undefined8 **)(param_1 + 0x18) = puVar7 + lVar13 * -2;
    *(undefined8 **)(param_1 + 0x20) = puVar6;
    *(ulong *)(param_1 + 0x28) = lVar3 + uVar10 * 0x10;
    if (pvVar11 != (void *)0x0) {
      _ZdlPv(pvVar11);
    }
  }
  *(undefined8 **)(param_1 + 0x20) = puVar6;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbcdc"></a> `00bfbcdc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbce0"></a> `00bfbce0` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bfbce4"></a> `00bfbce4` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbce8"></a> `00bfbce8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbcec"></a> `00bfbcec` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbcf0"></a> `00bfbcf0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfbcf4"></a> `00bfbcf4` | `08 24 42 a9` | ldp x8,x9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbcf8"></a> `00bfbcf8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfbcfc"></a> `00bfbcfc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfbd00"></a> `00bfbd00` | `82 00 00 54` | b.cs 0x00bfbd10 | `CONDITIONAL_JUMP`
<a id="insn-00bfbd04"></a> `00bfbd04` | `01 09 00 a9` | stp x1,x2,[x8] | `FALL_THROUGH`
<a id="insn-00bfbd08"></a> `00bfbd08` | `16 41 00 91` | add x22,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfbd0c"></a> `00bfbd0c` | `2a 00 00 14` | b 0x00bfbdb4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbd10"></a> `00bfbd10` | `74 82 41 f8` | ldur x20,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bfbd14"></a> `00bfbd14` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00bfbd18"></a> `00bfbd18` | `15 fd 44 93` | asr x21,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfbd1c"></a> `00bfbd1c` | `aa 06 00 91` | add x10,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbd20"></a> `00bfbd20` | `4b fd 7c d3` | lsr x11,x10,#0x3c | `FALL_THROUGH`
<a id="insn-00bfbd24"></a> `00bfbd24` | `6b 05 00 b5` | cbnz x11,0x00bfbdd0 | `CONDITIONAL_JUMP`
<a id="insn-00bfbd28"></a> `00bfbd28` | `29 01 14 cb` | sub x9,x9,x20 | `FALL_THROUGH`
<a id="insn-00bfbd2c"></a> `00bfbd2c` | `ec eb 7c b2` | orr x12,xzr,#0x7ffffffffffffff0 | `FALL_THROUGH`
<a id="insn-00bfbd30"></a> `00bfbd30` | `2b fd 43 93` | asr x11,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bfbd34"></a> `00bfbd34` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00bfbd38"></a> `00bfbd38` | `6a 81 8a 9a` | csel x10,x11,x10,hi | `FALL_THROUGH`
<a id="insn-00bfbd3c"></a> `00bfbd3c` | `3f 01 0c eb` | cmp x9,x12 | `FALL_THROUGH`
<a id="insn-00bfbd40"></a> `00bfbd40` | `09 00 fe 92` | mov x9,#0xfffffffffffffff | `FALL_THROUGH`
<a id="insn-00bfbd44"></a> `00bfbd44` | `56 31 89 9a` | csel x22,x10,x9,cc | `FALL_THROUGH`
<a id="insn-00bfbd48"></a> `00bfbd48` | `76 01 00 b4` | cbz x22,0x00bfbd74 | `CONDITIONAL_JUMP`
<a id="insn-00bfbd4c"></a> `00bfbd4c` | `c0 ee 7c d3` | lsl x0,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00bfbd50"></a> `00bfbd50` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bfbd54"></a> `00bfbd54` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00bfbd58"></a> `00bfbd58` | `1a 75 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbd5c"></a> `00bfbd5c` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bfbd60"></a> `00bfbd60` | `74 a2 41 a9` | ldp x20,x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bfbd64"></a> `00bfbd64` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bfbd68"></a> `00bfbd68` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00bfbd6c"></a> `00bfbd6c` | `09 fd 44 93` | asr x9,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfbd70"></a> `00bfbd70` | `03 00 00 14` | b 0x00bfbd7c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbd74"></a> `00bfbd74` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bfbd78"></a> `00bfbd78` | `e9 03 15 aa` | mov x9,x21 | `FALL_THROUGH`
<a id="insn-00bfbd7c"></a> `00bfbd7c` | `0a 10 15 8b` | add x10,x0,x21, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00bfbd80"></a> `00bfbd80` | `17 10 16 8b` | add x23,x0,x22, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00bfbd84"></a> `00bfbd84` | `55 11 09 cb` | sub x21,x10,x9, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00bfbd88"></a> `00bfbd88` | `41 09 00 a9` | stp x1,x2,[x10] | `FALL_THROUGH`
<a id="insn-00bfbd8c"></a> `00bfbd8c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bfbd90"></a> `00bfbd90` | `e2 03 08 aa` | mov x2,x8 | `FALL_THROUGH`
<a id="insn-00bfbd94"></a> `00bfbd94` | `56 41 00 91` | add x22,x10,#0x10 | `FALL_THROUGH`
<a id="insn-00bfbd98"></a> `00bfbd98` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bfbd9c"></a> `00bfbd9c` | `65 75 01 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbda0"></a> `00bfbda0` | `75 da 01 a9` | stp x21,x22,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bfbda4"></a> `00bfbda4` | `77 16 00 f9` | str x23,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bfbda8"></a> `00bfbda8` | `74 00 00 b4` | cbz x20,0x00bfbdb4 | `CONDITIONAL_JUMP`
<a id="insn-00bfbdac"></a> `00bfbdac` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfbdb0"></a> `00bfbdb0` | `0c 75 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbdb4"></a> `00bfbdb4` | `76 12 00 f9` | str x22,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbdb8"></a> `00bfbdb8` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbdbc"></a> `00bfbdbc` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbdc0"></a> `00bfbdc0` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbdc4"></a> `00bfbdc4` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bfbdc8"></a> `00bfbdc8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbdcc"></a> `00bfbdcc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfbdd0"></a> `00bfbdd0` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfbdd4"></a> `00bfbdd4` | `63 00 00 94` | bl 0x00bfbf60 | `UNCONDITIONAL_CALL`

## 基本ブロックと分岐先

- ブロック [`00bfbcdc`](#insn-00bfbcdc) 範囲 `[['00bfbcdc', '00bfbd03']]`
  - `CONDITIONAL_JUMP` [`00bfbd00`](#insn-00bfbd00) → [`00bfbd10`](#insn-00bfbd10)
  - `FALL_THROUGH` [`00bfbd00`](#insn-00bfbd00) → [`00bfbd04`](#insn-00bfbd04)
- ブロック [`00bfbd04`](#insn-00bfbd04) 範囲 `[['00bfbd04', '00bfbd0f']]`
  - `UNCONDITIONAL_JUMP` [`00bfbd0c`](#insn-00bfbd0c) → [`00bfbdb4`](#insn-00bfbdb4)
- ブロック [`00bfbd10`](#insn-00bfbd10) 範囲 `[['00bfbd10', '00bfbd27']]`
  - `CONDITIONAL_JUMP` [`00bfbd24`](#insn-00bfbd24) → [`00bfbdd0`](#insn-00bfbdd0)
  - `FALL_THROUGH` [`00bfbd24`](#insn-00bfbd24) → [`00bfbd28`](#insn-00bfbd28)
- ブロック [`00bfbd28`](#insn-00bfbd28) 範囲 `[['00bfbd28', '00bfbd4b']]`
  - `CONDITIONAL_JUMP` [`00bfbd48`](#insn-00bfbd48) → [`00bfbd74`](#insn-00bfbd74)
  - `FALL_THROUGH` [`00bfbd48`](#insn-00bfbd48) → [`00bfbd4c`](#insn-00bfbd4c)
- ブロック [`00bfbd4c`](#insn-00bfbd4c) 範囲 `[['00bfbd4c', '00bfbd73']]`
  - `UNCONDITIONAL_JUMP` [`00bfbd70`](#insn-00bfbd70) → [`00bfbd7c`](#insn-00bfbd7c)
- ブロック [`00bfbd74`](#insn-00bfbd74) 範囲 `[['00bfbd74', '00bfbd7b']]`
  - `FALL_THROUGH` [`00bfbd78`](#insn-00bfbd78) → [`00bfbd7c`](#insn-00bfbd7c)
- ブロック [`00bfbd7c`](#insn-00bfbd7c) 範囲 `[['00bfbd7c', '00bfbdab']]`
  - `CONDITIONAL_JUMP` [`00bfbda8`](#insn-00bfbda8) → [`00bfbdb4`](#insn-00bfbdb4)
  - `FALL_THROUGH` [`00bfbda8`](#insn-00bfbda8) → [`00bfbdac`](#insn-00bfbdac)
- ブロック [`00bfbdac`](#insn-00bfbdac) 範囲 `[['00bfbdac', '00bfbdb3']]`
  - `FALL_THROUGH` [`00bfbdb0`](#insn-00bfbdb0) → [`00bfbdb4`](#insn-00bfbdb4)
- ブロック [`00bfbdb4`](#insn-00bfbdb4) 範囲 `[['00bfbdb4', '00bfbdcf']]`
- ブロック [`00bfbdd0`](#insn-00bfbdd0) 範囲 `[['00bfbdd0', '00bfbdd7']]`
  - `FALL_THROUGH` [`00bfbdd4`](#insn-00bfbdd4) → [`00bfbdd8`](00bfbdd8.md)

## 命令位置別の参照

- [`00bfbce0`](#insn-00bfbce0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbce4`](#insn-00bfbce4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbce8`](#insn-00bfbce8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbcec`](#insn-00bfbcec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd00`](#insn-00bfbd00) → [`00bfbd10`](#insn-00bfbd10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd0c`](#insn-00bfbd0c) → [`00bfbdb4`](#insn-00bfbdb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd24`](#insn-00bfbd24) → [`00bfbdd0`](#insn-00bfbdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd48`](#insn-00bfbd48) → [`00bfbd74`](#insn-00bfbd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd58`](#insn-00bfbd58) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd70`](#insn-00bfbd70) → [`00bfbd7c`](#insn-00bfbd7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbd9c`](#insn-00bfbd9c) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bfbda8`](#insn-00bfbda8) → [`00bfbdb4`](#insn-00bfbdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdb0`](#insn-00bfbdb0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdb8`](#insn-00bfbdb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdbc`](#insn-00bfbdbc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdc0`](#insn-00bfbdc0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdc4`](#insn-00bfbdc4) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbdd4`](#insn-00bfbdd4) → [`00bfbf60`](00bfbf60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfbf60` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbce0`](#insn-00bfbce0)

~~~json
{
  "source": "00bfbce0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbce4`](#insn-00bfbce4)

~~~json
{
  "source": "00bfbce4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbce8`](#insn-00bfbce8)

~~~json
{
  "source": "00bfbce8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbcec`](#insn-00bfbcec)

~~~json
{
  "source": "00bfbcec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd00`](#insn-00bfbd00)

~~~json
{
  "source": "00bfbd00",
  "target": "00bfbd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd0c`](#insn-00bfbd0c)

~~~json
{
  "source": "00bfbd0c",
  "target": "00bfbdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd24`](#insn-00bfbd24)

~~~json
{
  "source": "00bfbd24",
  "target": "00bfbdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd48`](#insn-00bfbd48)

~~~json
{
  "source": "00bfbd48",
  "target": "00bfbd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd58`](#insn-00bfbd58)

~~~json
{
  "source": "00bfbd58",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbd70`](#insn-00bfbd70)

~~~json
{
  "source": "00bfbd70",
  "target": "00bfbd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbd9c`](#insn-00bfbd9c)

~~~json
{
  "source": "00bfbd9c",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbda8`](#insn-00bfbda8)

~~~json
{
  "source": "00bfbda8",
  "target": "00bfbdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbdb0`](#insn-00bfbdb0)

~~~json
{
  "source": "00bfbdb0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbdb8`](#insn-00bfbdb8)

~~~json
{
  "source": "00bfbdb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbdbc`](#insn-00bfbdbc)

~~~json
{
  "source": "00bfbdbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbdc0`](#insn-00bfbdc0)

~~~json
{
  "source": "00bfbdc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbdc4`](#insn-00bfbdc4)

~~~json
{
  "source": "00bfbdc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbdd4`](#insn-00bfbdd4)

~~~json
{
  "source": "00bfbdd4",
  "target": "00bfbf60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
