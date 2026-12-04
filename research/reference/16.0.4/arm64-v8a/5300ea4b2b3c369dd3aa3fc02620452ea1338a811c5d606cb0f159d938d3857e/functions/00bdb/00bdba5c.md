# 00bdba5c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdb7d8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7d8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-bce33b80ed15df28523a1da6dd1d3426)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdba5c",
  "name": "_ZN8firebase4auth23ForceResendingTokenData6SetRefEP8_jobject",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ed2a9fe3c2749cc7e0759da0b730520b864554c075b5221630560ebc436a316a",
  "source_text_sha256": "ed2a9fe3c2749cc7e0759da0b730520b864554c075b5221630560ebc436a316a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdba5c",
        "00bdbaff"
      ]
    ],
    "bytes_sha256": "0cbc533ed799eca8454c3a844031c25083c6dccf136a4ef50f7d06348ade08cc",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5f170](../00c5f/00c5f170.md)

## 呼び出し先

- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c590](../00c5c/00c5c590.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 748 bytes

~~~c

void _ZN8firebase4auth23ForceResendingTokenData6SetRefEP8_jobject(long *param_1,long param_2)

{
  long lVar1;
  long *plVar2;
  
  if (*param_1 != 0) {
    lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
    if (lVar1 == 0) {
      _ZN8firebase9LogAssertEPKcz("app != nullptr");
    }
    plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
    (**(code **)(*plVar2 + 0xb0))(plVar2,*param_1);
    *param_1 = 0;
  }
  lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
  if (lVar1 == 0) {
    _ZN8firebase9LogAssertEPKcz("app != nullptr");
  }
  plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
  if (param_2 == 0) {
    lVar1 = 0;
  }
  else {
    lVar1 = (**(code **)(*plVar2 + 0xa8))(plVar2,param_2);
  }
  *param_1 = lVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdba5c"></a> `00bdba5c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdba60"></a> `00bdba60` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdba64"></a> `00bdba64` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdba68"></a> `00bdba68` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdba6c"></a> `00bdba6c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdba70"></a> `00bdba70` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdba74"></a> `00bdba74` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bdba78"></a> `00bdba78` | `c8 01 00 b4` | cbz x8,0x00bdbab0 | `CONDITIONAL_JUMP`
<a id="insn-00bdba7c"></a> `00bdba7c` | `c5 02 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdba80"></a> `00bdba80` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdba84"></a> `00bdba84` | `80 00 00 b5` | cbnz x0,0x00bdba94 | `CONDITIONAL_JUMP`
<a id="insn-00bdba88"></a> `00bdba88` | `a0 b6 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdba8c"></a> `00bdba8c` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdba90"></a> `00bdba90` | `28 02 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdba94"></a> `00bdba94` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdba98"></a> `00bdba98` | `46 02 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdba9c"></a> `00bdba9c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdbaa0"></a> `00bdbaa0` | `61 02 40 f9` | ldr x1,[x19] | `FALL_THROUGH`
<a id="insn-00bdbaa4"></a> `00bdbaa4` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bdbaa8"></a> `00bdbaa8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbaac"></a> `00bdbaac` | `7f 02 00 f9` | str xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bdbab0"></a> `00bdbab0` | `b8 02 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbab4"></a> `00bdbab4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdbab8"></a> `00bdbab8` | `80 00 00 b5` | cbnz x0,0x00bdbac8 | `CONDITIONAL_JUMP`
<a id="insn-00bdbabc"></a> `00bdbabc` | `a0 b6 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdbac0"></a> `00bdbac0` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdbac4"></a> `00bdbac4` | `1b 02 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbac8"></a> `00bdbac8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdbacc"></a> `00bdbacc` | `39 02 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbad0"></a> `00bdbad0` | `d4 00 00 b4` | cbz x20,0x00bdbae8 | `CONDITIONAL_JUMP`
<a id="insn-00bdbad4"></a> `00bdbad4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdbad8"></a> `00bdbad8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdbadc"></a> `00bdbadc` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdbae0"></a> `00bdbae0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbae4"></a> `00bdbae4` | `02 00 00 14` | b 0x00bdbaec | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbae8"></a> `00bdbae8` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bdbaec"></a> `00bdbaec` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00bdbaf0"></a> `00bdbaf0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbaf4"></a> `00bdbaf4` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbaf8"></a> `00bdbaf8` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdbafc"></a> `00bdbafc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdba5c`](#insn-00bdba5c) 範囲 `[['00bdba5c', '00bdba7b']]`
  - `CONDITIONAL_JUMP` [`00bdba78`](#insn-00bdba78) → [`00bdbab0`](#insn-00bdbab0)
  - `FALL_THROUGH` [`00bdba78`](#insn-00bdba78) → [`00bdba7c`](#insn-00bdba7c)
- ブロック [`00bdba7c`](#insn-00bdba7c) 範囲 `[['00bdba7c', '00bdba87']]`
  - `CONDITIONAL_JUMP` [`00bdba84`](#insn-00bdba84) → [`00bdba94`](#insn-00bdba94)
  - `FALL_THROUGH` [`00bdba84`](#insn-00bdba84) → [`00bdba88`](#insn-00bdba88)
- ブロック [`00bdba88`](#insn-00bdba88) 範囲 `[['00bdba88', '00bdba93']]`
  - `FALL_THROUGH` [`00bdba90`](#insn-00bdba90) → [`00bdba94`](#insn-00bdba94)
- ブロック [`00bdba94`](#insn-00bdba94) 範囲 `[['00bdba94', '00bdbaaf']]`
  - `FALL_THROUGH` [`00bdbaac`](#insn-00bdbaac) → [`00bdbab0`](#insn-00bdbab0)
- ブロック [`00bdbab0`](#insn-00bdbab0) 範囲 `[['00bdbab0', '00bdbabb']]`
  - `CONDITIONAL_JUMP` [`00bdbab8`](#insn-00bdbab8) → [`00bdbac8`](#insn-00bdbac8)
  - `FALL_THROUGH` [`00bdbab8`](#insn-00bdbab8) → [`00bdbabc`](#insn-00bdbabc)
- ブロック [`00bdbabc`](#insn-00bdbabc) 範囲 `[['00bdbabc', '00bdbac7']]`
  - `FALL_THROUGH` [`00bdbac4`](#insn-00bdbac4) → [`00bdbac8`](#insn-00bdbac8)
- ブロック [`00bdbac8`](#insn-00bdbac8) 範囲 `[['00bdbac8', '00bdbad3']]`
  - `CONDITIONAL_JUMP` [`00bdbad0`](#insn-00bdbad0) → [`00bdbae8`](#insn-00bdbae8)
  - `FALL_THROUGH` [`00bdbad0`](#insn-00bdbad0) → [`00bdbad4`](#insn-00bdbad4)
- ブロック [`00bdbad4`](#insn-00bdbad4) 範囲 `[['00bdbad4', '00bdbae7']]`
  - `UNCONDITIONAL_JUMP` [`00bdbae4`](#insn-00bdbae4) → [`00bdbaec`](#insn-00bdbaec)
- ブロック [`00bdbae8`](#insn-00bdbae8) 範囲 `[['00bdbae8', '00bdbaeb']]`
  - `FALL_THROUGH` [`00bdbae8`](#insn-00bdbae8) → [`00bdbaec`](#insn-00bdbaec)
- ブロック [`00bdbaec`](#insn-00bdbaec) 範囲 `[['00bdbaec', '00bdbaff']]`

## 命令位置別の参照

- [`00bdba5c`](#insn-00bdba5c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdba60`](#insn-00bdba60) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdba64`](#insn-00bdba64) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdba78`](#insn-00bdba78) → [`00bdbab0`](#insn-00bdbab0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdba7c`](#insn-00bdba7c) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdba84`](#insn-00bdba84) → [`00bdba94`](#insn-00bdba94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdba8c`](#insn-00bdba8c) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdba90`](#insn-00bdba90) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdba98`](#insn-00bdba98) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbab0`](#insn-00bdbab0) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdbab8`](#insn-00bdbab8) → [`00bdbac8`](#insn-00bdbac8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbac0`](#insn-00bdbac0) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbac4`](#insn-00bdbac4) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdbacc`](#insn-00bdbacc) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbad0`](#insn-00bdbad0) → [`00bdbae8`](#insn-00bdbae8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbae4`](#insn-00bdbae4) → [`00bdbaec`](#insn-00bdbaec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbaf0`](#insn-00bdbaf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbaf4`](#insn-00bdbaf4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdba5c`](#insn-00bdba5c)

~~~json
{
  "source": "00bdba5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdba60`](#insn-00bdba60)

~~~json
{
  "source": "00bdba60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdba64`](#insn-00bdba64)

~~~json
{
  "source": "00bdba64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdba78`](#insn-00bdba78)

~~~json
{
  "source": "00bdba78",
  "target": "00bdbab0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdba7c`](#insn-00bdba7c)

~~~json
{
  "source": "00bdba7c",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdba84`](#insn-00bdba84)

~~~json
{
  "source": "00bdba84",
  "target": "00bdba94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdba8c`](#insn-00bdba8c)

~~~json
{
  "source": "00bdba8c",
  "target": "002b25c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b25c8",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b25c8",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdba90`](#insn-00bdba90)

~~~json
{
  "source": "00bdba90",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdba98`](#insn-00bdba98)

~~~json
{
  "source": "00bdba98",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbab0`](#insn-00bdbab0)

~~~json
{
  "source": "00bdbab0",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbab8`](#insn-00bdbab8)

~~~json
{
  "source": "00bdbab8",
  "target": "00bdbac8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbac0`](#insn-00bdbac0)

~~~json
{
  "source": "00bdbac0",
  "target": "002b25c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b25c8",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b25c8",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdbac4`](#insn-00bdbac4)

~~~json
{
  "source": "00bdbac4",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbacc`](#insn-00bdbacc)

~~~json
{
  "source": "00bdbacc",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbad0`](#insn-00bdbad0)

~~~json
{
  "source": "00bdbad0",
  "target": "00bdbae8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbae4`](#insn-00bdbae4)

~~~json
{
  "source": "00bdbae4",
  "target": "00bdbaec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbaf0`](#insn-00bdbaf0)

~~~json
{
  "source": "00bdbaf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbaf4`](#insn-00bdbaf4)

~~~json
{
  "source": "00bdbaf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
