# 00bcf9dc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcf758`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf758.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-52425f0f40efe0e7de470312dcdc56fd)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcf9dc",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth4UserEEENS_16SafeFutureHandleIT_EEi",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6f90f49d118cf6d8e6055f5b7617bd5c887f32f0e37e5fd3ba979ff1429a0a90",
  "source_text_sha256": "6f90f49d118cf6d8e6055f5b7617bd5c887f32f0e37e5fd3ba979ff1429a0a90",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcf9dc",
        "00bcfa77"
      ]
    ],
    "bytes_sha256": "a8aab51caea5d5ccbf7a994744d93926ebe74313dac419d3c83abe61297b2c10",
    "instruction_count": 39,
    "instruction_bytes": 156,
    "body_bytes": 156,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ef40](../00c5e/00c5ef40.md)

## 呼び出し先

- [00c591c0](../00c59/00c591c0.md)
- [00c59210](../00c59/00c59210.md)
- [00c5bdc0](../00c5b/00c5bdc0.md)
- [00c5c130](../00c5c/00c5c130.md)
- [00c5c170](../00c5c/00c5c170.md)
- [00c5ee90](../00c5e/00c5ee90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 841 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth4UserEEENS_16SafeFutureHandleIT_EEi
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  long lVar1;
  undefined8 uVar2;
  undefined1 auStack_58 [16];
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  uVar2 = _Znwm(0xa0);
  _ZN8firebase4auth4UserC2Ev();
  _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E
            (auStack_58,param_2,param_3,uVar2,
             PTR__ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth4UserEEEvPv_00c9cd28);
  _ZN8firebase12FutureHandleC1ERKS0_(param_1,auStack_58);
  _ZN8firebase12FutureHandleD2Ev(auStack_58);
  if (*(long *)(lVar1 + 0x28) == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcf9dc"></a> `00bcf9dc` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcf9e0"></a> `00bcf9e0` | `f7 13 00 f9` | str x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcf9e4"></a> `00bcf9e4` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcf9e8"></a> `00bcf9e8` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf9ec"></a> `00bcf9ec` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcf9f0"></a> `00bcf9f0` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bcf9f4"></a> `00bcf9f4` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcf9f8"></a> `00bcf9f8` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcf9fc"></a> `00bcf9fc` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfa00"></a> `00bcfa00` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcfa04"></a> `00bcfa04` | `00 14 80 52` | mov w0,#0xa0 | `FALL_THROUGH`
<a id="insn-00bcfa08"></a> `00bcfa08` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00bcfa0c"></a> `00bcfa0c` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfa10"></a> `00bcfa10` | `ec 25 02 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa14"></a> `00bcfa14` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcfa18"></a> `00bcfa18` | `1e 3d 02 94` | bl 0x00c5ee90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa1c"></a> `00bcfa1c` | `63 06 00 b0` | adrp x3,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcfa20"></a> `00bcfa20` | `63 94 46 f9` | ldr x3,[x3, #0xd28] | `FALL_THROUGH`
<a id="insn-00bcfa24"></a> `00bcfa24` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfa28"></a> `00bcfa28` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcfa2c"></a> `00bcfa2c` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00bcfa30"></a> `00bcfa30` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bcfa34"></a> `00bcfa34` | `cf 31 02 94` | bl 0x00c5c170 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa38"></a> `00bcfa38` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfa3c"></a> `00bcfa3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcfa40"></a> `00bcfa40` | `bc 31 02 94` | bl 0x00c5c130 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa44"></a> `00bcfa44` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfa48"></a> `00bcfa48` | `de 30 02 94` | bl 0x00c5bdc0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa4c"></a> `00bcfa4c` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bcfa50"></a> `00bcfa50` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcfa54"></a> `00bcfa54` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcfa58"></a> `00bcfa58` | `e1 00 00 54` | b.ne 0x00bcfa74 | `CONDITIONAL_JUMP`
<a id="insn-00bcfa5c"></a> `00bcfa5c` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcfa60"></a> `00bcfa60` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcfa64"></a> `00bcfa64` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcfa68"></a> `00bcfa68` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcfa6c"></a> `00bcfa6c` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcfa70"></a> `00bcfa70` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcfa74"></a> `00bcfa74` | `e7 25 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcf9dc`](#insn-00bcf9dc) 範囲 `[['00bcf9dc', '00bcfa5b']]`
  - `CONDITIONAL_JUMP` [`00bcfa58`](#insn-00bcfa58) → [`00bcfa74`](#insn-00bcfa74)
  - `FALL_THROUGH` [`00bcfa58`](#insn-00bcfa58) → [`00bcfa5c`](#insn-00bcfa5c)
- ブロック [`00bcfa5c`](#insn-00bcfa5c) 範囲 `[['00bcfa5c', '00bcfa73']]`
- ブロック [`00bcfa74`](#insn-00bcfa74) 範囲 `[['00bcfa74', '00bcfa77']]`

## 命令位置別の参照

- [`00bcf9e0`](#insn-00bcf9e0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf9e4`](#insn-00bcf9e4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf9e8`](#insn-00bcf9e8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf9ec`](#insn-00bcf9ec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa0c`](#insn-00bcfa0c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa10`](#insn-00bcfa10) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa18`](#insn-00bcfa18) → [`00c5ee90`](../00c5e/00c5ee90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ee90` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa20`](#insn-00bcfa20) → `00c9cd28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcfa20`](#insn-00bcfa20) → [`00bd1304`](../00bd1/00bd1304.md) · `PARAM` · `ANALYSIS` · 関数 `00bd1304` · 推定シンボル `_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth4UserEEEvPv` · 推定型 `None`
- [`00bcfa34`](#insn-00bcfa34) → [`00c5c170`](../00c5c/00c5c170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c170` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa40`](#insn-00bcfa40) → [`00c5c130`](../00c5c/00c5c130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c130` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa48`](#insn-00bcfa48) → [`00c5bdc0`](../00c5b/00c5bdc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bdc0` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa50`](#insn-00bcfa50) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa58`](#insn-00bcfa58) → [`00bcfa74`](#insn-00bcfa74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa5c`](#insn-00bcfa5c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa60`](#insn-00bcfa60) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa64`](#insn-00bcfa64) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa68`](#insn-00bcfa68) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa74`](#insn-00bcfa74) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcf9e0`](#insn-00bcf9e0)

~~~json
{
  "source": "00bcf9e0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf9e4`](#insn-00bcf9e4)

~~~json
{
  "source": "00bcf9e4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf9e8`](#insn-00bcf9e8)

~~~json
{
  "source": "00bcf9e8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf9ec`](#insn-00bcf9ec)

~~~json
{
  "source": "00bcf9ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa0c`](#insn-00bcfa0c)

~~~json
{
  "source": "00bcfa0c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa10`](#insn-00bcfa10)

~~~json
{
  "source": "00bcfa10",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa18`](#insn-00bcfa18)

~~~json
{
  "source": "00bcfa18",
  "target": "00c5ee90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa20`](#insn-00bcfa20)

~~~json
{
  "source": "00bcfa20",
  "target": "00c9cd28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cd28",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcfa20`](#insn-00bcfa20)

~~~json
{
  "source": "00bcfa20",
  "target": "00bd1304",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa34`](#insn-00bcfa34)

~~~json
{
  "source": "00bcfa34",
  "target": "00c5c170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa40`](#insn-00bcfa40)

~~~json
{
  "source": "00bcfa40",
  "target": "00c5c130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa48`](#insn-00bcfa48)

~~~json
{
  "source": "00bcfa48",
  "target": "00c5bdc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa50`](#insn-00bcfa50)

~~~json
{
  "source": "00bcfa50",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa58`](#insn-00bcfa58)

~~~json
{
  "source": "00bcfa58",
  "target": "00bcfa74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa5c`](#insn-00bcfa5c)

~~~json
{
  "source": "00bcfa5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa60`](#insn-00bcfa60)

~~~json
{
  "source": "00bcfa60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa64`](#insn-00bcfa64)

~~~json
{
  "source": "00bcfa64",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa68`](#insn-00bcfa68)

~~~json
{
  "source": "00bcfa68",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa74`](#insn-00bcfa74)

~~~json
{
  "source": "00bcfa74",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
