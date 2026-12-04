# 00c4eddc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c4eb58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4eb58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0088.md#compare-a1b4afb6246092885241312051569920)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c4eddc",
  "name": "FUN_00c4eddc",
  "size": 1020,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8009b6f63ad42931bf12dd8d236a985da9ae1a31c354c00260b08df45fed7382",
  "source_text_sha256": "8009b6f63ad42931bf12dd8d236a985da9ae1a31c354c00260b08df45fed7382",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c4eddc",
        "00c4f1d7"
      ]
    ],
    "bytes_sha256": "d1cb1048f33395929c08afaa7fcfbfe597398e34c3e4755bbc176a100e5e9cee",
    "instruction_count": 255,
    "instruction_bytes": 1020,
    "body_bytes": 1020,
    "indirect": 5,
    "unresolved": 5
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c46458](../00c46/00c46458.md)
- [00c5b3d0](../00c5b/00c5b3d0.md)
- [00c5c470](../00c5c/00c5c470.md)

## 関連文字列（未確認候補）

~~~text
" requires "
" restrict"
" volatile"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6433 bytes

~~~c

void FUN_00c4eddc(long param_1,undefined8 *param_2)

{
  char *pcVar1;
  undefined8 uVar2;
  void *pvVar3;
  long *plVar4;
  uint uVar5;
  long lVar6;
  size_t sVar7;
  ulong uVar8;
  
  lVar6 = param_2[1];
  pvVar3 = (void *)*param_2;
  uVar8 = lVar6 + 1;
  *(int *)(param_2 + 4) = *(int *)(param_2 + 4) + 1;
  if ((ulong)param_2[2] < uVar8) {
    sVar7 = param_2[2] * 2;
    uVar8 = lVar6 + 0x3e1;
    if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
      sVar7 = uVar8;
    }
    param_2[2] = sVar7;
    pvVar3 = realloc(pvVar3,sVar7);
    *param_2 = pvVar3;
    if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
      abort();
    }
    lVar6 = param_2[1];
    uVar8 = lVar6 + 1;
  }
  param_2[1] = uVar8;
  *(undefined1 *)((long)pvVar3 + lVar6) = 0x28;
  FUN_00c46458(param_1 + 0x20,param_2);
  lVar6 = param_2[1];
  pvVar3 = (void *)*param_2;
  uVar8 = lVar6 + 1;
  *(int *)(param_2 + 4) = *(int *)(param_2 + 4) + -1;
  if ((ulong)param_2[2] < uVar8) {
    sVar7 = param_2[2] * 2;
    uVar8 = lVar6 + 0x3e1;
    if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
      sVar7 = uVar8;
    }
    param_2[2] = sVar7;
    pvVar3 = realloc(pvVar3,sVar7);
    *param_2 = pvVar3;
    if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
      abort();
    }
    lVar6 = param_2[1];
    uVar8 = lVar6 + 1;
  }
  param_2[1] = uVar8;
  *(undefined1 *)((long)pvVar3 + lVar6) = 0x29;
  plVar4 = *(long **)(param_1 + 0x10);
  if (plVar4 != (long *)0x0) {
    (**(code **)(*plVar4 + 0x28))(plVar4,param_2);
  }
  uVar5 = *(uint *)(param_1 + 0x40);
  if ((uVar5 & 1) != 0) {
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 6U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3e6;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    *(undefined2 *)((undefined4 *)((long)pvVar3 + lVar6) + 1) = 0x7473;
    *(undefined4 *)((long)pvVar3 + lVar6) = 0x6e6f6320;
    uVar5 = *(uint *)(param_1 + 0x40);
    param_2[1] = param_2[1] + 6;
  }
  if ((uVar5 >> 1 & 1) != 0) {
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 9U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3e9;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    uVar2 = s_volatile_002bd6a3._0_8_;
    ((char *)((long)pvVar3 + lVar6))[8] = 'e';
    *(undefined8 *)((long)pvVar3 + lVar6) = uVar2;
    uVar5 = *(uint *)(param_1 + 0x40);
    param_2[1] = param_2[1] + 9;
  }
  if ((uVar5 >> 2 & 1) != 0) {
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 9U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3e9;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    uVar2 = s_restrict_002beb8d._0_8_;
    ((char *)((long)pvVar3 + lVar6))[8] = 't';
    *(undefined8 *)((long)pvVar3 + lVar6) = uVar2;
    param_2[1] = param_2[1] + 9;
  }
  if (*(char *)(param_1 + 0x44) == '\x02') {
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 3U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3e3;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    *(undefined1 *)((undefined2 *)((long)pvVar3 + lVar6) + 1) = 0x26;
    *(undefined2 *)((long)pvVar3 + lVar6) = 0x2620;
    lVar6 = 3;
  }
  else {
    if (*(char *)(param_1 + 0x44) != '\x01') goto LAB_00c4f0b0;
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 2U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3e2;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    *(undefined2 *)((long)pvVar3 + lVar6) = 0x2620;
    lVar6 = 2;
  }
  param_2[1] = param_2[1] + lVar6;
LAB_00c4f0b0:
  plVar4 = *(long **)(param_1 + 0x30);
  if ((plVar4 != (long *)0x0) &&
     ((**(code **)(*plVar4 + 0x20))(plVar4,param_2), (*(ushort *)((long)plVar4 + 9) & 0xc0) != 0x40)
     ) {
    (**(code **)(*plVar4 + 0x28))(plVar4,param_2);
  }
  if (*(long *)(param_1 + 0x38) != 0) {
    lVar6 = param_2[1];
    pvVar3 = (void *)*param_2;
    if ((ulong)param_2[2] < lVar6 + 10U) {
      sVar7 = param_2[2] * 2;
      uVar8 = lVar6 + 0x3ea;
      if (sVar7 < uVar8 || sVar7 - uVar8 == 0) {
        sVar7 = uVar8;
      }
      param_2[2] = sVar7;
      pvVar3 = realloc(pvVar3,sVar7);
      *param_2 = pvVar3;
      if (pvVar3 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
        abort();
      }
      lVar6 = param_2[1];
    }
    uVar2 = s_requires_002c0eda._0_8_;
    pcVar1 = (char *)((long)pvVar3 + lVar6);
    pcVar1[8] = 's';
    pcVar1[9] = ' ';
    *(undefined8 *)pcVar1 = uVar2;
    plVar4 = *(long **)(param_1 + 0x38);
    lVar6 = *plVar4;
    param_2[1] = param_2[1] + 10;
    (**(code **)(lVar6 + 0x20))(plVar4,param_2);
    if ((*(ushort *)((long)plVar4 + 9) & 0xc0) != 0x40) {
                    /* WARNING: Could not recover jumptable at 0x00c4f1b4. Too many branches */
                    /* WARNING: Treating indirect jump as call */
      (**(code **)(*plVar4 + 0x28))(plVar4,param_2);
      return;
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c4eddc"></a> `00c4eddc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c4ede0"></a> `00c4ede0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00c4ede4"></a> `00c4ede4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c4ede8"></a> `00c4ede8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c4edec"></a> `00c4edec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c4edf0"></a> `00c4edf0` | `28 a8 40 a9` | ldp x8,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00c4edf4"></a> `00c4edf4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00c4edf8"></a> `00c4edf8` | `2b 20 40 b9` | ldr w11,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00c4edfc"></a> `00c4edfc` | `20 00 40 f9` | ldr x0,[x1] | `FALL_THROUGH`
<a id="insn-00c4ee00"></a> `00c4ee00` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c4ee04"></a> `00c4ee04` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee08"></a> `00c4ee08` | `6b 05 00 11` | add w11,w11,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee0c"></a> `00c4ee0c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00c4ee10"></a> `00c4ee10` | `2b 20 00 b9` | str w11,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00c4ee14"></a> `00c4ee14` | `69 01 00 54` | b.ls 0x00c4ee40 | `CONDITIONAL_JUMP`
<a id="insn-00c4ee18"></a> `00c4ee18` | `49 f9 7f d3` | lsl x9,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee1c"></a> `00c4ee1c` | `08 85 0f 91` | add x8,x8,#0x3e1 | `FALL_THROUGH`
<a id="insn-00c4ee20"></a> `00c4ee20` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4ee24"></a> `00c4ee24` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4ee28"></a> `00c4ee28` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4ee2c"></a> `00c4ee2c` | `69 31 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4ee30"></a> `00c4ee30` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4ee34"></a> `00c4ee34` | `20 1c 00 b4` | cbz x0,0x00c4f1b8 | `CONDITIONAL_JUMP`
<a id="insn-00c4ee38"></a> `00c4ee38` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ee3c"></a> `00c4ee3c` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee40"></a> `00c4ee40` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ee44"></a> `00c4ee44` | `09 05 80 52` | mov w9,#0x28 | `FALL_THROUGH`
<a id="insn-00c4ee48"></a> `00c4ee48` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4ee4c"></a> `00c4ee4c` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c4ee50"></a> `00c4ee50` | `80 82 00 91` | add x0,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00c4ee54"></a> `00c4ee54` | `81 dd ff 97` | bl 0x00c46458 | `UNCONDITIONAL_CALL`
<a id="insn-00c4ee58"></a> `00c4ee58` | `68 aa 40 a9` | ldp x8,x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ee5c"></a> `00c4ee5c` | `6b 22 40 b9` | ldr w11,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00c4ee60"></a> `00c4ee60` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4ee64"></a> `00c4ee64` | `6b 05 00 51` | sub w11,w11,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee68"></a> `00c4ee68` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee6c"></a> `00c4ee6c` | `6b 22 00 b9` | str w11,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00c4ee70"></a> `00c4ee70` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00c4ee74"></a> `00c4ee74` | `69 01 00 54` | b.ls 0x00c4eea0 | `CONDITIONAL_JUMP`
<a id="insn-00c4ee78"></a> `00c4ee78` | `49 f9 7f d3` | lsl x9,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ee7c"></a> `00c4ee7c` | `08 85 0f 91` | add x8,x8,#0x3e1 | `FALL_THROUGH`
<a id="insn-00c4ee80"></a> `00c4ee80` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4ee84"></a> `00c4ee84` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4ee88"></a> `00c4ee88` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4ee8c"></a> `00c4ee8c` | `51 31 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4ee90"></a> `00c4ee90` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4ee94"></a> `00c4ee94` | `40 19 00 b4` | cbz x0,0x00c4f1bc | `CONDITIONAL_JUMP`
<a id="insn-00c4ee98"></a> `00c4ee98` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ee9c"></a> `00c4ee9c` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4eea0"></a> `00c4eea0` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4eea4"></a> `00c4eea4` | `29 05 80 52` | mov w9,#0x29 | `FALL_THROUGH`
<a id="insn-00c4eea8"></a> `00c4eea8` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c4eeac"></a> `00c4eeac` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00c4eeb0"></a> `00c4eeb0` | `a0 00 00 b4` | cbz x0,0x00c4eec4 | `CONDITIONAL_JUMP`
<a id="insn-00c4eeb4"></a> `00c4eeb4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c4eeb8"></a> `00c4eeb8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4eebc"></a> `00c4eebc` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00c4eec0"></a> `00c4eec0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c4eec4"></a> `00c4eec4` | `88 42 40 b9` | ldr w8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00c4eec8"></a> `00c4eec8` | `28 03 00 36` | tbz w8,#0x0,0x00c4ef2c | `CONDITIONAL_JUMP`
<a id="insn-00c4eecc"></a> `00c4eecc` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4eed0"></a> `00c4eed0` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4eed4"></a> `00c4eed4` | `0a 19 00 91` | add x10,x8,#0x6 | `FALL_THROUGH`
<a id="insn-00c4eed8"></a> `00c4eed8` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4eedc"></a> `00c4eedc` | `49 01 00 54` | b.ls 0x00c4ef04 | `CONDITIONAL_JUMP`
<a id="insn-00c4eee0"></a> `00c4eee0` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4eee4"></a> `00c4eee4` | `08 99 0f 91` | add x8,x8,#0x3e6 | `FALL_THROUGH`
<a id="insn-00c4eee8"></a> `00c4eee8` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4eeec"></a> `00c4eeec` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4eef0"></a> `00c4eef0` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4eef4"></a> `00c4eef4` | `37 31 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4eef8"></a> `00c4eef8` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4eefc"></a> `00c4eefc` | `40 16 00 b4` | cbz x0,0x00c4f1c4 | `CONDITIONAL_JUMP`
<a id="insn-00c4ef00"></a> `00c4ef00` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef04"></a> `00c4ef04` | `0a 64 8c 52` | mov w10,#0x6320 | `FALL_THROUGH`
<a id="insn-00c4ef08"></a> `00c4ef08` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4ef0c"></a> `00c4ef0c` | `69 8e 8e 52` | mov w9,#0x7473 | `FALL_THROUGH`
<a id="insn-00c4ef10"></a> `00c4ef10` | `ea cd ad 72` | movk w10,#0x6e6f, LSL #16 | `FALL_THROUGH`
<a id="insn-00c4ef14"></a> `00c4ef14` | `09 09 00 79` | strh w9,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00c4ef18"></a> `00c4ef18` | `0a 01 00 b9` | str w10,[x8] | `FALL_THROUGH`
<a id="insn-00c4ef1c"></a> `00c4ef1c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef20"></a> `00c4ef20` | `09 19 00 91` | add x9,x8,#0x6 | `FALL_THROUGH`
<a id="insn-00c4ef24"></a> `00c4ef24` | `88 42 40 b9` | ldr w8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00c4ef28"></a> `00c4ef28` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef2c"></a> `00c4ef2c` | `48 03 08 36` | tbz w8,#0x1,0x00c4ef94 | `CONDITIONAL_JUMP`
<a id="insn-00c4ef30"></a> `00c4ef30` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef34"></a> `00c4ef34` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4ef38"></a> `00c4ef38` | `0a 25 00 91` | add x10,x8,#0x9 | `FALL_THROUGH`
<a id="insn-00c4ef3c"></a> `00c4ef3c` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4ef40"></a> `00c4ef40` | `49 01 00 54` | b.ls 0x00c4ef68 | `CONDITIONAL_JUMP`
<a id="insn-00c4ef44"></a> `00c4ef44` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4ef48"></a> `00c4ef48` | `08 a5 0f 91` | add x8,x8,#0x3e9 | `FALL_THROUGH`
<a id="insn-00c4ef4c"></a> `00c4ef4c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4ef50"></a> `00c4ef50` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4ef54"></a> `00c4ef54` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4ef58"></a> `00c4ef58` | `1e 31 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4ef5c"></a> `00c4ef5c` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4ef60"></a> `00c4ef60` | `40 13 00 b4` | cbz x0,0x00c4f1c8 | `CONDITIONAL_JUMP`
<a id="insn-00c4ef64"></a> `00c4ef64` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef68"></a> `00c4ef68` | `69 b3 ff f0` | adrp x9,0x2bd000 | `FALL_THROUGH`
<a id="insn-00c4ef6c"></a> `00c4ef6c` | `29 8d 1a 91` | add x9,x9,#0x6a3 | `FALL_THROUGH`
<a id="insn-00c4ef70"></a> `00c4ef70` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4ef74"></a> `00c4ef74` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00c4ef78"></a> `00c4ef78` | `aa 0c 80 52` | mov w10,#0x65 | `FALL_THROUGH`
<a id="insn-00c4ef7c"></a> `00c4ef7c` | `0a 21 00 39` | strb w10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef80"></a> `00c4ef80` | `09 01 00 f9` | str x9,[x8] | `FALL_THROUGH`
<a id="insn-00c4ef84"></a> `00c4ef84` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef88"></a> `00c4ef88` | `09 25 00 91` | add x9,x8,#0x9 | `FALL_THROUGH`
<a id="insn-00c4ef8c"></a> `00c4ef8c` | `88 42 40 b9` | ldr w8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00c4ef90"></a> `00c4ef90` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef94"></a> `00c4ef94` | `28 03 10 36` | tbz w8,#0x2,0x00c4eff8 | `CONDITIONAL_JUMP`
<a id="insn-00c4ef98"></a> `00c4ef98` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4ef9c"></a> `00c4ef9c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4efa0"></a> `00c4efa0` | `0a 25 00 91` | add x10,x8,#0x9 | `FALL_THROUGH`
<a id="insn-00c4efa4"></a> `00c4efa4` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4efa8"></a> `00c4efa8` | `49 01 00 54` | b.ls 0x00c4efd0 | `CONDITIONAL_JUMP`
<a id="insn-00c4efac"></a> `00c4efac` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4efb0"></a> `00c4efb0` | `08 a5 0f 91` | add x8,x8,#0x3e9 | `FALL_THROUGH`
<a id="insn-00c4efb4"></a> `00c4efb4` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4efb8"></a> `00c4efb8` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4efbc"></a> `00c4efbc` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4efc0"></a> `00c4efc0` | `04 31 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4efc4"></a> `00c4efc4` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4efc8"></a> `00c4efc8` | `20 10 00 b4` | cbz x0,0x00c4f1cc | `CONDITIONAL_JUMP`
<a id="insn-00c4efcc"></a> `00c4efcc` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4efd0"></a> `00c4efd0` | `89 b3 ff 90` | adrp x9,0x2be000 | `FALL_THROUGH`
<a id="insn-00c4efd4"></a> `00c4efd4` | `29 35 2e 91` | add x9,x9,#0xb8d | `FALL_THROUGH`
<a id="insn-00c4efd8"></a> `00c4efd8` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4efdc"></a> `00c4efdc` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00c4efe0"></a> `00c4efe0` | `8a 0e 80 52` | mov w10,#0x74 | `FALL_THROUGH`
<a id="insn-00c4efe4"></a> `00c4efe4` | `0a 21 00 39` | strb w10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c4efe8"></a> `00c4efe8` | `09 01 00 f9` | str x9,[x8] | `FALL_THROUGH`
<a id="insn-00c4efec"></a> `00c4efec` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4eff0"></a> `00c4eff0` | `08 25 00 91` | add x8,x8,#0x9 | `FALL_THROUGH`
<a id="insn-00c4eff4"></a> `00c4eff4` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4eff8"></a> `00c4eff8` | `88 12 41 39` | ldrb w8,[x20, #0x44] | `FALL_THROUGH`
<a id="insn-00c4effc"></a> `00c4effc` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c4f000"></a> `00c4f000` | `a0 02 00 54` | b.eq 0x00c4f054 | `CONDITIONAL_JUMP`
<a id="insn-00c4f004"></a> `00c4f004` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c4f008"></a> `00c4f008` | `41 05 00 54` | b.ne 0x00c4f0b0 | `CONDITIONAL_JUMP`
<a id="insn-00c4f00c"></a> `00c4f00c` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f010"></a> `00c4f010` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f014"></a> `00c4f014` | `0a 09 00 91` | add x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c4f018"></a> `00c4f018` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4f01c"></a> `00c4f01c` | `49 01 00 54` | b.ls 0x00c4f044 | `CONDITIONAL_JUMP`
<a id="insn-00c4f020"></a> `00c4f020` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4f024"></a> `00c4f024` | `08 89 0f 91` | add x8,x8,#0x3e2 | `FALL_THROUGH`
<a id="insn-00c4f028"></a> `00c4f028` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4f02c"></a> `00c4f02c` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4f030"></a> `00c4f030` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4f034"></a> `00c4f034` | `e7 30 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4f038"></a> `00c4f038` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f03c"></a> `00c4f03c` | `a0 0c 00 b4` | cbz x0,0x00c4f1d0 | `CONDITIONAL_JUMP`
<a id="insn-00c4f040"></a> `00c4f040` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f044"></a> `00c4f044` | `09 c4 84 52` | mov w9,#0x2620 | `FALL_THROUGH`
<a id="insn-00c4f048"></a> `00c4f048` | `09 68 28 78` | strh w9,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c4f04c"></a> `00c4f04c` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c4f050"></a> `00c4f050` | `15 00 00 14` | b 0x00c4f0a4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c4f054"></a> `00c4f054` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f058"></a> `00c4f058` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f05c"></a> `00c4f05c` | `0a 0d 00 91` | add x10,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00c4f060"></a> `00c4f060` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4f064"></a> `00c4f064` | `49 01 00 54` | b.ls 0x00c4f08c | `CONDITIONAL_JUMP`
<a id="insn-00c4f068"></a> `00c4f068` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4f06c"></a> `00c4f06c` | `08 8d 0f 91` | add x8,x8,#0x3e3 | `FALL_THROUGH`
<a id="insn-00c4f070"></a> `00c4f070` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4f074"></a> `00c4f074` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4f078"></a> `00c4f078` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4f07c"></a> `00c4f07c` | `d5 30 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4f080"></a> `00c4f080` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f084"></a> `00c4f084` | `80 0a 00 b4` | cbz x0,0x00c4f1d4 | `CONDITIONAL_JUMP`
<a id="insn-00c4f088"></a> `00c4f088` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f08c"></a> `00c4f08c` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4f090"></a> `00c4f090` | `c9 04 80 52` | mov w9,#0x26 | `FALL_THROUGH`
<a id="insn-00c4f094"></a> `00c4f094` | `0a c4 84 52` | mov w10,#0x2620 | `FALL_THROUGH`
<a id="insn-00c4f098"></a> `00c4f098` | `09 09 00 39` | strb w9,[x8, #0x2] | `FALL_THROUGH`
<a id="insn-00c4f09c"></a> `00c4f09c` | `0a 01 00 79` | strh w10,[x8] | `FALL_THROUGH`
<a id="insn-00c4f0a0"></a> `00c4f0a0` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00c4f0a4"></a> `00c4f0a4` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f0a8"></a> `00c4f0a8` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00c4f0ac"></a> `00c4f0ac` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f0b0"></a> `00c4f0b0` | `95 1a 40 f9` | ldr x21,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00c4f0b4"></a> `00c4f0b4` | `f5 01 00 b4` | cbz x21,0x00c4f0f0 | `CONDITIONAL_JUMP`
<a id="insn-00c4f0b8"></a> `00c4f0b8` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c4f0bc"></a> `00c4f0bc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c4f0c0"></a> `00c4f0c0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4f0c4"></a> `00c4f0c4` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00c4f0c8"></a> `00c4f0c8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c4f0cc"></a> `00c4f0cc` | `a8 92 40 78` | ldurh w8,[x21, #0x9] | `FALL_THROUGH`
<a id="insn-00c4f0d0"></a> `00c4f0d0` | `08 05 1a 12` | and w8,w8,#0xc0 | `FALL_THROUGH`
<a id="insn-00c4f0d4"></a> `00c4f0d4` | `1f 01 01 71` | cmp w8,#0x40 | `FALL_THROUGH`
<a id="insn-00c4f0d8"></a> `00c4f0d8` | `c0 00 00 54` | b.eq 0x00c4f0f0 | `CONDITIONAL_JUMP`
<a id="insn-00c4f0dc"></a> `00c4f0dc` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c4f0e0"></a> `00c4f0e0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c4f0e4"></a> `00c4f0e4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4f0e8"></a> `00c4f0e8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00c4f0ec"></a> `00c4f0ec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c4f0f0"></a> `00c4f0f0` | `88 1e 40 f9` | ldr x8,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00c4f0f4"></a> `00c4f0f4` | `68 04 00 b4` | cbz x8,0x00c4f180 | `CONDITIONAL_JUMP`
<a id="insn-00c4f0f8"></a> `00c4f0f8` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f0fc"></a> `00c4f0fc` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f100"></a> `00c4f100` | `0a 29 00 91` | add x10,x8,#0xa | `FALL_THROUGH`
<a id="insn-00c4f104"></a> `00c4f104` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00c4f108"></a> `00c4f108` | `49 01 00 54` | b.ls 0x00c4f130 | `CONDITIONAL_JUMP`
<a id="insn-00c4f10c"></a> `00c4f10c` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c4f110"></a> `00c4f110` | `08 a9 0f 91` | add x8,x8,#0x3ea | `FALL_THROUGH`
<a id="insn-00c4f114"></a> `00c4f114` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c4f118"></a> `00c4f118` | `21 81 88 9a` | csel x1,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00c4f11c"></a> `00c4f11c` | `61 0a 00 f9` | str x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c4f120"></a> `00c4f120` | `ac 30 00 94` | bl 0x00c5b3d0 | `UNCONDITIONAL_CALL`
<a id="insn-00c4f124"></a> `00c4f124` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00c4f128"></a> `00c4f128` | `c0 04 00 b4` | cbz x0,0x00c4f1c0 | `CONDITIONAL_JUMP`
<a id="insn-00c4f12c"></a> `00c4f12c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f130"></a> `00c4f130` | `89 b3 ff b0` | adrp x9,0x2c0000 | `FALL_THROUGH`
<a id="insn-00c4f134"></a> `00c4f134` | `29 69 3b 91` | add x9,x9,#0xeda | `FALL_THROUGH`
<a id="insn-00c4f138"></a> `00c4f138` | `08 00 08 8b` | add x8,x0,x8 | `FALL_THROUGH`
<a id="insn-00c4f13c"></a> `00c4f13c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00c4f140"></a> `00c4f140` | `6a 0e 84 52` | mov w10,#0x2073 | `FALL_THROUGH`
<a id="insn-00c4f144"></a> `00c4f144` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4f148"></a> `00c4f148` | `0a 11 00 79` | strh w10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f14c"></a> `00c4f14c` | `09 01 00 f9` | str x9,[x8] | `FALL_THROUGH`
<a id="insn-00c4f150"></a> `00c4f150` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f154"></a> `00c4f154` | `94 1e 40 f9` | ldr x20,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00c4f158"></a> `00c4f158` | `08 29 00 91` | add x8,x8,#0xa | `FALL_THROUGH`
<a id="insn-00c4f15c"></a> `00c4f15c` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00c4f160"></a> `00c4f160` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c4f164"></a> `00c4f164` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c4f168"></a> `00c4f168` | `28 11 40 f9` | ldr x8,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00c4f16c"></a> `00c4f16c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c4f170"></a> `00c4f170` | `88 92 40 78` | ldurh w8,[x20, #0x9] | `FALL_THROUGH`
<a id="insn-00c4f174"></a> `00c4f174` | `08 05 1a 12` | and w8,w8,#0xc0 | `FALL_THROUGH`
<a id="insn-00c4f178"></a> `00c4f178` | `1f 01 01 71` | cmp w8,#0x40 | `FALL_THROUGH`
<a id="insn-00c4f17c"></a> `00c4f17c` | `c1 00 00 54` | b.ne 0x00c4f194 | `CONDITIONAL_JUMP`
<a id="insn-00c4f180"></a> `00c4f180` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c4f184"></a> `00c4f184` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c4f188"></a> `00c4f188` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c4f18c"></a> `00c4f18c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c4f190"></a> `00c4f190` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c4f194"></a> `00c4f194` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00c4f198"></a> `00c4f198` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c4f19c"></a> `00c4f19c` | `10 15 40 f9` | ldr x16,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00c4f1a0"></a> `00c4f1a0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c4f1a4"></a> `00c4f1a4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c4f1a8"></a> `00c4f1a8` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c4f1ac"></a> `00c4f1ac` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c4f1b0"></a> `00c4f1b0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c4f1b4"></a> `00c4f1b4` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`
<a id="insn-00c4f1b8"></a> `00c4f1b8` | `ae 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1bc"></a> `00c4f1bc` | `ad 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1c0"></a> `00c4f1c0` | `ac 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1c4"></a> `00c4f1c4` | `ab 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1c8"></a> `00c4f1c8` | `aa 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1cc"></a> `00c4f1cc` | `a9 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1d0"></a> `00c4f1d0` | `a8 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`
<a id="insn-00c4f1d4"></a> `00c4f1d4` | `a7 34 00 94` | bl 0x00c5c470 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c4eddc`](#insn-00c4eddc) 範囲 `[['00c4eddc', '00c4ee17']]`
  - `CONDITIONAL_JUMP` [`00c4ee14`](#insn-00c4ee14) → [`00c4ee40`](#insn-00c4ee40)
  - `FALL_THROUGH` [`00c4ee14`](#insn-00c4ee14) → [`00c4ee18`](#insn-00c4ee18)
- ブロック [`00c4ee18`](#insn-00c4ee18) 範囲 `[['00c4ee18', '00c4ee37']]`
  - `CONDITIONAL_JUMP` [`00c4ee34`](#insn-00c4ee34) → [`00c4f1b8`](#insn-00c4f1b8)
  - `FALL_THROUGH` [`00c4ee34`](#insn-00c4ee34) → [`00c4ee38`](#insn-00c4ee38)
- ブロック [`00c4ee38`](#insn-00c4ee38) 範囲 `[['00c4ee38', '00c4ee3f']]`
  - `FALL_THROUGH` [`00c4ee3c`](#insn-00c4ee3c) → [`00c4ee40`](#insn-00c4ee40)
- ブロック [`00c4ee40`](#insn-00c4ee40) 範囲 `[['00c4ee40', '00c4ee77']]`
  - `CONDITIONAL_JUMP` [`00c4ee74`](#insn-00c4ee74) → [`00c4eea0`](#insn-00c4eea0)
  - `FALL_THROUGH` [`00c4ee74`](#insn-00c4ee74) → [`00c4ee78`](#insn-00c4ee78)
- ブロック [`00c4ee78`](#insn-00c4ee78) 範囲 `[['00c4ee78', '00c4ee97']]`
  - `CONDITIONAL_JUMP` [`00c4ee94`](#insn-00c4ee94) → [`00c4f1bc`](#insn-00c4f1bc)
  - `FALL_THROUGH` [`00c4ee94`](#insn-00c4ee94) → [`00c4ee98`](#insn-00c4ee98)
- ブロック [`00c4ee98`](#insn-00c4ee98) 範囲 `[['00c4ee98', '00c4ee9f']]`
  - `FALL_THROUGH` [`00c4ee9c`](#insn-00c4ee9c) → [`00c4eea0`](#insn-00c4eea0)
- ブロック [`00c4eea0`](#insn-00c4eea0) 範囲 `[['00c4eea0', '00c4eeb3']]`
  - `CONDITIONAL_JUMP` [`00c4eeb0`](#insn-00c4eeb0) → [`00c4eec4`](#insn-00c4eec4)
  - `FALL_THROUGH` [`00c4eeb0`](#insn-00c4eeb0) → [`00c4eeb4`](#insn-00c4eeb4)
- ブロック [`00c4eeb4`](#insn-00c4eeb4) 範囲 `[['00c4eeb4', '00c4eec3']]`
  - `FALL_THROUGH` [`00c4eec0`](#insn-00c4eec0) → [`00c4eec4`](#insn-00c4eec4)
- ブロック [`00c4eec4`](#insn-00c4eec4) 範囲 `[['00c4eec4', '00c4eecb']]`
  - `CONDITIONAL_JUMP` [`00c4eec8`](#insn-00c4eec8) → [`00c4ef2c`](#insn-00c4ef2c)
  - `FALL_THROUGH` [`00c4eec8`](#insn-00c4eec8) → [`00c4eecc`](#insn-00c4eecc)
- ブロック [`00c4eecc`](#insn-00c4eecc) 範囲 `[['00c4eecc', '00c4eedf']]`
  - `CONDITIONAL_JUMP` [`00c4eedc`](#insn-00c4eedc) → [`00c4ef04`](#insn-00c4ef04)
  - `FALL_THROUGH` [`00c4eedc`](#insn-00c4eedc) → [`00c4eee0`](#insn-00c4eee0)
- ブロック [`00c4eee0`](#insn-00c4eee0) 範囲 `[['00c4eee0', '00c4eeff']]`
  - `CONDITIONAL_JUMP` [`00c4eefc`](#insn-00c4eefc) → [`00c4f1c4`](#insn-00c4f1c4)
  - `FALL_THROUGH` [`00c4eefc`](#insn-00c4eefc) → [`00c4ef00`](#insn-00c4ef00)
- ブロック [`00c4ef00`](#insn-00c4ef00) 範囲 `[['00c4ef00', '00c4ef03']]`
  - `FALL_THROUGH` [`00c4ef00`](#insn-00c4ef00) → [`00c4ef04`](#insn-00c4ef04)
- ブロック [`00c4ef04`](#insn-00c4ef04) 範囲 `[['00c4ef04', '00c4ef2b']]`
  - `FALL_THROUGH` [`00c4ef28`](#insn-00c4ef28) → [`00c4ef2c`](#insn-00c4ef2c)
- ブロック [`00c4ef2c`](#insn-00c4ef2c) 範囲 `[['00c4ef2c', '00c4ef2f']]`
  - `CONDITIONAL_JUMP` [`00c4ef2c`](#insn-00c4ef2c) → [`00c4ef94`](#insn-00c4ef94)
  - `FALL_THROUGH` [`00c4ef2c`](#insn-00c4ef2c) → [`00c4ef30`](#insn-00c4ef30)
- ブロック [`00c4ef30`](#insn-00c4ef30) 範囲 `[['00c4ef30', '00c4ef43']]`
  - `CONDITIONAL_JUMP` [`00c4ef40`](#insn-00c4ef40) → [`00c4ef68`](#insn-00c4ef68)
  - `FALL_THROUGH` [`00c4ef40`](#insn-00c4ef40) → [`00c4ef44`](#insn-00c4ef44)
- ブロック [`00c4ef44`](#insn-00c4ef44) 範囲 `[['00c4ef44', '00c4ef63']]`
  - `CONDITIONAL_JUMP` [`00c4ef60`](#insn-00c4ef60) → [`00c4f1c8`](#insn-00c4f1c8)
  - `FALL_THROUGH` [`00c4ef60`](#insn-00c4ef60) → [`00c4ef64`](#insn-00c4ef64)
- ブロック [`00c4ef64`](#insn-00c4ef64) 範囲 `[['00c4ef64', '00c4ef67']]`
  - `FALL_THROUGH` [`00c4ef64`](#insn-00c4ef64) → [`00c4ef68`](#insn-00c4ef68)
- ブロック [`00c4ef68`](#insn-00c4ef68) 範囲 `[['00c4ef68', '00c4ef93']]`
  - `FALL_THROUGH` [`00c4ef90`](#insn-00c4ef90) → [`00c4ef94`](#insn-00c4ef94)
- ブロック [`00c4ef94`](#insn-00c4ef94) 範囲 `[['00c4ef94', '00c4ef97']]`
  - `CONDITIONAL_JUMP` [`00c4ef94`](#insn-00c4ef94) → [`00c4eff8`](#insn-00c4eff8)
  - `FALL_THROUGH` [`00c4ef94`](#insn-00c4ef94) → [`00c4ef98`](#insn-00c4ef98)
- ブロック [`00c4ef98`](#insn-00c4ef98) 範囲 `[['00c4ef98', '00c4efab']]`
  - `CONDITIONAL_JUMP` [`00c4efa8`](#insn-00c4efa8) → [`00c4efd0`](#insn-00c4efd0)
  - `FALL_THROUGH` [`00c4efa8`](#insn-00c4efa8) → [`00c4efac`](#insn-00c4efac)
- ブロック [`00c4efac`](#insn-00c4efac) 範囲 `[['00c4efac', '00c4efcb']]`
  - `CONDITIONAL_JUMP` [`00c4efc8`](#insn-00c4efc8) → [`00c4f1cc`](#insn-00c4f1cc)
  - `FALL_THROUGH` [`00c4efc8`](#insn-00c4efc8) → [`00c4efcc`](#insn-00c4efcc)
- ブロック [`00c4efcc`](#insn-00c4efcc) 範囲 `[['00c4efcc', '00c4efcf']]`
  - `FALL_THROUGH` [`00c4efcc`](#insn-00c4efcc) → [`00c4efd0`](#insn-00c4efd0)
- ブロック [`00c4efd0`](#insn-00c4efd0) 範囲 `[['00c4efd0', '00c4eff7']]`
  - `FALL_THROUGH` [`00c4eff4`](#insn-00c4eff4) → [`00c4eff8`](#insn-00c4eff8)
- ブロック [`00c4eff8`](#insn-00c4eff8) 範囲 `[['00c4eff8', '00c4f003']]`
  - `CONDITIONAL_JUMP` [`00c4f000`](#insn-00c4f000) → [`00c4f054`](#insn-00c4f054)
  - `FALL_THROUGH` [`00c4f000`](#insn-00c4f000) → [`00c4f004`](#insn-00c4f004)
- ブロック [`00c4f004`](#insn-00c4f004) 範囲 `[['00c4f004', '00c4f00b']]`
  - `CONDITIONAL_JUMP` [`00c4f008`](#insn-00c4f008) → [`00c4f0b0`](#insn-00c4f0b0)
  - `FALL_THROUGH` [`00c4f008`](#insn-00c4f008) → [`00c4f00c`](#insn-00c4f00c)
- ブロック [`00c4f00c`](#insn-00c4f00c) 範囲 `[['00c4f00c', '00c4f01f']]`
  - `CONDITIONAL_JUMP` [`00c4f01c`](#insn-00c4f01c) → [`00c4f044`](#insn-00c4f044)
  - `FALL_THROUGH` [`00c4f01c`](#insn-00c4f01c) → [`00c4f020`](#insn-00c4f020)
- ブロック [`00c4f020`](#insn-00c4f020) 範囲 `[['00c4f020', '00c4f03f']]`
  - `CONDITIONAL_JUMP` [`00c4f03c`](#insn-00c4f03c) → [`00c4f1d0`](#insn-00c4f1d0)
  - `FALL_THROUGH` [`00c4f03c`](#insn-00c4f03c) → [`00c4f040`](#insn-00c4f040)
- ブロック [`00c4f040`](#insn-00c4f040) 範囲 `[['00c4f040', '00c4f043']]`
  - `FALL_THROUGH` [`00c4f040`](#insn-00c4f040) → [`00c4f044`](#insn-00c4f044)
- ブロック [`00c4f044`](#insn-00c4f044) 範囲 `[['00c4f044', '00c4f053']]`
  - `UNCONDITIONAL_JUMP` [`00c4f050`](#insn-00c4f050) → [`00c4f0a4`](#insn-00c4f0a4)
- ブロック [`00c4f054`](#insn-00c4f054) 範囲 `[['00c4f054', '00c4f067']]`
  - `CONDITIONAL_JUMP` [`00c4f064`](#insn-00c4f064) → [`00c4f08c`](#insn-00c4f08c)
  - `FALL_THROUGH` [`00c4f064`](#insn-00c4f064) → [`00c4f068`](#insn-00c4f068)
- ブロック [`00c4f068`](#insn-00c4f068) 範囲 `[['00c4f068', '00c4f087']]`
  - `CONDITIONAL_JUMP` [`00c4f084`](#insn-00c4f084) → [`00c4f1d4`](#insn-00c4f1d4)
  - `FALL_THROUGH` [`00c4f084`](#insn-00c4f084) → [`00c4f088`](#insn-00c4f088)
- ブロック [`00c4f088`](#insn-00c4f088) 範囲 `[['00c4f088', '00c4f08b']]`
  - `FALL_THROUGH` [`00c4f088`](#insn-00c4f088) → [`00c4f08c`](#insn-00c4f08c)
- ブロック [`00c4f08c`](#insn-00c4f08c) 範囲 `[['00c4f08c', '00c4f0a3']]`
  - `FALL_THROUGH` [`00c4f0a0`](#insn-00c4f0a0) → [`00c4f0a4`](#insn-00c4f0a4)
- ブロック [`00c4f0a4`](#insn-00c4f0a4) 範囲 `[['00c4f0a4', '00c4f0af']]`
  - `FALL_THROUGH` [`00c4f0ac`](#insn-00c4f0ac) → [`00c4f0b0`](#insn-00c4f0b0)
- ブロック [`00c4f0b0`](#insn-00c4f0b0) 範囲 `[['00c4f0b0', '00c4f0b7']]`
  - `CONDITIONAL_JUMP` [`00c4f0b4`](#insn-00c4f0b4) → [`00c4f0f0`](#insn-00c4f0f0)
  - `FALL_THROUGH` [`00c4f0b4`](#insn-00c4f0b4) → [`00c4f0b8`](#insn-00c4f0b8)
- ブロック [`00c4f0b8`](#insn-00c4f0b8) 範囲 `[['00c4f0b8', '00c4f0db']]`
  - `CONDITIONAL_JUMP` [`00c4f0d8`](#insn-00c4f0d8) → [`00c4f0f0`](#insn-00c4f0f0)
  - `FALL_THROUGH` [`00c4f0d8`](#insn-00c4f0d8) → [`00c4f0dc`](#insn-00c4f0dc)
- ブロック [`00c4f0dc`](#insn-00c4f0dc) 範囲 `[['00c4f0dc', '00c4f0ef']]`
  - `FALL_THROUGH` [`00c4f0ec`](#insn-00c4f0ec) → [`00c4f0f0`](#insn-00c4f0f0)
- ブロック [`00c4f0f0`](#insn-00c4f0f0) 範囲 `[['00c4f0f0', '00c4f0f7']]`
  - `CONDITIONAL_JUMP` [`00c4f0f4`](#insn-00c4f0f4) → [`00c4f180`](#insn-00c4f180)
  - `FALL_THROUGH` [`00c4f0f4`](#insn-00c4f0f4) → [`00c4f0f8`](#insn-00c4f0f8)
- ブロック [`00c4f0f8`](#insn-00c4f0f8) 範囲 `[['00c4f0f8', '00c4f10b']]`
  - `CONDITIONAL_JUMP` [`00c4f108`](#insn-00c4f108) → [`00c4f130`](#insn-00c4f130)
  - `FALL_THROUGH` [`00c4f108`](#insn-00c4f108) → [`00c4f10c`](#insn-00c4f10c)
- ブロック [`00c4f10c`](#insn-00c4f10c) 範囲 `[['00c4f10c', '00c4f12b']]`
  - `CONDITIONAL_JUMP` [`00c4f128`](#insn-00c4f128) → [`00c4f1c0`](#insn-00c4f1c0)
  - `FALL_THROUGH` [`00c4f128`](#insn-00c4f128) → [`00c4f12c`](#insn-00c4f12c)
- ブロック [`00c4f12c`](#insn-00c4f12c) 範囲 `[['00c4f12c', '00c4f12f']]`
  - `FALL_THROUGH` [`00c4f12c`](#insn-00c4f12c) → [`00c4f130`](#insn-00c4f130)
- ブロック [`00c4f130`](#insn-00c4f130) 範囲 `[['00c4f130', '00c4f17f']]`
  - `CONDITIONAL_JUMP` [`00c4f17c`](#insn-00c4f17c) → [`00c4f194`](#insn-00c4f194)
  - `FALL_THROUGH` [`00c4f17c`](#insn-00c4f17c) → [`00c4f180`](#insn-00c4f180)
- ブロック [`00c4f180`](#insn-00c4f180) 範囲 `[['00c4f180', '00c4f193']]`
- ブロック [`00c4f194`](#insn-00c4f194) 範囲 `[['00c4f194', '00c4f1b7']]`
- ブロック [`00c4f1b8`](#insn-00c4f1b8) 範囲 `[['00c4f1b8', '00c4f1bb']]`
- ブロック [`00c4f1bc`](#insn-00c4f1bc) 範囲 `[['00c4f1bc', '00c4f1bf']]`
- ブロック [`00c4f1c0`](#insn-00c4f1c0) 範囲 `[['00c4f1c0', '00c4f1c3']]`
- ブロック [`00c4f1c4`](#insn-00c4f1c4) 範囲 `[['00c4f1c4', '00c4f1c7']]`
- ブロック [`00c4f1c8`](#insn-00c4f1c8) 範囲 `[['00c4f1c8', '00c4f1cb']]`
- ブロック [`00c4f1cc`](#insn-00c4f1cc) 範囲 `[['00c4f1cc', '00c4f1cf']]`
- ブロック [`00c4f1d0`](#insn-00c4f1d0) 範囲 `[['00c4f1d0', '00c4f1d3']]`
- ブロック [`00c4f1d4`](#insn-00c4f1d4) 範囲 `[['00c4f1d4', '00c4f1d7']]`

## 命令位置別の参照

- [`00c4ede0`](#insn-00c4ede0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ede4`](#insn-00c4ede4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ede8`](#insn-00c4ede8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee14`](#insn-00c4ee14) → [`00c4ee40`](#insn-00c4ee40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee2c`](#insn-00c4ee2c) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee34`](#insn-00c4ee34) → [`00c4f1b8`](#insn-00c4f1b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee54`](#insn-00c4ee54) → [`00c46458`](../00c46/00c46458.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c46458` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee74`](#insn-00c4ee74) → [`00c4eea0`](#insn-00c4eea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee8c`](#insn-00c4ee8c) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4ee94`](#insn-00c4ee94) → [`00c4f1bc`](#insn-00c4f1bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4eeb0`](#insn-00c4eeb0) → [`00c4eec4`](#insn-00c4eec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4eec8`](#insn-00c4eec8) → [`00c4ef2c`](#insn-00c4ef2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4eedc`](#insn-00c4eedc) → [`00c4ef04`](#insn-00c4ef04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4eef4`](#insn-00c4eef4) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4eefc`](#insn-00c4eefc) → [`00c4f1c4`](#insn-00c4f1c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ef2c`](#insn-00c4ef2c) → [`00c4ef94`](#insn-00c4ef94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ef40`](#insn-00c4ef40) → [`00c4ef68`](#insn-00c4ef68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ef58`](#insn-00c4ef58) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4ef60`](#insn-00c4ef60) → [`00c4f1c8`](#insn-00c4f1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4ef74`](#insn-00c4ef74) → `002bd6a3`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c4ef94`](#insn-00c4ef94) → [`00c4eff8`](#insn-00c4eff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4efa8`](#insn-00c4efa8) → [`00c4efd0`](#insn-00c4efd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4efc0`](#insn-00c4efc0) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4efc8`](#insn-00c4efc8) → [`00c4f1cc`](#insn-00c4f1cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4efdc`](#insn-00c4efdc) → `002beb8d`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c4f000`](#insn-00c4f000) → [`00c4f054`](#insn-00c4f054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f008`](#insn-00c4f008) → [`00c4f0b0`](#insn-00c4f0b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f01c`](#insn-00c4f01c) → [`00c4f044`](#insn-00c4f044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f034`](#insn-00c4f034) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4f03c`](#insn-00c4f03c) → [`00c4f1d0`](#insn-00c4f1d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f050`](#insn-00c4f050) → [`00c4f0a4`](#insn-00c4f0a4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f064`](#insn-00c4f064) → [`00c4f08c`](#insn-00c4f08c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f07c`](#insn-00c4f07c) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4f084`](#insn-00c4f084) → [`00c4f1d4`](#insn-00c4f1d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f0b4`](#insn-00c4f0b4) → [`00c4f0f0`](#insn-00c4f0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f0d8`](#insn-00c4f0d8) → [`00c4f0f0`](#insn-00c4f0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f0f4`](#insn-00c4f0f4) → [`00c4f180`](#insn-00c4f180) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f108`](#insn-00c4f108) → [`00c4f130`](#insn-00c4f130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f120`](#insn-00c4f120) → [`00c5b3d0`](../00c5b/00c5b3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b3d0` · 推定シンボル `None` · 推定型 `None`
- [`00c4f128`](#insn-00c4f128) → [`00c4f1c0`](#insn-00c4f1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f13c`](#insn-00c4f13c) → `002c0eda`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c4f17c`](#insn-00c4f17c) → [`00c4f194`](#insn-00c4f194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f180`](#insn-00c4f180) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f184`](#insn-00c4f184) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f188`](#insn-00c4f188) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1a4`](#insn-00c4f1a4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1a8`](#insn-00c4f1a8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1ac`](#insn-00c4f1ac) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1b8`](#insn-00c4f1b8) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1bc`](#insn-00c4f1bc) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1c0`](#insn-00c4f1c0) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1c4`](#insn-00c4f1c4) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1c8`](#insn-00c4f1c8) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1cc`](#insn-00c4f1cc) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1d0`](#insn-00c4f1d0) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`
- [`00c4f1d4`](#insn-00c4f1d4) → [`00c5c470`](../00c5c/00c5c470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c470` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c4ede0`](#insn-00c4ede0)

~~~json
{
  "source": "00c4ede0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ede4`](#insn-00c4ede4)

~~~json
{
  "source": "00c4ede4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ede8`](#insn-00c4ede8)

~~~json
{
  "source": "00c4ede8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ee14`](#insn-00c4ee14)

~~~json
{
  "source": "00c4ee14",
  "target": "00c4ee40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ee2c`](#insn-00c4ee2c)

~~~json
{
  "source": "00c4ee2c",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4ee34`](#insn-00c4ee34)

~~~json
{
  "source": "00c4ee34",
  "target": "00c4f1b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ee54`](#insn-00c4ee54)

~~~json
{
  "source": "00c4ee54",
  "target": "00c46458",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4ee74`](#insn-00c4ee74)

~~~json
{
  "source": "00c4ee74",
  "target": "00c4eea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ee8c`](#insn-00c4ee8c)

~~~json
{
  "source": "00c4ee8c",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4ee94`](#insn-00c4ee94)

~~~json
{
  "source": "00c4ee94",
  "target": "00c4f1bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4eeb0`](#insn-00c4eeb0)

~~~json
{
  "source": "00c4eeb0",
  "target": "00c4eec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4eec8`](#insn-00c4eec8)

~~~json
{
  "source": "00c4eec8",
  "target": "00c4ef2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4eedc`](#insn-00c4eedc)

~~~json
{
  "source": "00c4eedc",
  "target": "00c4ef04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4eef4`](#insn-00c4eef4)

~~~json
{
  "source": "00c4eef4",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4eefc`](#insn-00c4eefc)

~~~json
{
  "source": "00c4eefc",
  "target": "00c4f1c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ef2c`](#insn-00c4ef2c)

~~~json
{
  "source": "00c4ef2c",
  "target": "00c4ef94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ef40`](#insn-00c4ef40)

~~~json
{
  "source": "00c4ef40",
  "target": "00c4ef68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ef58`](#insn-00c4ef58)

~~~json
{
  "source": "00c4ef58",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4ef60`](#insn-00c4ef60)

~~~json
{
  "source": "00c4ef60",
  "target": "00c4f1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4ef74`](#insn-00c4ef74)

~~~json
{
  "source": "00c4ef74",
  "target": "002bd6a3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bd6a3",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "20766f6c6174696c6500",
  "capture_start": "002bd6a3",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00c4ef94`](#insn-00c4ef94)

~~~json
{
  "source": "00c4ef94",
  "target": "00c4eff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4efa8`](#insn-00c4efa8)

~~~json
{
  "source": "00c4efa8",
  "target": "00c4efd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4efc0`](#insn-00c4efc0)

~~~json
{
  "source": "00c4efc0",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4efc8`](#insn-00c4efc8)

~~~json
{
  "source": "00c4efc8",
  "target": "00c4f1cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4efdc`](#insn-00c4efdc)

~~~json
{
  "source": "00c4efdc",
  "target": "002beb8d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002beb8d",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "20726573747269637400",
  "capture_start": "002beb8d",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00c4f000`](#insn-00c4f000)

~~~json
{
  "source": "00c4f000",
  "target": "00c4f054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f008`](#insn-00c4f008)

~~~json
{
  "source": "00c4f008",
  "target": "00c4f0b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f01c`](#insn-00c4f01c)

~~~json
{
  "source": "00c4f01c",
  "target": "00c4f044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f034`](#insn-00c4f034)

~~~json
{
  "source": "00c4f034",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f03c`](#insn-00c4f03c)

~~~json
{
  "source": "00c4f03c",
  "target": "00c4f1d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f050`](#insn-00c4f050)

~~~json
{
  "source": "00c4f050",
  "target": "00c4f0a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f064`](#insn-00c4f064)

~~~json
{
  "source": "00c4f064",
  "target": "00c4f08c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f07c`](#insn-00c4f07c)

~~~json
{
  "source": "00c4f07c",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f084`](#insn-00c4f084)

~~~json
{
  "source": "00c4f084",
  "target": "00c4f1d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f0b4`](#insn-00c4f0b4)

~~~json
{
  "source": "00c4f0b4",
  "target": "00c4f0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f0d8`](#insn-00c4f0d8)

~~~json
{
  "source": "00c4f0d8",
  "target": "00c4f0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f0f4`](#insn-00c4f0f4)

~~~json
{
  "source": "00c4f0f4",
  "target": "00c4f180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f108`](#insn-00c4f108)

~~~json
{
  "source": "00c4f108",
  "target": "00c4f130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f120`](#insn-00c4f120)

~~~json
{
  "source": "00c4f120",
  "target": "00c5b3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f128`](#insn-00c4f128)

~~~json
{
  "source": "00c4f128",
  "target": "00c4f1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f13c`](#insn-00c4f13c)

~~~json
{
  "source": "00c4f13c",
  "target": "002c0eda",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c0eda",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "2072657175697265732000",
  "capture_start": "002c0eda",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00c4f17c`](#insn-00c4f17c)

~~~json
{
  "source": "00c4f17c",
  "target": "00c4f194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f180`](#insn-00c4f180)

~~~json
{
  "source": "00c4f180",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f184`](#insn-00c4f184)

~~~json
{
  "source": "00c4f184",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f188`](#insn-00c4f188)

~~~json
{
  "source": "00c4f188",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f1a4`](#insn-00c4f1a4)

~~~json
{
  "source": "00c4f1a4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f1a8`](#insn-00c4f1a8)

~~~json
{
  "source": "00c4f1a8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f1ac`](#insn-00c4f1ac)

~~~json
{
  "source": "00c4f1ac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c4f1b8`](#insn-00c4f1b8)

~~~json
{
  "source": "00c4f1b8",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1bc`](#insn-00c4f1bc)

~~~json
{
  "source": "00c4f1bc",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1c0`](#insn-00c4f1c0)

~~~json
{
  "source": "00c4f1c0",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1c4`](#insn-00c4f1c4)

~~~json
{
  "source": "00c4f1c4",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1c8`](#insn-00c4f1c8)

~~~json
{
  "source": "00c4f1c8",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1cc`](#insn-00c4f1cc)

~~~json
{
  "source": "00c4f1cc",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1d0`](#insn-00c4f1d0)

~~~json
{
  "source": "00c4f1d0",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c4f1d4`](#insn-00c4f1d4)

~~~json
{
  "source": "00c4f1d4",
  "target": "00c5c470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
