# 00bfbad8

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfb854`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb854.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-fbc433d32d3b1305c60b4de860a44957)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbad8",
  "name": "_ZNSt6__ndk111this_thread9sleep_forERKNS_6chrono8durationIxNS_5ratioILl1ELl1000000000EEEEE",
  "size": 128,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "67edc07bcdb8f0cd2c53f19b244e2cf4c4b7e3f4f511235fa620a32314582a6c",
  "source_text_sha256": "67edc07bcdb8f0cd2c53f19b244e2cf4c4b7e3f4f511235fa620a32314582a6c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbad8",
        "00bfbb57"
      ]
    ],
    "bytes_sha256": "f0802dfab35c655e11b5f97b4d255df7dde4bc9615fae843cf5b21da660649bc",
    "instruction_count": 32,
    "instruction_bytes": 128,
    "body_bytes": 128,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c597c0](../00c59/00c597c0.md)

## 呼び出し先

- [00c593f0](../00c59/00c593f0.md)
- [00c5f5d0](../00c5f/00c5f5d0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 548 bytes

~~~c

void _ZNSt6__ndk111this_thread9sleep_forERKNS_6chrono8durationIxNS_5ratioILl1ELl1000000000EEEEE
               (ulong *param_1)

{
  int iVar1;
  int *piVar2;
  timespec local_20;
  
  local_20.tv_nsec = *param_1;
  if (0 < local_20.tv_nsec) {
    local_20.tv_sec = (ulong)local_20.tv_nsec / 1000000000;
    local_20.tv_nsec = (ulong)local_20.tv_nsec % 1000000000;
    do {
      iVar1 = nanosleep(&local_20,&local_20);
      if (iVar1 != -1) {
        return;
      }
      piVar2 = (int *)__errno();
    } while (*piVar2 == 4);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbad8"></a> `00bfbad8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfbadc"></a> `00bfbadc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfbae0"></a> `00bfbae0` | `1f 05 00 f1` | cmp x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbae4"></a> `00bfbae4` | `8b 03 00 54` | b.lt 0x00bfbb54 | `CONDITIONAL_JUMP`
<a id="insn-00bfbae8"></a> `00bfbae8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbaec"></a> `00bfbaec` | `ff 83 00 d1` | sub sp,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbaf0"></a> `00bfbaf0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbaf4"></a> `00bfbaf4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfbaf8"></a> `00bfbaf8` | `6a 4a 8b d2` | mov x10,#0x5a53 | `FALL_THROUGH`
<a id="insn-00bfbafc"></a> `00bfbafc` | `09 fd 49 d3` | lsr x9,x8,#0x9 | `FALL_THROUGH`
<a id="insn-00bfbb00"></a> `00bfbb00` | `6a 13 b4 f2` | movk x10,#0xa09b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfbb04"></a> `00bfbb04` | `ea 05 d7 f2` | movk x10,#0xb82f, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfbb08"></a> `00bfbb08` | `8a 08 e0 f2` | movk x10,#0x44, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfbb0c"></a> `00bfbb0c` | `29 7d ca 9b` | umulh x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00bfbb10"></a> `00bfbb10` | `ea 3f 99 92` | mov x10,#-0xca00 | `FALL_THROUGH`
<a id="insn-00bfbb14"></a> `00bfbb14` | `aa 8c b8 f2` | movk x10,#0xc465, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfbb18"></a> `00bfbb18` | `29 fd 4b d3` | lsr x9,x9,#0xb | `FALL_THROUGH`
<a id="insn-00bfbb1c"></a> `00bfbb1c` | `28 21 0a 9b` | madd x8,x9,x10,x8 | `FALL_THROUGH`
<a id="insn-00bfbb20"></a> `00bfbb20` | `e9 23 00 a9` | stp x9,x8,[sp] | `FALL_THROUGH`
<a id="insn-00bfbb24"></a> `00bfbb24` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfbb28"></a> `00bfbb28` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bfbb2c"></a> `00bfbb2c` | `a9 8e 01 94` | bl 0x00c5f5d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbb30"></a> `00bfbb30` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbb34"></a> `00bfbb34` | `a1 00 00 54` | b.ne 0x00bfbb48 | `CONDITIONAL_JUMP`
<a id="insn-00bfbb38"></a> `00bfbb38` | `2e 76 01 94` | bl 0x00c593f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbb3c"></a> `00bfbb3c` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfbb40"></a> `00bfbb40` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfbb44"></a> `00bfbb44` | `00 ff ff 54` | b.eq 0x00bfbb24 | `CONDITIONAL_JUMP`
<a id="insn-00bfbb48"></a> `00bfbb48` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbb4c"></a> `00bfbb4c` | `ff 83 00 91` | add sp,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbb50"></a> `00bfbb50` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfbb54"></a> `00bfbb54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbad8`](#insn-00bfbad8) 範囲 `[['00bfbad8', '00bfbae7']]`
  - `CONDITIONAL_JUMP` [`00bfbae4`](#insn-00bfbae4) → [`00bfbb54`](#insn-00bfbb54)
  - `FALL_THROUGH` [`00bfbae4`](#insn-00bfbae4) → [`00bfbae8`](#insn-00bfbae8)
- ブロック [`00bfbae8`](#insn-00bfbae8) 範囲 `[['00bfbae8', '00bfbb23']]`
  - `FALL_THROUGH` [`00bfbb20`](#insn-00bfbb20) → [`00bfbb24`](#insn-00bfbb24)
- ブロック [`00bfbb24`](#insn-00bfbb24) 範囲 `[['00bfbb24', '00bfbb37']]`
  - `CONDITIONAL_JUMP` [`00bfbb34`](#insn-00bfbb34) → [`00bfbb48`](#insn-00bfbb48)
  - `FALL_THROUGH` [`00bfbb34`](#insn-00bfbb34) → [`00bfbb38`](#insn-00bfbb38)
- ブロック [`00bfbb38`](#insn-00bfbb38) 範囲 `[['00bfbb38', '00bfbb47']]`
  - `CONDITIONAL_JUMP` [`00bfbb44`](#insn-00bfbb44) → [`00bfbb24`](#insn-00bfbb24)
  - `FALL_THROUGH` [`00bfbb44`](#insn-00bfbb44) → [`00bfbb48`](#insn-00bfbb48)
- ブロック [`00bfbb48`](#insn-00bfbb48) 範囲 `[['00bfbb48', '00bfbb53']]`
  - `FALL_THROUGH` [`00bfbb50`](#insn-00bfbb50) → [`00bfbb54`](#insn-00bfbb54)
- ブロック [`00bfbb54`](#insn-00bfbb54) 範囲 `[['00bfbb54', '00bfbb57']]`

## 命令位置別の参照

- [`00bfbae4`](#insn-00bfbae4) → [`00bfbb54`](#insn-00bfbb54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbaf0`](#insn-00bfbaf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb20`](#insn-00bfbb20) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb2c`](#insn-00bfbb2c) → [`00c5f5d0`](../00c5f/00c5f5d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f5d0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb34`](#insn-00bfbb34) → [`00bfbb48`](#insn-00bfbb48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb38`](#insn-00bfbb38) → [`00c593f0`](../00c59/00c593f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593f0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb44`](#insn-00bfbb44) → [`00bfbb24`](#insn-00bfbb24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbb48`](#insn-00bfbb48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbae4`](#insn-00bfbae4)

~~~json
{
  "source": "00bfbae4",
  "target": "00bfbb54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbaf0`](#insn-00bfbaf0)

~~~json
{
  "source": "00bfbaf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbb20`](#insn-00bfbb20)

~~~json
{
  "source": "00bfbb20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbb2c`](#insn-00bfbb2c)

~~~json
{
  "source": "00bfbb2c",
  "target": "00c5f5d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbb34`](#insn-00bfbb34)

~~~json
{
  "source": "00bfbb34",
  "target": "00bfbb48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbb38`](#insn-00bfbb38)

~~~json
{
  "source": "00bfbb38",
  "target": "00c593f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbb44`](#insn-00bfbb44)

~~~json
{
  "source": "00bfbb44",
  "target": "00bfbb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbb48`](#insn-00bfbb48)

~~~json
{
  "source": "00bfbb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
