# 00c2cffc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c2cd78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cd78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0046.md#compare-7c9ea78e2e8af986cad18d35f5239e9c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2cffc",
  "name": "_ZNKSt6__ndk120__codecvt_utf8_utf16IDiE5do_inER9mbstate_tPKcS5_RS5_PDiS7_RS7_",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "62c99b20c454f011fbb9c2311fd6edecb3ec8367a00a9acf42b28f5f8eeab19e",
  "source_text_sha256": "62c99b20c454f011fbb9c2311fd6edecb3ec8367a00a9acf42b28f5f8eeab19e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2cffc",
        "00c2d06b"
      ]
    ],
    "bytes_sha256": "1d1458aad514a5207ea53eb1e36805535b4733d3fa210ffe609fdca3a59e0ba8",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c2cb58](../00c2c/00c2cb58.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 573 bytes

~~~c

void _ZNKSt6__ndk120__codecvt_utf8_utf16IDiE5do_inER9mbstate_tPKcS5_RS5_PDiS7_RS7_
               (long param_1,undefined8 param_2,undefined8 param_3,undefined8 param_4,
               undefined8 *param_5,undefined8 param_6,undefined8 param_7,undefined8 *param_8)

{
  undefined8 local_30;
  undefined8 uStack_28;
  
  local_30 = param_6;
  uStack_28 = param_3;
  FUN_00c2cb58(param_3,param_4,&uStack_28,param_6,param_7,&local_30,*(undefined8 *)(param_1 + 0x10),
               *(undefined4 *)(param_1 + 0x18));
  *param_5 = uStack_28;
  *param_8 = local_30;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2cffc"></a> `00c2cffc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c2d000"></a> `00c2d000` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c2d004"></a> `00c2d004` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2d008"></a> `00c2d008` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c2d00c"></a> `00c2d00c` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c2d010"></a> `00c2d010` | `f3 03 07 aa` | mov x19,x7 | `FALL_THROUGH`
<a id="insn-00c2d014"></a> `00c2d014` | `ea 03 06 aa` | mov x10,x6 | `FALL_THROUGH`
<a id="insn-00c2d018"></a> `00c2d018` | `e8 03 05 aa` | mov x8,x5 | `FALL_THROUGH`
<a id="insn-00c2d01c"></a> `00c2d01c` | `e9 03 02 aa` | mov x9,x2 | `FALL_THROUGH`
<a id="insn-00c2d020"></a> `00c2d020` | `06 08 40 f9` | ldr x6,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00c2d024"></a> `00c2d024` | `07 18 40 b9` | ldr w7,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00c2d028"></a> `00c2d028` | `f4 03 04 aa` | mov x20,x4 | `FALL_THROUGH`
<a id="insn-00c2d02c"></a> `00c2d02c` | `e1 03 03 aa` | mov x1,x3 | `FALL_THROUGH`
<a id="insn-00c2d030"></a> `00c2d030` | `e5 0b 00 a9` | stp x5,x2,[sp] | `FALL_THROUGH`
<a id="insn-00c2d034"></a> `00c2d034` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00c2d038"></a> `00c2d038` | `e5 03 00 91` | mov x5,sp | `FALL_THROUGH`
<a id="insn-00c2d03c"></a> `00c2d03c` | `e0 03 09 aa` | mov x0,x9 | `FALL_THROUGH`
<a id="insn-00c2d040"></a> `00c2d040` | `e3 03 08 aa` | mov x3,x8 | `FALL_THROUGH`
<a id="insn-00c2d044"></a> `00c2d044` | `e4 03 0a aa` | mov x4,x10 | `FALL_THROUGH`
<a id="insn-00c2d048"></a> `00c2d048` | `c4 fe ff 97` | bl 0x00c2cb58 | `UNCONDITIONAL_CALL`
<a id="insn-00c2d04c"></a> `00c2d04c` | `e9 23 40 a9` | ldp x9,x8,[sp] | `FALL_THROUGH`
<a id="insn-00c2d050"></a> `00c2d050` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00c2d054"></a> `00c2d054` | `69 02 00 f9` | str x9,[x19] | `FALL_THROUGH`
<a id="insn-00c2d058"></a> `00c2d058` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c2d05c"></a> `00c2d05c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2d060"></a> `00c2d060` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c2d064"></a> `00c2d064` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c2d068"></a> `00c2d068` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2cffc`](#insn-00c2cffc) 範囲 `[['00c2cffc', '00c2d06b']]`

## 命令位置別の参照

- [`00c2d004`](#insn-00c2d004) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2d008`](#insn-00c2d008) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2d030`](#insn-00c2d030) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2d048`](#insn-00c2d048) → [`00c2cb58`](00c2cb58.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c2cb58` · 推定シンボル `None` · 推定型 `None`
- [`00c2d04c`](#insn-00c2d04c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2d058`](#insn-00c2d058) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2d05c`](#insn-00c2d05c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2d004`](#insn-00c2d004)

~~~json
{
  "source": "00c2d004",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2d008`](#insn-00c2d008)

~~~json
{
  "source": "00c2d008",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2d030`](#insn-00c2d030)

~~~json
{
  "source": "00c2d030",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2d048`](#insn-00c2d048)

~~~json
{
  "source": "00c2d048",
  "target": "00c2cb58",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2d04c`](#insn-00c2d04c)

~~~json
{
  "source": "00c2d04c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2d058`](#insn-00c2d058)

~~~json
{
  "source": "00c2d058",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2d05c`](#insn-00c2d05c)

~~~json
{
  "source": "00c2d05c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
