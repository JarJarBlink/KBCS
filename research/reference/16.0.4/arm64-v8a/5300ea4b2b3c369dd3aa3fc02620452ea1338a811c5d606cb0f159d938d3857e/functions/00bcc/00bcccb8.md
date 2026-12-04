# 00bcccb8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcca34`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca34.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-626d09da2ba5347074762de2eb0a9de8)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcccb8",
  "name": "_ZNK8firebase4auth4Auth32FetchProvidersForEmailLastResultEv",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3d804ffa27344e2014c2b2b0822c69e6807f2722d71ae2eb184f7785246b5b7c",
  "source_text_sha256": "3d804ffa27344e2014c2b2b0822c69e6807f2722d71ae2eb184f7785246b5b7c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcccb8",
        "00bccd1f"
      ]
    ],
    "bytes_sha256": "c0dd03e3d594000367b925759b7239eef64f41f8d8ece74ba19294251a750911",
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

## 疑似コード / UTF-8 510 bytes

~~~c

void _ZNK8firebase4auth4Auth32FetchProvidersForEmailLastResultEv(long param_1,long *param_2)

{
  long lVar1;
  long lVar2;
  undefined8 uVar3;
  
  lVar2 = *param_2;
  lVar1 = lVar2 + 0x18;
  _ZN8firebase5Mutex7AcquireEv(lVar1);
  uVar3 = *(undefined8 *)(lVar2 + 0x60);
  _ZN8firebase5Mutex7ReleaseEv(lVar1);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = 0;
  _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
  _ZN8firebase10FutureBaseaSERKS0_(param_1,uVar3);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcccb8"></a> `00bcccb8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcccbc"></a> `00bcccbc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcccc0"></a> `00bcccc0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcccc4"></a> `00bcccc4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcccc8"></a> `00bcccc8` | `14 00 40 f9` | ldr x20,[x0] | `FALL_THROUGH`
<a id="insn-00bccccc"></a> `00bccccc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcccd0"></a> `00bcccd0` | `95 62 00 91` | add x21,x20,#0x18 | `FALL_THROUGH`
<a id="insn-00bcccd4"></a> `00bcccd4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcccd8"></a> `00bcccd8` | `16 3c 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bcccdc"></a> `00bcccdc` | `94 32 40 f9` | ldr x20,[x20, #0x60] | `FALL_THROUGH`
<a id="insn-00bccce0"></a> `00bccce0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccce4"></a> `00bccce4` | `17 3c 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bccce8"></a> `00bccce8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcccec"></a> `00bcccec` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcccf0"></a> `00bcccf0` | `ac 3c 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcccf4"></a> `00bcccf4` | `75 c2 00 91` | add x21,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bcccf8"></a> `00bcccf8` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcccfc"></a> `00bcccfc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd00"></a> `00bccd00` | `10 3d 02 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00bccd04"></a> `00bccd04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bccd08"></a> `00bccd08` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bccd0c"></a> `00bccd0c` | `dd 3c 02 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00bccd10"></a> `00bccd10` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bccd14"></a> `00bccd14` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bccd18"></a> `00bccd18` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bccd1c"></a> `00bccd1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcccb8`](#insn-00bcccb8) 範囲 `[['00bcccb8', '00bccd1f']]`

## 命令位置別の参照

- [`00bcccb8`](#insn-00bcccb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccbc`](#insn-00bcccbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccc0`](#insn-00bcccc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccd8`](#insn-00bcccd8) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bccce4`](#insn-00bccce4) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bcccf0`](#insn-00bcccf0) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bccd00`](#insn-00bccd00) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00bccd0c`](#insn-00bccd0c) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00bccd10`](#insn-00bccd10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccd14`](#insn-00bccd14) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcccb8`](#insn-00bcccb8)

~~~json
{
  "source": "00bcccb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccbc`](#insn-00bcccbc)

~~~json
{
  "source": "00bcccbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccc0`](#insn-00bcccc0)

~~~json
{
  "source": "00bcccc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccd8`](#insn-00bcccd8)

~~~json
{
  "source": "00bcccd8",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccce4`](#insn-00bccce4)

~~~json
{
  "source": "00bccce4",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcccf0`](#insn-00bcccf0)

~~~json
{
  "source": "00bcccf0",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd00`](#insn-00bccd00)

~~~json
{
  "source": "00bccd00",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd0c`](#insn-00bccd0c)

~~~json
{
  "source": "00bccd0c",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd10`](#insn-00bccd10)

~~~json
{
  "source": "00bccd10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccd14`](#insn-00bccd14)

~~~json
{
  "source": "00bccd14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
