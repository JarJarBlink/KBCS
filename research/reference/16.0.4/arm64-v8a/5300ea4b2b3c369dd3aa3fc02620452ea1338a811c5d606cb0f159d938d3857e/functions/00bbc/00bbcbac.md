# 00bbcbac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbc928`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc928.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-c3689bfe54cd933fb3c7213ab63cedb6)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbcbac",
  "name": "_ZN8firebase9messaging19SubscribeLastResultEv",
  "size": 168,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f32ebbe3677db7b268aa74472d3bbbc452bae06ddf0fa61d5be76c78b2b7ff32",
  "source_text_sha256": "f32ebbe3677db7b268aa74472d3bbbc452bae06ddf0fa61d5be76c78b2b7ff32",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbcbac",
        "00bbcc53"
      ]
    ],
    "bytes_sha256": "f9bc92a4bb0a7e811ab3b8abcdecb199fcbfee1fbf989a69ac9cd2afd2ac2a00",
    "instruction_count": 42,
    "instruction_bytes": 168,
    "body_bytes": 168,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5bf10](../00c5b/00c5bf10.md)
- [00c5bfa0](../00c5b/00c5bfa0.md)
- [00c5c080](../00c5c/00c5c080.md)
- [00c5c140](../00c5c/00c5c140.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5e5a0](../00c5e/00c5e5a0.md)

## 関連文字列（未確認候補）

~~~text
"internal::IsInitialized()"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1119 bytes

~~~c

void _ZN8firebase9messaging19SubscribeLastResultEv(long param_1)

{
  long lVar1;
  long lVar2;
  
  if (DAT_011276a0 == 0) {
    _ZN8firebase9LogAssertEPKcz("internal::IsInitialized()");
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
    lVar1 = _ZN8firebase9messaging10FutureData3GetEv();
    _ZN8firebase5Mutex7AcquireEv(lVar1 + 8);
    lVar2 = *(long *)(lVar1 + 0x50);
    _ZN8firebase5Mutex7ReleaseEv(lVar1 + 8);
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC2Ev(param_1 + 0x30);
    _ZN8firebase10FutureBaseaSERKS0_(param_1,lVar2 + 0x40);
                    /* catch() { ... } // from try @ 00bbd154 with catch @ 00bbcc14
                       catch() { ... } // from try @ 00bbd3f4 with catch @ 00bbcc14
                       catch() { ... } // from try @ 00bbd8d4 with catch @ 00bbcc14
                       catch() { ... } // from try @ 00bbda2c with catch @ 00bbcc14 */
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbcbac"></a> `00bbcbac` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbcbb0"></a> `00bbcbb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcbb4"></a> `00bbcbb4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcbb8"></a> `00bbcbb8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbcbbc"></a> `00bbcbbc` | `49 2b 00 f0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbcbc0"></a> `00bbcbc0` | `29 51 43 f9` | ldr x9,[x9, #0x6a0] | `FALL_THROUGH`
<a id="insn-00bbcbc4"></a> `00bbcbc4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bbcbc8"></a> `00bbcbc8` | `89 02 00 b4` | cbz x9,0x00bbcc18 | `CONDITIONAL_JUMP`
<a id="insn-00bbcbcc"></a> `00bbcbcc` | `75 86 02 94` | bl 0x00c5e5a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcbd0"></a> `00bbcbd0` | `15 20 00 91` | add x21,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bbcbd4"></a> `00bbcbd4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbcbd8"></a> `00bbcbd8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbcbdc"></a> `00bbcbdc` | `55 7c 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcbe0"></a> `00bbcbe0` | `96 2a 40 f9` | ldr x22,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00bbcbe4"></a> `00bbcbe4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbcbe8"></a> `00bbcbe8` | `56 7c 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcbec"></a> `00bbcbec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbcbf0"></a> `00bbcbf0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bbcbf4"></a> `00bbcbf4` | `eb 7c 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcbf8"></a> `00bbcbf8` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bbcbfc"></a> `00bbcbfc` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bbcc00"></a> `00bbcc00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbcc04"></a> `00bbcc04` | `4f 7d 02 94` | bl 0x00c5c140 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcc08"></a> `00bbcc08` | `c1 02 01 91` | add x1,x22,#0x40 | `FALL_THROUGH`
<a id="insn-00bbcc0c"></a> `00bbcc0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbcc10"></a> `00bbcc10` | `1c 7d 02 94` | bl 0x00c5c080 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcc14"></a> `00bbcc14` | `0c 00 00 14` | b 0x00bbcc44 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbcc18"></a> `00bbcc18` | `20 b7 ff d0` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbcc1c"></a> `00bbcc1c` | `00 20 24 91` | add x0,x0,#0x908 | `FALL_THROUGH`
<a id="insn-00bbcc20"></a> `00bbcc20` | `c4 7d 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcc24"></a> `00bbcc24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbcc28"></a> `00bbcc28` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bbcc2c"></a> `00bbcc2c` | `dd 7c 02 94` | bl 0x00c5bfa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcc30"></a> `00bbcc30` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bbcc34"></a> `00bbcc34` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bbcc38"></a> `00bbcc38` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bbcc3c"></a> `00bbcc3c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbcc40"></a> `00bbcc40` | `b4 7c 02 94` | bl 0x00c5bf10 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcc44"></a> `00bbcc44` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcc48"></a> `00bbcc48` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcc4c"></a> `00bbcc4c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbcc50"></a> `00bbcc50` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbcbac`](#insn-00bbcbac) 範囲 `[['00bbcbac', '00bbcbcb']]`
  - `CONDITIONAL_JUMP` [`00bbcbc8`](#insn-00bbcbc8) → [`00bbcc18`](#insn-00bbcc18)
  - `FALL_THROUGH` [`00bbcbc8`](#insn-00bbcbc8) → [`00bbcbcc`](#insn-00bbcbcc)
- ブロック [`00bbcbcc`](#insn-00bbcbcc) 範囲 `[['00bbcbcc', '00bbcc13']]`
  - `FALL_THROUGH` [`00bbcc10`](#insn-00bbcc10) → [`00bbcc14`](#insn-00bbcc14)
- ブロック [`00bbcc14`](#insn-00bbcc14) 範囲 `[['00bbcc14', '00bbcc17']]`
  - `UNCONDITIONAL_JUMP` [`00bbcc14`](#insn-00bbcc14) → [`00bbcc44`](#insn-00bbcc44)
- ブロック [`00bbcc18`](#insn-00bbcc18) 範囲 `[['00bbcc18', '00bbcc43']]`
  - `FALL_THROUGH` [`00bbcc40`](#insn-00bbcc40) → [`00bbcc44`](#insn-00bbcc44)
- ブロック [`00bbcc44`](#insn-00bbcc44) 範囲 `[['00bbcc44', '00bbcc53']]`

## 命令位置別の参照

- [`00bbcbac`](#insn-00bbcbac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbb0`](#insn-00bbcbb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbb4`](#insn-00bbcbb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbc0`](#insn-00bbcbc0) → `011276a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbcbc8`](#insn-00bbcbc8) → [`00bbcc18`](#insn-00bbcc18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbcc`](#insn-00bbcbcc) → [`00c5e5a0`](../00c5e/00c5e5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e5a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbdc`](#insn-00bbcbdc) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbe8`](#insn-00bbcbe8) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbcbf4`](#insn-00bbcbf4) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc04`](#insn-00bbcc04) → [`00c5c140`](../00c5c/00c5c140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c140` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc10`](#insn-00bbcc10) → [`00c5c080`](../00c5c/00c5c080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c080` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc14`](#insn-00bbcc14) → [`00bbcc44`](#insn-00bbcc44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc1c`](#insn-00bbcc1c) → `002a2908`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbcc20`](#insn-00bbcc20) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc2c`](#insn-00bbcc2c) → [`00c5bfa0`](../00c5b/00c5bfa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfa0` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc40`](#insn-00bbcc40) → [`00c5bf10`](../00c5b/00c5bf10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bf10` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc44`](#insn-00bbcc44) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcc48`](#insn-00bbcc48) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbcbac`](#insn-00bbcbac)

~~~json
{
  "source": "00bbcbac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcbb0`](#insn-00bbcbb0)

~~~json
{
  "source": "00bbcbb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcbb4`](#insn-00bbcbb4)

~~~json
{
  "source": "00bbcbb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcbc0`](#insn-00bbcbc0)

~~~json
{
  "source": "00bbcbc0",
  "target": "011276a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbcbc8`](#insn-00bbcbc8)

~~~json
{
  "source": "00bbcbc8",
  "target": "00bbcc18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcbcc`](#insn-00bbcbcc)

~~~json
{
  "source": "00bbcbcc",
  "target": "00c5e5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcbdc`](#insn-00bbcbdc)

~~~json
{
  "source": "00bbcbdc",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcbe8`](#insn-00bbcbe8)

~~~json
{
  "source": "00bbcbe8",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcbf4`](#insn-00bbcbf4)

~~~json
{
  "source": "00bbcbf4",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc04`](#insn-00bbcc04)

~~~json
{
  "source": "00bbcc04",
  "target": "00c5c140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc10`](#insn-00bbcc10)

~~~json
{
  "source": "00bbcc10",
  "target": "00c5c080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc14`](#insn-00bbcc14)

~~~json
{
  "source": "00bbcc14",
  "target": "00bbcc44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcc1c`](#insn-00bbcc1c)

~~~json
{
  "source": "00bbcc1c",
  "target": "002a2908",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2908",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "696e7465726e616c3a3a4973496e697469616c697a6564282900",
  "capture_start": "002a2908",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbcc20`](#insn-00bbcc20)

~~~json
{
  "source": "00bbcc20",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc2c`](#insn-00bbcc2c)

~~~json
{
  "source": "00bbcc2c",
  "target": "00c5bfa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc40`](#insn-00bbcc40)

~~~json
{
  "source": "00bbcc40",
  "target": "00c5bf10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcc44`](#insn-00bbcc44)

~~~json
{
  "source": "00bbcc44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcc48`](#insn-00bbcc48)

~~~json
{
  "source": "00bbcc48",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
