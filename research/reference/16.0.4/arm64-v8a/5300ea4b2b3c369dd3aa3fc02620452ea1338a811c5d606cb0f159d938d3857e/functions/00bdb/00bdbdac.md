# 00bdbdac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdbb28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdbb28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-a7d49072961b3cf57e915f74c66a6ce4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbdac",
  "name": "_ZN8firebase4auth17PhoneAuthProvider17VerifyPhoneNumberERKNS0_16PhoneAuthOptionsEPNS1_8ListenerE",
  "size": 1252,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3ea23519567d969dffa0b3c8bab81c819335f2d93638fb03741c37aa5513bc44",
  "source_text_sha256": "3ea23519567d969dffa0b3c8bab81c819335f2d93638fb03741c37aa5513bc44",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbdac",
        "00bdc28f"
      ]
    ],
    "bytes_sha256": "26021f5e3454b6f050f8b85f7a9d29c20616d5beedfb837fa8ba1911ab91e516",
    "instruction_count": 313,
    "instruction_bytes": 1252,
    "body_bytes": 1252,
    "indirect": 24,
    "unresolved": 24
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00589a64](../00589/00589a64.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c570](../00c5c/00c5c570.md)
- [00c5c5a0](../00c5c/00c5c5a0.md)
- [00c5c5b0](../00c5c/00c5c5b0.md)
- [00c5c8f0](../00c5c/00c5c8f0.md)

## 関連文字列（未確認候補）

~~~text
"VerifyPhoneNumber: Android failed to verify the given phone number"
"VerifyPhoneNumber: builder failed to create PhoneAuthOptions"
"VerifyPhoneNumber: couldn't convert timeout to java.lang.Long."
"VerifyPhoneNumber: unable set PhoneAuthOptions activity."
"VerifyPhoneNumber: unable set PhoneAuthOptions listeners."
"VerifyPhoneNumber: unable set PhoneAuthOptions phone number."
"VerifyPhoneNumber: unable set PhoneAuthOptions timeout."
"VerifyPhoneNumber: unable to construct PhoneAuthOptions builder."
"VerifyPhoneNumber: unable to verify with empty phone number"
"listener != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6845 bytes

~~~c

void _ZN8firebase4auth17PhoneAuthProvider17VerifyPhoneNumberERKNS0_16PhoneAuthOptionsEPNS1_8ListenerE
               (undefined8 *param_1,long param_2,long *param_3)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  ulong uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  long lVar8;
  byte local_70 [16];
  void *local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  if (param_3 == (long *)0x0) {
    _ZN8firebase9LogAssertEPKcz("listener != nullptr");
  }
  else {
    uVar4 = (ulong)(*(byte *)(param_2 + 8) >> 1);
    if ((*(byte *)(param_2 + 8) & 1) != 0) {
      uVar4 = *(ulong *)(param_2 + 0x10);
    }
    if (uVar4 == 0) {
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                (local_70,"VerifyPhoneNumber: unable to verify with empty phone number");
      (**(code **)(*param_3 + 0x18))(param_3,local_70);
    }
    else {
      plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(**(undefined8 **)*param_1);
      uVar3 = FUN_00589a64(plVar2,DAT_01127eb8,DAT_01127ec8,
                           *(undefined8 *)(*(long *)*param_1 + 0x1f8));
      uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      if ((uVar4 & 1) == 0) {
        lVar8 = *(long *)(param_2 + 0x28);
        if (lVar8 == 0) {
          lVar8 = *(long *)**(undefined8 **)*param_1;
        }
        uVar5 = FUN_00497ba4(plVar2,uVar3,DAT_01127ee0,lVar8);
        uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
        if ((uVar4 & 1) == 0) {
          (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
          uVar5 = FUN_00497ba4(plVar2,uVar3,DAT_01127ee8,*(undefined8 *)param_3[1]);
          uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
          if ((uVar4 & 1) != 0) {
            (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
            _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                      (local_70,"VerifyPhoneNumber: unable set PhoneAuthOptions listeners.");
            (**(code **)(*param_3 + 0x18))(param_3,local_70);
            if ((local_70[0] & 1) != 0) {
              _ZdlPv(local_60);
            }
          }
          (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
          lVar8 = *(long *)(param_2 + 0x18);
          if ((*(byte *)(param_2 + 8) & 1) == 0) {
            lVar8 = param_2 + 9;
          }
          uVar5 = (**(code **)(*plVar2 + 0x538))(plVar2,lVar8);
          uVar6 = FUN_00497ba4(plVar2,uVar3,DAT_01127ef8,uVar5);
          uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
          (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
          if ((uVar4 & 1) == 0) {
            (**(code **)(*plVar2 + 0xb8))(plVar2,uVar6);
            uVar5 = _ZN8firebase4util10long_class8GetClassEv();
            uVar6 = _ZN8firebase4util10long_class11GetMethodIdENS1_6MethodE(0);
            uVar5 = FUN_00589a64(plVar2,uVar5,uVar6,*(undefined4 *)(param_2 + 0x20));
            uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
            if ((uVar4 & 1) == 0) {
              uVar6 = (**(code **)(*plVar2 + 0x488))(plVar2,DAT_01127e98,DAT_01127eb0);
              uVar7 = FUN_00497ba4(plVar2,uVar3,DAT_01127f00,uVar5,uVar6);
              uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
              (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
              (**(code **)(*plVar2 + 0xb8))(plVar2,uVar6);
              if ((uVar4 & 1) == 0) {
                (**(code **)(*plVar2 + 0xb8))(plVar2,uVar7);
                uVar5 = FUN_00497ba4(plVar2,uVar3,DAT_01127ed0);
                uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
                (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
                if ((uVar4 & 1) == 0) {
                  _ZN7_JNIEnv20CallStaticVoidMethodEP7_jclassP10_jmethodIDz
                            (plVar2,DAT_01127f10,DAT_01127f30,uVar5);
                  uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
                  if ((uVar4 & 1) != 0) {
                    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                              (local_70,
                               "VerifyPhoneNumber: Android failed to verify the given phone number")
                    ;
                    (**(code **)(*param_3 + 0x18))(param_3,local_70);
                    if ((local_70[0] & 1) != 0) {
                      _ZdlPv(local_60);
                    }
                  }
                  (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
                  goto LAB_00bdc1ec;
                }
                _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                          (local_70,"VerifyPhoneNumber: builder failed to create PhoneAuthOptions");
                (**(code **)(*param_3 + 0x18))(param_3,local_70);
              }
              else {
                (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
                _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                          (local_70,"VerifyPhoneNumber: unable set PhoneAuthOptions timeout.");
                (**(code **)(*param_3 + 0x18))(param_3,local_70);
              }
            }
            else {
              _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                        (local_70,"VerifyPhoneNumber: couldn\'t convert timeout to java.lang.Long.")
              ;
              (**(code **)(*param_3 + 0x18))(param_3,local_70);
            }
          }
          else {
            (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
            _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                      (local_70,"VerifyPhoneNumber: unable set PhoneAuthOptions phone number.");
            (**(code **)(*param_3 + 0x18))(param_3,local_70);
          }
        }
        else {
          (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
          _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                    (local_70,"VerifyPhoneNumber: unable set PhoneAuthOptions activity.");
          (**(code **)(*param_3 + 0x18))(param_3,local_70);
        }
      }
      else {
        _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                  (local_70,"VerifyPhoneNumber: unable to construct PhoneAuthOptions builder.");
        (**(code **)(*param_3 + 0x18))(param_3,local_70);
      }
    }
    if ((local_70[0] & 1) != 0) {
      _ZdlPv(local_60);
    }
  }
LAB_00bdc1ec:
  if (*(long *)(lVar1 + 0x28) == local_58) {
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
<a id="insn-00bdbdac"></a> `00bdbdac` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bdbdb0"></a> `00bdbdb0` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbdb4"></a> `00bdbdb4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdbdb8"></a> `00bdbdb8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdbdbc"></a> `00bdbdbc` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdbdc0"></a> `00bdbdc0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdbdc4"></a> `00bdbdc4` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bdbdc8"></a> `00bdbdc8` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdbdcc"></a> `00bdbdcc` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bdbdd0"></a> `00bdbdd0` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbdd4"></a> `00bdbdd4` | `c2 04 00 b4` | cbz x2,0x00bdbe6c | `CONDITIONAL_JUMP`
<a id="insn-00bdbdd8"></a> `00bdbdd8` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-00bdbddc"></a> `00bdbddc` | `08 8f 40 38` | ldrb w8,[x24, #0x8]! | `FALL_THROUGH`
<a id="insn-00bdbde0"></a> `00bdbde0` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bdbde4"></a> `00bdbde4` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bdbde8"></a> `00bdbde8` | `09 07 40 f9` | ldr x9,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bdbdec"></a> `00bdbdec` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbdf0"></a> `00bdbdf0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbdf4"></a> `00bdbdf4` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bdbdf8"></a> `00bdbdf8` | `28 04 00 b4` | cbz x8,0x00bdbe7c | `CONDITIONAL_JUMP`
<a id="insn-00bdbdfc"></a> `00bdbdfc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdbe00"></a> `00bdbe00` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdbe04"></a> `00bdbe04` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bdbe08"></a> `00bdbe08` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bdbe0c"></a> `00bdbe0c` | `69 01 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe10"></a> `00bdbe10` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdbe14"></a> `00bdbe14` | `69 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdbe18"></a> `00bdbe18` | `21 5d 47 f9` | ldr x1,[x9, #0xeb8] | `FALL_THROUGH`
<a id="insn-00bdbe1c"></a> `00bdbe1c` | `69 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdbe20"></a> `00bdbe20` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bdbe24"></a> `00bdbe24` | `22 65 47 f9` | ldr x2,[x9, #0xec8] | `FALL_THROUGH`
<a id="insn-00bdbe28"></a> `00bdbe28` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdbe2c"></a> `00bdbe2c` | `03 fd 40 f9` | ldr x3,[x8, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bdbe30"></a> `00bdbe30` | `0d b7 e6 97` | bl 0x00589a64 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe34"></a> `00bdbe34` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdbe38"></a> `00bdbe38` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbe3c"></a> `00bdbe3c` | `15 01 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe40"></a> `00bdbe40` | `20 03 00 36` | tbz w0,#0x0,0x00bdbea4 | `CONDITIONAL_JUMP`
<a id="insn-00bdbe44"></a> `00bdbe44` | `01 b7 ff f0` | adrp x1,0x2be000 | `FALL_THROUGH`
<a id="insn-00bdbe48"></a> `00bdbe48` | `21 9c 26 91` | add x1,x1,#0x9a7 | `FALL_THROUGH`
<a id="insn-00bdbe4c"></a> `00bdbe4c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdbe50"></a> `00bdbe50` | `a8 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe54"></a> `00bdbe54` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdbe58"></a> `00bdbe58` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbe5c"></a> `00bdbe5c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdbe60"></a> `00bdbe60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbe64"></a> `00bdbe64` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbe68"></a> `00bdbe68` | `dd 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbe6c"></a> `00bdbe6c` | `20 b6 ff b0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bdbe70"></a> `00bdbe70` | `00 44 37 91` | add x0,x0,#0xdd1 | `FALL_THROUGH`
<a id="insn-00bdbe74"></a> `00bdbe74` | `2f 01 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe78"></a> `00bdbe78` | `dd 00 00 14` | b 0x00bdc1ec | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbe7c"></a> `00bdbe7c` | `01 b7 ff b0` | adrp x1,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bdbe80"></a> `00bdbe80` | `21 e8 06 91` | add x1,x1,#0x1ba | `FALL_THROUGH`
<a id="insn-00bdbe84"></a> `00bdbe84` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdbe88"></a> `00bdbe88` | `9a 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe8c"></a> `00bdbe8c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdbe90"></a> `00bdbe90` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbe94"></a> `00bdbe94` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdbe98"></a> `00bdbe98` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbe9c"></a> `00bdbe9c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbea0"></a> `00bdbea0` | `cf 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbea4"></a> `00bdbea4` | `c3 16 40 f9` | ldr x3,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bdbea8"></a> `00bdbea8` | `a3 00 00 b5` | cbnz x3,0x00bdbebc | `CONDITIONAL_JUMP`
<a id="insn-00bdbeac"></a> `00bdbeac` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdbeb0"></a> `00bdbeb0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bdbeb4"></a> `00bdbeb4` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bdbeb8"></a> `00bdbeb8` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bdbebc"></a> `00bdbebc` | `68 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdbec0"></a> `00bdbec0` | `02 71 47 f9` | ldr x2,[x8, #0xee0] | `FALL_THROUGH`
<a id="insn-00bdbec4"></a> `00bdbec4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbec8"></a> `00bdbec8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdbecc"></a> `00bdbecc` | `36 ef e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbed0"></a> `00bdbed0` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdbed4"></a> `00bdbed4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbed8"></a> `00bdbed8` | `ee 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbedc"></a> `00bdbedc` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbee0"></a> `00bdbee0` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdbee4"></a> `00bdbee4` | `c0 01 00 36` | tbz w0,#0x0,0x00bdbf1c | `CONDITIONAL_JUMP`
<a id="insn-00bdbee8"></a> `00bdbee8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbeec"></a> `00bdbeec` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdbef0"></a> `00bdbef0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbef4"></a> `00bdbef4` | `61 b6 ff f0` | adrp x1,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdbef8"></a> `00bdbef8` | `21 90 27 91` | add x1,x1,#0x9e4 | `FALL_THROUGH`
<a id="insn-00bdbefc"></a> `00bdbefc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdbf00"></a> `00bdbf00` | `7c 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf04"></a> `00bdbf04` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdbf08"></a> `00bdbf08` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbf0c"></a> `00bdbf0c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdbf10"></a> `00bdbf10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbf14"></a> `00bdbf14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbf18"></a> `00bdbf18` | `b1 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbf1c"></a> `00bdbf1c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbf20"></a> `00bdbf20` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdbf24"></a> `00bdbf24` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbf28"></a> `00bdbf28` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdbf2c"></a> `00bdbf2c` | `69 2a 00 90` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdbf30"></a> `00bdbf30` | `22 75 47 f9` | ldr x2,[x9, #0xee8] | `FALL_THROUGH`
<a id="insn-00bdbf34"></a> `00bdbf34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbf38"></a> `00bdbf38` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bdbf3c"></a> `00bdbf3c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdbf40"></a> `00bdbf40` | `19 ef e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf44"></a> `00bdbf44` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdbf48"></a> `00bdbf48` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbf4c"></a> `00bdbf4c` | `d1 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf50"></a> `00bdbf50` | `60 02 00 36` | tbz w0,#0x0,0x00bdbf9c | `CONDITIONAL_JUMP`
<a id="insn-00bdbf54"></a> `00bdbf54` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbf58"></a> `00bdbf58` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbf5c"></a> `00bdbf5c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdbf60"></a> `00bdbf60` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdbf64"></a> `00bdbf64` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbf68"></a> `00bdbf68` | `e1 b6 ff 90` | adrp x1,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bdbf6c"></a> `00bdbf6c` | `21 70 3a 91` | add x1,x1,#0xe9c | `FALL_THROUGH`
<a id="insn-00bdbf70"></a> `00bdbf70` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdbf74"></a> `00bdbf74` | `5f 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf78"></a> `00bdbf78` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdbf7c"></a> `00bdbf7c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbf80"></a> `00bdbf80` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdbf84"></a> `00bdbf84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbf88"></a> `00bdbf88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbf8c"></a> `00bdbf8c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bdbf90"></a> `00bdbf90` | `68 00 00 36` | tbz w8,#0x0,0x00bdbf9c | `CONDITIONAL_JUMP`
<a id="insn-00bdbf94"></a> `00bdbf94` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbf98"></a> `00bdbf98` | `92 f4 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf9c"></a> `00bdbf9c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbfa0"></a> `00bdbfa0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbfa4"></a> `00bdbfa4` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdbfa8"></a> `00bdbfa8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdbfac"></a> `00bdbfac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbfb0"></a> `00bdbfb0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbfb4"></a> `00bdbfb4` | `c9 22 40 39` | ldrb w9,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00bdbfb8"></a> `00bdbfb8` | `ca 0e 40 f9` | ldr x10,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bdbfbc"></a> `00bdbfbc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbfc0"></a> `00bdbfc0` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdbfc4"></a> `00bdbfc4` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbfc8"></a> `00bdbfc8` | `41 15 98 9a` | csinc x1,x10,x24,ne | `FALL_THROUGH`
<a id="insn-00bdbfcc"></a> `00bdbfcc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbfd0"></a> `00bdbfd0` | `68 2a 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdbfd4"></a> `00bdbfd4` | `02 7d 47 f9` | ldr x2,[x8, #0xef8] | `FALL_THROUGH`
<a id="insn-00bdbfd8"></a> `00bdbfd8` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdbfdc"></a> `00bdbfdc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbfe0"></a> `00bdbfe0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdbfe4"></a> `00bdbfe4` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bdbfe8"></a> `00bdbfe8` | `ef ee e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbfec"></a> `00bdbfec` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdbff0"></a> `00bdbff0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdbff4"></a> `00bdbff4` | `a7 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbff8"></a> `00bdbff8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbffc"></a> `00bdbffc` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-00bdc000"></a> `00bdc000` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc004"></a> `00bdc004` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdc008"></a> `00bdc008` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc00c"></a> `00bdc00c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc010"></a> `00bdc010` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc014"></a> `00bdc014` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc018"></a> `00bdc018` | `d9 01 00 36` | tbz w25,#0x0,0x00bdc050 | `CONDITIONAL_JUMP`
<a id="insn-00bdc01c"></a> `00bdc01c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc020"></a> `00bdc020` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc024"></a> `00bdc024` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc028"></a> `00bdc028` | `c1 b6 ff b0` | adrp x1,0x2b5000 | `FALL_THROUGH`
<a id="insn-00bdc02c"></a> `00bdc02c` | `21 74 31 91` | add x1,x1,#0xc5d | `FALL_THROUGH`
<a id="insn-00bdc030"></a> `00bdc030` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdc034"></a> `00bdc034` | `2f 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc038"></a> `00bdc038` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdc03c"></a> `00bdc03c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc040"></a> `00bdc040` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdc044"></a> `00bdc044` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc048"></a> `00bdc048` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc04c"></a> `00bdc04c` | `64 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc050"></a> `00bdc050` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc054"></a> `00bdc054` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdc058"></a> `00bdc058` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc05c"></a> `00bdc05c` | `55 01 02 94` | bl 0x00c5c5b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc060"></a> `00bdc060` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdc064"></a> `00bdc064` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdc068"></a> `00bdc068` | `4e 01 02 94` | bl 0x00c5c5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc06c"></a> `00bdc06c` | `c3 22 40 b9` | ldr w3,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc070"></a> `00bdc070` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bdc074"></a> `00bdc074` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc078"></a> `00bdc078` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdc07c"></a> `00bdc07c` | `7a b6 e6 97` | bl 0x00589a64 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc080"></a> `00bdc080` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdc084"></a> `00bdc084` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc088"></a> `00bdc088` | `82 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc08c"></a> `00bdc08c` | `60 01 00 36` | tbz w0,#0x0,0x00bdc0b8 | `CONDITIONAL_JUMP`
<a id="insn-00bdc090"></a> `00bdc090` | `81 b6 ff 90` | adrp x1,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bdc094"></a> `00bdc094` | `21 58 0e 91` | add x1,x1,#0x396 | `FALL_THROUGH`
<a id="insn-00bdc098"></a> `00bdc098` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdc09c"></a> `00bdc09c` | `15 02 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc0a0"></a> `00bdc0a0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdc0a4"></a> `00bdc0a4` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc0a8"></a> `00bdc0a8` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdc0ac"></a> `00bdc0ac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc0b0"></a> `00bdc0b0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc0b4"></a> `00bdc0b4` | `4a 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc0b8"></a> `00bdc0b8` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00bdc0bc"></a> `00bdc0bc` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc0c0"></a> `00bdc0c0` | `01 4d 47 f9` | ldr x1,[x8, #0xe98] | `FALL_THROUGH`
<a id="insn-00bdc0c4"></a> `00bdc0c4` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc0c8"></a> `00bdc0c8` | `02 59 47 f9` | ldr x2,[x8, #0xeb0] | `FALL_THROUGH`
<a id="insn-00bdc0cc"></a> `00bdc0cc` | `28 45 42 f9` | ldr x8,[x9, #0x488] | `FALL_THROUGH`
<a id="insn-00bdc0d0"></a> `00bdc0d0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc0d4"></a> `00bdc0d4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc0d8"></a> `00bdc0d8` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc0dc"></a> `00bdc0dc` | `02 81 47 f9` | ldr x2,[x8, #0xf00] | `FALL_THROUGH`
<a id="insn-00bdc0e0"></a> `00bdc0e0` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdc0e4"></a> `00bdc0e4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc0e8"></a> `00bdc0e8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc0ec"></a> `00bdc0ec` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdc0f0"></a> `00bdc0f0` | `e4 03 18 aa` | mov x4,x24 | `FALL_THROUGH`
<a id="insn-00bdc0f4"></a> `00bdc0f4` | `ac ee e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc0f8"></a> `00bdc0f8` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdc0fc"></a> `00bdc0fc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc100"></a> `00bdc100` | `64 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc104"></a> `00bdc104` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc108"></a> `00bdc108` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-00bdc10c"></a> `00bdc10c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc110"></a> `00bdc110` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdc114"></a> `00bdc114` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc118"></a> `00bdc118` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc11c"></a> `00bdc11c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc120"></a> `00bdc120` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc124"></a> `00bdc124` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdc128"></a> `00bdc128` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc12c"></a> `00bdc12c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc130"></a> `00bdc130` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc134"></a> `00bdc134` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc138"></a> `00bdc138` | `d9 01 00 36` | tbz w25,#0x0,0x00bdc170 | `CONDITIONAL_JUMP`
<a id="insn-00bdc13c"></a> `00bdc13c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc140"></a> `00bdc140` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc144"></a> `00bdc144` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc148"></a> `00bdc148` | `81 b6 ff b0` | adrp x1,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bdc14c"></a> `00bdc14c` | `21 1c 0f 91` | add x1,x1,#0x3c7 | `FALL_THROUGH`
<a id="insn-00bdc150"></a> `00bdc150` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdc154"></a> `00bdc154` | `e7 01 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc158"></a> `00bdc158` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdc15c"></a> `00bdc15c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc160"></a> `00bdc160` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdc164"></a> `00bdc164` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc168"></a> `00bdc168` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc16c"></a> `00bdc16c` | `1c 00 00 14` | b 0x00bdc1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc170"></a> `00bdc170` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc174"></a> `00bdc174` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdc178"></a> `00bdc178` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc17c"></a> `00bdc17c` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc180"></a> `00bdc180` | `02 69 47 f9` | ldr x2,[x8, #0xed0] | `FALL_THROUGH`
<a id="insn-00bdc184"></a> `00bdc184` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc188"></a> `00bdc188` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc18c"></a> `00bdc18c` | `86 ee e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc190"></a> `00bdc190` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdc194"></a> `00bdc194` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc198"></a> `00bdc198` | `3e 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc19c"></a> `00bdc19c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc1a0"></a> `00bdc1a0` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bdc1a4"></a> `00bdc1a4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc1a8"></a> `00bdc1a8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdc1ac"></a> `00bdc1ac` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc1b0"></a> `00bdc1b0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc1b4"></a> `00bdc1b4` | `37 03 00 36` | tbz w23,#0x0,0x00bdc218 | `CONDITIONAL_JUMP`
<a id="insn-00bdc1b8"></a> `00bdc1b8` | `41 b6 ff b0` | adrp x1,0x2a5000 | `FALL_THROUGH`
<a id="insn-00bdc1bc"></a> `00bdc1bc` | `21 7c 01 91` | add x1,x1,#0x5f | `FALL_THROUGH`
<a id="insn-00bdc1c0"></a> `00bdc1c0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdc1c4"></a> `00bdc1c4` | `cb 01 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc1c8"></a> `00bdc1c8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdc1cc"></a> `00bdc1cc` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc1d0"></a> `00bdc1d0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdc1d4"></a> `00bdc1d4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc1d8"></a> `00bdc1d8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc1dc"></a> `00bdc1dc` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bdc1e0"></a> `00bdc1e0` | `68 00 00 36` | tbz w8,#0x0,0x00bdc1ec | `CONDITIONAL_JUMP`
<a id="insn-00bdc1e4"></a> `00bdc1e4` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc1e8"></a> `00bdc1e8` | `fe f3 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc1ec"></a> `00bdc1ec` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bdc1f0"></a> `00bdc1f0` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc1f4"></a> `00bdc1f4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bdc1f8"></a> `00bdc1f8` | `a1 04 00 54` | b.ne 0x00bdc28c | `CONDITIONAL_JUMP`
<a id="insn-00bdc1fc"></a> `00bdc1fc` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdc200"></a> `00bdc200` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdc204"></a> `00bdc204` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdc208"></a> `00bdc208` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdc20c"></a> `00bdc20c` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc210"></a> `00bdc210` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bdc214"></a> `00bdc214` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdc218"></a> `00bdc218` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc21c"></a> `00bdc21c` | `49 2a 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdc220"></a> `00bdc220` | `01 89 47 f9` | ldr x1,[x8, #0xf10] | `FALL_THROUGH`
<a id="insn-00bdc224"></a> `00bdc224` | `22 99 47 f9` | ldr x2,[x9, #0xf30] | `FALL_THROUGH`
<a id="insn-00bdc228"></a> `00bdc228` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc22c"></a> `00bdc22c` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdc230"></a> `00bdc230` | `d0 00 02 94` | bl 0x00c5c570 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc234"></a> `00bdc234` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc238"></a> `00bdc238` | `16 00 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc23c"></a> `00bdc23c` | `c0 01 00 36` | tbz w0,#0x0,0x00bdc274 | `CONDITIONAL_JUMP`
<a id="insn-00bdc240"></a> `00bdc240` | `01 b6 ff f0` | adrp x1,0x29f000 | `FALL_THROUGH`
<a id="insn-00bdc244"></a> `00bdc244` | `21 e0 32 91` | add x1,x1,#0xcb8 | `FALL_THROUGH`
<a id="insn-00bdc248"></a> `00bdc248` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bdc24c"></a> `00bdc24c` | `a9 01 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc250"></a> `00bdc250` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdc254"></a> `00bdc254` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bdc258"></a> `00bdc258` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdc25c"></a> `00bdc25c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc260"></a> `00bdc260` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc264"></a> `00bdc264` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bdc268"></a> `00bdc268` | `68 00 00 36` | tbz w8,#0x0,0x00bdc274 | `CONDITIONAL_JUMP`
<a id="insn-00bdc26c"></a> `00bdc26c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc270"></a> `00bdc270` | `dc f3 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc274"></a> `00bdc274` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdc278"></a> `00bdc278` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdc27c"></a> `00bdc27c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdc280"></a> `00bdc280` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdc284"></a> `00bdc284` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc288"></a> `00bdc288` | `d9 ff ff 17` | b 0x00bdc1ec | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc28c"></a> `00bdc28c` | `e1 f3 01 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbdac`](#insn-00bdbdac) 範囲 `[['00bdbdac', '00bdbdd7']]`
  - `CONDITIONAL_JUMP` [`00bdbdd4`](#insn-00bdbdd4) → [`00bdbe6c`](#insn-00bdbe6c)
  - `FALL_THROUGH` [`00bdbdd4`](#insn-00bdbdd4) → [`00bdbdd8`](#insn-00bdbdd8)
- ブロック [`00bdbdd8`](#insn-00bdbdd8) 範囲 `[['00bdbdd8', '00bdbdfb']]`
  - `CONDITIONAL_JUMP` [`00bdbdf8`](#insn-00bdbdf8) → [`00bdbe7c`](#insn-00bdbe7c)
  - `FALL_THROUGH` [`00bdbdf8`](#insn-00bdbdf8) → [`00bdbdfc`](#insn-00bdbdfc)
- ブロック [`00bdbdfc`](#insn-00bdbdfc) 範囲 `[['00bdbdfc', '00bdbe43']]`
  - `CONDITIONAL_JUMP` [`00bdbe40`](#insn-00bdbe40) → [`00bdbea4`](#insn-00bdbea4)
  - `FALL_THROUGH` [`00bdbe40`](#insn-00bdbe40) → [`00bdbe44`](#insn-00bdbe44)
- ブロック [`00bdbe44`](#insn-00bdbe44) 範囲 `[['00bdbe44', '00bdbe6b']]`
  - `UNCONDITIONAL_JUMP` [`00bdbe68`](#insn-00bdbe68) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdbe6c`](#insn-00bdbe6c) 範囲 `[['00bdbe6c', '00bdbe7b']]`
  - `UNCONDITIONAL_JUMP` [`00bdbe78`](#insn-00bdbe78) → [`00bdc1ec`](#insn-00bdc1ec)
- ブロック [`00bdbe7c`](#insn-00bdbe7c) 範囲 `[['00bdbe7c', '00bdbea3']]`
  - `UNCONDITIONAL_JUMP` [`00bdbea0`](#insn-00bdbea0) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdbea4`](#insn-00bdbea4) 範囲 `[['00bdbea4', '00bdbeab']]`
  - `CONDITIONAL_JUMP` [`00bdbea8`](#insn-00bdbea8) → [`00bdbebc`](#insn-00bdbebc)
  - `FALL_THROUGH` [`00bdbea8`](#insn-00bdbea8) → [`00bdbeac`](#insn-00bdbeac)
- ブロック [`00bdbeac`](#insn-00bdbeac) 範囲 `[['00bdbeac', '00bdbebb']]`
  - `FALL_THROUGH` [`00bdbeb8`](#insn-00bdbeb8) → [`00bdbebc`](#insn-00bdbebc)
- ブロック [`00bdbebc`](#insn-00bdbebc) 範囲 `[['00bdbebc', '00bdbee7']]`
  - `CONDITIONAL_JUMP` [`00bdbee4`](#insn-00bdbee4) → [`00bdbf1c`](#insn-00bdbf1c)
  - `FALL_THROUGH` [`00bdbee4`](#insn-00bdbee4) → [`00bdbee8`](#insn-00bdbee8)
- ブロック [`00bdbee8`](#insn-00bdbee8) 範囲 `[['00bdbee8', '00bdbf1b']]`
  - `UNCONDITIONAL_JUMP` [`00bdbf18`](#insn-00bdbf18) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdbf1c`](#insn-00bdbf1c) 範囲 `[['00bdbf1c', '00bdbf53']]`
  - `CONDITIONAL_JUMP` [`00bdbf50`](#insn-00bdbf50) → [`00bdbf9c`](#insn-00bdbf9c)
  - `FALL_THROUGH` [`00bdbf50`](#insn-00bdbf50) → [`00bdbf54`](#insn-00bdbf54)
- ブロック [`00bdbf54`](#insn-00bdbf54) 範囲 `[['00bdbf54', '00bdbf93']]`
  - `CONDITIONAL_JUMP` [`00bdbf90`](#insn-00bdbf90) → [`00bdbf9c`](#insn-00bdbf9c)
  - `FALL_THROUGH` [`00bdbf90`](#insn-00bdbf90) → [`00bdbf94`](#insn-00bdbf94)
- ブロック [`00bdbf94`](#insn-00bdbf94) 範囲 `[['00bdbf94', '00bdbf9b']]`
  - `FALL_THROUGH` [`00bdbf98`](#insn-00bdbf98) → [`00bdbf9c`](#insn-00bdbf9c)
- ブロック [`00bdbf9c`](#insn-00bdbf9c) 範囲 `[['00bdbf9c', '00bdc01b']]`
  - `CONDITIONAL_JUMP` [`00bdc018`](#insn-00bdc018) → [`00bdc050`](#insn-00bdc050)
  - `FALL_THROUGH` [`00bdc018`](#insn-00bdc018) → [`00bdc01c`](#insn-00bdc01c)
- ブロック [`00bdc01c`](#insn-00bdc01c) 範囲 `[['00bdc01c', '00bdc04f']]`
  - `UNCONDITIONAL_JUMP` [`00bdc04c`](#insn-00bdc04c) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdc050`](#insn-00bdc050) 範囲 `[['00bdc050', '00bdc08f']]`
  - `CONDITIONAL_JUMP` [`00bdc08c`](#insn-00bdc08c) → [`00bdc0b8`](#insn-00bdc0b8)
  - `FALL_THROUGH` [`00bdc08c`](#insn-00bdc08c) → [`00bdc090`](#insn-00bdc090)
- ブロック [`00bdc090`](#insn-00bdc090) 範囲 `[['00bdc090', '00bdc0b7']]`
  - `UNCONDITIONAL_JUMP` [`00bdc0b4`](#insn-00bdc0b4) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdc0b8`](#insn-00bdc0b8) 範囲 `[['00bdc0b8', '00bdc13b']]`
  - `CONDITIONAL_JUMP` [`00bdc138`](#insn-00bdc138) → [`00bdc170`](#insn-00bdc170)
  - `FALL_THROUGH` [`00bdc138`](#insn-00bdc138) → [`00bdc13c`](#insn-00bdc13c)
- ブロック [`00bdc13c`](#insn-00bdc13c) 範囲 `[['00bdc13c', '00bdc16f']]`
  - `UNCONDITIONAL_JUMP` [`00bdc16c`](#insn-00bdc16c) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdc170`](#insn-00bdc170) 範囲 `[['00bdc170', '00bdc1b7']]`
  - `CONDITIONAL_JUMP` [`00bdc1b4`](#insn-00bdc1b4) → [`00bdc218`](#insn-00bdc218)
  - `FALL_THROUGH` [`00bdc1b4`](#insn-00bdc1b4) → [`00bdc1b8`](#insn-00bdc1b8)
- ブロック [`00bdc1b8`](#insn-00bdc1b8) 範囲 `[['00bdc1b8', '00bdc1db']]`
  - `FALL_THROUGH` [`00bdc1d8`](#insn-00bdc1d8) → [`00bdc1dc`](#insn-00bdc1dc)
- ブロック [`00bdc1dc`](#insn-00bdc1dc) 範囲 `[['00bdc1dc', '00bdc1e3']]`
  - `CONDITIONAL_JUMP` [`00bdc1e0`](#insn-00bdc1e0) → [`00bdc1ec`](#insn-00bdc1ec)
  - `FALL_THROUGH` [`00bdc1e0`](#insn-00bdc1e0) → [`00bdc1e4`](#insn-00bdc1e4)
- ブロック [`00bdc1e4`](#insn-00bdc1e4) 範囲 `[['00bdc1e4', '00bdc1eb']]`
  - `FALL_THROUGH` [`00bdc1e8`](#insn-00bdc1e8) → [`00bdc1ec`](#insn-00bdc1ec)
- ブロック [`00bdc1ec`](#insn-00bdc1ec) 範囲 `[['00bdc1ec', '00bdc1fb']]`
  - `CONDITIONAL_JUMP` [`00bdc1f8`](#insn-00bdc1f8) → [`00bdc28c`](#insn-00bdc28c)
  - `FALL_THROUGH` [`00bdc1f8`](#insn-00bdc1f8) → [`00bdc1fc`](#insn-00bdc1fc)
- ブロック [`00bdc1fc`](#insn-00bdc1fc) 範囲 `[['00bdc1fc', '00bdc217']]`
- ブロック [`00bdc218`](#insn-00bdc218) 範囲 `[['00bdc218', '00bdc23f']]`
  - `CONDITIONAL_JUMP` [`00bdc23c`](#insn-00bdc23c) → [`00bdc274`](#insn-00bdc274)
  - `FALL_THROUGH` [`00bdc23c`](#insn-00bdc23c) → [`00bdc240`](#insn-00bdc240)
- ブロック [`00bdc240`](#insn-00bdc240) 範囲 `[['00bdc240', '00bdc26b']]`
  - `CONDITIONAL_JUMP` [`00bdc268`](#insn-00bdc268) → [`00bdc274`](#insn-00bdc274)
  - `FALL_THROUGH` [`00bdc268`](#insn-00bdc268) → [`00bdc26c`](#insn-00bdc26c)
- ブロック [`00bdc26c`](#insn-00bdc26c) 範囲 `[['00bdc26c', '00bdc273']]`
  - `FALL_THROUGH` [`00bdc270`](#insn-00bdc270) → [`00bdc274`](#insn-00bdc274)
- ブロック [`00bdc274`](#insn-00bdc274) 範囲 `[['00bdc274', '00bdc28b']]`
  - `UNCONDITIONAL_JUMP` [`00bdc288`](#insn-00bdc288) → [`00bdc1ec`](#insn-00bdc1ec)
- ブロック [`00bdc28c`](#insn-00bdc28c) 範囲 `[['00bdc28c', '00bdc28f']]`

## 命令位置別の参照

- [`00bdbdb0`](#insn-00bdbdb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdb4`](#insn-00bdbdb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdb8`](#insn-00bdbdb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdbc`](#insn-00bdbdbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdc0`](#insn-00bdbdc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdd0`](#insn-00bdbdd0) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdd4`](#insn-00bdbdd4) → [`00bdbe6c`](#insn-00bdbe6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbdf8`](#insn-00bdbdf8) → [`00bdbe7c`](#insn-00bdbe7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe0c`](#insn-00bdbe0c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe18`](#insn-00bdbe18) → `01127eb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbe24`](#insn-00bdbe24) → `01127ec8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbe30`](#insn-00bdbe30) → [`00589a64`](../00589/00589a64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589a64` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe3c`](#insn-00bdbe3c) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe40`](#insn-00bdbe40) → [`00bdbea4`](#insn-00bdbea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe48`](#insn-00bdbe48) → `002be9a7`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbe50`](#insn-00bdbe50) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe68`](#insn-00bdbe68) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe70`](#insn-00bdbe70) → `002a0dd1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbe74`](#insn-00bdbe74) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe78`](#insn-00bdbe78) → [`00bdc1ec`](#insn-00bdc1ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe80`](#insn-00bdbe80) → `002bc1ba`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbe88`](#insn-00bdbe88) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbea0`](#insn-00bdbea0) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbea8`](#insn-00bdbea8) → [`00bdbebc`](#insn-00bdbebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbec0`](#insn-00bdbec0) → `01127ee0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbecc`](#insn-00bdbecc) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdbed8`](#insn-00bdbed8) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdbee4`](#insn-00bdbee4) → [`00bdbf1c`](#insn-00bdbf1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbef8`](#insn-00bdbef8) → `002aa9e4`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbf00`](#insn-00bdbf00) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf18`](#insn-00bdbf18) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf30`](#insn-00bdbf30) → `01127ee8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbf40`](#insn-00bdbf40) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf4c`](#insn-00bdbf4c) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf50`](#insn-00bdbf50) → [`00bdbf9c`](#insn-00bdbf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf6c`](#insn-00bdbf6c) → `002b7e9c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbf74`](#insn-00bdbf74) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf8c`](#insn-00bdbf8c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf90`](#insn-00bdbf90) → [`00bdbf9c`](#insn-00bdbf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf94`](#insn-00bdbf94) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf98`](#insn-00bdbf98) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbfd4`](#insn-00bdbfd4) → `01127ef8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbfe8`](#insn-00bdbfe8) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdbff4`](#insn-00bdbff4) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc018`](#insn-00bdc018) → [`00bdc050`](#insn-00bdc050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc02c`](#insn-00bdc02c) → `002b5c5d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc034`](#insn-00bdc034) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc04c`](#insn-00bdc04c) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc05c`](#insn-00bdc05c) → [`00c5c5b0`](../00c5c/00c5c5b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c5b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc068`](#insn-00bdc068) → [`00c5c5a0`](../00c5c/00c5c5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc07c`](#insn-00bdc07c) → [`00589a64`](../00589/00589a64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589a64` · 推定シンボル `None` · 推定型 `None`
- [`00bdc088`](#insn-00bdc088) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc08c`](#insn-00bdc08c) → [`00bdc0b8`](#insn-00bdc0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc094`](#insn-00bdc094) → `002ac396`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc09c`](#insn-00bdc09c) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc0b4`](#insn-00bdc0b4) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc0c0`](#insn-00bdc0c0) → `01127e98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc0c8`](#insn-00bdc0c8) → `01127eb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc0dc`](#insn-00bdc0dc) → `01127f00`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc0f4`](#insn-00bdc0f4) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdc100`](#insn-00bdc100) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc138`](#insn-00bdc138) → [`00bdc170`](#insn-00bdc170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc14c`](#insn-00bdc14c) → `002ad3c7`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc154`](#insn-00bdc154) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc16c`](#insn-00bdc16c) → [`00bdc1dc`](#insn-00bdc1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc180`](#insn-00bdc180) → `01127ed0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc18c`](#insn-00bdc18c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdc198`](#insn-00bdc198) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1b4`](#insn-00bdc1b4) → [`00bdc218`](#insn-00bdc218) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1bc`](#insn-00bdc1bc) → `002a505f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc1c4`](#insn-00bdc1c4) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1dc`](#insn-00bdc1dc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1e0`](#insn-00bdc1e0) → [`00bdc1ec`](#insn-00bdc1ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1e4`](#insn-00bdc1e4) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1e8`](#insn-00bdc1e8) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1f0`](#insn-00bdc1f0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1f8`](#insn-00bdc1f8) → [`00bdc28c`](#insn-00bdc28c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc1fc`](#insn-00bdc1fc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc200`](#insn-00bdc200) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc204`](#insn-00bdc204) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc208`](#insn-00bdc208) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc20c`](#insn-00bdc20c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc220`](#insn-00bdc220) → `01127f10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc224`](#insn-00bdc224) → `01127f30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc230`](#insn-00bdc230) → [`00c5c570`](../00c5c/00c5c570.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c570` · 推定シンボル `None` · 推定型 `None`
- [`00bdc238`](#insn-00bdc238) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdc23c`](#insn-00bdc23c) → [`00bdc274`](#insn-00bdc274) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc244`](#insn-00bdc244) → `0029fcb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc24c`](#insn-00bdc24c) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc264`](#insn-00bdc264) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc268`](#insn-00bdc268) → [`00bdc274`](#insn-00bdc274) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc26c`](#insn-00bdc26c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc270`](#insn-00bdc270) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc288`](#insn-00bdc288) → [`00bdc1ec`](#insn-00bdc1ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc28c`](#insn-00bdc28c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbdb0`](#insn-00bdbdb0)

~~~json
{
  "source": "00bdbdb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdb4`](#insn-00bdbdb4)

~~~json
{
  "source": "00bdbdb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdb8`](#insn-00bdbdb8)

~~~json
{
  "source": "00bdbdb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdbc`](#insn-00bdbdbc)

~~~json
{
  "source": "00bdbdbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdc0`](#insn-00bdbdc0)

~~~json
{
  "source": "00bdbdc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdd0`](#insn-00bdbdd0)

~~~json
{
  "source": "00bdbdd0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdd4`](#insn-00bdbdd4)

~~~json
{
  "source": "00bdbdd4",
  "target": "00bdbe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbdf8`](#insn-00bdbdf8)

~~~json
{
  "source": "00bdbdf8",
  "target": "00bdbe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe0c`](#insn-00bdbe0c)

~~~json
{
  "source": "00bdbe0c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe18`](#insn-00bdbe18)

~~~json
{
  "source": "00bdbe18",
  "target": "01127eb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127eb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbe24`](#insn-00bdbe24)

~~~json
{
  "source": "00bdbe24",
  "target": "01127ec8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ec8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbe30`](#insn-00bdbe30)

~~~json
{
  "source": "00bdbe30",
  "target": "00589a64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe3c`](#insn-00bdbe3c)

~~~json
{
  "source": "00bdbe3c",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe40`](#insn-00bdbe40)

~~~json
{
  "source": "00bdbe40",
  "target": "00bdbea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe48`](#insn-00bdbe48)

~~~json
{
  "source": "00bdbe48",
  "target": "002be9a7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be9a7",
  "offset": 0,
  "size": 65,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520746f20636f6e",
  "capture_start": "002be9a7",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbe50`](#insn-00bdbe50)

~~~json
{
  "source": "00bdbe50",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe68`](#insn-00bdbe68)

~~~json
{
  "source": "00bdbe68",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe70`](#insn-00bdbe70)

~~~json
{
  "source": "00bdbe70",
  "target": "002a0dd1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0dd1",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6c697374656e657220213d206e756c6c70747200",
  "capture_start": "002a0dd1",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdbe74`](#insn-00bdbe74)

~~~json
{
  "source": "00bdbe74",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe78`](#insn-00bdbe78)

~~~json
{
  "source": "00bdbe78",
  "target": "00bdc1ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe80`](#insn-00bdbe80)

~~~json
{
  "source": "00bdbe80",
  "target": "002bc1ba",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bc1ba",
  "offset": 0,
  "size": 60,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520746f20766572",
  "capture_start": "002bc1ba",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbe88`](#insn-00bdbe88)

~~~json
{
  "source": "00bdbe88",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbea0`](#insn-00bdbea0)

~~~json
{
  "source": "00bdbea0",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbea8`](#insn-00bdbea8)

~~~json
{
  "source": "00bdbea8",
  "target": "00bdbebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbec0`](#insn-00bdbec0)

~~~json
{
  "source": "00bdbec0",
  "target": "01127ee0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ee0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbecc`](#insn-00bdbecc)

~~~json
{
  "source": "00bdbecc",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbed8`](#insn-00bdbed8)

~~~json
{
  "source": "00bdbed8",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbee4`](#insn-00bdbee4)

~~~json
{
  "source": "00bdbee4",
  "target": "00bdbf1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbef8`](#insn-00bdbef8)

~~~json
{
  "source": "00bdbef8",
  "target": "002aa9e4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa9e4",
  "offset": 0,
  "size": 57,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520736574205068",
  "capture_start": "002aa9e4",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbf00`](#insn-00bdbf00)

~~~json
{
  "source": "00bdbf00",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbf18`](#insn-00bdbf18)

~~~json
{
  "source": "00bdbf18",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf30`](#insn-00bdbf30)

~~~json
{
  "source": "00bdbf30",
  "target": "01127ee8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ee8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbf40`](#insn-00bdbf40)

~~~json
{
  "source": "00bdbf40",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbf4c`](#insn-00bdbf4c)

~~~json
{
  "source": "00bdbf4c",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbf50`](#insn-00bdbf50)

~~~json
{
  "source": "00bdbf50",
  "target": "00bdbf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf6c`](#insn-00bdbf6c)

~~~json
{
  "source": "00bdbf6c",
  "target": "002b7e9c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7e9c",
  "offset": 0,
  "size": 58,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520736574205068",
  "capture_start": "002b7e9c",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbf74`](#insn-00bdbf74)

~~~json
{
  "source": "00bdbf74",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbf8c`](#insn-00bdbf8c)

~~~json
{
  "source": "00bdbf8c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf90`](#insn-00bdbf90)

~~~json
{
  "source": "00bdbf90",
  "target": "00bdbf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf94`](#insn-00bdbf94)

~~~json
{
  "source": "00bdbf94",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf98`](#insn-00bdbf98)

~~~json
{
  "source": "00bdbf98",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbfd4`](#insn-00bdbfd4)

~~~json
{
  "source": "00bdbfd4",
  "target": "01127ef8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ef8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbfe8`](#insn-00bdbfe8)

~~~json
{
  "source": "00bdbfe8",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbff4`](#insn-00bdbff4)

~~~json
{
  "source": "00bdbff4",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc018`](#insn-00bdc018)

~~~json
{
  "source": "00bdc018",
  "target": "00bdc050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc02c`](#insn-00bdc02c)

~~~json
{
  "source": "00bdc02c",
  "target": "002b5c5d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5c5d",
  "offset": 0,
  "size": 61,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520736574205068",
  "capture_start": "002b5c5d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc034`](#insn-00bdc034)

~~~json
{
  "source": "00bdc034",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc04c`](#insn-00bdc04c)

~~~json
{
  "source": "00bdc04c",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc05c`](#insn-00bdc05c)

~~~json
{
  "source": "00bdc05c",
  "target": "00c5c5b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc068`](#insn-00bdc068)

~~~json
{
  "source": "00bdc068",
  "target": "00c5c5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc07c`](#insn-00bdc07c)

~~~json
{
  "source": "00bdc07c",
  "target": "00589a64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc088`](#insn-00bdc088)

~~~json
{
  "source": "00bdc088",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc08c`](#insn-00bdc08c)

~~~json
{
  "source": "00bdc08c",
  "target": "00bdc0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc094`](#insn-00bdc094)

~~~json
{
  "source": "00bdc094",
  "target": "002ac396",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ac396",
  "offset": 0,
  "size": 63,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20636f756c646e277420636f6e76",
  "capture_start": "002ac396",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc09c`](#insn-00bdc09c)

~~~json
{
  "source": "00bdc09c",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc0b4`](#insn-00bdc0b4)

~~~json
{
  "source": "00bdc0b4",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc0c0`](#insn-00bdc0c0)

~~~json
{
  "source": "00bdc0c0",
  "target": "01127e98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc0c8`](#insn-00bdc0c8)

~~~json
{
  "source": "00bdc0c8",
  "target": "01127eb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127eb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc0dc`](#insn-00bdc0dc)

~~~json
{
  "source": "00bdc0dc",
  "target": "01127f00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f00",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc0f4`](#insn-00bdc0f4)

~~~json
{
  "source": "00bdc0f4",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc100`](#insn-00bdc100)

~~~json
{
  "source": "00bdc100",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc138`](#insn-00bdc138)

~~~json
{
  "source": "00bdc138",
  "target": "00bdc170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc14c`](#insn-00bdc14c)

~~~json
{
  "source": "00bdc14c",
  "target": "002ad3c7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad3c7",
  "offset": 0,
  "size": 56,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20756e61626c6520736574205068",
  "capture_start": "002ad3c7",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc154`](#insn-00bdc154)

~~~json
{
  "source": "00bdc154",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc16c`](#insn-00bdc16c)

~~~json
{
  "source": "00bdc16c",
  "target": "00bdc1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc180`](#insn-00bdc180)

~~~json
{
  "source": "00bdc180",
  "target": "01127ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc18c`](#insn-00bdc18c)

~~~json
{
  "source": "00bdc18c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc198`](#insn-00bdc198)

~~~json
{
  "source": "00bdc198",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc1b4`](#insn-00bdc1b4)

~~~json
{
  "source": "00bdc1b4",
  "target": "00bdc218",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1bc`](#insn-00bdc1bc)

~~~json
{
  "source": "00bdc1bc",
  "target": "002a505f",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a505f",
  "offset": 0,
  "size": 61,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a206275696c646572206661696c65",
  "capture_start": "002a505f",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc1c4`](#insn-00bdc1c4)

~~~json
{
  "source": "00bdc1c4",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc1dc`](#insn-00bdc1dc)

~~~json
{
  "source": "00bdc1dc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1e0`](#insn-00bdc1e0)

~~~json
{
  "source": "00bdc1e0",
  "target": "00bdc1ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1e4`](#insn-00bdc1e4)

~~~json
{
  "source": "00bdc1e4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1e8`](#insn-00bdc1e8)

~~~json
{
  "source": "00bdc1e8",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc1f0`](#insn-00bdc1f0)

~~~json
{
  "source": "00bdc1f0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1f8`](#insn-00bdc1f8)

~~~json
{
  "source": "00bdc1f8",
  "target": "00bdc28c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc1fc`](#insn-00bdc1fc)

~~~json
{
  "source": "00bdc1fc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc200`](#insn-00bdc200)

~~~json
{
  "source": "00bdc200",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc204`](#insn-00bdc204)

~~~json
{
  "source": "00bdc204",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc208`](#insn-00bdc208)

~~~json
{
  "source": "00bdc208",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc20c`](#insn-00bdc20c)

~~~json
{
  "source": "00bdc20c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc220`](#insn-00bdc220)

~~~json
{
  "source": "00bdc220",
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
- 参照命令 [`00bdc224`](#insn-00bdc224)

~~~json
{
  "source": "00bdc224",
  "target": "01127f30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc230`](#insn-00bdc230)

~~~json
{
  "source": "00bdc230",
  "target": "00c5c570",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc238`](#insn-00bdc238)

~~~json
{
  "source": "00bdc238",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc23c`](#insn-00bdc23c)

~~~json
{
  "source": "00bdc23c",
  "target": "00bdc274",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc244`](#insn-00bdc244)

~~~json
{
  "source": "00bdc244",
  "target": "0029fcb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0029fcb8",
  "offset": 0,
  "size": 67,
  "datatype": "string",
  "bytes": "56657269667950686f6e654e756d6265723a20416e64726f6964206661696c65",
  "capture_start": "0029fcb8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc24c`](#insn-00bdc24c)

~~~json
{
  "source": "00bdc24c",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc264`](#insn-00bdc264)

~~~json
{
  "source": "00bdc264",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc268`](#insn-00bdc268)

~~~json
{
  "source": "00bdc268",
  "target": "00bdc274",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc26c`](#insn-00bdc26c)

~~~json
{
  "source": "00bdc26c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc270`](#insn-00bdc270)

~~~json
{
  "source": "00bdc270",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc288`](#insn-00bdc288)

~~~json
{
  "source": "00bdc288",
  "target": "00bdc1ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc28c`](#insn-00bdc28c)

~~~json
{
  "source": "00bdc28c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
