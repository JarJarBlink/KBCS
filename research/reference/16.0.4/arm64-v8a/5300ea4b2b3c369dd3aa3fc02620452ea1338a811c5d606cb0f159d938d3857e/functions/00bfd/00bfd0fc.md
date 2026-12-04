# 00bfd0fc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfce78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfce78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/reference_unresolved-0001.md#compare-7fa8777e1a83505df6558b0bcc07a886)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd0fc",
  "name": "_ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE9sputbackcEc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "86abcaad5995d31f4425e9d8a7ae999caaf6cc9592539ab7b05de9617147472f",
  "source_text_sha256": "86abcaad5995d31f4425e9d8a7ae999caaf6cc9592539ab7b05de9617147472f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd0fc",
        "00bfd133"
      ]
    ],
    "bytes_sha256": "ff892c6c239a0db06dcc9a6ece496745e2dfea150dd00c73416598374c7e226b",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 535 bytes

~~~c

ulong _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE9sputbackcEc(long *param_1,byte param_2)

{
  ulong uVar1;
  byte *pbVar2;
  
  if ((param_1[2] != param_1[3]) && (pbVar2 = (byte *)(param_1[3] + -1), *pbVar2 == param_2)) {
    param_1[3] = (long)pbVar2;
    return (ulong)*pbVar2;
  }
                    /* WARNING: Could not recover jumptable at 0x00bfd130. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  uVar1 = (**(code **)(*param_1 + 0x58))(param_1,param_2);
  return uVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd0fc"></a> `00bfd0fc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfd100"></a> `00bfd100` | `09 20 41 a9` | ldp x9,x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfd104"></a> `00bfd104` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bfd108"></a> `00bfd108` | `e0 00 00 54` | b.eq 0x00bfd124 | `CONDITIONAL_JUMP`
<a id="insn-00bfd10c"></a> `00bfd10c` | `09 fd 5f 38` | ldrb w9,[x8, #-0x1]! | `FALL_THROUGH`
<a id="insn-00bfd110"></a> `00bfd110` | `3f 01 21 6b` | cmp w9,w1, UXTB  | `FALL_THROUGH`
<a id="insn-00bfd114"></a> `00bfd114` | `81 00 00 54` | b.ne 0x00bfd124 | `CONDITIONAL_JUMP`
<a id="insn-00bfd118"></a> `00bfd118` | `08 0c 00 f9` | str x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfd11c"></a> `00bfd11c` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00bfd120"></a> `00bfd120` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd124"></a> `00bfd124` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd128"></a> `00bfd128` | `21 1c 00 12` | and w1,w1,#0xff | `FALL_THROUGH`
<a id="insn-00bfd12c"></a> `00bfd12c` | `10 2d 40 f9` | ldr x16,[x8, #0x58] | `FALL_THROUGH`
<a id="insn-00bfd130"></a> `00bfd130` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfd0fc`](#insn-00bfd0fc) 範囲 `[['00bfd0fc', '00bfd10b']]`
  - `CONDITIONAL_JUMP` [`00bfd108`](#insn-00bfd108) → [`00bfd124`](#insn-00bfd124)
  - `FALL_THROUGH` [`00bfd108`](#insn-00bfd108) → [`00bfd10c`](#insn-00bfd10c)
- ブロック [`00bfd10c`](#insn-00bfd10c) 範囲 `[['00bfd10c', '00bfd117']]`
  - `CONDITIONAL_JUMP` [`00bfd114`](#insn-00bfd114) → [`00bfd124`](#insn-00bfd124)
  - `FALL_THROUGH` [`00bfd114`](#insn-00bfd114) → [`00bfd118`](#insn-00bfd118)
- ブロック [`00bfd118`](#insn-00bfd118) 範囲 `[['00bfd118', '00bfd123']]`
- ブロック [`00bfd124`](#insn-00bfd124) 範囲 `[['00bfd124', '00bfd133']]`

## 命令位置別の参照

- [`00bfd108`](#insn-00bfd108) → [`00bfd124`](#insn-00bfd124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd114`](#insn-00bfd114) → [`00bfd124`](#insn-00bfd124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd108`](#insn-00bfd108)

~~~json
{
  "source": "00bfd108",
  "target": "00bfd124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd114`](#insn-00bfd114)

~~~json
{
  "source": "00bfd114",
  "target": "00bfd124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
