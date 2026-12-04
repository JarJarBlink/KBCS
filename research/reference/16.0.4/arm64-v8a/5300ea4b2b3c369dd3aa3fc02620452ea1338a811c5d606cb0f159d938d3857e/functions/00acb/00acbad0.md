# 00acbad0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00acb84c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00acb/00acb84c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0033.md#compare-db96545752e79d6e298c870b8759594b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acbad0",
  "name": "FUN_00acbad0",
  "size": 88,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c42aedb59dadec318826a1012d63be30f17ed703a4d427c1a54a129b53fcf6d3",
  "source_text_sha256": "c42aedb59dadec318826a1012d63be30f17ed703a4d427c1a54a129b53fcf6d3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acbad0",
        "00acbb27"
      ]
    ],
    "bytes_sha256": "df051d9d9636ea0b5b6add1a7a1216e36ed8f1ac6189d311c5bd686f9daeb45c",
    "instruction_count": 22,
    "instruction_bytes": 88,
    "body_bytes": 88,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078a220](../0078a/0078a220.md)
- [00830cc8](../00830/00830cc8.md)
- [008cc9ac](../008cc/008cc9ac.md)
- [009003a8](../00900/009003a8.md)
- [00a3f8d4](../00a3f/00a3f8d4.md)
- [00ac1d84](../00ac1/00ac1d84.md)

## 呼び出し先

- [00852654](../00852/00852654.md)
- [008b8108](../008b8/008b8108.md)
- [008b8d34](../008b8/008b8d34.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 308 bytes

~~~c

void FUN_00acbad0(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  
  if ((*(int *)(param_1 + 4) != -1) && (*(char *)(param_1 + 0x14) == '\0')) {
    lVar1 = FUN_00852654();
    uVar2 = FUN_008b8d34(lVar1 + 0x2f38,*(undefined4 *)(param_1 + 4));
    FUN_008b8108(uVar2,0,0);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acbad0"></a> `00acbad0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00acbad4"></a> `00acbad4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acbad8"></a> `00acbad8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acbadc"></a> `00acbadc` | `08 04 40 b9` | ldr w8,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00acbae0"></a> `00acbae0` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acbae4"></a> `00acbae4` | `c0 01 00 54` | b.eq 0x00acbb1c | `CONDITIONAL_JUMP`
<a id="insn-00acbae8"></a> `00acbae8` | `08 50 40 39` | ldrb w8,[x0, #0x14] | `FALL_THROUGH`
<a id="insn-00acbaec"></a> `00acbaec` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acbaf0"></a> `00acbaf0` | `68 01 00 35` | cbnz w8,0x00acbb1c | `CONDITIONAL_JUMP`
<a id="insn-00acbaf4"></a> `00acbaf4` | `d8 1a f6 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00acbaf8"></a> `00acbaf8` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acbafc"></a> `00acbafc` | `08 e7 85 52` | mov w8,#0x2f38 | `FALL_THROUGH`
<a id="insn-00acbb00"></a> `00acbb00` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acbb04"></a> `00acbb04` | `8c b4 f7 97` | bl 0x008b8d34 | `UNCONDITIONAL_CALL`
<a id="insn-00acbb08"></a> `00acbb08` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acbb0c"></a> `00acbb0c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acbb10"></a> `00acbb10` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acbb14"></a> `00acbb14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acbb18"></a> `00acbb18` | `7c b1 f7 17` | b 0x008b8108 | `CALL_TERMINATOR`
<a id="insn-00acbb1c"></a> `00acbb1c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acbb20"></a> `00acbb20` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acbb24"></a> `00acbb24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acbad0`](#insn-00acbad0) 範囲 `[['00acbad0', '00acbae7']]`
  - `CONDITIONAL_JUMP` [`00acbae4`](#insn-00acbae4) → [`00acbb1c`](#insn-00acbb1c)
  - `FALL_THROUGH` [`00acbae4`](#insn-00acbae4) → [`00acbae8`](#insn-00acbae8)
- ブロック [`00acbae8`](#insn-00acbae8) 範囲 `[['00acbae8', '00acbaf3']]`
  - `CONDITIONAL_JUMP` [`00acbaf0`](#insn-00acbaf0) → [`00acbb1c`](#insn-00acbb1c)
  - `FALL_THROUGH` [`00acbaf0`](#insn-00acbaf0) → [`00acbaf4`](#insn-00acbaf4)
- ブロック [`00acbaf4`](#insn-00acbaf4) 範囲 `[['00acbaf4', '00acbb1b']]`
- ブロック [`00acbb1c`](#insn-00acbb1c) 範囲 `[['00acbb1c', '00acbb27']]`

## 命令位置別の参照

- [`00acbad0`](#insn-00acbad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbad4`](#insn-00acbad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbae4`](#insn-00acbae4) → [`00acbb1c`](#insn-00acbb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbaf0`](#insn-00acbaf0) → [`00acbb1c`](#insn-00acbb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbaf4`](#insn-00acbaf4) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00acbb04`](#insn-00acbb04) → [`008b8d34`](../008b8/008b8d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8d34` · 推定シンボル `None` · 推定型 `None`
- [`00acbb10`](#insn-00acbb10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbb14`](#insn-00acbb14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbb18`](#insn-00acbb18) → [`008b8108`](../008b8/008b8108.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b8108` · 推定シンボル `None` · 推定型 `None`
- [`00acbb1c`](#insn-00acbb1c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbb20`](#insn-00acbb20) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acbad0`](#insn-00acbad0)

~~~json
{
  "source": "00acbad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbad4`](#insn-00acbad4)

~~~json
{
  "source": "00acbad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbae4`](#insn-00acbae4)

~~~json
{
  "source": "00acbae4",
  "target": "00acbb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbaf0`](#insn-00acbaf0)

~~~json
{
  "source": "00acbaf0",
  "target": "00acbb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbaf4`](#insn-00acbaf4)

~~~json
{
  "source": "00acbaf4",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbb04`](#insn-00acbb04)

~~~json
{
  "source": "00acbb04",
  "target": "008b8d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbb10`](#insn-00acbb10)

~~~json
{
  "source": "00acbb10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbb14`](#insn-00acbb14)

~~~json
{
  "source": "00acbb14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbb18`](#insn-00acbb18)

~~~json
{
  "source": "00acbb18",
  "target": "008b8108",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbb1c`](#insn-00acbb1c)

~~~json
{
  "source": "00acbb1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbb20`](#insn-00acbb20)

~~~json
{
  "source": "00acbb20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
