# 00bb7ccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb7a48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7a48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-1c60bb54e524c75c0c60aac3a7bfc627)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb7ccc",
  "name": "_ZN8firebase9messaging23NotifyListenerOnMessageERKNS0_7MessageE",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0e66f0b7b89273e3c6535e52339a27eb8f5046198903a30de7b3977d9bf2de82",
  "source_text_sha256": "0e66f0b7b89273e3c6535e52339a27eb8f5046198903a30de7b3977d9bf2de82",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb7ccc",
        "00bb7d1b"
      ]
    ],
    "bytes_sha256": "82e7632b7fc335ce8c40c9015e063b2738ef60f20be4156e5f4db8ecec5285ad",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5e6d0](../00c5e/00c5e6d0.md)

## 呼び出し先

- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 498 bytes

~~~c

void _ZN8firebase9messaging23NotifyListenerOnMessageERKNS0_7MessageE(undefined8 param_1)

{
                    /* try { // try from 00bb7cd0 to 00cb7cdb has its CatchHandler @ 00bb8ef4 */
                    /* try { // try from 00bb7cdc to 00cb8f3b has its CatchHandler @ 00bb7a28 */
  _ZN8firebase5Mutex7AcquireEv(&DAT_01127548);
  if (DAT_01127570 != (long *)0x0) {
    (**(code **)(*DAT_01127570 + 0x10))(DAT_01127570,param_1);
  }
  _ZN8firebase5Mutex7ReleaseEv(&DAT_01127548);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb7ccc"></a> `00bb7ccc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bb7cd0"></a> `00bb7cd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7cd4"></a> `00bb7cd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bb7cd8"></a> `00bb7cd8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bb7cdc"></a> `00bb7cdc` | `80 2b 00 90` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7ce0"></a> `00bb7ce0` | `00 20 15 91` | add x0,x0,#0x548 | `FALL_THROUGH`
<a id="insn-00bb7ce4"></a> `00bb7ce4` | `13 90 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7ce8"></a> `00bb7ce8` | `88 2b 00 90` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7cec"></a> `00bb7cec` | `00 b9 42 f9` | ldr x0,[x8, #0x570] | `FALL_THROUGH`
<a id="insn-00bb7cf0"></a> `00bb7cf0` | `a0 00 00 b4` | cbz x0,0x00bb7d04 | `CONDITIONAL_JUMP`
<a id="insn-00bb7cf4"></a> `00bb7cf4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bb7cf8"></a> `00bb7cf8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7cfc"></a> `00bb7cfc` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bb7d00"></a> `00bb7d00` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb7d04"></a> `00bb7d04` | `80 2b 00 90` | adrp x0,0x1127000 | `FALL_THROUGH`
<a id="insn-00bb7d08"></a> `00bb7d08` | `00 20 15 91` | add x0,x0,#0x548 | `FALL_THROUGH`
<a id="insn-00bb7d0c"></a> `00bb7d0c` | `0d 90 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7d10"></a> `00bb7d10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7d14"></a> `00bb7d14` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bb7d18"></a> `00bb7d18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb7ccc`](#insn-00bb7ccc) 範囲 `[['00bb7ccc', '00bb7ccf']]`
  - `FALL_THROUGH` [`00bb7ccc`](#insn-00bb7ccc) → [`00bb7cd0`](#insn-00bb7cd0)
- ブロック [`00bb7cd0`](#insn-00bb7cd0) 範囲 `[['00bb7cd0', '00bb7cdb']]`
  - `FALL_THROUGH` [`00bb7cd8`](#insn-00bb7cd8) → [`00bb7cdc`](#insn-00bb7cdc)
- ブロック [`00bb7cdc`](#insn-00bb7cdc) 範囲 `[['00bb7cdc', '00bb7cf3']]`
  - `CONDITIONAL_JUMP` [`00bb7cf0`](#insn-00bb7cf0) → [`00bb7d04`](#insn-00bb7d04)
  - `FALL_THROUGH` [`00bb7cf0`](#insn-00bb7cf0) → [`00bb7cf4`](#insn-00bb7cf4)
- ブロック [`00bb7cf4`](#insn-00bb7cf4) 範囲 `[['00bb7cf4', '00bb7d03']]`
  - `FALL_THROUGH` [`00bb7d00`](#insn-00bb7d00) → [`00bb7d04`](#insn-00bb7d04)
- ブロック [`00bb7d04`](#insn-00bb7d04) 範囲 `[['00bb7d04', '00bb7d1b']]`

## 命令位置別の参照

- [`00bb7ccc`](#insn-00bb7ccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7cd0`](#insn-00bb7cd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ce0`](#insn-00bb7ce0) → `01127548`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7ce4`](#insn-00bb7ce4) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bb7cec`](#insn-00bb7cec) → `01127570`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bb7cf0`](#insn-00bb7cf0) → [`00bb7d04`](#insn-00bb7d04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7d08`](#insn-00bb7d08) → `01127548`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7d0c`](#insn-00bb7d0c) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bb7d10`](#insn-00bb7d10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb7ccc`](#insn-00bb7ccc)

~~~json
{
  "source": "00bb7ccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7cd0`](#insn-00bb7cd0)

~~~json
{
  "source": "00bb7cd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ce0`](#insn-00bb7ce0)

~~~json
{
  "source": "00bb7ce0",
  "target": "01127548",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7ce4`](#insn-00bb7ce4)

~~~json
{
  "source": "00bb7ce4",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7cec`](#insn-00bb7cec)

~~~json
{
  "source": "00bb7cec",
  "target": "01127570",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127570",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb7cf0`](#insn-00bb7cf0)

~~~json
{
  "source": "00bb7cf0",
  "target": "00bb7d04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7d08`](#insn-00bb7d08)

~~~json
{
  "source": "00bb7d08",
  "target": "01127548",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7d0c`](#insn-00bb7d0c)

~~~json
{
  "source": "00bb7d0c",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7d10`](#insn-00bb7d10)

~~~json
{
  "source": "00bb7d10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
