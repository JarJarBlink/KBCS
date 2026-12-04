# 00bcadb8

版: 16.0.3 / arm64-v8a / libnative-lib.so

SO SHA-256: `941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73`

解析リビジョン `9afc4f9e264e1fda` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.2**
  - 採用 · [関数詳細 `00bc9dc4`](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/functions/00bc9/00bc9dc4.md) · 移動量 `+0xff4`
  - [v16.0.2 → v16.0.3 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/0-1/inspection-0036.md#compare-a4ffbc1142583dec491676fae3699c12)
  - [v16.0.2の関数一覧](../../../../../16.0.2/arm64-v8a/baa753547ffc7548d0a9c2fb4bd57b11d39da0f12e2ccd794c51df995544a4f6/README.md)

- **次の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb03c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb03c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0041.md#compare-3f02960d3589f4aca193320da2a75bdc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcadb8",
  "name": "_ZN8firebase6FutureINS_13remote_config10ConfigInfoEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5418a7ba363a030e813aad6945ceb5c31dc1827568d7e4e4bca058fa3bae09e5",
  "source_text_sha256": "5418a7ba363a030e813aad6945ceb5c31dc1827568d7e4e4bca058fa3bae09e5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "legacy_boundary_unverified",
  "index_program_id": null,
  "structure_program_id": "3440b6bda0ebc7fc",
  "analysis_link": "legacy_program_id_unavailable",
  "structure": {
    "ranges": [
      [
        "00bcadb8",
        "00bcae33"
      ]
    ],
    "bytes_sha256": "71265371592b258ee6ae9e68b60f2ee92684b8641b48cc4e025672d22f150b99",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c5e9b0](../00c5e/00c5e9b0.md)

## 呼び出し先

- [00c5bd10](../00c5b/00c5bd10.md)
- [00c5be90](../00c5b/00c5be90.md)
- [00c5bea0](../00c5b/00c5bea0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 853 bytes

~~~c

void _ZN8firebase6FutureINS_13remote_config10ConfigInfoEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
               (long param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  long *plVar2;
  
  _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
  *(undefined8 *)(param_1 + 0x28) = param_2;
  lVar1 = param_1 + 0x30;
  _ZN8firebase12FutureHandleC1ERKS0_(lVar1,param_3);
                    /* try { // try from 00bcadfc to 00ccadff has its CatchHandler @ 00bcaf84 */
  (**(code **)(**(long **)(param_1 + 0x28) + 0x10))(*(long **)(param_1 + 0x28),lVar1);
  _ZN8firebase12FutureHandle6DetachEv(lVar1);
  plVar2 = *(long **)(param_1 + 0x28);
  if (plVar2 != (long *)0x0) {
    (**(code **)(*plVar2 + 0x58))(plVar2,param_1);
  }
                    /* try { // try from 00bcae24 to 00ccae53 has its CatchHandler @ 00bcaf44 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcadb8"></a> `00bcadb8` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcadbc"></a> `00bcadbc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcadc0"></a> `00bcadc0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcadc4"></a> `00bcadc4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcadc8"></a> `00bcadc8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bcadcc"></a> `00bcadcc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcadd0"></a> `00bcadd0` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bcadd4"></a> `00bcadd4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcadd8"></a> `00bcadd8` | `ce 43 02 94` | bl 0x00c5bd10 | `UNCONDITIONAL_CALL`
<a id="insn-00bcaddc"></a> `00bcaddc` | `74 16 00 f9` | str x20,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcade0"></a> `00bcade0` | `74 c2 00 91` | add x20,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bcade4"></a> `00bcade4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcade8"></a> `00bcade8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bcadec"></a> `00bcadec` | `2d 44 02 94` | bl 0x00c5bea0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcadf0"></a> `00bcadf0` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcadf4"></a> `00bcadf4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcadf8"></a> `00bcadf8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bcadfc"></a> `00bcadfc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcae00"></a> `00bcae00` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcae04"></a> `00bcae04` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcae08"></a> `00bcae08` | `22 44 02 94` | bl 0x00c5be90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcae0c"></a> `00bcae0c` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bcae10"></a> `00bcae10` | `a0 00 00 b4` | cbz x0,0x00bcae24 | `CONDITIONAL_JUMP`
<a id="insn-00bcae14"></a> `00bcae14` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcae18"></a> `00bcae18` | `08 2d 40 f9` | ldr x8,[x8, #0x58] | `FALL_THROUGH`
<a id="insn-00bcae1c"></a> `00bcae1c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcae20"></a> `00bcae20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcae24"></a> `00bcae24` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcae28"></a> `00bcae28` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcae2c"></a> `00bcae2c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcae30"></a> `00bcae30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcadb8`](#insn-00bcadb8) 範囲 `[['00bcadb8', '00bcadfb']]`
  - `FALL_THROUGH` [`00bcadf8`](#insn-00bcadf8) → [`00bcadfc`](#insn-00bcadfc)
- ブロック [`00bcadfc`](#insn-00bcadfc) 範囲 `[['00bcadfc', '00bcae13']]`
  - `CONDITIONAL_JUMP` [`00bcae10`](#insn-00bcae10) → [`00bcae24`](#insn-00bcae24)
  - `FALL_THROUGH` [`00bcae10`](#insn-00bcae10) → [`00bcae14`](#insn-00bcae14)
- ブロック [`00bcae14`](#insn-00bcae14) 範囲 `[['00bcae14', '00bcae23']]`
  - `FALL_THROUGH` [`00bcae20`](#insn-00bcae20) → [`00bcae24`](#insn-00bcae24)
- ブロック [`00bcae24`](#insn-00bcae24) 範囲 `[['00bcae24', '00bcae33']]`

## 命令位置別の参照

- [`00bcadb8`](#insn-00bcadb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadbc`](#insn-00bcadbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadc0`](#insn-00bcadc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadd8`](#insn-00bcadd8) → [`00c5bd10`](../00c5b/00c5bd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd10` · 推定シンボル `None` · 推定型 `None`
- [`00bcadec`](#insn-00bcadec) → [`00c5bea0`](../00c5b/00c5bea0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bea0` · 推定シンボル `None` · 推定型 `None`
- [`00bcae08`](#insn-00bcae08) → [`00c5be90`](../00c5b/00c5be90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5be90` · 推定シンボル `None` · 推定型 `None`
- [`00bcae10`](#insn-00bcae10) → [`00bcae24`](#insn-00bcae24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae24`](#insn-00bcae24) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae28`](#insn-00bcae28) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcadb8`](#insn-00bcadb8)

~~~json
{
  "source": "00bcadb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadbc`](#insn-00bcadbc)

~~~json
{
  "source": "00bcadbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadc0`](#insn-00bcadc0)

~~~json
{
  "source": "00bcadc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadd8`](#insn-00bcadd8)

~~~json
{
  "source": "00bcadd8",
  "target": "00c5bd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcadec`](#insn-00bcadec)

~~~json
{
  "source": "00bcadec",
  "target": "00c5bea0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae08`](#insn-00bcae08)

~~~json
{
  "source": "00bcae08",
  "target": "00c5be90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae10`](#insn-00bcae10)

~~~json
{
  "source": "00bcae10",
  "target": "00bcae24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae24`](#insn-00bcae24)

~~~json
{
  "source": "00bcae24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae28`](#insn-00bcae28)

~~~json
{
  "source": "00bcae28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
