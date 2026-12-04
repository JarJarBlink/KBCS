# 00bfd8ec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfd668`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd668.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-5a42b0f3c1b25622d7ba4f114ec2efba)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd8ec",
  "name": "FUN_00bfd8ec",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c7a50ac6652c8b46bbcfcbcc1a79d9d0b5fd4b9bad5aba4e4a5464c0817d5e3c",
  "source_text_sha256": "c7a50ac6652c8b46bbcfcbcc1a79d9d0b5fd4b9bad5aba4e4a5464c0817d5e3c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd8ec",
        "00bfd9ab"
      ]
    ],
    "bytes_sha256": "c1da7ef845f588d815ab12cd64f43cc308263dc9b87cef8da05a64dd1292a7c4",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bfd8e4](../00bfd/00bfd8e4.md)

## 呼び出し先

- [00c595a0](../00c59/00c595a0.md)
- [00c595b0](../00c59/00c595b0.md)
- [00c595c0](../00c59/00c595c0.md)
- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1002 bytes

~~~c

long * FUN_00bfd8ec(long *param_1,undefined8 param_2)

{
  long lVar1;
  long *plVar2;
  undefined1 auStack_30 [8];
  char local_28 [4];
  uint local_24;
  
  local_24 = 0;
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_28,param_1,0);
  if (local_28[0] != '\0') {
    _ZNKSt6__ndk18ios_base6getlocEv(auStack_30,(long)param_1 + *(long *)(*param_1 + -0x18));
    plVar2 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                               (auStack_30,
                                PTR__ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE_00c9ce40
                               );
    lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
    (**(code **)(*plVar2 + 0x18))(plVar2,*(undefined8 *)(lVar1 + 0x28),0,lVar1,&local_24,param_2);
    _ZNSt6__ndk16localeD1Ev(auStack_30);
    lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
    _ZNSt6__ndk18ios_base5clearEj(lVar1,*(uint *)(lVar1 + 0x20) | local_24);
  }
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd8ec"></a> `00bfd8ec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfd8f0"></a> `00bfd8f0` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfd8f4"></a> `00bfd8f4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd8f8"></a> `00bfd8f8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd8fc"></a> `00bfd8fc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfd900"></a> `00bfd900` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfd904"></a> `00bfd904` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfd908"></a> `00bfd908` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfd90c"></a> `00bfd90c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfd910"></a> `00bfd910` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfd914"></a> `00bfd914` | `bf c3 1f b8` | stur wzr,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfd918"></a> `00bfd918` | `fa 75 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd91c"></a> `00bfd91c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfd920"></a> `00bfd920` | `a8 03 00 34` | cbz w8,0x00bfd994 | `CONDITIONAL_JUMP`
<a id="insn-00bfd924"></a> `00bfd924` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfd928"></a> `00bfd928` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd92c"></a> `00bfd92c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bfd930"></a> `00bfd930` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfd934"></a> `00bfd934` | `1b 6f 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd938"></a> `00bfd938` | `e1 04 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfd93c"></a> `00bfd93c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfd940"></a> `00bfd940` | `21 20 47 f9` | ldr x1,[x1, #0xe40] | `FALL_THROUGH`
<a id="insn-00bfd944"></a> `00bfd944` | `1b 6f 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd948"></a> `00bfd948` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfd94c"></a> `00bfd94c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bfd950"></a> `00bfd950` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd954"></a> `00bfd954` | `63 02 08 8b` | add x3,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfd958"></a> `00bfd958` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd95c"></a> `00bfd95c` | `61 14 40 f9` | ldr x1,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-00bfd960"></a> `00bfd960` | `a4 13 00 d1` | sub x4,x29,#0x4 | `FALL_THROUGH`
<a id="insn-00bfd964"></a> `00bfd964` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bfd968"></a> `00bfd968` | `e5 03 14 aa` | mov x5,x20 | `FALL_THROUGH`
<a id="insn-00bfd96c"></a> `00bfd96c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfd970"></a> `00bfd970` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfd974"></a> `00bfd974` | `13 6f 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd978"></a> `00bfd978` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfd97c"></a> `00bfd97c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfd980"></a> `00bfd980` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfd984"></a> `00bfd984` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfd988"></a> `00bfd988` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd98c"></a> `00bfd98c` | `21 01 08 2a` | orr w1,w9,w8 | `FALL_THROUGH`
<a id="insn-00bfd990"></a> `00bfd990` | `10 6f 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd994"></a> `00bfd994` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfd998"></a> `00bfd998` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfd99c"></a> `00bfd99c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd9a0"></a> `00bfd9a0` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfd9a4"></a> `00bfd9a4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfd9a8"></a> `00bfd9a8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfd8ec`](#insn-00bfd8ec) 範囲 `[['00bfd8ec', '00bfd923']]`
  - `CONDITIONAL_JUMP` [`00bfd920`](#insn-00bfd920) → [`00bfd994`](#insn-00bfd994)
  - `FALL_THROUGH` [`00bfd920`](#insn-00bfd920) → [`00bfd924`](#insn-00bfd924)
- ブロック [`00bfd924`](#insn-00bfd924) 範囲 `[['00bfd924', '00bfd993']]`
  - `FALL_THROUGH` [`00bfd990`](#insn-00bfd990) → [`00bfd994`](#insn-00bfd994)
- ブロック [`00bfd994`](#insn-00bfd994) 範囲 `[['00bfd994', '00bfd9ab']]`

## 命令位置別の参照

- [`00bfd8f4`](#insn-00bfd8f4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd8f8`](#insn-00bfd8f8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd914`](#insn-00bfd914) → `Stack[-0x24]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd918`](#insn-00bfd918) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bfd91c`](#insn-00bfd91c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd920`](#insn-00bfd920) → [`00bfd994`](#insn-00bfd994) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd934`](#insn-00bfd934) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd940`](#insn-00bfd940) → `00c9ce40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd940`](#insn-00bfd940) → `01128eb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bfd944`](#insn-00bfd944) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd974`](#insn-00bfd974) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd984`](#insn-00bfd984) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd990`](#insn-00bfd990) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd998`](#insn-00bfd998) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd99c`](#insn-00bfd99c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd8f4`](#insn-00bfd8f4)

~~~json
{
  "source": "00bfd8f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd8f8`](#insn-00bfd8f8)

~~~json
{
  "source": "00bfd8f8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd914`](#insn-00bfd914)

~~~json
{
  "source": "00bfd914",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd918`](#insn-00bfd918)

~~~json
{
  "source": "00bfd918",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd91c`](#insn-00bfd91c)

~~~json
{
  "source": "00bfd91c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd920`](#insn-00bfd920)

~~~json
{
  "source": "00bfd920",
  "target": "00bfd994",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd934`](#insn-00bfd934)

~~~json
{
  "source": "00bfd934",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd940`](#insn-00bfd940)

~~~json
{
  "source": "00bfd940",
  "target": "00c9ce40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce40",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd940`](#insn-00bfd940)

~~~json
{
  "source": "00bfd940",
  "target": "01128eb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128eb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfd944`](#insn-00bfd944)

~~~json
{
  "source": "00bfd944",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd974`](#insn-00bfd974)

~~~json
{
  "source": "00bfd974",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd984`](#insn-00bfd984)

~~~json
{
  "source": "00bfd984",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd990`](#insn-00bfd990)

~~~json
{
  "source": "00bfd990",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd998`](#insn-00bfd998)

~~~json
{
  "source": "00bfd998",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd99c`](#insn-00bfd99c)

~~~json
{
  "source": "00bfd99c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
