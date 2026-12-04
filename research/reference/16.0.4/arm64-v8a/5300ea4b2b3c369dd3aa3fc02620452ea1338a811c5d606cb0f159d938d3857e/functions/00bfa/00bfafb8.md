# 00bfafb8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfad34`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad34.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0084.md#compare-ceb00367e0e1e4c7bd18220479b1d5a3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfafb8",
  "name": "_ZNSt6__ndk17promiseIvEC1Ev",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ddd5ccab9dbf58a7ec9e44b6509defc1aef5ae6f27eaf453d179f5c816864ba7",
  "source_text_sha256": "ddd5ccab9dbf58a7ec9e44b6509defc1aef5ae6f27eaf453d179f5c816864ba7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfafb8",
        "00bfb00b"
      ]
    ],
    "bytes_sha256": "d3badf758ff7102d3ef4b2c6103711d8b3834ac5616daf9795482db8ca735447",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 524 bytes

~~~c

void _ZNSt6__ndk17promiseIvEC1Ev(undefined8 *param_1)

{
  undefined *puVar1;
  long *plVar2;
  
  plVar2 = (long *)_Znwm(0x78);
  puVar1 = PTR__ZTVNSt6__ndk117__assoc_sub_stateE_00c9bf80;
  *(undefined4 *)(plVar2 + 0xe) = 0;
  *plVar2 = (long)(puVar1 + 0x10);
  plVar2[1] = 0;
  plVar2[3] = 0;
  plVar2[2] = 0;
  plVar2[5] = 0;
  plVar2[4] = 0;
  plVar2[7] = 0;
  plVar2[6] = 0;
  plVar2[9] = 0;
  plVar2[8] = 0;
  plVar2[0xb] = 0;
  plVar2[10] = 0;
  plVar2[0xd] = 0;
  plVar2[0xc] = 0;
  *param_1 = plVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfafb8"></a> `00bfafb8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfafbc"></a> `00bfafbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfafc0"></a> `00bfafc0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfafc4"></a> `00bfafc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfafc8"></a> `00bfafc8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfafcc"></a> `00bfafcc` | `00 0f 80 52` | mov w0,#0x78 | `FALL_THROUGH`
<a id="insn-00bfafd0"></a> `00bfafd0` | `7c 78 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfafd4"></a> `00bfafd4` | `08 05 00 b0` | adrp x8,0xc9b000 | `FALL_THROUGH`
<a id="insn-00bfafd8"></a> `00bfafd8` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bfafdc"></a> `00bfafdc` | `08 c1 47 f9` | ldr x8,[x8, #0xf80] | `FALL_THROUGH`
<a id="insn-00bfafe0"></a> `00bfafe0` | `1f 70 00 b9` | str wzr,[x0, #0x70] | `FALL_THROUGH`
<a id="insn-00bfafe4"></a> `00bfafe4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfafe8"></a> `00bfafe8` | `08 7c 00 a9` | stp x8,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfafec"></a> `00bfafec` | `00 80 00 ad` | stp q0,q0,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaff0"></a> `00bfaff0` | `00 80 01 ad` | stp q0,q0,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00bfaff4"></a> `00bfaff4` | `00 80 02 ad` | stp q0,q0,[x0, #0x50] | `FALL_THROUGH`
<a id="insn-00bfaff8"></a> `00bfaff8` | `60 02 00 f9` | str x0,[x19] | `FALL_THROUGH`
<a id="insn-00bfaffc"></a> `00bfaffc` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfb000"></a> `00bfb000` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfb004"></a> `00bfb004` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfb008"></a> `00bfb008` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfafb8`](#insn-00bfafb8) 範囲 `[['00bfafb8', '00bfb00b']]`

## 命令位置別の参照

- [`00bfafbc`](#insn-00bfafbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfafc0`](#insn-00bfafc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfafd0`](#insn-00bfafd0) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfafdc`](#insn-00bfafdc) → `00c9bf80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfafe8`](#insn-00bfafe8) → `00c94008`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[48]`
- [`00bfaffc`](#insn-00bfaffc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb000`](#insn-00bfb000) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfafbc`](#insn-00bfafbc)

~~~json
{
  "source": "00bfafbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfafc0`](#insn-00bfafc0)

~~~json
{
  "source": "00bfafc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfafd0`](#insn-00bfafd0)

~~~json
{
  "source": "00bfafd0",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfafdc`](#insn-00bfafdc)

~~~json
{
  "source": "00bfafdc",
  "target": "00c9bf80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9bf80",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfafe8`](#insn-00bfafe8)

~~~json
{
  "source": "00bfafe8",
  "target": "00c94008",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c93ff8",
  "offset": 16,
  "size": 48,
  "datatype": "undefined1[48]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bfaffc`](#insn-00bfaffc)

~~~json
{
  "source": "00bfaffc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb000`](#insn-00bfb000)

~~~json
{
  "source": "00bfb000",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
