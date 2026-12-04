# 00bff6fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bff478`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff478.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-a2472c86a4082a1ec47e75ee56951e2e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bff6fc",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7putbackEc",
  "size": 228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f59a174619b358d64ae2d0aad4256623817c80250e56e9ff824372256efaf6f",
  "source_text_sha256": "0f59a174619b358d64ae2d0aad4256623817c80250e56e9ff824372256efaf6f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bff6fc",
        "00bff7df"
      ]
    ],
    "bytes_sha256": "6b0ebb1dc9db27df91be0958c636bb3320a77fef9b976edb772c9ac203c3ef69",
    "instruction_count": 57,
    "instruction_bytes": 228,
    "body_bytes": 228,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1120 bytes

~~~c

long * _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7putbackEc(long *param_1,char param_2)

{
  int iVar1;
  long *plVar2;
  char *pcVar3;
  long lVar4;
  uint uVar5;
  char local_14 [4];
  
  lVar4 = *(long *)(*param_1 + -0x18);
  param_1[1] = 0;
  uVar5 = *(uint *)((long)param_1 + lVar4 + 0x20) & 0xfffffffd;
  _ZNSt6__ndk18ios_base5clearEj((long)param_1 + *(long *)(*param_1 + -0x18),uVar5);
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_14,param_1,1);
  if (local_14[0] == '\0') {
    uVar5 = uVar5 | 4;
    goto LAB_00bff7b0;
  }
  plVar2 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
  if (plVar2 != (long *)0x0) {
    if ((plVar2[2] != plVar2[3]) && (pcVar3 = (char *)(plVar2[3] + -1), *pcVar3 == param_2)) {
      plVar2[3] = (long)pcVar3;
      goto LAB_00bff7b0;
    }
    iVar1 = (**(code **)(*plVar2 + 0x58))(plVar2,param_2);
    if (iVar1 != -1) goto LAB_00bff7b0;
  }
  uVar5 = uVar5 | 1;
LAB_00bff7b0:
  lVar4 = (long)param_1 + *(long *)(*param_1 + -0x18);
  _ZNSt6__ndk18ios_base5clearEj(lVar4,*(uint *)(lVar4 + 0x20) | uVar5);
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bff6fc"></a> `00bff6fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bff700"></a> `00bff700` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bff704"></a> `00bff704` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff708"></a> `00bff708` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff70c"></a> `00bff70c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bff710"></a> `00bff710` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff714"></a> `00bff714` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00bff718"></a> `00bff718` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bff71c"></a> `00bff71c` | `09 81 5e f8` | ldur x9,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff720"></a> `00bff720` | `1f 04 00 f9` | str xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bff724"></a> `00bff724` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff728"></a> `00bff728` | `09 00 09 8b` | add x9,x0,x9 | `FALL_THROUGH`
<a id="insn-00bff72c"></a> `00bff72c` | `29 21 40 b9` | ldr w9,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00bff730"></a> `00bff730` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bff734"></a> `00bff734` | `34 79 1e 12` | and w20,w9,#0xfffffffd | `FALL_THROUGH`
<a id="insn-00bff738"></a> `00bff738` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00bff73c"></a> `00bff73c` | `a5 67 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff740"></a> `00bff740` | `a0 73 00 91` | add x0,x29,#0x1c | `FALL_THROUGH`
<a id="insn-00bff744"></a> `00bff744` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bff748"></a> `00bff748` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bff74c"></a> `00bff74c` | `6d 6e 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bff750"></a> `00bff750` | `a8 73 40 39` | ldrb w8,[x29, #0x1c] | `FALL_THROUGH`
<a id="insn-00bff754"></a> `00bff754` | `c8 01 00 34` | cbz w8,0x00bff78c | `CONDITIONAL_JUMP`
<a id="insn-00bff758"></a> `00bff758` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff75c"></a> `00bff75c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff760"></a> `00bff760` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bff764"></a> `00bff764` | `00 15 40 f9` | ldr x0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bff768"></a> `00bff768` | `20 02 00 b4` | cbz x0,0x00bff7ac | `CONDITIONAL_JUMP`
<a id="insn-00bff76c"></a> `00bff76c` | `09 20 41 a9` | ldp x9,x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bff770"></a> `00bff770` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bff774"></a> `00bff774` | `00 01 00 54` | b.eq 0x00bff794 | `CONDITIONAL_JUMP`
<a id="insn-00bff778"></a> `00bff778` | `09 fd 5f 38` | ldrb w9,[x8, #-0x1]! | `FALL_THROUGH`
<a id="insn-00bff77c"></a> `00bff77c` | `3f 01 35 6b` | cmp w9,w21, UXTB  | `FALL_THROUGH`
<a id="insn-00bff780"></a> `00bff780` | `a1 00 00 54` | b.ne 0x00bff794 | `CONDITIONAL_JUMP`
<a id="insn-00bff784"></a> `00bff784` | `08 0c 00 f9` | str x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff788"></a> `00bff788` | `0a 00 00 14` | b 0x00bff7b0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff78c"></a> `00bff78c` | `94 02 1e 32` | orr w20,w20,#0x4 | `FALL_THROUGH`
<a id="insn-00bff790"></a> `00bff790` | `08 00 00 14` | b 0x00bff7b0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff794"></a> `00bff794` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff798"></a> `00bff798` | `08 2d 40 f9` | ldr x8,[x8, #0x58] | `FALL_THROUGH`
<a id="insn-00bff79c"></a> `00bff79c` | `a1 1e 00 12` | and w1,w21,#0xff | `FALL_THROUGH`
<a id="insn-00bff7a0"></a> `00bff7a0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bff7a4"></a> `00bff7a4` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bff7a8"></a> `00bff7a8` | `41 00 00 54` | b.ne 0x00bff7b0 | `CONDITIONAL_JUMP`
<a id="insn-00bff7ac"></a> `00bff7ac` | `94 02 00 32` | orr w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00bff7b0"></a> `00bff7b0` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff7b4"></a> `00bff7b4` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff7b8"></a> `00bff7b8` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00bff7bc"></a> `00bff7bc` | `08 20 40 b9` | ldr w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bff7c0"></a> `00bff7c0` | `01 01 14 2a` | orr w1,w8,w20 | `FALL_THROUGH`
<a id="insn-00bff7c4"></a> `00bff7c4` | `83 67 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff7c8"></a> `00bff7c8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bff7cc"></a> `00bff7cc` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff7d0"></a> `00bff7d0` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff7d4"></a> `00bff7d4` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bff7d8"></a> `00bff7d8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff7dc"></a> `00bff7dc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bff6fc`](#insn-00bff6fc) 範囲 `[['00bff6fc', '00bff757']]`
  - `CONDITIONAL_JUMP` [`00bff754`](#insn-00bff754) → [`00bff78c`](#insn-00bff78c)
  - `FALL_THROUGH` [`00bff754`](#insn-00bff754) → [`00bff758`](#insn-00bff758)
- ブロック [`00bff758`](#insn-00bff758) 範囲 `[['00bff758', '00bff76b']]`
  - `CONDITIONAL_JUMP` [`00bff768`](#insn-00bff768) → [`00bff7ac`](#insn-00bff7ac)
  - `FALL_THROUGH` [`00bff768`](#insn-00bff768) → [`00bff76c`](#insn-00bff76c)
- ブロック [`00bff76c`](#insn-00bff76c) 範囲 `[['00bff76c', '00bff777']]`
  - `CONDITIONAL_JUMP` [`00bff774`](#insn-00bff774) → [`00bff794`](#insn-00bff794)
  - `FALL_THROUGH` [`00bff774`](#insn-00bff774) → [`00bff778`](#insn-00bff778)
- ブロック [`00bff778`](#insn-00bff778) 範囲 `[['00bff778', '00bff783']]`
  - `CONDITIONAL_JUMP` [`00bff780`](#insn-00bff780) → [`00bff794`](#insn-00bff794)
  - `FALL_THROUGH` [`00bff780`](#insn-00bff780) → [`00bff784`](#insn-00bff784)
- ブロック [`00bff784`](#insn-00bff784) 範囲 `[['00bff784', '00bff78b']]`
  - `UNCONDITIONAL_JUMP` [`00bff788`](#insn-00bff788) → [`00bff7b0`](#insn-00bff7b0)
- ブロック [`00bff78c`](#insn-00bff78c) 範囲 `[['00bff78c', '00bff793']]`
  - `UNCONDITIONAL_JUMP` [`00bff790`](#insn-00bff790) → [`00bff7b0`](#insn-00bff7b0)
- ブロック [`00bff794`](#insn-00bff794) 範囲 `[['00bff794', '00bff7ab']]`
  - `CONDITIONAL_JUMP` [`00bff7a8`](#insn-00bff7a8) → [`00bff7b0`](#insn-00bff7b0)
  - `FALL_THROUGH` [`00bff7a8`](#insn-00bff7a8) → [`00bff7ac`](#insn-00bff7ac)
- ブロック [`00bff7ac`](#insn-00bff7ac) 範囲 `[['00bff7ac', '00bff7af']]`
  - `FALL_THROUGH` [`00bff7ac`](#insn-00bff7ac) → [`00bff7b0`](#insn-00bff7b0)
- ブロック [`00bff7b0`](#insn-00bff7b0) 範囲 `[['00bff7b0', '00bff7df']]`

## 命令位置別の参照

- [`00bff700`](#insn-00bff700) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff704`](#insn-00bff704) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff708`](#insn-00bff708) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff73c`](#insn-00bff73c) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bff74c`](#insn-00bff74c) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bff750`](#insn-00bff750) → `Stack[-0x14]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff754`](#insn-00bff754) → [`00bff78c`](#insn-00bff78c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff768`](#insn-00bff768) → [`00bff7ac`](#insn-00bff7ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff774`](#insn-00bff774) → [`00bff794`](#insn-00bff794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff780`](#insn-00bff780) → [`00bff794`](#insn-00bff794) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff788`](#insn-00bff788) → [`00bff7b0`](#insn-00bff7b0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff790`](#insn-00bff790) → [`00bff7b0`](#insn-00bff7b0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff7a8`](#insn-00bff7a8) → [`00bff7b0`](#insn-00bff7b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff7c4`](#insn-00bff7c4) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bff7cc`](#insn-00bff7cc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff7d0`](#insn-00bff7d0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff7d4`](#insn-00bff7d4) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bff700`](#insn-00bff700)

~~~json
{
  "source": "00bff700",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff704`](#insn-00bff704)

~~~json
{
  "source": "00bff704",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff708`](#insn-00bff708)

~~~json
{
  "source": "00bff708",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff73c`](#insn-00bff73c)

~~~json
{
  "source": "00bff73c",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff74c`](#insn-00bff74c)

~~~json
{
  "source": "00bff74c",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff750`](#insn-00bff750)

~~~json
{
  "source": "00bff750",
  "target": "Stack[-0x14]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff754`](#insn-00bff754)

~~~json
{
  "source": "00bff754",
  "target": "00bff78c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff768`](#insn-00bff768)

~~~json
{
  "source": "00bff768",
  "target": "00bff7ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff774`](#insn-00bff774)

~~~json
{
  "source": "00bff774",
  "target": "00bff794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff780`](#insn-00bff780)

~~~json
{
  "source": "00bff780",
  "target": "00bff794",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff788`](#insn-00bff788)

~~~json
{
  "source": "00bff788",
  "target": "00bff7b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff790`](#insn-00bff790)

~~~json
{
  "source": "00bff790",
  "target": "00bff7b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff7a8`](#insn-00bff7a8)

~~~json
{
  "source": "00bff7a8",
  "target": "00bff7b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff7c4`](#insn-00bff7c4)

~~~json
{
  "source": "00bff7c4",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff7cc`](#insn-00bff7cc)

~~~json
{
  "source": "00bff7cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff7d0`](#insn-00bff7d0)

~~~json
{
  "source": "00bff7d0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff7d4`](#insn-00bff7d4)

~~~json
{
  "source": "00bff7d4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
