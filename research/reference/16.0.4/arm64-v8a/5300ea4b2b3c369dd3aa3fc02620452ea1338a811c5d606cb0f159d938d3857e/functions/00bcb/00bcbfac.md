# 00bcbfac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcbd28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbd28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-29bc08de7bb23a7fbb8a2e60f7413315)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcbfac",
  "name": "_ZN8firebase4auth8AuthDataD2Ev",
  "size": 224,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "77436c9f3b0ce5d2c91650a7b5c795c4a4403cfef532065b2ccd75439d694273",
  "source_text_sha256": "77436c9f3b0ce5d2c91650a7b5c795c4a4403cfef532065b2ccd75439d694273",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcbfac",
        "00bcc08b"
      ]
    ],
    "bytes_sha256": "99ae4bd5ac3057f0bcf2500d9dff64558e4d3afafb40a9dfd0a6aa6e225a9cb4",
    "instruction_count": 56,
    "instruction_bytes": 224,
    "body_bytes": 224,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ede0](../00c5e/00c5ede0.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5bd80](../00c5b/00c5bd80.md)
- [00c5bdd0](../00c5b/00c5bdd0.md)
- [00c5bf80](../00c5b/00c5bf80.md)
- [00c5ecd0](../00c5e/00c5ecd0.md)
- [00c5ecf0](../00c5e/00c5ecf0.md)
- [00c5ed90](../00c5e/00c5ed90.md)
- [00c5eda0](../00c5e/00c5eda0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1416 bytes

~~~c

void _ZN8firebase4auth8AuthDataD2Ev(undefined8 *param_1)

{
  void *pvVar1;
  
  _ZN8firebase4auth14ClearUserInfosEPNS0_8AuthDataE();
  while (param_1[0x46] != param_1[0x47]) {
    _ZN8firebase4auth4Auth23RemoveAuthStateListenerEPNS0_17AuthStateListenerE
              (param_1[1],*(undefined8 *)(param_1[0x47] + -8));
  }
  while (param_1[0x49] != param_1[0x4a]) {
    _ZN8firebase4auth4Auth21RemoveIdTokenListenerEPNS0_15IdTokenListenerE
              (param_1[1],*(undefined8 *)(param_1[0x4a] + -8));
  }
  *param_1 = 0;
  param_1[1] = 0;
  param_1[0x40] = 0;
  param_1[0x3f] = 0;
  param_1[0x42] = 0;
  param_1[0x41] = 0;
  _ZN8firebase5MutexD1Ev(param_1 + 0x5d);
  _ZN8firebase5MutexD1Ev((long)param_1 + 700);
  _ZN8firebase5MutexD1Ev(param_1 + 0x52);
  _ZN8firebase5MutexD1Ev(param_1 + 0x4d);
  _ZN8firebase4auth17PhoneAuthProviderD1Ev(param_1 + 0x4c);
  pvVar1 = (void *)param_1[0x49];
  if (pvVar1 != (void *)0x0) {
    param_1[0x4a] = pvVar1;
    _ZdlPv(pvVar1);
  }
  pvVar1 = (void *)param_1[0x46];
  if (pvVar1 != (void *)0x0) {
    param_1[0x47] = pvVar1;
    _ZdlPv(pvVar1);
  }
  pvVar1 = (void *)param_1[0x43];
  if (pvVar1 != (void *)0x0) {
    param_1[0x44] = pvVar1;
    _ZdlPv(pvVar1);
  }
  _ZN8firebase4auth4UserD2Ev(param_1 + 0x2b);
  if ((*(byte *)(param_1 + 0x28) & 1) != 0) {
    _ZdlPv((void *)param_1[0x2a]);
  }
  _ZN8firebase26ReferenceCountedFutureImplD2Ev(param_1 + 2);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcbfac"></a> `00bcbfac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcbfb0"></a> `00bcbfb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbfb4"></a> `00bcbfb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcbfb8"></a> `00bcbfb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcbfbc"></a> `00bcbfbc` | `45 4b 02 94` | bl 0x00c5ecd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbfc0"></a> `00bcbfc0` | `69 1a 41 f9` | ldr x9,[x19, #0x230] | `FALL_THROUGH`
<a id="insn-00bcbfc4"></a> `00bcbfc4` | `68 1e 41 f9` | ldr x8,[x19, #0x238] | `FALL_THROUGH`
<a id="insn-00bcbfc8"></a> `00bcbfc8` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bcbfcc"></a> `00bcbfcc` | `00 01 00 54` | b.eq 0x00bcbfec | `CONDITIONAL_JUMP`
<a id="insn-00bcbfd0"></a> `00bcbfd0` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcbfd4"></a> `00bcbfd4` | `01 81 5f f8` | ldur x1,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00bcbfd8"></a> `00bcbfd8` | `72 4b 02 94` | bl 0x00c5eda0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbfdc"></a> `00bcbfdc` | `f9 ff ff 17` | b 0x00bcbfc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcbfe0"></a> `00bcbfe0` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcbfe4"></a> `00bcbfe4` | `01 81 5f f8` | ldur x1,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00bcbfe8"></a> `00bcbfe8` | `6a 4b 02 94` | bl 0x00c5ed90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbfec"></a> `00bcbfec` | `69 26 41 f9` | ldr x9,[x19, #0x248] | `FALL_THROUGH`
<a id="insn-00bcbff0"></a> `00bcbff0` | `68 2a 41 f9` | ldr x8,[x19, #0x250] | `FALL_THROUGH`
<a id="insn-00bcbff4"></a> `00bcbff4` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bcbff8"></a> `00bcbff8` | `41 ff ff 54` | b.ne 0x00bcbfe0 | `CONDITIONAL_JUMP`
<a id="insn-00bcbffc"></a> `00bcbffc` | `68 e2 07 91` | add x8,x19,#0x1f8 | `FALL_THROUGH`
<a id="insn-00bcc000"></a> `00bcc000` | `60 a2 0b 91` | add x0,x19,#0x2e8 | `FALL_THROUGH`
<a id="insn-00bcc004"></a> `00bcc004` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bcc008"></a> `00bcc008` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bcc00c"></a> `00bcc00c` | `00 01 00 ad` | stp q0,q0,[x8] | `FALL_THROUGH`
<a id="insn-00bcc010"></a> `00bcc010` | `70 3f 02 94` | bl 0x00c5bdd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc014"></a> `00bcc014` | `60 f2 0a 91` | add x0,x19,#0x2bc | `FALL_THROUGH`
<a id="insn-00bcc018"></a> `00bcc018` | `6e 3f 02 94` | bl 0x00c5bdd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc01c"></a> `00bcc01c` | `60 42 0a 91` | add x0,x19,#0x290 | `FALL_THROUGH`
<a id="insn-00bcc020"></a> `00bcc020` | `6c 3f 02 94` | bl 0x00c5bdd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc024"></a> `00bcc024` | `60 a2 09 91` | add x0,x19,#0x268 | `FALL_THROUGH`
<a id="insn-00bcc028"></a> `00bcc028` | `6a 3f 02 94` | bl 0x00c5bdd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc02c"></a> `00bcc02c` | `60 82 09 91` | add x0,x19,#0x260 | `FALL_THROUGH`
<a id="insn-00bcc030"></a> `00bcc030` | `30 4b 02 94` | bl 0x00c5ecf0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc034"></a> `00bcc034` | `60 26 41 f9` | ldr x0,[x19, #0x248] | `FALL_THROUGH`
<a id="insn-00bcc038"></a> `00bcc038` | `60 00 00 b4` | cbz x0,0x00bcc044 | `CONDITIONAL_JUMP`
<a id="insn-00bcc03c"></a> `00bcc03c` | `60 2a 01 f9` | str x0,[x19, #0x250] | `FALL_THROUGH`
<a id="insn-00bcc040"></a> `00bcc040` | `68 34 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc044"></a> `00bcc044` | `60 1a 41 f9` | ldr x0,[x19, #0x230] | `FALL_THROUGH`
<a id="insn-00bcc048"></a> `00bcc048` | `60 00 00 b4` | cbz x0,0x00bcc054 | `CONDITIONAL_JUMP`
<a id="insn-00bcc04c"></a> `00bcc04c` | `60 1e 01 f9` | str x0,[x19, #0x238] | `FALL_THROUGH`
<a id="insn-00bcc050"></a> `00bcc050` | `64 34 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc054"></a> `00bcc054` | `60 0e 41 f9` | ldr x0,[x19, #0x218] | `FALL_THROUGH`
<a id="insn-00bcc058"></a> `00bcc058` | `60 00 00 b4` | cbz x0,0x00bcc064 | `CONDITIONAL_JUMP`
<a id="insn-00bcc05c"></a> `00bcc05c` | `60 12 01 f9` | str x0,[x19, #0x220] | `FALL_THROUGH`
<a id="insn-00bcc060"></a> `00bcc060` | `60 34 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc064"></a> `00bcc064` | `60 62 05 91` | add x0,x19,#0x158 | `FALL_THROUGH`
<a id="insn-00bcc068"></a> `00bcc068` | `46 3f 02 94` | bl 0x00c5bd80 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc06c"></a> `00bcc06c` | `68 02 45 39` | ldrb w8,[x19, #0x140] | `FALL_THROUGH`
<a id="insn-00bcc070"></a> `00bcc070` | `68 00 00 36` | tbz w8,#0x0,0x00bcc07c | `CONDITIONAL_JUMP`
<a id="insn-00bcc074"></a> `00bcc074` | `60 aa 40 f9` | ldr x0,[x19, #0x150] | `FALL_THROUGH`
<a id="insn-00bcc078"></a> `00bcc078` | `5a 34 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcc07c"></a> `00bcc07c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcc080"></a> `00bcc080` | `60 42 00 91` | add x0,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00bcc084"></a> `00bcc084` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcc088"></a> `00bcc088` | `be 3f 02 14` | b 0x00c5bf80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcbfac`](#insn-00bcbfac) 範囲 `[['00bcbfac', '00bcbfbf']]`
  - `FALL_THROUGH` [`00bcbfbc`](#insn-00bcbfbc) → [`00bcbfc0`](#insn-00bcbfc0)
- ブロック [`00bcbfc0`](#insn-00bcbfc0) 範囲 `[['00bcbfc0', '00bcbfcf']]`
  - `CONDITIONAL_JUMP` [`00bcbfcc`](#insn-00bcbfcc) → [`00bcbfec`](#insn-00bcbfec)
  - `FALL_THROUGH` [`00bcbfcc`](#insn-00bcbfcc) → [`00bcbfd0`](#insn-00bcbfd0)
- ブロック [`00bcbfd0`](#insn-00bcbfd0) 範囲 `[['00bcbfd0', '00bcbfdf']]`
  - `UNCONDITIONAL_JUMP` [`00bcbfdc`](#insn-00bcbfdc) → [`00bcbfc0`](#insn-00bcbfc0)
- ブロック [`00bcbfe0`](#insn-00bcbfe0) 範囲 `[['00bcbfe0', '00bcbfeb']]`
  - `FALL_THROUGH` [`00bcbfe8`](#insn-00bcbfe8) → [`00bcbfec`](#insn-00bcbfec)
- ブロック [`00bcbfec`](#insn-00bcbfec) 範囲 `[['00bcbfec', '00bcbffb']]`
  - `CONDITIONAL_JUMP` [`00bcbff8`](#insn-00bcbff8) → [`00bcbfe0`](#insn-00bcbfe0)
  - `FALL_THROUGH` [`00bcbff8`](#insn-00bcbff8) → [`00bcbffc`](#insn-00bcbffc)
- ブロック [`00bcbffc`](#insn-00bcbffc) 範囲 `[['00bcbffc', '00bcc03b']]`
  - `CONDITIONAL_JUMP` [`00bcc038`](#insn-00bcc038) → [`00bcc044`](#insn-00bcc044)
  - `FALL_THROUGH` [`00bcc038`](#insn-00bcc038) → [`00bcc03c`](#insn-00bcc03c)
- ブロック [`00bcc03c`](#insn-00bcc03c) 範囲 `[['00bcc03c', '00bcc043']]`
  - `FALL_THROUGH` [`00bcc040`](#insn-00bcc040) → [`00bcc044`](#insn-00bcc044)
- ブロック [`00bcc044`](#insn-00bcc044) 範囲 `[['00bcc044', '00bcc04b']]`
  - `CONDITIONAL_JUMP` [`00bcc048`](#insn-00bcc048) → [`00bcc054`](#insn-00bcc054)
  - `FALL_THROUGH` [`00bcc048`](#insn-00bcc048) → [`00bcc04c`](#insn-00bcc04c)
- ブロック [`00bcc04c`](#insn-00bcc04c) 範囲 `[['00bcc04c', '00bcc053']]`
  - `FALL_THROUGH` [`00bcc050`](#insn-00bcc050) → [`00bcc054`](#insn-00bcc054)
- ブロック [`00bcc054`](#insn-00bcc054) 範囲 `[['00bcc054', '00bcc05b']]`
  - `CONDITIONAL_JUMP` [`00bcc058`](#insn-00bcc058) → [`00bcc064`](#insn-00bcc064)
  - `FALL_THROUGH` [`00bcc058`](#insn-00bcc058) → [`00bcc05c`](#insn-00bcc05c)
- ブロック [`00bcc05c`](#insn-00bcc05c) 範囲 `[['00bcc05c', '00bcc063']]`
  - `FALL_THROUGH` [`00bcc060`](#insn-00bcc060) → [`00bcc064`](#insn-00bcc064)
- ブロック [`00bcc064`](#insn-00bcc064) 範囲 `[['00bcc064', '00bcc073']]`
  - `CONDITIONAL_JUMP` [`00bcc070`](#insn-00bcc070) → [`00bcc07c`](#insn-00bcc07c)
  - `FALL_THROUGH` [`00bcc070`](#insn-00bcc070) → [`00bcc074`](#insn-00bcc074)
- ブロック [`00bcc074`](#insn-00bcc074) 範囲 `[['00bcc074', '00bcc07b']]`
  - `FALL_THROUGH` [`00bcc078`](#insn-00bcc078) → [`00bcc07c`](#insn-00bcc07c)
- ブロック [`00bcc07c`](#insn-00bcc07c) 範囲 `[['00bcc07c', '00bcc08b']]`

## 命令位置別の参照

- [`00bcbfac`](#insn-00bcbfac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfb0`](#insn-00bcbfb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfbc`](#insn-00bcbfbc) → [`00c5ecd0`](../00c5e/00c5ecd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ecd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfcc`](#insn-00bcbfcc) → [`00bcbfec`](#insn-00bcbfec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfd8`](#insn-00bcbfd8) → [`00c5eda0`](../00c5e/00c5eda0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eda0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfdc`](#insn-00bcbfdc) → [`00bcbfc0`](#insn-00bcbfc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbfe8`](#insn-00bcbfe8) → [`00c5ed90`](../00c5e/00c5ed90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ed90` · 推定シンボル `None` · 推定型 `None`
- [`00bcbff8`](#insn-00bcbff8) → [`00bcbfe0`](#insn-00bcbfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc010`](#insn-00bcc010) → [`00c5bdd0`](../00c5b/00c5bdd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc018`](#insn-00bcc018) → [`00c5bdd0`](../00c5b/00c5bdd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc020`](#insn-00bcc020) → [`00c5bdd0`](../00c5b/00c5bdd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc028`](#insn-00bcc028) → [`00c5bdd0`](../00c5b/00c5bdd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc030`](#insn-00bcc030) → [`00c5ecf0`](../00c5e/00c5ecf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ecf0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc038`](#insn-00bcc038) → [`00bcc044`](#insn-00bcc044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc040`](#insn-00bcc040) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc048`](#insn-00bcc048) → [`00bcc054`](#insn-00bcc054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc050`](#insn-00bcc050) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc058`](#insn-00bcc058) → [`00bcc064`](#insn-00bcc064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc060`](#insn-00bcc060) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc068`](#insn-00bcc068) → [`00c5bd80`](../00c5b/00c5bd80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd80` · 推定シンボル `None` · 推定型 `None`
- [`00bcc070`](#insn-00bcc070) → [`00bcc07c`](#insn-00bcc07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc078`](#insn-00bcc078) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcc07c`](#insn-00bcc07c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcc088`](#insn-00bcc088) → [`00c5bf80`](../00c5b/00c5bf80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcbfac`](#insn-00bcbfac)

~~~json
{
  "source": "00bcbfac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbfb0`](#insn-00bcbfb0)

~~~json
{
  "source": "00bcbfb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbfbc`](#insn-00bcbfbc)

~~~json
{
  "source": "00bcbfbc",
  "target": "00c5ecd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbfcc`](#insn-00bcbfcc)

~~~json
{
  "source": "00bcbfcc",
  "target": "00bcbfec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbfd8`](#insn-00bcbfd8)

~~~json
{
  "source": "00bcbfd8",
  "target": "00c5eda0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbfdc`](#insn-00bcbfdc)

~~~json
{
  "source": "00bcbfdc",
  "target": "00bcbfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbfe8`](#insn-00bcbfe8)

~~~json
{
  "source": "00bcbfe8",
  "target": "00c5ed90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbff8`](#insn-00bcbff8)

~~~json
{
  "source": "00bcbff8",
  "target": "00bcbfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc010`](#insn-00bcc010)

~~~json
{
  "source": "00bcc010",
  "target": "00c5bdd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc018`](#insn-00bcc018)

~~~json
{
  "source": "00bcc018",
  "target": "00c5bdd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc020`](#insn-00bcc020)

~~~json
{
  "source": "00bcc020",
  "target": "00c5bdd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc028`](#insn-00bcc028)

~~~json
{
  "source": "00bcc028",
  "target": "00c5bdd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc030`](#insn-00bcc030)

~~~json
{
  "source": "00bcc030",
  "target": "00c5ecf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc038`](#insn-00bcc038)

~~~json
{
  "source": "00bcc038",
  "target": "00bcc044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc040`](#insn-00bcc040)

~~~json
{
  "source": "00bcc040",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc048`](#insn-00bcc048)

~~~json
{
  "source": "00bcc048",
  "target": "00bcc054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc050`](#insn-00bcc050)

~~~json
{
  "source": "00bcc050",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc058`](#insn-00bcc058)

~~~json
{
  "source": "00bcc058",
  "target": "00bcc064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc060`](#insn-00bcc060)

~~~json
{
  "source": "00bcc060",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc068`](#insn-00bcc068)

~~~json
{
  "source": "00bcc068",
  "target": "00c5bd80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc070`](#insn-00bcc070)

~~~json
{
  "source": "00bcc070",
  "target": "00bcc07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc078`](#insn-00bcc078)

~~~json
{
  "source": "00bcc078",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcc07c`](#insn-00bcc07c)

~~~json
{
  "source": "00bcc07c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcc088`](#insn-00bcc088)

~~~json
{
  "source": "00bcc088",
  "target": "00c5bf80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
