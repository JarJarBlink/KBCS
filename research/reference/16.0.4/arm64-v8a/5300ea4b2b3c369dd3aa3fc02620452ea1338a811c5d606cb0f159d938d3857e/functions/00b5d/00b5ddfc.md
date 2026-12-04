# 00b5ddfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5db78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5db78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0037.md#compare-6ff6e8a7a6c16506262477183bdc24f7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5ddfc",
  "name": "_ZN8firebase15CleanupNotifier16UnregisterObjectEPv",
  "size": 224,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "78d39540db8a4ab351ab034241804d7bae0a73723a80a8c3e359214929a90c50",
  "source_text_sha256": "78d39540db8a4ab351ab034241804d7bae0a73723a80a8c3e359214929a90c50",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5ddfc",
        "00b5dedb"
      ]
    ],
    "bytes_sha256": "3e7e8666e04e582bde4e88b67a660f941e29ff0dea697f64d8890d77b6b49184",
    "instruction_count": 56,
    "instruction_bytes": 224,
    "body_bytes": 224,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5bf40](../00c5b/00c5bf40.md)

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5c900](../00c5c/00c5c900.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3350 bytes

~~~c

void _ZN8firebase15CleanupNotifier16UnregisterObjectEPv(long param_1,ulong param_2)

{
  bool bVar1;
  void *pvVar2;
  undefined8 *puVar3;
  long *plVar4;
  void *pvVar5;
  long *plVar6;
  long lVar7;
  undefined8 *__ptr;
  
  _ZN8firebase5Mutex7AcquireEv();
                    /* catch() { ... } // from try @ 00b55f08 with catch @ 00b5de18 */
  puVar3 = (undefined8 *)(param_1 + 0x30);
  pvVar2 = (void *)*puVar3;
  pvVar5 = pvVar2;
  __ptr = puVar3;
  if (pvVar2 != (void *)0x0) {
    do {
      bVar1 = *(ulong *)((long)pvVar5 + 0x20) < param_2;
      if (!bVar1) {
        __ptr = pvVar5;
      }
      pvVar5 = *(void **)((long)pvVar5 + (ulong)bVar1 * 8);
                    /* catch() { ... } // from try @ 00b55efc with catch @ 00b5de40 */
    } while (pvVar5 != (void *)0x0);
    if ((__ptr != puVar3) && ((ulong)__ptr[4] <= param_2)) {
                    /* catch() { ... } // from try @ 00b5bd64 with catch @ 00b5de58 */
      plVar6 = (long *)__ptr[1];
      if ((long *)__ptr[1] == (long *)0x0) {
        plVar6 = __ptr + 2;
                    /* catch() { ... } // from try @ 00b5bc84 with catch @ 00b5de70 */
                    /* catch() { ... } // from try @ 00b5bc40 with catch @ 00b5de74 */
        plVar4 = (long *)*plVar6;
        if ((void *)*plVar4 != __ptr) {
          do {
            lVar7 = *plVar6;
                    /* catch() { ... } // from try @ 00b5bc1c with catch @ 00b5de88 */
                    /* catch() { ... } // from try @ 00b5bbcc with catch @ 00b5de8c */
            plVar6 = (long *)(lVar7 + 0x10);
            plVar4 = (long *)*plVar6;
                    /* catch() { ... } // from try @ 00b5bb7c with catch @ 00b5de90 */
                    /* catch() { ... } // from try @ 00b5bb4c with catch @ 00b5de94 */
                    /* catch() { ... } // from try @ 00b5bb04 with catch @ 00b5de98 */
          } while (*plVar4 != lVar7);
        }
      }
      else {
        do {
          plVar4 = plVar6;
          plVar6 = (long *)*plVar4;
        } while ((long *)*plVar4 != (long *)0x0);
      }
      if (*(void **)(param_1 + 0x28) == __ptr) {
                    /* catch() { ... } // from try @ 00b5babc with catch @ 00b5dea8 */
        *(long **)(param_1 + 0x28) = plVar4;
      }
                    /* catch() { ... } // from try @ 00b5ba8c with catch @ 00b5deac */
                    /* catch() { ... } // from try @ 00b5ba64 with catch @ 00b5deb0 */
                    /* catch() { ... } // from try @ 00b5ba34 with catch @ 00b5deb4 */
                    /* catch() { ... } // from try @ 00b5b9b8 with catch @ 00b5deb8 */
      *(long *)(param_1 + 0x38) = *(long *)(param_1 + 0x38) + -1;
                    /* catch() { ... } // from try @ 00b5b988 with catch @ 00b5debc */
      _ZNSt6__ndk113__tree_removeIPNS_16__tree_node_baseIPvEEEEvT_S5_(pvVar2,__ptr);
                    /* catch() { ... } // from try @ 00b5b8d4 with catch @ 00b5dec4 */
      _ZdlPv(__ptr);
    }
  }
                    /* catch() { ... } // from try @ 00b5b8a4 with catch @ 00b5dec8 */
                    /* catch() { ... } // from try @ 00b5b874 with catch @ 00b5ded0 */
                    /* catch() { ... } // from try @ 00b5b7e8 with catch @ 00b5ded4 */
                    /* catch() { ... } // from try @ 00b5b7b8 with catch @ 00b5ded8 */
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5ddfc"></a> `00b5ddfc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b5de00"></a> `00b5de00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5de04"></a> `00b5de04` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5de08"></a> `00b5de08` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b5de0c"></a> `00b5de0c` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00b5de10"></a> `00b5de10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b5de14"></a> `00b5de14` | `c7 f7 03 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00b5de18"></a> `00b5de18` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00b5de1c"></a> `00b5de1c` | `00 0d 43 f8` | ldr x0,[x8, #0x30]! | `FALL_THROUGH`
<a id="insn-00b5de20"></a> `00b5de20` | `40 05 00 b4` | cbz x0,0x00b5dec8 | `CONDITIONAL_JUMP`
<a id="insn-00b5de24"></a> `00b5de24` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00b5de28"></a> `00b5de28` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00b5de2c"></a> `00b5de2c` | `2a 11 40 f9` | ldr x10,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00b5de30"></a> `00b5de30` | `5f 01 15 eb` | cmp x10,x21 | `FALL_THROUGH`
<a id="insn-00b5de34"></a> `00b5de34` | `ea 27 9f 1a` | cset w10,cc | `FALL_THROUGH`
<a id="insn-00b5de38"></a> `00b5de38` | `94 32 89 9a` | csel x20,x20,x9,cc | `FALL_THROUGH`
<a id="insn-00b5de3c"></a> `00b5de3c` | `29 59 6a f8` | ldr x9,[x9, w10, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b5de40"></a> `00b5de40` | `69 ff ff b5` | cbnz x9,0x00b5de2c | `CONDITIONAL_JUMP`
<a id="insn-00b5de44"></a> `00b5de44` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00b5de48"></a> `00b5de48` | `00 04 00 54` | b.eq 0x00b5dec8 | `CONDITIONAL_JUMP`
<a id="insn-00b5de4c"></a> `00b5de4c` | `88 12 40 f9` | ldr x8,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00b5de50"></a> `00b5de50` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00b5de54"></a> `00b5de54` | `a8 03 00 54` | b.hi 0x00b5dec8 | `CONDITIONAL_JUMP`
<a id="insn-00b5de58"></a> `00b5de58` | `89 06 40 f9` | ldr x9,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00b5de5c"></a> `00b5de5c` | `a9 00 00 b4` | cbz x9,0x00b5de70 | `CONDITIONAL_JUMP`
<a id="insn-00b5de60"></a> `00b5de60` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00b5de64"></a> `00b5de64` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00b5de68"></a> `00b5de68` | `c9 ff ff b5` | cbnz x9,0x00b5de60 | `CONDITIONAL_JUMP`
<a id="insn-00b5de6c"></a> `00b5de6c` | `0c 00 00 14` | b 0x00b5de9c | `UNCONDITIONAL_JUMP`
<a id="insn-00b5de70"></a> `00b5de70` | `e9 03 14 aa` | mov x9,x20 | `FALL_THROUGH`
<a id="insn-00b5de74"></a> `00b5de74` | `28 0d 41 f8` | ldr x8,[x9, #0x10]! | `FALL_THROUGH`
<a id="insn-00b5de78"></a> `00b5de78` | `0a 01 40 f9` | ldr x10,[x8] | `FALL_THROUGH`
<a id="insn-00b5de7c"></a> `00b5de7c` | `5f 01 14 eb` | cmp x10,x20 | `FALL_THROUGH`
<a id="insn-00b5de80"></a> `00b5de80` | `e0 00 00 54` | b.eq 0x00b5de9c | `CONDITIONAL_JUMP`
<a id="insn-00b5de84"></a> `00b5de84` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00b5de88"></a> `00b5de88` | `e9 03 0a aa` | mov x9,x10 | `FALL_THROUGH`
<a id="insn-00b5de8c"></a> `00b5de8c` | `28 0d 41 f8` | ldr x8,[x9, #0x10]! | `FALL_THROUGH`
<a id="insn-00b5de90"></a> `00b5de90` | `0b 01 40 f9` | ldr x11,[x8] | `FALL_THROUGH`
<a id="insn-00b5de94"></a> `00b5de94` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00b5de98"></a> `00b5de98` | `61 ff ff 54` | b.ne 0x00b5de84 | `CONDITIONAL_JUMP`
<a id="insn-00b5de9c"></a> `00b5de9c` | `69 16 40 f9` | ldr x9,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00b5dea0"></a> `00b5dea0` | `3f 01 14 eb` | cmp x9,x20 | `FALL_THROUGH`
<a id="insn-00b5dea4"></a> `00b5dea4` | `41 00 00 54` | b.ne 0x00b5deac | `CONDITIONAL_JUMP`
<a id="insn-00b5dea8"></a> `00b5dea8` | `68 16 00 f9` | str x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00b5deac"></a> `00b5deac` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00b5deb0"></a> `00b5deb0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b5deb4"></a> `00b5deb4` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b5deb8"></a> `00b5deb8` | `68 1e 00 f9` | str x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00b5debc"></a> `00b5debc` | `91 fa 03 94` | bl 0x00c5c900 | `UNCONDITIONAL_CALL`
<a id="insn-00b5dec0"></a> `00b5dec0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b5dec4"></a> `00b5dec4` | `c7 ec 03 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5dec8"></a> `00b5dec8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5decc"></a> `00b5decc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5ded0"></a> `00b5ded0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ded4"></a> `00b5ded4` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b5ded8"></a> `00b5ded8` | `9a f7 03 14` | b 0x00c5bd40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5ddfc`](#insn-00b5ddfc) 範囲 `[['00b5ddfc', '00b5de17']]`
  - `FALL_THROUGH` [`00b5de14`](#insn-00b5de14) → [`00b5de18`](#insn-00b5de18)
- ブロック [`00b5de18`](#insn-00b5de18) 範囲 `[['00b5de18', '00b5de23']]`
  - `CONDITIONAL_JUMP` [`00b5de20`](#insn-00b5de20) → [`00b5dec8`](#insn-00b5dec8)
  - `FALL_THROUGH` [`00b5de20`](#insn-00b5de20) → [`00b5de24`](#insn-00b5de24)
- ブロック [`00b5de24`](#insn-00b5de24) 範囲 `[['00b5de24', '00b5de27']]`
  - `FALL_THROUGH` [`00b5de24`](#insn-00b5de24) → [`00b5de28`](#insn-00b5de28)
- ブロック [`00b5de28`](#insn-00b5de28) 範囲 `[['00b5de28', '00b5de2b']]`
  - `FALL_THROUGH` [`00b5de28`](#insn-00b5de28) → [`00b5de2c`](#insn-00b5de2c)
- ブロック [`00b5de2c`](#insn-00b5de2c) 範囲 `[['00b5de2c', '00b5de3f']]`
  - `FALL_THROUGH` [`00b5de3c`](#insn-00b5de3c) → [`00b5de40`](#insn-00b5de40)
- ブロック [`00b5de40`](#insn-00b5de40) 範囲 `[['00b5de40', '00b5de43']]`
  - `CONDITIONAL_JUMP` [`00b5de40`](#insn-00b5de40) → [`00b5de2c`](#insn-00b5de2c)
  - `FALL_THROUGH` [`00b5de40`](#insn-00b5de40) → [`00b5de44`](#insn-00b5de44)
- ブロック [`00b5de44`](#insn-00b5de44) 範囲 `[['00b5de44', '00b5de4b']]`
  - `CONDITIONAL_JUMP` [`00b5de48`](#insn-00b5de48) → [`00b5dec8`](#insn-00b5dec8)
  - `FALL_THROUGH` [`00b5de48`](#insn-00b5de48) → [`00b5de4c`](#insn-00b5de4c)
- ブロック [`00b5de4c`](#insn-00b5de4c) 範囲 `[['00b5de4c', '00b5de57']]`
  - `CONDITIONAL_JUMP` [`00b5de54`](#insn-00b5de54) → [`00b5dec8`](#insn-00b5dec8)
  - `FALL_THROUGH` [`00b5de54`](#insn-00b5de54) → [`00b5de58`](#insn-00b5de58)
- ブロック [`00b5de58`](#insn-00b5de58) 範囲 `[['00b5de58', '00b5de5f']]`
  - `CONDITIONAL_JUMP` [`00b5de5c`](#insn-00b5de5c) → [`00b5de70`](#insn-00b5de70)
  - `FALL_THROUGH` [`00b5de5c`](#insn-00b5de5c) → [`00b5de60`](#insn-00b5de60)
- ブロック [`00b5de60`](#insn-00b5de60) 範囲 `[['00b5de60', '00b5de6b']]`
  - `CONDITIONAL_JUMP` [`00b5de68`](#insn-00b5de68) → [`00b5de60`](#insn-00b5de60)
  - `FALL_THROUGH` [`00b5de68`](#insn-00b5de68) → [`00b5de6c`](#insn-00b5de6c)
- ブロック [`00b5de6c`](#insn-00b5de6c) 範囲 `[['00b5de6c', '00b5de6f']]`
  - `UNCONDITIONAL_JUMP` [`00b5de6c`](#insn-00b5de6c) → [`00b5de9c`](#insn-00b5de9c)
- ブロック [`00b5de70`](#insn-00b5de70) 範囲 `[['00b5de70', '00b5de73']]`
  - `FALL_THROUGH` [`00b5de70`](#insn-00b5de70) → [`00b5de74`](#insn-00b5de74)
- ブロック [`00b5de74`](#insn-00b5de74) 範囲 `[['00b5de74', '00b5de83']]`
  - `CONDITIONAL_JUMP` [`00b5de80`](#insn-00b5de80) → [`00b5de9c`](#insn-00b5de9c)
  - `FALL_THROUGH` [`00b5de80`](#insn-00b5de80) → [`00b5de84`](#insn-00b5de84)
- ブロック [`00b5de84`](#insn-00b5de84) 範囲 `[['00b5de84', '00b5de87']]`
  - `FALL_THROUGH` [`00b5de84`](#insn-00b5de84) → [`00b5de88`](#insn-00b5de88)
- ブロック [`00b5de88`](#insn-00b5de88) 範囲 `[['00b5de88', '00b5de8b']]`
  - `FALL_THROUGH` [`00b5de88`](#insn-00b5de88) → [`00b5de8c`](#insn-00b5de8c)
- ブロック [`00b5de8c`](#insn-00b5de8c) 範囲 `[['00b5de8c', '00b5de8f']]`
  - `FALL_THROUGH` [`00b5de8c`](#insn-00b5de8c) → [`00b5de90`](#insn-00b5de90)
- ブロック [`00b5de90`](#insn-00b5de90) 範囲 `[['00b5de90', '00b5de93']]`
  - `FALL_THROUGH` [`00b5de90`](#insn-00b5de90) → [`00b5de94`](#insn-00b5de94)
- ブロック [`00b5de94`](#insn-00b5de94) 範囲 `[['00b5de94', '00b5de97']]`
  - `FALL_THROUGH` [`00b5de94`](#insn-00b5de94) → [`00b5de98`](#insn-00b5de98)
- ブロック [`00b5de98`](#insn-00b5de98) 範囲 `[['00b5de98', '00b5de9b']]`
  - `CONDITIONAL_JUMP` [`00b5de98`](#insn-00b5de98) → [`00b5de84`](#insn-00b5de84)
  - `FALL_THROUGH` [`00b5de98`](#insn-00b5de98) → [`00b5de9c`](#insn-00b5de9c)
- ブロック [`00b5de9c`](#insn-00b5de9c) 範囲 `[['00b5de9c', '00b5dea7']]`
  - `CONDITIONAL_JUMP` [`00b5dea4`](#insn-00b5dea4) → [`00b5deac`](#insn-00b5deac)
  - `FALL_THROUGH` [`00b5dea4`](#insn-00b5dea4) → [`00b5dea8`](#insn-00b5dea8)
- ブロック [`00b5dea8`](#insn-00b5dea8) 範囲 `[['00b5dea8', '00b5deab']]`
  - `FALL_THROUGH` [`00b5dea8`](#insn-00b5dea8) → [`00b5deac`](#insn-00b5deac)
- ブロック [`00b5deac`](#insn-00b5deac) 範囲 `[['00b5deac', '00b5deaf']]`
  - `FALL_THROUGH` [`00b5deac`](#insn-00b5deac) → [`00b5deb0`](#insn-00b5deb0)
- ブロック [`00b5deb0`](#insn-00b5deb0) 範囲 `[['00b5deb0', '00b5deb3']]`
  - `FALL_THROUGH` [`00b5deb0`](#insn-00b5deb0) → [`00b5deb4`](#insn-00b5deb4)
- ブロック [`00b5deb4`](#insn-00b5deb4) 範囲 `[['00b5deb4', '00b5deb7']]`
  - `FALL_THROUGH` [`00b5deb4`](#insn-00b5deb4) → [`00b5deb8`](#insn-00b5deb8)
- ブロック [`00b5deb8`](#insn-00b5deb8) 範囲 `[['00b5deb8', '00b5debb']]`
  - `FALL_THROUGH` [`00b5deb8`](#insn-00b5deb8) → [`00b5debc`](#insn-00b5debc)
- ブロック [`00b5debc`](#insn-00b5debc) 範囲 `[['00b5debc', '00b5dec3']]`
  - `FALL_THROUGH` [`00b5dec0`](#insn-00b5dec0) → [`00b5dec4`](#insn-00b5dec4)
- ブロック [`00b5dec4`](#insn-00b5dec4) 範囲 `[['00b5dec4', '00b5dec7']]`
  - `FALL_THROUGH` [`00b5dec4`](#insn-00b5dec4) → [`00b5dec8`](#insn-00b5dec8)
- ブロック [`00b5dec8`](#insn-00b5dec8) 範囲 `[['00b5dec8', '00b5decf']]`
  - `FALL_THROUGH` [`00b5decc`](#insn-00b5decc) → [`00b5ded0`](#insn-00b5ded0)
- ブロック [`00b5ded0`](#insn-00b5ded0) 範囲 `[['00b5ded0', '00b5ded3']]`
  - `FALL_THROUGH` [`00b5ded0`](#insn-00b5ded0) → [`00b5ded4`](#insn-00b5ded4)
- ブロック [`00b5ded4`](#insn-00b5ded4) 範囲 `[['00b5ded4', '00b5ded7']]`
  - `FALL_THROUGH` [`00b5ded4`](#insn-00b5ded4) → [`00b5ded8`](#insn-00b5ded8)
- ブロック [`00b5ded8`](#insn-00b5ded8) 範囲 `[['00b5ded8', '00b5dedb']]`

## 命令位置別の参照

- [`00b5ddfc`](#insn-00b5ddfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de00`](#insn-00b5de00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de04`](#insn-00b5de04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de14`](#insn-00b5de14) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00b5de20`](#insn-00b5de20) → [`00b5dec8`](#insn-00b5dec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de40`](#insn-00b5de40) → [`00b5de2c`](#insn-00b5de2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de48`](#insn-00b5de48) → [`00b5dec8`](#insn-00b5dec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de54`](#insn-00b5de54) → [`00b5dec8`](#insn-00b5dec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de5c`](#insn-00b5de5c) → [`00b5de70`](#insn-00b5de70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de68`](#insn-00b5de68) → [`00b5de60`](#insn-00b5de60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de6c`](#insn-00b5de6c) → [`00b5de9c`](#insn-00b5de9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de80`](#insn-00b5de80) → [`00b5de9c`](#insn-00b5de9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5de98`](#insn-00b5de98) → [`00b5de84`](#insn-00b5de84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dea4`](#insn-00b5dea4) → [`00b5deac`](#insn-00b5deac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5debc`](#insn-00b5debc) → [`00c5c900`](../00c5c/00c5c900.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c900` · 推定シンボル `None` · 推定型 `None`
- [`00b5dec4`](#insn-00b5dec4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b5decc`](#insn-00b5decc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ded0`](#insn-00b5ded0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ded8`](#insn-00b5ded8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5ddfc`](#insn-00b5ddfc)

~~~json
{
  "source": "00b5ddfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de00`](#insn-00b5de00)

~~~json
{
  "source": "00b5de00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de04`](#insn-00b5de04)

~~~json
{
  "source": "00b5de04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de14`](#insn-00b5de14)

~~~json
{
  "source": "00b5de14",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5de20`](#insn-00b5de20)

~~~json
{
  "source": "00b5de20",
  "target": "00b5dec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de40`](#insn-00b5de40)

~~~json
{
  "source": "00b5de40",
  "target": "00b5de2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de48`](#insn-00b5de48)

~~~json
{
  "source": "00b5de48",
  "target": "00b5dec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de54`](#insn-00b5de54)

~~~json
{
  "source": "00b5de54",
  "target": "00b5dec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de5c`](#insn-00b5de5c)

~~~json
{
  "source": "00b5de5c",
  "target": "00b5de70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de68`](#insn-00b5de68)

~~~json
{
  "source": "00b5de68",
  "target": "00b5de60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de6c`](#insn-00b5de6c)

~~~json
{
  "source": "00b5de6c",
  "target": "00b5de9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de80`](#insn-00b5de80)

~~~json
{
  "source": "00b5de80",
  "target": "00b5de9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5de98`](#insn-00b5de98)

~~~json
{
  "source": "00b5de98",
  "target": "00b5de84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dea4`](#insn-00b5dea4)

~~~json
{
  "source": "00b5dea4",
  "target": "00b5deac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5debc`](#insn-00b5debc)

~~~json
{
  "source": "00b5debc",
  "target": "00c5c900",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5dec4`](#insn-00b5dec4)

~~~json
{
  "source": "00b5dec4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5decc`](#insn-00b5decc)

~~~json
{
  "source": "00b5decc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ded0`](#insn-00b5ded0)

~~~json
{
  "source": "00b5ded0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ded8`](#insn-00b5ded8)

~~~json
{
  "source": "00b5ded8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
