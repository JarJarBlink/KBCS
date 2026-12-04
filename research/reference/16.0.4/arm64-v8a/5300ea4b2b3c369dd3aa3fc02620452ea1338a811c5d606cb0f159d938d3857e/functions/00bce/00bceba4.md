# 00bceba4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bce920`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce920.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-1d11b5c03b6865dbb1de0d3293bd7497)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bceba4",
  "name": "_ZN8firebase4auth4Auth16InitPlatformAuthEPNS0_8AuthDataE",
  "size": 200,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1221d6167023800a0266ddbc16694895ab571820b98d13710a4a1a50a815cb7c",
  "source_text_sha256": "1221d6167023800a0266ddbc16694895ab571820b98d13710a4a1a50a815cb7c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bceba4",
        "00bcec6b"
      ]
    ],
    "bytes_sha256": "abb58dd13868540b1274f08e9210396d58be089e0cad0b3ce42eff14fe4ff277",
    "instruction_count": 50,
    "instruction_bytes": 200,
    "body_bytes": 200,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ed70](../00c5e/00c5ed70.md)

## 呼び出し先

- [0057505c](../00575/0057505c.md)
- [00589a64](../00589/00589a64.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5ef50](../00c5e/00c5ef50.md)
- [00c5ef60](../00c5e/00c5ef60.md)
- [00c5efb0](../00c5e/00c5efb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 880 bytes

~~~c

void _ZN8firebase4auth4Auth16InitPlatformAuthEPNS0_8AuthDataE
               (undefined8 param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  undefined8 uVar2;
  
  uVar1 = _ZNK8firebase3App9GetJNIEnvEv(*param_2);
  uVar2 = FUN_00589a64(uVar1,DAT_01127b30,DAT_01127b40,param_2);
  FUN_0057505c(uVar1,param_2[0x3f],DAT_01127aa0,uVar2);
                    /* try { // try from 00bcec00 to 00cced07 has its CatchHandler @ 00bcd8b8 */
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,uVar2,param_2 + 0x41);
  uVar2 = FUN_00589a64(uVar1,DAT_01127b58,DAT_01127b68,param_2);
  FUN_0057505c(uVar1,param_2[0x3f],DAT_01127ab0,uVar2);
  _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv(uVar1,uVar2,param_2 + 0x42);
  _ZN8firebase4auth17UpdateCurrentUserEPNS0_8AuthDataE(param_2);
  _ZN8firebase4auth13CheckEmulatorEPNS0_8AuthDataE(param_2);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bceba4"></a> `00bceba4` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bceba8"></a> `00bceba8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcebac"></a> `00bcebac` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcebb0"></a> `00bcebb0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcebb4"></a> `00bcebb4` | `20 00 40 f9` | ldr x0,[x1] | `FALL_THROUGH`
<a id="insn-00bcebb8"></a> `00bcebb8` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcebbc"></a> `00bcebbc` | `fd 35 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcebc0"></a> `00bcebc0` | `c8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcebc4"></a> `00bcebc4` | `c9 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcebc8"></a> `00bcebc8` | `01 99 45 f9` | ldr x1,[x8, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcebcc"></a> `00bcebcc` | `22 a1 45 f9` | ldr x2,[x9, #0xb40] | `FALL_THROUGH`
<a id="insn-00bcebd0"></a> `00bcebd0` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bcebd4"></a> `00bcebd4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcebd8"></a> `00bcebd8` | `a3 eb e6 97` | bl 0x00589a64 | `UNCONDITIONAL_CALL`
<a id="insn-00bcebdc"></a> `00bcebdc` | `d6 2a 00 b0` | adrp x22,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcebe0"></a> `00bcebe0` | `d6 82 2a 91` | add x22,x22,#0xaa0 | `FALL_THROUGH`
<a id="insn-00bcebe4"></a> `00bcebe4` | `61 fe 40 f9` | ldr x1,[x19, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcebe8"></a> `00bcebe8` | `c2 02 40 f9` | ldr x2,[x22] | `FALL_THROUGH`
<a id="insn-00bcebec"></a> `00bcebec` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcebf0"></a> `00bcebf0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcebf4"></a> `00bcebf4` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00bcebf8"></a> `00bcebf8` | `19 99 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bcebfc"></a> `00bcebfc` | `62 22 08 91` | add x2,x19,#0x208 | `FALL_THROUGH`
<a id="insn-00bcec00"></a> `00bcec00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcec04"></a> `00bcec04` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcec08"></a> `00bcec08` | `ea 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcec0c"></a> `00bcec0c` | `c8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcec10"></a> `00bcec10` | `c9 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcec14"></a> `00bcec14` | `01 ad 45 f9` | ldr x1,[x8, #0xb58] | `FALL_THROUGH`
<a id="insn-00bcec18"></a> `00bcec18` | `22 b5 45 f9` | ldr x2,[x9, #0xb68] | `FALL_THROUGH`
<a id="insn-00bcec1c"></a> `00bcec1c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcec20"></a> `00bcec20` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bcec24"></a> `00bcec24` | `90 eb e6 97` | bl 0x00589a64 | `UNCONDITIONAL_CALL`
<a id="insn-00bcec28"></a> `00bcec28` | `61 fe 40 f9` | ldr x1,[x19, #0x1f8] | `FALL_THROUGH`
<a id="insn-00bcec2c"></a> `00bcec2c` | `c2 0a 40 f9` | ldr x2,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00bcec30"></a> `00bcec30` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcec34"></a> `00bcec34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcec38"></a> `00bcec38` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00bcec3c"></a> `00bcec3c` | `08 99 e6 97` | bl 0x0057505c | `UNCONDITIONAL_CALL`
<a id="insn-00bcec40"></a> `00bcec40` | `62 42 08 91` | add x2,x19,#0x210 | `FALL_THROUGH`
<a id="insn-00bcec44"></a> `00bcec44` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcec48"></a> `00bcec48` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcec4c"></a> `00bcec4c` | `d9 40 02 94` | bl 0x00c5efb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcec50"></a> `00bcec50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcec54"></a> `00bcec54` | `c3 40 02 94` | bl 0x00c5ef60 | `UNCONDITIONAL_CALL`
<a id="insn-00bcec58"></a> `00bcec58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcec5c"></a> `00bcec5c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcec60"></a> `00bcec60` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcec64"></a> `00bcec64` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcec68"></a> `00bcec68` | `ba 40 02 14` | b 0x00c5ef50 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bceba4`](#insn-00bceba4) 範囲 `[['00bceba4', '00bcebff']]`
  - `FALL_THROUGH` [`00bcebfc`](#insn-00bcebfc) → [`00bcec00`](#insn-00bcec00)
- ブロック [`00bcec00`](#insn-00bcec00) 範囲 `[['00bcec00', '00bcec6b']]`

## 命令位置別の参照

- [`00bceba4`](#insn-00bceba4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceba8`](#insn-00bceba8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcebac`](#insn-00bcebac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcebbc`](#insn-00bcebbc) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcebc8`](#insn-00bcebc8) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcebcc`](#insn-00bcebcc) → `01127b40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcebd8`](#insn-00bcebd8) → [`00589a64`](../00589/00589a64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589a64` · 推定シンボル `None` · 推定型 `None`
- [`00bcebe8`](#insn-00bcebe8) → `01127aa0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcebf8`](#insn-00bcebf8) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bcec08`](#insn-00bcec08) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcec14`](#insn-00bcec14) → `01127b58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcec18`](#insn-00bcec18) → `01127b68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcec24`](#insn-00bcec24) → [`00589a64`](../00589/00589a64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00589a64` · 推定シンボル `None` · 推定型 `None`
- [`00bcec2c`](#insn-00bcec2c) → `01127ab0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcec3c`](#insn-00bcec3c) → [`0057505c`](../00575/0057505c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057505c` · 推定シンボル `None` · 推定型 `None`
- [`00bcec4c`](#insn-00bcec4c) → [`00c5efb0`](../00c5e/00c5efb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5efb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcec54`](#insn-00bcec54) → [`00c5ef60`](../00c5e/00c5ef60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef60` · 推定シンボル `None` · 推定型 `None`
- [`00bcec5c`](#insn-00bcec5c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec60`](#insn-00bcec60) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcec68`](#insn-00bcec68) → [`00c5ef50`](../00c5e/00c5ef50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ef50` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bceba4`](#insn-00bceba4)

~~~json
{
  "source": "00bceba4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceba8`](#insn-00bceba8)

~~~json
{
  "source": "00bceba8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcebac`](#insn-00bcebac)

~~~json
{
  "source": "00bcebac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcebbc`](#insn-00bcebbc)

~~~json
{
  "source": "00bcebbc",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcebc8`](#insn-00bcebc8)

~~~json
{
  "source": "00bcebc8",
  "target": "01127b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcebcc`](#insn-00bcebcc)

~~~json
{
  "source": "00bcebcc",
  "target": "01127b40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcebd8`](#insn-00bcebd8)

~~~json
{
  "source": "00bcebd8",
  "target": "00589a64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcebe8`](#insn-00bcebe8)

~~~json
{
  "source": "00bcebe8",
  "target": "01127aa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127aa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcebf8`](#insn-00bcebf8)

~~~json
{
  "source": "00bcebf8",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec08`](#insn-00bcec08)

~~~json
{
  "source": "00bcec08",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec14`](#insn-00bcec14)

~~~json
{
  "source": "00bcec14",
  "target": "01127b58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcec18`](#insn-00bcec18)

~~~json
{
  "source": "00bcec18",
  "target": "01127b68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b68",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcec24`](#insn-00bcec24)

~~~json
{
  "source": "00bcec24",
  "target": "00589a64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec2c`](#insn-00bcec2c)

~~~json
{
  "source": "00bcec2c",
  "target": "01127ab0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127ab0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcec3c`](#insn-00bcec3c)

~~~json
{
  "source": "00bcec3c",
  "target": "0057505c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec4c`](#insn-00bcec4c)

~~~json
{
  "source": "00bcec4c",
  "target": "00c5efb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec54`](#insn-00bcec54)

~~~json
{
  "source": "00bcec54",
  "target": "00c5ef60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcec5c`](#insn-00bcec5c)

~~~json
{
  "source": "00bcec5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec60`](#insn-00bcec60)

~~~json
{
  "source": "00bcec60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcec68`](#insn-00bcec68)

~~~json
{
  "source": "00bcec68",
  "target": "00c5ef50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
