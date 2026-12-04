# 00b2acfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b2aa78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2aa78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0068.md#compare-58be00558054a53dd2647f402739b612)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b2acfc",
  "name": "FUN_00b2acfc",
  "size": 300,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b196167a68f4057084c356e30d06015ed123b6926a31498165f1ad77776c2f47",
  "source_text_sha256": "b196167a68f4057084c356e30d06015ed123b6926a31498165f1ad77776c2f47",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b2acfc",
        "00b2ae27"
      ]
    ],
    "bytes_sha256": "02cd195c007653f68f3cacffbc74bd01b865937c3753cd693d11aae4b348b7e4",
    "instruction_count": 75,
    "instruction_bytes": 300,
    "body_bytes": 300,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b14610](../00b14/00b14610.md)

## 呼び出し先

- [00441230](../00441/00441230.md)
- [00753724](../00753/00753724.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59330](../00c59/00c59330.md)
- [00c593c0](../00c59/00c593c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1421 bytes

~~~c

void FUN_00b2acfc(undefined8 *param_1,ulong param_2)

{
  ulong uVar1;
  void *__s;
  void *__dest;
  ulong uVar2;
  ulong uVar3;
  void *__src;
  void *__s_00;
  long lVar4;
  
  __s_00 = (void *)param_1[1];
  if ((ulong)(param_1[2] - (long)__s_00 >> 4) < param_2) {
    __src = (void *)*param_1;
    lVar4 = (long)__s_00 - (long)__src >> 4;
    uVar1 = lVar4 + param_2;
    if (uVar1 >> 0x3c != 0) {
      FUN_00753724(param_1);
LAB_00b2ae24:
                    /* WARNING: Subroutine does not return */
      FUN_00441230();
    }
    uVar2 = param_1[2] - (long)__src;
    uVar3 = (long)uVar2 >> 3;
    if (uVar3 <= uVar1) {
      uVar3 = uVar1;
    }
    if (0x7fffffffffffffef < uVar2) {
      uVar3 = 0xfffffffffffffff;
    }
    if (uVar3 == 0) {
      __dest = (void *)0x0;
    }
    else {
      if (uVar3 >> 0x3c != 0) goto LAB_00b2ae24;
      __dest = (void *)_Znwm(uVar3 << 4);
    }
    __s = (void *)((long)__dest + lVar4 * 0x10);
    memset(__s,0,param_2 * 0x10);
    memcpy(__dest,__src,(long)__s_00 - (long)__src);
    *param_1 = __dest;
    param_1[1] = (void *)((long)__s + param_2 * 0x10);
    param_1[2] = (void *)((long)__dest + uVar3 * 0x10);
    if (__src != (void *)0x0) {
      _ZdlPv(__src);
      return;
    }
  }
  else {
    if (param_2 != 0) {
      memset(__s_00,0,param_2 * 0x10);
      __s_00 = (void *)((long)__s_00 + param_2 * 0x10);
    }
    param_1[1] = __s_00;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b2acfc"></a> `00b2acfc` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00b2ad00"></a> `00b2ad00` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2ad04"></a> `00b2ad04` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2ad08"></a> `00b2ad08` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2ad0c"></a> `00b2ad0c` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2ad10"></a> `00b2ad10` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b2ad14"></a> `00b2ad14` | `15 a0 40 a9` | ldp x21,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00b2ad18"></a> `00b2ad18` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b2ad1c"></a> `00b2ad1c` | `09 01 15 cb` | sub x9,x8,x21 | `FALL_THROUGH`
<a id="insn-00b2ad20"></a> `00b2ad20` | `3f 10 89 eb` | cmp x1,x9, ASR #0x4 | `FALL_THROUGH`
<a id="insn-00b2ad24"></a> `00b2ad24` | `09 03 00 54` | b.ls 0x00b2ad84 | `CONDITIONAL_JUMP`
<a id="insn-00b2ad28"></a> `00b2ad28` | `74 02 40 f9` | ldr x20,[x19] | `FALL_THROUGH`
<a id="insn-00b2ad2c"></a> `00b2ad2c` | `b5 02 14 cb` | sub x21,x21,x20 | `FALL_THROUGH`
<a id="insn-00b2ad30"></a> `00b2ad30` | `b7 fe 44 93` | asr x23,x21,#0x4 | `FALL_THROUGH`
<a id="insn-00b2ad34"></a> `00b2ad34` | `e9 02 01 8b` | add x9,x23,x1 | `FALL_THROUGH`
<a id="insn-00b2ad38"></a> `00b2ad38` | `2a fd 7c d3` | lsr x10,x9,#0x3c | `FALL_THROUGH`
<a id="insn-00b2ad3c"></a> `00b2ad3c` | `0a 07 00 b5` | cbnz x10,0x00b2ae1c | `CONDITIONAL_JUMP`
<a id="insn-00b2ad40"></a> `00b2ad40` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00b2ad44"></a> `00b2ad44` | `eb eb 7c b2` | orr x11,xzr,#0x7ffffffffffffff0 | `FALL_THROUGH`
<a id="insn-00b2ad48"></a> `00b2ad48` | `0a fd 43 93` | asr x10,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b2ad4c"></a> `00b2ad4c` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00b2ad50"></a> `00b2ad50` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00b2ad54"></a> `00b2ad54` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00b2ad58"></a> `00b2ad58` | `08 00 fe 92` | mov x8,#0xfffffffffffffff | `FALL_THROUGH`
<a id="insn-00b2ad5c"></a> `00b2ad5c` | `38 31 88 9a` | csel x24,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00b2ad60"></a> `00b2ad60` | `58 02 00 b4` | cbz x24,0x00b2ada8 | `CONDITIONAL_JUMP`
<a id="insn-00b2ad64"></a> `00b2ad64` | `08 ff 7c d3` | lsr x8,x24,#0x3c | `FALL_THROUGH`
<a id="insn-00b2ad68"></a> `00b2ad68` | `e8 05 00 b5` | cbnz x8,0x00b2ae24 | `CONDITIONAL_JUMP`
<a id="insn-00b2ad6c"></a> `00b2ad6c` | `00 ef 7c d3` | lsl x0,x24,#0x4 | `FALL_THROUGH`
<a id="insn-00b2ad70"></a> `00b2ad70` | `f9 03 01 aa` | mov x25,x1 | `FALL_THROUGH`
<a id="insn-00b2ad74"></a> `00b2ad74` | `13 b9 04 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2ad78"></a> `00b2ad78` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00b2ad7c"></a> `00b2ad7c` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00b2ad80"></a> `00b2ad80` | `0b 00 00 14` | b 0x00b2adac | `UNCONDITIONAL_JUMP`
<a id="insn-00b2ad84"></a> `00b2ad84` | `e1 00 00 b4` | cbz x1,0x00b2ada0 | `CONDITIONAL_JUMP`
<a id="insn-00b2ad88"></a> `00b2ad88` | `34 ec 7c d3` | lsl x20,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00b2ad8c"></a> `00b2ad8c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b2ad90"></a> `00b2ad90` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b2ad94"></a> `00b2ad94` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00b2ad98"></a> `00b2ad98` | `8a b9 04 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2ad9c"></a> `00b2ad9c` | `b5 02 14 8b` | add x21,x21,x20 | `FALL_THROUGH`
<a id="insn-00b2ada0"></a> `00b2ada0` | `75 06 00 f9` | str x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00b2ada4"></a> `00b2ada4` | `18 00 00 14` | b 0x00b2ae04 | `UNCONDITIONAL_JUMP`
<a id="insn-00b2ada8"></a> `00b2ada8` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00b2adac"></a> `00b2adac` | `d7 12 17 8b` | add x23,x22,x23, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00b2adb0"></a> `00b2adb0` | `d9 12 18 8b` | add x25,x22,x24, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00b2adb4"></a> `00b2adb4` | `38 ec 7c d3` | lsl x24,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00b2adb8"></a> `00b2adb8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00b2adbc"></a> `00b2adbc` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00b2adc0"></a> `00b2adc0` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00b2adc4"></a> `00b2adc4` | `7f b9 04 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b2adc8"></a> `00b2adc8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00b2adcc"></a> `00b2adcc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b2add0"></a> `00b2add0` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00b2add4"></a> `00b2add4` | `f7 02 18 8b` | add x23,x23,x24 | `FALL_THROUGH`
<a id="insn-00b2add8"></a> `00b2add8` | `56 b9 04 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00b2addc"></a> `00b2addc` | `76 5e 00 a9` | stp x22,x23,[x19] | `FALL_THROUGH`
<a id="insn-00b2ade0"></a> `00b2ade0` | `79 0a 00 f9` | str x25,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00b2ade4"></a> `00b2ade4` | `14 01 00 b4` | cbz x20,0x00b2ae04 | `CONDITIONAL_JUMP`
<a id="insn-00b2ade8"></a> `00b2ade8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b2adec"></a> `00b2adec` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2adf0"></a> `00b2adf0` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2adf4"></a> `00b2adf4` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2adf8"></a> `00b2adf8` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2adfc"></a> `00b2adfc` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00b2ae00"></a> `00b2ae00` | `f8 b8 04 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00b2ae04"></a> `00b2ae04` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b2ae08"></a> `00b2ae08` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b2ae0c"></a> `00b2ae0c` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b2ae10"></a> `00b2ae10` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b2ae14"></a> `00b2ae14` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00b2ae18"></a> `00b2ae18` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b2ae1c"></a> `00b2ae1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b2ae20"></a> `00b2ae20` | `41 a2 f0 97` | bl 0x00753724 | `UNCONDITIONAL_CALL`
<a id="insn-00b2ae24"></a> `00b2ae24` | `03 59 e4 97` | bl 0x00441230 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b2acfc`](#insn-00b2acfc) 範囲 `[['00b2acfc', '00b2ad27']]`
  - `CONDITIONAL_JUMP` [`00b2ad24`](#insn-00b2ad24) → [`00b2ad84`](#insn-00b2ad84)
  - `FALL_THROUGH` [`00b2ad24`](#insn-00b2ad24) → [`00b2ad28`](#insn-00b2ad28)
- ブロック [`00b2ad28`](#insn-00b2ad28) 範囲 `[['00b2ad28', '00b2ad3f']]`
  - `CONDITIONAL_JUMP` [`00b2ad3c`](#insn-00b2ad3c) → [`00b2ae1c`](#insn-00b2ae1c)
  - `FALL_THROUGH` [`00b2ad3c`](#insn-00b2ad3c) → [`00b2ad40`](#insn-00b2ad40)
- ブロック [`00b2ad40`](#insn-00b2ad40) 範囲 `[['00b2ad40', '00b2ad63']]`
  - `CONDITIONAL_JUMP` [`00b2ad60`](#insn-00b2ad60) → [`00b2ada8`](#insn-00b2ada8)
  - `FALL_THROUGH` [`00b2ad60`](#insn-00b2ad60) → [`00b2ad64`](#insn-00b2ad64)
- ブロック [`00b2ad64`](#insn-00b2ad64) 範囲 `[['00b2ad64', '00b2ad6b']]`
  - `CONDITIONAL_JUMP` [`00b2ad68`](#insn-00b2ad68) → [`00b2ae24`](#insn-00b2ae24)
  - `FALL_THROUGH` [`00b2ad68`](#insn-00b2ad68) → [`00b2ad6c`](#insn-00b2ad6c)
- ブロック [`00b2ad6c`](#insn-00b2ad6c) 範囲 `[['00b2ad6c', '00b2ad83']]`
  - `UNCONDITIONAL_JUMP` [`00b2ad80`](#insn-00b2ad80) → [`00b2adac`](#insn-00b2adac)
- ブロック [`00b2ad84`](#insn-00b2ad84) 範囲 `[['00b2ad84', '00b2ad87']]`
  - `CONDITIONAL_JUMP` [`00b2ad84`](#insn-00b2ad84) → [`00b2ada0`](#insn-00b2ada0)
  - `FALL_THROUGH` [`00b2ad84`](#insn-00b2ad84) → [`00b2ad88`](#insn-00b2ad88)
- ブロック [`00b2ad88`](#insn-00b2ad88) 範囲 `[['00b2ad88', '00b2ad9f']]`
  - `FALL_THROUGH` [`00b2ad9c`](#insn-00b2ad9c) → [`00b2ada0`](#insn-00b2ada0)
- ブロック [`00b2ada0`](#insn-00b2ada0) 範囲 `[['00b2ada0', '00b2ada7']]`
  - `UNCONDITIONAL_JUMP` [`00b2ada4`](#insn-00b2ada4) → [`00b2ae04`](#insn-00b2ae04)
- ブロック [`00b2ada8`](#insn-00b2ada8) 範囲 `[['00b2ada8', '00b2adab']]`
  - `FALL_THROUGH` [`00b2ada8`](#insn-00b2ada8) → [`00b2adac`](#insn-00b2adac)
- ブロック [`00b2adac`](#insn-00b2adac) 範囲 `[['00b2adac', '00b2ade7']]`
  - `CONDITIONAL_JUMP` [`00b2ade4`](#insn-00b2ade4) → [`00b2ae04`](#insn-00b2ae04)
  - `FALL_THROUGH` [`00b2ade4`](#insn-00b2ade4) → [`00b2ade8`](#insn-00b2ade8)
- ブロック [`00b2ade8`](#insn-00b2ade8) 範囲 `[['00b2ade8', '00b2ae03']]`
- ブロック [`00b2ae04`](#insn-00b2ae04) 範囲 `[['00b2ae04', '00b2ae1b']]`
- ブロック [`00b2ae1c`](#insn-00b2ae1c) 範囲 `[['00b2ae1c', '00b2ae23']]`
  - `FALL_THROUGH` [`00b2ae20`](#insn-00b2ae20) → [`00b2ae24`](#insn-00b2ae24)
- ブロック [`00b2ae24`](#insn-00b2ae24) 範囲 `[['00b2ae24', '00b2ae27']]`

## 命令位置別の参照

- [`00b2acfc`](#insn-00b2acfc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad00`](#insn-00b2ad00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad04`](#insn-00b2ad04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad08`](#insn-00b2ad08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad0c`](#insn-00b2ad0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad24`](#insn-00b2ad24) → [`00b2ad84`](#insn-00b2ad84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad3c`](#insn-00b2ad3c) → [`00b2ae1c`](#insn-00b2ae1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad60`](#insn-00b2ad60) → [`00b2ada8`](#insn-00b2ada8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad68`](#insn-00b2ad68) → [`00b2ae24`](#insn-00b2ae24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad74`](#insn-00b2ad74) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad80`](#insn-00b2ad80) → [`00b2adac`](#insn-00b2adac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad84`](#insn-00b2ad84) → [`00b2ada0`](#insn-00b2ada0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ad98`](#insn-00b2ad98) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2ada4`](#insn-00b2ada4) → [`00b2ae04`](#insn-00b2ae04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adc4`](#insn-00b2adc4) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`00b2add8`](#insn-00b2add8) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00b2ade4`](#insn-00b2ade4) → [`00b2ae04`](#insn-00b2ae04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adec`](#insn-00b2adec) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adf0`](#insn-00b2adf0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adf4`](#insn-00b2adf4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adf8`](#insn-00b2adf8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2adfc`](#insn-00b2adfc) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae00`](#insn-00b2ae00) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae04`](#insn-00b2ae04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae08`](#insn-00b2ae08) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae0c`](#insn-00b2ae0c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae10`](#insn-00b2ae10) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae14`](#insn-00b2ae14) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae20`](#insn-00b2ae20) → [`00753724`](../00753/00753724.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00753724` · 推定シンボル `None` · 推定型 `None`
- [`00b2ae24`](#insn-00b2ae24) → [`00441230`](../00441/00441230.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00441230` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b2acfc`](#insn-00b2acfc)

~~~json
{
  "source": "00b2acfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad00`](#insn-00b2ad00)

~~~json
{
  "source": "00b2ad00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad04`](#insn-00b2ad04)

~~~json
{
  "source": "00b2ad04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad08`](#insn-00b2ad08)

~~~json
{
  "source": "00b2ad08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad0c`](#insn-00b2ad0c)

~~~json
{
  "source": "00b2ad0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad24`](#insn-00b2ad24)

~~~json
{
  "source": "00b2ad24",
  "target": "00b2ad84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad3c`](#insn-00b2ad3c)

~~~json
{
  "source": "00b2ad3c",
  "target": "00b2ae1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad60`](#insn-00b2ad60)

~~~json
{
  "source": "00b2ad60",
  "target": "00b2ada8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad68`](#insn-00b2ad68)

~~~json
{
  "source": "00b2ad68",
  "target": "00b2ae24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad74`](#insn-00b2ad74)

~~~json
{
  "source": "00b2ad74",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2ad80`](#insn-00b2ad80)

~~~json
{
  "source": "00b2ad80",
  "target": "00b2adac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad84`](#insn-00b2ad84)

~~~json
{
  "source": "00b2ad84",
  "target": "00b2ada0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ad98`](#insn-00b2ad98)

~~~json
{
  "source": "00b2ad98",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2ada4`](#insn-00b2ada4)

~~~json
{
  "source": "00b2ada4",
  "target": "00b2ae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adc4`](#insn-00b2adc4)

~~~json
{
  "source": "00b2adc4",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2add8`](#insn-00b2add8)

~~~json
{
  "source": "00b2add8",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2ade4`](#insn-00b2ade4)

~~~json
{
  "source": "00b2ade4",
  "target": "00b2ae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adec`](#insn-00b2adec)

~~~json
{
  "source": "00b2adec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adf0`](#insn-00b2adf0)

~~~json
{
  "source": "00b2adf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adf4`](#insn-00b2adf4)

~~~json
{
  "source": "00b2adf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adf8`](#insn-00b2adf8)

~~~json
{
  "source": "00b2adf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2adfc`](#insn-00b2adfc)

~~~json
{
  "source": "00b2adfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae00`](#insn-00b2ae00)

~~~json
{
  "source": "00b2ae00",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2ae04`](#insn-00b2ae04)

~~~json
{
  "source": "00b2ae04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae08`](#insn-00b2ae08)

~~~json
{
  "source": "00b2ae08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae0c`](#insn-00b2ae0c)

~~~json
{
  "source": "00b2ae0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae10`](#insn-00b2ae10)

~~~json
{
  "source": "00b2ae10",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae14`](#insn-00b2ae14)

~~~json
{
  "source": "00b2ae14",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2ae20`](#insn-00b2ae20)

~~~json
{
  "source": "00b2ae20",
  "target": "00753724",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b2ae24`](#insn-00b2ae24)

~~~json
{
  "source": "00b2ae24",
  "target": "00441230",
  "target_space": "ram",
  "resolution": "function"
}
~~~
