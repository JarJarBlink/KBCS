# 00bbe6ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bbe428`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0077.md#compare-0792d46e24dd2f298af5e71fde917c1a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbe6ac",
  "name": "FUN_00bbe6ac",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "19c39c73c690845723782dc2181947e13f07c8536cd54201aad7efbdab01a16c",
  "source_text_sha256": "19c39c73c690845723782dc2181947e13f07c8536cd54201aad7efbdab01a16c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbe6ac",
        "00bbe73b"
      ]
    ],
    "bytes_sha256": "ed6060f0abd89f9ba7c1486777e4b46f3b7bcd28365a8a1d29f652dc8ac1785b",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00bbe4d4](../00bbe/00bbe4d4.md)
- [00c5bd30](../00c5b/00c5bd30.md)
- [00c5bd40](../00c5b/00c5bd40.md)
- [00c5e6e0](../00c5e/00c5e6e0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 830 bytes

~~~c

void FUN_00bbe6ac(long param_1)

{
  long lVar1;
  long *plVar2;
  byte *pbVar3;
  
  lVar1 = DAT_011276b0;
  if (DAT_011276b0 != 0) {
    _ZN8firebase5Mutex7AcquireEv(DAT_011276b0);
    DAT_01127748 = 1;
    FUN_00bbe4d4();
                    /* try { // try from 00bbe6e0 to 00cbe743 has its CatchHandler @ 00bbe9ac */
    _ZN8firebase5Mutex7ReleaseEv(lVar1);
  }
  _ZN8firebase5Mutex7AcquireEv(param_1);
  plVar2 = *(long **)(param_1 + 0x28);
  if (plVar2 == (long *)0x0) {
    pbVar3 = (byte *)0x0;
  }
  else {
    pbVar3 = (byte *)(**(code **)(*plVar2 + 0x38))(plVar2,param_1 + 0x30);
  }
  _ZN8firebase5Mutex7ReleaseEv(param_1);
  if ((*pbVar3 & 1) == 0) {
    pbVar3 = pbVar3 + 1;
  }
  else {
    pbVar3 = *(byte **)(pbVar3 + 0x10);
  }
  _ZN8firebase9messaging29NotifyListenerOnTokenReceivedEPKc(pbVar3);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbe6ac"></a> `00bbe6ac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbe6b0"></a> `00bbe6b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe6b4"></a> `00bbe6b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbe6b8"></a> `00bbe6b8` | `48 2b 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbe6bc"></a> `00bbe6bc` | `14 59 43 f9` | ldr x20,[x8, #0x6b0] | `FALL_THROUGH`
<a id="insn-00bbe6c0"></a> `00bbe6c0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbe6c4"></a> `00bbe6c4` | `34 01 00 b4` | cbz x20,0x00bbe6e8 | `CONDITIONAL_JUMP`
<a id="insn-00bbe6c8"></a> `00bbe6c8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbe6cc"></a> `00bbe6cc` | `99 75 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe6d0"></a> `00bbe6d0` | `48 2b 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bbe6d4"></a> `00bbe6d4` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bbe6d8"></a> `00bbe6d8` | `09 21 1d 39` | strb w9,[x8, #0x748] | `FALL_THROUGH`
<a id="insn-00bbe6dc"></a> `00bbe6dc` | `7e ff ff 97` | bl 0x00bbe4d4 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe6e0"></a> `00bbe6e0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbe6e4"></a> `00bbe6e4` | `97 75 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe6e8"></a> `00bbe6e8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe6ec"></a> `00bbe6ec` | `91 75 02 94` | bl 0x00c5bd30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe6f0"></a> `00bbe6f0` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bbe6f4"></a> `00bbe6f4` | `e0 00 00 b4` | cbz x0,0x00bbe710 | `CONDITIONAL_JUMP`
<a id="insn-00bbe6f8"></a> `00bbe6f8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbe6fc"></a> `00bbe6fc` | `61 c2 00 91` | add x1,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bbe700"></a> `00bbe700` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bbe704"></a> `00bbe704` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbe708"></a> `00bbe708` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbe70c"></a> `00bbe70c` | `02 00 00 14` | b 0x00bbe714 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbe710"></a> `00bbe710` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00bbe714"></a> `00bbe714` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe718"></a> `00bbe718` | `8a 75 02 94` | bl 0x00c5bd40 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe71c"></a> `00bbe71c` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bbe720"></a> `00bbe720` | `68 00 00 37` | tbnz w8,#0x0,0x00bbe72c | `CONDITIONAL_JUMP`
<a id="insn-00bbe724"></a> `00bbe724` | `80 06 00 91` | add x0,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bbe728"></a> `00bbe728` | `02 00 00 14` | b 0x00bbe730 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbe72c"></a> `00bbe72c` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe730"></a> `00bbe730` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe734"></a> `00bbe734` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbe738"></a> `00bbe738` | `ea 7f 02 14` | b 0x00c5e6e0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbe6ac`](#insn-00bbe6ac) 範囲 `[['00bbe6ac', '00bbe6c7']]`
  - `CONDITIONAL_JUMP` [`00bbe6c4`](#insn-00bbe6c4) → [`00bbe6e8`](#insn-00bbe6e8)
  - `FALL_THROUGH` [`00bbe6c4`](#insn-00bbe6c4) → [`00bbe6c8`](#insn-00bbe6c8)
- ブロック [`00bbe6c8`](#insn-00bbe6c8) 範囲 `[['00bbe6c8', '00bbe6df']]`
  - `FALL_THROUGH` [`00bbe6dc`](#insn-00bbe6dc) → [`00bbe6e0`](#insn-00bbe6e0)
- ブロック [`00bbe6e0`](#insn-00bbe6e0) 範囲 `[['00bbe6e0', '00bbe6e7']]`
  - `FALL_THROUGH` [`00bbe6e4`](#insn-00bbe6e4) → [`00bbe6e8`](#insn-00bbe6e8)
- ブロック [`00bbe6e8`](#insn-00bbe6e8) 範囲 `[['00bbe6e8', '00bbe6f7']]`
  - `CONDITIONAL_JUMP` [`00bbe6f4`](#insn-00bbe6f4) → [`00bbe710`](#insn-00bbe710)
  - `FALL_THROUGH` [`00bbe6f4`](#insn-00bbe6f4) → [`00bbe6f8`](#insn-00bbe6f8)
- ブロック [`00bbe6f8`](#insn-00bbe6f8) 範囲 `[['00bbe6f8', '00bbe70f']]`
  - `UNCONDITIONAL_JUMP` [`00bbe70c`](#insn-00bbe70c) → [`00bbe714`](#insn-00bbe714)
- ブロック [`00bbe710`](#insn-00bbe710) 範囲 `[['00bbe710', '00bbe713']]`
  - `FALL_THROUGH` [`00bbe710`](#insn-00bbe710) → [`00bbe714`](#insn-00bbe714)
- ブロック [`00bbe714`](#insn-00bbe714) 範囲 `[['00bbe714', '00bbe723']]`
  - `CONDITIONAL_JUMP` [`00bbe720`](#insn-00bbe720) → [`00bbe72c`](#insn-00bbe72c)
  - `FALL_THROUGH` [`00bbe720`](#insn-00bbe720) → [`00bbe724`](#insn-00bbe724)
- ブロック [`00bbe724`](#insn-00bbe724) 範囲 `[['00bbe724', '00bbe72b']]`
  - `UNCONDITIONAL_JUMP` [`00bbe728`](#insn-00bbe728) → [`00bbe730`](#insn-00bbe730)
- ブロック [`00bbe72c`](#insn-00bbe72c) 範囲 `[['00bbe72c', '00bbe72f']]`
  - `FALL_THROUGH` [`00bbe72c`](#insn-00bbe72c) → [`00bbe730`](#insn-00bbe730)
- ブロック [`00bbe730`](#insn-00bbe730) 範囲 `[['00bbe730', '00bbe73b']]`

## 命令位置別の参照

- [`00bbe6ac`](#insn-00bbe6ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6b0`](#insn-00bbe6b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6bc`](#insn-00bbe6bc) → `011276b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbe6c4`](#insn-00bbe6c4) → [`00bbe6e8`](#insn-00bbe6e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6cc`](#insn-00bbe6cc) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6d8`](#insn-00bbe6d8) → `01127748`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bbe6dc`](#insn-00bbe6dc) → [`00bbe4d4`](00bbe4d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bbe4d4` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6e4`](#insn-00bbe6e4) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6ec`](#insn-00bbe6ec) → [`00c5bd30`](../00c5b/00c5bd30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd30` · 推定シンボル `None` · 推定型 `None`
- [`00bbe6f4`](#insn-00bbe6f4) → [`00bbe710`](#insn-00bbe710) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe70c`](#insn-00bbe70c) → [`00bbe714`](#insn-00bbe714) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe718`](#insn-00bbe718) → [`00c5bd40`](../00c5b/00c5bd40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bd40` · 推定シンボル `None` · 推定型 `None`
- [`00bbe720`](#insn-00bbe720) → [`00bbe72c`](#insn-00bbe72c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe728`](#insn-00bbe728) → [`00bbe730`](#insn-00bbe730) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe730`](#insn-00bbe730) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe738`](#insn-00bbe738) → [`00c5e6e0`](../00c5e/00c5e6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e6e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbe6ac`](#insn-00bbe6ac)

~~~json
{
  "source": "00bbe6ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe6b0`](#insn-00bbe6b0)

~~~json
{
  "source": "00bbe6b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe6bc`](#insn-00bbe6bc)

~~~json
{
  "source": "00bbe6bc",
  "target": "011276b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011276b0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbe6c4`](#insn-00bbe6c4)

~~~json
{
  "source": "00bbe6c4",
  "target": "00bbe6e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe6cc`](#insn-00bbe6cc)

~~~json
{
  "source": "00bbe6cc",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe6d8`](#insn-00bbe6d8)

~~~json
{
  "source": "00bbe6d8",
  "target": "01127748",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127748",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbe6dc`](#insn-00bbe6dc)

~~~json
{
  "source": "00bbe6dc",
  "target": "00bbe4d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe6e4`](#insn-00bbe6e4)

~~~json
{
  "source": "00bbe6e4",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe6ec`](#insn-00bbe6ec)

~~~json
{
  "source": "00bbe6ec",
  "target": "00c5bd30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe6f4`](#insn-00bbe6f4)

~~~json
{
  "source": "00bbe6f4",
  "target": "00bbe710",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe70c`](#insn-00bbe70c)

~~~json
{
  "source": "00bbe70c",
  "target": "00bbe714",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe718`](#insn-00bbe718)

~~~json
{
  "source": "00bbe718",
  "target": "00c5bd40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe720`](#insn-00bbe720)

~~~json
{
  "source": "00bbe720",
  "target": "00bbe72c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe728`](#insn-00bbe728)

~~~json
{
  "source": "00bbe728",
  "target": "00bbe730",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe730`](#insn-00bbe730)

~~~json
{
  "source": "00bbe730",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe738`](#insn-00bbe738)

~~~json
{
  "source": "00bbe738",
  "target": "00c5e6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
