# 00bfed0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfea88`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfea88.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-fffefbf625386d3829dff91834d1c464)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfed0c",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EE",
  "size": 128,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "56d92e174ec1b81ab5172570efe92fbf6f37122e774871ccab4de3597f00da0c",
  "source_text_sha256": "56d92e174ec1b81ab5172570efe92fbf6f37122e774871ccab4de3597f00da0c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfed0c",
        "00bfed8b"
      ]
    ],
    "bytes_sha256": "88ba937cf58d8141c359c37fbb27779b7808a65e4cbcdf806ebab878723a544d",
    "instruction_count": 32,
    "instruction_bytes": 128,
    "body_bytes": 128,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c5f6b0](../00c5f/00c5f6b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 672 bytes

~~~c

void _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EE
               (long *param_1,undefined8 param_2)

{
  undefined4 uVar1;
  long *plVar2;
  undefined1 auStack_18 [8];
  
  _ZNKSt6__ndk18ios_base6getlocEv(auStack_18,(long)param_1 + *(long *)(*param_1 + -0x18));
  plVar2 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                             (auStack_18,PTR__ZNSt6__ndk15ctypeIcE2idE_00c9bf60);
  uVar1 = (**(code **)(*plVar2 + 0x38))(plVar2,10);
  _ZNSt6__ndk16localeD1Ev(auStack_18);
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EEc
            (param_1,param_2,uVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfed0c"></a> `00bfed0c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfed10"></a> `00bfed10` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bfed14"></a> `00bfed14` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfed18"></a> `00bfed18` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfed1c"></a> `00bfed1c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfed20"></a> `00bfed20` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfed24"></a> `00bfed24` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfed28"></a> `00bfed28` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfed2c"></a> `00bfed2c` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfed30"></a> `00bfed30` | `a8 63 00 91` | add x8,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfed34"></a> `00bfed34` | `00 00 09 8b` | add x0,x0,x9 | `FALL_THROUGH`
<a id="insn-00bfed38"></a> `00bfed38` | `1a 6a 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed3c"></a> `00bfed3c` | `e1 04 00 b0` | adrp x1,0xc9b000 | `FALL_THROUGH`
<a id="insn-00bfed40"></a> `00bfed40` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfed44"></a> `00bfed44` | `21 b0 47 f9` | ldr x1,[x1, #0xf60] | `FALL_THROUGH`
<a id="insn-00bfed48"></a> `00bfed48` | `1a 6a 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed4c"></a> `00bfed4c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfed50"></a> `00bfed50` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bfed54"></a> `00bfed54` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00bfed58"></a> `00bfed58` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfed5c"></a> `00bfed5c` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00bfed60"></a> `00bfed60` | `a0 63 00 91` | add x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfed64"></a> `00bfed64` | `17 6a 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed68"></a> `00bfed68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfed6c"></a> `00bfed6c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bfed70"></a> `00bfed70` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-00bfed74"></a> `00bfed74` | `4f 82 01 94` | bl 0x00c5f6b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed78"></a> `00bfed78` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfed7c"></a> `00bfed7c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfed80"></a> `00bfed80` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bfed84"></a> `00bfed84` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfed88"></a> `00bfed88` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfed0c`](#insn-00bfed0c) 範囲 `[['00bfed0c', '00bfed8b']]`

## 命令位置別の参照

- [`00bfed10`](#insn-00bfed10) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed14`](#insn-00bfed14) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed18`](#insn-00bfed18) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed38`](#insn-00bfed38) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bfed44`](#insn-00bfed44) → `00c9bf60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfed44`](#insn-00bfed44) → `01129158`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk15ctypeIcE2idE` · 推定型 `undefined8`
- [`00bfed48`](#insn-00bfed48) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfed64`](#insn-00bfed64) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfed74`](#insn-00bfed74) → [`00c5f6b0`](../00c5f/00c5f6b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfed78`](#insn-00bfed78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed7c`](#insn-00bfed7c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed80`](#insn-00bfed80) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfed10`](#insn-00bfed10)

~~~json
{
  "source": "00bfed10",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed14`](#insn-00bfed14)

~~~json
{
  "source": "00bfed14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed18`](#insn-00bfed18)

~~~json
{
  "source": "00bfed18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed38`](#insn-00bfed38)

~~~json
{
  "source": "00bfed38",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed44`](#insn-00bfed44)

~~~json
{
  "source": "00bfed44",
  "target": "00c9bf60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bf60",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfed44`](#insn-00bfed44)

~~~json
{
  "source": "00bfed44",
  "target": "01129158",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01129158",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfed48`](#insn-00bfed48)

~~~json
{
  "source": "00bfed48",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed64`](#insn-00bfed64)

~~~json
{
  "source": "00bfed64",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed74`](#insn-00bfed74)

~~~json
{
  "source": "00bfed74",
  "target": "00c5f6b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed78`](#insn-00bfed78)

~~~json
{
  "source": "00bfed78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed7c`](#insn-00bfed7c)

~~~json
{
  "source": "00bfed7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed80`](#insn-00bfed80)

~~~json
{
  "source": "00bfed80",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
