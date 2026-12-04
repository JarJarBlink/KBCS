# 00a7efbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 要確認
  - [v16.0.3 → v16.0.4 候補と検査根拠](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/review-0060.md#review-065b5a3c2d97add93d2eca27c44c5478)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a7efbc",
  "name": "FUN_00a7efbc",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "64a16d19f7a1043ada5de6999161f72f5c2cdbb61a082941a78ba567d3e8a1ad",
  "source_text_sha256": "64a16d19f7a1043ada5de6999161f72f5c2cdbb61a082941a78ba567d3e8a1ad",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a7efbc",
        "00a7f07b"
      ]
    ],
    "bytes_sha256": "d5a59db326e8d6ae31fd88b194638fd6233511103206fbf00cc2288cd0e0cf7c",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00b3f724](../00b3f/00b3f724.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 849 bytes

~~~c

void FUN_00a7efbc(long param_1)

{
  ulong uVar1;
  long lVar2;
  
  lVar2 = *(long *)(param_1 + 8);
  *(undefined4 *)((long)&fde_table_entry_0033e2e0.initial_loc + lVar2) = 0;
  if ((((BYTE_ARRAY_0042ef0d[lVar2 + 0x33] & 1) == 0) &&
      (*(int *)(BYTE_ARRAY_0042ef0d + lVar2 + 0x37) == 0)) &&
     (uVar1 = FUN_00b3f724(lVar2 + 0x2350,0x47), (uVar1 & 1) != 0)) {
    *(undefined4 *)((long)&DWORD_0039b1b4 + lVar2) = 2;
    BYTE_ARRAY_0042ef0d[lVar2 + 0x33] = 1;
    *(undefined4 *)(lVar2 + 0x3478) = 0x1c;
  }
  if ((((*(byte *)(lVar2 + 0x16f0) & 1) == 0) && (*(int *)(BYTE_ARRAY_0042ef0d + lVar2 + 0x37) == 2)
      ) && (uVar1 = FUN_00b3f724(lVar2 + 0x2350,0x47), (uVar1 & 1) != 0)) {
    *(undefined1 *)(lVar2 + 0x16f0) = 1;
    *(undefined4 *)((long)&DWORD_0039b1b4 + lVar2) = 2;
    *(undefined4 *)(lVar2 + 0x3478) = 0x26;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a7efbc"></a> `00a7efbc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00a7efc0"></a> `00a7efc0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a7efc4"></a> `00a7efc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a7efc8"></a> `00a7efc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a7efcc"></a> `00a7efcc` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00a7efd0"></a> `00a7efd0` | `09 5c 9c 52` | mov w9,#0xe2e0 | `FALL_THROUGH`
<a id="insn-00a7efd4"></a> `00a7efd4` | `94 36 96 52` | mov w20,#0xb1b4 | `FALL_THROUGH`
<a id="insn-00a7efd8"></a> `00a7efd8` | `69 06 a0 72` | movk w9,#0x33, LSL #16 | `FALL_THROUGH`
<a id="insn-00a7efdc"></a> `00a7efdc` | `34 07 a0 72` | movk w20,#0x39, LSL #16 | `FALL_THROUGH`
<a id="insn-00a7efe0"></a> `00a7efe0` | `15 de 82 52` | mov w21,#0x16f0 | `FALL_THROUGH`
<a id="insn-00a7efe4"></a> `00a7efe4` | `68 ba 50 91` | add x8,x19,#0x42e, LSL #12 | `FALL_THROUGH`
<a id="insn-00a7efe8"></a> `00a7efe8` | `7f 6a 29 b8` | str wzr,[x19, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a7efec"></a> `00a7efec` | `16 01 3d 91` | add x22,x8,#0xf40 | `FALL_THROUGH`
<a id="insn-00a7eff0"></a> `00a7eff0` | `c8 02 40 39` | ldrb w8,[x22] | `FALL_THROUGH`
<a id="insn-00a7eff4"></a> `00a7eff4` | `c8 01 00 37` | tbnz w8,#0x0,0x00a7f02c | `CONDITIONAL_JUMP`
<a id="insn-00a7eff8"></a> `00a7eff8` | `c8 06 40 b9` | ldr w8,[x22, #0x4] | `FALL_THROUGH`
<a id="insn-00a7effc"></a> `00a7effc` | `88 01 00 35` | cbnz w8,0x00a7f02c | `CONDITIONAL_JUMP`
<a id="insn-00a7f000"></a> `00a7f000` | `08 6a 84 52` | mov w8,#0x2350 | `FALL_THROUGH`
<a id="insn-00a7f004"></a> `00a7f004` | `e1 08 80 52` | mov w1,#0x47 | `FALL_THROUGH`
<a id="insn-00a7f008"></a> `00a7f008` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00a7f00c"></a> `00a7f00c` | `c6 01 03 94` | bl 0x00b3f724 | `UNCONDITIONAL_CALL`
<a id="insn-00a7f010"></a> `00a7f010` | `e0 00 00 36` | tbz w0,#0x0,0x00a7f02c | `CONDITIONAL_JUMP`
<a id="insn-00a7f014"></a> `00a7f014` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00a7f018"></a> `00a7f018` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a7f01c"></a> `00a7f01c` | `69 6a 34 b8` | str w9,[x19, x20, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a7f020"></a> `00a7f020` | `89 03 80 52` | mov w9,#0x1c | `FALL_THROUGH`
<a id="insn-00a7f024"></a> `00a7f024` | `c8 02 00 39` | strb w8,[x22] | `FALL_THROUGH`
<a id="insn-00a7f028"></a> `00a7f028` | `69 7a 34 b9` | str w9,[x19, #0x3478] | `FALL_THROUGH`
<a id="insn-00a7f02c"></a> `00a7f02c` | `68 6a 75 38` | ldrb w8,[x19, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00a7f030"></a> `00a7f030` | `e8 01 00 37` | tbnz w8,#0x0,0x00a7f06c | `CONDITIONAL_JUMP`
<a id="insn-00a7f034"></a> `00a7f034` | `c8 06 40 b9` | ldr w8,[x22, #0x4] | `FALL_THROUGH`
<a id="insn-00a7f038"></a> `00a7f038` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00a7f03c"></a> `00a7f03c` | `81 01 00 54` | b.ne 0x00a7f06c | `CONDITIONAL_JUMP`
<a id="insn-00a7f040"></a> `00a7f040` | `08 6a 84 52` | mov w8,#0x2350 | `FALL_THROUGH`
<a id="insn-00a7f044"></a> `00a7f044` | `e1 08 80 52` | mov w1,#0x47 | `FALL_THROUGH`
<a id="insn-00a7f048"></a> `00a7f048` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-00a7f04c"></a> `00a7f04c` | `b6 01 03 94` | bl 0x00b3f724 | `UNCONDITIONAL_CALL`
<a id="insn-00a7f050"></a> `00a7f050` | `e0 00 00 36` | tbz w0,#0x0,0x00a7f06c | `CONDITIONAL_JUMP`
<a id="insn-00a7f054"></a> `00a7f054` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a7f058"></a> `00a7f058` | `68 6a 35 38` | strb w8,[x19, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00a7f05c"></a> `00a7f05c` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00a7f060"></a> `00a7f060` | `68 6a 34 b8` | str w8,[x19, x20, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a7f064"></a> `00a7f064` | `c8 04 80 52` | mov w8,#0x26 | `FALL_THROUGH`
<a id="insn-00a7f068"></a> `00a7f068` | `68 7a 34 b9` | str w8,[x19, #0x3478] | `FALL_THROUGH`
<a id="insn-00a7f06c"></a> `00a7f06c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a7f070"></a> `00a7f070` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a7f074"></a> `00a7f074` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00a7f078"></a> `00a7f078` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a7efbc`](#insn-00a7efbc) 範囲 `[['00a7efbc', '00a7eff7']]`
  - `CONDITIONAL_JUMP` [`00a7eff4`](#insn-00a7eff4) → [`00a7f02c`](#insn-00a7f02c)
  - `FALL_THROUGH` [`00a7eff4`](#insn-00a7eff4) → [`00a7eff8`](#insn-00a7eff8)
- ブロック [`00a7eff8`](#insn-00a7eff8) 範囲 `[['00a7eff8', '00a7efff']]`
  - `CONDITIONAL_JUMP` [`00a7effc`](#insn-00a7effc) → [`00a7f02c`](#insn-00a7f02c)
  - `FALL_THROUGH` [`00a7effc`](#insn-00a7effc) → [`00a7f000`](#insn-00a7f000)
- ブロック [`00a7f000`](#insn-00a7f000) 範囲 `[['00a7f000', '00a7f013']]`
  - `CONDITIONAL_JUMP` [`00a7f010`](#insn-00a7f010) → [`00a7f02c`](#insn-00a7f02c)
  - `FALL_THROUGH` [`00a7f010`](#insn-00a7f010) → [`00a7f014`](#insn-00a7f014)
- ブロック [`00a7f014`](#insn-00a7f014) 範囲 `[['00a7f014', '00a7f02b']]`
  - `FALL_THROUGH` [`00a7f028`](#insn-00a7f028) → [`00a7f02c`](#insn-00a7f02c)
- ブロック [`00a7f02c`](#insn-00a7f02c) 範囲 `[['00a7f02c', '00a7f033']]`
  - `CONDITIONAL_JUMP` [`00a7f030`](#insn-00a7f030) → [`00a7f06c`](#insn-00a7f06c)
  - `FALL_THROUGH` [`00a7f030`](#insn-00a7f030) → [`00a7f034`](#insn-00a7f034)
- ブロック [`00a7f034`](#insn-00a7f034) 範囲 `[['00a7f034', '00a7f03f']]`
  - `CONDITIONAL_JUMP` [`00a7f03c`](#insn-00a7f03c) → [`00a7f06c`](#insn-00a7f06c)
  - `FALL_THROUGH` [`00a7f03c`](#insn-00a7f03c) → [`00a7f040`](#insn-00a7f040)
- ブロック [`00a7f040`](#insn-00a7f040) 範囲 `[['00a7f040', '00a7f053']]`
  - `CONDITIONAL_JUMP` [`00a7f050`](#insn-00a7f050) → [`00a7f06c`](#insn-00a7f06c)
  - `FALL_THROUGH` [`00a7f050`](#insn-00a7f050) → [`00a7f054`](#insn-00a7f054)
- ブロック [`00a7f054`](#insn-00a7f054) 範囲 `[['00a7f054', '00a7f06b']]`
  - `FALL_THROUGH` [`00a7f068`](#insn-00a7f068) → [`00a7f06c`](#insn-00a7f06c)
- ブロック [`00a7f06c`](#insn-00a7f06c) 範囲 `[['00a7f06c', '00a7f07b']]`

## 命令位置別の参照

- [`00a7efbc`](#insn-00a7efbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7efc0`](#insn-00a7efc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7efc4`](#insn-00a7efc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7efe8`](#insn-00a7efe8) → `0033e2e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `fde_table_entry`
- [`00a7eff0`](#insn-00a7eff0) → `0042ef40`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[59]`
- [`00a7eff4`](#insn-00a7eff4) → [`00a7f02c`](#insn-00a7f02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7eff8`](#insn-00a7eff8) → `0042ef44`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[59]`
- [`00a7effc`](#insn-00a7effc) → [`00a7f02c`](#insn-00a7f02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f00c`](#insn-00a7f00c) → [`00b3f724`](../00b3f/00b3f724.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3f724` · 推定シンボル `None` · 推定型 `None`
- [`00a7f010`](#insn-00a7f010) → [`00a7f02c`](#insn-00a7f02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f01c`](#insn-00a7f01c) → `0039b1b4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00a7f024`](#insn-00a7f024) → `0042ef40`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[59]`
- [`00a7f030`](#insn-00a7f030) → [`00a7f06c`](#insn-00a7f06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f034`](#insn-00a7f034) → `0042ef44`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[59]`
- [`00a7f03c`](#insn-00a7f03c) → [`00a7f06c`](#insn-00a7f06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f04c`](#insn-00a7f04c) → [`00b3f724`](../00b3f/00b3f724.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3f724` · 推定シンボル `None` · 推定型 `None`
- [`00a7f050`](#insn-00a7f050) → [`00a7f06c`](#insn-00a7f06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f060`](#insn-00a7f060) → `0039b1b4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00a7f06c`](#insn-00a7f06c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f070`](#insn-00a7f070) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a7f074`](#insn-00a7f074) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a7efbc`](#insn-00a7efbc)

~~~json
{
  "source": "00a7efbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7efc0`](#insn-00a7efc0)

~~~json
{
  "source": "00a7efc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7efc4`](#insn-00a7efc4)

~~~json
{
  "source": "00a7efc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7efe8`](#insn-00a7efe8)

~~~json
{
  "source": "00a7efe8",
  "target": "0033e2e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0033e2e0",
  "offset": 0,
  "size": 8,
  "datatype": "fde_table_entry",
  "bytes": "505b8b0060d91100",
  "capture_start": "0033e2e0",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a7eff0`](#insn-00a7eff0)

~~~json
{
  "source": "00a7eff0",
  "target": "0042ef40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0042ef0d",
  "offset": 51,
  "size": 59,
  "datatype": "byte[59]",
  "bytes": "440e8001540c1d289302940495069e089d0a05480c0a680c1f8001540e00d3d4",
  "capture_start": "0042ef0d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a7eff4`](#insn-00a7eff4)

~~~json
{
  "source": "00a7eff4",
  "target": "00a7f02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7eff8`](#insn-00a7eff8)

~~~json
{
  "source": "00a7eff8",
  "target": "0042ef44",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0042ef0d",
  "offset": 55,
  "size": 59,
  "datatype": "byte[59]",
  "bytes": "440e8001540c1d289302940495069e089d0a05480c0a680c1f8001540e00d3d4",
  "capture_start": "0042ef0d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a7effc`](#insn-00a7effc)

~~~json
{
  "source": "00a7effc",
  "target": "00a7f02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f00c`](#insn-00a7f00c)

~~~json
{
  "source": "00a7f00c",
  "target": "00b3f724",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a7f010`](#insn-00a7f010)

~~~json
{
  "source": "00a7f010",
  "target": "00a7f02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f01c`](#insn-00a7f01c)

~~~json
{
  "source": "00a7f01c",
  "target": "0039b1b4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0039b1b4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "d8884f00",
  "capture_start": "0039b1b4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a7f024`](#insn-00a7f024)

~~~json
{
  "source": "00a7f024",
  "target": "0042ef40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0042ef0d",
  "offset": 51,
  "size": 59,
  "datatype": "byte[59]",
  "bytes": "440e8001540c1d289302940495069e089d0a05480c0a680c1f8001540e00d3d4",
  "capture_start": "0042ef0d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a7f030`](#insn-00a7f030)

~~~json
{
  "source": "00a7f030",
  "target": "00a7f06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f034`](#insn-00a7f034)

~~~json
{
  "source": "00a7f034",
  "target": "0042ef44",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0042ef0d",
  "offset": 55,
  "size": 59,
  "datatype": "byte[59]",
  "bytes": "440e8001540c1d289302940495069e089d0a05480c0a680c1f8001540e00d3d4",
  "capture_start": "0042ef0d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a7f03c`](#insn-00a7f03c)

~~~json
{
  "source": "00a7f03c",
  "target": "00a7f06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f04c`](#insn-00a7f04c)

~~~json
{
  "source": "00a7f04c",
  "target": "00b3f724",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a7f050`](#insn-00a7f050)

~~~json
{
  "source": "00a7f050",
  "target": "00a7f06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f060`](#insn-00a7f060)

~~~json
{
  "source": "00a7f060",
  "target": "0039b1b4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0039b1b4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "d8884f00",
  "capture_start": "0039b1b4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a7f06c`](#insn-00a7f06c)

~~~json
{
  "source": "00a7f06c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f070`](#insn-00a7f070)

~~~json
{
  "source": "00a7f070",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a7f074`](#insn-00a7f074)

~~~json
{
  "source": "00a7f074",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
