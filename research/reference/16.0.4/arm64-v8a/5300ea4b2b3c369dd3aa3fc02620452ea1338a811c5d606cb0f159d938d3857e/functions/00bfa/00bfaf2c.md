# 00bfaf2c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfaca8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaca8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-050b449e4f1fa08c8eb961115ee9cd9c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaf2c",
  "name": "_ZNSt6__ndk16futureIvE3getEv",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "da201920db26e596b1e81202592c8f117b4adb5c1fc4c8d71782cda40aecee45",
  "source_text_sha256": "da201920db26e596b1e81202592c8f117b4adb5c1fc4c8d71782cda40aecee45",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaf2c",
        "00bfaf87"
      ]
    ],
    "bytes_sha256": "bba1fc5ee1c4bcf4571a2cfc0f30d392ff40a74f4ac52a137bc569f7a816689c",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c55020](../00c55/00c55020.md)
- [00c5f590](../00c5f/00c5f590.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 494 bytes

~~~c

void _ZNSt6__ndk16futureIvE3getEv(undefined8 *param_1)

{
  long lVar1;
  long *plVar2;
  
  plVar2 = (long *)*param_1;
  *param_1 = 0;
  _ZNSt6__ndk117__assoc_sub_state4copyEv(plVar2);
  lVar1 = FUN_00c55020(0xffffffffffffffff,plVar2 + 1);
  if (lVar1 != 0) {
    return;
  }
                    /* WARNING: Could not recover jumptable at 0x00bfaf84. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*plVar2 + 0x10))(plVar2);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfaf2c"></a> `00bfaf2c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaf30"></a> `00bfaf30` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfaf34"></a> `00bfaf34` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf38"></a> `00bfaf38` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfaf3c"></a> `00bfaf3c` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00bfaf40"></a> `00bfaf40` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfaf44"></a> `00bfaf44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaf48"></a> `00bfaf48` | `92 91 01 94` | bl 0x00c5f590 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaf4c"></a> `00bfaf4c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00bfaf50"></a> `00bfaf50` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00bfaf54"></a> `00bfaf54` | `33 68 01 94` | bl 0x00c55020 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaf58"></a> `00bfaf58` | `a0 00 00 b4` | cbz x0,0x00bfaf6c | `CONDITIONAL_JUMP`
<a id="insn-00bfaf5c"></a> `00bfaf5c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf60"></a> `00bfaf60` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfaf64"></a> `00bfaf64` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaf68"></a> `00bfaf68` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfaf6c"></a> `00bfaf6c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfaf70"></a> `00bfaf70` | `10 09 40 f9` | ldr x16,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf74"></a> `00bfaf74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaf78"></a> `00bfaf78` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaf7c"></a> `00bfaf7c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfaf80"></a> `00bfaf80` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaf84"></a> `00bfaf84` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfaf2c`](#insn-00bfaf2c) 範囲 `[['00bfaf2c', '00bfaf5b']]`
  - `CONDITIONAL_JUMP` [`00bfaf58`](#insn-00bfaf58) → [`00bfaf6c`](#insn-00bfaf6c)
  - `FALL_THROUGH` [`00bfaf58`](#insn-00bfaf58) → [`00bfaf5c`](#insn-00bfaf5c)
- ブロック [`00bfaf5c`](#insn-00bfaf5c) 範囲 `[['00bfaf5c', '00bfaf6b']]`
- ブロック [`00bfaf6c`](#insn-00bfaf6c) 範囲 `[['00bfaf6c', '00bfaf87']]`

## 命令位置別の参照

- [`00bfaf30`](#insn-00bfaf30) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf34`](#insn-00bfaf34) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf48`](#insn-00bfaf48) → [`00c5f590`](../00c5f/00c5f590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f590` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf54`](#insn-00bfaf54) → [`00c55020`](../00c55/00c55020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c55020` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf58`](#insn-00bfaf58) → [`00bfaf6c`](#insn-00bfaf6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf5c`](#insn-00bfaf5c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf60`](#insn-00bfaf60) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf78`](#insn-00bfaf78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf7c`](#insn-00bfaf7c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaf30`](#insn-00bfaf30)

~~~json
{
  "source": "00bfaf30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf34`](#insn-00bfaf34)

~~~json
{
  "source": "00bfaf34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf48`](#insn-00bfaf48)

~~~json
{
  "source": "00bfaf48",
  "target": "00c5f590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaf54`](#insn-00bfaf54)

~~~json
{
  "source": "00bfaf54",
  "target": "00c55020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaf58`](#insn-00bfaf58)

~~~json
{
  "source": "00bfaf58",
  "target": "00bfaf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf5c`](#insn-00bfaf5c)

~~~json
{
  "source": "00bfaf5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf60`](#insn-00bfaf60)

~~~json
{
  "source": "00bfaf60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf78`](#insn-00bfaf78)

~~~json
{
  "source": "00bfaf78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf7c`](#insn-00bfaf7c)

~~~json
{
  "source": "00bfaf7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
