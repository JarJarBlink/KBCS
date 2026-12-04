# 00bfde3c

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bfce48`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bfc/00bfce48.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/priority-0087.md#compare-e2ea2b1d295bc93c2b8ea922fb10ffb5)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfe0c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe0c0.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0085.md#compare-18e60c2bc837d6235942eb0f497aa22c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfde3c",
  "name": "FUN_00bfde3c",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a8bdbe78a67f54924f7f0c13545180e51376ee967616af747ab1222fd377a622",
  "source_text_sha256": "a8bdbe78a67f54924f7f0c13545180e51376ee967616af747ab1222fd377a622",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bfde3c",
        "00bfdefb"
      ]
    ],
    "bytes_sha256": "17a6cc71efe06b78b90d935f0270ed737263cfb90c7345290677ab8681d56b89",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bfde34](../00bfd/00bfde34.md)

## 呼び出し先

- [00c59310](../00c59/00c59310.md)
- [00c59320](../00c59/00c59320.md)
- [00c59330](../00c59/00c59330.md)
- [00c59340](../00c59/00c59340.md)
- [00c5ae70](../00c5a/00c5ae70.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1002 bytes

~~~c

long * FUN_00bfde3c(long *param_1,undefined8 param_2)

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
                                PTR__ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE_00c9cbb0
                               );
    lVar1 = (long)param_1 + *(long *)(*param_1 + -0x18);
    (**(code **)(*plVar2 + 0x40))(plVar2,*(undefined8 *)(lVar1 + 0x28),0,lVar1,&local_24,param_2);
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
<a id="insn-00bfde3c"></a> `00bfde3c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfde40"></a> `00bfde40` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfde44"></a> `00bfde44` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfde48"></a> `00bfde48` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfde4c"></a> `00bfde4c` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfde50"></a> `00bfde50` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfde54"></a> `00bfde54` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bfde58"></a> `00bfde58` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfde5c"></a> `00bfde5c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfde60"></a> `00bfde60` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfde64"></a> `00bfde64` | `bf c3 1f b8` | stur wzr,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfde68"></a> `00bfde68` | `02 74 01 94` | bl 0x00c5ae70 | `UNCONDITIONAL_CALL`
<a id="insn-00bfde6c"></a> `00bfde6c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfde70"></a> `00bfde70` | `a8 03 00 34` | cbz w8,0x00bfdee4 | `CONDITIONAL_JUMP`
<a id="insn-00bfde74"></a> `00bfde74` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfde78"></a> `00bfde78` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfde7c"></a> `00bfde7c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bfde80"></a> `00bfde80` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bfde84"></a> `00bfde84` | `23 6d 01 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bfde88"></a> `00bfde88` | `e1 04 00 f0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bfde8c"></a> `00bfde8c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfde90"></a> `00bfde90` | `21 d8 45 f9` | ldr x1,[x1, #0xbb0] | `FALL_THROUGH`
<a id="insn-00bfde94"></a> `00bfde94` | `23 6d 01 94` | bl 0x00c59320 | `UNCONDITIONAL_CALL`
<a id="insn-00bfde98"></a> `00bfde98` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfde9c"></a> `00bfde9c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bfdea0"></a> `00bfdea0` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfdea4"></a> `00bfdea4` | `63 02 08 8b` | add x3,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfdea8"></a> `00bfdea8` | `28 21 40 f9` | ldr x8,[x9, #0x40] | `FALL_THROUGH`
<a id="insn-00bfdeac"></a> `00bfdeac` | `61 14 40 f9` | ldr x1,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-00bfdeb0"></a> `00bfdeb0` | `a4 13 00 d1` | sub x4,x29,#0x4 | `FALL_THROUGH`
<a id="insn-00bfdeb4"></a> `00bfdeb4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bfdeb8"></a> `00bfdeb8` | `e5 03 14 aa` | mov x5,x20 | `FALL_THROUGH`
<a id="insn-00bfdebc"></a> `00bfdebc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfdec0"></a> `00bfdec0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfdec4"></a> `00bfdec4` | `1b 6d 01 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdec8"></a> `00bfdec8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdecc"></a> `00bfdecc` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfded0"></a> `00bfded0` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfded4"></a> `00bfded4` | `a8 c3 5f b8` | ldur w8,[x29, #-0x4] | `FALL_THROUGH`
<a id="insn-00bfded8"></a> `00bfded8` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdedc"></a> `00bfdedc` | `21 01 08 2a` | orr w1,w9,w8 | `FALL_THROUGH`
<a id="insn-00bfdee0"></a> `00bfdee0` | `18 6d 01 94` | bl 0x00c59340 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdee4"></a> `00bfdee4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfdee8"></a> `00bfdee8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdeec"></a> `00bfdeec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdef0"></a> `00bfdef0` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfdef4"></a> `00bfdef4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfdef8"></a> `00bfdef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfde3c`](#insn-00bfde3c) 範囲 `[['00bfde3c', '00bfde73']]`
  - `CONDITIONAL_JUMP` [`00bfde70`](#insn-00bfde70) → [`00bfdee4`](#insn-00bfdee4)
  - `FALL_THROUGH` [`00bfde70`](#insn-00bfde70) → [`00bfde74`](#insn-00bfde74)
- ブロック [`00bfde74`](#insn-00bfde74) 範囲 `[['00bfde74', '00bfdee3']]`
  - `FALL_THROUGH` [`00bfdee0`](#insn-00bfdee0) → [`00bfdee4`](#insn-00bfdee4)
- ブロック [`00bfdee4`](#insn-00bfdee4) 範囲 `[['00bfdee4', '00bfdefb']]`

## 命令位置別の参照

- [`00bfde44`](#insn-00bfde44) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde48`](#insn-00bfde48) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde64`](#insn-00bfde64) → `Stack[-0x24]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde68`](#insn-00bfde68) → [`00c5ae70`](../00c5a/00c5ae70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ae70` · 推定シンボル `None` · 推定型 `None`
- [`00bfde6c`](#insn-00bfde6c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde70`](#insn-00bfde70) → [`00bfdee4`](#insn-00bfdee4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde84`](#insn-00bfde84) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bfde90`](#insn-00bfde90) → `00c9cbb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfde90`](#insn-00bfde90) → `01128c38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE` · 推定型 `undefined8`
- [`00bfde94`](#insn-00bfde94) → [`00c59320`](../00c59/00c59320.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59320` · 推定シンボル `None` · 推定型 `None`
- [`00bfdec4`](#insn-00bfdec4) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bfded4`](#insn-00bfded4) → `Stack[-0x24]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdee0`](#insn-00bfdee0) → [`00c59340`](../00c59/00c59340.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59340` · 推定シンボル `None` · 推定型 `None`
- [`00bfdee8`](#insn-00bfdee8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdeec`](#insn-00bfdeec) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfde44`](#insn-00bfde44)

~~~json
{
  "source": "00bfde44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde48`](#insn-00bfde48)

~~~json
{
  "source": "00bfde48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde64`](#insn-00bfde64)

~~~json
{
  "source": "00bfde64",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde68`](#insn-00bfde68)

~~~json
{
  "source": "00bfde68",
  "target": "00c5ae70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfde6c`](#insn-00bfde6c)

~~~json
{
  "source": "00bfde6c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde70`](#insn-00bfde70)

~~~json
{
  "source": "00bfde70",
  "target": "00bfdee4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde84`](#insn-00bfde84)

~~~json
{
  "source": "00bfde84",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfde90`](#insn-00bfde90)

~~~json
{
  "source": "00bfde90",
  "target": "00c9cbb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cbb0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfde90`](#insn-00bfde90)

~~~json
{
  "source": "00bfde90",
  "target": "01128c38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128c38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfde94`](#insn-00bfde94)

~~~json
{
  "source": "00bfde94",
  "target": "00c59320",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdec4`](#insn-00bfdec4)

~~~json
{
  "source": "00bfdec4",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfded4`](#insn-00bfded4)

~~~json
{
  "source": "00bfded4",
  "target": "Stack[-0x24]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdee0`](#insn-00bfdee0)

~~~json
{
  "source": "00bfdee0",
  "target": "00c59340",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdee8`](#insn-00bfdee8)

~~~json
{
  "source": "00bfdee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdeec`](#insn-00bfdeec)

~~~json
{
  "source": "00bfdeec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
