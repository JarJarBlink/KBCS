# 004bdaec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004bdadc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdadc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0008.md#compare-4d60b44825162ff551bdb276165a1d9f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bdaec",
  "name": "_ZN5Botan14CBC_Decryption7processEPhm",
  "size": 596,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8bca22cdec7db92e0cf893634dbadd1c8c0492e4b3ca1d5b26ab337d20f4e6b6",
  "source_text_sha256": "8bca22cdec7db92e0cf893634dbadd1c8c0492e4b3ca1d5b26ab337d20f4e6b6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bdaec",
        "004bdd3f"
      ]
    ],
    "bytes_sha256": "2357b4100d8f073766a0f371da20ecf717988f050153c509331b7e7289a7da49",
    "instruction_count": 149,
    "instruction_bytes": 596,
    "body_bytes": 596,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59270](../00c59/00c59270.md)
- [00c59980](../00c59/00c59980.md)

## 関連文字列（未確認候補）

~~~text
"/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
"Input is full blocks"
"process"
"sz % BS == 0"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 12929 bytes

~~~c

ulong _ZN5Botan14CBC_Decryption7processEPhm(long param_1,byte *param_2,ulong param_3)

{
  ulong uVar1;
  bool bVar2;
  byte *pbVar3;
  ulong __n;
  byte *pbVar4;
  ulong uVar5;
  byte *pbVar6;
  byte *pbVar7;
  ulong uVar8;
  ulong uVar9;
  ulong __n_00;
  ulong uVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  undefined8 uVar13;
  undefined8 uVar14;
  
  __n_00 = *(long *)(param_1 + 0x20) - *(long *)(param_1 + 0x18);
  uVar10 = 0;
  if (__n_00 != 0) {
    uVar10 = param_3 / __n_00;
  }
  if (param_3 != uVar10 * __n_00) {
                    /* WARNING: Subroutine does not return */
    _ZN5Botan17assertion_failureEPKcS1_S1_S1_i
              ("sz % BS == 0","Input is full blocks","process",
               "/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.0.4/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
               ,0x153f);
  }
  if (__n_00 <= param_3) {
    do {
      __n = *(long *)(param_1 + 0x38) - *(long *)(param_1 + 0x30);
      if (uVar10 * __n_00 <= __n) {
        __n = uVar10 * __n_00;
      }
      uVar1 = 0;
      if (__n_00 != 0) {
        uVar1 = __n / __n_00;
      }
      (**(code **)(**(long **)(param_1 + 8) + 0x50))
                (*(long **)(param_1 + 8),param_2,*(long *)(param_1 + 0x30),uVar1);
      pbVar7 = *(byte **)(param_1 + 0x30);
      pbVar6 = *(byte **)(param_1 + 0x18);
      for (uVar5 = __n_00; 0xf < uVar5; uVar5 = uVar5 - 0x10) {
        uVar13 = *(undefined8 *)(pbVar6 + 8);
        uVar11 = *(undefined8 *)pbVar6;
        uVar14 = *(undefined8 *)(pbVar7 + 8);
        uVar12 = *(undefined8 *)pbVar7;
        *(ulong *)(pbVar7 + 8) =
             CONCAT17((byte)((ulong)uVar14 >> 0x38) ^ (byte)((ulong)uVar13 >> 0x38),
                      CONCAT16((byte)((ulong)uVar14 >> 0x30) ^ (byte)((ulong)uVar13 >> 0x30),
                               CONCAT15((byte)((ulong)uVar14 >> 0x28) ^
                                        (byte)((ulong)uVar13 >> 0x28),
                                        CONCAT14((byte)((ulong)uVar14 >> 0x20) ^
                                                 (byte)((ulong)uVar13 >> 0x20),
                                                 CONCAT13((byte)((ulong)uVar14 >> 0x18) ^
                                                          (byte)((ulong)uVar13 >> 0x18),
                                                          CONCAT12((byte)((ulong)uVar14 >> 0x10) ^
                                                                   (byte)((ulong)uVar13 >> 0x10),
                                                                   CONCAT11((byte)((ulong)uVar14 >>
                                                                                  8) ^
                                                                            (byte)((ulong)uVar13 >>
                                                                                  8),(byte)uVar14 ^
                                                                                     (byte)uVar13)))
                                                ))));
        *(ulong *)pbVar7 =
             CONCAT17((byte)((ulong)uVar12 >> 0x38) ^ (byte)((ulong)uVar11 >> 0x38),
                      CONCAT16((byte)((ulong)uVar12 >> 0x30) ^ (byte)((ulong)uVar11 >> 0x30),
                               CONCAT15((byte)((ulong)uVar12 >> 0x28) ^
                                        (byte)((ulong)uVar11 >> 0x28),
                                        CONCAT14((byte)((ulong)uVar12 >> 0x20) ^
                                                 (byte)((ulong)uVar11 >> 0x20),
                                                 CONCAT13((byte)((ulong)uVar12 >> 0x18) ^
                                                          (byte)((ulong)uVar11 >> 0x18),
                                                          CONCAT12((byte)((ulong)uVar12 >> 0x10) ^
                                                                   (byte)((ulong)uVar11 >> 0x10),
                                                                   CONCAT11((byte)((ulong)uVar12 >>
                                                                                  8) ^
                                                                            (byte)((ulong)uVar11 >>
                                                                                  8),(byte)uVar12 ^
                                                                                     (byte)uVar11)))
                                                ))));
        pbVar7 = pbVar7 + 0x10;
        pbVar6 = pbVar6 + 0x10;
      }
      if (uVar5 != 0) {
        if ((7 < uVar5) && ((pbVar6 + uVar5 <= pbVar7 || (pbVar7 + uVar5 <= pbVar6)))) {
          uVar9 = uVar5 & 8;
          pbVar3 = pbVar7;
          pbVar4 = pbVar6;
          uVar8 = uVar9;
          do {
            uVar11 = *(undefined8 *)pbVar4;
            uVar13 = *(undefined8 *)pbVar3;
            uVar8 = uVar8 - 8;
            *(ulong *)pbVar3 =
                 CONCAT17((byte)((ulong)uVar13 >> 0x38) ^ (byte)((ulong)uVar11 >> 0x38),
                          CONCAT16((byte)((ulong)uVar13 >> 0x30) ^ (byte)((ulong)uVar11 >> 0x30),
                                   CONCAT15((byte)((ulong)uVar13 >> 0x28) ^
                                            (byte)((ulong)uVar11 >> 0x28),
                                            CONCAT14((byte)((ulong)uVar13 >> 0x20) ^
                                                     (byte)((ulong)uVar11 >> 0x20),
                                                     CONCAT13((byte)((ulong)uVar13 >> 0x18) ^
                                                              (byte)((ulong)uVar11 >> 0x18),
                                                              CONCAT12((byte)((ulong)uVar13 >> 0x10)
                                                                       ^ (byte)((ulong)uVar11 >>
                                                                               0x10),
                                                                       CONCAT11((byte)((ulong)uVar13
                                                                                      >> 8) ^
                                                                                (byte)((ulong)uVar11
                                                                                      >> 8),
                                                                                (byte)uVar13 ^
                                                                                (byte)uVar11)))))));
            pbVar3 = pbVar3 + 8;
            pbVar4 = pbVar4 + 8;
          } while (uVar8 != 0);
          bVar2 = uVar5 == uVar9;
          uVar5 = uVar5 & 7;
          pbVar6 = pbVar6 + uVar9;
          pbVar7 = pbVar7 + uVar9;
          if (bVar2) goto LAB_004bdc00;
        }
        do {
          uVar5 = uVar5 - 1;
          *pbVar7 = *pbVar7 ^ *pbVar6;
          pbVar6 = pbVar6 + 1;
          pbVar7 = pbVar7 + 1;
        } while (uVar5 != 0);
      }
LAB_004bdc00:
      pbVar7 = (byte *)(*(long *)(param_1 + 0x30) + __n_00);
      pbVar6 = param_2;
      for (uVar5 = __n - __n_00; 0xf < uVar5; uVar5 = uVar5 - 0x10) {
        uVar13 = *(undefined8 *)(pbVar6 + 8);
        uVar11 = *(undefined8 *)pbVar6;
        uVar14 = *(undefined8 *)(pbVar7 + 8);
        uVar12 = *(undefined8 *)pbVar7;
        *(ulong *)(pbVar7 + 8) =
             CONCAT17((byte)((ulong)uVar14 >> 0x38) ^ (byte)((ulong)uVar13 >> 0x38),
                      CONCAT16((byte)((ulong)uVar14 >> 0x30) ^ (byte)((ulong)uVar13 >> 0x30),
                               CONCAT15((byte)((ulong)uVar14 >> 0x28) ^
                                        (byte)((ulong)uVar13 >> 0x28),
                                        CONCAT14((byte)((ulong)uVar14 >> 0x20) ^
                                                 (byte)((ulong)uVar13 >> 0x20),
                                                 CONCAT13((byte)((ulong)uVar14 >> 0x18) ^
                                                          (byte)((ulong)uVar13 >> 0x18),
                                                          CONCAT12((byte)((ulong)uVar14 >> 0x10) ^
                                                                   (byte)((ulong)uVar13 >> 0x10),
                                                                   CONCAT11((byte)((ulong)uVar14 >>
                                                                                  8) ^
                                                                            (byte)((ulong)uVar13 >>
                                                                                  8),(byte)uVar14 ^
                                                                                     (byte)uVar13)))
                                                ))));
        *(ulong *)pbVar7 =
             CONCAT17((byte)((ulong)uVar12 >> 0x38) ^ (byte)((ulong)uVar11 >> 0x38),
                      CONCAT16((byte)((ulong)uVar12 >> 0x30) ^ (byte)((ulong)uVar11 >> 0x30),
                               CONCAT15((byte)((ulong)uVar12 >> 0x28) ^
                                        (byte)((ulong)uVar11 >> 0x28),
                                        CONCAT14((byte)((ulong)uVar12 >> 0x20) ^
                                                 (byte)((ulong)uVar11 >> 0x20),
                                                 CONCAT13((byte)((ulong)uVar12 >> 0x18) ^
                                                          (byte)((ulong)uVar11 >> 0x18),
                                                          CONCAT12((byte)((ulong)uVar12 >> 0x10) ^
                                                                   (byte)((ulong)uVar11 >> 0x10),
                                                                   CONCAT11((byte)((ulong)uVar12 >>
                                                                                  8) ^
                                                                            (byte)((ulong)uVar11 >>
                                                                                  8),(byte)uVar12 ^
                                                                                     (byte)uVar11)))
                                                ))));
        pbVar7 = pbVar7 + 0x10;
        pbVar6 = pbVar6 + 0x10;
      }
      if (uVar5 != 0) {
        if ((7 < uVar5) && ((pbVar6 + uVar5 <= pbVar7 || (pbVar7 + uVar5 <= pbVar6)))) {
          uVar9 = uVar5 & 8;
          pbVar3 = pbVar7;
          pbVar4 = pbVar6;
          uVar8 = uVar9;
          do {
            uVar11 = *(undefined8 *)pbVar4;
            uVar13 = *(undefined8 *)pbVar3;
            uVar8 = uVar8 - 8;
            *(ulong *)pbVar3 =
                 CONCAT17((byte)((ulong)uVar13 >> 0x38) ^ (byte)((ulong)uVar11 >> 0x38),
                          CONCAT16((byte)((ulong)uVar13 >> 0x30) ^ (byte)((ulong)uVar11 >> 0x30),
                                   CONCAT15((byte)((ulong)uVar13 >> 0x28) ^
                                            (byte)((ulong)uVar11 >> 0x28),
                                            CONCAT14((byte)((ulong)uVar13 >> 0x20) ^
                                                     (byte)((ulong)uVar11 >> 0x20),
                                                     CONCAT13((byte)((ulong)uVar13 >> 0x18) ^
                                                              (byte)((ulong)uVar11 >> 0x18),
                                                              CONCAT12((byte)((ulong)uVar13 >> 0x10)
                                                                       ^ (byte)((ulong)uVar11 >>
                                                                               0x10),
                                                                       CONCAT11((byte)((ulong)uVar13
                                                                                      >> 8) ^
                                                                                (byte)((ulong)uVar11
                                                                                      >> 8),
                                                                                (byte)uVar13 ^
                                                                                (byte)uVar11)))))));
            pbVar3 = pbVar3 + 8;
            pbVar4 = pbVar4 + 8;
          } while (uVar8 != 0);
          bVar2 = uVar5 == uVar9;
          uVar5 = uVar5 & 7;
          pbVar6 = pbVar6 + uVar9;
          pbVar7 = pbVar7 + uVar9;
          if (bVar2) goto LAB_004bdc80;
        }
        do {
          uVar5 = uVar5 - 1;
          *pbVar7 = *pbVar7 ^ *pbVar6;
          pbVar6 = pbVar6 + 1;
          pbVar7 = pbVar7 + 1;
        } while (uVar5 != 0);
      }
LAB_004bdc80:
      memmove(*(void **)(param_1 + 0x18),param_2 + (__n - __n_00),__n_00);
      if (__n != 0) {
        memmove(param_2,*(void **)(param_1 + 0x30),__n);
      }
      uVar10 = uVar10 - uVar1;
      param_2 = param_2 + __n;
    } while (uVar10 != 0);
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bdaec"></a> `004bdaec` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-004bdaf0"></a> `004bdaf0` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bdaf4"></a> `004bdaf4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bdaf8"></a> `004bdaf8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bdafc"></a> `004bdafc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bdb00"></a> `004bdb00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004bdb04"></a> `004bdb04` | `09 a0 41 a9` | ldp x9,x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-004bdb08"></a> `004bdb08` | `15 01 09 cb` | sub x21,x8,x9 | `FALL_THROUGH`
<a id="insn-004bdb0c"></a> `004bdb0c` | `59 08 d5 9a` | udiv x25,x2,x21 | `FALL_THROUGH`
<a id="insn-004bdb10"></a> `004bdb10` | `28 8b 15 9b` | msub x8,x25,x21,x2 | `FALL_THROUGH`
<a id="insn-004bdb14"></a> `004bdb14` | `28 10 00 b5` | cbnz x8,0x004bdd18 | `CONDITIONAL_JUMP`
<a id="insn-004bdb18"></a> `004bdb18` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-004bdb1c"></a> `004bdb1c` | `bf 02 02 eb` | cmp x21,x2 | `FALL_THROUGH`
<a id="insn-004bdb20"></a> `004bdb20` | `09 01 00 54` | b.ls 0x004bdb40 | `CONDITIONAL_JUMP`
<a id="insn-004bdb24"></a> `004bdb24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004bdb28"></a> `004bdb28` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004bdb2c"></a> `004bdb2c` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bdb30"></a> `004bdb30` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bdb34"></a> `004bdb34` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bdb38"></a> `004bdb38` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-004bdb3c"></a> `004bdb3c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bdb40"></a> `004bdb40` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-004bdb44"></a> `004bdb44` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-004bdb48"></a> `004bdb48` | `04 00 00 14` | b 0x004bdb58 | `UNCONDITIONAL_JUMP`
<a id="insn-004bdb4c"></a> `004bdb4c` | `39 03 18 eb` | subs x25,x25,x24 | `FALL_THROUGH`
<a id="insn-004bdb50"></a> `004bdb50` | `d6 02 17 8b` | add x22,x22,x23 | `FALL_THROUGH`
<a id="insn-004bdb54"></a> `004bdb54` | `80 fe ff 54` | b.eq 0x004bdb24 | `CONDITIONAL_JUMP`
<a id="insn-004bdb58"></a> `004bdb58` | `28 7f 15 9b` | mul x8,x25,x21 | `FALL_THROUGH`
<a id="insn-004bdb5c"></a> `004bdb5c` | `82 26 43 a9` | ldp x2,x9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-004bdb60"></a> `004bdb60` | `80 06 40 f9` | ldr x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-004bdb64"></a> `004bdb64` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-004bdb68"></a> `004bdb68` | `29 01 02 cb` | sub x9,x9,x2 | `FALL_THROUGH`
<a id="insn-004bdb6c"></a> `004bdb6c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-004bdb70"></a> `004bdb70` | `37 31 88 9a` | csel x23,x9,x8,cc | `FALL_THROUGH`
<a id="insn-004bdb74"></a> `004bdb74` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004bdb78"></a> `004bdb78` | `f8 0a d5 9a` | udiv x24,x23,x21 | `FALL_THROUGH`
<a id="insn-004bdb7c"></a> `004bdb7c` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-004bdb80"></a> `004bdb80` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-004bdb84"></a> `004bdb84` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004bdb88"></a> `004bdb88` | `88 1a 40 f9` | ldr x8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-004bdb8c"></a> `004bdb8c` | `89 0e 40 f9` | ldr x9,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-004bdb90"></a> `004bdb90` | `bf 42 00 f1` | cmp x21,#0x10 | `FALL_THROUGH`
<a id="insn-004bdb94"></a> `004bdb94` | `ea 03 15 aa` | mov x10,x21 | `FALL_THROUGH`
<a id="insn-004bdb98"></a> `004bdb98` | `03 01 00 54` | b.cc 0x004bdbb8 | `CONDITIONAL_JUMP`
<a id="insn-004bdb9c"></a> `004bdb9c` | `20 05 c1 3c` | ldr q0,[x9], #0x10 | `FALL_THROUGH`
<a id="insn-004bdba0"></a> `004bdba0` | `01 01 c0 3d` | ldr q1,[x8] | `FALL_THROUGH`
<a id="insn-004bdba4"></a> `004bdba4` | `4a 41 00 d1` | sub x10,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004bdba8"></a> `004bdba8` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004bdbac"></a> `004bdbac` | `5f 3d 00 f1` | cmp x10,#0xf | `FALL_THROUGH`
<a id="insn-004bdbb0"></a> `004bdbb0` | `00 05 81 3c` | str q0,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-004bdbb4"></a> `004bdbb4` | `48 ff ff 54` | b.hi 0x004bdb9c | `CONDITIONAL_JUMP`
<a id="insn-004bdbb8"></a> `004bdbb8` | `4a 02 00 b4` | cbz x10,0x004bdc00 | `CONDITIONAL_JUMP`
<a id="insn-004bdbbc"></a> `004bdbbc` | `5f 21 00 f1` | cmp x10,#0x8 | `FALL_THROUGH`
<a id="insn-004bdbc0"></a> `004bdbc0` | `e3 00 00 54` | b.cc 0x004bdbdc | `CONDITIONAL_JUMP`
<a id="insn-004bdbc4"></a> `004bdbc4` | `2b 01 0a 8b` | add x11,x9,x10 | `FALL_THROUGH`
<a id="insn-004bdbc8"></a> `004bdbc8` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-004bdbcc"></a> `004bdbcc` | `e2 06 00 54` | b.cs 0x004bdca8 | `CONDITIONAL_JUMP`
<a id="insn-004bdbd0"></a> `004bdbd0` | `0b 01 0a 8b` | add x11,x8,x10 | `FALL_THROUGH`
<a id="insn-004bdbd4"></a> `004bdbd4` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-004bdbd8"></a> `004bdbd8` | `82 06 00 54` | b.cs 0x004bdca8 | `CONDITIONAL_JUMP`
<a id="insn-004bdbdc"></a> `004bdbdc` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-004bdbe0"></a> `004bdbe0` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-004bdbe4"></a> `004bdbe4` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-004bdbe8"></a> `004bdbe8` | `88 15 40 38` | ldrb w8,[x12], #0x1 | `FALL_THROUGH`
<a id="insn-004bdbec"></a> `004bdbec` | `a9 01 40 39` | ldrb w9,[x13] | `FALL_THROUGH`
<a id="insn-004bdbf0"></a> `004bdbf0` | `6b 05 00 f1` | subs x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-004bdbf4"></a> `004bdbf4` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-004bdbf8"></a> `004bdbf8` | `a8 15 00 38` | strb w8,[x13], #0x1 | `FALL_THROUGH`
<a id="insn-004bdbfc"></a> `004bdbfc` | `61 ff ff 54` | b.ne 0x004bdbe8 | `CONDITIONAL_JUMP`
<a id="insn-004bdc00"></a> `004bdc00` | `89 1a 40 f9` | ldr x9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-004bdc04"></a> `004bdc04` | `e8 02 15 cb` | sub x8,x23,x21 | `FALL_THROUGH`
<a id="insn-004bdc08"></a> `004bdc08` | `ea 03 16 aa` | mov x10,x22 | `FALL_THROUGH`
<a id="insn-004bdc0c"></a> `004bdc0c` | `1f 41 00 f1` | cmp x8,#0x10 | `FALL_THROUGH`
<a id="insn-004bdc10"></a> `004bdc10` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-004bdc14"></a> `004bdc14` | `29 01 15 8b` | add x9,x9,x21 | `FALL_THROUGH`
<a id="insn-004bdc18"></a> `004bdc18` | `03 01 00 54` | b.cc 0x004bdc38 | `CONDITIONAL_JUMP`
<a id="insn-004bdc1c"></a> `004bdc1c` | `40 05 c1 3c` | ldr q0,[x10], #0x10 | `FALL_THROUGH`
<a id="insn-004bdc20"></a> `004bdc20` | `21 01 c0 3d` | ldr q1,[x9] | `FALL_THROUGH`
<a id="insn-004bdc24"></a> `004bdc24` | `6b 41 00 d1` | sub x11,x11,#0x10 | `FALL_THROUGH`
<a id="insn-004bdc28"></a> `004bdc28` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004bdc2c"></a> `004bdc2c` | `7f 3d 00 f1` | cmp x11,#0xf | `FALL_THROUGH`
<a id="insn-004bdc30"></a> `004bdc30` | `20 05 81 3c` | str q0,[x9], #0x10 | `FALL_THROUGH`
<a id="insn-004bdc34"></a> `004bdc34` | `48 ff ff 54` | b.hi 0x004bdc1c | `CONDITIONAL_JUMP`
<a id="insn-004bdc38"></a> `004bdc38` | `4b 02 00 b4` | cbz x11,0x004bdc80 | `CONDITIONAL_JUMP`
<a id="insn-004bdc3c"></a> `004bdc3c` | `7f 21 00 f1` | cmp x11,#0x8 | `FALL_THROUGH`
<a id="insn-004bdc40"></a> `004bdc40` | `e3 00 00 54` | b.cc 0x004bdc5c | `CONDITIONAL_JUMP`
<a id="insn-004bdc44"></a> `004bdc44` | `4c 01 0b 8b` | add x12,x10,x11 | `FALL_THROUGH`
<a id="insn-004bdc48"></a> `004bdc48` | `3f 01 0c eb` | cmp x9,x12 | `FALL_THROUGH`
<a id="insn-004bdc4c"></a> `004bdc4c` | `a2 04 00 54` | b.cs 0x004bdce0 | `CONDITIONAL_JUMP`
<a id="insn-004bdc50"></a> `004bdc50` | `2c 01 0b 8b` | add x12,x9,x11 | `FALL_THROUGH`
<a id="insn-004bdc54"></a> `004bdc54` | `5f 01 0c eb` | cmp x10,x12 | `FALL_THROUGH`
<a id="insn-004bdc58"></a> `004bdc58` | `42 04 00 54` | b.cs 0x004bdce0 | `CONDITIONAL_JUMP`
<a id="insn-004bdc5c"></a> `004bdc5c` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-004bdc60"></a> `004bdc60` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-004bdc64"></a> `004bdc64` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-004bdc68"></a> `004bdc68` | `a9 15 40 38` | ldrb w9,[x13], #0x1 | `FALL_THROUGH`
<a id="insn-004bdc6c"></a> `004bdc6c` | `ca 01 40 39` | ldrb w10,[x14] | `FALL_THROUGH`
<a id="insn-004bdc70"></a> `004bdc70` | `8c 05 00 f1` | subs x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bdc74"></a> `004bdc74` | `49 01 09 4a` | eor w9,w10,w9 | `FALL_THROUGH`
<a id="insn-004bdc78"></a> `004bdc78` | `c9 15 00 38` | strb w9,[x14], #0x1 | `FALL_THROUGH`
<a id="insn-004bdc7c"></a> `004bdc7c` | `61 ff ff 54` | b.ne 0x004bdc68 | `CONDITIONAL_JUMP`
<a id="insn-004bdc80"></a> `004bdc80` | `80 0e 40 f9` | ldr x0,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-004bdc84"></a> `004bdc84` | `c1 02 08 8b` | add x1,x22,x8 | `FALL_THROUGH`
<a id="insn-004bdc88"></a> `004bdc88` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004bdc8c"></a> `004bdc8c` | `79 6d 1e 94` | bl 0x00c59270 | `UNCONDITIONAL_CALL`
<a id="insn-004bdc90"></a> `004bdc90` | `f7 f5 ff b4` | cbz x23,0x004bdb4c | `CONDITIONAL_JUMP`
<a id="insn-004bdc94"></a> `004bdc94` | `81 1a 40 f9` | ldr x1,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-004bdc98"></a> `004bdc98` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-004bdc9c"></a> `004bdc9c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-004bdca0"></a> `004bdca0` | `74 6d 1e 94` | bl 0x00c59270 | `UNCONDITIONAL_CALL`
<a id="insn-004bdca4"></a> `004bdca4` | `aa ff ff 17` | b 0x004bdb4c | `UNCONDITIONAL_JUMP`
<a id="insn-004bdca8"></a> `004bdca8` | `4e 01 7d 92` | and x14,x10,#0x8 | `FALL_THROUGH`
<a id="insn-004bdcac"></a> `004bdcac` | `4b 09 40 92` | and x11,x10,#0x7 | `FALL_THROUGH`
<a id="insn-004bdcb0"></a> `004bdcb0` | `2c 01 0e 8b` | add x12,x9,x14 | `FALL_THROUGH`
<a id="insn-004bdcb4"></a> `004bdcb4` | `0d 01 0e 8b` | add x13,x8,x14 | `FALL_THROUGH`
<a id="insn-004bdcb8"></a> `004bdcb8` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-004bdcbc"></a> `004bdcbc` | `20 85 40 fc` | ldr d0,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-004bdcc0"></a> `004bdcc0` | `01 01 40 fd` | ldr d1,[x8] | `FALL_THROUGH`
<a id="insn-004bdcc4"></a> `004bdcc4` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004bdcc8"></a> `004bdcc8` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004bdccc"></a> `004bdccc` | `00 85 00 fc` | str d0,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004bdcd0"></a> `004bdcd0` | `61 ff ff 54` | b.ne 0x004bdcbc | `CONDITIONAL_JUMP`
<a id="insn-004bdcd4"></a> `004bdcd4` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-004bdcd8"></a> `004bdcd8` | `81 f8 ff 54` | b.ne 0x004bdbe8 | `CONDITIONAL_JUMP`
<a id="insn-004bdcdc"></a> `004bdcdc` | `c9 ff ff 17` | b 0x004bdc00 | `UNCONDITIONAL_JUMP`
<a id="insn-004bdce0"></a> `004bdce0` | `6f 01 7d 92` | and x15,x11,#0x8 | `FALL_THROUGH`
<a id="insn-004bdce4"></a> `004bdce4` | `6c 09 40 92` | and x12,x11,#0x7 | `FALL_THROUGH`
<a id="insn-004bdce8"></a> `004bdce8` | `4d 01 0f 8b` | add x13,x10,x15 | `FALL_THROUGH`
<a id="insn-004bdcec"></a> `004bdcec` | `2e 01 0f 8b` | add x14,x9,x15 | `FALL_THROUGH`
<a id="insn-004bdcf0"></a> `004bdcf0` | `f0 03 0f aa` | mov x16,x15 | `FALL_THROUGH`
<a id="insn-004bdcf4"></a> `004bdcf4` | `40 85 40 fc` | ldr d0,[x10], #0x8 | `FALL_THROUGH`
<a id="insn-004bdcf8"></a> `004bdcf8` | `21 01 40 fd` | ldr d1,[x9] | `FALL_THROUGH`
<a id="insn-004bdcfc"></a> `004bdcfc` | `10 22 00 f1` | subs x16,x16,#0x8 | `FALL_THROUGH`
<a id="insn-004bdd00"></a> `004bdd00` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004bdd04"></a> `004bdd04` | `20 85 00 fc` | str d0,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-004bdd08"></a> `004bdd08` | `61 ff ff 54` | b.ne 0x004bdcf4 | `CONDITIONAL_JUMP`
<a id="insn-004bdd0c"></a> `004bdd0c` | `7f 01 0f eb` | cmp x11,x15 | `FALL_THROUGH`
<a id="insn-004bdd10"></a> `004bdd10` | `c1 fa ff 54` | b.ne 0x004bdc68 | `CONDITIONAL_JUMP`
<a id="insn-004bdd14"></a> `004bdd14` | `db ff ff 17` | b 0x004bdc80 | `UNCONDITIONAL_JUMP`
<a id="insn-004bdd18"></a> `004bdd18` | `40 ef ff f0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-004bdd1c"></a> `004bdd1c` | `00 44 32 91` | add x0,x0,#0xc91 | `FALL_THROUGH`
<a id="insn-004bdd20"></a> `004bdd20` | `81 ef ff f0` | adrp x1,0x2b0000 | `FALL_THROUGH`
<a id="insn-004bdd24"></a> `004bdd24` | `21 5c 2c 91` | add x1,x1,#0xb17 | `FALL_THROUGH`
<a id="insn-004bdd28"></a> `004bdd28` | `22 ef ff f0` | adrp x2,0x2a4000 | `FALL_THROUGH`
<a id="insn-004bdd2c"></a> `004bdd2c` | `42 4c 04 91` | add x2,x2,#0x113 | `FALL_THROUGH`
<a id="insn-004bdd30"></a> `004bdd30` | `43 ef ff d0` | adrp x3,0x2a7000 | `FALL_THROUGH`
<a id="insn-004bdd34"></a> `004bdd34` | `63 88 1a 91` | add x3,x3,#0x6a2 | `FALL_THROUGH`
<a id="insn-004bdd38"></a> `004bdd38` | `e4 a7 82 52` | mov w4,#0x153f | `FALL_THROUGH`
<a id="insn-004bdd3c"></a> `004bdd3c` | `11 6f 1e 94` | bl 0x00c59980 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004bdaec`](#insn-004bdaec) 範囲 `[['004bdaec', '004bdb17']]`
  - `CONDITIONAL_JUMP` [`004bdb14`](#insn-004bdb14) → [`004bdd18`](#insn-004bdd18)
  - `FALL_THROUGH` [`004bdb14`](#insn-004bdb14) → [`004bdb18`](#insn-004bdb18)
- ブロック [`004bdb18`](#insn-004bdb18) 範囲 `[['004bdb18', '004bdb23']]`
  - `CONDITIONAL_JUMP` [`004bdb20`](#insn-004bdb20) → [`004bdb40`](#insn-004bdb40)
  - `FALL_THROUGH` [`004bdb20`](#insn-004bdb20) → [`004bdb24`](#insn-004bdb24)
- ブロック [`004bdb24`](#insn-004bdb24) 範囲 `[['004bdb24', '004bdb3f']]`
- ブロック [`004bdb40`](#insn-004bdb40) 範囲 `[['004bdb40', '004bdb4b']]`
  - `UNCONDITIONAL_JUMP` [`004bdb48`](#insn-004bdb48) → [`004bdb58`](#insn-004bdb58)
- ブロック [`004bdb4c`](#insn-004bdb4c) 範囲 `[['004bdb4c', '004bdb57']]`
  - `CONDITIONAL_JUMP` [`004bdb54`](#insn-004bdb54) → [`004bdb24`](#insn-004bdb24)
  - `FALL_THROUGH` [`004bdb54`](#insn-004bdb54) → [`004bdb58`](#insn-004bdb58)
- ブロック [`004bdb58`](#insn-004bdb58) 範囲 `[['004bdb58', '004bdb9b']]`
  - `CONDITIONAL_JUMP` [`004bdb98`](#insn-004bdb98) → [`004bdbb8`](#insn-004bdbb8)
  - `FALL_THROUGH` [`004bdb98`](#insn-004bdb98) → [`004bdb9c`](#insn-004bdb9c)
- ブロック [`004bdb9c`](#insn-004bdb9c) 範囲 `[['004bdb9c', '004bdbb7']]`
  - `CONDITIONAL_JUMP` [`004bdbb4`](#insn-004bdbb4) → [`004bdb9c`](#insn-004bdb9c)
  - `FALL_THROUGH` [`004bdbb4`](#insn-004bdbb4) → [`004bdbb8`](#insn-004bdbb8)
- ブロック [`004bdbb8`](#insn-004bdbb8) 範囲 `[['004bdbb8', '004bdbbb']]`
  - `CONDITIONAL_JUMP` [`004bdbb8`](#insn-004bdbb8) → [`004bdc00`](#insn-004bdc00)
  - `FALL_THROUGH` [`004bdbb8`](#insn-004bdbb8) → [`004bdbbc`](#insn-004bdbbc)
- ブロック [`004bdbbc`](#insn-004bdbbc) 範囲 `[['004bdbbc', '004bdbc3']]`
  - `CONDITIONAL_JUMP` [`004bdbc0`](#insn-004bdbc0) → [`004bdbdc`](#insn-004bdbdc)
  - `FALL_THROUGH` [`004bdbc0`](#insn-004bdbc0) → [`004bdbc4`](#insn-004bdbc4)
- ブロック [`004bdbc4`](#insn-004bdbc4) 範囲 `[['004bdbc4', '004bdbcf']]`
  - `CONDITIONAL_JUMP` [`004bdbcc`](#insn-004bdbcc) → [`004bdca8`](#insn-004bdca8)
  - `FALL_THROUGH` [`004bdbcc`](#insn-004bdbcc) → [`004bdbd0`](#insn-004bdbd0)
- ブロック [`004bdbd0`](#insn-004bdbd0) 範囲 `[['004bdbd0', '004bdbdb']]`
  - `CONDITIONAL_JUMP` [`004bdbd8`](#insn-004bdbd8) → [`004bdca8`](#insn-004bdca8)
  - `FALL_THROUGH` [`004bdbd8`](#insn-004bdbd8) → [`004bdbdc`](#insn-004bdbdc)
- ブロック [`004bdbdc`](#insn-004bdbdc) 範囲 `[['004bdbdc', '004bdbe7']]`
  - `FALL_THROUGH` [`004bdbe4`](#insn-004bdbe4) → [`004bdbe8`](#insn-004bdbe8)
- ブロック [`004bdbe8`](#insn-004bdbe8) 範囲 `[['004bdbe8', '004bdbff']]`
  - `CONDITIONAL_JUMP` [`004bdbfc`](#insn-004bdbfc) → [`004bdbe8`](#insn-004bdbe8)
  - `FALL_THROUGH` [`004bdbfc`](#insn-004bdbfc) → [`004bdc00`](#insn-004bdc00)
- ブロック [`004bdc00`](#insn-004bdc00) 範囲 `[['004bdc00', '004bdc1b']]`
  - `CONDITIONAL_JUMP` [`004bdc18`](#insn-004bdc18) → [`004bdc38`](#insn-004bdc38)
  - `FALL_THROUGH` [`004bdc18`](#insn-004bdc18) → [`004bdc1c`](#insn-004bdc1c)
- ブロック [`004bdc1c`](#insn-004bdc1c) 範囲 `[['004bdc1c', '004bdc37']]`
  - `CONDITIONAL_JUMP` [`004bdc34`](#insn-004bdc34) → [`004bdc1c`](#insn-004bdc1c)
  - `FALL_THROUGH` [`004bdc34`](#insn-004bdc34) → [`004bdc38`](#insn-004bdc38)
- ブロック [`004bdc38`](#insn-004bdc38) 範囲 `[['004bdc38', '004bdc3b']]`
  - `CONDITIONAL_JUMP` [`004bdc38`](#insn-004bdc38) → [`004bdc80`](#insn-004bdc80)
  - `FALL_THROUGH` [`004bdc38`](#insn-004bdc38) → [`004bdc3c`](#insn-004bdc3c)
- ブロック [`004bdc3c`](#insn-004bdc3c) 範囲 `[['004bdc3c', '004bdc43']]`
  - `CONDITIONAL_JUMP` [`004bdc40`](#insn-004bdc40) → [`004bdc5c`](#insn-004bdc5c)
  - `FALL_THROUGH` [`004bdc40`](#insn-004bdc40) → [`004bdc44`](#insn-004bdc44)
- ブロック [`004bdc44`](#insn-004bdc44) 範囲 `[['004bdc44', '004bdc4f']]`
  - `CONDITIONAL_JUMP` [`004bdc4c`](#insn-004bdc4c) → [`004bdce0`](#insn-004bdce0)
  - `FALL_THROUGH` [`004bdc4c`](#insn-004bdc4c) → [`004bdc50`](#insn-004bdc50)
- ブロック [`004bdc50`](#insn-004bdc50) 範囲 `[['004bdc50', '004bdc5b']]`
  - `CONDITIONAL_JUMP` [`004bdc58`](#insn-004bdc58) → [`004bdce0`](#insn-004bdce0)
  - `FALL_THROUGH` [`004bdc58`](#insn-004bdc58) → [`004bdc5c`](#insn-004bdc5c)
- ブロック [`004bdc5c`](#insn-004bdc5c) 範囲 `[['004bdc5c', '004bdc67']]`
  - `FALL_THROUGH` [`004bdc64`](#insn-004bdc64) → [`004bdc68`](#insn-004bdc68)
- ブロック [`004bdc68`](#insn-004bdc68) 範囲 `[['004bdc68', '004bdc7f']]`
  - `CONDITIONAL_JUMP` [`004bdc7c`](#insn-004bdc7c) → [`004bdc68`](#insn-004bdc68)
  - `FALL_THROUGH` [`004bdc7c`](#insn-004bdc7c) → [`004bdc80`](#insn-004bdc80)
- ブロック [`004bdc80`](#insn-004bdc80) 範囲 `[['004bdc80', '004bdc93']]`
  - `CONDITIONAL_JUMP` [`004bdc90`](#insn-004bdc90) → [`004bdb4c`](#insn-004bdb4c)
  - `FALL_THROUGH` [`004bdc90`](#insn-004bdc90) → [`004bdc94`](#insn-004bdc94)
- ブロック [`004bdc94`](#insn-004bdc94) 範囲 `[['004bdc94', '004bdca7']]`
  - `UNCONDITIONAL_JUMP` [`004bdca4`](#insn-004bdca4) → [`004bdb4c`](#insn-004bdb4c)
- ブロック [`004bdca8`](#insn-004bdca8) 範囲 `[['004bdca8', '004bdcbb']]`
  - `FALL_THROUGH` [`004bdcb8`](#insn-004bdcb8) → [`004bdcbc`](#insn-004bdcbc)
- ブロック [`004bdcbc`](#insn-004bdcbc) 範囲 `[['004bdcbc', '004bdcd3']]`
  - `CONDITIONAL_JUMP` [`004bdcd0`](#insn-004bdcd0) → [`004bdcbc`](#insn-004bdcbc)
  - `FALL_THROUGH` [`004bdcd0`](#insn-004bdcd0) → [`004bdcd4`](#insn-004bdcd4)
- ブロック [`004bdcd4`](#insn-004bdcd4) 範囲 `[['004bdcd4', '004bdcdb']]`
  - `CONDITIONAL_JUMP` [`004bdcd8`](#insn-004bdcd8) → [`004bdbe8`](#insn-004bdbe8)
  - `FALL_THROUGH` [`004bdcd8`](#insn-004bdcd8) → [`004bdcdc`](#insn-004bdcdc)
- ブロック [`004bdcdc`](#insn-004bdcdc) 範囲 `[['004bdcdc', '004bdcdf']]`
  - `UNCONDITIONAL_JUMP` [`004bdcdc`](#insn-004bdcdc) → [`004bdc00`](#insn-004bdc00)
- ブロック [`004bdce0`](#insn-004bdce0) 範囲 `[['004bdce0', '004bdcf3']]`
  - `FALL_THROUGH` [`004bdcf0`](#insn-004bdcf0) → [`004bdcf4`](#insn-004bdcf4)
- ブロック [`004bdcf4`](#insn-004bdcf4) 範囲 `[['004bdcf4', '004bdd0b']]`
  - `CONDITIONAL_JUMP` [`004bdd08`](#insn-004bdd08) → [`004bdcf4`](#insn-004bdcf4)
  - `FALL_THROUGH` [`004bdd08`](#insn-004bdd08) → [`004bdd0c`](#insn-004bdd0c)
- ブロック [`004bdd0c`](#insn-004bdd0c) 範囲 `[['004bdd0c', '004bdd13']]`
  - `CONDITIONAL_JUMP` [`004bdd10`](#insn-004bdd10) → [`004bdc68`](#insn-004bdc68)
  - `FALL_THROUGH` [`004bdd10`](#insn-004bdd10) → [`004bdd14`](#insn-004bdd14)
- ブロック [`004bdd14`](#insn-004bdd14) 範囲 `[['004bdd14', '004bdd17']]`
  - `UNCONDITIONAL_JUMP` [`004bdd14`](#insn-004bdd14) → [`004bdc80`](#insn-004bdc80)
- ブロック [`004bdd18`](#insn-004bdd18) 範囲 `[['004bdd18', '004bdd3f']]`

## 命令位置別の参照

- [`004bdaec`](#insn-004bdaec) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdaf0`](#insn-004bdaf0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdaf4`](#insn-004bdaf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdaf8`](#insn-004bdaf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdafc`](#insn-004bdafc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb14`](#insn-004bdb14) → [`004bdd18`](#insn-004bdd18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb20`](#insn-004bdb20) → [`004bdb40`](#insn-004bdb40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb28`](#insn-004bdb28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb2c`](#insn-004bdb2c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb30`](#insn-004bdb30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb34`](#insn-004bdb34) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb38`](#insn-004bdb38) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb48`](#insn-004bdb48) → [`004bdb58`](#insn-004bdb58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb54`](#insn-004bdb54) → [`004bdb24`](#insn-004bdb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdb98`](#insn-004bdb98) → [`004bdbb8`](#insn-004bdbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbb4`](#insn-004bdbb4) → [`004bdb9c`](#insn-004bdb9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbb8`](#insn-004bdbb8) → [`004bdc00`](#insn-004bdc00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbc0`](#insn-004bdbc0) → [`004bdbdc`](#insn-004bdbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbcc`](#insn-004bdbcc) → [`004bdca8`](#insn-004bdca8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbd8`](#insn-004bdbd8) → [`004bdca8`](#insn-004bdca8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbfc`](#insn-004bdbfc) → [`004bdbe8`](#insn-004bdbe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc18`](#insn-004bdc18) → [`004bdc38`](#insn-004bdc38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc34`](#insn-004bdc34) → [`004bdc1c`](#insn-004bdc1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc38`](#insn-004bdc38) → [`004bdc80`](#insn-004bdc80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc40`](#insn-004bdc40) → [`004bdc5c`](#insn-004bdc5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc4c`](#insn-004bdc4c) → [`004bdce0`](#insn-004bdce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc58`](#insn-004bdc58) → [`004bdce0`](#insn-004bdce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc7c`](#insn-004bdc7c) → [`004bdc68`](#insn-004bdc68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc8c`](#insn-004bdc8c) → [`00c59270`](../00c59/00c59270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59270` · 推定シンボル `None` · 推定型 `None`
- [`004bdc90`](#insn-004bdc90) → [`004bdb4c`](#insn-004bdb4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdca0`](#insn-004bdca0) → [`00c59270`](../00c59/00c59270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59270` · 推定シンボル `None` · 推定型 `None`
- [`004bdca4`](#insn-004bdca4) → [`004bdb4c`](#insn-004bdb4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdcd0`](#insn-004bdcd0) → [`004bdcbc`](#insn-004bdcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdcd8`](#insn-004bdcd8) → [`004bdbe8`](#insn-004bdbe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdcdc`](#insn-004bdcdc) → [`004bdc00`](#insn-004bdc00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdd08`](#insn-004bdd08) → [`004bdcf4`](#insn-004bdcf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdd10`](#insn-004bdd10) → [`004bdc68`](#insn-004bdc68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdd14`](#insn-004bdd14) → [`004bdc80`](#insn-004bdc80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdd1c`](#insn-004bdd1c) → `002a8c91`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bdd24`](#insn-004bdd24) → `002b0b17`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bdd2c`](#insn-004bdd2c) → `002a4113`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bdd34`](#insn-004bdd34) → `002a76a2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bdd3c`](#insn-004bdd3c) → [`00c59980`](../00c59/00c59980.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59980` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bdaec`](#insn-004bdaec)

~~~json
{
  "source": "004bdaec",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdaf0`](#insn-004bdaf0)

~~~json
{
  "source": "004bdaf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdaf4`](#insn-004bdaf4)

~~~json
{
  "source": "004bdaf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdaf8`](#insn-004bdaf8)

~~~json
{
  "source": "004bdaf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdafc`](#insn-004bdafc)

~~~json
{
  "source": "004bdafc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb14`](#insn-004bdb14)

~~~json
{
  "source": "004bdb14",
  "target": "004bdd18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb20`](#insn-004bdb20)

~~~json
{
  "source": "004bdb20",
  "target": "004bdb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb28`](#insn-004bdb28)

~~~json
{
  "source": "004bdb28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb2c`](#insn-004bdb2c)

~~~json
{
  "source": "004bdb2c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb30`](#insn-004bdb30)

~~~json
{
  "source": "004bdb30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb34`](#insn-004bdb34)

~~~json
{
  "source": "004bdb34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb38`](#insn-004bdb38)

~~~json
{
  "source": "004bdb38",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb48`](#insn-004bdb48)

~~~json
{
  "source": "004bdb48",
  "target": "004bdb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb54`](#insn-004bdb54)

~~~json
{
  "source": "004bdb54",
  "target": "004bdb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdb98`](#insn-004bdb98)

~~~json
{
  "source": "004bdb98",
  "target": "004bdbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbb4`](#insn-004bdbb4)

~~~json
{
  "source": "004bdbb4",
  "target": "004bdb9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbb8`](#insn-004bdbb8)

~~~json
{
  "source": "004bdbb8",
  "target": "004bdc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbc0`](#insn-004bdbc0)

~~~json
{
  "source": "004bdbc0",
  "target": "004bdbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbcc`](#insn-004bdbcc)

~~~json
{
  "source": "004bdbcc",
  "target": "004bdca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbd8`](#insn-004bdbd8)

~~~json
{
  "source": "004bdbd8",
  "target": "004bdca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbfc`](#insn-004bdbfc)

~~~json
{
  "source": "004bdbfc",
  "target": "004bdbe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc18`](#insn-004bdc18)

~~~json
{
  "source": "004bdc18",
  "target": "004bdc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc34`](#insn-004bdc34)

~~~json
{
  "source": "004bdc34",
  "target": "004bdc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc38`](#insn-004bdc38)

~~~json
{
  "source": "004bdc38",
  "target": "004bdc80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc40`](#insn-004bdc40)

~~~json
{
  "source": "004bdc40",
  "target": "004bdc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc4c`](#insn-004bdc4c)

~~~json
{
  "source": "004bdc4c",
  "target": "004bdce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc58`](#insn-004bdc58)

~~~json
{
  "source": "004bdc58",
  "target": "004bdce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc7c`](#insn-004bdc7c)

~~~json
{
  "source": "004bdc7c",
  "target": "004bdc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc8c`](#insn-004bdc8c)

~~~json
{
  "source": "004bdc8c",
  "target": "00c59270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bdc90`](#insn-004bdc90)

~~~json
{
  "source": "004bdc90",
  "target": "004bdb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdca0`](#insn-004bdca0)

~~~json
{
  "source": "004bdca0",
  "target": "00c59270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bdca4`](#insn-004bdca4)

~~~json
{
  "source": "004bdca4",
  "target": "004bdb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdcd0`](#insn-004bdcd0)

~~~json
{
  "source": "004bdcd0",
  "target": "004bdcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdcd8`](#insn-004bdcd8)

~~~json
{
  "source": "004bdcd8",
  "target": "004bdbe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdcdc`](#insn-004bdcdc)

~~~json
{
  "source": "004bdcdc",
  "target": "004bdc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdd08`](#insn-004bdd08)

~~~json
{
  "source": "004bdd08",
  "target": "004bdcf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdd10`](#insn-004bdd10)

~~~json
{
  "source": "004bdd10",
  "target": "004bdc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdd14`](#insn-004bdd14)

~~~json
{
  "source": "004bdd14",
  "target": "004bdc80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdd1c`](#insn-004bdd1c)

~~~json
{
  "source": "004bdd1c",
  "target": "002a8c91",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8c91",
  "offset": 0,
  "size": 13,
  "datatype": "string",
  "bytes": "737a2025204253203d3d203000",
  "capture_start": "002a8c91",
  "capture_bytes": 13,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bdd24`](#insn-004bdd24)

~~~json
{
  "source": "004bdd24",
  "target": "002b0b17",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b0b17",
  "offset": 0,
  "size": 21,
  "datatype": "string",
  "bytes": "496e7075742069732066756c6c20626c6f636b7300",
  "capture_start": "002b0b17",
  "capture_bytes": 21,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bdd2c`](#insn-004bdd2c)

~~~json
{
  "source": "004bdd2c",
  "target": "002a4113",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4113",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "70726f6365737300",
  "capture_start": "002a4113",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bdd34`](#insn-004bdd34)

~~~json
{
  "source": "004bdd34",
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
- 参照命令 [`004bdd3c`](#insn-004bdd3c)

~~~json
{
  "source": "004bdd3c",
  "target": "00c59980",
  "target_space": "ram",
  "resolution": "function"
}
~~~
