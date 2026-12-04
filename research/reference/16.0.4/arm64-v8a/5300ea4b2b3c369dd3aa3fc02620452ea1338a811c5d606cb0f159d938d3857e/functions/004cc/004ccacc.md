# 004ccacc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004ccabc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccabc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0007.md#compare-5bdc0629b2f5a92e85c143ed08485dca)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ccacc",
  "name": "_ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb",
  "size": 140,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0da9a1a392965f6a7177bad3b81a9c4c015c781f40c643302c0166307e027056",
  "source_text_sha256": "0da9a1a392965f6a7177bad3b81a9c4c015c781f40c643302c0166307e027056",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ccacc",
        "004ccb57"
      ]
    ],
    "bytes_sha256": "7019daab46980f2e3974fa2a5413f0250752dc91b5f37a7ae8ffbb94f6c48ade",
    "instruction_count": 35,
    "instruction_bytes": 140,
    "body_bytes": 140,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [004b3878](../004b3/004b3878.md)
- [0054085c](../00540/0054085c.md)
- [00c59e10](../00c59/00c59e10.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 722 bytes

~~~c

void _ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
               (long *param_1,byte *param_2,undefined4 param_3)

{
  byte *pbVar1;
  ulong uVar2;
  ulong uVar3;
  
  uVar2 = *(ulong *)(param_2 + 8);
  pbVar1 = *(byte **)(param_2 + 0x10);
  if ((*param_2 & 1) == 0) {
    pbVar1 = param_2 + 1;
    uVar2 = (ulong)(*param_2 >> 1);
  }
  FUN_004b3878(param_1,(uVar2 >> 1) + 1);
  uVar2 = _ZN5Botan10hex_decodeEPhPKcmb(*param_1,pbVar1,uVar2,param_3);
  uVar3 = param_1[1] - *param_1;
  if (uVar2 < uVar3 || uVar2 - uVar3 == 0) {
    if (uVar2 < uVar3) {
      param_1[1] = *param_1 + uVar2;
    }
  }
  else {
    FUN_0054085c(param_1,uVar2 - uVar3);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ccacc"></a> `004ccacc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-004ccad0"></a> `004ccad0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ccad4"></a> `004ccad4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ccad8"></a> `004ccad8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004ccadc"></a> `004ccadc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004ccae0"></a> `004ccae0` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-004ccae4"></a> `004ccae4` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-004ccae8"></a> `004ccae8` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ccaec"></a> `004ccaec` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ccaf0"></a> `004ccaf0` | `09 a0 40 a9` | ldp x9,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004ccaf4"></a> `004ccaf4` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ccaf8"></a> `004ccaf8` | `16 15 80 9a` | csinc x22,x8,x0,ne | `FALL_THROUGH`
<a id="insn-004ccafc"></a> `004ccafc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ccb00"></a> `004ccb00` | `a9 fe 41 d3` | lsr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-004ccb04"></a> `004ccb04` | `21 05 00 91` | add x1,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004ccb08"></a> `004ccb08` | `5c 9b ff 97` | bl 0x004b3878 | `UNCONDITIONAL_CALL`
<a id="insn-004ccb0c"></a> `004ccb0c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-004ccb10"></a> `004ccb10` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-004ccb14"></a> `004ccb14` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004ccb18"></a> `004ccb18` | `e3 03 14 2a` | mov w3,w20 | `FALL_THROUGH`
<a id="insn-004ccb1c"></a> `004ccb1c` | `bd 34 1e 94` | bl 0x00c59e10 | `UNCONDITIONAL_CALL`
<a id="insn-004ccb20"></a> `004ccb20` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004ccb24"></a> `004ccb24` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004ccb28"></a> `004ccb28` | `01 00 09 eb` | subs x1,x0,x9 | `FALL_THROUGH`
<a id="insn-004ccb2c"></a> `004ccb2c` | `89 00 00 54` | b.ls 0x004ccb3c | `CONDITIONAL_JUMP`
<a id="insn-004ccb30"></a> `004ccb30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ccb34"></a> `004ccb34` | `4a cf 01 94` | bl 0x0054085c | `UNCONDITIONAL_CALL`
<a id="insn-004ccb38"></a> `004ccb38` | `04 00 00 14` | b 0x004ccb48 | `UNCONDITIONAL_JUMP`
<a id="insn-004ccb3c"></a> `004ccb3c` | `62 00 00 54` | b.cs 0x004ccb48 | `CONDITIONAL_JUMP`
<a id="insn-004ccb40"></a> `004ccb40` | `08 01 00 8b` | add x8,x8,x0 | `FALL_THROUGH`
<a id="insn-004ccb44"></a> `004ccb44` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004ccb48"></a> `004ccb48` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ccb4c"></a> `004ccb4c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ccb50"></a> `004ccb50` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-004ccb54"></a> `004ccb54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ccacc`](#insn-004ccacc) 範囲 `[['004ccacc', '004ccb2f']]`
  - `CONDITIONAL_JUMP` [`004ccb2c`](#insn-004ccb2c) → [`004ccb3c`](#insn-004ccb3c)
  - `FALL_THROUGH` [`004ccb2c`](#insn-004ccb2c) → [`004ccb30`](#insn-004ccb30)
- ブロック [`004ccb30`](#insn-004ccb30) 範囲 `[['004ccb30', '004ccb3b']]`
  - `UNCONDITIONAL_JUMP` [`004ccb38`](#insn-004ccb38) → [`004ccb48`](#insn-004ccb48)
- ブロック [`004ccb3c`](#insn-004ccb3c) 範囲 `[['004ccb3c', '004ccb3f']]`
  - `CONDITIONAL_JUMP` [`004ccb3c`](#insn-004ccb3c) → [`004ccb48`](#insn-004ccb48)
  - `FALL_THROUGH` [`004ccb3c`](#insn-004ccb3c) → [`004ccb40`](#insn-004ccb40)
- ブロック [`004ccb40`](#insn-004ccb40) 範囲 `[['004ccb40', '004ccb47']]`
  - `FALL_THROUGH` [`004ccb44`](#insn-004ccb44) → [`004ccb48`](#insn-004ccb48)
- ブロック [`004ccb48`](#insn-004ccb48) 範囲 `[['004ccb48', '004ccb57']]`

## 命令位置別の参照

- [`004ccacc`](#insn-004ccacc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccad0`](#insn-004ccad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccad4`](#insn-004ccad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb08`](#insn-004ccb08) → [`004b3878`](../004b3/004b3878.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004b3878` · 推定シンボル `None` · 推定型 `None`
- [`004ccb1c`](#insn-004ccb1c) → [`00c59e10`](../00c59/00c59e10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59e10` · 推定シンボル `None` · 推定型 `None`
- [`004ccb2c`](#insn-004ccb2c) → [`004ccb3c`](#insn-004ccb3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb34`](#insn-004ccb34) → [`0054085c`](../00540/0054085c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0054085c` · 推定シンボル `None` · 推定型 `None`
- [`004ccb38`](#insn-004ccb38) → [`004ccb48`](#insn-004ccb48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb3c`](#insn-004ccb3c) → [`004ccb48`](#insn-004ccb48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb48`](#insn-004ccb48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb4c`](#insn-004ccb4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb50`](#insn-004ccb50) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ccacc`](#insn-004ccacc)

~~~json
{
  "source": "004ccacc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccad0`](#insn-004ccad0)

~~~json
{
  "source": "004ccad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccad4`](#insn-004ccad4)

~~~json
{
  "source": "004ccad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb08`](#insn-004ccb08)

~~~json
{
  "source": "004ccb08",
  "target": "004b3878",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccb1c`](#insn-004ccb1c)

~~~json
{
  "source": "004ccb1c",
  "target": "00c59e10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccb2c`](#insn-004ccb2c)

~~~json
{
  "source": "004ccb2c",
  "target": "004ccb3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb34`](#insn-004ccb34)

~~~json
{
  "source": "004ccb34",
  "target": "0054085c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccb38`](#insn-004ccb38)

~~~json
{
  "source": "004ccb38",
  "target": "004ccb48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb3c`](#insn-004ccb3c)

~~~json
{
  "source": "004ccb3c",
  "target": "004ccb48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb48`](#insn-004ccb48)

~~~json
{
  "source": "004ccb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb4c`](#insn-004ccb4c)

~~~json
{
  "source": "004ccb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb50`](#insn-004ccb50)

~~~json
{
  "source": "004ccb50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
