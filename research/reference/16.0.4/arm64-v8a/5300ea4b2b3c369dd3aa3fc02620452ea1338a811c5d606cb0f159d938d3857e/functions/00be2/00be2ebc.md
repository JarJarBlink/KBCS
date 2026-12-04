# 00be2ebc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00be2c38`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2c38.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-df069fa3866cb0fd0d0a0ca389a94921)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2ebc",
  "name": "_ZNK8firebase4auth4User31SendEmailVerificationLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f77182595570f909f2d5a32b939e17460c548af86d7f942bf0961ffb276e99d",
  "source_text_sha256": "9f77182595570f909f2d5a32b939e17460c548af86d7f942bf0961ffb276e99d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2ebc",
        "00be2f23"
      ]
    ],
    "bytes_sha256": "4c0586000f6d5077564e92c9e4d5334095ec66e566db782df52cc5bacc2aa35b",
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

## 疑似コード / UTF-8 507 bytes

~~~c

void _ZNK8firebase4auth4User31SendEmailVerificationLastResultEv(long param_1,long param_2)

{
  long lVar1;
  long lVar2;
  
  lVar2 = *(long *)(param_2 + 0x98);
  lVar1 = lVar2 + 0x18;
  _ZN8firebase5Mutex7AcquireEv(lVar1);
  lVar2 = *(long *)(lVar2 + 0x60);
  _ZN8firebase5Mutex7ReleaseEv(lVar1);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x380);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2ebc"></a> `00be2ebc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00be2ec0"></a> `00be2ec0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2ec4"></a> `00be2ec4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2ec8"></a> `00be2ec8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00be2ecc"></a> `00be2ecc` | `15 4c 40 f9` | ldr x21,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be2ed0"></a> `00be2ed0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00be2ed4"></a> `00be2ed4` | `b4 62 00 91` | add x20,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00be2ed8"></a> `00be2ed8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2edc"></a> `00be2edc` | `95 e3 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00be2ee0"></a> `00be2ee0` | `b5 32 40 f9` | ldr x21,[x21, #0x60] | `FALL_THROUGH`
<a id="insn-00be2ee4"></a> `00be2ee4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2ee8"></a> `00be2ee8` | `96 e3 01 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00be2eec"></a> `00be2eec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2ef0"></a> `00be2ef0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00be2ef4"></a> `00be2ef4` | `2b e4 01 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2ef8"></a> `00be2ef8` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00be2efc"></a> `00be2efc` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00be2f00"></a> `00be2f00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2f04"></a> `00be2f04` | `8f e4 01 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00be2f08"></a> `00be2f08` | `a1 02 0e 91` | add x1,x21,#0x380 | `FALL_THROUGH`
<a id="insn-00be2f0c"></a> `00be2f0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2f10"></a> `00be2f10` | `5c e4 01 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00be2f14"></a> `00be2f14` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2f18"></a> `00be2f18` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2f1c"></a> `00be2f1c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00be2f20"></a> `00be2f20` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2ebc`](#insn-00be2ebc) 範囲 `[['00be2ebc', '00be2f23']]`

## 命令位置別の参照

- [`00be2ebc`](#insn-00be2ebc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2ec0`](#insn-00be2ec0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2ec4`](#insn-00be2ec4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2edc`](#insn-00be2edc) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00be2ee8`](#insn-00be2ee8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00be2ef4`](#insn-00be2ef4) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00be2f04`](#insn-00be2f04) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00be2f10`](#insn-00be2f10) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00be2f14`](#insn-00be2f14) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2f18`](#insn-00be2f18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2ebc`](#insn-00be2ebc)

~~~json
{
  "source": "00be2ebc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2ec0`](#insn-00be2ec0)

~~~json
{
  "source": "00be2ec0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2ec4`](#insn-00be2ec4)

~~~json
{
  "source": "00be2ec4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2edc`](#insn-00be2edc)

~~~json
{
  "source": "00be2edc",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2ee8`](#insn-00be2ee8)

~~~json
{
  "source": "00be2ee8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2ef4`](#insn-00be2ef4)

~~~json
{
  "source": "00be2ef4",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2f04`](#insn-00be2f04)

~~~json
{
  "source": "00be2f04",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2f10`](#insn-00be2f10)

~~~json
{
  "source": "00be2f10",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2f14`](#insn-00be2f14)

~~~json
{
  "source": "00be2f14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2f18`](#insn-00be2f18)

~~~json
{
  "source": "00be2f18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
