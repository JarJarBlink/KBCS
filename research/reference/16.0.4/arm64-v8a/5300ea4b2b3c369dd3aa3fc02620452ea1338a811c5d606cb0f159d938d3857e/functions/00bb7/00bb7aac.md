# 00bb7aac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb7828`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7828.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-99f9369707fd0568230075f232ef228a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb7aac",
  "name": "_ZN8firebase9messaging11SetListenerEPNS0_8ListenerE",
  "size": 424,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d523917202d9175747a97f9089275caa14bdaa64b6c822e4ec7ea6517cd024dc",
  "source_text_sha256": "d523917202d9175747a97f9089275caa14bdaa64b6c822e4ec7ea6517cd024dc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb7aac",
        "00bb7c53"
      ]
    ],
    "bytes_sha256": "3c605a5ff8d09c81ff51eb72b7ff2833cbf0f7efdfa3c715a6bb74987c3f6202",
    "instruction_count": 106,
    "instruction_bytes": 424,
    "body_bytes": 424,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5e5e0](../00c5e/00c5e5e0.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5e620](../00c5e/00c5e620.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3216 bytes

~~~c

undefined8 _ZN8firebase9messaging11SetListenerEPNS0_8ListenerE(long *param_1)

{
  bool bVar1;
  undefined8 uVar2;
  byte *pbVar3;
  
  _ZN8firebase5Mutex7AcquireEv(&DAT_01127548);
  uVar2 = DAT_01127570;
  if ((param_1 != (long *)0x0) && (DAT_01127578 == (byte *)0x0)) {
    DAT_01127578 = (byte *)_Znwm(0x18);
    DAT_01127578[0] = 0;
    DAT_01127578[1] = 0;
    DAT_01127578[2] = 0;
    DAT_01127578[3] = 0;
    DAT_01127578[4] = 0;
    DAT_01127578[5] = 0;
    DAT_01127578[6] = 0;
    DAT_01127578[7] = 0;
    DAT_01127578[8] = 0;
    DAT_01127578[9] = 0;
    DAT_01127578[10] = 0;
    DAT_01127578[0xb] = 0;
    DAT_01127578[0xc] = 0;
    DAT_01127578[0xd] = 0;
    DAT_01127578[0xe] = 0;
    DAT_01127578[0xf] = 0;
    DAT_01127578[0x10] = 0;
    DAT_01127578[0x11] = 0;
    DAT_01127578[0x12] = 0;
    DAT_01127578[0x13] = 0;
    DAT_01127578[0x14] = 0;
    DAT_01127578[0x15] = 0;
    DAT_01127578[0x16] = 0;
    DAT_01127578[0x17] = 0;
  }
  pbVar3 = DAT_01127578;
  if ((param_1 == (long *)0x0) || (DAT_01127580 != (byte *)0x0)) {
    if (param_1 == (long *)0x0) {
      bVar1 = false;
      DAT_01127570 = param_1;
      goto LAB_00bb7bd0;
    }
  }
  else {
    DAT_01127580 = (byte *)_Znwm(0x18);
    DAT_01127580[0] = 0;
    DAT_01127580[1] = 0;
    DAT_01127580[2] = 0;
    DAT_01127580[3] = 0;
    DAT_01127580[4] = 0;
    DAT_01127580[5] = 0;
    DAT_01127580[6] = 0;
    DAT_01127580[7] = 0;
    DAT_01127580[8] = 0;
    DAT_01127580[9] = 0;
    DAT_01127580[10] = 0;
    DAT_01127580[0xb] = 0;
    DAT_01127580[0xc] = 0;
    DAT_01127580[0xd] = 0;
    DAT_01127580[0xe] = 0;
    DAT_01127580[0xf] = 0;
    DAT_01127580[0x10] = 0;
    DAT_01127580[0x11] = 0;
    DAT_01127580[0x12] = 0;
    DAT_01127580[0x13] = 0;
    DAT_01127580[0x14] = 0;
    DAT_01127580[0x15] = 0;
    DAT_01127580[0x16] = 0;
    DAT_01127580[0x17] = 0;
  }
  DAT_01127570 = param_1;
  if ((DAT_01127588 == '\x01') && (pbVar3 != (byte *)0x0)) {
    if ((*pbVar3 & 1) == 0) {
      pbVar3 = pbVar3 + 1;
    }
    else {
      pbVar3 = *(byte **)(pbVar3 + 0x10);
    }
    (**(code **)(*param_1 + 0x18))(param_1,pbVar3);
    DAT_01127588 = '\0';
    if (DAT_01127570 != (long *)0x0) goto LAB_00bb7b88;
  }
  else {
LAB_00bb7b88:
    bVar1 = true;
    if ((DAT_01127589 != '\x01') || (DAT_01127580 == (byte *)0x0)) goto LAB_00bb7bd0;
    if ((*DAT_01127580 & 1) == 0) {
      pbVar3 = DAT_01127580 + 1;
    }
    else {
      pbVar3 = *(byte **)(DAT_01127580 + 0x10);
    }
    (**(code **)(*DAT_01127570 + 0x20))(DAT_01127570,pbVar3);
    DAT_01127589 = '\0';
  }
  bVar1 = true;
LAB_00bb7bd0:
  _ZN8firebase9messaging17NotifyListenerSetEPNS0_8ListenerE(param_1);
  pbVar3 = DAT_01127578;
  if (!bVar1) {
    if (DAT_01127578 != (byte *)0x0) {
      DAT_01127578 = (byte *)0x0;
      if ((*pbVar3 & 1) != 0) {
        _ZdlPv(*(void **)(pbVar3 + 0x10));
      }
      _ZdlPv(pbVar3);
      DAT_01127588 = '\0';
    }
    pbVar3 = DAT_01127580;
    if (DAT_01127580 != (byte *)0x0) {
      DAT_01127580 = (byte *)0x0;
      if ((*pbVar3 & 1) != 0) {
        _ZdlPv(*(void **)(pbVar3 + 0x10));
      }
      _ZdlPv(pbVar3);
      DAT_01127589 = '\0';
    }
  }
  _ZN8firebase5Mutex7ReleaseEv(&DAT_01127548);
  return uVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb7aac"></a> `00bb7aac` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bb7ab0"></a> `00bb7ab0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7ab4"></a> `00bb7ab4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb7ab8"></a> `00bb7ab8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb7abc"></a> `00bb7abc` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb7ac0"></a> `00bb7ac0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bb7ac4"></a> `00bb7ac4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bb7ac8"></a> `00bb7ac8` | `80 2b 00 90` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7acc"></a> `00bb7acc` | `00 20 15 91` | add x0,x0,#0x548 | `FALL_THROUGH`
<a id="insn-00bb7ad0"></a> `00bb7ad0` | `98 90 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7ad4"></a> `00bb7ad4` | `9a 2b 00 90` | adrp x26,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7ad8"></a> `00bb7ad8` | `97 2b 00 90` | adrp x23,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7adc"></a> `00bb7adc` | `53 bb 42 f9` | ldr x19,[x26, #0x570] | `FALL_THROUGH`
<a id="insn-00bb7ae0"></a> `00bb7ae0` | `f5 be 42 f9` | ldr x21,[x23, #0x578] | `FALL_THROUGH`
<a id="insn-00bb7ae4"></a> `00bb7ae4` | `14 01 00 b4` | cbz x20,0x00bb7b04 | `CONDITIONAL_JUMP`
<a id="insn-00bb7ae8"></a> `00bb7ae8` | `f5 00 00 b5` | cbnz x21,0x00bb7b04 | `CONDITIONAL_JUMP`
<a id="insn-00bb7aec"></a> `00bb7aec` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bb7af0"></a> `00bb7af0` | `b4 85 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7af4"></a> `00bb7af4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bb7af8"></a> `00bb7af8` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bb7afc"></a> `00bb7afc` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7b00"></a> `00bb7b00` | `e0 be 02 f9` | str x0,[x23, #0x578] | `FALL_THROUGH`
<a id="insn-00bb7b04"></a> `00bb7b04` | `98 2b 00 90` | adrp x24,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7b08"></a> `00bb7b08` | `99 2b 00 90` | adrp x25,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7b0c"></a> `00bb7b0c` | `96 2b 00 90` | adrp x22,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7b10"></a> `00bb7b10` | `54 01 00 b4` | cbz x20,0x00bb7b38 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b14"></a> `00bb7b14` | `08 c3 42 f9` | ldr x8,[x24, #0x580] | `FALL_THROUGH`
<a id="insn-00bb7b18"></a> `00bb7b18` | `08 01 00 b5` | cbnz x8,0x00bb7b38 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b1c"></a> `00bb7b1c` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bb7b20"></a> `00bb7b20` | `a8 85 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7b24"></a> `00bb7b24` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bb7b28"></a> `00bb7b28` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7b2c"></a> `00bb7b2c` | `00 c3 02 f9` | str x0,[x24, #0x580] | `FALL_THROUGH`
<a id="insn-00bb7b30"></a> `00bb7b30` | `54 bb 02 f9` | str x20,[x26, #0x570] | `FALL_THROUGH`
<a id="insn-00bb7b34"></a> `00bb7b34` | `03 00 00 14` | b 0x00bb7b40 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7b38"></a> `00bb7b38` | `54 bb 02 f9` | str x20,[x26, #0x570] | `FALL_THROUGH`
<a id="insn-00bb7b3c"></a> `00bb7b3c` | `b4 03 00 b4` | cbz x20,0x00bb7bb0 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b40"></a> `00bb7b40` | `28 23 56 39` | ldrb w8,[x25, #0x588] | `FALL_THROUGH`
<a id="insn-00bb7b44"></a> `00bb7b44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7b48"></a> `00bb7b48` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7b4c"></a> `00bb7b4c` | `e1 01 00 54` | b.ne 0x00bb7b88 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b50"></a> `00bb7b50` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7b54"></a> `00bb7b54` | `b5 01 00 b4` | cbz x21,0x00bb7b88 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b58"></a> `00bb7b58` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb7b5c"></a> `00bb7b5c` | `68 00 00 37` | tbnz w8,#0x0,0x00bb7b68 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b60"></a> `00bb7b60` | `a1 06 00 91` | add x1,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7b64"></a> `00bb7b64` | `02 00 00 14` | b 0x00bb7b6c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7b68"></a> `00bb7b68` | `a1 0a 40 f9` | ldr x1,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7b6c"></a> `00bb7b6c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bb7b70"></a> `00bb7b70` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bb7b74"></a> `00bb7b74` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7b78"></a> `00bb7b78` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb7b7c"></a> `00bb7b7c` | `40 bb 42 f9` | ldr x0,[x26, #0x570] | `FALL_THROUGH`
<a id="insn-00bb7b80"></a> `00bb7b80` | `3f 23 16 39` | strb wzr,[x25, #0x588] | `FALL_THROUGH`
<a id="insn-00bb7b84"></a> `00bb7b84` | `40 02 00 b4` | cbz x0,0x00bb7bcc | `CONDITIONAL_JUMP`
<a id="insn-00bb7b88"></a> `00bb7b88` | `c8 26 56 39` | ldrb w8,[x22, #0x589] | `FALL_THROUGH`
<a id="insn-00bb7b8c"></a> `00bb7b8c` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7b90"></a> `00bb7b90` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7b94"></a> `00bb7b94` | `e1 01 00 54` | b.ne 0x00bb7bd0 | `CONDITIONAL_JUMP`
<a id="insn-00bb7b98"></a> `00bb7b98` | `08 c3 42 f9` | ldr x8,[x24, #0x580] | `FALL_THROUGH`
<a id="insn-00bb7b9c"></a> `00bb7b9c` | `a8 01 00 b4` | cbz x8,0x00bb7bd0 | `CONDITIONAL_JUMP`
<a id="insn-00bb7ba0"></a> `00bb7ba0` | `09 01 40 39` | ldrb w9,[x8] | `FALL_THROUGH`
<a id="insn-00bb7ba4"></a> `00bb7ba4` | `a9 00 00 37` | tbnz w9,#0x0,0x00bb7bb8 | `CONDITIONAL_JUMP`
<a id="insn-00bb7ba8"></a> `00bb7ba8` | `01 05 00 91` | add x1,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7bac"></a> `00bb7bac` | `04 00 00 14` | b 0x00bb7bbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7bb0"></a> `00bb7bb0` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bb7bb4"></a> `00bb7bb4` | `07 00 00 14` | b 0x00bb7bd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7bb8"></a> `00bb7bb8` | `01 09 40 f9` | ldr x1,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7bbc"></a> `00bb7bbc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bb7bc0"></a> `00bb7bc0` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bb7bc4"></a> `00bb7bc4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb7bc8"></a> `00bb7bc8` | `df 26 16 39` | strb wzr,[x22, #0x589] | `FALL_THROUGH`
<a id="insn-00bb7bcc"></a> `00bb7bcc` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7bd0"></a> `00bb7bd0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7bd4"></a> `00bb7bd4` | `93 9a 02 94` | bl 0x00c5e620 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7bd8"></a> `00bb7bd8` | `b5 02 00 37` | tbnz w21,#0x0,0x00bb7c2c | `CONDITIONAL_JUMP`
<a id="insn-00bb7bdc"></a> `00bb7bdc` | `f4 be 42 f9` | ldr x20,[x23, #0x578] | `FALL_THROUGH`
<a id="insn-00bb7be0"></a> `00bb7be0` | `34 01 00 b4` | cbz x20,0x00bb7c04 | `CONDITIONAL_JUMP`
<a id="insn-00bb7be4"></a> `00bb7be4` | `ff be 02 f9` | str xzr,[x23, #0x578] | `FALL_THROUGH`
<a id="insn-00bb7be8"></a> `00bb7be8` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bb7bec"></a> `00bb7bec` | `68 00 00 36` | tbz w8,#0x0,0x00bb7bf8 | `CONDITIONAL_JUMP`
<a id="insn-00bb7bf0"></a> `00bb7bf0` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7bf4"></a> `00bb7bf4` | `7b 85 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7bf8"></a> `00bb7bf8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7bfc"></a> `00bb7bfc` | `79 85 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7c00"></a> `00bb7c00` | `3f 23 16 39` | strb wzr,[x25, #0x588] | `FALL_THROUGH`
<a id="insn-00bb7c04"></a> `00bb7c04` | `14 c3 42 f9` | ldr x20,[x24, #0x580] | `FALL_THROUGH`
<a id="insn-00bb7c08"></a> `00bb7c08` | `34 01 00 b4` | cbz x20,0x00bb7c2c | `CONDITIONAL_JUMP`
<a id="insn-00bb7c0c"></a> `00bb7c0c` | `1f c3 02 f9` | str xzr,[x24, #0x580] | `FALL_THROUGH`
<a id="insn-00bb7c10"></a> `00bb7c10` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bb7c14"></a> `00bb7c14` | `68 00 00 36` | tbz w8,#0x0,0x00bb7c20 | `CONDITIONAL_JUMP`
<a id="insn-00bb7c18"></a> `00bb7c18` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7c1c"></a> `00bb7c1c` | `71 85 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7c20"></a> `00bb7c20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb7c24"></a> `00bb7c24` | `6f 85 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7c28"></a> `00bb7c28` | `df 26 16 39` | strb wzr,[x22, #0x589] | `FALL_THROUGH`
<a id="insn-00bb7c2c"></a> `00bb7c2c` | `80 2b 00 90` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7c30"></a> `00bb7c30` | `00 20 15 91` | add x0,x0,#0x548 | `FALL_THROUGH`
<a id="insn-00bb7c34"></a> `00bb7c34` | `43 90 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7c38"></a> `00bb7c38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb7c3c"></a> `00bb7c3c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb7c40"></a> `00bb7c40` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb7c44"></a> `00bb7c44` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb7c48"></a> `00bb7c48` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7c4c"></a> `00bb7c4c` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bb7c50"></a> `00bb7c50` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb7aac`](#insn-00bb7aac) 範囲 `[['00bb7aac', '00bb7ae7']]`
  - `CONDITIONAL_JUMP` [`00bb7ae4`](#insn-00bb7ae4) → [`00bb7b04`](#insn-00bb7b04)
  - `FALL_THROUGH` [`00bb7ae4`](#insn-00bb7ae4) → [`00bb7ae8`](#insn-00bb7ae8)
- ブロック [`00bb7ae8`](#insn-00bb7ae8) 範囲 `[['00bb7ae8', '00bb7aeb']]`
  - `CONDITIONAL_JUMP` [`00bb7ae8`](#insn-00bb7ae8) → [`00bb7b04`](#insn-00bb7b04)
  - `FALL_THROUGH` [`00bb7ae8`](#insn-00bb7ae8) → [`00bb7aec`](#insn-00bb7aec)
- ブロック [`00bb7aec`](#insn-00bb7aec) 範囲 `[['00bb7aec', '00bb7b03']]`
  - `FALL_THROUGH` [`00bb7b00`](#insn-00bb7b00) → [`00bb7b04`](#insn-00bb7b04)
- ブロック [`00bb7b04`](#insn-00bb7b04) 範囲 `[['00bb7b04', '00bb7b13']]`
  - `CONDITIONAL_JUMP` [`00bb7b10`](#insn-00bb7b10) → [`00bb7b38`](#insn-00bb7b38)
  - `FALL_THROUGH` [`00bb7b10`](#insn-00bb7b10) → [`00bb7b14`](#insn-00bb7b14)
- ブロック [`00bb7b14`](#insn-00bb7b14) 範囲 `[['00bb7b14', '00bb7b1b']]`
  - `CONDITIONAL_JUMP` [`00bb7b18`](#insn-00bb7b18) → [`00bb7b38`](#insn-00bb7b38)
  - `FALL_THROUGH` [`00bb7b18`](#insn-00bb7b18) → [`00bb7b1c`](#insn-00bb7b1c)
- ブロック [`00bb7b1c`](#insn-00bb7b1c) 範囲 `[['00bb7b1c', '00bb7b37']]`
  - `UNCONDITIONAL_JUMP` [`00bb7b34`](#insn-00bb7b34) → [`00bb7b40`](#insn-00bb7b40)
- ブロック [`00bb7b38`](#insn-00bb7b38) 範囲 `[['00bb7b38', '00bb7b3f']]`
  - `CONDITIONAL_JUMP` [`00bb7b3c`](#insn-00bb7b3c) → [`00bb7bb0`](#insn-00bb7bb0)
  - `FALL_THROUGH` [`00bb7b3c`](#insn-00bb7b3c) → [`00bb7b40`](#insn-00bb7b40)
- ブロック [`00bb7b40`](#insn-00bb7b40) 範囲 `[['00bb7b40', '00bb7b4f']]`
  - `CONDITIONAL_JUMP` [`00bb7b4c`](#insn-00bb7b4c) → [`00bb7b88`](#insn-00bb7b88)
  - `FALL_THROUGH` [`00bb7b4c`](#insn-00bb7b4c) → [`00bb7b50`](#insn-00bb7b50)
- ブロック [`00bb7b50`](#insn-00bb7b50) 範囲 `[['00bb7b50', '00bb7b57']]`
  - `CONDITIONAL_JUMP` [`00bb7b54`](#insn-00bb7b54) → [`00bb7b88`](#insn-00bb7b88)
  - `FALL_THROUGH` [`00bb7b54`](#insn-00bb7b54) → [`00bb7b58`](#insn-00bb7b58)
- ブロック [`00bb7b58`](#insn-00bb7b58) 範囲 `[['00bb7b58', '00bb7b5f']]`
  - `CONDITIONAL_JUMP` [`00bb7b5c`](#insn-00bb7b5c) → [`00bb7b68`](#insn-00bb7b68)
  - `FALL_THROUGH` [`00bb7b5c`](#insn-00bb7b5c) → [`00bb7b60`](#insn-00bb7b60)
- ブロック [`00bb7b60`](#insn-00bb7b60) 範囲 `[['00bb7b60', '00bb7b67']]`
  - `UNCONDITIONAL_JUMP` [`00bb7b64`](#insn-00bb7b64) → [`00bb7b6c`](#insn-00bb7b6c)
- ブロック [`00bb7b68`](#insn-00bb7b68) 範囲 `[['00bb7b68', '00bb7b6b']]`
  - `FALL_THROUGH` [`00bb7b68`](#insn-00bb7b68) → [`00bb7b6c`](#insn-00bb7b6c)
- ブロック [`00bb7b6c`](#insn-00bb7b6c) 範囲 `[['00bb7b6c', '00bb7b87']]`
  - `CONDITIONAL_JUMP` [`00bb7b84`](#insn-00bb7b84) → [`00bb7bcc`](#insn-00bb7bcc)
  - `FALL_THROUGH` [`00bb7b84`](#insn-00bb7b84) → [`00bb7b88`](#insn-00bb7b88)
- ブロック [`00bb7b88`](#insn-00bb7b88) 範囲 `[['00bb7b88', '00bb7b97']]`
  - `CONDITIONAL_JUMP` [`00bb7b94`](#insn-00bb7b94) → [`00bb7bd0`](#insn-00bb7bd0)
  - `FALL_THROUGH` [`00bb7b94`](#insn-00bb7b94) → [`00bb7b98`](#insn-00bb7b98)
- ブロック [`00bb7b98`](#insn-00bb7b98) 範囲 `[['00bb7b98', '00bb7b9f']]`
  - `CONDITIONAL_JUMP` [`00bb7b9c`](#insn-00bb7b9c) → [`00bb7bd0`](#insn-00bb7bd0)
  - `FALL_THROUGH` [`00bb7b9c`](#insn-00bb7b9c) → [`00bb7ba0`](#insn-00bb7ba0)
- ブロック [`00bb7ba0`](#insn-00bb7ba0) 範囲 `[['00bb7ba0', '00bb7ba7']]`
  - `CONDITIONAL_JUMP` [`00bb7ba4`](#insn-00bb7ba4) → [`00bb7bb8`](#insn-00bb7bb8)
  - `FALL_THROUGH` [`00bb7ba4`](#insn-00bb7ba4) → [`00bb7ba8`](#insn-00bb7ba8)
- ブロック [`00bb7ba8`](#insn-00bb7ba8) 範囲 `[['00bb7ba8', '00bb7baf']]`
  - `UNCONDITIONAL_JUMP` [`00bb7bac`](#insn-00bb7bac) → [`00bb7bbc`](#insn-00bb7bbc)
- ブロック [`00bb7bb0`](#insn-00bb7bb0) 範囲 `[['00bb7bb0', '00bb7bb7']]`
  - `UNCONDITIONAL_JUMP` [`00bb7bb4`](#insn-00bb7bb4) → [`00bb7bd0`](#insn-00bb7bd0)
- ブロック [`00bb7bb8`](#insn-00bb7bb8) 範囲 `[['00bb7bb8', '00bb7bbb']]`
  - `FALL_THROUGH` [`00bb7bb8`](#insn-00bb7bb8) → [`00bb7bbc`](#insn-00bb7bbc)
- ブロック [`00bb7bbc`](#insn-00bb7bbc) 範囲 `[['00bb7bbc', '00bb7bcb']]`
  - `FALL_THROUGH` [`00bb7bc8`](#insn-00bb7bc8) → [`00bb7bcc`](#insn-00bb7bcc)
- ブロック [`00bb7bcc`](#insn-00bb7bcc) 範囲 `[['00bb7bcc', '00bb7bcf']]`
  - `FALL_THROUGH` [`00bb7bcc`](#insn-00bb7bcc) → [`00bb7bd0`](#insn-00bb7bd0)
- ブロック [`00bb7bd0`](#insn-00bb7bd0) 範囲 `[['00bb7bd0', '00bb7bdb']]`
  - `CONDITIONAL_JUMP` [`00bb7bd8`](#insn-00bb7bd8) → [`00bb7c2c`](#insn-00bb7c2c)
  - `FALL_THROUGH` [`00bb7bd8`](#insn-00bb7bd8) → [`00bb7bdc`](#insn-00bb7bdc)
- ブロック [`00bb7bdc`](#insn-00bb7bdc) 範囲 `[['00bb7bdc', '00bb7be3']]`
  - `CONDITIONAL_JUMP` [`00bb7be0`](#insn-00bb7be0) → [`00bb7c04`](#insn-00bb7c04)
  - `FALL_THROUGH` [`00bb7be0`](#insn-00bb7be0) → [`00bb7be4`](#insn-00bb7be4)
- ブロック [`00bb7be4`](#insn-00bb7be4) 範囲 `[['00bb7be4', '00bb7bef']]`
  - `CONDITIONAL_JUMP` [`00bb7bec`](#insn-00bb7bec) → [`00bb7bf8`](#insn-00bb7bf8)
  - `FALL_THROUGH` [`00bb7bec`](#insn-00bb7bec) → [`00bb7bf0`](#insn-00bb7bf0)
- ブロック [`00bb7bf0`](#insn-00bb7bf0) 範囲 `[['00bb7bf0', '00bb7bf7']]`
  - `FALL_THROUGH` [`00bb7bf4`](#insn-00bb7bf4) → [`00bb7bf8`](#insn-00bb7bf8)
- ブロック [`00bb7bf8`](#insn-00bb7bf8) 範囲 `[['00bb7bf8', '00bb7c03']]`
  - `FALL_THROUGH` [`00bb7c00`](#insn-00bb7c00) → [`00bb7c04`](#insn-00bb7c04)
- ブロック [`00bb7c04`](#insn-00bb7c04) 範囲 `[['00bb7c04', '00bb7c0b']]`
  - `CONDITIONAL_JUMP` [`00bb7c08`](#insn-00bb7c08) → [`00bb7c2c`](#insn-00bb7c2c)
  - `FALL_THROUGH` [`00bb7c08`](#insn-00bb7c08) → [`00bb7c0c`](#insn-00bb7c0c)
- ブロック [`00bb7c0c`](#insn-00bb7c0c) 範囲 `[['00bb7c0c', '00bb7c17']]`
  - `CONDITIONAL_JUMP` [`00bb7c14`](#insn-00bb7c14) → [`00bb7c20`](#insn-00bb7c20)
  - `FALL_THROUGH` [`00bb7c14`](#insn-00bb7c14) → [`00bb7c18`](#insn-00bb7c18)
- ブロック [`00bb7c18`](#insn-00bb7c18) 範囲 `[['00bb7c18', '00bb7c1f']]`
  - `FALL_THROUGH` [`00bb7c1c`](#insn-00bb7c1c) → [`00bb7c20`](#insn-00bb7c20)
- ブロック [`00bb7c20`](#insn-00bb7c20) 範囲 `[['00bb7c20', '00bb7c2b']]`
  - `FALL_THROUGH` [`00bb7c28`](#insn-00bb7c28) → [`00bb7c2c`](#insn-00bb7c2c)
- ブロック [`00bb7c2c`](#insn-00bb7c2c) 範囲 `[['00bb7c2c', '00bb7c53']]`

## 命令位置別の参照

- [`00bb7aac`](#insn-00bb7aac) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ab0`](#insn-00bb7ab0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ab4`](#insn-00bb7ab4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ab8`](#insn-00bb7ab8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7abc`](#insn-00bb7abc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7acc`](#insn-00bb7acc) → `01127548`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ad0`](#insn-00bb7ad0) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bb7adc`](#insn-00bb7adc) → `01127570`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7ae0`](#insn-00bb7ae0) → `01127578`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7ae4`](#insn-00bb7ae4) → [`00bb7b04`](#insn-00bb7b04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ae8`](#insn-00bb7ae8) → [`00bb7b04`](#insn-00bb7b04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7af0`](#insn-00bb7af0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b00`](#insn-00bb7b00) → `01127578`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b10`](#insn-00bb7b10) → [`00bb7b38`](#insn-00bb7b38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b14`](#insn-00bb7b14) → `01127580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b18`](#insn-00bb7b18) → [`00bb7b38`](#insn-00bb7b38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b20`](#insn-00bb7b20) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b2c`](#insn-00bb7b2c) → `01127580`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b30`](#insn-00bb7b30) → `01127570`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b34`](#insn-00bb7b34) → [`00bb7b40`](#insn-00bb7b40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b38`](#insn-00bb7b38) → `01127570`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b3c`](#insn-00bb7b3c) → [`00bb7bb0`](#insn-00bb7bb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b40`](#insn-00bb7b40) → `01127588`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7b4c`](#insn-00bb7b4c) → [`00bb7b88`](#insn-00bb7b88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b54`](#insn-00bb7b54) → [`00bb7b88`](#insn-00bb7b88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b5c`](#insn-00bb7b5c) → [`00bb7b68`](#insn-00bb7b68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b64`](#insn-00bb7b64) → [`00bb7b6c`](#insn-00bb7b6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b7c`](#insn-00bb7b7c) → `01127570`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b80`](#insn-00bb7b80) → `01127588`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7b84`](#insn-00bb7b84) → [`00bb7bcc`](#insn-00bb7bcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b88`](#insn-00bb7b88) → `01127589`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7b94`](#insn-00bb7b94) → [`00bb7bd0`](#insn-00bb7bd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7b98`](#insn-00bb7b98) → `01127580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7b9c`](#insn-00bb7b9c) → [`00bb7bd0`](#insn-00bb7bd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ba4`](#insn-00bb7ba4) → [`00bb7bb8`](#insn-00bb7bb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bac`](#insn-00bb7bac) → [`00bb7bbc`](#insn-00bb7bbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bb4`](#insn-00bb7bb4) → [`00bb7bd0`](#insn-00bb7bd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bc8`](#insn-00bb7bc8) → `01127589`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7bd4`](#insn-00bb7bd4) → [`00c5e620`](../00c5e/00c5e620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e620` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bd8`](#insn-00bb7bd8) → [`00bb7c2c`](#insn-00bb7c2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bdc`](#insn-00bb7bdc) → `01127578`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7be0`](#insn-00bb7be0) → [`00bb7c04`](#insn-00bb7c04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7be4`](#insn-00bb7be4) → `01127578`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7bec`](#insn-00bb7bec) → [`00bb7bf8`](#insn-00bb7bf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bf4`](#insn-00bb7bf4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7bfc`](#insn-00bb7bfc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c00`](#insn-00bb7c00) → `01127588`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7c04`](#insn-00bb7c04) → `01127580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7c08`](#insn-00bb7c08) → [`00bb7c2c`](#insn-00bb7c2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c0c`](#insn-00bb7c0c) → `01127580`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7c14`](#insn-00bb7c14) → [`00bb7c20`](#insn-00bb7c20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c1c`](#insn-00bb7c1c) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c24`](#insn-00bb7c24) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c28`](#insn-00bb7c28) → `01127589`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bb7c30`](#insn-00bb7c30) → `01127548`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c34`](#insn-00bb7c34) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c3c`](#insn-00bb7c3c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c40`](#insn-00bb7c40) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c44`](#insn-00bb7c44) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7c48`](#insn-00bb7c48) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb7aac`](#insn-00bb7aac)

~~~json
{
  "source": "00bb7aac",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ab0`](#insn-00bb7ab0)

~~~json
{
  "source": "00bb7ab0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ab4`](#insn-00bb7ab4)

~~~json
{
  "source": "00bb7ab4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ab8`](#insn-00bb7ab8)

~~~json
{
  "source": "00bb7ab8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7abc`](#insn-00bb7abc)

~~~json
{
  "source": "00bb7abc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7acc`](#insn-00bb7acc)

~~~json
{
  "source": "00bb7acc",
  "target": "01127548",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ad0`](#insn-00bb7ad0)

~~~json
{
  "source": "00bb7ad0",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7adc`](#insn-00bb7adc)

~~~json
{
  "source": "00bb7adc",
  "target": "01127570",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127570",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7ae0`](#insn-00bb7ae0)

~~~json
{
  "source": "00bb7ae0",
  "target": "01127578",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127578",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7ae4`](#insn-00bb7ae4)

~~~json
{
  "source": "00bb7ae4",
  "target": "00bb7b04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ae8`](#insn-00bb7ae8)

~~~json
{
  "source": "00bb7ae8",
  "target": "00bb7b04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7af0`](#insn-00bb7af0)

~~~json
{
  "source": "00bb7af0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7b00`](#insn-00bb7b00)

~~~json
{
  "source": "00bb7b00",
  "target": "01127578",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127578",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b10`](#insn-00bb7b10)

~~~json
{
  "source": "00bb7b10",
  "target": "00bb7b38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b14`](#insn-00bb7b14)

~~~json
{
  "source": "00bb7b14",
  "target": "01127580",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127580",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b18`](#insn-00bb7b18)

~~~json
{
  "source": "00bb7b18",
  "target": "00bb7b38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b20`](#insn-00bb7b20)

~~~json
{
  "source": "00bb7b20",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7b2c`](#insn-00bb7b2c)

~~~json
{
  "source": "00bb7b2c",
  "target": "01127580",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127580",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b30`](#insn-00bb7b30)

~~~json
{
  "source": "00bb7b30",
  "target": "01127570",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127570",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b34`](#insn-00bb7b34)

~~~json
{
  "source": "00bb7b34",
  "target": "00bb7b40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b38`](#insn-00bb7b38)

~~~json
{
  "source": "00bb7b38",
  "target": "01127570",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127570",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b3c`](#insn-00bb7b3c)

~~~json
{
  "source": "00bb7b3c",
  "target": "00bb7bb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b40`](#insn-00bb7b40)

~~~json
{
  "source": "00bb7b40",
  "target": "01127588",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127588",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b4c`](#insn-00bb7b4c)

~~~json
{
  "source": "00bb7b4c",
  "target": "00bb7b88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b54`](#insn-00bb7b54)

~~~json
{
  "source": "00bb7b54",
  "target": "00bb7b88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b5c`](#insn-00bb7b5c)

~~~json
{
  "source": "00bb7b5c",
  "target": "00bb7b68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b64`](#insn-00bb7b64)

~~~json
{
  "source": "00bb7b64",
  "target": "00bb7b6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b7c`](#insn-00bb7b7c)

~~~json
{
  "source": "00bb7b7c",
  "target": "01127570",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127570",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b80`](#insn-00bb7b80)

~~~json
{
  "source": "00bb7b80",
  "target": "01127588",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127588",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b84`](#insn-00bb7b84)

~~~json
{
  "source": "00bb7b84",
  "target": "00bb7bcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b88`](#insn-00bb7b88)

~~~json
{
  "source": "00bb7b88",
  "target": "01127589",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127589",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b94`](#insn-00bb7b94)

~~~json
{
  "source": "00bb7b94",
  "target": "00bb7bd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7b98`](#insn-00bb7b98)

~~~json
{
  "source": "00bb7b98",
  "target": "01127580",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127580",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7b9c`](#insn-00bb7b9c)

~~~json
{
  "source": "00bb7b9c",
  "target": "00bb7bd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ba4`](#insn-00bb7ba4)

~~~json
{
  "source": "00bb7ba4",
  "target": "00bb7bb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7bac`](#insn-00bb7bac)

~~~json
{
  "source": "00bb7bac",
  "target": "00bb7bbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7bb4`](#insn-00bb7bb4)

~~~json
{
  "source": "00bb7bb4",
  "target": "00bb7bd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7bc8`](#insn-00bb7bc8)

~~~json
{
  "source": "00bb7bc8",
  "target": "01127589",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127589",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7bd4`](#insn-00bb7bd4)

~~~json
{
  "source": "00bb7bd4",
  "target": "00c5e620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7bd8`](#insn-00bb7bd8)

~~~json
{
  "source": "00bb7bd8",
  "target": "00bb7c2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7bdc`](#insn-00bb7bdc)

~~~json
{
  "source": "00bb7bdc",
  "target": "01127578",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127578",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7be0`](#insn-00bb7be0)

~~~json
{
  "source": "00bb7be0",
  "target": "00bb7c04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7be4`](#insn-00bb7be4)

~~~json
{
  "source": "00bb7be4",
  "target": "01127578",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127578",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7bec`](#insn-00bb7bec)

~~~json
{
  "source": "00bb7bec",
  "target": "00bb7bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7bf4`](#insn-00bb7bf4)

~~~json
{
  "source": "00bb7bf4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7bfc`](#insn-00bb7bfc)

~~~json
{
  "source": "00bb7bfc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7c00`](#insn-00bb7c00)

~~~json
{
  "source": "00bb7c00",
  "target": "01127588",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127588",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7c04`](#insn-00bb7c04)

~~~json
{
  "source": "00bb7c04",
  "target": "01127580",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127580",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7c08`](#insn-00bb7c08)

~~~json
{
  "source": "00bb7c08",
  "target": "00bb7c2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c0c`](#insn-00bb7c0c)

~~~json
{
  "source": "00bb7c0c",
  "target": "01127580",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127580",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7c14`](#insn-00bb7c14)

~~~json
{
  "source": "00bb7c14",
  "target": "00bb7c20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c1c`](#insn-00bb7c1c)

~~~json
{
  "source": "00bb7c1c",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7c24`](#insn-00bb7c24)

~~~json
{
  "source": "00bb7c24",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7c28`](#insn-00bb7c28)

~~~json
{
  "source": "00bb7c28",
  "target": "01127589",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127589",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7c30`](#insn-00bb7c30)

~~~json
{
  "source": "00bb7c30",
  "target": "01127548",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c34`](#insn-00bb7c34)

~~~json
{
  "source": "00bb7c34",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7c3c`](#insn-00bb7c3c)

~~~json
{
  "source": "00bb7c3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c40`](#insn-00bb7c40)

~~~json
{
  "source": "00bb7c40",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c44`](#insn-00bb7c44)

~~~json
{
  "source": "00bb7c44",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7c48`](#insn-00bb7c48)

~~~json
{
  "source": "00bb7c48",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
