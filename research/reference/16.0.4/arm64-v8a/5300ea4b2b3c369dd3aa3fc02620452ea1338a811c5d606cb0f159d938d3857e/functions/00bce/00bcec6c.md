# 00bcec6c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bce9e8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce9e8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-5513eef73262c2b65d14e7f323109496)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcec6c",
  "name": "_ZN8firebase4auth4Auth19DestroyPlatformAuthEPNS0_8AuthDataE",
  "size": 348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "89d8bcff22f9ae3d6639eb65e484ca416c4568a6bf4c657e4d15b48d7ab9cdd7",
  "source_text_sha256": "89d8bcff22f9ae3d6639eb65e484ca416c4568a6bf4c657e4d15b48d7ab9cdd7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcec6c",
        "00bcedc7"
      ]
    ],
    "bytes_sha256": "79cf1f9edfea43aa7f0e2000201d4436a34ec136d14c1a7fd4111e845e3436f7",
    "instruction_count": 87,
    "instruction_bytes": 348,
    "body_bytes": 348,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ed80](../00c5e/00c5ed80.md)

## 呼び出し先

- [0057505c](../00575/0057505c.md)
- [00c5c230](../00c5c/00c5c230.md)
- [00c5c300](../00c5c/00c5c300.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5ef90](../00c5e/00c5ef90.md)
- [00c5efa0](../00c5e/00c5efa0.md)
- [00c5efb0](../00c5e/00c5efb0.md)
- [00c5efd0](../00c5e/00c5efd0.md)
- [00c5eff0](../00c5e/00c5eff0.md)

## 関連文字列（未確認候補）

~~~text
"g_initialized_count"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1647 bytes

~~~c

void _ZN8firebase4auth4Auth19DestroyPlatformAuthEPNS0_8AuthDataE
               (undefined8 param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  long lVar2;
  
  uVar1 = _ZNK8firebase3App9GetJNIEnvEv(*param_2);
  if ((*(byte *)(param_2 + 0x28) & 1) == 0) {
    lVar2 = (long)param_2 + 0x141;
  }
  else {
    lVar2 = param_2[0x2a];
  }
  _ZN8firebase4util15CancelCallbacksEP7_JNIEnvPKc(uVar1,lVar2);
  FUN_0057505c(uVar1,param_2[0x41],DAT_01127b48);
  FUN_0057505c(uVar1,param_2[0x3f],DAT_01127aa8,param_2[0x41]);
  FUN_0057505c(uVar1,param_2[0x42],DAT_01127b70);
                    /* try { // try from 00bced08 to 00cced0b has its CatchHandler @ 00bcfbd0 */
  FUN_0057505c(uVar1,param_2[0x3f],DAT_01127ab8,param_2[0x42]);
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,0,param_2 + 0x41);
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,0,param_2 + 0x42);
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,0,param_2 + 0x40);
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,0,param_2 + 0x3f);
  if (DAT_01127b80 == 0) {
    _ZN8firebase9LogAssertEPKcz("g_initialized_count");
  }
  DAT_01127b80 = DAT_01127b80 + -1;
  if (DAT_01127b80 != 0) {
    return;
  }
  _ZN8firebase4auth18ReleaseAuthClassesEP7_JNIEnv(uVar1);
  _ZN8firebase4auth18ReleaseUserClassesEP7_JNIEnv(uVar1);
  _ZN8firebase4auth24ReleaseCredentialClassesEP7_JNIEnv(uVar1);
  _ZN8firebase4auth20ReleaseCommonClassesEP7_JNIEnv(uVar1);
                    /* try { // try from 00bcedbc to 00ccedc3 has its CatchHandler @ 00bcfd38 */
  _ZN8firebase4util9TerminateEP7_JNIEnv(uVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcec6c"></a> `00bcec6c` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bcec70"></a> `00bcec70` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcec74"></a> `00bcec74` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcec78"></a> `00bcec78` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcec7c"></a> `00bcec7c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcec80"></a> `00bcec80` | `20 00 40 f9` | ldr x0,[x1] | `FALL_THROUGH`
<a id="insn-00bcec84"></a> `00bcec84` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bcec88"></a> `00bcec88` | `ca 35 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcec8c"></a> `00bcec8c` | `88 02 45 39` | ldrb w8,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bcec90"></a> `00bcec90` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcec94"></a> `00bcec94` | `88 00 00 37` | tbnz w8,#0x0,0x00bceca4 | `CONDITIONAL_JUMP`
<a id="insn-00bcec98"></a> `00bcec98` | `88 02 05 91` | add x8,x20,#0x140 | `FALL_THROUGH`
<a id="insn-00bcec9c"></a> `00bcec9c` | `01 05 00 91` | add x1,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bceca0"></a> `00bceca0` | `02 00 00 14` | b 0x00bceca8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bceca4"></a> `00bceca4` | `81 aa 40 f9` | ldr x1,[x20, #0x150] | `FALL_THROUGH`
<a id="insn-00bceca8"></a> `00bceca8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcecac"></a> `00bcecac` | `61 35 02 94` | bl 0x00c5c230 | `UNCONDITIONAL_CALL`
<a id="insn-00bcecb0"></a> `00bcecb0` | `c8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcecb4"></a> `00bcecb4` | `81 06 41 f9` | ldr x1,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00bcecb8"></a> `00bcecb8` | `02 a5 45 f9` | ldr x2,[x8, #0xb48] | `FALL_THROUGH`
<a id="insn-00bcecbc"></a> `00bcecbc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcecc0"></a> `00bcecc0` | `95 22 08 91` | add x21,x20,#0x208 | `FALL_THROUGH`
<a id="insn-00bcecc4"></a> `00bcecc4` | `e6 98 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bcecc8"></a> `00bcecc8` | `d8 2a 00 b0` | adrp x24,0x1127000 | `FALL_THROUGH`
<a id="insn-00bceccc"></a> `00bceccc` | `18 a3 2a 91` | add x24,x24,#0xaa8 | `FALL_THROUGH`
<a id="insn-00bcecd0"></a> `00bcecd0` | `81 fe 40 f9` | ldr x1,[x20, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcecd4"></a> `00bcecd4` | `02 03 40 f9` | ldr x2,[x24] | `FALL_THROUGH`
<a id="insn-00bcecd8"></a> `00bcecd8` | `83 06 41 f9` | ldr x3,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00bcecdc"></a> `00bcecdc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcece0"></a> `00bcece0` | `96 e2 07 91` | add x22,x20,#0x1f8 | `FALL_THROUGH`
<a id="insn-00bcece4"></a> `00bcece4` | `de 98 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bcece8"></a> `00bcece8` | `c8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcecec"></a> `00bcecec` | `81 0a 41 f9` | ldr x1,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00bcecf0"></a> `00bcecf0` | `02 b9 45 f9` | ldr x2,[x8, #0xb70] | `FALL_THROUGH`
<a id="insn-00bcecf4"></a> `00bcecf4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcecf8"></a> `00bcecf8` | `97 42 08 91` | add x23,x20,#0x210 | `FALL_THROUGH`
<a id="insn-00bcecfc"></a> `00bcecfc` | `d8 98 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bced00"></a> `00bced00` | `81 fe 40 f9` | ldr x1,[x20, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bced04"></a> `00bced04` | `02 0b 40 f9` | ldr x2,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bced08"></a> `00bced08` | `83 0a 41 f9` | ldr x3,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00bced0c"></a> `00bced0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced10"></a> `00bced10` | `d3 98 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bced14"></a> `00bced14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced18"></a> `00bced18` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bced1c"></a> `00bced1c` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bced20"></a> `00bced20` | `a4 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bced24"></a> `00bced24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced28"></a> `00bced28` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bced2c"></a> `00bced2c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00bced30"></a> `00bced30` | `a0 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bced34"></a> `00bced34` | `82 02 08 91` | add x2,x20,#0x200 | `FALL_THROUGH`
<a id="insn-00bced38"></a> `00bced38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced3c"></a> `00bced3c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bced40"></a> `00bced40` | `9c 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bced44"></a> `00bced44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced48"></a> `00bced48` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bced4c"></a> `00bced4c` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bced50"></a> `00bced50` | `98 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bced54"></a> `00bced54` | `d4 2a 00 b0` | adrp x20,0x1127000 | `FALL_THROUGH`
<a id="insn-00bced58"></a> `00bced58` | `88 82 4b b9` | ldr w8,[x20, #0xb80] | `FALL_THROUGH`
<a id="insn-00bced5c"></a> `00bced5c` | `a8 00 00 35` | cbnz w8,0x00bced70 | `CONDITIONAL_JUMP`
<a id="insn-00bced60"></a> `00bced60` | `80 b6 ff d0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bced64"></a> `00bced64` | `00 ac 2a 91` | add x0,x0,#0xaab | `FALL_THROUGH`
<a id="insn-00bced68"></a> `00bced68` | `72 35 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bced6c"></a> `00bced6c` | `88 82 4b b9` | ldr w8,[x20, #0xb80] | `FALL_THROUGH`
<a id="insn-00bced70"></a> `00bced70` | `08 05 00 71` | subs w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bced74"></a> `00bced74` | `88 82 0b b9` | str w8,[x20, #0xb80] | `FALL_THROUGH`
<a id="insn-00bced78"></a> `00bced78` | `c0 00 00 54` | b.eq 0x00bced90 | `CONDITIONAL_JUMP`
<a id="insn-00bced7c"></a> `00bced7c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bced80"></a> `00bced80` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bced84"></a> `00bced84` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bced88"></a> `00bced88` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bced8c"></a> `00bced8c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bced90"></a> `00bced90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced94"></a> `00bced94` | `7f 40 02 94` | bl 0x00c5ef90 | `UNCONDITIONAL_CALL`
<a id="insn-00bced98"></a> `00bced98` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bced9c"></a> `00bced9c` | `81 40 02 94` | bl 0x00c5efa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bceda0"></a> `00bceda0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bceda4"></a> `00bceda4` | `93 40 02 94` | bl 0x00c5eff0 | `UNCONDITIONAL_CALL`
<a id="insn-00bceda8"></a> `00bceda8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcedac"></a> `00bcedac` | `89 40 02 94` | bl 0x00c5efd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcedb0"></a> `00bcedb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcedb4"></a> `00bcedb4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcedb8"></a> `00bcedb8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcedbc"></a> `00bcedbc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcedc0"></a> `00bcedc0` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bcedc4"></a> `00bcedc4` | `4f 35 02 14` | b 0x00c5c300 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcec6c`](#insn-00bcec6c) 範囲 `[['00bcec6c', '00bcec97']]`
  - `CONDITIONAL_JUMP` [`00bcec94`](#insn-00bcec94) → [`00bceca4`](#insn-00bceca4)
  - `FALL_THROUGH` [`00bcec94`](#insn-00bcec94) → [`00bcec98`](#insn-00bcec98)
- ブロック [`00bcec98`](#insn-00bcec98) 範囲 `[['00bcec98', '00bceca3']]`
  - `UNCONDITIONAL_JUMP` [`00bceca0`](#insn-00bceca0) → [`00bceca8`](#insn-00bceca8)
- ブロック [`00bceca4`](#insn-00bceca4) 範囲 `[['00bceca4', '00bceca7']]`
  - `FALL_THROUGH` [`00bceca4`](#insn-00bceca4) → [`00bceca8`](#insn-00bceca8)
- ブロック [`00bceca8`](#insn-00bceca8) 範囲 `[['00bceca8', '00bced07']]`
  - `FALL_THROUGH` [`00bced04`](#insn-00bced04) → [`00bced08`](#insn-00bced08)
- ブロック [`00bced08`](#insn-00bced08) 範囲 `[['00bced08', '00bced5f']]`
  - `CONDITIONAL_JUMP` [`00bced5c`](#insn-00bced5c) → [`00bced70`](#insn-00bced70)
  - `FALL_THROUGH` [`00bced5c`](#insn-00bced5c) → [`00bced60`](#insn-00bced60)
- ブロック [`00bced60`](#insn-00bced60) 範囲 `[['00bced60', '00bced6f']]`
  - `FALL_THROUGH` [`00bced6c`](#insn-00bced6c) → [`00bced70`](#insn-00bced70)
- ブロック [`00bced70`](#insn-00bced70) 範囲 `[['00bced70', '00bced7b']]`
  - `CONDITIONAL_JUMP` [`00bced78`](#insn-00bced78) → [`00bced90`](#insn-00bced90)
  - `FALL_THROUGH` [`00bced78`](#insn-00bced78) → [`00bced7c`](#insn-00bced7c)
- ブロック [`00bced7c`](#insn-00bced7c) 範囲 `[['00bced7c', '00bced8f']]`
- ブロック [`00bced90`](#insn-00bced90) 範囲 `[['00bced90', '00bcedbb']]`
  - `FALL_THROUGH` [`00bcedb8`](#insn-00bcedb8) → [`00bcedbc`](#insn-00bcedbc)
- ブロック [`00bcedbc`](#insn-00bcedbc) 範囲 `[['00bcedbc', '00bcedc7']]`

## 命令位置別の参照

- [`00bcec6c`](#insn-00bcec6c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec70`](#insn-00bcec70) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec74`](#insn-00bcec74) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec78`](#insn-00bcec78) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec88`](#insn-00bcec88) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcec94`](#insn-00bcec94) → [`00bceca4`](#insn-00bceca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceca0`](#insn-00bceca0) → [`00bceca8`](#insn-00bceca8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcecac`](#insn-00bcecac) → [`00c5c230`](../00c5c/00c5c230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c230` · 推定シンボル `None` · 推定型 `None`
- [`00bcecb8`](#insn-00bcecb8) → `01127b48`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcecc4`](#insn-00bcecc4) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bcecd4`](#insn-00bcecd4) → `01127aa8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcece4`](#insn-00bcece4) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bcecf0`](#insn-00bcecf0) → `01127b70`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcecfc`](#insn-00bcecfc) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bced04`](#insn-00bced04) → `01127ab8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bced10`](#insn-00bced10) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bced20`](#insn-00bced20) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bced30`](#insn-00bced30) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bced40`](#insn-00bced40) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bced50`](#insn-00bced50) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bced58`](#insn-00bced58) → `01127b80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00bced5c`](#insn-00bced5c) → [`00bced70`](#insn-00bced70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bced64`](#insn-00bced64) → `002a0aab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bced68`](#insn-00bced68) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bced6c`](#insn-00bced6c) → `01127b80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00bced74`](#insn-00bced74) → `01127b80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00bced78`](#insn-00bced78) → [`00bced90`](#insn-00bced90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bced7c`](#insn-00bced7c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bced80`](#insn-00bced80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bced84`](#insn-00bced84) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bced94`](#insn-00bced94) → [`00c5ef90`](../00c5e/00c5ef90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef90` · 推定シンボル `None` · 推定型 `None`
- [`00bced9c`](#insn-00bced9c) → [`00c5efa0`](../00c5e/00c5efa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efa0` · 推定シンボル `None` · 推定型 `None`
- [`00bceda4`](#insn-00bceda4) → [`00c5eff0`](../00c5e/00c5eff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eff0` · 推定シンボル `None` · 推定型 `None`
- [`00bcedac`](#insn-00bcedac) → [`00c5efd0`](../00c5e/00c5efd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcedb4`](#insn-00bcedb4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedb8`](#insn-00bcedb8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedbc`](#insn-00bcedbc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedc4`](#insn-00bcedc4) → [`00c5c300`](../00c5c/00c5c300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c300` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcec6c`](#insn-00bcec6c)

~~~json
{
  "source": "00bcec6c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec70`](#insn-00bcec70)

~~~json
{
  "source": "00bcec70",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec74`](#insn-00bcec74)

~~~json
{
  "source": "00bcec74",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec78`](#insn-00bcec78)

~~~json
{
  "source": "00bcec78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec88`](#insn-00bcec88)

~~~json
{
  "source": "00bcec88",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec94`](#insn-00bcec94)

~~~json
{
  "source": "00bcec94",
  "target": "00bceca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceca0`](#insn-00bceca0)

~~~json
{
  "source": "00bceca0",
  "target": "00bceca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcecac`](#insn-00bcecac)

~~~json
{
  "source": "00bcecac",
  "target": "00c5c230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcecb8`](#insn-00bcecb8)

~~~json
{
  "source": "00bcecb8",
  "target": "01127b48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcecc4`](#insn-00bcecc4)

~~~json
{
  "source": "00bcecc4",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcecd4`](#insn-00bcecd4)

~~~json
{
  "source": "00bcecd4",
  "target": "01127aa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127aa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcece4`](#insn-00bcece4)

~~~json
{
  "source": "00bcece4",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcecf0`](#insn-00bcecf0)

~~~json
{
  "source": "00bcecf0",
  "target": "01127b70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcecfc`](#insn-00bcecfc)

~~~json
{
  "source": "00bcecfc",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced04`](#insn-00bced04)

~~~json
{
  "source": "00bced04",
  "target": "01127ab8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ab8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bced10`](#insn-00bced10)

~~~json
{
  "source": "00bced10",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced20`](#insn-00bced20)

~~~json
{
  "source": "00bced20",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced30`](#insn-00bced30)

~~~json
{
  "source": "00bced30",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced40`](#insn-00bced40)

~~~json
{
  "source": "00bced40",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced50`](#insn-00bced50)

~~~json
{
  "source": "00bced50",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced58`](#insn-00bced58)

~~~json
{
  "source": "00bced58",
  "target": "01127b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b80",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bced5c`](#insn-00bced5c)

~~~json
{
  "source": "00bced5c",
  "target": "00bced70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bced64`](#insn-00bced64)

~~~json
{
  "source": "00bced64",
  "target": "002a0aab",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0aab",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "675f696e697469616c697a65645f636f756e7400",
  "capture_start": "002a0aab",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bced68`](#insn-00bced68)

~~~json
{
  "source": "00bced68",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced6c`](#insn-00bced6c)

~~~json
{
  "source": "00bced6c",
  "target": "01127b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b80",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bced74`](#insn-00bced74)

~~~json
{
  "source": "00bced74",
  "target": "01127b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b80",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bced78`](#insn-00bced78)

~~~json
{
  "source": "00bced78",
  "target": "00bced90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bced7c`](#insn-00bced7c)

~~~json
{
  "source": "00bced7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bced80`](#insn-00bced80)

~~~json
{
  "source": "00bced80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bced84`](#insn-00bced84)

~~~json
{
  "source": "00bced84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bced94`](#insn-00bced94)

~~~json
{
  "source": "00bced94",
  "target": "00c5ef90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bced9c`](#insn-00bced9c)

~~~json
{
  "source": "00bced9c",
  "target": "00c5efa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bceda4`](#insn-00bceda4)

~~~json
{
  "source": "00bceda4",
  "target": "00c5eff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcedac`](#insn-00bcedac)

~~~json
{
  "source": "00bcedac",
  "target": "00c5efd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcedb4`](#insn-00bcedb4)

~~~json
{
  "source": "00bcedb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedb8`](#insn-00bcedb8)

~~~json
{
  "source": "00bcedb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedbc`](#insn-00bcedbc)

~~~json
{
  "source": "00bcedbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedc4`](#insn-00bcedc4)

~~~json
{
  "source": "00bcedc4",
  "target": "00c5c300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
