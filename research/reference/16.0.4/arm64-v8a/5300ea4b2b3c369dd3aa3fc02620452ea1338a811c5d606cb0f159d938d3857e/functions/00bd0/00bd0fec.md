# 00bd0fec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bd0d68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0d68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-1573565737e5398e7831098c09a6b3ab)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd0fec",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "95902d6af978300ab699da4482c5b836442deb89fcc13f69258ba4b59a1cd8bd",
  "source_text_sha256": "95902d6af978300ab699da4482c5b836442deb89fcc13f69258ba4b59a1cd8bd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd0fec",
        "00bd1057"
      ]
    ],
    "bytes_sha256": "f859381a6bcea9228bafb6f201de336e5815c6ace247b9ac7401fc88a5ea9363",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591e0](../00c59/00c591e0.md)
- [00c5bd20](../00c5b/00c5bd20.md)
- [00c5bd80](../00c5b/00c5bd80.md)
- [00c5d150](../00c5d/00c5d150.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 739 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv(byte *param_1)

{
  if (param_1 != (byte *)0x0) {
    _ZN8firebase4auth4UserD2Ev(param_1 + 0x98);
    _ZN8firebase4auth10CredentialD2Ev(param_1 + 0x70);
    _ZN8firebase4auth10CredentialD2Ev(param_1 + 0x48);
    _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
              (param_1 + 0x30,*(undefined8 *)(param_1 + 0x38));
    if ((param_1[0x18] & 1) != 0) {
      _ZdlPv(*(void **)(param_1 + 0x28));
    }
    if ((*param_1 & 1) != 0) {
      _ZdlPv(*(void **)(param_1 + 0x10));
    }
    _ZdlPv(param_1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd0fec"></a> `00bd0fec` | `40 03 00 b4` | cbz x0,0x00bd1054 | `CONDITIONAL_JUMP`
<a id="insn-00bd0ff0"></a> `00bd0ff0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd0ff4"></a> `00bd0ff4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd0ff8"></a> `00bd0ff8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd0ffc"></a> `00bd0ffc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd1000"></a> `00bd1000` | `00 60 02 91` | add x0,x0,#0x98 | `FALL_THROUGH`
<a id="insn-00bd1004"></a> `00bd1004` | `5f 2b 02 94` | bl 0x00c5bd80 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1008"></a> `00bd1008` | `60 c2 01 91` | add x0,x19,#0x70 | `FALL_THROUGH`
<a id="insn-00bd100c"></a> `00bd100c` | `45 2b 02 94` | bl 0x00c5bd20 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1010"></a> `00bd1010` | `60 22 01 91` | add x0,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00bd1014"></a> `00bd1014` | `43 2b 02 94` | bl 0x00c5bd20 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1018"></a> `00bd1018` | `61 1e 40 f9` | ldr x1,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00bd101c"></a> `00bd101c` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bd1020"></a> `00bd1020` | `4c 30 02 94` | bl 0x00c5d150 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1024"></a> `00bd1024` | `68 62 40 39` | ldrb w8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bd1028"></a> `00bd1028` | `68 00 00 36` | tbz w8,#0x0,0x00bd1034 | `CONDITIONAL_JUMP`
<a id="insn-00bd102c"></a> `00bd102c` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bd1030"></a> `00bd1030` | `6c 20 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1034"></a> `00bd1034` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1038"></a> `00bd1038` | `68 00 00 36` | tbz w8,#0x0,0x00bd1044 | `CONDITIONAL_JUMP`
<a id="insn-00bd103c"></a> `00bd103c` | `60 0a 40 f9` | ldr x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1040"></a> `00bd1040` | `68 20 02 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1044"></a> `00bd1044` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1048"></a> `00bd1048` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd104c"></a> `00bd104c` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd1050"></a> `00bd1050` | `64 20 02 14` | b 0x00c591e0 | `CALL_TERMINATOR`
<a id="insn-00bd1054"></a> `00bd1054` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd0fec`](#insn-00bd0fec) 範囲 `[['00bd0fec', '00bd0fef']]`
  - `CONDITIONAL_JUMP` [`00bd0fec`](#insn-00bd0fec) → [`00bd1054`](#insn-00bd1054)
  - `FALL_THROUGH` [`00bd0fec`](#insn-00bd0fec) → [`00bd0ff0`](#insn-00bd0ff0)
- ブロック [`00bd0ff0`](#insn-00bd0ff0) 範囲 `[['00bd0ff0', '00bd102b']]`
  - `CONDITIONAL_JUMP` [`00bd1028`](#insn-00bd1028) → [`00bd1034`](#insn-00bd1034)
  - `FALL_THROUGH` [`00bd1028`](#insn-00bd1028) → [`00bd102c`](#insn-00bd102c)
- ブロック [`00bd102c`](#insn-00bd102c) 範囲 `[['00bd102c', '00bd1033']]`
  - `FALL_THROUGH` [`00bd1030`](#insn-00bd1030) → [`00bd1034`](#insn-00bd1034)
- ブロック [`00bd1034`](#insn-00bd1034) 範囲 `[['00bd1034', '00bd103b']]`
  - `CONDITIONAL_JUMP` [`00bd1038`](#insn-00bd1038) → [`00bd1044`](#insn-00bd1044)
  - `FALL_THROUGH` [`00bd1038`](#insn-00bd1038) → [`00bd103c`](#insn-00bd103c)
- ブロック [`00bd103c`](#insn-00bd103c) 範囲 `[['00bd103c', '00bd1043']]`
  - `FALL_THROUGH` [`00bd1040`](#insn-00bd1040) → [`00bd1044`](#insn-00bd1044)
- ブロック [`00bd1044`](#insn-00bd1044) 範囲 `[['00bd1044', '00bd1053']]`
- ブロック [`00bd1054`](#insn-00bd1054) 範囲 `[['00bd1054', '00bd1057']]`

## 命令位置別の参照

- [`00bd0fec`](#insn-00bd0fec) → [`00bd1054`](#insn-00bd1054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0ff0`](#insn-00bd0ff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0ff4`](#insn-00bd0ff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1004`](#insn-00bd1004) → [`00c5bd80`](../00c5b/00c5bd80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd80` · 推定シンボル `None` · 推定型 `None`
- [`00bd100c`](#insn-00bd100c) → [`00c5bd20`](../00c5b/00c5bd20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd20` · 推定シンボル `None` · 推定型 `None`
- [`00bd1014`](#insn-00bd1014) → [`00c5bd20`](../00c5b/00c5bd20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd20` · 推定シンボル `None` · 推定型 `None`
- [`00bd1020`](#insn-00bd1020) → [`00c5d150`](../00c5d/00c5d150.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d150` · 推定シンボル `None` · 推定型 `None`
- [`00bd1028`](#insn-00bd1028) → [`00bd1034`](#insn-00bd1034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1030`](#insn-00bd1030) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1038`](#insn-00bd1038) → [`00bd1044`](#insn-00bd1044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1040`](#insn-00bd1040) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1044`](#insn-00bd1044) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1050`](#insn-00bd1050) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd0fec`](#insn-00bd0fec)

~~~json
{
  "source": "00bd0fec",
  "target": "00bd1054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0ff0`](#insn-00bd0ff0)

~~~json
{
  "source": "00bd0ff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0ff4`](#insn-00bd0ff4)

~~~json
{
  "source": "00bd0ff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1004`](#insn-00bd1004)

~~~json
{
  "source": "00bd1004",
  "target": "00c5bd80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd100c`](#insn-00bd100c)

~~~json
{
  "source": "00bd100c",
  "target": "00c5bd20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1014`](#insn-00bd1014)

~~~json
{
  "source": "00bd1014",
  "target": "00c5bd20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1020`](#insn-00bd1020)

~~~json
{
  "source": "00bd1020",
  "target": "00c5d150",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1028`](#insn-00bd1028)

~~~json
{
  "source": "00bd1028",
  "target": "00bd1034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1030`](#insn-00bd1030)

~~~json
{
  "source": "00bd1030",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1038`](#insn-00bd1038)

~~~json
{
  "source": "00bd1038",
  "target": "00bd1044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1040`](#insn-00bd1040)

~~~json
{
  "source": "00bd1040",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1044`](#insn-00bd1044)

~~~json
{
  "source": "00bd1044",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1050`](#insn-00bd1050)

~~~json
{
  "source": "00bd1050",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
