# 00bb4aec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb4868`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4868.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0009.md#compare-2c3f2d6b37ffe629c4a55336be113540)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb4aec",
  "name": "_ZN11flatbuffers18RelativeToRootPathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_",
  "size": 1448,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "04328f453e15625ea0bbe2297f55eb18eea0b00107e271d10ba325382ee2a602",
  "source_text_sha256": "04328f453e15625ea0bbe2297f55eb18eea0b00107e271d10ba325382ee2a602",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb4aec",
        "00bb5093"
      ]
    ],
    "bytes_sha256": "393be6a3b85ba91dc23b9ab0753cb35fc1b0c2e35f59ea0cb070d655d6879e7d",
    "instruction_count": 362,
    "instruction_bytes": 1448,
    "body_bytes": 1448,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5e4a0](../00c5e/00c5e4a0.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)
- [00c592b0](../00c59/00c592b0.md)
- [00c59310](../00c59/00c59310.md)
- [00c59330](../00c59/00c59330.md)
- [00c5c470](../00c5c/00c5c470.md)
- [00c5c8f0](../00c5c/00c5c8f0.md)
- [00c5cb20](../00c5c/00c5cb20.md)
- [00c5da50](../00c5d/00c5da50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 9377 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _ZN11flatbuffers18RelativeToRootPathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
               (undefined8 param_1,undefined8 param_2,undefined8 param_3)

{
  char cVar1;
  long lVar2;
  size_t sVar3;
  char cVar4;
  char *pcVar5;
  ulong uVar6;
  char *pcVar7;
  ulong uVar8;
  long lVar9;
  long lVar10;
  char *pcVar11;
  char *pcVar12;
  ulong uVar13;
  undefined8 uVar14;
  byte local_a0 [8];
  ulong local_98;
  char *local_90;
  ulong local_88;
  ulong local_80;
  char *local_78;
  ulong local_70;
  ulong local_68;
  char *local_60;
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  _ZN11flatbuffers12AbsolutePathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (&local_88);
  local_70 = 0;
  local_68 = 0;
  pcVar5 = (char *)((ulong)&local_88 | 1);
  if ((local_88 & 1) != 0) {
    pcVar5 = local_78;
  }
  local_60 = (char *)0x0;
  sVar3 = strlen(pcVar5);
  if (0xffffffffffffffef < sVar3) goto LAB_00bb508c;
  if (sVar3 < 0x17) {
    pcVar12 = (char *)((ulong)&local_70 | 1);
    local_70 = CONCAT71(local_70._1_7_,(char)((int)sVar3 << 1));
    if (sVar3 != 0) goto LAB_00bb4b98;
  }
  else {
    uVar13 = sVar3 + 0x10 & 0xfffffffffffffff0;
    pcVar12 = (char *)_Znwm(uVar13);
    local_70 = uVar13 | 1;
    local_68 = sVar3;
    local_60 = pcVar12;
LAB_00bb4b98:
    memcpy(pcVar12,pcVar5,sVar3);
  }
  pcVar12[sVar3] = '\0';
  pcVar12 = (char *)((ulong)&local_70 | 1);
  pcVar5 = pcVar12;
  uVar13 = local_70 >> 1 & 0x7f;
  if ((local_70 & 1) != 0) {
    pcVar5 = local_60;
    uVar13 = local_68;
  }
  if (uVar13 != 0) {
    pcVar11 = pcVar5;
    if (7 < uVar13) {
      uVar6 = uVar13 & 0xfffffffffffffff8;
      pcVar7 = pcVar5 + 3;
      pcVar11 = pcVar5 + uVar6;
      uVar8 = uVar6;
      do {
        uVar14 = *(undefined8 *)(pcVar7 + -3);
        if ((char)uVar14 == '\\') {
          pcVar7[-3] = '/';
        }
        if ((char)((ulong)uVar14 >> 8) == '\\') {
          pcVar7[-2] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x10) == '\\') {
          pcVar7[-1] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x18) == '\\') {
          *pcVar7 = '/';
        }
        if ((char)((ulong)uVar14 >> 0x20) == '\\') {
          pcVar7[1] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x28) == '\\') {
          pcVar7[2] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x30) == '\\') {
          pcVar7[3] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x38) == '\\') {
          pcVar7[4] = '/';
        }
        uVar8 = uVar8 - 8;
        pcVar7 = pcVar7 + 8;
      } while (uVar8 != 0);
      if (uVar13 == uVar6) goto LAB_00bb4ce0;
    }
                    /* try { // try from 00bb4cbc to 00cb4cc7 has its CatchHandler @ 00bb5f54 */
    do {
      if (*pcVar11 == '\\') {
                    /* try { // try from 00bb4cd8 to 00cb4ce7 has its CatchHandler @ 00bb5f4c */
        *pcVar11 = '/';
      }
      pcVar11 = pcVar11 + 1;
    } while (pcVar5 + uVar13 != pcVar11);
  }
LAB_00bb4ce0:
  if ((local_88 & 1) != 0) {
                    /* try { // try from 00bb4ce8 to 00cb4cf7 has its CatchHandler @ 00bb5f48 */
    _ZdlPv(local_78);
  }
  uVar13 = local_70 >> 1 & 0x7f;
  pcVar5 = pcVar12;
  if ((local_70 & 1) != 0) {
    uVar13 = local_68;
    pcVar5 = local_60;
  }
                    /* try { // try from 00bb4d08 to 00cb4d0b has its CatchHandler @ 00bb5f40 */
                    /* try { // try from 00bb4d14 to 00cb4d23 has its CatchHandler @ 00bb5f38 */
  if (pcVar5[uVar13 - 1] != '/') {
                    /* try { // try from 00bb4d28 to 00cb4d37 has its CatchHandler @ 00bb5f24 */
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
              (&local_70,&DAT_002a5336,1);
  }
                    /* try { // try from 00bb4d38 to 00cb4d43 has its CatchHandler @ 00bb5f0c */
  _ZN11flatbuffers12AbsolutePathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (local_a0,param_3);
                    /* try { // try from 00bb4d44 to 00cb4d53 has its CatchHandler @ 00bb5ef4 */
  local_88 = 0;
  local_80 = 0;
  pcVar5 = (char *)((ulong)local_a0 | 1);
  if ((local_a0[0] & 1) != 0) {
    pcVar5 = local_90;
  }
                    /* try { // try from 00bb4d54 to 00cb4d7b has its CatchHandler @ 00bb5edc */
  local_78 = (char *)0x0;
  sVar3 = strlen(pcVar5);
  if (0xffffffffffffffef < sVar3) {
LAB_00bb508c:
                    /* WARNING: Subroutine does not return */
    abort();
  }
  if (sVar3 < 0x17) {
    pcVar11 = (char *)((ulong)&local_88 | 1);
    local_88 = CONCAT71(local_88._1_7_,(char)((int)sVar3 << 1));
    if (sVar3 != 0) goto LAB_00bb4dac;
  }
  else {
    uVar13 = sVar3 + 0x10 & 0xfffffffffffffff0;
    pcVar11 = (char *)_Znwm(uVar13);
    local_88 = uVar13 | 1;
    local_80 = sVar3;
    local_78 = pcVar11;
LAB_00bb4dac:
    memcpy(pcVar11,pcVar5,sVar3);
  }
                    /* try { // try from 00bb4dbc to 00cb4dbf has its CatchHandler @ 00bb5ed4 */
  pcVar11[sVar3] = '\0';
                    /* try { // try from 00bb4dc8 to 00cb4dd7 has its CatchHandler @ 00bb5ecc */
  pcVar5 = (char *)((ulong)&local_88 | 1);
  uVar13 = local_88 >> 1 & 0x7f;
  if ((local_88 & 1) != 0) {
    pcVar5 = local_78;
    uVar13 = local_80;
  }
                    /* try { // try from 00bb4ddc to 00cb4deb has its CatchHandler @ 00bb5ec8 */
  if (uVar13 != 0) {
    pcVar11 = pcVar5;
                    /* try { // try from 00bb4dec to 00cb4df7 has its CatchHandler @ 00bb5ec4 */
    if (7 < uVar13) {
      uVar6 = uVar13 & 0xfffffffffffffff8;
      pcVar7 = pcVar5 + 3;
                    /* try { // try from 00bb4df8 to 00cb4e07 has its CatchHandler @ 00bb5eb0 */
      pcVar11 = pcVar5 + uVar6;
      uVar8 = uVar6;
                    /* try { // try from 00bb4e08 to 00cb4e2f has its CatchHandler @ 00bb5e98 */
      do {
        uVar14 = *(undefined8 *)(pcVar7 + -3);
        if ((char)uVar14 == '\\') {
          pcVar7[-3] = '/';
        }
        if ((char)((ulong)uVar14 >> 8) == '\\') {
                    /* try { // try from 00bb4e70 to 00cb4e73 has its CatchHandler @ 00bb5e90 */
          pcVar7[-2] = '/';
                    /* try { // try from 00bb4e74 to 00cb5093 has its CatchHandler @ 00bb448c */
        }
        if ((char)((ulong)uVar14 >> 0x10) == '\\') {
          pcVar7[-1] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x18) == '\\') {
          *pcVar7 = '/';
        }
        if ((char)((ulong)uVar14 >> 0x20) == '\\') {
          pcVar7[1] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x28) == '\\') {
          pcVar7[2] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x30) == '\\') {
          pcVar7[3] = '/';
        }
        if ((char)((ulong)uVar14 >> 0x38) == '\\') {
          pcVar7[4] = '/';
        }
        uVar8 = uVar8 - 8;
        pcVar7 = pcVar7 + 8;
      } while (uVar8 != 0);
      if (uVar13 == uVar6) goto LAB_00bb4ef4;
    }
    do {
      if (*pcVar11 == '\\') {
        *pcVar11 = '/';
      }
      pcVar11 = pcVar11 + 1;
    } while (pcVar5 + uVar13 != pcVar11);
  }
LAB_00bb4ef4:
  if ((local_a0[0] & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_70 & 1) != 0) {
    pcVar12 = local_60;
  }
  cVar4 = *pcVar12;
  if (cVar4 == '\0') {
    lVar10 = 0;
  }
  else {
    lVar9 = 0;
    pcVar5 = (char *)((ulong)&local_88 | 1);
    pcVar11 = pcVar12;
    if ((local_88 & 1) != 0) {
      pcVar5 = local_78;
    }
    do {
      lVar10 = lVar9;
      if ((*pcVar5 == '\0') || (*pcVar5 != cVar4)) break;
      cVar1 = pcVar11[1];
      lVar10 = (long)pcVar11 - (long)pcVar12;
      if (cVar4 != '/') {
        lVar10 = lVar9;
      }
      pcVar5 = pcVar5 + 1;
      pcVar11 = pcVar11 + 1;
      lVar9 = lVar10;
      cVar4 = cVar1;
    } while (cVar1 != '\0');
    if (pcVar12[lVar10] != '\0') {
      lVar9 = 0;
      cVar4 = pcVar12[lVar10];
      do {
        pcVar12 = pcVar12 + 1;
        if (cVar4 == '/') {
          lVar9 = lVar9 + 1;
        }
        cVar4 = pcVar12[lVar10];
      } while (pcVar12[lVar10] != '\0');
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
                (param_1,&DAT_002bfa7e);
      goto joined_r0x00bb4f9c;
    }
  }
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
            (param_1,&DAT_002bfa7e);
  lVar9 = -1;
  do {
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
              (param_1,&DAT_002b8ba4,3);
joined_r0x00bb4f9c:
    lVar9 = lVar9 + -1;
  } while (lVar9 != 0);
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
            (local_a0,&local_88,lVar10 + 1,0xffffffffffffffff,&local_88);
  uVar13 = (ulong)(local_a0[0] >> 1);
  pcVar5 = (char *)((ulong)local_a0 | 1);
  if ((local_a0[0] & 1) != 0) {
    uVar13 = local_98;
    pcVar5 = local_90;
  }
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
            (param_1,pcVar5,uVar13);
  if ((local_a0[0] & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv(local_60);
  }
  if (*(long *)(lVar2 + 0x28) != local_58) {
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
<a id="insn-00bb4aec"></a> `00bb4aec` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bb4af0"></a> `00bb4af0` | `f9 2b 00 f9` | str x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb4af4"></a> `00bb4af4` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb4af8"></a> `00bb4af8` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb4afc"></a> `00bb4afc` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb4b00"></a> `00bb4b00` | `fd 7b 09 a9` | stp x29,x30,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bb4b04"></a> `00bb4b04` | `fd 43 02 91` | add x29,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb4b08"></a> `00bb4b08` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bb4b0c"></a> `00bb4b0c` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bb4b10"></a> `00bb4b10` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4b14"></a> `00bb4b14` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bb4b18"></a> `00bb4b18` | `f5 63 00 91` | add x21,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4b1c"></a> `00bb4b1c` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bb4b20"></a> `00bb4b20` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4b24"></a> `00bb4b24` | `cb a3 02 94` | bl 0x00c5da50 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4b28"></a> `00bb4b28` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4b2c"></a> `00bb4b2c` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4b30"></a> `00bb4b30` | `aa 02 40 b2` | orr x10,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4b34"></a> `00bb4b34` | `ff 7f 03 a9` | stp xzr,xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4b38"></a> `00bb4b38` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4b3c"></a> `00bb4b3c` | `56 01 89 9a` | csel x22,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bb4b40"></a> `00bb4b40` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bb4b44"></a> `00bb4b44` | `ff 23 00 f9` | str xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb4b48"></a> `00bb4b48` | `f2 91 02 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4b4c"></a> `00bb4b4c` | `1f 40 00 b1` | cmn x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bb4b50"></a> `00bb4b50` | `e2 29 00 54` | b.cs 0x00bb508c | `CONDITIONAL_JUMP`
<a id="insn-00bb4b54"></a> `00bb4b54` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bb4b58"></a> `00bb4b58` | `1f 5c 00 f1` | cmp x0,#0x17 | `FALL_THROUGH`
<a id="insn-00bb4b5c"></a> `00bb4b5c` | `e2 00 00 54` | b.cs 0x00bb4b78 | `CONDITIONAL_JUMP`
<a id="insn-00bb4b60"></a> `00bb4b60` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bb4b64"></a> `00bb4b64` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4b68"></a> `00bb4b68` | `37 01 40 b2` | orr x23,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4b6c"></a> `00bb4b6c` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4b70"></a> `00bb4b70` | `55 01 00 b5` | cbnz x21,0x00bb4b98 | `CONDITIONAL_JUMP`
<a id="insn-00bb4b74"></a> `00bb4b74` | `0d 00 00 14` | b 0x00bb4ba8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4b78"></a> `00bb4b78` | `a8 42 00 91` | add x8,x21,#0x10 | `FALL_THROUGH`
<a id="insn-00bb4b7c"></a> `00bb4b7c` | `18 ed 7c 92` | and x24,x8,#-0x10 | `FALL_THROUGH`
<a id="insn-00bb4b80"></a> `00bb4b80` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bb4b84"></a> `00bb4b84` | `8f 91 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4b88"></a> `00bb4b88` | `08 03 40 b2` | orr x8,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4b8c"></a> `00bb4b8c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bb4b90"></a> `00bb4b90` | `e8 57 03 a9` | stp x8,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4b94"></a> `00bb4b94` | `e0 23 00 f9` | str x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb4b98"></a> `00bb4b98` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bb4b9c"></a> `00bb4b9c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bb4ba0"></a> `00bb4ba0` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bb4ba4"></a> `00bb4ba4` | `e3 91 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4ba8"></a> `00bb4ba8` | `ff 6a 35 38` | strb wzr,[x23, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00bb4bac"></a> `00bb4bac` | `e9 c3 40 39` | ldrb w9,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4bb0"></a> `00bb4bb0` | `eb ab 43 a9` | ldp x11,x10,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bb4bb4"></a> `00bb4bb4` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bb4bb8"></a> `00bb4bb8` | `18 01 40 b2` | orr x24,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4bbc"></a> `00bb4bbc` | `28 fd 41 d3` | lsr x8,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4bc0"></a> `00bb4bc0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4bc4"></a> `00bb4bc4` | `09 01 8b 9a` | csel x9,x8,x11,eq | `FALL_THROUGH`
<a id="insn-00bb4bc8"></a> `00bb4bc8` | `0a 03 8a 9a` | csel x10,x24,x10,eq | `FALL_THROUGH`
<a id="insn-00bb4bcc"></a> `00bb4bcc` | `a9 08 00 b4` | cbz x9,0x00bb4ce0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4bd0"></a> `00bb4bd0` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4bd4"></a> `00bb4bd4` | `e8 03 0a aa` | mov x8,x10 | `FALL_THROUGH`
<a id="insn-00bb4bd8"></a> `00bb4bd8` | `e3 06 00 54` | b.cc 0x00bb4cb4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4bdc"></a> `00bb4bdc` | `2b f1 7d 92` | and x11,x9,#-0x8 | `FALL_THROUGH`
<a id="insn-00bb4be0"></a> `00bb4be0` | `4c 0d 00 91` | add x12,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bb4be4"></a> `00bb4be4` | `80 e7 02 0f` | movi v0.8B,#0x5c | `FALL_THROUGH`
<a id="insn-00bb4be8"></a> `00bb4be8` | `48 01 0b 8b` | add x8,x10,x11 | `FALL_THROUGH`
<a id="insn-00bb4bec"></a> `00bb4bec` | `ed 05 80 52` | mov w13,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4bf0"></a> `00bb4bf0` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00bb4bf4"></a> `00bb4bf4` | `04 00 00 14` | b 0x00bb4c04 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4bf8"></a> `00bb4bf8` | `ce 21 00 f1` | subs x14,x14,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4bfc"></a> `00bb4bfc` | `8c 21 00 91` | add x12,x12,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4c00"></a> `00bb4c00` | `60 05 00 54` | b.eq 0x00bb4cac | `CONDITIONAL_JUMP`
<a id="insn-00bb4c04"></a> `00bb4c04` | `81 d1 5f fc` | ldur d1,[x12, #-0x3] | `FALL_THROUGH`
<a id="insn-00bb4c08"></a> `00bb4c08` | `21 8c 20 2e` | cmeq v1.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-00bb4c0c"></a> `00bb4c0c` | `2f 3c 01 0e` | umov w15,v1.B[0x0] | `FALL_THROUGH`
<a id="insn-00bb4c10"></a> `00bb4c10` | `0f 02 00 37` | tbnz w15,#0x0,0x00bb4c50 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c14"></a> `00bb4c14` | `2f 3c 03 0e` | umov w15,v1.B[0x1] | `FALL_THROUGH`
<a id="insn-00bb4c18"></a> `00bb4c18` | `2f 02 00 37` | tbnz w15,#0x0,0x00bb4c5c | `CONDITIONAL_JUMP`
<a id="insn-00bb4c1c"></a> `00bb4c1c` | `2f 3c 05 0e` | umov w15,v1.B[0x2] | `FALL_THROUGH`
<a id="insn-00bb4c20"></a> `00bb4c20` | `4f 02 00 37` | tbnz w15,#0x0,0x00bb4c68 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c24"></a> `00bb4c24` | `2f 3c 07 0e` | umov w15,v1.B[0x3] | `FALL_THROUGH`
<a id="insn-00bb4c28"></a> `00bb4c28` | `6f 02 00 37` | tbnz w15,#0x0,0x00bb4c74 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c2c"></a> `00bb4c2c` | `2f 3c 09 0e` | umov w15,v1.B[0x4] | `FALL_THROUGH`
<a id="insn-00bb4c30"></a> `00bb4c30` | `8f 02 00 37` | tbnz w15,#0x0,0x00bb4c80 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c34"></a> `00bb4c34` | `2f 3c 0b 0e` | umov w15,v1.B[0x5] | `FALL_THROUGH`
<a id="insn-00bb4c38"></a> `00bb4c38` | `af 02 00 37` | tbnz w15,#0x0,0x00bb4c8c | `CONDITIONAL_JUMP`
<a id="insn-00bb4c3c"></a> `00bb4c3c` | `2f 3c 0d 0e` | umov w15,v1.B[0x6] | `FALL_THROUGH`
<a id="insn-00bb4c40"></a> `00bb4c40` | `cf 02 00 37` | tbnz w15,#0x0,0x00bb4c98 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c44"></a> `00bb4c44` | `2f 3c 0f 0e` | umov w15,v1.B[0x7] | `FALL_THROUGH`
<a id="insn-00bb4c48"></a> `00bb4c48` | `8f fd 07 36` | tbz w15,#0x0,0x00bb4bf8 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c4c"></a> `00bb4c4c` | `16 00 00 14` | b 0x00bb4ca4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4c50"></a> `00bb4c50` | `8d d1 1f 38` | sturb w13,[x12, #-0x3] | `FALL_THROUGH`
<a id="insn-00bb4c54"></a> `00bb4c54` | `2f 3c 03 0e` | umov w15,v1.B[0x1] | `FALL_THROUGH`
<a id="insn-00bb4c58"></a> `00bb4c58` | `2f fe 07 36` | tbz w15,#0x0,0x00bb4c1c | `CONDITIONAL_JUMP`
<a id="insn-00bb4c5c"></a> `00bb4c5c` | `8d e1 1f 38` | sturb w13,[x12, #-0x2] | `FALL_THROUGH`
<a id="insn-00bb4c60"></a> `00bb4c60` | `2f 3c 05 0e` | umov w15,v1.B[0x2] | `FALL_THROUGH`
<a id="insn-00bb4c64"></a> `00bb4c64` | `0f fe 07 36` | tbz w15,#0x0,0x00bb4c24 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c68"></a> `00bb4c68` | `8d f1 1f 38` | sturb w13,[x12, #-0x1] | `FALL_THROUGH`
<a id="insn-00bb4c6c"></a> `00bb4c6c` | `2f 3c 07 0e` | umov w15,v1.B[0x3] | `FALL_THROUGH`
<a id="insn-00bb4c70"></a> `00bb4c70` | `ef fd 07 36` | tbz w15,#0x0,0x00bb4c2c | `CONDITIONAL_JUMP`
<a id="insn-00bb4c74"></a> `00bb4c74` | `8d 01 00 39` | strb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bb4c78"></a> `00bb4c78` | `2f 3c 09 0e` | umov w15,v1.B[0x4] | `FALL_THROUGH`
<a id="insn-00bb4c7c"></a> `00bb4c7c` | `cf fd 07 36` | tbz w15,#0x0,0x00bb4c34 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c80"></a> `00bb4c80` | `8d 05 00 39` | strb w13,[x12, #0x1] | `FALL_THROUGH`
<a id="insn-00bb4c84"></a> `00bb4c84` | `2f 3c 0b 0e` | umov w15,v1.B[0x5] | `FALL_THROUGH`
<a id="insn-00bb4c88"></a> `00bb4c88` | `af fd 07 36` | tbz w15,#0x0,0x00bb4c3c | `CONDITIONAL_JUMP`
<a id="insn-00bb4c8c"></a> `00bb4c8c` | `8d 09 00 39` | strb w13,[x12, #0x2] | `FALL_THROUGH`
<a id="insn-00bb4c90"></a> `00bb4c90` | `2f 3c 0d 0e` | umov w15,v1.B[0x6] | `FALL_THROUGH`
<a id="insn-00bb4c94"></a> `00bb4c94` | `8f fd 07 36` | tbz w15,#0x0,0x00bb4c44 | `CONDITIONAL_JUMP`
<a id="insn-00bb4c98"></a> `00bb4c98` | `8d 0d 00 39` | strb w13,[x12, #0x3] | `FALL_THROUGH`
<a id="insn-00bb4c9c"></a> `00bb4c9c` | `2f 3c 0f 0e` | umov w15,v1.B[0x7] | `FALL_THROUGH`
<a id="insn-00bb4ca0"></a> `00bb4ca0` | `cf fa 07 36` | tbz w15,#0x0,0x00bb4bf8 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ca4"></a> `00bb4ca4` | `8d 11 00 39` | strb w13,[x12, #0x4] | `FALL_THROUGH`
<a id="insn-00bb4ca8"></a> `00bb4ca8` | `d4 ff ff 17` | b 0x00bb4bf8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4cac"></a> `00bb4cac` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-00bb4cb0"></a> `00bb4cb0` | `80 01 00 54` | b.eq 0x00bb4ce0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4cb4"></a> `00bb4cb4` | `49 01 09 8b` | add x9,x10,x9 | `FALL_THROUGH`
<a id="insn-00bb4cb8"></a> `00bb4cb8` | `ea 05 80 52` | mov w10,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4cbc"></a> `00bb4cbc` | `04 00 00 14` | b 0x00bb4ccc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4cc0"></a> `00bb4cc0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4cc4"></a> `00bb4cc4` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bb4cc8"></a> `00bb4cc8` | `c0 00 00 54` | b.eq 0x00bb4ce0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ccc"></a> `00bb4ccc` | `0b 01 40 39` | ldrb w11,[x8] | `FALL_THROUGH`
<a id="insn-00bb4cd0"></a> `00bb4cd0` | `7f 71 01 71` | cmp w11,#0x5c | `FALL_THROUGH`
<a id="insn-00bb4cd4"></a> `00bb4cd4` | `61 ff ff 54` | b.ne 0x00bb4cc0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4cd8"></a> `00bb4cd8` | `0a 01 00 39` | strb w10,[x8] | `FALL_THROUGH`
<a id="insn-00bb4cdc"></a> `00bb4cdc` | `f9 ff ff 17` | b 0x00bb4cc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4ce0"></a> `00bb4ce0` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4ce4"></a> `00bb4ce4` | `68 00 00 36` | tbz w8,#0x0,0x00bb4cf0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ce8"></a> `00bb4ce8` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4cec"></a> `00bb4cec` | `3d 91 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4cf0"></a> `00bb4cf0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4cf4"></a> `00bb4cf4` | `ea a7 43 a9` | ldp x10,x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bb4cf8"></a> `00bb4cf8` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4cfc"></a> `00bb4cfc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d00"></a> `00bb4d00` | `08 03 89 9a` | csel x8,x24,x9,eq | `FALL_THROUGH`
<a id="insn-00bb4d04"></a> `00bb4d04` | `69 01 8a 9a` | csel x9,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bb4d08"></a> `00bb4d08` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00bb4d0c"></a> `00bb4d0c` | `08 f1 5f 38` | ldurb w8,[x8, #-0x1] | `FALL_THROUGH`
<a id="insn-00bb4d10"></a> `00bb4d10` | `1f bd 00 71` | cmp w8,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4d14"></a> `00bb4d14` | `c0 00 00 54` | b.eq 0x00bb4d2c | `CONDITIONAL_JUMP`
<a id="insn-00bb4d18"></a> `00bb4d18` | `81 b7 ff b0` | adrp x1,0x2a5000 | `FALL_THROUGH`
<a id="insn-00bb4d1c"></a> `00bb4d1c` | `21 d8 0c 91` | add x1,x1,#0x336 | `FALL_THROUGH`
<a id="insn-00bb4d20"></a> `00bb4d20` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bb4d24"></a> `00bb4d24` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d28"></a> `00bb4d28` | `62 91 02 94` | bl 0x00c592b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4d2c"></a> `00bb4d2c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bb4d30"></a> `00bb4d30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb4d34"></a> `00bb4d34` | `f5 03 00 91` | mov x21,sp | `FALL_THROUGH`
<a id="insn-00bb4d38"></a> `00bb4d38` | `46 a3 02 94` | bl 0x00c5da50 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4d3c"></a> `00bb4d3c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bb4d40"></a> `00bb4d40` | `e9 0b 40 f9` | ldr x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb4d44"></a> `00bb4d44` | `aa 02 40 b2` | orr x10,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d48"></a> `00bb4d48` | `ff ff 01 a9` | stp xzr,xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4d4c"></a> `00bb4d4c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d50"></a> `00bb4d50` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bb4d54"></a> `00bb4d54` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb4d58"></a> `00bb4d58` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4d5c"></a> `00bb4d5c` | `6d 91 02 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4d60"></a> `00bb4d60` | `1f 40 00 b1` | cmn x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bb4d64"></a> `00bb4d64` | `42 19 00 54` | b.cs 0x00bb508c | `CONDITIONAL_JUMP`
<a id="insn-00bb4d68"></a> `00bb4d68` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bb4d6c"></a> `00bb4d6c` | `1f 5c 00 f1` | cmp x0,#0x17 | `FALL_THROUGH`
<a id="insn-00bb4d70"></a> `00bb4d70` | `e2 00 00 54` | b.cs 0x00bb4d8c | `CONDITIONAL_JUMP`
<a id="insn-00bb4d74"></a> `00bb4d74` | `e9 63 00 91` | add x9,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4d78"></a> `00bb4d78` | `88 7a 1f 53` | lsl w8,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d7c"></a> `00bb4d7c` | `36 01 40 b2` | orr x22,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4d80"></a> `00bb4d80` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4d84"></a> `00bb4d84` | `54 01 00 b5` | cbnz x20,0x00bb4dac | `CONDITIONAL_JUMP`
<a id="insn-00bb4d88"></a> `00bb4d88` | `0d 00 00 14` | b 0x00bb4dbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4d8c"></a> `00bb4d8c` | `88 42 00 91` | add x8,x20,#0x10 | `FALL_THROUGH`
<a id="insn-00bb4d90"></a> `00bb4d90` | `17 ed 7c 92` | and x23,x8,#-0x10 | `FALL_THROUGH`
<a id="insn-00bb4d94"></a> `00bb4d94` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bb4d98"></a> `00bb4d98` | `0a 91 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4d9c"></a> `00bb4d9c` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4da0"></a> `00bb4da0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bb4da4"></a> `00bb4da4` | `e8 d3 01 a9` | stp x8,x20,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4da8"></a> `00bb4da8` | `e0 17 00 f9` | str x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4dac"></a> `00bb4dac` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bb4db0"></a> `00bb4db0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bb4db4"></a> `00bb4db4` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bb4db8"></a> `00bb4db8` | `5e 91 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4dbc"></a> `00bb4dbc` | `df 6a 34 38` | strb wzr,[x22, x20, LSL ] | `FALL_THROUGH`
<a id="insn-00bb4dc0"></a> `00bb4dc0` | `e9 63 40 39` | ldrb w9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4dc4"></a> `00bb4dc4` | `eb 2b 42 a9` | ldp x11,x10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb4dc8"></a> `00bb4dc8` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4dcc"></a> `00bb4dcc` | `14 01 40 b2` | orr x20,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4dd0"></a> `00bb4dd0` | `28 fd 41 d3` | lsr x8,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4dd4"></a> `00bb4dd4` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4dd8"></a> `00bb4dd8` | `09 01 8b 9a` | csel x9,x8,x11,eq | `FALL_THROUGH`
<a id="insn-00bb4ddc"></a> `00bb4ddc` | `8a 02 8a 9a` | csel x10,x20,x10,eq | `FALL_THROUGH`
<a id="insn-00bb4de0"></a> `00bb4de0` | `a9 08 00 b4` | cbz x9,0x00bb4ef4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4de4"></a> `00bb4de4` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4de8"></a> `00bb4de8` | `e8 03 0a aa` | mov x8,x10 | `FALL_THROUGH`
<a id="insn-00bb4dec"></a> `00bb4dec` | `e3 06 00 54` | b.cc 0x00bb4ec8 | `CONDITIONAL_JUMP`
<a id="insn-00bb4df0"></a> `00bb4df0` | `2b f1 7d 92` | and x11,x9,#-0x8 | `FALL_THROUGH`
<a id="insn-00bb4df4"></a> `00bb4df4` | `4c 0d 00 91` | add x12,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bb4df8"></a> `00bb4df8` | `80 e7 02 0f` | movi v0.8B,#0x5c | `FALL_THROUGH`
<a id="insn-00bb4dfc"></a> `00bb4dfc` | `48 01 0b 8b` | add x8,x10,x11 | `FALL_THROUGH`
<a id="insn-00bb4e00"></a> `00bb4e00` | `ed 05 80 52` | mov w13,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4e04"></a> `00bb4e04` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00bb4e08"></a> `00bb4e08` | `04 00 00 14` | b 0x00bb4e18 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4e0c"></a> `00bb4e0c` | `ce 21 00 f1` | subs x14,x14,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4e10"></a> `00bb4e10` | `8c 21 00 91` | add x12,x12,#0x8 | `FALL_THROUGH`
<a id="insn-00bb4e14"></a> `00bb4e14` | `60 05 00 54` | b.eq 0x00bb4ec0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e18"></a> `00bb4e18` | `81 d1 5f fc` | ldur d1,[x12, #-0x3] | `FALL_THROUGH`
<a id="insn-00bb4e1c"></a> `00bb4e1c` | `21 8c 20 2e` | cmeq v1.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-00bb4e20"></a> `00bb4e20` | `2f 3c 01 0e` | umov w15,v1.B[0x0] | `FALL_THROUGH`
<a id="insn-00bb4e24"></a> `00bb4e24` | `0f 02 00 37` | tbnz w15,#0x0,0x00bb4e64 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e28"></a> `00bb4e28` | `2f 3c 03 0e` | umov w15,v1.B[0x1] | `FALL_THROUGH`
<a id="insn-00bb4e2c"></a> `00bb4e2c` | `2f 02 00 37` | tbnz w15,#0x0,0x00bb4e70 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e30"></a> `00bb4e30` | `2f 3c 05 0e` | umov w15,v1.B[0x2] | `FALL_THROUGH`
<a id="insn-00bb4e34"></a> `00bb4e34` | `4f 02 00 37` | tbnz w15,#0x0,0x00bb4e7c | `CONDITIONAL_JUMP`
<a id="insn-00bb4e38"></a> `00bb4e38` | `2f 3c 07 0e` | umov w15,v1.B[0x3] | `FALL_THROUGH`
<a id="insn-00bb4e3c"></a> `00bb4e3c` | `6f 02 00 37` | tbnz w15,#0x0,0x00bb4e88 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e40"></a> `00bb4e40` | `2f 3c 09 0e` | umov w15,v1.B[0x4] | `FALL_THROUGH`
<a id="insn-00bb4e44"></a> `00bb4e44` | `8f 02 00 37` | tbnz w15,#0x0,0x00bb4e94 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e48"></a> `00bb4e48` | `2f 3c 0b 0e` | umov w15,v1.B[0x5] | `FALL_THROUGH`
<a id="insn-00bb4e4c"></a> `00bb4e4c` | `af 02 00 37` | tbnz w15,#0x0,0x00bb4ea0 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e50"></a> `00bb4e50` | `2f 3c 0d 0e` | umov w15,v1.B[0x6] | `FALL_THROUGH`
<a id="insn-00bb4e54"></a> `00bb4e54` | `cf 02 00 37` | tbnz w15,#0x0,0x00bb4eac | `CONDITIONAL_JUMP`
<a id="insn-00bb4e58"></a> `00bb4e58` | `2f 3c 0f 0e` | umov w15,v1.B[0x7] | `FALL_THROUGH`
<a id="insn-00bb4e5c"></a> `00bb4e5c` | `8f fd 07 36` | tbz w15,#0x0,0x00bb4e0c | `CONDITIONAL_JUMP`
<a id="insn-00bb4e60"></a> `00bb4e60` | `16 00 00 14` | b 0x00bb4eb8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4e64"></a> `00bb4e64` | `8d d1 1f 38` | sturb w13,[x12, #-0x3] | `FALL_THROUGH`
<a id="insn-00bb4e68"></a> `00bb4e68` | `2f 3c 03 0e` | umov w15,v1.B[0x1] | `FALL_THROUGH`
<a id="insn-00bb4e6c"></a> `00bb4e6c` | `2f fe 07 36` | tbz w15,#0x0,0x00bb4e30 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e70"></a> `00bb4e70` | `8d e1 1f 38` | sturb w13,[x12, #-0x2] | `FALL_THROUGH`
<a id="insn-00bb4e74"></a> `00bb4e74` | `2f 3c 05 0e` | umov w15,v1.B[0x2] | `FALL_THROUGH`
<a id="insn-00bb4e78"></a> `00bb4e78` | `0f fe 07 36` | tbz w15,#0x0,0x00bb4e38 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e7c"></a> `00bb4e7c` | `8d f1 1f 38` | sturb w13,[x12, #-0x1] | `FALL_THROUGH`
<a id="insn-00bb4e80"></a> `00bb4e80` | `2f 3c 07 0e` | umov w15,v1.B[0x3] | `FALL_THROUGH`
<a id="insn-00bb4e84"></a> `00bb4e84` | `ef fd 07 36` | tbz w15,#0x0,0x00bb4e40 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e88"></a> `00bb4e88` | `8d 01 00 39` | strb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bb4e8c"></a> `00bb4e8c` | `2f 3c 09 0e` | umov w15,v1.B[0x4] | `FALL_THROUGH`
<a id="insn-00bb4e90"></a> `00bb4e90` | `cf fd 07 36` | tbz w15,#0x0,0x00bb4e48 | `CONDITIONAL_JUMP`
<a id="insn-00bb4e94"></a> `00bb4e94` | `8d 05 00 39` | strb w13,[x12, #0x1] | `FALL_THROUGH`
<a id="insn-00bb4e98"></a> `00bb4e98` | `2f 3c 0b 0e` | umov w15,v1.B[0x5] | `FALL_THROUGH`
<a id="insn-00bb4e9c"></a> `00bb4e9c` | `af fd 07 36` | tbz w15,#0x0,0x00bb4e50 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ea0"></a> `00bb4ea0` | `8d 09 00 39` | strb w13,[x12, #0x2] | `FALL_THROUGH`
<a id="insn-00bb4ea4"></a> `00bb4ea4` | `2f 3c 0d 0e` | umov w15,v1.B[0x6] | `FALL_THROUGH`
<a id="insn-00bb4ea8"></a> `00bb4ea8` | `8f fd 07 36` | tbz w15,#0x0,0x00bb4e58 | `CONDITIONAL_JUMP`
<a id="insn-00bb4eac"></a> `00bb4eac` | `8d 0d 00 39` | strb w13,[x12, #0x3] | `FALL_THROUGH`
<a id="insn-00bb4eb0"></a> `00bb4eb0` | `2f 3c 0f 0e` | umov w15,v1.B[0x7] | `FALL_THROUGH`
<a id="insn-00bb4eb4"></a> `00bb4eb4` | `cf fa 07 36` | tbz w15,#0x0,0x00bb4e0c | `CONDITIONAL_JUMP`
<a id="insn-00bb4eb8"></a> `00bb4eb8` | `8d 11 00 39` | strb w13,[x12, #0x4] | `FALL_THROUGH`
<a id="insn-00bb4ebc"></a> `00bb4ebc` | `d4 ff ff 17` | b 0x00bb4e0c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4ec0"></a> `00bb4ec0` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-00bb4ec4"></a> `00bb4ec4` | `80 01 00 54` | b.eq 0x00bb4ef4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ec8"></a> `00bb4ec8` | `49 01 09 8b` | add x9,x10,x9 | `FALL_THROUGH`
<a id="insn-00bb4ecc"></a> `00bb4ecc` | `ea 05 80 52` | mov w10,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4ed0"></a> `00bb4ed0` | `04 00 00 14` | b 0x00bb4ee0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4ed4"></a> `00bb4ed4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4ed8"></a> `00bb4ed8` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bb4edc"></a> `00bb4edc` | `c0 00 00 54` | b.eq 0x00bb4ef4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4ee0"></a> `00bb4ee0` | `0b 01 40 39` | ldrb w11,[x8] | `FALL_THROUGH`
<a id="insn-00bb4ee4"></a> `00bb4ee4` | `7f 71 01 71` | cmp w11,#0x5c | `FALL_THROUGH`
<a id="insn-00bb4ee8"></a> `00bb4ee8` | `61 ff ff 54` | b.ne 0x00bb4ed4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4eec"></a> `00bb4eec` | `0a 01 00 39` | strb w10,[x8] | `FALL_THROUGH`
<a id="insn-00bb4ef0"></a> `00bb4ef0` | `f9 ff ff 17` | b 0x00bb4ed4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4ef4"></a> `00bb4ef4` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bb4ef8"></a> `00bb4ef8` | `68 00 00 36` | tbz w8,#0x0,0x00bb4f04 | `CONDITIONAL_JUMP`
<a id="insn-00bb4efc"></a> `00bb4efc` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb4f00"></a> `00bb4f00` | `b8 90 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4f04"></a> `00bb4f04` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb4f08"></a> `00bb4f08` | `e9 23 40 f9` | ldr x9,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb4f0c"></a> `00bb4f0c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f10"></a> `00bb4f10` | `08 03 89 9a` | csel x8,x24,x9,eq | `FALL_THROUGH`
<a id="insn-00bb4f14"></a> `00bb4f14` | `09 01 40 39` | ldrb w9,[x8] | `FALL_THROUGH`
<a id="insn-00bb4f18"></a> `00bb4f18` | `69 04 00 34` | cbz w9,0x00bb4fa4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f1c"></a> `00bb4f1c` | `ea 63 40 39` | ldrb w10,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb4f20"></a> `00bb4f20` | `eb 17 40 f9` | ldr x11,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb4f24"></a> `00bb4f24` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bb4f28"></a> `00bb4f28` | `5f 01 00 72` | tst w10,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f2c"></a> `00bb4f2c` | `8a 02 8b 9a` | csel x10,x20,x11,eq | `FALL_THROUGH`
<a id="insn-00bb4f30"></a> `00bb4f30` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00bb4f34"></a> `00bb4f34` | `4c 01 40 39` | ldrb w12,[x10] | `FALL_THROUGH`
<a id="insn-00bb4f38"></a> `00bb4f38` | `4c 01 00 34` | cbz w12,0x00bb4f60 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f3c"></a> `00bb4f3c` | `9f 01 29 6b` | cmp w12,w9, UXTB  | `FALL_THROUGH`
<a id="insn-00bb4f40"></a> `00bb4f40` | `01 01 00 54` | b.ne 0x00bb4f60 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f44"></a> `00bb4f44` | `2c 1d 00 12` | and w12,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bb4f48"></a> `00bb4f48` | `6d 01 08 cb` | sub x13,x11,x8 | `FALL_THROUGH`
<a id="insn-00bb4f4c"></a> `00bb4f4c` | `69 1d 40 38` | ldrb w9,[x11, #0x1]! | `FALL_THROUGH`
<a id="insn-00bb4f50"></a> `00bb4f50` | `9f bd 00 71` | cmp w12,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4f54"></a> `00bb4f54` | `b5 01 95 9a` | csel x21,x13,x21,eq | `FALL_THROUGH`
<a id="insn-00bb4f58"></a> `00bb4f58` | `4a 05 00 91` | add x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f5c"></a> `00bb4f5c` | `c9 fe ff 35` | cbnz w9,0x00bb4f34 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f60"></a> `00bb4f60` | `0a 69 75 38` | ldrb w10,[x8, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00bb4f64"></a> `00bb4f64` | `2a 02 00 34` | cbz w10,0x00bb4fa8 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f68"></a> `00bb4f68` | `e9 03 1f aa` | mov x9,xzr | `FALL_THROUGH`
<a id="insn-00bb4f6c"></a> `00bb4f6c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f70"></a> `00bb4f70` | `4b 1d 00 12` | and w11,w10,#0xff | `FALL_THROUGH`
<a id="insn-00bb4f74"></a> `00bb4f74` | `0a 69 75 38` | ldrb w10,[x8, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00bb4f78"></a> `00bb4f78` | `7f bd 00 71` | cmp w11,#0x2f | `FALL_THROUGH`
<a id="insn-00bb4f7c"></a> `00bb4f7c` | `29 15 89 9a` | cinc x9,x9,eq | `FALL_THROUGH`
<a id="insn-00bb4f80"></a> `00bb4f80` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f84"></a> `00bb4f84` | `6a ff ff 35` | cbnz w10,0x00bb4f70 | `CONDITIONAL_JUMP`
<a id="insn-00bb4f88"></a> `00bb4f88` | `41 b8 ff f0` | adrp x1,0x2bf000 | `FALL_THROUGH`
<a id="insn-00bb4f8c"></a> `00bb4f8c` | `21 f8 29 91` | add x1,x1,#0xa7e | `FALL_THROUGH`
<a id="insn-00bb4f90"></a> `00bb4f90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb4f94"></a> `00bb4f94` | `36 05 00 d1` | sub x22,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4f98"></a> `00bb4f98` | `56 9e 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4f9c"></a> `00bb4f9c` | `16 01 00 b5` | cbnz x22,0x00bb4fbc | `CONDITIONAL_JUMP`
<a id="insn-00bb4fa0"></a> `00bb4fa0` | `0f 00 00 14` | b 0x00bb4fdc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb4fa4"></a> `00bb4fa4` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bb4fa8"></a> `00bb4fa8` | `41 b8 ff f0` | adrp x1,0x2bf000 | `FALL_THROUGH`
<a id="insn-00bb4fac"></a> `00bb4fac` | `21 f8 29 91` | add x1,x1,#0xa7e | `FALL_THROUGH`
<a id="insn-00bb4fb0"></a> `00bb4fb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb4fb4"></a> `00bb4fb4` | `4f 9e 02 94` | bl 0x00c5c8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4fb8"></a> `00bb4fb8` | `16 00 80 92` | mov x22,#-0x1 | `FALL_THROUGH`
<a id="insn-00bb4fbc"></a> `00bb4fbc` | `34 b8 ff 90` | adrp x20,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bb4fc0"></a> `00bb4fc0` | `94 92 2e 91` | add x20,x20,#0xba4 | `FALL_THROUGH`
<a id="insn-00bb4fc4"></a> `00bb4fc4` | `62 00 80 52` | mov w2,#0x3 | `FALL_THROUGH`
<a id="insn-00bb4fc8"></a> `00bb4fc8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb4fcc"></a> `00bb4fcc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bb4fd0"></a> `00bb4fd0` | `b8 90 02 94` | bl 0x00c592b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4fd4"></a> `00bb4fd4` | `d6 06 00 f1` | subs x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4fd8"></a> `00bb4fd8` | `61 ff ff 54` | b.ne 0x00bb4fc4 | `CONDITIONAL_JUMP`
<a id="insn-00bb4fdc"></a> `00bb4fdc` | `a2 06 00 91` | add x2,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb4fe0"></a> `00bb4fe0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bb4fe4"></a> `00bb4fe4` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4fe8"></a> `00bb4fe8` | `e4 63 00 91` | add x4,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bb4fec"></a> `00bb4fec` | `03 00 80 92` | mov x3,#-0x1 | `FALL_THROUGH`
<a id="insn-00bb4ff0"></a> `00bb4ff0` | `f4 03 00 91` | mov x20,sp | `FALL_THROUGH`
<a id="insn-00bb4ff4"></a> `00bb4ff4` | `cb 9e 02 94` | bl 0x00c5cb20 | `UNCONDITIONAL_CALL`
<a id="insn-00bb4ff8"></a> `00bb4ff8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bb4ffc"></a> `00bb4ffc` | `ea a7 40 a9` | ldp x10,x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb5000"></a> `00bb5000` | `8b 02 40 b2` | orr x11,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bb5004"></a> `00bb5004` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb5008"></a> `00bb5008` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb500c"></a> `00bb500c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb5010"></a> `00bb5010` | `61 01 89 9a` | csel x1,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bb5014"></a> `00bb5014` | `82 01 8a 9a` | csel x2,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb5018"></a> `00bb5018` | `a6 90 02 94` | bl 0x00c592b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb501c"></a> `00bb501c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bb5020"></a> `00bb5020` | `48 02 00 37` | tbnz w8,#0x0,0x00bb5068 | `CONDITIONAL_JUMP`
<a id="insn-00bb5024"></a> `00bb5024` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb5028"></a> `00bb5028` | `88 02 00 37` | tbnz w8,#0x0,0x00bb5078 | `CONDITIONAL_JUMP`
<a id="insn-00bb502c"></a> `00bb502c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb5030"></a> `00bb5030` | `68 00 00 36` | tbz w8,#0x0,0x00bb503c | `CONDITIONAL_JUMP`
<a id="insn-00bb5034"></a> `00bb5034` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb5038"></a> `00bb5038` | `6a 90 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb503c"></a> `00bb503c` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bb5040"></a> `00bb5040` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bb5044"></a> `00bb5044` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb5048"></a> `00bb5048` | `41 02 00 54` | b.ne 0x00bb5090 | `CONDITIONAL_JUMP`
<a id="insn-00bb504c"></a> `00bb504c` | `fd 7b 49 a9` | ldp x29,x30,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bb5050"></a> `00bb5050` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb5054"></a> `00bb5054` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb5058"></a> `00bb5058` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb505c"></a> `00bb505c` | `f9 2b 40 f9` | ldr x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb5060"></a> `00bb5060` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bb5064"></a> `00bb5064` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bb5068"></a> `00bb5068` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb506c"></a> `00bb506c` | `5d 90 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb5070"></a> `00bb5070` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb5074"></a> `00bb5074` | `c8 fd 07 36` | tbz w8,#0x0,0x00bb502c | `CONDITIONAL_JUMP`
<a id="insn-00bb5078"></a> `00bb5078` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb507c"></a> `00bb507c` | `59 90 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb5080"></a> `00bb5080` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb5084"></a> `00bb5084` | `88 fd 07 37` | tbnz w8,#0x0,0x00bb5034 | `CONDITIONAL_JUMP`
<a id="insn-00bb5088"></a> `00bb5088` | `ed ff ff 17` | b 0x00bb503c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb508c"></a> `00bb508c` | `f9 9c 02 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00bb5090"></a> `00bb5090` | `60 90 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb4aec`](#insn-00bb4aec) 範囲 `[['00bb4aec', '00bb4b53']]`
  - `CONDITIONAL_JUMP` [`00bb4b50`](#insn-00bb4b50) → [`00bb508c`](#insn-00bb508c)
  - `FALL_THROUGH` [`00bb4b50`](#insn-00bb4b50) → [`00bb4b54`](#insn-00bb4b54)
- ブロック [`00bb4b54`](#insn-00bb4b54) 範囲 `[['00bb4b54', '00bb4b5f']]`
  - `CONDITIONAL_JUMP` [`00bb4b5c`](#insn-00bb4b5c) → [`00bb4b78`](#insn-00bb4b78)
  - `FALL_THROUGH` [`00bb4b5c`](#insn-00bb4b5c) → [`00bb4b60`](#insn-00bb4b60)
- ブロック [`00bb4b60`](#insn-00bb4b60) 範囲 `[['00bb4b60', '00bb4b73']]`
  - `CONDITIONAL_JUMP` [`00bb4b70`](#insn-00bb4b70) → [`00bb4b98`](#insn-00bb4b98)
  - `FALL_THROUGH` [`00bb4b70`](#insn-00bb4b70) → [`00bb4b74`](#insn-00bb4b74)
- ブロック [`00bb4b74`](#insn-00bb4b74) 範囲 `[['00bb4b74', '00bb4b77']]`
  - `UNCONDITIONAL_JUMP` [`00bb4b74`](#insn-00bb4b74) → [`00bb4ba8`](#insn-00bb4ba8)
- ブロック [`00bb4b78`](#insn-00bb4b78) 範囲 `[['00bb4b78', '00bb4b97']]`
  - `FALL_THROUGH` [`00bb4b94`](#insn-00bb4b94) → [`00bb4b98`](#insn-00bb4b98)
- ブロック [`00bb4b98`](#insn-00bb4b98) 範囲 `[['00bb4b98', '00bb4ba7']]`
  - `FALL_THROUGH` [`00bb4ba4`](#insn-00bb4ba4) → [`00bb4ba8`](#insn-00bb4ba8)
- ブロック [`00bb4ba8`](#insn-00bb4ba8) 範囲 `[['00bb4ba8', '00bb4bcf']]`
  - `CONDITIONAL_JUMP` [`00bb4bcc`](#insn-00bb4bcc) → [`00bb4ce0`](#insn-00bb4ce0)
  - `FALL_THROUGH` [`00bb4bcc`](#insn-00bb4bcc) → [`00bb4bd0`](#insn-00bb4bd0)
- ブロック [`00bb4bd0`](#insn-00bb4bd0) 範囲 `[['00bb4bd0', '00bb4bdb']]`
  - `CONDITIONAL_JUMP` [`00bb4bd8`](#insn-00bb4bd8) → [`00bb4cb4`](#insn-00bb4cb4)
  - `FALL_THROUGH` [`00bb4bd8`](#insn-00bb4bd8) → [`00bb4bdc`](#insn-00bb4bdc)
- ブロック [`00bb4bdc`](#insn-00bb4bdc) 範囲 `[['00bb4bdc', '00bb4bf7']]`
  - `UNCONDITIONAL_JUMP` [`00bb4bf4`](#insn-00bb4bf4) → [`00bb4c04`](#insn-00bb4c04)
- ブロック [`00bb4bf8`](#insn-00bb4bf8) 範囲 `[['00bb4bf8', '00bb4c03']]`
  - `CONDITIONAL_JUMP` [`00bb4c00`](#insn-00bb4c00) → [`00bb4cac`](#insn-00bb4cac)
  - `FALL_THROUGH` [`00bb4c00`](#insn-00bb4c00) → [`00bb4c04`](#insn-00bb4c04)
- ブロック [`00bb4c04`](#insn-00bb4c04) 範囲 `[['00bb4c04', '00bb4c13']]`
  - `CONDITIONAL_JUMP` [`00bb4c10`](#insn-00bb4c10) → [`00bb4c50`](#insn-00bb4c50)
  - `FALL_THROUGH` [`00bb4c10`](#insn-00bb4c10) → [`00bb4c14`](#insn-00bb4c14)
- ブロック [`00bb4c14`](#insn-00bb4c14) 範囲 `[['00bb4c14', '00bb4c1b']]`
  - `CONDITIONAL_JUMP` [`00bb4c18`](#insn-00bb4c18) → [`00bb4c5c`](#insn-00bb4c5c)
  - `FALL_THROUGH` [`00bb4c18`](#insn-00bb4c18) → [`00bb4c1c`](#insn-00bb4c1c)
- ブロック [`00bb4c1c`](#insn-00bb4c1c) 範囲 `[['00bb4c1c', '00bb4c23']]`
  - `CONDITIONAL_JUMP` [`00bb4c20`](#insn-00bb4c20) → [`00bb4c68`](#insn-00bb4c68)
  - `FALL_THROUGH` [`00bb4c20`](#insn-00bb4c20) → [`00bb4c24`](#insn-00bb4c24)
- ブロック [`00bb4c24`](#insn-00bb4c24) 範囲 `[['00bb4c24', '00bb4c2b']]`
  - `CONDITIONAL_JUMP` [`00bb4c28`](#insn-00bb4c28) → [`00bb4c74`](#insn-00bb4c74)
  - `FALL_THROUGH` [`00bb4c28`](#insn-00bb4c28) → [`00bb4c2c`](#insn-00bb4c2c)
- ブロック [`00bb4c2c`](#insn-00bb4c2c) 範囲 `[['00bb4c2c', '00bb4c33']]`
  - `CONDITIONAL_JUMP` [`00bb4c30`](#insn-00bb4c30) → [`00bb4c80`](#insn-00bb4c80)
  - `FALL_THROUGH` [`00bb4c30`](#insn-00bb4c30) → [`00bb4c34`](#insn-00bb4c34)
- ブロック [`00bb4c34`](#insn-00bb4c34) 範囲 `[['00bb4c34', '00bb4c3b']]`
  - `CONDITIONAL_JUMP` [`00bb4c38`](#insn-00bb4c38) → [`00bb4c8c`](#insn-00bb4c8c)
  - `FALL_THROUGH` [`00bb4c38`](#insn-00bb4c38) → [`00bb4c3c`](#insn-00bb4c3c)
- ブロック [`00bb4c3c`](#insn-00bb4c3c) 範囲 `[['00bb4c3c', '00bb4c43']]`
  - `CONDITIONAL_JUMP` [`00bb4c40`](#insn-00bb4c40) → [`00bb4c98`](#insn-00bb4c98)
  - `FALL_THROUGH` [`00bb4c40`](#insn-00bb4c40) → [`00bb4c44`](#insn-00bb4c44)
- ブロック [`00bb4c44`](#insn-00bb4c44) 範囲 `[['00bb4c44', '00bb4c4b']]`
  - `CONDITIONAL_JUMP` [`00bb4c48`](#insn-00bb4c48) → [`00bb4bf8`](#insn-00bb4bf8)
  - `FALL_THROUGH` [`00bb4c48`](#insn-00bb4c48) → [`00bb4c4c`](#insn-00bb4c4c)
- ブロック [`00bb4c4c`](#insn-00bb4c4c) 範囲 `[['00bb4c4c', '00bb4c4f']]`
  - `UNCONDITIONAL_JUMP` [`00bb4c4c`](#insn-00bb4c4c) → [`00bb4ca4`](#insn-00bb4ca4)
- ブロック [`00bb4c50`](#insn-00bb4c50) 範囲 `[['00bb4c50', '00bb4c5b']]`
  - `CONDITIONAL_JUMP` [`00bb4c58`](#insn-00bb4c58) → [`00bb4c1c`](#insn-00bb4c1c)
  - `FALL_THROUGH` [`00bb4c58`](#insn-00bb4c58) → [`00bb4c5c`](#insn-00bb4c5c)
- ブロック [`00bb4c5c`](#insn-00bb4c5c) 範囲 `[['00bb4c5c', '00bb4c67']]`
  - `CONDITIONAL_JUMP` [`00bb4c64`](#insn-00bb4c64) → [`00bb4c24`](#insn-00bb4c24)
  - `FALL_THROUGH` [`00bb4c64`](#insn-00bb4c64) → [`00bb4c68`](#insn-00bb4c68)
- ブロック [`00bb4c68`](#insn-00bb4c68) 範囲 `[['00bb4c68', '00bb4c73']]`
  - `CONDITIONAL_JUMP` [`00bb4c70`](#insn-00bb4c70) → [`00bb4c2c`](#insn-00bb4c2c)
  - `FALL_THROUGH` [`00bb4c70`](#insn-00bb4c70) → [`00bb4c74`](#insn-00bb4c74)
- ブロック [`00bb4c74`](#insn-00bb4c74) 範囲 `[['00bb4c74', '00bb4c7f']]`
  - `CONDITIONAL_JUMP` [`00bb4c7c`](#insn-00bb4c7c) → [`00bb4c34`](#insn-00bb4c34)
  - `FALL_THROUGH` [`00bb4c7c`](#insn-00bb4c7c) → [`00bb4c80`](#insn-00bb4c80)
- ブロック [`00bb4c80`](#insn-00bb4c80) 範囲 `[['00bb4c80', '00bb4c8b']]`
  - `CONDITIONAL_JUMP` [`00bb4c88`](#insn-00bb4c88) → [`00bb4c3c`](#insn-00bb4c3c)
  - `FALL_THROUGH` [`00bb4c88`](#insn-00bb4c88) → [`00bb4c8c`](#insn-00bb4c8c)
- ブロック [`00bb4c8c`](#insn-00bb4c8c) 範囲 `[['00bb4c8c', '00bb4c97']]`
  - `CONDITIONAL_JUMP` [`00bb4c94`](#insn-00bb4c94) → [`00bb4c44`](#insn-00bb4c44)
  - `FALL_THROUGH` [`00bb4c94`](#insn-00bb4c94) → [`00bb4c98`](#insn-00bb4c98)
- ブロック [`00bb4c98`](#insn-00bb4c98) 範囲 `[['00bb4c98', '00bb4ca3']]`
  - `CONDITIONAL_JUMP` [`00bb4ca0`](#insn-00bb4ca0) → [`00bb4bf8`](#insn-00bb4bf8)
  - `FALL_THROUGH` [`00bb4ca0`](#insn-00bb4ca0) → [`00bb4ca4`](#insn-00bb4ca4)
- ブロック [`00bb4ca4`](#insn-00bb4ca4) 範囲 `[['00bb4ca4', '00bb4cab']]`
  - `UNCONDITIONAL_JUMP` [`00bb4ca8`](#insn-00bb4ca8) → [`00bb4bf8`](#insn-00bb4bf8)
- ブロック [`00bb4cac`](#insn-00bb4cac) 範囲 `[['00bb4cac', '00bb4cb3']]`
  - `CONDITIONAL_JUMP` [`00bb4cb0`](#insn-00bb4cb0) → [`00bb4ce0`](#insn-00bb4ce0)
  - `FALL_THROUGH` [`00bb4cb0`](#insn-00bb4cb0) → [`00bb4cb4`](#insn-00bb4cb4)
- ブロック [`00bb4cb4`](#insn-00bb4cb4) 範囲 `[['00bb4cb4', '00bb4cbb']]`
  - `FALL_THROUGH` [`00bb4cb8`](#insn-00bb4cb8) → [`00bb4cbc`](#insn-00bb4cbc)
- ブロック [`00bb4cbc`](#insn-00bb4cbc) 範囲 `[['00bb4cbc', '00bb4cbf']]`
  - `UNCONDITIONAL_JUMP` [`00bb4cbc`](#insn-00bb4cbc) → [`00bb4ccc`](#insn-00bb4ccc)
- ブロック [`00bb4cc0`](#insn-00bb4cc0) 範囲 `[['00bb4cc0', '00bb4ccb']]`
  - `CONDITIONAL_JUMP` [`00bb4cc8`](#insn-00bb4cc8) → [`00bb4ce0`](#insn-00bb4ce0)
  - `FALL_THROUGH` [`00bb4cc8`](#insn-00bb4cc8) → [`00bb4ccc`](#insn-00bb4ccc)
- ブロック [`00bb4ccc`](#insn-00bb4ccc) 範囲 `[['00bb4ccc', '00bb4cd7']]`
  - `CONDITIONAL_JUMP` [`00bb4cd4`](#insn-00bb4cd4) → [`00bb4cc0`](#insn-00bb4cc0)
  - `FALL_THROUGH` [`00bb4cd4`](#insn-00bb4cd4) → [`00bb4cd8`](#insn-00bb4cd8)
- ブロック [`00bb4cd8`](#insn-00bb4cd8) 範囲 `[['00bb4cd8', '00bb4cdf']]`
  - `UNCONDITIONAL_JUMP` [`00bb4cdc`](#insn-00bb4cdc) → [`00bb4cc0`](#insn-00bb4cc0)
- ブロック [`00bb4ce0`](#insn-00bb4ce0) 範囲 `[['00bb4ce0', '00bb4ce7']]`
  - `CONDITIONAL_JUMP` [`00bb4ce4`](#insn-00bb4ce4) → [`00bb4cf0`](#insn-00bb4cf0)
  - `FALL_THROUGH` [`00bb4ce4`](#insn-00bb4ce4) → [`00bb4ce8`](#insn-00bb4ce8)
- ブロック [`00bb4ce8`](#insn-00bb4ce8) 範囲 `[['00bb4ce8', '00bb4cef']]`
  - `FALL_THROUGH` [`00bb4cec`](#insn-00bb4cec) → [`00bb4cf0`](#insn-00bb4cf0)
- ブロック [`00bb4cf0`](#insn-00bb4cf0) 範囲 `[['00bb4cf0', '00bb4d07']]`
  - `FALL_THROUGH` [`00bb4d04`](#insn-00bb4d04) → [`00bb4d08`](#insn-00bb4d08)
- ブロック [`00bb4d08`](#insn-00bb4d08) 範囲 `[['00bb4d08', '00bb4d13']]`
  - `FALL_THROUGH` [`00bb4d10`](#insn-00bb4d10) → [`00bb4d14`](#insn-00bb4d14)
- ブロック [`00bb4d14`](#insn-00bb4d14) 範囲 `[['00bb4d14', '00bb4d17']]`
  - `CONDITIONAL_JUMP` [`00bb4d14`](#insn-00bb4d14) → [`00bb4d2c`](#insn-00bb4d2c)
  - `FALL_THROUGH` [`00bb4d14`](#insn-00bb4d14) → [`00bb4d18`](#insn-00bb4d18)
- ブロック [`00bb4d18`](#insn-00bb4d18) 範囲 `[['00bb4d18', '00bb4d27']]`
  - `FALL_THROUGH` [`00bb4d24`](#insn-00bb4d24) → [`00bb4d28`](#insn-00bb4d28)
- ブロック [`00bb4d28`](#insn-00bb4d28) 範囲 `[['00bb4d28', '00bb4d2b']]`
  - `FALL_THROUGH` [`00bb4d28`](#insn-00bb4d28) → [`00bb4d2c`](#insn-00bb4d2c)
- ブロック [`00bb4d2c`](#insn-00bb4d2c) 範囲 `[['00bb4d2c', '00bb4d37']]`
  - `FALL_THROUGH` [`00bb4d34`](#insn-00bb4d34) → [`00bb4d38`](#insn-00bb4d38)
- ブロック [`00bb4d38`](#insn-00bb4d38) 範囲 `[['00bb4d38', '00bb4d43']]`
  - `FALL_THROUGH` [`00bb4d40`](#insn-00bb4d40) → [`00bb4d44`](#insn-00bb4d44)
- ブロック [`00bb4d44`](#insn-00bb4d44) 範囲 `[['00bb4d44', '00bb4d53']]`
  - `FALL_THROUGH` [`00bb4d50`](#insn-00bb4d50) → [`00bb4d54`](#insn-00bb4d54)
- ブロック [`00bb4d54`](#insn-00bb4d54) 範囲 `[['00bb4d54', '00bb4d67']]`
  - `CONDITIONAL_JUMP` [`00bb4d64`](#insn-00bb4d64) → [`00bb508c`](#insn-00bb508c)
  - `FALL_THROUGH` [`00bb4d64`](#insn-00bb4d64) → [`00bb4d68`](#insn-00bb4d68)
- ブロック [`00bb4d68`](#insn-00bb4d68) 範囲 `[['00bb4d68', '00bb4d73']]`
  - `CONDITIONAL_JUMP` [`00bb4d70`](#insn-00bb4d70) → [`00bb4d8c`](#insn-00bb4d8c)
  - `FALL_THROUGH` [`00bb4d70`](#insn-00bb4d70) → [`00bb4d74`](#insn-00bb4d74)
- ブロック [`00bb4d74`](#insn-00bb4d74) 範囲 `[['00bb4d74', '00bb4d87']]`
  - `CONDITIONAL_JUMP` [`00bb4d84`](#insn-00bb4d84) → [`00bb4dac`](#insn-00bb4dac)
  - `FALL_THROUGH` [`00bb4d84`](#insn-00bb4d84) → [`00bb4d88`](#insn-00bb4d88)
- ブロック [`00bb4d88`](#insn-00bb4d88) 範囲 `[['00bb4d88', '00bb4d8b']]`
  - `UNCONDITIONAL_JUMP` [`00bb4d88`](#insn-00bb4d88) → [`00bb4dbc`](#insn-00bb4dbc)
- ブロック [`00bb4d8c`](#insn-00bb4d8c) 範囲 `[['00bb4d8c', '00bb4dab']]`
  - `FALL_THROUGH` [`00bb4da8`](#insn-00bb4da8) → [`00bb4dac`](#insn-00bb4dac)
- ブロック [`00bb4dac`](#insn-00bb4dac) 範囲 `[['00bb4dac', '00bb4dbb']]`
  - `FALL_THROUGH` [`00bb4db8`](#insn-00bb4db8) → [`00bb4dbc`](#insn-00bb4dbc)
- ブロック [`00bb4dbc`](#insn-00bb4dbc) 範囲 `[['00bb4dbc', '00bb4dc7']]`
  - `FALL_THROUGH` [`00bb4dc4`](#insn-00bb4dc4) → [`00bb4dc8`](#insn-00bb4dc8)
- ブロック [`00bb4dc8`](#insn-00bb4dc8) 範囲 `[['00bb4dc8', '00bb4ddb']]`
  - `FALL_THROUGH` [`00bb4dd8`](#insn-00bb4dd8) → [`00bb4ddc`](#insn-00bb4ddc)
- ブロック [`00bb4ddc`](#insn-00bb4ddc) 範囲 `[['00bb4ddc', '00bb4de3']]`
  - `CONDITIONAL_JUMP` [`00bb4de0`](#insn-00bb4de0) → [`00bb4ef4`](#insn-00bb4ef4)
  - `FALL_THROUGH` [`00bb4de0`](#insn-00bb4de0) → [`00bb4de4`](#insn-00bb4de4)
- ブロック [`00bb4de4`](#insn-00bb4de4) 範囲 `[['00bb4de4', '00bb4deb']]`
  - `FALL_THROUGH` [`00bb4de8`](#insn-00bb4de8) → [`00bb4dec`](#insn-00bb4dec)
- ブロック [`00bb4dec`](#insn-00bb4dec) 範囲 `[['00bb4dec', '00bb4def']]`
  - `CONDITIONAL_JUMP` [`00bb4dec`](#insn-00bb4dec) → [`00bb4ec8`](#insn-00bb4ec8)
  - `FALL_THROUGH` [`00bb4dec`](#insn-00bb4dec) → [`00bb4df0`](#insn-00bb4df0)
- ブロック [`00bb4df0`](#insn-00bb4df0) 範囲 `[['00bb4df0', '00bb4df7']]`
  - `FALL_THROUGH` [`00bb4df4`](#insn-00bb4df4) → [`00bb4df8`](#insn-00bb4df8)
- ブロック [`00bb4df8`](#insn-00bb4df8) 範囲 `[['00bb4df8', '00bb4e07']]`
  - `FALL_THROUGH` [`00bb4e04`](#insn-00bb4e04) → [`00bb4e08`](#insn-00bb4e08)
- ブロック [`00bb4e08`](#insn-00bb4e08) 範囲 `[['00bb4e08', '00bb4e0b']]`
  - `UNCONDITIONAL_JUMP` [`00bb4e08`](#insn-00bb4e08) → [`00bb4e18`](#insn-00bb4e18)
- ブロック [`00bb4e0c`](#insn-00bb4e0c) 範囲 `[['00bb4e0c', '00bb4e17']]`
  - `CONDITIONAL_JUMP` [`00bb4e14`](#insn-00bb4e14) → [`00bb4ec0`](#insn-00bb4ec0)
  - `FALL_THROUGH` [`00bb4e14`](#insn-00bb4e14) → [`00bb4e18`](#insn-00bb4e18)
- ブロック [`00bb4e18`](#insn-00bb4e18) 範囲 `[['00bb4e18', '00bb4e27']]`
  - `CONDITIONAL_JUMP` [`00bb4e24`](#insn-00bb4e24) → [`00bb4e64`](#insn-00bb4e64)
  - `FALL_THROUGH` [`00bb4e24`](#insn-00bb4e24) → [`00bb4e28`](#insn-00bb4e28)
- ブロック [`00bb4e28`](#insn-00bb4e28) 範囲 `[['00bb4e28', '00bb4e2f']]`
  - `CONDITIONAL_JUMP` [`00bb4e2c`](#insn-00bb4e2c) → [`00bb4e70`](#insn-00bb4e70)
  - `FALL_THROUGH` [`00bb4e2c`](#insn-00bb4e2c) → [`00bb4e30`](#insn-00bb4e30)
- ブロック [`00bb4e30`](#insn-00bb4e30) 範囲 `[['00bb4e30', '00bb4e37']]`
  - `CONDITIONAL_JUMP` [`00bb4e34`](#insn-00bb4e34) → [`00bb4e7c`](#insn-00bb4e7c)
  - `FALL_THROUGH` [`00bb4e34`](#insn-00bb4e34) → [`00bb4e38`](#insn-00bb4e38)
- ブロック [`00bb4e38`](#insn-00bb4e38) 範囲 `[['00bb4e38', '00bb4e3f']]`
  - `CONDITIONAL_JUMP` [`00bb4e3c`](#insn-00bb4e3c) → [`00bb4e88`](#insn-00bb4e88)
  - `FALL_THROUGH` [`00bb4e3c`](#insn-00bb4e3c) → [`00bb4e40`](#insn-00bb4e40)
- ブロック [`00bb4e40`](#insn-00bb4e40) 範囲 `[['00bb4e40', '00bb4e47']]`
  - `CONDITIONAL_JUMP` [`00bb4e44`](#insn-00bb4e44) → [`00bb4e94`](#insn-00bb4e94)
  - `FALL_THROUGH` [`00bb4e44`](#insn-00bb4e44) → [`00bb4e48`](#insn-00bb4e48)
- ブロック [`00bb4e48`](#insn-00bb4e48) 範囲 `[['00bb4e48', '00bb4e4f']]`
  - `CONDITIONAL_JUMP` [`00bb4e4c`](#insn-00bb4e4c) → [`00bb4ea0`](#insn-00bb4ea0)
  - `FALL_THROUGH` [`00bb4e4c`](#insn-00bb4e4c) → [`00bb4e50`](#insn-00bb4e50)
- ブロック [`00bb4e50`](#insn-00bb4e50) 範囲 `[['00bb4e50', '00bb4e57']]`
  - `CONDITIONAL_JUMP` [`00bb4e54`](#insn-00bb4e54) → [`00bb4eac`](#insn-00bb4eac)
  - `FALL_THROUGH` [`00bb4e54`](#insn-00bb4e54) → [`00bb4e58`](#insn-00bb4e58)
- ブロック [`00bb4e58`](#insn-00bb4e58) 範囲 `[['00bb4e58', '00bb4e5f']]`
  - `CONDITIONAL_JUMP` [`00bb4e5c`](#insn-00bb4e5c) → [`00bb4e0c`](#insn-00bb4e0c)
  - `FALL_THROUGH` [`00bb4e5c`](#insn-00bb4e5c) → [`00bb4e60`](#insn-00bb4e60)
- ブロック [`00bb4e60`](#insn-00bb4e60) 範囲 `[['00bb4e60', '00bb4e63']]`
  - `UNCONDITIONAL_JUMP` [`00bb4e60`](#insn-00bb4e60) → [`00bb4eb8`](#insn-00bb4eb8)
- ブロック [`00bb4e64`](#insn-00bb4e64) 範囲 `[['00bb4e64', '00bb4e6f']]`
  - `CONDITIONAL_JUMP` [`00bb4e6c`](#insn-00bb4e6c) → [`00bb4e30`](#insn-00bb4e30)
  - `FALL_THROUGH` [`00bb4e6c`](#insn-00bb4e6c) → [`00bb4e70`](#insn-00bb4e70)
- ブロック [`00bb4e70`](#insn-00bb4e70) 範囲 `[['00bb4e70', '00bb4e73']]`
  - `FALL_THROUGH` [`00bb4e70`](#insn-00bb4e70) → [`00bb4e74`](#insn-00bb4e74)
- ブロック [`00bb4e74`](#insn-00bb4e74) 範囲 `[['00bb4e74', '00bb4e7b']]`
  - `CONDITIONAL_JUMP` [`00bb4e78`](#insn-00bb4e78) → [`00bb4e38`](#insn-00bb4e38)
  - `FALL_THROUGH` [`00bb4e78`](#insn-00bb4e78) → [`00bb4e7c`](#insn-00bb4e7c)
- ブロック [`00bb4e7c`](#insn-00bb4e7c) 範囲 `[['00bb4e7c', '00bb4e87']]`
  - `CONDITIONAL_JUMP` [`00bb4e84`](#insn-00bb4e84) → [`00bb4e40`](#insn-00bb4e40)
  - `FALL_THROUGH` [`00bb4e84`](#insn-00bb4e84) → [`00bb4e88`](#insn-00bb4e88)
- ブロック [`00bb4e88`](#insn-00bb4e88) 範囲 `[['00bb4e88', '00bb4e93']]`
  - `CONDITIONAL_JUMP` [`00bb4e90`](#insn-00bb4e90) → [`00bb4e48`](#insn-00bb4e48)
  - `FALL_THROUGH` [`00bb4e90`](#insn-00bb4e90) → [`00bb4e94`](#insn-00bb4e94)
- ブロック [`00bb4e94`](#insn-00bb4e94) 範囲 `[['00bb4e94', '00bb4e9f']]`
  - `CONDITIONAL_JUMP` [`00bb4e9c`](#insn-00bb4e9c) → [`00bb4e50`](#insn-00bb4e50)
  - `FALL_THROUGH` [`00bb4e9c`](#insn-00bb4e9c) → [`00bb4ea0`](#insn-00bb4ea0)
- ブロック [`00bb4ea0`](#insn-00bb4ea0) 範囲 `[['00bb4ea0', '00bb4eab']]`
  - `CONDITIONAL_JUMP` [`00bb4ea8`](#insn-00bb4ea8) → [`00bb4e58`](#insn-00bb4e58)
  - `FALL_THROUGH` [`00bb4ea8`](#insn-00bb4ea8) → [`00bb4eac`](#insn-00bb4eac)
- ブロック [`00bb4eac`](#insn-00bb4eac) 範囲 `[['00bb4eac', '00bb4eb7']]`
  - `CONDITIONAL_JUMP` [`00bb4eb4`](#insn-00bb4eb4) → [`00bb4e0c`](#insn-00bb4e0c)
  - `FALL_THROUGH` [`00bb4eb4`](#insn-00bb4eb4) → [`00bb4eb8`](#insn-00bb4eb8)
- ブロック [`00bb4eb8`](#insn-00bb4eb8) 範囲 `[['00bb4eb8', '00bb4ebf']]`
  - `UNCONDITIONAL_JUMP` [`00bb4ebc`](#insn-00bb4ebc) → [`00bb4e0c`](#insn-00bb4e0c)
- ブロック [`00bb4ec0`](#insn-00bb4ec0) 範囲 `[['00bb4ec0', '00bb4ec7']]`
  - `CONDITIONAL_JUMP` [`00bb4ec4`](#insn-00bb4ec4) → [`00bb4ef4`](#insn-00bb4ef4)
  - `FALL_THROUGH` [`00bb4ec4`](#insn-00bb4ec4) → [`00bb4ec8`](#insn-00bb4ec8)
- ブロック [`00bb4ec8`](#insn-00bb4ec8) 範囲 `[['00bb4ec8', '00bb4ed3']]`
  - `UNCONDITIONAL_JUMP` [`00bb4ed0`](#insn-00bb4ed0) → [`00bb4ee0`](#insn-00bb4ee0)
- ブロック [`00bb4ed4`](#insn-00bb4ed4) 範囲 `[['00bb4ed4', '00bb4edf']]`
  - `CONDITIONAL_JUMP` [`00bb4edc`](#insn-00bb4edc) → [`00bb4ef4`](#insn-00bb4ef4)
  - `FALL_THROUGH` [`00bb4edc`](#insn-00bb4edc) → [`00bb4ee0`](#insn-00bb4ee0)
- ブロック [`00bb4ee0`](#insn-00bb4ee0) 範囲 `[['00bb4ee0', '00bb4eeb']]`
  - `CONDITIONAL_JUMP` [`00bb4ee8`](#insn-00bb4ee8) → [`00bb4ed4`](#insn-00bb4ed4)
  - `FALL_THROUGH` [`00bb4ee8`](#insn-00bb4ee8) → [`00bb4eec`](#insn-00bb4eec)
- ブロック [`00bb4eec`](#insn-00bb4eec) 範囲 `[['00bb4eec', '00bb4ef3']]`
  - `UNCONDITIONAL_JUMP` [`00bb4ef0`](#insn-00bb4ef0) → [`00bb4ed4`](#insn-00bb4ed4)
- ブロック [`00bb4ef4`](#insn-00bb4ef4) 範囲 `[['00bb4ef4', '00bb4efb']]`
  - `CONDITIONAL_JUMP` [`00bb4ef8`](#insn-00bb4ef8) → [`00bb4f04`](#insn-00bb4f04)
  - `FALL_THROUGH` [`00bb4ef8`](#insn-00bb4ef8) → [`00bb4efc`](#insn-00bb4efc)
- ブロック [`00bb4efc`](#insn-00bb4efc) 範囲 `[['00bb4efc', '00bb4f03']]`
  - `FALL_THROUGH` [`00bb4f00`](#insn-00bb4f00) → [`00bb4f04`](#insn-00bb4f04)
- ブロック [`00bb4f04`](#insn-00bb4f04) 範囲 `[['00bb4f04', '00bb4f1b']]`
  - `CONDITIONAL_JUMP` [`00bb4f18`](#insn-00bb4f18) → [`00bb4fa4`](#insn-00bb4fa4)
  - `FALL_THROUGH` [`00bb4f18`](#insn-00bb4f18) → [`00bb4f1c`](#insn-00bb4f1c)
- ブロック [`00bb4f1c`](#insn-00bb4f1c) 範囲 `[['00bb4f1c', '00bb4f33']]`
  - `FALL_THROUGH` [`00bb4f30`](#insn-00bb4f30) → [`00bb4f34`](#insn-00bb4f34)
- ブロック [`00bb4f34`](#insn-00bb4f34) 範囲 `[['00bb4f34', '00bb4f3b']]`
  - `CONDITIONAL_JUMP` [`00bb4f38`](#insn-00bb4f38) → [`00bb4f60`](#insn-00bb4f60)
  - `FALL_THROUGH` [`00bb4f38`](#insn-00bb4f38) → [`00bb4f3c`](#insn-00bb4f3c)
- ブロック [`00bb4f3c`](#insn-00bb4f3c) 範囲 `[['00bb4f3c', '00bb4f43']]`
  - `CONDITIONAL_JUMP` [`00bb4f40`](#insn-00bb4f40) → [`00bb4f60`](#insn-00bb4f60)
  - `FALL_THROUGH` [`00bb4f40`](#insn-00bb4f40) → [`00bb4f44`](#insn-00bb4f44)
- ブロック [`00bb4f44`](#insn-00bb4f44) 範囲 `[['00bb4f44', '00bb4f5f']]`
  - `CONDITIONAL_JUMP` [`00bb4f5c`](#insn-00bb4f5c) → [`00bb4f34`](#insn-00bb4f34)
  - `FALL_THROUGH` [`00bb4f5c`](#insn-00bb4f5c) → [`00bb4f60`](#insn-00bb4f60)
- ブロック [`00bb4f60`](#insn-00bb4f60) 範囲 `[['00bb4f60', '00bb4f67']]`
  - `CONDITIONAL_JUMP` [`00bb4f64`](#insn-00bb4f64) → [`00bb4fa8`](#insn-00bb4fa8)
  - `FALL_THROUGH` [`00bb4f64`](#insn-00bb4f64) → [`00bb4f68`](#insn-00bb4f68)
- ブロック [`00bb4f68`](#insn-00bb4f68) 範囲 `[['00bb4f68', '00bb4f6f']]`
  - `FALL_THROUGH` [`00bb4f6c`](#insn-00bb4f6c) → [`00bb4f70`](#insn-00bb4f70)
- ブロック [`00bb4f70`](#insn-00bb4f70) 範囲 `[['00bb4f70', '00bb4f87']]`
  - `CONDITIONAL_JUMP` [`00bb4f84`](#insn-00bb4f84) → [`00bb4f70`](#insn-00bb4f70)
  - `FALL_THROUGH` [`00bb4f84`](#insn-00bb4f84) → [`00bb4f88`](#insn-00bb4f88)
- ブロック [`00bb4f88`](#insn-00bb4f88) 範囲 `[['00bb4f88', '00bb4f9f']]`
  - `CONDITIONAL_JUMP` [`00bb4f9c`](#insn-00bb4f9c) → [`00bb4fbc`](#insn-00bb4fbc)
  - `FALL_THROUGH` [`00bb4f9c`](#insn-00bb4f9c) → [`00bb4fa0`](#insn-00bb4fa0)
- ブロック [`00bb4fa0`](#insn-00bb4fa0) 範囲 `[['00bb4fa0', '00bb4fa3']]`
  - `UNCONDITIONAL_JUMP` [`00bb4fa0`](#insn-00bb4fa0) → [`00bb4fdc`](#insn-00bb4fdc)
- ブロック [`00bb4fa4`](#insn-00bb4fa4) 範囲 `[['00bb4fa4', '00bb4fa7']]`
  - `FALL_THROUGH` [`00bb4fa4`](#insn-00bb4fa4) → [`00bb4fa8`](#insn-00bb4fa8)
- ブロック [`00bb4fa8`](#insn-00bb4fa8) 範囲 `[['00bb4fa8', '00bb4fbb']]`
  - `FALL_THROUGH` [`00bb4fb8`](#insn-00bb4fb8) → [`00bb4fbc`](#insn-00bb4fbc)
- ブロック [`00bb4fbc`](#insn-00bb4fbc) 範囲 `[['00bb4fbc', '00bb4fc3']]`
  - `FALL_THROUGH` [`00bb4fc0`](#insn-00bb4fc0) → [`00bb4fc4`](#insn-00bb4fc4)
- ブロック [`00bb4fc4`](#insn-00bb4fc4) 範囲 `[['00bb4fc4', '00bb4fdb']]`
  - `CONDITIONAL_JUMP` [`00bb4fd8`](#insn-00bb4fd8) → [`00bb4fc4`](#insn-00bb4fc4)
  - `FALL_THROUGH` [`00bb4fd8`](#insn-00bb4fd8) → [`00bb4fdc`](#insn-00bb4fdc)
- ブロック [`00bb4fdc`](#insn-00bb4fdc) 範囲 `[['00bb4fdc', '00bb5023']]`
  - `CONDITIONAL_JUMP` [`00bb5020`](#insn-00bb5020) → [`00bb5068`](#insn-00bb5068)
  - `FALL_THROUGH` [`00bb5020`](#insn-00bb5020) → [`00bb5024`](#insn-00bb5024)
- ブロック [`00bb5024`](#insn-00bb5024) 範囲 `[['00bb5024', '00bb502b']]`
  - `CONDITIONAL_JUMP` [`00bb5028`](#insn-00bb5028) → [`00bb5078`](#insn-00bb5078)
  - `FALL_THROUGH` [`00bb5028`](#insn-00bb5028) → [`00bb502c`](#insn-00bb502c)
- ブロック [`00bb502c`](#insn-00bb502c) 範囲 `[['00bb502c', '00bb5033']]`
  - `CONDITIONAL_JUMP` [`00bb5030`](#insn-00bb5030) → [`00bb503c`](#insn-00bb503c)
  - `FALL_THROUGH` [`00bb5030`](#insn-00bb5030) → [`00bb5034`](#insn-00bb5034)
- ブロック [`00bb5034`](#insn-00bb5034) 範囲 `[['00bb5034', '00bb503b']]`
  - `FALL_THROUGH` [`00bb5038`](#insn-00bb5038) → [`00bb503c`](#insn-00bb503c)
- ブロック [`00bb503c`](#insn-00bb503c) 範囲 `[['00bb503c', '00bb504b']]`
  - `CONDITIONAL_JUMP` [`00bb5048`](#insn-00bb5048) → [`00bb5090`](#insn-00bb5090)
  - `FALL_THROUGH` [`00bb5048`](#insn-00bb5048) → [`00bb504c`](#insn-00bb504c)
- ブロック [`00bb504c`](#insn-00bb504c) 範囲 `[['00bb504c', '00bb5067']]`
- ブロック [`00bb5068`](#insn-00bb5068) 範囲 `[['00bb5068', '00bb5077']]`
  - `CONDITIONAL_JUMP` [`00bb5074`](#insn-00bb5074) → [`00bb502c`](#insn-00bb502c)
  - `FALL_THROUGH` [`00bb5074`](#insn-00bb5074) → [`00bb5078`](#insn-00bb5078)
- ブロック [`00bb5078`](#insn-00bb5078) 範囲 `[['00bb5078', '00bb5087']]`
  - `CONDITIONAL_JUMP` [`00bb5084`](#insn-00bb5084) → [`00bb5034`](#insn-00bb5034)
  - `FALL_THROUGH` [`00bb5084`](#insn-00bb5084) → [`00bb5088`](#insn-00bb5088)
- ブロック [`00bb5088`](#insn-00bb5088) 範囲 `[['00bb5088', '00bb508b']]`
  - `UNCONDITIONAL_JUMP` [`00bb5088`](#insn-00bb5088) → [`00bb503c`](#insn-00bb503c)
- ブロック [`00bb508c`](#insn-00bb508c) 範囲 `[['00bb508c', '00bb508f']]`
- ブロック [`00bb5090`](#insn-00bb5090) 範囲 `[['00bb5090', '00bb5093']]`

## 命令位置別の参照

- [`00bb4af0`](#insn-00bb4af0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4af4`](#insn-00bb4af4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4af8`](#insn-00bb4af8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4afc`](#insn-00bb4afc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b00`](#insn-00bb4b00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b1c`](#insn-00bb4b1c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b24`](#insn-00bb4b24) → [`00c5da50`](../00c5d/00c5da50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5da50` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b28`](#insn-00bb4b28) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b2c`](#insn-00bb4b2c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b34`](#insn-00bb4b34) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b44`](#insn-00bb4b44) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b48`](#insn-00bb4b48) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b50`](#insn-00bb4b50) → [`00bb508c`](#insn-00bb508c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b5c`](#insn-00bb4b5c) → [`00bb4b78`](#insn-00bb4b78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b6c`](#insn-00bb4b6c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b70`](#insn-00bb4b70) → [`00bb4b98`](#insn-00bb4b98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b74`](#insn-00bb4b74) → [`00bb4ba8`](#insn-00bb4ba8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b84`](#insn-00bb4b84) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b90`](#insn-00bb4b90) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4b94`](#insn-00bb4b94) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ba4`](#insn-00bb4ba4) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bb4bac`](#insn-00bb4bac) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4bb0`](#insn-00bb4bb0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4bcc`](#insn-00bb4bcc) → [`00bb4ce0`](#insn-00bb4ce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4bd8`](#insn-00bb4bd8) → [`00bb4cb4`](#insn-00bb4cb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4bf4`](#insn-00bb4bf4) → [`00bb4c04`](#insn-00bb4c04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c00`](#insn-00bb4c00) → [`00bb4cac`](#insn-00bb4cac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c10`](#insn-00bb4c10) → [`00bb4c50`](#insn-00bb4c50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c18`](#insn-00bb4c18) → [`00bb4c5c`](#insn-00bb4c5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c20`](#insn-00bb4c20) → [`00bb4c68`](#insn-00bb4c68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c28`](#insn-00bb4c28) → [`00bb4c74`](#insn-00bb4c74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c30`](#insn-00bb4c30) → [`00bb4c80`](#insn-00bb4c80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c38`](#insn-00bb4c38) → [`00bb4c8c`](#insn-00bb4c8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c40`](#insn-00bb4c40) → [`00bb4c98`](#insn-00bb4c98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c48`](#insn-00bb4c48) → [`00bb4bf8`](#insn-00bb4bf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c4c`](#insn-00bb4c4c) → [`00bb4ca4`](#insn-00bb4ca4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c58`](#insn-00bb4c58) → [`00bb4c1c`](#insn-00bb4c1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c64`](#insn-00bb4c64) → [`00bb4c24`](#insn-00bb4c24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c70`](#insn-00bb4c70) → [`00bb4c2c`](#insn-00bb4c2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c7c`](#insn-00bb4c7c) → [`00bb4c34`](#insn-00bb4c34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c88`](#insn-00bb4c88) → [`00bb4c3c`](#insn-00bb4c3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4c94`](#insn-00bb4c94) → [`00bb4c44`](#insn-00bb4c44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ca0`](#insn-00bb4ca0) → [`00bb4bf8`](#insn-00bb4bf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ca8`](#insn-00bb4ca8) → [`00bb4bf8`](#insn-00bb4bf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cb0`](#insn-00bb4cb0) → [`00bb4ce0`](#insn-00bb4ce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cbc`](#insn-00bb4cbc) → [`00bb4ccc`](#insn-00bb4ccc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cc8`](#insn-00bb4cc8) → [`00bb4ce0`](#insn-00bb4ce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cd4`](#insn-00bb4cd4) → [`00bb4cc0`](#insn-00bb4cc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cdc`](#insn-00bb4cdc) → [`00bb4cc0`](#insn-00bb4cc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ce0`](#insn-00bb4ce0) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ce4`](#insn-00bb4ce4) → [`00bb4cf0`](#insn-00bb4cf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ce8`](#insn-00bb4ce8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cec`](#insn-00bb4cec) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cf0`](#insn-00bb4cf0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4cf4`](#insn-00bb4cf4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d14`](#insn-00bb4d14) → [`00bb4d2c`](#insn-00bb4d2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d1c`](#insn-00bb4d1c) → `002a5336`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d28`](#insn-00bb4d28) → [`00c592b0`](../00c59/00c592b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592b0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d38`](#insn-00bb4d38) → [`00c5da50`](../00c5d/00c5da50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5da50` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d3c`](#insn-00bb4d3c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d40`](#insn-00bb4d40) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d48`](#insn-00bb4d48) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d58`](#insn-00bb4d58) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d5c`](#insn-00bb4d5c) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d64`](#insn-00bb4d64) → [`00bb508c`](#insn-00bb508c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d70`](#insn-00bb4d70) → [`00bb4d8c`](#insn-00bb4d8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d80`](#insn-00bb4d80) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d84`](#insn-00bb4d84) → [`00bb4dac`](#insn-00bb4dac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d88`](#insn-00bb4d88) → [`00bb4dbc`](#insn-00bb4dbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4d98`](#insn-00bb4d98) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4da4`](#insn-00bb4da4) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4da8`](#insn-00bb4da8) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4db8`](#insn-00bb4db8) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bb4dc0`](#insn-00bb4dc0) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4dc4`](#insn-00bb4dc4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4de0`](#insn-00bb4de0) → [`00bb4ef4`](#insn-00bb4ef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4dec`](#insn-00bb4dec) → [`00bb4ec8`](#insn-00bb4ec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e08`](#insn-00bb4e08) → [`00bb4e18`](#insn-00bb4e18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e14`](#insn-00bb4e14) → [`00bb4ec0`](#insn-00bb4ec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e24`](#insn-00bb4e24) → [`00bb4e64`](#insn-00bb4e64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e2c`](#insn-00bb4e2c) → [`00bb4e70`](#insn-00bb4e70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e34`](#insn-00bb4e34) → [`00bb4e7c`](#insn-00bb4e7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e3c`](#insn-00bb4e3c) → [`00bb4e88`](#insn-00bb4e88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e44`](#insn-00bb4e44) → [`00bb4e94`](#insn-00bb4e94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e4c`](#insn-00bb4e4c) → [`00bb4ea0`](#insn-00bb4ea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e54`](#insn-00bb4e54) → [`00bb4eac`](#insn-00bb4eac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e5c`](#insn-00bb4e5c) → [`00bb4e0c`](#insn-00bb4e0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e60`](#insn-00bb4e60) → [`00bb4eb8`](#insn-00bb4eb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e6c`](#insn-00bb4e6c) → [`00bb4e30`](#insn-00bb4e30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e78`](#insn-00bb4e78) → [`00bb4e38`](#insn-00bb4e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e84`](#insn-00bb4e84) → [`00bb4e40`](#insn-00bb4e40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e90`](#insn-00bb4e90) → [`00bb4e48`](#insn-00bb4e48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4e9c`](#insn-00bb4e9c) → [`00bb4e50`](#insn-00bb4e50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ea8`](#insn-00bb4ea8) → [`00bb4e58`](#insn-00bb4e58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4eb4`](#insn-00bb4eb4) → [`00bb4e0c`](#insn-00bb4e0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ebc`](#insn-00bb4ebc) → [`00bb4e0c`](#insn-00bb4e0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ec4`](#insn-00bb4ec4) → [`00bb4ef4`](#insn-00bb4ef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ed0`](#insn-00bb4ed0) → [`00bb4ee0`](#insn-00bb4ee0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4edc`](#insn-00bb4edc) → [`00bb4ef4`](#insn-00bb4ef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ee8`](#insn-00bb4ee8) → [`00bb4ed4`](#insn-00bb4ed4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ef0`](#insn-00bb4ef0) → [`00bb4ed4`](#insn-00bb4ed4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ef4`](#insn-00bb4ef4) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ef8`](#insn-00bb4ef8) → [`00bb4f04`](#insn-00bb4f04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4efc`](#insn-00bb4efc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f00`](#insn-00bb4f00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f04`](#insn-00bb4f04) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f08`](#insn-00bb4f08) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f18`](#insn-00bb4f18) → [`00bb4fa4`](#insn-00bb4fa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f1c`](#insn-00bb4f1c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f20`](#insn-00bb4f20) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f38`](#insn-00bb4f38) → [`00bb4f60`](#insn-00bb4f60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f40`](#insn-00bb4f40) → [`00bb4f60`](#insn-00bb4f60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f5c`](#insn-00bb4f5c) → [`00bb4f34`](#insn-00bb4f34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f64`](#insn-00bb4f64) → [`00bb4fa8`](#insn-00bb4fa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f84`](#insn-00bb4f84) → [`00bb4f70`](#insn-00bb4f70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f8c`](#insn-00bb4f8c) → `002bfa7e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f98`](#insn-00bb4f98) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4f9c`](#insn-00bb4f9c) → [`00bb4fbc`](#insn-00bb4fbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fa0`](#insn-00bb4fa0) → [`00bb4fdc`](#insn-00bb4fdc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fac`](#insn-00bb4fac) → `002bfa7e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fb4`](#insn-00bb4fb4) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fcc`](#insn-00bb4fcc) → `002b8ba4`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fd0`](#insn-00bb4fd0) → [`00c592b0`](../00c59/00c592b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592b0` · 推定シンボル `None` · 推定型 `None`
- [`00bb4fd8`](#insn-00bb4fd8) → [`00bb4fc4`](#insn-00bb4fc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ff4`](#insn-00bb4ff4) → [`00c5cb20`](../00c5c/00c5cb20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb20` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ff8`](#insn-00bb4ff8) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb4ffc`](#insn-00bb4ffc) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5018`](#insn-00bb5018) → [`00c592b0`](../00c59/00c592b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c592b0` · 推定シンボル `None` · 推定型 `None`
- [`00bb501c`](#insn-00bb501c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5020`](#insn-00bb5020) → [`00bb5068`](#insn-00bb5068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5024`](#insn-00bb5024) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5028`](#insn-00bb5028) → [`00bb5078`](#insn-00bb5078) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb502c`](#insn-00bb502c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5030`](#insn-00bb5030) → [`00bb503c`](#insn-00bb503c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5034`](#insn-00bb5034) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5038`](#insn-00bb5038) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb5040`](#insn-00bb5040) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5048`](#insn-00bb5048) → [`00bb5090`](#insn-00bb5090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb504c`](#insn-00bb504c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5050`](#insn-00bb5050) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5054`](#insn-00bb5054) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5058`](#insn-00bb5058) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb505c`](#insn-00bb505c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5068`](#insn-00bb5068) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb506c`](#insn-00bb506c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb5070`](#insn-00bb5070) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5074`](#insn-00bb5074) → [`00bb502c`](#insn-00bb502c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5078`](#insn-00bb5078) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb507c`](#insn-00bb507c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb5080`](#insn-00bb5080) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5084`](#insn-00bb5084) → [`00bb5034`](#insn-00bb5034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb5088`](#insn-00bb5088) → [`00bb503c`](#insn-00bb503c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb508c`](#insn-00bb508c) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00bb5090`](#insn-00bb5090) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb4af0`](#insn-00bb4af0)

~~~json
{
  "source": "00bb4af0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4af4`](#insn-00bb4af4)

~~~json
{
  "source": "00bb4af4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4af8`](#insn-00bb4af8)

~~~json
{
  "source": "00bb4af8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4afc`](#insn-00bb4afc)

~~~json
{
  "source": "00bb4afc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b00`](#insn-00bb4b00)

~~~json
{
  "source": "00bb4b00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b1c`](#insn-00bb4b1c)

~~~json
{
  "source": "00bb4b1c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b24`](#insn-00bb4b24)

~~~json
{
  "source": "00bb4b24",
  "target": "00c5da50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4b28`](#insn-00bb4b28)

~~~json
{
  "source": "00bb4b28",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b2c`](#insn-00bb4b2c)

~~~json
{
  "source": "00bb4b2c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b34`](#insn-00bb4b34)

~~~json
{
  "source": "00bb4b34",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b44`](#insn-00bb4b44)

~~~json
{
  "source": "00bb4b44",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b48`](#insn-00bb4b48)

~~~json
{
  "source": "00bb4b48",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4b50`](#insn-00bb4b50)

~~~json
{
  "source": "00bb4b50",
  "target": "00bb508c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b5c`](#insn-00bb4b5c)

~~~json
{
  "source": "00bb4b5c",
  "target": "00bb4b78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b6c`](#insn-00bb4b6c)

~~~json
{
  "source": "00bb4b6c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b70`](#insn-00bb4b70)

~~~json
{
  "source": "00bb4b70",
  "target": "00bb4b98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b74`](#insn-00bb4b74)

~~~json
{
  "source": "00bb4b74",
  "target": "00bb4ba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b84`](#insn-00bb4b84)

~~~json
{
  "source": "00bb4b84",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4b90`](#insn-00bb4b90)

~~~json
{
  "source": "00bb4b90",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4b94`](#insn-00bb4b94)

~~~json
{
  "source": "00bb4b94",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ba4`](#insn-00bb4ba4)

~~~json
{
  "source": "00bb4ba4",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4bac`](#insn-00bb4bac)

~~~json
{
  "source": "00bb4bac",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4bb0`](#insn-00bb4bb0)

~~~json
{
  "source": "00bb4bb0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4bcc`](#insn-00bb4bcc)

~~~json
{
  "source": "00bb4bcc",
  "target": "00bb4ce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4bd8`](#insn-00bb4bd8)

~~~json
{
  "source": "00bb4bd8",
  "target": "00bb4cb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4bf4`](#insn-00bb4bf4)

~~~json
{
  "source": "00bb4bf4",
  "target": "00bb4c04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c00`](#insn-00bb4c00)

~~~json
{
  "source": "00bb4c00",
  "target": "00bb4cac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c10`](#insn-00bb4c10)

~~~json
{
  "source": "00bb4c10",
  "target": "00bb4c50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c18`](#insn-00bb4c18)

~~~json
{
  "source": "00bb4c18",
  "target": "00bb4c5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c20`](#insn-00bb4c20)

~~~json
{
  "source": "00bb4c20",
  "target": "00bb4c68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c28`](#insn-00bb4c28)

~~~json
{
  "source": "00bb4c28",
  "target": "00bb4c74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c30`](#insn-00bb4c30)

~~~json
{
  "source": "00bb4c30",
  "target": "00bb4c80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c38`](#insn-00bb4c38)

~~~json
{
  "source": "00bb4c38",
  "target": "00bb4c8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c40`](#insn-00bb4c40)

~~~json
{
  "source": "00bb4c40",
  "target": "00bb4c98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c48`](#insn-00bb4c48)

~~~json
{
  "source": "00bb4c48",
  "target": "00bb4bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c4c`](#insn-00bb4c4c)

~~~json
{
  "source": "00bb4c4c",
  "target": "00bb4ca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c58`](#insn-00bb4c58)

~~~json
{
  "source": "00bb4c58",
  "target": "00bb4c1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c64`](#insn-00bb4c64)

~~~json
{
  "source": "00bb4c64",
  "target": "00bb4c24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c70`](#insn-00bb4c70)

~~~json
{
  "source": "00bb4c70",
  "target": "00bb4c2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c7c`](#insn-00bb4c7c)

~~~json
{
  "source": "00bb4c7c",
  "target": "00bb4c34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c88`](#insn-00bb4c88)

~~~json
{
  "source": "00bb4c88",
  "target": "00bb4c3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4c94`](#insn-00bb4c94)

~~~json
{
  "source": "00bb4c94",
  "target": "00bb4c44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ca0`](#insn-00bb4ca0)

~~~json
{
  "source": "00bb4ca0",
  "target": "00bb4bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ca8`](#insn-00bb4ca8)

~~~json
{
  "source": "00bb4ca8",
  "target": "00bb4bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cb0`](#insn-00bb4cb0)

~~~json
{
  "source": "00bb4cb0",
  "target": "00bb4ce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cbc`](#insn-00bb4cbc)

~~~json
{
  "source": "00bb4cbc",
  "target": "00bb4ccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cc8`](#insn-00bb4cc8)

~~~json
{
  "source": "00bb4cc8",
  "target": "00bb4ce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cd4`](#insn-00bb4cd4)

~~~json
{
  "source": "00bb4cd4",
  "target": "00bb4cc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cdc`](#insn-00bb4cdc)

~~~json
{
  "source": "00bb4cdc",
  "target": "00bb4cc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ce0`](#insn-00bb4ce0)

~~~json
{
  "source": "00bb4ce0",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ce4`](#insn-00bb4ce4)

~~~json
{
  "source": "00bb4ce4",
  "target": "00bb4cf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ce8`](#insn-00bb4ce8)

~~~json
{
  "source": "00bb4ce8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cec`](#insn-00bb4cec)

~~~json
{
  "source": "00bb4cec",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4cf0`](#insn-00bb4cf0)

~~~json
{
  "source": "00bb4cf0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4cf4`](#insn-00bb4cf4)

~~~json
{
  "source": "00bb4cf4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d14`](#insn-00bb4d14)

~~~json
{
  "source": "00bb4d14",
  "target": "00bb4d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d1c`](#insn-00bb4d1c)

~~~json
{
  "source": "00bb4d1c",
  "target": "002a5336",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d28`](#insn-00bb4d28)

~~~json
{
  "source": "00bb4d28",
  "target": "00c592b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4d38`](#insn-00bb4d38)

~~~json
{
  "source": "00bb4d38",
  "target": "00c5da50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4d3c`](#insn-00bb4d3c)

~~~json
{
  "source": "00bb4d3c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d40`](#insn-00bb4d40)

~~~json
{
  "source": "00bb4d40",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d48`](#insn-00bb4d48)

~~~json
{
  "source": "00bb4d48",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d58`](#insn-00bb4d58)

~~~json
{
  "source": "00bb4d58",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d5c`](#insn-00bb4d5c)

~~~json
{
  "source": "00bb4d5c",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4d64`](#insn-00bb4d64)

~~~json
{
  "source": "00bb4d64",
  "target": "00bb508c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d70`](#insn-00bb4d70)

~~~json
{
  "source": "00bb4d70",
  "target": "00bb4d8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d80`](#insn-00bb4d80)

~~~json
{
  "source": "00bb4d80",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d84`](#insn-00bb4d84)

~~~json
{
  "source": "00bb4d84",
  "target": "00bb4dac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d88`](#insn-00bb4d88)

~~~json
{
  "source": "00bb4d88",
  "target": "00bb4dbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4d98`](#insn-00bb4d98)

~~~json
{
  "source": "00bb4d98",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4da4`](#insn-00bb4da4)

~~~json
{
  "source": "00bb4da4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4da8`](#insn-00bb4da8)

~~~json
{
  "source": "00bb4da8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4db8`](#insn-00bb4db8)

~~~json
{
  "source": "00bb4db8",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4dc0`](#insn-00bb4dc0)

~~~json
{
  "source": "00bb4dc0",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4dc4`](#insn-00bb4dc4)

~~~json
{
  "source": "00bb4dc4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4de0`](#insn-00bb4de0)

~~~json
{
  "source": "00bb4de0",
  "target": "00bb4ef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4dec`](#insn-00bb4dec)

~~~json
{
  "source": "00bb4dec",
  "target": "00bb4ec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e08`](#insn-00bb4e08)

~~~json
{
  "source": "00bb4e08",
  "target": "00bb4e18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e14`](#insn-00bb4e14)

~~~json
{
  "source": "00bb4e14",
  "target": "00bb4ec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e24`](#insn-00bb4e24)

~~~json
{
  "source": "00bb4e24",
  "target": "00bb4e64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e2c`](#insn-00bb4e2c)

~~~json
{
  "source": "00bb4e2c",
  "target": "00bb4e70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e34`](#insn-00bb4e34)

~~~json
{
  "source": "00bb4e34",
  "target": "00bb4e7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e3c`](#insn-00bb4e3c)

~~~json
{
  "source": "00bb4e3c",
  "target": "00bb4e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e44`](#insn-00bb4e44)

~~~json
{
  "source": "00bb4e44",
  "target": "00bb4e94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e4c`](#insn-00bb4e4c)

~~~json
{
  "source": "00bb4e4c",
  "target": "00bb4ea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e54`](#insn-00bb4e54)

~~~json
{
  "source": "00bb4e54",
  "target": "00bb4eac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e5c`](#insn-00bb4e5c)

~~~json
{
  "source": "00bb4e5c",
  "target": "00bb4e0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e60`](#insn-00bb4e60)

~~~json
{
  "source": "00bb4e60",
  "target": "00bb4eb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e6c`](#insn-00bb4e6c)

~~~json
{
  "source": "00bb4e6c",
  "target": "00bb4e30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e78`](#insn-00bb4e78)

~~~json
{
  "source": "00bb4e78",
  "target": "00bb4e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e84`](#insn-00bb4e84)

~~~json
{
  "source": "00bb4e84",
  "target": "00bb4e40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e90`](#insn-00bb4e90)

~~~json
{
  "source": "00bb4e90",
  "target": "00bb4e48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4e9c`](#insn-00bb4e9c)

~~~json
{
  "source": "00bb4e9c",
  "target": "00bb4e50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ea8`](#insn-00bb4ea8)

~~~json
{
  "source": "00bb4ea8",
  "target": "00bb4e58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4eb4`](#insn-00bb4eb4)

~~~json
{
  "source": "00bb4eb4",
  "target": "00bb4e0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ebc`](#insn-00bb4ebc)

~~~json
{
  "source": "00bb4ebc",
  "target": "00bb4e0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ec4`](#insn-00bb4ec4)

~~~json
{
  "source": "00bb4ec4",
  "target": "00bb4ef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ed0`](#insn-00bb4ed0)

~~~json
{
  "source": "00bb4ed0",
  "target": "00bb4ee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4edc`](#insn-00bb4edc)

~~~json
{
  "source": "00bb4edc",
  "target": "00bb4ef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ee8`](#insn-00bb4ee8)

~~~json
{
  "source": "00bb4ee8",
  "target": "00bb4ed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ef0`](#insn-00bb4ef0)

~~~json
{
  "source": "00bb4ef0",
  "target": "00bb4ed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ef4`](#insn-00bb4ef4)

~~~json
{
  "source": "00bb4ef4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ef8`](#insn-00bb4ef8)

~~~json
{
  "source": "00bb4ef8",
  "target": "00bb4f04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4efc`](#insn-00bb4efc)

~~~json
{
  "source": "00bb4efc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f00`](#insn-00bb4f00)

~~~json
{
  "source": "00bb4f00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4f04`](#insn-00bb4f04)

~~~json
{
  "source": "00bb4f04",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f08`](#insn-00bb4f08)

~~~json
{
  "source": "00bb4f08",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f18`](#insn-00bb4f18)

~~~json
{
  "source": "00bb4f18",
  "target": "00bb4fa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f1c`](#insn-00bb4f1c)

~~~json
{
  "source": "00bb4f1c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f20`](#insn-00bb4f20)

~~~json
{
  "source": "00bb4f20",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f38`](#insn-00bb4f38)

~~~json
{
  "source": "00bb4f38",
  "target": "00bb4f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f40`](#insn-00bb4f40)

~~~json
{
  "source": "00bb4f40",
  "target": "00bb4f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f5c`](#insn-00bb4f5c)

~~~json
{
  "source": "00bb4f5c",
  "target": "00bb4f34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f64`](#insn-00bb4f64)

~~~json
{
  "source": "00bb4f64",
  "target": "00bb4fa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f84`](#insn-00bb4f84)

~~~json
{
  "source": "00bb4f84",
  "target": "00bb4f70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f8c`](#insn-00bb4f8c)

~~~json
{
  "source": "00bb4f8c",
  "target": "002bfa7e",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4f98`](#insn-00bb4f98)

~~~json
{
  "source": "00bb4f98",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4f9c`](#insn-00bb4f9c)

~~~json
{
  "source": "00bb4f9c",
  "target": "00bb4fbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4fa0`](#insn-00bb4fa0)

~~~json
{
  "source": "00bb4fa0",
  "target": "00bb4fdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4fac`](#insn-00bb4fac)

~~~json
{
  "source": "00bb4fac",
  "target": "002bfa7e",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4fb4`](#insn-00bb4fb4)

~~~json
{
  "source": "00bb4fb4",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4fcc`](#insn-00bb4fcc)

~~~json
{
  "source": "00bb4fcc",
  "target": "002b8ba4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4fd0`](#insn-00bb4fd0)

~~~json
{
  "source": "00bb4fd0",
  "target": "00c592b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4fd8`](#insn-00bb4fd8)

~~~json
{
  "source": "00bb4fd8",
  "target": "00bb4fc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ff4`](#insn-00bb4ff4)

~~~json
{
  "source": "00bb4ff4",
  "target": "00c5cb20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb4ff8`](#insn-00bb4ff8)

~~~json
{
  "source": "00bb4ff8",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb4ffc`](#insn-00bb4ffc)

~~~json
{
  "source": "00bb4ffc",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5018`](#insn-00bb5018)

~~~json
{
  "source": "00bb5018",
  "target": "00c592b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb501c`](#insn-00bb501c)

~~~json
{
  "source": "00bb501c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5020`](#insn-00bb5020)

~~~json
{
  "source": "00bb5020",
  "target": "00bb5068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5024`](#insn-00bb5024)

~~~json
{
  "source": "00bb5024",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5028`](#insn-00bb5028)

~~~json
{
  "source": "00bb5028",
  "target": "00bb5078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb502c`](#insn-00bb502c)

~~~json
{
  "source": "00bb502c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5030`](#insn-00bb5030)

~~~json
{
  "source": "00bb5030",
  "target": "00bb503c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5034`](#insn-00bb5034)

~~~json
{
  "source": "00bb5034",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5038`](#insn-00bb5038)

~~~json
{
  "source": "00bb5038",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb5040`](#insn-00bb5040)

~~~json
{
  "source": "00bb5040",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5048`](#insn-00bb5048)

~~~json
{
  "source": "00bb5048",
  "target": "00bb5090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb504c`](#insn-00bb504c)

~~~json
{
  "source": "00bb504c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5050`](#insn-00bb5050)

~~~json
{
  "source": "00bb5050",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5054`](#insn-00bb5054)

~~~json
{
  "source": "00bb5054",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5058`](#insn-00bb5058)

~~~json
{
  "source": "00bb5058",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb505c`](#insn-00bb505c)

~~~json
{
  "source": "00bb505c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5068`](#insn-00bb5068)

~~~json
{
  "source": "00bb5068",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb506c`](#insn-00bb506c)

~~~json
{
  "source": "00bb506c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb5070`](#insn-00bb5070)

~~~json
{
  "source": "00bb5070",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5074`](#insn-00bb5074)

~~~json
{
  "source": "00bb5074",
  "target": "00bb502c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5078`](#insn-00bb5078)

~~~json
{
  "source": "00bb5078",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb507c`](#insn-00bb507c)

~~~json
{
  "source": "00bb507c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb5080`](#insn-00bb5080)

~~~json
{
  "source": "00bb5080",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5084`](#insn-00bb5084)

~~~json
{
  "source": "00bb5084",
  "target": "00bb5034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb5088`](#insn-00bb5088)

~~~json
{
  "source": "00bb5088",
  "target": "00bb503c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb508c`](#insn-00bb508c)

~~~json
{
  "source": "00bb508c",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb5090`](#insn-00bb5090)

~~~json
{
  "source": "00bb5090",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
