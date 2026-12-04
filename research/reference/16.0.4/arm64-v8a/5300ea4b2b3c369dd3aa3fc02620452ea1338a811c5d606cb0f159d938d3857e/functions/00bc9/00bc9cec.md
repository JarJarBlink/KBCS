# 00bc9cec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc9a68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-72220c782542ddeea097e398ed40d78c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc9cec",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal6GetAllEv",
  "size": 1784,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "02fc50f787aab7befe5cf8f68cab797bb87421ff38ab5fcfb43bdee902081681",
  "source_text_sha256": "02fc50f787aab7befe5cf8f68cab797bb87421ff38ab5fcfb43bdee902081681",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc9cec",
        "00bca3ab"
      ],
      [
        "00bca434",
        "00bca443"
      ],
      [
        "00bca454",
        "00bca467"
      ],
      [
        "00bca474",
        "00bca487"
      ]
    ],
    "bytes_sha256": "e0e5429e49b9b088c4b8d99b336d33fbbd1305fa580eef7d668d95b4b67ab695",
    "instruction_count": 446,
    "instruction_bytes": 1784,
    "body_bytes": 1784,
    "indirect": 23,
    "unresolved": 23
  }
}
~~~

## 呼び出し元

- [00c5eb20](../00c5e/00c5eb20.md)

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00497db8](../00497/00497db8.md)
- [0058f90c](../0058f/0058f90c.md)
- [00880410](../00880/00880410.md)
- [00c5527c](../00c55/00c5527c.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59330](../00c59/00c59330.md)
- [00c5bb60](../00c5b/00c5bb60.md)
- [00c5bc20](../00c5b/00c5bc20.md)
- [00c5bfd0](../00c5b/00c5bfd0.md)
- [00c5c250](../00c5c/00c5c250.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c2b0](../00c5c/00c5c2b0.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c3c0](../00c5c/00c5c3c0.md)
- [00c5c560](../00c5c/00c5c560.md)
- [00c5c6c0](../00c5c/00c5c6c0.md)
- [00c5c7a0](../00c5c/00c5c7a0.md)
- [00c5c830](../00c5c/00c5c830.md)
- [00c5c890](../00c5c/00c5c890.md)
- [00c5c8b0](../00c5c/00c5c8b0.md)
- [00c5c8c0](../00c5c/00c5c8c0.md)
- [00c5d180](../00c5d/00c5d180.md)
- [00c5ec90](../00c5e/00c5ec90.md)

## 関連文字列（未確認候補）

~~~text
"Remote Config: Failed to retrieve %s value from key %s"
"Remote Config: Unable to convert a FirebaseRemoteConfigValue to Variant."
"c_type"
"string"
"vector"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 11732 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal6GetAllEv
               (undefined8 *param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  long lVar2;
  char cVar3;
  char cVar4;
  long *plVar5;
  long lVar6;
  ulong uVar7;
  undefined8 uVar8;
  undefined8 uVar9;
  undefined8 uVar10;
  undefined8 uVar11;
  long lVar12;
  void *pvVar13;
  void *__dest;
  size_t __n;
  ulong uVar14;
  void *local_e0;
  void *pvStack_d8;
  void *local_d0;
  undefined4 local_c8 [8];
  undefined4 local_a8 [2];
  void *local_a0;
  size_t sStack_98;
  byte local_90;
  undefined7 uStack_8f;
  ulong uStack_88;
  void *local_80;
  long local_78;
  
  lVar2 = tpidr_el0;
  local_78 = *(long *)(lVar2 + 0x28);
  param_1[1] = 0;
  param_1[2] = 0;
  *param_1 = param_1 + 1;
  plVar5 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_2);
  lVar6 = FUN_00497ba4(plVar5,param_2[0x33],DAT_01127830);
  uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
  if (lVar6 != 0 && (uVar7 & 1) == 0) {
    uVar8 = _ZN8firebase4util3map11GetMethodIdENS1_6MethodE(2);
    uVar8 = FUN_00497ba4(plVar5,lVar6,uVar8);
    uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
    if ((uVar7 & 1) == 0) {
      uVar9 = _ZN8firebase4util3set11GetMethodIdENS1_6MethodE(0);
      uVar9 = FUN_00497ba4(plVar5,uVar8,uVar9);
      uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
      if ((uVar7 & 1) == 0) {
        uVar10 = _ZN8firebase4util8iterator11GetMethodIdENS1_6MethodE(0);
        cVar3 = FUN_00497db8(plVar5,uVar9,uVar10);
        if (cVar3 != '\0') {
          do {
            uVar10 = _ZN8firebase4util8iterator11GetMethodIdENS1_6MethodE(1);
            uVar10 = FUN_00497ba4(plVar5,uVar9,uVar10);
            uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
            uVar11 = _ZN8firebase4util3map11GetMethodIdENS1_6MethodE(1);
            lVar12 = FUN_00497ba4(plVar5,lVar6,uVar11,uVar10);
            if (((uVar7 & 1) == 0) &&
               (uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5),
               (uVar7 & 1) == 0)) {
              _ZN8firebase4util15JStringToStringEP7_JNIEnvP8_jobject(&local_90,plVar5,uVar10);
              if ((lVar12 == 0) ||
                 (cVar3 = (**(code **)(*plVar5 + 0x100))(plVar5,lVar12,DAT_01127860), cVar3 == '\0')
                 ) {
LAB_00bca0f0:
                local_a8[0] = 0;
                local_a0 = (void *)0x0;
              }
              else {
                pvVar13 = (void *)FUN_0058f90c(plVar5,lVar12,DAT_01127870);
                cVar3 = (**(code **)(*plVar5 + 0x720))(plVar5);
                if (cVar3 == '\0') {
                  local_a8[0] = 0;
                  _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,1);
                  local_a0 = pvVar13;
                }
                else {
                  (**(code **)(*plVar5 + 0x80))(plVar5);
                  (**(code **)(*plVar5 + 0x88))(plVar5);
                  _ZN8firebase8LogErrorEPKcz
                            ("Remote Config: Failed to retrieve %s value from key %s","c_type",
                             &DAT_002a63ce);
                  pvVar13 = (void *)_ZN7_JNIEnv16CallDoubleMethodEP8_jobjectP10_jmethodIDz
                                              (plVar5,lVar12,DAT_01127878);
                  cVar3 = (**(code **)(*plVar5 + 0x720))(plVar5);
                  if (cVar3 == '\0') {
                    local_a8[0] = 0;
                    _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,2);
                    local_a0 = pvVar13;
                  }
                  else {
                    /* try { // try from 00bc9f58 to 00cc9fb7 has its CatchHandler @ 00bc9f58
                       catch() { ... } // from try @ 00bc9f58 with catch @ 00bc9f58
                       catch() { ... } // from try @ 00bc9fe0 with catch @ 00bc9f58 */
                    (**(code **)(*plVar5 + 0x80))(plVar5);
                    (**(code **)(*plVar5 + 0x88))(plVar5);
                    _ZN8firebase8LogErrorEPKcz
                              ("Remote Config: Failed to retrieve %s value from key %s","c_type",
                               &DAT_002a63ce);
                    cVar3 = FUN_00497db8(plVar5,lVar12,DAT_01127890);
                    cVar4 = (**(code **)(*plVar5 + 0x720))(plVar5);
                    if (cVar4 == '\0') {
                      local_a8[0] = 0;
                      _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,3);
                      local_a0 = (void *)CONCAT71(local_a0._1_7_,cVar3 != '\0');
                    }
                    else {
                    /* try { // try from 00bc9fb8 to 00cc9fdf has its CatchHandler @ 00bca030 */
                      (**(code **)(*plVar5 + 0x80))(plVar5);
                      (**(code **)(*plVar5 + 0x88))(plVar5);
                    /* try { // try from 00bc9fe0 to 00cca07f has its CatchHandler @ 00bc9f58 */
                      _ZN8firebase8LogErrorEPKcz
                                ("Remote Config: Failed to retrieve %s value from key %s","c_type",
                                 &DAT_002a63ce);
                      uVar11 = FUN_00497ba4(plVar5,lVar12,DAT_01127880);
                      uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
                      cVar3 = (**(code **)(*plVar5 + 0x720))(plVar5);
                      if (cVar3 == '\0') {
                        uVar1 = 0;
                        if ((uVar7 & 1) == 0) {
                          uVar1 = uVar11;
                        }
                        _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject
                                  (&local_e0,plVar5,uVar1);
                        local_a8[0] = 0;
                        _ZN8firebase7Variant18set_mutable_stringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb
                                  (local_a8,&local_e0,1);
                        if (((ulong)local_e0 & 1) != 0) {
                          _ZdlPv(local_d0);
                        }
                      }
                      else {
                    /* catch() { ... } // from try @ 00bc9fb8 with catch @ 00bca030 */
                        (**(code **)(*plVar5 + 0x80))(plVar5);
                        (**(code **)(*plVar5 + 0x88))(plVar5);
                        _ZN8firebase8LogErrorEPKcz
                                  ("Remote Config: Failed to retrieve %s value from key %s","string"
                                   ,&DAT_002a63ce);
                        uVar11 = FUN_00497ba4(plVar5,lVar12,DAT_01127888);
                        uVar7 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
                        cVar3 = (**(code **)(*plVar5 + 0x720))(plVar5);
                        if (cVar3 != '\0') {
                          (**(code **)(*plVar5 + 0x80))(plVar5);
                          (**(code **)(*plVar5 + 0x88))(plVar5);
                          _ZN8firebase8LogErrorEPKcz
                                    ("Remote Config: Failed to retrieve %s value from key %s",
                                     "vector",&DAT_002a63ce);
                          _ZN8firebase8LogErrorEPKcz
                                    (
                                    "Remote Config: Unable to convert a FirebaseRemoteConfigValue to Variant."
                                    );
                          goto LAB_00bca0f0;
                        }
                        uVar1 = 0;
                        if ((uVar7 & 1) == 0) {
                          uVar1 = uVar11;
                        }
                        _ZN8firebase4util20JniByteArrayToVectorEP7_JNIEnvP8_jobject
                                  (&local_e0,plVar5,uVar1);
                        local_a8[0] = 0;
                        local_a0 = (void *)0x0;
                        __n = (long)pvStack_d8 - (long)local_e0;
                        pvVar13 = (void *)_Znam(__n);
                        memcpy(pvVar13,&local_e0,__n);
                        _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,9);
                        _ZNK8firebase7Variant14assert_is_blobEv(local_a8);
                        local_a0 = pvVar13;
                        sStack_98 = __n;
                        if (local_e0 != (void *)0x0) {
                          pvStack_d8 = local_e0;
                          _ZdlPv(local_e0);
                        }
                      }
                    }
                  }
                }
              }
              pvVar13 = local_80;
              uVar7 = uStack_88;
              pvStack_d8 = (void *)0x0;
              local_d0 = (void *)0x0;
              local_e0 = (void *)0x0;
              if ((local_90 & 1) == 0) {
                local_e0 = (void *)CONCAT71(uStack_8f,local_90);
                pvStack_d8 = (void *)uStack_88;
                local_d0 = local_80;
              }
              else {
                if (0xffffffffffffffef < uStack_88) {
                  uVar8 = _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_length_errorEv
                                    (&local_e0);
                  _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,0);
                  if ((local_90 & 1) != 0) {
                    _ZdlPv(local_80);
                  }
                  FUN_00880410(param_1,param_1[1]);
                    /* WARNING: Subroutine does not return */
                  FUN_00c5527c(uVar8);
                }
                if (uStack_88 < 0x17) {
                  local_e0 = (void *)(ulong)(byte)((int)uStack_88 << 1);
                  __dest = (void *)((ulong)&local_e0 | 1);
                  if (uStack_88 != 0) goto LAB_00bca174;
                }
                else {
                  uVar14 = uStack_88 + 0x10 & 0xfffffffffffffff0;
                  __dest = (void *)_Znwm(uVar14);
                  local_e0 = (void *)(uVar14 | 1);
                  pvStack_d8 = (void *)uVar7;
                  local_d0 = __dest;
LAB_00bca174:
                  memcpy(__dest,pvVar13,uVar7);
                }
                *(undefined1 *)((long)__dest + uVar7) = 0;
              }
              local_c8[0] = 0;
              _ZN8firebase7VariantaSERKS0_(local_c8,local_a8);
              _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S9_EEEEENSI_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
                        (param_1,&local_e0,&local_e0);
              _ZN8firebase7Variant5ClearENS0_4TypeE(local_c8,0);
              if (((ulong)local_e0 & 1) != 0) {
                _ZdlPv(local_d0);
              }
              _ZN8firebase7Variant5ClearENS0_4TypeE(local_a8,0);
              if ((local_90 & 1) != 0) {
                _ZdlPv(local_80);
              }
            }
            (**(code **)(*plVar5 + 0xb8))(plVar5,uVar10);
            (**(code **)(*plVar5 + 0xb8))(plVar5,lVar12);
            uVar10 = _ZN8firebase4util8iterator11GetMethodIdENS1_6MethodE(0);
            cVar3 = FUN_00497db8(plVar5,uVar9,uVar10);
          } while (cVar3 != '\0');
        }
        (**(code **)(*plVar5 + 0xb8))(plVar5,uVar9);
        (**(code **)(*plVar5 + 0xb8))(plVar5,uVar8);
      }
      else {
        (**(code **)(*plVar5 + 0xb8))(plVar5,uVar9);
      }
    }
    else {
      (**(code **)(*plVar5 + 0xb8))(plVar5,uVar8);
    }
    (**(code **)(*plVar5 + 0xb8))(plVar5,lVar6);
  }
  if (*(long *)(lVar2 + 0x28) != local_78) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc9cec"></a> `00bc9cec` | `ff 03 04 d1` | sub sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00bc9cf0"></a> `00bc9cf0` | `e8 4b 00 fd` | str d8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bc9cf4"></a> `00bc9cf4` | `fc 6f 0a a9` | stp x28,x27,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bc9cf8"></a> `00bc9cf8` | `fa 67 0b a9` | stp x26,x25,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00bc9cfc"></a> `00bc9cfc` | `f8 5f 0c a9` | stp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00bc9d00"></a> `00bc9d00` | `f6 57 0d a9` | stp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00bc9d04"></a> `00bc9d04` | `f4 4f 0e a9` | stp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00bc9d08"></a> `00bc9d08` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00bc9d0c"></a> `00bc9d0c` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00bc9d10"></a> `00bc9d10` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bc9d14"></a> `00bc9d14` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bc9d18"></a> `00bc9d18` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00bc9d1c"></a> `00bc9d1c` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-00bc9d20"></a> `00bc9d20` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bc9d24"></a> `00bc9d24` | `a8 83 19 f8` | stur x8,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00bc9d28"></a> `00bc9d28` | `3f 8d 00 f8` | str xzr,[x9, #0x8]! | `FALL_THROUGH`
<a id="insn-00bc9d2c"></a> `00bc9d2c` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bc9d30"></a> `00bc9d30` | `69 02 00 f9` | str x9,[x19] | `FALL_THROUGH`
<a id="insn-00bc9d34"></a> `00bc9d34` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bc9d38"></a> `00bc9d38` | `9e 49 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d3c"></a> `00bc9d3c` | `a1 ce 40 f9` | ldr x1,[x21, #0x198] | `FALL_THROUGH`
<a id="insn-00bc9d40"></a> `00bc9d40` | `e8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9d44"></a> `00bc9d44` | `02 19 44 f9` | ldr x2,[x8, #0x830] | `FALL_THROUGH`
<a id="insn-00bc9d48"></a> `00bc9d48` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bc9d4c"></a> `00bc9d4c` | `96 37 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d50"></a> `00bc9d50` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bc9d54"></a> `00bc9d54` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9d58"></a> `00bc9d58` | `4e 49 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d5c"></a> `00bc9d5c` | `bf 02 00 f1` | cmp x21,#0x0 | `FALL_THROUGH`
<a id="insn-00bc9d60"></a> `00bc9d60` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00bc9d64"></a> `00bc9d64` | `08 01 00 2a` | orr w8,w8,w0 | `FALL_THROUGH`
<a id="insn-00bc9d68"></a> `00bc9d68` | `e8 2f 00 37` | tbnz w8,#0x0,0x00bca364 | `CONDITIONAL_JUMP`
<a id="insn-00bc9d6c"></a> `00bc9d6c` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00bc9d70"></a> `00bc9d70` | `50 49 02 94` | bl 0x00c5c2b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d74"></a> `00bc9d74` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bc9d78"></a> `00bc9d78` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9d7c"></a> `00bc9d7c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bc9d80"></a> `00bc9d80` | `89 37 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d84"></a> `00bc9d84` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00bc9d88"></a> `00bc9d88` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9d8c"></a> `00bc9d8c` | `41 49 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d90"></a> `00bc9d90` | `e0 00 00 36` | tbz w0,#0x0,0x00bc9dac | `CONDITIONAL_JUMP`
<a id="insn-00bc9d94"></a> `00bc9d94` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9d98"></a> `00bc9d98` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bc9d9c"></a> `00bc9d9c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9da0"></a> `00bc9da0` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bc9da4"></a> `00bc9da4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9da8"></a> `00bc9da8` | `6a 01 00 14` | b 0x00bca350 | `UNCONDITIONAL_JUMP`
<a id="insn-00bc9dac"></a> `00bc9dac` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bc9db0"></a> `00bc9db0` | `a0 4a 02 94` | bl 0x00c5c830 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9db4"></a> `00bc9db4` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bc9db8"></a> `00bc9db8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9dbc"></a> `00bc9dbc` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bc9dc0"></a> `00bc9dc0` | `79 37 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9dc4"></a> `00bc9dc4` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bc9dc8"></a> `00bc9dc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9dcc"></a> `00bc9dcc` | `31 49 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9dd0"></a> `00bc9dd0` | `e0 00 00 36` | tbz w0,#0x0,0x00bc9dec | `CONDITIONAL_JUMP`
<a id="insn-00bc9dd4"></a> `00bc9dd4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9dd8"></a> `00bc9dd8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bc9ddc"></a> `00bc9ddc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9de0"></a> `00bc9de0` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bc9de4"></a> `00bc9de4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9de8"></a> `00bc9de8` | `5a 01 00 14` | b 0x00bca350 | `UNCONDITIONAL_JUMP`
<a id="insn-00bc9dec"></a> `00bc9dec` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bc9df0"></a> `00bc9df0` | `a8 4a 02 94` | bl 0x00c5c890 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9df4"></a> `00bc9df4` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bc9df8"></a> `00bc9df8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9dfc"></a> `00bc9dfc` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bc9e00"></a> `00bc9e00` | `ee 37 e3 97` | bl 0x00497db8 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e04"></a> `00bc9e04` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bc9e08"></a> `00bc9e08` | `00 29 00 54` | b.eq 0x00bca328 | `CONDITIONAL_JUMP`
<a id="insn-00bc9e0c"></a> `00bc9e0c` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bc9e10"></a> `00bc9e10` | `09 01 40 b2` | orr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bc9e14"></a> `00bc9e14` | `08 61 00 91` | add x8,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00bc9e18"></a> `00bc9e18` | `e9 4f 00 a9` | stp x9,x19,[sp] | `FALL_THROUGH`
<a id="insn-00bc9e1c"></a> `00bc9e1c` | `fa 23 01 a9` | stp x26,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc9e20"></a> `00bc9e20` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bc9e24"></a> `00bc9e24` | `9b 4a 02 94` | bl 0x00c5c890 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e28"></a> `00bc9e28` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bc9e2c"></a> `00bc9e2c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9e30"></a> `00bc9e30` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bc9e34"></a> `00bc9e34` | `5c 37 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e38"></a> `00bc9e38` | `fc 03 00 aa` | mov x28,x0 | `FALL_THROUGH`
<a id="insn-00bc9e3c"></a> `00bc9e3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9e40"></a> `00bc9e40` | `14 49 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e44"></a> `00bc9e44` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-00bc9e48"></a> `00bc9e48` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bc9e4c"></a> `00bc9e4c` | `19 49 02 94` | bl 0x00c5c2b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e50"></a> `00bc9e50` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bc9e54"></a> `00bc9e54` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9e58"></a> `00bc9e58` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bc9e5c"></a> `00bc9e5c` | `e3 03 1c aa` | mov x3,x28 | `FALL_THROUGH`
<a id="insn-00bc9e60"></a> `00bc9e60` | `51 37 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e64"></a> `00bc9e64` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bc9e68"></a> `00bc9e68` | `f8 1b 00 37` | tbnz w24,#0x0,0x00bca1e4 | `CONDITIONAL_JUMP`
<a id="insn-00bc9e6c"></a> `00bc9e6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9e70"></a> `00bc9e70` | `08 49 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e74"></a> `00bc9e74` | `80 1b 00 37` | tbnz w0,#0x0,0x00bca1e4 | `CONDITIONAL_JUMP`
<a id="insn-00bc9e78"></a> `00bc9e78` | `e8 c3 01 91` | add x8,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bc9e7c"></a> `00bc9e7c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9e80"></a> `00bc9e80` | `e1 03 1c aa` | mov x1,x28 | `FALL_THROUGH`
<a id="insn-00bc9e84"></a> `00bc9e84` | `f3 48 02 94` | bl 0x00c5c250 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9e88"></a> `00bc9e88` | `59 13 00 b4` | cbz x25,0x00bca0f0 | `CONDITIONAL_JUMP`
<a id="insn-00bc9e8c"></a> `00bc9e8c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9e90"></a> `00bc9e90` | `e9 2a 00 d0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9e94"></a> `00bc9e94` | `22 31 44 f9` | ldr x2,[x9, #0x860] | `FALL_THROUGH`
<a id="insn-00bc9e98"></a> `00bc9e98` | `08 81 40 f9` | ldr x8,[x8, #0x100] | `FALL_THROUGH`
<a id="insn-00bc9e9c"></a> `00bc9e9c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9ea0"></a> `00bc9ea0` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bc9ea4"></a> `00bc9ea4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9ea8"></a> `00bc9ea8` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bc9eac"></a> `00bc9eac` | `20 12 00 54` | b.eq 0x00bca0f0 | `CONDITIONAL_JUMP`
<a id="insn-00bc9eb0"></a> `00bc9eb0` | `e8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9eb4"></a> `00bc9eb4` | `02 39 44 f9` | ldr x2,[x8, #0x870] | `FALL_THROUGH`
<a id="insn-00bc9eb8"></a> `00bc9eb8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9ebc"></a> `00bc9ebc` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bc9ec0"></a> `00bc9ec0` | `93 16 e7 97` | bl 0x0058f90c | `UNCONDITIONAL_CALL`
<a id="insn-00bc9ec4"></a> `00bc9ec4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9ec8"></a> `00bc9ec8` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bc9ecc"></a> `00bc9ecc` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bc9ed0"></a> `00bc9ed0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9ed4"></a> `00bc9ed4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9ed8"></a> `00bc9ed8` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bc9edc"></a> `00bc9edc` | `a0 1a 00 54` | b.eq 0x00bca230 | `CONDITIONAL_JUMP`
<a id="insn-00bc9ee0"></a> `00bc9ee0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9ee4"></a> `00bc9ee4` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bc9ee8"></a> `00bc9ee8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9eec"></a> `00bc9eec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9ef0"></a> `00bc9ef0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9ef4"></a> `00bc9ef4` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bc9ef8"></a> `00bc9ef8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9efc"></a> `00bc9efc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9f00"></a> `00bc9f00` | `a0 b6 ff f0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bc9f04"></a> `00bc9f04` | `41 b7 ff 90` | adrp x1,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bc9f08"></a> `00bc9f08` | `e2 b6 ff b0` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bc9f0c"></a> `00bc9f0c` | `00 24 33 91` | add x0,x0,#0xcc9 | `FALL_THROUGH`
<a id="insn-00bc9f10"></a> `00bc9f10` | `21 c4 1b 91` | add x1,x1,#0x6f1 | `FALL_THROUGH`
<a id="insn-00bc9f14"></a> `00bc9f14` | `42 38 0f 91` | add x2,x2,#0x3ce | `FALL_THROUGH`
<a id="insn-00bc9f18"></a> `00bc9f18` | `2e 48 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9f1c"></a> `00bc9f1c` | `e8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9f20"></a> `00bc9f20` | `02 3d 44 f9` | ldr x2,[x8, #0x878] | `FALL_THROUGH`
<a id="insn-00bc9f24"></a> `00bc9f24` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9f28"></a> `00bc9f28` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bc9f2c"></a> `00bc9f2c` | `8d 49 02 94` | bl 0x00c5c560 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9f30"></a> `00bc9f30` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9f34"></a> `00bc9f34` | `08 1c a0 4e` | mov v8.16B,v0.16B | `FALL_THROUGH`
<a id="insn-00bc9f38"></a> `00bc9f38` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bc9f3c"></a> `00bc9f3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9f40"></a> `00bc9f40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9f44"></a> `00bc9f44` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bc9f48"></a> `00bc9f48` | `00 18 00 54` | b.eq 0x00bca248 | `CONDITIONAL_JUMP`
<a id="insn-00bc9f4c"></a> `00bc9f4c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9f50"></a> `00bc9f50` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bc9f54"></a> `00bc9f54` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9f58"></a> `00bc9f58` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9f5c"></a> `00bc9f5c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9f60"></a> `00bc9f60` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bc9f64"></a> `00bc9f64` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9f68"></a> `00bc9f68` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9f6c"></a> `00bc9f6c` | `a0 b6 ff f0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bc9f70"></a> `00bc9f70` | `41 b7 ff 90` | adrp x1,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bc9f74"></a> `00bc9f74` | `e2 b6 ff b0` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bc9f78"></a> `00bc9f78` | `00 24 33 91` | add x0,x0,#0xcc9 | `FALL_THROUGH`
<a id="insn-00bc9f7c"></a> `00bc9f7c` | `21 c4 1b 91` | add x1,x1,#0x6f1 | `FALL_THROUGH`
<a id="insn-00bc9f80"></a> `00bc9f80` | `42 38 0f 91` | add x2,x2,#0x3ce | `FALL_THROUGH`
<a id="insn-00bc9f84"></a> `00bc9f84` | `13 48 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9f88"></a> `00bc9f88` | `e8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9f8c"></a> `00bc9f8c` | `02 49 44 f9` | ldr x2,[x8, #0x890] | `FALL_THROUGH`
<a id="insn-00bc9f90"></a> `00bc9f90` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9f94"></a> `00bc9f94` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bc9f98"></a> `00bc9f98` | `88 37 e3 97` | bl 0x00497db8 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9f9c"></a> `00bc9f9c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9fa0"></a> `00bc9fa0` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-00bc9fa4"></a> `00bc9fa4` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bc9fa8"></a> `00bc9fa8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9fac"></a> `00bc9fac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9fb0"></a> `00bc9fb0` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bc9fb4"></a> `00bc9fb4` | `60 15 00 54` | b.eq 0x00bca260 | `CONDITIONAL_JUMP`
<a id="insn-00bc9fb8"></a> `00bc9fb8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9fbc"></a> `00bc9fbc` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bc9fc0"></a> `00bc9fc0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9fc4"></a> `00bc9fc4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9fc8"></a> `00bc9fc8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bc9fcc"></a> `00bc9fcc` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bc9fd0"></a> `00bc9fd0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9fd4"></a> `00bc9fd4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9fd8"></a> `00bc9fd8` | `a0 b6 ff f0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bc9fdc"></a> `00bc9fdc` | `41 b7 ff 90` | adrp x1,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bc9fe0"></a> `00bc9fe0` | `e2 b6 ff b0` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bc9fe4"></a> `00bc9fe4` | `00 24 33 91` | add x0,x0,#0xcc9 | `FALL_THROUGH`
<a id="insn-00bc9fe8"></a> `00bc9fe8` | `21 c4 1b 91` | add x1,x1,#0x6f1 | `FALL_THROUGH`
<a id="insn-00bc9fec"></a> `00bc9fec` | `42 38 0f 91` | add x2,x2,#0x3ce | `FALL_THROUGH`
<a id="insn-00bc9ff0"></a> `00bc9ff0` | `f8 47 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9ff4"></a> `00bc9ff4` | `e8 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bc9ff8"></a> `00bc9ff8` | `02 41 44 f9` | ldr x2,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bc9ffc"></a> `00bc9ffc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca000"></a> `00bca000` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bca004"></a> `00bca004` | `e8 36 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bca008"></a> `00bca008` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bca00c"></a> `00bca00c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca010"></a> `00bca010` | `a0 48 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bca014"></a> `00bca014` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca018"></a> `00bca018` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00bca01c"></a> `00bca01c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bca020"></a> `00bca020` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca024"></a> `00bca024` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca028"></a> `00bca028` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bca02c"></a> `00bca02c` | `a0 12 00 54` | b.eq 0x00bca280 | `CONDITIONAL_JUMP`
<a id="insn-00bca030"></a> `00bca030` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca034"></a> `00bca034` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bca038"></a> `00bca038` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca03c"></a> `00bca03c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca040"></a> `00bca040` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca044"></a> `00bca044` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bca048"></a> `00bca048` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca04c"></a> `00bca04c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca050"></a> `00bca050` | `a0 b6 ff d0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bca054"></a> `00bca054` | `e1 b6 ff f0` | adrp x1,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bca058"></a> `00bca058` | `e2 b6 ff 90` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bca05c"></a> `00bca05c` | `00 24 33 91` | add x0,x0,#0xcc9 | `FALL_THROUGH`
<a id="insn-00bca060"></a> `00bca060` | `21 6c 18 91` | add x1,x1,#0x61b | `FALL_THROUGH`
<a id="insn-00bca064"></a> `00bca064` | `42 38 0f 91` | add x2,x2,#0x3ce | `FALL_THROUGH`
<a id="insn-00bca068"></a> `00bca068` | `da 47 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca06c"></a> `00bca06c` | `e8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bca070"></a> `00bca070` | `02 45 44 f9` | ldr x2,[x8, #0x888] | `FALL_THROUGH`
<a id="insn-00bca074"></a> `00bca074` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca078"></a> `00bca078` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bca07c"></a> `00bca07c` | `ca 36 e3 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bca080"></a> `00bca080` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bca084"></a> `00bca084` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca088"></a> `00bca088` | `82 48 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bca08c"></a> `00bca08c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca090"></a> `00bca090` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00bca094"></a> `00bca094` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bca098"></a> `00bca098` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca09c"></a> `00bca09c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca0a0"></a> `00bca0a0` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bca0a4"></a> `00bca0a4` | `c0 10 00 54` | b.eq 0x00bca2bc | `CONDITIONAL_JUMP`
<a id="insn-00bca0a8"></a> `00bca0a8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca0ac"></a> `00bca0ac` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bca0b0"></a> `00bca0b0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca0b4"></a> `00bca0b4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca0b8"></a> `00bca0b8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca0bc"></a> `00bca0bc` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bca0c0"></a> `00bca0c0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca0c4"></a> `00bca0c4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca0c8"></a> `00bca0c8` | `a0 b6 ff d0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bca0cc"></a> `00bca0cc` | `61 b7 ff b0` | adrp x1,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bca0d0"></a> `00bca0d0` | `e2 b6 ff 90` | adrp x2,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bca0d4"></a> `00bca0d4` | `00 24 33 91` | add x0,x0,#0xcc9 | `FALL_THROUGH`
<a id="insn-00bca0d8"></a> `00bca0d8` | `21 1c 3f 91` | add x1,x1,#0xfc7 | `FALL_THROUGH`
<a id="insn-00bca0dc"></a> `00bca0dc` | `42 38 0f 91` | add x2,x2,#0x3ce | `FALL_THROUGH`
<a id="insn-00bca0e0"></a> `00bca0e0` | `bc 47 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca0e4"></a> `00bca0e4` | `00 b7 ff 90` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bca0e8"></a> `00bca0e8` | `00 9c 24 91` | add x0,x0,#0x927 | `FALL_THROUGH`
<a id="insn-00bca0ec"></a> `00bca0ec` | `b9 47 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca0f0"></a> `00bca0f0` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca0f4"></a> `00bca0f4` | `ff 33 00 f9` | str xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca0f8"></a> `00bca0f8` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bca0fc"></a> `00bca0fc` | `ff ff 02 a9` | stp xzr,xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bca100"></a> `00bca100` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca104"></a> `00bca104` | `c8 00 00 37` | tbnz w8,#0x0,0x00bca11c | `CONDITIONAL_JUMP`
<a id="insn-00bca108"></a> `00bca108` | `e0 1f c0 3d` | ldr q0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bca10c"></a> `00bca10c` | `e8 43 40 f9` | ldr x8,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bca110"></a> `00bca110` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca114"></a> `00bca114` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bca118"></a> `00bca118` | `1d 00 00 14` | b 0x00bca18c | `UNCONDITIONAL_JUMP`
<a id="insn-00bca11c"></a> `00bca11c` | `f8 3f 40 f9` | ldr x24,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00bca120"></a> `00bca120` | `1f 43 00 b1` | cmn x24,#0x10 | `FALL_THROUGH`
<a id="insn-00bca124"></a> `00bca124` | `c2 13 00 54` | b.cs 0x00bca39c | `CONDITIONAL_JUMP`
<a id="insn-00bca128"></a> `00bca128` | `fa 43 40 f9` | ldr x26,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bca12c"></a> `00bca12c` | `1f 5f 00 f1` | cmp x24,#0x17 | `FALL_THROUGH`
<a id="insn-00bca130"></a> `00bca130` | `c2 00 00 54` | b.cs 0x00bca148 | `CONDITIONAL_JUMP`
<a id="insn-00bca134"></a> `00bca134` | `f6 03 40 f9` | ldr x22,[sp] | `FALL_THROUGH`
<a id="insn-00bca138"></a> `00bca138` | `08 7b 1f 53` | lsl w8,w24,#0x1 | `FALL_THROUGH`
<a id="insn-00bca13c"></a> `00bca13c` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca140"></a> `00bca140` | `b8 01 00 b5` | cbnz x24,0x00bca174 | `CONDITIONAL_JUMP`
<a id="insn-00bca144"></a> `00bca144` | `10 00 00 14` | b 0x00bca184 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca148"></a> `00bca148` | `08 43 00 91` | add x8,x24,#0x10 | `FALL_THROUGH`
<a id="insn-00bca14c"></a> `00bca14c` | `f3 03 1b aa` | mov x19,x27 | `FALL_THROUGH`
<a id="insn-00bca150"></a> `00bca150` | `1b ed 7c 92` | and x27,x8,#-0x10 | `FALL_THROUGH`
<a id="insn-00bca154"></a> `00bca154` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bca158"></a> `00bca158` | `1a 3c 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca15c"></a> `00bca15c` | `68 03 40 b2` | orr x8,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00bca160"></a> `00bca160` | `fb 03 13 aa` | mov x27,x19 | `FALL_THROUGH`
<a id="insn-00bca164"></a> `00bca164` | `f3 07 40 f9` | ldr x19,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bca168"></a> `00bca168` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bca16c"></a> `00bca16c` | `e8 63 02 a9` | stp x8,x24,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca170"></a> `00bca170` | `e0 1b 00 f9` | str x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bca174"></a> `00bca174` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bca178"></a> `00bca178` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bca17c"></a> `00bca17c` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00bca180"></a> `00bca180` | `6c 3c 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bca184"></a> `00bca184` | `fa 0b 40 f9` | ldr x26,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bca188"></a> `00bca188` | `df 6a 38 38` | strb wzr,[x22, x24, LSL ] | `FALL_THROUGH`
<a id="insn-00bca18c"></a> `00bca18c` | `ff 3b 00 b9` | str wzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bca190"></a> `00bca190` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bca194"></a> `00bca194` | `e1 63 01 91` | add x1,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca198"></a> `00bca198` | `a2 46 02 94` | bl 0x00c5bc20 | `UNCONDITIONAL_CALL`
<a id="insn-00bca19c"></a> `00bca19c` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca1a0"></a> `00bca1a0` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca1a4"></a> `00bca1a4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bca1a8"></a> `00bca1a8` | `ba 52 02 94` | bl 0x00c5ec90 | `UNCONDITIONAL_CALL`
<a id="insn-00bca1ac"></a> `00bca1ac` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bca1b0"></a> `00bca1b0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bca1b4"></a> `00bca1b4` | `6b 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca1b8"></a> `00bca1b8` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca1bc"></a> `00bca1bc` | `68 00 00 36` | tbz w8,#0x0,0x00bca1c8 | `CONDITIONAL_JUMP`
<a id="insn-00bca1c0"></a> `00bca1c0` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bca1c4"></a> `00bca1c4` | `07 3c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca1c8"></a> `00bca1c8` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca1cc"></a> `00bca1cc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bca1d0"></a> `00bca1d0` | `64 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca1d4"></a> `00bca1d4` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bca1d8"></a> `00bca1d8` | `68 00 00 36` | tbz w8,#0x0,0x00bca1e4 | `CONDITIONAL_JUMP`
<a id="insn-00bca1dc"></a> `00bca1dc` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bca1e0"></a> `00bca1e0` | `00 3c 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca1e4"></a> `00bca1e4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca1e8"></a> `00bca1e8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bca1ec"></a> `00bca1ec` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca1f0"></a> `00bca1f0` | `e1 03 1c aa` | mov x1,x28 | `FALL_THROUGH`
<a id="insn-00bca1f4"></a> `00bca1f4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca1f8"></a> `00bca1f8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca1fc"></a> `00bca1fc` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bca200"></a> `00bca200` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca204"></a> `00bca204` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bca208"></a> `00bca208` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca20c"></a> `00bca20c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bca210"></a> `00bca210` | `a0 49 02 94` | bl 0x00c5c890 | `UNCONDITIONAL_CALL`
<a id="insn-00bca214"></a> `00bca214` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bca218"></a> `00bca218` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca21c"></a> `00bca21c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bca220"></a> `00bca220` | `e6 36 e3 97` | bl 0x00497db8 | `UNCONDITIONAL_CALL`
<a id="insn-00bca224"></a> `00bca224` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bca228"></a> `00bca228` | `c1 df ff 54` | b.ne 0x00bc9e20 | `CONDITIONAL_JUMP`
<a id="insn-00bca22c"></a> `00bca22c` | `3f 00 00 14` | b 0x00bca328 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca230"></a> `00bca230` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca234"></a> `00bca234` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca238"></a> `00bca238` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bca23c"></a> `00bca23c` | `49 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca240"></a> `00bca240` | `f8 33 00 f9` | str x24,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca244"></a> `00bca244` | `ad ff ff 17` | b 0x00bca0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca248"></a> `00bca248` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca24c"></a> `00bca24c` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca250"></a> `00bca250` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00bca254"></a> `00bca254` | `43 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca258"></a> `00bca258` | `e8 33 00 fd` | str d8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca25c"></a> `00bca25c` | `a7 ff ff 17` | b 0x00bca0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca260"></a> `00bca260` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca264"></a> `00bca264` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca268"></a> `00bca268` | `61 00 80 52` | mov w1,#0x3 | `FALL_THROUGH`
<a id="insn-00bca26c"></a> `00bca26c` | `3d 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca270"></a> `00bca270` | `1f 1f 00 72` | tst w24,#0xff | `FALL_THROUGH`
<a id="insn-00bca274"></a> `00bca274` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-00bca278"></a> `00bca278` | `e8 83 01 39` | strb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca27c"></a> `00bca27c` | `9f ff ff 17` | b 0x00bca0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca280"></a> `00bca280` | `df 02 00 72` | tst w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bca284"></a> `00bca284` | `e1 13 98 9a` | csel x1,xzr,x24,ne | `FALL_THROUGH`
<a id="insn-00bca288"></a> `00bca288` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca28c"></a> `00bca28c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca290"></a> `00bca290` | `0c 49 02 94` | bl 0x00c5c6c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca294"></a> `00bca294` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca298"></a> `00bca298` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca29c"></a> `00bca29c` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca2a0"></a> `00bca2a0` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bca2a4"></a> `00bca2a4` | `83 49 02 94` | bl 0x00c5c8b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca2a8"></a> `00bca2a8` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca2ac"></a> `00bca2ac` | `68 f2 07 36` | tbz w8,#0x0,0x00bca0f8 | `CONDITIONAL_JUMP`
<a id="insn-00bca2b0"></a> `00bca2b0` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bca2b4"></a> `00bca2b4` | `cb 3b 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca2b8"></a> `00bca2b8` | `90 ff ff 17` | b 0x00bca0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca2bc"></a> `00bca2bc` | `df 02 00 72` | tst w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bca2c0"></a> `00bca2c0` | `e1 13 98 9a` | csel x1,xzr,x24,ne | `FALL_THROUGH`
<a id="insn-00bca2c4"></a> `00bca2c4` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca2c8"></a> `00bca2c8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca2cc"></a> `00bca2cc` | `35 49 02 94` | bl 0x00c5c7a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca2d0"></a> `00bca2d0` | `e9 23 42 a9` | ldp x9,x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca2d4"></a> `00bca2d4` | `ff 5b 00 b9` | str wzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00bca2d8"></a> `00bca2d8` | `ff 33 00 f9` | str xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca2dc"></a> `00bca2dc` | `18 01 09 cb` | sub x24,x8,x9 | `FALL_THROUGH`
<a id="insn-00bca2e0"></a> `00bca2e0` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bca2e4"></a> `00bca2e4` | `a7 4b 02 94` | bl 0x00c5d180 | `UNCONDITIONAL_CALL`
<a id="insn-00bca2e8"></a> `00bca2e8` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca2ec"></a> `00bca2ec` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00bca2f0"></a> `00bca2f0` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00bca2f4"></a> `00bca2f4` | `0f 3c 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bca2f8"></a> `00bca2f8` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca2fc"></a> `00bca2fc` | `21 01 80 52` | mov w1,#0x9 | `FALL_THROUGH`
<a id="insn-00bca300"></a> `00bca300` | `18 46 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca304"></a> `00bca304` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca308"></a> `00bca308` | `6e 49 02 94` | bl 0x00c5c8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca30c"></a> `00bca30c` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bca310"></a> `00bca310` | `fa 63 06 a9` | stp x26,x24,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bca314"></a> `00bca314` | `60 00 00 b4` | cbz x0,0x00bca320 | `CONDITIONAL_JUMP`
<a id="insn-00bca318"></a> `00bca318` | `e0 17 00 f9` | str x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bca31c"></a> `00bca31c` | `b1 3b 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca320"></a> `00bca320` | `fa 0b 40 f9` | ldr x26,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bca324"></a> `00bca324` | `75 ff ff 17` | b 0x00bca0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca328"></a> `00bca328` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca32c"></a> `00bca32c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bca330"></a> `00bca330` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca334"></a> `00bca334` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bca338"></a> `00bca338` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca33c"></a> `00bca33c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca340"></a> `00bca340` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bca344"></a> `00bca344` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca348"></a> `00bca348` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bca34c"></a> `00bca34c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca350"></a> `00bca350` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bca354"></a> `00bca354` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bca358"></a> `00bca358` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca35c"></a> `00bca35c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bca360"></a> `00bca360` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bca364"></a> `00bca364` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00bca368"></a> `00bca368` | `a9 83 59 f8` | ldur x9,[x29, #-0x68] | `FALL_THROUGH`
<a id="insn-00bca36c"></a> `00bca36c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bca370"></a> `00bca370` | `41 01 00 54` | b.ne 0x00bca398 | `CONDITIONAL_JUMP`
<a id="insn-00bca374"></a> `00bca374` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00bca378"></a> `00bca378` | `f4 4f 4e a9` | ldp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00bca37c"></a> `00bca37c` | `f6 57 4d a9` | ldp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00bca380"></a> `00bca380` | `f8 5f 4c a9` | ldp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00bca384"></a> `00bca384` | `fa 67 4b a9` | ldp x26,x25,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00bca388"></a> `00bca388` | `fc 6f 4a a9` | ldp x28,x27,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bca38c"></a> `00bca38c` | `e8 4b 40 fd` | ldr d8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bca390"></a> `00bca390` | `ff 03 04 91` | add sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00bca394"></a> `00bca394` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bca398"></a> `00bca398` | `9e 3b 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`
<a id="insn-00bca39c"></a> `00bca39c` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bca3a0"></a> `00bca3a0` | `08 48 02 94` | bl 0x00c5c3c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca3a4"></a> `00bca3a4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bca3a8"></a> `00bca3a8` | `23 00 00 14` | b 0x00bca434 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca434"></a> `00bca434` | `e0 63 01 91` | add x0,sp,#0x58 | `FALL_THROUGH`
<a id="insn-00bca438"></a> `00bca438` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bca43c"></a> `00bca43c` | `c9 45 02 94` | bl 0x00c5bb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bca440"></a> `00bca440` | `05 00 00 14` | b 0x00bca454 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca454"></a> `00bca454` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bca458"></a> `00bca458` | `e8 00 00 36` | tbz w8,#0x0,0x00bca474 | `CONDITIONAL_JUMP`
<a id="insn-00bca45c"></a> `00bca45c` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bca460"></a> `00bca460` | `60 3b 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bca464"></a> `00bca464` | `04 00 00 14` | b 0x00bca474 | `UNCONDITIONAL_JUMP`
<a id="insn-00bca474"></a> `00bca474` | `e0 07 40 f9` | ldr x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bca478"></a> `00bca478` | `01 04 40 f9` | ldr x1,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bca47c"></a> `00bca47c` | `e5 d7 f2 97` | bl 0x00880410 | `UNCONDITIONAL_CALL`
<a id="insn-00bca480"></a> `00bca480` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bca484"></a> `00bca484` | `7e 2b 02 94` | bl 0x00c5527c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc9cec`](#insn-00bc9cec) 範囲 `[['00bc9cec', '00bc9d6b']]`
  - `CONDITIONAL_JUMP` [`00bc9d68`](#insn-00bc9d68) → [`00bca364`](#insn-00bca364)
  - `FALL_THROUGH` [`00bc9d68`](#insn-00bc9d68) → [`00bc9d6c`](#insn-00bc9d6c)
- ブロック [`00bc9d6c`](#insn-00bc9d6c) 範囲 `[['00bc9d6c', '00bc9d93']]`
  - `CONDITIONAL_JUMP` [`00bc9d90`](#insn-00bc9d90) → [`00bc9dac`](#insn-00bc9dac)
  - `FALL_THROUGH` [`00bc9d90`](#insn-00bc9d90) → [`00bc9d94`](#insn-00bc9d94)
- ブロック [`00bc9d94`](#insn-00bc9d94) 範囲 `[['00bc9d94', '00bc9dab']]`
  - `UNCONDITIONAL_JUMP` [`00bc9da8`](#insn-00bc9da8) → [`00bca350`](#insn-00bca350)
- ブロック [`00bc9dac`](#insn-00bc9dac) 範囲 `[['00bc9dac', '00bc9dd3']]`
  - `CONDITIONAL_JUMP` [`00bc9dd0`](#insn-00bc9dd0) → [`00bc9dec`](#insn-00bc9dec)
  - `FALL_THROUGH` [`00bc9dd0`](#insn-00bc9dd0) → [`00bc9dd4`](#insn-00bc9dd4)
- ブロック [`00bc9dd4`](#insn-00bc9dd4) 範囲 `[['00bc9dd4', '00bc9deb']]`
  - `UNCONDITIONAL_JUMP` [`00bc9de8`](#insn-00bc9de8) → [`00bca350`](#insn-00bca350)
- ブロック [`00bc9dec`](#insn-00bc9dec) 範囲 `[['00bc9dec', '00bc9e0b']]`
  - `CONDITIONAL_JUMP` [`00bc9e08`](#insn-00bc9e08) → [`00bca328`](#insn-00bca328)
  - `FALL_THROUGH` [`00bc9e08`](#insn-00bc9e08) → [`00bc9e0c`](#insn-00bc9e0c)
- ブロック [`00bc9e0c`](#insn-00bc9e0c) 範囲 `[['00bc9e0c', '00bc9e1f']]`
  - `FALL_THROUGH` [`00bc9e1c`](#insn-00bc9e1c) → [`00bc9e20`](#insn-00bc9e20)
- ブロック [`00bc9e20`](#insn-00bc9e20) 範囲 `[['00bc9e20', '00bc9e6b']]`
  - `CONDITIONAL_JUMP` [`00bc9e68`](#insn-00bc9e68) → [`00bca1e4`](#insn-00bca1e4)
  - `FALL_THROUGH` [`00bc9e68`](#insn-00bc9e68) → [`00bc9e6c`](#insn-00bc9e6c)
- ブロック [`00bc9e6c`](#insn-00bc9e6c) 範囲 `[['00bc9e6c', '00bc9e77']]`
  - `CONDITIONAL_JUMP` [`00bc9e74`](#insn-00bc9e74) → [`00bca1e4`](#insn-00bca1e4)
  - `FALL_THROUGH` [`00bc9e74`](#insn-00bc9e74) → [`00bc9e78`](#insn-00bc9e78)
- ブロック [`00bc9e78`](#insn-00bc9e78) 範囲 `[['00bc9e78', '00bc9e8b']]`
  - `CONDITIONAL_JUMP` [`00bc9e88`](#insn-00bc9e88) → [`00bca0f0`](#insn-00bca0f0)
  - `FALL_THROUGH` [`00bc9e88`](#insn-00bc9e88) → [`00bc9e8c`](#insn-00bc9e8c)
- ブロック [`00bc9e8c`](#insn-00bc9e8c) 範囲 `[['00bc9e8c', '00bc9eaf']]`
  - `CONDITIONAL_JUMP` [`00bc9eac`](#insn-00bc9eac) → [`00bca0f0`](#insn-00bca0f0)
  - `FALL_THROUGH` [`00bc9eac`](#insn-00bc9eac) → [`00bc9eb0`](#insn-00bc9eb0)
- ブロック [`00bc9eb0`](#insn-00bc9eb0) 範囲 `[['00bc9eb0', '00bc9edf']]`
  - `CONDITIONAL_JUMP` [`00bc9edc`](#insn-00bc9edc) → [`00bca230`](#insn-00bca230)
  - `FALL_THROUGH` [`00bc9edc`](#insn-00bc9edc) → [`00bc9ee0`](#insn-00bc9ee0)
- ブロック [`00bc9ee0`](#insn-00bc9ee0) 範囲 `[['00bc9ee0', '00bc9f4b']]`
  - `CONDITIONAL_JUMP` [`00bc9f48`](#insn-00bc9f48) → [`00bca248`](#insn-00bca248)
  - `FALL_THROUGH` [`00bc9f48`](#insn-00bc9f48) → [`00bc9f4c`](#insn-00bc9f4c)
- ブロック [`00bc9f4c`](#insn-00bc9f4c) 範囲 `[['00bc9f4c', '00bc9f57']]`
  - `FALL_THROUGH` [`00bc9f54`](#insn-00bc9f54) → [`00bc9f58`](#insn-00bc9f58)
- ブロック [`00bc9f58`](#insn-00bc9f58) 範囲 `[['00bc9f58', '00bc9fb7']]`
  - `CONDITIONAL_JUMP` [`00bc9fb4`](#insn-00bc9fb4) → [`00bca260`](#insn-00bca260)
  - `FALL_THROUGH` [`00bc9fb4`](#insn-00bc9fb4) → [`00bc9fb8`](#insn-00bc9fb8)
- ブロック [`00bc9fb8`](#insn-00bc9fb8) 範囲 `[['00bc9fb8', '00bc9fdf']]`
  - `FALL_THROUGH` [`00bc9fdc`](#insn-00bc9fdc) → [`00bc9fe0`](#insn-00bc9fe0)
- ブロック [`00bc9fe0`](#insn-00bc9fe0) 範囲 `[['00bc9fe0', '00bca02f']]`
  - `CONDITIONAL_JUMP` [`00bca02c`](#insn-00bca02c) → [`00bca280`](#insn-00bca280)
  - `FALL_THROUGH` [`00bca02c`](#insn-00bca02c) → [`00bca030`](#insn-00bca030)
- ブロック [`00bca030`](#insn-00bca030) 範囲 `[['00bca030', '00bca0a7']]`
  - `CONDITIONAL_JUMP` [`00bca0a4`](#insn-00bca0a4) → [`00bca2bc`](#insn-00bca2bc)
  - `FALL_THROUGH` [`00bca0a4`](#insn-00bca0a4) → [`00bca0a8`](#insn-00bca0a8)
- ブロック [`00bca0a8`](#insn-00bca0a8) 範囲 `[['00bca0a8', '00bca0ef']]`
  - `FALL_THROUGH` [`00bca0ec`](#insn-00bca0ec) → [`00bca0f0`](#insn-00bca0f0)
- ブロック [`00bca0f0`](#insn-00bca0f0) 範囲 `[['00bca0f0', '00bca0f7']]`
  - `FALL_THROUGH` [`00bca0f4`](#insn-00bca0f4) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca0f8`](#insn-00bca0f8) 範囲 `[['00bca0f8', '00bca107']]`
  - `CONDITIONAL_JUMP` [`00bca104`](#insn-00bca104) → [`00bca11c`](#insn-00bca11c)
  - `FALL_THROUGH` [`00bca104`](#insn-00bca104) → [`00bca108`](#insn-00bca108)
- ブロック [`00bca108`](#insn-00bca108) 範囲 `[['00bca108', '00bca11b']]`
  - `UNCONDITIONAL_JUMP` [`00bca118`](#insn-00bca118) → [`00bca18c`](#insn-00bca18c)
- ブロック [`00bca11c`](#insn-00bca11c) 範囲 `[['00bca11c', '00bca127']]`
  - `CONDITIONAL_JUMP` [`00bca124`](#insn-00bca124) → [`00bca39c`](#insn-00bca39c)
  - `FALL_THROUGH` [`00bca124`](#insn-00bca124) → [`00bca128`](#insn-00bca128)
- ブロック [`00bca128`](#insn-00bca128) 範囲 `[['00bca128', '00bca133']]`
  - `CONDITIONAL_JUMP` [`00bca130`](#insn-00bca130) → [`00bca148`](#insn-00bca148)
  - `FALL_THROUGH` [`00bca130`](#insn-00bca130) → [`00bca134`](#insn-00bca134)
- ブロック [`00bca134`](#insn-00bca134) 範囲 `[['00bca134', '00bca143']]`
  - `CONDITIONAL_JUMP` [`00bca140`](#insn-00bca140) → [`00bca174`](#insn-00bca174)
  - `FALL_THROUGH` [`00bca140`](#insn-00bca140) → [`00bca144`](#insn-00bca144)
- ブロック [`00bca144`](#insn-00bca144) 範囲 `[['00bca144', '00bca147']]`
  - `UNCONDITIONAL_JUMP` [`00bca144`](#insn-00bca144) → [`00bca184`](#insn-00bca184)
- ブロック [`00bca148`](#insn-00bca148) 範囲 `[['00bca148', '00bca173']]`
  - `FALL_THROUGH` [`00bca170`](#insn-00bca170) → [`00bca174`](#insn-00bca174)
- ブロック [`00bca174`](#insn-00bca174) 範囲 `[['00bca174', '00bca183']]`
  - `FALL_THROUGH` [`00bca180`](#insn-00bca180) → [`00bca184`](#insn-00bca184)
- ブロック [`00bca184`](#insn-00bca184) 範囲 `[['00bca184', '00bca18b']]`
  - `FALL_THROUGH` [`00bca188`](#insn-00bca188) → [`00bca18c`](#insn-00bca18c)
- ブロック [`00bca18c`](#insn-00bca18c) 範囲 `[['00bca18c', '00bca1bf']]`
  - `CONDITIONAL_JUMP` [`00bca1bc`](#insn-00bca1bc) → [`00bca1c8`](#insn-00bca1c8)
  - `FALL_THROUGH` [`00bca1bc`](#insn-00bca1bc) → [`00bca1c0`](#insn-00bca1c0)
- ブロック [`00bca1c0`](#insn-00bca1c0) 範囲 `[['00bca1c0', '00bca1c7']]`
  - `FALL_THROUGH` [`00bca1c4`](#insn-00bca1c4) → [`00bca1c8`](#insn-00bca1c8)
- ブロック [`00bca1c8`](#insn-00bca1c8) 範囲 `[['00bca1c8', '00bca1db']]`
  - `CONDITIONAL_JUMP` [`00bca1d8`](#insn-00bca1d8) → [`00bca1e4`](#insn-00bca1e4)
  - `FALL_THROUGH` [`00bca1d8`](#insn-00bca1d8) → [`00bca1dc`](#insn-00bca1dc)
- ブロック [`00bca1dc`](#insn-00bca1dc) 範囲 `[['00bca1dc', '00bca1e3']]`
  - `FALL_THROUGH` [`00bca1e0`](#insn-00bca1e0) → [`00bca1e4`](#insn-00bca1e4)
- ブロック [`00bca1e4`](#insn-00bca1e4) 範囲 `[['00bca1e4', '00bca22b']]`
  - `CONDITIONAL_JUMP` [`00bca228`](#insn-00bca228) → [`00bc9e20`](#insn-00bc9e20)
  - `FALL_THROUGH` [`00bca228`](#insn-00bca228) → [`00bca22c`](#insn-00bca22c)
- ブロック [`00bca22c`](#insn-00bca22c) 範囲 `[['00bca22c', '00bca22f']]`
  - `UNCONDITIONAL_JUMP` [`00bca22c`](#insn-00bca22c) → [`00bca328`](#insn-00bca328)
- ブロック [`00bca230`](#insn-00bca230) 範囲 `[['00bca230', '00bca247']]`
  - `UNCONDITIONAL_JUMP` [`00bca244`](#insn-00bca244) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca248`](#insn-00bca248) 範囲 `[['00bca248', '00bca25f']]`
  - `UNCONDITIONAL_JUMP` [`00bca25c`](#insn-00bca25c) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca260`](#insn-00bca260) 範囲 `[['00bca260', '00bca27f']]`
  - `UNCONDITIONAL_JUMP` [`00bca27c`](#insn-00bca27c) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca280`](#insn-00bca280) 範囲 `[['00bca280', '00bca2af']]`
  - `CONDITIONAL_JUMP` [`00bca2ac`](#insn-00bca2ac) → [`00bca0f8`](#insn-00bca0f8)
  - `FALL_THROUGH` [`00bca2ac`](#insn-00bca2ac) → [`00bca2b0`](#insn-00bca2b0)
- ブロック [`00bca2b0`](#insn-00bca2b0) 範囲 `[['00bca2b0', '00bca2bb']]`
  - `UNCONDITIONAL_JUMP` [`00bca2b8`](#insn-00bca2b8) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca2bc`](#insn-00bca2bc) 範囲 `[['00bca2bc', '00bca317']]`
  - `CONDITIONAL_JUMP` [`00bca314`](#insn-00bca314) → [`00bca320`](#insn-00bca320)
  - `FALL_THROUGH` [`00bca314`](#insn-00bca314) → [`00bca318`](#insn-00bca318)
- ブロック [`00bca318`](#insn-00bca318) 範囲 `[['00bca318', '00bca31f']]`
  - `FALL_THROUGH` [`00bca31c`](#insn-00bca31c) → [`00bca320`](#insn-00bca320)
- ブロック [`00bca320`](#insn-00bca320) 範囲 `[['00bca320', '00bca327']]`
  - `UNCONDITIONAL_JUMP` [`00bca324`](#insn-00bca324) → [`00bca0f8`](#insn-00bca0f8)
- ブロック [`00bca328`](#insn-00bca328) 範囲 `[['00bca328', '00bca34f']]`
  - `FALL_THROUGH` [`00bca34c`](#insn-00bca34c) → [`00bca350`](#insn-00bca350)
- ブロック [`00bca350`](#insn-00bca350) 範囲 `[['00bca350', '00bca363']]`
  - `FALL_THROUGH` [`00bca360`](#insn-00bca360) → [`00bca364`](#insn-00bca364)
- ブロック [`00bca364`](#insn-00bca364) 範囲 `[['00bca364', '00bca373']]`
  - `CONDITIONAL_JUMP` [`00bca370`](#insn-00bca370) → [`00bca398`](#insn-00bca398)
  - `FALL_THROUGH` [`00bca370`](#insn-00bca370) → [`00bca374`](#insn-00bca374)
- ブロック [`00bca374`](#insn-00bca374) 範囲 `[['00bca374', '00bca397']]`
- ブロック [`00bca398`](#insn-00bca398) 範囲 `[['00bca398', '00bca39b']]`
- ブロック [`00bca39c`](#insn-00bca39c) 範囲 `[['00bca39c', '00bca3ab']]`
  - `UNCONDITIONAL_JUMP` [`00bca3a8`](#insn-00bca3a8) → [`00bca434`](#insn-00bca434)
- ブロック [`00bca434`](#insn-00bca434) 範囲 `[['00bca434', '00bca443']]`
  - `UNCONDITIONAL_JUMP` [`00bca440`](#insn-00bca440) → [`00bca454`](#insn-00bca454)
- ブロック [`00bca454`](#insn-00bca454) 範囲 `[['00bca454', '00bca45b']]`
  - `CONDITIONAL_JUMP` [`00bca458`](#insn-00bca458) → [`00bca474`](#insn-00bca474)
  - `FALL_THROUGH` [`00bca458`](#insn-00bca458) → [`00bca45c`](#insn-00bca45c)
- ブロック [`00bca45c`](#insn-00bca45c) 範囲 `[['00bca45c', '00bca467']]`
  - `UNCONDITIONAL_JUMP` [`00bca464`](#insn-00bca464) → [`00bca474`](#insn-00bca474)
- ブロック [`00bca474`](#insn-00bca474) 範囲 `[['00bca474', '00bca487']]`

## 命令位置別の参照

- [`00bc9cf0`](#insn-00bc9cf0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cf4`](#insn-00bc9cf4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cf8`](#insn-00bc9cf8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cfc`](#insn-00bc9cfc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d00`](#insn-00bc9d00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d04`](#insn-00bc9d04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d08`](#insn-00bc9d08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d24`](#insn-00bc9d24) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d38`](#insn-00bc9d38) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d44`](#insn-00bc9d44) → `01127830`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9d4c`](#insn-00bc9d4c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d58`](#insn-00bc9d58) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d68`](#insn-00bc9d68) → [`00bca364`](#insn-00bca364) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d70`](#insn-00bc9d70) → [`00c5c2b0`](../00c5c/00c5c2b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2b0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d80`](#insn-00bc9d80) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d8c`](#insn-00bc9d8c) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d90`](#insn-00bc9d90) → [`00bc9dac`](#insn-00bc9dac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9da8`](#insn-00bc9da8) → [`00bca350`](#insn-00bca350) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9db0`](#insn-00bc9db0) → [`00c5c830`](../00c5c/00c5c830.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c830` · 推定シンボル `None` · 推定型 `None`
- [`00bc9dc0`](#insn-00bc9dc0) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bc9dcc`](#insn-00bc9dcc) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bc9dd0`](#insn-00bc9dd0) → [`00bc9dec`](#insn-00bc9dec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9de8`](#insn-00bc9de8) → [`00bca350`](#insn-00bca350) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9df0`](#insn-00bc9df0) → [`00c5c890`](../00c5c/00c5c890.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c890` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e00`](#insn-00bc9e00) → [`00497db8`](../00497/00497db8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497db8` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e08`](#insn-00bc9e08) → [`00bca328`](#insn-00bca328) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e18`](#insn-00bc9e18) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e1c`](#insn-00bc9e1c) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e24`](#insn-00bc9e24) → [`00c5c890`](../00c5c/00c5c890.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c890` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e34`](#insn-00bc9e34) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e40`](#insn-00bc9e40) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e4c`](#insn-00bc9e4c) → [`00c5c2b0`](../00c5c/00c5c2b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2b0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e60`](#insn-00bc9e60) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e68`](#insn-00bc9e68) → [`00bca1e4`](#insn-00bca1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e70`](#insn-00bc9e70) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e74`](#insn-00bc9e74) → [`00bca1e4`](#insn-00bca1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e84`](#insn-00bc9e84) → [`00c5c250`](../00c5c/00c5c250.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c250` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e88`](#insn-00bc9e88) → [`00bca0f0`](#insn-00bca0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9e94`](#insn-00bc9e94) → `01127860`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9eac`](#insn-00bc9eac) → [`00bca0f0`](#insn-00bca0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9eb4`](#insn-00bc9eb4) → `01127870`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9ec0`](#insn-00bc9ec0) → [`0058f90c`](../0058f/0058f90c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0058f90c` · 推定シンボル `None` · 推定型 `None`
- [`00bc9edc`](#insn-00bc9edc) → [`00bca230`](#insn-00bca230) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9f0c`](#insn-00bc9f0c) → `002a0cc9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9f10`](#insn-00bc9f10) → `002b16f1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9f14`](#insn-00bc9f14) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bc9f18`](#insn-00bc9f18) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9f20`](#insn-00bc9f20) → `01127878`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9f2c`](#insn-00bc9f2c) → [`00c5c560`](../00c5c/00c5c560.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c560` · 推定シンボル `None` · 推定型 `None`
- [`00bc9f48`](#insn-00bc9f48) → [`00bca248`](#insn-00bca248) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9f78`](#insn-00bc9f78) → `002a0cc9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9f7c`](#insn-00bc9f7c) → `002b16f1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9f80`](#insn-00bc9f80) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bc9f84`](#insn-00bc9f84) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9f8c`](#insn-00bc9f8c) → `01127890`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9f98`](#insn-00bc9f98) → [`00497db8`](../00497/00497db8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497db8` · 推定シンボル `None` · 推定型 `None`
- [`00bc9fb4`](#insn-00bc9fb4) → [`00bca260`](#insn-00bca260) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9fe4`](#insn-00bc9fe4) → `002a0cc9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9fe8`](#insn-00bc9fe8) → `002b16f1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9fec`](#insn-00bc9fec) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bc9ff0`](#insn-00bc9ff0) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9ff8`](#insn-00bc9ff8) → `01127880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bca004`](#insn-00bca004) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bca010`](#insn-00bca010) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bca02c`](#insn-00bca02c) → [`00bca280`](#insn-00bca280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca05c`](#insn-00bca05c) → `002a0cc9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bca060`](#insn-00bca060) → `002a961b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bca064`](#insn-00bca064) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bca068`](#insn-00bca068) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bca070`](#insn-00bca070) → `01127888`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bca07c`](#insn-00bca07c) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bca088`](#insn-00bca088) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bca0a4`](#insn-00bca0a4) → [`00bca2bc`](#insn-00bca2bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca0d4`](#insn-00bca0d4) → `002a0cc9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bca0d8`](#insn-00bca0d8) → `002b7fc7`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bca0dc`](#insn-00bca0dc) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bca0e0`](#insn-00bca0e0) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bca0e8`](#insn-00bca0e8) → `002aa927`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bca0ec`](#insn-00bca0ec) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bca0f0`](#insn-00bca0f0) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca0f4`](#insn-00bca0f4) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca0f8`](#insn-00bca0f8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca0fc`](#insn-00bca0fc) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca100`](#insn-00bca100) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca104`](#insn-00bca104) → [`00bca11c`](#insn-00bca11c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca108`](#insn-00bca108) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca10c`](#insn-00bca10c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca110`](#insn-00bca110) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca114`](#insn-00bca114) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca118`](#insn-00bca118) → [`00bca18c`](#insn-00bca18c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca11c`](#insn-00bca11c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca124`](#insn-00bca124) → [`00bca39c`](#insn-00bca39c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca128`](#insn-00bca128) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca130`](#insn-00bca130) → [`00bca148`](#insn-00bca148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca134`](#insn-00bca134) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca13c`](#insn-00bca13c) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca140`](#insn-00bca140) → [`00bca174`](#insn-00bca174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca144`](#insn-00bca144) → [`00bca184`](#insn-00bca184) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca158`](#insn-00bca158) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bca164`](#insn-00bca164) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca16c`](#insn-00bca16c) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca170`](#insn-00bca170) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca180`](#insn-00bca180) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bca184`](#insn-00bca184) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca18c`](#insn-00bca18c) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca190`](#insn-00bca190) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca198`](#insn-00bca198) → [`00c5bc20`](../00c5b/00c5bc20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bc20` · 推定シンボル `None` · 推定型 `None`
- [`00bca1a8`](#insn-00bca1a8) → [`00c5ec90`](../00c5e/00c5ec90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ec90` · 推定シンボル `None` · 推定型 `None`
- [`00bca1ac`](#insn-00bca1ac) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1b4`](#insn-00bca1b4) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca1b8`](#insn-00bca1b8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1bc`](#insn-00bca1bc) → [`00bca1c8`](#insn-00bca1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1c0`](#insn-00bca1c0) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1c4`](#insn-00bca1c4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bca1d0`](#insn-00bca1d0) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca1d4`](#insn-00bca1d4) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1d8`](#insn-00bca1d8) → [`00bca1e4`](#insn-00bca1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1dc`](#insn-00bca1dc) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca1e0`](#insn-00bca1e0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bca210`](#insn-00bca210) → [`00c5c890`](../00c5c/00c5c890.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c890` · 推定シンボル `None` · 推定型 `None`
- [`00bca220`](#insn-00bca220) → [`00497db8`](../00497/00497db8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497db8` · 推定シンボル `None` · 推定型 `None`
- [`00bca228`](#insn-00bca228) → [`00bc9e20`](#insn-00bc9e20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca22c`](#insn-00bca22c) → [`00bca328`](#insn-00bca328) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca230`](#insn-00bca230) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca23c`](#insn-00bca23c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca240`](#insn-00bca240) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca244`](#insn-00bca244) → [`00bca0f8`](#insn-00bca0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca248`](#insn-00bca248) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca254`](#insn-00bca254) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca258`](#insn-00bca258) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca25c`](#insn-00bca25c) → [`00bca0f8`](#insn-00bca0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca260`](#insn-00bca260) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca26c`](#insn-00bca26c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca278`](#insn-00bca278) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca27c`](#insn-00bca27c) → [`00bca0f8`](#insn-00bca0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca290`](#insn-00bca290) → [`00c5c6c0`](../00c5c/00c5c6c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c6c0` · 推定シンボル `None` · 推定型 `None`
- [`00bca294`](#insn-00bca294) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2a4`](#insn-00bca2a4) → [`00c5c8b0`](../00c5c/00c5c8b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8b0` · 推定シンボル `None` · 推定型 `None`
- [`00bca2a8`](#insn-00bca2a8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2ac`](#insn-00bca2ac) → [`00bca0f8`](#insn-00bca0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2b0`](#insn-00bca2b0) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2b4`](#insn-00bca2b4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bca2b8`](#insn-00bca2b8) → [`00bca0f8`](#insn-00bca0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2cc`](#insn-00bca2cc) → [`00c5c7a0`](../00c5c/00c5c7a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c7a0` · 推定シンボル `None` · 推定型 `None`
- [`00bca2d0`](#insn-00bca2d0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2d4`](#insn-00bca2d4) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2d8`](#insn-00bca2d8) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca2e4`](#insn-00bca2e4) → [`00c5d180`](../00c5d/00c5d180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d180` · 推定シンボル `None` · 推定型 `None`
- [`00bca2f4`](#insn-00bca2f4) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bca300`](#insn-00bca300) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca308`](#insn-00bca308) → [`00c5c8c0`](../00c5c/00c5c8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8c0` · 推定シンボル `None` · 推定型 `None`
- [`00bca30c`](#insn-00bca30c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca310`](#insn-00bca310) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca314`](#insn-00bca314) → [`00bca320`](#insn-00bca320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca318`](#insn-00bca318) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca31c`](#insn-00bca31c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bca320`](#insn-00bca320) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca324`](#insn-00bca324) → [`00bca0f8`](#insn-00bca0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca368`](#insn-00bca368) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca370`](#insn-00bca370) → [`00bca398`](#insn-00bca398) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca374`](#insn-00bca374) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca378`](#insn-00bca378) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca37c`](#insn-00bca37c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca380`](#insn-00bca380) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca384`](#insn-00bca384) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca388`](#insn-00bca388) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca38c`](#insn-00bca38c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca398`](#insn-00bca398) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`
- [`00bca3a0`](#insn-00bca3a0) → [`00c5c3c0`](../00c5c/00c5c3c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3c0` · 推定シンボル `None` · 推定型 `None`
- [`00bca3a8`](#insn-00bca3a8) → [`00bca434`](#insn-00bca434) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca43c`](#insn-00bca43c) → [`00c5bb60`](../00c5b/00c5bb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb60` · 推定シンボル `None` · 推定型 `None`
- [`00bca440`](#insn-00bca440) → [`00bca454`](#insn-00bca454) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca454`](#insn-00bca454) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca458`](#insn-00bca458) → [`00bca474`](#insn-00bca474) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca45c`](#insn-00bca45c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca460`](#insn-00bca460) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bca464`](#insn-00bca464) → [`00bca474`](#insn-00bca474) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca474`](#insn-00bca474) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bca47c`](#insn-00bca47c) → [`00880410`](../00880/00880410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00880410` · 推定シンボル `None` · 推定型 `None`
- [`00bca484`](#insn-00bca484) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc9cf0`](#insn-00bc9cf0)

~~~json
{
  "source": "00bc9cf0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cf4`](#insn-00bc9cf4)

~~~json
{
  "source": "00bc9cf4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cf8`](#insn-00bc9cf8)

~~~json
{
  "source": "00bc9cf8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cfc`](#insn-00bc9cfc)

~~~json
{
  "source": "00bc9cfc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d00`](#insn-00bc9d00)

~~~json
{
  "source": "00bc9d00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d04`](#insn-00bc9d04)

~~~json
{
  "source": "00bc9d04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d08`](#insn-00bc9d08)

~~~json
{
  "source": "00bc9d08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d24`](#insn-00bc9d24)

~~~json
{
  "source": "00bc9d24",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d38`](#insn-00bc9d38)

~~~json
{
  "source": "00bc9d38",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d44`](#insn-00bc9d44)

~~~json
{
  "source": "00bc9d44",
  "target": "01127830",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127830",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9d4c`](#insn-00bc9d4c)

~~~json
{
  "source": "00bc9d4c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d58`](#insn-00bc9d58)

~~~json
{
  "source": "00bc9d58",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d68`](#insn-00bc9d68)

~~~json
{
  "source": "00bc9d68",
  "target": "00bca364",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d70`](#insn-00bc9d70)

~~~json
{
  "source": "00bc9d70",
  "target": "00c5c2b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d80`](#insn-00bc9d80)

~~~json
{
  "source": "00bc9d80",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d8c`](#insn-00bc9d8c)

~~~json
{
  "source": "00bc9d8c",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d90`](#insn-00bc9d90)

~~~json
{
  "source": "00bc9d90",
  "target": "00bc9dac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9da8`](#insn-00bc9da8)

~~~json
{
  "source": "00bc9da8",
  "target": "00bca350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9db0`](#insn-00bc9db0)

~~~json
{
  "source": "00bc9db0",
  "target": "00c5c830",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9dc0`](#insn-00bc9dc0)

~~~json
{
  "source": "00bc9dc0",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9dcc`](#insn-00bc9dcc)

~~~json
{
  "source": "00bc9dcc",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9dd0`](#insn-00bc9dd0)

~~~json
{
  "source": "00bc9dd0",
  "target": "00bc9dec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9de8`](#insn-00bc9de8)

~~~json
{
  "source": "00bc9de8",
  "target": "00bca350",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9df0`](#insn-00bc9df0)

~~~json
{
  "source": "00bc9df0",
  "target": "00c5c890",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e00`](#insn-00bc9e00)

~~~json
{
  "source": "00bc9e00",
  "target": "00497db8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e08`](#insn-00bc9e08)

~~~json
{
  "source": "00bc9e08",
  "target": "00bca328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e18`](#insn-00bc9e18)

~~~json
{
  "source": "00bc9e18",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e1c`](#insn-00bc9e1c)

~~~json
{
  "source": "00bc9e1c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e24`](#insn-00bc9e24)

~~~json
{
  "source": "00bc9e24",
  "target": "00c5c890",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e34`](#insn-00bc9e34)

~~~json
{
  "source": "00bc9e34",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e40`](#insn-00bc9e40)

~~~json
{
  "source": "00bc9e40",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e4c`](#insn-00bc9e4c)

~~~json
{
  "source": "00bc9e4c",
  "target": "00c5c2b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e60`](#insn-00bc9e60)

~~~json
{
  "source": "00bc9e60",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e68`](#insn-00bc9e68)

~~~json
{
  "source": "00bc9e68",
  "target": "00bca1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e70`](#insn-00bc9e70)

~~~json
{
  "source": "00bc9e70",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e74`](#insn-00bc9e74)

~~~json
{
  "source": "00bc9e74",
  "target": "00bca1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e84`](#insn-00bc9e84)

~~~json
{
  "source": "00bc9e84",
  "target": "00c5c250",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9e88`](#insn-00bc9e88)

~~~json
{
  "source": "00bc9e88",
  "target": "00bca0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9e94`](#insn-00bc9e94)

~~~json
{
  "source": "00bc9e94",
  "target": "01127860",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127860",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9eac`](#insn-00bc9eac)

~~~json
{
  "source": "00bc9eac",
  "target": "00bca0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9eb4`](#insn-00bc9eb4)

~~~json
{
  "source": "00bc9eb4",
  "target": "01127870",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127870",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9ec0`](#insn-00bc9ec0)

~~~json
{
  "source": "00bc9ec0",
  "target": "0058f90c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9edc`](#insn-00bc9edc)

~~~json
{
  "source": "00bc9edc",
  "target": "00bca230",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9f0c`](#insn-00bc9f0c)

~~~json
{
  "source": "00bc9f0c",
  "target": "002a0cc9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0cc9",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a0cc9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc9f10`](#insn-00bc9f10)

~~~json
{
  "source": "00bc9f10",
  "target": "002b16f1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b16f1",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "635f7479706500",
  "capture_start": "002b16f1",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9f14`](#insn-00bc9f14)

~~~json
{
  "source": "00bc9f14",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9f18`](#insn-00bc9f18)

~~~json
{
  "source": "00bc9f18",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9f20`](#insn-00bc9f20)

~~~json
{
  "source": "00bc9f20",
  "target": "01127878",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127878",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9f2c`](#insn-00bc9f2c)

~~~json
{
  "source": "00bc9f2c",
  "target": "00c5c560",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9f48`](#insn-00bc9f48)

~~~json
{
  "source": "00bc9f48",
  "target": "00bca248",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9f78`](#insn-00bc9f78)

~~~json
{
  "source": "00bc9f78",
  "target": "002a0cc9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0cc9",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a0cc9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc9f7c`](#insn-00bc9f7c)

~~~json
{
  "source": "00bc9f7c",
  "target": "002b16f1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b16f1",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "635f7479706500",
  "capture_start": "002b16f1",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9f80`](#insn-00bc9f80)

~~~json
{
  "source": "00bc9f80",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9f84`](#insn-00bc9f84)

~~~json
{
  "source": "00bc9f84",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9f8c`](#insn-00bc9f8c)

~~~json
{
  "source": "00bc9f8c",
  "target": "01127890",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127890",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9f98`](#insn-00bc9f98)

~~~json
{
  "source": "00bc9f98",
  "target": "00497db8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9fb4`](#insn-00bc9fb4)

~~~json
{
  "source": "00bc9fb4",
  "target": "00bca260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9fe4`](#insn-00bc9fe4)

~~~json
{
  "source": "00bc9fe4",
  "target": "002a0cc9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0cc9",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a0cc9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc9fe8`](#insn-00bc9fe8)

~~~json
{
  "source": "00bc9fe8",
  "target": "002b16f1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b16f1",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "635f7479706500",
  "capture_start": "002b16f1",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9fec`](#insn-00bc9fec)

~~~json
{
  "source": "00bc9fec",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9ff0`](#insn-00bc9ff0)

~~~json
{
  "source": "00bc9ff0",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9ff8`](#insn-00bc9ff8)

~~~json
{
  "source": "00bc9ff8",
  "target": "01127880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127880",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bca004`](#insn-00bca004)

~~~json
{
  "source": "00bca004",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca010`](#insn-00bca010)

~~~json
{
  "source": "00bca010",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca02c`](#insn-00bca02c)

~~~json
{
  "source": "00bca02c",
  "target": "00bca280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca05c`](#insn-00bca05c)

~~~json
{
  "source": "00bca05c",
  "target": "002a0cc9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0cc9",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a0cc9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bca060`](#insn-00bca060)

~~~json
{
  "source": "00bca060",
  "target": "002a961b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a961b",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "737472696e6700",
  "capture_start": "002a961b",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bca064`](#insn-00bca064)

~~~json
{
  "source": "00bca064",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bca068`](#insn-00bca068)

~~~json
{
  "source": "00bca068",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca070`](#insn-00bca070)

~~~json
{
  "source": "00bca070",
  "target": "01127888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bca07c`](#insn-00bca07c)

~~~json
{
  "source": "00bca07c",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca088`](#insn-00bca088)

~~~json
{
  "source": "00bca088",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca0a4`](#insn-00bca0a4)

~~~json
{
  "source": "00bca0a4",
  "target": "00bca2bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca0d4`](#insn-00bca0d4)

~~~json
{
  "source": "00bca0d4",
  "target": "002a0cc9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0cc9",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a0cc9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bca0d8`](#insn-00bca0d8)

~~~json
{
  "source": "00bca0d8",
  "target": "002b7fc7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7fc7",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "766563746f7200",
  "capture_start": "002b7fc7",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bca0dc`](#insn-00bca0dc)

~~~json
{
  "source": "00bca0dc",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bca0e0`](#insn-00bca0e0)

~~~json
{
  "source": "00bca0e0",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca0e8`](#insn-00bca0e8)

~~~json
{
  "source": "00bca0e8",
  "target": "002aa927",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa927",
  "offset": 0,
  "size": 73,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a20556e61626c6520746f20636f6e76657274",
  "capture_start": "002aa927",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bca0ec`](#insn-00bca0ec)

~~~json
{
  "source": "00bca0ec",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca0f0`](#insn-00bca0f0)

~~~json
{
  "source": "00bca0f0",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca0f4`](#insn-00bca0f4)

~~~json
{
  "source": "00bca0f4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca0f8`](#insn-00bca0f8)

~~~json
{
  "source": "00bca0f8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca0fc`](#insn-00bca0fc)

~~~json
{
  "source": "00bca0fc",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca100`](#insn-00bca100)

~~~json
{
  "source": "00bca100",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca104`](#insn-00bca104)

~~~json
{
  "source": "00bca104",
  "target": "00bca11c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca108`](#insn-00bca108)

~~~json
{
  "source": "00bca108",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca10c`](#insn-00bca10c)

~~~json
{
  "source": "00bca10c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca110`](#insn-00bca110)

~~~json
{
  "source": "00bca110",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca114`](#insn-00bca114)

~~~json
{
  "source": "00bca114",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca118`](#insn-00bca118)

~~~json
{
  "source": "00bca118",
  "target": "00bca18c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca11c`](#insn-00bca11c)

~~~json
{
  "source": "00bca11c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca124`](#insn-00bca124)

~~~json
{
  "source": "00bca124",
  "target": "00bca39c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca128`](#insn-00bca128)

~~~json
{
  "source": "00bca128",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca130`](#insn-00bca130)

~~~json
{
  "source": "00bca130",
  "target": "00bca148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca134`](#insn-00bca134)

~~~json
{
  "source": "00bca134",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca13c`](#insn-00bca13c)

~~~json
{
  "source": "00bca13c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca140`](#insn-00bca140)

~~~json
{
  "source": "00bca140",
  "target": "00bca174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca144`](#insn-00bca144)

~~~json
{
  "source": "00bca144",
  "target": "00bca184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca158`](#insn-00bca158)

~~~json
{
  "source": "00bca158",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca164`](#insn-00bca164)

~~~json
{
  "source": "00bca164",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca16c`](#insn-00bca16c)

~~~json
{
  "source": "00bca16c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca170`](#insn-00bca170)

~~~json
{
  "source": "00bca170",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca180`](#insn-00bca180)

~~~json
{
  "source": "00bca180",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca184`](#insn-00bca184)

~~~json
{
  "source": "00bca184",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca18c`](#insn-00bca18c)

~~~json
{
  "source": "00bca18c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca190`](#insn-00bca190)

~~~json
{
  "source": "00bca190",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca198`](#insn-00bca198)

~~~json
{
  "source": "00bca198",
  "target": "00c5bc20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca1a8`](#insn-00bca1a8)

~~~json
{
  "source": "00bca1a8",
  "target": "00c5ec90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca1ac`](#insn-00bca1ac)

~~~json
{
  "source": "00bca1ac",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1b4`](#insn-00bca1b4)

~~~json
{
  "source": "00bca1b4",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca1b8`](#insn-00bca1b8)

~~~json
{
  "source": "00bca1b8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1bc`](#insn-00bca1bc)

~~~json
{
  "source": "00bca1bc",
  "target": "00bca1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1c0`](#insn-00bca1c0)

~~~json
{
  "source": "00bca1c0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1c4`](#insn-00bca1c4)

~~~json
{
  "source": "00bca1c4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca1d0`](#insn-00bca1d0)

~~~json
{
  "source": "00bca1d0",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca1d4`](#insn-00bca1d4)

~~~json
{
  "source": "00bca1d4",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1d8`](#insn-00bca1d8)

~~~json
{
  "source": "00bca1d8",
  "target": "00bca1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1dc`](#insn-00bca1dc)

~~~json
{
  "source": "00bca1dc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca1e0`](#insn-00bca1e0)

~~~json
{
  "source": "00bca1e0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca210`](#insn-00bca210)

~~~json
{
  "source": "00bca210",
  "target": "00c5c890",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca220`](#insn-00bca220)

~~~json
{
  "source": "00bca220",
  "target": "00497db8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca228`](#insn-00bca228)

~~~json
{
  "source": "00bca228",
  "target": "00bc9e20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca22c`](#insn-00bca22c)

~~~json
{
  "source": "00bca22c",
  "target": "00bca328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca230`](#insn-00bca230)

~~~json
{
  "source": "00bca230",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca23c`](#insn-00bca23c)

~~~json
{
  "source": "00bca23c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca240`](#insn-00bca240)

~~~json
{
  "source": "00bca240",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca244`](#insn-00bca244)

~~~json
{
  "source": "00bca244",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca248`](#insn-00bca248)

~~~json
{
  "source": "00bca248",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca254`](#insn-00bca254)

~~~json
{
  "source": "00bca254",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca258`](#insn-00bca258)

~~~json
{
  "source": "00bca258",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca25c`](#insn-00bca25c)

~~~json
{
  "source": "00bca25c",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca260`](#insn-00bca260)

~~~json
{
  "source": "00bca260",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca26c`](#insn-00bca26c)

~~~json
{
  "source": "00bca26c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca278`](#insn-00bca278)

~~~json
{
  "source": "00bca278",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca27c`](#insn-00bca27c)

~~~json
{
  "source": "00bca27c",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca290`](#insn-00bca290)

~~~json
{
  "source": "00bca290",
  "target": "00c5c6c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca294`](#insn-00bca294)

~~~json
{
  "source": "00bca294",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2a4`](#insn-00bca2a4)

~~~json
{
  "source": "00bca2a4",
  "target": "00c5c8b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca2a8`](#insn-00bca2a8)

~~~json
{
  "source": "00bca2a8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2ac`](#insn-00bca2ac)

~~~json
{
  "source": "00bca2ac",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2b0`](#insn-00bca2b0)

~~~json
{
  "source": "00bca2b0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2b4`](#insn-00bca2b4)

~~~json
{
  "source": "00bca2b4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca2b8`](#insn-00bca2b8)

~~~json
{
  "source": "00bca2b8",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2cc`](#insn-00bca2cc)

~~~json
{
  "source": "00bca2cc",
  "target": "00c5c7a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca2d0`](#insn-00bca2d0)

~~~json
{
  "source": "00bca2d0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2d4`](#insn-00bca2d4)

~~~json
{
  "source": "00bca2d4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2d8`](#insn-00bca2d8)

~~~json
{
  "source": "00bca2d8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca2e4`](#insn-00bca2e4)

~~~json
{
  "source": "00bca2e4",
  "target": "00c5d180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca2f4`](#insn-00bca2f4)

~~~json
{
  "source": "00bca2f4",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca300`](#insn-00bca300)

~~~json
{
  "source": "00bca300",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca308`](#insn-00bca308)

~~~json
{
  "source": "00bca308",
  "target": "00c5c8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca30c`](#insn-00bca30c)

~~~json
{
  "source": "00bca30c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca310`](#insn-00bca310)

~~~json
{
  "source": "00bca310",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca314`](#insn-00bca314)

~~~json
{
  "source": "00bca314",
  "target": "00bca320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca318`](#insn-00bca318)

~~~json
{
  "source": "00bca318",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca31c`](#insn-00bca31c)

~~~json
{
  "source": "00bca31c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca320`](#insn-00bca320)

~~~json
{
  "source": "00bca320",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca324`](#insn-00bca324)

~~~json
{
  "source": "00bca324",
  "target": "00bca0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca368`](#insn-00bca368)

~~~json
{
  "source": "00bca368",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca370`](#insn-00bca370)

~~~json
{
  "source": "00bca370",
  "target": "00bca398",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca374`](#insn-00bca374)

~~~json
{
  "source": "00bca374",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca378`](#insn-00bca378)

~~~json
{
  "source": "00bca378",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca37c`](#insn-00bca37c)

~~~json
{
  "source": "00bca37c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca380`](#insn-00bca380)

~~~json
{
  "source": "00bca380",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca384`](#insn-00bca384)

~~~json
{
  "source": "00bca384",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca388`](#insn-00bca388)

~~~json
{
  "source": "00bca388",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca38c`](#insn-00bca38c)

~~~json
{
  "source": "00bca38c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca398`](#insn-00bca398)

~~~json
{
  "source": "00bca398",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca3a0`](#insn-00bca3a0)

~~~json
{
  "source": "00bca3a0",
  "target": "00c5c3c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca3a8`](#insn-00bca3a8)

~~~json
{
  "source": "00bca3a8",
  "target": "00bca434",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca43c`](#insn-00bca43c)

~~~json
{
  "source": "00bca43c",
  "target": "00c5bb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca440`](#insn-00bca440)

~~~json
{
  "source": "00bca440",
  "target": "00bca454",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca454`](#insn-00bca454)

~~~json
{
  "source": "00bca454",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca458`](#insn-00bca458)

~~~json
{
  "source": "00bca458",
  "target": "00bca474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca45c`](#insn-00bca45c)

~~~json
{
  "source": "00bca45c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca460`](#insn-00bca460)

~~~json
{
  "source": "00bca460",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca464`](#insn-00bca464)

~~~json
{
  "source": "00bca464",
  "target": "00bca474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca474`](#insn-00bca474)

~~~json
{
  "source": "00bca474",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bca47c`](#insn-00bca47c)

~~~json
{
  "source": "00bca47c",
  "target": "00880410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bca484`](#insn-00bca484)

~~~json
{
  "source": "00bca484",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
