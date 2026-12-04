# 00bdc9ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdc768`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc768.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-446f4c739853826da4fded393a899e64)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdc9ec",
  "name": "_ZN8firebase4auth22FederatedOAuthProviderD1Ev",
  "size": 172,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "82e4c1f571505de1d8ce7951c5c065173e4f64d6c1d125fd0ba2ad82af5829da",
  "source_text_sha256": "82e4c1f571505de1d8ce7951c5c065173e4f64d6c1d125fd0ba2ad82af5829da",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdc9ec",
        "00bdca97"
      ]
    ],
    "bytes_sha256": "a39b0064e8df783f367564f7b4d906fba285d2136219dc68e65ff3aea07d6ed1",
    "instruction_count": 43,
    "instruction_bytes": 172,
    "body_bytes": 172,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0046d800](../0046d/0046d800.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1002 bytes

~~~c

void _ZN8firebase4auth22FederatedOAuthProviderD1Ev(long *param_1)

{
  byte bVar1;
  byte *pbVar2;
  byte *pbVar3;
  byte *pbVar4;
  
                    /* try { // try from 00bdc9ec to 00cdcb37 has its CatchHandler @ 00bd8234 */
  *param_1 = (long)(PTR__ZTVN8firebase4auth22FederatedOAuthProviderE_00c9cd78 + 0x10);
  FUN_0046d800(param_1 + 7,param_1[8]);
  pbVar4 = (byte *)param_1[4];
  if (pbVar4 != (byte *)0x0) {
    pbVar3 = (byte *)param_1[5];
    pbVar2 = pbVar4;
    if (pbVar3 != pbVar4) {
      bVar1 = pbVar3[-0x18];
      pbVar2 = pbVar3 + -0x18;
      while( true ) {
        if ((bVar1 & 1) != 0) {
          _ZdlPv(*(void **)(pbVar3 + -8));
        }
        if (pbVar4 == pbVar2) break;
        bVar1 = pbVar2[-0x18];
        pbVar3 = pbVar2;
        pbVar2 = pbVar2 + -0x18;
      }
      pbVar2 = (byte *)param_1[4];
    }
    param_1[5] = (long)pbVar4;
    _ZdlPv(pbVar2);
  }
  if ((*(byte *)(param_1 + 1) & 1) == 0) {
    return;
  }
  _ZdlPv((void *)param_1[3]);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdc9ec"></a> `00bdc9ec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdc9f0"></a> `00bdc9f0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc9f4"></a> `00bdc9f4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc9f8"></a> `00bdc9f8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdc9fc"></a> `00bdc9fc` | `08 06 00 90` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bdca00"></a> `00bdca00` | `08 bd 46 f9` | ldr x8,[x8, #0xd78] | `FALL_THROUGH`
<a id="insn-00bdca04"></a> `00bdca04` | `01 20 40 f9` | ldr x1,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00bdca08"></a> `00bdca08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdca0c"></a> `00bdca0c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bdca10"></a> `00bdca10` | `08 84 03 f8` | str x8,[x0], #0x38 | `FALL_THROUGH`
<a id="insn-00bdca14"></a> `00bdca14` | `7b 43 e2 97` | bl 0x0046d800 | `UNCONDITIONAL_CALL`
<a id="insn-00bdca18"></a> `00bdca18` | `74 12 40 f9` | ldr x20,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bdca1c"></a> `00bdca1c` | `94 02 00 b4` | cbz x20,0x00bdca6c | `CONDITIONAL_JUMP`
<a id="insn-00bdca20"></a> `00bdca20` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bdca24"></a> `00bdca24` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00bdca28"></a> `00bdca28` | `c0 01 00 54` | b.eq 0x00bdca60 | `CONDITIONAL_JUMP`
<a id="insn-00bdca2c"></a> `00bdca2c` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00bdca30"></a> `00bdca30` | `a9 8e 5e 38` | ldrb w9,[x21, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bdca34"></a> `00bdca34` | `c9 00 00 37` | tbnz w9,#0x0,0x00bdca4c | `CONDITIONAL_JUMP`
<a id="insn-00bdca38"></a> `00bdca38` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00bdca3c"></a> `00bdca3c` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00bdca40"></a> `00bdca40` | `c0 00 00 54` | b.eq 0x00bdca58 | `CONDITIONAL_JUMP`
<a id="insn-00bdca44"></a> `00bdca44` | `a9 8e 5e 38` | ldrb w9,[x21, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bdca48"></a> `00bdca48` | `89 ff 07 36` | tbz w9,#0x0,0x00bdca38 | `CONDITIONAL_JUMP`
<a id="insn-00bdca4c"></a> `00bdca4c` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00bdca50"></a> `00bdca50` | `e4 f1 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdca54"></a> `00bdca54` | `f9 ff ff 17` | b 0x00bdca38 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdca58"></a> `00bdca58` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bdca5c"></a> `00bdca5c` | `02 00 00 14` | b 0x00bdca64 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdca60"></a> `00bdca60` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdca64"></a> `00bdca64` | `74 16 00 f9` | str x20,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bdca68"></a> `00bdca68` | `de f1 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdca6c"></a> `00bdca6c` | `68 22 40 39` | ldrb w8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdca70"></a> `00bdca70` | `a8 00 00 37` | tbnz w8,#0x0,0x00bdca84 | `CONDITIONAL_JUMP`
<a id="insn-00bdca74"></a> `00bdca74` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdca78"></a> `00bdca78` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdca7c"></a> `00bdca7c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdca80"></a> `00bdca80` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdca84"></a> `00bdca84` | `60 0e 40 f9` | ldr x0,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdca88"></a> `00bdca88` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdca8c"></a> `00bdca8c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdca90"></a> `00bdca90` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdca94"></a> `00bdca94` | `d3 f1 01 14` | b 0x00c591e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdc9ec`](#insn-00bdc9ec) 範囲 `[['00bdc9ec', '00bdca1f']]`
  - `CONDITIONAL_JUMP` [`00bdca1c`](#insn-00bdca1c) → [`00bdca6c`](#insn-00bdca6c)
  - `FALL_THROUGH` [`00bdca1c`](#insn-00bdca1c) → [`00bdca20`](#insn-00bdca20)
- ブロック [`00bdca20`](#insn-00bdca20) 範囲 `[['00bdca20', '00bdca2b']]`
  - `CONDITIONAL_JUMP` [`00bdca28`](#insn-00bdca28) → [`00bdca60`](#insn-00bdca60)
  - `FALL_THROUGH` [`00bdca28`](#insn-00bdca28) → [`00bdca2c`](#insn-00bdca2c)
- ブロック [`00bdca2c`](#insn-00bdca2c) 範囲 `[['00bdca2c', '00bdca37']]`
  - `CONDITIONAL_JUMP` [`00bdca34`](#insn-00bdca34) → [`00bdca4c`](#insn-00bdca4c)
  - `FALL_THROUGH` [`00bdca34`](#insn-00bdca34) → [`00bdca38`](#insn-00bdca38)
- ブロック [`00bdca38`](#insn-00bdca38) 範囲 `[['00bdca38', '00bdca43']]`
  - `CONDITIONAL_JUMP` [`00bdca40`](#insn-00bdca40) → [`00bdca58`](#insn-00bdca58)
  - `FALL_THROUGH` [`00bdca40`](#insn-00bdca40) → [`00bdca44`](#insn-00bdca44)
- ブロック [`00bdca44`](#insn-00bdca44) 範囲 `[['00bdca44', '00bdca4b']]`
  - `CONDITIONAL_JUMP` [`00bdca48`](#insn-00bdca48) → [`00bdca38`](#insn-00bdca38)
  - `FALL_THROUGH` [`00bdca48`](#insn-00bdca48) → [`00bdca4c`](#insn-00bdca4c)
- ブロック [`00bdca4c`](#insn-00bdca4c) 範囲 `[['00bdca4c', '00bdca57']]`
  - `UNCONDITIONAL_JUMP` [`00bdca54`](#insn-00bdca54) → [`00bdca38`](#insn-00bdca38)
- ブロック [`00bdca58`](#insn-00bdca58) 範囲 `[['00bdca58', '00bdca5f']]`
  - `UNCONDITIONAL_JUMP` [`00bdca5c`](#insn-00bdca5c) → [`00bdca64`](#insn-00bdca64)
- ブロック [`00bdca60`](#insn-00bdca60) 範囲 `[['00bdca60', '00bdca63']]`
  - `FALL_THROUGH` [`00bdca60`](#insn-00bdca60) → [`00bdca64`](#insn-00bdca64)
- ブロック [`00bdca64`](#insn-00bdca64) 範囲 `[['00bdca64', '00bdca6b']]`
  - `FALL_THROUGH` [`00bdca68`](#insn-00bdca68) → [`00bdca6c`](#insn-00bdca6c)
- ブロック [`00bdca6c`](#insn-00bdca6c) 範囲 `[['00bdca6c', '00bdca73']]`
  - `CONDITIONAL_JUMP` [`00bdca70`](#insn-00bdca70) → [`00bdca84`](#insn-00bdca84)
  - `FALL_THROUGH` [`00bdca70`](#insn-00bdca70) → [`00bdca74`](#insn-00bdca74)
- ブロック [`00bdca74`](#insn-00bdca74) 範囲 `[['00bdca74', '00bdca83']]`
- ブロック [`00bdca84`](#insn-00bdca84) 範囲 `[['00bdca84', '00bdca97']]`

## 命令位置別の参照

- [`00bdc9ec`](#insn-00bdc9ec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc9f0`](#insn-00bdc9f0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc9f4`](#insn-00bdc9f4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca00`](#insn-00bdca00) → `00c9cd78`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdca10`](#insn-00bdca10) → `00c938b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[56]`
- [`00bdca14`](#insn-00bdca14) → [`0046d800`](../0046d/0046d800.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046d800` · 推定シンボル `None` · 推定型 `None`
- [`00bdca1c`](#insn-00bdca1c) → [`00bdca6c`](#insn-00bdca6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca28`](#insn-00bdca28) → [`00bdca60`](#insn-00bdca60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca34`](#insn-00bdca34) → [`00bdca4c`](#insn-00bdca4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca40`](#insn-00bdca40) → [`00bdca58`](#insn-00bdca58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca48`](#insn-00bdca48) → [`00bdca38`](#insn-00bdca38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca50`](#insn-00bdca50) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdca54`](#insn-00bdca54) → [`00bdca38`](#insn-00bdca38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca5c`](#insn-00bdca5c) → [`00bdca64`](#insn-00bdca64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca68`](#insn-00bdca68) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdca70`](#insn-00bdca70) → [`00bdca84`](#insn-00bdca84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca74`](#insn-00bdca74) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca78`](#insn-00bdca78) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca88`](#insn-00bdca88) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca8c`](#insn-00bdca8c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdca94`](#insn-00bdca94) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdc9ec`](#insn-00bdc9ec)

~~~json
{
  "source": "00bdc9ec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc9f0`](#insn-00bdc9f0)

~~~json
{
  "source": "00bdc9f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc9f4`](#insn-00bdc9f4)

~~~json
{
  "source": "00bdc9f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca00`](#insn-00bdca00)

~~~json
{
  "source": "00bdca00",
  "target": "00c9cd78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd78",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdca10`](#insn-00bdca10)

~~~json
{
  "source": "00bdca10",
  "target": "00c938b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c938a0",
  "offset": 16,
  "size": 56,
  "datatype": "undefined1[56]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bdca14`](#insn-00bdca14)

~~~json
{
  "source": "00bdca14",
  "target": "0046d800",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdca1c`](#insn-00bdca1c)

~~~json
{
  "source": "00bdca1c",
  "target": "00bdca6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca28`](#insn-00bdca28)

~~~json
{
  "source": "00bdca28",
  "target": "00bdca60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca34`](#insn-00bdca34)

~~~json
{
  "source": "00bdca34",
  "target": "00bdca4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca40`](#insn-00bdca40)

~~~json
{
  "source": "00bdca40",
  "target": "00bdca58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca48`](#insn-00bdca48)

~~~json
{
  "source": "00bdca48",
  "target": "00bdca38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca50`](#insn-00bdca50)

~~~json
{
  "source": "00bdca50",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdca54`](#insn-00bdca54)

~~~json
{
  "source": "00bdca54",
  "target": "00bdca38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca5c`](#insn-00bdca5c)

~~~json
{
  "source": "00bdca5c",
  "target": "00bdca64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca68`](#insn-00bdca68)

~~~json
{
  "source": "00bdca68",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdca70`](#insn-00bdca70)

~~~json
{
  "source": "00bdca70",
  "target": "00bdca84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca74`](#insn-00bdca74)

~~~json
{
  "source": "00bdca74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca78`](#insn-00bdca78)

~~~json
{
  "source": "00bdca78",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca88`](#insn-00bdca88)

~~~json
{
  "source": "00bdca88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca8c`](#insn-00bdca8c)

~~~json
{
  "source": "00bdca8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdca94`](#insn-00bdca94)

~~~json
{
  "source": "00bdca94",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
