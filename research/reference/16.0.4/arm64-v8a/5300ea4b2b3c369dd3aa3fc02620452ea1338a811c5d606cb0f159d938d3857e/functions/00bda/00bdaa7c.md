# 00bdaa7c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bda7f8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7f8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-3e45bb9119adf7c6dc939be7e0ba55b9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdaa7c",
  "name": "_ZNK8firebase4auth19PhoneAuthCredential8sms_codeEv",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "23a4470ef7d3f342181a629e26e7e97401dd40a59d365efc23a208a2cfa1c607",
  "source_text_sha256": "23a4470ef7d3f342181a629e26e7e97401dd40a59d365efc23a208a2cfa1c607",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdaa7c",
        "00bdab03"
      ]
    ],
    "bytes_sha256": "735d7fa0a49842ba1c2b379e4241ac6d059fa57ecbd6bff4fc6afabe66a60340",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c590](../00c5c/00c5c590.md)
- [00c5c6c0](../00c5c/00c5c6c0.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 577 bytes

~~~c

void _ZNK8firebase4auth19PhoneAuthCredential8sms_codeEv(undefined8 *param_1,long *param_2)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  
  if (*param_2 != 0) {
    lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
    if (lVar1 == 0) {
      _ZN8firebase9LogAssertEPKcz("app != nullptr");
    }
    uVar2 = _ZNK8firebase3App9GetJNIEnvEv(lVar1);
    uVar3 = FUN_00497ba4(uVar2,*param_2,DAT_01128028);
    _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(param_1,uVar2,uVar3);
    return;
  }
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdaa7c"></a> `00bdaa7c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdaa80"></a> `00bdaa80` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaa84"></a> `00bdaa84` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdaa88"></a> `00bdaa88` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdaa8c"></a> `00bdaa8c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bdaa90"></a> `00bdaa90` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdaa94"></a> `00bdaa94` | `c9 02 00 b4` | cbz x9,0x00bdaaec | `CONDITIONAL_JUMP`
<a id="insn-00bdaa98"></a> `00bdaa98` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdaa9c"></a> `00bdaa9c` | `bd 06 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaaa0"></a> `00bdaaa0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdaaa4"></a> `00bdaaa4` | `80 00 00 b5` | cbnz x0,0x00bdaab4 | `CONDITIONAL_JUMP`
<a id="insn-00bdaaa8"></a> `00bdaaa8` | `c0 b6 ff 90` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdaaac"></a> `00bdaaac` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdaab0"></a> `00bdaab0` | `20 06 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaab4"></a> `00bdaab4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdaab8"></a> `00bdaab8` | `3e 06 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaabc"></a> `00bdaabc` | `68 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdaac0"></a> `00bdaac0` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00bdaac4"></a> `00bdaac4` | `02 15 40 f9` | ldr x2,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bdaac8"></a> `00bdaac8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdaacc"></a> `00bdaacc` | `36 f4 e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaad0"></a> `00bdaad0` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdaad4"></a> `00bdaad4` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bdaad8"></a> `00bdaad8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdaadc"></a> `00bdaadc` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdaae0"></a> `00bdaae0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaae4"></a> `00bdaae4` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdaae8"></a> `00bdaae8` | `f6 06 02 14` | b 0x00c5c6c0 | `CALL_TERMINATOR`
<a id="insn-00bdaaec"></a> `00bdaaec` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bdaaf0"></a> `00bdaaf0` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaaf4"></a> `00bdaaf4` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdaaf8"></a> `00bdaaf8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaafc"></a> `00bdaafc` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdab00"></a> `00bdab00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdaa7c`](#insn-00bdaa7c) 範囲 `[['00bdaa7c', '00bdaa97']]`
  - `CONDITIONAL_JUMP` [`00bdaa94`](#insn-00bdaa94) → [`00bdaaec`](#insn-00bdaaec)
  - `FALL_THROUGH` [`00bdaa94`](#insn-00bdaa94) → [`00bdaa98`](#insn-00bdaa98)
- ブロック [`00bdaa98`](#insn-00bdaa98) 範囲 `[['00bdaa98', '00bdaaa7']]`
  - `CONDITIONAL_JUMP` [`00bdaaa4`](#insn-00bdaaa4) → [`00bdaab4`](#insn-00bdaab4)
  - `FALL_THROUGH` [`00bdaaa4`](#insn-00bdaaa4) → [`00bdaaa8`](#insn-00bdaaa8)
- ブロック [`00bdaaa8`](#insn-00bdaaa8) 範囲 `[['00bdaaa8', '00bdaab3']]`
  - `FALL_THROUGH` [`00bdaab0`](#insn-00bdaab0) → [`00bdaab4`](#insn-00bdaab4)
- ブロック [`00bdaab4`](#insn-00bdaab4) 範囲 `[['00bdaab4', '00bdaaeb']]`
- ブロック [`00bdaaec`](#insn-00bdaaec) 範囲 `[['00bdaaec', '00bdab03']]`

## 命令位置別の参照

- [`00bdaa7c`](#insn-00bdaa7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaa80`](#insn-00bdaa80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaa84`](#insn-00bdaa84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaa94`](#insn-00bdaa94) → [`00bdaaec`](#insn-00bdaaec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaa9c`](#insn-00bdaa9c) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdaaa4`](#insn-00bdaaa4) → [`00bdaab4`](#insn-00bdaab4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaaac`](#insn-00bdaaac) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaab0`](#insn-00bdaab0) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdaab8`](#insn-00bdaab8) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaac4`](#insn-00bdaac4) → `01128028`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaacc`](#insn-00bdaacc) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdaadc`](#insn-00bdaadc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaae0`](#insn-00bdaae0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaae8`](#insn-00bdaae8) → [`00c5c6c0`](../00c5c/00c5c6c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c6c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaaf4`](#insn-00bdaaf4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaaf8`](#insn-00bdaaf8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdaa7c`](#insn-00bdaa7c)

~~~json
{
  "source": "00bdaa7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaa80`](#insn-00bdaa80)

~~~json
{
  "source": "00bdaa80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaa84`](#insn-00bdaa84)

~~~json
{
  "source": "00bdaa84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaa94`](#insn-00bdaa94)

~~~json
{
  "source": "00bdaa94",
  "target": "00bdaaec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaa9c`](#insn-00bdaa9c)

~~~json
{
  "source": "00bdaa9c",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaaa4`](#insn-00bdaaa4)

~~~json
{
  "source": "00bdaaa4",
  "target": "00bdaab4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaaac`](#insn-00bdaaac)

~~~json
{
  "source": "00bdaaac",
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
- 参照命令 [`00bdaab0`](#insn-00bdaab0)

~~~json
{
  "source": "00bdaab0",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaab8`](#insn-00bdaab8)

~~~json
{
  "source": "00bdaab8",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaac4`](#insn-00bdaac4)

~~~json
{
  "source": "00bdaac4",
  "target": "01128028",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128028",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaacc`](#insn-00bdaacc)

~~~json
{
  "source": "00bdaacc",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaadc`](#insn-00bdaadc)

~~~json
{
  "source": "00bdaadc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaae0`](#insn-00bdaae0)

~~~json
{
  "source": "00bdaae0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaae8`](#insn-00bdaae8)

~~~json
{
  "source": "00bdaae8",
  "target": "00c5c6c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaaf4`](#insn-00bdaaf4)

~~~json
{
  "source": "00bdaaf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaaf8`](#insn-00bdaaf8)

~~~json
{
  "source": "00bdaaf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
