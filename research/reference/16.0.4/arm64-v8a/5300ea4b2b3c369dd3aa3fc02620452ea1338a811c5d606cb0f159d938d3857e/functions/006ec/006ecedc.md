# 006ecedc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0045.md#review-cc79af15ad2e205cc2a7f8d98acde9f8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006ecedc",
  "name": "FUN_006ecedc",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e150eacec4e64b1e885b6e3a06c3b870d564a3511e13bedc4c92d2ab32e35200",
  "source_text_sha256": "e150eacec4e64b1e885b6e3a06c3b870d564a3511e13bedc4c92d2ab32e35200",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006ecedc",
        "006ecf37"
      ]
    ],
    "bytes_sha256": "38f1dd931794b74be70d5833820d126ea508b4b44190b851ba89b997df256248",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006f28e8](../006f2/006f28e8.md)

## 呼び出し先

- [00852654](../00852/00852654.md)
- [008e5b40](../008e5/008e5b40.md)
- [008e5b48](../008e5/008e5b48.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 381 bytes

~~~c

bool FUN_006ecedc(void)

{
  long lVar1;
  ulong uVar2;
  
  lVar1 = FUN_00852654();
  uVar2 = FUN_008e5b48(lVar1 + 0x4362c0);
  if ((uVar2 & 1) == 0) {
    lVar1 = FUN_00852654();
    uVar2 = FUN_008e5b40(lVar1 + 0x4362c0);
    if ((uVar2 & 1) == 0) {
      lVar1 = FUN_00852654();
      return *(double *)(BYTE_ARRAY_0042ef61 + lVar1 + 0xf) <= 0.0;
    }
  }
  return false;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006ecedc"></a> `006ecedc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-006ecee0"></a> `006ecee0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-006ecee4"></a> `006ecee4` | `dc 95 05 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-006ecee8"></a> `006ecee8` | `08 d8 50 91` | add x8,x0,#0x436, LSL #12 | `FALL_THROUGH`
<a id="insn-006eceec"></a> `006eceec` | `00 01 0b 91` | add x0,x8,#0x2c0 | `FALL_THROUGH`
<a id="insn-006ecef0"></a> `006ecef0` | `16 e3 07 94` | bl 0x008e5b48 | `UNCONDITIONAL_CALL`
<a id="insn-006ecef4"></a> `006ecef4` | `c0 00 00 37` | tbnz w0,#0x0,0x006ecf0c | `CONDITIONAL_JUMP`
<a id="insn-006ecef8"></a> `006ecef8` | `d7 95 05 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-006ecefc"></a> `006ecefc` | `08 d8 50 91` | add x8,x0,#0x436, LSL #12 | `FALL_THROUGH`
<a id="insn-006ecf00"></a> `006ecf00` | `00 01 0b 91` | add x0,x8,#0x2c0 | `FALL_THROUGH`
<a id="insn-006ecf04"></a> `006ecf04` | `0f e3 07 94` | bl 0x008e5b40 | `UNCONDITIONAL_CALL`
<a id="insn-006ecf08"></a> `006ecf08` | `80 00 00 36` | tbz w0,#0x0,0x006ecf18 | `CONDITIONAL_JUMP`
<a id="insn-006ecf0c"></a> `006ecf0c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-006ecf10"></a> `006ecf10` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-006ecf14"></a> `006ecf14` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-006ecf18"></a> `006ecf18` | `cf 95 05 94` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-006ecf1c"></a> `006ecf1c` | `08 ee 9d 52` | mov w8,#0xef70 | `FALL_THROUGH`
<a id="insn-006ecf20"></a> `006ecf20` | `48 08 a0 72` | movk w8,#0x42, LSL #16 | `FALL_THROUGH`
<a id="insn-006ecf24"></a> `006ecf24` | `00 68 68 fc` | ldr d0,[x0,x8] | `FALL_THROUGH`
<a id="insn-006ecf28"></a> `006ecf28` | `08 20 60 1e` | fcmp d0,#0.0 | `FALL_THROUGH`
<a id="insn-006ecf2c"></a> `006ecf2c` | `e0 87 9f 1a` | cset w0,ls | `FALL_THROUGH`
<a id="insn-006ecf30"></a> `006ecf30` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-006ecf34"></a> `006ecf34` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006ecedc`](#insn-006ecedc) 範囲 `[['006ecedc', '006ecef7']]`
  - `CONDITIONAL_JUMP` [`006ecef4`](#insn-006ecef4) → [`006ecf0c`](#insn-006ecf0c)
  - `FALL_THROUGH` [`006ecef4`](#insn-006ecef4) → [`006ecef8`](#insn-006ecef8)
- ブロック [`006ecef8`](#insn-006ecef8) 範囲 `[['006ecef8', '006ecf0b']]`
  - `CONDITIONAL_JUMP` [`006ecf08`](#insn-006ecf08) → [`006ecf18`](#insn-006ecf18)
  - `FALL_THROUGH` [`006ecf08`](#insn-006ecf08) → [`006ecf0c`](#insn-006ecf0c)
- ブロック [`006ecf0c`](#insn-006ecf0c) 範囲 `[['006ecf0c', '006ecf17']]`
- ブロック [`006ecf18`](#insn-006ecf18) 範囲 `[['006ecf18', '006ecf37']]`

## 命令位置別の参照

- [`006ecedc`](#insn-006ecedc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006ecee4`](#insn-006ecee4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`006ecef0`](#insn-006ecef0) → [`008e5b48`](../008e5/008e5b48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008e5b48` · 推定シンボル `None` · 推定型 `None`
- [`006ecef4`](#insn-006ecef4) → [`006ecf0c`](#insn-006ecf0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006ecef8`](#insn-006ecef8) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`006ecf04`](#insn-006ecf04) → [`008e5b40`](../008e5/008e5b40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008e5b40` · 推定シンボル `None` · 推定型 `None`
- [`006ecf08`](#insn-006ecf08) → [`006ecf18`](#insn-006ecf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006ecf10`](#insn-006ecf10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006ecf18`](#insn-006ecf18) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`006ecf24`](#insn-006ecf24) → `0042ef70`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`006ecf30`](#insn-006ecf30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006ecedc`](#insn-006ecedc)

~~~json
{
  "source": "006ecedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006ecee4`](#insn-006ecee4)

~~~json
{
  "source": "006ecee4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006ecef0`](#insn-006ecef0)

~~~json
{
  "source": "006ecef0",
  "target": "008e5b48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006ecef4`](#insn-006ecef4)

~~~json
{
  "source": "006ecef4",
  "target": "006ecf0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006ecef8`](#insn-006ecef8)

~~~json
{
  "source": "006ecef8",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006ecf04`](#insn-006ecf04)

~~~json
{
  "source": "006ecf04",
  "target": "008e5b40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006ecf08`](#insn-006ecf08)

~~~json
{
  "source": "006ecf08",
  "target": "006ecf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006ecf10`](#insn-006ecf10)

~~~json
{
  "source": "006ecf10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006ecf18`](#insn-006ecf18)

~~~json
{
  "source": "006ecf18",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006ecf24`](#insn-006ecf24)

~~~json
{
  "source": "006ecf24",
  "target": "0042ef70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0042ef61",
  "offset": 15,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e70500c1d309302940495089e0a9d0c0a0304010c1f70500e00d3d4d5dedd",
  "capture_start": "0042ef61",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`006ecf30`](#insn-006ecf30)

~~~json
{
  "source": "006ecf30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
