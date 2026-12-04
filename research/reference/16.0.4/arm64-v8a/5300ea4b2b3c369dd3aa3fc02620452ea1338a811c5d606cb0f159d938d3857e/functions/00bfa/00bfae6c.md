# 00bfae6c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfabe8`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabe8.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-fdf51365aed0c8c50685af3b9cd01a41)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfae6c",
  "name": "_ZNSt6__ndk16futureIvEC1EPNS_17__assoc_sub_stateE",
  "size": 88,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fd19ab7fae38bb567953569a60f4a32c26369ac7fd20732f258f00f0d1c2428b",
  "source_text_sha256": "fd19ab7fae38bb567953569a60f4a32c26369ac7fd20732f258f00f0d1c2428b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfae6c",
        "00bfaec3"
      ]
    ],
    "bytes_sha256": "fc120606449b5e7fd60817492f442d028e95727bcde1f5582c04f8eb63bf3a43",
    "instruction_count": 22,
    "instruction_bytes": 88,
    "body_bytes": 88,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c59850](../00c59/00c59850.md)

## 呼び出し先

- [0045aa44](../0045a/0045aa44.md)
- [00c54ff0](../00c54/00c54ff0.md)
- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 464 bytes

~~~c

void _ZNSt6__ndk16futureIvEC1EPNS_17__assoc_sub_stateE(long *param_1,long param_2)

{
  uint uVar1;
  
  *param_1 = param_2;
  _ZNSt6__ndk15mutex4lockEv(param_2 + 0x18);
  uVar1 = *(uint *)(param_2 + 0x70);
  if ((uVar1 >> 1 & 1) == 0) {
    FUN_00c54ff0(1,param_2 + 8);
    *(uint *)(param_2 + 0x70) = uVar1 | 2;
    _ZNSt6__ndk15mutex6unlockEv(param_2 + 0x18);
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045aa44(1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfae6c"></a> `00bfae6c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfae70"></a> `00bfae70` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfae74"></a> `00bfae74` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfae78"></a> `00bfae78` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfae7c"></a> `00bfae7c` | `01 00 00 f9` | str x1,[x0] | `FALL_THROUGH`
<a id="insn-00bfae80"></a> `00bfae80` | `20 60 00 91` | add x0,x1,#0x18 | `FALL_THROUGH`
<a id="insn-00bfae84"></a> `00bfae84` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bfae88"></a> `00bfae88` | `62 79 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfae8c"></a> `00bfae8c` | `74 72 40 b9` | ldr w20,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfae90"></a> `00bfae90` | `74 01 08 37` | tbnz w20,#0x1,0x00bfaebc | `CONDITIONAL_JUMP`
<a id="insn-00bfae94"></a> `00bfae94` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00bfae98"></a> `00bfae98` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae9c"></a> `00bfae9c` | `55 68 01 94` | bl 0x00c54ff0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaea0"></a> `00bfaea0` | `88 02 1f 32` | orr w8,w20,#0x2 | `FALL_THROUGH`
<a id="insn-00bfaea4"></a> `00bfaea4` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfaea8"></a> `00bfaea8` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfaeac"></a> `00bfaeac` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaeb0"></a> `00bfaeb0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfaeb4"></a> `00bfaeb4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaeb8"></a> `00bfaeb8` | `5a 79 01 14` | b 0x00c59420 | `CALL_TERMINATOR`
<a id="insn-00bfaebc"></a> `00bfaebc` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaec0"></a> `00bfaec0` | `e1 7e e1 97` | bl 0x0045aa44 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfae6c`](#insn-00bfae6c) 範囲 `[['00bfae6c', '00bfae93']]`
  - `CONDITIONAL_JUMP` [`00bfae90`](#insn-00bfae90) → [`00bfaebc`](#insn-00bfaebc)
  - `FALL_THROUGH` [`00bfae90`](#insn-00bfae90) → [`00bfae94`](#insn-00bfae94)
- ブロック [`00bfae94`](#insn-00bfae94) 範囲 `[['00bfae94', '00bfaebb']]`
- ブロック [`00bfaebc`](#insn-00bfaebc) 範囲 `[['00bfaebc', '00bfaec3']]`

## 命令位置別の参照

- [`00bfae70`](#insn-00bfae70) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae74`](#insn-00bfae74) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae88`](#insn-00bfae88) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfae90`](#insn-00bfae90) → [`00bfaebc`](#insn-00bfaebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae9c`](#insn-00bfae9c) → [`00c54ff0`](../00c54/00c54ff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c54ff0` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeac`](#insn-00bfaeac) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeb0`](#insn-00bfaeb0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeb8`](#insn-00bfaeb8) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfaec0`](#insn-00bfaec0) → [`0045aa44`](../0045a/0045aa44.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045aa44` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfae70`](#insn-00bfae70)

~~~json
{
  "source": "00bfae70",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae74`](#insn-00bfae74)

~~~json
{
  "source": "00bfae74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae88`](#insn-00bfae88)

~~~json
{
  "source": "00bfae88",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfae90`](#insn-00bfae90)

~~~json
{
  "source": "00bfae90",
  "target": "00bfaebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae9c`](#insn-00bfae9c)

~~~json
{
  "source": "00bfae9c",
  "target": "00c54ff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaeac`](#insn-00bfaeac)

~~~json
{
  "source": "00bfaeac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaeb0`](#insn-00bfaeb0)

~~~json
{
  "source": "00bfaeb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaeb8`](#insn-00bfaeb8)

~~~json
{
  "source": "00bfaeb8",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaec0`](#insn-00bfaec0)

~~~json
{
  "source": "00bfaec0",
  "target": "0045aa44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
