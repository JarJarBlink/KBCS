# 00c3ecfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c3ea78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ea78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0088.md#compare-a6abd7bf60e9cfd52f2328a96feb0aa0)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3ecfc",
  "name": "FUN_00c3ecfc",
  "size": 172,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cd845c561d839609a93b0bd718f37bad216516f45d829c97d9e1bb53e484d610",
  "source_text_sha256": "cd845c561d839609a93b0bd718f37bad216516f45d829c97d9e1bb53e484d610",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3ecfc",
        "00c3eda7"
      ]
    ],
    "bytes_sha256": "fcc0cbc748ade1af650ead0a30ad9145f32a1c86280f58447fa3984899015970",
    "instruction_count": 43,
    "instruction_bytes": 172,
    "body_bytes": 172,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c3b48c](../00c3b/00c3b48c.md)

## 呼び出し先

- [00c59350](../00c59/00c59350.md)
- [00c5b350](../00c5b/00c5b350.md)

## 関連文字列（未確認候補）

~~~text
"non-virtual thunk to "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1033 bytes

~~~c

void FUN_00c3ecfc(long param_1,undefined8 *param_2)

{
  undefined8 *puVar1;
  long lVar2;
  undefined8 uVar3;
  void *pvVar4;
  
  pvVar4 = *(void **)(param_1 + 0x1330);
  lVar2 = *(long *)((long)pvVar4 + 8);
  puVar1 = pvVar4;
  if (lVar2 - 0xfc0U < 0xfffffffffffff010) {
    puVar1 = malloc(0x1000);
    if (puVar1 == (void *)0x0) {
                    /* WARNING: Subroutine does not return */
      _ZSt9terminatev();
    }
    lVar2 = 0;
    *puVar1 = pvVar4;
    puVar1[1] = 0;
    *(undefined8 **)(param_1 + 0x1330) = puVar1;
  }
  *(long *)((long)puVar1 + 8) = lVar2 + 0x30;
  uVar3 = *param_2;
  *(undefined ***)((long)puVar1 + lVar2 + 0x10) = &PTR_FUN_00c98880;
  *(undefined1 *)((long)puVar1 + lVar2 + 0x18) = 0x15;
  *(char **)((long)puVar1 + lVar2 + 0x20) = "non-virtual thunk to ";
  *(undefined8 *)((long)puVar1 + lVar2 + 0x28) = 0x15;
  *(ushort *)((long)puVar1 + lVar2 + 0x19) =
       *(ushort *)((long)puVar1 + lVar2 + 0x19) & 0xf000 | 0x540;
  *(undefined8 *)((long)puVar1 + lVar2 + 0x30) = uVar3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3ecfc"></a> `00c3ecfc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3ed00"></a> `00c3ed00` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00c3ed04"></a> `00c3ed04` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3ed08"></a> `00c3ed08` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3ed0c"></a> `00c3ed0c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3ed10"></a> `00c3ed10` | `15 98 49 f9` | ldr x21,[x0, #0x1330] | `FALL_THROUGH`
<a id="insn-00c3ed14"></a> `00c3ed14` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c3ed18"></a> `00c3ed18` | `a8 06 40 f9` | ldr x8,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00c3ed1c"></a> `00c3ed1c` | `09 01 3f d1` | sub x9,x8,#0xfc0 | `FALL_THROUGH`
<a id="insn-00c3ed20"></a> `00c3ed20` | `3f c5 3f b1` | cmn x9,#0xff1 | `FALL_THROUGH`
<a id="insn-00c3ed24"></a> `00c3ed24` | `28 01 00 54` | b.hi 0x00c3ed48 | `CONDITIONAL_JUMP`
<a id="insn-00c3ed28"></a> `00c3ed28` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00c3ed2c"></a> `00c3ed2c` | `00 00 82 52` | mov w0,#0x1000 | `FALL_THROUGH`
<a id="insn-00c3ed30"></a> `00c3ed30` | `88 71 00 94` | bl 0x00c5b350 | `UNCONDITIONAL_CALL`
<a id="insn-00c3ed34"></a> `00c3ed34` | `80 03 00 b4` | cbz x0,0x00c3eda4 | `CONDITIONAL_JUMP`
<a id="insn-00c3ed38"></a> `00c3ed38` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00c3ed3c"></a> `00c3ed3c` | `15 7c 00 a9` | stp x21,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00c3ed40"></a> `00c3ed40` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00c3ed44"></a> `00c3ed44` | `80 9a 09 f9` | str x0,[x20, #0x1330] | `FALL_THROUGH`
<a id="insn-00c3ed48"></a> `00c3ed48` | `09 c1 00 91` | add x9,x8,#0x30 | `FALL_THROUGH`
<a id="insn-00c3ed4c"></a> `00c3ed4c` | `a0 02 08 8b` | add x0,x21,x8 | `FALL_THROUGH`
<a id="insn-00c3ed50"></a> `00c3ed50` | `c8 02 00 d0` | adrp x8,0xc98000 | `FALL_THROUGH`
<a id="insn-00c3ed54"></a> `00c3ed54` | `08 01 22 91` | add x8,x8,#0x880 | `FALL_THROUGH`
<a id="insn-00c3ed58"></a> `00c3ed58` | `a9 06 00 f9` | str x9,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00c3ed5c"></a> `00c3ed5c` | `6a 02 40 f9` | ldr x10,[x19] | `FALL_THROUGH`
<a id="insn-00c3ed60"></a> `00c3ed60` | `08 0c 01 f8` | str x8,[x0, #0x10]! | `FALL_THROUGH`
<a id="insn-00c3ed64"></a> `00c3ed64` | `08 90 40 78` | ldurh w8,[x0, #0x9] | `FALL_THROUGH`
<a id="insn-00c3ed68"></a> `00c3ed68` | `0c a8 80 52` | mov w12,#0x540 | `FALL_THROUGH`
<a id="insn-00c3ed6c"></a> `00c3ed6c` | `a9 02 80 52` | mov w9,#0x15 | `FALL_THROUGH`
<a id="insn-00c3ed70"></a> `00c3ed70` | `4b b3 ff d0` | adrp x11,0x2a8000 | `FALL_THROUGH`
<a id="insn-00c3ed74"></a> `00c3ed74` | `6b 31 28 91` | add x11,x11,#0xa0c | `FALL_THROUGH`
<a id="insn-00c3ed78"></a> `00c3ed78` | `08 0d 14 12` | and w8,w8,#0xf000 | `FALL_THROUGH`
<a id="insn-00c3ed7c"></a> `00c3ed7c` | `09 20 00 39` | strb w9,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00c3ed80"></a> `00c3ed80` | `08 01 0c 2a` | orr w8,w8,w12 | `FALL_THROUGH`
<a id="insn-00c3ed84"></a> `00c3ed84` | `0b 24 01 a9` | stp x11,x9,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00c3ed88"></a> `00c3ed88` | `08 90 00 78` | sturh w8,[x0, #0x9] | `FALL_THROUGH`
<a id="insn-00c3ed8c"></a> `00c3ed8c` | `0a 10 00 f9` | str x10,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00c3ed90"></a> `00c3ed90` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3ed94"></a> `00c3ed94` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3ed98"></a> `00c3ed98` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00c3ed9c"></a> `00c3ed9c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3eda0"></a> `00c3eda0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c3eda4"></a> `00c3eda4` | `6b 69 00 94` | bl 0x00c59350 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c3ecfc`](#insn-00c3ecfc) 範囲 `[['00c3ecfc', '00c3ed27']]`
  - `CONDITIONAL_JUMP` [`00c3ed24`](#insn-00c3ed24) → [`00c3ed48`](#insn-00c3ed48)
  - `FALL_THROUGH` [`00c3ed24`](#insn-00c3ed24) → [`00c3ed28`](#insn-00c3ed28)
- ブロック [`00c3ed28`](#insn-00c3ed28) 範囲 `[['00c3ed28', '00c3ed37']]`
  - `CONDITIONAL_JUMP` [`00c3ed34`](#insn-00c3ed34) → [`00c3eda4`](#insn-00c3eda4)
  - `FALL_THROUGH` [`00c3ed34`](#insn-00c3ed34) → [`00c3ed38`](#insn-00c3ed38)
- ブロック [`00c3ed38`](#insn-00c3ed38) 範囲 `[['00c3ed38', '00c3ed47']]`
  - `FALL_THROUGH` [`00c3ed44`](#insn-00c3ed44) → [`00c3ed48`](#insn-00c3ed48)
- ブロック [`00c3ed48`](#insn-00c3ed48) 範囲 `[['00c3ed48', '00c3eda3']]`
- ブロック [`00c3eda4`](#insn-00c3eda4) 範囲 `[['00c3eda4', '00c3eda7']]`

## 命令位置別の参照

- [`00c3ed00`](#insn-00c3ed00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed04`](#insn-00c3ed04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed08`](#insn-00c3ed08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed24`](#insn-00c3ed24) → [`00c3ed48`](#insn-00c3ed48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed30`](#insn-00c3ed30) → [`00c5b350`](../00c5b/00c5b350.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b350` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed34`](#insn-00c3ed34) → [`00c3eda4`](#insn-00c3eda4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed60`](#insn-00c3ed60) → `00c98880`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00c3ed84`](#insn-00c3ed84) → `002a8a0c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c3ed90`](#insn-00c3ed90) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed94`](#insn-00c3ed94) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ed98`](#insn-00c3ed98) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3eda4`](#insn-00c3eda4) → [`00c59350`](../00c59/00c59350.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59350` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3ed00`](#insn-00c3ed00)

~~~json
{
  "source": "00c3ed00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed04`](#insn-00c3ed04)

~~~json
{
  "source": "00c3ed04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed08`](#insn-00c3ed08)

~~~json
{
  "source": "00c3ed08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed24`](#insn-00c3ed24)

~~~json
{
  "source": "00c3ed24",
  "target": "00c3ed48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed30`](#insn-00c3ed30)

~~~json
{
  "source": "00c3ed30",
  "target": "00c5b350",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3ed34`](#insn-00c3ed34)

~~~json
{
  "source": "00c3ed34",
  "target": "00c3eda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed60`](#insn-00c3ed60)

~~~json
{
  "source": "00c3ed60",
  "target": "00c98880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98880",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c3ed84`](#insn-00c3ed84)

~~~json
{
  "source": "00c3ed84",
  "target": "002a8a0c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8a0c",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "6e6f6e2d7669727475616c207468756e6b20746f2000",
  "capture_start": "002a8a0c",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00c3ed90`](#insn-00c3ed90)

~~~json
{
  "source": "00c3ed90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed94`](#insn-00c3ed94)

~~~json
{
  "source": "00c3ed94",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ed98`](#insn-00c3ed98)

~~~json
{
  "source": "00c3ed98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3eda4`](#insn-00c3eda4)

~~~json
{
  "source": "00c3eda4",
  "target": "00c59350",
  "target_space": "ram",
  "resolution": "function"
}
~~~
