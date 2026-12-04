# 00c2ecbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c2ea38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2ea38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0087.md#compare-94ede18f663abe939c104b6d526fdc3d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2ecbc",
  "name": "_ZNKSt6__ndk120__time_get_c_storageIwE8__monthsEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4c303b858069ee2637dc3ca2939b1b3866914003a6bf35bf45a78cf566328622",
  "source_text_sha256": "4c303b858069ee2637dc3ca2939b1b3866914003a6bf35bf45a78cf566328622",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2ecbc",
        "00c2ed23"
      ]
    ],
    "bytes_sha256": "dd0dadf2bdc78a964cbedffea0a1bc4e37ac1acf77582cb90e21b534ad961ab2",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c2ed3c](../00c2e/00c2ed3c.md)
- [00c59180](../00c59/00c59180.md)
- [00c591a0](../00c59/00c591a0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 404 bytes

~~~c

undefined * _ZNKSt6__ndk120__time_get_c_storageIwE8__monthsEv(void)

{
  int iVar1;
  
                    /* try { // try from 00c2ecf8 to 00d2ed7f has its CatchHandler @ 00c2eee0 */
  if (((DAT_01129220 & 1) == 0) && (iVar1 = __cxa_guard_acquire(&DAT_01129220), iVar1 != 0)) {
    FUN_00c2ed3c();
    DAT_01129218 = &DAT_011297e0;
    __cxa_guard_release(&DAT_01129220);
  }
  return DAT_01129218;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2ecbc"></a> `00c2ecbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c2ecc0"></a> `00c2ecc0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00c2ecc4"></a> `00c2ecc4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2ecc8"></a> `00c2ecc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c2eccc"></a> `00c2eccc` | `c8 27 00 f0` | adrp x8,0x1129000 | `FALL_THROUGH`
<a id="insn-00c2ecd0"></a> `00c2ecd0` | `08 81 08 91` | add x8,x8,#0x220 | `FALL_THROUGH`
<a id="insn-00c2ecd4"></a> `00c2ecd4` | `d3 27 00 f0` | adrp x19,0x1129000 | `FALL_THROUGH`
<a id="insn-00c2ecd8"></a> `00c2ecd8` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00c2ecdc"></a> `00c2ecdc` | `c8 00 00 36` | tbz w8,#0x0,0x00c2ecf4 | `CONDITIONAL_JUMP`
<a id="insn-00c2ece0"></a> `00c2ece0` | `60 0e 41 f9` | ldr x0,[x19, #0x218] | `FALL_THROUGH`
<a id="insn-00c2ece4"></a> `00c2ece4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2ece8"></a> `00c2ece8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00c2ecec"></a> `00c2ecec` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c2ecf0"></a> `00c2ecf0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c2ecf4"></a> `00c2ecf4` | `c0 27 00 f0` | adrp x0,0x1129000 | `FALL_THROUGH`
<a id="insn-00c2ecf8"></a> `00c2ecf8` | `00 80 08 91` | add x0,x0,#0x220 | `FALL_THROUGH`
<a id="insn-00c2ecfc"></a> `00c2ecfc` | `21 a9 00 94` | bl 0x00c59180 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ed00"></a> `00c2ed00` | `00 ff ff 34` | cbz w0,0x00c2ece0 | `CONDITIONAL_JUMP`
<a id="insn-00c2ed04"></a> `00c2ed04` | `0e 00 00 94` | bl 0x00c2ed3c | `UNCONDITIONAL_CALL`
<a id="insn-00c2ed08"></a> `00c2ed08` | `c8 27 00 f0` | adrp x8,0x1129000 | `FALL_THROUGH`
<a id="insn-00c2ed0c"></a> `00c2ed0c` | `08 81 1f 91` | add x8,x8,#0x7e0 | `FALL_THROUGH`
<a id="insn-00c2ed10"></a> `00c2ed10` | `c0 27 00 f0` | adrp x0,0x1129000 | `FALL_THROUGH`
<a id="insn-00c2ed14"></a> `00c2ed14` | `00 80 08 91` | add x0,x0,#0x220 | `FALL_THROUGH`
<a id="insn-00c2ed18"></a> `00c2ed18` | `68 0e 01 f9` | str x8,[x19, #0x218] | `FALL_THROUGH`
<a id="insn-00c2ed1c"></a> `00c2ed1c` | `21 a9 00 94` | bl 0x00c591a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ed20"></a> `00c2ed20` | `f0 ff ff 17` | b 0x00c2ece0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c2ecbc`](#insn-00c2ecbc) 範囲 `[['00c2ecbc', '00c2ecdf']]`
  - `CONDITIONAL_JUMP` [`00c2ecdc`](#insn-00c2ecdc) → [`00c2ecf4`](#insn-00c2ecf4)
  - `FALL_THROUGH` [`00c2ecdc`](#insn-00c2ecdc) → [`00c2ece0`](#insn-00c2ece0)
- ブロック [`00c2ece0`](#insn-00c2ece0) 範囲 `[['00c2ece0', '00c2ecf3']]`
- ブロック [`00c2ecf4`](#insn-00c2ecf4) 範囲 `[['00c2ecf4', '00c2ecf7']]`
  - `FALL_THROUGH` [`00c2ecf4`](#insn-00c2ecf4) → [`00c2ecf8`](#insn-00c2ecf8)
- ブロック [`00c2ecf8`](#insn-00c2ecf8) 範囲 `[['00c2ecf8', '00c2ed03']]`
  - `CONDITIONAL_JUMP` [`00c2ed00`](#insn-00c2ed00) → [`00c2ece0`](#insn-00c2ece0)
  - `FALL_THROUGH` [`00c2ed00`](#insn-00c2ed00) → [`00c2ed04`](#insn-00c2ed04)
- ブロック [`00c2ed04`](#insn-00c2ed04) 範囲 `[['00c2ed04', '00c2ed23']]`
  - `UNCONDITIONAL_JUMP` [`00c2ed20`](#insn-00c2ed20) → [`00c2ece0`](#insn-00c2ece0)

## 命令位置別の参照

- [`00c2ecc0`](#insn-00c2ecc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ecc4`](#insn-00c2ecc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ecd8`](#insn-00c2ecd8) → `01129220`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c2ecdc`](#insn-00c2ecdc) → [`00c2ecf4`](#insn-00c2ecf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ece0`](#insn-00c2ece0) → `01129218`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c2ece0`](#insn-00c2ece0) → `011297e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ece4`](#insn-00c2ece4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ece8`](#insn-00c2ece8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ecf8`](#insn-00c2ecf8) → `01129220`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c2ecfc`](#insn-00c2ecfc) → [`00c59180`](../00c59/00c59180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59180` · 推定シンボル `None` · 推定型 `None`
- [`00c2ed00`](#insn-00c2ed00) → [`00c2ece0`](#insn-00c2ece0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ed04`](#insn-00c2ed04) → [`00c2ed3c`](00c2ed3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c2ed3c` · 推定シンボル `None` · 推定型 `None`
- [`00c2ed14`](#insn-00c2ed14) → `01129220`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c2ed18`](#insn-00c2ed18) → `01129218`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c2ed18`](#insn-00c2ed18) → `011297e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ed1c`](#insn-00c2ed1c) → [`00c591a0`](../00c59/00c591a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591a0` · 推定シンボル `None` · 推定型 `None`
- [`00c2ed20`](#insn-00c2ed20) → [`00c2ece0`](#insn-00c2ece0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2ecc0`](#insn-00c2ecc0)

~~~json
{
  "source": "00c2ecc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ecc4`](#insn-00c2ecc4)

~~~json
{
  "source": "00c2ecc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ecd8`](#insn-00c2ecd8)

~~~json
{
  "source": "00c2ecd8",
  "target": "01129220",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129220",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c2ecdc`](#insn-00c2ecdc)

~~~json
{
  "source": "00c2ecdc",
  "target": "00c2ecf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ece0`](#insn-00c2ece0)

~~~json
{
  "source": "00c2ece0",
  "target": "01129218",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129218",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c2ece0`](#insn-00c2ece0)

~~~json
{
  "source": "00c2ece0",
  "target": "011297e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ece4`](#insn-00c2ece4)

~~~json
{
  "source": "00c2ece4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ece8`](#insn-00c2ece8)

~~~json
{
  "source": "00c2ece8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ecf8`](#insn-00c2ecf8)

~~~json
{
  "source": "00c2ecf8",
  "target": "01129220",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129220",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c2ecfc`](#insn-00c2ecfc)

~~~json
{
  "source": "00c2ecfc",
  "target": "00c59180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ed00`](#insn-00c2ed00)

~~~json
{
  "source": "00c2ed00",
  "target": "00c2ece0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ed04`](#insn-00c2ed04)

~~~json
{
  "source": "00c2ed04",
  "target": "00c2ed3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ed14`](#insn-00c2ed14)

~~~json
{
  "source": "00c2ed14",
  "target": "01129220",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129220",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c2ed18`](#insn-00c2ed18)

~~~json
{
  "source": "00c2ed18",
  "target": "01129218",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129218",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c2ed18`](#insn-00c2ed18)

~~~json
{
  "source": "00c2ed18",
  "target": "011297e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ed1c`](#insn-00c2ed1c)

~~~json
{
  "source": "00c2ed1c",
  "target": "00c591a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ed20`](#insn-00c2ed20)

~~~json
{
  "source": "00c2ed20",
  "target": "00c2ece0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
