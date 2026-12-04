# 00bf3fac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf3d28`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3d28.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0042.md#compare-5dc0377f06345219a39891e6b7509883)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf3fac",
  "name": "_ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE16find_last_not_ofEPKwmm",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c6df25a013c44e1d7de23cfa995b281a777b216676f67a1f2347213b3a329001",
  "source_text_sha256": "c6df25a013c44e1d7de23cfa995b281a777b216676f67a1f2347213b3a329001",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf3fac",
        "00bf403b"
      ]
    ],
    "bytes_sha256": "f658e6250e2d7004017c79fd34e58e6908ab3c113cb85b52c90a2d3649293ef8",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59780](../00c59/00c59780.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 733 bytes

~~~c

long _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE16find_last_not_ofEPKwmm
               (byte *param_1,wchar_t *param_2,ulong param_3,size_t param_4)

{
  ulong uVar1;
  byte *pbVar2;
  wchar_t *pwVar3;
  long lVar4;
  
  uVar1 = (ulong)(*param_1 >> 1);
  pbVar2 = param_1 + 4;
  if ((*param_1 & 1) != 0) {
    uVar1 = *(ulong *)(param_1 + 8);
    pbVar2 = *(byte **)(param_1 + 0x10);
  }
  if (param_3 < uVar1) {
    uVar1 = param_3 + 1;
  }
  lVar4 = uVar1 * 4;
  do {
    lVar4 = lVar4 + -4;
    if (lVar4 == -4) {
      return -1;
    }
  } while ((param_4 != 0) &&
          (pwVar3 = wmemchr(param_2,*(wchar_t *)(pbVar2 + lVar4),param_4), pwVar3 != (wchar_t *)0x0)
          );
  return lVar4 >> 2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf3fac"></a> `00bf3fac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf3fb0"></a> `00bf3fb0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bf3fb4"></a> `00bf3fb4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf3fb8"></a> `00bf3fb8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf3fbc"></a> `00bf3fbc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf3fc0"></a> `00bf3fc0` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bf3fc4"></a> `00bf3fc4` | `09 ac 40 a9` | ldp x9,x11,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bf3fc8"></a> `00bf3fc8` | `f3 03 03 aa` | mov x19,x3 | `FALL_THROUGH`
<a id="insn-00bf3fcc"></a> `00bf3fcc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bf3fd0"></a> `00bf3fd0` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf3fd4"></a> `00bf3fd4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf3fd8"></a> `00bf3fd8` | `08 10 00 91` | add x8,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00bf3fdc"></a> `00bf3fdc` | `15 01 8b 9a` | csel x21,x8,x11,eq | `FALL_THROUGH`
<a id="insn-00bf3fe0"></a> `00bf3fe0` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bf3fe4"></a> `00bf3fe4` | `3f 01 02 eb` | cmp x9,x2 | `FALL_THROUGH`
<a id="insn-00bf3fe8"></a> `00bf3fe8` | `28 95 82 9a` | csinc x8,x9,x2,ls | `FALL_THROUGH`
<a id="insn-00bf3fec"></a> `00bf3fec` | `08 f5 7e d3` | lsl x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf3ff0"></a> `00bf3ff0` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bf3ff4"></a> `00bf3ff4` | `1f 11 00 b1` | cmn x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bf3ff8"></a> `00bf3ff8` | `60 01 00 54` | b.eq 0x00bf4024 | `CONDITIONAL_JUMP`
<a id="insn-00bf3ffc"></a> `00bf3ffc` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00bf4000"></a> `00bf4000` | `f3 00 00 b4` | cbz x19,0x00bf401c | `CONDITIONAL_JUMP`
<a id="insn-00bf4004"></a> `00bf4004` | `a1 6a 76 b8` | ldr w1,[x21, x22, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bf4008"></a> `00bf4008` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf400c"></a> `00bf400c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bf4010"></a> `00bf4010` | `dc 95 01 94` | bl 0x00c59780 | `UNCONDITIONAL_CALL`
<a id="insn-00bf4014"></a> `00bf4014` | `c8 12 00 d1` | sub x8,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00bf4018"></a> `00bf4018` | `e0 fe ff b5` | cbnz x0,0x00bf3ff4 | `CONDITIONAL_JUMP`
<a id="insn-00bf401c"></a> `00bf401c` | `c0 fe 42 93` | asr x0,x22,#0x2 | `FALL_THROUGH`
<a id="insn-00bf4020"></a> `00bf4020` | `02 00 00 14` | b 0x00bf4028 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf4024"></a> `00bf4024` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00bf4028"></a> `00bf4028` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf402c"></a> `00bf402c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf4030"></a> `00bf4030` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bf4034"></a> `00bf4034` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf4038"></a> `00bf4038` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf3fac`](#insn-00bf3fac) 範囲 `[['00bf3fac', '00bf3ff3']]`
  - `FALL_THROUGH` [`00bf3ff0`](#insn-00bf3ff0) → [`00bf3ff4`](#insn-00bf3ff4)
- ブロック [`00bf3ff4`](#insn-00bf3ff4) 範囲 `[['00bf3ff4', '00bf3ffb']]`
  - `CONDITIONAL_JUMP` [`00bf3ff8`](#insn-00bf3ff8) → [`00bf4024`](#insn-00bf4024)
  - `FALL_THROUGH` [`00bf3ff8`](#insn-00bf3ff8) → [`00bf3ffc`](#insn-00bf3ffc)
- ブロック [`00bf3ffc`](#insn-00bf3ffc) 範囲 `[['00bf3ffc', '00bf4003']]`
  - `CONDITIONAL_JUMP` [`00bf4000`](#insn-00bf4000) → [`00bf401c`](#insn-00bf401c)
  - `FALL_THROUGH` [`00bf4000`](#insn-00bf4000) → [`00bf4004`](#insn-00bf4004)
- ブロック [`00bf4004`](#insn-00bf4004) 範囲 `[['00bf4004', '00bf401b']]`
  - `CONDITIONAL_JUMP` [`00bf4018`](#insn-00bf4018) → [`00bf3ff4`](#insn-00bf3ff4)
  - `FALL_THROUGH` [`00bf4018`](#insn-00bf4018) → [`00bf401c`](#insn-00bf401c)
- ブロック [`00bf401c`](#insn-00bf401c) 範囲 `[['00bf401c', '00bf4023']]`
  - `UNCONDITIONAL_JUMP` [`00bf4020`](#insn-00bf4020) → [`00bf4028`](#insn-00bf4028)
- ブロック [`00bf4024`](#insn-00bf4024) 範囲 `[['00bf4024', '00bf4027']]`
  - `FALL_THROUGH` [`00bf4024`](#insn-00bf4024) → [`00bf4028`](#insn-00bf4028)
- ブロック [`00bf4028`](#insn-00bf4028) 範囲 `[['00bf4028', '00bf403b']]`

## 命令位置別の参照

- [`00bf3fb0`](#insn-00bf3fb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf3fb4`](#insn-00bf3fb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf3fb8`](#insn-00bf3fb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf3ff8`](#insn-00bf3ff8) → [`00bf4024`](#insn-00bf4024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4000`](#insn-00bf4000) → [`00bf401c`](#insn-00bf401c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4010`](#insn-00bf4010) → [`00c59780`](../00c59/00c59780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59780` · 推定シンボル `None` · 推定型 `None`
- [`00bf4018`](#insn-00bf4018) → [`00bf3ff4`](#insn-00bf3ff4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4020`](#insn-00bf4020) → [`00bf4028`](#insn-00bf4028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4028`](#insn-00bf4028) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf402c`](#insn-00bf402c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4030`](#insn-00bf4030) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf3fb0`](#insn-00bf3fb0)

~~~json
{
  "source": "00bf3fb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf3fb4`](#insn-00bf3fb4)

~~~json
{
  "source": "00bf3fb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf3fb8`](#insn-00bf3fb8)

~~~json
{
  "source": "00bf3fb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf3ff8`](#insn-00bf3ff8)

~~~json
{
  "source": "00bf3ff8",
  "target": "00bf4024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4000`](#insn-00bf4000)

~~~json
{
  "source": "00bf4000",
  "target": "00bf401c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4010`](#insn-00bf4010)

~~~json
{
  "source": "00bf4010",
  "target": "00c59780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf4018`](#insn-00bf4018)

~~~json
{
  "source": "00bf4018",
  "target": "00bf3ff4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4020`](#insn-00bf4020)

~~~json
{
  "source": "00bf4020",
  "target": "00bf4028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4028`](#insn-00bf4028)

~~~json
{
  "source": "00bf4028",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf402c`](#insn-00bf402c)

~~~json
{
  "source": "00bf402c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4030`](#insn-00bf4030)

~~~json
{
  "source": "00bf4030",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
