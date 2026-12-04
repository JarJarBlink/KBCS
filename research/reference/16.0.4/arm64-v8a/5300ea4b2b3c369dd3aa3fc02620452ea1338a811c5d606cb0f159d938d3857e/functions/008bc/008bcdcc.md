# 008bcdcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `008bca64`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008bc/008bca64.md) · 移動量 `+0x368`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0051.md#compare-e2da27a53a2243caf9c766bb9fd7b67d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008bcdcc",
  "name": "FUN_008bcdcc",
  "size": 100,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bb7bb6d2d6a0818833bfaa621f5cbaf94fdd8c7bfb07ae3915674a66ba82611c",
  "source_text_sha256": "bb7bb6d2d6a0818833bfaa621f5cbaf94fdd8c7bfb07ae3915674a66ba82611c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008bcdcc",
        "008bce2f"
      ]
    ],
    "bytes_sha256": "b0810f711801f1de28f3e35917abf4e59d88d445f9ea34b5551e7098e05f83aa",
    "instruction_count": 25,
    "instruction_bytes": 100,
    "body_bytes": 100,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008ae0c0](../008ae/008ae0c0.md)

## 呼び出し先

- [0086aea8](../0086a/0086aea8.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 435 bytes

~~~c

void FUN_008bcdcc(undefined8 *param_1)

{
  void *__ptr;
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)param_1[1];
  if (puVar1 != (undefined8 *)*param_1) {
    do {
      puVar1 = puVar1 + -1;
      __ptr = (void *)*puVar1;
      *puVar1 = 0;
      if (__ptr != (void *)0x0) {
        FUN_0086aea8(__ptr);
        _ZdlPv(__ptr);
      }
      param_1[1] = puVar1;
    } while (puVar1 != (undefined8 *)*param_1);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008bcdcc"></a> `008bcdcc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-008bcdd0"></a> `008bcdd0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bcdd4"></a> `008bcdd4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008bcdd8"></a> `008bcdd8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008bcddc"></a> `008bcddc` | `08 54 40 a9` | ldp x8,x21,[x0] | `FALL_THROUGH`
<a id="insn-008bcde0"></a> `008bcde0` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-008bcde4"></a> `008bcde4` | `e0 01 00 54` | b.eq 0x008bce20 | `CONDITIONAL_JUMP`
<a id="insn-008bcde8"></a> `008bcde8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008bcdec"></a> `008bcdec` | `05 00 00 14` | b 0x008bce00 | `UNCONDITIONAL_JUMP`
<a id="insn-008bcdf0"></a> `008bcdf0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-008bcdf4"></a> `008bcdf4` | `75 06 00 f9` | str x21,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008bcdf8"></a> `008bcdf8` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-008bcdfc"></a> `008bcdfc` | `20 01 00 54` | b.eq 0x008bce20 | `CONDITIONAL_JUMP`
<a id="insn-008bce00"></a> `008bce00` | `b4 8e 5f f8` | ldr x20,[x21, #-0x8]! | `FALL_THROUGH`
<a id="insn-008bce04"></a> `008bce04` | `bf 02 00 f9` | str xzr,[x21] | `FALL_THROUGH`
<a id="insn-008bce08"></a> `008bce08` | `54 ff ff b4` | cbz x20,0x008bcdf0 | `CONDITIONAL_JUMP`
<a id="insn-008bce0c"></a> `008bce0c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008bce10"></a> `008bce10` | `26 b8 fe 97` | bl 0x0086aea8 | `UNCONDITIONAL_CALL`
<a id="insn-008bce14"></a> `008bce14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008bce18"></a> `008bce18` | `f2 70 0e 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-008bce1c"></a> `008bce1c` | `f5 ff ff 17` | b 0x008bcdf0 | `UNCONDITIONAL_JUMP`
<a id="insn-008bce20"></a> `008bce20` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008bce24"></a> `008bce24` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008bce28"></a> `008bce28` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-008bce2c"></a> `008bce2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008bcdcc`](#insn-008bcdcc) 範囲 `[['008bcdcc', '008bcde7']]`
  - `CONDITIONAL_JUMP` [`008bcde4`](#insn-008bcde4) → [`008bce20`](#insn-008bce20)
  - `FALL_THROUGH` [`008bcde4`](#insn-008bcde4) → [`008bcde8`](#insn-008bcde8)
- ブロック [`008bcde8`](#insn-008bcde8) 範囲 `[['008bcde8', '008bcdef']]`
  - `UNCONDITIONAL_JUMP` [`008bcdec`](#insn-008bcdec) → [`008bce00`](#insn-008bce00)
- ブロック [`008bcdf0`](#insn-008bcdf0) 範囲 `[['008bcdf0', '008bcdff']]`
  - `CONDITIONAL_JUMP` [`008bcdfc`](#insn-008bcdfc) → [`008bce20`](#insn-008bce20)
  - `FALL_THROUGH` [`008bcdfc`](#insn-008bcdfc) → [`008bce00`](#insn-008bce00)
- ブロック [`008bce00`](#insn-008bce00) 範囲 `[['008bce00', '008bce0b']]`
  - `CONDITIONAL_JUMP` [`008bce08`](#insn-008bce08) → [`008bcdf0`](#insn-008bcdf0)
  - `FALL_THROUGH` [`008bce08`](#insn-008bce08) → [`008bce0c`](#insn-008bce0c)
- ブロック [`008bce0c`](#insn-008bce0c) 範囲 `[['008bce0c', '008bce1f']]`
  - `UNCONDITIONAL_JUMP` [`008bce1c`](#insn-008bce1c) → [`008bcdf0`](#insn-008bcdf0)
- ブロック [`008bce20`](#insn-008bce20) 範囲 `[['008bce20', '008bce2f']]`

## 命令位置別の参照

- [`008bcdcc`](#insn-008bcdcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bcdd0`](#insn-008bcdd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bcdd4`](#insn-008bcdd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bcde4`](#insn-008bcde4) → [`008bce20`](#insn-008bce20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bcdec`](#insn-008bcdec) → [`008bce00`](#insn-008bce00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bcdfc`](#insn-008bcdfc) → [`008bce20`](#insn-008bce20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bce08`](#insn-008bce08) → [`008bcdf0`](#insn-008bcdf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bce10`](#insn-008bce10) → [`0086aea8`](../0086a/0086aea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086aea8` · 推定シンボル `None` · 推定型 `None`
- [`008bce18`](#insn-008bce18) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`008bce1c`](#insn-008bce1c) → [`008bcdf0`](#insn-008bcdf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bce20`](#insn-008bce20) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bce24`](#insn-008bce24) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bce28`](#insn-008bce28) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008bcdcc`](#insn-008bcdcc)

~~~json
{
  "source": "008bcdcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bcdd0`](#insn-008bcdd0)

~~~json
{
  "source": "008bcdd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bcdd4`](#insn-008bcdd4)

~~~json
{
  "source": "008bcdd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bcde4`](#insn-008bcde4)

~~~json
{
  "source": "008bcde4",
  "target": "008bce20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bcdec`](#insn-008bcdec)

~~~json
{
  "source": "008bcdec",
  "target": "008bce00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bcdfc`](#insn-008bcdfc)

~~~json
{
  "source": "008bcdfc",
  "target": "008bce20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bce08`](#insn-008bce08)

~~~json
{
  "source": "008bce08",
  "target": "008bcdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bce10`](#insn-008bce10)

~~~json
{
  "source": "008bce10",
  "target": "0086aea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bce18`](#insn-008bce18)

~~~json
{
  "source": "008bce18",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bce1c`](#insn-008bce1c)

~~~json
{
  "source": "008bce1c",
  "target": "008bcdf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bce20`](#insn-008bce20)

~~~json
{
  "source": "008bce20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bce24`](#insn-008bce24)

~~~json
{
  "source": "008bce24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bce28`](#insn-008bce28)

~~~json
{
  "source": "008bce28",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
