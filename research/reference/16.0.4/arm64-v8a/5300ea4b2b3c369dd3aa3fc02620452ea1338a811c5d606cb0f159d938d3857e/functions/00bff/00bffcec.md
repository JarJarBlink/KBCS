# 00bffcec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bffa68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-834fb53d7cb44ee7687d186261ca6d93)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffcec",
  "name": "_ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryD2Ev",
  "size": 152,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8c93e1a3d9db9b461a5491f657f0857089dff5cb727b61cd879b7e823f3cdf14",
  "source_text_sha256": "8c93e1a3d9db9b461a5491f657f0857089dff5cb727b61cd879b7e823f3cdf14",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffcec",
        "00bffd83"
      ]
    ],
    "bytes_sha256": "7e616123f5767874f4eef7bb284e1384ecdc4eb7ad8788b06ee7688d324eb169",
    "instruction_count": 38,
    "instruction_bytes": 152,
    "body_bytes": 152,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c595e0](../00c59/00c595e0.md)

## 呼び出し先

- [00c595d0](../00c59/00c595d0.md)
- [00c5e420](../00c5e/00c5e420.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 856 bytes

~~~c

void _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryD2Ev(long param_1)

{
  int iVar1;
  ulong uVar2;
  long *plVar3;
  long lVar4;
  
  plVar3 = *(long **)(param_1 + 8);
  lVar4 = *(long *)(*plVar3 + -0x18);
  if ((((*(long *)((long)plVar3 + lVar4 + 0x28) != 0) &&
       (*(int *)((long)plVar3 + lVar4 + 0x20) == 0)) &&
      ((*(byte *)((long)plVar3 + lVar4 + 9) >> 5 & 1) != 0)) &&
     ((uVar2 = _ZSt18uncaught_exceptionv(), (uVar2 & 1) == 0 &&
      (iVar1 = (**(code **)(**(long **)((long)*(long **)(param_1 + 8) +
                                       *(long *)(**(long **)(param_1 + 8) + -0x18) + 0x28) + 0x30))
                         (), iVar1 == -1)))) {
    lVar4 = (long)*(long **)(param_1 + 8) + *(long *)(**(long **)(param_1 + 8) + -0x18);
    _ZNSt6__ndk18ios_base5clearEj(lVar4,*(uint *)(lVar4 + 0x20) | 1);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffcec"></a> `00bffcec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffcf0"></a> `00bffcf0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bffcf4"></a> `00bffcf4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffcf8"></a> `00bffcf8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffcfc"></a> `00bffcfc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bffd00"></a> `00bffd00` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00bffd04"></a> `00bffd04` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bffd08"></a> `00bffd08` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00bffd0c"></a> `00bffd0c` | `09 15 40 f9` | ldr x9,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bffd10"></a> `00bffd10` | `29 03 00 b4` | cbz x9,0x00bffd74 | `CONDITIONAL_JUMP`
<a id="insn-00bffd14"></a> `00bffd14` | `09 21 40 b9` | ldr w9,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bffd18"></a> `00bffd18` | `e9 02 00 35` | cbnz w9,0x00bffd74 | `CONDITIONAL_JUMP`
<a id="insn-00bffd1c"></a> `00bffd1c` | `08 25 40 39` | ldrb w8,[x8, #0x9] | `FALL_THROUGH`
<a id="insn-00bffd20"></a> `00bffd20` | `a8 02 28 36` | tbz w8,#0x5,0x00bffd74 | `CONDITIONAL_JUMP`
<a id="insn-00bffd24"></a> `00bffd24` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bffd28"></a> `00bffd28` | `be 79 01 94` | bl 0x00c5e420 | `UNCONDITIONAL_CALL`
<a id="insn-00bffd2c"></a> `00bffd2c` | `40 02 00 37` | tbnz w0,#0x0,0x00bffd74 | `CONDITIONAL_JUMP`
<a id="insn-00bffd30"></a> `00bffd30` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bffd34"></a> `00bffd34` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00bffd38"></a> `00bffd38` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bffd3c"></a> `00bffd3c` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00bffd40"></a> `00bffd40` | `00 15 40 f9` | ldr x0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bffd44"></a> `00bffd44` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bffd48"></a> `00bffd48` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bffd4c"></a> `00bffd4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bffd50"></a> `00bffd50` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bffd54"></a> `00bffd54` | `01 01 00 54` | b.ne 0x00bffd74 | `CONDITIONAL_JUMP`
<a id="insn-00bffd58"></a> `00bffd58` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bffd5c"></a> `00bffd5c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00bffd60"></a> `00bffd60` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bffd64"></a> `00bffd64` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00bffd68"></a> `00bffd68` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bffd6c"></a> `00bffd6c` | `01 01 00 32` | orr w1,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bffd70"></a> `00bffd70` | `18 66 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffd74"></a> `00bffd74` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffd78"></a> `00bffd78` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bffd7c"></a> `00bffd7c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffd80"></a> `00bffd80` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffcec`](#insn-00bffcec) 範囲 `[['00bffcec', '00bffd13']]`
  - `CONDITIONAL_JUMP` [`00bffd10`](#insn-00bffd10) → [`00bffd74`](#insn-00bffd74)
  - `FALL_THROUGH` [`00bffd10`](#insn-00bffd10) → [`00bffd14`](#insn-00bffd14)
- ブロック [`00bffd14`](#insn-00bffd14) 範囲 `[['00bffd14', '00bffd1b']]`
  - `CONDITIONAL_JUMP` [`00bffd18`](#insn-00bffd18) → [`00bffd74`](#insn-00bffd74)
  - `FALL_THROUGH` [`00bffd18`](#insn-00bffd18) → [`00bffd1c`](#insn-00bffd1c)
- ブロック [`00bffd1c`](#insn-00bffd1c) 範囲 `[['00bffd1c', '00bffd23']]`
  - `CONDITIONAL_JUMP` [`00bffd20`](#insn-00bffd20) → [`00bffd74`](#insn-00bffd74)
  - `FALL_THROUGH` [`00bffd20`](#insn-00bffd20) → [`00bffd24`](#insn-00bffd24)
- ブロック [`00bffd24`](#insn-00bffd24) 範囲 `[['00bffd24', '00bffd2f']]`
  - `CONDITIONAL_JUMP` [`00bffd2c`](#insn-00bffd2c) → [`00bffd74`](#insn-00bffd74)
  - `FALL_THROUGH` [`00bffd2c`](#insn-00bffd2c) → [`00bffd30`](#insn-00bffd30)
- ブロック [`00bffd30`](#insn-00bffd30) 範囲 `[['00bffd30', '00bffd57']]`
  - `CONDITIONAL_JUMP` [`00bffd54`](#insn-00bffd54) → [`00bffd74`](#insn-00bffd74)
  - `FALL_THROUGH` [`00bffd54`](#insn-00bffd54) → [`00bffd58`](#insn-00bffd58)
- ブロック [`00bffd58`](#insn-00bffd58) 範囲 `[['00bffd58', '00bffd73']]`
  - `FALL_THROUGH` [`00bffd70`](#insn-00bffd70) → [`00bffd74`](#insn-00bffd74)
- ブロック [`00bffd74`](#insn-00bffd74) 範囲 `[['00bffd74', '00bffd83']]`

## 命令位置別の参照

- [`00bffcf0`](#insn-00bffcf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffcf4`](#insn-00bffcf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd10`](#insn-00bffd10) → [`00bffd74`](#insn-00bffd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd18`](#insn-00bffd18) → [`00bffd74`](#insn-00bffd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd20`](#insn-00bffd20) → [`00bffd74`](#insn-00bffd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd28`](#insn-00bffd28) → [`00c5e420`](../00c5e/00c5e420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e420` · 推定シンボル `None` · 推定型 `None`
- [`00bffd2c`](#insn-00bffd2c) → [`00bffd74`](#insn-00bffd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd54`](#insn-00bffd54) → [`00bffd74`](#insn-00bffd74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd70`](#insn-00bffd70) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bffd74`](#insn-00bffd74) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd78`](#insn-00bffd78) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffcf0`](#insn-00bffcf0)

~~~json
{
  "source": "00bffcf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffcf4`](#insn-00bffcf4)

~~~json
{
  "source": "00bffcf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd10`](#insn-00bffd10)

~~~json
{
  "source": "00bffd10",
  "target": "00bffd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd18`](#insn-00bffd18)

~~~json
{
  "source": "00bffd18",
  "target": "00bffd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd20`](#insn-00bffd20)

~~~json
{
  "source": "00bffd20",
  "target": "00bffd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd28`](#insn-00bffd28)

~~~json
{
  "source": "00bffd28",
  "target": "00c5e420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffd2c`](#insn-00bffd2c)

~~~json
{
  "source": "00bffd2c",
  "target": "00bffd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd54`](#insn-00bffd54)

~~~json
{
  "source": "00bffd54",
  "target": "00bffd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd70`](#insn-00bffd70)

~~~json
{
  "source": "00bffd70",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffd74`](#insn-00bffd74)

~~~json
{
  "source": "00bffd74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd78`](#insn-00bffd78)

~~~json
{
  "source": "00bffd78",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
