# 00bff5ac

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bff328`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff328.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-25b45c4184101e03497bee691209a47f)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bff5ac",
  "name": "_ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE8readsomeEPcl",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "db906a487f466f4a2af163c491db7a81bf82f9cc07242105a2f8da4fff9a09f8",
  "source_text_sha256": "db906a487f466f4a2af163c491db7a81bf82f9cc07242105a2f8da4fff9a09f8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bff5ac",
        "00bff6ab"
      ]
    ],
    "bytes_sha256": "f7ccf45f9e3c44a2e64deb26c9c24cde3785f35ae096d702e48e46fdcca1aaa3",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c595d0](../00c59/00c595d0.md)
- [00c5b100](../00c5b/00c5b100.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1275 bytes

~~~c

long _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE8readsomeEPcl
               (long *param_1,undefined8 param_2,long param_3)

{
  long *plVar1;
  long lVar2;
  long lVar3;
  uint uVar4;
  char local_14 [4];
  
  param_1[1] = 0;
  _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6sentryC1ERS3_b(local_14,param_1,1);
  if (local_14[0] == '\0') {
    uVar4 = 4;
  }
  else {
    plVar1 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
    if ((ulong)plVar1[3] < (ulong)plVar1[4]) {
      lVar2 = plVar1[4] - plVar1[3];
    }
    else {
      lVar2 = (**(code **)(*plVar1 + 0x38))();
    }
    if (lVar2 == -1) {
      uVar4 = 2;
    }
    else if (lVar2 == 0) {
      uVar4 = 0;
    }
    else {
      if (param_3 <= lVar2) {
        lVar2 = param_3;
      }
                    /* catch() { ... } // from try @ 00bff4e4 with catch @ 00bff650 */
      plVar1 = *(long **)((long)param_1 + *(long *)(*param_1 + -0x18) + 0x28);
      lVar3 = (**(code **)(*plVar1 + 0x40))(plVar1,param_2,lVar2);
      param_1[1] = lVar3;
      uVar4 = 0;
      if (lVar3 != lVar2) {
        uVar4 = 6;
      }
    }
  }
  lVar2 = (long)param_1 + *(long *)(*param_1 + -0x18);
  _ZNSt6__ndk18ios_base5clearEj(lVar2,*(uint *)(lVar2 + 0x20) | uVar4);
  return param_1[1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bff5ac"></a> `00bff5ac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bff5b0"></a> `00bff5b0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bff5b4"></a> `00bff5b4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff5b8"></a> `00bff5b8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff5bc"></a> `00bff5bc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bff5c0"></a> `00bff5c0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bff5c4"></a> `00bff5c4` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00bff5c8"></a> `00bff5c8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bff5cc"></a> `00bff5cc` | `1f 04 00 f9` | str xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bff5d0"></a> `00bff5d0` | `a0 73 00 91` | add x0,x29,#0x1c | `FALL_THROUGH`
<a id="insn-00bff5d4"></a> `00bff5d4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bff5d8"></a> `00bff5d8` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bff5dc"></a> `00bff5dc` | `c9 6e 01 94` | bl 0x00c5b100 | `UNCONDITIONAL_CALL`
<a id="insn-00bff5e0"></a> `00bff5e0` | `a8 73 40 39` | ldrb w8,[x29, #0x1c] | `FALL_THROUGH`
<a id="insn-00bff5e4"></a> `00bff5e4` | `48 01 00 34` | cbz w8,0x00bff60c | `CONDITIONAL_JUMP`
<a id="insn-00bff5e8"></a> `00bff5e8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff5ec"></a> `00bff5ec` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff5f0"></a> `00bff5f0` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bff5f4"></a> `00bff5f4` | `00 15 40 f9` | ldr x0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bff5f8"></a> `00bff5f8` | `08 a4 41 a9` | ldp x8,x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bff5fc"></a> `00bff5fc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bff600"></a> `00bff600` | `a2 00 00 54` | b.cs 0x00bff614 | `CONDITIONAL_JUMP`
<a id="insn-00bff604"></a> `00bff604` | `20 01 08 cb` | sub x0,x9,x8 | `FALL_THROUGH`
<a id="insn-00bff608"></a> `00bff608` | `06 00 00 14` | b 0x00bff620 | `UNCONDITIONAL_JUMP`
<a id="insn-00bff60c"></a> `00bff60c` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bff610"></a> `00bff610` | `1b 00 00 14` | b 0x00bff67c | `UNCONDITIONAL_JUMP`
<a id="insn-00bff614"></a> `00bff614` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bff618"></a> `00bff618` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bff61c"></a> `00bff61c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bff620"></a> `00bff620` | `1f 04 00 b1` | cmn x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bff624"></a> `00bff624` | `80 00 00 54` | b.eq 0x00bff634 | `CONDITIONAL_JUMP`
<a id="insn-00bff628"></a> `00bff628` | `a0 00 00 b5` | cbnz x0,0x00bff63c | `CONDITIONAL_JUMP`
<a id="insn-00bff62c"></a> `00bff62c` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bff630"></a> `00bff630` | `13 00 00 14` | b 0x00bff67c | `UNCONDITIONAL_JUMP`
<a id="insn-00bff634"></a> `00bff634` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00bff638"></a> `00bff638` | `11 00 00 14` | b 0x00bff67c | `UNCONDITIONAL_JUMP`
<a id="insn-00bff63c"></a> `00bff63c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bff640"></a> `00bff640` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00bff644"></a> `00bff644` | `15 b0 95 9a` | csel x21,x0,x21,lt | `FALL_THROUGH`
<a id="insn-00bff648"></a> `00bff648` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff64c"></a> `00bff64c` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bff650"></a> `00bff650` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bff654"></a> `00bff654` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00bff658"></a> `00bff658` | `29 21 40 f9` | ldr x9,[x9, #0x40] | `FALL_THROUGH`
<a id="insn-00bff65c"></a> `00bff65c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bff660"></a> `00bff660` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bff664"></a> `00bff664` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bff668"></a> `00bff668` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00bff66c"></a> `00bff66c` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00bff670"></a> `00bff670` | `c8 00 80 52` | mov w8,#0x6 | `FALL_THROUGH`
<a id="insn-00bff674"></a> `00bff674` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff678"></a> `00bff678` | `e8 03 88 1a` | csel w8,wzr,w8,eq | `FALL_THROUGH`
<a id="insn-00bff67c"></a> `00bff67c` | `69 02 40 f9` | ldr x9,[x19] | `FALL_THROUGH`
<a id="insn-00bff680"></a> `00bff680` | `29 81 5e f8` | ldur x9,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00bff684"></a> `00bff684` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-00bff688"></a> `00bff688` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bff68c"></a> `00bff68c` | `21 01 08 2a` | orr w1,w9,w8 | `FALL_THROUGH`
<a id="insn-00bff690"></a> `00bff690` | `d0 67 01 94` | bl 0x00c595d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff694"></a> `00bff694` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bff698"></a> `00bff698` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bff69c"></a> `00bff69c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff6a0"></a> `00bff6a0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bff6a4"></a> `00bff6a4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff6a8"></a> `00bff6a8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bff5ac`](#insn-00bff5ac) 範囲 `[['00bff5ac', '00bff5e7']]`
  - `CONDITIONAL_JUMP` [`00bff5e4`](#insn-00bff5e4) → [`00bff60c`](#insn-00bff60c)
  - `FALL_THROUGH` [`00bff5e4`](#insn-00bff5e4) → [`00bff5e8`](#insn-00bff5e8)
- ブロック [`00bff5e8`](#insn-00bff5e8) 範囲 `[['00bff5e8', '00bff603']]`
  - `CONDITIONAL_JUMP` [`00bff600`](#insn-00bff600) → [`00bff614`](#insn-00bff614)
  - `FALL_THROUGH` [`00bff600`](#insn-00bff600) → [`00bff604`](#insn-00bff604)
- ブロック [`00bff604`](#insn-00bff604) 範囲 `[['00bff604', '00bff60b']]`
  - `UNCONDITIONAL_JUMP` [`00bff608`](#insn-00bff608) → [`00bff620`](#insn-00bff620)
- ブロック [`00bff60c`](#insn-00bff60c) 範囲 `[['00bff60c', '00bff613']]`
  - `UNCONDITIONAL_JUMP` [`00bff610`](#insn-00bff610) → [`00bff67c`](#insn-00bff67c)
- ブロック [`00bff614`](#insn-00bff614) 範囲 `[['00bff614', '00bff61f']]`
  - `FALL_THROUGH` [`00bff61c`](#insn-00bff61c) → [`00bff620`](#insn-00bff620)
- ブロック [`00bff620`](#insn-00bff620) 範囲 `[['00bff620', '00bff627']]`
  - `CONDITIONAL_JUMP` [`00bff624`](#insn-00bff624) → [`00bff634`](#insn-00bff634)
  - `FALL_THROUGH` [`00bff624`](#insn-00bff624) → [`00bff628`](#insn-00bff628)
- ブロック [`00bff628`](#insn-00bff628) 範囲 `[['00bff628', '00bff62b']]`
  - `CONDITIONAL_JUMP` [`00bff628`](#insn-00bff628) → [`00bff63c`](#insn-00bff63c)
  - `FALL_THROUGH` [`00bff628`](#insn-00bff628) → [`00bff62c`](#insn-00bff62c)
- ブロック [`00bff62c`](#insn-00bff62c) 範囲 `[['00bff62c', '00bff633']]`
  - `UNCONDITIONAL_JUMP` [`00bff630`](#insn-00bff630) → [`00bff67c`](#insn-00bff67c)
- ブロック [`00bff634`](#insn-00bff634) 範囲 `[['00bff634', '00bff63b']]`
  - `UNCONDITIONAL_JUMP` [`00bff638`](#insn-00bff638) → [`00bff67c`](#insn-00bff67c)
- ブロック [`00bff63c`](#insn-00bff63c) 範囲 `[['00bff63c', '00bff64f']]`
  - `FALL_THROUGH` [`00bff64c`](#insn-00bff64c) → [`00bff650`](#insn-00bff650)
- ブロック [`00bff650`](#insn-00bff650) 範囲 `[['00bff650', '00bff67b']]`
  - `FALL_THROUGH` [`00bff678`](#insn-00bff678) → [`00bff67c`](#insn-00bff67c)
- ブロック [`00bff67c`](#insn-00bff67c) 範囲 `[['00bff67c', '00bff6ab']]`

## 命令位置別の参照

- [`00bff5b0`](#insn-00bff5b0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff5b4`](#insn-00bff5b4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff5b8`](#insn-00bff5b8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff5dc`](#insn-00bff5dc) → [`00c5b100`](../00c5b/00c5b100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b100` · 推定シンボル `None` · 推定型 `None`
- [`00bff5e0`](#insn-00bff5e0) → `Stack[-0x14]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff5e4`](#insn-00bff5e4) → [`00bff60c`](#insn-00bff60c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff600`](#insn-00bff600) → [`00bff614`](#insn-00bff614) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff608`](#insn-00bff608) → [`00bff620`](#insn-00bff620) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff610`](#insn-00bff610) → [`00bff67c`](#insn-00bff67c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff624`](#insn-00bff624) → [`00bff634`](#insn-00bff634) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff628`](#insn-00bff628) → [`00bff63c`](#insn-00bff63c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff630`](#insn-00bff630) → [`00bff67c`](#insn-00bff67c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff638`](#insn-00bff638) → [`00bff67c`](#insn-00bff67c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff690`](#insn-00bff690) → [`00c595d0`](../00c59/00c595d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595d0` · 推定シンボル `None` · 推定型 `None`
- [`00bff698`](#insn-00bff698) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff69c`](#insn-00bff69c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff6a0`](#insn-00bff6a0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bff5b0`](#insn-00bff5b0)

~~~json
{
  "source": "00bff5b0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff5b4`](#insn-00bff5b4)

~~~json
{
  "source": "00bff5b4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff5b8`](#insn-00bff5b8)

~~~json
{
  "source": "00bff5b8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff5dc`](#insn-00bff5dc)

~~~json
{
  "source": "00bff5dc",
  "target": "00c5b100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff5e0`](#insn-00bff5e0)

~~~json
{
  "source": "00bff5e0",
  "target": "Stack[-0x14]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff5e4`](#insn-00bff5e4)

~~~json
{
  "source": "00bff5e4",
  "target": "00bff60c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff600`](#insn-00bff600)

~~~json
{
  "source": "00bff600",
  "target": "00bff614",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff608`](#insn-00bff608)

~~~json
{
  "source": "00bff608",
  "target": "00bff620",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff610`](#insn-00bff610)

~~~json
{
  "source": "00bff610",
  "target": "00bff67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff624`](#insn-00bff624)

~~~json
{
  "source": "00bff624",
  "target": "00bff634",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff628`](#insn-00bff628)

~~~json
{
  "source": "00bff628",
  "target": "00bff63c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff630`](#insn-00bff630)

~~~json
{
  "source": "00bff630",
  "target": "00bff67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff638`](#insn-00bff638)

~~~json
{
  "source": "00bff638",
  "target": "00bff67c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff690`](#insn-00bff690)

~~~json
{
  "source": "00bff690",
  "target": "00c595d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff698`](#insn-00bff698)

~~~json
{
  "source": "00bff698",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff69c`](#insn-00bff69c)

~~~json
{
  "source": "00bff69c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff6a0`](#insn-00bff6a0)

~~~json
{
  "source": "00bff6a0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
