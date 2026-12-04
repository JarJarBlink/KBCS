# 00accf3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acccb8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acc/00acccb8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-6572685b7a4de0f106fd3e30db9fdcf6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00accf3c",
  "name": "FUN_00accf3c",
  "size": 212,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6e114069a72930e5cb5105f7e5ef6ffab38ff9d9d66337474cb66cabaa6b5b60",
  "source_text_sha256": "6e114069a72930e5cb5105f7e5ef6ffab38ff9d9d66337474cb66cabaa6b5b60",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00accf3c",
        "00acd00b"
      ],
      [
        "00acd030",
        "00acd033"
      ]
    ],
    "bytes_sha256": "2dad679230389c9be4d4cdbdfb480b5b0692edb37ccedd5bcd449fc87805be01",
    "instruction_count": 53,
    "instruction_bytes": 212,
    "body_bytes": 212,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c54ff0](../00c54/00c54ff0.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1004 bytes

~~~c

void FUN_00accf3c(long param_1,undefined8 param_2)

{
  undefined8 *puVar1;
  long *plVar2;
  undefined8 *puVar3;
  long *plVar4;
  long lVar5;
  long lVar6;
  long lVar7;
  
  lVar5 = tpidr_el0;
  lVar7 = *(long *)(lVar5 + 0x28);
  if (*(char *)(param_1 + 0x28) != '\0') {
    puVar3 = *(undefined8 **)(param_1 + 0x48);
    for (puVar1 = *(undefined8 **)(param_1 + 0x40); puVar1 != puVar3; puVar1 = puVar1 + 2) {
      plVar2 = (long *)*puVar1;
      plVar4 = (long *)puVar1[1];
      if (plVar4 != (long *)0x0) {
        FUN_00c54ff0(1,plVar4 + 1);
      }
      (**(code **)(*plVar2 + 8))(plVar2,param_2);
      if ((plVar4 != (long *)0x0) &&
         (lVar6 = FUN_00c55020(0xffffffffffffffff,plVar4 + 1), lVar6 == 0)) {
        (**(code **)(*plVar4 + 0x10))(plVar4);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
      }
    }
  }
  if (*(long *)(lVar5 + 0x28) == lVar7) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00accf3c"></a> `00accf3c` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00accf40"></a> `00accf40` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00accf44"></a> `00accf44` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00accf48"></a> `00accf48` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00accf4c"></a> `00accf4c` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00accf50"></a> `00accf50` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00accf54"></a> `00accf54` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00accf58"></a> `00accf58` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00accf5c"></a> `00accf5c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00accf60"></a> `00accf60` | `08 a0 40 39` | ldrb w8,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00accf64"></a> `00accf64` | `08 04 00 34` | cbz w8,0x00accfe4 | `CONDITIONAL_JUMP`
<a id="insn-00accf68"></a> `00accf68` | `17 60 44 a9` | ldp x23,x24,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00accf6c"></a> `00accf6c` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00accf70"></a> `00accf70` | `a0 03 00 54` | b.eq 0x00accfe4 | `CONDITIONAL_JUMP`
<a id="insn-00accf74"></a> `00accf74` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00accf78"></a> `00accf78` | `04 00 00 14` | b 0x00accf88 | `UNCONDITIONAL_JUMP`
<a id="insn-00accf7c"></a> `00accf7c` | `f7 42 00 91` | add x23,x23,#0x10 | `FALL_THROUGH`
<a id="insn-00accf80"></a> `00accf80` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00accf84"></a> `00accf84` | `00 03 00 54` | b.eq 0x00accfe4 | `CONDITIONAL_JUMP`
<a id="insn-00accf88"></a> `00accf88` | `f5 52 40 a9` | ldp x21,x20,[x23] | `FALL_THROUGH`
<a id="insn-00accf8c"></a> `00accf8c` | `f5 d3 00 a9` | stp x21,x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00accf90"></a> `00accf90` | `94 00 00 b4` | cbz x20,0x00accfa0 | `CONDITIONAL_JUMP`
<a id="insn-00accf94"></a> `00accf94` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00accf98"></a> `00accf98` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00accf9c"></a> `00accf9c` | `15 20 06 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-00accfa0"></a> `00accfa0` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00accfa4"></a> `00accfa4` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00accfa8"></a> `00accfa8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00accfac"></a> `00accfac` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00accfb0"></a> `00accfb0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00accfb4"></a> `00accfb4` | `54 fe ff b4` | cbz x20,0x00accf7c | `CONDITIONAL_JUMP`
<a id="insn-00accfb8"></a> `00accfb8` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00accfbc"></a> `00accfbc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00accfc0"></a> `00accfc0` | `18 20 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00accfc4"></a> `00accfc4` | `c0 fd ff b5` | cbnz x0,0x00accf7c | `CONDITIONAL_JUMP`
<a id="insn-00accfc8"></a> `00accfc8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00accfcc"></a> `00accfcc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00accfd0"></a> `00accfd0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00accfd4"></a> `00accfd4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00accfd8"></a> `00accfd8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00accfdc"></a> `00accfdc` | `75 30 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00accfe0"></a> `00accfe0` | `e7 ff ff 17` | b 0x00accf7c | `UNCONDITIONAL_JUMP`
<a id="insn-00accfe4"></a> `00accfe4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00accfe8"></a> `00accfe8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00accfec"></a> `00accfec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00accff0"></a> `00accff0` | `01 02 00 54` | b.ne 0x00acd030 | `CONDITIONAL_JUMP`
<a id="insn-00accff4"></a> `00accff4` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00accff8"></a> `00accff8` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00accffc"></a> `00accffc` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acd000"></a> `00acd000` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acd004"></a> `00acd004` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00acd008"></a> `00acd008` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acd030"></a> `00acd030` | `78 30 06 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00accf3c`](#insn-00accf3c) 範囲 `[['00accf3c', '00accf67']]`
  - `CONDITIONAL_JUMP` [`00accf64`](#insn-00accf64) → [`00accfe4`](#insn-00accfe4)
  - `FALL_THROUGH` [`00accf64`](#insn-00accf64) → [`00accf68`](#insn-00accf68)
- ブロック [`00accf68`](#insn-00accf68) 範囲 `[['00accf68', '00accf73']]`
  - `CONDITIONAL_JUMP` [`00accf70`](#insn-00accf70) → [`00accfe4`](#insn-00accfe4)
  - `FALL_THROUGH` [`00accf70`](#insn-00accf70) → [`00accf74`](#insn-00accf74)
- ブロック [`00accf74`](#insn-00accf74) 範囲 `[['00accf74', '00accf7b']]`
  - `UNCONDITIONAL_JUMP` [`00accf78`](#insn-00accf78) → [`00accf88`](#insn-00accf88)
- ブロック [`00accf7c`](#insn-00accf7c) 範囲 `[['00accf7c', '00accf87']]`
  - `CONDITIONAL_JUMP` [`00accf84`](#insn-00accf84) → [`00accfe4`](#insn-00accfe4)
  - `FALL_THROUGH` [`00accf84`](#insn-00accf84) → [`00accf88`](#insn-00accf88)
- ブロック [`00accf88`](#insn-00accf88) 範囲 `[['00accf88', '00accf93']]`
  - `CONDITIONAL_JUMP` [`00accf90`](#insn-00accf90) → [`00accfa0`](#insn-00accfa0)
  - `FALL_THROUGH` [`00accf90`](#insn-00accf90) → [`00accf94`](#insn-00accf94)
- ブロック [`00accf94`](#insn-00accf94) 範囲 `[['00accf94', '00accf9f']]`
  - `FALL_THROUGH` [`00accf9c`](#insn-00accf9c) → [`00accfa0`](#insn-00accfa0)
- ブロック [`00accfa0`](#insn-00accfa0) 範囲 `[['00accfa0', '00accfb7']]`
  - `CONDITIONAL_JUMP` [`00accfb4`](#insn-00accfb4) → [`00accf7c`](#insn-00accf7c)
  - `FALL_THROUGH` [`00accfb4`](#insn-00accfb4) → [`00accfb8`](#insn-00accfb8)
- ブロック [`00accfb8`](#insn-00accfb8) 範囲 `[['00accfb8', '00accfc7']]`
  - `CONDITIONAL_JUMP` [`00accfc4`](#insn-00accfc4) → [`00accf7c`](#insn-00accf7c)
  - `FALL_THROUGH` [`00accfc4`](#insn-00accfc4) → [`00accfc8`](#insn-00accfc8)
- ブロック [`00accfc8`](#insn-00accfc8) 範囲 `[['00accfc8', '00accfe3']]`
  - `UNCONDITIONAL_JUMP` [`00accfe0`](#insn-00accfe0) → [`00accf7c`](#insn-00accf7c)
- ブロック [`00accfe4`](#insn-00accfe4) 範囲 `[['00accfe4', '00accff3']]`
  - `CONDITIONAL_JUMP` [`00accff0`](#insn-00accff0) → [`00acd030`](#insn-00acd030)
  - `FALL_THROUGH` [`00accff0`](#insn-00accff0) → [`00accff4`](#insn-00accff4)
- ブロック [`00accff4`](#insn-00accff4) 範囲 `[['00accff4', '00acd00b']]`
- ブロック [`00acd030`](#insn-00acd030) 範囲 `[['00acd030', '00acd033']]`

## 命令位置別の参照

- [`00accf40`](#insn-00accf40) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf44`](#insn-00accf44) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf48`](#insn-00accf48) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf4c`](#insn-00accf4c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf5c`](#insn-00accf5c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf64`](#insn-00accf64) → [`00accfe4`](#insn-00accfe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf70`](#insn-00accf70) → [`00accfe4`](#insn-00accfe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf78`](#insn-00accf78) → [`00accf88`](#insn-00accf88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf84`](#insn-00accf84) → [`00accfe4`](#insn-00accfe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf8c`](#insn-00accf8c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf90`](#insn-00accf90) → [`00accfa0`](#insn-00accfa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf9c`](#insn-00accf9c) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`00accfb4`](#insn-00accfb4) → [`00accf7c`](#insn-00accf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accfc0`](#insn-00accfc0) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00accfc4`](#insn-00accfc4) → [`00accf7c`](#insn-00accf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accfdc`](#insn-00accfdc) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00accfe0`](#insn-00accfe0) → [`00accf7c`](#insn-00accf7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accfe8`](#insn-00accfe8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accff0`](#insn-00accff0) → [`00acd030`](#insn-00acd030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accff4`](#insn-00accff4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accff8`](#insn-00accff8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accffc`](#insn-00accffc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd000`](#insn-00acd000) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd030`](#insn-00acd030) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00accf40`](#insn-00accf40)

~~~json
{
  "source": "00accf40",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf44`](#insn-00accf44)

~~~json
{
  "source": "00accf44",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf48`](#insn-00accf48)

~~~json
{
  "source": "00accf48",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf4c`](#insn-00accf4c)

~~~json
{
  "source": "00accf4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf5c`](#insn-00accf5c)

~~~json
{
  "source": "00accf5c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf64`](#insn-00accf64)

~~~json
{
  "source": "00accf64",
  "target": "00accfe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf70`](#insn-00accf70)

~~~json
{
  "source": "00accf70",
  "target": "00accfe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf78`](#insn-00accf78)

~~~json
{
  "source": "00accf78",
  "target": "00accf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf84`](#insn-00accf84)

~~~json
{
  "source": "00accf84",
  "target": "00accfe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf8c`](#insn-00accf8c)

~~~json
{
  "source": "00accf8c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf90`](#insn-00accf90)

~~~json
{
  "source": "00accf90",
  "target": "00accfa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf9c`](#insn-00accf9c)

~~~json
{
  "source": "00accf9c",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accfb4`](#insn-00accfb4)

~~~json
{
  "source": "00accfb4",
  "target": "00accf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accfc0`](#insn-00accfc0)

~~~json
{
  "source": "00accfc0",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accfc4`](#insn-00accfc4)

~~~json
{
  "source": "00accfc4",
  "target": "00accf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accfdc`](#insn-00accfdc)

~~~json
{
  "source": "00accfdc",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accfe0`](#insn-00accfe0)

~~~json
{
  "source": "00accfe0",
  "target": "00accf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accfe8`](#insn-00accfe8)

~~~json
{
  "source": "00accfe8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accff0`](#insn-00accff0)

~~~json
{
  "source": "00accff0",
  "target": "00acd030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accff4`](#insn-00accff4)

~~~json
{
  "source": "00accff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accff8`](#insn-00accff8)

~~~json
{
  "source": "00accff8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accffc`](#insn-00accffc)

~~~json
{
  "source": "00accffc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd000`](#insn-00acd000)

~~~json
{
  "source": "00acd000",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd030`](#insn-00acd030)

~~~json
{
  "source": "00acd030",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
