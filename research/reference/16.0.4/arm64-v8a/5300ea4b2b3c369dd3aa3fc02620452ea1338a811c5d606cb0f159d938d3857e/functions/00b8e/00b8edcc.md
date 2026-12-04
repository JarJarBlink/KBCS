# 00b8edcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b8eb48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0038.md#compare-f68960b9a72041d6753aa95730b1ee80)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b8edcc",
  "name": "FUN_00b8edcc",
  "size": 416,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9c209088cbd1f0a16596a2bb1d824a95a58b4aeefdd2417a0f7fc29540c32033",
  "source_text_sha256": "9c209088cbd1f0a16596a2bb1d824a95a58b4aeefdd2417a0f7fc29540c32033",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b8edcc",
        "00b8ef6b"
      ]
    ],
    "bytes_sha256": "ae0b3c8d5f67e830c20b0ef6533b00b25258c7bf8e0bfac16df1b211d226046d",
    "instruction_count": 104,
    "instruction_bytes": 416,
    "body_bytes": 416,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b8d1d8](../00b8d/00b8d1d8.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c59310](../00c59/00c59310.md)
- [00c59330](../00c59/00c59330.md)
- [00c5c470](../00c5c/00c5c470.md)
- [00c5dbb0](../00c5d/00c5dbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4009 bytes

~~~c

ulong FUN_00b8edcc(char *param_1,byte *param_2)

{
  byte bVar1;
  long lVar2;
  size_t __n;
  ulong uVar3;
  byte *pbVar4;
  ulong uVar5;
  void *__dest;
  ulong uVar6;
  ulong local_88;
  size_t local_80;
  void *local_78;
  byte local_70 [16];
  byte *local_60;
  long local_58;
  
                    /* catch() { ... } // from try @ 00b8ca00 with catch @ 00b8ede4 */
  lVar2 = tpidr_el0;
                    /* catch() { ... } // from try @ 00b8c930 with catch @ 00b8edec */
  local_58 = *(long *)(lVar2 + 0x28);
                    /* catch() { ... } // from try @ 00b8c8fc with catch @ 00b8edf4 */
                    /* catch() { ... } // from try @ 00b8c7b0 with catch @ 00b8edfc */
  uVar6 = 0xcbf29ce484222645;
  uVar5 = 0;
  if (param_1 == (char *)0x0) goto LAB_00b8ef04;
  local_80 = 0;
  local_78 = (void *)0x0;
                    /* catch() { ... } // from try @ 00b8c6a0 with catch @ 00b8ee18 */
  local_88 = 0;
  __n = strlen(param_1);
                    /* catch() { ... } // from try @ 00b8c5b4 with catch @ 00b8ee20 */
  if (0xffffffffffffffef < __n) {
                    /* WARNING: Subroutine does not return */
    abort();
  }
                    /* catch() { ... } // from try @ 00b8c57c with catch @ 00b8ee28 */
                    /* catch() { ... } // from try @ 00b8c3cc with catch @ 00b8ee30 */
  if (__n < 0x17) {
    __dest = (void *)((ulong)&local_88 | 1);
    local_88 = CONCAT71(local_88._1_7_,(char)((int)__n << 1));
                    /* catch() { ... } // from try @ 00b8c2a0 with catch @ 00b8ee44 */
    if (__n != 0) goto LAB_00b8ee6c;
  }
  else {
                    /* catch() { ... } // from try @ 00b8b840 with catch @ 00b8ee50 */
    uVar5 = __n + 0x10 & 0xfffffffffffffff0;
    __dest = (void *)_Znwm(uVar5);
    local_88 = uVar5 | 1;
                    /* catch() { ... } // from try @ 00b8b830 with catch @ 00b8ee68 */
    local_80 = __n;
    local_78 = __dest;
LAB_00b8ee6c:
    memcpy(__dest,param_1,__n);
  }
                    /* catch() { ... } // from try @ 00b8b824 with catch @ 00b8ee80 */
  *(undefined1 *)((long)__dest + __n) = 0;
  _ZN11flatbuffers9StripPathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (local_70,&local_88);
  pbVar4 = (byte *)((ulong)local_70 | 1);
  if ((local_70[0] & 1) != 0) {
    pbVar4 = local_60;
  }
                    /* catch() { ... } // from try @ 00b8e254 with catch @ 00b8eea8 */
  bVar1 = *pbVar4;
  uVar5 = 0xcbf29ce484222645;
  if (bVar1 != 0) {
    uVar5 = 0xcbf29ce484222645;
    do {
      pbVar4 = pbVar4 + 1;
      uVar3 = (ulong)bVar1;
      bVar1 = *pbVar4;
                    /* catch() { ... } // from try @ 00b8c954 with catch @ 00b8eee0 */
                    /* catch() { ... } // from try @ 00b8c918 with catch @ 00b8eee4 */
      uVar5 = (uVar5 ^ uVar3) * 0x100000001b3;
    } while (bVar1 != 0);
  }
                    /* catch() { ... } // from try @ 00b8c5d8 with catch @ 00b8eeec */
  if ((local_70[0] & 1) != 0) {
                    /* catch() { ... } // from try @ 00b8c59c with catch @ 00b8eef0 */
    _ZdlPv(local_60);
  }
                    /* catch() { ... } // from try @ 00b8e3e8 with catch @ 00b8eef8 */
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
LAB_00b8ef04:
  if ((param_2 != (byte *)0x0) && (bVar1 = *param_2, bVar1 != 0)) {
    do {
      param_2 = param_2 + 1;
      uVar3 = (ulong)bVar1;
      bVar1 = *param_2;
      uVar6 = (uVar6 ^ uVar3) * 0x100000001b3;
    } while (bVar1 != 0);
    uVar5 = uVar6 ^ uVar5;
  }
                    /* catch() { ... } // from try @ 00b8e208 with catch @ 00b8ef38 */
                    /* catch() { ... } // from try @ 00b8d08c with catch @ 00b8ef40 */
  if (*(long *)(lVar2 + 0x28) != local_58) {
                    /* WARNING: Subroutine does not return */
                    /* catch() { ... } // from try @ 00b8d370 with catch @ 00b8ef64 */
    __stack_chk_fail();
  }
                    /* catch() { ... } // from try @ 00b8cd68 with catch @ 00b8ef44 */
  return uVar5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b8edcc"></a> `00b8edcc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00b8edd0"></a> `00b8edd0` | `f9 23 00 f9` | str x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8edd4"></a> `00b8edd4` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b8edd8"></a> `00b8edd8` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b8eddc"></a> `00b8eddc` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b8ede0"></a> `00b8ede0` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00b8ede4"></a> `00b8ede4` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b8ede8"></a> `00b8ede8` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b8edec"></a> `00b8edec` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00b8edf0"></a> `00b8edf0` | `b9 c8 84 d2` | mov x25,#0x2645 | `FALL_THROUGH`
<a id="insn-00b8edf4"></a> `00b8edf4` | `59 84 b0 f2` | movk x25,#0x8422, LSL #16 | `FALL_THROUGH`
<a id="insn-00b8edf8"></a> `00b8edf8` | `99 9c d3 f2` | movk x25,#0x9ce4, LSL #32 | `FALL_THROUGH`
<a id="insn-00b8edfc"></a> `00b8edfc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00b8ee00"></a> `00b8ee00` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b8ee04"></a> `00b8ee04` | `59 7e f9 f2` | movk x25,#0xcbf2, LSL #48 | `FALL_THROUGH`
<a id="insn-00b8ee08"></a> `00b8ee08` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00b8ee0c"></a> `00b8ee0c` | `c0 07 00 b4` | cbz x0,0x00b8ef04 | `CONDITIONAL_JUMP`
<a id="insn-00b8ee10"></a> `00b8ee10` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b8ee14"></a> `00b8ee14` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8ee18"></a> `00b8ee18` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b8ee1c"></a> `00b8ee1c` | `3d 29 03 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00b8ee20"></a> `00b8ee20` | `1f 40 00 b1` | cmn x0,#0x10 | `FALL_THROUGH`
<a id="insn-00b8ee24"></a> `00b8ee24` | `22 0a 00 54` | b.cs 0x00b8ef68 | `CONDITIONAL_JUMP`
<a id="insn-00b8ee28"></a> `00b8ee28` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b8ee2c"></a> `00b8ee2c` | `1f 5c 00 f1` | cmp x0,#0x17 | `FALL_THROUGH`
<a id="insn-00b8ee30"></a> `00b8ee30` | `e2 00 00 54` | b.cs 0x00b8ee4c | `CONDITIONAL_JUMP`
<a id="insn-00b8ee34"></a> `00b8ee34` | `e9 23 00 91` | add x9,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b8ee38"></a> `00b8ee38` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00b8ee3c"></a> `00b8ee3c` | `36 01 40 b2` | orr x22,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b8ee40"></a> `00b8ee40` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b8ee44"></a> `00b8ee44` | `55 01 00 b5` | cbnz x21,0x00b8ee6c | `CONDITIONAL_JUMP`
<a id="insn-00b8ee48"></a> `00b8ee48` | `0d 00 00 14` | b 0x00b8ee7c | `UNCONDITIONAL_JUMP`
<a id="insn-00b8ee4c"></a> `00b8ee4c` | `a8 42 00 91` | add x8,x21,#0x10 | `FALL_THROUGH`
<a id="insn-00b8ee50"></a> `00b8ee50` | `17 ed 7c 92` | and x23,x8,#-0x10 | `FALL_THROUGH`
<a id="insn-00b8ee54"></a> `00b8ee54` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00b8ee58"></a> `00b8ee58` | `da 28 03 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8ee5c"></a> `00b8ee5c` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00b8ee60"></a> `00b8ee60` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b8ee64"></a> `00b8ee64` | `e8 d7 00 a9` | stp x8,x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b8ee68"></a> `00b8ee68` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8ee6c"></a> `00b8ee6c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00b8ee70"></a> `00b8ee70` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b8ee74"></a> `00b8ee74` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00b8ee78"></a> `00b8ee78` | `2e 29 03 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00b8ee7c"></a> `00b8ee7c` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b8ee80"></a> `00b8ee80` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b8ee84"></a> `00b8ee84` | `df 6a 35 38` | strb wzr,[x22, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00b8ee88"></a> `00b8ee88` | `f4 83 00 91` | add x20,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b8ee8c"></a> `00b8ee8c` | `49 3b 03 94` | bl 0x00c5dbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8ee90"></a> `00b8ee90` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b8ee94"></a> `00b8ee94` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b8ee98"></a> `00b8ee98` | `89 02 40 b2` | orr x9,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00b8ee9c"></a> `00b8ee9c` | `b4 c8 84 d2` | mov x20,#0x2645 | `FALL_THROUGH`
<a id="insn-00b8eea0"></a> `00b8eea0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b8eea4"></a> `00b8eea4` | `2b 01 80 9a` | csel x11,x9,x0,eq | `FALL_THROUGH`
<a id="insn-00b8eea8"></a> `00b8eea8` | `69 01 40 39` | ldrb w9,[x11] | `FALL_THROUGH`
<a id="insn-00b8eeac"></a> `00b8eeac` | `54 84 b0 f2` | movk x20,#0x8422, LSL #16 | `FALL_THROUGH`
<a id="insn-00b8eeb0"></a> `00b8eeb0` | `94 9c d3 f2` | movk x20,#0x9ce4, LSL #32 | `FALL_THROUGH`
<a id="insn-00b8eeb4"></a> `00b8eeb4` | `54 7e f9 f2` | movk x20,#0xcbf2, LSL #48 | `FALL_THROUGH`
<a id="insn-00b8eeb8"></a> `00b8eeb8` | `a9 01 00 34` | cbz w9,0x00b8eeec | `CONDITIONAL_JUMP`
<a id="insn-00b8eebc"></a> `00b8eebc` | `b4 c8 84 d2` | mov x20,#0x2645 | `FALL_THROUGH`
<a id="insn-00b8eec0"></a> `00b8eec0` | `54 84 b0 f2` | movk x20,#0x8422, LSL #16 | `FALL_THROUGH`
<a id="insn-00b8eec4"></a> `00b8eec4` | `6a 36 80 d2` | mov x10,#0x1b3 | `FALL_THROUGH`
<a id="insn-00b8eec8"></a> `00b8eec8` | `94 9c d3 f2` | movk x20,#0x9ce4, LSL #32 | `FALL_THROUGH`
<a id="insn-00b8eecc"></a> `00b8eecc` | `0a 20 c0 f2` | movk x10,#0x100, LSL #32 | `FALL_THROUGH`
<a id="insn-00b8eed0"></a> `00b8eed0` | `6b 05 00 91` | add x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00b8eed4"></a> `00b8eed4` | `54 7e f9 f2` | movk x20,#0xcbf2, LSL #48 | `FALL_THROUGH`
<a id="insn-00b8eed8"></a> `00b8eed8` | `2c 1d 40 92` | and x12,x9,#0xff | `FALL_THROUGH`
<a id="insn-00b8eedc"></a> `00b8eedc` | `69 15 40 38` | ldrb w9,[x11], #0x1 | `FALL_THROUGH`
<a id="insn-00b8eee0"></a> `00b8eee0` | `8c 02 0c ca` | eor x12,x20,x12 | `FALL_THROUGH`
<a id="insn-00b8eee4"></a> `00b8eee4` | `94 7d 0a 9b` | mul x20,x12,x10 | `FALL_THROUGH`
<a id="insn-00b8eee8"></a> `00b8eee8` | `89 ff ff 35` | cbnz w9,0x00b8eed8 | `CONDITIONAL_JUMP`
<a id="insn-00b8eeec"></a> `00b8eeec` | `48 00 00 36` | tbz w8,#0x0,0x00b8eef4 | `CONDITIONAL_JUMP`
<a id="insn-00b8eef0"></a> `00b8eef0` | `bc 28 03 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8eef4"></a> `00b8eef4` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b8eef8"></a> `00b8eef8` | `68 00 00 36` | tbz w8,#0x0,0x00b8ef04 | `CONDITIONAL_JUMP`
<a id="insn-00b8eefc"></a> `00b8eefc` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8ef00"></a> `00b8ef00` | `b8 28 03 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8ef04"></a> `00b8ef04` | `93 01 00 b4` | cbz x19,0x00b8ef34 | `CONDITIONAL_JUMP`
<a id="insn-00b8ef08"></a> `00b8ef08` | `69 02 40 39` | ldrb w9,[x19] | `FALL_THROUGH`
<a id="insn-00b8ef0c"></a> `00b8ef0c` | `49 01 00 34` | cbz w9,0x00b8ef34 | `CONDITIONAL_JUMP`
<a id="insn-00b8ef10"></a> `00b8ef10` | `68 36 80 d2` | mov x8,#0x1b3 | `FALL_THROUGH`
<a id="insn-00b8ef14"></a> `00b8ef14` | `08 20 c0 f2` | movk x8,#0x100, LSL #32 | `FALL_THROUGH`
<a id="insn-00b8ef18"></a> `00b8ef18` | `6a 06 00 91` | add x10,x19,#0x1 | `FALL_THROUGH`
<a id="insn-00b8ef1c"></a> `00b8ef1c` | `2b 1d 40 92` | and x11,x9,#0xff | `FALL_THROUGH`
<a id="insn-00b8ef20"></a> `00b8ef20` | `49 15 40 38` | ldrb w9,[x10], #0x1 | `FALL_THROUGH`
<a id="insn-00b8ef24"></a> `00b8ef24` | `2b 03 0b ca` | eor x11,x25,x11 | `FALL_THROUGH`
<a id="insn-00b8ef28"></a> `00b8ef28` | `79 7d 08 9b` | mul x25,x11,x8 | `FALL_THROUGH`
<a id="insn-00b8ef2c"></a> `00b8ef2c` | `89 ff ff 35` | cbnz w9,0x00b8ef1c | `CONDITIONAL_JUMP`
<a id="insn-00b8ef30"></a> `00b8ef30` | `34 03 14 ca` | eor x20,x25,x20 | `FALL_THROUGH`
<a id="insn-00b8ef34"></a> `00b8ef34` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00b8ef38"></a> `00b8ef38` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00b8ef3c"></a> `00b8ef3c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b8ef40"></a> `00b8ef40` | `21 01 00 54` | b.ne 0x00b8ef64 | `CONDITIONAL_JUMP`
<a id="insn-00b8ef44"></a> `00b8ef44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b8ef48"></a> `00b8ef48` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00b8ef4c"></a> `00b8ef4c` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b8ef50"></a> `00b8ef50` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b8ef54"></a> `00b8ef54` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b8ef58"></a> `00b8ef58` | `f9 23 40 f9` | ldr x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8ef5c"></a> `00b8ef5c` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00b8ef60"></a> `00b8ef60` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b8ef64"></a> `00b8ef64` | `ab 28 03 94` | bl 0x00c59210 | `CALL_TERMINATOR`
<a id="insn-00b8ef68"></a> `00b8ef68` | `42 35 03 94` | bl 0x00c5c470 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b8edcc`](#insn-00b8edcc) 範囲 `[['00b8edcc', '00b8ede3']]`
  - `FALL_THROUGH` [`00b8ede0`](#insn-00b8ede0) → [`00b8ede4`](#insn-00b8ede4)
- ブロック [`00b8ede4`](#insn-00b8ede4) 範囲 `[['00b8ede4', '00b8edeb']]`
  - `FALL_THROUGH` [`00b8ede8`](#insn-00b8ede8) → [`00b8edec`](#insn-00b8edec)
- ブロック [`00b8edec`](#insn-00b8edec) 範囲 `[['00b8edec', '00b8edf3']]`
  - `FALL_THROUGH` [`00b8edf0`](#insn-00b8edf0) → [`00b8edf4`](#insn-00b8edf4)
- ブロック [`00b8edf4`](#insn-00b8edf4) 範囲 `[['00b8edf4', '00b8edfb']]`
  - `FALL_THROUGH` [`00b8edf8`](#insn-00b8edf8) → [`00b8edfc`](#insn-00b8edfc)
- ブロック [`00b8edfc`](#insn-00b8edfc) 範囲 `[['00b8edfc', '00b8ee0f']]`
  - `CONDITIONAL_JUMP` [`00b8ee0c`](#insn-00b8ee0c) → [`00b8ef04`](#insn-00b8ef04)
  - `FALL_THROUGH` [`00b8ee0c`](#insn-00b8ee0c) → [`00b8ee10`](#insn-00b8ee10)
- ブロック [`00b8ee10`](#insn-00b8ee10) 範囲 `[['00b8ee10', '00b8ee17']]`
  - `FALL_THROUGH` [`00b8ee14`](#insn-00b8ee14) → [`00b8ee18`](#insn-00b8ee18)
- ブロック [`00b8ee18`](#insn-00b8ee18) 範囲 `[['00b8ee18', '00b8ee1f']]`
  - `FALL_THROUGH` [`00b8ee1c`](#insn-00b8ee1c) → [`00b8ee20`](#insn-00b8ee20)
- ブロック [`00b8ee20`](#insn-00b8ee20) 範囲 `[['00b8ee20', '00b8ee27']]`
  - `CONDITIONAL_JUMP` [`00b8ee24`](#insn-00b8ee24) → [`00b8ef68`](#insn-00b8ef68)
  - `FALL_THROUGH` [`00b8ee24`](#insn-00b8ee24) → [`00b8ee28`](#insn-00b8ee28)
- ブロック [`00b8ee28`](#insn-00b8ee28) 範囲 `[['00b8ee28', '00b8ee2f']]`
  - `FALL_THROUGH` [`00b8ee2c`](#insn-00b8ee2c) → [`00b8ee30`](#insn-00b8ee30)
- ブロック [`00b8ee30`](#insn-00b8ee30) 範囲 `[['00b8ee30', '00b8ee33']]`
  - `CONDITIONAL_JUMP` [`00b8ee30`](#insn-00b8ee30) → [`00b8ee4c`](#insn-00b8ee4c)
  - `FALL_THROUGH` [`00b8ee30`](#insn-00b8ee30) → [`00b8ee34`](#insn-00b8ee34)
- ブロック [`00b8ee34`](#insn-00b8ee34) 範囲 `[['00b8ee34', '00b8ee43']]`
  - `FALL_THROUGH` [`00b8ee40`](#insn-00b8ee40) → [`00b8ee44`](#insn-00b8ee44)
- ブロック [`00b8ee44`](#insn-00b8ee44) 範囲 `[['00b8ee44', '00b8ee47']]`
  - `CONDITIONAL_JUMP` [`00b8ee44`](#insn-00b8ee44) → [`00b8ee6c`](#insn-00b8ee6c)
  - `FALL_THROUGH` [`00b8ee44`](#insn-00b8ee44) → [`00b8ee48`](#insn-00b8ee48)
- ブロック [`00b8ee48`](#insn-00b8ee48) 範囲 `[['00b8ee48', '00b8ee4b']]`
  - `UNCONDITIONAL_JUMP` [`00b8ee48`](#insn-00b8ee48) → [`00b8ee7c`](#insn-00b8ee7c)
- ブロック [`00b8ee4c`](#insn-00b8ee4c) 範囲 `[['00b8ee4c', '00b8ee4f']]`
  - `FALL_THROUGH` [`00b8ee4c`](#insn-00b8ee4c) → [`00b8ee50`](#insn-00b8ee50)
- ブロック [`00b8ee50`](#insn-00b8ee50) 範囲 `[['00b8ee50', '00b8ee67']]`
  - `FALL_THROUGH` [`00b8ee64`](#insn-00b8ee64) → [`00b8ee68`](#insn-00b8ee68)
- ブロック [`00b8ee68`](#insn-00b8ee68) 範囲 `[['00b8ee68', '00b8ee6b']]`
  - `FALL_THROUGH` [`00b8ee68`](#insn-00b8ee68) → [`00b8ee6c`](#insn-00b8ee6c)
- ブロック [`00b8ee6c`](#insn-00b8ee6c) 範囲 `[['00b8ee6c', '00b8ee7b']]`
  - `FALL_THROUGH` [`00b8ee78`](#insn-00b8ee78) → [`00b8ee7c`](#insn-00b8ee7c)
- ブロック [`00b8ee7c`](#insn-00b8ee7c) 範囲 `[['00b8ee7c', '00b8ee7f']]`
  - `FALL_THROUGH` [`00b8ee7c`](#insn-00b8ee7c) → [`00b8ee80`](#insn-00b8ee80)
- ブロック [`00b8ee80`](#insn-00b8ee80) 範囲 `[['00b8ee80', '00b8eea7']]`
  - `FALL_THROUGH` [`00b8eea4`](#insn-00b8eea4) → [`00b8eea8`](#insn-00b8eea8)
- ブロック [`00b8eea8`](#insn-00b8eea8) 範囲 `[['00b8eea8', '00b8eebb']]`
  - `CONDITIONAL_JUMP` [`00b8eeb8`](#insn-00b8eeb8) → [`00b8eeec`](#insn-00b8eeec)
  - `FALL_THROUGH` [`00b8eeb8`](#insn-00b8eeb8) → [`00b8eebc`](#insn-00b8eebc)
- ブロック [`00b8eebc`](#insn-00b8eebc) 範囲 `[['00b8eebc', '00b8eec3']]`
  - `FALL_THROUGH` [`00b8eec0`](#insn-00b8eec0) → [`00b8eec4`](#insn-00b8eec4)
- ブロック [`00b8eec4`](#insn-00b8eec4) 範囲 `[['00b8eec4', '00b8eec7']]`
  - `FALL_THROUGH` [`00b8eec4`](#insn-00b8eec4) → [`00b8eec8`](#insn-00b8eec8)
- ブロック [`00b8eec8`](#insn-00b8eec8) 範囲 `[['00b8eec8', '00b8eed7']]`
  - `FALL_THROUGH` [`00b8eed4`](#insn-00b8eed4) → [`00b8eed8`](#insn-00b8eed8)
- ブロック [`00b8eed8`](#insn-00b8eed8) 範囲 `[['00b8eed8', '00b8eedf']]`
  - `FALL_THROUGH` [`00b8eedc`](#insn-00b8eedc) → [`00b8eee0`](#insn-00b8eee0)
- ブロック [`00b8eee0`](#insn-00b8eee0) 範囲 `[['00b8eee0', '00b8eee3']]`
  - `FALL_THROUGH` [`00b8eee0`](#insn-00b8eee0) → [`00b8eee4`](#insn-00b8eee4)
- ブロック [`00b8eee4`](#insn-00b8eee4) 範囲 `[['00b8eee4', '00b8eeeb']]`
  - `CONDITIONAL_JUMP` [`00b8eee8`](#insn-00b8eee8) → [`00b8eed8`](#insn-00b8eed8)
  - `FALL_THROUGH` [`00b8eee8`](#insn-00b8eee8) → [`00b8eeec`](#insn-00b8eeec)
- ブロック [`00b8eeec`](#insn-00b8eeec) 範囲 `[['00b8eeec', '00b8eeef']]`
  - `CONDITIONAL_JUMP` [`00b8eeec`](#insn-00b8eeec) → [`00b8eef4`](#insn-00b8eef4)
  - `FALL_THROUGH` [`00b8eeec`](#insn-00b8eeec) → [`00b8eef0`](#insn-00b8eef0)
- ブロック [`00b8eef0`](#insn-00b8eef0) 範囲 `[['00b8eef0', '00b8eef3']]`
  - `FALL_THROUGH` [`00b8eef0`](#insn-00b8eef0) → [`00b8eef4`](#insn-00b8eef4)
- ブロック [`00b8eef4`](#insn-00b8eef4) 範囲 `[['00b8eef4', '00b8eef7']]`
  - `FALL_THROUGH` [`00b8eef4`](#insn-00b8eef4) → [`00b8eef8`](#insn-00b8eef8)
- ブロック [`00b8eef8`](#insn-00b8eef8) 範囲 `[['00b8eef8', '00b8eefb']]`
  - `CONDITIONAL_JUMP` [`00b8eef8`](#insn-00b8eef8) → [`00b8ef04`](#insn-00b8ef04)
  - `FALL_THROUGH` [`00b8eef8`](#insn-00b8eef8) → [`00b8eefc`](#insn-00b8eefc)
- ブロック [`00b8eefc`](#insn-00b8eefc) 範囲 `[['00b8eefc', '00b8ef03']]`
  - `FALL_THROUGH` [`00b8ef00`](#insn-00b8ef00) → [`00b8ef04`](#insn-00b8ef04)
- ブロック [`00b8ef04`](#insn-00b8ef04) 範囲 `[['00b8ef04', '00b8ef07']]`
  - `CONDITIONAL_JUMP` [`00b8ef04`](#insn-00b8ef04) → [`00b8ef34`](#insn-00b8ef34)
  - `FALL_THROUGH` [`00b8ef04`](#insn-00b8ef04) → [`00b8ef08`](#insn-00b8ef08)
- ブロック [`00b8ef08`](#insn-00b8ef08) 範囲 `[['00b8ef08', '00b8ef0f']]`
  - `CONDITIONAL_JUMP` [`00b8ef0c`](#insn-00b8ef0c) → [`00b8ef34`](#insn-00b8ef34)
  - `FALL_THROUGH` [`00b8ef0c`](#insn-00b8ef0c) → [`00b8ef10`](#insn-00b8ef10)
- ブロック [`00b8ef10`](#insn-00b8ef10) 範囲 `[['00b8ef10', '00b8ef1b']]`
  - `FALL_THROUGH` [`00b8ef18`](#insn-00b8ef18) → [`00b8ef1c`](#insn-00b8ef1c)
- ブロック [`00b8ef1c`](#insn-00b8ef1c) 範囲 `[['00b8ef1c', '00b8ef2f']]`
  - `CONDITIONAL_JUMP` [`00b8ef2c`](#insn-00b8ef2c) → [`00b8ef1c`](#insn-00b8ef1c)
  - `FALL_THROUGH` [`00b8ef2c`](#insn-00b8ef2c) → [`00b8ef30`](#insn-00b8ef30)
- ブロック [`00b8ef30`](#insn-00b8ef30) 範囲 `[['00b8ef30', '00b8ef33']]`
  - `FALL_THROUGH` [`00b8ef30`](#insn-00b8ef30) → [`00b8ef34`](#insn-00b8ef34)
- ブロック [`00b8ef34`](#insn-00b8ef34) 範囲 `[['00b8ef34', '00b8ef37']]`
  - `FALL_THROUGH` [`00b8ef34`](#insn-00b8ef34) → [`00b8ef38`](#insn-00b8ef38)
- ブロック [`00b8ef38`](#insn-00b8ef38) 範囲 `[['00b8ef38', '00b8ef3f']]`
  - `FALL_THROUGH` [`00b8ef3c`](#insn-00b8ef3c) → [`00b8ef40`](#insn-00b8ef40)
- ブロック [`00b8ef40`](#insn-00b8ef40) 範囲 `[['00b8ef40', '00b8ef43']]`
  - `CONDITIONAL_JUMP` [`00b8ef40`](#insn-00b8ef40) → [`00b8ef64`](#insn-00b8ef64)
  - `FALL_THROUGH` [`00b8ef40`](#insn-00b8ef40) → [`00b8ef44`](#insn-00b8ef44)
- ブロック [`00b8ef44`](#insn-00b8ef44) 範囲 `[['00b8ef44', '00b8ef63']]`
- ブロック [`00b8ef64`](#insn-00b8ef64) 範囲 `[['00b8ef64', '00b8ef67']]`
- ブロック [`00b8ef68`](#insn-00b8ef68) 範囲 `[['00b8ef68', '00b8ef6b']]`

## 命令位置別の参照

- [`00b8edd0`](#insn-00b8edd0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8edd4`](#insn-00b8edd4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8edd8`](#insn-00b8edd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eddc`](#insn-00b8eddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ede0`](#insn-00b8ede0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee08`](#insn-00b8ee08) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee0c`](#insn-00b8ee0c) → [`00b8ef04`](#insn-00b8ef04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee14`](#insn-00b8ee14) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee18`](#insn-00b8ee18) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee1c`](#insn-00b8ee1c) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee24`](#insn-00b8ee24) → [`00b8ef68`](#insn-00b8ef68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee30`](#insn-00b8ee30) → [`00b8ee4c`](#insn-00b8ee4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee40`](#insn-00b8ee40) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee44`](#insn-00b8ee44) → [`00b8ee6c`](#insn-00b8ee6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee48`](#insn-00b8ee48) → [`00b8ee7c`](#insn-00b8ee7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee58`](#insn-00b8ee58) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee64`](#insn-00b8ee64) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee68`](#insn-00b8ee68) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee78`](#insn-00b8ee78) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee8c`](#insn-00b8ee8c) → [`00c5dbb0`](../00c5d/00c5dbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dbb0` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee90`](#insn-00b8ee90) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ee94`](#insn-00b8ee94) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eeb8`](#insn-00b8eeb8) → [`00b8eeec`](#insn-00b8eeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eee8`](#insn-00b8eee8) → [`00b8eed8`](#insn-00b8eed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eeec`](#insn-00b8eeec) → [`00b8eef4`](#insn-00b8eef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eef0`](#insn-00b8eef0) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b8eef4`](#insn-00b8eef4) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eef8`](#insn-00b8eef8) → [`00b8ef04`](#insn-00b8ef04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8eefc`](#insn-00b8eefc) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef00`](#insn-00b8ef00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef04`](#insn-00b8ef04) → [`00b8ef34`](#insn-00b8ef34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef0c`](#insn-00b8ef0c) → [`00b8ef34`](#insn-00b8ef34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef2c`](#insn-00b8ef2c) → [`00b8ef1c`](#insn-00b8ef1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef38`](#insn-00b8ef38) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef40`](#insn-00b8ef40) → [`00b8ef64`](#insn-00b8ef64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef48`](#insn-00b8ef48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef4c`](#insn-00b8ef4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef50`](#insn-00b8ef50) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef54`](#insn-00b8ef54) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef58`](#insn-00b8ef58) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef64`](#insn-00b8ef64) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`
- [`00b8ef68`](#insn-00b8ef68) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b8edd0`](#insn-00b8edd0)

~~~json
{
  "source": "00b8edd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8edd4`](#insn-00b8edd4)

~~~json
{
  "source": "00b8edd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8edd8`](#insn-00b8edd8)

~~~json
{
  "source": "00b8edd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eddc`](#insn-00b8eddc)

~~~json
{
  "source": "00b8eddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ede0`](#insn-00b8ede0)

~~~json
{
  "source": "00b8ede0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee08`](#insn-00b8ee08)

~~~json
{
  "source": "00b8ee08",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee0c`](#insn-00b8ee0c)

~~~json
{
  "source": "00b8ee0c",
  "target": "00b8ef04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee14`](#insn-00b8ee14)

~~~json
{
  "source": "00b8ee14",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee18`](#insn-00b8ee18)

~~~json
{
  "source": "00b8ee18",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee1c`](#insn-00b8ee1c)

~~~json
{
  "source": "00b8ee1c",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ee24`](#insn-00b8ee24)

~~~json
{
  "source": "00b8ee24",
  "target": "00b8ef68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee30`](#insn-00b8ee30)

~~~json
{
  "source": "00b8ee30",
  "target": "00b8ee4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee40`](#insn-00b8ee40)

~~~json
{
  "source": "00b8ee40",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee44`](#insn-00b8ee44)

~~~json
{
  "source": "00b8ee44",
  "target": "00b8ee6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee48`](#insn-00b8ee48)

~~~json
{
  "source": "00b8ee48",
  "target": "00b8ee7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee58`](#insn-00b8ee58)

~~~json
{
  "source": "00b8ee58",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ee64`](#insn-00b8ee64)

~~~json
{
  "source": "00b8ee64",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee68`](#insn-00b8ee68)

~~~json
{
  "source": "00b8ee68",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee78`](#insn-00b8ee78)

~~~json
{
  "source": "00b8ee78",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ee8c`](#insn-00b8ee8c)

~~~json
{
  "source": "00b8ee8c",
  "target": "00c5dbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ee90`](#insn-00b8ee90)

~~~json
{
  "source": "00b8ee90",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ee94`](#insn-00b8ee94)

~~~json
{
  "source": "00b8ee94",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eeb8`](#insn-00b8eeb8)

~~~json
{
  "source": "00b8eeb8",
  "target": "00b8eeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eee8`](#insn-00b8eee8)

~~~json
{
  "source": "00b8eee8",
  "target": "00b8eed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eeec`](#insn-00b8eeec)

~~~json
{
  "source": "00b8eeec",
  "target": "00b8eef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eef0`](#insn-00b8eef0)

~~~json
{
  "source": "00b8eef0",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8eef4`](#insn-00b8eef4)

~~~json
{
  "source": "00b8eef4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eef8`](#insn-00b8eef8)

~~~json
{
  "source": "00b8eef8",
  "target": "00b8ef04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8eefc`](#insn-00b8eefc)

~~~json
{
  "source": "00b8eefc",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef00`](#insn-00b8ef00)

~~~json
{
  "source": "00b8ef00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ef04`](#insn-00b8ef04)

~~~json
{
  "source": "00b8ef04",
  "target": "00b8ef34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef0c`](#insn-00b8ef0c)

~~~json
{
  "source": "00b8ef0c",
  "target": "00b8ef34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef2c`](#insn-00b8ef2c)

~~~json
{
  "source": "00b8ef2c",
  "target": "00b8ef1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef38`](#insn-00b8ef38)

~~~json
{
  "source": "00b8ef38",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef40`](#insn-00b8ef40)

~~~json
{
  "source": "00b8ef40",
  "target": "00b8ef64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef48`](#insn-00b8ef48)

~~~json
{
  "source": "00b8ef48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef4c`](#insn-00b8ef4c)

~~~json
{
  "source": "00b8ef4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef50`](#insn-00b8ef50)

~~~json
{
  "source": "00b8ef50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef54`](#insn-00b8ef54)

~~~json
{
  "source": "00b8ef54",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef58`](#insn-00b8ef58)

~~~json
{
  "source": "00b8ef58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8ef64`](#insn-00b8ef64)

~~~json
{
  "source": "00b8ef64",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8ef68`](#insn-00b8ef68)

~~~json
{
  "source": "00b8ef68",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
