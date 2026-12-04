# 00bc5bec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc5968`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5968.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-4c7259fab17c61c62d795be787379c31)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc5bec",
  "name": "_ZN8firebase8internal18ReferenceCountLockINS0_14ReferenceCountEED2Ev",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7e8d44681e73d245d2d1e287db4c8b784d97fd5a9f1dbba0a998509e1eaded07",
  "source_text_sha256": "7e8d44681e73d245d2d1e287db4c8b784d97fd5a9f1dbba0a998509e1eaded07",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc5bec",
        "00bc5c3f"
      ]
    ],
    "bytes_sha256": "a93de4d40ddaef24f5d5c4f4c5c65ef00902a2904cabe94e24f53f087987b400",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ec60](../00c5e/00c5ec60.md)

## 呼び出し先

- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 344 bytes

~~~c

void _ZN8firebase8internal18ReferenceCountLockINS0_14ReferenceCountEED2Ev(undefined8 *param_1)

{
  int *piVar1;
  
  piVar1 = (int *)*param_1;
  _ZN8firebase5Mutex7AcquireEv(piVar1 + 1);
  if (*piVar1 != 0) {
    *piVar1 = *piVar1 + -1;
  }
  _ZN8firebase5Mutex7ReleaseEv(piVar1 + 1);
  _ZN8firebase5Mutex7ReleaseEv(param_1[1]);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc5bec"></a> `00bc5bec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bc5bf0"></a> `00bc5bf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc5bf4"></a> `00bc5bf4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc5bf8"></a> `00bc5bf8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bc5bfc"></a> `00bc5bfc` | `15 00 40 f9` | ldr x21,[x0] | `FALL_THROUGH`
<a id="insn-00bc5c00"></a> `00bc5c00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bc5c04"></a> `00bc5c04` | `b4 12 00 91` | add x20,x21,#0x4 | `FALL_THROUGH`
<a id="insn-00bc5c08"></a> `00bc5c08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc5c0c"></a> `00bc5c0c` | `49 58 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bc5c10"></a> `00bc5c10` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00bc5c14"></a> `00bc5c14` | `68 00 00 34` | cbz w8,0x00bc5c20 | `CONDITIONAL_JUMP`
<a id="insn-00bc5c18"></a> `00bc5c18` | `08 05 00 51` | sub w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bc5c1c"></a> `00bc5c1c` | `a8 02 00 b9` | str w8,[x21] | `FALL_THROUGH`
<a id="insn-00bc5c20"></a> `00bc5c20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc5c24"></a> `00bc5c24` | `47 58 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bc5c28"></a> `00bc5c28` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bc5c2c"></a> `00bc5c2c` | `45 58 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bc5c30"></a> `00bc5c30` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc5c34"></a> `00bc5c34` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc5c38"></a> `00bc5c38` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bc5c3c"></a> `00bc5c3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc5bec`](#insn-00bc5bec) 範囲 `[['00bc5bec', '00bc5c17']]`
  - `CONDITIONAL_JUMP` [`00bc5c14`](#insn-00bc5c14) → [`00bc5c20`](#insn-00bc5c20)
  - `FALL_THROUGH` [`00bc5c14`](#insn-00bc5c14) → [`00bc5c18`](#insn-00bc5c18)
- ブロック [`00bc5c18`](#insn-00bc5c18) 範囲 `[['00bc5c18', '00bc5c1f']]`
  - `FALL_THROUGH` [`00bc5c1c`](#insn-00bc5c1c) → [`00bc5c20`](#insn-00bc5c20)
- ブロック [`00bc5c20`](#insn-00bc5c20) 範囲 `[['00bc5c20', '00bc5c3f']]`

## 命令位置別の参照

- [`00bc5bec`](#insn-00bc5bec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc5bf0`](#insn-00bc5bf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc5bf4`](#insn-00bc5bf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c0c`](#insn-00bc5c0c) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c14`](#insn-00bc5c14) → [`00bc5c20`](#insn-00bc5c20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c24`](#insn-00bc5c24) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c2c`](#insn-00bc5c2c) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c30`](#insn-00bc5c30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc5c34`](#insn-00bc5c34) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc5bec`](#insn-00bc5bec)

~~~json
{
  "source": "00bc5bec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc5bf0`](#insn-00bc5bf0)

~~~json
{
  "source": "00bc5bf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc5bf4`](#insn-00bc5bf4)

~~~json
{
  "source": "00bc5bf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc5c0c`](#insn-00bc5c0c)

~~~json
{
  "source": "00bc5c0c",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc5c14`](#insn-00bc5c14)

~~~json
{
  "source": "00bc5c14",
  "target": "00bc5c20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc5c24`](#insn-00bc5c24)

~~~json
{
  "source": "00bc5c24",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc5c2c`](#insn-00bc5c2c)

~~~json
{
  "source": "00bc5c2c",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc5c30`](#insn-00bc5c30)

~~~json
{
  "source": "00bc5c30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc5c34`](#insn-00bc5c34)

~~~json
{
  "source": "00bc5c34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
