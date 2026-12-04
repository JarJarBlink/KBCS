# 00ab8fbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ab8d38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab8/00ab8d38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0064.md#compare-8c52eee5ee42d0e99305db56d67d0533)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ab8fbc",
  "name": "FUN_00ab8fbc",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "81e177705388e9aba61832e8f1edd14cf1f5c3da05188c5be84e61bea956a00e",
  "source_text_sha256": "81e177705388e9aba61832e8f1edd14cf1f5c3da05188c5be84e61bea956a00e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ab8fbc",
        "00ab9043"
      ]
    ],
    "bytes_sha256": "0271e62724301edbe87b7faa4cba856a0d942e7143bc61dba8d6b89de9e57888",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00672b48](../00672/00672b48.md)
- [0067e9e8](../0067e/0067e9e8.md)
- [00682724](../00682/00682724.md)
- [00c55020](../00c55/00c55020.md)
- [00c591b0](../00c59/00c591b0.md)
- [00c591e0](../00c59/00c591e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 824 bytes

~~~c

void FUN_00ab8fbc(undefined8 *param_1)

{
  long lVar1;
  long *plVar2;
  
                    /* try { // try from 00ab8fc8 to 00bb8fe3 has its CatchHandler @ 00ab8ff4 */
  *param_1 = &PTR_FUN_00c8e498;
  FUN_00672b48(param_1 + 0x84);
                    /* try { // try from 00ab8fe4 to 00bb9007 has its CatchHandler @ 00ab8f80 */
  FUN_0067e9e8(param_1 + 0x70);
  FUN_0067e9e8(param_1 + 0x5c);
  plVar2 = (long *)param_1[0x5b];
                    /* catch() { ... } // from try @ 00ab8fc8 with catch @ 00ab8ff4 */
  *param_1 = &PTR_FUN_00c75b40;
  if ((plVar2 != (long *)0x0) && (lVar1 = FUN_00c55020(0xffffffffffffffff,plVar2 + 1), lVar1 == 0))
  {
    (**(code **)(*plVar2 + 0x10))(plVar2);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar2);
  }
  FUN_00682724(param_1);
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ab8fbc"></a> `00ab8fbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00ab8fc0"></a> `00ab8fc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab8fc4"></a> `00ab8fc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ab8fc8"></a> `00ab8fc8` | `a8 0e 00 d0` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-00ab8fcc"></a> `00ab8fcc` | `08 61 12 91` | add x8,x8,#0x498 | `FALL_THROUGH`
<a id="insn-00ab8fd0"></a> `00ab8fd0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ab8fd4"></a> `00ab8fd4` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00ab8fd8"></a> `00ab8fd8` | `00 80 10 91` | add x0,x0,#0x420 | `FALL_THROUGH`
<a id="insn-00ab8fdc"></a> `00ab8fdc` | `db e6 ee 97` | bl 0x00672b48 | `UNCONDITIONAL_CALL`
<a id="insn-00ab8fe0"></a> `00ab8fe0` | `60 02 0e 91` | add x0,x19,#0x380 | `FALL_THROUGH`
<a id="insn-00ab8fe4"></a> `00ab8fe4` | `81 16 ef 97` | bl 0x0067e9e8 | `UNCONDITIONAL_CALL`
<a id="insn-00ab8fe8"></a> `00ab8fe8` | `60 82 0b 91` | add x0,x19,#0x2e0 | `FALL_THROUGH`
<a id="insn-00ab8fec"></a> `00ab8fec` | `7f 16 ef 97` | bl 0x0067e9e8 | `UNCONDITIONAL_CALL`
<a id="insn-00ab8ff0"></a> `00ab8ff0` | `74 6e 41 f9` | ldr x20,[x19, #0x2d8] | `FALL_THROUGH`
<a id="insn-00ab8ff4"></a> `00ab8ff4` | `e8 0d 00 b0` | adrp x8,0xc75000 | `FALL_THROUGH`
<a id="insn-00ab8ff8"></a> `00ab8ff8` | `08 01 2d 91` | add x8,x8,#0xb40 | `FALL_THROUGH`
<a id="insn-00ab8ffc"></a> `00ab8ffc` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00ab9000"></a> `00ab9000` | `74 01 00 b4` | cbz x20,0x00ab902c | `CONDITIONAL_JUMP`
<a id="insn-00ab9004"></a> `00ab9004` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00ab9008"></a> `00ab9008` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00ab900c"></a> `00ab900c` | `05 70 06 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00ab9010"></a> `00ab9010` | `e0 00 00 b5` | cbnz x0,0x00ab902c | `CONDITIONAL_JUMP`
<a id="insn-00ab9014"></a> `00ab9014` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00ab9018"></a> `00ab9018` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ab901c"></a> `00ab901c` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ab9020"></a> `00ab9020` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ab9024"></a> `00ab9024` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ab9028"></a> `00ab9028` | `62 80 06 94` | bl 0x00c591b0 | `UNCONDITIONAL_CALL`
<a id="insn-00ab902c"></a> `00ab902c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ab9030"></a> `00ab9030` | `bd 25 ef 97` | bl 0x00682724 | `UNCONDITIONAL_CALL`
<a id="insn-00ab9034"></a> `00ab9034` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ab9038"></a> `00ab9038` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab903c"></a> `00ab903c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00ab9040"></a> `00ab9040` | `68 80 06 14` | b 0x00c591e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ab8fbc`](#insn-00ab8fbc) 範囲 `[['00ab8fbc', '00ab8fc7']]`
  - `FALL_THROUGH` [`00ab8fc4`](#insn-00ab8fc4) → [`00ab8fc8`](#insn-00ab8fc8)
- ブロック [`00ab8fc8`](#insn-00ab8fc8) 範囲 `[['00ab8fc8', '00ab8fe3']]`
  - `FALL_THROUGH` [`00ab8fe0`](#insn-00ab8fe0) → [`00ab8fe4`](#insn-00ab8fe4)
- ブロック [`00ab8fe4`](#insn-00ab8fe4) 範囲 `[['00ab8fe4', '00ab8ff3']]`
  - `FALL_THROUGH` [`00ab8ff0`](#insn-00ab8ff0) → [`00ab8ff4`](#insn-00ab8ff4)
- ブロック [`00ab8ff4`](#insn-00ab8ff4) 範囲 `[['00ab8ff4', '00ab9003']]`
  - `CONDITIONAL_JUMP` [`00ab9000`](#insn-00ab9000) → [`00ab902c`](#insn-00ab902c)
  - `FALL_THROUGH` [`00ab9000`](#insn-00ab9000) → [`00ab9004`](#insn-00ab9004)
- ブロック [`00ab9004`](#insn-00ab9004) 範囲 `[['00ab9004', '00ab9013']]`
  - `CONDITIONAL_JUMP` [`00ab9010`](#insn-00ab9010) → [`00ab902c`](#insn-00ab902c)
  - `FALL_THROUGH` [`00ab9010`](#insn-00ab9010) → [`00ab9014`](#insn-00ab9014)
- ブロック [`00ab9014`](#insn-00ab9014) 範囲 `[['00ab9014', '00ab902b']]`
  - `FALL_THROUGH` [`00ab9028`](#insn-00ab9028) → [`00ab902c`](#insn-00ab902c)
- ブロック [`00ab902c`](#insn-00ab902c) 範囲 `[['00ab902c', '00ab9043']]`

## 命令位置別の参照

- [`00ab8fbc`](#insn-00ab8fbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab8fc0`](#insn-00ab8fc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab8fd4`](#insn-00ab8fd4) → `00c8e498`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ab8fdc`](#insn-00ab8fdc) → [`00672b48`](../00672/00672b48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00672b48` · 推定シンボル `None` · 推定型 `None`
- [`00ab8fe4`](#insn-00ab8fe4) → [`0067e9e8`](../0067e/0067e9e8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0067e9e8` · 推定シンボル `None` · 推定型 `None`
- [`00ab8fec`](#insn-00ab8fec) → [`0067e9e8`](../0067e/0067e9e8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0067e9e8` · 推定シンボル `None` · 推定型 `None`
- [`00ab8ffc`](#insn-00ab8ffc) → `00c75b40`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00ab9000`](#insn-00ab9000) → [`00ab902c`](#insn-00ab902c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab900c`](#insn-00ab900c) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00ab9010`](#insn-00ab9010) → [`00ab902c`](#insn-00ab902c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab9028`](#insn-00ab9028) → [`00c591b0`](../00c59/00c591b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591b0` · 推定シンボル `None` · 推定型 `None`
- [`00ab9030`](#insn-00ab9030) → [`00682724`](../00682/00682724.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00682724` · 推定シンボル `None` · 推定型 `None`
- [`00ab9038`](#insn-00ab9038) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab903c`](#insn-00ab903c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab9040`](#insn-00ab9040) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ab8fbc`](#insn-00ab8fbc)

~~~json
{
  "source": "00ab8fbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab8fc0`](#insn-00ab8fc0)

~~~json
{
  "source": "00ab8fc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab8fd4`](#insn-00ab8fd4)

~~~json
{
  "source": "00ab8fd4",
  "target": "00c8e498",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e498",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ab8fdc`](#insn-00ab8fdc)

~~~json
{
  "source": "00ab8fdc",
  "target": "00672b48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab8fe4`](#insn-00ab8fe4)

~~~json
{
  "source": "00ab8fe4",
  "target": "0067e9e8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab8fec`](#insn-00ab8fec)

~~~json
{
  "source": "00ab8fec",
  "target": "0067e9e8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab8ffc`](#insn-00ab8ffc)

~~~json
{
  "source": "00ab8ffc",
  "target": "00c75b40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c75b40",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00ab9000`](#insn-00ab9000)

~~~json
{
  "source": "00ab9000",
  "target": "00ab902c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab900c`](#insn-00ab900c)

~~~json
{
  "source": "00ab900c",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab9010`](#insn-00ab9010)

~~~json
{
  "source": "00ab9010",
  "target": "00ab902c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab9028`](#insn-00ab9028)

~~~json
{
  "source": "00ab9028",
  "target": "00c591b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab9030`](#insn-00ab9030)

~~~json
{
  "source": "00ab9030",
  "target": "00682724",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab9038`](#insn-00ab9038)

~~~json
{
  "source": "00ab9038",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab903c`](#insn-00ab903c)

~~~json
{
  "source": "00ab903c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab9040`](#insn-00ab9040)

~~~json
{
  "source": "00ab9040",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
