# 004bfcec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004bfcdc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfcdc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0008.md#compare-0b836d85af803785694d41598f251a38)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bfcec",
  "name": "_ZN5Botan14ECB_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm",
  "size": 580,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ef0457296cb32f8fa61325bc3db7254d34e3fb1966035261e5449512bd926f74",
  "source_text_sha256": "ef0457296cb32f8fa61325bc3db7254d34e3fb1966035261e5449512bd926f74",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bfcec",
        "004bff2b"
      ],
      [
        "004bff9c",
        "004bff9f"
      ]
    ],
    "bytes_sha256": "8e8644c20c259933adf1d74269404d63d5336c0d2e59c7d1aaa62533a872a390",
    "instruction_count": 145,
    "instruction_bytes": 580,
    "body_bytes": 580,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0054085c](../00540/0054085c.md)
- [00c59210](../00c59/00c59210.md)
- [00c59220](../00c59/00c59220.md)
- [00c59240](../00c59/00c59240.md)
- [00c592a0](../00c59/00c592a0.md)
- [00c59980](../00c59/00c59980.md)
- [00c59a80](../00c59/00c59a80.md)
- [00c5a0f0](../00c5a/00c5a0f0.md)

## 関連文字列（未確認候補）

~~~text
"/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
"/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.h"
": Ciphertext not a multiple of block size"
"Offset is sane"
"Offset ok"
"buffer.size() >= offset"
"finish"
"update"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3739 bytes

~~~c

void _ZN5Botan14ECB_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm
               (long *param_1,long *param_2,ulong param_3)

{
  long lVar1;
  ulong uVar2;
  long lVar3;
  long lVar4;
  undefined8 uVar5;
  undefined8 *puVar6;
  ulong uVar7;
  ulong uVar8;
  undefined1 auStack_78 [24];
  undefined8 local_60;
  undefined8 uStack_58;
  undefined8 local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  lVar4 = *param_2;
  lVar3 = param_2[1];
  if ((ulong)(lVar3 - lVar4) < param_3) {
    if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* WARNING: Subroutine does not return */
      _ZN5Botan17assertion_failureEPKcS1_S1_S1_i
                ("buffer.size() >= offset","Offset is sane","finish",
                 "/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
                 ,0x18a8);
    }
  }
  else {
    uVar2 = (**(code **)(*(long *)param_1[1] + 0x30))();
    uVar7 = (lVar3 - lVar4) - param_3;
    if (uVar7 != 0) {
      uVar8 = 0;
      if (uVar2 != 0) {
        uVar8 = uVar7 / uVar2;
      }
      if (uVar7 == uVar8 * uVar2) {
        uVar7 = param_2[1] - *param_2;
        if (uVar7 < param_3) {
          if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* WARNING: Subroutine does not return */
            _ZN5Botan17assertion_failureEPKcS1_S1_S1_i
                      ("buffer.size() >= offset","Offset ok","update",
                       "/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.h"
                       ,0x15e7);
          }
        }
        else {
          lVar3 = (**(code **)(*param_1 + 0x18))(param_1,*param_2 + param_3,uVar7 - param_3);
          lVar4 = param_2[1];
          param_3 = lVar3 + param_3;
          uVar7 = lVar4 - *param_2;
          if (param_3 < uVar7 || param_3 - uVar7 == 0) {
            if (param_3 < uVar7) {
              lVar4 = *param_2 + param_3;
              param_2[1] = lVar4;
            }
          }
          else {
            FUN_0054085c(param_2,param_3 - uVar7);
            lVar4 = param_2[1];
          }
          lVar4 = (**(code **)(*(long *)param_1[2] + 8))((long *)param_1[2],lVar4 - uVar2,uVar2);
          uVar8 = param_2[1] - *param_2;
          uVar7 = uVar8 + (lVar4 - uVar2);
          if (uVar8 < uVar7) {
            if (*(long *)(lVar1 + 0x28) == local_48) {
              FUN_0054085c(param_2);
              return;
            }
          }
          else {
            if (uVar8 != uVar7) {
              param_2[1] = *param_2 + uVar7;
            }
            if (*(long *)(lVar1 + 0x28) == local_48) {
              return;
            }
          }
        }
        goto LAB_004bff9c;
      }
    }
    uVar5 = __cxa_allocate_exception(0x20);
    _ZNK5Botan8ECB_Mode4nameEv(auStack_78,param_1);
    puVar6 = (undefined8 *)
             _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                       (auStack_78,": Ciphertext not a multiple of block size");
    local_50 = puVar6[2];
    uStack_58 = puVar6[1];
    local_60 = *puVar6;
    puVar6[1] = 0;
    puVar6[2] = 0;
    *puVar6 = 0;
    _ZN5Botan14Decoding_ErrorC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
              (uVar5,&local_60);
    if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* WARNING: Subroutine does not return */
      __cxa_throw(uVar5,PTR__ZTIN5Botan14Decoding_ErrorE_00c9c080,FUN_00535bd8);
    }
  }
LAB_004bff9c:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bfcec"></a> `004bfcec` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004bfcf0"></a> `004bfcf0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bfcf4"></a> `004bfcf4` | `f7 2b 00 f9` | str x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004bfcf8"></a> `004bfcf8` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004bfcfc"></a> `004bfcfc` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004bfd00"></a> `004bfd00` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-004bfd04"></a> `004bfd04` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004bfd08"></a> `004bfd08` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfd0c"></a> `004bfd0c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfd10"></a> `004bfd10` | `29 20 40 a9` | ldp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-004bfd14"></a> `004bfd14` | `15 01 09 cb` | sub x21,x8,x9 | `FALL_THROUGH`
<a id="insn-004bfd18"></a> `004bfd18` | `bf 02 02 eb` | cmp x21,x2 | `FALL_THROUGH`
<a id="insn-004bfd1c"></a> `004bfd1c` | `03 0d 00 54` | b.cc 0x004bfebc | `CONDITIONAL_JUMP`
<a id="insn-004bfd20"></a> `004bfd20` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-004bfd24"></a> `004bfd24` | `00 04 40 f9` | ldr x0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004bfd28"></a> `004bfd28` | `f6 03 02 aa` | mov x22,x2 | `FALL_THROUGH`
<a id="insn-004bfd2c"></a> `004bfd2c` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-004bfd30"></a> `004bfd30` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004bfd34"></a> `004bfd34` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-004bfd38"></a> `004bfd38` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004bfd3c"></a> `004bfd3c` | `a8 02 16 eb` | subs x8,x21,x22 | `FALL_THROUGH`
<a id="insn-004bfd40"></a> `004bfd40` | `00 08 00 54` | b.eq 0x004bfe40 | `CONDITIONAL_JUMP`
<a id="insn-004bfd44"></a> `004bfd44` | `09 09 c0 9a` | udiv x9,x8,x0 | `FALL_THROUGH`
<a id="insn-004bfd48"></a> `004bfd48` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-004bfd4c"></a> `004bfd4c` | `28 a1 00 9b` | msub x8,x9,x0,x8 | `FALL_THROUGH`
<a id="insn-004bfd50"></a> `004bfd50` | `88 07 00 b5` | cbnz x8,0x004bfe40 | `CONDITIONAL_JUMP`
<a id="insn-004bfd54"></a> `004bfd54` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004bfd58"></a> `004bfd58` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004bfd5c"></a> `004bfd5c` | `22 01 16 eb` | subs x2,x9,x22 | `FALL_THROUGH`
<a id="insn-004bfd60"></a> `004bfd60` | `a3 0c 00 54` | b.cc 0x004bfef4 | `CONDITIONAL_JUMP`
<a id="insn-004bfd64"></a> `004bfd64` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-004bfd68"></a> `004bfd68` | `01 01 16 8b` | add x1,x8,x22 | `FALL_THROUGH`
<a id="insn-004bfd6c"></a> `004bfd6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004bfd70"></a> `004bfd70` | `29 0d 40 f9` | ldr x9,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-004bfd74"></a> `004bfd74` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004bfd78"></a> `004bfd78` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004bfd7c"></a> `004bfd7c` | `0a 00 16 8b` | add x10,x0,x22 | `FALL_THROUGH`
<a id="insn-004bfd80"></a> `004bfd80` | `2b 01 08 cb` | sub x11,x9,x8 | `FALL_THROUGH`
<a id="insn-004bfd84"></a> `004bfd84` | `41 01 0b eb` | subs x1,x10,x11 | `FALL_THROUGH`
<a id="insn-004bfd88"></a> `004bfd88` | `a9 00 00 54` | b.ls 0x004bfd9c | `CONDITIONAL_JUMP`
<a id="insn-004bfd8c"></a> `004bfd8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bfd90"></a> `004bfd90` | `b3 02 02 94` | bl 0x0054085c | `UNCONDITIONAL_CALL`
<a id="insn-004bfd94"></a> `004bfd94` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004bfd98"></a> `004bfd98` | `04 00 00 14` | b 0x004bfda8 | `UNCONDITIONAL_JUMP`
<a id="insn-004bfd9c"></a> `004bfd9c` | `62 00 00 54` | b.cs 0x004bfda8 | `CONDITIONAL_JUMP`
<a id="insn-004bfda0"></a> `004bfda0` | `09 01 0a 8b` | add x9,x8,x10 | `FALL_THROUGH`
<a id="insn-004bfda4"></a> `004bfda4` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004bfda8"></a> `004bfda8` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-004bfdac"></a> `004bfdac` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004bfdb0"></a> `004bfdb0` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004bfdb4"></a> `004bfdb4` | `29 01 15 cb` | sub x9,x9,x21 | `FALL_THROUGH`
<a id="insn-004bfdb8"></a> `004bfdb8` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-004bfdbc"></a> `004bfdbc` | `01 01 09 8b` | add x1,x8,x9 | `FALL_THROUGH`
<a id="insn-004bfdc0"></a> `004bfdc0` | `4a 05 40 f9` | ldr x10,[x10, #0x8] | `FALL_THROUGH`
<a id="insn-004bfdc4"></a> `004bfdc4` | `40 01 3f d6` | blr x10 | `COMPUTED_CALL`
<a id="insn-004bfdc8"></a> `004bfdc8` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004bfdcc"></a> `004bfdcc` | `01 00 15 cb` | sub x1,x0,x21 | `FALL_THROUGH`
<a id="insn-004bfdd0"></a> `004bfdd0` | `2a 01 08 cb` | sub x10,x9,x8 | `FALL_THROUGH`
<a id="insn-004bfdd4"></a> `004bfdd4` | `49 01 01 8b` | add x9,x10,x1 | `FALL_THROUGH`
<a id="insn-004bfdd8"></a> `004bfdd8` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-004bfddc"></a> `004bfddc` | `82 01 00 54` | b.cs 0x004bfe0c | `CONDITIONAL_JUMP`
<a id="insn-004bfde0"></a> `004bfde0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfde4"></a> `004bfde4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfde8"></a> `004bfde8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bfdec"></a> `004bfdec` | `81 0d 00 54` | b.ne 0x004bff9c | `CONDITIONAL_JUMP`
<a id="insn-004bfdf0"></a> `004bfdf0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bfdf4"></a> `004bfdf4` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004bfdf8"></a> `004bfdf8` | `f7 2b 40 f9` | ldr x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004bfdfc"></a> `004bfdfc` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004bfe00"></a> `004bfe00` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bfe04"></a> `004bfe04` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004bfe08"></a> `004bfe08` | `95 02 02 14` | b 0x0054085c | `CALL_TERMINATOR`
<a id="insn-004bfe0c"></a> `004bfe0c` | `69 00 00 54` | b.ls 0x004bfe18 | `CONDITIONAL_JUMP`
<a id="insn-004bfe10"></a> `004bfe10` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-004bfe14"></a> `004bfe14` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004bfe18"></a> `004bfe18` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfe1c"></a> `004bfe1c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfe20"></a> `004bfe20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bfe24"></a> `004bfe24` | `c1 0b 00 54` | b.ne 0x004bff9c | `CONDITIONAL_JUMP`
<a id="insn-004bfe28"></a> `004bfe28` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004bfe2c"></a> `004bfe2c` | `f7 2b 40 f9` | ldr x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004bfe30"></a> `004bfe30` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004bfe34"></a> `004bfe34` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bfe38"></a> `004bfe38` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004bfe3c"></a> `004bfe3c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bfe40"></a> `004bfe40` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-004bfe44"></a> `004bfe44` | `f7 64 1e 94` | bl 0x00c59220 | `UNCONDITIONAL_CALL`
<a id="insn-004bfe48"></a> `004bfe48` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004bfe4c"></a> `004bfe4c` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-004bfe50"></a> `004bfe50` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004bfe54"></a> `004bfe54` | `a7 68 1e 94` | bl 0x00c5a0f0 | `UNCONDITIONAL_CALL`
<a id="insn-004bfe58"></a> `004bfe58` | `01 f0 ff d0` | adrp x1,0x2c1000 | `FALL_THROUGH`
<a id="insn-004bfe5c"></a> `004bfe5c` | `21 74 03 91` | add x1,x1,#0xdd | `FALL_THROUGH`
<a id="insn-004bfe60"></a> `004bfe60` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-004bfe64"></a> `004bfe64` | `0f 65 1e 94` | bl 0x00c592a0 | `UNCONDITIONAL_CALL`
<a id="insn-004bfe68"></a> `004bfe68` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004bfe6c"></a> `004bfe6c` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004bfe70"></a> `004bfe70` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-004bfe74"></a> `004bfe74` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bfe78"></a> `004bfe78` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bfe7c"></a> `004bfe7c` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004bfe80"></a> `004bfe80` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004bfe84"></a> `004bfe84` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-004bfe88"></a> `004bfe88` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bfe8c"></a> `004bfe8c` | `fd 66 1e 94` | bl 0x00c59a80 | `UNCONDITIONAL_CALL`
<a id="insn-004bfe90"></a> `004bfe90` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfe94"></a> `004bfe94` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfe98"></a> `004bfe98` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bfe9c"></a> `004bfe9c` | `01 08 00 54` | b.ne 0x004bff9c | `CONDITIONAL_JUMP`
<a id="insn-004bfea0"></a> `004bfea0` | `e1 3e 00 b0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-004bfea4"></a> `004bfea4` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-004bfea8"></a> `004bfea8` | `82 e9 3a 10` | adr x2,0x535bd8 | `FALL_THROUGH`
<a id="insn-004bfeac"></a> `004bfeac` | `21 40 40 f9` | ldr x1,[x1, #0x80] | `FALL_THROUGH`
<a id="insn-004bfeb0"></a> `004bfeb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bfeb4"></a> `004bfeb4` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-004bfeb8"></a> `004bfeb8` | `e2 64 1e 94` | bl 0x00c59240 | `CALL_TERMINATOR`
<a id="insn-004bfebc"></a> `004bfebc` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfec0"></a> `004bfec0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfec4"></a> `004bfec4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bfec8"></a> `004bfec8` | `a1 06 00 54` | b.ne 0x004bff9c | `CONDITIONAL_JUMP`
<a id="insn-004bfecc"></a> `004bfecc` | `60 ef ff d0` | adrp x0,0x2ad000 | `FALL_THROUGH`
<a id="insn-004bfed0"></a> `004bfed0` | `00 2c 1d 91` | add x0,x0,#0x74b | `FALL_THROUGH`
<a id="insn-004bfed4"></a> `004bfed4` | `a1 ef ff b0` | adrp x1,0x2b4000 | `FALL_THROUGH`
<a id="insn-004bfed8"></a> `004bfed8` | `21 34 34 91` | add x1,x1,#0xd0d | `FALL_THROUGH`
<a id="insn-004bfedc"></a> `004bfedc` | `c2 ef ff f0` | adrp x2,0x2ba000 | `FALL_THROUGH`
<a id="insn-004bfee0"></a> `004bfee0` | `42 d0 08 91` | add x2,x2,#0x234 | `FALL_THROUGH`
<a id="insn-004bfee4"></a> `004bfee4` | `43 ef ff 90` | adrp x3,0x2a7000 | `FALL_THROUGH`
<a id="insn-004bfee8"></a> `004bfee8` | `63 88 1a 91` | add x3,x3,#0x6a2 | `FALL_THROUGH`
<a id="insn-004bfeec"></a> `004bfeec` | `04 15 83 52` | mov w4,#0x18a8 | `FALL_THROUGH`
<a id="insn-004bfef0"></a> `004bfef0` | `a4 66 1e 94` | bl 0x00c59980 | `CALL_TERMINATOR`
<a id="insn-004bfef4"></a> `004bfef4` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-004bfef8"></a> `004bfef8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004bfefc"></a> `004bfefc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004bff00"></a> `004bff00` | `e1 04 00 54` | b.ne 0x004bff9c | `CONDITIONAL_JUMP`
<a id="insn-004bff04"></a> `004bff04` | `60 ef ff d0` | adrp x0,0x2ad000 | `FALL_THROUGH`
<a id="insn-004bff08"></a> `004bff08` | `00 2c 1d 91` | add x0,x0,#0x74b | `FALL_THROUGH`
<a id="insn-004bff0c"></a> `004bff0c` | `c1 ef ff 90` | adrp x1,0x2b7000 | `FALL_THROUGH`
<a id="insn-004bff10"></a> `004bff10` | `21 0c 12 91` | add x1,x1,#0x483 | `FALL_THROUGH`
<a id="insn-004bff14"></a> `004bff14` | `a2 ef ff 90` | adrp x2,0x2b3000 | `FALL_THROUGH`
<a id="insn-004bff18"></a> `004bff18` | `42 38 30 91` | add x2,x2,#0xc0e | `FALL_THROUGH`
<a id="insn-004bff1c"></a> `004bff1c` | `c3 ef ff 90` | adrp x3,0x2b7000 | `FALL_THROUGH`
<a id="insn-004bff20"></a> `004bff20` | `63 e0 0f 91` | add x3,x3,#0x3f8 | `FALL_THROUGH`
<a id="insn-004bff24"></a> `004bff24` | `e4 bc 82 52` | mov w4,#0x15e7 | `FALL_THROUGH`
<a id="insn-004bff28"></a> `004bff28` | `96 66 1e 94` | bl 0x00c59980 | `CALL_TERMINATOR`
<a id="insn-004bff9c"></a> `004bff9c` | `9d 64 1e 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004bfcec`](#insn-004bfcec) 範囲 `[['004bfcec', '004bfd1f']]`
  - `CONDITIONAL_JUMP` [`004bfd1c`](#insn-004bfd1c) → [`004bfebc`](#insn-004bfebc)
  - `FALL_THROUGH` [`004bfd1c`](#insn-004bfd1c) → [`004bfd20`](#insn-004bfd20)
- ブロック [`004bfd20`](#insn-004bfd20) 範囲 `[['004bfd20', '004bfd43']]`
  - `CONDITIONAL_JUMP` [`004bfd40`](#insn-004bfd40) → [`004bfe40`](#insn-004bfe40)
  - `FALL_THROUGH` [`004bfd40`](#insn-004bfd40) → [`004bfd44`](#insn-004bfd44)
- ブロック [`004bfd44`](#insn-004bfd44) 範囲 `[['004bfd44', '004bfd53']]`
  - `CONDITIONAL_JUMP` [`004bfd50`](#insn-004bfd50) → [`004bfe40`](#insn-004bfe40)
  - `FALL_THROUGH` [`004bfd50`](#insn-004bfd50) → [`004bfd54`](#insn-004bfd54)
- ブロック [`004bfd54`](#insn-004bfd54) 範囲 `[['004bfd54', '004bfd63']]`
  - `CONDITIONAL_JUMP` [`004bfd60`](#insn-004bfd60) → [`004bfef4`](#insn-004bfef4)
  - `FALL_THROUGH` [`004bfd60`](#insn-004bfd60) → [`004bfd64`](#insn-004bfd64)
- ブロック [`004bfd64`](#insn-004bfd64) 範囲 `[['004bfd64', '004bfd8b']]`
  - `CONDITIONAL_JUMP` [`004bfd88`](#insn-004bfd88) → [`004bfd9c`](#insn-004bfd9c)
  - `FALL_THROUGH` [`004bfd88`](#insn-004bfd88) → [`004bfd8c`](#insn-004bfd8c)
- ブロック [`004bfd8c`](#insn-004bfd8c) 範囲 `[['004bfd8c', '004bfd9b']]`
  - `UNCONDITIONAL_JUMP` [`004bfd98`](#insn-004bfd98) → [`004bfda8`](#insn-004bfda8)
- ブロック [`004bfd9c`](#insn-004bfd9c) 範囲 `[['004bfd9c', '004bfd9f']]`
  - `CONDITIONAL_JUMP` [`004bfd9c`](#insn-004bfd9c) → [`004bfda8`](#insn-004bfda8)
  - `FALL_THROUGH` [`004bfd9c`](#insn-004bfd9c) → [`004bfda0`](#insn-004bfda0)
- ブロック [`004bfda0`](#insn-004bfda0) 範囲 `[['004bfda0', '004bfda7']]`
  - `FALL_THROUGH` [`004bfda4`](#insn-004bfda4) → [`004bfda8`](#insn-004bfda8)
- ブロック [`004bfda8`](#insn-004bfda8) 範囲 `[['004bfda8', '004bfddf']]`
  - `CONDITIONAL_JUMP` [`004bfddc`](#insn-004bfddc) → [`004bfe0c`](#insn-004bfe0c)
  - `FALL_THROUGH` [`004bfddc`](#insn-004bfddc) → [`004bfde0`](#insn-004bfde0)
- ブロック [`004bfde0`](#insn-004bfde0) 範囲 `[['004bfde0', '004bfdef']]`
  - `CONDITIONAL_JUMP` [`004bfdec`](#insn-004bfdec) → [`004bff9c`](#insn-004bff9c)
  - `FALL_THROUGH` [`004bfdec`](#insn-004bfdec) → [`004bfdf0`](#insn-004bfdf0)
- ブロック [`004bfdf0`](#insn-004bfdf0) 範囲 `[['004bfdf0', '004bfe0b']]`
- ブロック [`004bfe0c`](#insn-004bfe0c) 範囲 `[['004bfe0c', '004bfe0f']]`
  - `CONDITIONAL_JUMP` [`004bfe0c`](#insn-004bfe0c) → [`004bfe18`](#insn-004bfe18)
  - `FALL_THROUGH` [`004bfe0c`](#insn-004bfe0c) → [`004bfe10`](#insn-004bfe10)
- ブロック [`004bfe10`](#insn-004bfe10) 範囲 `[['004bfe10', '004bfe17']]`
  - `FALL_THROUGH` [`004bfe14`](#insn-004bfe14) → [`004bfe18`](#insn-004bfe18)
- ブロック [`004bfe18`](#insn-004bfe18) 範囲 `[['004bfe18', '004bfe27']]`
  - `CONDITIONAL_JUMP` [`004bfe24`](#insn-004bfe24) → [`004bff9c`](#insn-004bff9c)
  - `FALL_THROUGH` [`004bfe24`](#insn-004bfe24) → [`004bfe28`](#insn-004bfe28)
- ブロック [`004bfe28`](#insn-004bfe28) 範囲 `[['004bfe28', '004bfe3f']]`
- ブロック [`004bfe40`](#insn-004bfe40) 範囲 `[['004bfe40', '004bfe9f']]`
  - `CONDITIONAL_JUMP` [`004bfe9c`](#insn-004bfe9c) → [`004bff9c`](#insn-004bff9c)
  - `FALL_THROUGH` [`004bfe9c`](#insn-004bfe9c) → [`004bfea0`](#insn-004bfea0)
- ブロック [`004bfea0`](#insn-004bfea0) 範囲 `[['004bfea0', '004bfebb']]`
- ブロック [`004bfebc`](#insn-004bfebc) 範囲 `[['004bfebc', '004bfecb']]`
  - `CONDITIONAL_JUMP` [`004bfec8`](#insn-004bfec8) → [`004bff9c`](#insn-004bff9c)
  - `FALL_THROUGH` [`004bfec8`](#insn-004bfec8) → [`004bfecc`](#insn-004bfecc)
- ブロック [`004bfecc`](#insn-004bfecc) 範囲 `[['004bfecc', '004bfef3']]`
- ブロック [`004bfef4`](#insn-004bfef4) 範囲 `[['004bfef4', '004bff03']]`
  - `CONDITIONAL_JUMP` [`004bff00`](#insn-004bff00) → [`004bff9c`](#insn-004bff9c)
  - `FALL_THROUGH` [`004bff00`](#insn-004bff00) → [`004bff04`](#insn-004bff04)
- ブロック [`004bff04`](#insn-004bff04) 範囲 `[['004bff04', '004bff2b']]`
- ブロック [`004bff9c`](#insn-004bff9c) 範囲 `[['004bff9c', '004bff9f']]`

## 命令位置別の参照

- [`004bfcf0`](#insn-004bfcf0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfcf4`](#insn-004bfcf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfcf8`](#insn-004bfcf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfcfc`](#insn-004bfcfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd0c`](#insn-004bfd0c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd1c`](#insn-004bfd1c) → [`004bfebc`](#insn-004bfebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd40`](#insn-004bfd40) → [`004bfe40`](#insn-004bfe40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd50`](#insn-004bfd50) → [`004bfe40`](#insn-004bfe40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd60`](#insn-004bfd60) → [`004bfef4`](#insn-004bfef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd88`](#insn-004bfd88) → [`004bfd9c`](#insn-004bfd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd90`](#insn-004bfd90) → [`0054085c`](../00540/0054085c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0054085c` · 推定シンボル `None` · 推定型 `None`
- [`004bfd98`](#insn-004bfd98) → [`004bfda8`](#insn-004bfda8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfd9c`](#insn-004bfd9c) → [`004bfda8`](#insn-004bfda8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfddc`](#insn-004bfddc) → [`004bfe0c`](#insn-004bfe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfde4`](#insn-004bfde4) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfdec`](#insn-004bfdec) → [`004bff9c`](#insn-004bff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfdf4`](#insn-004bfdf4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfdf8`](#insn-004bfdf8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfdfc`](#insn-004bfdfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe00`](#insn-004bfe00) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe08`](#insn-004bfe08) → [`0054085c`](../00540/0054085c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0054085c` · 推定シンボル `None` · 推定型 `None`
- [`004bfe0c`](#insn-004bfe0c) → [`004bfe18`](#insn-004bfe18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe1c`](#insn-004bfe1c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe24`](#insn-004bfe24) → [`004bff9c`](#insn-004bff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe28`](#insn-004bfe28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe2c`](#insn-004bfe2c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe30`](#insn-004bfe30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe34`](#insn-004bfe34) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe44`](#insn-004bfe44) → [`00c59220`](../00c59/00c59220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59220` · 推定シンボル `None` · 推定型 `None`
- [`004bfe54`](#insn-004bfe54) → [`00c5a0f0`](../00c5a/00c5a0f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a0f0` · 推定シンボル `None` · 推定型 `None`
- [`004bfe5c`](#insn-004bfe5c) → `002c10dd`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bfe64`](#insn-004bfe64) → [`00c592a0`](../00c59/00c592a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592a0` · 推定シンボル `None` · 推定型 `None`
- [`004bfe74`](#insn-004bfe74) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe78`](#insn-004bfe78) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe8c`](#insn-004bfe8c) → [`00c59a80`](../00c59/00c59a80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59a80` · 推定シンボル `None` · 推定型 `None`
- [`004bfe94`](#insn-004bfe94) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfe9c`](#insn-004bfe9c) → [`004bff9c`](#insn-004bff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfea8`](#insn-004bfea8) → [`00535bd8`](../00535/00535bd8.md) · `PARAM` · `ANALYSIS` · 関数 `00535bd8` · 推定シンボル `None` · 推定型 `None`
- [`004bfeac`](#insn-004bfeac) → `00c9c080`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004bfeac`](#insn-004bfeac) → `00c675f0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTIN5Botan14Decoding_ErrorE` · 推定型 `pointer __((offset(0x10)))`
- [`004bfeb8`](#insn-004bfeb8) → [`00c59240`](../00c59/00c59240.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59240` · 推定シンボル `None` · 推定型 `None`
- [`004bfec0`](#insn-004bfec0) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfec8`](#insn-004bfec8) → [`004bff9c`](#insn-004bff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bfed0`](#insn-004bfed0) → `002ad74b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bfed8`](#insn-004bfed8) → `002b4d0d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bfee0`](#insn-004bfee0) → `002ba234`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bfee8`](#insn-004bfee8) → `002a76a2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bfef0`](#insn-004bfef0) → [`00c59980`](../00c59/00c59980.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59980` · 推定シンボル `None` · 推定型 `None`
- [`004bfef8`](#insn-004bfef8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bff00`](#insn-004bff00) → [`004bff9c`](#insn-004bff9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bff08`](#insn-004bff08) → `002ad74b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bff10`](#insn-004bff10) → `002b7483`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bff18`](#insn-004bff18) → `002b3c0e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bff20`](#insn-004bff20) → `002b73f8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bff28`](#insn-004bff28) → [`00c59980`](../00c59/00c59980.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59980` · 推定シンボル `None` · 推定型 `None`
- [`004bff9c`](#insn-004bff9c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bfcf0`](#insn-004bfcf0)

~~~json
{
  "source": "004bfcf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfcf4`](#insn-004bfcf4)

~~~json
{
  "source": "004bfcf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfcf8`](#insn-004bfcf8)

~~~json
{
  "source": "004bfcf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfcfc`](#insn-004bfcfc)

~~~json
{
  "source": "004bfcfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd0c`](#insn-004bfd0c)

~~~json
{
  "source": "004bfd0c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd1c`](#insn-004bfd1c)

~~~json
{
  "source": "004bfd1c",
  "target": "004bfebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd40`](#insn-004bfd40)

~~~json
{
  "source": "004bfd40",
  "target": "004bfe40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd50`](#insn-004bfd50)

~~~json
{
  "source": "004bfd50",
  "target": "004bfe40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd60`](#insn-004bfd60)

~~~json
{
  "source": "004bfd60",
  "target": "004bfef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd88`](#insn-004bfd88)

~~~json
{
  "source": "004bfd88",
  "target": "004bfd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd90`](#insn-004bfd90)

~~~json
{
  "source": "004bfd90",
  "target": "0054085c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfd98`](#insn-004bfd98)

~~~json
{
  "source": "004bfd98",
  "target": "004bfda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfd9c`](#insn-004bfd9c)

~~~json
{
  "source": "004bfd9c",
  "target": "004bfda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfddc`](#insn-004bfddc)

~~~json
{
  "source": "004bfddc",
  "target": "004bfe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfde4`](#insn-004bfde4)

~~~json
{
  "source": "004bfde4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfdec`](#insn-004bfdec)

~~~json
{
  "source": "004bfdec",
  "target": "004bff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfdf4`](#insn-004bfdf4)

~~~json
{
  "source": "004bfdf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfdf8`](#insn-004bfdf8)

~~~json
{
  "source": "004bfdf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfdfc`](#insn-004bfdfc)

~~~json
{
  "source": "004bfdfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe00`](#insn-004bfe00)

~~~json
{
  "source": "004bfe00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe08`](#insn-004bfe08)

~~~json
{
  "source": "004bfe08",
  "target": "0054085c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfe0c`](#insn-004bfe0c)

~~~json
{
  "source": "004bfe0c",
  "target": "004bfe18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe1c`](#insn-004bfe1c)

~~~json
{
  "source": "004bfe1c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe24`](#insn-004bfe24)

~~~json
{
  "source": "004bfe24",
  "target": "004bff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe28`](#insn-004bfe28)

~~~json
{
  "source": "004bfe28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe2c`](#insn-004bfe2c)

~~~json
{
  "source": "004bfe2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe30`](#insn-004bfe30)

~~~json
{
  "source": "004bfe30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe34`](#insn-004bfe34)

~~~json
{
  "source": "004bfe34",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe44`](#insn-004bfe44)

~~~json
{
  "source": "004bfe44",
  "target": "00c59220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfe54`](#insn-004bfe54)

~~~json
{
  "source": "004bfe54",
  "target": "00c5a0f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfe5c`](#insn-004bfe5c)

~~~json
{
  "source": "004bfe5c",
  "target": "002c10dd",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c10dd",
  "offset": 0,
  "size": 42,
  "datatype": "string",
  "bytes": "3a2043697068657274657874206e6f742061206d756c7469706c65206f662062",
  "capture_start": "002c10dd",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`004bfe64`](#insn-004bfe64)

~~~json
{
  "source": "004bfe64",
  "target": "00c592a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfe74`](#insn-004bfe74)

~~~json
{
  "source": "004bfe74",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe78`](#insn-004bfe78)

~~~json
{
  "source": "004bfe78",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe8c`](#insn-004bfe8c)

~~~json
{
  "source": "004bfe8c",
  "target": "00c59a80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfe94`](#insn-004bfe94)

~~~json
{
  "source": "004bfe94",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfe9c`](#insn-004bfe9c)

~~~json
{
  "source": "004bfe9c",
  "target": "004bff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfea8`](#insn-004bfea8)

~~~json
{
  "source": "004bfea8",
  "target": "00535bd8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfeac`](#insn-004bfeac)

~~~json
{
  "source": "004bfeac",
  "target": "00c9c080",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c080",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004bfeac`](#insn-004bfeac)

~~~json
{
  "source": "004bfeac",
  "target": "00c675f0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c675f0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004bfeb8`](#insn-004bfeb8)

~~~json
{
  "source": "004bfeb8",
  "target": "00c59240",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfec0`](#insn-004bfec0)

~~~json
{
  "source": "004bfec0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfec8`](#insn-004bfec8)

~~~json
{
  "source": "004bfec8",
  "target": "004bff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bfed0`](#insn-004bfed0)

~~~json
{
  "source": "004bfed0",
  "target": "002ad74b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad74b",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "6275666665722e73697a652829203e3d206f666673657400",
  "capture_start": "002ad74b",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bfed8`](#insn-004bfed8)

~~~json
{
  "source": "004bfed8",
  "target": "002b4d0d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4d0d",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "4f66667365742069732073616e6500",
  "capture_start": "002b4d0d",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bfee0`](#insn-004bfee0)

~~~json
{
  "source": "004bfee0",
  "target": "002ba234",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ba234",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "66696e69736800",
  "capture_start": "002ba234",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bfee8`](#insn-004bfee8)

~~~json
{
  "source": "004bfee8",
  "target": "002a76a2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a76a2",
  "offset": 0,
  "size": 141,
  "datatype": "string",
  "bytes": "2f55736572732f626174746c65636174732f2e6a656e6b696e732f776f726b73",
  "capture_start": "002a76a2",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`004bfef0`](#insn-004bfef0)

~~~json
{
  "source": "004bfef0",
  "target": "00c59980",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bfef8`](#insn-004bfef8)

~~~json
{
  "source": "004bfef8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bff00`](#insn-004bff00)

~~~json
{
  "source": "004bff00",
  "target": "004bff9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bff08`](#insn-004bff08)

~~~json
{
  "source": "004bff08",
  "target": "002ad74b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad74b",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "6275666665722e73697a652829203e3d206f666673657400",
  "capture_start": "002ad74b",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bff10`](#insn-004bff10)

~~~json
{
  "source": "004bff10",
  "target": "002b7483",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7483",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "4f6666736574206f6b00",
  "capture_start": "002b7483",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bff18`](#insn-004bff18)

~~~json
{
  "source": "004bff18",
  "target": "002b3c0e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b3c0e",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "75706461746500",
  "capture_start": "002b3c0e",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bff20`](#insn-004bff20)

~~~json
{
  "source": "004bff20",
  "target": "002b73f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b73f8",
  "offset": 0,
  "size": 139,
  "datatype": "string",
  "bytes": "2f55736572732f626174746c65636174732f2e6a656e6b696e732f776f726b73",
  "capture_start": "002b73f8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`004bff28`](#insn-004bff28)

~~~json
{
  "source": "004bff28",
  "target": "00c59980",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bff9c`](#insn-004bff9c)

~~~json
{
  "source": "004bff9c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
