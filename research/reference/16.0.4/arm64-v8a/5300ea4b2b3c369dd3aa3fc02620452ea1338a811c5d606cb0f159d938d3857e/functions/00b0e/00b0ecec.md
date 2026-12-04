# 00b0ecec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b0ea68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0e/00b0ea68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0068.md#compare-bb637c9f64d21266718af2812a92549f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b0ecec",
  "name": "FUN_00b0ecec",
  "size": 160,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "aa5937615f73d27141c85f32aeb9258a1a6492da1cf8f2b4302c14608af3d449",
  "source_text_sha256": "aa5937615f73d27141c85f32aeb9258a1a6492da1cf8f2b4302c14608af3d449",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b0ecec",
        "00b0ed8b"
      ]
    ],
    "bytes_sha256": "ca7d12b2593d98c96cec857394940e35696266a45efd9064defe52ee689a1ae4",
    "instruction_count": 40,
    "instruction_bytes": 160,
    "body_bytes": 160,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047b064](../0047b/0047b064.md)
- [0047d144](../0047d/0047d144.md)
- [00b0c698](../00b0c/00b0c698.md)
- [00b0d014](../00b0d/00b0d014.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 726 bytes

~~~c

void FUN_00b0ecec(long param_1,undefined8 param_2,int *param_3)

{
  long lVar1;
  int iVar2;
  int iVar3;
  int iVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  
  iVar2 = *param_3;
  if (iVar2 == 4) {
    lVar1 = *(long *)(param_1 + 8);
    uVar5 = *(undefined8 *)(param_1 + 0x10);
    iVar2 = *(int *)(lVar1 + 0x48) + 1;
    iVar4 = FUN_00b0c698(lVar1,0xffffffff,0,0);
    iVar3 = 0;
    if (iVar4 != 0) {
      iVar3 = iVar2 / iVar4;
    }
    FUN_00b0d014(lVar1,uVar5,iVar2 - iVar3 * iVar4);
    return;
  }
  if (iVar2 == 3) {
    uVar5 = FUN_0047b064();
    uVar6 = 0xb;
  }
  else {
    if (iVar2 != 0) {
      return;
    }
    uVar5 = FUN_0047b064();
    uVar6 = 10;
  }
  FUN_0047d144(uVar5,uVar6,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b0ecec"></a> `00b0ecec` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b0ecf0"></a> `00b0ecf0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ecf4"></a> `00b0ecf4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ecf8"></a> `00b0ecf8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b0ecfc"></a> `00b0ecfc` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00b0ed00"></a> `00b0ed00` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b0ed04"></a> `00b0ed04` | `c0 01 00 54` | b.eq 0x00b0ed3c | `CONDITIONAL_JUMP`
<a id="insn-00b0ed08"></a> `00b0ed08` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00b0ed0c"></a> `00b0ed0c` | `a0 00 00 54` | b.eq 0x00b0ed20 | `CONDITIONAL_JUMP`
<a id="insn-00b0ed10"></a> `00b0ed10` | `68 03 00 35` | cbnz w8,0x00b0ed7c | `CONDITIONAL_JUMP`
<a id="insn-00b0ed14"></a> `00b0ed14` | `d4 b0 e5 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ed18"></a> `00b0ed18` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00b0ed1c"></a> `00b0ed1c` | `03 00 00 14` | b 0x00b0ed28 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ed20"></a> `00b0ed20` | `d1 b0 e5 97` | bl 0x0047b064 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ed24"></a> `00b0ed24` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00b0ed28"></a> `00b0ed28` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b0ed2c"></a> `00b0ed2c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ed30"></a> `00b0ed30` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ed34"></a> `00b0ed34` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b0ed38"></a> `00b0ed38` | `03 b9 e5 17` | b 0x0047d144 | `CALL_TERMINATOR`
<a id="insn-00b0ed3c"></a> `00b0ed3c` | `13 d0 40 a9` | ldp x19,x20,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00b0ed40"></a> `00b0ed40` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00b0ed44"></a> `00b0ed44` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00b0ed48"></a> `00b0ed48` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00b0ed4c"></a> `00b0ed4c` | `68 4a 40 b9` | ldr w8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00b0ed50"></a> `00b0ed50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ed54"></a> `00b0ed54` | `15 05 00 11` | add w21,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b0ed58"></a> `00b0ed58` | `50 f6 ff 97` | bl 0x00b0c698 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ed5c"></a> `00b0ed5c` | `a8 0e c0 1a` | sdiv w8,w21,w0 | `FALL_THROUGH`
<a id="insn-00b0ed60"></a> `00b0ed60` | `02 d5 00 1b` | msub w2,w8,w0,w21 | `FALL_THROUGH`
<a id="insn-00b0ed64"></a> `00b0ed64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ed68"></a> `00b0ed68` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b0ed6c"></a> `00b0ed6c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ed70"></a> `00b0ed70` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ed74"></a> `00b0ed74` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b0ed78"></a> `00b0ed78` | `a7 f8 ff 17` | b 0x00b0d014 | `CALL_TERMINATOR`
<a id="insn-00b0ed7c"></a> `00b0ed7c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ed80"></a> `00b0ed80` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ed84"></a> `00b0ed84` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b0ed88"></a> `00b0ed88` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b0ecec`](#insn-00b0ecec) 範囲 `[['00b0ecec', '00b0ed07']]`
  - `CONDITIONAL_JUMP` [`00b0ed04`](#insn-00b0ed04) → [`00b0ed3c`](#insn-00b0ed3c)
  - `FALL_THROUGH` [`00b0ed04`](#insn-00b0ed04) → [`00b0ed08`](#insn-00b0ed08)
- ブロック [`00b0ed08`](#insn-00b0ed08) 範囲 `[['00b0ed08', '00b0ed0f']]`
  - `CONDITIONAL_JUMP` [`00b0ed0c`](#insn-00b0ed0c) → [`00b0ed20`](#insn-00b0ed20)
  - `FALL_THROUGH` [`00b0ed0c`](#insn-00b0ed0c) → [`00b0ed10`](#insn-00b0ed10)
- ブロック [`00b0ed10`](#insn-00b0ed10) 範囲 `[['00b0ed10', '00b0ed13']]`
  - `CONDITIONAL_JUMP` [`00b0ed10`](#insn-00b0ed10) → [`00b0ed7c`](#insn-00b0ed7c)
  - `FALL_THROUGH` [`00b0ed10`](#insn-00b0ed10) → [`00b0ed14`](#insn-00b0ed14)
- ブロック [`00b0ed14`](#insn-00b0ed14) 範囲 `[['00b0ed14', '00b0ed1f']]`
  - `UNCONDITIONAL_JUMP` [`00b0ed1c`](#insn-00b0ed1c) → [`00b0ed28`](#insn-00b0ed28)
- ブロック [`00b0ed20`](#insn-00b0ed20) 範囲 `[['00b0ed20', '00b0ed27']]`
  - `FALL_THROUGH` [`00b0ed24`](#insn-00b0ed24) → [`00b0ed28`](#insn-00b0ed28)
- ブロック [`00b0ed28`](#insn-00b0ed28) 範囲 `[['00b0ed28', '00b0ed3b']]`
- ブロック [`00b0ed3c`](#insn-00b0ed3c) 範囲 `[['00b0ed3c', '00b0ed7b']]`
- ブロック [`00b0ed7c`](#insn-00b0ed7c) 範囲 `[['00b0ed7c', '00b0ed8b']]`

## 命令位置別の参照

- [`00b0ecec`](#insn-00b0ecec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ecf0`](#insn-00b0ecf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ecf4`](#insn-00b0ecf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed04`](#insn-00b0ed04) → [`00b0ed3c`](#insn-00b0ed3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed0c`](#insn-00b0ed0c) → [`00b0ed20`](#insn-00b0ed20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed10`](#insn-00b0ed10) → [`00b0ed7c`](#insn-00b0ed7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed14`](#insn-00b0ed14) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed1c`](#insn-00b0ed1c) → [`00b0ed28`](#insn-00b0ed28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed20`](#insn-00b0ed20) → [`0047b064`](../0047b/0047b064.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047b064` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed2c`](#insn-00b0ed2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed30`](#insn-00b0ed30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed34`](#insn-00b0ed34) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed38`](#insn-00b0ed38) → [`0047d144`](../0047d/0047d144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d144` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed58`](#insn-00b0ed58) → [`00b0c698`](../00b0c/00b0c698.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b0c698` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed6c`](#insn-00b0ed6c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed70`](#insn-00b0ed70) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed74`](#insn-00b0ed74) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed78`](#insn-00b0ed78) → [`00b0d014`](../00b0d/00b0d014.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b0d014` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed7c`](#insn-00b0ed7c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed80`](#insn-00b0ed80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ed84`](#insn-00b0ed84) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b0ecec`](#insn-00b0ecec)

~~~json
{
  "source": "00b0ecec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ecf0`](#insn-00b0ecf0)

~~~json
{
  "source": "00b0ecf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ecf4`](#insn-00b0ecf4)

~~~json
{
  "source": "00b0ecf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed04`](#insn-00b0ed04)

~~~json
{
  "source": "00b0ed04",
  "target": "00b0ed3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed0c`](#insn-00b0ed0c)

~~~json
{
  "source": "00b0ed0c",
  "target": "00b0ed20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed10`](#insn-00b0ed10)

~~~json
{
  "source": "00b0ed10",
  "target": "00b0ed7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed14`](#insn-00b0ed14)

~~~json
{
  "source": "00b0ed14",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ed1c`](#insn-00b0ed1c)

~~~json
{
  "source": "00b0ed1c",
  "target": "00b0ed28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed20`](#insn-00b0ed20)

~~~json
{
  "source": "00b0ed20",
  "target": "0047b064",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ed2c`](#insn-00b0ed2c)

~~~json
{
  "source": "00b0ed2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed30`](#insn-00b0ed30)

~~~json
{
  "source": "00b0ed30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed34`](#insn-00b0ed34)

~~~json
{
  "source": "00b0ed34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed38`](#insn-00b0ed38)

~~~json
{
  "source": "00b0ed38",
  "target": "0047d144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ed58`](#insn-00b0ed58)

~~~json
{
  "source": "00b0ed58",
  "target": "00b0c698",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ed6c`](#insn-00b0ed6c)

~~~json
{
  "source": "00b0ed6c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed70`](#insn-00b0ed70)

~~~json
{
  "source": "00b0ed70",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed74`](#insn-00b0ed74)

~~~json
{
  "source": "00b0ed74",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed78`](#insn-00b0ed78)

~~~json
{
  "source": "00b0ed78",
  "target": "00b0d014",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ed7c`](#insn-00b0ed7c)

~~~json
{
  "source": "00b0ed7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed80`](#insn-00b0ed80)

~~~json
{
  "source": "00b0ed80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ed84`](#insn-00b0ed84)

~~~json
{
  "source": "00b0ed84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
