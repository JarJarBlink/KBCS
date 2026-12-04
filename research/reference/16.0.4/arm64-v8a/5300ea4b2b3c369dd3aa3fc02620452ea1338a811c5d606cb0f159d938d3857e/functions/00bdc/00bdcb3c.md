# 00bdcb3c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdc8b8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc8b8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-03acc11a3621a64166d6de105b4d4ba3)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcb3c",
  "name": "_ZN8firebase4auth22FederatedOAuthProvider15SetProviderDataERKNS0_26FederatedOAuthProviderDataE",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8d5b67945580679c2687887f4e8c352a3929816bc427d8443c014b8c0b81a21a",
  "source_text_sha256": "8d5b67945580679c2687887f4e8c352a3929816bc427d8443c014b8c0b81a21a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcb3c",
        "00bdcba7"
      ]
    ],
    "bytes_sha256": "f080341f9c09201e281c1fd4bdae3d67dbc192c0321cfe5de3bd763e66ba0996",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0053baec](../0053b/0053baec.md)
- [00c5c3e0](../00c5c/00c5c3e0.md)
- [00c5e360](../00c5e/00c5e360.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1087 bytes

~~~c

void _ZN8firebase4auth22FederatedOAuthProvider15SetProviderDataERKNS0_26FederatedOAuthProviderDataE
               (long param_1,byte *param_2)

{
  ulong uVar1;
  byte *pbVar2;
  
                    /* try { // try from 00bdcb54 to 00cdcba7 has its CatchHandler @ 00bd8234 */
  if ((byte *)(param_1 + 8) != param_2) {
    uVar1 = *(ulong *)(param_2 + 8);
    pbVar2 = *(byte **)(param_2 + 0x10);
    if ((*param_2 & 1) == 0) {
      pbVar2 = param_2 + 1;
      uVar1 = (ulong)(*param_2 >> 1);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              ((byte *)(param_1 + 8),pbVar2,uVar1);
    _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIS6_NS_15iterator_traitsISC_E9referenceEEE5valueEvE4typeESC_SC_
              (param_1 + 0x20,*(undefined8 *)(param_2 + 0x18),*(undefined8 *)(param_2 + 0x20));
    FUN_0053baec(param_1 + 0x38,*(undefined8 *)(param_2 + 0x30),param_2 + 0x38);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcb3c"></a> `00bdcb3c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcb40"></a> `00bdcb40` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcb44"></a> `00bdcb44` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcb48"></a> `00bdcb48` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdcb4c"></a> `00bdcb4c` | `00 20 00 91` | add x0,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bdcb50"></a> `00bdcb50` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bdcb54"></a> `00bdcb54` | `40 02 00 54` | b.eq 0x00bdcb9c | `CONDITIONAL_JUMP`
<a id="insn-00bdcb58"></a> `00bdcb58` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bdcb5c"></a> `00bdcb5c` | `2a a4 40 a9` | ldp x10,x9,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bdcb60"></a> `00bdcb60` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bdcb64"></a> `00bdcb64` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcb68"></a> `00bdcb68` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcb6c"></a> `00bdcb6c` | `21 15 81 9a` | csinc x1,x9,x1,ne | `FALL_THROUGH`
<a id="insn-00bdcb70"></a> `00bdcb70` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bdcb74"></a> `00bdcb74` | `1b fe 01 94` | bl 0x00c5c3e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcb78"></a> `00bdcb78` | `61 8a 41 a9` | ldp x1,x2,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdcb7c"></a> `00bdcb7c` | `80 82 00 91` | add x0,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00bdcb80"></a> `00bdcb80` | `f8 05 02 94` | bl 0x00c5e360 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcb84"></a> `00bdcb84` | `61 1a 40 f9` | ldr x1,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bdcb88"></a> `00bdcb88` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcb8c"></a> `00bdcb8c` | `80 e2 00 91` | add x0,x20,#0x38 | `FALL_THROUGH`
<a id="insn-00bdcb90"></a> `00bdcb90` | `62 e2 00 91` | add x2,x19,#0x38 | `FALL_THROUGH`
<a id="insn-00bdcb94"></a> `00bdcb94` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcb98"></a> `00bdcb98` | `d5 7b e5 17` | b 0x0053baec | `CALL_TERMINATOR`
<a id="insn-00bdcb9c"></a> `00bdcb9c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcba0"></a> `00bdcba0` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcba4"></a> `00bdcba4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcb3c`](#insn-00bdcb3c) 範囲 `[['00bdcb3c', '00bdcb53']]`
  - `FALL_THROUGH` [`00bdcb50`](#insn-00bdcb50) → [`00bdcb54`](#insn-00bdcb54)
- ブロック [`00bdcb54`](#insn-00bdcb54) 範囲 `[['00bdcb54', '00bdcb57']]`
  - `CONDITIONAL_JUMP` [`00bdcb54`](#insn-00bdcb54) → [`00bdcb9c`](#insn-00bdcb9c)
  - `FALL_THROUGH` [`00bdcb54`](#insn-00bdcb54) → [`00bdcb58`](#insn-00bdcb58)
- ブロック [`00bdcb58`](#insn-00bdcb58) 範囲 `[['00bdcb58', '00bdcb9b']]`
- ブロック [`00bdcb9c`](#insn-00bdcb9c) 範囲 `[['00bdcb9c', '00bdcba7']]`

## 命令位置別の参照

- [`00bdcb3c`](#insn-00bdcb3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb40`](#insn-00bdcb40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb54`](#insn-00bdcb54) → [`00bdcb9c`](#insn-00bdcb9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb74`](#insn-00bdcb74) → [`00c5c3e0`](../00c5c/00c5c3e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3e0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb80`](#insn-00bdcb80) → [`00c5e360`](../00c5e/00c5e360.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e360` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb88`](#insn-00bdcb88) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb98`](#insn-00bdcb98) → [`0053baec`](../0053b/0053baec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0053baec` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb9c`](#insn-00bdcb9c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcb3c`](#insn-00bdcb3c)

~~~json
{
  "source": "00bdcb3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb40`](#insn-00bdcb40)

~~~json
{
  "source": "00bdcb40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb54`](#insn-00bdcb54)

~~~json
{
  "source": "00bdcb54",
  "target": "00bdcb9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb74`](#insn-00bdcb74)

~~~json
{
  "source": "00bdcb74",
  "target": "00c5c3e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcb80`](#insn-00bdcb80)

~~~json
{
  "source": "00bdcb80",
  "target": "00c5e360",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcb88`](#insn-00bdcb88)

~~~json
{
  "source": "00bdcb88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb98`](#insn-00bdcb98)

~~~json
{
  "source": "00bdcb98",
  "target": "0053baec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcb9c`](#insn-00bdcb9c)

~~~json
{
  "source": "00bdcb9c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
