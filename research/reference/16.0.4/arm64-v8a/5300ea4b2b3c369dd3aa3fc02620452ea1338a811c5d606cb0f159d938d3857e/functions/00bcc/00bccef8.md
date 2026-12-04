# 00bccef8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bccc74`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccc74.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-675d54e5623fe611a5559467ce0cd199)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bccef8",
  "name": "_ZNK8firebase4auth4Auth27SignInAnonymouslyLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7ce442e7b3bd4b8dd41e286289889edb3b84c5ce93ee128665fd40230f70973b",
  "source_text_sha256": "7ce442e7b3bd4b8dd41e286289889edb3b84c5ce93ee128665fd40230f70973b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bccef8",
        "00bccf5f"
      ]
    ],
    "bytes_sha256": "f7d7ad197d435615e1e4c8cc23e91ce00a00e99dda1f13b4dbde913bb3095247",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bfa0](../00c5b/00c5bfa0.md)
- [00c5c080](../00c5c/00c5c080.md)
- [00c5c140](../00c5c/00c5c140.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 839 bytes

~~~c

void _ZNK8firebase4auth4Auth27SignInAnonymouslyLastResultEv(long param_1,long *param_2)

{
  long lVar1;
  long lVar2;
  
  lVar2 = *param_2;
  lVar1 = lVar2 + 0x18;
                    /* catch() { ... } // from try @ 00bcceb0 with catch @ 00bccf14 */
  _ZN8firebase5Mutex7AcquireEv(lVar1);
  lVar2 = *(long *)(lVar2 + 0x60);
  _ZN8firebase5Mutex7ReleaseEv(lVar1);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
                    /* try { // try from 00bccf3c to 00cccfa7 has its CatchHandler @ 00bccf3c
                       catch() { ... } // from try @ 00bccf3c with catch @ 00bccf3c
                       catch() { ... } // from try @ 00bccfb4 with catch @ 00bccf3c */
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x100);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bccef8"></a> `00bccef8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bccefc"></a> `00bccefc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccf00"></a> `00bccf00` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccf04"></a> `00bccf04` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bccf08"></a> `00bccf08` | `15 00 40 f9` | ldr x21,[x0] | `FALL_THROUGH`
<a id="insn-00bccf0c"></a> `00bccf0c` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bccf10"></a> `00bccf10` | `b4 62 00 91` | add x20,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00bccf14"></a> `00bccf14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccf18"></a> `00bccf18` | `86 3b 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf1c"></a> `00bccf1c` | `b5 32 40 f9` | ldr x21,[x21, #0x60] | `FALL_THROUGH`
<a id="insn-00bccf20"></a> `00bccf20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccf24"></a> `00bccf24` | `87 3b 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf28"></a> `00bccf28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccf2c"></a> `00bccf2c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bccf30"></a> `00bccf30` | `1c 3c 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf34"></a> `00bccf34` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bccf38"></a> `00bccf38` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bccf3c"></a> `00bccf3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bccf40"></a> `00bccf40` | `80 3c 02 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf44"></a> `00bccf44` | `a1 02 04 91` | add x1,x21,#0x100 | `FALL_THROUGH`
<a id="insn-00bccf48"></a> `00bccf48` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccf4c"></a> `00bccf4c` | `4d 3c 02 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00bccf50"></a> `00bccf50` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccf54"></a> `00bccf54` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccf58"></a> `00bccf58` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bccf5c"></a> `00bccf5c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bccef8`](#insn-00bccef8) 範囲 `[['00bccef8', '00bccf13']]`
  - `FALL_THROUGH` [`00bccf10`](#insn-00bccf10) → [`00bccf14`](#insn-00bccf14)
- ブロック [`00bccf14`](#insn-00bccf14) 範囲 `[['00bccf14', '00bccf3b']]`
  - `FALL_THROUGH` [`00bccf38`](#insn-00bccf38) → [`00bccf3c`](#insn-00bccf3c)
- ブロック [`00bccf3c`](#insn-00bccf3c) 範囲 `[['00bccf3c', '00bccf5f']]`

## 命令位置別の参照

- [`00bccef8`](#insn-00bccef8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccefc`](#insn-00bccefc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf00`](#insn-00bccf00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf18`](#insn-00bccf18) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bccf24`](#insn-00bccf24) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bccf30`](#insn-00bccf30) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bccf40`](#insn-00bccf40) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00bccf4c`](#insn-00bccf4c) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00bccf50`](#insn-00bccf50) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccf54`](#insn-00bccf54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bccef8`](#insn-00bccef8)

~~~json
{
  "source": "00bccef8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccefc`](#insn-00bccefc)

~~~json
{
  "source": "00bccefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf00`](#insn-00bccf00)

~~~json
{
  "source": "00bccf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf18`](#insn-00bccf18)

~~~json
{
  "source": "00bccf18",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf24`](#insn-00bccf24)

~~~json
{
  "source": "00bccf24",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf30`](#insn-00bccf30)

~~~json
{
  "source": "00bccf30",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf40`](#insn-00bccf40)

~~~json
{
  "source": "00bccf40",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf4c`](#insn-00bccf4c)

~~~json
{
  "source": "00bccf4c",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccf50`](#insn-00bccf50)

~~~json
{
  "source": "00bccf50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccf54`](#insn-00bccf54)

~~~json
{
  "source": "00bccf54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
