# 007aacec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `007aabac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aabac.md) · 移動量 `+0x140`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0024.md#compare-89d35c482230a54cb423cbc2b8c81d0e)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007aacec",
  "name": "FUN_007aacec",
  "size": 100,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ca6bf783b321fb03d4fe087669d13c954b4e6ae0c304f63006476a61dea8e944",
  "source_text_sha256": "ca6bf783b321fb03d4fe087669d13c954b4e6ae0c304f63006476a61dea8e944",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007aacec",
        "007aad4b"
      ],
      [
        "007aad78",
        "007aad7b"
      ]
    ],
    "bytes_sha256": "c2fc51d5a140e297d162eb03d440b2f7911a17f5ad91cbbb796af9017821ca62",
    "instruction_count": 25,
    "instruction_bytes": 100,
    "body_bytes": 100,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007ac1cc](../007ac/007ac1cc.md)

## 呼び出し先

- [00aa4748](../00aa4/00aa4748.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59210](../00c59/00c59210.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 440 bytes

~~~c

void FUN_007aacec(undefined8 param_1)

{
  long lVar1;
  ushort local_40 [8];
  void *local_30;
  long local_28;
  
  lVar1 = tpidr_el0;
  local_28 = *(long *)(lVar1 + 0x28);
  local_40[0] = 0;
  FUN_00aa4748(0x6c,param_1,local_40);
  if ((local_40[0] & 1) != 0) {
    _ZdlPv(local_30);
  }
  if (*(long *)(lVar1 + 0x28) == local_28) {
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
<a id="insn-007aacec"></a> `007aacec` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007aacf0"></a> `007aacf0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007aacf4"></a> `007aacf4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007aacf8"></a> `007aacf8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-007aacfc"></a> `007aacfc` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007aad00"></a> `007aad00` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-007aad04"></a> `007aad04` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-007aad08"></a> `007aad08` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007aad0c"></a> `007aad0c` | `ff 03 00 79` | strh wzr,[sp] | `FALL_THROUGH`
<a id="insn-007aad10"></a> `007aad10` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-007aad14"></a> `007aad14` | `80 0d 80 52` | mov w0,#0x6c | `FALL_THROUGH`
<a id="insn-007aad18"></a> `007aad18` | `8c e6 0b 94` | bl 0x00aa4748 | `UNCONDITIONAL_CALL`
<a id="insn-007aad1c"></a> `007aad1c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-007aad20"></a> `007aad20` | `68 00 00 36` | tbz w8,#0x0,0x007aad2c | `CONDITIONAL_JUMP`
<a id="insn-007aad24"></a> `007aad24` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007aad28"></a> `007aad28` | `2e b9 12 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-007aad2c"></a> `007aad2c` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-007aad30"></a> `007aad30` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007aad34"></a> `007aad34` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007aad38"></a> `007aad38` | `01 02 00 54` | b.ne 0x007aad78 | `CONDITIONAL_JUMP`
<a id="insn-007aad3c"></a> `007aad3c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007aad40"></a> `007aad40` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007aad44"></a> `007aad44` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007aad48"></a> `007aad48` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007aad78"></a> `007aad78` | `26 b9 12 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007aacec`](#insn-007aacec) 範囲 `[['007aacec', '007aad23']]`
  - `CONDITIONAL_JUMP` [`007aad20`](#insn-007aad20) → [`007aad2c`](#insn-007aad2c)
  - `FALL_THROUGH` [`007aad20`](#insn-007aad20) → [`007aad24`](#insn-007aad24)
- ブロック [`007aad24`](#insn-007aad24) 範囲 `[['007aad24', '007aad2b']]`
  - `FALL_THROUGH` [`007aad28`](#insn-007aad28) → [`007aad2c`](#insn-007aad2c)
- ブロック [`007aad2c`](#insn-007aad2c) 範囲 `[['007aad2c', '007aad3b']]`
  - `CONDITIONAL_JUMP` [`007aad38`](#insn-007aad38) → [`007aad78`](#insn-007aad78)
  - `FALL_THROUGH` [`007aad38`](#insn-007aad38) → [`007aad3c`](#insn-007aad3c)
- ブロック [`007aad3c`](#insn-007aad3c) 範囲 `[['007aad3c', '007aad4b']]`
- ブロック [`007aad78`](#insn-007aad78) 範囲 `[['007aad78', '007aad7b']]`

## 命令位置別の参照

- [`007aacf0`](#insn-007aacf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aacf4`](#insn-007aacf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad08`](#insn-007aad08) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad0c`](#insn-007aad0c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad18`](#insn-007aad18) → [`00aa4748`](../00aa4/00aa4748.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00aa4748` · 推定シンボル `None` · 推定型 `None`
- [`007aad1c`](#insn-007aad1c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad20`](#insn-007aad20) → [`007aad2c`](#insn-007aad2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad24`](#insn-007aad24) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad28`](#insn-007aad28) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`007aad30`](#insn-007aad30) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad38`](#insn-007aad38) → [`007aad78`](#insn-007aad78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad3c`](#insn-007aad3c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad40`](#insn-007aad40) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007aad78`](#insn-007aad78) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007aacf0`](#insn-007aacf0)

~~~json
{
  "source": "007aacf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aacf4`](#insn-007aacf4)

~~~json
{
  "source": "007aacf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad08`](#insn-007aad08)

~~~json
{
  "source": "007aad08",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad0c`](#insn-007aad0c)

~~~json
{
  "source": "007aad0c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad18`](#insn-007aad18)

~~~json
{
  "source": "007aad18",
  "target": "00aa4748",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007aad1c`](#insn-007aad1c)

~~~json
{
  "source": "007aad1c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad20`](#insn-007aad20)

~~~json
{
  "source": "007aad20",
  "target": "007aad2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad24`](#insn-007aad24)

~~~json
{
  "source": "007aad24",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad28`](#insn-007aad28)

~~~json
{
  "source": "007aad28",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007aad30`](#insn-007aad30)

~~~json
{
  "source": "007aad30",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad38`](#insn-007aad38)

~~~json
{
  "source": "007aad38",
  "target": "007aad78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad3c`](#insn-007aad3c)

~~~json
{
  "source": "007aad3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad40`](#insn-007aad40)

~~~json
{
  "source": "007aad40",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007aad78`](#insn-007aad78)

~~~json
{
  "source": "007aad78",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
