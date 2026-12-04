# 00bdf7cc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdf548`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf548.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-c615f414b0dc04320f9c952246fb8816)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdf7cc",
  "name": "_ZNK8firebase4auth4User12phone_numberEv",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "adb7126e54b817ff902e87274261e46e374ea4e4b03c94f18c59acfbac9c6162",
  "source_text_sha256": "adb7126e54b817ff902e87274261e46e374ea4e4b03c94f18c59acfbac9c6162",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdf7cc",
        "00bdf86f"
      ]
    ],
    "bytes_sha256": "37466f90e3009d84b93c77804f39160dce6e0117bb8e329fd76bf135c9e02d9f",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00497ba4](../00497/00497ba4.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c6c0](../00c5c/00c5c6c0.md)
- [00c5c8f0](../00c5c/00c5c8f0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 797 bytes

~~~c

void _ZNK8firebase4auth4User12phone_numberEv(undefined8 *param_1,long param_2)

{
  undefined8 uVar1;
  ulong uVar2;
  undefined8 *puVar3;
  long lVar4;
  
  puVar3 = *(undefined8 **)(param_2 + 0x98);
  if ((puVar3 == (undefined8 *)0x0) || (lVar4 = puVar3[0x40], lVar4 == 0)) {
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc
              (param_1,&DAT_002a63ce);
    return;
  }
  uVar1 = _ZNK8firebase3App9GetJNIEnvEv(*puVar3);
  lVar4 = FUN_00497ba4(uVar1,lVar4,DAT_01128118);
  uVar2 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(uVar1);
  if ((lVar4 != 0) && ((uVar2 & 1) == 0)) {
    _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(param_1,uVar1,lVar4);
    return;
  }
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdf7cc"></a> `00bdf7cc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdf7d0"></a> `00bdf7d0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf7d4"></a> `00bdf7d4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdf7d8"></a> `00bdf7d8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdf7dc"></a> `00bdf7dc` | `09 4c 40 f9` | ldr x9,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00bdf7e0"></a> `00bdf7e0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdf7e4"></a> `00bdf7e4` | `c9 02 00 b4` | cbz x9,0x00bdf83c | `CONDITIONAL_JUMP`
<a id="insn-00bdf7e8"></a> `00bdf7e8` | `35 01 41 f9` | ldr x21,[x9, #0x200] | `FALL_THROUGH`
<a id="insn-00bdf7ec"></a> `00bdf7ec` | `95 02 00 b4` | cbz x21,0x00bdf83c | `CONDITIONAL_JUMP`
<a id="insn-00bdf7f0"></a> `00bdf7f0` | `20 01 40 f9` | ldr x0,[x9] | `FALL_THROUGH`
<a id="insn-00bdf7f4"></a> `00bdf7f4` | `ef f2 01 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf7f8"></a> `00bdf7f8` | `48 2a 00 b0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdf7fc"></a> `00bdf7fc` | `02 8d 40 f9` | ldr x2,[x8, #0x118] | `FALL_THROUGH`
<a id="insn-00bdf800"></a> `00bdf800` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdf804"></a> `00bdf804` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdf808"></a> `00bdf808` | `e7 e0 e2 97` | bl 0x00497ba4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf80c"></a> `00bdf80c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdf810"></a> `00bdf810` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf814"></a> `00bdf814` | `9f f2 01 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf818"></a> `00bdf818` | `15 02 00 b4` | cbz x21,0x00bdf858 | `CONDITIONAL_JUMP`
<a id="insn-00bdf81c"></a> `00bdf81c` | `e0 01 00 37` | tbnz w0,#0x0,0x00bdf858 | `CONDITIONAL_JUMP`
<a id="insn-00bdf820"></a> `00bdf820` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bdf824"></a> `00bdf824` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf828"></a> `00bdf828` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdf82c"></a> `00bdf82c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf830"></a> `00bdf830` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdf834"></a> `00bdf834` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdf838"></a> `00bdf838` | `a2 f3 01 14` | b 0x00c5c6c0 | `CALL_TERMINATOR`
<a id="insn-00bdf83c"></a> `00bdf83c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdf840"></a> `00bdf840` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdf844"></a> `00bdf844` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf848"></a> `00bdf848` | `21 b6 ff f0` | adrp x1,0x2a6000 | `FALL_THROUGH`
<a id="insn-00bdf84c"></a> `00bdf84c` | `21 38 0f 91` | add x1,x1,#0x3ce | `FALL_THROUGH`
<a id="insn-00bdf850"></a> `00bdf850` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdf854"></a> `00bdf854` | `27 f4 01 14` | b 0x00c5c8f0 | `CALL_TERMINATOR`
<a id="insn-00bdf858"></a> `00bdf858` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bdf85c"></a> `00bdf85c` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf860"></a> `00bdf860` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdf864"></a> `00bdf864` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdf868"></a> `00bdf868` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdf86c"></a> `00bdf86c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdf7cc`](#insn-00bdf7cc) 範囲 `[['00bdf7cc', '00bdf7e7']]`
  - `CONDITIONAL_JUMP` [`00bdf7e4`](#insn-00bdf7e4) → [`00bdf83c`](#insn-00bdf83c)
  - `FALL_THROUGH` [`00bdf7e4`](#insn-00bdf7e4) → [`00bdf7e8`](#insn-00bdf7e8)
- ブロック [`00bdf7e8`](#insn-00bdf7e8) 範囲 `[['00bdf7e8', '00bdf7ef']]`
  - `CONDITIONAL_JUMP` [`00bdf7ec`](#insn-00bdf7ec) → [`00bdf83c`](#insn-00bdf83c)
  - `FALL_THROUGH` [`00bdf7ec`](#insn-00bdf7ec) → [`00bdf7f0`](#insn-00bdf7f0)
- ブロック [`00bdf7f0`](#insn-00bdf7f0) 範囲 `[['00bdf7f0', '00bdf81b']]`
  - `CONDITIONAL_JUMP` [`00bdf818`](#insn-00bdf818) → [`00bdf858`](#insn-00bdf858)
  - `FALL_THROUGH` [`00bdf818`](#insn-00bdf818) → [`00bdf81c`](#insn-00bdf81c)
- ブロック [`00bdf81c`](#insn-00bdf81c) 範囲 `[['00bdf81c', '00bdf81f']]`
  - `CONDITIONAL_JUMP` [`00bdf81c`](#insn-00bdf81c) → [`00bdf858`](#insn-00bdf858)
  - `FALL_THROUGH` [`00bdf81c`](#insn-00bdf81c) → [`00bdf820`](#insn-00bdf820)
- ブロック [`00bdf820`](#insn-00bdf820) 範囲 `[['00bdf820', '00bdf83b']]`
- ブロック [`00bdf83c`](#insn-00bdf83c) 範囲 `[['00bdf83c', '00bdf857']]`
- ブロック [`00bdf858`](#insn-00bdf858) 範囲 `[['00bdf858', '00bdf86f']]`

## 命令位置別の参照

- [`00bdf7cc`](#insn-00bdf7cc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7d0`](#insn-00bdf7d0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7d4`](#insn-00bdf7d4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7e4`](#insn-00bdf7e4) → [`00bdf83c`](#insn-00bdf83c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7ec`](#insn-00bdf7ec) → [`00bdf83c`](#insn-00bdf83c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7f4`](#insn-00bdf7f4) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf7fc`](#insn-00bdf7fc) → `01128118`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdf808`](#insn-00bdf808) → [`00497ba4`](../00497/00497ba4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00497ba4` · 推定シンボル `None` · 推定型 `None`
- [`00bdf814`](#insn-00bdf814) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdf818`](#insn-00bdf818) → [`00bdf858`](#insn-00bdf858) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf81c`](#insn-00bdf81c) → [`00bdf858`](#insn-00bdf858) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf828`](#insn-00bdf828) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf82c`](#insn-00bdf82c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf838`](#insn-00bdf838) → [`00c5c6c0`](../00c5c/00c5c6c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c6c0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf840`](#insn-00bdf840) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf844`](#insn-00bdf844) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf84c`](#insn-00bdf84c) → `002a63ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdf854`](#insn-00bdf854) → [`00c5c8f0`](../00c5c/00c5c8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf860`](#insn-00bdf860) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf864`](#insn-00bdf864) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdf7cc`](#insn-00bdf7cc)

~~~json
{
  "source": "00bdf7cc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf7d0`](#insn-00bdf7d0)

~~~json
{
  "source": "00bdf7d0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf7d4`](#insn-00bdf7d4)

~~~json
{
  "source": "00bdf7d4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf7e4`](#insn-00bdf7e4)

~~~json
{
  "source": "00bdf7e4",
  "target": "00bdf83c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf7ec`](#insn-00bdf7ec)

~~~json
{
  "source": "00bdf7ec",
  "target": "00bdf83c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf7f4`](#insn-00bdf7f4)

~~~json
{
  "source": "00bdf7f4",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf7fc`](#insn-00bdf7fc)

~~~json
{
  "source": "00bdf7fc",
  "target": "01128118",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128118",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdf808`](#insn-00bdf808)

~~~json
{
  "source": "00bdf808",
  "target": "00497ba4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf814`](#insn-00bdf814)

~~~json
{
  "source": "00bdf814",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf818`](#insn-00bdf818)

~~~json
{
  "source": "00bdf818",
  "target": "00bdf858",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf81c`](#insn-00bdf81c)

~~~json
{
  "source": "00bdf81c",
  "target": "00bdf858",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf828`](#insn-00bdf828)

~~~json
{
  "source": "00bdf828",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf82c`](#insn-00bdf82c)

~~~json
{
  "source": "00bdf82c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf838`](#insn-00bdf838)

~~~json
{
  "source": "00bdf838",
  "target": "00c5c6c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf840`](#insn-00bdf840)

~~~json
{
  "source": "00bdf840",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf844`](#insn-00bdf844)

~~~json
{
  "source": "00bdf844",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf84c`](#insn-00bdf84c)

~~~json
{
  "source": "00bdf84c",
  "target": "002a63ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63ce",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "bytes": "00",
  "capture_start": "002a63ce",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdf854`](#insn-00bdf854)

~~~json
{
  "source": "00bdf854",
  "target": "00c5c8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf860`](#insn-00bdf860)

~~~json
{
  "source": "00bdf860",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf864`](#insn-00bdf864)

~~~json
{
  "source": "00bdf864",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
