# 00afbac4

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00afaad0`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00afa/00afaad0.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/alignment_unresolved-0013.md#compare-bf7d00d4d3ab18eeda42f212b931c048)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00afbd48`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afb/00afbd48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0010.md#compare-670e70077930ed330f67529a2caef3be)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbac4",
  "name": "FUN_00afbac4",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cd814ee285e267aaa4d8e4d68210b682bcd0dad369818ddcd135d30a0fe11ff9",
  "source_text_sha256": "cd814ee285e267aaa4d8e4d68210b682bcd0dad369818ddcd135d30a0fe11ff9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00afbac4",
        "00afbb0b"
      ]
    ],
    "bytes_sha256": "55ef3517839162b776767d2b15fb8d5cc6d05d5bdf043e1a84a969beae4a0b9c",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fbd2c](../005fb/005fbd2c.md)
- [0070ee64](../0070e/0070ee64.md)
- [00711df8](../00711/00711df8.md)

## 呼び出し先

- [008524fc](../00852/008524fc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 876 bytes

~~~c

bool FUN_00afbac4(int param_1,int param_2)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afb068 with catch @ 00afbac8 */
                    /* catch() { ... } // from try @ 00afb058 with catch @ 00afbacc */
                    /* catch() { ... } // from try @ 00afafe4 with catch @ 00afbad0 */
  lVar1 = FUN_008524fc();
                    /* catch() { ... } // from try @ 00afafd4 with catch @ 00afbae8 */
                    /* catch() { ... } // from try @ 00afb5f4 with catch @ 00afbb00 */
                    /* catch() { ... } // from try @ 00afb5c4 with catch @ 00afbb04
                       catch() { ... } // from try @ 00afb690 with catch @ 00afbb04 */
                    /* catch() { ... } // from try @ 00afb3e8 with catch @ 00afbb08 */
  return *(int *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a20) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbac4"></a> `00afbac4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afbac8"></a> `00afbac8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbacc"></a> `00afbacc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbad0"></a> `00afbad0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbad4"></a> `00afbad4` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbad8"></a> `00afbad8` | `89 5a f5 97` | bl 0x008524fc | `UNCONDITIONAL_CALL`
<a id="insn-00afbadc"></a> `00afbadc` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afbae0"></a> `00afbae0` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afbae4"></a> `00afbae4` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbae8"></a> `00afbae8` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afbaec"></a> `00afbaec` | `09 44 89 52` | mov w9,#0x4a20 | `FALL_THROUGH`
<a id="insn-00afbaf0"></a> `00afbaf0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbaf4"></a> `00afbaf4` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbaf8"></a> `00afbaf8` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbafc"></a> `00afbafc` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afbb00"></a> `00afbb00` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbb04"></a> `00afbb04` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afbb08"></a> `00afbb08` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbac4`](#insn-00afbac4) 範囲 `[['00afbac4', '00afbac7']]`
  - `FALL_THROUGH` [`00afbac4`](#insn-00afbac4) → [`00afbac8`](#insn-00afbac8)
- ブロック [`00afbac8`](#insn-00afbac8) 範囲 `[['00afbac8', '00afbacb']]`
  - `FALL_THROUGH` [`00afbac8`](#insn-00afbac8) → [`00afbacc`](#insn-00afbacc)
- ブロック [`00afbacc`](#insn-00afbacc) 範囲 `[['00afbacc', '00afbacf']]`
  - `FALL_THROUGH` [`00afbacc`](#insn-00afbacc) → [`00afbad0`](#insn-00afbad0)
- ブロック [`00afbad0`](#insn-00afbad0) 範囲 `[['00afbad0', '00afbae7']]`
  - `FALL_THROUGH` [`00afbae4`](#insn-00afbae4) → [`00afbae8`](#insn-00afbae8)
- ブロック [`00afbae8`](#insn-00afbae8) 範囲 `[['00afbae8', '00afbaff']]`
  - `FALL_THROUGH` [`00afbafc`](#insn-00afbafc) → [`00afbb00`](#insn-00afbb00)
- ブロック [`00afbb00`](#insn-00afbb00) 範囲 `[['00afbb00', '00afbb03']]`
  - `FALL_THROUGH` [`00afbb00`](#insn-00afbb00) → [`00afbb04`](#insn-00afbb04)
- ブロック [`00afbb04`](#insn-00afbb04) 範囲 `[['00afbb04', '00afbb07']]`
  - `FALL_THROUGH` [`00afbb04`](#insn-00afbb04) → [`00afbb08`](#insn-00afbb08)
- ブロック [`00afbb08`](#insn-00afbb08) 範囲 `[['00afbb08', '00afbb0b']]`

## 命令位置別の参照

- [`00afbac4`](#insn-00afbac4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbac8`](#insn-00afbac8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbad8`](#insn-00afbad8) → [`008524fc`](../00852/008524fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008524fc` · 推定シンボル `None` · 推定型 `None`
- [`00afbb00`](#insn-00afbb00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbb04`](#insn-00afbb04) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbac4`](#insn-00afbac4)

~~~json
{
  "source": "00afbac4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbac8`](#insn-00afbac8)

~~~json
{
  "source": "00afbac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbad8`](#insn-00afbad8)

~~~json
{
  "source": "00afbad8",
  "target": "008524fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbb00`](#insn-00afbb00)

~~~json
{
  "source": "00afbb00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbb04`](#insn-00afbb04)

~~~json
{
  "source": "00afbb04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
