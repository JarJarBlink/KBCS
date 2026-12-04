# 00bccbf8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcc974`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc974.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-a5156be416345ab5b77b2ead79d08850)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccbf8",
  "name": "_ZNSt6__ndk16vectorIPN8firebase4auth15IdTokenListenerENS_9allocatorIS4_EEEC2ERKS7_",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5f6fceed9e7ba52eb36f81a55caae80c58083e1960b8fe180ea687dec7c2bb60",
  "source_text_sha256": "5f6fceed9e7ba52eb36f81a55caae80c58083e1960b8fe180ea687dec7c2bb60",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccbf8",
        "00bccc7f"
      ]
    ],
    "bytes_sha256": "5cbb353875810230ce3233bc0c87d459c924d6558a549dbb752a3348a2209491",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ee10](../00c5e/00c5ee10.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c59330](../00c59/00c59330.md)
- [00c5c040](../00c5c/00c5c040.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 911 bytes

~~~c

void _ZNSt6__ndk16vectorIPN8firebase4auth15IdTokenListenerENS_9allocatorIS4_EEEC2ERKS7_
               (undefined8 *param_1,long *param_2)

{
  void *__dest;
  size_t __n;
  ulong uVar1;
  
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  if (param_2[1] - *param_2 != 0) {
    uVar1 = param_2[1] - *param_2 >> 3;
    if (uVar1 >> 0x3d != 0) {
                    /* WARNING: Subroutine does not return */
      _ZNKSt6__ndk120__vector_base_commonILb1EE20__throw_length_errorEv(param_1);
    }
    __dest = (void *)_Znwm();
    *param_1 = __dest;
    param_1[1] = __dest;
    param_1[2] = (void *)((long)__dest + uVar1 * 8);
    __n = param_2[1] - *param_2;
    if (0 < (long)__n) {
      memcpy(__dest,(void *)*param_2,__n);
      __dest = (void *)((long)__dest + __n);
    }
    param_1[1] = __dest;
  }
                    /* catch() { ... } // from try @ 00bccb04 with catch @ 00bccc70 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccbf8"></a> `00bccbf8` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bccbfc"></a> `00bccbfc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccc00"></a> `00bccc00` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccc04"></a> `00bccc04` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bccc08"></a> `00bccc08` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bccc0c"></a> `00bccc0c` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bccc10"></a> `00bccc10` | `28 24 40 a9` | ldp x8,x9,[x1] | `FALL_THROUGH`
<a id="insn-00bccc14"></a> `00bccc14` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bccc18"></a> `00bccc18` | `20 01 08 eb` | subs x0,x9,x8 | `FALL_THROUGH`
<a id="insn-00bccc1c"></a> `00bccc1c` | `60 02 00 54` | b.eq 0x00bccc68 | `CONDITIONAL_JUMP`
<a id="insn-00bccc20"></a> `00bccc20` | `16 fc 43 93` | asr x22,x0,#0x3 | `FALL_THROUGH`
<a id="insn-00bccc24"></a> `00bccc24` | `c8 fe 7d d3` | lsr x8,x22,#0x3d | `FALL_THROUGH`
<a id="insn-00bccc28"></a> `00bccc28` | `88 02 00 b5` | cbnz x8,0x00bccc78 | `CONDITIONAL_JUMP`
<a id="insn-00bccc2c"></a> `00bccc2c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bccc30"></a> `00bccc30` | `64 31 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccc34"></a> `00bccc34` | `08 0c 16 8b` | add x8,x0,x22, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bccc38"></a> `00bccc38` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-00bccc3c"></a> `00bccc3c` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bccc40"></a> `00bccc40` | `81 22 40 a9` | ldp x1,x8,[x20] | `FALL_THROUGH`
<a id="insn-00bccc44"></a> `00bccc44` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bccc48"></a> `00bccc48` | `14 01 01 cb` | sub x20,x8,x1 | `FALL_THROUGH`
<a id="insn-00bccc4c"></a> `00bccc4c` | `9f 06 00 f1` | cmp x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bccc50"></a> `00bccc50` | `ab 00 00 54` | b.lt 0x00bccc64 | `CONDITIONAL_JUMP`
<a id="insn-00bccc54"></a> `00bccc54` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccc58"></a> `00bccc58` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bccc5c"></a> `00bccc5c` | `b5 31 02 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bccc60"></a> `00bccc60` | `b5 02 14 8b` | add x21,x21,x20 | `FALL_THROUGH`
<a id="insn-00bccc64"></a> `00bccc64` | `75 06 00 f9` | str x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bccc68"></a> `00bccc68` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccc6c"></a> `00bccc6c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccc70"></a> `00bccc70` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bccc74"></a> `00bccc74` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bccc78"></a> `00bccc78` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccc7c"></a> `00bccc7c` | `f1 3c 02 94` | bl 0x00c5c040 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccbf8`](#insn-00bccbf8) 範囲 `[['00bccbf8', '00bccc1f']]`
  - `CONDITIONAL_JUMP` [`00bccc1c`](#insn-00bccc1c) → [`00bccc68`](#insn-00bccc68)
  - `FALL_THROUGH` [`00bccc1c`](#insn-00bccc1c) → [`00bccc20`](#insn-00bccc20)
- ブロック [`00bccc20`](#insn-00bccc20) 範囲 `[['00bccc20', '00bccc2b']]`
  - `CONDITIONAL_JUMP` [`00bccc28`](#insn-00bccc28) → [`00bccc78`](#insn-00bccc78)
  - `FALL_THROUGH` [`00bccc28`](#insn-00bccc28) → [`00bccc2c`](#insn-00bccc2c)
- ブロック [`00bccc2c`](#insn-00bccc2c) 範囲 `[['00bccc2c', '00bccc53']]`
  - `CONDITIONAL_JUMP` [`00bccc50`](#insn-00bccc50) → [`00bccc64`](#insn-00bccc64)
  - `FALL_THROUGH` [`00bccc50`](#insn-00bccc50) → [`00bccc54`](#insn-00bccc54)
- ブロック [`00bccc54`](#insn-00bccc54) 範囲 `[['00bccc54', '00bccc63']]`
  - `FALL_THROUGH` [`00bccc60`](#insn-00bccc60) → [`00bccc64`](#insn-00bccc64)
- ブロック [`00bccc64`](#insn-00bccc64) 範囲 `[['00bccc64', '00bccc67']]`
  - `FALL_THROUGH` [`00bccc64`](#insn-00bccc64) → [`00bccc68`](#insn-00bccc68)
- ブロック [`00bccc68`](#insn-00bccc68) 範囲 `[['00bccc68', '00bccc6f']]`
  - `FALL_THROUGH` [`00bccc6c`](#insn-00bccc6c) → [`00bccc70`](#insn-00bccc70)
- ブロック [`00bccc70`](#insn-00bccc70) 範囲 `[['00bccc70', '00bccc77']]`
- ブロック [`00bccc78`](#insn-00bccc78) 範囲 `[['00bccc78', '00bccc7f']]`

## 命令位置別の参照

- [`00bccbf8`](#insn-00bccbf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccbfc`](#insn-00bccbfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc00`](#insn-00bccc00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc1c`](#insn-00bccc1c) → [`00bccc68`](#insn-00bccc68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc28`](#insn-00bccc28) → [`00bccc78`](#insn-00bccc78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc30`](#insn-00bccc30) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bccc50`](#insn-00bccc50) → [`00bccc64`](#insn-00bccc64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc5c`](#insn-00bccc5c) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bccc68`](#insn-00bccc68) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc6c`](#insn-00bccc6c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccc7c`](#insn-00bccc7c) → [`00c5c040`](../00c5c/00c5c040.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c040` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccbf8`](#insn-00bccbf8)

~~~json
{
  "source": "00bccbf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccbfc`](#insn-00bccbfc)

~~~json
{
  "source": "00bccbfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc00`](#insn-00bccc00)

~~~json
{
  "source": "00bccc00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc1c`](#insn-00bccc1c)

~~~json
{
  "source": "00bccc1c",
  "target": "00bccc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc28`](#insn-00bccc28)

~~~json
{
  "source": "00bccc28",
  "target": "00bccc78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc30`](#insn-00bccc30)

~~~json
{
  "source": "00bccc30",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccc50`](#insn-00bccc50)

~~~json
{
  "source": "00bccc50",
  "target": "00bccc64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc5c`](#insn-00bccc5c)

~~~json
{
  "source": "00bccc5c",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccc68`](#insn-00bccc68)

~~~json
{
  "source": "00bccc68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc6c`](#insn-00bccc6c)

~~~json
{
  "source": "00bccc6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccc7c`](#insn-00bccc7c)

~~~json
{
  "source": "00bccc7c",
  "target": "00c5c040",
  "target_space": "ram",
  "resolution": "function"
}
~~~
