# 00afaff0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afad6c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afa/00afad6c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0067.md#compare-b11e1861a434d17e40b609c47004b3f2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaff0",
  "name": "FUN_00afaff0",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "789766dbb2aded2edf5ad1fcb15f81f952df9515cfd991948cf3130fff5412ac",
  "source_text_sha256": "789766dbb2aded2edf5ad1fcb15f81f952df9515cfd991948cf3130fff5412ac",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaff0",
        "00afb05f"
      ]
    ],
    "bytes_sha256": "537a5f351d8088100f2e56723884d9835495ab6b54e3c24e5d3770c664d4df4a",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0070ee70](../0070e/0070ee70.md)
- [00711e04](../00711/00711e04.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 907 bytes

~~~c

bool FUN_00afaff0(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
                    /* catch() { ... } // from try @ 00afadd0 with catch @ 00afaffc */
  lVar2 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afae00 with catch @ 00afb014 */
                    /* catch() { ... } // from try @ 00afad58 with catch @ 00afb018 */
  uVar3 = FUN_005e7820(lVar2 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
                    /* catch() { ... } // from try @ 00afadb8 with catch @ 00afb028 */
                    /* catch() { ... } // from try @ 00afad9c with catch @ 00afb02c */
    lVar2 = FUN_00852654();
                    /* catch() { ... } // from try @ 00afad3c with catch @ 00afb030 */
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a80) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afaff0"></a> `00afaff0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afaff4"></a> `00afaff4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaff8"></a> `00afaff8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afaffc"></a> `00afaffc` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afb000"></a> `00afb000` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afb004"></a> `00afb004` | `94 5d f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afb008"></a> `00afb008` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afb00c"></a> `00afb00c` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afb010"></a> `00afb010` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb014"></a> `00afb014` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afb018"></a> `00afb018` | `02 b2 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afb01c"></a> `00afb01c` | `60 00 00 37` | tbnz w0,#0x0,0x00afb028 | `CONDITIONAL_JUMP`
<a id="insn-00afb020"></a> `00afb020` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afb024"></a> `00afb024` | `0c 00 00 14` | b 0x00afb054 | `UNCONDITIONAL_JUMP`
<a id="insn-00afb028"></a> `00afb028` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afb02c"></a> `00afb02c` | `8a 5d f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afb030"></a> `00afb030` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afb034"></a> `00afb034` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afb038"></a> `00afb038` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb03c"></a> `00afb03c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afb040"></a> `00afb040` | `09 50 89 52` | mov w9,#0x4a80 | `FALL_THROUGH`
<a id="insn-00afb044"></a> `00afb044` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afb048"></a> `00afb048` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afb04c"></a> `00afb04c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afb050"></a> `00afb050` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afb054"></a> `00afb054` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb058"></a> `00afb058` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afb05c"></a> `00afb05c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaff0`](#insn-00afaff0) 範囲 `[['00afaff0', '00afaffb']]`
  - `FALL_THROUGH` [`00afaff8`](#insn-00afaff8) → [`00afaffc`](#insn-00afaffc)
- ブロック [`00afaffc`](#insn-00afaffc) 範囲 `[['00afaffc', '00afb013']]`
  - `FALL_THROUGH` [`00afb010`](#insn-00afb010) → [`00afb014`](#insn-00afb014)
- ブロック [`00afb014`](#insn-00afb014) 範囲 `[['00afb014', '00afb017']]`
  - `FALL_THROUGH` [`00afb014`](#insn-00afb014) → [`00afb018`](#insn-00afb018)
- ブロック [`00afb018`](#insn-00afb018) 範囲 `[['00afb018', '00afb01f']]`
  - `CONDITIONAL_JUMP` [`00afb01c`](#insn-00afb01c) → [`00afb028`](#insn-00afb028)
  - `FALL_THROUGH` [`00afb01c`](#insn-00afb01c) → [`00afb020`](#insn-00afb020)
- ブロック [`00afb020`](#insn-00afb020) 範囲 `[['00afb020', '00afb027']]`
  - `UNCONDITIONAL_JUMP` [`00afb024`](#insn-00afb024) → [`00afb054`](#insn-00afb054)
- ブロック [`00afb028`](#insn-00afb028) 範囲 `[['00afb028', '00afb02b']]`
  - `FALL_THROUGH` [`00afb028`](#insn-00afb028) → [`00afb02c`](#insn-00afb02c)
- ブロック [`00afb02c`](#insn-00afb02c) 範囲 `[['00afb02c', '00afb02f']]`
  - `FALL_THROUGH` [`00afb02c`](#insn-00afb02c) → [`00afb030`](#insn-00afb030)
- ブロック [`00afb030`](#insn-00afb030) 範囲 `[['00afb030', '00afb053']]`
  - `FALL_THROUGH` [`00afb050`](#insn-00afb050) → [`00afb054`](#insn-00afb054)
- ブロック [`00afb054`](#insn-00afb054) 範囲 `[['00afb054', '00afb05f']]`

## 命令位置別の参照

- [`00afaff0`](#insn-00afaff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaff4`](#insn-00afaff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb004`](#insn-00afb004) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afb018`](#insn-00afb018) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afb01c`](#insn-00afb01c) → [`00afb028`](#insn-00afb028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb024`](#insn-00afb024) → [`00afb054`](#insn-00afb054) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb02c`](#insn-00afb02c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afb054`](#insn-00afb054) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb058`](#insn-00afb058) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaff0`](#insn-00afaff0)

~~~json
{
  "source": "00afaff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaff4`](#insn-00afaff4)

~~~json
{
  "source": "00afaff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb004`](#insn-00afb004)

~~~json
{
  "source": "00afb004",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb018`](#insn-00afb018)

~~~json
{
  "source": "00afb018",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb01c`](#insn-00afb01c)

~~~json
{
  "source": "00afb01c",
  "target": "00afb028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb024`](#insn-00afb024)

~~~json
{
  "source": "00afb024",
  "target": "00afb054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb02c`](#insn-00afb02c)

~~~json
{
  "source": "00afb02c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb054`](#insn-00afb054)

~~~json
{
  "source": "00afb054",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb058`](#insn-00afb058)

~~~json
{
  "source": "00afb058",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
