# 00bfdb9c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfd918`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd918.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-752b58f0d72c3c76ec189b0b0808f6d2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdb9c",
  "name": "FUN_00bfdb9c",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dca844fb405ab565d6fbcc303dba930f32a72cad31f45e27178b8349d307b0f0",
  "source_text_sha256": "dca844fb405ab565d6fbcc303dba930f32a72cad31f45e27178b8349d307b0f0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdb9c",
        "00bfdc5b"
      ]
    ],
    "bytes_sha256": "1b022d8df157bd1a87eee298e0c4e6356a95f31096d0a9076bacab019639f832",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bfdb94](../00bfd/00bfdb94.md)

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

long * FUN_00bfdb9c(long *param_1,undefined8 param_2)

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
    (**(code **)(*plVar2 + 0x30))(plVar2,*(undefined8 *)(lVar1 + 0x28),0,lVar1,&local_24,param_2);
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
<a id="insn-00bfdb9c"></a> `00bfdb9c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdba0"></a> `00bfdba0` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfdba4"></a> `00bfdba4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdba8"></a> `00bfdba8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdbac"></a> `00bfdbac` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfdbb0"></a> `00bfdbb0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfdbb4"></a> `00bfdbb4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfdbb8"></a> `00bfdbb8` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdbbc"></a> `00bfdbbc` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfdbc0"></a> `00bfdbc0` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfdbc4"></a> `00bfdbc4` | `bf c3 1f b8` | stur wzr,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdbc8"></a> `00bfdbc8` | `4e 75 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdbcc"></a> `00bfdbcc` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfdbd0"></a> `00bfdbd0` | `a8 03 00 34` | cbz w8,0x00bfdc44 | `CONDITIONAL_JUMP`
<a id="insn-00bfdbd4"></a> `00bfdbd4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdbd8"></a> `00bfdbd8` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdbdc"></a> `00bfdbdc` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bfdbe0"></a> `00bfdbe0` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfdbe4"></a> `00bfdbe4` | `6f 6e 01 94` | bl 0x00c595a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdbe8"></a> `00bfdbe8` | `e1 04 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfdbec"></a> `00bfdbec` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfdbf0"></a> `00bfdbf0` | `21 20 47 f9` | ldr x1,[x1, #0xe40] | `FALL_THROUGH`
<a id="insn-00bfdbf4"></a> `00bfdbf4` | `6f 6e 01 94` | bl 0x00c595b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdbf8"></a> `00bfdbf8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdbfc"></a> `00bfdbfc` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bfdc00"></a> `00bfdc00` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdc04"></a> `00bfdc04` | `63 02 08 8b` | add x3,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfdc08"></a> `00bfdc08` | `28 19 40 f9` | ldr x8,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-00bfdc0c"></a> `00bfdc0c` | `61 14 40 f9` | ldr x1,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-00bfdc10"></a> `00bfdc10` | `a4 13 00 d1` | sub x4,x29,#0x4 | `FALL_THROUGH`
<a id="insn-00bfdc14"></a> `00bfdc14` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bfdc18"></a> `00bfdc18` | `e5 03 14 aa` | mov x5,x20 | `FALL_THROUGH`
<a id="insn-00bfdc1c"></a> `00bfdc1c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfdc20"></a> `00bfdc20` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfdc24"></a> `00bfdc24` | `67 6e 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdc28"></a> `00bfdc28` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdc2c"></a> `00bfdc2c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdc30"></a> `00bfdc30` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfdc34"></a> `00bfdc34` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfdc38"></a> `00bfdc38` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdc3c"></a> `00bfdc3c` | `21 01 08 2a` | orr w1,w9,w8 | `FALL_THROUGH`
<a id="insn-00bfdc40"></a> `00bfdc40` | `64 6e 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdc44"></a> `00bfdc44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfdc48"></a> `00bfdc48` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdc4c"></a> `00bfdc4c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdc50"></a> `00bfdc50` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfdc54"></a> `00bfdc54` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfdc58"></a> `00bfdc58` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdb9c`](#insn-00bfdb9c) 範囲 `[['00bfdb9c', '00bfdbd3']]`
  - `CONDITIONAL_JUMP` [`00bfdbd0`](#insn-00bfdbd0) → [`00bfdc44`](#insn-00bfdc44)
  - `FALL_THROUGH` [`00bfdbd0`](#insn-00bfdbd0) → [`00bfdbd4`](#insn-00bfdbd4)
- ブロック [`00bfdbd4`](#insn-00bfdbd4) 範囲 `[['00bfdbd4', '00bfdc43']]`
  - `FALL_THROUGH` [`00bfdc40`](#insn-00bfdc40) → [`00bfdc44`](#insn-00bfdc44)
- ブロック [`00bfdc44`](#insn-00bfdc44) 範囲 `[['00bfdc44', '00bfdc5b']]`

## 命令位置別の参照

- [`00bfdba4`](#insn-00bfdba4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdba8`](#insn-00bfdba8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbc4`](#insn-00bfdbc4) → `Stack[-0x24]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbc8`](#insn-00bfdbc8) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbcc`](#insn-00bfdbcc) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbd0`](#insn-00bfdbd0) → [`00bfdc44`](#insn-00bfdc44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbe4`](#insn-00bfdbe4) → [`00c595a0`](../00c59/00c595a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595a0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbf0`](#insn-00bfdbf0) → `00c9ce40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdbf0`](#insn-00bfdbf0) → `01128eb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bfdbf4`](#insn-00bfdbf4) → [`00c595b0`](../00c59/00c595b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc24`](#insn-00bfdc24) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc34`](#insn-00bfdc34) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc40`](#insn-00bfdc40) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc48`](#insn-00bfdc48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc4c`](#insn-00bfdc4c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdba4`](#insn-00bfdba4)

~~~json
{
  "source": "00bfdba4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdba8`](#insn-00bfdba8)

~~~json
{
  "source": "00bfdba8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbc4`](#insn-00bfdbc4)

~~~json
{
  "source": "00bfdbc4",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbc8`](#insn-00bfdbc8)

~~~json
{
  "source": "00bfdbc8",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdbcc`](#insn-00bfdbcc)

~~~json
{
  "source": "00bfdbcc",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbd0`](#insn-00bfdbd0)

~~~json
{
  "source": "00bfdbd0",
  "target": "00bfdc44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbe4`](#insn-00bfdbe4)

~~~json
{
  "source": "00bfdbe4",
  "target": "00c595a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdbf0`](#insn-00bfdbf0)

~~~json
{
  "source": "00bfdbf0",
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
- 参照命令 [`00bfdbf0`](#insn-00bfdbf0)

~~~json
{
  "source": "00bfdbf0",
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
- 参照命令 [`00bfdbf4`](#insn-00bfdbf4)

~~~json
{
  "source": "00bfdbf4",
  "target": "00c595b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdc24`](#insn-00bfdc24)

~~~json
{
  "source": "00bfdc24",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdc34`](#insn-00bfdc34)

~~~json
{
  "source": "00bfdc34",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc40`](#insn-00bfdc40)

~~~json
{
  "source": "00bfdc40",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdc48`](#insn-00bfdc48)

~~~json
{
  "source": "00bfdc48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc4c`](#insn-00bfdc4c)

~~~json
{
  "source": "00bfdc4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
