# 00be2fdc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00be2d58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2d58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-319300447a9fcbd8c8aa2b752dccb518)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2fdc",
  "name": "_ZNK8firebase4auth4User16UnlinkLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "38c12f34b55d55b2007c14d77acc24ef708299c0b8fe78c9bcada5f2df206821",
  "source_text_sha256": "38c12f34b55d55b2007c14d77acc24ef708299c0b8fe78c9bcada5f2df206821",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2fdc",
        "00be3043"
      ]
    ],
    "bytes_sha256": "779bc2eb1b9c8f8fd8edfe33802c940a5497cdabc44c4df355628bc49109473c",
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

## 疑似コード / UTF-8 492 bytes

~~~c

void _ZNK8firebase4auth4User16UnlinkLastResultEv(long param_1,long param_2)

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
  _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x540);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2fdc"></a> `00be2fdc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00be2fe0"></a> `00be2fe0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2fe4"></a> `00be2fe4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2fe8"></a> `00be2fe8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00be2fec"></a> `00be2fec` | `15 4c 40 f9` | ldr x21,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be2ff0"></a> `00be2ff0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00be2ff4"></a> `00be2ff4` | `b4 62 00 91` | add x20,x21,#0x18 | `FALL_THROUGH`
<a id="insn-00be2ff8"></a> `00be2ff8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be2ffc"></a> `00be2ffc` | `4d e3 01 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00be3000"></a> `00be3000` | `b5 32 40 f9` | ldr x21,[x21, #0x60] | `FALL_THROUGH`
<a id="insn-00be3004"></a> `00be3004` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be3008"></a> `00be3008` | `4e e3 01 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00be300c"></a> `00be300c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be3010"></a> `00be3010` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00be3014"></a> `00be3014` | `e3 e3 01 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00be3018"></a> `00be3018` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00be301c"></a> `00be301c` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00be3020"></a> `00be3020` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be3024"></a> `00be3024` | `47 e4 01 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00be3028"></a> `00be3028` | `a1 02 15 91` | add x1,x21,#0x540 | `FALL_THROUGH`
<a id="insn-00be302c"></a> `00be302c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be3030"></a> `00be3030` | `14 e4 01 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00be3034"></a> `00be3034` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be3038"></a> `00be3038` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be303c"></a> `00be303c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00be3040"></a> `00be3040` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2fdc`](#insn-00be2fdc) 範囲 `[['00be2fdc', '00be3043']]`

## 命令位置別の参照

- [`00be2fdc`](#insn-00be2fdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2fe0`](#insn-00be2fe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2fe4`](#insn-00be2fe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2ffc`](#insn-00be2ffc) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00be3008`](#insn-00be3008) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00be3014`](#insn-00be3014) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00be3024`](#insn-00be3024) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00be3030`](#insn-00be3030) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00be3034`](#insn-00be3034) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be3038`](#insn-00be3038) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2fdc`](#insn-00be2fdc)

~~~json
{
  "source": "00be2fdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2fe0`](#insn-00be2fe0)

~~~json
{
  "source": "00be2fe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2fe4`](#insn-00be2fe4)

~~~json
{
  "source": "00be2fe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2ffc`](#insn-00be2ffc)

~~~json
{
  "source": "00be2ffc",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be3008`](#insn-00be3008)

~~~json
{
  "source": "00be3008",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be3014`](#insn-00be3014)

~~~json
{
  "source": "00be3014",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be3024`](#insn-00be3024)

~~~json
{
  "source": "00be3024",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be3030`](#insn-00be3030)

~~~json
{
  "source": "00be3030",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be3034`](#insn-00be3034)

~~~json
{
  "source": "00be3034",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be3038`](#insn-00be3038)

~~~json
{
  "source": "00be3038",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
