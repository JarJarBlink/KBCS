# 00bcddc4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bcdb40`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdb40.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0079.md#compare-e92d326474a9eb12f1c4f452bbad6c0c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcddc4",
  "name": "_ZN8firebase4auth11jnilistener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d61f2a60348942dc12496534317775f9ba851b7d814b9772dcdd67cb7b9211d5",
  "source_text_sha256": "d61f2a60348942dc12496534317775f9ba851b7d814b9772dcdd67cb7b9211d5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcddc4",
        "00bcde2f"
      ]
    ],
    "bytes_sha256": "ee787a81dbb2239e9077e698e0e66a8ccb069d9acc89a970d0bbbd2b093c776c",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c290](../00c5c/00c5c290.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 681 bytes

~~~c

bool _ZN8firebase4auth11jnilistener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
                    /* try { // try from 00bcddd8 to 00ccddef has its CatchHandler @ 00bcfbf0 */
  if (DAT_01127b38 == '\0') {
                    /* try { // try from 00bcddf0 to 00ccdea3 has its CatchHandler @ 00bcd8b8 */
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01127b30,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01127b38 = iVar2 == 0;
    bVar1 = (bool)DAT_01127b38;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcddc4"></a> `00bcddc4` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcddc8"></a> `00bcddc8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcddcc"></a> `00bcddcc` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcddd0"></a> `00bcddd0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcddd4"></a> `00bcddd4` | `d5 2a 00 d0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcddd8"></a> `00bcddd8` | `a8 e2 6c 39` | ldrb w8,[x21, #0xb38] | `FALL_THROUGH`
<a id="insn-00bcdddc"></a> `00bcdddc` | `68 00 00 34` | cbz w8,0x00bcdde8 | `CONDITIONAL_JUMP`
<a id="insn-00bcdde0"></a> `00bcdde0` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bcdde4"></a> `00bcdde4` | `0f 00 00 14` | b 0x00bcde20 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcdde8"></a> `00bcdde8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcddec"></a> `00bcddec` | `c9 2a 00 d0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bcddf0"></a> `00bcddf0` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bcddf4"></a> `00bcddf4` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bcddf8"></a> `00bcddf8` | `21 99 45 f9` | ldr x1,[x9, #0xb30] | `FALL_THROUGH`
<a id="insn-00bcddfc"></a> `00bcddfc` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bcde00"></a> `00bcde00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcde04"></a> `00bcde04` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcde08"></a> `00bcde08` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bcde0c"></a> `00bcde0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcde10"></a> `00bcde10` | `20 39 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bcde14"></a> `00bcde14` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bcde18"></a> `00bcde18` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bcde1c"></a> `00bcde1c` | `a0 e2 2c 39` | strb w0,[x21, #0xb38] | `FALL_THROUGH`
<a id="insn-00bcde20"></a> `00bcde20` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcde24"></a> `00bcde24` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcde28"></a> `00bcde28` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcde2c"></a> `00bcde2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcddc4`](#insn-00bcddc4) 範囲 `[['00bcddc4', '00bcddd7']]`
  - `FALL_THROUGH` [`00bcddd4`](#insn-00bcddd4) → [`00bcddd8`](#insn-00bcddd8)
- ブロック [`00bcddd8`](#insn-00bcddd8) 範囲 `[['00bcddd8', '00bcdddf']]`
  - `CONDITIONAL_JUMP` [`00bcdddc`](#insn-00bcdddc) → [`00bcdde8`](#insn-00bcdde8)
  - `FALL_THROUGH` [`00bcdddc`](#insn-00bcdddc) → [`00bcdde0`](#insn-00bcdde0)
- ブロック [`00bcdde0`](#insn-00bcdde0) 範囲 `[['00bcdde0', '00bcdde7']]`
  - `UNCONDITIONAL_JUMP` [`00bcdde4`](#insn-00bcdde4) → [`00bcde20`](#insn-00bcde20)
- ブロック [`00bcdde8`](#insn-00bcdde8) 範囲 `[['00bcdde8', '00bcddef']]`
  - `FALL_THROUGH` [`00bcddec`](#insn-00bcddec) → [`00bcddf0`](#insn-00bcddf0)
- ブロック [`00bcddf0`](#insn-00bcddf0) 範囲 `[['00bcddf0', '00bcde1f']]`
  - `FALL_THROUGH` [`00bcde1c`](#insn-00bcde1c) → [`00bcde20`](#insn-00bcde20)
- ブロック [`00bcde20`](#insn-00bcde20) 範囲 `[['00bcde20', '00bcde2f']]`

## 命令位置別の参照

- [`00bcddc4`](#insn-00bcddc4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddc8`](#insn-00bcddc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddcc`](#insn-00bcddcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddd8`](#insn-00bcddd8) → `01127b38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcdddc`](#insn-00bcdddc) → [`00bcdde8`](#insn-00bcdde8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcdde4`](#insn-00bcdde4) → [`00bcde20`](#insn-00bcde20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcddf8`](#insn-00bcddf8) → `01127b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcde10`](#insn-00bcde10) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bcde1c`](#insn-00bcde1c) → `01127b38`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bcde20`](#insn-00bcde20) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcde24`](#insn-00bcde24) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcddc4`](#insn-00bcddc4)

~~~json
{
  "source": "00bcddc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddc8`](#insn-00bcddc8)

~~~json
{
  "source": "00bcddc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddcc`](#insn-00bcddcc)

~~~json
{
  "source": "00bcddcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddd8`](#insn-00bcddd8)

~~~json
{
  "source": "00bcddd8",
  "target": "01127b38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b38",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcdddc`](#insn-00bcdddc)

~~~json
{
  "source": "00bcdddc",
  "target": "00bcdde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcdde4`](#insn-00bcdde4)

~~~json
{
  "source": "00bcdde4",
  "target": "00bcde20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcddf8`](#insn-00bcddf8)

~~~json
{
  "source": "00bcddf8",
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
- 参照命令 [`00bcde10`](#insn-00bcde10)

~~~json
{
  "source": "00bcde10",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcde1c`](#insn-00bcde1c)

~~~json
{
  "source": "00bcde1c",
  "target": "01127b38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127b38",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcde20`](#insn-00bcde20)

~~~json
{
  "source": "00bcde20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcde24`](#insn-00bcde24)

~~~json
{
  "source": "00bcde24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
