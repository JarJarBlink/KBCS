# 00ac8dec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ac8b68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ac8/00ac8b68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-3e40681e596464451fef4409db0111ca)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ac8dec",
  "name": "FUN_00ac8dec",
  "size": 132,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1f4f123a2c8638dab92be50813bee7969119dd9cdf206f204adc0ee5766da28f",
  "source_text_sha256": "1f4f123a2c8638dab92be50813bee7969119dd9cdf206f204adc0ee5766da28f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ac8dec",
        "00ac8e6f"
      ]
    ],
    "bytes_sha256": "7dd8ab1b0a2a4a66957271a64b0b77323656dc27edd33d06bb7deeeb774ae685",
    "instruction_count": 33,
    "instruction_bytes": 132,
    "body_bytes": 132,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [0073cd4c](../0073c/0073cd4c.md)
- [007890ec](../00789/007890ec.md)
- [0082ff7c](../0082f/0082ff7c.md)
- [008cbf28](../008cb/008cbf28.md)
- [008d2fa8](../008d2/008d2fa8.md)
- [008ffd4c](../008ff/008ffd4c.md)
- [009bf76c](../009bf/009bf76c.md)
- [00a3f208](../00a3f/00a3f208.md)
- [00a74818](../00a74/00a74818.md)
- [00ac173c](../00ac1/00ac173c.md)
- [00ad1c40](../00ad1/00ad1c40.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 829 bytes

~~~c

void FUN_00ac8dec(undefined4 *param_1)

{
  long *plVar1;
  long *plVar2;
  long lVar3;
  
  *(undefined1 *)(param_1 + 0x25) = 0;
  param_1[0x24] = 0;
  plVar1 = *(long **)(param_1 + 0x34);
  plVar2 = (long *)(param_1 + 0x2c);
  *(undefined8 *)(param_1 + 1) = 0xffffffffffffffff;
  *(undefined8 *)(param_1 + 3) = 0xffffffffffffffff;
  *(undefined8 *)(param_1 + 0x34) = 0;
  if (plVar1 == plVar2) {
    lVar3 = 0x20;
  }
  else {
    if (plVar1 == (long *)0x0) goto LAB_00ac8e44;
    lVar3 = 0x28;
    plVar2 = plVar1;
  }
  (**(code **)(*plVar2 + lVar3))();
LAB_00ac8e44:
  param_1[0x27] = 0;
  *(undefined1 *)(param_1 + 0xf) = 0;
  *(undefined8 *)(param_1 + 0x1e) = *(undefined8 *)(param_1 + 0x1c);
  *(undefined1 *)(param_1 + 0x75) = 0;
  *param_1 = 0;
  *(undefined1 *)(param_1 + 0x28) = 0;
  param_1[0x29] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ac8dec"></a> `00ac8dec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00ac8df0"></a> `00ac8df0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac8df4"></a> `00ac8df4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ac8df8"></a> `00ac8df8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ac8dfc"></a> `00ac8dfc` | `1f 50 02 39` | strb wzr,[x0, #0x94] | `FALL_THROUGH`
<a id="insn-00ac8e00"></a> `00ac8e00` | `08 00 80 92` | mov x8,#-0x1 | `FALL_THROUGH`
<a id="insn-00ac8e04"></a> `00ac8e04` | `1f 90 00 b9` | str wzr,[x0, #0x90] | `FALL_THROUGH`
<a id="insn-00ac8e08"></a> `00ac8e08` | `00 68 40 f9` | ldr x0,[x0, #0xd0] | `FALL_THROUGH`
<a id="insn-00ac8e0c"></a> `00ac8e0c` | `69 c2 02 91` | add x9,x19,#0xb0 | `FALL_THROUGH`
<a id="insn-00ac8e10"></a> `00ac8e10` | `68 42 00 f8` | stur x8,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00ac8e14"></a> `00ac8e14` | `1f 00 09 eb` | cmp x0,x9 | `FALL_THROUGH`
<a id="insn-00ac8e18"></a> `00ac8e18` | `68 c2 00 f8` | stur x8,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-00ac8e1c"></a> `00ac8e1c` | `7f 6a 00 f9` | str xzr,[x19, #0xd0] | `FALL_THROUGH`
<a id="insn-00ac8e20"></a> `00ac8e20` | `80 00 00 54` | b.eq 0x00ac8e30 | `CONDITIONAL_JUMP`
<a id="insn-00ac8e24"></a> `00ac8e24` | `00 01 00 b4` | cbz x0,0x00ac8e44 | `CONDITIONAL_JUMP`
<a id="insn-00ac8e28"></a> `00ac8e28` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00ac8e2c"></a> `00ac8e2c` | `03 00 00 14` | b 0x00ac8e38 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac8e30"></a> `00ac8e30` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00ac8e34"></a> `00ac8e34` | `e0 03 09 aa` | mov x0,x9 | `FALL_THROUGH`
<a id="insn-00ac8e38"></a> `00ac8e38` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00ac8e3c"></a> `00ac8e3c` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ac8e40"></a> `00ac8e40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ac8e44"></a> `00ac8e44` | `68 3a 40 f9` | ldr x8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00ac8e48"></a> `00ac8e48` | `7f 9e 00 b9` | str wzr,[x19, #0x9c] | `FALL_THROUGH`
<a id="insn-00ac8e4c"></a> `00ac8e4c` | `7f f2 00 39` | strb wzr,[x19, #0x3c] | `FALL_THROUGH`
<a id="insn-00ac8e50"></a> `00ac8e50` | `68 3e 00 f9` | str x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00ac8e54"></a> `00ac8e54` | `7f 52 07 39` | strb wzr,[x19, #0x1d4] | `FALL_THROUGH`
<a id="insn-00ac8e58"></a> `00ac8e58` | `7f 02 00 b9` | str wzr,[x19] | `FALL_THROUGH`
<a id="insn-00ac8e5c"></a> `00ac8e5c` | `7f 82 02 39` | strb wzr,[x19, #0xa0] | `FALL_THROUGH`
<a id="insn-00ac8e60"></a> `00ac8e60` | `7f a6 00 b9` | str wzr,[x19, #0xa4] | `FALL_THROUGH`
<a id="insn-00ac8e64"></a> `00ac8e64` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac8e68"></a> `00ac8e68` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00ac8e6c"></a> `00ac8e6c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ac8dec`](#insn-00ac8dec) 範囲 `[['00ac8dec', '00ac8e23']]`
  - `CONDITIONAL_JUMP` [`00ac8e20`](#insn-00ac8e20) → [`00ac8e30`](#insn-00ac8e30)
  - `FALL_THROUGH` [`00ac8e20`](#insn-00ac8e20) → [`00ac8e24`](#insn-00ac8e24)
- ブロック [`00ac8e24`](#insn-00ac8e24) 範囲 `[['00ac8e24', '00ac8e27']]`
  - `CONDITIONAL_JUMP` [`00ac8e24`](#insn-00ac8e24) → [`00ac8e44`](#insn-00ac8e44)
  - `FALL_THROUGH` [`00ac8e24`](#insn-00ac8e24) → [`00ac8e28`](#insn-00ac8e28)
- ブロック [`00ac8e28`](#insn-00ac8e28) 範囲 `[['00ac8e28', '00ac8e2f']]`
  - `UNCONDITIONAL_JUMP` [`00ac8e2c`](#insn-00ac8e2c) → [`00ac8e38`](#insn-00ac8e38)
- ブロック [`00ac8e30`](#insn-00ac8e30) 範囲 `[['00ac8e30', '00ac8e37']]`
  - `FALL_THROUGH` [`00ac8e34`](#insn-00ac8e34) → [`00ac8e38`](#insn-00ac8e38)
- ブロック [`00ac8e38`](#insn-00ac8e38) 範囲 `[['00ac8e38', '00ac8e43']]`
  - `FALL_THROUGH` [`00ac8e40`](#insn-00ac8e40) → [`00ac8e44`](#insn-00ac8e44)
- ブロック [`00ac8e44`](#insn-00ac8e44) 範囲 `[['00ac8e44', '00ac8e6f']]`

## 命令位置別の参照

- [`00ac8dec`](#insn-00ac8dec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8df0`](#insn-00ac8df0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8e20`](#insn-00ac8e20) → [`00ac8e30`](#insn-00ac8e30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8e24`](#insn-00ac8e24) → [`00ac8e44`](#insn-00ac8e44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8e2c`](#insn-00ac8e2c) → [`00ac8e38`](#insn-00ac8e38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8e64`](#insn-00ac8e64) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac8e68`](#insn-00ac8e68) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ac8dec`](#insn-00ac8dec)

~~~json
{
  "source": "00ac8dec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8df0`](#insn-00ac8df0)

~~~json
{
  "source": "00ac8df0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8e20`](#insn-00ac8e20)

~~~json
{
  "source": "00ac8e20",
  "target": "00ac8e30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8e24`](#insn-00ac8e24)

~~~json
{
  "source": "00ac8e24",
  "target": "00ac8e44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8e2c`](#insn-00ac8e2c)

~~~json
{
  "source": "00ac8e2c",
  "target": "00ac8e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8e64`](#insn-00ac8e64)

~~~json
{
  "source": "00ac8e64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac8e68`](#insn-00ac8e68)

~~~json
{
  "source": "00ac8e68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
