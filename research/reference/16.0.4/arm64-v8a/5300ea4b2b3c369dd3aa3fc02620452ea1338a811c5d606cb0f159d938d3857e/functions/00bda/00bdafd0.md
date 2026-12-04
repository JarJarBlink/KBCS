# 00bdafd0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdad4c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdad4c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-fc7a6a074b06aec73e1a378da571c6f8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdafd0",
  "name": "_ZN8firebase4auth21PlayGamesAuthProvider13GetCredentialEPKc",
  "size": 332,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "21cf0a4f323a30ba2fa46a426505ce1c22571c7a204ebcc0f9aece102029a626",
  "source_text_sha256": "21cf0a4f323a30ba2fa46a426505ce1c22571c7a204ebcc0f9aece102029a626",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdafd0",
        "00bdb11b"
      ]
    ],
    "bytes_sha256": "a7169f5b1e7f2624a0e0fca4e3b785cd8fedb2bd6bb924463aeba3b0f123374f",
    "instruction_count": 83,
    "instruction_bytes": 332,
    "body_bytes": 332,
    "indirect": 4,
    "unresolved": 4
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

## 関連文字列（未確認候補）

~~~text
"Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
"app != nullptr"
"g_methods_cached"
"server_auth_code"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1633 bytes

~~~c

void _ZN8firebase4auth21PlayGamesAuthProvider13GetCredentialEPKc(undefined8 *param_1,long param_2)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  ulong uVar4;
  long lVar5;
  char *pcVar6;
  
  if (param_2 == 0) {
    pcVar6 = "server_auth_code";
  }
  else {
    if (DAT_01128038 != '\0') {
      lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar1 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
      uVar3 = (**(code **)(*plVar2 + 0x538))(plVar2,param_2);
      lVar1 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                        (plVar2,DAT_01127e28,DAT_01127e38,uVar3);
      uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
      uVar3 = 0;
      if (((uVar4 & 1) == 0) && (lVar1 != 0)) {
        lVar5 = _ZN8firebase10app_common9GetAnyAppEv();
        if (lVar5 == 0) {
          _ZN8firebase9LogAssertEPKcz("app != nullptr");
        }
        plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar5);
        uVar3 = (**(code **)(*plVar2 + 0xa8))(plVar2,lVar1);
        (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
      }
      goto LAB_00bdb0f8;
    }
    _ZN8firebase8LogErrorEPKcz("g_methods_cached");
    pcVar6 = 
    "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
    ;
  }
  _ZN8firebase9LogAssertEPKcz(pcVar6);
  uVar3 = 0;
LAB_00bdb0f8:
  *param_1 = uVar3;
  *(undefined4 *)(param_1 + 1) = 0;
  param_1[3] = 0;
  param_1[4] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdafd0"></a> `00bdafd0` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bdafd4"></a> `00bdafd4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdafd8"></a> `00bdafd8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdafdc"></a> `00bdafdc` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdafe0"></a> `00bdafe0` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bdafe4"></a> `00bdafe4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdafe8"></a> `00bdafe8` | `40 07 00 b4` | cbz x0,0x00bdb0d0 | `CONDITIONAL_JUMP`
<a id="insn-00bdafec"></a> `00bdafec` | `68 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdaff0"></a> `00bdaff0` | `08 e1 40 39` | ldrb w8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bdaff4"></a> `00bdaff4` | `48 07 00 34` | cbz w8,0x00bdb0dc | `CONDITIONAL_JUMP`
<a id="insn-00bdaff8"></a> `00bdaff8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdaffc"></a> `00bdaffc` | `65 05 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb000"></a> `00bdb000` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdb004"></a> `00bdb004` | `80 00 00 b5` | cbnz x0,0x00bdb014 | `CONDITIONAL_JUMP`
<a id="insn-00bdb008"></a> `00bdb008` | `a0 b6 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdb00c"></a> `00bdb00c` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdb010"></a> `00bdb010` | `c8 04 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb014"></a> `00bdb014` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdb018"></a> `00bdb018` | `e6 04 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb01c"></a> `00bdb01c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdb020"></a> `00bdb020` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdb024"></a> `00bdb024` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdb028"></a> `00bdb028` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdb02c"></a> `00bdb02c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdb030"></a> `00bdb030` | `68 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdb034"></a> `00bdb034` | `69 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdb038"></a> `00bdb038` | `01 15 47 f9` | ldr x1,[x8, #0xe28] | `FALL_THROUGH`
<a id="insn-00bdb03c"></a> `00bdb03c` | `22 1d 47 f9` | ldr x2,[x9, #0xe38] | `FALL_THROUGH`
<a id="insn-00bdb040"></a> `00bdb040` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdb044"></a> `00bdb044` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdb048"></a> `00bdb048` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdb04c"></a> `00bdb04c` | `a1 03 02 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb050"></a> `00bdb050` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdb054"></a> `00bdb054` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdb058"></a> `00bdb058` | `8e 04 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb05c"></a> `00bdb05c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdb060"></a> `00bdb060` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bdb064"></a> `00bdb064` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdb068"></a> `00bdb068` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdb06c"></a> `00bdb06c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdb070"></a> `00bdb070` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdb074"></a> `00bdb074` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdb078"></a> `00bdb078` | `17 04 00 37` | tbnz w23,#0x0,0x00bdb0f8 | `CONDITIONAL_JUMP`
<a id="insn-00bdb07c"></a> `00bdb07c` | `f4 03 00 b4` | cbz x20,0x00bdb0f8 | `CONDITIONAL_JUMP`
<a id="insn-00bdb080"></a> `00bdb080` | `44 05 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb084"></a> `00bdb084` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdb088"></a> `00bdb088` | `80 00 00 b5` | cbnz x0,0x00bdb098 | `CONDITIONAL_JUMP`
<a id="insn-00bdb08c"></a> `00bdb08c` | `a0 b6 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdb090"></a> `00bdb090` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdb094"></a> `00bdb094` | `a7 04 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb098"></a> `00bdb098` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdb09c"></a> `00bdb09c` | `c5 04 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb0a0"></a> `00bdb0a0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdb0a4"></a> `00bdb0a4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdb0a8"></a> `00bdb0a8` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdb0ac"></a> `00bdb0ac` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdb0b0"></a> `00bdb0b0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdb0b4"></a> `00bdb0b4` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdb0b8"></a> `00bdb0b8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdb0bc"></a> `00bdb0bc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdb0c0"></a> `00bdb0c0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdb0c4"></a> `00bdb0c4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdb0c8"></a> `00bdb0c8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdb0cc"></a> `00bdb0cc` | `0b 00 00 14` | b 0x00bdb0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdb0d0"></a> `00bdb0d0` | `e0 b6 ff b0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bdb0d4"></a> `00bdb0d4` | `00 04 34 91` | add x0,x0,#0xd01 | `FALL_THROUGH`
<a id="insn-00bdb0d8"></a> `00bdb0d8` | `06 00 00 14` | b 0x00bdb0f0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdb0dc"></a> `00bdb0dc` | `e0 b6 ff 90` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bdb0e0"></a> `00bdb0e0` | `00 2c 3a 91` | add x0,x0,#0xe8b | `FALL_THROUGH`
<a id="insn-00bdb0e4"></a> `00bdb0e4` | `bb 03 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb0e8"></a> `00bdb0e8` | `a0 b9 ff b0` | adrp x0,0x310000 | `FALL_THROUGH`
<a id="insn-00bdb0ec"></a> `00bdb0ec` | `00 c0 05 91` | add x0,x0,#0x170 | `FALL_THROUGH`
<a id="insn-00bdb0f0"></a> `00bdb0f0` | `90 04 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb0f4"></a> `00bdb0f4` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdb0f8"></a> `00bdb0f8` | `75 02 00 f9` | str x21,[x19] | `FALL_THROUGH`
<a id="insn-00bdb0fc"></a> `00bdb0fc` | `7f 0a 00 b9` | str wzr,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdb100"></a> `00bdb100` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdb104"></a> `00bdb104` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb108"></a> `00bdb108` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdb10c"></a> `00bdb10c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdb110"></a> `00bdb110` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb114"></a> `00bdb114` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bdb118"></a> `00bdb118` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdafd0`](#insn-00bdafd0) 範囲 `[['00bdafd0', '00bdafeb']]`
  - `CONDITIONAL_JUMP` [`00bdafe8`](#insn-00bdafe8) → [`00bdb0d0`](#insn-00bdb0d0)
  - `FALL_THROUGH` [`00bdafe8`](#insn-00bdafe8) → [`00bdafec`](#insn-00bdafec)
- ブロック [`00bdafec`](#insn-00bdafec) 範囲 `[['00bdafec', '00bdaff7']]`
  - `CONDITIONAL_JUMP` [`00bdaff4`](#insn-00bdaff4) → [`00bdb0dc`](#insn-00bdb0dc)
  - `FALL_THROUGH` [`00bdaff4`](#insn-00bdaff4) → [`00bdaff8`](#insn-00bdaff8)
- ブロック [`00bdaff8`](#insn-00bdaff8) 範囲 `[['00bdaff8', '00bdb007']]`
  - `CONDITIONAL_JUMP` [`00bdb004`](#insn-00bdb004) → [`00bdb014`](#insn-00bdb014)
  - `FALL_THROUGH` [`00bdb004`](#insn-00bdb004) → [`00bdb008`](#insn-00bdb008)
- ブロック [`00bdb008`](#insn-00bdb008) 範囲 `[['00bdb008', '00bdb013']]`
  - `FALL_THROUGH` [`00bdb010`](#insn-00bdb010) → [`00bdb014`](#insn-00bdb014)
- ブロック [`00bdb014`](#insn-00bdb014) 範囲 `[['00bdb014', '00bdb07b']]`
  - `CONDITIONAL_JUMP` [`00bdb078`](#insn-00bdb078) → [`00bdb0f8`](#insn-00bdb0f8)
  - `FALL_THROUGH` [`00bdb078`](#insn-00bdb078) → [`00bdb07c`](#insn-00bdb07c)
- ブロック [`00bdb07c`](#insn-00bdb07c) 範囲 `[['00bdb07c', '00bdb07f']]`
  - `CONDITIONAL_JUMP` [`00bdb07c`](#insn-00bdb07c) → [`00bdb0f8`](#insn-00bdb0f8)
  - `FALL_THROUGH` [`00bdb07c`](#insn-00bdb07c) → [`00bdb080`](#insn-00bdb080)
- ブロック [`00bdb080`](#insn-00bdb080) 範囲 `[['00bdb080', '00bdb08b']]`
  - `CONDITIONAL_JUMP` [`00bdb088`](#insn-00bdb088) → [`00bdb098`](#insn-00bdb098)
  - `FALL_THROUGH` [`00bdb088`](#insn-00bdb088) → [`00bdb08c`](#insn-00bdb08c)
- ブロック [`00bdb08c`](#insn-00bdb08c) 範囲 `[['00bdb08c', '00bdb097']]`
  - `FALL_THROUGH` [`00bdb094`](#insn-00bdb094) → [`00bdb098`](#insn-00bdb098)
- ブロック [`00bdb098`](#insn-00bdb098) 範囲 `[['00bdb098', '00bdb0cf']]`
  - `UNCONDITIONAL_JUMP` [`00bdb0cc`](#insn-00bdb0cc) → [`00bdb0f8`](#insn-00bdb0f8)
- ブロック [`00bdb0d0`](#insn-00bdb0d0) 範囲 `[['00bdb0d0', '00bdb0db']]`
  - `UNCONDITIONAL_JUMP` [`00bdb0d8`](#insn-00bdb0d8) → [`00bdb0f0`](#insn-00bdb0f0)
- ブロック [`00bdb0dc`](#insn-00bdb0dc) 範囲 `[['00bdb0dc', '00bdb0ef']]`
  - `FALL_THROUGH` [`00bdb0ec`](#insn-00bdb0ec) → [`00bdb0f0`](#insn-00bdb0f0)
- ブロック [`00bdb0f0`](#insn-00bdb0f0) 範囲 `[['00bdb0f0', '00bdb0f7']]`
  - `FALL_THROUGH` [`00bdb0f4`](#insn-00bdb0f4) → [`00bdb0f8`](#insn-00bdb0f8)
- ブロック [`00bdb0f8`](#insn-00bdb0f8) 範囲 `[['00bdb0f8', '00bdb11b']]`

## 命令位置別の参照

- [`00bdafd0`](#insn-00bdafd0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafd4`](#insn-00bdafd4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafd8`](#insn-00bdafd8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafdc`](#insn-00bdafdc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafe8`](#insn-00bdafe8) → [`00bdb0d0`](#insn-00bdb0d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaff0`](#insn-00bdaff0) → `01128038`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdaff4`](#insn-00bdaff4) → [`00bdb0dc`](#insn-00bdb0dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaffc`](#insn-00bdaffc) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdb004`](#insn-00bdb004) → [`00bdb014`](#insn-00bdb014) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb00c`](#insn-00bdb00c) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb010`](#insn-00bdb010) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdb018`](#insn-00bdb018) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdb038`](#insn-00bdb038) → `01127e28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb03c`](#insn-00bdb03c) → `01127e38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb04c`](#insn-00bdb04c) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bdb058`](#insn-00bdb058) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdb078`](#insn-00bdb078) → [`00bdb0f8`](#insn-00bdb0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb07c`](#insn-00bdb07c) → [`00bdb0f8`](#insn-00bdb0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb080`](#insn-00bdb080) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdb088`](#insn-00bdb088) → [`00bdb098`](#insn-00bdb098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb090`](#insn-00bdb090) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb094`](#insn-00bdb094) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdb09c`](#insn-00bdb09c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdb0cc`](#insn-00bdb0cc) → [`00bdb0f8`](#insn-00bdb0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb0d4`](#insn-00bdb0d4) → `002b8d01`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb0d8`](#insn-00bdb0d8) → [`00bdb0f0`](#insn-00bdb0f0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb0e0`](#insn-00bdb0e0) → `002b7e8b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb0e4`](#insn-00bdb0e4) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdb0ec`](#insn-00bdb0ec) → `00310170`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb0f0`](#insn-00bdb0f0) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdb108`](#insn-00bdb108) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb10c`](#insn-00bdb10c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb110`](#insn-00bdb110) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdafd0`](#insn-00bdafd0)

~~~json
{
  "source": "00bdafd0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafd4`](#insn-00bdafd4)

~~~json
{
  "source": "00bdafd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafd8`](#insn-00bdafd8)

~~~json
{
  "source": "00bdafd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafdc`](#insn-00bdafdc)

~~~json
{
  "source": "00bdafdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafe8`](#insn-00bdafe8)

~~~json
{
  "source": "00bdafe8",
  "target": "00bdb0d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaff0`](#insn-00bdaff0)

~~~json
{
  "source": "00bdaff0",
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
- 参照命令 [`00bdaff4`](#insn-00bdaff4)

~~~json
{
  "source": "00bdaff4",
  "target": "00bdb0dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaffc`](#insn-00bdaffc)

~~~json
{
  "source": "00bdaffc",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb004`](#insn-00bdb004)

~~~json
{
  "source": "00bdb004",
  "target": "00bdb014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb00c`](#insn-00bdb00c)

~~~json
{
  "source": "00bdb00c",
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
- 参照命令 [`00bdb010`](#insn-00bdb010)

~~~json
{
  "source": "00bdb010",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb018`](#insn-00bdb018)

~~~json
{
  "source": "00bdb018",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb038`](#insn-00bdb038)

~~~json
{
  "source": "00bdb038",
  "target": "01127e28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb03c`](#insn-00bdb03c)

~~~json
{
  "source": "00bdb03c",
  "target": "01127e38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb04c`](#insn-00bdb04c)

~~~json
{
  "source": "00bdb04c",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb058`](#insn-00bdb058)

~~~json
{
  "source": "00bdb058",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb078`](#insn-00bdb078)

~~~json
{
  "source": "00bdb078",
  "target": "00bdb0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb07c`](#insn-00bdb07c)

~~~json
{
  "source": "00bdb07c",
  "target": "00bdb0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb080`](#insn-00bdb080)

~~~json
{
  "source": "00bdb080",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb088`](#insn-00bdb088)

~~~json
{
  "source": "00bdb088",
  "target": "00bdb098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb090`](#insn-00bdb090)

~~~json
{
  "source": "00bdb090",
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
- 参照命令 [`00bdb094`](#insn-00bdb094)

~~~json
{
  "source": "00bdb094",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb09c`](#insn-00bdb09c)

~~~json
{
  "source": "00bdb09c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb0cc`](#insn-00bdb0cc)

~~~json
{
  "source": "00bdb0cc",
  "target": "00bdb0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb0d4`](#insn-00bdb0d4)

~~~json
{
  "source": "00bdb0d4",
  "target": "002b8d01",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8d01",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "7365727665725f617574685f636f646500",
  "capture_start": "002b8d01",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdb0d8`](#insn-00bdb0d8)

~~~json
{
  "source": "00bdb0d8",
  "target": "00bdb0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb0e0`](#insn-00bdb0e0)

~~~json
{
  "source": "00bdb0e0",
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
- 参照命令 [`00bdb0e4`](#insn-00bdb0e4)

~~~json
{
  "source": "00bdb0e4",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb0ec`](#insn-00bdb0ec)

~~~json
{
  "source": "00bdb0ec",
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
- 参照命令 [`00bdb0f0`](#insn-00bdb0f0)

~~~json
{
  "source": "00bdb0f0",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb108`](#insn-00bdb108)

~~~json
{
  "source": "00bdb108",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb10c`](#insn-00bdb10c)

~~~json
{
  "source": "00bdb10c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb110`](#insn-00bdb110)

~~~json
{
  "source": "00bdb110",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
