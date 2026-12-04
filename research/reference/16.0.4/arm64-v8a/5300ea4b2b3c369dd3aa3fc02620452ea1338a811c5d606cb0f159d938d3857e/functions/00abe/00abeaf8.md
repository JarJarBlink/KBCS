# 00abeaf8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00abe874`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00abe/00abe874.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-7f17be6a053a27a3e21b53af8f856906)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abeaf8",
  "name": "FUN_00abeaf8",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f871b1a96bb6efc37d42ee1224499e09561a14d63ca1fc0512b5f930001f14e",
  "source_text_sha256": "0f871b1a96bb6efc37d42ee1224499e09561a14d63ca1fc0512b5f930001f14e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abeaf8",
        "00abeb53"
      ]
    ],
    "bytes_sha256": "05fdd05902f75de6995c7110131f252c06e0247ea2d975490baaf900812ed8fa",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0084f6f8](../0084f/0084f6f8.md)

## 呼び出し先

- [005c1b9c](../005c1/005c1b9c.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 715 bytes

~~~c

void FUN_00abeaf8(long param_1)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)(param_1 + 0x50);
  *(undefined4 *)(param_1 + 0x68) = 0;
  *(undefined8 *)(param_1 + 0x60) = 0;
  *(undefined8 *)(param_1 + 0x38) = *(undefined8 *)(param_1 + 0x30);
                    /* catch() { ... } // from try @ 00abe96c with catch @ 00abeb20 */
  FUN_005c1b9c(param_1 + 0x48,*puVar1);
  *puVar1 = 0;
  *(undefined8 *)(param_1 + 0x58) = 0;
  *(undefined4 *)(param_1 + 0x70) = 0xffffffff;
  *(undefined8 **)(param_1 + 0x48) = puVar1;
  *(undefined1 *)(param_1 + 0x6c) = 0;
  *(undefined8 *)(param_1 + 0x80) = *(undefined8 *)(param_1 + 0x78);
  *(undefined8 *)(param_1 + 0x98) = *(undefined8 *)(param_1 + 0x90);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abeaf8"></a> `00abeaf8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00abeafc"></a> `00abeafc` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abeb00"></a> `00abeb00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abeb04"></a> `00abeb04` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abeb08"></a> `00abeb08` | `61 0e 45 f8` | ldr x1,[x19, #0x50]! | `FALL_THROUGH`
<a id="insn-00abeb0c"></a> `00abeb0c` | `68 02 5e f8` | ldur x8,[x19, #-0x20] | `FALL_THROUGH`
<a id="insn-00abeb10"></a> `00abeb10` | `60 22 00 d1` | sub x0,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abeb14"></a> `00abeb14` | `7f 1a 00 b9` | str wzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00abeb18"></a> `00abeb18` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abeb1c"></a> `00abeb1c` | `68 82 1e f8` | stur x8,[x19, #-0x18] | `FALL_THROUGH`
<a id="insn-00abeb20"></a> `00abeb20` | `1f 0c ec 97` | bl 0x005c1b9c | `UNCONDITIONAL_CALL`
<a id="insn-00abeb24"></a> `00abeb24` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00abeb28"></a> `00abeb28` | `69 16 40 f9` | ldr x9,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00abeb2c"></a> `00abeb2c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00abeb30"></a> `00abeb30` | `68 22 00 b9` | str w8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abeb34"></a> `00abeb34` | `68 22 40 f9` | ldr x8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00abeb38"></a> `00abeb38` | `73 82 1f f8` | stur x19,[x19, #-0x8] | `FALL_THROUGH`
<a id="insn-00abeb3c"></a> `00abeb3c` | `7f 72 00 39` | strb wzr,[x19, #0x1c] | `FALL_THROUGH`
<a id="insn-00abeb40"></a> `00abeb40` | `69 1a 00 f9` | str x9,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00abeb44"></a> `00abeb44` | `68 26 00 f9` | str x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00abeb48"></a> `00abeb48` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abeb4c"></a> `00abeb4c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00abeb50"></a> `00abeb50` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abeaf8`](#insn-00abeaf8) 範囲 `[['00abeaf8', '00abeb1f']]`
  - `FALL_THROUGH` [`00abeb1c`](#insn-00abeb1c) → [`00abeb20`](#insn-00abeb20)
- ブロック [`00abeb20`](#insn-00abeb20) 範囲 `[['00abeb20', '00abeb53']]`

## 命令位置別の参照

- [`00abeaf8`](#insn-00abeaf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeafc`](#insn-00abeafc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeb20`](#insn-00abeb20) → [`005c1b9c`](../005c1/005c1b9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005c1b9c` · 推定シンボル `None` · 推定型 `None`
- [`00abeb48`](#insn-00abeb48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeb4c`](#insn-00abeb4c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abeaf8`](#insn-00abeaf8)

~~~json
{
  "source": "00abeaf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeafc`](#insn-00abeafc)

~~~json
{
  "source": "00abeafc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeb20`](#insn-00abeb20)

~~~json
{
  "source": "00abeb20",
  "target": "005c1b9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abeb48`](#insn-00abeb48)

~~~json
{
  "source": "00abeb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeb4c`](#insn-00abeb4c)

~~~json
{
  "source": "00abeb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
