# 00bdc2cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdc048`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc048.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-bf7c04055e12411895a0aba4502e289c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdc2cc",
  "name": "_ZN8firebase4auth17PhoneAuthProvider13GetCredentialEPKcS3_",
  "size": 380,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "122c77785670a33436b29f3f322d9b423ef93ccd7a2388d4bcd698d373e07dd8",
  "source_text_sha256": "122c77785670a33436b29f3f322d9b423ef93ccd7a2388d4bcd698d373e07dd8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdc2cc",
        "00bdc447"
      ]
    ],
    "bytes_sha256": "0f33d5ef94fe5ce7dc9c095a338764d21bf9550e582091c3646e874301981702",
    "instruction_count": 95,
    "instruction_bytes": 380,
    "body_bytes": 380,
    "indirect": 6,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bed0](../00c5b/00c5bed0.md)
- [00c5bfd0](../00c5b/00c5bfd0.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c590](../00c5c/00c5c590.md)
- [00c5ee60](../00c5e/00c5ee60.md)
- [00c5ee70](../00c5e/00c5ee70.md)

## 関連文字列（未確認候補）

~~~text
"Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
"app != nullptr"
"g_methods_cached"
"verification_id && verification_code"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1711 bytes

~~~c

void _ZN8firebase4auth17PhoneAuthProvider13GetCredentialEPKcS3_
               (undefined8 param_1,undefined8 *param_2,long param_3,long param_4)

{
  long *plVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  long lVar4;
  ulong uVar5;
  long lVar6;
  char *pcVar7;
  
  if ((param_3 == 0) || (param_4 == 0)) {
    pcVar7 = "verification_id && verification_code";
  }
  else {
    if (DAT_01128038 != '\0') {
      plVar1 = (long *)_ZNK8firebase3App9GetJNIEnvEv(**(undefined8 **)*param_2);
      uVar2 = (**(code **)(*plVar1 + 0x538))(plVar1,param_3);
      uVar3 = (**(code **)(*plVar1 + 0x538))(plVar1,param_4);
      lVar4 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                        (plVar1,DAT_01127f10,DAT_01127f28,uVar2,uVar3);
      uVar5 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
      (**(code **)(*plVar1 + 0xb8))(plVar1,uVar2);
      (**(code **)(*plVar1 + 0xb8))(plVar1,uVar3);
      uVar2 = 0;
      if (((uVar5 & 1) == 0) && (lVar4 != 0)) {
        lVar6 = _ZN8firebase10app_common9GetAnyAppEv();
        if (lVar6 == 0) {
          _ZN8firebase9LogAssertEPKcz("app != nullptr");
        }
        plVar1 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar6);
        uVar2 = (**(code **)(*plVar1 + 0xa8))(plVar1,lVar4);
        (**(code **)(*plVar1 + 0xb8))(plVar1,lVar4);
      }
      _ZN8firebase4auth19PhoneAuthCredentialC2EPv(param_1,uVar2);
      return;
    }
    _ZN8firebase8LogErrorEPKcz("g_methods_cached");
    pcVar7 = 
    "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
    ;
  }
  _ZN8firebase9LogAssertEPKcz(pcVar7);
  _ZN8firebase4auth19PhoneAuthCredentialC1Ev(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdc2cc"></a> `00bdc2cc` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bdc2d0"></a> `00bdc2d0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc2d4"></a> `00bdc2d4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc2d8"></a> `00bdc2d8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdc2dc"></a> `00bdc2dc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bdc2e0"></a> `00bdc2e0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdc2e4"></a> `00bdc2e4` | `41 09 00 b4` | cbz x1,0x00bdc40c | `CONDITIONAL_JUMP`
<a id="insn-00bdc2e8"></a> `00bdc2e8` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bdc2ec"></a> `00bdc2ec` | `02 09 00 b4` | cbz x2,0x00bdc40c | `CONDITIONAL_JUMP`
<a id="insn-00bdc2f0"></a> `00bdc2f0` | `68 2a 00 90` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdc2f4"></a> `00bdc2f4` | `08 e1 40 39` | ldrb w8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bdc2f8"></a> `00bdc2f8` | `08 09 00 34` | cbz w8,0x00bdc418 | `CONDITIONAL_JUMP`
<a id="insn-00bdc2fc"></a> `00bdc2fc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdc300"></a> `00bdc300` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bdc304"></a> `00bdc304` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bdc308"></a> `00bdc308` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bdc30c"></a> `00bdc30c` | `29 00 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc310"></a> `00bdc310` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdc314"></a> `00bdc314` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc318"></a> `00bdc318` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdc31c"></a> `00bdc31c` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdc320"></a> `00bdc320` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc324"></a> `00bdc324` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdc328"></a> `00bdc328` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdc32c"></a> `00bdc32c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc330"></a> `00bdc330` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdc334"></a> `00bdc334` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdc338"></a> `00bdc338` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc33c"></a> `00bdc33c` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc340"></a> `00bdc340` | `49 2a 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc344"></a> `00bdc344` | `01 89 47 f9` | ldr x1,[x8, #0xf10] | `FALL_THROUGH`
<a id="insn-00bdc348"></a> `00bdc348` | `22 95 47 f9` | ldr x2,[x9, #0xf28] | `FALL_THROUGH`
<a id="insn-00bdc34c"></a> `00bdc34c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdc350"></a> `00bdc350` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc354"></a> `00bdc354` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00bdc358"></a> `00bdc358` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bdc35c"></a> `00bdc35c` | `dd fe 01 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc360"></a> `00bdc360` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdc364"></a> `00bdc364` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc368"></a> `00bdc368` | `ca ff 01 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc36c"></a> `00bdc36c` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdc370"></a> `00bdc370` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-00bdc374"></a> `00bdc374` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc378"></a> `00bdc378` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc37c"></a> `00bdc37c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc380"></a> `00bdc380` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc384"></a> `00bdc384` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdc388"></a> `00bdc388` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc38c"></a> `00bdc38c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdc390"></a> `00bdc390` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc394"></a> `00bdc394` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc398"></a> `00bdc398` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdc39c"></a> `00bdc39c` | `b8 02 00 37` | tbnz w24,#0x0,0x00bdc3f0 | `CONDITIONAL_JUMP`
<a id="insn-00bdc3a0"></a> `00bdc3a0` | `94 02 00 b4` | cbz x20,0x00bdc3f0 | `CONDITIONAL_JUMP`
<a id="insn-00bdc3a4"></a> `00bdc3a4` | `7b 00 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc3a8"></a> `00bdc3a8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdc3ac"></a> `00bdc3ac` | `80 00 00 b5` | cbnz x0,0x00bdc3bc | `CONDITIONAL_JUMP`
<a id="insn-00bdc3b0"></a> `00bdc3b0` | `a0 b6 ff d0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdc3b4"></a> `00bdc3b4` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdc3b8"></a> `00bdc3b8` | `de ff 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc3bc"></a> `00bdc3bc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdc3c0"></a> `00bdc3c0` | `fc ff 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc3c4"></a> `00bdc3c4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdc3c8"></a> `00bdc3c8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdc3cc"></a> `00bdc3cc` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdc3d0"></a> `00bdc3d0` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdc3d4"></a> `00bdc3d4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc3d8"></a> `00bdc3d8` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdc3dc"></a> `00bdc3dc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdc3e0"></a> `00bdc3e0` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdc3e4"></a> `00bdc3e4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdc3e8"></a> `00bdc3e8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc3ec"></a> `00bdc3ec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc3f0"></a> `00bdc3f0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc3f4"></a> `00bdc3f4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc3f8"></a> `00bdc3f8` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdc3fc"></a> `00bdc3fc` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc400"></a> `00bdc400` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc404"></a> `00bdc404` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bdc408"></a> `00bdc408` | `96 0a 02 14` | b 0x00c5ee60 | `CALL_TERMINATOR`
<a id="insn-00bdc40c"></a> `00bdc40c` | `00 b6 ff f0` | adrp x0,0x29f000 | `FALL_THROUGH`
<a id="insn-00bdc410"></a> `00bdc410` | `00 ec 33 91` | add x0,x0,#0xcfb | `FALL_THROUGH`
<a id="insn-00bdc414"></a> `00bdc414` | `06 00 00 14` | b 0x00bdc42c | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc418"></a> `00bdc418` | `c0 b6 ff f0` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bdc41c"></a> `00bdc41c` | `00 2c 3a 91` | add x0,x0,#0xe8b | `FALL_THROUGH`
<a id="insn-00bdc420"></a> `00bdc420` | `ec fe 01 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc424"></a> `00bdc424` | `a0 b9 ff 90` | adrp x0,0x310000 | `FALL_THROUGH`
<a id="insn-00bdc428"></a> `00bdc428` | `00 c0 05 91` | add x0,x0,#0x170 | `FALL_THROUGH`
<a id="insn-00bdc42c"></a> `00bdc42c` | `c1 ff 01 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc430"></a> `00bdc430` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc434"></a> `00bdc434` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdc438"></a> `00bdc438` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc43c"></a> `00bdc43c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc440"></a> `00bdc440` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bdc444"></a> `00bdc444` | `8b 0a 02 14` | b 0x00c5ee70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdc2cc`](#insn-00bdc2cc) 範囲 `[['00bdc2cc', '00bdc2e7']]`
  - `CONDITIONAL_JUMP` [`00bdc2e4`](#insn-00bdc2e4) → [`00bdc40c`](#insn-00bdc40c)
  - `FALL_THROUGH` [`00bdc2e4`](#insn-00bdc2e4) → [`00bdc2e8`](#insn-00bdc2e8)
- ブロック [`00bdc2e8`](#insn-00bdc2e8) 範囲 `[['00bdc2e8', '00bdc2ef']]`
  - `CONDITIONAL_JUMP` [`00bdc2ec`](#insn-00bdc2ec) → [`00bdc40c`](#insn-00bdc40c)
  - `FALL_THROUGH` [`00bdc2ec`](#insn-00bdc2ec) → [`00bdc2f0`](#insn-00bdc2f0)
- ブロック [`00bdc2f0`](#insn-00bdc2f0) 範囲 `[['00bdc2f0', '00bdc2fb']]`
  - `CONDITIONAL_JUMP` [`00bdc2f8`](#insn-00bdc2f8) → [`00bdc418`](#insn-00bdc418)
  - `FALL_THROUGH` [`00bdc2f8`](#insn-00bdc2f8) → [`00bdc2fc`](#insn-00bdc2fc)
- ブロック [`00bdc2fc`](#insn-00bdc2fc) 範囲 `[['00bdc2fc', '00bdc39f']]`
  - `CONDITIONAL_JUMP` [`00bdc39c`](#insn-00bdc39c) → [`00bdc3f0`](#insn-00bdc3f0)
  - `FALL_THROUGH` [`00bdc39c`](#insn-00bdc39c) → [`00bdc3a0`](#insn-00bdc3a0)
- ブロック [`00bdc3a0`](#insn-00bdc3a0) 範囲 `[['00bdc3a0', '00bdc3a3']]`
  - `CONDITIONAL_JUMP` [`00bdc3a0`](#insn-00bdc3a0) → [`00bdc3f0`](#insn-00bdc3f0)
  - `FALL_THROUGH` [`00bdc3a0`](#insn-00bdc3a0) → [`00bdc3a4`](#insn-00bdc3a4)
- ブロック [`00bdc3a4`](#insn-00bdc3a4) 範囲 `[['00bdc3a4', '00bdc3af']]`
  - `CONDITIONAL_JUMP` [`00bdc3ac`](#insn-00bdc3ac) → [`00bdc3bc`](#insn-00bdc3bc)
  - `FALL_THROUGH` [`00bdc3ac`](#insn-00bdc3ac) → [`00bdc3b0`](#insn-00bdc3b0)
- ブロック [`00bdc3b0`](#insn-00bdc3b0) 範囲 `[['00bdc3b0', '00bdc3bb']]`
  - `FALL_THROUGH` [`00bdc3b8`](#insn-00bdc3b8) → [`00bdc3bc`](#insn-00bdc3bc)
- ブロック [`00bdc3bc`](#insn-00bdc3bc) 範囲 `[['00bdc3bc', '00bdc3ef']]`
  - `FALL_THROUGH` [`00bdc3ec`](#insn-00bdc3ec) → [`00bdc3f0`](#insn-00bdc3f0)
- ブロック [`00bdc3f0`](#insn-00bdc3f0) 範囲 `[['00bdc3f0', '00bdc40b']]`
- ブロック [`00bdc40c`](#insn-00bdc40c) 範囲 `[['00bdc40c', '00bdc417']]`
  - `UNCONDITIONAL_JUMP` [`00bdc414`](#insn-00bdc414) → [`00bdc42c`](#insn-00bdc42c)
- ブロック [`00bdc418`](#insn-00bdc418) 範囲 `[['00bdc418', '00bdc42b']]`
  - `FALL_THROUGH` [`00bdc428`](#insn-00bdc428) → [`00bdc42c`](#insn-00bdc42c)
- ブロック [`00bdc42c`](#insn-00bdc42c) 範囲 `[['00bdc42c', '00bdc447']]`

## 命令位置別の参照

- [`00bdc2cc`](#insn-00bdc2cc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2d0`](#insn-00bdc2d0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2d4`](#insn-00bdc2d4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2d8`](#insn-00bdc2d8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2e4`](#insn-00bdc2e4) → [`00bdc40c`](#insn-00bdc40c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2ec`](#insn-00bdc2ec) → [`00bdc40c`](#insn-00bdc40c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc2f4`](#insn-00bdc2f4) → `01128038`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdc2f8`](#insn-00bdc2f8) → [`00bdc418`](#insn-00bdc418) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc30c`](#insn-00bdc30c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc344`](#insn-00bdc344) → `01127f10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc348`](#insn-00bdc348) → `01127f28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc35c`](#insn-00bdc35c) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc368`](#insn-00bdc368) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc39c`](#insn-00bdc39c) → [`00bdc3f0`](#insn-00bdc3f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3a0`](#insn-00bdc3a0) → [`00bdc3f0`](#insn-00bdc3f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3a4`](#insn-00bdc3a4) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3ac`](#insn-00bdc3ac) → [`00bdc3bc`](#insn-00bdc3bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3b4`](#insn-00bdc3b4) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc3b8`](#insn-00bdc3b8) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3c0`](#insn-00bdc3c0) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3f8`](#insn-00bdc3f8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc3fc`](#insn-00bdc3fc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc400`](#insn-00bdc400) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc408`](#insn-00bdc408) → [`00c5ee60`](../00c5e/00c5ee60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ee60` · 推定シンボル `None` · 推定型 `None`
- [`00bdc410`](#insn-00bdc410) → `0029fcfb`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc414`](#insn-00bdc414) → [`00bdc42c`](#insn-00bdc42c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc41c`](#insn-00bdc41c) → `002b7e8b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc420`](#insn-00bdc420) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc428`](#insn-00bdc428) → `00310170`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc42c`](#insn-00bdc42c) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdc434`](#insn-00bdc434) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc438`](#insn-00bdc438) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc43c`](#insn-00bdc43c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc444`](#insn-00bdc444) → [`00c5ee70`](../00c5e/00c5ee70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ee70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdc2cc`](#insn-00bdc2cc)

~~~json
{
  "source": "00bdc2cc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2d0`](#insn-00bdc2d0)

~~~json
{
  "source": "00bdc2d0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2d4`](#insn-00bdc2d4)

~~~json
{
  "source": "00bdc2d4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2d8`](#insn-00bdc2d8)

~~~json
{
  "source": "00bdc2d8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2e4`](#insn-00bdc2e4)

~~~json
{
  "source": "00bdc2e4",
  "target": "00bdc40c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2ec`](#insn-00bdc2ec)

~~~json
{
  "source": "00bdc2ec",
  "target": "00bdc40c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc2f4`](#insn-00bdc2f4)

~~~json
{
  "source": "00bdc2f4",
  "target": "01128038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128038",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc2f8`](#insn-00bdc2f8)

~~~json
{
  "source": "00bdc2f8",
  "target": "00bdc418",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc30c`](#insn-00bdc30c)

~~~json
{
  "source": "00bdc30c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc344`](#insn-00bdc344)

~~~json
{
  "source": "00bdc344",
  "target": "01127f10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc348`](#insn-00bdc348)

~~~json
{
  "source": "00bdc348",
  "target": "01127f28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc35c`](#insn-00bdc35c)

~~~json
{
  "source": "00bdc35c",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc368`](#insn-00bdc368)

~~~json
{
  "source": "00bdc368",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc39c`](#insn-00bdc39c)

~~~json
{
  "source": "00bdc39c",
  "target": "00bdc3f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc3a0`](#insn-00bdc3a0)

~~~json
{
  "source": "00bdc3a0",
  "target": "00bdc3f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc3a4`](#insn-00bdc3a4)

~~~json
{
  "source": "00bdc3a4",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc3ac`](#insn-00bdc3ac)

~~~json
{
  "source": "00bdc3ac",
  "target": "00bdc3bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc3b4`](#insn-00bdc3b4)

~~~json
{
  "source": "00bdc3b4",
  "target": "002b25c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b25c8",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b25c8",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdc3b8`](#insn-00bdc3b8)

~~~json
{
  "source": "00bdc3b8",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc3c0`](#insn-00bdc3c0)

~~~json
{
  "source": "00bdc3c0",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc3f8`](#insn-00bdc3f8)

~~~json
{
  "source": "00bdc3f8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc3fc`](#insn-00bdc3fc)

~~~json
{
  "source": "00bdc3fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc400`](#insn-00bdc400)

~~~json
{
  "source": "00bdc400",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc408`](#insn-00bdc408)

~~~json
{
  "source": "00bdc408",
  "target": "00c5ee60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc410`](#insn-00bdc410)

~~~json
{
  "source": "00bdc410",
  "target": "0029fcfb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0029fcfb",
  "offset": 0,
  "size": 37,
  "datatype": "string",
  "bytes": "766572696669636174696f6e5f696420262620766572696669636174696f6e5f",
  "capture_start": "0029fcfb",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc414`](#insn-00bdc414)

~~~json
{
  "source": "00bdc414",
  "target": "00bdc42c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc41c`](#insn-00bdc41c)

~~~json
{
  "source": "00bdc41c",
  "target": "002b7e8b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7e8b",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "675f6d6574686f64735f63616368656400",
  "capture_start": "002b7e8b",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdc420`](#insn-00bdc420)

~~~json
{
  "source": "00bdc420",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc428`](#insn-00bdc428)

~~~json
{
  "source": "00bdc428",
  "target": "00310170",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310170",
  "offset": 0,
  "size": 97,
  "datatype": "string",
  "bytes": "4669726562617365204175746820776173206e6f7420696e697469616c697a65",
  "capture_start": "00310170",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc42c`](#insn-00bdc42c)

~~~json
{
  "source": "00bdc42c",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc434`](#insn-00bdc434)

~~~json
{
  "source": "00bdc434",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc438`](#insn-00bdc438)

~~~json
{
  "source": "00bdc438",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc43c`](#insn-00bdc43c)

~~~json
{
  "source": "00bdc43c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc444`](#insn-00bdc444)

~~~json
{
  "source": "00bdc444",
  "target": "00c5ee70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
