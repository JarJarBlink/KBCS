# 00bdae2c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdaba8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaba8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-1808ee6c5a9989f4b159ecadbd573751)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdae2c",
  "name": "_ZN8firebase4auth18GoogleAuthProvider13GetCredentialEPKcS3_",
  "size": 420,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f993deebfd6009c5de90483c25d055ee3b45cbc3a4253baf4b97693264bebe26",
  "source_text_sha256": "f993deebfd6009c5de90483c25d055ee3b45cbc3a4253baf4b97693264bebe26",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdae2c",
        "00bdafcf"
      ]
    ],
    "bytes_sha256": "8bdeb8d4d236dc496521b7b776d0d2589fb8bd27cd7b9e4c29b4494a9ffa400d",
    "instruction_count": 105,
    "instruction_bytes": 420,
    "body_bytes": 420,
    "indirect": 6,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

- [00c5bd00](../00c5b/00c5bd00.md)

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
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2555 bytes

~~~c

void _ZN8firebase4auth18GoogleAuthProvider13GetCredentialEPKcS3_
               (undefined8 *param_1,char *param_2,char *param_3)

{
  long lVar1;
  long lVar2;
  long *plVar3;
  long lVar4;
  long lVar5;
  ulong uVar6;
  undefined8 uVar7;
  
  if (DAT_01128038 == '\0') {
    _ZN8firebase8LogErrorEPKcz("g_methods_cached");
                    /* try { // try from 00bdaed8 to 00cdb767 has its CatchHandler @ 00bd8234 */
    _ZN8firebase9LogAssertEPKcz
              (
              "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
              );
  }
  else {
    lVar2 = _ZN8firebase10app_common9GetAnyAppEv();
    if (lVar2 == 0) {
      _ZN8firebase9LogAssertEPKcz("app != nullptr");
    }
    plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar2);
                    /* try { // try from 00bdae7c to 00cdae87 has its CatchHandler @ 00be02f8 */
    lVar2 = 0;
    if (param_2 == (char *)0x0) {
LAB_00bdaea0:
      if (param_3 == (char *)0x0) goto LAB_00bdaeec;
LAB_00bdaea4:
      if (*param_3 == '\0') goto LAB_00bdaeec;
                    /* try { // try from 00bdaeb0 to 00cdaebb has its CatchHandler @ 00be02d0 */
                    /* try { // try from 00bdaebc to 00cdaed7 has its CatchHandler @ 00be02b8 */
      lVar4 = (**(code **)(*plVar3 + 0x538))(plVar3,param_3);
    }
    else {
      if (*param_2 != '\0') {
        lVar2 = (**(code **)(*plVar3 + 0x538))(plVar3,param_2);
        goto LAB_00bdaea0;
      }
      lVar2 = 0;
      if (param_3 != (char *)0x0) goto LAB_00bdaea4;
LAB_00bdaeec:
      lVar4 = 0;
    }
    lVar5 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                      (plVar3,DAT_01127e08,DAT_01127e18,lVar2,lVar4);
    uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar3);
    lVar1 = 0;
    if ((uVar6 & 1) == 0) {
      lVar1 = lVar5;
    }
    if (lVar2 != 0) {
      (**(code **)(*plVar3 + 0xb8))(plVar3,lVar2);
    }
    if (lVar4 != 0) {
      (**(code **)(*plVar3 + 0xb8))(plVar3,lVar4);
    }
    if (lVar1 != 0) {
      lVar2 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar2 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar2);
      uVar7 = (**(code **)(*plVar3 + 0xa8))(plVar3,lVar1);
      (**(code **)(*plVar3 + 0xb8))(plVar3,lVar1);
      goto LAB_00bdafac;
    }
  }
  uVar7 = 0;
LAB_00bdafac:
  *param_1 = uVar7;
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
<a id="insn-00bdae2c"></a> `00bdae2c` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bdae30"></a> `00bdae30` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdae34"></a> `00bdae34` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdae38"></a> `00bdae38` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdae3c"></a> `00bdae3c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bdae40"></a> `00bdae40` | `69 2a 00 d0` | adrp x9,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdae44"></a> `00bdae44` | `29 e1 40 39` | ldrb w9,[x9, #0x38] | `FALL_THROUGH`
<a id="insn-00bdae48"></a> `00bdae48` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdae4c"></a> `00bdae4c` | `e9 03 00 34` | cbz w9,0x00bdaec8 | `CONDITIONAL_JUMP`
<a id="insn-00bdae50"></a> `00bdae50` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bdae54"></a> `00bdae54` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdae58"></a> `00bdae58` | `ce 05 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdae5c"></a> `00bdae5c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdae60"></a> `00bdae60` | `80 00 00 b5` | cbnz x0,0x00bdae70 | `CONDITIONAL_JUMP`
<a id="insn-00bdae64"></a> `00bdae64` | `c0 b6 ff 90` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdae68"></a> `00bdae68` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdae6c"></a> `00bdae6c` | `31 05 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdae70"></a> `00bdae70` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdae74"></a> `00bdae74` | `4f 05 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdae78"></a> `00bdae78` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdae7c"></a> `00bdae7c` | `36 01 00 b4` | cbz x22,0x00bdaea0 | `CONDITIONAL_JUMP`
<a id="insn-00bdae80"></a> `00bdae80` | `c8 02 40 39` | ldrb w8,[x22] | `FALL_THROUGH`
<a id="insn-00bdae84"></a> `00bdae84` | `08 03 00 34` | cbz w8,0x00bdaee4 | `CONDITIONAL_JUMP`
<a id="insn-00bdae88"></a> `00bdae88` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdae8c"></a> `00bdae8c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdae90"></a> `00bdae90` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdae94"></a> `00bdae94` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdae98"></a> `00bdae98` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdae9c"></a> `00bdae9c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdaea0"></a> `00bdaea0` | `75 02 00 b4` | cbz x21,0x00bdaeec | `CONDITIONAL_JUMP`
<a id="insn-00bdaea4"></a> `00bdaea4` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bdaea8"></a> `00bdaea8` | `28 02 00 34` | cbz w8,0x00bdaeec | `CONDITIONAL_JUMP`
<a id="insn-00bdaeac"></a> `00bdaeac` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdaeb0"></a> `00bdaeb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaeb4"></a> `00bdaeb4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdaeb8"></a> `00bdaeb8` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdaebc"></a> `00bdaebc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdaec0"></a> `00bdaec0` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdaec4"></a> `00bdaec4` | `0b 00 00 14` | b 0x00bdaef0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdaec8"></a> `00bdaec8` | `e0 b6 ff b0` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bdaecc"></a> `00bdaecc` | `00 2c 3a 91` | add x0,x0,#0xe8b | `FALL_THROUGH`
<a id="insn-00bdaed0"></a> `00bdaed0` | `40 04 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaed4"></a> `00bdaed4` | `a0 b9 ff d0` | adrp x0,0x310000 | `FALL_THROUGH`
<a id="insn-00bdaed8"></a> `00bdaed8` | `00 c0 05 91` | add x0,x0,#0x170 | `FALL_THROUGH`
<a id="insn-00bdaedc"></a> `00bdaedc` | `15 05 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaee0"></a> `00bdaee0` | `32 00 00 14` | b 0x00bdafa8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdaee4"></a> `00bdaee4` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00bdaee8"></a> `00bdaee8` | `f5 fd ff b5` | cbnz x21,0x00bdaea4 | `CONDITIONAL_JUMP`
<a id="insn-00bdaeec"></a> `00bdaeec` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00bdaef0"></a> `00bdaef0` | `68 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdaef4"></a> `00bdaef4` | `69 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdaef8"></a> `00bdaef8` | `01 05 47 f9` | ldr x1,[x8, #0xe08] | `FALL_THROUGH`
<a id="insn-00bdaefc"></a> `00bdaefc` | `22 0d 47 f9` | ldr x2,[x9, #0xe18] | `FALL_THROUGH`
<a id="insn-00bdaf00"></a> `00bdaf00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaf04"></a> `00bdaf04` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdaf08"></a> `00bdaf08` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bdaf0c"></a> `00bdaf0c` | `f1 03 02 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaf10"></a> `00bdaf10` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdaf14"></a> `00bdaf14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaf18"></a> `00bdaf18` | `de 04 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaf1c"></a> `00bdaf1c` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bdaf20"></a> `00bdaf20` | `f5 13 95 9a` | csel x21,xzr,x21,ne | `FALL_THROUGH`
<a id="insn-00bdaf24"></a> `00bdaf24` | `d6 00 00 b4` | cbz x22,0x00bdaf3c | `CONDITIONAL_JUMP`
<a id="insn-00bdaf28"></a> `00bdaf28` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdaf2c"></a> `00bdaf2c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaf30"></a> `00bdaf30` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdaf34"></a> `00bdaf34` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdaf38"></a> `00bdaf38` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdaf3c"></a> `00bdaf3c` | `d7 00 00 b4` | cbz x23,0x00bdaf54 | `CONDITIONAL_JUMP`
<a id="insn-00bdaf40"></a> `00bdaf40` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdaf44"></a> `00bdaf44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaf48"></a> `00bdaf48` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdaf4c"></a> `00bdaf4c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdaf50"></a> `00bdaf50` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdaf54"></a> `00bdaf54` | `b5 02 00 b4` | cbz x21,0x00bdafa8 | `CONDITIONAL_JUMP`
<a id="insn-00bdaf58"></a> `00bdaf58` | `8e 05 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaf5c"></a> `00bdaf5c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdaf60"></a> `00bdaf60` | `80 00 00 b5` | cbnz x0,0x00bdaf70 | `CONDITIONAL_JUMP`
<a id="insn-00bdaf64"></a> `00bdaf64` | `c0 b6 ff 90` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdaf68"></a> `00bdaf68` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdaf6c"></a> `00bdaf6c` | `f1 04 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaf70"></a> `00bdaf70` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaf74"></a> `00bdaf74` | `0f 05 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaf78"></a> `00bdaf78` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdaf7c"></a> `00bdaf7c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdaf80"></a> `00bdaf80` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdaf84"></a> `00bdaf84` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdaf88"></a> `00bdaf88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdaf8c"></a> `00bdaf8c` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdaf90"></a> `00bdaf90` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdaf94"></a> `00bdaf94` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdaf98"></a> `00bdaf98` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdaf9c"></a> `00bdaf9c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdafa0"></a> `00bdafa0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdafa4"></a> `00bdafa4` | `02 00 00 14` | b 0x00bdafac | `UNCONDITIONAL_JUMP`
<a id="insn-00bdafa8"></a> `00bdafa8` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00bdafac"></a> `00bdafac` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00bdafb0"></a> `00bdafb0` | `7f 0a 00 b9` | str wzr,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdafb4"></a> `00bdafb4` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdafb8"></a> `00bdafb8` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdafbc"></a> `00bdafbc` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdafc0"></a> `00bdafc0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdafc4"></a> `00bdafc4` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdafc8"></a> `00bdafc8` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bdafcc"></a> `00bdafcc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdae2c`](#insn-00bdae2c) 範囲 `[['00bdae2c', '00bdae4f']]`
  - `CONDITIONAL_JUMP` [`00bdae4c`](#insn-00bdae4c) → [`00bdaec8`](#insn-00bdaec8)
  - `FALL_THROUGH` [`00bdae4c`](#insn-00bdae4c) → [`00bdae50`](#insn-00bdae50)
- ブロック [`00bdae50`](#insn-00bdae50) 範囲 `[['00bdae50', '00bdae63']]`
  - `CONDITIONAL_JUMP` [`00bdae60`](#insn-00bdae60) → [`00bdae70`](#insn-00bdae70)
  - `FALL_THROUGH` [`00bdae60`](#insn-00bdae60) → [`00bdae64`](#insn-00bdae64)
- ブロック [`00bdae64`](#insn-00bdae64) 範囲 `[['00bdae64', '00bdae6f']]`
  - `FALL_THROUGH` [`00bdae6c`](#insn-00bdae6c) → [`00bdae70`](#insn-00bdae70)
- ブロック [`00bdae70`](#insn-00bdae70) 範囲 `[['00bdae70', '00bdae7b']]`
  - `FALL_THROUGH` [`00bdae78`](#insn-00bdae78) → [`00bdae7c`](#insn-00bdae7c)
- ブロック [`00bdae7c`](#insn-00bdae7c) 範囲 `[['00bdae7c', '00bdae7f']]`
  - `CONDITIONAL_JUMP` [`00bdae7c`](#insn-00bdae7c) → [`00bdaea0`](#insn-00bdaea0)
  - `FALL_THROUGH` [`00bdae7c`](#insn-00bdae7c) → [`00bdae80`](#insn-00bdae80)
- ブロック [`00bdae80`](#insn-00bdae80) 範囲 `[['00bdae80', '00bdae87']]`
  - `CONDITIONAL_JUMP` [`00bdae84`](#insn-00bdae84) → [`00bdaee4`](#insn-00bdaee4)
  - `FALL_THROUGH` [`00bdae84`](#insn-00bdae84) → [`00bdae88`](#insn-00bdae88)
- ブロック [`00bdae88`](#insn-00bdae88) 範囲 `[['00bdae88', '00bdae9f']]`
  - `FALL_THROUGH` [`00bdae9c`](#insn-00bdae9c) → [`00bdaea0`](#insn-00bdaea0)
- ブロック [`00bdaea0`](#insn-00bdaea0) 範囲 `[['00bdaea0', '00bdaea3']]`
  - `CONDITIONAL_JUMP` [`00bdaea0`](#insn-00bdaea0) → [`00bdaeec`](#insn-00bdaeec)
  - `FALL_THROUGH` [`00bdaea0`](#insn-00bdaea0) → [`00bdaea4`](#insn-00bdaea4)
- ブロック [`00bdaea4`](#insn-00bdaea4) 範囲 `[['00bdaea4', '00bdaeab']]`
  - `CONDITIONAL_JUMP` [`00bdaea8`](#insn-00bdaea8) → [`00bdaeec`](#insn-00bdaeec)
  - `FALL_THROUGH` [`00bdaea8`](#insn-00bdaea8) → [`00bdaeac`](#insn-00bdaeac)
- ブロック [`00bdaeac`](#insn-00bdaeac) 範囲 `[['00bdaeac', '00bdaeaf']]`
  - `FALL_THROUGH` [`00bdaeac`](#insn-00bdaeac) → [`00bdaeb0`](#insn-00bdaeb0)
- ブロック [`00bdaeb0`](#insn-00bdaeb0) 範囲 `[['00bdaeb0', '00bdaebb']]`
  - `FALL_THROUGH` [`00bdaeb8`](#insn-00bdaeb8) → [`00bdaebc`](#insn-00bdaebc)
- ブロック [`00bdaebc`](#insn-00bdaebc) 範囲 `[['00bdaebc', '00bdaec7']]`
  - `UNCONDITIONAL_JUMP` [`00bdaec4`](#insn-00bdaec4) → [`00bdaef0`](#insn-00bdaef0)
- ブロック [`00bdaec8`](#insn-00bdaec8) 範囲 `[['00bdaec8', '00bdaed7']]`
  - `FALL_THROUGH` [`00bdaed4`](#insn-00bdaed4) → [`00bdaed8`](#insn-00bdaed8)
- ブロック [`00bdaed8`](#insn-00bdaed8) 範囲 `[['00bdaed8', '00bdaee3']]`
  - `UNCONDITIONAL_JUMP` [`00bdaee0`](#insn-00bdaee0) → [`00bdafa8`](#insn-00bdafa8)
- ブロック [`00bdaee4`](#insn-00bdaee4) 範囲 `[['00bdaee4', '00bdaeeb']]`
  - `CONDITIONAL_JUMP` [`00bdaee8`](#insn-00bdaee8) → [`00bdaea4`](#insn-00bdaea4)
  - `FALL_THROUGH` [`00bdaee8`](#insn-00bdaee8) → [`00bdaeec`](#insn-00bdaeec)
- ブロック [`00bdaeec`](#insn-00bdaeec) 範囲 `[['00bdaeec', '00bdaeef']]`
  - `FALL_THROUGH` [`00bdaeec`](#insn-00bdaeec) → [`00bdaef0`](#insn-00bdaef0)
- ブロック [`00bdaef0`](#insn-00bdaef0) 範囲 `[['00bdaef0', '00bdaf27']]`
  - `CONDITIONAL_JUMP` [`00bdaf24`](#insn-00bdaf24) → [`00bdaf3c`](#insn-00bdaf3c)
  - `FALL_THROUGH` [`00bdaf24`](#insn-00bdaf24) → [`00bdaf28`](#insn-00bdaf28)
- ブロック [`00bdaf28`](#insn-00bdaf28) 範囲 `[['00bdaf28', '00bdaf3b']]`
  - `FALL_THROUGH` [`00bdaf38`](#insn-00bdaf38) → [`00bdaf3c`](#insn-00bdaf3c)
- ブロック [`00bdaf3c`](#insn-00bdaf3c) 範囲 `[['00bdaf3c', '00bdaf3f']]`
  - `CONDITIONAL_JUMP` [`00bdaf3c`](#insn-00bdaf3c) → [`00bdaf54`](#insn-00bdaf54)
  - `FALL_THROUGH` [`00bdaf3c`](#insn-00bdaf3c) → [`00bdaf40`](#insn-00bdaf40)
- ブロック [`00bdaf40`](#insn-00bdaf40) 範囲 `[['00bdaf40', '00bdaf53']]`
  - `FALL_THROUGH` [`00bdaf50`](#insn-00bdaf50) → [`00bdaf54`](#insn-00bdaf54)
- ブロック [`00bdaf54`](#insn-00bdaf54) 範囲 `[['00bdaf54', '00bdaf57']]`
  - `CONDITIONAL_JUMP` [`00bdaf54`](#insn-00bdaf54) → [`00bdafa8`](#insn-00bdafa8)
  - `FALL_THROUGH` [`00bdaf54`](#insn-00bdaf54) → [`00bdaf58`](#insn-00bdaf58)
- ブロック [`00bdaf58`](#insn-00bdaf58) 範囲 `[['00bdaf58', '00bdaf63']]`
  - `CONDITIONAL_JUMP` [`00bdaf60`](#insn-00bdaf60) → [`00bdaf70`](#insn-00bdaf70)
  - `FALL_THROUGH` [`00bdaf60`](#insn-00bdaf60) → [`00bdaf64`](#insn-00bdaf64)
- ブロック [`00bdaf64`](#insn-00bdaf64) 範囲 `[['00bdaf64', '00bdaf6f']]`
  - `FALL_THROUGH` [`00bdaf6c`](#insn-00bdaf6c) → [`00bdaf70`](#insn-00bdaf70)
- ブロック [`00bdaf70`](#insn-00bdaf70) 範囲 `[['00bdaf70', '00bdafa7']]`
  - `UNCONDITIONAL_JUMP` [`00bdafa4`](#insn-00bdafa4) → [`00bdafac`](#insn-00bdafac)
- ブロック [`00bdafa8`](#insn-00bdafa8) 範囲 `[['00bdafa8', '00bdafab']]`
  - `FALL_THROUGH` [`00bdafa8`](#insn-00bdafa8) → [`00bdafac`](#insn-00bdafac)
- ブロック [`00bdafac`](#insn-00bdafac) 範囲 `[['00bdafac', '00bdafcf']]`

## 命令位置別の参照

- [`00bdae2c`](#insn-00bdae2c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae30`](#insn-00bdae30) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae34`](#insn-00bdae34) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae38`](#insn-00bdae38) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae44`](#insn-00bdae44) → `01128038`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdae4c`](#insn-00bdae4c) → [`00bdaec8`](#insn-00bdaec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae58`](#insn-00bdae58) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdae60`](#insn-00bdae60) → [`00bdae70`](#insn-00bdae70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae68`](#insn-00bdae68) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdae6c`](#insn-00bdae6c) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdae74`](#insn-00bdae74) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdae7c`](#insn-00bdae7c) → [`00bdaea0`](#insn-00bdaea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae84`](#insn-00bdae84) → [`00bdaee4`](#insn-00bdaee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaea0`](#insn-00bdaea0) → [`00bdaeec`](#insn-00bdaeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaea8`](#insn-00bdaea8) → [`00bdaeec`](#insn-00bdaeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaec4`](#insn-00bdaec4) → [`00bdaef0`](#insn-00bdaef0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaecc`](#insn-00bdaecc) → `002b7e8b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaed0`](#insn-00bdaed0) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaed8`](#insn-00bdaed8) → `00310170`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaedc`](#insn-00bdaedc) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdaee0`](#insn-00bdaee0) → [`00bdafa8`](#insn-00bdafa8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaee8`](#insn-00bdaee8) → [`00bdaea4`](#insn-00bdaea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaef8`](#insn-00bdaef8) → `01127e08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaefc`](#insn-00bdaefc) → `01127e18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaf0c`](#insn-00bdaf0c) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf18`](#insn-00bdaf18) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf24`](#insn-00bdaf24) → [`00bdaf3c`](#insn-00bdaf3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf3c`](#insn-00bdaf3c) → [`00bdaf54`](#insn-00bdaf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf54`](#insn-00bdaf54) → [`00bdafa8`](#insn-00bdafa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf58`](#insn-00bdaf58) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf60`](#insn-00bdaf60) → [`00bdaf70`](#insn-00bdaf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf68`](#insn-00bdaf68) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaf6c`](#insn-00bdaf6c) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdaf74`](#insn-00bdaf74) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdafa4`](#insn-00bdafa4) → [`00bdafac`](#insn-00bdafac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafbc`](#insn-00bdafbc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafc0`](#insn-00bdafc0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdafc4`](#insn-00bdafc4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdae2c`](#insn-00bdae2c)

~~~json
{
  "source": "00bdae2c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae30`](#insn-00bdae30)

~~~json
{
  "source": "00bdae30",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae34`](#insn-00bdae34)

~~~json
{
  "source": "00bdae34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae38`](#insn-00bdae38)

~~~json
{
  "source": "00bdae38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae44`](#insn-00bdae44)

~~~json
{
  "source": "00bdae44",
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
- 参照命令 [`00bdae4c`](#insn-00bdae4c)

~~~json
{
  "source": "00bdae4c",
  "target": "00bdaec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae58`](#insn-00bdae58)

~~~json
{
  "source": "00bdae58",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdae60`](#insn-00bdae60)

~~~json
{
  "source": "00bdae60",
  "target": "00bdae70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae68`](#insn-00bdae68)

~~~json
{
  "source": "00bdae68",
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
- 参照命令 [`00bdae6c`](#insn-00bdae6c)

~~~json
{
  "source": "00bdae6c",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdae74`](#insn-00bdae74)

~~~json
{
  "source": "00bdae74",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdae7c`](#insn-00bdae7c)

~~~json
{
  "source": "00bdae7c",
  "target": "00bdaea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae84`](#insn-00bdae84)

~~~json
{
  "source": "00bdae84",
  "target": "00bdaee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaea0`](#insn-00bdaea0)

~~~json
{
  "source": "00bdaea0",
  "target": "00bdaeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaea8`](#insn-00bdaea8)

~~~json
{
  "source": "00bdaea8",
  "target": "00bdaeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaec4`](#insn-00bdaec4)

~~~json
{
  "source": "00bdaec4",
  "target": "00bdaef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaecc`](#insn-00bdaecc)

~~~json
{
  "source": "00bdaecc",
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
- 参照命令 [`00bdaed0`](#insn-00bdaed0)

~~~json
{
  "source": "00bdaed0",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaed8`](#insn-00bdaed8)

~~~json
{
  "source": "00bdaed8",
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
- 参照命令 [`00bdaedc`](#insn-00bdaedc)

~~~json
{
  "source": "00bdaedc",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaee0`](#insn-00bdaee0)

~~~json
{
  "source": "00bdaee0",
  "target": "00bdafa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaee8`](#insn-00bdaee8)

~~~json
{
  "source": "00bdaee8",
  "target": "00bdaea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaef8`](#insn-00bdaef8)

~~~json
{
  "source": "00bdaef8",
  "target": "01127e08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaefc`](#insn-00bdaefc)

~~~json
{
  "source": "00bdaefc",
  "target": "01127e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaf0c`](#insn-00bdaf0c)

~~~json
{
  "source": "00bdaf0c",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaf18`](#insn-00bdaf18)

~~~json
{
  "source": "00bdaf18",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaf24`](#insn-00bdaf24)

~~~json
{
  "source": "00bdaf24",
  "target": "00bdaf3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaf3c`](#insn-00bdaf3c)

~~~json
{
  "source": "00bdaf3c",
  "target": "00bdaf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaf54`](#insn-00bdaf54)

~~~json
{
  "source": "00bdaf54",
  "target": "00bdafa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaf58`](#insn-00bdaf58)

~~~json
{
  "source": "00bdaf58",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaf60`](#insn-00bdaf60)

~~~json
{
  "source": "00bdaf60",
  "target": "00bdaf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaf68`](#insn-00bdaf68)

~~~json
{
  "source": "00bdaf68",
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
- 参照命令 [`00bdaf6c`](#insn-00bdaf6c)

~~~json
{
  "source": "00bdaf6c",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaf74`](#insn-00bdaf74)

~~~json
{
  "source": "00bdaf74",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdafa4`](#insn-00bdafa4)

~~~json
{
  "source": "00bdafa4",
  "target": "00bdafac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafbc`](#insn-00bdafbc)

~~~json
{
  "source": "00bdafbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafc0`](#insn-00bdafc0)

~~~json
{
  "source": "00bdafc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdafc4`](#insn-00bdafc4)

~~~json
{
  "source": "00bdafc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
