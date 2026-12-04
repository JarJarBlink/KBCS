# 00b4beec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00b4bc68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0073.md#compare-9226a1cc33eeef60a8ec648546e0c12c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4beec",
  "name": "_ZN8firebase4util11float_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dd56d234b9e3e8a1ad45850272b579906c0cfe36a39e385cc44dcaa225dd6270",
  "source_text_sha256": "dd56d234b9e3e8a1ad45850272b579906c0cfe36a39e385cc44dcaa225dd6270",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4beec",
        "00b4bf87"
      ]
    ],
    "bytes_sha256": "a5558966b3f19280b4d431c7aa8d7d939557f5cb8547b89737530f68718f2542",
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

## 疑似コード / UTF-8 610 bytes

~~~c

bool _ZN8firebase4util11float_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  char cVar1;
  bool bVar2;
  int iVar3;
  
  if (DAT_01126e30 == '\0') {
    iVar3 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01126e28,param_2,param_3);
    cVar1 = (**(code **)(*param_1 + 0x720))(param_1);
    if (cVar1 != '\0') {
      (**(code **)(*param_1 + 0x80))(param_1);
      (**(code **)(*param_1 + 0x88))(param_1);
    }
    DAT_01126e30 = iVar3 == 0;
    bVar2 = (bool)DAT_01126e30;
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
<a id="insn-00b4beec"></a> `00b4beec` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b4bef0"></a> `00b4bef0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bef4"></a> `00b4bef4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4bef8"></a> `00b4bef8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b4befc"></a> `00b4befc` | `d5 2e 00 f0` | adrp x21,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4bf00"></a> `00b4bf00` | `a8 c2 78 39` | ldrb w8,[x21, #0xe30] | `FALL_THROUGH`
<a id="insn-00b4bf04"></a> `00b4bf04` | `68 00 00 34` | cbz w8,0x00b4bf10 | `CONDITIONAL_JUMP`
<a id="insn-00b4bf08"></a> `00b4bf08` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00b4bf0c"></a> `00b4bf0c` | `1b 00 00 14` | b 0x00b4bf78 | `UNCONDITIONAL_JUMP`
<a id="insn-00b4bf10"></a> `00b4bf10` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b4bf14"></a> `00b4bf14` | `c9 2e 00 f0` | adrp x9,0x1126000 | `FALL_THROUGH`
<a id="insn-00b4bf18"></a> `00b4bf18` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00b4bf1c"></a> `00b4bf1c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00b4bf20"></a> `00b4bf20` | `21 15 47 f9` | ldr x1,[x9, #0xe28] | `FALL_THROUGH`
<a id="insn-00b4bf24"></a> `00b4bf24` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00b4bf28"></a> `00b4bf28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4bf2c"></a> `00b4bf2c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4bf30"></a> `00b4bf30` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4bf34"></a> `00b4bf34` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00b4bf38"></a> `00b4bf38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4bf3c"></a> `00b4bf3c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00b4bf40"></a> `00b4bf40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4bf44"></a> `00b4bf44` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00b4bf48"></a> `00b4bf48` | `20 01 00 54` | b.eq 0x00b4bf6c | `CONDITIONAL_JUMP`
<a id="insn-00b4bf4c"></a> `00b4bf4c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4bf50"></a> `00b4bf50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4bf54"></a> `00b4bf54` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00b4bf58"></a> `00b4bf58` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4bf5c"></a> `00b4bf5c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b4bf60"></a> `00b4bf60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4bf64"></a> `00b4bf64` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00b4bf68"></a> `00b4bf68` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b4bf6c"></a> `00b4bf6c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00b4bf70"></a> `00b4bf70` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00b4bf74"></a> `00b4bf74` | `a0 c2 38 39` | strb w0,[x21, #0xe30] | `FALL_THROUGH`
<a id="insn-00b4bf78"></a> `00b4bf78` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b4bf7c"></a> `00b4bf7c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bf80"></a> `00b4bf80` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b4bf84"></a> `00b4bf84` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4beec`](#insn-00b4beec) 範囲 `[['00b4beec', '00b4bf07']]`
  - `CONDITIONAL_JUMP` [`00b4bf04`](#insn-00b4bf04) → [`00b4bf10`](#insn-00b4bf10)
  - `FALL_THROUGH` [`00b4bf04`](#insn-00b4bf04) → [`00b4bf08`](#insn-00b4bf08)
- ブロック [`00b4bf08`](#insn-00b4bf08) 範囲 `[['00b4bf08', '00b4bf0f']]`
  - `UNCONDITIONAL_JUMP` [`00b4bf0c`](#insn-00b4bf0c) → [`00b4bf78`](#insn-00b4bf78)
- ブロック [`00b4bf10`](#insn-00b4bf10) 範囲 `[['00b4bf10', '00b4bf4b']]`
  - `CONDITIONAL_JUMP` [`00b4bf48`](#insn-00b4bf48) → [`00b4bf6c`](#insn-00b4bf6c)
  - `FALL_THROUGH` [`00b4bf48`](#insn-00b4bf48) → [`00b4bf4c`](#insn-00b4bf4c)
- ブロック [`00b4bf4c`](#insn-00b4bf4c) 範囲 `[['00b4bf4c', '00b4bf6b']]`
  - `FALL_THROUGH` [`00b4bf68`](#insn-00b4bf68) → [`00b4bf6c`](#insn-00b4bf6c)
- ブロック [`00b4bf6c`](#insn-00b4bf6c) 範囲 `[['00b4bf6c', '00b4bf77']]`
  - `FALL_THROUGH` [`00b4bf74`](#insn-00b4bf74) → [`00b4bf78`](#insn-00b4bf78)
- ブロック [`00b4bf78`](#insn-00b4bf78) 範囲 `[['00b4bf78', '00b4bf87']]`

## 命令位置別の参照

- [`00b4beec`](#insn-00b4beec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bef0`](#insn-00b4bef0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bef4`](#insn-00b4bef4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf00`](#insn-00b4bf00) → `01126e30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4bf04`](#insn-00b4bf04) → [`00b4bf10`](#insn-00b4bf10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf0c`](#insn-00b4bf0c) → [`00b4bf78`](#insn-00b4bf78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf20`](#insn-00b4bf20) → `01126e28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4bf48`](#insn-00b4bf48) → [`00b4bf6c`](#insn-00b4bf6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf74`](#insn-00b4bf74) → `01126e30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b4bf78`](#insn-00b4bf78) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bf7c`](#insn-00b4bf7c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4beec`](#insn-00b4beec)

~~~json
{
  "source": "00b4beec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bef0`](#insn-00b4bef0)

~~~json
{
  "source": "00b4bef0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bef4`](#insn-00b4bef4)

~~~json
{
  "source": "00b4bef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf00`](#insn-00b4bf00)

~~~json
{
  "source": "00b4bf00",
  "target": "01126e30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126e30",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bf04`](#insn-00b4bf04)

~~~json
{
  "source": "00b4bf04",
  "target": "00b4bf10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf0c`](#insn-00b4bf0c)

~~~json
{
  "source": "00b4bf0c",
  "target": "00b4bf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf20`](#insn-00b4bf20)

~~~json
{
  "source": "00b4bf20",
  "target": "01126e28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126e28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bf48`](#insn-00b4bf48)

~~~json
{
  "source": "00b4bf48",
  "target": "00b4bf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf74`](#insn-00b4bf74)

~~~json
{
  "source": "00b4bf74",
  "target": "01126e30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01126e30",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bf78`](#insn-00b4bf78)

~~~json
{
  "source": "00b4bf78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bf7c`](#insn-00b4bf7c)

~~~json
{
  "source": "00b4bf7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
