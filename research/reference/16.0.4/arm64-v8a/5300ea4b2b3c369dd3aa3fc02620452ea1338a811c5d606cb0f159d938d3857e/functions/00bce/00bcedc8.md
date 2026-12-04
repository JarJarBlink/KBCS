# 00bcedc8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bceb44`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bceb44.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-572a75f92b049f43e02db8142dc7c1b4)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcedc8",
  "name": "_ZN8firebase4auth12LogHeartbeatEPNS0_4AuthE",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a12e24a7291266bbd99f7cc5e7d69c323ecdd583d553014170af54bad2b4f7b8",
  "source_text_sha256": "a12e24a7291266bbd99f7cc5e7d69c323ecdd583d553014170af54bad2b4f7b8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcedc8",
        "00bcee57"
      ]
    ],
    "bytes_sha256": "7457b858e1621bd9cd6b588872741ff82383f57b82ab0b9e20cc1f50e89bf4bc",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5ecc0](../00c5e/00c5ecc0.md)

## 呼び出し先

- [00c5bed0](../00c5b/00c5bed0.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5d220](../00c5d/00c5d220.md)
- [00c5edb0](../00c5e/00c5edb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1154 bytes

~~~c

void _ZN8firebase4auth12LogHeartbeatEPNS0_4AuthE(undefined8 *param_1)

{
  long *plVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  
  plVar1 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*(undefined8 *)*param_1);
                    /* try { // try from 00bcedec to 00ccedff has its CatchHandler @ 00bcfd18 */
  _ZN8firebase4auth4Auth3appEv(param_1);
  uVar2 = _ZNK8firebase3App14GetPlatformAppEv();
                    /* try { // try from 00bcee00 to 00ccee07 has its CatchHandler @ 00bcfd28 */
  uVar3 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                    (plVar1,DAT_01127a68,DAT_01127a78,uVar2);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar1);
                    /* try { // try from 00bcee2c to 00ccee3f has its CatchHandler @ 00bcfd40 */
  (**(code **)(*plVar1 + 0xb8))(plVar1,uVar3);
                    /* try { // try from 00bcee40 to 00ccee5b has its CatchHandler @ 00bcfd70 */
                    /* WARNING: Could not recover jumptable at 0x00bcee54. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*plVar1 + 0xb8))(plVar1,uVar2);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcedc8"></a> `00bcedc8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcedcc"></a> `00bcedcc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcedd0"></a> `00bcedd0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcedd4"></a> `00bcedd4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcedd8"></a> `00bcedd8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bceddc"></a> `00bceddc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcede0"></a> `00bcede0` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcede4"></a> `00bcede4` | `73 35 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcede8"></a> `00bcede8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bcedec"></a> `00bcedec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcedf0"></a> `00bcedf0` | `f0 3f 02 94` | bl 0x00c5edb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcedf4"></a> `00bcedf4` | `0b 39 02 94` | bl 0x00c5d220 | `UNCONDITIONAL_CALL`
<a id="insn-00bcedf8"></a> `00bcedf8` | `c8 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcedfc"></a> `00bcedfc` | `c9 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcee00"></a> `00bcee00` | `01 35 45 f9` | ldr x1,[x8, #0xa68] | `FALL_THROUGH`
<a id="insn-00bcee04"></a> `00bcee04` | `22 3d 45 f9` | ldr x2,[x9, #0xa78] | `FALL_THROUGH`
<a id="insn-00bcee08"></a> `00bcee08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcee0c"></a> `00bcee0c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcee10"></a> `00bcee10` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bcee14"></a> `00bcee14` | `2f 34 02 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcee18"></a> `00bcee18` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcee1c"></a> `00bcee1c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcee20"></a> `00bcee20` | `1c 35 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bcee24"></a> `00bcee24` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcee28"></a> `00bcee28` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcee2c"></a> `00bcee2c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcee30"></a> `00bcee30` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcee34"></a> `00bcee34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcee38"></a> `00bcee38` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bcee3c"></a> `00bcee3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcee40"></a> `00bcee40` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcee44"></a> `00bcee44` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcee48"></a> `00bcee48` | `02 5d 40 f9` | ldr x2,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcee4c"></a> `00bcee4c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcee50"></a> `00bcee50` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcee54"></a> `00bcee54` | `40 00 1f d6` | br x2 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bcedc8`](#insn-00bcedc8) 範囲 `[['00bcedc8', '00bcedeb']]`
  - `FALL_THROUGH` [`00bcede8`](#insn-00bcede8) → [`00bcedec`](#insn-00bcedec)
- ブロック [`00bcedec`](#insn-00bcedec) 範囲 `[['00bcedec', '00bcedff']]`
  - `FALL_THROUGH` [`00bcedfc`](#insn-00bcedfc) → [`00bcee00`](#insn-00bcee00)
- ブロック [`00bcee00`](#insn-00bcee00) 範囲 `[['00bcee00', '00bcee2b']]`
  - `FALL_THROUGH` [`00bcee28`](#insn-00bcee28) → [`00bcee2c`](#insn-00bcee2c)
- ブロック [`00bcee2c`](#insn-00bcee2c) 範囲 `[['00bcee2c', '00bcee3f']]`
  - `FALL_THROUGH` [`00bcee3c`](#insn-00bcee3c) → [`00bcee40`](#insn-00bcee40)
- ブロック [`00bcee40`](#insn-00bcee40) 範囲 `[['00bcee40', '00bcee57']]`

## 命令位置別の参照

- [`00bcedc8`](#insn-00bcedc8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedcc`](#insn-00bcedcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedd0`](#insn-00bcedd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcede4`](#insn-00bcede4) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bcedf0`](#insn-00bcedf0) → [`00c5edb0`](../00c5e/00c5edb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5edb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcedf4`](#insn-00bcedf4) → [`00c5d220`](../00c5d/00c5d220.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d220` · 推定シンボル `None` · 推定型 `None`
- [`00bcee00`](#insn-00bcee00) → `01127a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcee04`](#insn-00bcee04) → `01127a78`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcee14`](#insn-00bcee14) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bcee20`](#insn-00bcee20) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bcee44`](#insn-00bcee44) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcee4c`](#insn-00bcee4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcedc8`](#insn-00bcedc8)

~~~json
{
  "source": "00bcedc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedcc`](#insn-00bcedcc)

~~~json
{
  "source": "00bcedcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedd0`](#insn-00bcedd0)

~~~json
{
  "source": "00bcedd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcede4`](#insn-00bcede4)

~~~json
{
  "source": "00bcede4",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcedf0`](#insn-00bcedf0)

~~~json
{
  "source": "00bcedf0",
  "target": "00c5edb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcedf4`](#insn-00bcedf4)

~~~json
{
  "source": "00bcedf4",
  "target": "00c5d220",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcee00`](#insn-00bcee00)

~~~json
{
  "source": "00bcee00",
  "target": "01127a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127a68",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcee04`](#insn-00bcee04)

~~~json
{
  "source": "00bcee04",
  "target": "01127a78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127a78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcee14`](#insn-00bcee14)

~~~json
{
  "source": "00bcee14",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcee20`](#insn-00bcee20)

~~~json
{
  "source": "00bcee20",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcee44`](#insn-00bcee44)

~~~json
{
  "source": "00bcee44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcee4c`](#insn-00bcee4c)

~~~json
{
  "source": "00bcee4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
