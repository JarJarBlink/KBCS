# 00bcb4cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb248`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb248.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-2ef4825a2bcec088f896e733bdef58e2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcb4cc",
  "name": "_ZN8firebase13remote_config32ConfigUpdateListenerRegistrationD1Ev",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e6ce4a4ed6ee04923ae3cb64eb0dcf17a912f9448f7fae611b60c3a10306558c",
  "source_text_sha256": "e6ce4a4ed6ee04923ae3cb64eb0dcf17a912f9448f7fae611b60c3a10306558c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcb4cc",
        "00bcb50f"
      ]
    ],
    "bytes_sha256": "d972b38363dc053ef9b202e3b122c5fa8aaaeb89afa3d670df4ba2527d5c6276",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bf40](../00c5b/00c5bf40.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 534 bytes

~~~c

void _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationD1Ev(long *param_1)

{
                    /* catch() { ... } // from try @ 00bcb2dc with catch @ 00bcb4d4 */
                    /* catch() { ... } // from try @ 00bcb3d4 with catch @ 00bcb4d8 */
  *param_1 = (long)(PTR__ZTVN8firebase13remote_config32ConfigUpdateListenerRegistrationE_00c9cc58 +
                   0x10);
  if (param_1[1] != 0) {
    _ZN8firebase15CleanupNotifier16UnregisterObjectEPv(param_1[1] + 0x138,param_1);
  }
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcb4cc"></a> `00bcb4cc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcb4d0"></a> `00bcb4d0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcb4d4"></a> `00bcb4d4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcb4d8"></a> `00bcb4d8` | `89 06 00 b0` | adrp x9,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcb4dc"></a> `00bcb4dc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb4e0"></a> `00bcb4e0` | `29 2d 46 f9` | ldr x9,[x9, #0xc58] | `FALL_THROUGH`
<a id="insn-00bcb4e4"></a> `00bcb4e4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcb4e8"></a> `00bcb4e8` | `29 41 00 91` | add x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bcb4ec"></a> `00bcb4ec` | `09 00 00 f9` | str x9,[x0] | `FALL_THROUGH`
<a id="insn-00bcb4f0"></a> `00bcb4f0` | `88 00 00 b4` | cbz x8,0x00bcb500 | `CONDITIONAL_JUMP`
<a id="insn-00bcb4f4"></a> `00bcb4f4` | `00 e1 04 91` | add x0,x8,#0x138 | `FALL_THROUGH`
<a id="insn-00bcb4f8"></a> `00bcb4f8` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcb4fc"></a> `00bcb4fc` | `91 42 02 94` | bl 0x00c5bf40 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb500"></a> `00bcb500` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bcb504"></a> `00bcb504` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcb508"></a> `00bcb508` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcb50c"></a> `00bcb50c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcb4cc`](#insn-00bcb4cc) 範囲 `[['00bcb4cc', '00bcb4d3']]`
  - `FALL_THROUGH` [`00bcb4d0`](#insn-00bcb4d0) → [`00bcb4d4`](#insn-00bcb4d4)
- ブロック [`00bcb4d4`](#insn-00bcb4d4) 範囲 `[['00bcb4d4', '00bcb4d7']]`
  - `FALL_THROUGH` [`00bcb4d4`](#insn-00bcb4d4) → [`00bcb4d8`](#insn-00bcb4d8)
- ブロック [`00bcb4d8`](#insn-00bcb4d8) 範囲 `[['00bcb4d8', '00bcb4f3']]`
  - `CONDITIONAL_JUMP` [`00bcb4f0`](#insn-00bcb4f0) → [`00bcb500`](#insn-00bcb500)
  - `FALL_THROUGH` [`00bcb4f0`](#insn-00bcb4f0) → [`00bcb4f4`](#insn-00bcb4f4)
- ブロック [`00bcb4f4`](#insn-00bcb4f4) 範囲 `[['00bcb4f4', '00bcb4ff']]`
  - `FALL_THROUGH` [`00bcb4fc`](#insn-00bcb4fc) → [`00bcb500`](#insn-00bcb500)
- ブロック [`00bcb500`](#insn-00bcb500) 範囲 `[['00bcb500', '00bcb50f']]`

## 命令位置別の参照

- [`00bcb4cc`](#insn-00bcb4cc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb4d0`](#insn-00bcb4d0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb4e0`](#insn-00bcb4e0) → `00c9cc58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcb4ec`](#insn-00bcb4ec) → `00c92bd8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[32]`
- [`00bcb4f0`](#insn-00bcb4f0) → [`00bcb500`](#insn-00bcb500) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb4fc`](#insn-00bcb4fc) → [`00c5bf40`](../00c5b/00c5bf40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf40` · 推定シンボル `None` · 推定型 `None`
- [`00bcb504`](#insn-00bcb504) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcb4cc`](#insn-00bcb4cc)

~~~json
{
  "source": "00bcb4cc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb4d0`](#insn-00bcb4d0)

~~~json
{
  "source": "00bcb4d0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb4e0`](#insn-00bcb4e0)

~~~json
{
  "source": "00bcb4e0",
  "target": "00c9cc58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cc58",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcb4ec`](#insn-00bcb4ec)

~~~json
{
  "source": "00bcb4ec",
  "target": "00c92bd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92bc8",
  "offset": 16,
  "size": 32,
  "datatype": "undefined1[32]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bcb4f0`](#insn-00bcb4f0)

~~~json
{
  "source": "00bcb4f0",
  "target": "00bcb500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb4fc`](#insn-00bcb4fc)

~~~json
{
  "source": "00bcb4fc",
  "target": "00c5bf40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb504`](#insn-00bcb504)

~~~json
{
  "source": "00bcb504",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
