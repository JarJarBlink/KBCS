# 00bfadb4

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfab30`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfab30.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-9fdc3df06f6f7830d040b1d317077c3c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfadb4",
  "name": "_ZNSt6__ndk117__assoc_sub_state4waitEv",
  "size": 164,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e2e3edbfed554ca8e01c5074d7d9852b6e33a8b755cfb1a18c63833a17da9c76",
  "source_text_sha256": "e2e3edbfed554ca8e01c5074d7d9852b6e33a8b755cfb1a18c63833a17da9c76",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfadb4",
        "00bfae57"
      ]
    ],
    "bytes_sha256": "0673189aa56adbe0e5e67dc1885aa39d1b93ad1fd9a10d9425cfd29093b91df2",
    "instruction_count": 41,
    "instruction_bytes": 164,
    "body_bytes": 164,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c59860](../00c59/00c59860.md)

## 呼び出し先

- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)
- [00c597b0](../00c59/00c597b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 929 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state4waitEv(long *param_1)

{
  long *plVar1;
  uint uVar2;
  long *local_30;
  char local_28;
  
  plVar1 = param_1 + 3;
  local_28 = '\x01';
  local_30 = plVar1;
  _ZNSt6__ndk15mutex4lockEv(plVar1);
  uVar2 = *(uint *)(param_1 + 0xe);
  if ((uVar2 >> 2 & 1) == 0) {
    if ((uVar2 >> 3 & 1) != 0) {
      *(uint *)(param_1 + 0xe) = uVar2 & 0xfffffff3;
      _ZNSt6__ndk15mutex6unlockEv(plVar1);
                    /* WARNING: Could not recover jumptable at 0x00bfae54. Too many branches */
                    /* WARNING: Treating indirect jump as call */
      (**(code **)(*param_1 + 0x18))(param_1);
      return;
    }
    do {
      _ZNSt6__ndk118condition_variable4waitERNS_11unique_lockINS_5mutexEEE(param_1 + 8,&local_30);
    } while ((*(byte *)(param_1 + 0xe) >> 2 & 1) == 0);
    if (local_28 == '\0') {
      return;
    }
  }
  _ZNSt6__ndk15mutex6unlockEv(local_30);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfadb4"></a> `00bfadb4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfadb8"></a> `00bfadb8` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfadbc"></a> `00bfadbc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfadc0"></a> `00bfadc0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfadc4"></a> `00bfadc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfadc8"></a> `00bfadc8` | `14 60 00 91` | add x20,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfadcc"></a> `00bfadcc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfadd0"></a> `00bfadd0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfadd4"></a> `00bfadd4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfadd8"></a> `00bfadd8` | `f4 03 00 f9` | str x20,[sp] | `FALL_THROUGH`
<a id="insn-00bfaddc"></a> `00bfaddc` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfade0"></a> `00bfade0` | `8c 79 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfade4"></a> `00bfade4` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfade8"></a> `00bfade8` | `28 01 10 37` | tbnz w8,#0x2,0x00bfae0c | `CONDITIONAL_JUMP`
<a id="insn-00bfadec"></a> `00bfadec` | `e8 01 18 37` | tbnz w8,#0x3,0x00bfae28 | `CONDITIONAL_JUMP`
<a id="insn-00bfadf0"></a> `00bfadf0` | `60 02 01 91` | add x0,x19,#0x40 | `FALL_THROUGH`
<a id="insn-00bfadf4"></a> `00bfadf4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bfadf8"></a> `00bfadf8` | `6e 7a 01 94` | bl 0x00c597b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfadfc"></a> `00bfadfc` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfae00"></a> `00bfae00` | `88 ff 17 36` | tbz w8,#0x2,0x00bfadf0 | `CONDITIONAL_JUMP`
<a id="insn-00bfae04"></a> `00bfae04` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfae08"></a> `00bfae08` | `68 00 00 34` | cbz w8,0x00bfae14 | `CONDITIONAL_JUMP`
<a id="insn-00bfae0c"></a> `00bfae0c` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00bfae10"></a> `00bfae10` | `84 79 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfae14"></a> `00bfae14` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfae18"></a> `00bfae18` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfae1c"></a> `00bfae1c` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfae20"></a> `00bfae20` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfae24"></a> `00bfae24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfae28"></a> `00bfae28` | `08 75 1c 12` | and w8,w8,#0xfffffff3 | `FALL_THROUGH`
<a id="insn-00bfae2c"></a> `00bfae2c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfae30"></a> `00bfae30` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfae34"></a> `00bfae34` | `7b 79 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfae38"></a> `00bfae38` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfae3c"></a> `00bfae3c` | `10 0d 40 f9` | ldr x16,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bfae40"></a> `00bfae40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfae44"></a> `00bfae44` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfae48"></a> `00bfae48` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfae4c"></a> `00bfae4c` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfae50"></a> `00bfae50` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfae54"></a> `00bfae54` | `00 02 1f d6` | br x16 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfadb4`](#insn-00bfadb4) 範囲 `[['00bfadb4', '00bfadeb']]`
  - `CONDITIONAL_JUMP` [`00bfade8`](#insn-00bfade8) → [`00bfae0c`](#insn-00bfae0c)
  - `FALL_THROUGH` [`00bfade8`](#insn-00bfade8) → [`00bfadec`](#insn-00bfadec)
- ブロック [`00bfadec`](#insn-00bfadec) 範囲 `[['00bfadec', '00bfadef']]`
  - `CONDITIONAL_JUMP` [`00bfadec`](#insn-00bfadec) → [`00bfae28`](#insn-00bfae28)
  - `FALL_THROUGH` [`00bfadec`](#insn-00bfadec) → [`00bfadf0`](#insn-00bfadf0)
- ブロック [`00bfadf0`](#insn-00bfadf0) 範囲 `[['00bfadf0', '00bfae03']]`
  - `CONDITIONAL_JUMP` [`00bfae00`](#insn-00bfae00) → [`00bfadf0`](#insn-00bfadf0)
  - `FALL_THROUGH` [`00bfae00`](#insn-00bfae00) → [`00bfae04`](#insn-00bfae04)
- ブロック [`00bfae04`](#insn-00bfae04) 範囲 `[['00bfae04', '00bfae0b']]`
  - `CONDITIONAL_JUMP` [`00bfae08`](#insn-00bfae08) → [`00bfae14`](#insn-00bfae14)
  - `FALL_THROUGH` [`00bfae08`](#insn-00bfae08) → [`00bfae0c`](#insn-00bfae0c)
- ブロック [`00bfae0c`](#insn-00bfae0c) 範囲 `[['00bfae0c', '00bfae13']]`
  - `FALL_THROUGH` [`00bfae10`](#insn-00bfae10) → [`00bfae14`](#insn-00bfae14)
- ブロック [`00bfae14`](#insn-00bfae14) 範囲 `[['00bfae14', '00bfae27']]`
- ブロック [`00bfae28`](#insn-00bfae28) 範囲 `[['00bfae28', '00bfae57']]`

## 命令位置別の参照

- [`00bfadbc`](#insn-00bfadbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadc0`](#insn-00bfadc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadd8`](#insn-00bfadd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaddc`](#insn-00bfaddc) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfade0`](#insn-00bfade0) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfade8`](#insn-00bfade8) → [`00bfae0c`](#insn-00bfae0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadec`](#insn-00bfadec) → [`00bfae28`](#insn-00bfae28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadf8`](#insn-00bfadf8) → [`00c597b0`](../00c59/00c597b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c597b0` · 推定シンボル `None` · 推定型 `None`
- [`00bfae00`](#insn-00bfae00) → [`00bfadf0`](#insn-00bfadf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae04`](#insn-00bfae04) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae08`](#insn-00bfae08) → [`00bfae14`](#insn-00bfae14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae0c`](#insn-00bfae0c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae10`](#insn-00bfae10) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfae14`](#insn-00bfae14) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae18`](#insn-00bfae18) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae34`](#insn-00bfae34) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfae44`](#insn-00bfae44) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae48`](#insn-00bfae48) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfadbc`](#insn-00bfadbc)

~~~json
{
  "source": "00bfadbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadc0`](#insn-00bfadc0)

~~~json
{
  "source": "00bfadc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadd8`](#insn-00bfadd8)

~~~json
{
  "source": "00bfadd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaddc`](#insn-00bfaddc)

~~~json
{
  "source": "00bfaddc",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfade0`](#insn-00bfade0)

~~~json
{
  "source": "00bfade0",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfade8`](#insn-00bfade8)

~~~json
{
  "source": "00bfade8",
  "target": "00bfae0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadec`](#insn-00bfadec)

~~~json
{
  "source": "00bfadec",
  "target": "00bfae28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadf8`](#insn-00bfadf8)

~~~json
{
  "source": "00bfadf8",
  "target": "00c597b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfae00`](#insn-00bfae00)

~~~json
{
  "source": "00bfae00",
  "target": "00bfadf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae04`](#insn-00bfae04)

~~~json
{
  "source": "00bfae04",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae08`](#insn-00bfae08)

~~~json
{
  "source": "00bfae08",
  "target": "00bfae14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae0c`](#insn-00bfae0c)

~~~json
{
  "source": "00bfae0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae10`](#insn-00bfae10)

~~~json
{
  "source": "00bfae10",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfae14`](#insn-00bfae14)

~~~json
{
  "source": "00bfae14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae18`](#insn-00bfae18)

~~~json
{
  "source": "00bfae18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae34`](#insn-00bfae34)

~~~json
{
  "source": "00bfae34",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfae44`](#insn-00bfae44)

~~~json
{
  "source": "00bfae44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae48`](#insn-00bfae48)

~~~json
{
  "source": "00bfae48",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
