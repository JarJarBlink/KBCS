# 00b5caac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5c828`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c828.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0036.md#compare-74dfa9258549bcb8d535d5f8ea2280a7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5caac",
  "name": "_ZNK8firebase10LoggerBase11LogMessageVENS_8LogLevelEPKcSt9__va_list",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c6eb66140f0287461ae8eb332e7941bf40da1c115b52a17cff3dec9a89a64e33",
  "source_text_sha256": "c6eb66140f0287461ae8eb332e7941bf40da1c115b52a17cff3dec9a89a64e33",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5caac",
        "00b5cb3f"
      ]
    ],
    "bytes_sha256": "c36f3cfe5cd13465e296d965af9143eed0599ae851d5b7d692c144c28d2c1548",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 910 bytes

~~~c

void _ZNK8firebase10LoggerBase11LogMessageVENS_8LogLevelEPKcSt9__va_list
               (long *param_1,int param_2,undefined8 param_3,undefined8 *param_4)

{
  long lVar1;
  int iVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined8 local_60;
  undefined8 uStack_58;
  undefined8 uStack_50;
  undefined8 uStack_48;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  uVar6 = param_4[1];
  uVar5 = *param_4;
  uVar4 = param_4[3];
  uVar3 = param_4[2];
  iVar2 = (**(code **)(*param_1 + 0x18))();
  if (iVar2 <= param_2) {
    local_60 = uVar5;
    uStack_58 = uVar6;
    uStack_50 = uVar3;
    uStack_48 = uVar4;
    (**(code **)(*param_1 + 0x20))(param_1,param_2,param_3,&local_60);
  }
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5caac"></a> `00b5caac` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b5cab0"></a> `00b5cab0` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b5cab4"></a> `00b5cab4` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b5cab8"></a> `00b5cab8` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b5cabc"></a> `00b5cabc` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b5cac0"></a> `00b5cac0` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b5cac4"></a> `00b5cac4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b5cac8"></a> `00b5cac8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00b5cacc"></a> `00b5cacc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b5cad0"></a> `00b5cad0` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00b5cad4"></a> `00b5cad4` | `a8 83 1d f8` | stur x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00b5cad8"></a> `00b5cad8` | `61 00 40 ad` | ldp q1,q0,[x3] | `FALL_THROUGH`
<a id="insn-00b5cadc"></a> `00b5cadc` | `e1 03 00 ad` | stp q1,q0,[sp] | `FALL_THROUGH`
<a id="insn-00b5cae0"></a> `00b5cae0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b5cae4"></a> `00b5cae4` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b5cae8"></a> `00b5cae8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b5caec"></a> `00b5caec` | `1f 00 15 6b` | cmp w0,w21 | `FALL_THROUGH`
<a id="insn-00b5caf0"></a> `00b5caf0` | `4c 01 00 54` | b.gt 0x00b5cb18 | `CONDITIONAL_JUMP`
<a id="insn-00b5caf4"></a> `00b5caf4` | `e0 07 40 ad` | ldp q0,q1,[sp] | `FALL_THROUGH`
<a id="insn-00b5caf8"></a> `00b5caf8` | `e3 83 00 91` | add x3,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b5cafc"></a> `00b5cafc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b5cb00"></a> `00b5cb00` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00b5cb04"></a> `00b5cb04` | `e0 07 01 ad` | stp q0,q1,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5cb08"></a> `00b5cb08` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00b5cb0c"></a> `00b5cb0c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00b5cb10"></a> `00b5cb10` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00b5cb14"></a> `00b5cb14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b5cb18"></a> `00b5cb18` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b5cb1c"></a> `00b5cb1c` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00b5cb20"></a> `00b5cb20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b5cb24"></a> `00b5cb24` | `c1 00 00 54` | b.ne 0x00b5cb3c | `CONDITIONAL_JUMP`
<a id="insn-00b5cb28"></a> `00b5cb28` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b5cb2c"></a> `00b5cb2c` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b5cb30"></a> `00b5cb30` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b5cb34"></a> `00b5cb34` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b5cb38"></a> `00b5cb38` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b5cb3c"></a> `00b5cb3c` | `b5 f1 03 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5caac`](#insn-00b5caac) 範囲 `[['00b5caac', '00b5caf3']]`
  - `CONDITIONAL_JUMP` [`00b5caf0`](#insn-00b5caf0) → [`00b5cb18`](#insn-00b5cb18)
  - `FALL_THROUGH` [`00b5caf0`](#insn-00b5caf0) → [`00b5caf4`](#insn-00b5caf4)
- ブロック [`00b5caf4`](#insn-00b5caf4) 範囲 `[['00b5caf4', '00b5cb17']]`
  - `FALL_THROUGH` [`00b5cb14`](#insn-00b5cb14) → [`00b5cb18`](#insn-00b5cb18)
- ブロック [`00b5cb18`](#insn-00b5cb18) 範囲 `[['00b5cb18', '00b5cb27']]`
  - `CONDITIONAL_JUMP` [`00b5cb24`](#insn-00b5cb24) → [`00b5cb3c`](#insn-00b5cb3c)
  - `FALL_THROUGH` [`00b5cb24`](#insn-00b5cb24) → [`00b5cb28`](#insn-00b5cb28)
- ブロック [`00b5cb28`](#insn-00b5cb28) 範囲 `[['00b5cb28', '00b5cb3b']]`
- ブロック [`00b5cb3c`](#insn-00b5cb3c) 範囲 `[['00b5cb3c', '00b5cb3f']]`

## 命令位置別の参照

- [`00b5cab0`](#insn-00b5cab0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cab4`](#insn-00b5cab4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cab8`](#insn-00b5cab8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cad4`](#insn-00b5cad4) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cadc`](#insn-00b5cadc) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5caf0`](#insn-00b5caf0) → [`00b5cb18`](#insn-00b5cb18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5caf4`](#insn-00b5caf4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb04`](#insn-00b5cb04) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb1c`](#insn-00b5cb1c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb24`](#insn-00b5cb24) → [`00b5cb3c`](#insn-00b5cb3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb28`](#insn-00b5cb28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb2c`](#insn-00b5cb2c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb30`](#insn-00b5cb30) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb3c`](#insn-00b5cb3c) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5cab0`](#insn-00b5cab0)

~~~json
{
  "source": "00b5cab0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cab4`](#insn-00b5cab4)

~~~json
{
  "source": "00b5cab4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cab8`](#insn-00b5cab8)

~~~json
{
  "source": "00b5cab8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cad4`](#insn-00b5cad4)

~~~json
{
  "source": "00b5cad4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cadc`](#insn-00b5cadc)

~~~json
{
  "source": "00b5cadc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5caf0`](#insn-00b5caf0)

~~~json
{
  "source": "00b5caf0",
  "target": "00b5cb18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5caf4`](#insn-00b5caf4)

~~~json
{
  "source": "00b5caf4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb04`](#insn-00b5cb04)

~~~json
{
  "source": "00b5cb04",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb1c`](#insn-00b5cb1c)

~~~json
{
  "source": "00b5cb1c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb24`](#insn-00b5cb24)

~~~json
{
  "source": "00b5cb24",
  "target": "00b5cb3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb28`](#insn-00b5cb28)

~~~json
{
  "source": "00b5cb28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb2c`](#insn-00b5cb2c)

~~~json
{
  "source": "00b5cb2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb30`](#insn-00b5cb30)

~~~json
{
  "source": "00b5cb30",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb3c`](#insn-00b5cb3c)

~~~json
{
  "source": "00b5cb3c",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
