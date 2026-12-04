# 00bf0ecc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf0c48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-b7b7ca7315194447bc1a1a66379a3090)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf0ecc",
  "name": "_ZNKSt16nested_exception14rethrow_nestedEv",
  "size": 88,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "606b322c229b2e8ce8e19a291d9b5b366d53bba53950782a6feabaad18eb0346",
  "source_text_sha256": "606b322c229b2e8ce8e19a291d9b5b366d53bba53950782a6feabaad18eb0346",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf0ecc",
        "00bf0f23"
      ]
    ],
    "bytes_sha256": "e18972d4312701240fced6c5add30b75e5f836cb10fd8c69d4368ead6f53228e",
    "instruction_count": 22,
    "instruction_bytes": 88,
    "body_bytes": 88,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5527c](../00c55/00c5527c.md)
- [00c59350](../00c59/00c59350.md)
- [00c59620](../00c59/00c59620.md)
- [00c597e0](../00c59/00c597e0.md)
- [00c597f0](../00c59/00c597f0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 610 bytes

~~~c

void _ZNKSt16nested_exception14rethrow_nestedEv(long param_1)

{
  undefined8 uVar1;
  long lVar2;
  undefined1 auStack_30 [8];
  undefined8 local_28;
  
  local_28 = 0;
  lVar2 = *(long *)(param_1 + 8);
  _ZNSt13exception_ptrD1Ev(&local_28);
  if (lVar2 == 0) {
                    /* WARNING: Subroutine does not return */
    _ZSt9terminatev();
  }
  _ZNSt13exception_ptrC1ERKS_(auStack_30,(long *)(param_1 + 8));
  uVar1 = _ZSt17rethrow_exceptionSt13exception_ptr(auStack_30);
  _ZNSt13exception_ptrD1Ev(auStack_30);
                    /* WARNING: Subroutine does not return */
  FUN_00c5527c(uVar1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf0ecc"></a> `00bf0ecc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf0ed0"></a> `00bf0ed0` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bf0ed4"></a> `00bf0ed4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf0ed8"></a> `00bf0ed8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf0edc"></a> `00bf0edc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bf0ee0"></a> `00bf0ee0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf0ee4"></a> `00bf0ee4` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bf0ee8"></a> `00bf0ee8` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bf0eec"></a> `00bf0eec` | `74 8e 40 f8` | ldr x20,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf0ef0"></a> `00bf0ef0` | `cc a1 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bf0ef4"></a> `00bf0ef4` | `54 00 00 b5` | cbnz x20,0x00bf0efc | `CONDITIONAL_JUMP`
<a id="insn-00bf0ef8"></a> `00bf0ef8` | `16 a1 01 94` | bl 0x00c59350 | `CALL_TERMINATOR`
<a id="insn-00bf0efc"></a> `00bf0efc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf0f00"></a> `00bf0f00` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bf0f04"></a> `00bf0f04` | `37 a2 01 94` | bl 0x00c597e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf0f08"></a> `00bf0f08` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf0f0c"></a> `00bf0f0c` | `39 a2 01 94` | bl 0x00c597f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf0f10"></a> `00bf0f10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf0f14"></a> `00bf0f14` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf0f18"></a> `00bf0f18` | `c2 a1 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bf0f1c"></a> `00bf0f1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf0f20"></a> `00bf0f20` | `d7 90 01 94` | bl 0x00c5527c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf0ecc`](#insn-00bf0ecc) 範囲 `[['00bf0ecc', '00bf0ef7']]`
  - `CONDITIONAL_JUMP` [`00bf0ef4`](#insn-00bf0ef4) → [`00bf0efc`](#insn-00bf0efc)
  - `FALL_THROUGH` [`00bf0ef4`](#insn-00bf0ef4) → [`00bf0ef8`](#insn-00bf0ef8)
- ブロック [`00bf0ef8`](#insn-00bf0ef8) 範囲 `[['00bf0ef8', '00bf0efb']]`
- ブロック [`00bf0efc`](#insn-00bf0efc) 範囲 `[['00bf0efc', '00bf0f23']]`

## 命令位置別の参照

- [`00bf0ed4`](#insn-00bf0ed4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ed8`](#insn-00bf0ed8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ee8`](#insn-00bf0ee8) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ef0`](#insn-00bf0ef0) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ef4`](#insn-00bf0ef4) → [`00bf0efc`](#insn-00bf0efc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ef8`](#insn-00bf0ef8) → [`00c59350`](../00c59/00c59350.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59350` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f04`](#insn-00bf0f04) → [`00c597e0`](../00c59/00c597e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597e0` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f0c`](#insn-00bf0f0c) → [`00c597f0`](../00c59/00c597f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597f0` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f18`](#insn-00bf0f18) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f20`](#insn-00bf0f20) → [`00c5527c`](../00c55/00c5527c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5527c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf0ed4`](#insn-00bf0ed4)

~~~json
{
  "source": "00bf0ed4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0ed8`](#insn-00bf0ed8)

~~~json
{
  "source": "00bf0ed8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0ee8`](#insn-00bf0ee8)

~~~json
{
  "source": "00bf0ee8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0ef0`](#insn-00bf0ef0)

~~~json
{
  "source": "00bf0ef0",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf0ef4`](#insn-00bf0ef4)

~~~json
{
  "source": "00bf0ef4",
  "target": "00bf0efc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0ef8`](#insn-00bf0ef8)

~~~json
{
  "source": "00bf0ef8",
  "target": "00c59350",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf0f04`](#insn-00bf0f04)

~~~json
{
  "source": "00bf0f04",
  "target": "00c597e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf0f0c`](#insn-00bf0f0c)

~~~json
{
  "source": "00bf0f0c",
  "target": "00c597f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf0f18`](#insn-00bf0f18)

~~~json
{
  "source": "00bf0f18",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf0f20`](#insn-00bf0f20)

~~~json
{
  "source": "00bf0f20",
  "target": "00c5527c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
