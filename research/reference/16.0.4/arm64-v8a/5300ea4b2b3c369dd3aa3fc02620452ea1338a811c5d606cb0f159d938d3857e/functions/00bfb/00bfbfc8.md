# 00bfbfc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfbd44`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd44.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-62016ed0d0e8f9244bc96428a90fe2b3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbfc8",
  "name": "_ZNSt6__ndk113random_deviceC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "36b58cce38a11c2386bd499de5f82c52de0ab6a0f5711b84de4cdde2d82d0a41",
  "source_text_sha256": "36b58cce38a11c2386bd499de5f82c52de0ab6a0f5711b84de4cdde2d82d0a41",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbfc8",
        "00bfc04f"
      ]
    ],
    "bytes_sha256": "7f2a711b51c03a608121bc7e91b6a90421a7332edf9537dbce168ca642654630",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c596d0](../00c59/00c596d0.md)

## 呼び出し先

- [00c593e0](../00c59/00c593e0.md)
- [00c593f0](../00c59/00c593f0.md)
- [00c59450](../00c59/00c59450.md)
- [00c5e940](../00c5e/00c5e940.md)

## 関連文字列（未確認候補）

~~~text
"random_device failed to open "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 877 bytes

~~~c

void _ZNSt6__ndk113random_deviceC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
               (int *param_1,byte *param_2)

{
  undefined4 uVar1;
  int iVar2;
  undefined4 *puVar3;
  byte *__file;
  byte local_38;
  undefined1 auStack_37 [15];
  undefined1 *local_28;
  
  __file = *(byte **)(param_2 + 0x10);
  if ((*param_2 & 1) == 0) {
    __file = param_2 + 1;
  }
  iVar2 = open((char *)__file,0);
  *param_1 = iVar2;
  if (-1 < iVar2) {
    return;
  }
  puVar3 = (undefined4 *)__errno();
  uVar1 = *puVar3;
  _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
            (&local_38,"random_device failed to open ",param_2);
  if ((local_38 & 1) == 0) {
    local_28 = auStack_37;
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(uVar1,local_28);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbfc8"></a> `00bfbfc8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbfcc"></a> `00bfbfcc` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfbfd0"></a> `00bfbfd0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbfd4"></a> `00bfbfd4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbfd8"></a> `00bfbfd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbfdc"></a> `00bfbfdc` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bfbfe0"></a> `00bfbfe0` | `29 08 40 f9` | ldr x9,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbfe4"></a> `00bfbfe4` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bfbfe8"></a> `00bfbfe8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfbfec"></a> `00bfbfec` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbff0"></a> `00bfbff0` | `20 15 81 9a` | csinc x0,x9,x1,ne | `FALL_THROUGH`
<a id="insn-00bfbff4"></a> `00bfbff4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bfbff8"></a> `00bfbff8` | `52 8a 01 94` | bl 0x00c5e940 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbffc"></a> `00bfbffc` | `80 02 00 b9` | str w0,[x20] | `FALL_THROUGH`
<a id="insn-00bfc000"></a> `00bfc000` | `c0 00 f8 37` | tbnz w0,#0x1f,0x00bfc018 | `CONDITIONAL_JUMP`
<a id="insn-00bfc004"></a> `00bfc004` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfc008"></a> `00bfc008` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfc00c"></a> `00bfc00c` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfc010"></a> `00bfc010` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfc014"></a> `00bfc014` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfc018"></a> `00bfc018` | `f6 74 01 94` | bl 0x00c593f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc01c"></a> `00bfc01c` | `14 00 40 b9` | ldr w20,[x0] | `FALL_THROUGH`
<a id="insn-00bfc020"></a> `00bfc020` | `c0 b5 ff 90` | adrp x0,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bfc024"></a> `00bfc024` | `00 c8 27 91` | add x0,x0,#0x9f2 | `FALL_THROUGH`
<a id="insn-00bfc028"></a> `00bfc028` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc02c"></a> `00bfc02c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfc030"></a> `00bfc030` | `f3 23 00 91` | add x19,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc034"></a> `00bfc034` | `eb 74 01 94` | bl 0x00c593e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc038"></a> `00bfc038` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc03c"></a> `00bfc03c` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc040"></a> `00bfc040` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc044"></a> `00bfc044` | `21 15 93 9a` | csinc x1,x9,x19,ne | `FALL_THROUGH`
<a id="insn-00bfc048"></a> `00bfc048` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00bfc04c"></a> `00bfc04c` | `01 75 01 94` | bl 0x00c59450 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbfc8`](#insn-00bfbfc8) 範囲 `[['00bfbfc8', '00bfc003']]`
  - `CONDITIONAL_JUMP` [`00bfc000`](#insn-00bfc000) → [`00bfc018`](#insn-00bfc018)
  - `FALL_THROUGH` [`00bfc000`](#insn-00bfc000) → [`00bfc004`](#insn-00bfc004)
- ブロック [`00bfc004`](#insn-00bfc004) 範囲 `[['00bfc004', '00bfc017']]`
- ブロック [`00bfc018`](#insn-00bfc018) 範囲 `[['00bfc018', '00bfc04f']]`

## 命令位置別の参照

- [`00bfbfd0`](#insn-00bfbfd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfd4`](#insn-00bfbfd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbff8`](#insn-00bfbff8) → [`00c5e940`](../00c5e/00c5e940.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e940` · 推定シンボル `None` · 推定型 `None`
- [`00bfc000`](#insn-00bfc000) → [`00bfc018`](#insn-00bfc018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc004`](#insn-00bfc004) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc008`](#insn-00bfc008) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc018`](#insn-00bfc018) → [`00c593f0`](../00c59/00c593f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593f0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc024`](#insn-00bfc024) → `002b49f2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfc034`](#insn-00bfc034) → [`00c593e0`](../00c59/00c593e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc038`](#insn-00bfc038) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc03c`](#insn-00bfc03c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc04c`](#insn-00bfc04c) → [`00c59450`](../00c59/00c59450.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59450` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbfd0`](#insn-00bfbfd0)

~~~json
{
  "source": "00bfbfd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfd4`](#insn-00bfbfd4)

~~~json
{
  "source": "00bfbfd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbff8`](#insn-00bfbff8)

~~~json
{
  "source": "00bfbff8",
  "target": "00c5e940",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc000`](#insn-00bfc000)

~~~json
{
  "source": "00bfc000",
  "target": "00bfc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc004`](#insn-00bfc004)

~~~json
{
  "source": "00bfc004",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc008`](#insn-00bfc008)

~~~json
{
  "source": "00bfc008",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc018`](#insn-00bfc018)

~~~json
{
  "source": "00bfc018",
  "target": "00c593f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc024`](#insn-00bfc024)

~~~json
{
  "source": "00bfc024",
  "target": "002b49f2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b49f2",
  "offset": 0,
  "size": 30,
  "datatype": "string",
  "bytes": "72616e646f6d5f646576696365206661696c656420746f206f70656e2000",
  "capture_start": "002b49f2",
  "capture_bytes": 30,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfc034`](#insn-00bfc034)

~~~json
{
  "source": "00bfc034",
  "target": "00c593e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc038`](#insn-00bfc038)

~~~json
{
  "source": "00bfc038",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc03c`](#insn-00bfc03c)

~~~json
{
  "source": "00bfc03c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc04c`](#insn-00bfc04c)

~~~json
{
  "source": "00bfc04c",
  "target": "00c59450",
  "target_space": "ram",
  "resolution": "function"
}
~~~
