# 00be2bec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00be2968`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2968.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-f4e35fa21c5359dafb1dcb2c087ad429)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2bec",
  "name": "_ZNK8firebase4auth4User18GetTokenLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "09855c49e7781eb5a0fddc5f8513d691f3cd2087921a607a3eb1c6c5d18e9461",
  "source_text_sha256": "09855c49e7781eb5a0fddc5f8513d691f3cd2087921a607a3eb1c6c5d18e9461",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2bec",
        "00be2c53"
      ]
    ],
    "bytes_sha256": "bab1e0da556c4b7fe7ac58993bddf678f18d3d85bc7fae2be59fef077f7e3918",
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

## 疑似コード / UTF-8 591 bytes

~~~c

void _ZNK8firebase4auth4User18GetTokenLastResultEv(long param_1,long param_2)

{
  long lVar1;
  long lVar2;
  
  lVar2 = *(long *)(param_2 + 0x98);
  lVar1 = lVar2 + 0x18;
  _ZN8firebase5Mutex7AcquireEv(lVar1);
  lVar2 = *(long *)(lVar2 + 0x60);
  _ZN8firebase5Mutex7ReleaseEv(lVar1);
                    /* try { // try from 00be2c24 to 00ce2c5b has its CatchHandler @ 00beb5c4 */
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x240);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2bec"></a> `00be2bec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00be2bf0"></a> `00be2bf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2bf4"></a> `00be2bf4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2bf8"></a> `00be2bf8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00be2bfc"></a> `00be2bfc` | `15 4c 40 f9` | ldr x21,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be2c00"></a> `00be2c00` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00be2c04"></a> `00be2c04` | `b4 62 00 91` | add x20,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00be2c08"></a> `00be2c08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2c0c"></a> `00be2c0c` | `49 e4 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00be2c10"></a> `00be2c10` | `b5 32 40 f9` | ldr x21,[x21, #0x60] | `FALL_THROUGH`
<a id="insn-00be2c14"></a> `00be2c14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2c18"></a> `00be2c18` | `4a e4 01 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00be2c1c"></a> `00be2c1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2c20"></a> `00be2c20` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00be2c24"></a> `00be2c24` | `df e4 01 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2c28"></a> `00be2c28` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00be2c2c"></a> `00be2c2c` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00be2c30"></a> `00be2c30` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2c34"></a> `00be2c34` | `43 e5 01 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00be2c38"></a> `00be2c38` | `a1 02 09 91` | add x1,x21,#0x240 | `FALL_THROUGH`
<a id="insn-00be2c3c"></a> `00be2c3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2c40"></a> `00be2c40` | `10 e5 01 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00be2c44"></a> `00be2c44` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2c48"></a> `00be2c48` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2c4c"></a> `00be2c4c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00be2c50"></a> `00be2c50` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2bec`](#insn-00be2bec) 範囲 `[['00be2bec', '00be2c23']]`
  - `FALL_THROUGH` [`00be2c20`](#insn-00be2c20) → [`00be2c24`](#insn-00be2c24)
- ブロック [`00be2c24`](#insn-00be2c24) 範囲 `[['00be2c24', '00be2c53']]`

## 命令位置別の参照

- [`00be2bec`](#insn-00be2bec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2bf0`](#insn-00be2bf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2bf4`](#insn-00be2bf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2c0c`](#insn-00be2c0c) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00be2c18`](#insn-00be2c18) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00be2c24`](#insn-00be2c24) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00be2c34`](#insn-00be2c34) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00be2c40`](#insn-00be2c40) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00be2c44`](#insn-00be2c44) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2c48`](#insn-00be2c48) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2bec`](#insn-00be2bec)

~~~json
{
  "source": "00be2bec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2bf0`](#insn-00be2bf0)

~~~json
{
  "source": "00be2bf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2bf4`](#insn-00be2bf4)

~~~json
{
  "source": "00be2bf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2c0c`](#insn-00be2c0c)

~~~json
{
  "source": "00be2c0c",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2c18`](#insn-00be2c18)

~~~json
{
  "source": "00be2c18",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2c24`](#insn-00be2c24)

~~~json
{
  "source": "00be2c24",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2c34`](#insn-00be2c34)

~~~json
{
  "source": "00be2c34",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2c40`](#insn-00be2c40)

~~~json
{
  "source": "00be2c40",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2c44`](#insn-00be2c44)

~~~json
{
  "source": "00be2c44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2c48`](#insn-00be2c48)

~~~json
{
  "source": "00be2c48",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
