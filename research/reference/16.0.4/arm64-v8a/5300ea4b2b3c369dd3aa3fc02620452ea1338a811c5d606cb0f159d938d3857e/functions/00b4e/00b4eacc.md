# 00b4eacc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4e848`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e848.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0074.md#compare-1caf1a583bf7f8713ee43972292cc458)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4eacc",
  "name": "_ZN8firebase4util6string15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4b749c5656b0c567fb058d0daedae5a4478790c16bc1113452b7454727a695e5",
  "source_text_sha256": "4b749c5656b0c567fb058d0daedae5a4478790c16bc1113452b7454727a695e5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4eacc",
        "00b4eb67"
      ]
    ],
    "bytes_sha256": "c1dfea352a102aa6bebe9cc8381b69b0a6fae99c1bc2dcc59d337e15bd46facf",
    "instruction_count": 39,
    "instruction_bytes": 156,
    "body_bytes": 156,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 604 bytes

~~~c

bool _ZN8firebase4util6string15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  char cVar1;
  bool bVar2;
  int iVar3;
  
  if (DAT_01127018 == '\0') {
    iVar3 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01127010,param_2,param_3);
    cVar1 = (**(code **)(*param_1 + 0x720))(param_1);
    if (cVar1 != '\0') {
      (**(code **)(*param_1 + 0x80))(param_1);
      (**(code **)(*param_1 + 0x88))(param_1);
    }
    DAT_01127018 = iVar3 == 0;
    bVar2 = (bool)DAT_01127018;
  }
  else {
    bVar2 = false;
  }
  return bVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4eacc"></a> `00b4eacc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b4ead0"></a> `00b4ead0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ead4"></a> `00b4ead4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4ead8"></a> `00b4ead8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b4eadc"></a> `00b4eadc` | `d5 2e 00 b0` | adrp x21,0x1127000 | `FALL_THROUGH`
<a id="insn-00b4eae0"></a> `00b4eae0` | `a8 62 40 39` | ldrb w8,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00b4eae4"></a> `00b4eae4` | `68 00 00 34` | cbz w8,0x00b4eaf0 | `CONDITIONAL_JUMP`
<a id="insn-00b4eae8"></a> `00b4eae8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00b4eaec"></a> `00b4eaec` | `1b 00 00 14` | b 0x00b4eb58 | `UNCONDITIONAL_JUMP`
<a id="insn-00b4eaf0"></a> `00b4eaf0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b4eaf4"></a> `00b4eaf4` | `c9 2e 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00b4eaf8"></a> `00b4eaf8` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00b4eafc"></a> `00b4eafc` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00b4eb00"></a> `00b4eb00` | `21 09 40 f9` | ldr x1,[x9, #0x10] | `FALL_THROUGH`
<a id="insn-00b4eb04"></a> `00b4eb04` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00b4eb08"></a> `00b4eb08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4eb0c"></a> `00b4eb0c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4eb10"></a> `00b4eb10` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4eb14"></a> `00b4eb14` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00b4eb18"></a> `00b4eb18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4eb1c"></a> `00b4eb1c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00b4eb20"></a> `00b4eb20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4eb24"></a> `00b4eb24` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00b4eb28"></a> `00b4eb28` | `20 01 00 54` | b.eq 0x00b4eb4c | `CONDITIONAL_JUMP`
<a id="insn-00b4eb2c"></a> `00b4eb2c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4eb30"></a> `00b4eb30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4eb34"></a> `00b4eb34` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00b4eb38"></a> `00b4eb38` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4eb3c"></a> `00b4eb3c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4eb40"></a> `00b4eb40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4eb44"></a> `00b4eb44` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00b4eb48"></a> `00b4eb48` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4eb4c"></a> `00b4eb4c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00b4eb50"></a> `00b4eb50` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00b4eb54"></a> `00b4eb54` | `a0 62 00 39` | strb w0,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00b4eb58"></a> `00b4eb58` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4eb5c"></a> `00b4eb5c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4eb60"></a> `00b4eb60` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b4eb64"></a> `00b4eb64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4eacc`](#insn-00b4eacc) 範囲 `[['00b4eacc', '00b4eae7']]`
  - `CONDITIONAL_JUMP` [`00b4eae4`](#insn-00b4eae4) → [`00b4eaf0`](#insn-00b4eaf0)
  - `FALL_THROUGH` [`00b4eae4`](#insn-00b4eae4) → [`00b4eae8`](#insn-00b4eae8)
- ブロック [`00b4eae8`](#insn-00b4eae8) 範囲 `[['00b4eae8', '00b4eaef']]`
  - `UNCONDITIONAL_JUMP` [`00b4eaec`](#insn-00b4eaec) → [`00b4eb58`](#insn-00b4eb58)
- ブロック [`00b4eaf0`](#insn-00b4eaf0) 範囲 `[['00b4eaf0', '00b4eb2b']]`
  - `CONDITIONAL_JUMP` [`00b4eb28`](#insn-00b4eb28) → [`00b4eb4c`](#insn-00b4eb4c)
  - `FALL_THROUGH` [`00b4eb28`](#insn-00b4eb28) → [`00b4eb2c`](#insn-00b4eb2c)
- ブロック [`00b4eb2c`](#insn-00b4eb2c) 範囲 `[['00b4eb2c', '00b4eb4b']]`
  - `FALL_THROUGH` [`00b4eb48`](#insn-00b4eb48) → [`00b4eb4c`](#insn-00b4eb4c)
- ブロック [`00b4eb4c`](#insn-00b4eb4c) 範囲 `[['00b4eb4c', '00b4eb57']]`
  - `FALL_THROUGH` [`00b4eb54`](#insn-00b4eb54) → [`00b4eb58`](#insn-00b4eb58)
- ブロック [`00b4eb58`](#insn-00b4eb58) 範囲 `[['00b4eb58', '00b4eb67']]`

## 命令位置別の参照

- [`00b4eacc`](#insn-00b4eacc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ead0`](#insn-00b4ead0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ead4`](#insn-00b4ead4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eae0`](#insn-00b4eae0) → `01127018`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4eae4`](#insn-00b4eae4) → [`00b4eaf0`](#insn-00b4eaf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eaec`](#insn-00b4eaec) → [`00b4eb58`](#insn-00b4eb58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eb00`](#insn-00b4eb00) → `01127010`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4eb28`](#insn-00b4eb28) → [`00b4eb4c`](#insn-00b4eb4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eb54`](#insn-00b4eb54) → `01127018`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4eb58`](#insn-00b4eb58) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eb5c`](#insn-00b4eb5c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4eacc`](#insn-00b4eacc)

~~~json
{
  "source": "00b4eacc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ead0`](#insn-00b4ead0)

~~~json
{
  "source": "00b4ead0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ead4`](#insn-00b4ead4)

~~~json
{
  "source": "00b4ead4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eae0`](#insn-00b4eae0)

~~~json
{
  "source": "00b4eae0",
  "target": "01127018",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127018",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4eae4`](#insn-00b4eae4)

~~~json
{
  "source": "00b4eae4",
  "target": "00b4eaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eaec`](#insn-00b4eaec)

~~~json
{
  "source": "00b4eaec",
  "target": "00b4eb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eb00`](#insn-00b4eb00)

~~~json
{
  "source": "00b4eb00",
  "target": "01127010",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127010",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4eb28`](#insn-00b4eb28)

~~~json
{
  "source": "00b4eb28",
  "target": "00b4eb4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eb54`](#insn-00b4eb54)

~~~json
{
  "source": "00b4eb54",
  "target": "01127018",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127018",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4eb58`](#insn-00b4eb58)

~~~json
{
  "source": "00b4eb58",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eb5c`](#insn-00b4eb5c)

~~~json
{
  "source": "00b4eb5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
