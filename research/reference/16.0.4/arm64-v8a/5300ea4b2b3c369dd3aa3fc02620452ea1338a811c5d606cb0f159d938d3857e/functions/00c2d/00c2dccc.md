# 00c2dccc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00c2da48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2da48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/detail_skipped-0019.md#compare-d24abbb4c21414fe8cb3944d58b5d8ce)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2dccc",
  "name": "_ZNSt6__ndk114__num_put_base14__format_floatEPcPKcj",
  "size": 184,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "73193b34f2b58a8348676a145a47c49b530079fb80b9ecbf381a6f66fe5efcac",
  "source_text_sha256": "73193b34f2b58a8348676a145a47c49b530079fb80b9ecbf381a6f66fe5efcac",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2dccc",
        "00c2dd83"
      ]
    ],
    "bytes_sha256": "ef4d67893758e19ea7d9b1fdc0e195f3d86a8af745e9436d5856a53e06229c56",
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

## 疑似コード / UTF-8 1353 bytes

~~~c

bool _ZNSt6__ndk114__num_put_base14__format_floatEPcPKcj(char *param_1,char *param_2,uint param_3)

{
  uint uVar1;
  bool bVar2;
  char *pcVar3;
  char *pcVar4;
  char cVar5;
  char cVar6;
  
                    /* try { // try from 00c2dcd4 to 00d2dd3f has its CatchHandler @ 00c2d764 */
  pcVar3 = param_1;
  if ((param_3 >> 0xb & 1) != 0) {
    pcVar3 = param_1 + 1;
    *param_1 = '+';
  }
  pcVar4 = pcVar3;
  if ((param_3 >> 10 & 1) != 0) {
    pcVar4 = pcVar3 + 1;
    *pcVar3 = '#';
  }
  uVar1 = param_3 & 0x104;
  pcVar3 = pcVar4;
  if (uVar1 != 0x104) {
    pcVar3 = pcVar4 + 2;
    pcVar4[0] = '.';
    pcVar4[1] = '*';
  }
  cVar6 = *param_2;
  while (cVar6 != '\0') {
    param_2 = param_2 + 1;
    *pcVar3 = cVar6;
    pcVar3 = pcVar3 + 1;
    cVar6 = *param_2;
  }
  if (uVar1 == 0x100) {
    bVar2 = (param_3 & 0x4000) == 0;
                    /* try { // try from 00c2dd40 to 00d2dd4b has its CatchHandler @ 00c2e020 */
    cVar5 = 'E';
    cVar6 = 'e';
  }
  else if (uVar1 == 4) {
    bVar2 = (param_3 & 0x4000) == 0;
    cVar5 = 'F';
    cVar6 = 'f';
  }
  else if (uVar1 == 0x104) {
    bVar2 = (param_3 & 0x4000) == 0;
    cVar5 = 'A';
    cVar6 = 'a';
  }
  else {
    bVar2 = (param_3 & 0x4000) == 0;
    cVar5 = 'G';
    cVar6 = 'g';
  }
  if (!bVar2) {
    cVar6 = cVar5;
  }
  *pcVar3 = cVar6;
  return uVar1 != 0x104;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2dccc"></a> `00c2dccc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c2dcd0"></a> `00c2dcd0` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00c2dcd4"></a> `00c2dcd4` | `62 00 58 36` | tbz w2,#0xb,0x00c2dce0 | `CONDITIONAL_JUMP`
<a id="insn-00c2dcd8"></a> `00c2dcd8` | `69 05 80 52` | mov w9,#0x2b | `FALL_THROUGH`
<a id="insn-00c2dcdc"></a> `00c2dcdc` | `09 15 00 38` | strb w9,[x8], #0x1 | `FALL_THROUGH`
<a id="insn-00c2dce0"></a> `00c2dce0` | `62 00 50 36` | tbz w2,#0xa,0x00c2dcec | `CONDITIONAL_JUMP`
<a id="insn-00c2dce4"></a> `00c2dce4` | `69 04 80 52` | mov w9,#0x23 | `FALL_THROUGH`
<a id="insn-00c2dce8"></a> `00c2dce8` | `09 15 00 38` | strb w9,[x8], #0x1 | `FALL_THROUGH`
<a id="insn-00c2dcec"></a> `00c2dcec` | `89 20 80 52` | mov w9,#0x104 | `FALL_THROUGH`
<a id="insn-00c2dcf0"></a> `00c2dcf0` | `49 00 09 0a` | and w9,w2,w9 | `FALL_THROUGH`
<a id="insn-00c2dcf4"></a> `00c2dcf4` | `3f 11 04 71` | cmp w9,#0x104 | `FALL_THROUGH`
<a id="insn-00c2dcf8"></a> `00c2dcf8` | `60 00 00 54` | b.eq 0x00c2dd04 | `CONDITIONAL_JUMP`
<a id="insn-00c2dcfc"></a> `00c2dcfc` | `ca 45 85 52` | mov w10,#0x2a2e | `FALL_THROUGH`
<a id="insn-00c2dd00"></a> `00c2dd00` | `0a 25 00 78` | strh w10,[x8], #0x2 | `FALL_THROUGH`
<a id="insn-00c2dd04"></a> `00c2dd04` | `2a 00 40 39` | ldrb w10,[x1] | `FALL_THROUGH`
<a id="insn-00c2dd08"></a> `00c2dd08` | `aa 00 00 34` | cbz w10,0x00c2dd1c | `CONDITIONAL_JUMP`
<a id="insn-00c2dd0c"></a> `00c2dd0c` | `2b 04 00 91` | add x11,x1,#0x1 | `FALL_THROUGH`
<a id="insn-00c2dd10"></a> `00c2dd10` | `0a 15 00 38` | strb w10,[x8], #0x1 | `FALL_THROUGH`
<a id="insn-00c2dd14"></a> `00c2dd14` | `6a 15 40 38` | ldrb w10,[x11], #0x1 | `FALL_THROUGH`
<a id="insn-00c2dd18"></a> `00c2dd18` | `ca ff ff 35` | cbnz w10,0x00c2dd10 | `CONDITIONAL_JUMP`
<a id="insn-00c2dd1c"></a> `00c2dd1c` | `3f 01 04 71` | cmp w9,#0x100 | `FALL_THROUGH`
<a id="insn-00c2dd20"></a> `00c2dd20` | `e0 00 00 54` | b.eq 0x00c2dd3c | `CONDITIONAL_JUMP`
<a id="insn-00c2dd24"></a> `00c2dd24` | `3f 11 00 71` | cmp w9,#0x4 | `FALL_THROUGH`
<a id="insn-00c2dd28"></a> `00c2dd28` | `21 01 00 54` | b.ne 0x00c2dd4c | `CONDITIONAL_JUMP`
<a id="insn-00c2dd2c"></a> `00c2dd2c` | `5f 00 12 72` | tst w2,#0x4000 | `FALL_THROUGH`
<a id="insn-00c2dd30"></a> `00c2dd30` | `ca 08 80 52` | mov w10,#0x46 | `FALL_THROUGH`
<a id="insn-00c2dd34"></a> `00c2dd34` | `cb 0c 80 52` | mov w11,#0x66 | `FALL_THROUGH`
<a id="insn-00c2dd38"></a> `00c2dd38` | `0e 00 00 14` | b 0x00c2dd70 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2dd3c"></a> `00c2dd3c` | `5f 00 12 72` | tst w2,#0x4000 | `FALL_THROUGH`
<a id="insn-00c2dd40"></a> `00c2dd40` | `aa 08 80 52` | mov w10,#0x45 | `FALL_THROUGH`
<a id="insn-00c2dd44"></a> `00c2dd44` | `ab 0c 80 52` | mov w11,#0x65 | `FALL_THROUGH`
<a id="insn-00c2dd48"></a> `00c2dd48` | `0a 00 00 14` | b 0x00c2dd70 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2dd4c"></a> `00c2dd4c` | `3f 11 04 71` | cmp w9,#0x104 | `FALL_THROUGH`
<a id="insn-00c2dd50"></a> `00c2dd50` | `a0 00 00 54` | b.eq 0x00c2dd64 | `CONDITIONAL_JUMP`
<a id="insn-00c2dd54"></a> `00c2dd54` | `5f 00 12 72` | tst w2,#0x4000 | `FALL_THROUGH`
<a id="insn-00c2dd58"></a> `00c2dd58` | `ea 08 80 52` | mov w10,#0x47 | `FALL_THROUGH`
<a id="insn-00c2dd5c"></a> `00c2dd5c` | `eb 0c 80 52` | mov w11,#0x67 | `FALL_THROUGH`
<a id="insn-00c2dd60"></a> `00c2dd60` | `04 00 00 14` | b 0x00c2dd70 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2dd64"></a> `00c2dd64` | `5f 00 12 72` | tst w2,#0x4000 | `FALL_THROUGH`
<a id="insn-00c2dd68"></a> `00c2dd68` | `2a 08 80 52` | mov w10,#0x41 | `FALL_THROUGH`
<a id="insn-00c2dd6c"></a> `00c2dd6c` | `2b 0c 80 52` | mov w11,#0x61 | `FALL_THROUGH`
<a id="insn-00c2dd70"></a> `00c2dd70` | `6a 01 8a 1a` | csel w10,w11,w10,eq | `FALL_THROUGH`
<a id="insn-00c2dd74"></a> `00c2dd74` | `3f 11 04 71` | cmp w9,#0x104 | `FALL_THROUGH`
<a id="insn-00c2dd78"></a> `00c2dd78` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00c2dd7c"></a> `00c2dd7c` | `0a 01 00 39` | strb w10,[x8] | `FALL_THROUGH`
<a id="insn-00c2dd80"></a> `00c2dd80` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2dccc`](#insn-00c2dccc) 範囲 `[['00c2dccc', '00c2dcd3']]`
  - `FALL_THROUGH` [`00c2dcd0`](#insn-00c2dcd0) → [`00c2dcd4`](#insn-00c2dcd4)
- ブロック [`00c2dcd4`](#insn-00c2dcd4) 範囲 `[['00c2dcd4', '00c2dcd7']]`
  - `CONDITIONAL_JUMP` [`00c2dcd4`](#insn-00c2dcd4) → [`00c2dce0`](#insn-00c2dce0)
  - `FALL_THROUGH` [`00c2dcd4`](#insn-00c2dcd4) → [`00c2dcd8`](#insn-00c2dcd8)
- ブロック [`00c2dcd8`](#insn-00c2dcd8) 範囲 `[['00c2dcd8', '00c2dcdf']]`
  - `FALL_THROUGH` [`00c2dcdc`](#insn-00c2dcdc) → [`00c2dce0`](#insn-00c2dce0)
- ブロック [`00c2dce0`](#insn-00c2dce0) 範囲 `[['00c2dce0', '00c2dce3']]`
  - `CONDITIONAL_JUMP` [`00c2dce0`](#insn-00c2dce0) → [`00c2dcec`](#insn-00c2dcec)
  - `FALL_THROUGH` [`00c2dce0`](#insn-00c2dce0) → [`00c2dce4`](#insn-00c2dce4)
- ブロック [`00c2dce4`](#insn-00c2dce4) 範囲 `[['00c2dce4', '00c2dceb']]`
  - `FALL_THROUGH` [`00c2dce8`](#insn-00c2dce8) → [`00c2dcec`](#insn-00c2dcec)
- ブロック [`00c2dcec`](#insn-00c2dcec) 範囲 `[['00c2dcec', '00c2dcfb']]`
  - `CONDITIONAL_JUMP` [`00c2dcf8`](#insn-00c2dcf8) → [`00c2dd04`](#insn-00c2dd04)
  - `FALL_THROUGH` [`00c2dcf8`](#insn-00c2dcf8) → [`00c2dcfc`](#insn-00c2dcfc)
- ブロック [`00c2dcfc`](#insn-00c2dcfc) 範囲 `[['00c2dcfc', '00c2dd03']]`
  - `FALL_THROUGH` [`00c2dd00`](#insn-00c2dd00) → [`00c2dd04`](#insn-00c2dd04)
- ブロック [`00c2dd04`](#insn-00c2dd04) 範囲 `[['00c2dd04', '00c2dd0b']]`
  - `CONDITIONAL_JUMP` [`00c2dd08`](#insn-00c2dd08) → [`00c2dd1c`](#insn-00c2dd1c)
  - `FALL_THROUGH` [`00c2dd08`](#insn-00c2dd08) → [`00c2dd0c`](#insn-00c2dd0c)
- ブロック [`00c2dd0c`](#insn-00c2dd0c) 範囲 `[['00c2dd0c', '00c2dd0f']]`
  - `FALL_THROUGH` [`00c2dd0c`](#insn-00c2dd0c) → [`00c2dd10`](#insn-00c2dd10)
- ブロック [`00c2dd10`](#insn-00c2dd10) 範囲 `[['00c2dd10', '00c2dd1b']]`
  - `CONDITIONAL_JUMP` [`00c2dd18`](#insn-00c2dd18) → [`00c2dd10`](#insn-00c2dd10)
  - `FALL_THROUGH` [`00c2dd18`](#insn-00c2dd18) → [`00c2dd1c`](#insn-00c2dd1c)
- ブロック [`00c2dd1c`](#insn-00c2dd1c) 範囲 `[['00c2dd1c', '00c2dd23']]`
  - `CONDITIONAL_JUMP` [`00c2dd20`](#insn-00c2dd20) → [`00c2dd3c`](#insn-00c2dd3c)
  - `FALL_THROUGH` [`00c2dd20`](#insn-00c2dd20) → [`00c2dd24`](#insn-00c2dd24)
- ブロック [`00c2dd24`](#insn-00c2dd24) 範囲 `[['00c2dd24', '00c2dd2b']]`
  - `CONDITIONAL_JUMP` [`00c2dd28`](#insn-00c2dd28) → [`00c2dd4c`](#insn-00c2dd4c)
  - `FALL_THROUGH` [`00c2dd28`](#insn-00c2dd28) → [`00c2dd2c`](#insn-00c2dd2c)
- ブロック [`00c2dd2c`](#insn-00c2dd2c) 範囲 `[['00c2dd2c', '00c2dd3b']]`
  - `UNCONDITIONAL_JUMP` [`00c2dd38`](#insn-00c2dd38) → [`00c2dd70`](#insn-00c2dd70)
- ブロック [`00c2dd3c`](#insn-00c2dd3c) 範囲 `[['00c2dd3c', '00c2dd3f']]`
  - `FALL_THROUGH` [`00c2dd3c`](#insn-00c2dd3c) → [`00c2dd40`](#insn-00c2dd40)
- ブロック [`00c2dd40`](#insn-00c2dd40) 範囲 `[['00c2dd40', '00c2dd4b']]`
  - `UNCONDITIONAL_JUMP` [`00c2dd48`](#insn-00c2dd48) → [`00c2dd70`](#insn-00c2dd70)
- ブロック [`00c2dd4c`](#insn-00c2dd4c) 範囲 `[['00c2dd4c', '00c2dd53']]`
  - `CONDITIONAL_JUMP` [`00c2dd50`](#insn-00c2dd50) → [`00c2dd64`](#insn-00c2dd64)
  - `FALL_THROUGH` [`00c2dd50`](#insn-00c2dd50) → [`00c2dd54`](#insn-00c2dd54)
- ブロック [`00c2dd54`](#insn-00c2dd54) 範囲 `[['00c2dd54', '00c2dd63']]`
  - `UNCONDITIONAL_JUMP` [`00c2dd60`](#insn-00c2dd60) → [`00c2dd70`](#insn-00c2dd70)
- ブロック [`00c2dd64`](#insn-00c2dd64) 範囲 `[['00c2dd64', '00c2dd6f']]`
  - `FALL_THROUGH` [`00c2dd6c`](#insn-00c2dd6c) → [`00c2dd70`](#insn-00c2dd70)
- ブロック [`00c2dd70`](#insn-00c2dd70) 範囲 `[['00c2dd70', '00c2dd83']]`

## 命令位置別の参照

- [`00c2dcd4`](#insn-00c2dcd4) → [`00c2dce0`](#insn-00c2dce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dce0`](#insn-00c2dce0) → [`00c2dcec`](#insn-00c2dcec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dcf8`](#insn-00c2dcf8) → [`00c2dd04`](#insn-00c2dd04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd08`](#insn-00c2dd08) → [`00c2dd1c`](#insn-00c2dd1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd18`](#insn-00c2dd18) → [`00c2dd10`](#insn-00c2dd10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd20`](#insn-00c2dd20) → [`00c2dd3c`](#insn-00c2dd3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd28`](#insn-00c2dd28) → [`00c2dd4c`](#insn-00c2dd4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd38`](#insn-00c2dd38) → [`00c2dd70`](#insn-00c2dd70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd48`](#insn-00c2dd48) → [`00c2dd70`](#insn-00c2dd70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd50`](#insn-00c2dd50) → [`00c2dd64`](#insn-00c2dd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2dd60`](#insn-00c2dd60) → [`00c2dd70`](#insn-00c2dd70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2dcd4`](#insn-00c2dcd4)

~~~json
{
  "source": "00c2dcd4",
  "target": "00c2dce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dce0`](#insn-00c2dce0)

~~~json
{
  "source": "00c2dce0",
  "target": "00c2dcec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dcf8`](#insn-00c2dcf8)

~~~json
{
  "source": "00c2dcf8",
  "target": "00c2dd04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd08`](#insn-00c2dd08)

~~~json
{
  "source": "00c2dd08",
  "target": "00c2dd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd18`](#insn-00c2dd18)

~~~json
{
  "source": "00c2dd18",
  "target": "00c2dd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd20`](#insn-00c2dd20)

~~~json
{
  "source": "00c2dd20",
  "target": "00c2dd3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd28`](#insn-00c2dd28)

~~~json
{
  "source": "00c2dd28",
  "target": "00c2dd4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd38`](#insn-00c2dd38)

~~~json
{
  "source": "00c2dd38",
  "target": "00c2dd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd48`](#insn-00c2dd48)

~~~json
{
  "source": "00c2dd48",
  "target": "00c2dd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd50`](#insn-00c2dd50)

~~~json
{
  "source": "00c2dd50",
  "target": "00c2dd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2dd60`](#insn-00c2dd60)

~~~json
{
  "source": "00c2dd60",
  "target": "00c2dd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
