# 00a3fcec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00a3f984`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3f/00a3f984.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0032.md#compare-aabdfee549772affd8e42d6cd503b3d3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a3fcec",
  "name": "FUN_00a3fcec",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a9279e752a7a589bdc587c344bb07b92c245761b52e6d64e1a0f5463ff87965a",
  "source_text_sha256": "a9279e752a7a589bdc587c344bb07b92c245761b52e6d64e1a0f5463ff87965a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a3fcec",
        "00a3fd37"
      ]
    ],
    "bytes_sha256": "9344089f25fdcf781611665cf6dc8490e8577ce44271f5d98289266e4c49d6f1",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [005c1b9c](../005c1/005c1b9c.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 712 bytes

~~~c

void FUN_00a3fcec(long param_1)

{
                    /* catch() { ... } // from try @ 00a3df30 with catch @ 00a3fd04 */
  FUN_005c1b9c(param_1 + 0x40,*(undefined8 *)(param_1 + 0x48));
  FUN_005c1b9c(param_1 + 0x28,*(undefined8 *)(param_1 + 0x30));
                    /* catch() { ... } // from try @ 00a3df1c with catch @ 00a3fd18 */
  if ((*(byte *)(param_1 + 0x10) & 1) == 0) {
                    /* catch() { ... } // from try @ 00a3d6d0 with catch @ 00a3fd20 */
    return;
  }
                    /* catch() { ... } // from try @ 00a3d640 with catch @ 00a3fd28 */
                    /* catch() { ... } // from try @ 00a3d7ec with catch @ 00a3fd30 */
  _ZdlPv(*(void **)(param_1 + 0x20));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a3fcec"></a> `00a3fcec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00a3fcf0"></a> `00a3fcf0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fcf4"></a> `00a3fcf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a3fcf8"></a> `00a3fcf8` | `01 24 40 f9` | ldr x1,[x0, #0x48] | `FALL_THROUGH`
<a id="insn-00a3fcfc"></a> `00a3fcfc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a3fd00"></a> `00a3fd00` | `00 00 01 91` | add x0,x0,#0x40 | `FALL_THROUGH`
<a id="insn-00a3fd04"></a> `00a3fd04` | `a6 07 ee 97` | bl 0x005c1b9c | `UNCONDITIONAL_CALL`
<a id="insn-00a3fd08"></a> `00a3fd08` | `61 1a 40 f9` | ldr x1,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00a3fd0c"></a> `00a3fd0c` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00a3fd10"></a> `00a3fd10` | `a3 07 ee 97` | bl 0x005c1b9c | `UNCONDITIONAL_CALL`
<a id="insn-00a3fd14"></a> `00a3fd14` | `68 42 40 39` | ldrb w8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fd18"></a> `00a3fd18` | `88 00 00 37` | tbnz w8,#0x0,0x00a3fd28 | `CONDITIONAL_JUMP`
<a id="insn-00a3fd1c"></a> `00a3fd1c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fd20"></a> `00a3fd20` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a3fd24"></a> `00a3fd24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a3fd28"></a> `00a3fd28` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00a3fd2c"></a> `00a3fd2c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fd30"></a> `00a3fd30` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a3fd34"></a> `00a3fd34` | `2b 65 08 14` | b 0x00c591e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a3fcec`](#insn-00a3fcec) 範囲 `[['00a3fcec', '00a3fd03']]`
  - `FALL_THROUGH` [`00a3fd00`](#insn-00a3fd00) → [`00a3fd04`](#insn-00a3fd04)
- ブロック [`00a3fd04`](#insn-00a3fd04) 範囲 `[['00a3fd04', '00a3fd17']]`
  - `FALL_THROUGH` [`00a3fd14`](#insn-00a3fd14) → [`00a3fd18`](#insn-00a3fd18)
- ブロック [`00a3fd18`](#insn-00a3fd18) 範囲 `[['00a3fd18', '00a3fd1b']]`
  - `CONDITIONAL_JUMP` [`00a3fd18`](#insn-00a3fd18) → [`00a3fd28`](#insn-00a3fd28)
  - `FALL_THROUGH` [`00a3fd18`](#insn-00a3fd18) → [`00a3fd1c`](#insn-00a3fd1c)
- ブロック [`00a3fd1c`](#insn-00a3fd1c) 範囲 `[['00a3fd1c', '00a3fd1f']]`
  - `FALL_THROUGH` [`00a3fd1c`](#insn-00a3fd1c) → [`00a3fd20`](#insn-00a3fd20)
- ブロック [`00a3fd20`](#insn-00a3fd20) 範囲 `[['00a3fd20', '00a3fd27']]`
- ブロック [`00a3fd28`](#insn-00a3fd28) 範囲 `[['00a3fd28', '00a3fd2f']]`
  - `FALL_THROUGH` [`00a3fd2c`](#insn-00a3fd2c) → [`00a3fd30`](#insn-00a3fd30)
- ブロック [`00a3fd30`](#insn-00a3fd30) 範囲 `[['00a3fd30', '00a3fd37']]`

## 命令位置別の参照

- [`00a3fcec`](#insn-00a3fcec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fcf0`](#insn-00a3fcf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd04`](#insn-00a3fd04) → [`005c1b9c`](../005c1/005c1b9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005c1b9c` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd10`](#insn-00a3fd10) → [`005c1b9c`](../005c1/005c1b9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005c1b9c` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd18`](#insn-00a3fd18) → [`00a3fd28`](#insn-00a3fd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd1c`](#insn-00a3fd1c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd20`](#insn-00a3fd20) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd2c`](#insn-00a3fd2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd30`](#insn-00a3fd30) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fd34`](#insn-00a3fd34) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a3fcec`](#insn-00a3fcec)

~~~json
{
  "source": "00a3fcec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fcf0`](#insn-00a3fcf0)

~~~json
{
  "source": "00a3fcf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd04`](#insn-00a3fd04)

~~~json
{
  "source": "00a3fd04",
  "target": "005c1b9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a3fd10`](#insn-00a3fd10)

~~~json
{
  "source": "00a3fd10",
  "target": "005c1b9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a3fd18`](#insn-00a3fd18)

~~~json
{
  "source": "00a3fd18",
  "target": "00a3fd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd1c`](#insn-00a3fd1c)

~~~json
{
  "source": "00a3fd1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd20`](#insn-00a3fd20)

~~~json
{
  "source": "00a3fd20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd2c`](#insn-00a3fd2c)

~~~json
{
  "source": "00a3fd2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd30`](#insn-00a3fd30)

~~~json
{
  "source": "00a3fd30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fd34`](#insn-00a3fd34)

~~~json
{
  "source": "00a3fd34",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
