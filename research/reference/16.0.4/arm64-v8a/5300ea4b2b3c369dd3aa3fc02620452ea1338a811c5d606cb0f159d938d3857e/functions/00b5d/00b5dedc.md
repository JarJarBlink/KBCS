# 00b5dedc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b5dc58`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5dc58.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0075.md#compare-18a69beb05958db242fc36632574be78)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5dedc",
  "name": "_ZN8firebase15CleanupNotifier15UnregisterOwnerEPS0_Pv",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7f3c1b06d832f243474bed7e6738be9645bb78fc51a27a8460e50285af00114c",
  "source_text_sha256": "7f3c1b06d832f243474bed7e6738be9645bb78fc51a27a8460e50285af00114c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5dedc",
        "00b5df57"
      ]
    ],
    "bytes_sha256": "72f6ad957608a27139f3105d85d0cafc516e15c7348530537d63120482132ae3",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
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
- [00c5ced0](../00c5c/00c5ced0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3106 bytes

~~~c

void _ZN8firebase15CleanupNotifier15UnregisterOwnerEPS0_Pv(undefined8 param_1,ulong param_2)

{
  long *plVar1;
  long *plVar2;
  long *plVar3;
  undefined8 uVar4;
  
                    /* catch() { ... } // from try @ 00b5b700 with catch @ 00b5dee0 */
                    /* catch() { ... } // from try @ 00b5b624 with catch @ 00b5dee4 */
                    /* catch() { ... } // from try @ 00b5b5f4 with catch @ 00b5dee8 */
                    /* catch() { ... } // from try @ 00b5b538 with catch @ 00b5def0 */
                    /* catch() { ... } // from try @ 00b5b508 with catch @ 00b5def4 */
  uVar4 = *(undefined8 *)
           PTR__ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E_00c9cac8;
                    /* catch() { ... } // from try @ 00b5b4d8 with catch @ 00b5defc */
  _ZN8firebase5Mutex7AcquireEv(uVar4);
                    /* catch() { ... } // from try @ 00b5b440 with catch @ 00b5df00 */
                    /* catch() { ... } // from try @ 00b5a8e4 with catch @ 00b5df04 */
  plVar2 = (long *)(*(long *)
                     PTR__ZN8firebase15CleanupNotifier27cleanup_notifiers_by_owner_E_00c9cac0 + 8);
  plVar3 = (long *)*plVar2;
  plVar1 = plVar2;
  if (plVar3 != (long *)0x0) {
    do {
                    /* catch() { ... } // from try @ 00b5a84c with catch @ 00b5df18 */
                    /* catch() { ... } // from try @ 00b5a7a4 with catch @ 00b5df1c */
                    /* catch() { ... } // from try @ 00b5a708 with catch @ 00b5df20 */
                    /* catch() { ... } // from try @ 00b5a6d8 with catch @ 00b5df24 */
      if ((ulong)plVar3[4] >= param_2) {
        plVar1 = plVar3;
      }
                    /* catch() { ... } // from try @ 00b5a6ac with catch @ 00b5df28 */
      plVar3 = (long *)plVar3[(ulong)plVar3[4] < param_2];
                    /* catch() { ... } // from try @ 00b5a67c with catch @ 00b5df2c */
    } while (plVar3 != (long *)0x0);
                    /* catch() { ... } // from try @ 00b5a63c with catch @ 00b5df30 */
                    /* catch() { ... } // from try @ 00b5a60c with catch @ 00b5df34 */
                    /* catch() { ... } // from try @ 00b5a5e0 with catch @ 00b5df38 */
                    /* catch() { ... } // from try @ 00b5a5b0 with catch @ 00b5df3c */
                    /* catch() { ... } // from try @ 00b5a444 with catch @ 00b5df40 */
    if ((plVar1 != plVar2) && ((ulong)plVar1[4] <= param_2)) {
                    /* catch() { ... } // from try @ 00b5a414 with catch @ 00b5df44 */
      _ZN8firebase15CleanupNotifier15UnregisterOwnerENSt6__ndk114__map_iteratorINS1_15__tree_iteratorINS1_12__value_typeIPvPS0_EEPNS1_11__tree_nodeIS7_S5_EElEEEE
                ();
    }
  }
                    /* catch() { ... } // from try @ 00b5a3f0 with catch @ 00b5df48 */
                    /* catch() { ... } // from try @ 00b5a3c0 with catch @ 00b5df4c */
                    /* catch() { ... } // from try @ 00b5a39c with catch @ 00b5df50 */
                    /* catch() { ... } // from try @ 00b5a36c with catch @ 00b5df54 */
  _ZN8firebase5Mutex7ReleaseEv(uVar4);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5dedc"></a> `00b5dedc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b5dee0"></a> `00b5dee0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5dee4"></a> `00b5dee4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b5dee8"></a> `00b5dee8` | `e8 09 00 f0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00b5deec"></a> `00b5deec` | `08 65 45 f9` | ldr x8,[x8, #0xac8] | `FALL_THROUGH`
<a id="insn-00b5def0"></a> `00b5def0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00b5def4"></a> `00b5def4` | `13 01 40 f9` | ldr x19,[x8] | `FALL_THROUGH`
<a id="insn-00b5def8"></a> `00b5def8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5defc"></a> `00b5defc` | `8d f7 03 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00b5df00"></a> `00b5df00` | `e8 09 00 f0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00b5df04"></a> `00b5df04` | `08 61 45 f9` | ldr x8,[x8, #0xac0] | `FALL_THROUGH`
<a id="insn-00b5df08"></a> `00b5df08` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b5df0c"></a> `00b5df0c` | `09 8d 40 f8` | ldr x9,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-00b5df10"></a> `00b5df10` | `c9 01 00 b4` | cbz x9,0x00b5df48 | `CONDITIONAL_JUMP`
<a id="insn-00b5df14"></a> `00b5df14` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b5df18"></a> `00b5df18` | `2a 11 40 f9` | ldr x10,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00b5df1c"></a> `00b5df1c` | `5f 01 14 eb` | cmp x10,x20 | `FALL_THROUGH`
<a id="insn-00b5df20"></a> `00b5df20` | `ea 27 9f 1a` | cset w10,cc | `FALL_THROUGH`
<a id="insn-00b5df24"></a> `00b5df24` | `00 30 89 9a` | csel x0,x0,x9,cc | `FALL_THROUGH`
<a id="insn-00b5df28"></a> `00b5df28` | `29 59 6a f8` | ldr x9,[x9, w10, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b5df2c"></a> `00b5df2c` | `69 ff ff b5` | cbnz x9,0x00b5df18 | `CONDITIONAL_JUMP`
<a id="insn-00b5df30"></a> `00b5df30` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00b5df34"></a> `00b5df34` | `a0 00 00 54` | b.eq 0x00b5df48 | `CONDITIONAL_JUMP`
<a id="insn-00b5df38"></a> `00b5df38` | `08 10 40 f9` | ldr x8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00b5df3c"></a> `00b5df3c` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00b5df40"></a> `00b5df40` | `48 00 00 54` | b.hi 0x00b5df48 | `CONDITIONAL_JUMP`
<a id="insn-00b5df44"></a> `00b5df44` | `e3 fb 03 94` | bl 0x00c5ced0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5df48"></a> `00b5df48` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5df4c"></a> `00b5df4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b5df50"></a> `00b5df50` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b5df54"></a> `00b5df54` | `7b f7 03 14` | b 0x00c5bd40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5dedc`](#insn-00b5dedc) 範囲 `[['00b5dedc', '00b5dedf']]`
  - `FALL_THROUGH` [`00b5dedc`](#insn-00b5dedc) → [`00b5dee0`](#insn-00b5dee0)
- ブロック [`00b5dee0`](#insn-00b5dee0) 範囲 `[['00b5dee0', '00b5dee3']]`
  - `FALL_THROUGH` [`00b5dee0`](#insn-00b5dee0) → [`00b5dee4`](#insn-00b5dee4)
- ブロック [`00b5dee4`](#insn-00b5dee4) 範囲 `[['00b5dee4', '00b5dee7']]`
  - `FALL_THROUGH` [`00b5dee4`](#insn-00b5dee4) → [`00b5dee8`](#insn-00b5dee8)
- ブロック [`00b5dee8`](#insn-00b5dee8) 範囲 `[['00b5dee8', '00b5deef']]`
  - `FALL_THROUGH` [`00b5deec`](#insn-00b5deec) → [`00b5def0`](#insn-00b5def0)
- ブロック [`00b5def0`](#insn-00b5def0) 範囲 `[['00b5def0', '00b5def3']]`
  - `FALL_THROUGH` [`00b5def0`](#insn-00b5def0) → [`00b5def4`](#insn-00b5def4)
- ブロック [`00b5def4`](#insn-00b5def4) 範囲 `[['00b5def4', '00b5defb']]`
  - `FALL_THROUGH` [`00b5def8`](#insn-00b5def8) → [`00b5defc`](#insn-00b5defc)
- ブロック [`00b5defc`](#insn-00b5defc) 範囲 `[['00b5defc', '00b5deff']]`
  - `FALL_THROUGH` [`00b5defc`](#insn-00b5defc) → [`00b5df00`](#insn-00b5df00)
- ブロック [`00b5df00`](#insn-00b5df00) 範囲 `[['00b5df00', '00b5df03']]`
  - `FALL_THROUGH` [`00b5df00`](#insn-00b5df00) → [`00b5df04`](#insn-00b5df04)
- ブロック [`00b5df04`](#insn-00b5df04) 範囲 `[['00b5df04', '00b5df13']]`
  - `CONDITIONAL_JUMP` [`00b5df10`](#insn-00b5df10) → [`00b5df48`](#insn-00b5df48)
  - `FALL_THROUGH` [`00b5df10`](#insn-00b5df10) → [`00b5df14`](#insn-00b5df14)
- ブロック [`00b5df14`](#insn-00b5df14) 範囲 `[['00b5df14', '00b5df17']]`
  - `FALL_THROUGH` [`00b5df14`](#insn-00b5df14) → [`00b5df18`](#insn-00b5df18)
- ブロック [`00b5df18`](#insn-00b5df18) 範囲 `[['00b5df18', '00b5df1b']]`
  - `FALL_THROUGH` [`00b5df18`](#insn-00b5df18) → [`00b5df1c`](#insn-00b5df1c)
- ブロック [`00b5df1c`](#insn-00b5df1c) 範囲 `[['00b5df1c', '00b5df1f']]`
  - `FALL_THROUGH` [`00b5df1c`](#insn-00b5df1c) → [`00b5df20`](#insn-00b5df20)
- ブロック [`00b5df20`](#insn-00b5df20) 範囲 `[['00b5df20', '00b5df23']]`
  - `FALL_THROUGH` [`00b5df20`](#insn-00b5df20) → [`00b5df24`](#insn-00b5df24)
- ブロック [`00b5df24`](#insn-00b5df24) 範囲 `[['00b5df24', '00b5df27']]`
  - `FALL_THROUGH` [`00b5df24`](#insn-00b5df24) → [`00b5df28`](#insn-00b5df28)
- ブロック [`00b5df28`](#insn-00b5df28) 範囲 `[['00b5df28', '00b5df2b']]`
  - `FALL_THROUGH` [`00b5df28`](#insn-00b5df28) → [`00b5df2c`](#insn-00b5df2c)
- ブロック [`00b5df2c`](#insn-00b5df2c) 範囲 `[['00b5df2c', '00b5df2f']]`
  - `CONDITIONAL_JUMP` [`00b5df2c`](#insn-00b5df2c) → [`00b5df18`](#insn-00b5df18)
  - `FALL_THROUGH` [`00b5df2c`](#insn-00b5df2c) → [`00b5df30`](#insn-00b5df30)
- ブロック [`00b5df30`](#insn-00b5df30) 範囲 `[['00b5df30', '00b5df33']]`
  - `FALL_THROUGH` [`00b5df30`](#insn-00b5df30) → [`00b5df34`](#insn-00b5df34)
- ブロック [`00b5df34`](#insn-00b5df34) 範囲 `[['00b5df34', '00b5df37']]`
  - `CONDITIONAL_JUMP` [`00b5df34`](#insn-00b5df34) → [`00b5df48`](#insn-00b5df48)
  - `FALL_THROUGH` [`00b5df34`](#insn-00b5df34) → [`00b5df38`](#insn-00b5df38)
- ブロック [`00b5df38`](#insn-00b5df38) 範囲 `[['00b5df38', '00b5df3b']]`
  - `FALL_THROUGH` [`00b5df38`](#insn-00b5df38) → [`00b5df3c`](#insn-00b5df3c)
- ブロック [`00b5df3c`](#insn-00b5df3c) 範囲 `[['00b5df3c', '00b5df3f']]`
  - `FALL_THROUGH` [`00b5df3c`](#insn-00b5df3c) → [`00b5df40`](#insn-00b5df40)
- ブロック [`00b5df40`](#insn-00b5df40) 範囲 `[['00b5df40', '00b5df43']]`
  - `CONDITIONAL_JUMP` [`00b5df40`](#insn-00b5df40) → [`00b5df48`](#insn-00b5df48)
  - `FALL_THROUGH` [`00b5df40`](#insn-00b5df40) → [`00b5df44`](#insn-00b5df44)
- ブロック [`00b5df44`](#insn-00b5df44) 範囲 `[['00b5df44', '00b5df47']]`
  - `FALL_THROUGH` [`00b5df44`](#insn-00b5df44) → [`00b5df48`](#insn-00b5df48)
- ブロック [`00b5df48`](#insn-00b5df48) 範囲 `[['00b5df48', '00b5df4b']]`
  - `FALL_THROUGH` [`00b5df48`](#insn-00b5df48) → [`00b5df4c`](#insn-00b5df4c)
- ブロック [`00b5df4c`](#insn-00b5df4c) 範囲 `[['00b5df4c', '00b5df4f']]`
  - `FALL_THROUGH` [`00b5df4c`](#insn-00b5df4c) → [`00b5df50`](#insn-00b5df50)
- ブロック [`00b5df50`](#insn-00b5df50) 範囲 `[['00b5df50', '00b5df53']]`
  - `FALL_THROUGH` [`00b5df50`](#insn-00b5df50) → [`00b5df54`](#insn-00b5df54)
- ブロック [`00b5df54`](#insn-00b5df54) 範囲 `[['00b5df54', '00b5df57']]`

## 命令位置別の参照

- [`00b5dedc`](#insn-00b5dedc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5dee0`](#insn-00b5dee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5deec`](#insn-00b5deec) → `00c9cac8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b5def4`](#insn-00b5def4) → `01127348`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E` · 推定型 `undefined8`
- [`00b5defc`](#insn-00b5defc) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00b5df04`](#insn-00b5df04) → `00c9cac0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b5df08`](#insn-00b5df08) → `01127350`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase15CleanupNotifier27cleanup_notifiers_by_owner_E` · 推定型 `undefined8`
- [`00b5df10`](#insn-00b5df10) → [`00b5df48`](#insn-00b5df48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5df2c`](#insn-00b5df2c) → [`00b5df18`](#insn-00b5df18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5df34`](#insn-00b5df34) → [`00b5df48`](#insn-00b5df48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5df40`](#insn-00b5df40) → [`00b5df48`](#insn-00b5df48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5df44`](#insn-00b5df44) → [`00c5ced0`](../00c5c/00c5ced0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ced0` · 推定シンボル `None` · 推定型 `None`
- [`00b5df48`](#insn-00b5df48) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5df54`](#insn-00b5df54) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5dedc`](#insn-00b5dedc)

~~~json
{
  "source": "00b5dedc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5dee0`](#insn-00b5dee0)

~~~json
{
  "source": "00b5dee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5deec`](#insn-00b5deec)

~~~json
{
  "source": "00b5deec",
  "target": "00c9cac8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cac8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b5def4`](#insn-00b5def4)

~~~json
{
  "source": "00b5def4",
  "target": "01127348",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127348",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b5defc`](#insn-00b5defc)

~~~json
{
  "source": "00b5defc",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5df04`](#insn-00b5df04)

~~~json
{
  "source": "00b5df04",
  "target": "00c9cac0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9cac0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b5df08`](#insn-00b5df08)

~~~json
{
  "source": "00b5df08",
  "target": "01127350",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127350",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b5df10`](#insn-00b5df10)

~~~json
{
  "source": "00b5df10",
  "target": "00b5df48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5df2c`](#insn-00b5df2c)

~~~json
{
  "source": "00b5df2c",
  "target": "00b5df18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5df34`](#insn-00b5df34)

~~~json
{
  "source": "00b5df34",
  "target": "00b5df48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5df40`](#insn-00b5df40)

~~~json
{
  "source": "00b5df40",
  "target": "00b5df48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5df44`](#insn-00b5df44)

~~~json
{
  "source": "00b5df44",
  "target": "00c5ced0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5df48`](#insn-00b5df48)

~~~json
{
  "source": "00b5df48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5df54`](#insn-00b5df54)

~~~json
{
  "source": "00b5df54",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
