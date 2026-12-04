# 00bc2dec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bc2b68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0078.md#compare-99ac0acda329fd010ff1915adaa4e474)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc2dec",
  "name": "_INIT_288",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "33608ef563a50840780261dcf0e1827332a97f857b766de4cf6aba3c888eab30",
  "source_text_sha256": "33608ef563a50840780261dcf0e1827332a97f857b766de4cf6aba3c888eab30",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc2dec",
        "00bc2e57"
      ]
    ],
    "bytes_sha256": "737de82f01b79484bc70662cfb9dc74951df4fae173048a74f49bd6b9f0d5d39",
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

- [00c59160](../00c59/00c59160.md)
- [00c5bfb0](../00c5b/00c5bfb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 605 bytes

~~~c

void _INIT_288(void)

{
  undefined *puVar1;
  undefined8 *puVar2;
  
  puVar1 = PTR__ZN8firebase13remote_config5g_rcsE_00c9cc68;
  puVar2 = (undefined8 *)(PTR__ZN8firebase13remote_config5g_rcsE_00c9cc68 + 8);
  *puVar2 = 0;
  *(undefined8 *)(puVar1 + 0x10) = 0;
  *(undefined8 **)puVar1 = puVar2;
  __cxa_atexit(FUN_00bc2658,puVar1,&PTR_LOOP_00c642c0);
  puVar1 = PTR__ZN8firebase13remote_config10g_rc_mutexE_00c9cc60;
  _ZN8firebase5MutexC1ENS0_4ModeE(PTR__ZN8firebase13remote_config10g_rc_mutexE_00c9cc60,1);
  __cxa_atexit(PTR__ZN8firebase5MutexD1Ev_00c9c9a8,puVar1,&PTR_LOOP_00c642c0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc2dec"></a> `00bc2dec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc2df0"></a> `00bc2df0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc2df4"></a> `00bc2df4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc2df8"></a> `00bc2df8` | `c1 06 00 d0` | adrp x1,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bc2dfc"></a> `00bc2dfc` | `21 34 46 f9` | ldr x1,[x1, #0xc68] | `FALL_THROUGH`
<a id="insn-00bc2e00"></a> `00bc2e00` | `13 05 00 d0` | adrp x19,0xc64000 | `FALL_THROUGH`
<a id="insn-00bc2e04"></a> `00bc2e04` | `00 00 00 90` | adrp x0,0xbc2000 | `FALL_THROUGH`
<a id="insn-00bc2e08"></a> `00bc2e08` | `73 02 0b 91` | add x19,x19,#0x2c0 | `FALL_THROUGH`
<a id="insn-00bc2e0c"></a> `00bc2e0c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bc2e10"></a> `00bc2e10` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00bc2e14"></a> `00bc2e14` | `00 60 19 91` | add x0,x0,#0x658 | `FALL_THROUGH`
<a id="insn-00bc2e18"></a> `00bc2e18` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bc2e1c"></a> `00bc2e1c` | `3f 08 00 f9` | str xzr,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00bc2e20"></a> `00bc2e20` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-00bc2e24"></a> `00bc2e24` | `cf 58 02 94` | bl 0x00c59160 | `UNCONDITIONAL_CALL`
<a id="insn-00bc2e28"></a> `00bc2e28` | `d4 06 00 d0` | adrp x20,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bc2e2c"></a> `00bc2e2c` | `94 32 46 f9` | ldr x20,[x20, #0xc60] | `FALL_THROUGH`
<a id="insn-00bc2e30"></a> `00bc2e30` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bc2e34"></a> `00bc2e34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc2e38"></a> `00bc2e38` | `5e 64 02 94` | bl 0x00c5bfb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc2e3c"></a> `00bc2e3c` | `c0 06 00 d0` | adrp x0,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bc2e40"></a> `00bc2e40` | `00 d4 44 f9` | ldr x0,[x0, #0x9a8] | `FALL_THROUGH`
<a id="insn-00bc2e44"></a> `00bc2e44` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc2e48"></a> `00bc2e48` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bc2e4c"></a> `00bc2e4c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bc2e50"></a> `00bc2e50` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc2e54"></a> `00bc2e54` | `c3 58 02 14` | b 0x00c59160 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc2dec`](#insn-00bc2dec) 範囲 `[['00bc2dec', '00bc2e57']]`

## 命令位置別の参照

- [`00bc2dec`](#insn-00bc2dec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2df0`](#insn-00bc2df0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2dfc`](#insn-00bc2dfc) → `00c9cc68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc2dfc`](#insn-00bc2dfc) → `01127778`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config5g_rcsE` · 推定型 `undefined8`
- [`00bc2e10`](#insn-00bc2e10) → `01127780`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc2e14`](#insn-00bc2e14) → [`00bc2658`](00bc2658.md) · `PARAM` · `ANALYSIS` · 関数 `00bc2658` · 推定シンボル `None` · 推定型 `None`
- [`00bc2e18`](#insn-00bc2e18) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc2e1c`](#insn-00bc2e1c) → `01127788`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc2e20`](#insn-00bc2e20) → `01127778`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config5g_rcsE` · 推定型 `undefined8`
- [`00bc2e20`](#insn-00bc2e20) → `01127780`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc2e24`](#insn-00bc2e24) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`
- [`00bc2e2c`](#insn-00bc2e2c) → `00c9cc60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc2e34`](#insn-00bc2e34) → `01127790`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config10g_rc_mutexE` · 推定型 `undefined1[40]`
- [`00bc2e38`](#insn-00bc2e38) → [`00c5bfb0`](../00c5b/00c5bfb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfb0` · 推定シンボル `None` · 推定型 `None`
- [`00bc2e40`](#insn-00bc2e40) → `00c9c9a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc2e40`](#insn-00bc2e40) → [`00b66824`](../00b66/00b66824.md) · `PARAM` · `ANALYSIS` · 関数 `00b66824` · 推定シンボル `_ZN8firebase5MutexD1Ev` · 推定型 `None`
- [`00bc2e44`](#insn-00bc2e44) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc2e48`](#insn-00bc2e48) → `01127790`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config10g_rc_mutexE` · 推定型 `undefined1[40]`
- [`00bc2e4c`](#insn-00bc2e4c) → `00c642c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc2e54`](#insn-00bc2e54) → [`00c59160`](../00c59/00c59160.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59160` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc2dec`](#insn-00bc2dec)

~~~json
{
  "source": "00bc2dec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2df0`](#insn-00bc2df0)

~~~json
{
  "source": "00bc2df0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2dfc`](#insn-00bc2dfc)

~~~json
{
  "source": "00bc2dfc",
  "target": "00c9cc68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cc68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc2dfc`](#insn-00bc2dfc)

~~~json
{
  "source": "00bc2dfc",
  "target": "01127778",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127778",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e10`](#insn-00bc2e10)

~~~json
{
  "source": "00bc2e10",
  "target": "01127780",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127780",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e14`](#insn-00bc2e14)

~~~json
{
  "source": "00bc2e14",
  "target": "00bc2658",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2e18`](#insn-00bc2e18)

~~~json
{
  "source": "00bc2e18",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc2e1c`](#insn-00bc2e1c)

~~~json
{
  "source": "00bc2e1c",
  "target": "01127788",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127788",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e20`](#insn-00bc2e20)

~~~json
{
  "source": "00bc2e20",
  "target": "01127778",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127778",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e20`](#insn-00bc2e20)

~~~json
{
  "source": "00bc2e20",
  "target": "01127780",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127780",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e24`](#insn-00bc2e24)

~~~json
{
  "source": "00bc2e24",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2e2c`](#insn-00bc2e2c)

~~~json
{
  "source": "00bc2e2c",
  "target": "00c9cc60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cc60",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc2e34`](#insn-00bc2e34)

~~~json
{
  "source": "00bc2e34",
  "target": "01127790",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127790",
  "offset": 0,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e38`](#insn-00bc2e38)

~~~json
{
  "source": "00bc2e38",
  "target": "00c5bfb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2e40`](#insn-00bc2e40)

~~~json
{
  "source": "00bc2e40",
  "target": "00c9c9a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9c9a8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc2e40`](#insn-00bc2e40)

~~~json
{
  "source": "00bc2e40",
  "target": "00b66824",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc2e44`](#insn-00bc2e44)

~~~json
{
  "source": "00bc2e44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc2e48`](#insn-00bc2e48)

~~~json
{
  "source": "00bc2e48",
  "target": "01127790",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127790",
  "offset": 0,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc2e4c`](#insn-00bc2e4c)

~~~json
{
  "source": "00bc2e4c",
  "target": "00c642c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c642c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc2e54`](#insn-00bc2e54)

~~~json
{
  "source": "00bc2e54",
  "target": "00c59160",
  "target_space": "ram",
  "resolution": "function"
}
~~~
