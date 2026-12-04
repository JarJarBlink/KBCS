# 00afea0c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00afe788`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00afe/00afe788.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0035.md#compare-3d4b44d1eddf8eb0a7c951a358415f09)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afea0c",
  "name": "FUN_00afea0c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d8b1280cc6131c5c5a3a6c6026a2ec36af7d0a04b813e0d251912016f34723a2",
  "source_text_sha256": "d8b1280cc6131c5c5a3a6c6026a2ec36af7d0a04b813e0d251912016f34723a2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afea0c",
        "00afea7b"
      ]
    ],
    "bytes_sha256": "fe965782cd23f6b94ab05a3cfe99b5d5eb3bf3aac1e5a1c31624099f93b6704a",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fbd3c](../005fb/005fbd3c.md)
- [00700f0c](../00700/00700f0c.md)
- [0070ee70](../0070e/0070ee70.md)
- [00a5069c](../00a50/00a5069c.md)

## 呼び出し先

- [005e7820](../005e7/005e7820.md)
- [00852654](../00852/00852654.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 348 bytes

~~~c

void FUN_00afea0c(int param_1,int param_2,uint param_3)

{
  long lVar1;
  ulong uVar2;
  
  lVar1 = FUN_00852654();
  uVar2 = FUN_005e7820(lVar1 + (long)param_1 * 0x1f0 + 0x2768);
  if ((uVar2 & 1) == 0) {
    lVar1 = FUN_00852654();
    *(uint *)(lVar1 + (long)param_1 * 0xc804 + (long)param_2 * 0x3ec + 0x84a74) = param_3 & 1;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afea0c"></a> `00afea0c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afea10"></a> `00afea10` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afea14"></a> `00afea14` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afea18"></a> `00afea18` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afea1c"></a> `00afea1c` | `f4 03 02 2a` | mov w20,w2 | `FALL_THROUGH`
<a id="insn-00afea20"></a> `00afea20` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afea24"></a> `00afea24` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afea28"></a> `00afea28` | `0b 4f f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afea2c"></a> `00afea2c` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afea30"></a> `00afea30` | `09 ed 84 52` | mov w9,#0x2768 | `FALL_THROUGH`
<a id="insn-00afea34"></a> `00afea34` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afea38"></a> `00afea38` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afea3c"></a> `00afea3c` | `79 a3 eb 97` | bl 0x005e7820 | `UNCONDITIONAL_CALL`
<a id="insn-00afea40"></a> `00afea40` | `60 01 00 37` | tbnz w0,#0x0,0x00afea6c | `CONDITIONAL_JUMP`
<a id="insn-00afea44"></a> `00afea44` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afea48"></a> `00afea48` | `94 02 00 12` | and w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00afea4c"></a> `00afea4c` | `02 4f f5 97` | bl 0x00852654 | `UNCONDITIONAL_CALL`
<a id="insn-00afea50"></a> `00afea50` | `88 00 99 52` | mov w8,#0xc804 | `FALL_THROUGH`
<a id="insn-00afea54"></a> `00afea54` | `89 7d 80 52` | mov w9,#0x3ec | `FALL_THROUGH`
<a id="insn-00afea58"></a> `00afea58` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afea5c"></a> `00afea5c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00afea60"></a> `00afea60` | `89 4e 89 52` | mov w9,#0x4a74 | `FALL_THROUGH`
<a id="insn-00afea64"></a> `00afea64` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afea68"></a> `00afea68` | `14 69 29 b8` | str w20,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afea6c"></a> `00afea6c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afea70"></a> `00afea70` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afea74"></a> `00afea74` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afea78"></a> `00afea78` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afea0c`](#insn-00afea0c) 範囲 `[['00afea0c', '00afea43']]`
  - `CONDITIONAL_JUMP` [`00afea40`](#insn-00afea40) → [`00afea6c`](#insn-00afea6c)
  - `FALL_THROUGH` [`00afea40`](#insn-00afea40) → [`00afea44`](#insn-00afea44)
- ブロック [`00afea44`](#insn-00afea44) 範囲 `[['00afea44', '00afea6b']]`
  - `FALL_THROUGH` [`00afea68`](#insn-00afea68) → [`00afea6c`](#insn-00afea6c)
- ブロック [`00afea6c`](#insn-00afea6c) 範囲 `[['00afea6c', '00afea7b']]`

## 命令位置別の参照

- [`00afea0c`](#insn-00afea0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea10`](#insn-00afea10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea14`](#insn-00afea14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea28`](#insn-00afea28) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afea3c`](#insn-00afea3c) → [`005e7820`](../005e7/005e7820.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e7820` · 推定シンボル `None` · 推定型 `None`
- [`00afea40`](#insn-00afea40) → [`00afea6c`](#insn-00afea6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea4c`](#insn-00afea4c) → [`00852654`](../00852/00852654.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00852654` · 推定シンボル `None` · 推定型 `None`
- [`00afea6c`](#insn-00afea6c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea70`](#insn-00afea70) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afea74`](#insn-00afea74) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afea0c`](#insn-00afea0c)

~~~json
{
  "source": "00afea0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea10`](#insn-00afea10)

~~~json
{
  "source": "00afea10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea14`](#insn-00afea14)

~~~json
{
  "source": "00afea14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea28`](#insn-00afea28)

~~~json
{
  "source": "00afea28",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afea3c`](#insn-00afea3c)

~~~json
{
  "source": "00afea3c",
  "target": "005e7820",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afea40`](#insn-00afea40)

~~~json
{
  "source": "00afea40",
  "target": "00afea6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea4c`](#insn-00afea4c)

~~~json
{
  "source": "00afea4c",
  "target": "00852654",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afea6c`](#insn-00afea6c)

~~~json
{
  "source": "00afea6c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea70`](#insn-00afea70)

~~~json
{
  "source": "00afea70",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afea74`](#insn-00afea74)

~~~json
{
  "source": "00afea74",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
