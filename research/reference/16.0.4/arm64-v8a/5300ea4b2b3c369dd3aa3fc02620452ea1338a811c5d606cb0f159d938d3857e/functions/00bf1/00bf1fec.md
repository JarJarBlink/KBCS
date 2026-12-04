# 00bf1fec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf1d68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1d68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0016.md#compare-72c97e4e14552c3f2c128c6bbe91ff48)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf1fec",
  "name": "_ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5rfindEPKcmm",
  "size": 184,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b4039402849bce2ed6addbbf232d9ecef13a8c2b34be869e414934e211e5efb4",
  "source_text_sha256": "b4039402849bce2ed6addbbf232d9ecef13a8c2b34be869e414934e211e5efb4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf1fec",
        "00bf20a3"
      ]
    ],
    "bytes_sha256": "6916375c1daceb5a7abefdc2b3b8069248ec6364a23651d7c2cb2d4dd7b2d26f",
    "instruction_count": 46,
    "instruction_bytes": 184,
    "body_bytes": 184,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1413 bytes

~~~c

long _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5rfindEPKcmm
               (byte *param_1,byte *param_2,ulong param_3,ulong param_4)

{
  byte *pbVar1;
  byte *pbVar2;
  byte *pbVar3;
  ulong uVar4;
  ulong uVar5;
  byte *pbVar6;
  long lVar7;
  byte *pbVar8;
  byte *pbVar9;
  byte *pbVar10;
  ulong uVar11;
  
  uVar11 = *(ulong *)(param_1 + 8);
  pbVar6 = *(byte **)(param_1 + 0x10);
  if ((*param_1 & 1) == 0) {
    pbVar6 = param_1 + 1;
    uVar11 = (ulong)(*param_1 >> 1);
  }
  uVar4 = uVar11;
  if (param_3 <= uVar11) {
    uVar4 = param_3;
  }
  uVar5 = uVar4 + param_4;
  if (uVar11 - uVar4 <= param_4) {
    uVar5 = uVar11;
  }
  pbVar2 = pbVar6 + uVar5;
  pbVar9 = pbVar2;
  if ((param_4 != 0) && (uVar5 != 0)) {
    pbVar8 = pbVar2;
    pbVar10 = pbVar6;
    do {
      pbVar9 = pbVar8;
      if (*pbVar10 == *param_2) {
        uVar11 = 1;
        do {
          pbVar9 = pbVar10;
          if (param_4 == uVar11) break;
          pbVar3 = pbVar10 + uVar11;
          pbVar9 = pbVar8;
          if (pbVar3 == pbVar2) goto LAB_00bf2090;
          pbVar1 = param_2 + uVar11;
          uVar11 = uVar11 + 1;
        } while (*pbVar3 == *pbVar1);
      }
      pbVar10 = pbVar10 + 1;
      pbVar8 = pbVar9;
    } while (pbVar10 != pbVar2);
  }
LAB_00bf2090:
  lVar7 = (long)pbVar9 - (long)pbVar6;
  if (pbVar9 == pbVar2 && param_4 != 0) {
    lVar7 = -1;
  }
  return lVar7;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf1fec"></a> `00bf1fec` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bf1ff0"></a> `00bf1ff0` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bf1ff4"></a> `00bf1ff4` | `09 ac 40 a9` | ldp x9,x11,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bf1ff8"></a> `00bf1ff8` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1ffc"></a> `00bf1ffc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2000"></a> `00bf2000` | `68 15 80 9a` | csinc x8,x11,x0,ne | `FALL_THROUGH`
<a id="insn-00bf2004"></a> `00bf2004` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bf2008"></a> `00bf2008` | `3f 01 02 eb` | cmp x9,x2 | `FALL_THROUGH`
<a id="insn-00bf200c"></a> `00bf200c` | `2a 31 82 9a` | csel x10,x9,x2,cc | `FALL_THROUGH`
<a id="insn-00bf2010"></a> `00bf2010` | `2b 01 0a cb` | sub x11,x9,x10 | `FALL_THROUGH`
<a id="insn-00bf2014"></a> `00bf2014` | `4a 01 03 8b` | add x10,x10,x3 | `FALL_THROUGH`
<a id="insn-00bf2018"></a> `00bf2018` | `7f 01 03 eb` | cmp x11,x3 | `FALL_THROUGH`
<a id="insn-00bf201c"></a> `00bf201c` | `4a 81 89 9a` | csel x10,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00bf2020"></a> `00bf2020` | `09 01 0a 8b` | add x9,x8,x10 | `FALL_THROUGH`
<a id="insn-00bf2024"></a> `00bf2024` | `43 03 00 b4` | cbz x3,0x00bf208c | `CONDITIONAL_JUMP`
<a id="insn-00bf2028"></a> `00bf2028` | `2a 03 00 b4` | cbz x10,0x00bf208c | `CONDITIONAL_JUMP`
<a id="insn-00bf202c"></a> `00bf202c` | `2b 00 40 39` | ldrb w11,[x1] | `FALL_THROUGH`
<a id="insn-00bf2030"></a> `00bf2030` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-00bf2034"></a> `00bf2034` | `ea 03 09 aa` | mov x10,x9 | `FALL_THROUGH`
<a id="insn-00bf2038"></a> `00bf2038` | `8d 01 40 39` | ldrb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bf203c"></a> `00bf203c` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00bf2040"></a> `00bf2040` | `a0 00 00 54` | b.eq 0x00bf2054 | `CONDITIONAL_JUMP`
<a id="insn-00bf2044"></a> `00bf2044` | `8c 05 00 91` | add x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2048"></a> `00bf2048` | `9f 01 09 eb` | cmp x12,x9 | `FALL_THROUGH`
<a id="insn-00bf204c"></a> `00bf204c` | `61 ff ff 54` | b.ne 0x00bf2038 | `CONDITIONAL_JUMP`
<a id="insn-00bf2050"></a> `00bf2050` | `10 00 00 14` | b 0x00bf2090 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf2054"></a> `00bf2054` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2058"></a> `00bf2058` | `7f 00 0d eb` | cmp x3,x13 | `FALL_THROUGH`
<a id="insn-00bf205c"></a> `00bf205c` | `40 01 00 54` | b.eq 0x00bf2084 | `CONDITIONAL_JUMP`
<a id="insn-00bf2060"></a> `00bf2060` | `8e 01 0d 8b` | add x14,x12,x13 | `FALL_THROUGH`
<a id="insn-00bf2064"></a> `00bf2064` | `df 01 09 eb` | cmp x14,x9 | `FALL_THROUGH`
<a id="insn-00bf2068"></a> `00bf2068` | `40 01 00 54` | b.eq 0x00bf2090 | `CONDITIONAL_JUMP`
<a id="insn-00bf206c"></a> `00bf206c` | `ce 01 40 39` | ldrb w14,[x14] | `FALL_THROUGH`
<a id="insn-00bf2070"></a> `00bf2070` | `2f 68 6d 38` | ldrb w15,[x1, x13, LSL ] | `FALL_THROUGH`
<a id="insn-00bf2074"></a> `00bf2074` | `ad 05 00 91` | add x13,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2078"></a> `00bf2078` | `df 01 0f 6b` | cmp w14,w15 | `FALL_THROUGH`
<a id="insn-00bf207c"></a> `00bf207c` | `e0 fe ff 54` | b.eq 0x00bf2058 | `CONDITIONAL_JUMP`
<a id="insn-00bf2080"></a> `00bf2080` | `f1 ff ff 17` | b 0x00bf2044 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf2084"></a> `00bf2084` | `ea 03 0c aa` | mov x10,x12 | `FALL_THROUGH`
<a id="insn-00bf2088"></a> `00bf2088` | `ef ff ff 17` | b 0x00bf2044 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf208c"></a> `00bf208c` | `ea 03 09 aa` | mov x10,x9 | `FALL_THROUGH`
<a id="insn-00bf2090"></a> `00bf2090` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00bf2094"></a> `00bf2094` | `48 01 08 cb` | sub x8,x10,x8 | `FALL_THROUGH`
<a id="insn-00bf2098"></a> `00bf2098` | `64 08 40 fa` | ccmp x3,#0x0,#0x4,eq | `FALL_THROUGH`
<a id="insn-00bf209c"></a> `00bf209c` | `00 01 9f da` | csinv x0,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-00bf20a0"></a> `00bf20a0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf1fec`](#insn-00bf1fec) 範囲 `[['00bf1fec', '00bf2027']]`
  - `CONDITIONAL_JUMP` [`00bf2024`](#insn-00bf2024) → [`00bf208c`](#insn-00bf208c)
  - `FALL_THROUGH` [`00bf2024`](#insn-00bf2024) → [`00bf2028`](#insn-00bf2028)
- ブロック [`00bf2028`](#insn-00bf2028) 範囲 `[['00bf2028', '00bf202b']]`
  - `CONDITIONAL_JUMP` [`00bf2028`](#insn-00bf2028) → [`00bf208c`](#insn-00bf208c)
  - `FALL_THROUGH` [`00bf2028`](#insn-00bf2028) → [`00bf202c`](#insn-00bf202c)
- ブロック [`00bf202c`](#insn-00bf202c) 範囲 `[['00bf202c', '00bf2037']]`
  - `FALL_THROUGH` [`00bf2034`](#insn-00bf2034) → [`00bf2038`](#insn-00bf2038)
- ブロック [`00bf2038`](#insn-00bf2038) 範囲 `[['00bf2038', '00bf2043']]`
  - `CONDITIONAL_JUMP` [`00bf2040`](#insn-00bf2040) → [`00bf2054`](#insn-00bf2054)
  - `FALL_THROUGH` [`00bf2040`](#insn-00bf2040) → [`00bf2044`](#insn-00bf2044)
- ブロック [`00bf2044`](#insn-00bf2044) 範囲 `[['00bf2044', '00bf204f']]`
  - `CONDITIONAL_JUMP` [`00bf204c`](#insn-00bf204c) → [`00bf2038`](#insn-00bf2038)
  - `FALL_THROUGH` [`00bf204c`](#insn-00bf204c) → [`00bf2050`](#insn-00bf2050)
- ブロック [`00bf2050`](#insn-00bf2050) 範囲 `[['00bf2050', '00bf2053']]`
  - `UNCONDITIONAL_JUMP` [`00bf2050`](#insn-00bf2050) → [`00bf2090`](#insn-00bf2090)
- ブロック [`00bf2054`](#insn-00bf2054) 範囲 `[['00bf2054', '00bf2057']]`
  - `FALL_THROUGH` [`00bf2054`](#insn-00bf2054) → [`00bf2058`](#insn-00bf2058)
- ブロック [`00bf2058`](#insn-00bf2058) 範囲 `[['00bf2058', '00bf205f']]`
  - `CONDITIONAL_JUMP` [`00bf205c`](#insn-00bf205c) → [`00bf2084`](#insn-00bf2084)
  - `FALL_THROUGH` [`00bf205c`](#insn-00bf205c) → [`00bf2060`](#insn-00bf2060)
- ブロック [`00bf2060`](#insn-00bf2060) 範囲 `[['00bf2060', '00bf206b']]`
  - `CONDITIONAL_JUMP` [`00bf2068`](#insn-00bf2068) → [`00bf2090`](#insn-00bf2090)
  - `FALL_THROUGH` [`00bf2068`](#insn-00bf2068) → [`00bf206c`](#insn-00bf206c)
- ブロック [`00bf206c`](#insn-00bf206c) 範囲 `[['00bf206c', '00bf207f']]`
  - `CONDITIONAL_JUMP` [`00bf207c`](#insn-00bf207c) → [`00bf2058`](#insn-00bf2058)
  - `FALL_THROUGH` [`00bf207c`](#insn-00bf207c) → [`00bf2080`](#insn-00bf2080)
- ブロック [`00bf2080`](#insn-00bf2080) 範囲 `[['00bf2080', '00bf2083']]`
  - `UNCONDITIONAL_JUMP` [`00bf2080`](#insn-00bf2080) → [`00bf2044`](#insn-00bf2044)
- ブロック [`00bf2084`](#insn-00bf2084) 範囲 `[['00bf2084', '00bf208b']]`
  - `UNCONDITIONAL_JUMP` [`00bf2088`](#insn-00bf2088) → [`00bf2044`](#insn-00bf2044)
- ブロック [`00bf208c`](#insn-00bf208c) 範囲 `[['00bf208c', '00bf208f']]`
  - `FALL_THROUGH` [`00bf208c`](#insn-00bf208c) → [`00bf2090`](#insn-00bf2090)
- ブロック [`00bf2090`](#insn-00bf2090) 範囲 `[['00bf2090', '00bf20a3']]`

## 命令位置別の参照

- [`00bf2024`](#insn-00bf2024) → [`00bf208c`](#insn-00bf208c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2028`](#insn-00bf2028) → [`00bf208c`](#insn-00bf208c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2040`](#insn-00bf2040) → [`00bf2054`](#insn-00bf2054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf204c`](#insn-00bf204c) → [`00bf2038`](#insn-00bf2038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2050`](#insn-00bf2050) → [`00bf2090`](#insn-00bf2090) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf205c`](#insn-00bf205c) → [`00bf2084`](#insn-00bf2084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2068`](#insn-00bf2068) → [`00bf2090`](#insn-00bf2090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf207c`](#insn-00bf207c) → [`00bf2058`](#insn-00bf2058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2080`](#insn-00bf2080) → [`00bf2044`](#insn-00bf2044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2088`](#insn-00bf2088) → [`00bf2044`](#insn-00bf2044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf2024`](#insn-00bf2024)

~~~json
{
  "source": "00bf2024",
  "target": "00bf208c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2028`](#insn-00bf2028)

~~~json
{
  "source": "00bf2028",
  "target": "00bf208c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2040`](#insn-00bf2040)

~~~json
{
  "source": "00bf2040",
  "target": "00bf2054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf204c`](#insn-00bf204c)

~~~json
{
  "source": "00bf204c",
  "target": "00bf2038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2050`](#insn-00bf2050)

~~~json
{
  "source": "00bf2050",
  "target": "00bf2090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf205c`](#insn-00bf205c)

~~~json
{
  "source": "00bf205c",
  "target": "00bf2084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2068`](#insn-00bf2068)

~~~json
{
  "source": "00bf2068",
  "target": "00bf2090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf207c`](#insn-00bf207c)

~~~json
{
  "source": "00bf207c",
  "target": "00bf2058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2080`](#insn-00bf2080)

~~~json
{
  "source": "00bf2080",
  "target": "00bf2044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2088`](#insn-00bf2088)

~~~json
{
  "source": "00bf2088",
  "target": "00bf2044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
