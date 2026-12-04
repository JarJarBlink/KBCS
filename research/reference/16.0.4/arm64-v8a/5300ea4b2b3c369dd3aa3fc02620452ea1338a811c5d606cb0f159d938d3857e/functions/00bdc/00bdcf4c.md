# 00bdcf4c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdccc8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdccc8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-33ac3bd363129df793de377a0a5a643e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcf4c",
  "name": "FUN_00bdcf4c",
  "size": 576,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2d81ff03adf7261fdad3aed4137678366f539ad5f582b0e0c719ce9f3c270fd1",
  "source_text_sha256": "2d81ff03adf7261fdad3aed4137678366f539ad5f582b0e0c719ce9f3c270fd1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcf4c",
        "00bdd18b"
      ]
    ],
    "bytes_sha256": "356320e803646e387b14ab4147300f775d97f5b1956f7e76128fbc96d3b1fc49",
    "instruction_count": 144,
    "instruction_bytes": 576,
    "body_bytes": 576,
    "indirect": 13,
    "unresolved": 13
  }
}
~~~

## 呼び出し元

- [00bdcba8](../00bdc/00bdcba8.md)
- [00bdd18c](../00bdd/00bdd18c.md)
- [00bdd464](../00bdd/00bdd464.md)

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00589a64](../00589/00589a64.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bed0](../00c5b/00c5bed0.md)
- [00c5c2e0](../00c5c/00c5c2e0.md)
- [00c5c2f0](../00c5c/00c5c2f0.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c650](../00c5c/00c5c650.md)
- [00c5c750](../00c5c/00c5c750.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2540 bytes

~~~c

void FUN_00bdcf4c(undefined8 *param_1,byte *param_2)

{
  long lVar1;
  char cVar2;
  long *plVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  code *pcVar7;
  byte *pbVar8;
  undefined8 local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_1);
  pbVar8 = *(byte **)(param_2 + 0x10);
  if ((*param_2 & 1) == 0) {
    pbVar8 = param_2 + 1;
  }
  uVar4 = (**(code **)(*plVar3 + 0x538))(plVar3,pbVar8);
  uVar5 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                    (plVar3,DAT_01127e68,DAT_01127e80,uVar4,param_1[0x3f]);
  (**(code **)(*plVar3 + 0xb8))(plVar3,uVar4);
  cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
  if (cVar2 == '\0') {
    uVar4 = _ZN8firebase4util19StdVectorToJavaListEP7_JNIEnvRKNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
                      (plVar3,param_2 + 0x18);
    cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
    if (cVar2 == '\0') {
      uVar6 = FUN_00497ba4(plVar3,uVar5,DAT_01127f58,uVar4);
      (**(code **)(*plVar3 + 0xb8))(plVar3,uVar4);
      cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
      pcVar7 = *(code **)(*plVar3 + 0xb8);
      if (cVar2 == '\0') {
        (*pcVar7)(plVar3,uVar6);
        uVar4 = _ZN8firebase4util8hash_map8GetClassEv();
        uVar6 = _ZN8firebase4util8hash_map11GetMethodIdENS1_6MethodE(0);
        local_50 = FUN_00589a64(plVar3,uVar4,uVar6);
        _ZN8firebase4util15StdMapToJavaMapEP7_JNIEnvPP8_jobjectRKNSt6__ndk13mapINS6_12basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEESD_NS6_4lessISD_EENSB_INS6_4pairIKSD_SD_EEEEEE
                  (plVar3,&local_50,param_2 + 0x30);
        uVar4 = FUN_00497ba4(plVar3,uVar5,DAT_01127f50,local_50);
        (**(code **)(*plVar3 + 0xb8))(plVar3,local_50);
        cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
        pcVar7 = *(code **)(*plVar3 + 0xb8);
        if (cVar2 == '\0') {
          (*pcVar7)(plVar3,uVar4);
          uVar4 = FUN_00497ba4(plVar3,uVar5,DAT_01127f60);
          (**(code **)(*plVar3 + 0xb8))(plVar3,uVar5);
          cVar2 = (**(code **)(*plVar3 + 0x720))(plVar3);
          if (cVar2 != '\0') {
            uVar4 = 0;
          }
          goto LAB_00bdd10c;
        }
      }
      (*pcVar7)(plVar3,uVar5);
    }
  }
  uVar4 = 0;
LAB_00bdd10c:
  if (*(long *)(lVar1 + 0x28) != local_48) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail(uVar4);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcf4c"></a> `00bdcf4c` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bdcf50"></a> `00bdcf50` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcf54"></a> `00bdcf54` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdcf58"></a> `00bdcf58` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdcf5c"></a> `00bdcf5c` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdcf60"></a> `00bdcf60` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bdcf64"></a> `00bdcf64` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdcf68"></a> `00bdcf68` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00bdcf6c"></a> `00bdcf6c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdcf70"></a> `00bdcf70` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bdcf74"></a> `00bdcf74` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bdcf78"></a> `00bdcf78` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bdcf7c"></a> `00bdcf7c` | `0d fd 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcf80"></a> `00bdcf80` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdcf84"></a> `00bdcf84` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bdcf88"></a> `00bdcf88` | `aa 0a 40 f9` | ldr x10,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcf8c"></a> `00bdcf8c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdcf90"></a> `00bdcf90` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdcf94"></a> `00bdcf94` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcf98"></a> `00bdcf98` | `41 15 95 9a` | csinc x1,x10,x21,ne | `FALL_THROUGH`
<a id="insn-00bdcf9c"></a> `00bdcf9c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcfa0"></a> `00bdcfa0` | `48 2a 00 f0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdcfa4"></a> `00bdcfa4` | `49 2a 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdcfa8"></a> `00bdcfa8` | `01 35 47 f9` | ldr x1,[x8, #0xe68] | `FALL_THROUGH`
<a id="insn-00bdcfac"></a> `00bdcfac` | `22 41 47 f9` | ldr x2,[x9, #0xe80] | `FALL_THROUGH`
<a id="insn-00bdcfb0"></a> `00bdcfb0` | `84 fe 40 f9` | ldr x4,[x20, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bdcfb4"></a> `00bdcfb4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdcfb8"></a> `00bdcfb8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcfbc"></a> `00bdcfbc` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdcfc0"></a> `00bdcfc0` | `c4 fb 01 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcfc4"></a> `00bdcfc4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdcfc8"></a> `00bdcfc8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdcfcc"></a> `00bdcfcc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcfd0"></a> `00bdcfd0` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdcfd4"></a> `00bdcfd4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdcfd8"></a> `00bdcfd8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcfdc"></a> `00bdcfdc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdcfe0"></a> `00bdcfe0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcfe4"></a> `00bdcfe4` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bdcfe8"></a> `00bdcfe8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcfec"></a> `00bdcfec` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdcff0"></a> `00bdcff0` | `c1 08 00 54` | b.ne 0x00bdd108 | `CONDITIONAL_JUMP`
<a id="insn-00bdcff4"></a> `00bdcff4` | `a1 62 00 91` | add x1,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00bdcff8"></a> `00bdcff8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcffc"></a> `00bdcffc` | `d5 fd 01 94` | bl 0x00c5c750 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd000"></a> `00bdd000` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd004"></a> `00bdd004` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdd008"></a> `00bdd008` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd00c"></a> `00bdd00c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bdd010"></a> `00bdd010` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd014"></a> `00bdd014` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdd018"></a> `00bdd018` | `81 07 00 54` | b.ne 0x00bdd108 | `CONDITIONAL_JUMP`
<a id="insn-00bdd01c"></a> `00bdd01c` | `48 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdd020"></a> `00bdd020` | `02 ad 47 f9` | ldr x2,[x8, #0xf58] | `FALL_THROUGH`
<a id="insn-00bdd024"></a> `00bdd024` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd028"></a> `00bdd028` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdd02c"></a> `00bdd02c` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdd030"></a> `00bdd030` | `dd ea e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd034"></a> `00bdd034` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd038"></a> `00bdd038` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdd03c"></a> `00bdd03c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd040"></a> `00bdd040` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdd044"></a> `00bdd044` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdd048"></a> `00bdd048` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd04c"></a> `00bdd04c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd050"></a> `00bdd050` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd054"></a> `00bdd054` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bdd058"></a> `00bdd058` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd05c"></a> `00bdd05c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd060"></a> `00bdd060` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdd064"></a> `00bdd064` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdd068"></a> `00bdd068` | `a1 04 00 54` | b.ne 0x00bdd0fc | `CONDITIONAL_JUMP`
<a id="insn-00bdd06c"></a> `00bdd06c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd070"></a> `00bdd070` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdd074"></a> `00bdd074` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd078"></a> `00bdd078` | `9e fc 01 94` | bl 0x00c5c2f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd07c"></a> `00bdd07c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdd080"></a> `00bdd080` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdd084"></a> `00bdd084` | `97 fc 01 94` | bl 0x00c5c2e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd088"></a> `00bdd088` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00bdd08c"></a> `00bdd08c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd090"></a> `00bdd090` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdd094"></a> `00bdd094` | `74 b2 e6 97` | bl 0x00589a64 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd098"></a> `00bdd098` | `e0 03 00 f9` | str x0,[sp] | `FALL_THROUGH`
<a id="insn-00bdd09c"></a> `00bdd09c` | `a2 c2 00 91` | add x2,x21,#0x30 | `FALL_THROUGH`
<a id="insn-00bdd0a0"></a> `00bdd0a0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bdd0a4"></a> `00bdd0a4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd0a8"></a> `00bdd0a8` | `6a fd 01 94` | bl 0x00c5c650 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd0ac"></a> `00bdd0ac` | `48 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdd0b0"></a> `00bdd0b0` | `02 a9 47 f9` | ldr x2,[x8, #0xf50] | `FALL_THROUGH`
<a id="insn-00bdd0b4"></a> `00bdd0b4` | `e3 03 40 f9` | ldr x3,[sp] | `FALL_THROUGH`
<a id="insn-00bdd0b8"></a> `00bdd0b8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd0bc"></a> `00bdd0bc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdd0c0"></a> `00bdd0c0` | `b9 ea e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd0c4"></a> `00bdd0c4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd0c8"></a> `00bdd0c8` | `e1 03 40 f9` | ldr x1,[sp] | `FALL_THROUGH`
<a id="insn-00bdd0cc"></a> `00bdd0cc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdd0d0"></a> `00bdd0d0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd0d4"></a> `00bdd0d4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdd0d8"></a> `00bdd0d8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd0dc"></a> `00bdd0dc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd0e0"></a> `00bdd0e0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd0e4"></a> `00bdd0e4` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bdd0e8"></a> `00bdd0e8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd0ec"></a> `00bdd0ec` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd0f0"></a> `00bdd0f0` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdd0f4"></a> `00bdd0f4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdd0f8"></a> `00bdd0f8` | `e0 01 00 54` | b.eq 0x00bdd134 | `CONDITIONAL_JUMP`
<a id="insn-00bdd0fc"></a> `00bdd0fc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd100"></a> `00bdd100` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdd104"></a> `00bdd104` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd108"></a> `00bdd108` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bdd10c"></a> `00bdd10c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00bdd110"></a> `00bdd110` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bdd114"></a> `00bdd114` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bdd118"></a> `00bdd118` | `81 03 00 54` | b.ne 0x00bdd188 | `CONDITIONAL_JUMP`
<a id="insn-00bdd11c"></a> `00bdd11c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdd120"></a> `00bdd120` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdd124"></a> `00bdd124` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdd128"></a> `00bdd128` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdd12c"></a> `00bdd12c` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bdd130"></a> `00bdd130` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdd134"></a> `00bdd134` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd138"></a> `00bdd138` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdd13c"></a> `00bdd13c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd140"></a> `00bdd140` | `48 2a 00 d0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdd144"></a> `00bdd144` | `02 b1 47 f9` | ldr x2,[x8, #0xf60] | `FALL_THROUGH`
<a id="insn-00bdd148"></a> `00bdd148` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd14c"></a> `00bdd14c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdd150"></a> `00bdd150` | `95 ea e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdd154"></a> `00bdd154` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd158"></a> `00bdd158` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdd15c"></a> `00bdd15c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd160"></a> `00bdd160` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdd164"></a> `00bdd164` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdd168"></a> `00bdd168` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd16c"></a> `00bdd16c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bdd170"></a> `00bdd170` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdd174"></a> `00bdd174` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bdd178"></a> `00bdd178` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdd17c"></a> `00bdd17c` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdd180"></a> `00bdd180` | `a0 02 9f 9a` | csel x0,x21,xzr,eq | `FALL_THROUGH`
<a id="insn-00bdd184"></a> `00bdd184` | `e2 ff ff 17` | b 0x00bdd10c | `UNCONDITIONAL_JUMP`
<a id="insn-00bdd188"></a> `00bdd188` | `22 f0 01 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcf4c`](#insn-00bdcf4c) 範囲 `[['00bdcf4c', '00bdcff3']]`
  - `CONDITIONAL_JUMP` [`00bdcff0`](#insn-00bdcff0) → [`00bdd108`](#insn-00bdd108)
  - `FALL_THROUGH` [`00bdcff0`](#insn-00bdcff0) → [`00bdcff4`](#insn-00bdcff4)
- ブロック [`00bdcff4`](#insn-00bdcff4) 範囲 `[['00bdcff4', '00bdd01b']]`
  - `CONDITIONAL_JUMP` [`00bdd018`](#insn-00bdd018) → [`00bdd108`](#insn-00bdd108)
  - `FALL_THROUGH` [`00bdd018`](#insn-00bdd018) → [`00bdd01c`](#insn-00bdd01c)
- ブロック [`00bdd01c`](#insn-00bdd01c) 範囲 `[['00bdd01c', '00bdd06b']]`
  - `CONDITIONAL_JUMP` [`00bdd068`](#insn-00bdd068) → [`00bdd0fc`](#insn-00bdd0fc)
  - `FALL_THROUGH` [`00bdd068`](#insn-00bdd068) → [`00bdd06c`](#insn-00bdd06c)
- ブロック [`00bdd06c`](#insn-00bdd06c) 範囲 `[['00bdd06c', '00bdd0fb']]`
  - `CONDITIONAL_JUMP` [`00bdd0f8`](#insn-00bdd0f8) → [`00bdd134`](#insn-00bdd134)
  - `FALL_THROUGH` [`00bdd0f8`](#insn-00bdd0f8) → [`00bdd0fc`](#insn-00bdd0fc)
- ブロック [`00bdd0fc`](#insn-00bdd0fc) 範囲 `[['00bdd0fc', '00bdd107']]`
  - `FALL_THROUGH` [`00bdd104`](#insn-00bdd104) → [`00bdd108`](#insn-00bdd108)
- ブロック [`00bdd108`](#insn-00bdd108) 範囲 `[['00bdd108', '00bdd10b']]`
  - `FALL_THROUGH` [`00bdd108`](#insn-00bdd108) → [`00bdd10c`](#insn-00bdd10c)
- ブロック [`00bdd10c`](#insn-00bdd10c) 範囲 `[['00bdd10c', '00bdd11b']]`
  - `CONDITIONAL_JUMP` [`00bdd118`](#insn-00bdd118) → [`00bdd188`](#insn-00bdd188)
  - `FALL_THROUGH` [`00bdd118`](#insn-00bdd118) → [`00bdd11c`](#insn-00bdd11c)
- ブロック [`00bdd11c`](#insn-00bdd11c) 範囲 `[['00bdd11c', '00bdd133']]`
- ブロック [`00bdd134`](#insn-00bdd134) 範囲 `[['00bdd134', '00bdd187']]`
  - `UNCONDITIONAL_JUMP` [`00bdd184`](#insn-00bdd184) → [`00bdd10c`](#insn-00bdd10c)
- ブロック [`00bdd188`](#insn-00bdd188) 範囲 `[['00bdd188', '00bdd18b']]`

## 命令位置別の参照

- [`00bdcf50`](#insn-00bdcf50) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf54`](#insn-00bdcf54) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf58`](#insn-00bdcf58) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf5c`](#insn-00bdcf5c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf74`](#insn-00bdcf74) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf7c`](#insn-00bdcf7c) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcfa8`](#insn-00bdcfa8) → `01127e68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcfac`](#insn-00bdcfac) → `01127e80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcfc0`](#insn-00bdcfc0) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcff0`](#insn-00bdcff0) → [`00bdd108`](#insn-00bdd108) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcffc`](#insn-00bdcffc) → [`00c5c750`](../00c5c/00c5c750.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c750` · 推定シンボル `None` · 推定型 `None`
- [`00bdd018`](#insn-00bdd018) → [`00bdd108`](#insn-00bdd108) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd020`](#insn-00bdd020) → `01127f58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd030`](#insn-00bdd030) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdd068`](#insn-00bdd068) → [`00bdd0fc`](#insn-00bdd0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd078`](#insn-00bdd078) → [`00c5c2f0`](../00c5c/00c5c2f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdd084`](#insn-00bdd084) → [`00c5c2e0`](../00c5c/00c5c2e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c2e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdd094`](#insn-00bdd094) → [`00589a64`](../00589/00589a64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589a64` · 推定シンボル `None` · 推定型 `None`
- [`00bdd098`](#insn-00bdd098) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd0a8`](#insn-00bdd0a8) → [`00c5c650`](../00c5c/00c5c650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c650` · 推定シンボル `None` · 推定型 `None`
- [`00bdd0b0`](#insn-00bdd0b0) → `01127f50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd0b4`](#insn-00bdd0b4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd0c0`](#insn-00bdd0c0) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdd0c8`](#insn-00bdd0c8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd0f8`](#insn-00bdd0f8) → [`00bdd134`](#insn-00bdd134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd110`](#insn-00bdd110) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd118`](#insn-00bdd118) → [`00bdd188`](#insn-00bdd188) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd11c`](#insn-00bdd11c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd120`](#insn-00bdd120) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd124`](#insn-00bdd124) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd128`](#insn-00bdd128) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd144`](#insn-00bdd144) → `01127f60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd150`](#insn-00bdd150) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdd184`](#insn-00bdd184) → [`00bdd10c`](#insn-00bdd10c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdd188`](#insn-00bdd188) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcf50`](#insn-00bdcf50)

~~~json
{
  "source": "00bdcf50",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf54`](#insn-00bdcf54)

~~~json
{
  "source": "00bdcf54",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf58`](#insn-00bdcf58)

~~~json
{
  "source": "00bdcf58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf5c`](#insn-00bdcf5c)

~~~json
{
  "source": "00bdcf5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf74`](#insn-00bdcf74)

~~~json
{
  "source": "00bdcf74",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf7c`](#insn-00bdcf7c)

~~~json
{
  "source": "00bdcf7c",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcfa8`](#insn-00bdcfa8)

~~~json
{
  "source": "00bdcfa8",
  "target": "01127e68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e68",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcfac`](#insn-00bdcfac)

~~~json
{
  "source": "00bdcfac",
  "target": "01127e80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127e80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcfc0`](#insn-00bdcfc0)

~~~json
{
  "source": "00bdcfc0",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcff0`](#insn-00bdcff0)

~~~json
{
  "source": "00bdcff0",
  "target": "00bdd108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcffc`](#insn-00bdcffc)

~~~json
{
  "source": "00bdcffc",
  "target": "00c5c750",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd018`](#insn-00bdd018)

~~~json
{
  "source": "00bdd018",
  "target": "00bdd108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd020`](#insn-00bdd020)

~~~json
{
  "source": "00bdd020",
  "target": "01127f58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd030`](#insn-00bdd030)

~~~json
{
  "source": "00bdd030",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd068`](#insn-00bdd068)

~~~json
{
  "source": "00bdd068",
  "target": "00bdd0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd078`](#insn-00bdd078)

~~~json
{
  "source": "00bdd078",
  "target": "00c5c2f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd084`](#insn-00bdd084)

~~~json
{
  "source": "00bdd084",
  "target": "00c5c2e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd094`](#insn-00bdd094)

~~~json
{
  "source": "00bdd094",
  "target": "00589a64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd098`](#insn-00bdd098)

~~~json
{
  "source": "00bdd098",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd0a8`](#insn-00bdd0a8)

~~~json
{
  "source": "00bdd0a8",
  "target": "00c5c650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd0b0`](#insn-00bdd0b0)

~~~json
{
  "source": "00bdd0b0",
  "target": "01127f50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd0b4`](#insn-00bdd0b4)

~~~json
{
  "source": "00bdd0b4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd0c0`](#insn-00bdd0c0)

~~~json
{
  "source": "00bdd0c0",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd0c8`](#insn-00bdd0c8)

~~~json
{
  "source": "00bdd0c8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd0f8`](#insn-00bdd0f8)

~~~json
{
  "source": "00bdd0f8",
  "target": "00bdd134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd110`](#insn-00bdd110)

~~~json
{
  "source": "00bdd110",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd118`](#insn-00bdd118)

~~~json
{
  "source": "00bdd118",
  "target": "00bdd188",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd11c`](#insn-00bdd11c)

~~~json
{
  "source": "00bdd11c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd120`](#insn-00bdd120)

~~~json
{
  "source": "00bdd120",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd124`](#insn-00bdd124)

~~~json
{
  "source": "00bdd124",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd128`](#insn-00bdd128)

~~~json
{
  "source": "00bdd128",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd144`](#insn-00bdd144)

~~~json
{
  "source": "00bdd144",
  "target": "01127f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127f60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd150`](#insn-00bdd150)

~~~json
{
  "source": "00bdd150",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd184`](#insn-00bdd184)

~~~json
{
  "source": "00bdd184",
  "target": "00bdd10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdd188`](#insn-00bdd188)

~~~json
{
  "source": "00bdd188",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
