# 00afabf8

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00af9c04`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00af9/00af9c04.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0069.md#compare-ac364e832aaa81d5e4efba96c4fb76ca)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00afae7c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afa/00afae7c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0009.md#compare-6aa1265c246f4d916d297ea2c6857f38)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afabf8",
  "name": "FUN_00afabf8",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "df16392aad6e90fa0a3dba46607e774faeadafc5cdb76828d015878603193f40",
  "source_text_sha256": "df16392aad6e90fa0a3dba46607e774faeadafc5cdb76828d015878603193f40",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00afabf8",
        "00afac3f"
      ]
    ],
    "bytes_sha256": "b890dd7baa502cef9aaad6d820e6d0bcd3773e32de53a2ed16e1d4ee7c101036",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0070ee64](../0070e/0070ee64.md)
- [00711df8](../00711/00711df8.md)

## 呼び出し先

- [008524fc](../00852/008524fc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 548 bytes

~~~c

bool FUN_00afabf8(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_008524fc();
                    /* try { // try from 00afac14 to 00bfac1b has its CatchHandler @ 00afac48 */
                    /* catch() { ... } // from try @ 00afab58 with catch @ 00afac1c
                       try { // try from 00afac1c to 00bfad0f has its CatchHandler @ 00afa81c */
                    /* catch() { ... } // from try @ 00afa944 with catch @ 00afac34 */
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x849b4) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afabf8"></a> `00afabf8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afabfc"></a> `00afabfc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afac00"></a> `00afac00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afac04"></a> `00afac04` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afac08"></a> `00afac08` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afac0c"></a> `00afac0c` | `3c 5e f5 97` | bl 0x008524fc | `UNCONDITIONAL_CALL`
<a id="insn-00afac10"></a> `00afac10` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afac14"></a> `00afac14` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afac18"></a> `00afac18` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac1c"></a> `00afac1c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afac20"></a> `00afac20` | `89 36 89 52` | mov w9,#0x49b4 | `FALL_THROUGH`
<a id="insn-00afac24"></a> `00afac24` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afac28"></a> `00afac28` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afac2c"></a> `00afac2c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afac30"></a> `00afac30` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afac34"></a> `00afac34` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afac38"></a> `00afac38` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afac3c"></a> `00afac3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afabf8`](#insn-00afabf8) 範囲 `[['00afabf8', '00afac13']]`
  - `FALL_THROUGH` [`00afac10`](#insn-00afac10) → [`00afac14`](#insn-00afac14)
- ブロック [`00afac14`](#insn-00afac14) 範囲 `[['00afac14', '00afac1b']]`
  - `FALL_THROUGH` [`00afac18`](#insn-00afac18) → [`00afac1c`](#insn-00afac1c)
- ブロック [`00afac1c`](#insn-00afac1c) 範囲 `[['00afac1c', '00afac33']]`
  - `FALL_THROUGH` [`00afac30`](#insn-00afac30) → [`00afac34`](#insn-00afac34)
- ブロック [`00afac34`](#insn-00afac34) 範囲 `[['00afac34', '00afac3f']]`

## 命令位置別の参照

- [`00afabf8`](#insn-00afabf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabfc`](#insn-00afabfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac0c`](#insn-00afac0c) → [`008524fc`](../00852/008524fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008524fc` · 推定シンボル `None` · 推定型 `None`
- [`00afac34`](#insn-00afac34) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac38`](#insn-00afac38) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afabf8`](#insn-00afabf8)

~~~json
{
  "source": "00afabf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabfc`](#insn-00afabfc)

~~~json
{
  "source": "00afabfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac0c`](#insn-00afac0c)

~~~json
{
  "source": "00afac0c",
  "target": "008524fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac34`](#insn-00afac34)

~~~json
{
  "source": "00afac34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac38`](#insn-00afac38)

~~~json
{
  "source": "00afac38",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
