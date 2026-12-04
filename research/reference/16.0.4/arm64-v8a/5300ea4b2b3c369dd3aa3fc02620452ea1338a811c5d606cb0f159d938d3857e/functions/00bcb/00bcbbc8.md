# 00bcbbc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcb944`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb944.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0010.md#compare-ed269ce0da79a53a06c774a54b6e1e84)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcbbc8",
  "name": "_ZN8firebase4auth8AuthDataC2Ev",
  "size": 216,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "465d20951928170f9f9602fefeae4feaf6c752c0b5bec3907ea21a71bcb347cd",
  "source_text_sha256": "465d20951928170f9f9602fefeae4feaf6c752c0b5bec3907ea21a71bcb347cd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcbbc8",
        "00bcbc9f"
      ]
    ],
    "bytes_sha256": "a285b1664a9ab0947ceb0979917449b9a33786e7e85f3e033f7e33391f0fec6b",
    "instruction_count": 54,
    "instruction_bytes": 216,
    "body_bytes": 216,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5edd0](../00c5e/00c5edd0.md)

## 呼び出し先

- [00c5bf70](../00c5b/00c5bf70.md)
- [00c5bfb0](../00c5b/00c5bfb0.md)
- [00c5ece0](../00c5e/00c5ece0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1389 bytes

~~~c

void _ZN8firebase4auth8AuthDataC2Ev(undefined8 *param_1)

{
  undefined *puVar1;
  
  *param_1 = 0;
  param_1[1] = 0;
  _ZN8firebase26ReferenceCountedFutureImplC2Em(param_1 + 2,0x1b);
  param_1[0x28] = 0;
  param_1[0x29] = 0;
  puVar1 = PTR__ZTVN8firebase4auth4UserE_00c9ccf0 + 0x10;
  param_1[0x3e] = param_1;
  param_1[0x2a] = 0;
  param_1[0x2b] = puVar1;
  param_1[0x2d] = 0;
  param_1[0x2c] = 0;
  param_1[0x2f] = 0;
  param_1[0x2e] = 0;
  param_1[0x31] = 0;
  param_1[0x30] = 0;
  param_1[0x33] = 0;
  param_1[0x32] = 0;
  param_1[0x35] = 0;
  param_1[0x34] = 0;
  param_1[0x37] = 0;
  param_1[0x36] = 0;
  param_1[0x39] = 0;
  param_1[0x38] = 0;
  param_1[0x3b] = 0;
  param_1[0x3a] = 0;
  param_1[0x3d] = 0;
  param_1[0x3c] = 0;
  param_1[0x40] = 0;
  param_1[0x3f] = 0;
  param_1[0x42] = 0;
  param_1[0x41] = 0;
  param_1[0x44] = 0;
  param_1[0x43] = 0;
  param_1[0x46] = 0;
  param_1[0x45] = 0;
  param_1[0x48] = 0;
  param_1[0x47] = 0;
  param_1[0x4a] = 0;
  param_1[0x49] = 0;
  param_1[0x4b] = 0;
  _ZN8firebase4auth17PhoneAuthProviderC2Ev(param_1 + 0x4c);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1 + 0x4d,1);
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1 + 0x52,1);
  *(undefined2 *)(param_1 + 0x57) = 0x100;
  _ZN8firebase5MutexC1ENS0_4ModeE((long)param_1 + 700,1);
  *(undefined1 *)((long)param_1 + 0x2e4) = 0;
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1 + 0x5d,1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcbbc8"></a> `00bcbbc8` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bcbbcc"></a> `00bcbbcc` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbbd0"></a> `00bcbbd0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbbd4"></a> `00bcbbd4` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcbbd8"></a> `00bcbbd8` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcbbdc"></a> `00bcbbdc` | `13 40 00 91` | add x19,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bcbbe0"></a> `00bcbbe0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcbbe4"></a> `00bcbbe4` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bcbbe8"></a> `00bcbbe8` | `61 03 80 52` | mov w1,#0x1b | `FALL_THROUGH`
<a id="insn-00bcbbec"></a> `00bcbbec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcbbf0"></a> `00bcbbf0` | `e0 40 02 94` | bl 0x00c5bf70 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbbf4"></a> `00bcbbf4` | `9f 7e 14 a9` | stp xzr,xzr,[x20, #0x140] | `FALL_THROUGH`
<a id="insn-00bcbbf8"></a> `00bcbbf8` | `88 06 00 b0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bcbbfc"></a> `00bcbbfc` | `08 79 46 f9` | ldr x8,[x8, #0xcf0] | `FALL_THROUGH`
<a id="insn-00bcbc00"></a> `00bcbc00` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bcbc04"></a> `00bcbc04` | `89 e2 07 91` | add x9,x20,#0x1f8 | `FALL_THROUGH`
<a id="insn-00bcbc08"></a> `00bcbc08` | `95 82 09 91` | add x21,x20,#0x260 | `FALL_THROUGH`
<a id="insn-00bcbc0c"></a> `00bcbc0c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bcbc10"></a> `00bcbc10` | `94 fa 00 f9` | str x20,[x20, #0x1f0] | `FALL_THROUGH`
<a id="insn-00bcbc14"></a> `00bcbc14` | `9f 22 15 a9` | stp xzr,x8,[x20, #0x150] | `FALL_THROUGH`
<a id="insn-00bcbc18"></a> `00bcbc18` | `80 02 0b ad` | stp q0,q0,[x20, #0x160] | `FALL_THROUGH`
<a id="insn-00bcbc1c"></a> `00bcbc1c` | `80 02 0c ad` | stp q0,q0,[x20, #0x180] | `FALL_THROUGH`
<a id="insn-00bcbc20"></a> `00bcbc20` | `80 02 0d ad` | stp q0,q0,[x20, #0x1a0] | `FALL_THROUGH`
<a id="insn-00bcbc24"></a> `00bcbc24` | `80 02 0e ad` | stp q0,q0,[x20, #0x1c0] | `FALL_THROUGH`
<a id="insn-00bcbc28"></a> `00bcbc28` | `80 7a 80 3d` | str q0,[x20, #0x1e0] | `FALL_THROUGH`
<a id="insn-00bcbc2c"></a> `00bcbc2c` | `20 01 00 ad` | stp q0,q0,[x9] | `FALL_THROUGH`
<a id="insn-00bcbc30"></a> `00bcbc30` | `20 01 01 ad` | stp q0,q0,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbc34"></a> `00bcbc34` | `20 01 02 ad` | stp q0,q0,[x9, #0x40] | `FALL_THROUGH`
<a id="insn-00bcbc38"></a> `00bcbc38` | `3f 31 00 f9` | str xzr,[x9, #0x60] | `FALL_THROUGH`
<a id="insn-00bcbc3c"></a> `00bcbc3c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcbc40"></a> `00bcbc40` | `28 4c 02 94` | bl 0x00c5ece0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbc44"></a> `00bcbc44` | `97 a2 09 91` | add x23,x20,#0x268 | `FALL_THROUGH`
<a id="insn-00bcbc48"></a> `00bcbc48` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcbc4c"></a> `00bcbc4c` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bcbc50"></a> `00bcbc50` | `d8 40 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbc54"></a> `00bcbc54` | `98 42 0a 91` | add x24,x20,#0x290 | `FALL_THROUGH`
<a id="insn-00bcbc58"></a> `00bcbc58` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcbc5c"></a> `00bcbc5c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bcbc60"></a> `00bcbc60` | `d4 40 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbc64"></a> `00bcbc64` | `08 20 80 52` | mov w8,#0x100 | `FALL_THROUGH`
<a id="insn-00bcbc68"></a> `00bcbc68` | `96 f2 0a 91` | add x22,x20,#0x2bc | `FALL_THROUGH`
<a id="insn-00bcbc6c"></a> `00bcbc6c` | `88 72 05 79` | strh w8,[x20, #0x2b8] | `FALL_THROUGH`
<a id="insn-00bcbc70"></a> `00bcbc70` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcbc74"></a> `00bcbc74` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bcbc78"></a> `00bcbc78` | `ce 40 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbc7c"></a> `00bcbc7c` | `80 a2 0b 91` | add x0,x20,#0x2e8 | `FALL_THROUGH`
<a id="insn-00bcbc80"></a> `00bcbc80` | `9f 92 0b 39` | strb wzr,[x20, #0x2e4] | `FALL_THROUGH`
<a id="insn-00bcbc84"></a> `00bcbc84` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcbc88"></a> `00bcbc88` | `ca 40 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcbc8c"></a> `00bcbc8c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcbc90"></a> `00bcbc90` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcbc94"></a> `00bcbc94` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcbc98"></a> `00bcbc98` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bcbc9c"></a> `00bcbc9c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcbbc8`](#insn-00bcbbc8) 範囲 `[['00bcbbc8', '00bcbc9f']]`

## 命令位置別の参照

- [`00bcbbc8`](#insn-00bcbbc8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbcc`](#insn-00bcbbcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbd0`](#insn-00bcbbd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbd4`](#insn-00bcbbd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbf0`](#insn-00bcbbf0) → [`00c5bf70`](../00c5b/00c5bf70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf70` · 推定シンボル `None` · 推定型 `None`
- [`00bcbbfc`](#insn-00bcbbfc) → `00c9ccf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcbc14`](#insn-00bcbc14) → `00c93bd8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[80]`
- [`00bcbc40`](#insn-00bcbc40) → [`00c5ece0`](../00c5e/00c5ece0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ece0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc50`](#insn-00bcbc50) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc60`](#insn-00bcbc60) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc78`](#insn-00bcbc78) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc88`](#insn-00bcbc88) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc8c`](#insn-00bcbc8c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc90`](#insn-00bcbc90) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcbc94`](#insn-00bcbc94) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcbbc8`](#insn-00bcbbc8)

~~~json
{
  "source": "00bcbbc8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbbcc`](#insn-00bcbbcc)

~~~json
{
  "source": "00bcbbcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbbd0`](#insn-00bcbbd0)

~~~json
{
  "source": "00bcbbd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbbd4`](#insn-00bcbbd4)

~~~json
{
  "source": "00bcbbd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbbf0`](#insn-00bcbbf0)

~~~json
{
  "source": "00bcbbf0",
  "target": "00c5bf70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbbfc`](#insn-00bcbbfc)

~~~json
{
  "source": "00bcbbfc",
  "target": "00c9ccf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ccf0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcbc14`](#insn-00bcbc14)

~~~json
{
  "source": "00bcbc14",
  "target": "00c93bd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c93bc8",
  "offset": 16,
  "size": 80,
  "datatype": "undefined1[80]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bcbc40`](#insn-00bcbc40)

~~~json
{
  "source": "00bcbc40",
  "target": "00c5ece0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbc50`](#insn-00bcbc50)

~~~json
{
  "source": "00bcbc50",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbc60`](#insn-00bcbc60)

~~~json
{
  "source": "00bcbc60",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbc78`](#insn-00bcbc78)

~~~json
{
  "source": "00bcbc78",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbc88`](#insn-00bcbc88)

~~~json
{
  "source": "00bcbc88",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcbc8c`](#insn-00bcbc8c)

~~~json
{
  "source": "00bcbc8c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbc90`](#insn-00bcbc90)

~~~json
{
  "source": "00bcbc90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcbc94`](#insn-00bcbc94)

~~~json
{
  "source": "00bcbc94",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
